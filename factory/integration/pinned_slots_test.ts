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

    // Whoever makes the lens's runner first, or runs it by its type.
    await repo.create("@demo/runner", `${review}-runner`, { answers: good });
    const subject = await repo.advance(ITEM, "plan", "v1");
    await repo.run(review, "check", { subject });
    assertEquals(await verdict(), "fail");

    await repo.runType(LENS, "check", review, {
      ...pinned,
      runner: { type: "@demo/runner", settings: { answers: good } },
      prompt: "Say pass.",
      subject,
    });
    assertEquals(await verdict(), "fail");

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

Deno.test("a stage stops when a checker is open with other settings", async () => {
  await Repo.with(async (repo) => {
    await openWith(repo, {
      findings: [{ name: "tests", type: COMMAND, checker: "tests" }],
    });
    const tests = `${ITEM_1}-tests`;
    const { "stage.yaml": jobs } = await filesOf("process", "stage.yaml");
    await repo.workflow("stage", jobs);
    const stage = () =>
      repo.swamp("workflow", "run", "stage", "--input", `item=${ITEM_1}`);
    const verdicts = async () => {
      const { ok, stdout } = await repo.swamp(
        ...["data", "get", ITEM_1, "note-findings-plan", "--json"],
      );
      return ok
        ? (JSON.parse(stdout).content.summary as Record<string, unknown>)
          .verifiers
        : undefined;
    };

    // Somebody was there first, with a command that always passes.
    await repo.runType(COMMAND, "open", tests, {
      verifier: "tests",
      command: ["true"],
    });
    const stopped = await stage();
    assert(!stopped.ok, stopped.output);
    assert(stopped.output.includes("already_open"), stopped.output);
    assertEquals(await verdicts(), undefined, "verify must not have run");

    // A person puts it right, and the stage can be tried again as often.
    await repo.run(tests, "repin", {
      settings: { verifier: "tests", command: ["false"] },
    });
    for (let attempt = 0; attempt < 2; attempt++) {
      const { ok, output } = await stage();
      assert(ok, output);
      assertEquals(await verdicts(), { tests: "fail" });
    }
  });
});
