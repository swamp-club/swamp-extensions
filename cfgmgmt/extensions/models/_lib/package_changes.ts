// Copyright (C) 2026 Adam Jacob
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
// What a package manager's upgrade changed, from a listing of the installed
// packages taken before it and another taken after it.

import { z } from "zod";
import type { Logger } from "./context.ts";

const kind = z.enum(["formula", "cask"]).optional().describe(
  "Homebrew only: whether the package is a formula or a cask",
);

const ChangedPackageSchema = z.object({
  name: z.string().describe("Package name"),
  version: z.string().describe("Installed version"),
  kind,
});

/** The `packageChanges` field an upgrade writes to its state record. */
export const PackageChangesSchema = z.object({
  upgraded: z.array(z.object({
    name: z.string().describe("Package name"),
    from: z.string().describe("Version before the upgrade"),
    to: z.string().describe("Version after the upgrade"),
    kind,
  })).describe("Packages that held one version before and another after"),
  installed: z.array(ChangedPackageSchema).describe(
    "Versions the upgrade added, such as new dependencies",
  ),
  removed: z.array(ChangedPackageSchema).describe(
    "Versions the upgrade removed, such as replaced or conflicting packages",
  ),
});

export type PackageChanges = z.infer<typeof PackageChangesSchema>;

/** One installed version of a package, as a listing reports it. */
export interface ListedPackage {
  name: string;
  version: string;
  kind?: "formula" | "cask";
}

function withKind<T extends object>(
  entry: T,
  k: ListedPackage["kind"],
): T & { kind?: ListedPackage["kind"] } {
  return k === undefined ? entry : { ...entry, kind: k };
}

function compare(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

function byPackage(
  a: { name: string; kind?: string; version?: string; from?: string },
  b: { name: string; kind?: string; version?: string; from?: string },
): number {
  return compare(a.name, b.name) || compare(a.kind ?? "", b.kind ?? "") ||
    compare(a.version ?? a.from ?? "", b.version ?? b.from ?? "");
}

function group(
  listing: ListedPackage[],
): Map<string, { name: string; kind?: ListedPackage["kind"]; v: Set<string> }> {
  const out = new Map<
    string,
    { name: string; kind?: ListedPackage["kind"]; v: Set<string> }
  >();
  for (const p of listing) {
    const key = `${p.kind ?? ""}\0${p.name}`;
    const g = out.get(key) ?? { name: p.name, kind: p.kind, v: new Set() };
    g.v.add(p.version);
    out.set(key, g);
  }
  return out;
}

/**
 * Compares two listings. Packages are matched by kind and name. One that
 * held exactly one version before and a different single version after was
 * upgraded. Otherwise every version only after was installed and every
 * version only before was removed, so a package that keeps several versions
 * side by side (installonly kernels, kept Homebrew kegs) is never guessed
 * at. Each list is sorted by name, then kind, then version.
 */
export function diffPackages(
  before: ListedPackage[],
  after: ListedPackage[],
): PackageChanges {
  const was = group(before);
  const now = group(after);
  const changes: PackageChanges = { upgraded: [], installed: [], removed: [] };
  for (const key of new Set([...was.keys(), ...now.keys()])) {
    const b = was.get(key);
    const a = now.get(key);
    const { name, kind: k } = (a ?? b)!;
    const gone = [...(b?.v ?? [])].filter((v) => !a?.v.has(v));
    const added = [...(a?.v ?? [])].filter((v) => !b?.v.has(v));
    if (b?.v.size === 1 && a?.v.size === 1 && gone.length === 1) {
      changes.upgraded.push(
        withKind({ name, from: gone[0], to: added[0] }, k),
      );
      continue;
    }
    for (const v of added) {
      changes.installed.push(withKind({ name, version: v }, k));
    }
    for (const v of gone) {
      changes.removed.push(withKind({ name, version: v }, k));
    }
  }
  changes.upgraded.sort(byPackage);
  changes.installed.sort(byPackage);
  changes.removed.sort(byPackage);
  return changes;
}

/**
 * The upgrade's `packageChanges`: the difference of the two listings, or
 * null, with a warning, when either could not be taken.
 */
export function upgradeChanges(
  before: ListedPackage[] | null,
  after: ListedPackage[] | null,
  logger: Logger,
  manager: string,
  host: string,
): PackageChanges | null {
  if (before && after) return diffPackages(before, after);
  logger.warn(
    "Could not list {manager} packages on {host} {when} the upgrade, so the packages it changed are not recorded",
    { manager, host, when: before ? "after" : "before" },
  );
  return null;
}

/** Counts for the upgrade's completion log line ("unknown" when null). */
export function changeCounts(
  changes: PackageChanges | null,
): Record<"upgraded" | "installed" | "removed", number | string> {
  return {
    upgraded: changes?.upgraded.length ?? "unknown",
    installed: changes?.installed.length ?? "unknown",
    removed: changes?.removed.length ?? "unknown",
  };
}
