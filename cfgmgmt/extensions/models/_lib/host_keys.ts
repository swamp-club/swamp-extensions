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
  "on first contact (accept-new), unless nodeHostKeyPolicy or " +
  "SWAMP_CFGMGMT_HOST_KEY_POLICY is 'pinned', which refuses the connection.";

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

/**
 * The environment variable that sets a host-key policy for every model run
 * by this process. 'pinned' is a floor no definition can lower.
 */
export const HOST_KEY_POLICY_ENV = "SWAMP_CFGMGMT_HOST_KEY_POLICY";

/** The host-key policies a definition or the environment can ask for. */
export const HOST_KEY_POLICIES = ["pinned", "accept-new"] as const;

/** A host-key policy: 'pinned' requires pinned keys, 'accept-new' trusts on first use. */
export type HostKeyPolicy = typeof HOST_KEY_POLICIES[number];

const POLICY_DESCRIPTION =
  "How the host key is verified. 'pinned': the host must present one of " +
  "nodeHostKeys, and a definition without nodeHostKeys is refused before " +
  "any connection is made. 'accept-new': a host's key is accepted on first " +
  "contact and stored in the runner's known_hosts; it cannot be combined " +
  "with nodeHostKeys. Unset: nodeHostKeys set means pinned, otherwise " +
  `accept-new, unless ${HOST_KEY_POLICY_ENV}=pinned is set where the ` +
  "method runs, which no definition can lower.";

/** `nodeHostKeyPolicy` for a model's globalArguments. */
export const nodeHostKeyPolicy = z.enum(HOST_KEY_POLICIES).optional()
  .describe(POLICY_DESCRIPTION);

/** `nodeHostKeyPolicy` for a model's inputsSchema. */
export const nodeHostKeyPolicyInput = z.enum(HOST_KEY_POLICIES).optional()
  .describe(POLICY_DESCRIPTION);

/**
 * Why a connection's host-key settings must be refused, or null when they
 * are usable. `envValue` is the value of {@link HOST_KEY_POLICY_ENV}.
 * Messages name settings, never key material.
 */
export function hostKeyPolicyIssue(
  policy: HostKeyPolicy | undefined,
  hostKeys: string[] | undefined,
  envValue: string | undefined,
): string | null {
  const env = envValue?.trim() || undefined;
  if (
    env !== undefined && !(HOST_KEY_POLICIES as readonly string[]).includes(env)
  ) {
    return `${HOST_KEY_POLICY_ENV} must be 'pinned' or 'accept-new', not ${
      JSON.stringify(env.slice(0, 40))
    }`;
  }
  const hasKeys = (hostKeys?.length ?? 0) > 0;
  if (policy === "accept-new" && hasKeys) {
    return "Host key policy 'accept-new' cannot be combined with pinned " +
      "host keys: drop the keys, or set the policy to 'pinned'";
  }
  if (env === "pinned" && policy === "accept-new") {
    return `Host key policy 'accept-new' is refused: ${HOST_KEY_POLICY_ENV}` +
      "=pinned requires pinned host keys for every connection";
  }
  const effective = policy ?? env;
  if (effective === "pinned" && !hasKeys) {
    const source = policy === "pinned"
      ? "the definition's host key policy"
      : `${HOST_KEY_POLICY_ENV}=pinned`;
    return `Refusing to connect without pinned host keys (${source}): set ` +
      "nodeHostKeys (sshHostKeys on @swamp/cfgmgmt/node) to the host's " +
      "public keys";
  }
  return null;
}
