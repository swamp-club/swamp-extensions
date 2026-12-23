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
import { assertLedgerConformance } from "../../../../_shared/testing/ledger_conformance.ts";
import { LedgerHost } from "../../../../_shared/testing/ledger_host.ts";
import { RealItem } from "../../../item/testing/suite_item.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { model } from "./decision.ts";

const RULES = "@acme/rules";
const AI = "@acme/ai";
const SAFE = {
  outcomes: ["yes", "no"],
  deciders: [RULES, AI],
  minConfidence: 0.9,
};
const agent = { kind: "agent", id: "wi-1-ai", model: "m-1" };
const rule = { kind: "rule", id: "wi-1-rules", version: "1" };

/** A ledger that asks whether a plan is `safe`. */
async function setUp(settings: Record<string, unknown> = {}) {
  const item = new RealItem("wi-1");
  const host = new LedgerHost(
    model,
    "wi-1-decision",
    { questions: { plan: { safe: SAFE } }, overrideWhen: "true", ...settings },
    item,
  );
  const subject = await item.advance("plan", "v1");
  let clock = 0;
  /** Records what the run of a decider of that type saved. */
  const answer = async (
    outcome: string,
    { type = AI, by = type === RULES ? rule : agent, at = ++clock, ...more }: {
      type?: string;
      by?: Record<string, unknown>;
      at?: number;
      [key: string]: unknown;
    } = {},
  ) => {
    const behavior = String(by.id);
    host.records.set(behavior, [{
      name: "run-1",
      version: 1,
      modelType: type,
      workflowRunId: "run-7",
      createdAt: new Date(Date.UTC(2026, 11, 22, 10, at)),
      attributes: {
        subject,
        evidence: { kind: "decision", name: "safe" },
        outcome,
        by,
        ...more,
      },
    }]);
    await host.run({
      method: "record",
      arguments: {
        subject,
        question: "safe",
        receipt: { behavior, name: "run-1", version: 1 },
      },
    });
  };
  const override = (outcome: string, more: Record<string, unknown> = {}) =>
    host.run({
      method: "override",
      arguments: {
        subject,
        question: "safe",
        outcome,
        reason: "I looked",
        ...more,
      },
    });
  const summary = () =>
    item.noteOf("decision", "plan")?.summary as {
      outcomes: Record<string, string>;
      missing: string[];
      decidedAt: Record<string, string>;
      overridden: string[];
    };
  const stands = async () => {
    await host.run({
      method: "outcome",
      arguments: { subject, question: "safe" },
    });
    return host.data.get("outcome-main") as {
      subject: string;
      question: string;
      outcome: string;
      why: string;
      source: string;
      by: { id: string }[];
      blockers: Record<string, unknown>[];
    };
  };
  const entries = async () => {
    await host.run({ method: "show", arguments: {} });
    return (host.data.get("view-main") as {
      subjects: { entries: Record<string, unknown>[] }[];
    }).subjects[0].entries;
  };
  return { item, host, subject, answer, override, summary, stands, entries };
}

async function refused(
  run: Promise<unknown>,
  code: string,
  text = "",
): Promise<void> {
  const error = await assertRejects(() => run, Error, text);
  assertEquals(errorCodeOf(error.message), code, error.message);
}

Deno.test("decision: passes ledger@1 against the real item", async () => {
  const asks = (...names: string[]) => {
    const questions = Object.fromEntries(names.map((name) => [name, SAFE]));
    return {
      questions: { plan: questions, commit: questions },
      overrideWhen: "true",
    };
  };
  const says = (outcome: string, question = "safe") => (subject: string) => ({
    method: "override",
    arguments: { subject, question, outcome, reason: "I looked" },
  });
  const bad = (question: Record<string, unknown>) => ({
    settings: { questions: { plan: { safe: { ...SAFE, ...question } } } },
    code: "settings_invalid",
  });
  await assertLedgerConformance({
    model,
    ledger: "decision",
    kind: "plan",
    otherKind: "commit",
    item: (name) => new RealItem(name),
    settings: asks("safe"),
    stricterSettings: asks("safe", "size"),
    settingsWithoutKind: { ...asks("safe"), questions: { release: {} } },
    incompleteSettings: [{}, { overrideWhen: "true" }],
    badSettings: [
      bad({ outcomes: [] }),
      bad({ outcomes: ["yes", "yes"] }),
      bad({ outcomes: ["yes", "needs_person"] }),
      bad({ deciders: [] }),
      bad({ deciders: ["Acme Rules"] }),
      bad({ deciders: [{ type: RULES }] }),
      bad({ deciders: [{ type: RULES, name: "Triage" }] }),
      bad({ minConfidence: 90 }),
      bad({ whenUndecided: "yes" }),
      ...["actor ==", "undocumented == 1"].map((overrideWhen) => ({
        settings: { ...asks("safe"), overrideWhen },
        code: "rule_invalid",
      })),
    ],
    clean: says("yes"),
    closing: says("no"),
    pair: {
      settings: asks("safe", "lane"),
      first: says("yes"),
      second: says("yes", "lane"),
    },
    isBlocked: ({ outcomes, missing }) =>
      (missing as string[]).length > 0 ||
      (outcomes as Record<string, string>).safe !== "yes",
  });
});

Deno.test("decision: a rule and an AI leave the same note", async () => {
  const byRule = await setUp();
  await byRule.answer("yes", { type: RULES, rule: "small" });
  const byAi = await setUp();
  await byAi.answer("yes", { confidence: 0.9 });
  assertEquals(byRule.summary(), byAi.summary());
  assertEquals(byAi.summary(), {
    outcomes: { safe: "yes" },
    missing: [],
    decidedAt: { safe: "2026-12-22T10:01:00.000Z" },
    overridden: [],
  });
  const [entry] = await byAi.entries();
  assertEquals([entry.by, entry.confidence], [agent, 0.9]);
  assertEquals(
    (await byRule.stands()).why,
    'wi-1-rules says yes by its rule "small"',
  );
});

Deno.test("decision: an answer that is not sure enough needs a person", async () => {
  for (const confidence of [0.89, undefined]) {
    const { answer, summary, stands, entries } = await setUp();
    await answer("yes", { confidence });
    assertEquals(summary().outcomes, { safe: "needs_person" });
    assertEquals((await stands()).blockers, [
      { name: "confidence", value: confidence ?? null, needed: 0.9 },
    ]);
    // What it did say stays there to be judged again.
    assertEquals((await entries())[0].outcome, "yes");
  }
});

Deno.test("decision: without a threshold no AI decides alone", async () => {
  const { minConfidence: _, ...question } = SAFE;
  const { answer, summary } = await setUp({
    questions: { plan: { safe: question } },
  });
  await answer("yes", { confidence: 1 });
  assertEquals(summary().outcomes, { safe: "needs_person" });
});

Deno.test("decision: one that could not decide says why", async () => {
  const { answer, summary, stands } = await setUp();
  const blockers = [{ name: "small", value: 700 }];
  await answer("needs_person", { type: RULES, reason: "no rule", blockers });
  assertEquals(summary().outcomes, { safe: "needs_person" });
  assertEquals(await stands(), {
    subject: "plan:wi-1@v1#1",
    question: "safe",
    outcome: "needs_person",
    why: "wi-1-rules could not decide: no rule",
    source: "decider",
    by: [rule],
    blockers,
  });
});

Deno.test("decision: only the types a question allows count", async () => {
  const { answer, summary, stands } = await setUp();
  await answer("yes", { type: "@acme/other", confidence: 1 });
  assertEquals([summary().outcomes, summary().missing], [{}, ["safe"]]);
  assertEquals(
    [(await stands()).outcome, (await stands()).source],
    ["needs_person", "none"],
  );
});

Deno.test("decision: a decider can be allowed by its name too", async () => {
  const { host, answer, summary, stands } = await setUp({
    questions: {
      plan: {
        safe: { ...SAFE, deciders: [RULES, { type: AI, name: "triage" }] },
      },
    },
  });
  const by = (id: string) => ({ kind: "agent", id, model: "m-1" });
  // Made by somebody else, of the same type.
  for (const id of ["wi-1-other", "wi-2-triage", "triage"]) {
    await answer("yes", { by: by(id), confidence: 1 });
    assertEquals([summary().outcomes, summary().missing], [{}, ["safe"]]);
  }
  await answer("yes", { by: by("wi-1-triage"), type: RULES + "2" });
  assertEquals(summary().missing, ["safe"]);
  await answer("no", { by: by("wi-1-triage"), confidence: 1 });
  assertEquals(summary().outcomes, { safe: "no" });
  assertEquals((await stands()).by, [by("wi-1-triage")]);
  // A plain type beside it still lets any behavior of that type decide.
  await answer("no", { type: RULES });
  assertEquals((await stands()).by.length, 2);
  assertEquals(host.item.noteOf("decision", "plan")?.current, true);
});

Deno.test("decision: deciders that disagree need a person, in any order", async () => {
  for (const [first, second] of [["yes", "no"], ["no", "yes"]]) {
    const { answer, summary, stands } = await setUp();
    await answer(first, { type: RULES });
    await answer(second, { confidence: 1 });
    assertEquals(summary().outcomes, { safe: "needs_person" });
    assertEquals((await stands()).why.startsWith("The deciders do not"), true);
    // Agreeing later settles it.
    await answer(first, { confidence: 1 });
    assertEquals(summary().outcomes, { safe: first });
  }
});

Deno.test("decision: an older run recorded late changes nothing", async () => {
  const { answer, summary, entries } = await setUp();
  await answer("no", { confidence: 1, at: 9 });
  await answer("yes", { confidence: 1, at: 3 });
  assertEquals(summary().outcomes, { safe: "no" });
  assertEquals((await entries()).length, 1);
});

Deno.test("decision: refuses what is not a decider's answer to the question", async () => {
  const { host, subject, answer, summary } = await setUp();
  await refused(
    answer("maybe", { confidence: 1 }),
    "receipt_invalid",
    "the outcomes are yes, no",
  );
  for (const by of [{ kind: "person", id: "paul" }, undefined]) {
    await refused(
      answer("yes", { type: RULES, by: by ?? { id: "nobody" } }),
      "receipt_invalid",
    );
  }
  await refused(
    answer("yes", { evidence: { kind: "decision", name: "size" } }),
    "receipt_invalid",
  );
  await refused(answer("yes", { confidence: 90 }), "receipt_invalid");
  const receipt = { behavior: "wi-1-ai", name: "run-1" };
  await refused(
    host.run({
      method: "record",
      arguments: { subject, question: "size", receipt },
    }),
    "settings_invalid",
  );
  // There is no way to state an outcome without a run.
  await assertRejects(() =>
    host.run({
      method: "record",
      arguments: { subject, question: "safe", outcome: "yes" },
    })
  );
  assertEquals(summary(), undefined);
});

Deno.test("decision: an override stands, and what it replaced is kept", async () => {
  const { item, host, answer, override, summary, stands, entries } =
    await setUp();
  await answer("no", { confidence: 0.95 });
  await override("yes");
  assertEquals(summary().outcomes, { safe: "yes" });
  assertEquals(summary().overridden, ["safe"]);
  const now = await stands();
  assertEquals([now.source, now.by[0].id], ["override", "tester"]);

  // Asked again, the decider replaces its own answer and nothing else.
  await answer("needs_person", { reason: "503" });
  assertEquals(summary().outcomes, { safe: "yes" });
  await override("no", { reason: "On second thoughts" });
  assertEquals(summary().outcomes, { safe: "no" });
  const history = (await entries()).filter(({ kind }) => kind === "override");
  assertEquals(
    history.map((entry) =>
      (entry.replaced as Record<string, unknown>[]).map((replaced) => [
        replaced.outcome,
        (replaced.by as { id: string }).id,
        replaced.confidence,
        (replaced.receipt as { type: string } | undefined)?.type,
      ])
    ),
    [[["no", "wi-1-ai", 0.95, AI]], [["yes", "tester", undefined, undefined]]],
  );

  // It was about that version only.
  const next = await item.advance("plan", "v2");
  await host.run({ method: "summary", arguments: { subject: next } });
  assertEquals([summary().outcomes, summary().missing], [{}, ["safe"]]);
});

Deno.test("decision: overrideWhen says who may override", async () => {
  const { answer, override, summary } = await setUp({
    overrideWhen:
      'actor.kind == "person" && !(question == "safe" && outcome == "yes" && current == "no")',
  });
  await answer("no", { confidence: 1 });
  await refused(override("yes"), "not_allowed");
  await refused(
    override("no", { by: { kind: "agent", id: "bot" } }),
    "not_allowed",
  );
  await override("needs_person");
  assertEquals(summary().outcomes, { safe: "needs_person" });
  await override("yes");
  assertEquals(summary().outcomes, { safe: "yes" });

  const nobody = await setUp({ overrideWhen: undefined });
  await refused(nobody.override("yes"), "not_allowed", "nobody can");
  const throws = await setUp({ overrideWhen: "[1][5] == 1" });
  await refused(throws.override("yes"), "not_allowed", "could not be");
  await refused(throws.override("maybe"), "data_invalid", "yes, no");
});

Deno.test("decision: new settings judge the saved answers again", async () => {
  const { host, answer, override, summary } = await setUp();
  await answer("yes", { confidence: 0.92 });
  const repin = (question: Record<string, unknown>) =>
    host.run({
      method: "repin",
      arguments: {
        settings: {
          questions: { plan: { safe: { ...SAFE, ...question } } },
          overrideWhen: "true",
        },
      },
    });
  await repin({ minConfidence: 0.95 });
  assertEquals(summary().outcomes, { safe: "needs_person" });
  await repin({ minConfidence: 0.5 });
  assertEquals(summary().outcomes, { safe: "yes" });
  await repin({ deciders: [RULES] });
  assertEquals(summary().missing, ["safe"]);
  await repin({ outcomes: ["no", "never"] });
  assertEquals(summary().outcomes, { safe: "needs_person" });
  await override("never");
  await repin({});
  assertEquals(summary().outcomes, { safe: "needs_person" });
});
