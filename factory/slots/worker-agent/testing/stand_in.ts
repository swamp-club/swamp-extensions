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
  await Deno.writeTextFile(
    `${dir}/claude.new`,
    `#!/bin/sh
here=\${0%/*}
printf x >>"$here/starts"
printf '%s\\n' "$@" >"$here/arguments"
${script}
`,
    { mode: 0o755 },
  );
  await Deno.rename(`${dir}/claude.new`, `${dir}/claude`);
}

const read = (path: string) => Deno.readTextFile(path).catch(() => "");

export const startsOf = async (repoDir: string): Promise<number> =>
  (await read(`${folder(repoDir)}/starts`)).length;

export const argumentsOf = (repoDir: string): Promise<string> =>
  read(`${folder(repoDir)}/arguments`);
