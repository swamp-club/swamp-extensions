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

import { assert, assertEquals } from "@std/assert";
import {
  type Answer,
  type Check,
  type CheckerContext,
  MAX_FINDINGS,
  runCheck,
  RunSchema,
} from "./checker.ts";

/** Runs a check with ledgers that take anything, and returns its record. */
async function recorded(
  work: (dir: string) => Answer | Promise<Answer>,
  rest: Partial<Check> = {},
  repoDir = "/work",
) {
  const runs: Record<string, unknown>[] = [];
  const context: CheckerContext = {
    globalArgs: {},
    definition: { name: "wi-1-tests" },
    repoDir,
    writeResource: (_spec, name, data) => {
      runs.push(data);
      return Promise.resolve({ name, version: runs.length });
    },
    runModel: () => Promise.resolve({ ok: true, resources: [] }),
  };
  await runCheck(context, {
    subject: "plan:wi-1@v1#1",
    settings: { verifier: "tests", bind: "none" },
    by: { kind: "rule", version: "1" },
    work: async (dir) => await work(dir),
    ...rest,
  });
  assertEquals(runs.length, 1);
  return RunSchema.parse(runs[0]);
}

Deno.test("runCheck: keeps the worst findings and says how many it left out", async () => {
  const minor = Array.from({ length: MAX_FINDINGS + 4 }, (_, i) => ({
    severity: "low",
    title: `minor ${i}`,
  }));
  const run = await recorded(
    () => ({
      verdict: "fail",
      findings: [...minor, { severity: "critical", title: "bad" }],
    }),
    { severities: ["critical", "high", "medium", "low"] },
  );
  assertEquals(run.findings.length, MAX_FINDINGS);
  assertEquals(run.findings[0].title, "bad");
  assertEquals(run.reason, "5 more findings were left out");
});

Deno.test("runCheck: a file it was told to read must hold still", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${dir}/plan.md`, "one");
    const files = ["plan.md"];
    const pass: Answer = { verdict: "pass" };
    const still = await recorded(() => pass, { files }, dir);
    assertEquals([still.verdict, still.files?.[0].path], ["pass", "plan.md"]);
    const moved = await recorded(
      async (at) => {
        await Deno.writeTextFile(`${at}/plan.md`, "two");
        return pass;
      },
      { files },
      dir,
    );
    assertEquals(moved.verdict, "error");
    assert(moved.reason?.includes('"plan.md" changed'), moved.reason);
    const gone = await recorded(() => pass, { files: ["gone.md"] }, dir);
    assertEquals(gone.verdict, "error");
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("runCheck: a working directory is relative to the swamp repository", async () => {
  for (
    const [workingDir, expected] of [
      [undefined, "/work"],
      ["app", "/work/app"],
      ["/else", "/else"],
    ]
  ) {
    let seen = "";
    await recorded((dir) => {
      seen = dir;
      return { verdict: "pass" };
    }, { settings: { verifier: "tests", bind: "none", workingDir } });
    assertEquals(seen, expected);
  }
});

Deno.test("runCheck: says when nothing tied the work to the subject", async () => {
  const run = await recorded(() => ({ verdict: "pass", model: "m-1" }));
  assertEquals([run.bound, run.by.model, run.by.id], [
    false,
    "m-1",
    "wi-1-tests",
  ]);
});
