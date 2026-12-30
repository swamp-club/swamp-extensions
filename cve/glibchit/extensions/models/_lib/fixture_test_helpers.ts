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
 * Probe output for tests: a Debian 12 container from the postgres:17.2 image
 * (glibc 2.36-9+deb12u9, libc translations, setuid su), as the real probe
 * printed it, trimmed. Shared by the model and report tests.
 *
 * @module
 */

import { analyze, parseProbe, type TargetKind } from "./analysis.ts";
import type { Status } from "./schemas.ts";

export const POSTGRES_17_2: Record<string, string> = {
  HOSTNAME: "pg",
  UNAME: "Linux",
  UID: "0",
  OS_ID: "debian",
  OS_VER: "12",
  OS_CODENAME: "bookworm",
  OS_PRETTY: "Debian GNU/Linux 12 (bookworm)",
  CONTAINER: "yes",
  NNP: "0",
  LIBC: "glibc",
  GLIBC_VERSION: "2.36",
  PKG_MANAGER: "dpkg",
  CATALOG_COUNT: "37",
  CATALOG_UNREADABLE: "no",
  SETUID_SCAN: "ok",
};

export const POSTGRES_LISTS: Record<string, string[]> = {
  PKG_VERSION: ["2.36-9+deb12u9"],
  CATALOG: ["libc|/usr/share/locale/de/LC_MESSAGES/libc.mo"],
  SETUID: ["/usr/bin/su|0", "/usr/bin/passwd|0"],
};

/** Grades probe key/values the way the model does. */
export function statusFrom(
  kv: Record<string, string>,
  lists: Record<string, string[]> = {},
  target = "box",
  targetKind: TargetKind = "image",
): Status {
  const lines = Object.entries(kv).map(([k, v]) => `GLIBCHIT_${k}=${v}`);
  for (const [k, vs] of Object.entries(lists)) {
    for (const v of vs) lines.push(`GLIBCHIT_${k}=${v}`);
  }
  lines.push("GLIBCHIT_DONE=1");
  return analyze(parseProbe(lines.join("\n")), { target, targetKind });
}
