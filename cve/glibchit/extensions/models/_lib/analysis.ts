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
 * Turning probe output into a verdict for glib*hit (CVE-2026-136270). glibc
 * did not strip `OUTPUT_CHARSET` from the environment of setuid
 * (AT_SECURE) programs, so a local user could choose the character set a
 * translated message is converted to; the conversion could leave it
 * unterminated, and `su` then used it as a format string. The published
 * attack needs all of these at once:
 *
 *   1. glibc (musl systems, such as Alpine, do not have the bug);
 *   2. a glibc without the fix (2.45 upstream, or the distribution's
 *      backport, which only the package release shows);
 *   3. a glibc new enough for the technique (Wakefield found Amazon Linux 2
 *      and CentOS 7 too old; their fixes still apply);
 *   4. translation catalogs for a domain a setuid program reads;
 *   5. a setuid-root program, and a process that can gain privileges through
 *      it (a container run with no-new-privileges cannot).
 *
 * @module
 */

import type {
  HostActionT,
  PatchStateT,
  RiskLevelT,
  SetuidProgram,
  SignalT,
  Status,
  VerdictT,
} from "./schemas.ts";
import { compareDotted } from "./versions.ts";
import {
  lowestInstalled,
  TRACKER_SNAPSHOT,
  trackerVerdict,
} from "./tracker.ts";

export const CVE = "CVE-2026-136270";
export const FIXED_VERSION =
  "glibc 2.45 (commit 360590d3b233, GLIBC-SA-2026-0033), or the distribution's backport";

/** The first upstream glibc release with the fix. */
export const FIXED_UPSTREAM = "2.45";

/** The setuid programs the researchers used to get root. */
export const KNOWN_EXPLOITED = new Set([
  "su",
  "chfn",
  "sudo",
  "umount",
  "passwd",
]);

export type TargetKind = "local" | "container" | "image";

export type ProbeFacts = {
  hostname: string;
  uname: string;
  uid: number | null;
  os: {
    id: string;
    versionId: string;
    codename: string;
    idLike: string;
    prettyName: string;
  };
  inContainer: boolean;
  noNewPrivs: SignalT;
  libc: "glibc" | "musl" | "other" | "unknown";
  glibcVersion: string;
  pkgManager: "dpkg" | "rpm" | "pacman" | "apk" | "none";
  pkgVersions: string[];
  /** A package database found without its tool (rpm), so no release was read. */
  pkgDb: string;
  catalogs: Array<{ domain: string; path: string }>;
  catalogCount: number | null;
  catalogUnreadable: boolean;
  setuidScanned: boolean;
  /** find could not read part of a program directory. */
  setuidPartial: boolean;
  /** find was missing or lacked an option the scans use. */
  scanToolMissing: boolean;
  setuid: SetuidProgram[];
};

/** Reads the `GLIBCHIT_KEY=value` lines out of probe stdout. */
export function parseProbe(stdout: string): ProbeFacts {
  const single = new Map<string, string>();
  const pkgVersions: string[] = [];
  const catalogs: Array<{ domain: string; path: string }> = [];
  const setuid: SetuidProgram[] = [];
  for (const raw of stdout.split("\n")) {
    const m = raw.trim().match(/^GLIBCHIT_([A-Z_]+)=(.*)$/);
    if (!m) continue;
    const [, key, value] = m;
    if (key === "PKG_VERSION") {
      if (value) pkgVersions.push(value);
    } else if (key === "CATALOG") {
      const bar = value.indexOf("|");
      if (bar > 0) {
        catalogs.push({
          domain: value.slice(0, bar),
          path: value.slice(bar + 1),
        });
      }
    } else if (key === "SETUID") {
      const bar = value.lastIndexOf("|");
      const path = bar >= 0 ? value.slice(0, bar) : value;
      const uidText = bar >= 0 ? value.slice(bar + 1) : "";
      if (path && !setuid.some((s) => s.path === path)) {
        setuid.push({
          path,
          uid: /^\d+$/.test(uidText) ? Number(uidText) : null,
          knownExploited: KNOWN_EXPLOITED.has(path.split("/").pop() ?? ""),
        });
      }
    } else {
      single.set(key, value);
    }
  }

  const get = (k: string) => single.get(k) ?? "";
  const uname = get("UNAME");
  const libcRaw = get("LIBC");
  const libc: ProbeFacts["libc"] = libcRaw === "glibc" || libcRaw === "musl"
    ? libcRaw
    : uname && uname !== "Linux"
    ? "other"
    : "unknown";
  const pm = get("PKG_MANAGER");
  const pkgManager: ProbeFacts["pkgManager"] =
    pm === "dpkg" || pm === "rpm" || pm === "pacman" || pm === "apk"
      ? pm
      : "none";
  const nnp = get("NNP");
  const count = get("CATALOG_COUNT");
  return {
    hostname: get("HOSTNAME"),
    uname,
    uid: /^\d+$/.test(get("UID")) ? Number(get("UID")) : null,
    os: {
      id: get("OS_ID"),
      versionId: get("OS_VER"),
      codename: get("OS_CODENAME"),
      idLike: get("OS_ID_LIKE"),
      prettyName: get("OS_PRETTY"),
    },
    inContainer: get("CONTAINER") === "yes",
    noNewPrivs: nnp === "1" ? "yes" : nnp === "0" ? "no" : "unknown",
    libc,
    glibcVersion: get("GLIBC_VERSION"),
    pkgManager,
    pkgVersions,
    pkgDb: get("PKG_DB"),
    catalogs,
    catalogCount: /^\d+$/.test(count) ? Number(count) : null,
    catalogUnreadable: get("CATALOG_UNREADABLE") === "yes",
    setuidScanned: get("SETUID_SCAN") === "ok" ||
      get("SETUID_SCAN") === "partial",
    setuidPartial: get("SETUID_SCAN") === "partial",
    scanToolMissing: get("SCAN_TOOL") === "missing",
    setuid,
  };
}

/** Builds whose glibc the researchers found too old for their technique. */
export function techniqueTooOld(os: ProbeFacts["os"]): boolean {
  const id = os.id.toLowerCase();
  const major = os.versionId.split(".")[0];
  if (id === "amzn" && os.versionId === "2") return true;
  return ["rhel", "centos", "rocky", "almalinux", "ol", "scientific"].includes(
    id,
  ) && (major === "7" || major === "6");
}

type Decision = {
  patch: PatchStateT;
  fixed: string | null;
  advisory: string | null;
  reason: string;
};

/** Whether the installed glibc carries the fix. */
export function decidePatch(f: ProbeFacts): Decision {
  if (f.glibcVersion && compareDotted(f.glibcVersion, FIXED_UPSTREAM) >= 0) {
    return {
      patch: "patched",
      fixed: FIXED_UPSTREAM,
      advisory: "GLIBC-SA-2026-0033",
      reason:
        `glibc ${f.glibcVersion} is at or past ${FIXED_UPSTREAM}, the first release with the fix`,
    };
  }
  if (f.pkgManager === "none") {
    if (f.pkgDb) {
      return {
        patch: "unknown",
        fixed: null,
        advisory: null,
        reason:
          `A package database (${f.pkgDb}) exists that the scan does not read, so a vendor backport in glibc ${
            f.glibcVersion || "(version unknown)"
          } cannot be ruled out`,
      };
    }
    // No package manager: a source build or a minimal image with no vendor
    // to backport the fix, so the upstream version decides.
    if (f.glibcVersion) {
      return {
        patch: "unpatched",
        fixed: FIXED_UPSTREAM,
        advisory: "GLIBC-SA-2026-0033",
        reason:
          `glibc ${f.glibcVersion} is older than ${FIXED_UPSTREAM} and no package manager is installed, so no vendor backport applies`,
      };
    }
    return {
      patch: "unknown",
      fixed: null,
      advisory: null,
      reason: "Neither the glibc version nor a glibc package could be read",
    };
  }
  const t = trackerVerdict({
    id: f.os.id,
    versionId: f.os.versionId,
    codename: f.os.codename,
    pkgManager: f.pkgManager,
    pkgVersions: f.pkgVersions,
  });
  return t;
}

function upgradeCommand(f: ProbeFacts, advisory: string | null): string {
  const id = f.os.id.toLowerCase();
  if (f.pkgManager === "dpkg") {
    return "apt-get update && apt-get install --only-upgrade libc6 libc-bin";
  }
  if (id === "amzn" && f.os.versionId === "2") {
    return advisory ? `yum update --advisory ${advisory}` : "yum update glibc";
  }
  if (
    ["sles", "sles_sap", "opensuse-leap", "sle-micro", "sl-micro"].includes(id)
  ) {
    return id === "sle-micro" || id === "sl-micro"
      ? "transactional-update patch, then reboot into the new snapshot"
      : "zypper patch --cve=CVE-2026-136270";
  }
  if (id === "opensuse-tumbleweed") return "zypper dup";
  if (f.pkgManager === "rpm") {
    return id === "centos" || (id === "rhel" && f.os.versionId.startsWith("7"))
      ? "yum update glibc"
      : "dnf upgrade --refresh glibc";
  }
  if (f.pkgManager === "pacman") return "pacman -Syu";
  return "update glibc with the distribution's package manager";
}

/** The installed glibc package release graded: the lowest of them. */
export function lowestPackage(f: ProbeFacts): string | null {
  return lowestInstalled(f.pkgManager, f.pkgVersions) ?? null;
}

export type AnalyzeOptions = {
  target: string;
  targetKind: TargetKind;
  /** Why the probe could not run on the target at all. */
  unscannable?: string;
  now?: Date;
};

/** Grades the probe facts into a status. */
export function analyze(f: ProbeFacts, opts: AnalyzeOptions): Status {
  const reasons: string[] = [];
  const notChecked: string[] = [];
  const recommendations: string[] = [];
  const stopgaps: string[] = [];

  const base = {
    scanTimestamp: (opts.now ?? new Date()).toISOString(),
    target: opts.target,
    targetKind: opts.targetKind,
    hostname: f.hostname || opts.target,
    os: {
      id: f.os.id,
      versionId: f.os.versionId,
      codename: f.os.codename,
      prettyName: f.os.prettyName,
    },
    inContainer: f.inContainer || opts.targetKind !== "local",
    runAsRoot: f.uid === 0,
    cve: CVE,
    libc: f.libc,
    glibcVersion: f.glibcVersion || null,
    pkgManager: f.pkgManager,
    fixedVersion: FIXED_VERSION,
  };

  const translationDomains = [...new Set(f.catalogs.map((c) => c.domain))]
    .sort();
  const rootSetuid = f.setuid.filter((s) => s.uid === 0);

  const finish = (
    verdict: VerdictT,
    riskLevel: RiskLevelT,
    action: HostActionT,
    summary: string,
    extra: {
      patch?: Decision;
      techniqueApplies?: SignalT;
      translations?: SignalT;
      setuidRoot?: SignalT;
      noNewPrivs?: SignalT;
    } = {},
  ): Status => ({
    ...base,
    pkgVersion: lowestPackage(f),
    distroFixedVersion: extra.patch?.fixed ?? null,
    distroAdvisory: extra.patch?.advisory ?? null,
    patchState: extra.patch?.patch ?? "unknown",
    techniqueApplies: extra.techniqueApplies ?? "unknown",
    translations: extra.translations ?? "unknown",
    translationCatalogs: f.catalogCount ?? 0,
    translationDomains,
    setuidPrograms: f.setuid,
    setuidRoot: extra.setuidRoot ?? "unknown",
    noNewPrivs: extra.noNewPrivs ?? "unknown",
    verdict,
    vulnerable: verdict === "vulnerable",
    riskLevel,
    action,
    summary,
    reasons,
    notChecked,
    recommendations: [...new Set(recommendations)],
    stopgaps: [...new Set(stopgaps)],
  });

  if (opts.unscannable) {
    reasons.push(`The probe could not run: ${opts.unscannable}`);
    notChecked.push(
      opts.targetKind === "local"
        ? "everything: the scan needs sh on this machine"
        : opts.targetKind === "container"
        ? "everything: scan the image this container runs, built from its base or a debug variant that has a shell"
        : "everything: scan the image this one was built from, or its debug variant with a shell",
    );
    return finish(
      "unknown",
      "unknown",
      "investigate",
      `Could not scan: ${opts.unscannable}`,
    );
  }

  // 1. glibc at all.
  if (f.libc === "musl") {
    reasons.push("The target uses musl libc, which does not have this bug");
    return finish(
      "not-vulnerable",
      "none",
      "none",
      "musl libc: not affected",
      {
        patch: {
          patch: "not-applicable",
          fixed: null,
          advisory: null,
          reason: "",
        },
      },
    );
  }
  if (f.libc === "other") {
    reasons.push(`The target runs ${f.uname}, not Linux with glibc`);
    return finish("not-vulnerable", "none", "none", `${f.uname}: no glibc`, {
      patch: {
        patch: "not-applicable",
        fixed: null,
        advisory: null,
        reason: "",
      },
    });
  }
  if (f.libc === "unknown") {
    reasons.push("No glibc or musl libc could be identified on the target");
    notChecked.push("which C library the target uses");
    return finish("unknown", "unknown", "investigate", "libc not identified");
  }

  // 2. The fix.
  const patch = decidePatch(f);
  reasons.push(patch.reason);
  if (patch.patch === "unknown") {
    notChecked.push("whether the installed glibc carries the fix");
  }

  // 3–5. The preconditions.
  const techniqueApplies: SignalT = techniqueTooOld(f.os) ? "no" : "yes";
  if (techniqueApplies === "no") {
    reasons.push(
      `${
        f.os.prettyName || f.os.id
      } ships a glibc the researchers found too old for the published technique`,
    );
  }

  let translations: SignalT;
  if (f.catalogCount === null) {
    translations = "unknown";
    notChecked.push(
      f.scanToolMissing
        ? "installed translation catalogs (find is not installed or lacks -mindepth or -perm)"
        : "installed translation catalogs (the scan did not finish)",
    );
  } else if (f.catalogCount > 0) {
    translations = "yes";
    reasons.push(
      `${f.catalogCount} translation catalog(s) installed for ${
        translationDomains.join(", ")
      }`,
    );
  } else if (f.catalogUnreadable) {
    translations = "unknown";
    notChecked.push(
      "translation catalogs in a locale directory the scan could not read in full (scan as root)",
    );
  } else {
    translations = "no";
    reasons.push(
      "No translation catalogs are installed for the domains setuid programs read",
    );
  }

  let setuidRoot: SignalT;
  if (!f.setuidScanned) {
    setuidRoot = "unknown";
    notChecked.push(
      f.scanToolMissing
        ? "setuid programs (find is not installed or lacks -mindepth or -perm)"
        : "setuid programs (the scan did not finish)",
    );
  } else if (rootSetuid.length > 0) {
    setuidRoot = "yes";
    const known = rootSetuid.filter((s) => s.knownExploited).map((s) => s.path);
    reasons.push(
      `${rootSetuid.length} setuid-root program(s) installed${
        known.length ? `, including ${known.join(", ")}` : ""
      }`,
    );
  } else if (f.setuidPartial) {
    setuidRoot = "unknown";
    notChecked.push(
      "setuid programs in directories the scan could not read in full (scan as root)",
    );
  } else {
    setuidRoot = "no";
    reasons.push("No setuid-root program is installed");
  }

  let noNewPrivs: SignalT = "unknown";
  if (opts.targetKind === "container") {
    noNewPrivs = f.noNewPrivs;
    if (noNewPrivs === "yes") {
      reasons.push(
        "The container runs with no-new-privileges, so setuid programs do not gain root in it",
      );
    } else if (noNewPrivs === "unknown") {
      notChecked.push("whether the container runs with no-new-privileges");
    }
  } else if (
    opts.targetKind === "local" && f.inContainer && f.noNewPrivs === "yes"
  ) {
    // Only the probe's own process is known to have it; the container's
    // other processes may not, so it does not change the verdict.
    notChecked.push(
      "whether every process in this container runs with no-new-privileges (the scan's own process does)",
    );
  } else if (opts.targetKind === "image") {
    notChecked.push(
      "how containers from this image are run (no-new-privileges takes setuid away)",
    );
  }

  const extra = {
    patch,
    techniqueApplies,
    translations,
    setuidRoot,
    noNewPrivs,
  };
  const fix = opts.targetKind === "local" ? "upgrade" : "rebuild-image";
  const cmd = upgradeCommand(f, patch.advisory);
  const addFix = () => {
    recommendations.push(
      opts.targetKind === "local"
        ? `Update glibc: ${cmd}${
          patch.fixed ? ` (fixed in ${patch.fixed})` : ""
        }. No reboot is needed for this bug: every setuid program loads glibc afresh when it starts.`
        : `Rebuild the image on a base with the fixed glibc (${cmd}${
          patch.fixed ? `, fixed in ${patch.fixed}` : ""
        }) and redeploy its containers.`,
    );
  };

  if (patch.patch === "patched") {
    return finish(
      "not-vulnerable",
      "none",
      "none",
      "glibc carries the fix",
      extra,
    );
  }

  addFix();
  if (patch.patch === "unknown") {
    recommendations.push(
      `Confirm with the distribution's security tracker for ${CVE} that glibc ${
        lowestPackage(f) ?? f.glibcVersion
      } carries the fix (tracker snapshot ${TRACKER_SNAPSHOT}).`,
    );
  }

  const missing: string[] = [];
  if (techniqueApplies === "no") {
    missing.push("glibc too old for the technique");
  }
  if (translations === "no") missing.push("no translations installed");
  if (setuidRoot === "no") missing.push("no setuid-root program");
  if (noNewPrivs === "yes") missing.push("no-new-privileges");

  if (missing.length > 0) {
    if (translations === "no") {
      reasons.push(
        "Installing a language pack or the locales package later makes this target exploitable until glibc is updated",
      );
    }
    return finish(
      "not-vulnerable",
      "low",
      fix,
      `${
        patch.patch === "unpatched" ? "Unpatched" : "Patch state unknown"
      }, but not exploitable as published: ${missing.join(", ")}`,
      extra,
    );
  }

  if (opts.targetKind !== "local") {
    stopgaps.push(
      "Run containers with --security-opt no-new-privileges (Kubernetes: allowPrivilegeEscalation: false), so setuid programs cannot gain root in them.",
    );
  }
  stopgaps.push(
    `Removing the translation catalogs for ${
      translationDomains.join(", ") || "the setuid programs' domains"
    } takes away a precondition the published attack needs. It is not a vendor fix, and a later language pack brings it back.`,
  );

  if (
    patch.patch === "unpatched" && translations === "yes" &&
    setuidRoot === "yes" &&
    (opts.targetKind !== "container" || noNewPrivs === "no")
  ) {
    return finish(
      "vulnerable",
      "high",
      fix,
      "A local user can become root through a setuid program",
      extra,
    );
  }
  return finish(
    "unknown",
    "unknown",
    patch.patch === "unknown" ? "investigate" : fix,
    patch.patch === "unknown"
      ? "Preconditions present; could not tell whether glibc carries the fix"
      : "Unpatched; could not confirm every precondition",
    extra,
  );
}
