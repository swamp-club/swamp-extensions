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
 * Detector for glib*hit (CVE-2026-136270): glibc did not strip
 * `OUTPUT_CHARSET` from the environment of setuid programs, so on a glibc
 * with translations installed a local user can become root through `su`,
 * `chfn`, `sudo`, `umount` or `passwd`. Fixed upstream in glibc 2.45 and
 * backported by the distributions on 2026-12-08. Runs a read-only probe on
 * the local machine, a running Docker container, or a container started from
 * an image, and reports whether the target is vulnerable. It never runs a
 * setuid program and never changes the target.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import { analyze, parseProbe, type TargetKind } from "./_lib/analysis.ts";
import type { Status } from "./_lib/schemas.ts";
import { StatusSchema } from "./_lib/schemas.ts";
import {
  buildTransport,
  type Logger,
  makeRunner,
  present,
  scanTarget,
  startDockerImage,
  stopContainer,
  targetLabel,
  TargetUnscannable,
  type Transport,
} from "./_lib/transport.ts";

export type FileWriter = {
  writeLine: (line: string) => Promise<void>;
  finalize: () => Promise<void>;
};

type MethodContext = {
  globalArgs: z.infer<typeof GlobalArgsSchema>;
  logger: Logger;
  createFileWriter: (fileSpec: string, label: string) => FileWriter;
  writeResource: (
    specName: string,
    instanceName: string,
    data: unknown,
  ) => Promise<unknown>;
};

const GlobalArgsSchema = z.object({
  dockerContainer: z
    .string()
    .optional()
    .describe(
      "Docker container name or ID to scan; omit to scan the local machine",
    ),
  dockerImage: z
    .string()
    .optional()
    .describe("Docker image to start and scan; the container is removed after"),
});

/** The scan takes no inputs: the target is a global argument. Strict, so an
 * input such as dockerImage is refused instead of silently ignored. */
const InputsSchema = z.object({}).strict();

/** FNV-1a, 32 bits, as 8 hex digits: a short stable tag for a label. */
function shortHash(text: string): string {
  let h = 0x811c9dc5;
  for (const byte of new TextEncoder().encode(text)) {
    h ^= byte;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

/**
 * A target as a portable data instance name: only [A-Za-z0-9._-], no "..".
 * Image references ("postgres:17") contain ':', which Windows rejects, so an
 * image is always `image-<reference>-<hash of the reference>`: the hash keeps
 * `postgres:17` and `postgres_17` apart, and since every image name carries
 * one, no reference can spell another's name. A container label is
 * `docker-<name>`, already portable, and the local machine `localhost`.
 */
export function instanceName(label: string, kind: TargetKind): string {
  const safe = label.replace(/[^A-Za-z0-9._-]/g, "_").replace(/\.\./g, "_");
  if (kind === "image") return `image-${safe}-${shortHash(label)}`;
  return safe === label ? safe : `${safe}-${shortHash(label)}`;
}

type OpenTarget = {
  label: string;
  kind: TargetKind;
  transport: Transport;
  started?: string;
  /** Set when the target could not even be started for a scan. */
  unscannable?: string;
};

/** The status for a target the probe cannot run on. */
export function unscannableStatus(
  label: string,
  kind: TargetKind,
  reason: string,
): Status {
  return analyze(parseProbe(""), {
    target: label,
    targetKind: kind,
    unscannable: reason,
  });
}

/** Rejects global arguments that name two targets at once. */
export function checkTargetArgs(g: z.infer<typeof GlobalArgsSchema>): void {
  if (present(g.dockerImage) && present(g.dockerContainer)) {
    throw new Error(
      "Set either dockerContainer or dockerImage, not both: each names the target to scan.",
    );
  }
}

async function openTarget(
  g: z.infer<typeof GlobalArgsSchema>,
  logger: Logger,
): Promise<OpenTarget> {
  checkTargetArgs(g);
  if (present(g.dockerImage)) {
    let container: string;
    try {
      container = await startDockerImage(g.dockerImage!, logger);
    } catch (err) {
      if (!(err instanceof TargetUnscannable)) throw err;
      return {
        label: g.dockerImage!,
        kind: "image",
        transport: { kind: "local" },
        unscannable: err.message,
      };
    }
    return {
      label: g.dockerImage!,
      kind: "image",
      transport: { kind: "docker", container },
      started: container,
    };
  }
  return {
    label: targetLabel(g),
    kind: present(g.dockerContainer) ? "container" : "local",
    transport: buildTransport(g),
  };
}

/** The one-word answer printed at the top of the log. */
export function verdictLine(status: Status): string {
  switch (status.verdict) {
    case "vulnerable":
      return "VULNERABLE";
    case "not-vulnerable":
      return "NOT VULNERABLE";
    default:
      return "UNKNOWN";
  }
}

/** Writes a human-readable summary of a scan into the streaming log. */
export async function writeScanLog(
  log: FileWriter,
  status: Status,
): Promise<void> {
  await log.writeLine(`Verdict:    ${verdictLine(status)}`);
  await log.writeLine(`Host:       ${status.hostname} (${status.target})`);
  await log.writeLine(
    `OS:         ${status.os.prettyName || status.os.id || "unknown"}`,
  );
  await log.writeLine(
    `glibc:      ${status.libc}${
      status.glibcVersion ? ` ${status.glibcVersion}` : ""
    } (package ${status.pkgVersion ?? "unknown"})`,
  );
  await log.writeLine(
    `Fix:        ${status.patchState}${
      status.distroFixedVersion
        ? ` (fixed in ${status.distroFixedVersion}${
          status.distroAdvisory ? `, ${status.distroAdvisory}` : ""
        })`
        : ""
    }`,
  );
  await log.writeLine(
    `Translations: ${status.translations} (${status.translationCatalogs} catalog(s)${
      status.translationDomains.length
        ? `: ${status.translationDomains.join(", ")}`
        : ""
    })`,
  );
  await log.writeLine(
    `Setuid-root: ${status.setuidRoot}${
      status.setuidPrograms.length
        ? ` (${status.setuidPrograms.map((p) => p.path).join(", ")})`
        : ""
    }`,
  );
  await log.writeLine(
    `Risk:       ${status.riskLevel.toUpperCase()} — ${status.summary}`,
  );
  for (const r of status.reasons) await log.writeLine(`  - ${r}`);
  await log.writeLine("");
}

/** The @swamp/cve/glibchit model. */
export const model = {
  type: "@swamp/cve/glibchit",
  version: "2026.12.30.2",
  globalArguments: GlobalArgsSchema,
  upgrades: [
    {
      toVersion: "2026.12.30.2",
      description:
        "Status data for an image is now named image-<reference>-<hash> (postgres:17 becomes image-postgres_17-<hash>), so two targets never share a name; earlier data keeps its old name. The scan refuses method inputs (the target is a global argument). Global arguments are unchanged.",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  inputsSchema: InputsSchema,
  reports: ["@swamp/cve/glibchit-report"],
  resources: {
    status: {
      description:
        "Whether the target is vulnerable to glib*hit (CVE-2026-136270), the glibc OUTPUT_CHARSET local root bug",
      schema: StatusSchema,
      lifetime: "infinite" as const,
      garbageCollection: 20,
    },
  },
  files: {
    log: {
      description: "Scan execution log",
      contentType: "text/plain",
      lifetime: "7d" as const,
      garbageCollection: 5,
      streaming: true,
    },
  },
  methods: {
    scan: {
      description:
        "Report whether the local machine, a container or an image is vulnerable to glib*hit (CVE-2026-136270), the glibc OUTPUT_CHARSET local root bug (read-only)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: MethodContext) => {
        const logger = context.logger;
        const t = await openTarget(context.globalArgs, logger);
        // Everything after the container starts is caught, so a failure
        // opening or writing the log still removes the container.
        let log: FileWriter | undefined;
        let result: { dataHandles: unknown[] } | undefined;
        let scanError: unknown;
        const name = instanceName(t.label, t.kind);
        try {
          // The log and the status resource need distinct names within a run.
          log = context.createFileWriter("log", `${name}-log`);
          await log.writeLine(
            `[${new Date().toISOString()}] glib*hit scan of ${t.label}\n`,
          );
          const status = t.unscannable
            ? unscannableStatus(t.label, t.kind, t.unscannable)
            : await scanTarget(
              makeRunner(t.transport, logger),
              t.label,
              t.kind,
            ).catch((err) => {
              if (err instanceof TargetUnscannable) {
                return unscannableStatus(t.label, t.kind, err.message);
              }
              throw err;
            });
          await writeScanLog(log, status);
          logger.info(`${t.label}: ${verdictLine(status)} — ${status.summary}`);
          const handle = await context.writeResource("status", name, status);
          result = { dataHandles: [handle] };
        } catch (err) {
          scanError = err;
        }
        if (t.started) await stopContainer(t.started, logger);
        let closeError: unknown;
        try {
          await log?.finalize();
        } catch (err) {
          closeError = err;
        }
        // A log that fails to close must not replace the scan's own error.
        if (scanError !== undefined) {
          if (closeError !== undefined) {
            logger.info(`Could not close the scan log: ${closeError}`);
          }
          throw scanError;
        }
        if (closeError !== undefined) throw closeError;
        return result!;
      },
    },
  },
};
