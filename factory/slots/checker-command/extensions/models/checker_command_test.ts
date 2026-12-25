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
import { assertCheckerConformance } from "../../../../_shared/testing/checker_conformance.ts";
import {
  CheckerHost,
  type CheckerHostOptions,
} from "../../../../_shared/testing/checker_host.ts";
import { runCommand } from "./_lib/run_command.ts";
import { model } from "./checker_command.ts";

const sh = (script: string) => ["sh", "-c", script];

/** Runs the checker on a plan and returns its own record. */
async function run(settings: Record<string, unknown>) {
  const repoDir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${repoDir}/.swamp.yaml`, "");
    const host = new CheckerHost({
      model: model as unknown as CheckerHostOptions["model"],
      verifier: "tests",
      repoDir: await Deno.realPath(repoDir),
      settings: { verifier: "tests", ...settings },
    });
    await host.check(await host.item.advance("plan", "v1"));
    return host.lastRun as {
      verdict: string;
      reason?: string;
      findings: Record<string, unknown>[];
      details?: { exitCode: number };
      by: { version: string };
    };
  } finally {
    await Deno.remove(repoDir, { recursive: true });
  }
}

Deno.test("checker-command: passes checker@1", async () => {
  const command = (script: string) => ({
    settings: { verifier: "tests", command: sh(script), skipCodes: [3] },
  });
  await assertCheckerConformance({
    model: model as unknown as CheckerHostOptions["model"],
    verifier: "tests",
    pass: command("exit 0"),
    fail: command("echo broken; exit 1"),
    swapped: command("exit 1"),
    skip: command("exit 3"),
    error: { settings: { verifier: "tests", command: ["no-such-command"] } },
    moves: () => command("echo moved > tracked.txt"),
  });
});

Deno.test("checker-command: a failure without a pattern shows the end of the output", async () => {
  const { verdict, findings, details, by } = await run({
    command: sh("echo out; printf '\\033[31mred\\033[0m\\n' >&2; exit 2"),
    severity: "medium",
  });
  assertEquals([verdict, details?.exitCode], ["fail", 2]);
  assertEquals(by.version, model.version);
  assertEquals(findings, [{
    rule: "exit-code",
    severity: "medium",
    title: '"sh" ended with exit code 2',
    detail: "out\n\nred",
  }]);
});

const LINT = {
  pattern:
    "^(?<file>[^:]+):(?<line>\\d+): (?<severity>\\w+) (?<message>.*) \\[(?<rule>[^\\]]+)\\]$",
  severityMap: { warning: "low" },
};

Deno.test("checker-command: a pattern turns lines into findings", async () => {
  const lines =
    "./a.ts:3: warning Too long [len]\nnoise\n$PWD/b.ts:0: E Bad [x]";
  const found = [
    {
      rule: "len",
      severity: "low",
      title: "Too long",
      location: { path: "a.ts", line: 3 },
    },
    // Severity E is not in the map, so it gets the default, which blocks.
    { rule: "x", severity: "high", title: "Bad", location: { path: "b.ts" } },
  ];
  const failed = await run({ ...LINT, command: sh(`echo "${lines}"; exit 1`) });
  assertEquals([failed.verdict, failed.findings], ["fail", found]);
  const passed = await run({ ...LINT, command: sh(`echo "${lines}"`) });
  assertEquals([passed.verdict, passed.findings], ["pass", found]);
});

Deno.test("checker-command: keeps the worst findings by the scale it is given", async () => {
  const { findings } = await run({
    command: sh(
      "i=0; while [ $i -lt 200 ]; do echo minor: $i; i=$((i+1)); done; echo blocker: last; exit 1",
    ),
    pattern: "^(?<severity>\\w+): (?<message>.*)$",
    severityMap: { minor: "high", blocker: "low" },
    severities: ["low", "high"],
  });
  assertEquals([findings.length, findings[0].severity], [200, "low"]);
});

Deno.test("checker-command: never a pass when it cannot tell", async () => {
  const cases: [Record<string, unknown>, string][] = [
    [{ ...LINT, command: sh("echo crashed; exit 1") }, "no line of its output"],
    [{ command: sh("kill -9 $$") }, "killed by SIGKILL"],
    [{ command: ["sleep", "5"], timeout: 0.2 }, "longer than 0.2 seconds"],
    [{ command: ["true"], workingDir: "gone" }, "No such file"],
  ];
  await Promise.all(cases.map(async ([settings, reason]) => {
    const { verdict, reason: said } = await run(settings);
    assertEquals(verdict, "error");
    assert(said?.includes(reason), said);
  }));
});

Deno.test("checker-command: the command gets only the variables it is given", async () => {
  const names = ["CHECKER_TEST_A", "CHECKER_TEST_B", "SWAMP_CHECKER_TEST"];
  const before = names.map((name) => Deno.env.get(name));
  for (const name of names) Deno.env.set(name, "seen");
  try {
    const { findings } = await run({
      command: sh("env; exit 1"),
      env: ["CHECKER_TEST_A"],
    });
    const output = String(findings[0].detail);
    assertEquals(names.map((name) => output.includes(name)), [
      true,
      false,
      false,
    ]);
  } finally {
    names.forEach((name, i) => {
      const value = before[i];
      if (value === undefined) Deno.env.delete(name);
      else Deno.env.set(name, value);
    });
  }
});

Deno.test("checker-command: a variable it needs that is not there is an error", async () => {
  const names = ["CHECKER_TEST_GONE", "CHECKER_TEST_EMPTY"];
  const before = names.map((name) => Deno.env.get(name));
  Deno.env.delete(names[0]);
  Deno.env.set(names[1], "");
  try {
    for (const name of names) {
      // It would pass, and say nothing.
      const { verdict, reason, findings } = await run({
        command: sh("true"),
        env: [name],
      });
      assertEquals([verdict, findings.length], ["error", 0]);
      assert(reason?.includes(name), reason);
    }
  } finally {
    names.forEach((name, i) => {
      const value = before[i];
      if (value === undefined) Deno.env.delete(name);
      else Deno.env.set(name, value);
    });
  }
});

Deno.test("checker-command: refuses settings that could hide a problem", () => {
  const accepts = (settings: Record<string, unknown>) =>
    model.globalArguments.safeParse({
      verifier: "tests",
      command: ["true"],
      ...settings,
    }).success;
  assert(accepts({ pattern: "(?<message>.+)" }));
  for (
    const settings of [
      { pattern: "(" },
      { pattern: "no group" },
      { env: ["SWAMP_API_KEY"] },
      { command: [] },
      { comand: ["true"] },
    ]
  ) assert(!accepts(settings), JSON.stringify(settings));
});

const base = { dir: "/", env: { PATH: Deno.env.get("PATH") ?? "" } };

Deno.test("runCommand: a child that holds the output open does not hang it", async () => {
  const started = Date.now();
  const { code, output } = await runCommand({
    ...base,
    command: sh("sleep 6 & echo done"),
    timeoutMs: 10_000,
  });
  assertEquals([code, output.trim()], [0, "done"]);
  assert(Date.now() - started < 5_000);
});

Deno.test("runCommand: a command that ended in time is not too slow while its output drains", async () => {
  const { code } = await runCommand({
    command: sh("sleep 6 & exit 0"),
    dir: Deno.cwd(),
    env: { PATH: Deno.env.get("PATH") ?? "" },
    timeoutMs: 1_000,
  });
  assertEquals(code, 0);
});

Deno.test("runCommand: a cancelled run kills the command", async () => {
  const abort = new AbortController();
  const running = runCommand({
    ...base,
    command: ["sleep", "5"],
    timeoutMs: 10_000,
    signal: abort.signal,
  }).then(() => "ended", (error) => error.message);
  setTimeout(() => abort.abort(), 50);
  assertEquals(await running, '"sleep" was cancelled');
});
