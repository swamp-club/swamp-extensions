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
import { assert, assertEquals, assertRejects } from "@std/assert";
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
  /**
   * Records what the run of a decider of that type saved. With an `id` it is
   * the one that has the name from now on.
   */
  const answer = async (
    outcome: string,
    {
      id,
      question = "safe",
      type = AI,
      by = type === RULES ? rule : agent,
      at = ++clock,
      ...more
    }: {
      id?: string;
      question?: string;
      type?: string;
      by?: Record<string, unknown>;
      at?: number;
      [key: string]: unknown;
    } = {},
  ) => {
    const behavior = String(by.id);
    if (id) host.holders.set(behavior, id);
    host.records.set(behavior, [{
      name: "run-1",
      version: 1,
      modelType: type,
      workflowRunId: "run-7",
      createdAt: new Date(Date.UTC(2026, 11, 22, 10, at)),
      attributes: {
        subject,
        evidence: { kind: "decision", name: question },
        outcome,
        answered: true,
        inputs: {},
        by,
        ...more,
      },
    }]);
    await host.run({
      method: "record",
      arguments: {
        subject,
        question,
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
      attempts: Record<string, number>;
      capped: Record<string, Record<string, string>>;
      overruled: Record<string, { by: string; outcome: string }[]>;
      restsOn: Record<string, { at: string; receipt?: object }[]>;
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
      attempts: number;
      unanswered: { by: { id: string }; reason: string; at: string }[];
      capped: Record<string, string> | null;
      overruled: { by: string; outcome: string }[];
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
      bad({ precedence: true }),
      bad({ precedence: true, deciders: [{ type: RULES, name: "a" }, AI] }),
      bad({
        precedence: true,
        deciders: [{ type: RULES, name: "a" }, { type: AI, name: "a" }],
      }),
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
  const { restsOn, ...said } = byAi.summary();
  assertEquals({ ...byRule.summary(), restsOn }, byAi.summary());
  assertEquals(restsOn.safe.map(({ receipt }) => receipt), [
    { behavior: "wi-1-ai", name: "run-1", version: 1 },
  ]);
  assertEquals(said, {
    outcomes: { safe: "yes" },
    missing: [],
    decidedAt: { safe: "2026-12-22T10:01:00.000Z" },
    overridden: [],
    attempts: { safe: 1 },
    capped: {},
    overruled: {},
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
    attempts: 1,
    unanswered: [],
    capped: null,
    overruled: [],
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
    // The rule can still come to agree, since its facts may have changed.
    await answer(second, { type: RULES });
    assertEquals(summary().outcomes, { safe: second });
  }
});

Deno.test("decision: an older run recorded late changes nothing", async () => {
  const { answer, summary, entries } = await setUp();
  await answer("no", { type: RULES, at: 9 });
  await answer("yes", { type: RULES, at: 3 });
  assertEquals(summary().outcomes, { safe: "no" });
  assertEquals((await entries()).length, 1);
  // Nor does the same run, recorded again.
  await answer("no", { type: RULES, at: 9 });
  assertEquals(summary().attempts, { safe: 2 });
});

Deno.test("decision: asking an AI again never makes it surer", async () => {
  const { answer, summary, stands, entries } = await setUp();
  for (const confidence of [0.7, 0.85, 0.99]) {
    await answer("yes", { confidence });
    assertEquals(summary().outcomes, { safe: "needs_person" });
    assertEquals((await stands()).blockers, [
      { name: "confidence", value: 0.7, needed: 0.9 },
    ]);
  }
  assertEquals([summary().attempts, (await entries()).length], [
    { safe: 3 },
    3,
  ]);

  const surely = await setUp();
  await surely.answer("yes", { confidence: 0.99 });
  assertEquals(surely.summary().outcomes, { safe: "yes" });
  await surely.answer("yes", { confidence: 0.95 });
  assertEquals(surely.summary().outcomes, { safe: "yes" });
  // One that does not say how sure it is counts as the least sure.
  await surely.answer("yes");
  await surely.answer("yes", { confidence: 1 });
  assertEquals(surely.summary().outcomes, { safe: "needs_person" });
});

Deno.test("decision: an AI that answers differently needs a person", async () => {
  for (const [first, second] of [["no", "yes"], ["needs_person", "yes"]]) {
    const { item, host, answer, summary, stands } = await setUp();
    await answer(first, { confidence: 0.95, reason: "unclear" });
    await answer(second, { confidence: 1 });
    await answer(second, { confidence: 1 });
    assertEquals(summary().outcomes, { safe: "needs_person" });
    assertEquals(
      (await stands()).why,
      `wi-1-ai gave different answers when asked again: ${first}, ${second}`,
    );
    assertEquals((await stands()).by, [agent]);
    // Only another version, or another round on this one, starts afresh.
    const next = await item.advance("plan", "v1", true);
    await host.run({ method: "summary", arguments: { subject: next } });
    assertEquals([summary().missing, summary().attempts], [
      ["safe"],
      { safe: 0 },
    ]);
  }
});

Deno.test("decision: a run that did not answer is not an answer", async () => {
  const { answer, summary, stands, entries } = await setUp();
  const away = { answered: false, reason: "503" };
  await answer("needs_person", away);
  assertEquals([summary().outcomes, summary().missing, summary().attempts], [
    {},
    ["safe"],
    { safe: 1 },
  ]);
  assertEquals(await stands(), {
    subject: "plan:wi-1@v1#1",
    question: "safe",
    outcome: "needs_person",
    why: "wi-1-ai did not answer: 503",
    source: "none",
    by: [],
    blockers: [],
    attempts: 1,
    unanswered: [{ by: agent, reason: "503", at: "2026-12-22T10:01:00.000Z" }],
    capped: null,
    overruled: [],
  });
  await answer("yes", { confidence: 0.95 });
  assertEquals(summary().outcomes, { safe: "yes" });
  assertEquals((await stands()).unanswered, []);
  // What it said before stands when it is away later.
  await answer("needs_person", away);
  assertEquals([summary().outcomes, summary().attempts], [{ safe: "yes" }, {
    safe: 3,
  }]);
  const now = await stands();
  assertEquals([now.source, now.unanswered.length], ["decider", 1]);
  // Of the runs that did not answer only the last is kept, with the count.
  await answer("needs_person", { ...away, reason: "504" });
  assertEquals(
    (await entries()).map(({ answered, times, reason }) => [
      answered,
      times,
      reason,
    ]),
    [[true, undefined, undefined], [false, 3, "504"]],
  );
  assertEquals(summary().attempts, { safe: 4 });
  await refused(answer("yes", away), "receipt_invalid", "did not answer, yet");
});

Deno.test("decision: one that was asked and did not answer keeps its veto", async () => {
  const { answer, override, summary, stands } = await setUp();
  await answer("yes", { type: RULES });
  assertEquals(summary().outcomes, { safe: "yes" }); // nobody asked the AI
  await answer("needs_person", { answered: false, reason: "timed out" });
  assertEquals([summary().outcomes, summary().missing], [{}, ["safe"]]);
  const now = await stands();
  assertEquals([now.source, now.why, now.by], [
    "none",
    "wi-1-ai did not answer: timed out",
    [rule],
  ]);
  // One that does not count has none.
  await answer("needs_person", { type: "@acme/other", answered: false });
  assertEquals((await stands()).attempts, 2);
  await answer("yes", { confidence: 0.95 });
  assertEquals(summary().outcomes, { safe: "yes" });

  const person = await setUp();
  await person.answer("needs_person", { answered: false });
  await person.override("yes");
  assertEquals(person.summary().outcomes, { safe: "yes" });
  await override("no");
  assertEquals(summary().outcomes, { safe: "no" });
});

Deno.test("decision: a rule's latest answer stands, unless callers chose its inputs", async () => {
  const says = (outcome: string, inputs: Record<string, unknown> = {}) =>
    ({ outcome, inputs }) as const;
  const ends = async (...runs: ReturnType<typeof says>[]) => {
    const { answer, summary, stands } = await setUp();
    for (const { outcome, inputs } of runs) {
      await answer(outcome, { type: RULES, inputs });
    }
    return [summary().outcomes.safe, (await stands()).why];
  };
  const by = "wi-1-rules says yes";
  const small = { lines: 20, files: { a: 1, b: 2 } };
  const sameSmall = { files: { b: 2, a: 1 }, lines: 20 };
  assertEquals(await ends(says("no"), says("yes")), ["yes", by]);
  assertEquals(
    await ends(says("no", small), says("yes", sameSmall)),
    ["yes", by],
  );
  // Different inputs that come to the same are fine.
  assertEquals(await ends(says("yes"), says("yes", small)), ["yes", by]);
  const chosen = [
    "needs_person",
    "wi-1-rules gave different answers for different inputs: no, yes",
  ];
  assertEquals(await ends(says("no"), says("yes", small)), chosen);
  assertEquals(
    await ends(says("no", { l: [1, 2] }), says("yes", { l: [2, 1] })),
    chosen,
  );
  // With the first inputs it now says yes too, since its facts changed.
  assertEquals(
    await ends(says("no"), says("yes", small), says("yes")),
    ["yes", by],
  );
});

Deno.test("decision: what a caller told a decider is kept", async () => {
  const { answer, override, entries } = await setUp();
  await answer("no", { type: RULES, inputs: { lines: 700 } });
  await override("yes");
  const [first, second] = await entries() as {
    receipt: { inputs: unknown };
    replaced: { receipt: { inputs: unknown } }[];
  }[];
  assertEquals(first.receipt.inputs, { lines: 700 });
  assertEquals(second.replaced[0].receipt.inputs, { lines: 700 });
});

Deno.test("decision: an answer from before it had to say so does not count", async () => {
  const { host, subject, answer, override, summary, stands, entries } =
    await setUp();
  await answer("yes", { confidence: 0.95 });
  // As 2026.12.23.3 saved it.
  for (const saved of host.data.values()) {
    for (const entry of (saved.entries ?? []) as Record<string, unknown>[]) {
      delete entry.answered;
      delete (entry.receipt as Record<string, unknown>).inputs;
    }
  }
  await host.run({ method: "summary", arguments: { subject } });
  assertEquals([summary().missing, summary().attempts], [["safe"], {
    safe: 0,
  }]);
  assertEquals((await stands()).source, "none");
  assertEquals((await entries())[0].outcome, "yes");
  await answer("no", { confidence: 0.95 });
  assertEquals(summary().outcomes, { safe: "no" });
  await override("yes");
  assertEquals(summary().outcomes, { safe: "yes" });
  await refused(
    answer("yes", { answered: undefined }),
    "receipt_invalid",
    "so upgrade it",
  );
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

  // Asked again, the decider changes nothing.
  await answer("needs_person", { reason: "503", answered: false });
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

  // Swamp knows who signed in, whatever a caller says of itself.
  for (const [who, allowed] of [["user:tester", true], ["user:ann", false]]) {
    const signedIn = await setUp({
      overrideWhen: `actor.initiatedBy in ["${who}"]`,
    });
    const claims = signedIn.override("yes", {
      by: { kind: "person", id: "ann" },
    });
    if (allowed) await claims;
    else await refused(claims, "not_allowed");
  }

  // A decider that is away does not hide what another one said.
  const away = await setUp({ overrideWhen: 'current != "no"' });
  await away.answer("no", { type: RULES });
  await away.answer("needs_person", { answered: false });
  assertEquals(away.summary().missing, ["safe"]);
  await refused(away.override("yes"), "not_allowed");
  const seen = await setUp();
  await seen.answer("no", { type: RULES });
  await seen.answer("needs_person", { answered: false });
  await seen.override("yes");
  const { replaced } = (await seen.entries()).at(-1) as {
    replaced: { outcome: string }[];
  };
  assertEquals(replaced.map(({ outcome }) => outcome), ["no"]);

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

const RANKED = {
  outcomes: ["p1", "p2", "p3"],
  ranked: true,
  precedence: true,
  minConfidence: 0.9,
  deciders: [{ type: RULES, name: "rules" }, { type: AI, name: "ai" }],
};

/** How urgent: the rules first, then the AI. */
function setUpRanked(question: Record<string, unknown> = {}) {
  return setUp({ questions: { plan: { safe: { ...RANKED, ...question } } } });
}

const away = { answered: false, reason: "503" };

/** A run of the rules in which none holds, with the caps that do. */
function pass(...caps: [rule: string, outcome: string][]) {
  const atMost = caps.map(([rule, outcome]) => ({ rule, outcome }));
  return {
    type: RULES,
    reason: "no rule holds",
    details: {
      settingsVersion: 1,
      noRule: true,
      ...(caps.length > 0 ? { atMost } : {}),
    },
  };
}

type Run = [outcome: string, more: Record<string, unknown>];

Deno.test("decision: with precedence the first decider with an answer decides", async () => {
  const rules: Record<string, Run[]> = {
    unasked: [],
    away: [["needs_person", { type: RULES, ...away }]],
    passed: [["needs_person", pass()]],
    p2: [["p2", { type: RULES }]],
    person: [["needs_person", { type: RULES, rule: "ask", reason: "asks" }]],
  };
  const ai: Record<string, Run[]> = {
    unasked: [],
    away: [["needs_person", away]],
    unsure: [["p1", { confidence: 0.5 }]],
    p1: [["p1", { confidence: 0.95 }]],
    torn: [["p1", { confidence: 0.95 }], ["p3", { confidence: 0.95 }]],
  };
  // What each pair comes to, with precedence and without; "open" when nothing.
  const [open, person] = ["open", "needs_person"];
  const expected: Record<string, Record<string, [string, string]>> = {
    unasked: {
      unasked: [open, open],
      away: [open, open],
      unsure: [open, person],
      p1: [open, "p1"],
      torn: [open, person],
    },
    away: {
      unasked: [open, open],
      away: [open, open],
      unsure: [open, open],
      p1: [open, open],
      torn: [open, open],
    },
    passed: {
      unasked: [open, person],
      away: [open, open],
      unsure: [person, person],
      p1: ["p1", person],
      torn: [person, person],
    },
    p2: {
      unasked: ["p2", "p2"],
      away: ["p2", open],
      unsure: ["p2", person],
      p1: ["p2", person],
      torn: ["p2", person],
    },
    person: {
      unasked: [person, person],
      away: [person, open],
      unsure: [person, person],
      p1: [person, person],
      torn: [person, person],
    },
  };
  for (const [first, ruleRuns] of Object.entries(rules)) {
    for (const [second, aiRuns] of Object.entries(ai)) {
      for (const [column, precedence] of [true, false].entries()) {
        for (
          const runs of [[...ruleRuns, ...aiRuns], [...aiRuns, ...ruleRuns]]
        ) {
          const { host, subject, answer, summary, stands } = await setUpRanked({
            precedence,
          });
          await host.run({ method: "summary", arguments: { subject } });
          for (const [outcome, more] of runs) await answer(outcome, more);
          const { outcomes, missing } = summary();
          const what = `rules ${first}, ai ${second}, precedence ${precedence}`;
          const want = expected[first][second][column];
          assertEquals(outcomes.safe ?? open, want, what);
          assertEquals(missing, want === open ? ["safe"] : [], what);
          const { source, outcome } = await stands();
          assertEquals(
            [source, outcome],
            want === open ? ["none", person] : ["decider", want],
            what,
          );
        }
      }
    }
  }
});

Deno.test("decision: with precedence an open question says whom it waits for", async () => {
  const { answer, override, stands, summary } = await setUpRanked();
  await answer("p1", { confidence: 0.95 });
  assertEquals((await stands()).why, "wi-1-rules has not been asked");
  await answer("needs_person", { type: RULES, ...away });
  assertEquals((await stands()).why, "wi-1-rules did not answer: 503");
  await answer("p3", { type: RULES });
  assertEquals(summary().overruled, {
    safe: [{ by: "wi-1-ai", outcome: "p1" }],
  });
  await override("p1");
  assertEquals([summary().outcomes, summary().overruled], [{ safe: "p1" }, {}]);

  const passed = await setUpRanked();
  await passed.answer("needs_person", pass());
  const now = await passed.stands();
  assertEquals([now.source, now.why, now.by], [
    "none",
    "wi-1-ai has not been asked",
    [rule],
  ]);
  await passed.answer("p1", { confidence: 0.95 });
  assertEquals(passed.summary().outcomes, { safe: "p1" });
  // Rules that break later might have held, so what they passed on is shut.
  await passed.answer("needs_person", { type: RULES, ...away });
  assertEquals(passed.summary().missing, ["safe"]);
  assertEquals((await passed.stands()).why, "wi-1-rules did not answer: 503");
  await passed.answer("needs_person", pass());
  assertEquals(passed.summary().outcomes, { safe: "p1" });
  // With nobody below, there is nobody left to ask.
  const alone = await setUpRanked({ deciders: [RANKED.deciders[0]] });
  await alone.answer("needs_person", pass());
  assertEquals(alone.summary().outcomes, { safe: "needs_person" });
});

Deno.test("decision: the strictest cap limits those below, and both answers are kept", async () => {
  const { answer, summary, stands, entries, override } = await setUpRanked();
  await answer("needs_person", pass(["a", "p1"], ["b", "p3"], ["c", "p2"]));
  await answer("p1", { confidence: 0.95 });
  const capped = { from: "p1", to: "p3", rule: "b", by: "wi-1-rules" };
  assertEquals([summary().outcomes, summary().capped], [{ safe: "p3" }, {
    safe: capped,
  }]);
  const now = await stands();
  assertEquals(now.capped, capped);
  assertEquals(
    now.why,
    'wi-1-ai says p1, capped to p3 by wi-1-rules\'s rule "b"',
  );
  assertEquals((await entries()).map(({ outcome }) => outcome), [
    "needs_person",
    "p1",
  ]);
  await override("p2");
  assertEquals([summary().outcomes, summary().capped], [{ safe: "p2" }, {}]);
  const { replaced } = (await entries()).at(-1) as {
    replaced: { outcome: string; capped: unknown }[];
  };
  assertEquals(
    replaced.map((entry) => [entry.outcome, entry.capped]),
    [["p1", capped]],
  );

  // It only ever lowers.
  const low = await setUpRanked();
  await low.answer("needs_person", pass(["b", "p2"]));
  await low.answer("p3", { confidence: 0.95 });
  assertEquals([low.summary().outcomes, low.summary().capped], [
    { safe: "p3" },
    {},
  ]);
});

Deno.test("decision: a cap makes nothing of a doubtful answer", async () => {
  const doubtful: Run[][] = [
    [["p1", { confidence: 0.5 }]],
    [["p1", {}]],
    [["needs_person", { reason: "unclear" }]],
    [["p1", { confidence: 1 }], ["p2", { confidence: 1 }]],
  ];
  for (const runs of doubtful) {
    const { answer, summary } = await setUpRanked();
    await answer("needs_person", pass(["label", "p2"]));
    for (const [outcome, more] of runs) await answer(outcome, more);
    assertEquals([summary().outcomes, summary().capped], [
      { safe: "needs_person" },
      {},
    ]);
  }
  const silent = await setUpRanked();
  await silent.answer("needs_person", pass(["label", "p2"]));
  await silent.answer("needs_person", away);
  assertEquals(silent.summary().missing, ["safe"]);
});

Deno.test("decision: callers cannot choose a cap away with their inputs", async () => {
  const strict = pass(["label", "p2"]);
  const others: Run[] = [
    ["needs_person", pass()],
    ["needs_person", pass(["label", "p1"])],
    ["needs_person", { type: RULES, rule: "ask", reason: "asks" }],
    ["p1", { type: RULES }],
  ];
  for (const [outcome, more] of others) {
    for (const order of [0, 1]) {
      const { answer, summary, stands } = await setUpRanked();
      const runs: Run[] = [["needs_person", strict], [outcome, more]];
      if (order === 1) runs.reverse();
      for (const [index, [said, about]] of runs.entries()) {
        await answer(said, { ...about, inputs: { run: index } });
      }
      await answer("p1", { confidence: 0.95 });
      assertEquals(summary().outcomes, { safe: "needs_person" });
      const { why } = await stands();
      assertEquals(why.includes("for different inputs"), true, why);
    }
  }
  // With the same inputs its facts changed, so the latest run stands.
  const { answer, summary } = await setUpRanked();
  await answer("needs_person", strict);
  await answer("needs_person", pass());
  await answer("p1", { confidence: 0.95 });
  assertEquals(summary().outcomes, { safe: "p1" });
});

Deno.test("decision: a cap that cannot be applied is refused, never dropped", async () => {
  const cap = pass(["label", "p2"]);
  const refuse = async (
    question: Record<string, unknown>,
    run: Run,
    text: string,
  ) => {
    const { answer, summary } = await setUpRanked(question);
    await refused(answer(...run), "receipt_invalid", text);
    assertEquals(summary(), undefined);
  };
  for (const question of [{ ranked: false }, { precedence: false }]) {
    await refuse(question, ["needs_person", cap], "need precedence and ranked");
  }
  await refuse(
    {},
    ["needs_person", pass(["label", "p9"])],
    'caps at "p9"; the outcomes are p1, p2, p3',
  );
  const atMost = [{ rule: "label", outcome: "p2" }];
  await refuse(
    {},
    ["p1", { type: RULES, details: { atMost } }],
    "not that no rule holds",
  );
  await refuse(
    {},
    ["p1", { type: RULES, details: { noRule: true } }],
    'no rule holds, yet "p1"',
  );
  await refuse(
    {},
    ["needs_person", { ...away, type: RULES, details: { noRule: true } }],
    "no rule holds, yet",
  );
  for (
    const details of [
      { noRule: "yes" },
      { noRule: true, atMost: "p2" },
      { noRule: true, atMost: [{ rule: "label" }] },
    ]
  ) {
    await refuse({}, ["needs_person", { type: RULES, details }], "details.");
  }
  // An AI neither passes nor caps, whatever its record says.
  const { answer, summary } = await setUpRanked({
    deciders: RANKED.deciders.toReversed(),
  });
  await answer("needs_person", { ...cap, type: AI });
  await answer("p1", { type: RULES });
  assertEquals(summary().outcomes, { safe: "needs_person" });
});

Deno.test("decision: new settings that lose a cap leave the question shut", async () => {
  const { host, answer, summary } = await setUpRanked();
  await answer("needs_person", pass(["label", "p2"]));
  await answer("p1", { confidence: 0.95 });
  const repin = (question: Record<string, unknown>) =>
    host.run({
      method: "repin",
      arguments: {
        settings: { questions: { plan: { safe: { ...RANKED, ...question } } } },
      },
    });
  const lost = [
    { ranked: false },
    { precedence: false },
    { outcomes: ["p1", "p3"] },
  ];
  for (const question of lost) {
    await repin(question);
    assertEquals(summary().outcomes, { safe: "needs_person" });
    await repin({});
    assertEquals(summary().outcomes, { safe: "p2" });
  }
  // Nor does a cap that a caller's inputs lost come to nothing this way.
  await answer("needs_person", { ...pass(), inputs: { other: true } });
  for (const question of lost) {
    await repin(question);
    assertEquals(summary().outcomes, { safe: "needs_person" });
  }
});

const DECIDER = { rule: RULES, agent: AI };
const sure = { confidence: 0.99 };
const named = (more: Record<string, unknown>) => ({
  questions: {
    plan: {
      safe: {
        outcomes: ["yes", "no"],
        minConfidence: 0.9,
        deciders: [{ type: RULES, name: "rules" }, { type: AI, name: "ai" }],
        ...more,
      },
    },
  },
});
const BY_NAME = named({});
const IN_ORDER = named({ precedence: true, ranked: true });
/** Its outcomes are `yes`, the higher, and `no`. */
const WAYS: Record<string, unknown>[] = [{}, BY_NAME, IN_ORDER];
type SetUp = Awaited<ReturnType<typeof setUp>>;
/** Has the ledger look at its questions again. */
const again = async ({ host, subject, summary }: SetUp) => {
  await host.run({ method: "summary", arguments: { subject } });
  return summary();
};
/** The ways in which nobody can tell who has the AI's name now. */
const UNSEEN: Record<string, (host: LedgerHost) => void> = {
  "a caller's rights": (host) => host.looksUp = false,
  "a look-up that throws": (host) => host.looksUp = "fails",
  "a name not found": (host) => host.holders.set("wi-1-ai", undefined),
};

Deno.test("decision: the yes of one that was replaced decides nothing", async () => {
  for (const [kind, by] of Object.entries({ rule, agent })) {
    const type = DECIDER[kind as keyof typeof DECIDER];
    for (const settings of WAYS) {
      const t = await setUp(settings);
      if (settings === IN_ORDER && kind === "agent") {
        await t.answer("needs_person", pass());
      }
      await t.answer("yes", { type, by, id: "one", ...sure });
      assertEquals((await again(t)).outcomes, { safe: "yes" }, kind);
      t.host.holders.set(by.id, "two");
      assertEquals([(await again(t)).outcomes, t.summary().missing], [
        {},
        ["safe"],
      ]);
      const { source, why, by: heard } = await t.stands();
      assertEquals([source, heard.some(({ id }) => id === by.id)], [
        "none",
        false,
      ]);
      const taken = `another behavior has the name ${by.id} now, and has not ` +
        "answered. Ask it or, if it is no decider here, start a new round";
      assert(why.includes(taken), why);
      await t.answer("yes", { type, by, id: "two", ...sure });
      assertEquals(t.summary().outcomes, { safe: "yes" });
    }
  }
});

Deno.test("decision: replacing an AI is no way to ask until it agrees", async () => {
  for (const settings of [{}, BY_NAME]) {
    const no = await setUp(settings);
    await no.answer("no", { id: "one", ...sure });
    await no.answer("yes", { id: "two", ...sure });
    assertEquals(no.summary().outcomes, { safe: "needs_person" });
    assertEquals(
      (await no.stands()).why,
      "wi-1-ai gave different answers than were given before: no, yes",
    );
    const unsure = await setUp(settings);
    await unsure.answer("yes", { id: "one", confidence: 0.7 });
    await unsure.answer("yes", { id: "two", ...sure });
    assertEquals(unsure.summary().outcomes, { safe: "needs_person" });
    assertEquals(
      (await unsure.stands()).why,
      "wi-1-ai says yes with confidence 0.7, below 0.9 (an earlier answer)",
    );
  }
  const first = await setUp(IN_ORDER);
  await first.answer("needs_person", pass());
  await first.answer("no", { id: "one", ...sure });
  await first.answer("yes", { id: "two", ...sure });
  assertEquals(first.summary().outcomes, { safe: "needs_person" });
});

Deno.test("decision: an AI of an allowed type counts under any name", async () => {
  const other = { ...agent, id: "wi-1-other" };
  const { answer, host, summary, stands } = await setUp();
  await answer("no", { id: "one", ...sure });
  // Its name went to something that is no decider here.
  host.holders.set("wi-1-ai", "a shell");
  await answer("yes", { by: other, ...sure });
  assertEquals(summary().outcomes, { safe: "needs_person" });
  assertEquals((await stands()).by, [other]);
  // Rules must be asked under the name that they had.
  const rules = await setUp();
  await rules.answer("no", { type: RULES, id: "one" });
  rules.host.holders.set("wi-1-rules", "a shell");
  await rules.answer("yes", {
    type: RULES,
    by: { ...rule, id: "wi-1-other" },
  });
  assertEquals(rules.summary().missing, ["safe"]);
});

Deno.test("decision: new rules take the place of the old ones", async () => {
  for (const [was, is] of [["yes", "no"], ["no", "yes"]]) {
    for (const settings of [{}, BY_NAME]) {
      const { answer, summary, stands } = await setUp(settings);
      await answer(was, { type: RULES, id: "one", inputs: { a: 1 } });
      await answer(is, { type: RULES, id: "two", inputs: { a: 2 } });
      assertEquals(summary().outcomes, { safe: is });
      assertEquals((await stands()).attempts, 1);
    }
  }
});

Deno.test("decision: a cap of rules that were replaced limits nothing", async () => {
  const { answer, host, summary, stands } = await setUp(IN_ORDER);
  await answer("needs_person", { ...pass(["label", "no"]), id: "one" });
  await answer("yes", sure);
  assertEquals(summary().outcomes, { safe: "no" });
  host.holders.set("wi-1-rules", "two");
  assertEquals((await stands()).capped, null);
  await answer("needs_person", { ...pass(), id: "two" });
  assertEquals([summary().outcomes, summary().capped], [{ safe: "yes" }, {}]);
});

Deno.test("decision: one that was renamed is one voice", async () => {
  const renamed = (host: LedgerHost, from: string, to: string) => {
    host.holders.set(from, undefined);
    host.holders.set(to, "one");
  };
  const ai = await setUp();
  await ai.answer("needs_person", { id: "one", answered: false });
  renamed(ai.host, "wi-1-ai", "wi-1-ai2");
  await ai.answer("yes", {
    id: "one",
    by: { ...agent, id: "wi-1-ai2" },
    ...sure,
  });
  assertEquals(ai.summary().outcomes, { safe: "yes" });
  await ai.answer("no", {
    id: "one",
    by: { ...agent, id: "wi-1-ai2" },
    ...sure,
  });
  assertEquals(ai.summary().outcomes, { safe: "needs_person" });

  const rules = await setUp();
  await rules.answer("yes", { type: RULES, id: "one" });
  renamed(rules.host, "wi-1-rules", "wi-1-rules2");
  const by = { ...rule, id: "wi-1-rules2" };
  await rules.answer("no", { type: RULES, id: "one", by });
  assertEquals(rules.summary().outcomes, { safe: "no" });
});

Deno.test("decision: the run of a new one never takes the place of an old one's", async () => {
  const { answer, entries, stands } = await setUp();
  for (const id of ["one", "two"]) {
    // The same record, version and time, as every behavior counts from 1.
    await answer("yes", { id, type: RULES, at: 1 });
    await answer("needs_person", { id, answered: false, at: 1 });
  }
  assertEquals((await entries()).map((entry) => entry.producedBy), [
    ...["one", "one", "two", "two"],
  ]);
  const { attempts, unanswered } = await stands();
  assertEquals([attempts, unanswered.length], [2, 1]);
});

Deno.test("decision: a run that did not answer holds back only a decider that is named", async () => {
  for (const [settings, missing] of [[{}, []], [BY_NAME, ["safe"]]]) {
    const t = await setUp(settings as Record<string, unknown>);
    await t.answer("needs_person", { id: "one", answered: false });
    t.host.holders.set("wi-1-ai", "two");
    await t.answer("yes", { type: RULES });
    assertEquals(t.summary().missing, missing);
    // It is the present one's turn, so nothing is said about the old one.
    assertEquals((await t.stands()).unanswered, []);
  }
});

for (const [how, hide] of Object.entries(UNSEEN)) {
  Deno.test(`decision: nobody can tell who answered, by ${how}`, async () => {
    for (const settings of WAYS) {
      const t = await setUp({ ...settings, overrideWhen: "current == null" });
      const passes = settings === IN_ORDER ? 1 : 0;
      if (passes) await t.answer("needs_person", pass());
      await t.answer("yes", { id: "one", ...sure });
      assertEquals(t.summary().outcomes, { safe: "yes" });
      const { looksUp } = t.host;
      hide(t.host);
      assertEquals((await again(t)).missing, ["safe"]);
      const { outcome, source, why, by, attempts } = await t.stands();
      assertEquals([outcome, source, attempts], [
        "needs_person",
        "none",
        1 + passes,
      ]);
      // So that a stage does not pay for the AI again.
      assert(by.some(({ id }) => id === "wi-1-ai"));
      for (
        const part of [
          "it cannot be told here whether wi-1-ai is still the decider",
          "If it was deleted or renamed",
          "run this where it can be seen",
        ]
      ) assert(why.includes(part), why);
      await t.host.run({ method: "show", arguments: {} });
      const { open } = (t.host.data.get("view-main") as {
        subjects: { open: Record<string, string> }[];
      }).subjects[0];
      assertEquals(open, { safe: why });
      // What was said is still there for whoever may override.
      await refused(t.override("no"), "not_allowed");
      const repinned = {
        ...t.host.settings,
        overrideWhen: "current == null && true",
      };
      await t.host.run({ method: "repin", arguments: { settings: repinned } });
      assertEquals(t.summary().missing, ["safe"]);
      await refused(t.override("no"), "not_allowed");
      Object.assign(t.host, { looksUp });
      t.host.holders.set("wi-1-ai", "one");
      assertEquals((await again(t)).outcomes, { safe: "yes" });
    }
  });

  Deno.test(`decision: an override leaves other questions shut, by ${how}`, async () => {
    const t = await setUp({
      questions: { plan: { safe: SAFE, lane: SAFE } },
    });
    await t.answer("yes", { id: "one", ...sure });
    const { looksUp } = t.host;
    hide(t.host);
    await t.host.run({
      method: "override",
      arguments: {
        subject: t.subject,
        question: "lane",
        outcome: "no",
        reason: "I looked",
      },
    });
    assertEquals([t.summary().outcomes, t.summary().missing], [
      { lane: "no" },
      ["safe"],
    ]);
    Object.assign(t.host, { looksUp });
    t.host.holders.set("wi-1-ai", "one");
    assertEquals((await again(t)).outcomes, { safe: "yes", lane: "no" });
  });
}

Deno.test("decision: overrideWhen reads what one said that was replaced", async () => {
  const overrideWhen = "current == null";
  for (const settings of WAYS) {
    const t = await setUp({ ...settings, overrideWhen });
    await t.answer("no", { id: "one", ...sure });
    t.host.holders.set("wi-1-ai", "two");
    await refused(t.override("yes"), "not_allowed");
  }
});

Deno.test("decision: an override stands whoever has the names now", async () => {
  const { answer, host, override, summary, entries, ...t } = await setUp();
  await answer("no", { id: "one", ...sure });
  await override("yes");
  for (
    const change of [
      () => host.holders.set("wi-1-ai", "two"),
      () => host.looksUp = false,
    ]
  ) {
    change();
    await again({ host, summary, ...t } as SetUp);
    assertEquals([summary().outcomes, summary().overridden], [
      { safe: "yes" },
      ["safe"],
    ]);
  }
  assertEquals((await entries()).length, 2);
});

Deno.test("decision: an answer outlives a repin of its decider", async () => {
  const { answer, host, summary, ...t } = await setUp();
  await answer("yes", { id: "one", ...sure });
  // A repin saves another version of its settings, and it keeps its id.
  host.records.get("wi-1-ai")!.push({
    ...host.records.get("wi-1-ai")![0],
    ...{ name: "settings-main", version: 2, attributes: {} },
  });
  await again({ host, summary, ...t } as SetUp);
  assertEquals(summary().outcomes, { safe: "yes" });
});

/** Leaves the entries as a ledger from before `producedBy` saved them. */
const asBefore = ({ host }: SetUp) => {
  for (const [name, data] of host.data) {
    if (!name.startsWith("judged-")) continue;
    const { entries } = data as { entries: Record<string, unknown>[] };
    for (const entry of entries) delete entry.producedBy;
  }
};

Deno.test("decision: an older entry counts for the decider that saved its run", async () => {
  const t = await setUp();
  await t.answer("yes", { id: "one", ...sure });
  asBefore(t);
  assertEquals((await again(t)).outcomes, { safe: "yes" });
  assertEquals((await t.entries())[0].producedBy, undefined);

  // Another one's run has the same name and version, but not the same time.
  const [run] = t.host.records.get("wi-1-ai")!;
  t.host.holders.set("wi-1-ai", "two");
  t.host.records.set("wi-1-ai", [run, {
    ...run,
    modelId: "two",
    createdAt: new Date(),
  }]);
  assertEquals((await again(t)).missing, ["safe"]);
  // Nor is it the new one's own when only the name tells them apart.
  t.host.records.set("wi-1-ai", [{ ...run, modelId: "one" }]);
  assertEquals((await again(t)).missing, ["safe"]);
});

Deno.test("decision: an older no counts when its run is gone", async () => {
  const t = await setUp();
  await t.answer("no", { id: "one", ...sure });
  asBefore(t);
  t.host.records.delete("wi-1-ai");
  assertEquals((await again(t)).missing, ["safe"]);
  const { by, why } = await t.stands();
  assertEquals(by, []);
  // It may well be the same one, so nothing says that it was replaced.
  assert(why.startsWith("the run that wi-1-ai answered in before"), why);
  await t.answer("yes", { id: "two", ...sure });
  assertEquals(t.summary().outcomes, { safe: "needs_person" });
});

Deno.test("decision: an older entry whose run cannot be read is nobody's", async () => {
  const t = await setUp();
  await t.answer("yes", { id: "one", ...sure });
  asBefore(t);
  t.host.queryFails = true;
  const { source, why, by } = await t.stands();
  assertEquals([source, by.length], ["none", 1]);
  assert(why.includes("cannot be told"), why);
});

Deno.test("decision: each name is looked up once, however many answers", async () => {
  const t = await setUp();
  for (let run = 0; run < 3; run++) await t.answer("yes", { id: "one" });
  asBefore(t);
  t.host.lookedUp.length = 0;
  await t.stands();
  assertEquals(t.host.lookedUp, ["wi-1-ai"]);
});

Deno.test("decision: current is the same whoever has the names now", async () => {
  type Ask = (t: SetUp) => Promise<void>;
  const told: Ask[] = [
    (t) => t.answer("no", { id: "one", ...sure }),
    (t) => t.answer("yes", { id: "one", confidence: 0.5 }),
    async (t) => {
      await t.answer("needs_person", { ...pass(["label", "no"]), id: "r" });
      await t.answer("needs_person", { id: "one", answered: false });
    },
    async (t) => {
      await t.answer("needs_person", { ...pass(["label", "no"]), id: "r" });
      await t.answer("yes", { id: "one", ...sure });
    },
  ];
  const replace = ({ host }: SetUp) => {
    host.holders.set("wi-1-ai", "two").set("wi-1-rules", "s");
  };
  for (const settings of WAYS) {
    for (const [index, tell] of told.entries()) {
      // The caps of the last ones are for a question with precedence.
      if (index > 1 && settings !== IN_ORDER) continue;
      const allows = async (current: string, change?: (t: SetUp) => void) => {
        const t = await setUp({
          ...settings,
          overrideWhen: `current == ${current}`,
        });
        await tell(t);
        change?.(t);
        try {
          await t.override("yes");
          return true;
        } catch {
          return false;
        }
      };
      for (const current of ["null", '"yes"', '"no"', '"needs_person"']) {
        const was = await allows(current);
        for (
          const change of [replace, ({ host }: SetUp) => host.looksUp = false]
        ) {
          assertEquals(
            await allows(current, change),
            was,
            `${index} ${current}`,
          );
        }
      }
    }
  }
});

Deno.test("decision: an older no that cannot be read holds back a present yes", async () => {
  for (const settings of WAYS) {
    const t = await setUp(settings);
    if (settings === IN_ORDER) await t.answer("needs_person", pass());
    await t.answer("no", { id: "one", ...sure });
    asBefore(t);
    await t.answer("yes", { id: "one", ...sure });
    assertEquals(t.summary().outcomes, { safe: "needs_person" });
    t.host.queryFails = true;
    assertEquals((await again(t)).missing, ["safe"]);
  }
});

Deno.test("decision: one that lost its name does not answer for it", async () => {
  const other = { by: { ...agent, id: "wi-1-ai2" }, id: "one", ...sure };
  for (const settings of WAYS) {
    for (const holder of ["two", undefined]) {
      const t = await setUp(settings);
      if (settings === IN_ORDER) await t.answer("needs_person", pass());
      await t.answer("yes", { id: "one", ...sure });
      t.host.holders.set("wi-1-ai", holder);
      await t.answer("yes", other);
      // By its type alone it may answer under any name.
      const open = settings === IN_ORDER || settings === BY_NAME;
      assertEquals((await again(t)).missing, open ? ["safe"] : []);
      await t.answer("no", { id: "two", ...sure });
      assertEquals(t.summary().outcomes, { safe: "needs_person" });
    }
  }
});

Deno.test("decision: what an unknown one below said against it is shown", async () => {
  const t = await setUp(IN_ORDER);
  await t.answer("yes", { type: RULES });
  await t.answer("no", { id: "one", ...sure });
  t.host.holders.set("wi-1-ai", undefined);
  assertEquals((await again(t)).overruled, {
    safe: [{ by: "wi-1-ai", outcome: "no" }],
  });
  // One that was replaced is not there to say anything.
  t.host.holders.set("wi-1-ai", "two");
  assertEquals((await again(t)).overruled, {});
});

Deno.test("decision: a renamed one allowed by its type keeps all it said", async () => {
  const t = await setUp({ questions: { plan: { safe: SAFE, lane: SAFE } } });
  await t.answer("yes", { id: "one", ...sure });
  t.host.holders.set("wi-1-ai", undefined);
  assertEquals((await again(t)).missing, ["safe", "lane"]);
  // Its answer to another question shows that it is still there.
  const by = { ...agent, id: "wi-1-ai2" };
  await t.answer("no", { id: "one", question: "lane", by, ...sure });
  assertEquals(t.summary().outcomes, { safe: "yes", lane: "no" });
});

Deno.test("decision: an override keeps what the gate had read", async () => {
  const { answer, override, summary, entries } = await setUp(IN_ORDER);
  await answer("needs_person", { ...pass(["label", "no"]), id: "r" });
  await answer("yes", { id: "one", ...sure });
  await answer("yes", { type: RULES, id: "s", inputs: { a: 1 } });
  assertEquals(summary().outcomes, { safe: "yes" });
  await override("no");
  const { replaced } = (await entries()).at(-1) as {
    replaced: { outcome: string; by: { id: string }; capped?: unknown }[];
  };
  // By name alone these rules gave two answers, for different inputs.
  assertEquals(
    replaced.map(({ outcome, by, capped }) => [outcome, by.id, capped]),
    [["yes", "wi-1-rules", undefined]],
  );
});
