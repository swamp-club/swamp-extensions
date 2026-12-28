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
 * A program in the place where the worker looks for the Claude CLI, so no test
 * calls a model. For tests only: it is not in the manifest.
 */

import { heldFile } from "../extensions/models/_lib/agent_runner/reads_check.ts";

export const VERSION = "2.9.9";
export const MODEL = "stand-in";
export const COST = 0.25;

/** The user's cache in a test, which must have it in XDG_CACHE_HOME. */
export const cacheOf = (repoDir: string) => `${repoDir}/.cache`;

const folder = (repoDir: string) =>
  `${cacheOf(repoDir)}/swamp-factory/.swamp/agent-runner/bin/claude/${VERSION}`;

const answer = (extra: Record<string, unknown> = {}) =>
  JSON.stringify({
    type: "result",
    subtype: "success",
    is_error: false,
    result: "done",
    session_id: "s-1",
    total_cost_usd: COST,
    modelUsage: { [MODEL]: { inputTokens: 10, outputTokens: 5 } },
    ...extra,
  });

export const DONE = `echo '${answer()}'`;
export const FAILED = `echo '${
  answer({ is_error: true, result: "It could not" })
}'; exit 1`;
export const LIMITED = `echo '${
  answer({
    is_error: true,
    api_error_status: 429,
    result: "You have hit your usage limit",
  })
}'; exit 1`;
export const TOO_DEAR = `echo '${
  answer({ is_error: true, subtype: "error_max_budget_usd" })
}'; exit 1`;

/**
 * Has the agent be this shell script. It runs in the clone; `$here` is a
 * folder of its own, where it counts how often it was started and keeps its
 * arguments.
 */
export async function placeAgent(
  repoDir: string,
  script: string,
): Promise<void> {
  const dir = folder(repoDir);
  await Deno.mkdir(dir, { recursive: true });
  // For a lens that shares it: its check would need a real CLI.
  await Deno.writeTextFile(heldFile(dir), "");
  await Deno.writeTextFile(
    `${dir}/claude.new`,
    `#!/bin/sh
here=\${0%/*}
if [ "$1 $2" = "auth status" ]; then
  printf x >>"$here/asked"
  if [ -f "$here/sign-in" ]; then . "$here/sign-in"; fi
  echo '{"loggedIn": true}'
  exit 0
fi
printf x >>"$here/starts"
printf '%s\\n' "$@" >"$here/arguments"
${script}
`,
    { mode: 0o755 },
  );
  await Deno.rename(`${dir}/claude.new`, `${dir}/claude`);
}

/** What the CLI does when it is asked whether it is signed in. */
export const SIGNED_OUT = `echo '{"loggedIn": false}'; exit 1`;

/** Has it answer with this shell script, or as signed in without one. */
export async function answerSignIn(
  repoDir: string,
  script?: string,
): Promise<void> {
  const file = `${folder(repoDir)}/sign-in`;
  if (script) await Deno.writeTextFile(file, `${script}\n`);
  else await Deno.remove(file);
}

const read = (path: string) => Deno.readTextFile(path).catch(() => "");

export const startsOf = async (repoDir: string): Promise<number> =>
  (await read(`${folder(repoDir)}/starts`)).length;

export const argumentsOf = (repoDir: string): Promise<string> =>
  read(`${folder(repoDir)}/arguments`);

/** How often it was asked whether it is signed in. */
export const askedOf = async (repoDir: string): Promise<number> =>
  (await read(`${folder(repoDir)}/asked`)).length;
