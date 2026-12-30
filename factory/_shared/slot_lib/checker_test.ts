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
import { z } from "npm:zod@4.6.7";
import { SETTINGS_RESOURCE } from "../lib/settings.ts";
import {
  type Answer,
  type Check,
  type CheckerContext,
  CheckerSettings,
  MAX_FINDINGS,
  runCheck,
  RunSchema,
} from "./checker.ts";
import { digestFiles } from "./binding.ts";

const Settings = z.object(CheckerSettings);

const REPOSITORY = await Deno.makeTempDir();
await Deno.writeTextFile(`${REPOSITORY}/.swamp.yaml`, "");
globalThis.addEventListener(
  "unload",
  () => Deno.removeSync(REPOSITORY, { recursive: true }),
);

/** Runs a check with ledgers that take anything, and returns its record. */
async function recorded(
  work: (dir: string) => Answer | Promise<Answer>,
  { workingDir, expectedFiles, ...rest }: Partial<Check> & {
    workingDir?: string;
    expectedFiles?: Record<string, string>;
  } = {},
  repoDir = REPOSITORY,
  subjects: () => Record<string, string> = () => ({}),
) {
  const runs: Record<string, unknown>[] = [];
  const settings = new Map<string, Record<string, unknown>>();
  const context: CheckerContext = {
    globalArgs: { verifier: "tests", bind: "none", workingDir, expectedFiles },
    definition: { name: "wi-1-tests" },
    repoDir,
    createCelEnvironment: () => {
      throw new Error("a checker has no rules");
    },
    readResource: (name) => Promise.resolve(settings.get(name) ?? null),
    redactor: { redact: (text: string) => text },
    writeResource: (spec, name, data) => {
      if (spec === SETTINGS_RESOURCE) {
        settings.set(name, data);
        return Promise.resolve({ name, version: 1 });
      }
      runs.push(data);
      return Promise.resolve({ name, version: runs.length });
    },
    runModel: ({ method }) =>
      Promise.resolve({
        ok: true,
        resources: method === "summary"
          ? [{ name: "summary-main", attributes: { subjects: subjects() } }]
          : [],
      }),
  };
  await runCheck(context, "plan:wi-1@v1#1", Settings, () => ({
    by: { kind: "rule", version: "1" },
    work: async (dir) => await work(dir),
    ...rest,
  }));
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
  await Deno.writeTextFile(`${dir}/.swamp.yaml`, "");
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

Deno.test("runCheck: an expected file is the item's current version throughout", async () => {
  const dir = await Deno.makeTempDir();
  await Deno.writeTextFile(`${dir}/.swamp.yaml`, "");
  try {
    await Deno.mkdir(`${dir}/plans`);
    await Deno.mkdir(`${dir}/work`);
    const path = `${dir}/plans/wi-1.md`;
    await Deno.writeTextFile(path, "one");
    const [{ sha256 }] = await digestFiles(dir, ["plans/wi-1.md"]);
    let plan = `plan:wi-1@sha256:${sha256}#1`;
    const expected = "../plans/wi-1.md";
    const check = (work: () => Promise<void> | void) =>
      recorded(
        async () => {
          await work();
          return { verdict: "pass" };
        },
        {
          workingDir: "work",
          files: [expected],
          expectedFiles: { plan: expected },
        },
        dir,
        () => ({ plan }),
      );
    const good = await check(() => {});
    assertEquals([good.verdict, good.files], [
      "pass",
      [{ path: expected, sha256, subject: plan }],
    ]);
    const edited = await check(() => Deno.writeTextFile(path, "two"));
    assertEquals(edited.verdict, "error");
    assert(edited.reason?.includes("somebody changed it"), edited.reason);
    let worked = false;
    const before = await check(() => {
      worked = true;
    });
    assertEquals([before.verdict, worked], ["error", false]);
    // Another plan became current during the check.
    await Deno.writeTextFile(path, "one");
    const replaced = await check(() => {
      plan = `plan:wi-1@sha256:${"0".repeat(64)}#2`;
    });
    assertEquals(replaced.verdict, "error");
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("runCheck: a working directory is relative to the swamp repository", async () => {
  for (
    const [workingDir, expected] of [
      [undefined, REPOSITORY],
      ["app", `${REPOSITORY}/app`],
      ["/else", "/else"],
    ]
  ) {
    let seen = "";
    await recorded((dir) => {
      seen = dir;
      return { verdict: "pass" };
    }, { workingDir });
    assertEquals(seen, expected);
  }
});

Deno.test("runCheck: away from the repository it needs an absolute working directory", async () => {
  const away = await Deno.makeTempDir();
  try {
    let looked = 0;
    const look = (how: Parameters<typeof recorded>[1], repoDir = away) =>
      recorded(
        () => {
          looked++;
          return { verdict: "pass" };
        },
        how,
        repoDir,
      );
    for (const workingDir of [undefined, ".", "work"]) {
      const { verdict, reason } = await look({ workingDir });
      assertEquals([verdict, looked], ["error", 0]);
      assert(reason?.includes("absolute workingDir"), reason);
    }
    assertEquals((await look({ workingDir: away })).verdict, "pass");
    // A checker that cannot work there says why, wherever it was to look.
    const onlyAtRepository = "It asks another machine.";
    const { verdict, reason } = await look({
      workingDir: away,
      onlyAtRepository,
    });
    assertEquals([verdict, looked], ["error", 1]);
    assert(reason?.includes(onlyAtRepository), reason);
    // Not being able to tell is no reason to go on.
    await Deno.writeTextFile(`${away}/file`, "");
    const unclear = await look({}, `${away}/file`);
    assertEquals([unclear.verdict, looked], ["error", 1]);
  } finally {
    await Deno.remove(away, { recursive: true });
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
