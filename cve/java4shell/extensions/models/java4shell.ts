// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

/**
 * Scanner for CVE-2026-114938 (Java4Shell), the out-of-bounds write in the
 * HotSpot x86-64 AVX-512 Base64 decode intrinsic disclosed 2026-11-17.
 * Inventories every Java runtime on a local, SSH or Docker target (Linux and
 * macOS), rates it, weighs the CPU's AVX-512 VBMI support, and plans the
 * stopgap mitigation.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import { ADVISORY, ADVISORY_SNAPSHOT, NOT_AFFECTED } from "./_lib/advisory.ts";
import {
  type FileWriter,
  mitigateTarget,
  writeScanLog,
} from "./_lib/mitigation.ts";
import { type Mitigation, type Status, StatusSchema } from "./_lib/schemas.ts";
import {
  buildTransport,
  isLocalHost,
  type Logger,
  makeExec,
  makeRunner,
  present,
  scanTarget,
  startDockerImage,
  stopContainer,
  targetLabel,
  type Transport,
  withContainerExit,
} from "./_lib/transport.ts";

type MethodContext = {
  globalArgs: z.infer<typeof GlobalArgsSchema>;
  logger: Logger;
  createFileWriter: (
    fileSpec: string,
    label: string,
    overrides?: { tags?: Record<string, string> },
  ) => FileWriter;
  writeResource: (
    specName: string,
    instanceName: string,
    data: unknown,
  ) => Promise<unknown>;
  modelType?: string;
  modelId?: string;
  dataRepository?: {
    findByName: (
      type: string,
      modelId: string,
      name: string,
      version?: number,
    ) => Promise<StoredData | null>;
    delete: (
      type: string,
      modelId: string,
      name: string,
      version?: number,
    ) => Promise<void>;
  };
};

const GlobalArgsSchema = z.object({
  targetHost: z
    .string()
    .default("localhost")
    .describe("SSH host to scan, or 'localhost' for local detection"),
  sshUser: z
    .string()
    .default("root")
    .describe("SSH user for remote hosts"),
  sshKey: z
    .string()
    .optional()
    .describe("Path to SSH private key for remote hosts"),
  dockerContainer: z
    .string()
    .optional()
    .describe("Docker container name or ID to scan (overrides targetHost/SSH)"),
  dockerImage: z
    .string()
    .optional()
    .describe(
      "Docker image to start and scan — container is created and removed automatically",
    ),
});

const InputsSchema = z.object({
  targetHost: z.string().optional().describe("SSH host to scan"),
  sshUser: z.string().optional().describe("SSH user for remote hosts"),
  sshKey: z.string().optional().describe("Path to SSH private key"),
  dockerContainer: z.string().optional().describe(
    "Docker container name or ID",
  ),
  dockerImage: z.string().optional().describe("Docker image to auto-start"),
});

/** Comma-separated values, trimmed and deduplicated. */
export function splitList(value: string | undefined): string[] {
  if (!value) return [];
  return [
    ...new Set(
      value.split(",").map((v) => v.trim()).filter((v) => v.length > 0),
    ),
  ];
}

/** A hosts entry: the host, and the SSH user given with it as user@host. */
export type HostEntry = { host: string; sshUser?: string };

/**
 * Comma-separated hosts, deduplicated; local aliases count as one host. An
 * entry may be user@host to log in to that host as user instead of the model's
 * sshUser. One remote host listed with two different users is refused.
 */
export function hostList(hosts: string, sshUser: string): HostEntry[] {
  const seen = new Set<string>();
  const users = new Map<string, string>();
  const result: HostEntry[] = [];
  for (const entry of splitList(hosts)) {
    const at = entry.indexOf("@");
    const h = at < 0 ? entry : entry.slice(at + 1);
    const user = at < 0 ? undefined : entry.slice(0, at);
    if (user !== undefined) {
      if (!/^[A-Za-z0-9._][A-Za-z0-9._-]*$/.test(user)) {
        throw new Error(
          `hosts entry ${JSON.stringify(entry)} has an invalid SSH user`,
        );
      }
      if (h.length === 0 || h.includes("@")) {
        throw new Error(
          `hosts entry ${JSON.stringify(entry)} has an invalid host`,
        );
      }
    }
    const local = isLocalHost(h);
    const key = local ? "localhost" : entry;
    if (seen.has(key)) continue;
    seen.add(key);
    if (local) {
      result.push({ host: h });
      continue;
    }
    const effective = user ?? sshUser;
    const other = users.get(h);
    if (other !== undefined && other !== effective) {
      throw new Error(
        `hosts lists ${h} as both ${other}@${h} and ${effective}@${h}; list each host once`,
      );
    }
    if (other !== undefined) continue;
    users.set(h, effective);
    result.push(user !== undefined ? { host: h, sshUser: user } : { host: h });
  }
  return result;
}

/** Records the hosts entry's own user on its status, when it gave one. */
function withUser(status: Status, sshUser: string | undefined): Status {
  return sshUser !== undefined ? { ...status, sshUser } : status;
}

/**
 * A host label as a data instance name: no path separators or "..". On a
 * Windows host, the characters Windows refuses in a file name (the ':' of a
 * name:tag image, a digest, or a host:port target, and * ? " < > |) become "_"
 * too. Other hosts keep them, so names written before Windows support stay the
 * same.
 */
export function instanceName(
  label: string,
  os: string = Deno.build.os,
): string {
  const name = label.replace(/[\/\\]/g, "_").replace(/\.\./g, "_");
  return os === "windows" ? name.replace(/[:*?"<>|]/g, "_") : name;
}

/** Data name of a target's log; it differs from the status name. */
export function logName(label: string, os: string = Deno.build.os): string {
  return `${instanceName(label, os)}-log`;
}

/** Refuses hosts where one host's log would share another host's status name. */
export function logStatusClash(
  hosts: string[],
  os: string = Deno.build.os,
): string | null {
  const statuses = new Map(hosts.map((h) => [instanceName(h, os), h]));
  for (const host of hosts) {
    const other = statuses.get(logName(host, os));
    if (other !== undefined) {
      return `${host}'s log and ${other}'s status would both be stored as ${
        logName(host, os)
      }; give one of them another name`;
    }
  }
  return null;
}

type StoredData = {
  version?: number;
  tags?: Record<string, string>;
  metadata?: { tags?: Record<string, string> };
};

const LOG_FOR_TAG = "logFor";

function logWriter(context: MethodContext, label: string): FileWriter {
  return context.createFileWriter("log", logName(label), {
    tags: { [LOG_FOR_TAG]: instanceName(label) },
  });
}

async function writeStatus(
  context: MethodContext,
  name: string,
  status: unknown,
): Promise<unknown> {
  const repo = context.dataRepository;
  if (repo && context.modelType && context.modelId) {
    const type = context.modelType;
    const id = context.modelId;
    try {
      const latest = await repo.findByName(type, id, name);
      for (let v = latest?.version ?? 0; v >= 1; v--) {
        const d = v === latest?.version
          ? latest
          : await repo.findByName(type, id, name, v);
        const tags = d?.tags ?? d?.metadata?.tags;
        if (
          tags?.type === "file" && tags.specName === "log" &&
          tags[LOG_FOR_TAG] === undefined
        ) {
          await repo.delete(type, id, name, v);
        }
      }
    } catch (err) {
      context.logger.info(
        `Could not clear an old log stored as ${name}: ${
          err instanceof Error ? err.message : String(err)
        }`,
      );
    }
  }
  return await context.writeResource("status", name, status);
}

export const FLEET_LOG = "fleet";

export function fleetLogClash(host: string): string | null {
  return instanceName(host) === FLEET_LOG
    ? `${host} would write its status under the fleet summary log's name (${FLEET_LOG}); give the host another name`
    : null;
}

/** Runs fn over items, at most `limit` at a time, keeping the order. */
export async function mapLimit<T, R>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<PromiseSettledResult<R>[]> {
  const out: PromiseSettledResult<R>[] = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      try {
        out[i] = { status: "fulfilled", value: await fn(items[i]) };
      } catch (reason) {
        out[i] = { status: "rejected", reason };
      }
    }
  };
  await Promise.all(
    Array.from({ length: Math.max(1, Math.min(limit, items.length)) }, worker),
  );
  return out;
}

/** The status written for a host that could not be scanned, carrying the error. */
export function errorStatus(
  target: string,
  err: unknown,
  inContainer = false,
): Status {
  const message = err instanceof Error ? err.message : String(err);
  return {
    scanTimestamp: new Date().toISOString(),
    target,
    hostname: target,
    os: { id: "", versionId: "", codename: "", prettyName: "" },
    inContainer,
    runAsRoot: false,
    probe: "none",
    cpu: {
      arch: "unknown",
      model: "",
      avx512vbmi: null,
      avx512bw: null,
      status: "unknown",
      note: "Host could not be scanned.",
    },
    vulnerable: false,
    exploitable: false,
    riskLevel: "unknown",
    action: "unreachable",
    actions: ["unreachable"],
    summary: `Scan failed on ${target}: ${message}`,
    error: message,
    cve: ADVISORY.cve,
    findings: [],
    exposure: { listeners: [], listenersKnown: false, exposedListeners: [] },
    processScope: "none",
    staleProcesses: [],
    notChecked: [],
    recommendations: [`Fix connectivity to ${target} and scan again.`],
    stopgaps: [],
    notAffected: NOT_AFFECTED,
    advisorySnapshot: ADVISORY_SNAPSHOT,
    mitigation: null,
  };
}

type MitigateArgs = {
  hosts?: string;
  restartServices: boolean;
};

export function failedMitigation(status: Status, opts: MitigateArgs): Status {
  const mitigation: Mitigation = {
    restartServices: opts.restartServices,
    outcome: "error",
    steps: [],
    script: null,
    notes: [],
  };
  return { ...status, mitigation };
}

/** A started image's container is the scan target; the image is its label. */
async function openTarget(
  g: z.infer<typeof GlobalArgsSchema>,
  logger: Logger,
): Promise<{ label: string; transport: Transport; started?: string }> {
  if (present(g.dockerImage) && !present(g.dockerContainer)) {
    const t = await startDockerImage(g.dockerImage!, logger);
    return {
      label: g.dockerImage!,
      transport: t.kind === "docker"
        ? { kind: "docker", container: t.container }
        : { kind: "image", image: g.dockerImage! },
      started: t.kind === "docker" ? t.container : undefined,
    };
  }
  return { label: targetLabel(g), transport: buildTransport(g) };
}

function containerOf(t: Transport): string | undefined {
  return t.kind === "docker"
    ? t.container
    : t.kind === "image"
    ? t.image
    : undefined;
}

/**
 * The @swamp/cve/java4shell model: scans hosts, containers and images for Java
 * runtimes exposed to CVE-2026-114938, and plans the stopgap mitigation.
 */
export const model = {
  type: "@swamp/cve/java4shell",
  version: "2026.11.19.1",
  upgrades: [
    {
      toVersion: "2026.11.18.1",
      description:
        "Recognize Amazon Corretto's shipped CPU fix (patched instead of no-fix-released) and refresh the fixed-version snapshot to 2026-11-18. Also: fix report bullets escaping pipes, the mitigate script skipping step 3, the no-sh CPU-gate note contradicting the verdict, and Windows-unsafe data names; and remove the unused searchPaths argument.",
      // searchPaths had a default on 2026.11.17.1, so it was saved into every
      // behavior; the new schema rejects it, so it must be stripped on upgrade.
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { searchPaths: _searchPaths, ...rest } = old;
        return rest;
      },
    },
    {
      toVersion: "2026.11.18.2",
      description:
        "Fix the 2026.11.18.1 upgrade, which left the removed searchPaths argument on a behavior and made its next run fail validation; strip it. Also build the report footer from the shipped-fix vendor list so it no longer tells a patched Corretto host that no distribution has shipped.",
      // A behavior already upgraded to 2026.11.18.1 by the broken upgrade still
      // carries searchPaths; strip it here too so it validates again.
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { searchPaths: _searchPaths, ...rest } = old;
        return rest;
      },
    },
    {
      toVersion: "2026.11.19.1",
      description:
        "Add Windows scanning: a PowerShell probe that inventories JDKs from their release file and java.exe version resource, finds running JVMs and listeners, and decides the AVX-512 VBMI CPU gate via the .NET intrinsic (unknown on Windows PowerShell 5.1). No arguments are added; a leftover searchPaths from an older version is still stripped.",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { searchPaths: _searchPaths, ...rest } = old;
        return rest;
      },
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  reports: ["@swamp/cve/java4shell-report"],
  resources: {
    status: {
      description:
        "Exposure assessment for CVE-2026-114938 (OpenJDK Base64 AVX-512 intrinsic out-of-bounds write, Java4Shell)",
      schema: StatusSchema,
      lifetime: "infinite",
      garbageCollection: 20,
    },
  },
  files: {
    log: {
      description: "Scan execution log",
      contentType: "text/plain",
      lifetime: "7d",
      garbageCollection: 5,
      streaming: true,
    },
    script: {
      description:
        "Remediation commands to run by hand (stopgap flag, upgrade, restart)",
      contentType: "text/plain",
      lifetime: "30d",
      garbageCollection: 10,
    },
  },
  methods: {
    scan: {
      description:
        "Scan one host, container or image for Java runtimes exposed to CVE-2026-114938 (Java4Shell)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: MethodContext) => {
        const g = context.globalArgs;
        const logger = context.logger;
        const t = await openTarget(g, logger);
        const log = logWriter(context, t.label);
        await log.writeLine(
          `[${
            new Date().toISOString()
          }] Starting Java4Shell (CVE-2026-114938) scan\n`,
        );
        await log.writeLine(`Target: ${t.label}\n`);
        try {
          const { status } = await scanTarget(
            makeRunner(t.transport, logger),
            makeExec(t.transport, logger),
            t.label,
            {
              inContainer: t.transport.kind === "docker" ||
                t.transport.kind === "image",
              searchPaths: [],
              container: containerOf(t.transport),
            },
          );
          await writeScanLog(log, status);
          const handle = await writeStatus(
            context,
            instanceName(t.label),
            status,
          );
          return { dataHandles: [handle] };
        } catch (err) {
          throw t.started
            ? await withContainerExit(err, t.started, g.dockerImage!)
            : err;
        } finally {
          if (t.started) await stopContainer(t.started, logger);
          await log.finalize();
        }
      },
    },

    scanFleet: {
      description:
        "Scan multiple hosts in parallel over SSH (Linux, macOS and Windows). Pass a comma-separated list of hosts; each connects as the model's SSH user and key, or as user for a user@host entry.",
      arguments: z.object({
        hosts: z
          .string()
          .describe(
            "Comma-separated list of host IPs or hostnames to scan; user@host logs in to that host as user instead of sshUser",
          ),
        concurrency: z
          .number()
          .int()
          .min(1)
          .max(100)
          .default(10)
          .describe("How many hosts to scan at once"),
      }),
      execute: async (
        args: { hosts: string; concurrency: number },
        context: MethodContext,
      ) => {
        const g = context.globalArgs;
        const logger = context.logger;
        const entries = hostList(args.hosts, g.sshUser);
        const hosts = entries.map((e) => e.host);
        for (const host of hosts) {
          const clash = fleetLogClash(host);
          if (clash !== null) throw new Error(clash);
        }
        const nameClash = logStatusClash(hosts);
        if (nameClash !== null) throw new Error(nameClash);
        const summaryLog = context.createFileWriter("log", FLEET_LOG);
        await summaryLog.writeLine(
          `[${
            new Date().toISOString()
          }] Java4Shell (CVE-2026-114938) fleet scan: ${hosts.length} host(s)\n\n`,
        );

        const settled = await mapLimit(
          entries,
          args.concurrency,
          async (entry) => {
            const host = entry.host;
            const hostLog = logWriter(context, host);
            try {
              await hostLog.writeLine(
                `[${new Date().toISOString()}] Scanning ${host}\n`,
              );
              const transport = buildTransport({
                targetHost: host,
                sshUser: entry.sshUser ?? g.sshUser,
                sshKey: present(g.sshKey),
              });
              const { status } = await scanTarget(
                makeRunner(transport, logger),
                null,
                host,
                { inContainer: false, searchPaths: [] },
              );
              await writeScanLog(hostLog, status);
              return status;
            } finally {
              await hostLog.finalize();
            }
          },
        );

        const handles = [];
        let affected = 0;
        let errors = 0;
        for (let i = 0; i < settled.length; i++) {
          const outcome = settled[i];
          const status = withUser(
            outcome.status === "fulfilled"
              ? outcome.value
              : errorStatus(hosts[i], outcome.reason),
            entries[i].sshUser,
          );
          if (status.error) errors++;
          else if (status.vulnerable) affected++;
          handles.push(
            await writeStatus(context, instanceName(hosts[i]), status),
          );
          await summaryLog.writeLine(
            `${
              hosts[i]
            }: ${status.riskLevel.toUpperCase()} — ${status.summary}\n`,
          );
        }
        await summaryLog.writeLine(
          `\nFLEET SUMMARY: ${hosts.length} scanned, ${affected} affected, ${errors} errors\n`,
        );
        await summaryLog.finalize();
        return { dataHandles: handles };
      },
    },

    mitigate: {
      description:
        "Scan, then produce the Java4Shell remediation plan as a script. It never changes the host (no fixed build is installable through the package manager yet, and a global JVM flag is unsafe): the script sets the stopgap per affected systemd service and lists the upgrade and restart commands for an operator to run as root.",
      arguments: z.object({
        hosts: z
          .string()
          .optional()
          .describe(
            "Comma-separated list of hosts to mitigate (overrides targetHost); user@host logs in to that host as user instead of sshUser",
          ),
        restartServices: z
          .boolean()
          .default(true)
          .describe(
            "Include restart commands for the affected JVM units in the remediation script",
          ),
      }),
      execute: async (args: MitigateArgs, context: MethodContext) => {
        const g = context.globalArgs;
        const logger = context.logger;
        let started: string | undefined;
        let targets: {
          label: string;
          sshUser?: string;
          transport: Transport;
        }[];
        if (present(args.hosts)) {
          targets = hostList(args.hosts!, g.sshUser).map((e) => ({
            label: e.host,
            sshUser: e.sshUser,
            transport: buildTransport({
              targetHost: e.host,
              sshUser: e.sshUser ?? g.sshUser,
              sshKey: present(g.sshKey),
            }),
          }));
        } else {
          const t = await openTarget(g, logger);
          started = t.started;
          targets = [{ label: t.label, transport: t.transport }];
        }

        const nameClash = logStatusClash(targets.map((t) => t.label));
        if (nameClash !== null) throw new Error(nameClash);
        const settled = await mapLimit(targets, 10, async (t) => {
          const log = logWriter(context, t.label);
          try {
            await log.writeLine(
              `[${
                new Date().toISOString()
              }] Java4Shell (CVE-2026-114938) mitigation plan: ${t.label}\n`,
            );
            const result = await mitigateTarget(
              makeRunner(t.transport, logger),
              makeExec(t.transport, logger),
              t.label,
              {
                restartServices: args.restartServices,
                inContainer: t.transport.kind === "docker" ||
                  t.transport.kind === "image",
                searchPaths: [],
              },
              log,
            );
            const script = result.status.mitigation?.script;
            if (script) {
              const file = context.createFileWriter(
                "script",
                `${instanceName(t.label)}.sh`,
              );
              await file.writeLine(script.text);
              await file.finalize();
            }
            return result;
          } catch (err) {
            throw started
              ? await withContainerExit(err, started, g.dockerImage!)
              : err;
          } finally {
            await log.finalize();
          }
        });
        if (started) await stopContainer(started, logger);

        const handles = [];
        for (let i = 0; i < settled.length; i++) {
          const outcome = settled[i];
          const status = withUser(
            outcome.status === "fulfilled"
              ? outcome.value.status
              : failedMitigation(
                errorStatus(
                  targets[i].label,
                  outcome.reason,
                  targets[i].transport.kind !== "local" &&
                    targets[i].transport.kind !== "ssh",
                ),
                args,
              ),
            targets[i].sshUser,
          );
          handles.push(
            await writeStatus(context, instanceName(targets[i].label), status),
          );
        }
        return { dataHandles: handles };
      },
    },
  },
};
