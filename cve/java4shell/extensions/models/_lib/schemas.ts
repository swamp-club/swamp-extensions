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
 * Schemas for the CVE-2026-114938 (Java4Shell) scan and mitigation results.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";

/** What a finding describes: a JDK/JRE on disk, or a running JVM process. */
export const Kind = z.enum(["jdk", "process"]);

/** The distribution a Java runtime came from. */
export const Vendor = z.enum([
  "oracle",
  "openjdk",
  "temurin",
  "corretto",
  "zulu",
  "microsoft",
  "liberica",
  "redhat",
  "sapmachine",
  "graalvm",
  "dragonwell",
  "semeru",
  "distro",
  "unknown",
]);

export const Verdict = z.enum([
  "patched",
  "vulnerable",
  "no-fix-released",
  "mitigated",
  "restart-required",
  "check-vendor",
  "not-affected",
  "unknown",
]);

export const FindingAction = z.enum([
  "none",
  "upgrade",
  "apply-flag",
  "restart",
  "rebuild-image",
  "check-vendor",
]);

export const HostAction = z.enum([
  "none",
  "upgrade",
  "apply-flag",
  "restart",
  "rebuild-image",
  "check-vendor",
  "needs-privilege",
  "unreachable",
]);

export const RiskLevel = z.enum([
  "critical",
  "high",
  "medium",
  "low",
  "none",
  "unknown",
]);

/**
 * Whether the host CPU can reach the vulnerable AVX-512 Base64 decode
 * intrinsic. The bug only triggers on x86-64 with AVX-512 VBMI (and BW), so a
 * vulnerable JDK on ARM64 or an older x86 CPU is present but not exploitable.
 */
export const CpuSchema = z.object({
  arch: z.string().describe("Machine architecture, e.g. x86_64, aarch64"),
  model: z.string().describe("CPU model string, when the probe could read it"),
  avx512vbmi: z.boolean().nullable().describe(
    "Whether the CPU reports AVX-512 VBMI; null when it could not be read",
  ),
  avx512bw: z.boolean().nullable(),
  status: z.enum(["affected", "not-affected", "unknown"]).describe(
    "affected: x86-64 with AVX-512 VBMI, so the intrinsic is reachable. not-affected: ARM64, or x86-64 without VBMI. unknown: the flags could not be read",
  ),
  note: z.string(),
});

export const FindingSchema = z.object({
  kind: Kind,
  name: z.string().describe("Vendor and version label, e.g. 'Temurin 17.0.9'"),
  path: z.string().describe("Java home or binary path (or pid for a process)"),
  vendor: Vendor,
  version: z.string().nullable().describe(
    "Feature version, e.g. 17.0.9 or 8u401",
  ),
  build: z.string().nullable().describe("Full build string when known"),
  runtime: z.enum(["jdk", "jre", "unknown"]),
  source: z.enum([
    "distro",
    "upstream",
    "brew",
    "bundled",
    "vendor",
    "container",
    "sdkman",
  ]),
  packageName: z.string().nullable(),
  packageVersion: z.string().nullable(),
  verdict: Verdict,
  action: FindingAction,
  fixedVersion: z.string().nullable(),
  note: z.string(),
  /** Process findings only: the pid of the running JVM. */
  pid: z.number().nullable(),
  /** Process findings only: the systemd unit, when the process belongs to one. */
  unit: z.string().nullable(),
  /**
   * Process findings only: true when the JVM already runs with the Base64
   * decode intrinsic disabled (UseBASE64Intrinsics off, the intrinsic in
   * DisableIntrinsic, or UseAVX below 3), so the vulnerable path is unreachable.
   * null when the flags could not be read.
   */
  intrinsicDisabled: z.boolean().nullable(),
  exposure: z.array(z.string()),
});

export const ListenerSchema = z.object({
  process: z.string().nullable(),
  pid: z.number().nullable(),
  local: z.string(),
  public: z.boolean(),
});

export const StaleProcessSchema = z.object({
  pid: z.number(),
  process: z.string(),
  unit: z.string().nullable(),
  path: z.string(),
  uid: z.number().nullable(),
});

export const MitigationStepRecord = z.object({
  command: z.string(),
  purpose: z.string(),
});

export const MitigationSchema = z.object({
  restartServices: z.boolean(),
  outcome: z.enum([
    "not-needed",
    "no-automatic-fix",
    "rebuild-image",
    "error",
  ]),
  steps: z.array(MitigationStepRecord).describe(
    "The remediation commands mitigate planned (it never runs them); the script holds the full version",
  ),
  script: z.object({ shell: z.enum(["sh", "powershell"]), text: z.string() })
    .nullable().describe(
      "The remediation script: upgrade targets, the per-service systemd stopgap drop-in, and the restart steps, for an operator to review and run as root",
    ),
  notes: z.array(z.string()),
});

export const StatusSchema = z.object({
  scanTimestamp: z.string(),
  target: z.string(),
  hostname: z.string(),
  os: z.object({
    id: z.string(),
    versionId: z.string(),
    codename: z.string(),
    prettyName: z.string(),
  }),
  inContainer: z.boolean(),
  runAsRoot: z.boolean(),
  probe: z.enum(["sh", "powershell", "direct", "none"]),
  cpu: CpuSchema,
  /** A vulnerable Java runtime is installed or running. */
  vulnerable: z.boolean(),
  /** Vulnerable AND the CPU can reach the intrinsic: the bug is reachable here. */
  exploitable: z.boolean(),
  riskLevel: RiskLevel,
  action: HostAction,
  actions: z.array(HostAction),
  summary: z.string(),
  error: z.string().nullable(),
  cve: z.string(),
  findings: z.array(FindingSchema),
  exposure: z.object({
    listeners: z.array(ListenerSchema),
    listenersKnown: z.boolean(),
    exposedListeners: z.array(ListenerSchema),
  }),
  processScope: z.enum(["all", "own", "none"]),
  staleProcesses: z.array(StaleProcessSchema),
  notChecked: z.array(z.string()),
  recommendations: z.array(z.string()),
  stopgaps: z.array(z.string()),
  notAffected: z.array(z.string()),
  advisorySnapshot: z.string(),
  mitigation: MitigationSchema.nullable(),
  sshUser: z.string().optional().describe(
    "SSH user given with this host as user@host; absent when the model's sshUser was used",
  ),
});

export type Finding = z.infer<typeof FindingSchema>;
export type Status = z.infer<typeof StatusSchema>;
export type Cpu = z.infer<typeof CpuSchema>;
export type Mitigation = z.infer<typeof MitigationSchema>;
export type Listener = z.infer<typeof ListenerSchema>;
export type StaleProcess = z.infer<typeof StaleProcessSchema>;
export type VerdictT = z.infer<typeof Verdict>;
export type VendorT = z.infer<typeof Vendor>;
export type FindingActionT = z.infer<typeof FindingAction>;
export type HostActionT = z.infer<typeof HostAction>;
