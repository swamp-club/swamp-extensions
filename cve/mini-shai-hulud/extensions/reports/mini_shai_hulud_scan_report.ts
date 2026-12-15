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
 * Report extension for Mini Shai-Hulud supply chain scan results.
 *
 * Renders a simple CSV-style table: package name, version, status
 * (clean / COMPROMISED). For a scanTree run it also lists the lockfiles and
 * directories that could not be scanned, from the run's summary record.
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

interface TreeFile {
  path: string;
  status: "scanned" | "error";
  totalPackages: number | null;
  compromisedCount: number | null;
  error: string | null;
}

interface ScanSummary {
  filesFound: number;
  filesScanned: number;
  totalPackages: number;
  totalCompromised: number;
  files: TreeFile[];
  walkErrors: { path: string; error: string }[];
}

interface PackageResult {
  name: string;
  version: string;
  status: "clean" | "COMPROMISED";
}

interface ScanResult {
  scanTimestamp: string;
  lockfilePath: string;
  lockfileFormat: string;
  totalPackages: number;
  compromisedCount: number;
  cleanCount: number;
  packages: PackageResult[];
}

/** Makes text safe for one markdown table cell. */
function cell(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(
    /\r?\n/g,
    " ",
  );
}

export const report = {
  name: "@swamp/cve/mini-shai-hulud-report",
  description: "Reports on Mini Shai-Hulud npm supply chain scan results",
  scope: "method",
  labels: ["security", "supply-chain"],
  execute: async (context: ReportContext) => {
    if (String(context.modelType) !== "@swamp/cve/mini-shai-hulud") {
      return { markdown: "", json: {} };
    }

    const isSpec = (h: DataHandle, specName: string) =>
      h.specName === specName ||
      h.metadata?.tags?.specName === specName ||
      h.tags?.specName === specName;
    const read = async <T>(handle: DataHandle): Promise<T | null> => {
      const raw = await context.dataRepository.getContent(
        context.modelType,
        context.modelId,
        handle.name,
        handle.version,
      );
      if (!raw) return null;
      try {
        return JSON.parse(new TextDecoder().decode(raw)) as T;
      } catch {
        // Skip corrupted data handles
        return null;
      }
    };

    const allResults: ScanResult[] = [];
    for (const handle of context.dataHandles) {
      if (!isSpec(handle, "scanResult")) continue;
      const result = await read<ScanResult>(handle);
      if (result) allResults.push(result);
    }

    // A scanTree run also writes a summary: the lockfiles and directories it
    // could not scan are only in there.
    let summary: ScanSummary | null = null;
    let hasSummaryHandle = false;
    for (const handle of context.dataHandles) {
      if (!isSpec(handle, "scanSummary")) continue;
      hasSummaryHandle = true;
      summary = await read<ScanSummary>(handle) ?? summary;
    }
    // A scanTree run wrote a summary that cannot be read: what it could not
    // check is unknown, so the result can be neither CLEAN nor empty.
    const summaryUnreadable = hasSummaryHandle && summary === null;

    if (allResults.length === 0 && summary === null && !summaryUnreadable) {
      return { markdown: "", json: {} };
    }

    let md = "# Mini Shai-Hulud Supply Chain Scan\n\n";

    for (const result of allResults) {
      md += `## ${result.lockfilePath}\n\n`;
      md += `| Package | Version | Status |\n`;
      md += `| ------- | ------- | ------ |\n`;
      for (const pkg of result.packages) {
        md += `| ${pkg.name} | ${pkg.version} | ${pkg.status} |\n`;
      }
      md += "\n";
    }

    const failedFiles = summary?.files.filter((f) => f.status === "error") ??
      [];
    const walkErrors = summary?.walkErrors ?? [];
    if (failedFiles.length > 0 || walkErrors.length > 0) {
      md += `## Not scanned\n\n`;
      md += `| Path | Error |\n`;
      md += `| ---- | ----- |\n`;
      for (const f of failedFiles) {
        md += `| ${cell(f.path)} | ${cell(f.error ?? "unknown error")} |\n`;
      }
      for (const w of walkErrors) {
        md += `| ${cell(w.path)} | ${cell(w.error)} |\n`;
      }
      md += "\n";
    }

    // A scanTree summary also counts files that were scanned but whose
    // record could not be saved, so its totals win when it is present.
    const totalCompromised = summary?.totalCompromised ??
      allResults.reduce((sum, r) => sum + r.compromisedCount, 0);
    const totalPackages = summary?.totalPackages ??
      allResults.reduce((sum, r) => sum + r.totalPackages, 0);

    md += `---\n\n`;

    if (totalCompromised > 0) {
      md += `## VULNERABLE\n\n`;
      md +=
        `**${totalCompromised}** of **${totalPackages}** package(s) compromised in the May 2026 Mini Shai-Hulud attack.\n\n`;
      md += `- Remove or downgrade affected packages immediately\n`;
      md +=
        `- Check for credential exfiltration (the payload harvests secrets and CI tokens)\n`;
      md += `- Rotate any secrets that may have been exposed\n`;
      md +=
        `- See: https://safedep.io/mini-shai-hulud-strikes-again-314-npm-packages-compromised/\n`;
    } else if (failedFiles.length > 0 || walkErrors.length > 0) {
      // Nothing compromised in what was scanned, but a scanTree run could not
      // check everything: CLEAN would claim more than the scan showed.
      const unchecked: string[] = [];
      if (failedFiles.length > 0) {
        unchecked.push(
          `**${failedFiles.length}** lockfile(s) could not be scanned or saved`,
        );
      }
      if (walkErrors.length > 0) {
        unchecked.push(
          `**${walkErrors.length}** path(s) could not be searched`,
        );
      }
      md += `## INCOMPLETE\n\n`;
      md +=
        `No compromised packages found in the **${totalPackages}** package(s) scanned, but ${
          unchecked.join(" and ")
        }. Fix or check them (see **Not scanned** above) before treating this result as clean.\n`;
    } else if (summaryUnreadable) {
      md += `## INCOMPLETE\n\n`;
      md +=
        `No compromised packages found in the **${totalPackages}** package(s) scanned, but this run's summary record could not be read, so it is not known whether every lockfile was checked. Re-run scanTree before treating this result as clean.\n`;
    } else {
      md +=
        `## CLEAN\n\n**${totalPackages}** packages scanned. No compromised packages found.\n`;
    }

    if (summary !== null) {
      md +=
        `\n**${summary.filesScanned}** of **${summary.filesFound}** lockfile(s) scanned`;
      md += failedFiles.length > 0
        ? `; **${failedFiles.length}** could not be scanned`
        : "";
      md += walkErrors.length > 0
        ? `; **${walkErrors.length}** path(s) could not be searched`
        : "";
      md += ".";
      if (failedFiles.length > 0 || walkErrors.length > 0) {
        md += " See **Not scanned** above.";
      }
      md += "\n";
    }

    return {
      markdown: md,
      json: [
        ...allResults.map((r) => ({
          lockfilePath: r.lockfilePath,
          totalPackages: r.totalPackages,
          compromisedCount: r.compromisedCount,
          cleanCount: r.cleanCount,
          status: r.compromisedCount > 0 ? "VULNERABLE" : "CLEAN",
        })),
        ...failedFiles.map((f) => ({
          lockfilePath: f.path,
          totalPackages: f.totalPackages,
          compromisedCount: f.compromisedCount,
          cleanCount: null,
          // Scanned but not saved: a compromised file must still read as
          // VULNERABLE to anything filtering on status.
          status: (f.compromisedCount ?? 0) > 0 ? "VULNERABLE" : "ERROR",
          error: f.error,
        })),
        ...walkErrors.map((w) => ({
          path: w.path,
          status: "NOT_SEARCHED",
          error: w.error,
        })),
        // Without this row, a JSON reader would see only CLEAN rows (or none)
        // for a run whose markdown verdict is INCOMPLETE.
        ...(summaryUnreadable
          ? [{
            status: "SUMMARY_UNREADABLE",
            error:
              "the scanTree summary record could not be read, so it is not known whether every lockfile was checked",
          }]
          : []),
      ],
    };
  },
};
