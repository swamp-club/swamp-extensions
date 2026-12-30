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
 * Schemas for the glib*hit (CVE-2026-136270) scan results.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";

export const RiskLevel = z.enum([
  "critical",
  "high",
  "medium",
  "low",
  "none",
  "unknown",
]);

export const HostAction = z.enum([
  "none",
  "upgrade",
  "rebuild-image",
  "investigate",
]);

/** How each precondition was decided on the target. */
export const Signal = z.enum(["yes", "no", "unknown"]);

/** Whether the installed glibc carries the fix; not-applicable without glibc. */
export const PatchState = z.enum([
  "patched",
  "unpatched",
  "unknown",
  "not-applicable",
]);

/** The headline answer: can a local user become root this way? */
export const Verdict = z.enum(["vulnerable", "not-vulnerable", "unknown"]);

export const SetuidProgramSchema = z.object({
  path: z.string(),
  uid: z.number().nullable(),
  /** One of the programs the researchers exploited: su, chfn, sudo, umount, passwd. */
  knownExploited: z.boolean(),
});

export const StatusSchema = z.object({
  scanTimestamp: z.string(),
  target: z.string(),
  targetKind: z.enum(["local", "container", "image"]),
  hostname: z.string(),
  os: z.object({
    id: z.string(),
    versionId: z.string(),
    codename: z.string(),
    prettyName: z.string(),
  }),
  inContainer: z.boolean(),
  runAsRoot: z.boolean(),
  cve: z.string(),
  // The glibc and its fix.
  libc: z.enum(["glibc", "musl", "other", "unknown"]),
  glibcVersion: z.string().nullable(),
  pkgManager: z.enum(["dpkg", "rpm", "pacman", "apk", "none"]),
  pkgVersion: z.string().nullable().describe(
    "The installed glibc package release (libc6 on Debian and Ubuntu); the lowest when more than one architecture is installed",
  ),
  distroFixedVersion: z.string().nullable().describe(
    "First package release that carries the fix for this distribution release, when known",
  ),
  distroAdvisory: z.string().nullable(),
  patchState: PatchState,
  // The preconditions for the published attack.
  techniqueApplies: Signal.describe(
    "no on glibc builds the researchers found too old for their technique (Amazon Linux 2, the CentOS and RHEL 7 family)",
  ),
  translations: Signal.describe(
    "Whether translation catalogs are installed for a domain the setuid programs read",
  ),
  translationCatalogs: z.number(),
  translationDomains: z.array(z.string()),
  setuidPrograms: z.array(SetuidProgramSchema),
  setuidRoot: Signal.describe("Whether a setuid-root program is installed"),
  noNewPrivs: Signal.describe(
    "Whether the scanned container runs with no-new-privileges, so setuid programs do not gain root (container targets only)",
  ),
  // The verdict.
  verdict: Verdict.describe(
    "vulnerable: an unpatched glibc with every precondition present; not-vulnerable: patched, or a precondition is missing; unknown: could not decide",
  ),
  vulnerable: z.boolean(),
  riskLevel: RiskLevel,
  action: HostAction,
  summary: z.string(),
  reasons: z.array(z.string()),
  notChecked: z.array(z.string()),
  recommendations: z.array(z.string()),
  stopgaps: z.array(z.string()),
  fixedVersion: z.string(),
});

export type SetuidProgram = z.infer<typeof SetuidProgramSchema>;
export type Status = z.infer<typeof StatusSchema>;
export type SignalT = z.infer<typeof Signal>;
export type PatchStateT = z.infer<typeof PatchState>;
export type HostActionT = z.infer<typeof HostAction>;
export type VerdictT = z.infer<typeof Verdict>;
export type RiskLevelT = z.infer<typeof RiskLevel>;
