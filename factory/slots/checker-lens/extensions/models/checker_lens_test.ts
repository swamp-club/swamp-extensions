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

import { assert, assertEquals, assertMatch } from "@std/assert";
import { GlobalArgsSchema } from "../../../../../agent-runner/extensions/models/_lib/schemas.ts";
import { assertCheckerConformance } from "../../../../_shared/testing/checker_conformance.ts";
import {
  type Behavior,
  CheckerHost,
  type CheckerHostOptions,
} from "../../../../_shared/testing/checker_host.ts";
import { type FakeRun, fakeRunner } from "../../testing/fake_runner.ts";
import { model } from "./checker_lens.ts";

const lens = model as unknown as CheckerHostOptions["model"];
const SETTINGS = {
  verifier: "security",
  runner: "reviewer",
  prompt: "Look for injection.",
};
const PASS = { verdict: "pass", reason: null, findings: [] };
const BUG = {
  rule: "sql-injection",
  severity: "high",
  title: "Query built from input",
  detail: "Use a bound parameter.",
  file: "db.ts",
  line: 10,
};
const FAIL = { ...PASS, verdict: "fail", findings: [BUG] };

async function review(
  runner: Behavior,
  settings: Record<string, unknown> = {},
) {
  const repoDir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${repoDir}/plan.md`, "The plan");
    const host = new CheckerHost({
      model: lens,
      verifier: "security",
      repoDir,
      settings: { ...SETTINGS, ...settings },
      behaviors: { reviewer: runner },
    });
    const subject = await host.item.advance("plan", "v1");
    await host.check(subject);
    return {
      run: host.lastRun as {
        verdict: string;
        reason?: string;
        by: { model?: string; version: string };
        files?: { path: string }[];
        findings: Record<string, unknown>[];
        details?: { usage: unknown };
      },
      summary: host.summary("findings", "plan"),
      subject,
      repoDir,
    };
  } finally {
    await Deno.remove(repoDir, { recursive: true });
  }
}

Deno.test("checker-lens: passes checker@1", async () => {
  const setUp = (run: FakeRun) => ({
    settings: SETTINGS,
    behaviors: { reviewer: fakeRunner(run) },
  });
  await assertCheckerConformance({
    model: lens,
    verifier: "security",
    pass: setUp({ output: PASS }),
    fail: setUp({ output: FAIL }),
    swapped: {
      settings: { ...SETTINGS, runner: "stricter" },
      behaviors: { stricter: fakeRunner({ output: FAIL }) },
    },
    skip: setUp({
      output: { ...PASS, verdict: "skipped", reason: "no queries here" },
    }),
    error: setUp({ output: "I think it looks fine!" }),
    moves: (dir) =>
      setUp({
        output: PASS,
        meanwhile: () => Deno.writeTextFile(`${dir}/tracked.txt`, "moved"),
      }),
    aiModel: "runner-default",
  });
});

Deno.test("checker-lens: runs the agent read-only, without a session", async () => {
  const seen: Record<string, unknown>[] = [];
  const { run, subject, repoDir } = await review(
    fakeRunner({ output: FAIL }, seen),
    { files: ["plan.md"], effort: "high" },
  );
  const [{ prompt, outputSchema, ...rest }] = seen;
  assertEquals(rest, {
    readOnly: true,
    persistSession: false,
    workingDir: repoDir,
    effort: "high",
  });
  for (const part of [SETTINGS.prompt, subject, "- plan.md"]) {
    assert(String(prompt).includes(part), part);
  }
  // Codex refuses a schema with an optional or an unknown field.
  const { required, additionalProperties } = outputSchema as {
    required: string[];
    additionalProperties: boolean;
  };
  assertEquals([required.length, additionalProperties], [3, false]);
  assertEquals(run.files?.map(({ path }) => path), ["plan.md"]);
  assertEquals(run.by.version, model.version);
  assertEquals(run.details?.usage, {
    model: "runner-default",
    outputTokens: 12,
  });
  assertEquals(run.findings, [{
    rule: "sql-injection",
    severity: "high",
    title: "Query built from input",
    detail: "Use a bound parameter.",
    location: { path: "db.ts", line: 10 },
  }]);
});

Deno.test("checker-lens: another model changes only who answered", async () => {
  const runner = fakeRunner({ output: FAIL });
  const [one, two] = await Promise.all([
    review(runner, { model: "model-a" }),
    review(runner, { model: "model-b" }),
  ]);
  assertEquals([one.run.by.model, two.run.by.model], ["model-a", "model-b"]);
  // The two reviews end at times of their own.
  assertEquals(
    { ...one.summary, verifiedAt: null },
    { ...two.summary, verifiedAt: null },
  );
  assertEquals(one.run.findings, two.run.findings);
});

Deno.test("checker-lens: an answer it cannot use is never a pass", async () => {
  const cases: [FakeRun, string][] = [
    [{ output: PASS, exitCode: 1 }, "exit code 1"],
    [{ output: PASS, capacityStop: true }, "try again later"],
    [{ output: "" }, "not JSON"],
    [{ output: { verdict: "pass" } }, "not usable"],
    [{ output: { ...PASS, verdict: "fine" } }, "not usable"],
    [
      { output: { ...FAIL, findings: [{ ...BUG, severity: "awful" }] } },
      "not usable",
    ],
    [{ output: { ...PASS, verdict: "fail" } }, "without a finding"],
    [{ output: { ...PASS, verdict: "skipped" } }, "without a reason"],
    [
      { output: { ...FAIL, verdict: "skipped", reason: "x" } },
      "with findings",
    ],
  ];
  for (const [answer, reason] of cases) {
    const { run, summary } = await review(fakeRunner(answer));
    assertEquals([run.verdict, summary?.errored], ["error", 1]);
    assert(run.reason?.includes(reason), run.reason);
  }
  const { run } = await review(() => Promise.reject(new Error("no sign-in")));
  assertEquals([run.verdict, run.reason], ["error", '"reviewer": no sign-in']);
});

Deno.test("checker-lens: a runner of its own is made from its settings", async () => {
  const seen: Record<string, unknown>[] = [];
  const settings = { version: "2.1.150", auth: "cli" };
  GlobalArgsSchema.strict().parse(settings);
  const strict = fakeRunner({ output: PASS }, seen);
  const host = new CheckerHost({
    model: lens,
    verifier: "security",
    repoDir: Deno.cwd(),
    settings: { ...SETTINGS, model: "model-a", runner: { settings } },
    behaviors: {
      // Swamp gives these to the runner as its settings, not to its method.
      "wi-1-security-runner": (method, { version, auth, ...args }) => {
        assertEquals({ version, auth }, settings);
        return strict(method, args);
      },
    },
  });
  await host.check(await host.item.advance("plan", "v1"));
  assertEquals(seen.map(({ model }) => model), ["model-a"]);
  assertEquals(host.summary("findings", "plan")?.verifiers, {
    security: "pass",
  });
  assertEquals(host.called[0], "wi-1-security-runner.run");
});

Deno.test("checker-lens: one that makes its own runner names the model", () => {
  const errors = (settings: Record<string, unknown>) =>
    lens.globalArguments.safeParse({ ...SETTINGS, ...settings })
      .error?.issues.map(({ path, message }) => `${path}: ${message}`);
  const runner = { settings: { version: "2.1.150" } };
  assertEquals(errors({ runner }), [
    "model: name the model, since the lens makes the runner itself",
  ]);
  assertEquals(errors({ runner, model: "model-a" }), undefined);
  // One you made has a model of its own.
  assertEquals(errors({}), undefined);
});

Deno.test("checker-lens: a key is not kept in its settings", () => {
  const runner = { settings: { version: "2.1.150", apiKey: "sk-1" } };
  const { success, error } = lens.globalArguments.safeParse({
    ...SETTINGS,
    verifier: "security",
    runner,
  });
  assertEquals(success, false);
  assertMatch(JSON.stringify(error?.issues), /apiKeyEnvVar/);
});
