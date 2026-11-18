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
 * Mitigation for CVE-2026-114938 (Java4Shell). The real fix is a vendor build,
 * which no package manager can install for most distributions yet. mitigate
 * does not change the host: it scans and produces the exact remediation
 * commands as a script. The stopgap is a per-service systemd drop-in that sets
 * JAVA_TOOL_OPTIONS — systemd does not read /etc/profile.d, and a global
 * JAVA_TOOL_OPTIONS can break Java 8 JVMs, so the flag is set per affected unit
 * and carries -XX:+IgnoreUnrecognizedVMOptions.
 *
 * @module
 */

import { MITIGATION_FLAGS, VERIFY_COMMAND } from "./advisory.ts";
import { AFFECTED_VERDICTS } from "./analysis.ts";
import { shQuote } from "./probe_sh.ts";
import type { Exec, Runner } from "./transport.ts";
import { scanTarget } from "./transport.ts";
import type { Mitigation, Status } from "./schemas.ts";

export type FileWriter = {
  writeLine: (line: string) => Promise<void>;
  finalize: () => Promise<void>;
};

export type MitigateOptions = {
  restartServices: boolean;
  inContainer: boolean;
  searchPaths: string[];
};

type Step = Mitigation["steps"][number];

/**
 * The stopgap JVM options: the Base64 decode intrinsic off, with
 * -XX:+IgnoreUnrecognizedVMOptions first so a Java 8 JVM (which has no such
 * flag, and would otherwise refuse to start when the option is set through
 * JAVA_TOOL_OPTIONS) still starts. Narrower and broader variants are documented
 * in the script for an operator who prefers them.
 */
export function stopgapFlag(): string {
  return `-XX:+IgnoreUnrecognizedVMOptions ${MITIGATION_FLAGS.base64}`;
}

/** Unique systemd units of the affected running JVMs (patched/clean units are left alone). */
export function affectedUnits(status: Status): string[] {
  return [
    ...new Set(
      status.findings
        .filter((f) =>
          f.kind === "process" && f.unit && AFFECTED_VERDICTS.has(f.verdict)
        )
        .map((f) => f.unit as string),
    ),
  ];
}

/**
 * The remediation script: the upgrade targets, the per-service systemd stopgap
 * drop-in (the mechanism that actually reaches a service — /etc/profile.d does
 * not), and the restart steps. mitigate never runs these; an operator reviews
 * and runs them.
 */
export function buildScript(status: Status, restartServices: boolean): string {
  const flag = stopgapFlag();
  const lines: string[] = [
    "#!/bin/sh",
    "# Java4Shell (CVE-2026-114938) remediation — review before running (needs root).",
    `# Host: ${status.hostname}   CPU: ${status.cpu.status} (${
      status.cpu.model || status.cpu.arch
    })`,
    "set -e",
    "",
  ];
  const oracle = status.findings.filter((f) =>
    f.action === "upgrade" && f.fixedVersion
  );
  if (oracle.length > 0) {
    lines.push(
      "# 1. Install the fixed Oracle JDK build, then restart its JVMs:",
    );
    for (const f of oracle) {
      lines.push(`#    ${f.name} at ${f.path} -> install ${f.fixedVersion}`);
    }
    lines.push("");
  }
  const noFix = status.findings.filter((f) => f.verdict === "no-fix-released");
  if (noFix.length > 0) {
    lines.push(
      "# 1. No fixed build has shipped for these runtimes yet; watch the vendor:",
    );
    for (const f of noFix) lines.push(`#    ${f.name} at ${f.path}`);
    lines.push("");
  }
  lines.push(
    "# 2. Stopgap until a fixed build is installed. Set the flag per affected",
    "#    service with a systemd drop-in (systemd does not read login-shell profiles):",
    `#      ${flag}`,
    `#    (narrower: ${MITIGATION_FLAGS.narrow}`,
    status.cpu.arch === "x86_64"
      ? `#     x86-64 only, broadest: ${MITIGATION_FLAGS.avx})`
      : "#    )",
    "",
  );
  const units = affectedUnits(status);
  if (units.length > 0) {
    lines.push(
      "#    The drop-in SETS JAVA_TOOL_OPTIONS for the service. If the unit already",
      "#    sets it (an -javaagent APM, -Xmx, ...), the script warns: merge the flag",
      "#    into that value by hand instead, since Environment= and EnvironmentFile=",
      "#    would otherwise replace it. The flag is written as a literal, not a",
      "#    format string, so a % or quote in your options is never reinterpreted.",
    );
    for (const u of units) {
      const qu = shQuote(u);
      lines.push(
        `systemctl show -p Environment -p EnvironmentFiles -- ${qu} | grep -q JAVA_TOOL_OPTIONS && echo "WARN: ${u} already sets JAVA_TOOL_OPTIONS; merge ${flag} into it by hand (the drop-in below would replace it)."`,
        `mkdir -p /etc/systemd/system/${qu}.d`,
        `printf '%s\\n' '[Service]' 'Environment="JAVA_TOOL_OPTIONS=${flag}"' > /etc/systemd/system/${qu}.d/java4shell.conf`,
      );
    }
    lines.push("systemctl daemon-reload");
    if (restartServices) {
      lines.push(
        "# 3. Restart the affected services so they pick up the flag:",
      );
      for (const u of units) lines.push(`systemctl restart -- ${shQuote(u)}`);
    } else {
      lines.push(
        "# 3. Restart each affected service when ready: systemctl restart -- <unit>",
      );
    }
    lines.push(
      "",
      "# 4. Verify each SERVICE JVM (not a fresh shell JVM) picked up the flag:",
    );
    for (const u of units) {
      lines.push(
        `jcmd "$(systemctl show -p MainPID --value -- ${
          shQuote(u)
        })" VM.flags 2>/dev/null | tr ' ' '\\n' | grep -i UseBASE64Intrinsics || echo "${u}: flag not visible — check the service"`,
      );
    }
  } else {
    lines.push(
      "#    No systemd unit was identified for the affected JVMs. Add the flag to",
      "#    each service's own launch configuration (its JAVA_TOOL_OPTIONS, JVM args,",
      "#    or container env).",
      "",
      "# 3. Restart each affected service so it picks up the flag (no systemd unit",
      "#    was identified to restart automatically).",
      "",
      `# 4. Verify a service JVM with: jcmd <pid> VM.flags | grep UseBASE64Intrinsics`,
      `#    (${VERIFY_COMMAND} starts a fresh JVM and only shows the defaults.)`,
    );
  }
  lines.push("");
  return lines.join("\n");
}

export type Plan = {
  steps: Step[];
  notes: string[];
  outcome: Mitigation["outcome"];
};

/**
 * Plans the remediation for a scanned host without running anything. The plan
 * is deterministic from the status, so it is unit-tested on its own.
 */
export function planMitigation(status: Status, opts: MitigateOptions): Plan {
  const notes: string[] = [];
  const affected = status.findings.filter((f) =>
    AFFECTED_VERDICTS.has(f.verdict)
  );
  const os = status.os.id;

  if (affected.length === 0) {
    return {
      steps: [],
      notes: ["Nothing affected to mitigate."],
      outcome: "not-needed",
    };
  }
  if (status.cpu.status === "not-affected") {
    notes.push(
      "This CPU cannot reach the vulnerable intrinsic, so exploitation is not possible here; the stopgap is optional. Patch on the normal cycle once the vendor ships a build.",
    );
  }
  if (opts.inContainer) {
    notes.push(
      "This is a container: rebuild the image on a fixed or stopgap-flagged base and redeploy. mitigate does not change containers.",
    );
    return { steps: [], notes, outcome: "rebuild-image" };
  }
  if (os === "macos" || os === "windows") {
    notes.push(
      `${
        os === "macos" ? "macOS" : "Windows"
      } host: apply the stopgap and reinstall a fixed JDK by hand. The saved script lists the commands.`,
    );
    return { steps: [], notes, outcome: "no-automatic-fix" };
  }

  // Linux host. mitigate does not change the host; it emits the exact commands.
  notes.push(
    "mitigate does not change the host (no fixed build is installable through the package manager yet). Run the saved script as root to apply the stopgap, or install a fixed vendor build.",
  );
  if (status.findings.some((f) => f.action === "upgrade")) {
    notes.push(
      "Oracle JDK has a fixed build; install it from Oracle and restart the JVMs.",
    );
  }
  const units = affectedUnits(status);
  const steps: Step[] = [];
  for (const u of units) {
    steps.push({
      command:
        `install /etc/systemd/system/${u}.d/java4shell.conf (JAVA_TOOL_OPTIONS=${stopgapFlag()})`,
      purpose: "Set the Base64 decode intrinsic off for this affected service",
    });
  }
  if (opts.restartServices) {
    for (const u of units) {
      steps.push({
        command: `systemctl restart -- ${u}`,
        purpose: "Restart the affected service so it picks up the stopgap",
      });
    }
  }
  if (units.length === 0) {
    notes.push(
      "No systemd unit was identified for the affected JVMs; apply the flag in each service's own configuration (see the script).",
    );
  }
  return { steps, notes, outcome: "no-automatic-fix" };
}

/** Logs a one-line-per-section human summary of a scan result. */
export async function writeScanLog(log: FileWriter, status: Status) {
  await log.writeLine(
    `\nRisk: ${status.riskLevel.toUpperCase()} — ${status.summary}\n`,
  );
  await log.writeLine(
    `CPU: ${status.cpu.status} (${status.cpu.arch}${
      status.cpu.model ? `, ${status.cpu.model}` : ""
    })\n`,
  );
  for (const f of status.findings) {
    await log.writeLine(
      `  [${f.verdict}] ${f.name} — ${f.path}${
        f.fixedVersion ? ` (fix ${f.fixedVersion})` : ""
      }\n`,
    );
  }
  for (const n of status.notChecked) {
    await log.writeLine(`  not checked: ${n}\n`);
  }
}

/**
 * Scans a target, then produces the remediation plan and script. It never
 * changes the host: the script is for an operator to review and run as root.
 */
export async function mitigateTarget(
  run: Runner,
  exec: Exec | null,
  label: string,
  opts: MitigateOptions,
  log: FileWriter,
): Promise<{ status: Status }> {
  const { status } = await scanTarget(run, exec, label, {
    inContainer: opts.inContainer,
    searchPaths: opts.searchPaths,
  });
  await writeScanLog(log, status);
  const plan = planMitigation(status, opts);

  const needsScript = status.findings.some((f) =>
    AFFECTED_VERDICTS.has(f.verdict)
  );
  const mitigation: Mitigation = {
    restartServices: opts.restartServices,
    outcome: plan.outcome,
    steps: plan.steps,
    script: needsScript
      ? { shell: "sh", text: buildScript(status, opts.restartServices) }
      : null,
    notes: plan.notes,
  };
  return { status: { ...status, mitigation } };
}
