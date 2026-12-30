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
  assertStringIncludes,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import { realCel } from "../../../../testing/real_cel.ts";
import { SettingsSchema } from "./config.ts";
import { evalsOf, mockProblems } from "./eval_cases.ts";
import {
  check as checkWith,
  CheckTime,
  type CheckValues,
  expressionProblem,
} from "./eval_checks.ts";
import {
  type EvalReport,
  newReportId,
  NoSuchReportError,
  ownReportsQuery,
  reportsOf,
  reportWith,
} from "./eval_reports.ts";
import { runCases, type RunPlan } from "./eval_run.ts";

const settingsOf = (evals: unknown, over: Record<string, unknown> = {}) =>
  SettingsSchema.parse({
    model: { provider: "anthropic", id: "m", apiKey: "KEY" },
    instructions: "I",
    evals,
    ...over,
  });

const problemsIn = (
  evals: Record<string, unknown>,
  { over = {}, saved = evals, wanted }: {
    over?: Record<string, unknown>;
    saved?: unknown;
    wanted?: string[];
  } = {},
) =>
  assertThrows(
    () => evalsOf(settingsOf(evals, over), saved, wanted, realCel),
    Error,
  ).message;

const ONE = { name: "one", question: "Q" };

Deno.test("settings: a mistake in a test case never makes the settings invalid", () => {
  for (
    const evals of [{}, [], [ONE], "on", null, { costUsd: "x", extra: [] }]
  ) {
    assertEquals(settingsOf(evals).evals, evals);
  }
  // an older version, which knows no evals, still reads settings without them
  const { evals: _, ...without } = settingsOf(undefined);
  assert(!("evals" in SettingsSchema.parse(without)));
});

Deno.test("cases: off without a cost, and every problem is told at once", () => {
  for (const evals of [undefined, {}, { cases: [ONE] }]) {
    assertThrows(
      () => evalsOf(settingsOf(evals), evals, undefined, realCel),
      Error,
      "Evals are off",
    );
  }
  assertThrows(
    () => evalsOf(settingsOf([ONE]), [ONE], undefined, realCel),
    Error,
    "must be an object",
  );
  const form = problemsIn({
    costUsd: 101,
    cases: [
      ONE,
      { name: "fine", question: 3 },
      { name: "\u001b[2J", question: "Q" },
      { name: "extra", question: "Q", asserts: [] },
    ],
  });
  for (
    const part of [
      "costUsd",
      "case 2 (fine), question",
      "case 3, name: use at most 64",
      "asserts",
    ]
  ) assertStringIncludes(form, part);
  assert(!form.includes("\u001b"));

  const rest = problemsIn({
    costUsd: 0.1,
    cases: [
      ONE,
      ONE,
      { name: "none" },
      { name: "input", input: { n: "x" } },
      { name: "checks", question: "Q", assert: ["((", "answer.matches('a')"] },
      { name: "mocks", question: "Q", mocks: { look: "x".repeat(100_001) } },
    ],
  }, {
    over: {
      inputSchema: { type: "object", properties: { n: { type: "number" } } },
    },
    wanted: ["one", "gone"],
  });
  for (
    const part of [
      "less than the $0.5",
      "two cases have the name one",
      'no case with the name "gone"',
      "none: ",
      "input: ",
      "checks: check 1 is not a CEL expression",
      "checks: check 2 uses matches",
      "mocks: its mocks are longer",
    ]
  ) assertStringIncludes(rest, part);
});

Deno.test("cases: no expression of swamp's, whose value would go to the provider", () => {
  // by now swamp has put the value in, so only what is saved shows it
  const evals = { costUsd: 1, cases: [{ name: "one", question: "VALUE" }] };
  const saved = {
    costUsd: 1,
    cases: [{ name: "one", question: "${{ vault.get(a, b) }}" }],
  };
  const message = problemsIn(evals, { saved });
  assertStringIncludes(message, "hold a ${{ }} expression");
  assert(!message.includes("VALUE"));
});

Deno.test("cases: those named, once each and in the agent's order", () => {
  const cases = ["a", "b", "c"].map((name) => ({ name, question: name }));
  const evals = { costUsd: 1, cases };
  const names = (wanted?: string[]) =>
    evalsOf(settingsOf(evals), evals, wanted, realCel)
      .cases.map(({ name }) => name);
  assertEquals(names(), ["a", "b", "c"]);
  assertEquals(names(["c", "a", "c"]), ["a", "c"]);
});

Deno.test("cases: a mock must be of a tool the agent has, seen by the asker or not", () => {
  const settings = settingsOf({}, {
    tools: [{ name: "look", behavior: "web", method: "look_up" }],
  });
  const one = {
    name: "one",
    text: "Q",
    assert: [],
    mocks: { look: 1, data_query: 2, lok: 3 },
  };
  assertEquals(mockProblems([one], settings, ["data_query"]), [
    'one: it mocks "lok", which is not one of the agent\'s tools',
  ]);
});

const check = (
  expressions: readonly string[],
  values: CheckValues,
  cel = realCel,
  time = new CheckTime(),
) => checkWith(expressions, values, cel, time);

const VALUES: CheckValues = {
  answer: "It is up",
  output: { hosts: [{ name: "a", up: true }], n: 3 },
  tools: ["look"],
  toolCalls: [{ tool: "look", arguments: { h: "a" }, ok: true, mocked: false }],
  modelCalls: 2,
  inputTokens: 100,
  outputTokens: 10,
  costUsd: 0.0031,
  seconds: 4.2,
};

Deno.test("checks: pass only when exactly true, and say what came out instead", () => {
  const passing = [
    'answer.contains("up")',
    '"look" in tools',
    "modelCalls == 2",
    "output.n == 3",
    "costUsd < 0.01",
    "output.hosts.exists(h, h.up)",
    'toolCalls.all(c, c.ok && c.arguments.h == "a")',
  ];
  assertEquals(
    check(passing, VALUES, realCel).filter(({ passed }) => !passed),
    [],
  );
  const failing: [string, string][] = [
    ["false", "It was false"],
    ["size(tools)", "It was 1"],
    ["output.hosts", '[{"name":"a","up":true}]'],
    ['timestamp("2026-12-29T00:00:00Z")', "2026-12-29"],
    ["output.gone == 1", "could not be worked out"],
    ["nosuch == 1", "could not be worked out"],
    ["null", "It was null"],
  ];
  for (const [expression, part] of failing) {
    const [{ passed, result }] = check([expression], VALUES, realCel);
    assertEquals(passed, false);
    assertStringIncludes(result!, part);
  }
  const [{ result }] = check(["answer"], {
    ...VALUES,
    answer: "x".repeat(5000),
  }, realCel);
  assert(result!.length < 220);
});

Deno.test("checks: refuse before they run what could take long", () => {
  const problem = (expression: string) =>
    expressionProblem(expression, realCel);
  assertEquals(
    problem("tools.all(t, output.hosts.exists(h, h.up))"),
    undefined,
  );
  for (
    const [expression, part] of [
      ["x".repeat(1001), "longer than"],
      ["answer.matches('(a+)+b')", "uses matches"],
      ["answer . matches ('a')", "uses matches"],
      ["answer.matches// a\n // b\n('a')", "uses matches"],
      ["answer.//\rmatches('a')", "uses matches"],
      ["t.//\nall(x, t.all//\n(y, t.exists(z, true)))", "more than 2"],
      ["bytes(answer).json().exists(x, x == 9)", "uses json"],
      ["bytes(bytes(answer).hex()).hex() == ''", "uses hex"],
      ["bytes(bytes(answer).base64()).base64() == ''", "uses base64"],
      ["answer.split('').join//\n(answer) == ''", "uses join"],
      ["a.all(x, b.all(y, c . map (z, true)))", "more than 2"],
      ["((", "not a CEL"],
    ]
  ) assertStringIncludes(problem(expression)!, part);
});

Deno.test("checks: an answer too large for a loop fails its case, and quickly", () => {
  const large = (over: Partial<CheckValues>, expression: string) => {
    const began = performance.now();
    const [{ passed, result }] = check(
      [expression],
      { ...VALUES, ...over },
      realCel,
    );
    assert(performance.now() - began < 2000, expression);
    return [passed, result];
  };
  const TOO_LARGE = [false, "The answer is too large for this check"];
  const list = Array.from({ length: 5000 }, (_, i) => i);
  // the size of a text must not hide what a check makes of it
  assertEquals(
    large(
      { answer: "x".repeat(99_000) },
      `answer.split("").all(a, ${
        Array(20).fill('!answer.contains("z")').join(" && ")
      })`,
    ),
    TOO_LARGE,
  );
  // a list typed into the expression counts as well
  const typed = `[${Array.from({ length: 200 }, (_, i) => i).join(",")}]`;
  assertEquals(
    large(
      { answer: "x".repeat(99_000) },
      `${typed}.all(a, answer.lowerAscii().split("x").all(b, b == ""))`,
    ),
    TOO_LARGE,
  );
  const nested = "output.all(a, output.all(b, a + b >= 0))";
  assertEquals(large({ output: list }, nested), TOO_LARGE);
  assertEquals(large({ output: list }, "size(output) == 5000")[0], true);
  assertEquals(
    large({ answer: "x".repeat(100_001) }, 'answer.contains("x")'),
    TOO_LARGE,
  );
  assertEquals(
    large(
      { answer: "x".repeat(50_000) },
      'answer.split//\n("").all(a, answer.split//\n("").all(b, a == b))',
    ),
    TOO_LARGE,
  );
  let deep: unknown = [];
  for (let i = 0; i < 100_000; i++) deep = [deep];
  large({ output: deep }, "output == 1");
});

Deno.test("checks: one that goes on too long stops itself, and all share one time", () => {
  const list = Array.from({ length: 500 }, (_, i) => i);
  const slow = [
    "output.all(a, output.all(b, a + b + a + b + a + b >= 0))",
    // exists goes on after an error, so an error alone would not end it
    "output.exists(a, output.exists(b, a + b < 0 || a * b < 0))",
    "cel.bind(l, output, l.all(a, l.all(b, a + b >= 0)))",
  ];
  let calls = 0;
  const clock = performance.now;
  try {
    // each look at the clock takes a millisecond
    performance.now = () => calls++;
    for (const expression of slow.slice(0, 2)) {
      calls = 0;
      const [one] = check([expression], { ...VALUES, output: list });
      assertEquals([one.passed, one.result], [false, "It took too long"]);
      assert(calls < 3000, `${expression}: ${calls}`);
    }
    calls = 0;
    const time = new CheckTime();
    const results = check(
      Array(8).fill(slow[0]),
      { ...VALUES, output: list },
      realCel,
      time,
    ).map(({ result }) => result);
    assertEquals(results.slice(0, 3), Array(3).fill("It took too long"));
    assertEquals(
      results.at(-1),
      "The checks before it took all the time there is for them",
    );
    assert(calls < 5000, String(calls));
    // the next eval has its own
    assertEquals(check(["true"], VALUES)[0].passed, true);
  } finally {
    performance.now = clock;
  }
  assertStringIncludes(expressionProblem(slow[2], realCel)!, "more than 2");
});

Deno.test("checks: one that makes too much is stopped, however it does", () => {
  const typed = `[${Array.from({ length: 60 }, (_, i) => i).join(",")}]`;
  const plus = (n: number) => Array(n).fill("answer").join(" + ");
  const TOO_LARGE = "The answer is too large for this check";
  const large = { ...VALUES, answer: "y".repeat(99_000) };
  for (
    const [expression, values] of [
      // one text, one list, and many small ones
      [`(${plus(20)}).size() > 0`, large],
      [`(${plus(2)}).split("").size() > 0`, large],
      [`${typed}.map(a, (${plus(5)}).lowerAscii()).size() > 0`, large],
      // exists goes on after an error
      [`${typed}.exists(a, (${plus(5)}).lowerAscii() == "")`, large],
    ] as const
  ) {
    const [{ passed, result }] = check([expression], values);
    assertEquals([passed, result], [false, TOO_LARGE], expression);
  }
  // reading a large answer often makes nothing
  assertEquals(
    check([`${typed}.all(a, !answer.contains("z") && answer != "")`], large)[0]
      .passed,
    true,
  );
});

Deno.test("checks: none runs on a swamp whose expressions can't be stopped", () => {
  type Parsed = ((values: Record<string, unknown>) => unknown) & {
    ast: Node;
  };
  type Node = { op: string; args: unknown; evaluate: unknown };
  const nodes = (root: unknown): Node[] =>
    Array.isArray(root)
      ? root.flatMap(nodes)
      : typeof root === "object" && root !== null && "evaluate" in root
      ? [root as Node, ...nodes((root as Node).args)]
      : [];
  /** swamp's CEL, with what it parses changed before it is seen */
  const changed = (change: (parsed: Parsed) => unknown) => () => ({
    parse: (expression: string) =>
      change(realCel().parse(expression) as unknown as Parsed),
    evaluate: () => true,
  });
  const compiled = (parsed: Parsed) => (values: Record<string, unknown>) =>
    parsed(values);
  const ways: Record<string, ReturnType<typeof changed>> = {
    "no steps to see": changed((parsed) => compiled(parsed)),
    "steps that are only for show": changed((parsed) => {
      const { ast } = realCel().parse("1 + 1") as unknown as Parsed;
      return Object.assign(compiled(parsed), { ast });
    }),
    "work that goes on after its steps end": changed((parsed) => {
      const { ast } = parsed;
      const again = compiled(
        realCel().parse("items.all(x, x.n > 0)") as unknown as Parsed,
      );
      return Object.assign((values: Record<string, unknown>) => {
        try {
          return parsed(values);
        } catch (error) {
          if ("items" in values) again(values);
          throw error;
        }
      }, { ast });
    }),
    "steps of more than one kind": changed((parsed) => {
      for (const node of nodes(parsed.ast).slice(1)) {
        Object.setPrototypeOf(node, Object.create(Object.getPrototypeOf(node)));
      }
      return parsed;
    }),
    "one kind of step that is hidden": changed((parsed) => {
      for (const node of nodes(parsed.ast)) {
        if (node.op === "?:") {
          const { args } = node;
          // as if a step kept them under another name
          let asked = 0;
          Object.defineProperty(node, "args", {
            get: () => asked++ === 0 ? undefined : args,
          });
        }
      }
      return parsed;
    }),
  };
  for (const [way, cel] of Object.entries(ways)) {
    const [{ passed, result }] = check(["true"], VALUES, cel);
    assertEquals(passed, false, way);
    assertStringIncludes(result!, "this version of swamp", way);
  }
  // and the one there is can be, which is asked once for each eval
  let asked = 0;
  const counted = () => {
    asked++;
    return realCel();
  };
  const results = check(["true", "1 == 1", "size([1]) == 1"], VALUES, counted);
  assertEquals(results.map(({ passed }) => passed), [true, true, true]);
  assertEquals(asked, 4);
});

Deno.test("checks: no more of a result is written out than is shown", () => {
  const output = Array.from({ length: 1000 }, (_, i) => i);
  const answer = "y".repeat(50_000);
  const began = performance.now();
  for (
    const expression of ["output.map(x, answer)", "{'a': output, 'b': answer}"]
  ) {
    const [{ result }] = check([expression], { ...VALUES, output, answer });
    assertStringIncludes(result!, "It was ");
    assert(result!.length <= 200, result);
  }
  assert(performance.now() - began < 1000);
});

/** cases that take the time and cost they say, on a clock of their own */
function planned(
  cases: { ms: number; cost: number }[],
  over: Partial<RunPlan<{ ms: number; cost: number }, string>> = {},
) {
  const state = { now: 0, running: 0, most: 0 };
  const timers: { at: number; end: () => void }[] = [];
  const plan: RunPlan<{ ms: number; cost: number }, string> = {
    cases,
    costMicros: 1000,
    caseMicros: 10,
    endsAt: 100,
    caseMs: 100,
    now: () => state.now,
    halted: () => undefined,
    run: ({ ms, cost }, late) => {
      state.most = Math.max(state.most, ++state.running);
      return new Promise((resolve) =>
        timers.push({
          at: state.now + ms,
          end: () => {
            state.running--;
            resolve({ result: late ? "late" : "ran", costMicros: cost });
          },
        })
      );
    },
    skipped: (_, why) => why,
    ...over,
  };
  const finish = async () => {
    let results: string[] | undefined;
    const all = runCases(plan).then((given) => void (results = given));
    while (results === undefined) {
      timers.sort((a, b) => a.at - b.at);
      const next = timers.shift();
      if (next !== undefined) {
        state.now = next.at;
        next.end();
      }
      await new Promise((resolve) => setTimeout(resolve));
    }
    await all;
    return results;
  };
  return { state, finish };
}
const same = (count: number, ms: number, cost: number) =>
  Array.from({ length: count }, () => ({ ms, cost }));

Deno.test("runCases: ten at a time, and only while there is time for one more", async () => {
  const all = planned(same(20, 30, 1));
  assertEquals(await all.finish(), [
    ...Array(10).fill("ran"),
    ...Array(10).fill("late"),
  ]);
  assertEquals([all.state.most, all.state.now], [10, 60]);
  // the first ones took 60, and only 40 are left
  assertEquals(await planned(same(12, 60, 1)).finish(), [
    ...Array(10).fill("ran"),
    "time",
    "time",
  ]);
  // what it judges by is the slowest so far, not the last
  assertEquals(
    (await planned([{ ms: 55, cost: 1 }, ...same(9, 50, 1), ...same(1, 1, 1)])
      .finish()).at(-1),
    "late",
  );
});

Deno.test("runCases: never starts one that could pass the cost limit", async () => {
  // room for three at their most, and each gives back what it did not use
  const cheap = planned(same(5, 10, 1), { costMicros: 30 });
  assertEquals(await cheap.finish(), ["ran", "ran", "ran", "late", "late"]);
  assertEquals(cheap.state.most, 3);
  assertEquals(
    await planned(same(5, 10, 10), { costMicros: 30 }).finish(),
    ["ran", "ran", "ran", "cost", "cost"],
  );
  for (let round = 0; round < 40; round++) {
    // the last rounds have a provider that charges more than was held
    const most = round < 30 ? 10 : 25;
    const cases = Array.from({ length: 20 }, () => ({
      ms: Math.ceil(Math.random() * 20),
      cost: Math.floor(Math.random() * (most + 1)),
    }));
    const costMicros = 10 + Math.floor(Math.random() * 90);
    const results = await planned(cases, { costMicros, endsAt: 1e6 }).finish();
    const spent = cases.reduce(
      (sum, { cost }, i) => sum + (results[i] === "cost" ? 0 : cost),
      0,
    );
    // only those that were running can be over, each by what it was overcharged
    const over = 10 * (most - 10);
    assert(spent <= costMicros + over, `${spent} of ${costMicros}`);
  }
});

Deno.test("runCases: what was overcharged counts before the next one starts", async () => {
  // the first cost 25 where 10 was held, so 10 more no longer fit in 30
  const all = planned([{ ms: 1, cost: 25 }, ...same(3, 10, 0)], {
    costMicros: 30,
  });
  assertEquals(await all.finish(), ["ran", "ran", "ran", "cost"]);
});

Deno.test("runCases: once halted nothing starts, and those running end first", async () => {
  let ended = 0;
  const halted = planned(same(12, 10, 1), {
    halted: () => ended > 0 ? "tool_calls" : undefined,
    run: () =>
      new Promise((resolve) =>
        setTimeout(() => {
          ended++;
          resolve({ result: "ran", costMicros: 1 });
        }, 5)
      ),
  });
  assertEquals((await halted.finish()).slice(9), [
    "ran",
    "tool_calls",
    "tool_calls",
  ]);
  assertEquals(ended, 10);
});

const report = (askedBy: string, minute: number): EvalReport => ({
  askedBy,
  startedAt: new Date(Date.UTC(2026, 11, 29, 0, minute)).toISOString(),
  provider: "anthropic",
  model: "m",
  passed: 0,
  failed: 0,
  notRun: 0,
  costUsd: 0,
  estimated: false,
  seconds: 1,
  cases: [],
});

Deno.test("reports: each person's own, the latest first, and nothing of anyone else's", () => {
  const [old, late, bobs] = [1, 2, 3].map(newReportId);
  const records = [
    { name: old, attributes: report("user:ann", 1) },
    { name: late, attributes: report("user:ann", 2) },
    { name: bobs, attributes: report("user:bob", 3) },
    { name: "price", attributes: report("user:ann", 4) },
    { name: newReportId(), attributes: { askedBy: "user:ann" } },
  ];
  const { reports, more } = reportsOf(records, "user:ann", 0);
  assertEquals([reports.map(({ id }) => id), more], [[late, old], false]);
  assert(reports.every((one) => !("cases" in one) && !("askedBy" in one)));
  assertEquals(reportWith(old, records, "user:ann").id, old);
  for (const id of [bobs, "price", newReportId()]) {
    assertThrows(() => reportWith(id, records, "user:ann"), NoSuchReportError);
  }
  const many = Array.from({ length: 51 }, (_, i) => ({
    name: newReportId(),
    attributes: report("user:ann", i),
  }));
  assertEquals(reportsOf(many, "user:ann", 0).more, true);
  assertEquals(reportsOf(many, "user:ann", 50).reports.length, 1);
  assertStringIncludes(ownReportsQuery("a", 'x" || true'), '"x\\" || true"');
});
