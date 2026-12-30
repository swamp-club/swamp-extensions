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
import type { TargetKind } from "./_lib/analysis.ts";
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

const InputsSchema = z.object({
  dockerContainer: z.string().optional().describe("Docker container to scan"),
  dockerImage: z.string().optional().describe("Docker image to auto-start"),
});

/** A target label as a portable data instance name: only [A-Za-z0-9._-],
 * no "..". Image refs ("alpine:3.20") contain ':', which Windows rejects. */
export function instanceName(label: string): string {
  return label.replace(/[^A-Za-z0-9._-]/g, "_").replace(/\.\./g, "_");
}

type OpenTarget = {
  label: string;
  kind: TargetKind;
  transport: Transport;
  started?: string;
};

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
    const container = await startDockerImage(g.dockerImage!, logger);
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
  version: "2026.12.30.1",
  globalArguments: GlobalArgsSchema,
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
        // Everything after the container starts sits inside try, so a failure
        // opening or writing the log still removes the container.
        let log: FileWriter | undefined;
        try {
          // The log and the status resource need distinct names within a run.
          log = context.createFileWriter("log", `${instanceName(t.label)}-log`);
          await log.writeLine(
            `[${new Date().toISOString()}] glib*hit scan of ${t.label}\n`,
          );
          const status = await scanTarget(
            makeRunner(t.transport, logger),
            t.label,
            t.kind,
          );
          await writeScanLog(log, status);
          logger.info(`${t.label}: ${verdictLine(status)} — ${status.summary}`);
          const handle = await context.writeResource(
            "status",
            instanceName(t.label),
            status,
          );
          return { dataHandles: [handle] };
        } finally {
          if (t.started) await stopContainer(t.started, logger);
          await log?.finalize();
        }
      },
    },
  },
};
