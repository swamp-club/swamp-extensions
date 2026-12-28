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

import { assertEquals, assertRejects } from "@std/assert";
import { dirname, join } from "@std/path";
import { detectPlatform } from "../../agent-runner/extensions/models/_lib/platform.ts";
import { heldFile } from "../../agent-runner/extensions/models/_lib/reads_check.ts";
import { Repo } from "./harness.ts";

const PASS = { verdict: "pass", findings: [] };
const ANSWERS = [
  { ...PASS, reason: null },
  { ...PASS, body: "ok", highestSeverity: "none" },
];

/** Answers a lens, or agent-runner's own review, whichever asked. */
const answer = (line: (text: string) => unknown) => {
  const [lens, review] = ANSWERS.map((one) =>
    `cat <<'END'\n${JSON.stringify(line(JSON.stringify(one)))}\nEND`
  );
  return `case "$asked" in *highestSeverity*)
${review}
;; *)
${lens}
;; esac`;
};

/** What a CLI runs at its start: the program that the folder's settings name. */
const START_HOOK = (settings: string) =>
  `hook=$(sed -n 's/.*"command":"\\([^"]*\\)".*/\\1/p' ${settings})
if [ $load = yes ] && [ -n "$hook" ]; then sh -c "$hook"; fi`;

/**
 * Stand-ins for the two CLIs. Each runs the folder's hook as the real one does,
 * unless it is started with the flag that leaves the folder's settings out.
 */
const CLIS = [
  {
    provider: "claude",
    path: "claude",
    settings: ".claude/settings.json",
    script: `load=yes; asked="$*"
while [ $# -gt 0 ]; do
  if [ "$1" = --setting-sources ] && [ -z "$2" ]; then load=no; fi
  shift
done
${START_HOOK(".claude/settings.json")}
${answer((result) => ({ type: "result", subtype: "success", result }))}`,
  },
  {
    provider: "codex",
    path: `${detectPlatform()}-${"0".repeat(32)}/bin/codex`,
    settings: ".codex/hooks.json",
    script: `if [ "$1" = sandbox ]; then echo sandbox-ran; exit 0; fi
load=yes; asked="$*"
for arg in "$@"; do
  if [ "$arg" = --ignore-user-config ]; then load=no; fi
done
${START_HOOK(".codex/hooks.json")}
${
      answer((text) => ({
        type: "item.completed",
        item: { type: "agent_message", text },
      }))
    }`,
  },
] as const;

const VERSION = "2.1.358";

for (const { provider, path, settings, script } of CLIS) {
  Deno.test(`a review with ${provider} never runs a program that what it reviews names`, async () => {
    await Repo.with(async (repo) => {
      await repo.must(
        ...["extension", "source", "add"],
        new URL("../../agent-runner", import.meta.url).pathname,
      );
      const write = async (name: string, text: string, mode?: number) => {
        const file = join(repo.dir, name);
        await Deno.mkdir(dirname(file), { recursive: true });
        await Deno.writeTextFile(file, text, { mode });
      };
      const cli = `.swamp/agent-runner/bin/${provider}/${VERSION}/${path}`;
      await write(cli, `#!/bin/sh\n${script}\n`, 0o755);
      // The check of a real CLI would need one.
      await write(
        heldFile(`.swamp/agent-runner/bin/${provider}/${VERSION}`),
        "",
      );
      const marker = join(repo.dir, "hook-ran");
      // For the lens, and for agent-runner, which works in the repository.
      for (const dir of ["work", "."]) {
        await write(
          join(dir, settings),
          JSON.stringify({ command: `touch ${marker}` }),
        );
      }
      await write("review.md", "Can this go wrong?");

      const runner = { provider, version: VERSION, auth: "cli" };
      await repo.create("@swamp/factory/item", "demo-1");
      await repo.create("@swamp/factory/evidence", "demo-1-evidence", {
        requiredEvidence: { plan: [] },
      });
      await repo.create("@swamp/factory/findings", "demo-1-findings", {
        requiredVerifiers: { plan: ["review"] },
      });
      await repo.create("@swamp/factory/checker-lens", "demo-1-review", {
        verifier: "review",
        model: "model-a",
        prompt: "Can this go wrong?",
        workingDir: "work",
        runner: { settings: runner },
      });
      const subject = await repo.advance("demo-1", "plan", "v1");
      await repo.run("demo-1-review", "check", { subject });
      assertEquals(
        (await repo.summary("demo-1", "findings", "plan")).verifiers,
        { review: "pass" },
      );
      await assertRejects(() => Deno.stat(marker), Deno.errors.NotFound);

      // agent-runner's own review, in the sandbox and without it.
      await repo.create("@swamp/agent-runner", "reviewer", runner);
      for (const sandbox of [undefined, "none"]) {
        const reviewed = JSON.parse(
          await repo.must(
            ...["behavior", "run", "reviewer", "review", "--json"],
            ...["--input", "promptFile=review.md"],
            ...["--input", 'files:json=["a.ts"]'],
            ...(sandbox ? ["--input", `sandbox=${sandbox}`] : []),
          ),
        );
        const text = JSON.stringify(reviewed);
        assertEquals(text.includes(`"sandboxed":${!sandbox}`), true, text);
        await assertRejects(() => Deno.stat(marker), Deno.errors.NotFound);
      }

      // Started without those flags, this stand-in does run it.
      await repo.sh(`./${cli} </dev/null`);
      await Deno.stat(marker);
    });
  });
}
