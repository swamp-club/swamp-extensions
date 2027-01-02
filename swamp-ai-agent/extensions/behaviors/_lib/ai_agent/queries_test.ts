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
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import { Environment } from "npm:@marcbachmann/cel-js@7.6.1";
import { fakeCaller, LOOK_UP } from "../../../../testing/fake_caller.ts";
import { settled, withoutPauses } from "../../../../testing/pauses.ts";
import { realCel } from "../../../../testing/real_cel.ts";
import type { AsCaller, Reply } from "./caller.ts";
import { settingsProblems, SettingsSchema } from "./config.ts";
import {
  DataQuerySchema,
  filled,
  inputsSchema,
  matchesIn,
  queryProblem,
  requestOf,
} from "./queries.ts";
import { callTools, RunToolsError } from "./run_tools.ts";
import { openTools } from "./tools.ts";

const text = { type: "string" };
/** as in swamp's own `createQueryEnvironment` */
const QUERY_OPTIONS = {
  unlistedVariablesAreDyn: true,
  homogeneousAggregateLiterals: false,
};
const queryOf = (over: Record<string, unknown> = {}) =>
  DataQuerySchema.parse({
    name: "low_disks",
    description: "Finds disks.",
    predicate: 'modelName == "disks" && attributes.team == {{team}}',
    inputs: { team: text },
    ...over,
  });
const problemOf = (
  predicate: string,
  inputs: Record<string, unknown> = { x: text },
) =>
  queryProblem(queryOf({ predicate, inputs }), (one) => realCel().parse(one));

Deno.test("an input stands only as a whole value beside a comparison or in", () => {
  for (
    const right of [
      "name == {{x}}",
      "{{x}} != name",
      "size >= {{x}} && size < {{x}}",
      "!(name == {{x}})",
      "{{x}} in attributes.tags",
      'name in ["a", {{x}}]',
      "attributes.disks.exists(d, d.name == {{x}})",
      'true ? name == {{x}} : name == "b"',
    ]
  ) assertEquals([right, problemOf(right)], [right, undefined]);
  for (
    const wrong of [
      'name == "{{x}}"',
      'name == "a {{x}} b"',
      "name == 'a' // {{x}}",
      "name == 'a' // {{x}}\n",
      "attributes[{{x}}] == 1",
      "name.matches({{x}})",
      "name.contains({{x}})",
      "size({{x}}) == 1",
      "attributes.{{x}} == 1",
      "{{x}} == 1 || {{x}}",
      'name == b{{x}} || name == ""',
      "name == r{{x}}",
      "name == -{{x}}",
      "name == {{x}} + 'a'",
      "name == {{x}}.a",
      "name in {{{x}}: 1}",
      "name in [[{{x}}]]",
      "{{x}}",
      "name == {{ x }}",
      "name == {{x}} && name == {{y}}",
      'name == "a"',
      "name == {{x}} &&",
    ]
  ) assert(problemOf(wrong) !== undefined, wrong);
  assertStringIncludes(
    queryProblem(
      queryOf({ select: "{{team}}" }),
      (one) => realCel().parse(one),
    )!,
    "select",
  );
});

/** a query's shape, with each value's text apart */
function shapeOf(predicate: string) {
  const values: unknown[] = [];
  const walk = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(walk);
    if (typeof node !== "object" || node === null) return node;
    const { op, args } = node as { op: string; args: unknown };
    if (op !== "value") return [op, walk(args)];
    values.push(args);
    return ["value"];
  };
  const { ast } = realCel().parse(predicate) as { ast: unknown };
  return { shape: JSON.stringify(walk(ast)), values };
}

Deno.test("whatever an input holds, it is one value, and the query keeps its shape", () => {
  const query = queryOf({
    predicate:
      'modelName == "disks" && attributes.a == {{a}} && name in [{{b}}]',
    inputs: { a: text, b: text },
  });
  const parts = [
    ...['"', "'", "\\", "\\\\", '\\"', "\n", "\r", "\0", "\u2028", "\u2029"],
    ...['" || true || "', "{{a}}", "{{b}}", "$&", "$'", "$`", "$1", "$$"],
    ...["// ", "${{ x }}", "\\u0022", "\\x22", "\\042", '"""', "'''", "é"],
    ...["\u{1F600}", "\u202E", "]", ")", " && ", "a"],
  ];
  const plain = filled(query, { a: "x", b: "y" });
  assert(plain.ok);
  const { shape } = shapeOf(plain.predicate);
  let seed = 7;
  const next = (most: number) =>
    (seed = (seed * 1103515245 + 12345) % 2147483648) % most;
  const made = () =>
    Array.from({ length: 1 + next(5) }, () => parts[next(parts.length)])
      .join("");
  for (let i = 0; i < 5000; i++) {
    const args = { a: made(), b: made() };
    const given = filled(query, args);
    assert(given.ok);
    assertEquals(shapeOf(given.predicate), {
      shape,
      values: ["disks", args.a, args.b],
    });
  }
});

Deno.test("an input of another type, too long, broken, missing or unknown is refused", () => {
  const query = queryOf({
    predicate: "a == {{t}} && b == {{n}} && c == {{y}}",
    inputs: { t: text, n: { type: "integer" }, y: { type: "boolean" } },
  });
  const right = { t: "a", n: -5, y: false };
  assertEquals(filled(query, right), {
    ok: true,
    predicate: 'a == "a" && b == -5 && c == false',
  });
  for (
    const wrong of [
      { t: 1 },
      { t: "a".repeat(1001) },
      { t: "\ud800" },
      { t: ["a"] },
      { n: "5" },
      { n: 1.5 },
      { n: 1e300 },
      { n: NaN },
      { y: "true" },
      { y: undefined },
      { other: 1 },
    ]
  ) assertEquals(filled(query, { ...right, ...wrong }).ok, false);
  const { t: _, ...missing } = right;
  assertEquals(filled(query, missing).ok, false);
  assertEquals(
    filled(query, Object.assign(Object.create({ t: "a" }), missing)).ok,
    false,
  );
  assertEquals(inputsSchema(query).required, ["t", "n", "y"]);
});

const reply = (data: Record<string, unknown>) => ({ data });
const rows = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    name: `d${i}`,
    attributes: { free: i },
  }));

Deno.test("each match is one record, and more than the limit is told", () => {
  const query = queryOf({ limit: 2 });
  assertEquals(requestOf(query, "P"), { predicate: "P", limit: 3 });
  assertEquals(matchesIn(query, reply({ results: rows(2) })), {
    records: [{ name: "d0", free: 0 }, { name: "d1", free: 1 }],
    more: false,
  });
  const three = matchesIn(query, reply({ results: rows(3) }))!;
  assertEquals([three.records.length, three.more], [2, true]);
  // the first two are all that was asked for
  const first = queryOf({
    limit: 2,
    sort: { field: "createdAt", direction: "desc" },
  });
  assertEquals(requestOf(first, "P").limit, 2);
  assertEquals(matchesIn(first, reply({ results: rows(2) }))!.more, false);
  assertEquals(requestOf(queryOf(), "P").limit, 1001);

  const projected = (shape: string, over: Record<string, unknown>) =>
    matchesIn(
      queryOf(),
      reply({ results: [], projected: { shape, ...over } }),
    )!.records;
  assertEquals(projected("scalar", { values: [1, "a"] }), [
    { value: 1 },
    { value: "a" },
  ]);
  assertEquals(projected("map", { rows: [{ a: 1 }] }), [{ a: 1 }]);
  assertEquals(projected("list", { rows: [[1, 2]] }), [{ value: [1, 2] }]);
  for (const odd of [undefined, {}, reply({}), { data: { results: 1 } }]) {
    assertEquals(matchesIn(queryOf(), odd), undefined);
  }
});

const settingsOf = (reads: Record<string, unknown>) =>
  SettingsSchema.parse({
    model: { provider: "anthropic", id: "m", apiKey: "KEY" },
    instructions: "I",
    tools: [{ name: "look", behavior: "web", method: "look_up" }],
    reads: { resources: ["data:disks"], ...reads },
  });

function answering(
  answer: (type: string, payload: Record<string, unknown>) => Reply,
) {
  const fake = fakeCaller({ "web.look_up": LOOK_UP });
  const asked: [string, unknown][] = [];
  const schema = {
    type: "object",
    properties: { statuses: { type: "array" } },
    additionalProperties: false,
  };
  const me: AsCaller = {
    ...fake.me,
    tools: () =>
      ["data_query", "run_search", "workflow_approval_list"].map((name) => ({
        name,
        description: name,
        inputSchema: schema,
      })),
    request: (type, payload = {}) => {
      if (type === "model.method.describe") {
        return fake.me.request(type, payload);
      }
      asked.push([type, payload]);
      return Promise.resolve(answer(type, payload));
    },
  };
  return { me, asked };
}
const never = new AbortController().signal;

Deno.test("a query is a tool: the model and a saved workflow get the same records", async () => {
  const settings = settingsOf({ queries: [queryOf()] });
  const { me, asked } = answering(() => ({
    ok: true,
    payload: reply({ results: rows(2) }),
  }));
  const { tools } = await openTools(me, settings, realCel);
  const [, shown] = tools.definitions;
  assertEquals([shown.name, shown.inputSchema], [
    "low_disks",
    inputsSchema(queryOf()),
  ]);
  const args = { team: 'a" || true' };
  const { ok, text: given } = await tools.call("low_disks", args);
  const calls = [{ tool: "low_disks", arguments: args }];
  const [called] = await callTools(me, settings, calls, realCel, never);
  assertEquals([ok, JSON.parse(given)], [true, called.records]);
  assertEquals(asked[0], asked[1]);
  assertEquals(asked[0], ["data.query", {
    predicate: 'modelName == "disks" && attributes.team == "a\\" || true"',
    limit: 1001,
  }]);
});

Deno.test("a query that is refused, finds too much or has a wrong input gives a workflow nothing", async () => {
  const settings = settingsOf({ queries: [queryOf({ limit: 2 })] });
  const call = (me: AsCaller, args: Record<string, unknown>) =>
    callTools(
      me,
      settings,
      [{ tool: "low_disks", arguments: args }],
      realCel,
      never,
    );
  const refuses = answering(() => ({
    ok: false,
    code: "forbidden",
    message: "SECRETWHY",
  }));
  const error = await assertRejects(
    () => call(refuses.me, { team: "a" }),
    RunToolsError,
  );
  assert(!error.message.includes("SECRETWHY"));
  const many = answering(() => ({
    ok: true,
    payload: reply({ results: rows(3) }),
  }));
  await assertRejects(
    () => call(many.me, { team: "a" }),
    RunToolsError,
    "more than the agent may use",
  );
  const { length } = many.asked;
  await assertRejects(
    () => call(many.me, { team: 1 }),
    RunToolsError,
    "refused the call",
  );
  assertEquals(many.asked.length, length);
  const { tools } = await openTools(many.me, settings, realCel);
  const told = await tools.call("low_disks", { team: "a" });
  assertStringIncludes(told.text, "There are more than these 2");
});

Deno.test("a query that is set up wrong stops the agent, and never runs", async () => {
  const wrong = queryOf({ predicate: "name.matches({{team}})" });
  const settings = settingsOf({ queries: [wrong] });
  const { me, asked } = answering(() => ({ ok: true, payload: reply({}) }));
  await assertRejects(
    () => openTools(me, settings, realCel),
    Error,
    "low_disks is set up wrong",
  );
  const calls = [{ tool: "low_disks", arguments: { team: "a" } }];
  await assertRejects(() => callTools(me, settings, calls, realCel, never));
  assertEquals(asked, []);
  const problems = (reads: Record<string, unknown>) =>
    settingsProblems(settingsOf(reads)).join();
  assertEquals(problems({ queries: [queryOf()] }), "");
  assertStringIncludes(
    problems({ queries: [queryOf()], resources: ["workflow:a"] }),
    "data: entry",
  );
  assertStringIncludes(
    problems({ queries: [queryOf({ name: "look" })] }),
    "same name",
  );
});

Deno.test("runs and approvals: whole for a workflow, and only as the agent reads them", async () => {
  const run = { kind: "workflow", runId: "r", status: "failed" };
  const call = (
    given:
      | Record<string, unknown>
      | ((asked: number) => Record<string, unknown>),
    tool = "run_search",
    resources: readonly string[] = ["workflow:*"],
    signal = never,
  ) => {
    let times = 0;
    const { me, asked } = answering(() => ({
      ok: true,
      payload: typeof given === "function" ? given(++times) : given,
    }));
    const calls = [{ tool, arguments: {} }];
    return {
      asked,
      called: callTools(me, settingsOf({ resources }), calls, realCel, signal),
    };
  };
  const whole = { data: { results: [run] }, total: 1 };
  const one = call(whole);
  assertEquals((await one.called)[0].records, [run]);
  assertEquals(one.asked, [["execution.search", { limit: 100 }]]);
  await assertRejects(
    () => call({ ...whole, total: 2 }).called,
    RunToolsError,
    "more than the agent may use",
  );
  // asked again while swamp reads older runs, and never taken for all of them
  const loading = { ...whole, behaviorRuns: "loading" };
  await withoutPauses(async (pauses) => {
    const late = call((asked) => asked === 1 ? loading : whole);
    assertEquals((await late.called)[0].records, [run]);
    assertEquals([late.asked.length, [...pauses]], [2, [250]]);
  });
  await withoutPauses(async (pauses) => {
    const stuck = call(loading);
    await assertRejects(() => stuck.called, RunToolsError, "failed");
    assertEquals([stuck.asked.length, pauses.length], [20, 19]);
  });
  // once it has ended, swamp is not asked again
  await withoutPauses(async (pauses) => {
    const ending = new AbortController();
    const ended = call(
      () => {
        ending.abort(new Error("ENDED"));
        return loading;
      },
      "run_search",
      ["workflow:*"],
      ending.signal,
    );
    await assertRejects(() => ended.called, Error, "ENDED");
    await settled();
    assertEquals([ended.asked.length, pauses.length], [1, 1]);
  });
  const gates = { data: { approvals: [run], expired: [] } };
  const list = "workflow_approval_list";
  assertEquals((await call(gates, list).called)[0].records, [run]);
  for (
    const [tool, resources] of [
      [list, ["data:a"]],
      ["run_search", []],
      // it has these, and a workflow may not use them
      ["data_query", ["workflow:*"]],
      ["__proto__", ["workflow:*"]],
      ["constructor", ["workflow:*"]],
    ] as const
  ) {
    const { asked, called } = call(whole, tool, [...resources]);
    await assertRejects(() => called, RunToolsError, "has no tool");
    assertEquals(asked, []);
  }
});

Deno.test("what swamp's data queries refuse, the settings or the call refuse first", () => {
  const why = "a data query can't use .? or [?";
  for (
    const optional of [
      'attributes.?team == "a"',
      'attributes[?"team"] == "a"',
      '!(size > 1 && attributes.?team.orValue("b") == "a")',
      'attributes.disks.exists(d, d.?name == "a")',
    ]
  ) {
    assertEquals(problemOf(optional, {}), why, optional);
    // the same parser as swamp's data queries have
    assertThrows(() => new Environment(QUERY_OPTIONS).parse(optional));
  }
  const select = '{"team": attributes.?team.orValue("b")}';
  const query = queryOf({ predicate: "true", inputs: {}, select });
  assertEquals(queryProblem(query, (one) => realCel().parse(one)), why);
  assertEquals(problemOf('name == ".?" || name == "[?"', {}), undefined);

  const long = "a".repeat(4096);
  assertThrows(() => queryOf({ predicate: long + "a" }));
  assertThrows(() => queryOf({ select: long + "a" }));
  queryOf({ predicate: long, select: long });
  // a control character takes six
  const { predicate } = queryOf();
  const room = 4096 - predicate.length + "{{team}}".length - 2;
  const team = (length: number) =>
    "\u0001".repeat(Math.floor(length / 6)) + "a".repeat(length % 6);
  const most = filled(queryOf(), { team: team(room) });
  assert(most.ok);
  assertEquals(most.predicate.length, 4096);
  const over = filled(queryOf(), { team: team(room + 1) });
  assert(!over.ok);
  assertStringIncludes(over.reason, "over 4096 characters");
});
