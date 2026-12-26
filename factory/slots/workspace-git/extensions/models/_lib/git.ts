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

import { withoutCredentials } from "./settings.ts";

const text = new TextDecoder();
/** The longest that one call over the network may take. */
const LONGEST_MS = 30 * 60_000;
/** Waits for nobody, and notices a connection that is gone. */
const SSH =
  "ssh -oBatchMode=yes -oConnectTimeout=30 -oServerAliveInterval=15 -oServerAliveCountMax=4";

/** Of git's own variables, the ones that say how to sign in and connect. */
const SIGNS_IN =
  /^GIT_(SSH|SSH_COMMAND|ASKPASS|CONFIG_(GLOBAL|SYSTEM|NOSYSTEM|COUNT|KEY_\d+|VALUE_\d+)|(PROXY_)?SSL_.+)$/;

const COMMON = {
  GIT_TERMINAL_PROMPT: "0",
  GIT_LITERAL_PATHSPECS: "1",
  // Others, such as ext::, run a program that the address names.
  GIT_ALLOW_PROTOCOL: "https:http:ssh:file",
  LC_ALL: "C",
};

/** What git gets its variables from. A test can put its own in place of it. */
export const machine = { variables: () => Deno.env.toObject() };

function variables(keep: (name: string) => boolean): Record<string, string> {
  return Object.fromEntries(
    Object.entries(machine.variables()).filter(([name]) =>
      !name.startsWith("SWAMP_") && (!name.startsWith("GIT_") || keep(name))
    ),
  );
}

/** Nobody's git settings but the repository's own. */
const alone = () => ({
  ...variables(() => false),
  ...COMMON,
  GIT_CONFIG_GLOBAL: "/dev/null",
  GIT_CONFIG_NOSYSTEM: "1",
});

/** The machine's own git settings, for the way it signs in. */
async function signedIn(): Promise<Record<string, string>> {
  const env: Record<string, string> = {
    ...variables((name) => SIGNS_IN.test(name)),
    ...COMMON,
  };
  if ("GIT_SSH" in env || "GIT_SSH_COMMAND" in env) return env;
  const { code } = await new Deno.Command("git", {
    args: ["config", "--get", "core.sshCommand"],
    // Not a repository, so only the machine's settings are read.
    cwd: "/",
    env,
    clearEnv: true,
    stdin: "null",
  }).output();
  return code === 0 ? env : { ...env, GIT_SSH_COMMAND: SSH };
}

export interface GitOptions {
  readonly cwd: string;
  /** Set for a call to the remote. Only those see the machine's settings. */
  readonly online?: { readonly signal?: AbortSignal };
  /** Exit codes that are answers rather than failures. */
  readonly allow?: readonly number[];
  /** More of git's `-c` settings. */
  readonly config?: readonly string[];
  /** More variables, for a repository that is not at `cwd`. */
  readonly env?: Readonly<Record<string, string>>;
}

/** Runs git without hooks, and gives back what it wrote. */
export async function git(
  args: readonly string[],
  { cwd, online, allow = [], config = [], env = {} }: GitOptions,
): Promise<{ code: number; out: string }> {
  const timeout = AbortSignal.timeout(LONGEST_MS);
  const { code, stdout, stderr } = await new Deno.Command("git", {
    args: [
      "--no-optional-locks",
      ...[
        "core.hooksPath=/dev/null",
        "core.fsmonitor=false",
        "core.quotePath=false",
        "core.autocrlf=false",
        "gc.auto=0",
        "maintenance.auto=false",
        // What the machine prefers for new repositories is not for these.
        "init.defaultRefFormat=files",
        // A connection that says nothing for a minute is given up.
        "http.lowSpeedLimit=1",
        "http.lowSpeedTime=60",
        ...config,
      ].flatMap((one) => ["-c", one]),
      ...args,
    ],
    cwd,
    env: { ...online ? await signedIn() : alone(), ...env },
    clearEnv: true,
    stdin: "null",
    signal: online?.signal
      ? AbortSignal.any([online.signal, timeout])
      : timeout,
  }).output();
  if (code !== 0 && !allow.includes(code)) {
    const said = withoutCredentials(text.decode(stderr).trim()).slice(-1000);
    throw new Error(`git ${args[0]} failed: ${said || `exit code ${code}`}`);
  }
  return { code, out: text.decode(stdout) };
}

export const lines = (out: string): string[] =>
  out.split("\n").filter((line) => line !== "");
