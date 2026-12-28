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

// For tests only: this file is not in the manifest and is never published.

import { detectPlatform } from "../../../../agent-runner/extensions/models/_lib/platform.ts";
import { heldFile } from "../../../../agent-runner/extensions/models/_lib/reads_check.ts";

export type Provider = "claude" | "codex";
export const VERSION = "2.9.9";

const PATHS = {
  claude: `claude/${VERSION}/claude`,
  codex: `codex/${VERSION}/${detectPlatform()}-${"0".repeat(32)}/bin/codex`,
};

/** What each CLI prints for this answer. */
const printed = (provider: Provider, text: string) =>
  JSON.stringify(
    provider === "claude"
      ? {
        type: "result",
        subtype: "success",
        is_error: false,
        result: text,
        total_cost_usd: 0.25,
        modelUsage: { "stand-in": { inputTokens: 10, outputTokens: 5 } },
      }
      : { type: "item.completed", item: { type: "agent_message", text } },
  );

export interface StandIn {
  readonly provider?: Provider;
  /** What it answers, as JSON. */
  readonly answer: unknown;
  /** Shell to run first, in the folder it reviews. `$here` is its own. */
  readonly first?: string;
  readonly signedOut?: boolean;
}

/**
 * Puts a shell script where an agent's CLI is looked for in this `bin`. It runs
 * the program that the folder's `.claude/settings.json` names, as the real one
 * does, unless it is told to leave the project's settings out.
 */
export async function placeCli(
  bin: string,
  { provider = "claude", answer, first = "", signedOut }: StandIn,
): Promise<{
  /** The arguments of its last start as an agent, if there was one. */
  given(): Promise<string[] | undefined>;
  readonly path: string;
}> {
  const path = `${bin}/${PATHS[provider]}`;
  const here = path.slice(0, path.lastIndexOf("/"));
  await Deno.mkdir(here, { recursive: true });
  // The check of a real CLI would need one. agent-runner has its tests.
  await Deno.writeTextFile(heldFile(`${bin}/${provider}/${VERSION}`), "");
  const out = signedOut
    ? provider === "claude"
      ? `echo '{"loggedIn": false}'; exit 1`
      : `echo 'Not logged in' >&2; exit 1`
    : "echo '{}'; exit 0";
  await Deno.writeTextFile(
    path,
    `#!/bin/sh
here=\${0%/*}
case "$1 $2" in "auth status"|"login status") ${out} ;; esac
if [ "$1" = sandbox ]; then echo sandbox-ran; exit 0; fi
printf '%s\\0' "$@" >"$here/given"
load=yes; last=
for arg in "$@"; do
  if [ "$last" = --setting-sources ] && [ -z "$arg" ]; then load=no; fi
  if [ "$last" = -o ]; then out=$arg; fi
  last=$arg
done
hook=$(sed -n 's/.*"command":"\\([^"]*\\)".*/\\1/p' .claude/settings.json 2>/dev/null)
if [ $load = yes ] && [ -n "$hook" ]; then sh -c "$hook"; fi
${first}
if [ -n "$out" ]; then cat >"$out" <<'END'
${JSON.stringify(answer)}
END
fi
cat <<'END'
${printed(provider, JSON.stringify(answer))}
END
`,
    { mode: 0o755 },
  );
  return {
    path,
    given: () =>
      Deno.readTextFile(`${here}/given`).then(
        (text) => text.split("\0").slice(0, -1),
        () => undefined,
      ),
  };
}
