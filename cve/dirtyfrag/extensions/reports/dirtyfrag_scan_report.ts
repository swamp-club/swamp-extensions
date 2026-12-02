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
 * Report extension for Dirty Frag vulnerability scan and mitigation results.
 *
 * Renders scan output as a markdown summary table with risk levels, IOCs,
 * and actionable next-step commands. Handles both scan/scanFleet and
 * mitigate method output.
 *
 * @module
 */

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
  definition?: { name?: string };
  globalArgs?: Record<string, unknown>;
  methodName: string;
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

const LOCAL_HOSTS = ["localhost", "127.0.0.1", "::1"];

/** The model that ran, which is what the suggested commands must target. */
function modelNameOf(context: ReportContext): string {
  return context.definition?.name ?? context.modelId;
}

/** Only scan reaches a container; scanFleet and mitigate always use SSH. */
function scannedDocker(context: ReportContext): boolean {
  const g = context.globalArgs ?? {};
  return context.methodName === "scan" &&
    [g.dockerContainer, g.dockerImage].some((v) =>
      typeof v === "string" && v.length > 0
    );
}

/** The address a host was scanned at, as user@host when the hosts entry gave
 * its own user; status written before 2026.10.22.2 carries only the hostname. */
function addressOf(
  r: { targetHost?: string; hostname: string; sshUser?: string },
): string {
  const address = r.targetHost ?? r.hostname;
  return r.sshUser ? `${r.sshUser}@${address}` : address;
}

/**
 * A copy-pasteable command for the model that ran, against the addresses its
 * results were scanned at. mitigate cannot reach into a container, so a
 * Docker scan gets a note instead of a command.
 */
function suggestCommand(
  context: ReportContext,
  hosts: string[],
  localMethod: string,
  remoteMethod: string,
  extraInputs = "",
): string {
  if (scannedDocker(context)) {
    return "Containers share the Docker host's kernel: apply the mitigation " +
      "on the Docker host itself, not the container.\n";
  }
  const modelName = modelNameOf(context);
  const command = hosts.every((h) => LOCAL_HOSTS.includes(h))
    ? `swamp behavior run ${modelName} ${localMethod}${extraInputs}`
    : `swamp behavior run ${modelName} ${remoteMethod} --input hosts=${
      hosts.join(",")
    }${extraInputs}`;
  return "```\n" + command + "\n```\n";
}

/**
 * One CVE's cell. A kernel with the vendor fix is Patched; an exposed one is
 * Mitigated when blocklisted, Unknown when its patch state could not be
 * decided, and Vulnerable otherwise. Status written before 2026.12.02.1 has
 * no patchState and reads as it always did.
 */
function cveCell(
  cve: { affected: boolean; patched: boolean; patchState?: string },
  blocklisted: boolean,
): string {
  if (cve.patched) return "Patched";
  if (!cve.affected) return "N/A";
  if (blocklisted) return "Mitigated";
  if (cve.patchState === "unknown") return "Unknown";
  return "Vulnerable";
}

export const report = {
  name: "@swamp/cve/dirtyfrag-report",
  description:
    "Reports on Dirty Frag vulnerability scan and mitigation results",
  scope: "method",
  labels: ["security", "vulnerability"],
  execute: async (context: ReportContext) => {
    if (String(context.modelType) !== "@swamp/cve/dirtyfrag") {
      return { markdown: "", json: {} };
    }

    const handles = context.dataHandles.filter((h: DataHandle) =>
      h.specName === "status" ||
      (h.metadata?.tags?.specName === "status") ||
      (h.tags?.specName === "status")
    );
    if (handles.length === 0) {
      return { markdown: "", json: {} };
    }

    const allResults = [];
    for (const handle of handles) {
      const raw = await context.dataRepository.getContent(
        context.modelType,
        context.modelId,
        handle.name,
        handle.version,
      );
      if (raw) {
        allResults.push(JSON.parse(new TextDecoder().decode(raw)));
      }
    }

    if (allResults.length === 0) {
      return { markdown: "", json: {} };
    }

    // --- Mitigate report ---
    if (context.methodName === "mitigate") {
      // Every dry-run summary starts with "Dry run", whichever host failed.
      const isDryRun = allResults.some((r) => r.summary.startsWith("Dry run"));

      let md = "";

      if (isDryRun) {
        md += `# Dirty Frag Mitigation: DRY RUN\n\n`;
      } else {
        md += `# Dirty Frag Mitigation: APPLIED\n\n`;
      }

      md += `| Host | Kernel | Status |\n`;
      md += `| ---- | ------ | ------ |\n`;
      for (const r of allResults) {
        let status;
        if (r.summary.includes("failed")) status = "FAILED";
        else if (!r.vulnerable) status = "SKIPPED (not vulnerable)";
        else if (isDryRun) status = "DRY RUN";
        else status = "APPLIED";
        md += `| ${r.hostname} | ${r.kernelVersion} | ${status} |\n`;
      }

      md += `\n## Commands${
        isDryRun ? " (will execute with dryRun=false)" : ""
      }\n\n`;
      md += `| Step | Command | Purpose |\n`;
      md += `| ---- | ------- | ------- |\n`;
      md +=
        `| 1 | \`printf 'install esp4 /bin/false\\n...' \\| sudo -n -- tee /etc/modprobe.d/dirtyfrag.conf\` | Blocklist esp4/esp6/rxrpc modules |\n`;
      md +=
        `| 2 | \`sudo -n -- rmmod esp4\` (likewise esp6, rxrpc; only if listed in /proc/modules) | Unload modules from running kernel |\n`;
      md +=
        `| 3 | \`echo 3 \\| sudo -n -- tee /proc/sys/vm/drop_caches\` | Flush page cache (clears corrupted entries) |\n\n`;
      md +=
        `Commands run as root directly, or through \`sudo -n\` (never prompts) for other users.\n\n`;

      const allHosts = allResults.map(addressOf);

      if (isDryRun) {
        md += "To apply:\n\n";
        md += suggestCommand(
          context,
          allHosts,
          "mitigate",
          "mitigate",
          " --input dryRun=false",
        );
      } else {
        md += "Verify with:\n\n";
        md += suggestCommand(context, allHosts, "scan", "scanFleet");
      }

      return {
        markdown: md,
        json: allResults.map((r) => ({
          hostname: r.hostname,
          dryRun: isDryRun,
          applied: !isDryRun && !r.summary.includes("failed"),
        })),
      };
    }

    // --- Scan / scanFleet report ---
    const vulnCount = allResults.filter((r) => r.vulnerable).length;
    const cleanCount = allResults.length - vulnCount;
    const compromisedCount =
      allResults.filter((r) =>
        r.indicators.suPageCacheCorrupted ||
        r.indicators.passwdPageCacheCorrupted
      ).length;

    let md = `# Dirty Frag Scan Results\n\n`;
    md +=
      `**${allResults.length}** hosts scanned: **${vulnCount}** vulnerable, **${cleanCount}** clean`;
    if (compromisedCount > 0) md += `, **${compromisedCount}** compromised`;
    md += `\n\n`;

    md +=
      `| Host | Kernel | Risk | ESP (43284) | RxRPC (43500) | IOCs | Status |\n`;
    md +=
      `| ---- | ------ | ---- | ----------- | ------------- | ---- | ------ |\n`;

    for (const r of allResults) {
      const risk = r.riskLevel.toUpperCase();
      const esp = cveCell(r.cve202643284, r.mitigations.espModulesBlocklisted);
      const rxrpc = cveCell(
        r.cve202643500,
        r.mitigations.rxrpcModuleBlocklisted,
      );
      const iocs = [];
      if (r.indicators.suPageCacheCorrupted) iocs.push("su corrupted");
      if (r.indicators.passwdPageCacheCorrupted) iocs.push("passwd corrupted");
      if (r.indicators.suspiciousXfrmSAs) iocs.push("XFRM SAs");
      if (r.indicators.rxrpcKeysFound) iocs.push("rxrpc keys");
      const iocStr = iocs.length > 0 ? iocs.join(", ") : "None";
      const status = r.vulnerable ? "VULNERABLE" : "CLEAN";

      md +=
        `| ${r.hostname} | ${r.kernelVersion} | ${risk} | ${esp} | ${rxrpc} | ${iocStr} | ${status} |\n`;
    }

    // Status from before 2026.10.24.1 has no xfrmSAsChecked; say nothing.
    const xfrmUnchecked = allResults
      .filter((r) => r.indicators.xfrmSAsChecked === false)
      .map((r) => r.hostname);
    if (xfrmUnchecked.length > 0) {
      md += `\nXFRM SAs not checked (needs root and iproute2): ${
        xfrmUnchecked.join(", ")
      }\n`;
    }

    if (allResults.some((r) => r.recommendations.length > 0)) {
      md += `\n## Recommendations\n\n`;
      const seen = new Set();
      for (const r of allResults) {
        for (const rec of r.recommendations) {
          if (!seen.has(rec)) {
            seen.add(rec);
            md += `- ${rec}\n`;
          }
        }
      }
    }

    if (vulnCount > 0) {
      md += `\n## Next Step\n\n`;
      md += "Run mitigate (dry run first) on vulnerable hosts:\n\n";
      const vulnHosts = allResults.filter((r) => r.vulnerable).map(addressOf);
      md += suggestCommand(
        context,
        vulnHosts,
        "mitigate",
        "mitigate",
      );
    }

    return {
      markdown: md,
      json: allResults.map((r) => ({
        vulnerable: r.vulnerable,
        riskLevel: r.riskLevel,
        hostname: r.hostname,
        kernelVersion: r.kernelVersion,
        esp: r.cve202643284.affected,
        rxrpc: r.cve202643500.affected,
        compromised: r.indicators.suPageCacheCorrupted ||
          r.indicators.passwdPageCacheCorrupted,
      })),
    };
  },
};
