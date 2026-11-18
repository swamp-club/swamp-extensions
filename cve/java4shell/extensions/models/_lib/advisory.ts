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
 * Advisory data for CVE-2026-114938 (Java4Shell), the out-of-bounds write in
 * the HotSpot x86-64 AVX-512 Base64 decode intrinsic. Every fixed build here
 * comes from a vendor advisory; a vendor that has not shipped one yet is rated
 * no-fix-released, never patched. Figures are a snapshot — the disclosure is
 * new and most vendors had not shipped a build when this was written.
 *
 * @module
 */

export const ADVISORY = {
  cve: "CVE-2026-114938",
  published: "2026-11-17",
  // 8.1 is the CVSS 3.1 base score Amazon's Corretto advisory records (component
  // hotspot/compiler); 9.2 is the preliminary CVSS 4.0 figure from NCSC/Calif.
  cvss: "8.1 (CVSS 3.1), 9.2 (CVSS 4.0, preliminary)",
  discoverer: "Calif.io",
  title:
    "OpenJDK Base64 decoder out-of-bounds write via the AVX-512 HotSpot intrinsic",
  openjdkIssue: "JDK-8393212 (Base64 optimization improvements)",
  advisoryUrl: "https://openjdk.org/groups/vulnerability/advisories/2026-11-17",
};

/** When the fixed-build and CPU data below were gathered. */
export const ADVISORY_SNAPSHOT = "2026-11-18T03:30Z";

/**
 * The vulnerable AVX-512 Base64 decode intrinsic was backported to the 17u
 * line in 17.0.6 (JDK-8296735, Jan 2023). 17.0.0 through 17.0.5 predate it.
 */
export const FIRST_AFFECTED_17 = "17.0.6";

/**
 * Feature releases from 18 up carry the intrinsic from GA, so every build of
 * major 18, 19, 20, 21, 22, 23, 24, 25, 26 and 27 below its fixed build is
 * affected. Major 8, 11 and 16 and older have no Base64 decode intrinsic.
 */
export const FIRST_AFFECTED_MAJOR = 17;
export const UNAFFECTED_MAJORS = new Set([8, 9, 10, 11, 12, 13, 14, 15, 16]);

/**
 * The CPU fixed builds, keyed by feature major. Oracle ships a four-part build
 * (17.0.21.1); the affected build is the GA without the trailing patch
 * (17.0.21). The patch component (JAVA_VERSION's fourth number) carries the fix.
 * Distributions that follow Oracle's CPU versioning share these JAVA_VERSION
 * strings, so CPU_TRACKING_VENDORS are compared against this table too.
 */
export const CPU_FIXED: Record<string, string> = {
  "17": "17.0.21.1",
  "21": "21.0.13.1",
  "25": "25.0.5.1",
  "27": "27.0.1.1",
};
/** Backwards-compatible alias. */
export const ORACLE_FIXED = CPU_FIXED;

/**
 * Vendors whose build's JAVA_VERSION follows Oracle's CPU scheme (…21.1 when
 * fixed), so a build is rated by comparing it against CPU_FIXED, not left as
 * no-fix-released. Amazon Corretto shipped 17.0.21.1.2, 21.0.13.1.2, 25.0.5.1.2
 * and 27.0.1.1.4 on 2026-11-17, whose JAVA_VERSION is …21.1 etc. Oracle is here
 * too. A vendor is added only once its fixed build is confirmed.
 */
export const CPU_TRACKING_VENDORS = new Set(["oracle", "corretto"]);

/**
 * OpenJDK upstream carries the fix in JDK-8393212, tagged jdk-27.0.1.1-ga and
 * on mainline. As of the 2026-11-18 snapshot the public 17u, 21u and 25u update
 * repositories had not taken it, and these distributions had NOT shipped a fixed
 * build: Eclipse Temurin, Azul Zulu, Microsoft Build of OpenJDK, BellSoft
 * Liberica, Red Hat, SapMachine and GraalVM. (Amazon Corretto has shipped — see
 * CPU_TRACKING_VENDORS.) An affected build from a no-fix vendor is rated
 * no-fix-released: a vendor build is the fix, and none exists to compare
 * against. Move a vendor out of this set, into CPU_TRACKING_VENDORS or its own
 * table, once its fixed build is confirmed.
 */
export const NO_FIX_VENDORS = new Set([
  "openjdk",
  "temurin",
  "zulu",
  "microsoft",
  "liberica",
  "redhat",
  "sapmachine",
  "graalvm",
  "dragonwell",
  "distro",
]);

/**
 * JVMs that do not use the HotSpot AVX-512 Base64 intrinsic, so they cannot
 * reach the bug at any version. OpenJ9 (IBM Semeru) has a different JIT.
 */
export const NOT_AFFECTED_VENDORS = new Set(["semeru"]);

/** The HotSpot flags that gate the intrinsic, read from a running JVM. */
export const SAFE_FLAG_STATES = {
  /** UseBASE64Intrinsics=false turns off the Base64 encode and decode stubs. */
  base64Off: "UseBASE64Intrinsics",
  /** The decode stub, disableable on its own via DisableIntrinsic. */
  intrinsicName: "_base64_decodeBlock",
  /** UseAVX below 3 means no AVX-512 code paths, so the stub is never reached. */
  useAvx: "UseAVX",
};

/**
 * The runtime stopgaps, narrowest first. None is vendor-confirmed for this CVE,
 * and each is a stopgap until the host runs a fixed build. UseAVX=2 is x86-only
 * (OpenJDK on ARM rejects it and will not start), so it is never suggested for
 * an ARM64 target.
 */
export const MITIGATION_FLAGS = {
  narrow:
    "-XX:+UnlockDiagnosticVMOptions -XX:DisableIntrinsic=_base64_decodeBlock",
  base64: "-XX:-UseBASE64Intrinsics",
  avx: "-XX:UseAVX=2",
};

/** How to confirm a JVM started with the stopgap in place. */
export const VERIFY_COMMAND =
  "java -XX:+PrintFlagsFinal -version | grep -E ' (UseAVX|UseBASE64Intrinsics) '";

/**
 * Linux /proc/cpuinfo flag spellings for AVX-512 VBMI. The kernel has used
 * both with and without the underscore, so a scan matches either.
 */
export const VBMI_FLAGS = ["avx512vbmi", "avx512_vbmi"];
export const BW_FLAGS = ["avx512bw", "avx512_bw"];

/**
 * Reported in every result so their absence is not mistaken for a gap: things
 * that look like they might be affected but are not.
 */
export const NOT_AFFECTED = [
  "Java 8 and 11, and 17.0.0 through 17.0.5: no AVX-512 Base64 decode intrinsic",
  "IBM Semeru / Eclipse OpenJ9: a different JIT without the HotSpot intrinsic",
  "Any JVM on ARM64 (AWS Graviton, Ampere, Apple silicon) or on x86-64 without AVX-512 VBMI: the intrinsic is never reached",
  "GraalVM native-image executables: the Base64 decode runs ahead-of-time, not through the JIT intrinsic",
  "Third-party Base64 (Jackson, Apache Commons Codec, Nimbus JOSE+JWT, JJWT): they do not call java.util.Base64's intrinsic",
];

/**
 * The host-level stopgaps listed on every affected result, until every JVM
 * runs a fixed build.
 */
export const STOPGAPS = [
  `Start affected JVMs with ${MITIGATION_FLAGS.base64} (or, narrower, ${MITIGATION_FLAGS.narrow}); on x86-64 only, ${MITIGATION_FLAGS.avx} also closes the path. Apply per service, or through JAVA_TOOL_OPTIONS, and restart. None is vendor-confirmed and each is a stopgap, not the fix.`,
  "Keep untrusted Base64 away from affected services: a WAF rule rejecting a padded Authorization: Basic value whose length is not a multiple of 4 blocks the simplest unauthenticated path, but does not cover every decoder.",
  `Verify a running service picked up the flag with jcmd <pid> VM.flags | grep UseBASE64Intrinsics (${VERIFY_COMMAND} starts a fresh JVM and only shows the defaults).`,
];
