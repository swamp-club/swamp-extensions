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
 * Per-host connection facts recorded by `resolve` and `apply`, so a model
 * driving the fleet through `runModel` can tell how a host is reached and
 * how its key is checked without reading this definition's arguments.
 *
 * Every fact describes what swamp passes to ssh, in the order ssh receives
 * it. The runner's ssh_config can add settings the extension cannot see.
 * Proxy settings appear only as a digest: a proxy command can carry
 * credentials. The digest is a plain, unsalted SHA-256 so it compares
 * across fleets; it is not confidential, and a guessable proxy value can be
 * confirmed by hashing guesses.
 *
 * @module
 */

import type { EffectiveTransport } from "./hosts.ts";
import type { HostKeyPolicy } from "./schemas.ts";
import { effectiveHostKeyPolicy } from "./host_keys.ts";
import { toHex } from "./hex.ts";

type SshEffective = Extract<EffectiveTransport, { kind: "ssh" }>;

/** Connection facts for one ssh host. Absent fields mean "not set". */
export interface ConnectionFacts {
  hostKeyPolicy?: HostKeyPolicy;
  proxyDigest?: string;
  bindAddress?: string;
  controlMaster: boolean;
  controlOptions?: string[];
}

/**
 * Split an `-o` option into its lower-cased keyword and value. ssh accepts
 * both `Key=Value` and `Key Value`, with surrounding whitespace.
 */
export function splitOption(
  option: string,
): { keyword: string; value: string } {
  const m = /^\s*([^\s=]+)\s*(?:=\s*|\s+)?(.*?)\s*$/.exec(option);
  if (!m) return { keyword: "", value: "" };
  return { keyword: m[1].toLowerCase(), value: m[2] };
}

const PROXY_KEYWORDS = new Set(["proxyjump", "proxycommand"]);
const CONTROL_KEYWORDS = new Set([
  "controlpath",
  "controlmaster",
  "controlpersist",
]);

/**
 * The proxy settings swamp passes, as `[keyword, value]` pairs in argv
 * order: the `proxyCommand` field (`-o ProxyCommand=`), then any ProxyJump
 * or ProxyCommand in `extraOptions`, then the `proxyJump` field (`-J`).
 * Mirrors the emit order in runner.ts `sshCommonOpts`.
 */
function proxySettings(t: SshEffective): [string, string][] {
  const out: [string, string][] = [];
  if (t.proxyCommand !== undefined) out.push(["proxycommand", t.proxyCommand]);
  for (const extra of t.extraOptions) {
    const { keyword, value } = splitOption(extra);
    if (PROXY_KEYWORDS.has(keyword)) out.push([keyword, value]);
  }
  if (t.proxyJump !== undefined) out.push(["proxyjump", t.proxyJump]);
  return out;
}

/**
 * Lowercase hex SHA-256 of the proxy settings, or undefined when none are
 * passed. Equal digests mean the same settings were passed; different
 * digests do not prove different routes (ssh ignores a setting when an
 * earlier one wins).
 */
export async function proxyDigest(
  t: SshEffective,
): Promise<string | undefined> {
  const settings = proxySettings(t);
  if (settings.length === 0) return undefined;
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(JSON.stringify(settings)),
  );
  return toHex(new Uint8Array(digest));
}

/** Connection facts for a merged transport; undefined for tailscale hosts. */
export async function connectionFacts(
  t: EffectiveTransport,
): Promise<ConnectionFacts | undefined> {
  if (t.kind !== "ssh") return undefined;
  const policy = effectiveHostKeyPolicy(t);
  const digest = await proxyDigest(t);
  const bind = t.extraOptions
    .map(splitOption)
    .find((o) => o.keyword === "bindaddress");
  const control = t.extraOptions.filter((o) =>
    CONTROL_KEYWORDS.has(splitOption(o).keyword)
  );
  return {
    ...(policy !== undefined ? { hostKeyPolicy: policy } : {}),
    ...(digest !== undefined ? { proxyDigest: digest } : {}),
    ...(bind !== undefined ? { bindAddress: bind.value } : {}),
    controlMaster: t.controlMaster.enabled,
    ...(control.length > 0 ? { controlOptions: control } : {}),
  };
}
