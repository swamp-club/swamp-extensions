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
import {
  assert,
  assertEquals,
  assertMatch,
  assertNotEquals,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import { fakeCaller, LOOK_UP } from "../../../../testing/fake_caller.ts";
import { FakeProvider, type Step } from "../../../../testing/fake_provider.ts";
import { fakeRedactor } from "../../../../testing/fake_redactor.ts";
import { settled } from "../../../../testing/pauses.ts";
import { realCel } from "../../../../testing/real_cel.ts";
import { storedAnswer } from "../../../../testing/repeat_answers.ts";
import type { AsCaller, Reply } from "./caller.ts";
import { SettingsSchema } from "./config.ts";
import { type Answer, newAnswerId } from "./conversation.ts";
import {
  attemptNameOf,
  basisOf,
  type DraftTry,
  type Spent,
  tryDraft,
} from "./draft_check.ts";
import type { Question } from "./question.ts";
import { repeatOf } from "./repeats.ts";

const PRICE = { input: 3, output: 15, cacheRead: 0.3, cacheWrite: 3.75 };
const settingsOf = (over: Record<string, unknown> = {}) =>
  SettingsSchema.parse({
    model: { provider: "anthropic", id: "m", apiKey: "KEY" },
    instructions: "I",
    tools: [{ name: "look", behavior: "web", method: "look_up" }],
    limits: { costUsd: 1, seconds: 60, modelCalls: 10, toolCalls: 20 },
    ...over,
  });
const SERVERS = [
  { name: "db-1", free: 4 },
  { name: "web-1", free: 15 },
  { name: "web-2", free: 55 },
];
const look = (host: string) => ({
  tool: "look",
  arguments: { host },
  ok: true,
});
const ids = [newAnswerId(), newAnswerId(), newAnswerId()];
/** one question on three hosts: the tool gives a record for each */
const HOSTS: Partial<Answer>[] = ["a", "b", "c"].map((host) => ({
  question: `How is ${host}?`,
  answer: `${host} is at load-${host}.`,
  toolCalls: [look(host)],
}));
/** one call that gives all servers, so a calculation is needed */
const UNDER: Partial<Answer>[] = [10, 20, 60].map((n) => ({
  question: `Which servers have under ${n}% free?`,
  answer: SERVERS.filter(({ free }) => free < n).map(({ name }) => name)
    .join(", "),
  toolCalls: [look("all")],
}));
const PICK = JSON.stringify({
  where: [{
    field: "free",
    is: "below",
    always: null,
    perQuestion: [10, 20, 60],
  }],
  then: "each",
  field: null,
  by: null,
});

interface Set {
  readonly answers?: readonly Partial<Answer>[];
  readonly step?: Step;
  readonly settings?: Record<string, unknown>;
  readonly spent?: Partial<Spent>;
  readonly attempt?: unknown;
  readonly run?: (args: Record<string, unknown>) => unknown;
  readonly mayNot?: (payload: Record<string, unknown>) => boolean;
  readonly signal?: AbortSignal;
  readonly over?: Partial<DraftTry>;
}

/** everything a try does, in the order it does it */
function trying(
  { answers = HOSTS, step = { text: PICK }, settings: changed, spent, ...set }:
    Set = {},
) {
  const settings = settingsOf(changed);
  const did: string[] = [];
  const asked: unknown[] = [];
  const fake = fakeCaller({ "web.look_up": LOOK_UP });
  const me: AsCaller = {
    ...fake.me,
    request: (type, payload = {}): Promise<Reply> => {
      if (type !== "access.can-i") return fake.me.request(type, payload);
      asked.push(payload);
      return Promise.resolve({
        ok: true,
        payload: {
          callerMay: set.mayNot?.(payload) ? "depends" : "yes",
          agentMay: "no",
        },
      });
    },
    runModel: async (options) => {
      did.push("run");
      const { host } = options.arguments as { host: string };
      const attributes = await (set.run?.({ host }) ??
        (host === "all" ? { list: SERVERS } : { load: `load-${host}` }));
      return {
        ok: true,
        resources: [{
          kind: "resource",
          specName: "found",
          name: "one",
          attributes: attributes as Record<string, unknown>,
        }],
      };
    },
  };
  const provider = new FakeProvider(() => {
    did.push("model");
    return step;
  });
  const signal = set.signal ?? new AbortController().signal;
  const base: Question = {
    text: "OLD",
    earlier: { turns: [] },
    instructions: "I",
    provider,
    model: "m",
    terms: { pricing: PRICE, maxOutputTokens: 8000 },
    limits: settings.limits,
    tools: {
      definitions: [],
      call: () => Promise.reject(new Error("never")),
      accessEnded: () => Promise.resolve(false),
    },
    startedAt: new Date(),
    signal,
    wait: () => Promise.resolve(),
  };
  const repeat = repeatOf(
    ids[0],
    answers.map((answer, i) => storedAnswer(ids[i], answer, i)),
    "user:ann",
    settings.tools,
  )!;
  const ended = tryDraft({
    agent: "helper",
    settings,
    askedBy: "user:ann",
    repeat,
    spent: {
      costUsd: 0.01,
      seconds: 2,
      modelCalls: 2,
      toolCalls: [],
      ...spent,
    },
    me,
    cel: realCel,
    base,
    redactor: fakeRedactor({}),
    signal,
    readAttempt: () => Promise.resolve(set.attempt),
    saveAttempt: (name) => {
      did.push("save");
      assertMatch(name, /^attempt-[0-9a-f]{64}$/);
      return Promise.resolve();
    },
    ...set.over,
  });
  return { ended, did, asked, provider };
}

async function whyNot(set: Set) {
  const { ended, did } = trying(set);
  const tried = await ended;
  assert(!tried.ok, "there is a draft");
  return { why: tried.why, did, costUsd: tried.costUsd };
}

Deno.test("tryDraft: no model when the answers hold every record", async () => {
  const { ended, did, asked } = trying();
  const tried = await ended;
  assert(tried.ok, JSON.stringify(tried));
  assertEquals(did, ["save", "run", "run", "run"]);
  assertEquals(tried.costUsd, 0);
  assertEquals([tried.draft.askedBy, tried.draft.answer], ["user:ann", ids[0]]);
  assertStringIncludes(JSON.stringify(tried.draft.workflow), "inputs.host");
  assertEquals(asked, [
    { action: "run", method: "run_tools", resource: "behavior:helper" },
    { action: "run", method: "draft", resource: "behavior:helper" },
    { action: "read", resource: "behavior:helper" },
  ]);
});

Deno.test("tryDraft: a pick that gives all three answers", async () => {
  const { ended, did } = trying({ answers: UNDER });
  const tried = await ended;
  assert(tried.ok, JSON.stringify(tried));
  assertEquals(did, ["save", "run", "run", "run", "model"]);
  assert(tried.costUsd > 0);
  const text = JSON.stringify(tried.draft);
  assertStringIncludes(text, "${{ inputs.free }}");
  assertStringIncludes(tried.draft.warnings.join("\n"), '{"name":"db-1"');
});

Deno.test("tryDraft: a pick that doesn't give all answers is no draft, and is told with its cost", async () => {
  const wrong = PICK.replace("below", "above");
  const { why, costUsd } = await whyNot({
    answers: UNDER,
    step: { text: wrong },
  });
  assertStringIncludes(why, "doesn't give all");
  assert(costUsd > 0);
  const none = PICK.replace("each", "none");
  assertStringIncludes(
    (await whyNot({ answers: UNDER, step: { text: none } })).why,
    "No calculation",
  );
});

Deno.test("tryDraft: nothing is saved, run or paid for when it can't start", async () => {
  const cases: Record<string, Set> = {
    "turned off": { settings: { offerWorkflows: false } },
    "no money": { spent: { costUsd: 0.99 } },
    "no time": { spent: { seconds: 55 } },
    "no time known": { spent: { seconds: undefined } },
    "no model call": { spent: { modelCalls: 10 } },
    "no tool calls": { spent: { toolCalls: Array(18).fill(look("a")) } },
    "tried before": { attempt: { at: new Date().toISOString() } },
    "may not run run_tools": { mayNot: (p) => p.method === "run_tools" },
    "may not run draft": { mayNot: (p) => p.method === "draft" },
    "may not read the agent": { mayNot: (p) => p.action === "read" },
  };
  for (const [name, set] of Object.entries(cases)) {
    assertEquals((await whyNot(set)).did, [], name);
  }
});

Deno.test("tryDraft: an attempt over 30 days ago doesn't count", async () => {
  const at = new Date(Date.now() - 31 * 24 * 60 * 60 * 1000).toISOString();
  assert((await trying({ attempt: { at } }).ended).ok);
});

Deno.test("tryDraft: nothing runs when the attempt can't be saved", async () => {
  const { did, why } = await whyNot({
    over: { saveAttempt: () => Promise.reject(new Error("PRIVATE")) },
  });
  assertEquals(did, []);
  assert(!why.includes("PRIVATE"));
});

Deno.test("tryDraft: a failed call says nothing of its values", async () => {
  const { why } = await whyNot({
    run: () => Promise.reject(new Error("PRIVATE")),
  });
  assert(!why.includes("PRIVATE"), why);
});

Deno.test("tryDraft: cancelled while a tool or the model runs", async () => {
  for (
    const set of [
      { run: () => new Promise(() => {}) },
      { answers: UNDER, step: "hang" as const },
    ]
  ) {
    const controller = new AbortController();
    setTimeout(() => controller.abort(), 50);
    const { why, costUsd } = await whyNot({
      ...set,
      signal: controller.signal,
    });
    assertEquals(why, "It was cancelled");
    // a call that was stopped is charged at its most
    assertEquals(costUsd > 0, "step" in set);
  }
});

Deno.test("tryDraft: stops after its 10 seconds, and the attempt stays saved", async () => {
  const real = AbortSignal.timeout;
  const waits: number[] = [];
  AbortSignal.timeout = (ms) => {
    waits.push(ms);
    return real.call(AbortSignal, 50);
  };
  try {
    const { why, did } = await whyNot({ run: () => new Promise(() => {}) });
    assertStringIncludes(why, "longer than 10 seconds");
    assertEquals(did, ["save", "run"]);
    assertEquals(waits[0], 10_000);
  } finally {
    AbortSignal.timeout = real;
  }
});

Deno.test("tryDraft: a call that uses what an earlier one gave is refused", async () => {
  const answers = ["a", "b", "c"].map((host) => ({
    question: `How is ${host}?`,
    answer: `load-${host}`,
    toolCalls: [look(host), look(`load-${host}`)],
  }));
  assertStringIncludes((await whyNot({ answers })).why, "earlier one gave");
});

Deno.test("attemptNameOf: changes with the settings, but not with a key", async () => {
  const repeat = { pattern: "P" } as Parameters<typeof attemptNameOf>[1];
  const name = (over = {}, who = "user:ann") =>
    attemptNameOf(who, repeat, settingsOf(over));
  const key = { model: { provider: "anthropic", id: "m", apiKey: "NEW" } };
  assertEquals(await name(), await name(key));
  assertNotEquals(await name(), await name({ instructions: "J" }));
  assertNotEquals(await name(), await name({}, "user:bob"));
});

Deno.test("basisOf: changes with a tool's settings or its behavior's version", async () => {
  const of = (version: string, over = {}) => {
    const { me } = fakeCaller({}, {
      request: () =>
        Promise.resolve({
          ok: true,
          payload: { data: { modelType: "@a/web", version } },
        }),
    });
    return basisOf(me, settingsOf(over), ["look", "look"]);
  };
  const tool = { name: "look", behavior: "web", method: "look_up" };
  const first = await of("1");
  assertEquals(first, await of("1", { instructions: "J" }));
  assertNotEquals(first, await of("2"));
  assertNotEquals(
    first,
    await of("1", { tools: [{ ...tool, arguments: { depth: 1 } }] }),
  );
  assertEquals(
    await of("1", { tools: [{ ...tool, name: "other" }] }),
    undefined,
  );
  // what swamp's own tools and the queries may look at is in `reads`
  const query = { name: "low", description: "d", predicate: "true" };
  const { me } = fakeCaller({});
  for (const name of ["low", "run_search", "workflow_approval_list"]) {
    const basis = (reads: Record<string, unknown>) =>
      basisOf(me, settingsOf({ reads: { queries: [query], ...reads } }), [
        name,
      ]);
    const both = await basis({ resources: ["data:*", "workflow:*"] });
    assertEquals(both, await basis({ resources: ["data:*", "workflow:*"] }));
    assertNotEquals(both, await basis({ resources: ["data:*"] }));
    assertNotEquals(
      both,
      await basis({ resources: ["data:*", "workflow:*"], tools: "all" }),
    );
  }
});

/** two months of spend for each team, and whether an answer says it grew */
const SPEND: Record<string, [number, number]> = {
  web: [512, 768],
  data: [900, 700],
  shop: [100, 150],
};
const team = (name: string) => ({
  tool: "look",
  arguments: { host: name },
  ok: true,
});
const spendOf = ({ host }: Record<string, unknown>) => ({
  list: [
    ...SPEND[String(host)].map((usd, i) => ({
      usd,
      month: `2026-0${i + 1}-01`,
      team: host,
    })),
    // no answer names it, so a calculation is needed
    { usd: 31, month: "2026-03-01", team: "other" },
  ],
});
const OF_TEAM = [{
  field: "team",
  is: "equals",
  always: null,
  perQuestion: Object.keys(SPEND),
}];
const GREW = JSON.stringify({
  where: OF_TEAM,
  then: "last_more_than_before",
  field: "usd",
  by: "month",
});
const SAME = JSON.stringify({
  where: OF_TEAM,
  then: "all_equal",
  field: "usd",
  by: null,
});

Deno.test("tryDraft: the yes or no of an answer has to be the calculation's own", async () => {
  const asked = (words: (grew: boolean) => string) =>
    Object.entries(SPEND).map(([name, [then, now]]) => ({
      question: `Did ${name} change?`,
      answer: `${words(now > then)} from ${then} to ${now}`,
      toolCalls: [team(name)],
    }));
  const grew = asked((yes) => yes ? "**Yes**, it grew" : "No, it fell");
  const right = { answers: grew, step: { text: GREW }, run: spendOf };
  const tried = await trying(right).ended;
  assert(tried.ok, JSON.stringify(tried));
  for (
    const answers of [
      asked((yes) => yes ? "No, it fell" : "Yes, it grew"),
      asked(() => "Yes, it grew"),
      // the figures alone don't say it
      asked(() => "It went"),
    ]
  ) {
    const { why } = await whyNot({ ...right, answers });
    assertStringIncludes(why, "doesn't give all");
  }
  const differ = asked(() => "No, it went");
  const same = { answers: differ, step: { text: SAME }, run: spendOf };
  assert((await trying(same).ended).ok);
  await whyNot({ ...same, answers: asked(() => "Yes, it went") });
});

Deno.test("tryDraft: an answer as data says yes or no in its one such value", async () => {
  const answers = (flip: boolean) =>
    Object.entries(SPEND).map(([name, [then, now]]) => ({
      question: `Did ${name} grow?`,
      answer: "A",
      output: { then, now, grew: (now > then) !== flip },
      toolCalls: [team(name)],
    }));
  const set = { step: { text: GREW }, run: spendOf };
  assert((await trying({ ...set, answers: answers(false) }).ended).ok);
  await whyNot({ ...set, answers: answers(true) });
});

Deno.test("tryDraft: a refused tool is told of without a pointer to a reason that is not there", async () => {
  const { why } = await whyNot({
    settings: {
      tools: [{
        name: "look",
        behavior: "web",
        method: "look_up",
        guard: "false",
        guardMessage: "PRIVATE",
      }],
    },
  });
  assertEquals(why, "The tool look refused the call");
});

Deno.test("tryDraft: once it has ended, nothing more is run", async () => {
  const controller = new AbortController();
  const { ended, did } = trying({
    signal: controller.signal,
    run: () => {
      controller.abort();
      return { load: "x" };
    },
  });
  assertEquals((await ended).ok, false);
  await settled();
  assertEquals(did, ["save", "run"]);
});

Deno.test("tryDraft: the one record of a call has to be named by something that wasn't asked", async () => {
  const set = {
    answers: ["a", "b", "c"].map((host) => ({
      question: `Is there no one free host? ${host}`,
      answer: `No, ${host} is not`,
      toolCalls: [look(host)],
    })),
    // "no" and "one" in the question are not these
    run: ({ host }: Record<string, unknown>) => ({ host, up: false, free: 1 }),
    step: { text: PICK.replace("each", "none") },
  };
  const { did } = await whyNot(set);
  // the answer names only what was asked, so the model is asked too
  assertEquals(did.at(-1), "model");
});
