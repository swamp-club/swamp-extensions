// Questions across instances: find a component, and export one document.

import type { InstanceRow } from "../data/source.ts";
import {
  compareVersions,
  componentMatches,
  type ComponentRow,
  exportDocument,
} from "./model.ts";

export interface FindHit {
  readonly row: InstanceRow;
  readonly component: ComponentRow;
}

export interface FindGroup {
  readonly name: string;
  readonly version: string | null;
  readonly purl: string | null;
  readonly hits: readonly FindHit[];
}

function memberKey(row: InstanceRow): string {
  return row.memberId || row.memberName;
}

/**
 * The rows Find counts: a stale share is left out when its member has a live
 * sharing instance, so a restart is not counted twice and a member wholly
 * offline still counts once with its last SBOM.
 */
export function countedRows(rows: readonly InstanceRow[]): InstanceRow[] {
  const live = new Set(
    rows.filter((r) => r.sbom !== null && !r.stale).map(memberKey),
  );
  return rows.filter((r) =>
    r.sbom !== null && (!r.stale || !live.has(memberKey(r)))
  );
}

/** grouped by name and version: names in order, each name's newest version first */
export function findComponent(
  rows: readonly InstanceRow[],
  query: string,
): FindGroup[] {
  const groups = new Map<string, { group: FindGroup; hits: FindHit[] }>();
  for (const row of countedRows(rows)) {
    if (row.sbom === null) continue;
    for (const component of row.sbom.components) {
      if (!componentMatches(component, query)) continue;
      const key = `${component.name}\u0000${component.version ?? ""}`;
      let entry = groups.get(key);
      if (entry === undefined) {
        const hits: FindHit[] = [];
        entry = {
          hits,
          group: {
            name: component.name,
            version: component.version,
            purl: component.purl,
            hits,
          },
        };
        groups.set(key, entry);
      }
      entry.hits.push({ row, component });
    }
  }
  return [...groups.values()].map((e) => e.group).sort((a, b) =>
    a.name.localeCompare(b.name) || compareVersions(b.version, a.version)
  );
}

/** one instance's CycloneDX as export text; null when it shares no document */
export function exportText(row: InstanceRow): string | null {
  if (row.sbom === null || row.document === null) return null;
  return JSON.stringify(
    exportDocument(row.document, row.memberName, row.receivedAt),
    null,
    2,
  );
}
