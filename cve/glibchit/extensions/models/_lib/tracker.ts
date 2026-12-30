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
 * Distribution fixed-version tracker for CVE-2026-136270. Distributions
 * backport the fix into their glibc package without changing glibc's upstream
 * version, so `ldd --version` cannot tell patched from vulnerable: the package
 * release can. This maps each distribution release to the first glibc package
 * release its vendor shipped with the fix, read from the vendor pages on
 * {@link TRACKER_SNAPSHOT}.
 *
 * A release the tracker does not list reads `unknown`, never `patched`.
 *
 * @module
 */

import { compareDebVersions, compareRpmVersions } from "./versions.ts";
import type { PatchStateT } from "./schemas.ts";

/** When the tracker data below was read from the vendor pages. */
export const TRACKER_SNAPSHOT = "2026-12-30";

type Fixed = {
  kind: "fixed";
  /** First fixed package release, as dpkg-query or rpm print it. */
  fixed: string;
  advisory: string;
};

/** The vendor lists the release as affected and has shipped no fix. */
type NoFix = { kind: "no-fix"; note: string };

/** The vendor's data cannot settle it (no entry, or extended support). */
type Undecided = { kind: "undecided"; note: string };

type Entry = Fixed | NoFix | Undecided;

const fixed = (v: string, advisory: string): Fixed => ({
  kind: "fixed",
  fixed: v,
  advisory,
});

/** Debian, by VERSION_CODENAME (testing and sid both report the testing codename). */
export const DEBIAN: Record<string, Entry> = {
  bookworm: fixed("2.36-9+deb12u15", "DLA-4975-1"),
  trixie: fixed("2.41-12+deb13u6", "DSA-6693-1"),
  // Debian lists 2.43-9 as the first fixed release in unstable; forky
  // (2.44-6) and sid (2.44-7) are the releases each suite carried when
  // read. Testing and sid both report the forky codename, so the stricter
  // forky release is the floor for both: a build between 2.43-9 and 2.44-5
  // reads unpatched, never a false patched.
  forky: fixed("2.44-6", "Debian security tracker"),
  bullseye: {
    kind: "undecided",
    note:
      "Debian's security tracker has no bullseye (11) entry; its LTS support has ended, and an Extended LTS build cannot be told apart by version",
  },
};

/** Debian VERSION_ID to codename, for images whose os-release lacks a codename. */
export const DEBIAN_CODENAMES: Record<string, string> = {
  "11": "bullseye",
  "12": "bookworm",
  "13": "trixie",
};

const UBUNTU_EOL: NoFix = {
  kind: "no-fix",
  note:
    "Ubuntu lists this release as vulnerable with no fix in its standard archive",
};

/** Ubuntu, by VERSION_ID (USN-9730-1). */
export const UBUNTU: Record<string, Entry> = {
  "26.10": fixed("2.44-1ubuntu2.2", "USN-9730-1"),
  "26.04": fixed("2.43-2ubuntu2.8", "USN-9730-1"),
  "24.04": fixed("2.39-0ubuntu8.13", "USN-9730-1"),
  "22.04": fixed("2.35-0ubuntu3.19", "USN-9730-1"),
  "20.04": UBUNTU_EOL,
  "18.04": UBUNTU_EOL,
  "16.04": UBUNTU_EOL,
};

type RhelFix = Fixed & { minor: number };

/** Red Hat Enterprise Linux, by major release. */
export const RHEL: Record<string, RhelFix | NoFix> = {
  "10": {
    ...fixed("2.39-147.el10_3.2", "RHSA-2026:110775"),
    minor: 3,
  },
  "9": { ...fixed("2.34-290.el9_9.2", "RHSA-2026:110819"), minor: 9 },
  "8": { ...fixed("2.28-251.el8_10.55", "RHSA-2026:110773"), minor: 10 },
  "7": {
    kind: "no-fix",
    note: "Red Hat lists RHEL 7 (extended life) as affected with no fix",
  },
  "6": {
    kind: "no-fix",
    note: "Red Hat lists RHEL 6 (extended life) as affected with no fix",
  },
};

/** Amazon Linux, by VERSION_ID. */
export const AMAZON: Record<string, Entry> = {
  "2": fixed("2.26-64.amzn2.0.9", "ALAS2-2026-4212"),
  "2023": fixed("2.34-231.amzn2023.0.8", "ALAS2023-2026-3597"),
};

const SLE_15_SP6 = fixed("2.38-150600.14.67.1", "SUSE-SU-2026:6190-1");
const SLE_15_SP3 = fixed("2.31-150300.117.1", "SUSE-SU-2026:6287-1");
const SUSE_PENDING: NoFix = {
  kind: "no-fix",
  note: "SUSE lists this release as affected, with its fix in progress",
};

/** SUSE and openSUSE, by os-release ID then VERSION_ID. */
export const SUSE: Record<string, Record<string, Entry>> = {
  sles: {
    "16.1": SUSE_PENDING,
    "16.0": SUSE_PENDING,
    "15.7": SLE_15_SP6,
    "15.6": SLE_15_SP6,
    "15.5": SLE_15_SP3,
    "11.4": fixed("2.11.3-17.110.64.2", "SUSE-SU-2026:6157-1"),
  },
  "opensuse-leap": {
    "16.0": SUSE_PENDING,
    "15.6": SLE_15_SP6,
    "15.3": SLE_15_SP3,
  },
  "sle-micro": {
    "5.5": SLE_15_SP3,
    "5.4": SLE_15_SP3,
  },
  "sl-micro": {
    "6.2": SUSE_PENDING,
    "6.1": fixed("2.38-slfo.1.1_12.1", "SUSE-SU-2026:25903-1"),
    "6.0": fixed("2.38-159998.2.1", "SUSE-SU-2026:25485-1"),
  },
};
SUSE.sles_sap = SUSE.sles;

/** RHEL rebuilds whose builds at or past Red Hat's fixed release carry it. */
export const RHEL_REBUILDS = new Set(["rocky", "almalinux", "ol"]);

/**
 * A rebuild's glibc release in Red Hat's terms. Oracle Linux inserts its own
 * `.0.N` after Red Hat's base release (2.28-251.0.1.el8_10.54 rebuilds
 * 2.28-251.el8_10.54); rpm sorts that numeric segment above Red Hat's `el`,
 * so it must go before comparing. Suffixes after the el tag (AlmaLinux's
 * `.alma.1`) already sort after the release they rebuild.
 */
export function rebuildBase(version: string): string {
  return version.replace(/\.0\.\d+(?=\.el\d)/, "");
}

export type TrackerResult = {
  patch: PatchStateT;
  fixed: string | null;
  advisory: string | null;
  reason: string;
};

export type TrackerInput = {
  id: string;
  versionId: string;
  codename: string;
  pkgManager: string;
  /** The installed glibc package releases; the lowest is graded. */
  pkgVersions: string[];
};

function lowest(versions: string[], cmp: (a: string, b: string) => number) {
  return [...versions].sort(cmp)[0];
}

/**
 * The installed release that is graded when several architectures are
 * installed: the lowest, compared as the tracker compares it (an Oracle
 * `.0.N` set aside). The status reports this same release.
 */
export function lowestInstalled(
  pkgManager: string,
  versions: string[],
): string | undefined {
  if (versions.length === 0) return undefined;
  return pkgManager === "dpkg" ? lowest(versions, compareDebVersions) : lowest(
    versions,
    (a, b) => compareRpmVersions(rebuildBase(a), rebuildBase(b)),
  );
}

function grade(
  entry: Entry | undefined,
  installed: string | undefined,
  cmp: (a: string, b: string) => number,
  label: string,
): TrackerResult {
  if (!entry) {
    return {
      patch: "unknown",
      fixed: null,
      advisory: null,
      reason: `No fixed glibc release is tracked for ${label}`,
    };
  }
  if (entry.kind === "undecided") {
    return {
      patch: "unknown",
      fixed: null,
      advisory: null,
      reason: entry.note,
    };
  }
  if (entry.kind === "no-fix") {
    return {
      patch: "unpatched",
      fixed: null,
      advisory: null,
      reason: `${entry.note} (${label})`,
    };
  }
  if (!installed) {
    return {
      patch: "unknown",
      fixed: entry.fixed,
      advisory: entry.advisory,
      reason:
        `The installed glibc package release could not be read; ${label} is fixed in ${entry.fixed}`,
    };
  }
  const ok = cmp(installed, entry.fixed) >= 0;
  return {
    patch: ok ? "patched" : "unpatched",
    fixed: entry.fixed,
    advisory: entry.advisory,
    reason: `glibc ${installed} is ${
      ok ? "at or past" : "older than"
    } ${entry.fixed}, the fix for ${label} (${entry.advisory})`,
  };
}

/** The RHEL minor release a package was built for: el9_9 is 9, plain el9 is null. */
export function elMinor(release: string): number | null {
  const m = release.match(/\.el\d+_(\d+)/);
  return m ? Number(m[1]) : null;
}

/** Grades the installed glibc package against the distribution's fix. */
export function trackerVerdict(t: TrackerInput): TrackerResult {
  const id = t.id.toLowerCase();
  const major = t.versionId.split(".")[0];
  if (t.pkgManager === "dpkg") {
    const installed = lowestInstalled("dpkg", t.pkgVersions);
    if (id === "debian") {
      const codename = t.codename || DEBIAN_CODENAMES[major] || "";
      return grade(
        DEBIAN[codename],
        installed,
        compareDebVersions,
        `Debian ${codename || t.versionId || "(release unknown)"}`,
      );
    }
    if (id === "ubuntu") {
      const entry = UBUNTU[t.versionId];
      // An Ubuntu Pro (ESM) build may carry a fix the public archive lacks.
      if (entry?.kind === "no-fix" && installed && /esm/.test(installed)) {
        return {
          patch: "unknown",
          fixed: null,
          advisory: null,
          reason:
            `glibc ${installed} is an Ubuntu Pro (ESM) build; no ESM fix is tracked for Ubuntu ${t.versionId}`,
        };
      }
      return grade(
        entry,
        installed,
        compareDebVersions,
        `Ubuntu ${t.versionId}`,
      );
    }
    return grade(
      undefined,
      installed,
      compareDebVersions,
      `${id || "this"} ${t.versionId}`.trim(),
    );
  }
  if (t.pkgManager === "rpm") {
    const installed = lowestInstalled("rpm", t.pkgVersions);
    if (id === "rhel") return gradeRhel(t, installed, major);
    if (RHEL_REBUILDS.has(id)) {
      const entry = RHEL[major];
      if (entry?.kind === "fixed" && installed) {
        if (compareRpmVersions(rebuildBase(installed), entry.fixed) >= 0) {
          return {
            patch: "patched",
            fixed: entry.fixed,
            advisory: entry.advisory,
            reason:
              `glibc ${installed} is at or past Red Hat's fix ${entry.fixed} (${entry.advisory}), which this rebuild follows`,
          };
        }
        return {
          patch: "unknown",
          fixed: entry.fixed,
          advisory: entry.advisory,
          reason:
            `glibc ${installed} is below Red Hat's fix ${entry.fixed}; ${id}'s own fixed release is not tracked`,
        };
      }
      if (entry?.kind === "no-fix") {
        return grade(entry, installed, compareRpmVersions, `${id} ${major}`);
      }
      return grade(undefined, installed, compareRpmVersions, `${id} ${major}`);
    }
    if (id === "centos" && (major === "7" || major === "6")) {
      return grade(
        RHEL[major],
        installed,
        compareRpmVersions,
        `CentOS ${major}`,
      );
    }
    if (id === "amzn") {
      return grade(
        AMAZON[t.versionId],
        installed,
        compareRpmVersions,
        `Amazon Linux ${t.versionId}`,
      );
    }
    if (SUSE[id]) {
      return grade(
        SUSE[id][t.versionId],
        installed,
        compareRpmVersions,
        `${id} ${t.versionId}`,
      );
    }
    return grade(
      undefined,
      installed,
      compareRpmVersions,
      `${id || "this"} ${t.versionId}`.trim(),
    );
  }
  return grade(
    undefined,
    undefined,
    compareDebVersions,
    `${id || "this distribution"}`,
  );
}

/**
 * RHEL: one fix per major release, on the latest minor stream. A host pinned
 * to an older minor release (Extended Update Support) whose glibc was built
 * for that minor gets its fix, if any, on its own stream, which Red Hat had
 * not published, so it reads unknown rather than unpatched.
 */
function gradeRhel(
  t: TrackerInput,
  installed: string | undefined,
  major: string,
): TrackerResult {
  const entry = RHEL[major];
  const result = grade(entry, installed, compareRpmVersions, `RHEL ${major}`);
  if (
    result.patch !== "unpatched" || entry?.kind !== "fixed" || !installed
  ) {
    return result;
  }
  const builtFor = elMinor(installed);
  const hostMinor = Number(t.versionId.split(".")[1] ?? NaN);
  if (builtFor !== null && builtFor < entry.minor && builtFor === hostMinor) {
    return {
      patch: "unknown",
      fixed: entry.fixed,
      advisory: entry.advisory,
      reason:
        `glibc ${installed} is built for RHEL ${major}.${builtFor}, an Extended Update Support stream; Red Hat's fix ${entry.fixed} is for ${major}.${entry.minor} and no fix for ${major}.${builtFor} is tracked`,
    };
  }
  return result;
}
