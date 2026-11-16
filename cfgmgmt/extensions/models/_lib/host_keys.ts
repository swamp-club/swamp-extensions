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
 * Pinned SSH host keys: the `nodeHostKeys` field every model shares, and the
 * per-connection known_hosts file they are checked against.
 *
 * The line rules match `@swamp/ssh` (hostKeys), copied rather than imported
 * because extensions do not import each other.
 *
 * @module
 */

import { z } from "zod";

/** Public-key algorithms OpenSSH accepts in a known_hosts line. */
export const KNOWN_KEY_ALGORITHMS: ReadonlySet<string> = new Set([
  "ssh-ed25519",
  "ssh-rsa",
  "ecdsa-sha2-nistp256",
  "ecdsa-sha2-nistp384",
  "ecdsa-sha2-nistp521",
  "sk-ssh-ed25519@openssh.com",
  "sk-ecdsa-sha2-nistp256@openssh.com",
  "ssh-dss",
]);

// deno-lint-ignore no-control-regex
const HOST_KEY_LINE = /^(\S+) [A-Za-z0-9+/]+={0,3}( [^\x00\r\n]*)?$/;

/** Why `line` is not a usable OpenSSH public-key line, or null when it is. */
export function hostKeyLineIssue(line: string): string | null {
  if (!HOST_KEY_LINE.test(line)) {
    return "must be '<algorithm> <base64> [comment]' on one line";
  }
  const [algorithm, data] = line.split(" ");
  if (!KNOWN_KEY_ALGORITHMS.has(algorithm)) {
    return `algorithm must be one of: ${[...KNOWN_KEY_ALGORITHMS].join(", ")}`;
  }
  // OpenSSH key blobs are always padded base64; atob alone is lenient about
  // missing padding, so check the length too.
  if (data.length % 4 !== 0) return "key data must be valid base64";
  try {
    atob(data);
  } catch {
    return "key data must be valid base64";
  }
  return null;
}

const HostKeyLineSchema = z.string().superRefine((line, ctx) => {
  const issue = hostKeyLineIssue(line);
  if (issue) {
    ctx.addIssue({ code: "custom", message: `nodeHostKeys[] ${issue}` });
  }
});

const DESCRIPTION =
  "Expected SSH host public keys, one OpenSSH public-key line each (the " +
  "content of the host's /etc/ssh/ssh_host_*_key.pub). When set, the host's " +
  "key must be one of these on every connection, and the runner's own " +
  "known_hosts is neither read nor written. Unset: a host's key is accepted " +
  "on first contact (accept-new).";

/** `nodeHostKeys` for a model's globalArguments. */
export const nodeHostKeys = z.array(HostKeyLineSchema).min(1).optional()
  .describe(DESCRIPTION);

/** `nodeHostKeys` for a model's inputsSchema. */
export const nodeHostKeysInput = z.array(z.string()).optional().describe(
  DESCRIPTION,
);

/** known_hosts content pinning `keys` under `alias`. */
export function knownHostsContent(alias: string, keys: string[]): string {
  return keys.map((k) => `${alias} ${k}\n`).join("");
}
