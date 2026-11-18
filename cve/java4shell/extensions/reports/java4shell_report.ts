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
 * Report extension for the Java4Shell (CVE-2026-114938) scan and mitigation
 * results. Renders a fleet table that foregrounds the CPU gate, the runtimes
 * that need attention, exposure, recommendations, what was not checked, the
 * stopgaps, and next-step commands.
 *
 * @module
 */

import { CPU_TRACKING_VENDORS } from "../models/_lib/advisory.ts";

/** Display labels for the vendors that ship an Oracle-CPU-versioned fix. */
const SHIPPED_LABEL: Record<string, string> = {
  oracle: "Oracle JDK",
  corretto: "Amazon Corretto",
};

type DataHandle = {
  specName: string;
  name: string;
  version: string;
  metadata?: { tags?: { specName?: string } };
  tags?: { specName?: string };
};

type ReportContext = {
  modelType: string;
  modelId: string;
  methodName: string;
  definition?: { name?: string };
  dataHandles: DataHandle[];
  dataRepository: {
    getContent: (
      type: string,
      modelId: string,
      dataName: string,
      version: string,
    ) => Promise<Uint8Array | null>;
  };
};

type Finding = {
  kind: string;
  name: string;
  path: string;
  version: string | null;
  verdict: string;
  action: string;
  fixedVersion: string | null;
  unit: string | null;
  intrinsicDisabled: boolean | null;
};

type Step = { command: string; purpose: string };

type Cpu = {
  arch: string;
  model: string;
  status: string;
  note: string;
};

type Status = {
  target: string;
  sshUser?: string;
  hostname: string;
  os?: { id: string };
  inContainer?: boolean;
  cpu: Cpu;
  riskLevel: string;
  action: string;
  vulnerable: boolean;
  exploitable: boolean;
  summary: string;
  error: string | null;
  findings: Finding[];
  exposure: { exposedListeners: { process: string | null; local: string }[] };
  notChecked: string[];
  recommendations: string[];
  stopgaps: string[];
  advisorySnapshot: string;
  mitigation: {
    restartServices?: boolean;
    outcome: string;
    steps: Step[];
    script: { shell: string; text: string } | null;
    notes: string[];
  } | null;
};

const AFFECTED = ["vulnerable", "no-fix-released", "restart-required"];
const VERDICT_ORDER = [
  ...AFFECTED,
  "check-vendor",
  "unknown",
  "mitigated",
  "patched",
  "not-affected",
];

/** A value for a markdown table cell: newlines flattened and pipes escaped. */
function cell(v: string | null | undefined): string {
  return (v ?? "").replace(/[\r\n]+/g, " ").replace(/\|/g, "\\|");
}

/**
 * A value for a bullet or prose line: newlines flattened, but pipes left alone.
 * Stopgap and verify commands contain literal "|" that must stay copy-pasteable.
 */
function text(v: string | null | undefined): string {
  return (v ?? "").replace(/[\r\n]+/g, " ");
}

function isLocal(host: string): boolean {
  return host === "localhost" || host === "127.0.0.1" || host === "::1";
}

function worstVerdict(s: Status): string {
  if (s.error) return "ERROR";
  if (s.findings.length === 0) return "no Java";
  for (const v of VERDICT_ORDER) {
    if (s.findings.some((f) => f.verdict === v)) return v;
  }
  return "unknown";
}

function count(s: Status, verdicts: string[]): number {
  return s.findings.filter((f) => verdicts.includes(f.verdict)).length;
}

function hostsEntry(r: Status): string {
  return r.sshUser ? `${r.sshUser}@${r.target}` : r.target;
}

function command(
  name: string,
  method: string,
  hosts: string[],
  extra = "",
): string {
  const hostArg = hosts.every(isLocal)
    ? ""
    : ` --input hosts=${hosts.join(",")}`;
  return "```\nswamp behavior run " + name + " " + method + hostArg + extra +
    "\n```\n";
}

/** Hosts mitigate can act on: Linux hosts, not containers, with something affected. */
function needsHostAction(s: Status): boolean {
  return !s.error && !s.inContainer && s.os?.id !== "windows" &&
    s.os?.id !== "macos" &&
    s.findings.some((f) => AFFECTED.includes(f.verdict));
}

function uniq(values: string[]): string[] {
  return [...new Set(values)];
}

/** Summarizes the scan and mitigation results of the java4shell model. */
export const report = {
  name: "@swamp/cve/java4shell-report",
  description:
    "Reports on Java4Shell (CVE-2026-114938) scan and mitigation results",
  scope: "method",
  labels: ["security", "vulnerability"],
  execute: async (context: ReportContext) => {
    if (String(context.modelType) !== "@swamp/cve/java4shell") {
      return { markdown: "", json: {} };
    }
    const handles = context.dataHandles.filter((h: DataHandle) =>
      h.specName === "status" ||
      h.metadata?.tags?.specName === "status" ||
      h.tags?.specName === "status"
    );
    const results: Status[] = [];
    for (const handle of handles) {
      const raw = await context.dataRepository.getContent(
        context.modelType,
        context.modelId,
        handle.name,
        handle.version,
      );
      if (raw) results.push(JSON.parse(new TextDecoder().decode(raw)));
    }
    if (results.length === 0) return { markdown: "", json: {} };

    const name = context.definition?.name ?? context.modelId;
    if (context.methodName === "mitigate") return mitigateReport(results, name);
    return scanReport(results, name);
  },
};

function scanReport(results: Status[], name: string) {
  const errors = results.filter((r) => r.error).length;
  const exploitable = results.filter((r) => !r.error && r.exploitable).length;
  const present =
    results.filter((r) => !r.error && r.vulnerable && !r.exploitable).length;
  const clean = results.length - errors - exploitable - present;

  let md = `# Java4Shell Scan (CVE-2026-114938)\n\n`;
  md +=
    `**${results.length}** target(s): **${exploitable}** reachable (affected runtime on an AVX-512 VBMI CPU), **${present}** with an affected runtime the CPU cannot reach, **${clean}** clean`;
  if (errors > 0) md += `, **${errors}** unreachable`;
  md += `\n\n`;

  md += `| Target | CPU | Runtimes | Affected | Worst | Risk | Action |\n`;
  md += `| ------ | --- | -------- | -------- | ----- | ---- | ------ |\n`;
  for (const r of results) {
    md += `| ${cell(r.target)} | ${
      r.error ? "—" : cell(r.cpu.status)
    } | ${r.findings.length} | ${count(r, AFFECTED)} | ${
      worstVerdict(r)
    } | ${r.riskLevel.toUpperCase()} | ${r.action} |\n`;
  }

  const attention = results.flatMap((r) =>
    r.findings.filter((f) => AFFECTED.includes(f.verdict)).map((f) => ({
      r,
      f,
    }))
  );
  if (attention.length > 0) {
    md += `\n## Affected runtimes\n\n`;
    md +=
      `| Target | Kind | Path | Vendor/Version | Verdict | Fixed in | Action |\n`;
    md +=
      `| ------ | ---- | ---- | -------------- | ------- | -------- | ------ |\n`;
    for (const { r, f } of attention) {
      md += `| ${cell(r.target)} | ${f.kind} | ${cell(f.path)} | ${
        cell(f.name)
      } | ${f.verdict} | ${f.fixedVersion ?? "—"} | ${f.action} |\n`;
    }
  }

  const vendor = results.flatMap((r) =>
    r.findings.filter((f) =>
      f.verdict === "check-vendor" || f.verdict === "unknown"
    )
      .map((f) => ({ r, f }))
  );
  if (vendor.length > 0) {
    md += `\n## Check by hand\n\n`;
    for (const { r, f } of vendor) {
      md += `- ${text(r.target)}: ${text(f.name)} (${text(f.path)}) — ${
        cell(f.verdict)
      }\n`;
    }
  }

  const mitigated = results.flatMap((r) =>
    r.findings.filter((f) => f.verdict === "mitigated").map((f) =>
      `${r.target}: ${f.name} runs with the intrinsic disabled (stopgap in place; still patch)`
    )
  );
  if (mitigated.length > 0) {
    md += `\n## Already mitigated at runtime\n\n`;
    for (const m of mitigated) md += `- ${text(m)}\n`;
  }

  const exposure = results.flatMap((r) =>
    r.exposure.exposedListeners.map((l) =>
      `${r.target}: ${l.process ?? "a service"} listens publicly on ${l.local}`
    )
  );
  if (exposure.length > 0) {
    md += `\n## Exposure\n\n`;
    for (const e of uniq(exposure)) md += `- ${text(e)}\n`;
  }

  const recs = uniq(results.flatMap((r) => r.recommendations));
  if (recs.length > 0) {
    md += `\n## Recommendations\n\n`;
    for (const rec of recs) md += `- ${text(rec)}\n`;
  }

  const notChecked = uniq(
    results.flatMap((r) => r.notChecked.map((n) => `${r.target}: ${n}`)),
  );
  if (notChecked.length > 0) {
    md += `\n## Not checked\n\n`;
    for (const n of notChecked) md += `- ${text(n)}\n`;
  }

  const stopgaps = uniq(results.flatMap((r) => r.stopgaps));
  if (stopgaps.length > 0) {
    md += `\n## Stopgaps until every JVM runs a fixed build\n\n`;
    for (const s of stopgaps) md += `- ${text(s)}\n`;
  }

  const actionable = results.filter(needsHostAction).map(hostsEntry);
  if (actionable.length > 0) {
    md += `\n## Next step\n\n`;
    md +=
      "Run mitigate to get the exact remediation script (it changes nothing itself):\n\n";
    md += command(name, "mitigate", actionable);
  }

  // The vendors that have shipped a fix come from the advisory's snapshot
  // (CPU_TRACKING_VENDORS), not from this scan's findings — so the footer is
  // accurate regardless of what any one scan found, and never names a process.
  const shipped = [...CPU_TRACKING_VENDORS]
    .map((v) => SHIPPED_LABEL[v] ?? v)
    .sort();
  md += `\n${
    shipped.join(" and ")
  } have shipped fixed CPU builds; other distributions had not shipped at the snapshot ${
    results[0].advisorySnapshot
  }, so they rate no-fix-released. The bug is only reachable on x86-64 with AVX-512 VBMI. No indicators of compromise have been published.\n`;

  return {
    markdown: md,
    json: results.map((r) => ({
      target: r.target,
      hostname: r.hostname,
      cpu: r.error ? null : r.cpu.status,
      riskLevel: r.riskLevel,
      action: r.action,
      vulnerable: r.vulnerable,
      exploitable: r.exploitable,
      verdict: worstVerdict(r),
      runtimes: r.findings.length,
      affected: count(r, AFFECTED),
      error: r.error,
    })),
  };
}

function mitigateReport(results: Status[], name: string) {
  let md = `# Java4Shell (CVE-2026-114938) Remediation Plan\n\n`;
  md +=
    "mitigate does not change the host. Review each saved script and run it as root.\n\n";
  md += `| Target | Outcome | Risk | Action |\n`;
  md += `| ------ | ------- | ---- | ------ |\n`;
  for (const r of results) {
    const m = r.mitigation;
    md += `| ${cell(r.target)} | ${
      r.error ? "ERROR" : m?.outcome ?? "—"
    } | ${r.riskLevel.toUpperCase()} | ${r.action} |\n`;
  }

  for (const r of results) {
    const m = r.mitigation;
    if (r.error) {
      md += `\n## ${cell(r.target)}\n\n- ${cell(r.error)}\n`;
      continue;
    }
    if (!m || (m.steps.length === 0 && m.notes.length === 0 && !m.script)) {
      continue;
    }
    md += `\n## ${cell(r.target)}\n\n`;
    if (m.steps.length > 0) {
      md += "Planned commands (run the script to apply):\n\n```\n";
      for (const s of m.steps) md += `${s.command}\n`;
      md += "```\n";
    }
    for (const n of m.notes) md += `- ${text(n)}\n`;
    if (m.script) {
      md +=
        `\nSaved script (${m.script.shell}):\n\n\`\`\`\n${m.script.text}\`\`\`\n`;
    }
  }

  const reached = results.filter((r) => !r.error);
  if (reached.length > 0) {
    const targets = reached.map(hostsEntry);
    md += "\nAfter applying, verify with:\n\n";
    md += targets.every(isLocal) || reached.every((r) => r.inContainer)
      ? command(name, "scan", [])
      : command(name, "scanFleet", targets);
  }

  return {
    markdown: md,
    json: results.map((r) => ({
      target: r.target,
      outcome: r.error ? "error" : r.mitigation?.outcome ?? null,
      riskLevel: r.riskLevel,
      action: r.action,
    })),
  };
}
