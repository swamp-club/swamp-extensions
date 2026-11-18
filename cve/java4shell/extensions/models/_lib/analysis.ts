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
 * Turns the probe's tagged output into findings, verdicts and a host risk for
 * CVE-2026-114938 (Java4Shell). A JDK's verdict is a property of the software;
 * the host risk also weighs the CPU (the bug is only reachable on x86-64 with
 * AVX-512 VBMI) and exposure.
 *
 * @module
 */

import {
  ADVISORY,
  ADVISORY_SNAPSHOT,
  BW_FLAGS,
  CPU_FIXED,
  CPU_TRACKING_VENDORS,
  FIRST_AFFECTED_17,
  FIRST_AFFECTED_MAJOR,
  NO_FIX_VENDORS,
  NOT_AFFECTED,
  NOT_AFFECTED_VENDORS,
  STOPGAPS,
  VBMI_FLAGS,
} from "./advisory.ts";
import {
  compareDotted,
  type PackageManager,
  parseJavaVersion,
} from "./versions.ts";
import type {
  Cpu,
  Finding,
  Listener,
  StaleProcess,
  Status,
  VendorT,
  VerdictT,
} from "./schemas.ts";

// --- Probe parsing -----------------------------------------------------------

export type Pkg = { manager: PackageManager; name: string; version: string };

export type JdkFact = {
  path: string;
  source: string;
  owner: string;
  impl: string;
  implVersion: string;
  javaVersion: string;
  /** The folded `java -version` output, for vendor hints when the release file is missing. */
  vout: string;
};

export type ProcFact = {
  pid: number;
  comm: string;
  unit: string | null;
  uid: number | null;
  exe: string;
  /** The intrinsic-related flags read from the command line and jcmd. */
  hints: string;
  /** The binary at exe was replaced on disk: the process runs old code. */
  deleted: boolean;
};

export type ProbeFacts = {
  hostname: string;
  uid: number | null;
  home: string;
  kernel: string;
  arch: string;
  cpuModel: string;
  cpuFlags: string[];
  cpuKnown: boolean;
  os: { id: string; versionId: string; codename: string; prettyName: string };
  inContainer: boolean;
  tools: Record<string, string>;
  packages: Pkg[];
  jdks: JdkFact[];
  notRun: { path: string; version: string }[];
  processScope: "all" | "own" | "none";
  procs: ProcFact[];
  listeners: Listener[];
  listenersKnown: boolean;
  missingSearchPaths: string[];
  /** Free-form notChecked notes the probe emitted (NOTCHECKED lines). */
  probeNotes: string[];
  complete: boolean;
};

function splitFields(rest: string, n: number): string[] {
  const parts = rest.split("|");
  if (parts.length <= n) {
    while (parts.length < n) parts.push("");
    return parts;
  }
  return [...parts.slice(0, n - 1), parts.slice(n - 1).join("|")];
}

function isLoopback(addr: string): boolean {
  return /^(127\.|\[?::1\]?:|\[?::ffff:127\.|localhost:)/.test(addr);
}

/** ss/netstat line → listener: the local address, the process name, and its pid. */
function parseListen(line: string): Listener | null {
  const t = line.trim().split(/\s+/);
  const local = t[3];
  if (!local) return null;
  const proc = line.match(/users:\(\("([^"]*)"/)?.[1] ??
    line.match(/\s\d+\/(\S+)\s*$/)?.[1] ?? null;
  const pidStr = line.match(/pid=(\d+)/)?.[1] ??
    line.match(/\s(\d+)\/\S+\s*$/)?.[1] ?? null;
  return {
    process: proc || null,
    pid: pidStr ? Number(pidStr) : null,
    local,
    public: !isLoopback(local),
  };
}

/** lsof line → listener: COMMAND PID ... NAME (the address). */
function parseLsof(rest: string): Listener | null {
  const [cmd, pid, name] = splitFields(rest, 3);
  const local = name.replace(/^.*?(\S+:\S+)$/, "$1");
  if (!local) return null;
  return {
    process: cmd || null,
    pid: /^\d+$/.test(pid) ? Number(pid) : null,
    local,
    public: !isLoopback(local),
  };
}

/** Tags describing the target itself, printed before anything name-derived. */
const IDENTITY_TAGS = new Set([
  "HOSTNAME",
  "UID",
  "HOME",
  "KERNEL",
  "ARCH",
  "OS",
  "INCONTAINER",
  "NOW",
  "TOOL",
  "CPUKNOWN",
  "CPUMODEL",
  "CPUFLAGS",
]);

/** Parses the probe's tagged output into facts. Unknown lines are ignored. */
export function parseProbe(text: string): ProbeFacts {
  const f: ProbeFacts = {
    hostname: "",
    uid: null,
    home: "",
    kernel: "",
    arch: "",
    cpuModel: "",
    cpuFlags: [],
    cpuKnown: false,
    os: { id: "", versionId: "", codename: "", prettyName: "" },
    inContainer: false,
    tools: {},
    packages: [],
    jdks: [],
    notRun: [],
    processScope: "none",
    procs: [],
    listeners: [],
    listenersKnown: false,
    missingSearchPaths: [],
    probeNotes: [],
    complete: false,
  };
  let identityDone = false;
  // Split on \r?\n: the Windows PowerShell probe ends lines with CRLF, and an
  // exact-match value (PROCSCOPE|all, UID|0) must not keep a trailing \r.
  for (const line of text.split(/\r?\n/)) {
    const bar = line.indexOf("|");
    if (bar < 0) continue;
    const tag = line.slice(0, bar);
    const rest = line.slice(bar + 1);
    // A forged line printed after identity cannot change who scanned or the CPU.
    if (identityDone && IDENTITY_TAGS.has(tag)) continue;
    switch (tag) {
      case "HOSTNAME":
        f.hostname = rest;
        break;
      case "UID":
        f.uid = /^\d+$/.test(rest) ? Number(rest) : null;
        break;
      case "HOME":
        f.home = rest;
        break;
      case "KERNEL":
        f.kernel = rest;
        break;
      case "ARCH":
        f.arch = rest.trim();
        break;
      case "CPUKNOWN":
        f.cpuKnown = rest.trim() === "1";
        break;
      case "CPUMODEL":
        f.cpuModel = rest;
        break;
      case "CPUFLAGS":
        f.cpuFlags = rest.trim().split(/\s+/).filter(Boolean);
        break;
      case "OS": {
        const eq = rest.indexOf("=");
        if (eq < 0) break;
        const key = rest.slice(0, eq);
        const val = rest.slice(eq + 1);
        if (key === "ID") f.os.id = val;
        else if (key === "VERSION_ID") f.os.versionId = val;
        else if (key === "VERSION_CODENAME") f.os.codename = val;
        else if (key === "PRETTY_NAME") f.os.prettyName = val;
        break;
      }
      case "INCONTAINER":
        f.inContainer = true;
        break;
      case "TOOL": {
        const [name, path] = splitFields(rest, 2);
        if (name) f.tools[name] = path;
        break;
      }
      case "PKG": {
        identityDone = true;
        const [mgr, name, version] = splitFields(rest, 3);
        if (
          (mgr === "dpkg" || mgr === "rpm" || mgr === "apk" ||
            mgr === "brew") && name
        ) {
          f.packages.push({ manager: mgr, name, version });
        }
        break;
      }
      case "APKPKG": {
        identityDone = true;
        const m = rest.match(/^(.+)-(\d[^-]*-r\d+)$/);
        if (m) f.packages.push({ manager: "apk", name: m[1], version: m[2] });
        break;
      }
      case "JDK": {
        identityDone = true;
        const [path, source, owner, impl, implVersion, javaVersion, vout] =
          splitFields(rest, 7);
        if (path) {
          f.jdks.push({
            path,
            source,
            owner,
            impl,
            implVersion,
            javaVersion,
            vout,
          });
        }
        break;
      }
      case "NOTRUN": {
        identityDone = true;
        const [path, version] = splitFields(rest, 2);
        if (path) f.notRun.push({ path, version });
        break;
      }
      case "PROCSCOPE":
        identityDone = true;
        if (rest === "all" || rest === "own" || rest === "none") {
          f.processScope = rest;
        }
        break;
      case "PROC": {
        identityDone = true;
        const [pid, comm, unit, uid, exe, hints, deleted] = splitFields(
          rest,
          7,
        );
        if (/^\d+$/.test(pid)) {
          f.procs.push({
            pid: Number(pid),
            comm,
            unit: UNIT_NAME.test(unit) ? unit : null,
            uid: /^\d+$/.test(uid) ? Number(uid) : null,
            exe,
            hints,
            deleted: deleted.trim() === "1",
          });
        }
        break;
      }
      case "LISTEN": {
        identityDone = true;
        f.listenersKnown = true;
        const l = parseListen(rest);
        if (l) f.listeners.push(l);
        break;
      }
      case "LSOF": {
        identityDone = true;
        f.listenersKnown = true;
        const l = parseLsof(rest);
        if (l) f.listeners.push(l);
        break;
      }
      case "NOLISTEN":
        identityDone = true;
        f.listenersKnown = false;
        break;
      case "NOSEARCHPATH":
        identityDone = true;
        f.missingSearchPaths.push(rest);
        break;
      case "NOTCHECKED":
        identityDone = true;
        if (rest.trim()) f.probeNotes.push(rest.trim());
        break;
      case "END":
        f.complete = true;
        break;
    }
  }
  return f;
}

/** A system unit name as systemd writes it. */
const UNIT_NAME = /^[A-Za-z0-9@:._\\-]+\.service$/;

// --- Vendor detection --------------------------------------------------------

/**
 * The distribution a Java runtime came from, from its release file's
 * IMPLEMENTOR and IMPLEMENTOR_VERSION and, failing that, its `java -version`
 * output. Oracle JDK and an upstream OpenJDK build both carry IMPLEMENTOR
 * "Oracle Corporation"; only Oracle's commercial build prints "Java(TM) SE".
 */
export function detectVendor(j: {
  impl: string;
  implVersion: string;
  vout: string;
  owner: string;
}): VendorT {
  const hay = `${j.impl} ${j.implVersion} ${j.vout}`.toLowerCase();
  // \bibm\b matches "IBM Corporation" / "IBM Semeru" but not an incidental
  // substring; the full name and the J9/Semeru markers are unambiguous.
  if (/openj9|semeru|international business machines|\bibm\b/.test(hay)) {
    return "semeru";
  }
  if (/graalvm/.test(hay)) return "graalvm";
  if (/temurin|adoptium/.test(hay)) return "temurin";
  if (/corretto|amazon/.test(hay)) return "corretto";
  if (/zulu|azul/.test(hay)) return "zulu";
  if (/microsoft/.test(hay)) return "microsoft";
  if (/liberica|bellsoft/.test(hay)) return "liberica";
  if (/sapmachine|sap se/.test(hay)) return "sapmachine";
  if (/dragonwell|alibaba/.test(hay)) return "dragonwell";
  if (/red hat|redhat/.test(hay)) return "redhat";
  // Oracle's commercial JDK prints the trademarked runtime name.
  if (/java\(tm\) se|hotspot\(tm\)/.test(hay)) return "oracle";
  if (/oracle corporation/.test(j.impl.toLowerCase())) {
    // Upstream OpenJDK reference builds also carry this IMPLEMENTOR.
    return /openjdk/.test(hay) ? "openjdk" : "oracle";
  }
  // A distro-packaged build: the implementor is the distro, or a package owns it.
  if (/debian|ubuntu|fedora|centos|rocky|alma|amazon|suse|alpine/.test(hay)) {
    return "distro";
  }
  if (j.owner) return "distro";
  if (/openjdk/.test(hay)) return "openjdk";
  return "unknown";
}

const VENDOR_LABEL: Record<VendorT, string> = {
  oracle: "Oracle JDK",
  openjdk: "OpenJDK",
  temurin: "Eclipse Temurin",
  corretto: "Amazon Corretto",
  zulu: "Azul Zulu",
  microsoft: "Microsoft Build of OpenJDK",
  liberica: "BellSoft Liberica",
  redhat: "Red Hat build of OpenJDK",
  sapmachine: "SapMachine",
  graalvm: "GraalVM",
  dragonwell: "Alibaba Dragonwell",
  semeru: "IBM Semeru (OpenJ9)",
  distro: "distro OpenJDK",
  unknown: "Java runtime",
};

// --- Verdict logic -----------------------------------------------------------

export type Rating = {
  verdict: VerdictT;
  fixedVersion: string | null;
  note: string;
};

/**
 * Rates a Java runtime by vendor and version, independent of the CPU. A
 * runtime that cannot reach the intrinsic (OpenJ9, pre-17.0.6, Java 8/11) is
 * not-affected; an Oracle build is compared against the CPU-update fix; every
 * other vendor's affected build is no-fix-released, because no fixed
 * downstream build existed at the snapshot.
 */
export function judgeJava(vendor: VendorT, rawVersion: string): Rating {
  const parsed = parseJavaVersion(rawVersion);
  if (!parsed) {
    return {
      verdict: "unknown",
      fixedVersion: null,
      note: "The Java version could not be read.",
    };
  }
  const { major, feature } = parsed;
  if (NOT_AFFECTED_VENDORS.has(vendor)) {
    return {
      verdict: "not-affected",
      fixedVersion: null,
      note:
        "OpenJ9 uses a different JIT without the HotSpot AVX-512 Base64 intrinsic.",
    };
  }
  // Java 16 and earlier (including 8, 11 and the legacy 1.x line) have no
  // AVX-512 Base64 decode intrinsic; it arrived in 17.0.6.
  if (major < FIRST_AFFECTED_MAJOR) {
    return {
      verdict: "not-affected",
      fixedVersion: null,
      note:
        `Java ${major} has no AVX-512 Base64 decode intrinsic (added in 17.0.6).`,
    };
  }
  if (major === 17 && compareDotted(feature, FIRST_AFFECTED_17) < 0) {
    return {
      verdict: "not-affected",
      fixedVersion: null,
      note:
        `${feature} predates the intrinsic, which arrived in ${FIRST_AFFECTED_17}.`,
    };
  }
  // Affected feature range. Vendors tracking Oracle's CPU versioning (Oracle,
  // Corretto) carry the …21.1 patch in their JAVA_VERSION when fixed, so they
  // are compared against CPU_FIXED; others have shipped no build to compare.
  if (CPU_TRACKING_VENDORS.has(vendor)) {
    const fixed = CPU_FIXED[String(major)];
    const label = VENDOR_LABEL[vendor];
    if (!fixed) {
      return {
        verdict: "check-vendor",
        fixedVersion: null,
        note:
          `${label} ${feature} is in the affected range but this snapshot has no fixed build for Java ${major}; confirm against the vendor's latest CPU.`,
      };
    }
    if (compareDotted(feature, fixed) >= 0) {
      return {
        verdict: "patched",
        fixedVersion: fixed,
        note: `At or above the ${label} CPU fix ${fixed}.`,
      };
    }
    return {
      verdict: "vulnerable",
      fixedVersion: fixed,
      note: `Below the ${label} CPU fix ${fixed}.`,
    };
  }
  if (NO_FIX_VENDORS.has(vendor)) {
    return {
      verdict: "no-fix-released",
      fixedVersion: null,
      note: `${
        VENDOR_LABEL[vendor]
      } ${feature} is in the affected range and no fixed build for this distribution had shipped at ${ADVISORY_SNAPSHOT}. Apply the JVM stopgap and watch the vendor.`,
    };
  }
  return {
    verdict: "unknown",
    fixedVersion: null,
    note: "Could not determine the distribution or fix status.",
  };
}

// --- CPU judgment ------------------------------------------------------------

function normArch(arch: string): string {
  const a = arch.toLowerCase();
  if (a === "x86_64" || a === "amd64" || a === "x64") return "x86_64";
  if (a === "aarch64" || a === "arm64") return "arm64";
  return a;
}

/** Whether any of the flag spellings is present in the CPU's flag set. */
function hasFlag(flags: string[], names: string[]): boolean {
  const set = new Set(flags.map((x) => x.toLowerCase()));
  return names.some((n) => set.has(n));
}

/**
 * Judges whether the host CPU can reach the vulnerable intrinsic: x86-64 with
 * AVX-512 VBMI. Anything else (ARM64, or x86-64 without VBMI) is not-affected;
 * an x86-64 whose flags could not be read is unknown, never assumed safe.
 */
export function judgeCpu(f: ProbeFacts): Cpu {
  const arch = normArch(f.arch);
  const vbmi = f.cpuKnown ? hasFlag(f.cpuFlags, VBMI_FLAGS) : null;
  const bw = f.cpuKnown ? hasFlag(f.cpuFlags, BW_FLAGS) : null;
  const base = {
    arch: f.arch || "unknown",
    model: f.cpuModel,
    avx512vbmi: vbmi,
    avx512bw: bw,
  };
  // A recognized non-x86-64 architecture cannot reach the AVX-512 intrinsic.
  const KNOWN_NON_X86 =
    /^(arm64|arm|aarch64|armv\d|ppc64|ppc64le|ppc|s390x?|riscv\d*|mips\d*|mipsel|sparc\d*|loongarch\d*|i[3456]86|ia64)$/;
  if (arch !== "x86_64" && KNOWN_NON_X86.test(arch)) {
    return {
      ...base,
      status: "not-affected",
      note: arch === "arm64"
        ? "ARM64 has no AVX-512; the Base64 intrinsic is never reached."
        : `${f.arch} is not x86-64; the AVX-512 intrinsic does not apply.`,
    };
  }
  // Unknown or unreadable architecture (e.g. a no-sh container): never assume safe.
  if (arch !== "x86_64") {
    return {
      ...base,
      status: "unknown",
      note: f.arch
        ? `Architecture ${f.arch} was not recognized; exploitability cannot be ruled out.`
        : "The architecture could not be read; exploitability cannot be ruled out.",
    };
  }
  if (!f.cpuKnown) {
    return {
      ...base,
      status: "unknown",
      note:
        "x86-64, but the CPU flags could not be read; exploitability cannot be ruled out.",
    };
  }
  if (vbmi) {
    return {
      ...base,
      status: "affected",
      note: "x86-64 with AVX-512 VBMI: the vulnerable intrinsic is reachable.",
    };
  }
  return {
    ...base,
    status: "not-affected",
    note:
      "x86-64 without AVX-512 VBMI (e.g. pre-Ice-Lake Xeon, pre-Zen4 EPYC, or AVX-512 fused off): the intrinsic is never reached.",
  };
}

// --- Flag / mitigation state -------------------------------------------------

/**
 * Whether a running JVM's flags already close the vulnerable path: the Base64
 * intrinsic disabled, the decode stub in DisableIntrinsic, or UseAVX below 3.
 * Returns null when no flag information was available.
 */
export function intrinsicState(hints: string): boolean | null {
  if (!hints.trim()) return null;
  const h = hints.replace(/\s+/g, " ");
  let sawAny = false;

  // UseBASE64Intrinsics, last setting wins (a later +Use... overrides an
  // earlier -Use..., and vice versa). Matches both the command-line form
  // (-XX:+/-UseBASE64Intrinsics) and the jcmd "bool UseBASE64Intrinsics = false"
  // form.
  let base64Off: boolean | null = null;
  const b64 = /(?:-XX:([+-]))?UseBASE64Intrinsics(?:\s*[:=]\s*(true|false))?/gi;
  for (const m of h.matchAll(b64)) {
    sawAny = true;
    if (m[2]) base64Off = m[2].toLowerCase() === "false";
    else if (m[1]) base64Off = m[1] === "-";
  }
  if (base64Off === true) return true;

  // The decode stub disabled by name.
  if (/DisableIntrinsic\s*[:=][^ ]*_base64_decodeBlock/i.test(h)) return true;
  if (/DisableIntrinsic/i.test(h)) sawAny = true;

  // UseAVX below 3, last setting wins.
  let avxLevel: number | null = null;
  for (const m of h.matchAll(/UseAVX\s*[:=]?\s*(\d+)/gi)) {
    sawAny = true;
    avxLevel = Number(m[1]);
  }
  if (avxLevel !== null && avxLevel < 3) return true;

  // Flags were seen but none closes the path; otherwise nothing is known.
  return sawAny ? false : null;
}

// --- Finding assembly --------------------------------------------------------

export const AFFECTED_VERDICTS = new Set<VerdictT>([
  "vulnerable",
  "no-fix-released",
  "restart-required",
]);
export const UNCERTAIN_VERDICTS = new Set<VerdictT>([
  "check-vendor",
  "unknown",
]);

function runtimeKind(path: string): "jdk" | "jre" | "unknown" {
  if (/\/jre\/bin\/java$|\/jre$/.test(path)) return "jre";
  if (/\/bin\/java$/.test(path)) return "jdk";
  return "unknown";
}

function findingAction(
  verdict: VerdictT,
  inContainer: boolean,
): Finding["action"] {
  if (
    verdict === "patched" || verdict === "not-affected" ||
    verdict === "mitigated"
  ) {
    return "none";
  }
  if (inContainer && AFFECTED_VERDICTS.has(verdict)) return "rebuild-image";
  if (verdict === "vulnerable") return "upgrade";
  if (verdict === "no-fix-released") return "apply-flag";
  if (verdict === "restart-required") return "restart";
  if (verdict === "check-vendor" || verdict === "unknown") {
    return "check-vendor";
  }
  return "none";
}

/** The best version string for a JDK fact: the release file, then `java -version`. */
function jdkVersion(j: JdkFact): string {
  if (j.javaVersion) return j.javaVersion;
  const m = j.vout.match(/version "([^"]+)"/) ??
    j.vout.match(/(\d+\.\d+\.\d+[^\s]*)/);
  return m ? m[1] : "";
}

/** A rated JDK on disk, kept so a running JVM started from it can reuse it. */
type JdkInfo = { vendor: VendorT; version: string; rating: Rating };

export function buildFindings(f: ProbeFacts): Finding[] {
  const findings: Finding[] = [];
  // Resolved binary path -> its rating, so a running JVM is judged from the
  // same inventory as the JDK on disk (and gets its real vendor and version).
  const byPath = new Map<string, JdkInfo>();
  // JDKs on disk.
  for (const j of f.jdks) {
    // The macOS /usr/bin/java stub when no JDK is installed: it is not a runtime.
    if (
      !j.javaVersion && !/version "/.test(j.vout) &&
      /unable to locate a java runtime|no java runtime present/i.test(j.vout)
    ) {
      continue;
    }
    const vendor = detectVendor(j);
    const version = jdkVersion(j);
    const rating = judgeJava(vendor, version);
    byPath.set(j.path, { vendor, version, rating });
    const parsed = parseJavaVersion(version);
    findings.push({
      kind: "jdk",
      name: `${VENDOR_LABEL[vendor]} ${parsed?.feature ?? version ?? "?"}`
        .trim(),
      path: j.path,
      vendor,
      version: parsed?.feature ?? (version || null),
      build: j.implVersion || (version || null),
      runtime: runtimeKind(j.path),
      source: (["distro", "brew", "upstream", "sdkman"].includes(j.source)
        ? j.source
        : "vendor") as Finding["source"],
      packageName: j.owner || null,
      packageVersion: null,
      verdict: rating.verdict,
      action: findingAction(rating.verdict, f.inContainer),
      fixedVersion: rating.fixedVersion,
      note: rating.note,
      pid: null,
      unit: null,
      intrinsicDisabled: null,
      exposure: [],
    });
  }
  // Binaries that were not run because they could have been written by others.
  for (const n of f.notRun) {
    findings.push({
      kind: "jdk",
      name: `Java runtime ${n.version || "(version unread)"}`,
      path: n.path,
      vendor: "unknown",
      version: n.version || null,
      build: null,
      runtime: runtimeKind(n.path),
      source: "upstream",
      packageName: null,
      packageVersion: null,
      verdict: "unknown",
      action: "check-vendor",
      fixedVersion: null,
      note:
        "Not run: this binary, or a directory above it, could be written by someone other than root or the scanning user. Run the scan as that user to check it.",
      pid: null,
      unit: null,
      intrinsicDisabled: null,
      exposure: [],
    });
  }
  // Running JVMs.
  for (const p of f.procs) {
    const disabled = intrinsicState(p.hints);
    // Prefer the on-disk inventory entry for this exe (correct vendor and
    // version). Only reuse it when the binary was NOT replaced: a deleted exe
    // means the process still runs the old code, so the now-on-disk rating does
    // not describe it.
    const matched = !p.deleted ? byPath.get(p.exe) : undefined;
    let vendor: VendorT;
    let version: string;
    let rating: Rating;
    if (matched) {
      vendor = matched.vendor;
      version = matched.version;
      rating = matched.rating;
    } else {
      version = "";
      vendor = "unknown";
      rating = {
        verdict: "unknown" as VerdictT,
        fixedVersion: null,
        note: p.deleted
          ? "The binary at this path was replaced; the process still runs the old code."
          : "Running JVM outside the inventoried install locations; version not read.",
      };
    }
    let verdict = rating.verdict;
    // A process whose binary was replaced. Only when a *patched* build is now on
    // disk does the old running code mean restart-required (the old build was the
    // pre-fix one). A routine upgrade of a not-affected runtime (Java < 17,
    // OpenJ9) stays not-affected; an affected on-disk build keeps its rating; and
    // when nothing is on disk the old version is unknown, not asserted affected.
    if (p.deleted) {
      const onDisk = byPath.get(p.exe);
      if (!onDisk) {
        verdict = "unknown";
        vendor = "unknown";
        version = "";
        rating = {
          verdict: "unknown",
          fixedVersion: null,
          note:
            "The running binary was replaced and is not inventoried; its version cannot be read. Restart the service and rescan.",
        };
      } else if (onDisk.rating.verdict === "patched") {
        verdict = "restart-required";
        vendor = onDisk.vendor;
        version = onDisk.version;
        rating = {
          verdict: "restart-required",
          fixedVersion: onDisk.rating.fixedVersion,
          note:
            "A patched build is on disk, but this process still runs the replaced (pre-fix) binary. Restart it.",
        };
      } else {
        // not-affected or still-affected: the running build shares that rating.
        verdict = onDisk.rating.verdict;
        vendor = onDisk.vendor;
        version = onDisk.version;
        rating = onDisk.rating;
      }
    }
    if (disabled === true && AFFECTED_VERDICTS.has(verdict)) {
      verdict = "mitigated";
    }
    const parsed = version ? parseJavaVersion(version) : null;
    findings.push({
      kind: "process",
      name: `JVM pid ${p.pid}${p.comm ? ` (${p.comm})` : ""}`,
      path: p.exe || String(p.pid),
      vendor,
      version: parsed?.feature ?? (version || null),
      build: null,
      runtime: "unknown",
      source: f.inContainer ? "container" : "vendor",
      packageName: null,
      packageVersion: null,
      verdict,
      action: findingAction(verdict, f.inContainer),
      fixedVersion: rating.fixedVersion,
      note: verdict === "mitigated"
        ? "Running with the Base64 decode intrinsic disabled, so the vulnerable path is closed. Still install a fixed build."
        : disabled === false
        ? `${rating.note} Its flags do not disable the intrinsic.`
        : rating.note,
      pid: p.pid,
      unit: p.unit,
      intrinsicDisabled: disabled,
      exposure: [],
    });
  }
  return findings;
}

// --- Host synthesis ----------------------------------------------------------

/**
 * Public listeners owned by an affected running JVM. The listener's pid must
 * match a process finding that is itself affected: a public socket owned by a
 * not-affected JVM (a Java 11 service), or one whose owner is unknown (an
 * unprivileged scan cannot see other users' processes, so sshd on 0.0.0.0:22
 * has no owner), does not make the host exposed.
 */
function exposedListeners(f: ProbeFacts, findings: Finding[]): Listener[] {
  const affectedPids = new Set(
    findings
      .filter((x) => x.kind === "process" && AFFECTED_VERDICTS.has(x.verdict))
      .map((x) => x.pid),
  );
  return f.listeners.filter((l) =>
    l.public && l.pid !== null && affectedPids.has(l.pid)
  );
}

/** Running processes that still execute replaced, old code: restart-required. */
function staleProcesses(f: ProbeFacts, findings: Finding[]): StaleProcess[] {
  const stale = new Set(
    findings.filter((x) =>
      x.kind === "process" && x.verdict === "restart-required"
    ).map((x) => x.pid),
  );
  return f.procs
    .filter((p) => stale.has(p.pid))
    .map((p) => ({
      pid: p.pid,
      process: p.comm,
      unit: p.unit,
      path: p.exe,
      uid: p.uid,
    }));
}

function riskLevel(
  findings: Finding[],
  cpu: Cpu,
  exposedPublic: boolean,
): Status["riskLevel"] {
  const affected = findings.filter((x) => AFFECTED_VERDICTS.has(x.verdict));
  const uncertain = findings.filter((x) => UNCERTAIN_VERDICTS.has(x.verdict));
  const mitigated = findings.some((x) => x.verdict === "mitigated");
  // A vulnerable JVM actually running is a live exposure; an affected build that
  // is only on disk (every running JVM is mitigated, or none is running) still
  // needs patching but is not currently exploitable, so it is capped at medium.
  const affectedRunning = affected.some((x) => x.kind === "process");
  if (affectedRunning) {
    if (cpu.status === "affected") return exposedPublic ? "critical" : "high";
    if (cpu.status === "unknown") return "medium";
    return "low";
  }
  if (affected.length > 0) {
    // Affected build on disk only.
    if (cpu.status === "not-affected") return "low";
    return "medium";
  }
  if (uncertain.length > 0) {
    return cpu.status === "not-affected" ? "low" : "medium";
  }
  if (mitigated) return "low";
  return "none";
}

const RISK_SUMMARY: Record<string, string> = {
  critical:
    "An affected Java runtime is installed on an AVX-512 VBMI CPU and a service is exposed: the bug is reachable.",
  high:
    "An affected Java runtime runs on an AVX-512 VBMI CPU, so the bug is reachable; no public exposure was seen.",
  medium:
    "An affected Java runtime is present, and the CPU may reach the intrinsic.",
  low:
    "An affected Java runtime is present, but this CPU cannot reach the vulnerable AVX-512 intrinsic (patch on the normal cycle).",
  none: "No affected Java runtime was found.",
  unknown: "The host could not be scanned.",
};

function worstAction(findings: Finding[], error: boolean): Status["action"] {
  if (error) return "unreachable";
  const order: Finding["action"][] = [
    "rebuild-image",
    "upgrade",
    "apply-flag",
    "restart",
    "check-vendor",
    "none",
  ];
  for (const a of order) {
    if (findings.some((x) => x.action === a)) return a as Status["action"];
  }
  return "none";
}

/** Turns probe facts into a full host status. */
export function analyze(
  f: ProbeFacts,
  target: string,
  opts: { inContainer: boolean; probe: Status["probe"] },
): Status {
  const cpu = judgeCpu(f);
  const findings = buildFindings(f);
  const exposed = exposedListeners(f, findings);
  const affected = findings.filter((x) => AFFECTED_VERDICTS.has(x.verdict));
  const vulnerable = affected.length > 0;
  const exploitable = vulnerable && cpu.status === "affected";
  const risk = riskLevel(findings, cpu, exposed.length > 0);
  const action = worstAction(findings, false);

  // Attach exposure notes to affected findings for the report.
  if (exposed.length > 0) {
    for (const x of findings) {
      if (AFFECTED_VERDICTS.has(x.verdict)) {
        x.exposure = exposed.map((l) =>
          `${l.process ?? "a service"} listens publicly on ${l.local}`
        );
      }
    }
  }

  const recommendations: string[] = [];
  const oracleUpgrades = findings.filter((x) => x.action === "upgrade");
  if (oracleUpgrades.length > 0) {
    recommendations.push(
      `Upgrade Oracle JDK to its fixed CPU build (${
        [...new Set(oracleUpgrades.map((x) => x.fixedVersion).filter(Boolean))]
          .join(", ")
      }) and restart the JVMs.`,
    );
  }
  if (findings.some((x) => x.verdict === "no-fix-released")) {
    recommendations.push(
      "No fixed build has shipped for the affected non-Oracle runtimes yet. Apply the JVM stopgap flag now and upgrade as soon as the vendor publishes a build.",
    );
  }
  if (f.inContainer && vulnerable) {
    recommendations.push(
      "This is a container: rebuild the image on a fixed (or stopgap-flagged) base and redeploy; a running container keeps the old runtime.",
    );
  }
  if (exploitable && exposed.length > 0) {
    recommendations.push(
      "Restrict network exposure of the affected service until it runs a fixed build.",
    );
  }
  if (vulnerable && cpu.status === "not-affected") {
    recommendations.push(
      "This host's CPU cannot reach the vulnerable intrinsic, so exploitation is not possible here, but still patch when the vendor ships a build (another host, or a CPU change, may be affected).",
    );
  }
  if (vulnerable && cpu.status === "unknown") {
    recommendations.push(
      "The CPU flags could not be read, so exploitability cannot be ruled out: treat the host as reachable and apply the stopgap.",
    );
  }

  const notChecked: string[] = [];
  // Only flag the CPU gate as not-checked when it is actually unknown. When the
  // architecture settled it (ARM64 -> not-affected in a no-sh container) the
  // flags being unread is not a gap.
  if (cpu.status === "unknown") {
    notChecked.push(
      "CPU AVX-512 flags (could not read /proc/cpuinfo or sysctl); the CPU gate is unknown.",
    );
  } else if (!f.cpuKnown) {
    notChecked.push(
      `CPU AVX-512 flags were not read, but the architecture (${cpu.arch}) settled the CPU gate as ${cpu.status}.`,
    );
  }
  if (!f.tools["jcmd"] && f.procs.length > 0) {
    notChecked.push(
      "Running JVMs' resolved flags (jcmd not found): only command-line -XX flags were read, so a JVM relying on defaults reads as not-mitigated.",
    );
  }
  if (f.processScope === "own") {
    notChecked.push(
      "Other users' JVM processes (scan ran unprivileged; run as root to see every process).",
    );
  }
  if (f.processScope === "none") {
    notChecked.push(
      "Running JVMs (no /proc): only installed runtimes were inventoried.",
    );
  }
  for (const sp of f.missingSearchPaths) {
    notChecked.push(`Search path ${sp} (not a directory).`);
  }
  for (const n of f.probeNotes) notChecked.push(n);

  const stopgaps =
    vulnerable || findings.some((x) => UNCERTAIN_VERDICTS.has(x.verdict))
      ? STOPGAPS
      : [];

  const uncertain = findings.filter((x) => UNCERTAIN_VERDICTS.has(x.verdict));
  const mitigatedCount =
    findings.filter((x) => x.verdict === "mitigated").length;
  let summary: string;
  if (vulnerable) {
    summary = `${affected.length} affected Java runtime(s) found. ${
      RISK_SUMMARY[risk]
    } CPU is ${cpu.status}.`;
  } else if (uncertain.length > 0) {
    summary =
      `${uncertain.length} Java runtime(s) could not be rated and need checking by hand. CPU is ${cpu.status}.`;
  } else if (mitigatedCount > 0) {
    summary =
      `${mitigatedCount} affected JVM(s) run with the Base64 intrinsic disabled (stopgap in place); install a fixed build. CPU is ${cpu.status}.`;
  } else if (findings.length > 0) {
    summary =
      `${findings.length} Java runtime(s) found, none affected. CPU is ${cpu.status}.`;
  } else {
    summary = `No Java runtime found. CPU is ${cpu.status}.`;
  }

  return {
    scanTimestamp: new Date().toISOString(),
    target,
    hostname: f.hostname || target,
    os: f.os,
    inContainer: opts.inContainer || f.inContainer,
    runAsRoot: f.uid === 0,
    probe: opts.probe,
    cpu,
    vulnerable,
    exploitable,
    riskLevel: risk,
    action,
    actions: [...new Set(findings.map((x) => x.action))].filter((a) =>
      a !== "none"
    ) as Status["actions"],
    summary,
    error: null,
    cve: ADVISORY.cve,
    findings,
    exposure: {
      listeners: f.listeners,
      listenersKnown: f.listenersKnown,
      exposedListeners: exposed,
    },
    processScope: f.processScope,
    staleProcesses: staleProcesses(f, findings),
    notChecked,
    recommendations,
    stopgaps,
    notAffected: NOT_AFFECTED,
    advisorySnapshot: ADVISORY_SNAPSHOT,
    mitigation: null,
  };
}
