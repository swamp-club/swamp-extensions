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

import { dirname } from "jsr:@std/path@1.1.4";
import type { Platform } from "./agent_runner/types.ts";
import { getProvider } from "./agent_runner/providers/registry.ts";
import { buildSubprocessEnv } from "./agent_runner/runner.ts";
import { runSupervised } from "./agent_runner/supervise.ts";
import { FactoryError } from "./factory/errors.ts";
import type { Settings } from "./settings.ts";

/** A CLI only reads what is stored, so an answer that takes longer is none. */
const LONGEST_MS = 15_000;

type Provider = Settings["agent"]["provider"];

interface Answer {
  readonly code: number;
  readonly stdout: string;
  readonly stderr: string;
}

/** How each CLI is asked, how it says no, and what signs it in. */
const CLIS: Readonly<
  Record<Provider, {
    readonly status: readonly string[];
    readonly signIn: string;
    saysNo(answer: Answer): boolean;
  }>
> = {
  claude: {
    status: ["auth", "status"],
    signIn: "auth login",
    saysNo({ code, stdout }) {
      if (code !== 1) return false;
      try {
        const said: unknown = JSON.parse(stdout);
        return typeof said === "object" && said !== null &&
          "loggedIn" in said && said.loggedIn === false;
      } catch {
        return false;
      }
    },
  },
  codex: {
    status: ["login", "status"],
    signIn: "login",
    saysNo: ({ code, stdout, stderr }) =>
      code === 1 &&
      `${stdout}\n${stderr}`.split("\n").some((line) =>
        line.trim() === "Not logged in"
      ),
  },
};

/** Whether a CLI said that it is signed out, in exactly its own words. */
export const saysSignedOut = (provider: Provider, answer: Answer): boolean =>
  CLIS[provider].saysNo(answer);

/**
 * Refuses a CLI that says it is not signed in, before an attempt counts. It
 * asks the CLI itself, which starts no agent and costs nothing. Any other
 * answer, or none, stops nobody: a CLI may change what it says.
 */
export async function requireSignIn(
  { agent }: Settings,
  binary: string,
  { platform, signal, warn, timeLimitMs = LONGEST_MS }: {
    readonly platform: Platform;
    readonly signal: AbortSignal;
    readonly warn: (message: string) => void;
    readonly timeLimitMs?: number;
  },
): Promise<void> {
  if (agent.auth !== "cli") return;
  const { status, signIn } = CLIS[agent.provider];
  const unknown = (why: string) =>
    warn(
      `The ${agent.provider} CLI did not say whether it is signed in (${why}), so the agent is started without knowing`,
    );
  let answer;
  try {
    answer = await runSupervised(binary, {
      args: [...status],
      // Not the workspace, whose settings the CLI could read.
      cwd: dirname(binary),
      env: buildSubprocessEnv(
        getProvider(agent.provider).apiKeyEnvName({}),
        undefined,
        true,
      ),
      platform,
      signal,
      timeLimitMs,
      endLeftovers: true,
    });
  } catch (error) {
    signal.throwIfAborted();
    return unknown((error as Error).message);
  }
  signal.throwIfAborted();
  if (answer.timedOut) return unknown("no answer in time");
  if (saysSignedOut(agent.provider, answer)) {
    throw new FactoryError(
      "not_allowed",
      `The ${agent.provider} CLI is not signed in on this machine, so no agent was started and no attempt was used. Sign in there, as the user the worker runs as: '${binary}' ${signIn}`,
    );
  }
  if (answer.code !== 0) unknown(`exit code ${answer.code}`);
}
