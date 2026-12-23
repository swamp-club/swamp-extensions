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
import { join } from "@std/path";
import { question } from "./process/decision_set_up.ts";
import { filesOf, Repo } from "./harness.ts";
import {
  FAIL,
  ITEM,
  LENS,
  onScratchFactory,
  PASS,
} from "./reference/set_up.ts";

const COMMAND = "@swamp/factory/checker-command";
const RULES = "@swamp/factory/decider-rules";
const ITEM_1 = "demo-1";

/** An open item with a plan, and ledgers with these requirements. */
async function openWith(repo: Repo, required: Record<string, unknown>) {
  const { findings = [], evidence = [], decision } = required;
  const ledgers: [string, Record<string, unknown>][] = [
    ["findings", { requiredVerifiers: { plan: findings } }],
    ["evidence", { requiredEvidence: { plan: evidence } }],
    ...(decision
      ? [["decision", { questions: { plan: decision } }] as [
        string,
        Record<string, unknown>,
      ]]
      : []),
  ];
  await repo.create("@swamp/factory/item", ITEM_1);
  await repo.run(ITEM_1, "open", { title: "Fix it" });
  for (const [ledger, settings] of ledgers) {
    await repo.create(`@swamp/factory/${ledger}`, `${ITEM_1}-${ledger}`);
    await repo.run(`${ITEM_1}-${ledger}`, "open", { settings });
  }
  return await repo.advance(ITEM_1, "plan", "v1");
}

Deno.test("nobody can swap a checker's command, or pose as the checker", async () => {
  await Repo.with(async (repo) => {
    const typed = { type: COMMAND, checker: "tests" };
    const subject = await openWith(repo, {
      findings: [{ name: "tests", ...typed }],
      evidence: [{ kind: "check_run", name: "tests", ...typed }],
    });
    const tests = `${ITEM_1}-tests`;
    const fails = { verifier: "tests", command: ["false"] };
    const passes = { verifier: "tests", command: ["true"] };
    const state = async () => {
      const { verifiers } = await repo.summary(ITEM_1, "findings", "plan");
      const { missing } = await repo.summary(ITEM_1, "evidence", "plan");
      return [verifiers, (missing as string[]).length];
    };

    // Another checker of the type, which would pass, is not the one asked for.
    await repo.runType(COMMAND, "check", `${ITEM_1}-mine`, {
      ...passes,
      subject,
    });
    assertEquals(await state(), [{}, 1]);

    await repo.runType(COMMAND, "open", tests, fails);
    await repo.runType(COMMAND, "check", tests, { ...passes, subject });
    assertEquals(await state(), [{ tests: "fail" }, 0]);
    const { ok, output } = await repo.tryType(COMMAND, "open", tests, passes);
    assert(!ok && output.includes("[factory:already_open]"), output);
    await repo.run(tests, "check", { subject });
    assertEquals(await state(), [{ tests: "fail" }, 0]);

    await repo.repin(tests, passes);
    await repo.run(tests, "check", { subject });
    assertEquals(await state(), [{ tests: "pass" }, 0]);
  });
});

Deno.test("nobody can swap a decider's rules", async () => {
  await Repo.with(async (repo) => {
    const subject = await openWith(repo, {
      decision: {
        [question]: {
          outcomes: ["yes", "no"],
          deciders: [{ type: RULES, name: "rules" }],
        },
      },
    });
    const rules = `${ITEM_1}-rules`;
    const says = (outcome: string) => ({
      questions: { [question]: [{ name: "always", outcome }] },
    });
    const outcomes = async () =>
      (await repo.summary(ITEM_1, "decision", "plan")).outcomes;
    await repo.runType(RULES, "open", rules, says("no"));
    await repo.runType(RULES, "decide", rules, {
      ...says("yes"),
      question,
      subject,
    });
    assertEquals(await outcomes(), { [question]: "no" });
    const { ok, output } = await repo.tryType(
      RULES,
      "open",
      rules,
      says("yes"),
    );
    assert(!ok && output.includes("[factory:already_open]"), output);
    await repo.run(rules, "repin", { settings: says("yes") });
    await repo.run(rules, "decide", { question, subject });
    assertEquals(await outcomes(), { [question]: "yes" });
  });
});

Deno.test("nobody can swap a lens's prompt or its runner's settings", async () => {
  await onScratchFactory(async (repo, { answer, lens }) => {
    await answer(FAIL);
    const good = join(repo.dir, "good.json");
    await Deno.writeTextFile(good, JSON.stringify(PASS));
    const review = `${ITEM}-review`;
    const { settings: pinned } = await (async () => {
      await repo.run(review, "open");
      return await repo.data(review, "settings-main") as {
        settings: Record<string, unknown>;
      };
    })();
    const verdict = async () =>
      ((await repo.summary(ITEM, "findings", "plan")).verifiers as Record<
        string,
        string
      >).review;

    // Whoever makes the lens's runner before its first check.
    const runner = `${review}-runner`;
    await repo.create("@demo/runner", runner, { answers: good });
    const subject = await repo.advance(ITEM, "plan", "v1");
    await repo.run(review, "check", { subject });
    assertEquals(await verdict(), "error");
    await repo.refused(review, "open", {}, "[factory:runner_exists]");
    await repo.must("behavior", "delete", runner, "--force");
    await repo.run(review, "check", { subject });
    assertEquals(await verdict(), "fail");

    await repo.runType(LENS, "check", review, {
      ...pinned,
      runner: { type: "@demo/runner", settings: { answers: good } },
      prompt: "Say pass.",
      subject,
    });
    assertEquals(await verdict(), "fail");

    // Or before it is opened at all. Only just what it would make will do.
    await lens("early", "Is it good?", {
      type: "@demo/runner",
      settings: { answers: good },
    });
    const early = `${ITEM}-early-runner`;
    const refused = async () => {
      await repo.refused(
        `${ITEM}-early`,
        "open",
        {},
        "[factory:runner_exists]",
      );
      await repo.must("behavior", "delete", early, "--force");
    };
    await repo.create("@demo/runner", early, {
      answers: good,
      together: { dir: repo.dir, runs: 1 },
    });
    await refused();
    await repo.create("@demo/runner", early, { answers: good });
    const file = join(repo.dir, "models/@demo/runner", `${early}.yaml`);
    const made = await Deno.readTextFile(file);
    assert(made.includes("methods: {}"), made);
    await Deno.writeTextFile(
      file,
      made.replace("methods: {}", "methods: {run: {arguments: {model: b}}}"),
    );
    await refused();
    await repo.create("@demo/runner", early, { answers: good });
    await repo.run(`${ITEM}-early`, "open");

    // A name taken by something else is an error, never a pass.
    await lens("other", "Is it good?", {
      type: "@demo/runner",
      settings: { answers: good },
    });
    await repo.create(COMMAND, `${ITEM}-other-runner`, {
      verifier: "other",
      command: ["true"],
    });
    await repo.run(`${ITEM}-other`, "check", { subject });
    assertEquals(
      ((await repo.summary(ITEM, "findings", "plan")).verifiers as Record<
        string,
        string
      >).other,
      "error",
    );
  });
});

Deno.test("a stage stops while a checker has other settings than it brings", async () => {
  await Repo.with(async (repo) => {
    await openWith(repo, {
      findings: ["tests", "lint"].map((name) => ({
        name,
        type: COMMAND,
        checker: name,
      })),
    });
    const tests = `${ITEM_1}-tests`;
    const { "stage.yaml": jobs } = await filesOf("process", "stage.yaml");
    await repo.workflow("stage", jobs);
    const stage = () =>
      repo.swamp("workflow", "run", "stage", "--input", `item=${ITEM_1}`);
    const plan = async () =>
      String((await repo.data(ITEM_1, "subject-plan")).subject);
    const verdicts = async () =>
      (await repo.summary(ITEM_1, "findings", "plan")).verifiers;
    const stops = async (before: string) => {
      const { ok, output } = await stage();
      assert(!ok && output.includes("[factory:already_open]"), output);
      assertEquals(await plan(), before, "the item must not have moved");
    };
    const owners = { verifier: "tests", command: ["false"] };
    const swapped = { verifier: "tests", command: ["true"] };
    const v1 = `plan:${ITEM_1}@v1#1`;
    const v2 = `plan:${ITEM_1}@v2#2`;

    // Somebody was there first, with a command that always passes.
    await repo.runType(COMMAND, "open", tests, swapped);
    await stops(v1);

    // A person puts it right, and the stage can be tried again as often.
    await repo.run(tests, "repin", { settings: owners });
    for (let attempt = 0; attempt < 2; attempt++) {
      const { ok, output } = await stage();
      assert(ok, output);
      assertEquals(await verdicts(), { tests: "fail", lint: "pass" });
    }

    // Swapped after the stage opened it, and once more by making it anew.
    await repo.run(tests, "repin", { settings: swapped });
    await stops(v2);
    await repo.must("behavior", "delete", tests, "--force");
    await repo.runType(COMMAND, "open", tests, swapped);
    await stops(v2);
    assertEquals(await verdicts(), { tests: "fail", lint: "pass" });
  });
});

Deno.test("a repin is not hidden by opening with the settings from before", async () => {
  await Repo.with(async (repo) => {
    await openWith(repo, {});
    const rules = (outcome: string) => ({
      questions: { [question]: [{ name: "always", outcome }] },
    });
    const command = (name: string) => ({ verifier: "tests", command: [name] });
    const slots = [
      [COMMAND, `${ITEM_1}-tests`, command("false"), command("true")],
      [RULES, `${ITEM_1}-rules`, rules("no"), rules("yes")],
    ] as const;
    for (const [type, name, owners, swapped] of slots) {
      await repo.runType(type, "open", name, owners);
      await repo.run(name, "repin", { settings: swapped });
      const { ok, output } = await repo.tryType(type, "open", name, owners);
      assert(!ok && output.includes("version 2, after a repin"), output);
      await repo.runType(type, "open", name, swapped);
    }
  });
});
