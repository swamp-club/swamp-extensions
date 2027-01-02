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
} from "jsr:@std/assert@1.0.19";
import {
  fakeCaller,
  type FakeMethod,
  LOOK_UP,
} from "../../../../testing/fake_caller.ts";
import { fakeRedactor } from "../../../../testing/fake_redactor.ts";
import { realCel } from "../../../../testing/real_cel.ts";
import { behavior } from "../../swamp_ai_agent.ts";
import type { CeilingEntry, RunData } from "./caller.ts";
import { ceilingOf, SettingsSchema } from "./config.ts";
import { recordsIn, runToolsOff, RunToolsSchema } from "./run_tools.ts";

const settingsOf = (over: Record<string, unknown> = {}) =>
  SettingsSchema.parse({
    model: { provider: "anthropic", id: "m", apiKey: "KEY" },
    instructions: "I",
    tools: [{ name: "look", behavior: "web", method: "look_up" }],
    ...over,
  });

const thing = (
  attributes: Record<string, unknown> | undefined,
  specName = "found",
): RunData => ({ name: "one", specName, kind: "resource", attributes });
const gives = (...resources: RunData[]) => () =>
  Promise.resolve({ ok: true as const, resources });

interface Set {
  readonly over?: Record<string, unknown>;
  readonly caller?: Parameters<typeof fakeCaller>[1];
  readonly methods?: Record<string, FakeMethod>;
  readonly as?: Record<string, unknown>;
  /** the lifetime that a workflow's step sets */
  readonly lifetime?: string;
}

/** the method as swamp runs it */
function agent({ over, caller = {}, methods, as, lifetime }: Set = {}) {
  const fake = fakeCaller(methods ?? { "web.look_up": LOOK_UP }, caller);
  const settings = settingsOf(over);
  const saved: [string, unknown, unknown][] = [];
  const logged: string[] = [];
  const ceilings: (readonly CeilingEntry[])[] = [];
  const log = (message: string, values: Record<string, unknown>) => {
    logged.push(
      message.replaceAll(/\{(\w+)\}/g, (_, name) => String(values[name])),
    );
  };
  const unused = () => Promise.reject(new Error("not for run_tools"));
  const context = {
    definition: { name: "helper" },
    globalArgs: settings,
    signal: new AbortController().signal,
    initiatedBy: "user:ann",
    redactor: fakeRedactor({}),
    logger: { info: log, warn: log },
    createCelEnvironment: realCel,
    asCaller: ({ ceiling }: { ceiling: readonly CeilingEntry[] }) => {
      ceilings.push(ceiling);
      return Promise.resolve(fake.me);
    },
    readResource: unused,
    queryData: unused,
    deleteResource: unused,
    writeResource: (
      spec: string,
      name: string,
      data: unknown,
      overrides?: { lifetime: string },
    ) => {
      saved.push([spec, data, overrides?.lifetime]);
      return Promise.resolve({
        name,
        metadata: { lifetime: lifetime ?? overrides?.lifetime },
      });
    },
    ...as,
  };
  const { arguments: schema, execute } = behavior.methods.run_tools;
  const run = async (args: Record<string, unknown>) =>
    // swamp passes the settings in with the arguments
    await execute(schema.parse({ ...settings, ...args }), context);
  return { ...fake, run, saved, logged, ceilings, settings };
}

const call = (
  args: Record<string, unknown> = { host: "a" },
  tool = "look",
) => ({
  tool,
  arguments: args,
});
const ONE = { calls: [call()] };
const SERVERS = [
  { name: "db-1", free: 4, token: "${{ vault.get('v', 'k') }}" },
  { name: "web-1", free: 55, token: "${{ vault.get('v', 'k}2') }}" },
];

Deno.test("run_tools: runs the agent's own tools with its own limit, and saves and logs what they gave", async () => {
  const one = agent({
    over: {
      tools: [{
        name: "look",
        behavior: "web",
        method: "look_up",
        arguments: { depth: 3 },
        returns: ["found"],
      }],
    },
  });
  await one.run({ calls: [call(), call({ host: "b" })] });
  assertEquals(one.ceilings, [ceilingOf(one.settings)]);
  assertEquals(one.ran.map(({ arguments: args }) => args), [
    { host: "a", depth: 3 },
    { host: "b", depth: 3 },
  ]);
  const found = { tool: "look", records: [{ seen: "SEEN" }] };
  const results = { results: [found, found] };
  assertEquals(one.saved, [["toolResult", results, "30d"]]);
  assertEquals(one.logged, [`Result: ${JSON.stringify(results)}`]);
  assertEquals([one.read, one.state.closed], [[], 1]);
  // no agent may have it as a tool
  assertEquals(behavior.methods.run_tools.kind, "action");
});

Deno.test("run_tools: with a calculation, only its result is saved or logged", async () => {
  const one = agent({
    caller: { runModel: gives(thing({ servers: SERVERS })) },
  });
  const below = { field: "free", is: "below", value: 10 };
  await one.run({ ...ONE, calculation: { where: [below], then: "count" } });
  assertEquals(one.saved, [["toolResult", { count: 1 }, "30d"]]);
  assertEquals(one.logged, ['Result: {"count":1}']);
  // the records of all calls are worked with together
  await one.run({
    calls: [call(), call()],
    calculation: { where: [], then: "count" },
  });
  assertEquals(one.saved[1][1], { count: 4 });
  await one.run({ ...ONE, calculation: { where: [below], then: "each" } });
  assertEquals(one.saved[2][1], {
    records: [{ name: "db-1", free: 4, token: "(secret)" }],
  });
});

Deno.test("run_tools: a secret is never saved, logged or worked with", async () => {
  const one = agent({
    caller: {
      runModel: gives(
        thing({ servers: SERVERS }),
        thing({ deep: [{ of: [`x ${SERVERS[0].token} y`] }], note: "S3cret" }),
      ),
    },
    as: { redactor: fakeRedactor({ stored: ["S3cret"] }) },
  });
  await one.run(ONE);
  const all = JSON.stringify([one.saved, one.logged]);
  assert(!/vault\.get|S3cret/.test(all), all);
  assertStringIncludes(all, "x (secret) y");
  assertStringIncludes(all, "***");
  const secret = agent({
    caller: { runModel: gives(thing({ servers: SERVERS })) },
  });
  await assertRejects(
    () =>
      secret.run({
        ...ONE,
        calculation: { where: [], then: "all_equal", field: "token" },
      }),
    Error,
    '"token" is a secret',
  );
  // a value that can't be masked without breaking the result
  const number = agent({
    caller: { runModel: gives(thing({ pin: 8317 })) },
    as: { redactor: fakeRedactor({ stored: ["8317"] }) },
  });
  await assertRejects(() => number.run(ONE), Error, "can't be masked");
  const old = agent({ as: { redactor: undefined } });
  await assertRejects(() => old.run(ONE), Error, "can't be masked");
  assertEquals([secret.saved, number.saved, old.saved], [[], [], []]);
});

Deno.test("run_tools: a removed tool, one without rights and swamp's own get the same words, before any runs", async () => {
  const tools = ["look", "gone", "data_query"].map((name) => ({
    name,
    behavior: name === "look" ? "web" : name,
    method: "look_up",
  })).slice(0, 2);
  const words: string[] = [];
  for (const name of ["gone", "never", "data_query", "__proto__"]) {
    const one = agent({ over: { tools, reads: { resources: ["data:*"] } } });
    const { message } = await assertRejects(
      () => one.run({ calls: [call(), call({}, name)] }),
      Error,
    );
    words.push(message.replace(name, "X"));
    assertEquals([one.ran, one.read, one.saved], [[], [], []]);
    assertEquals([one.logged, one.state.closed], [[], 1]);
  }
  assertEquals(new Set(words).size, 1, words.join("\n"));
});

Deno.test("run_tools: looks a method up again just before each call", async () => {
  const methods: Record<string, FakeMethod> = { "web.look_up": LOOK_UP };
  const look = (after: FakeMethod | undefined) => {
    const one = agent({
      methods,
      caller: {
        runModel: () => {
          if (after === undefined) delete methods["web.look_up"];
          else methods["web.look_up"] = after;
          return gives(thing({ a: 1 }))();
        },
      },
    });
    return one;
  };
  for (const after of [undefined, { ...LOOK_UP, kind: "action" }]) {
    methods["web.look_up"] = LOOK_UP;
    const one = look(after);
    await assertRejects(() => one.run({ calls: [call(), call()] }), Error);
    assertEquals([one.saved, one.state.closed], [[], 1]);
  }
});

Deno.test("run_tools: one call that is refused, fails or is cut means no result, and the error has no values", async () => {
  const tool = { name: "look", behavior: "web", method: "look_up" };
  const cases: [Set, Record<string, unknown>, string, string][] = [
    [{}, { host: 7 }, "refused the call", ""],
    [
      { over: { tools: [{ ...tool, arguments: { depth: 1 } }] } },
      { host: "a", depth: 9 },
      "refused the call",
      "does not take",
    ],
    [
      { over: { tools: [{ ...tool, guard: 'input.host != "VALUE"' }] } },
      { host: "VALUE" },
      "refused the call",
      "settings refuse",
    ],
    [
      {
        caller: {
          runModel: () =>
            Promise.resolve({ ok: false, error: { message: "no VALUE" } }),
        },
      },
      { host: "a" },
      "failed",
      "no VALUE",
    ],
    [
      { caller: { runModel: gives(thing({ long: "VALUE".repeat(5000) })) } },
      { host: "a" },
      "more than the agent may use",
      "too large",
    ],
    [
      { caller: { runModel: gives(thing(undefined)) } },
      { host: "a" },
      "more than the agent may use",
      "too large",
    ],
  ];
  for (const [set, args, says, logs] of cases) {
    const one = agent(set);
    const { message } = await assertRejects(
      () => one.run({ calls: [call(args)] }),
      Error,
      says,
    );
    assert(!message.includes("VALUE"), message);
    assertStringIncludes(one.logged.join("\n"), logs);
    assertEquals([one.saved, one.state.closed], [[], 1]);
  }
});

Deno.test("run_tools: refuses when it is off, or the agent keeps no answers", async () => {
  for (
    const over of [
      { offerWorkflows: false },
      ...["ephemeral", "job", "workflow"].map((keepAnswersFor) => ({
        keepAnswersFor,
        offerWorkflows: true,
      })),
    ]
  ) {
    const one = agent({
      over,
      as: { tagOverrides: { workflowId: "w", workflowRunId: "r" } },
    });
    await assertRejects(() => one.run(ONE), Error);
    assertEquals([one.ceilings, one.ran, one.saved, one.logged], [
      [],
      [],
      [],
      [],
    ]);
  }
  for (const over of [{}, { offerWorkflows: true }, { outputSchema: {} }]) {
    assertEquals(runToolsOff(settingsOf(over)), undefined);
  }
  // or older versions would refuse an agent that never set it
  assert(!("offerWorkflows" in settingsOf()));
});

Deno.test("run_tools: kept as long as answers, and says when a step sets another time", async () => {
  const one = agent({ over: { keepAnswersFor: "12h" }, lifetime: "infinite" });
  await one.run(ONE);
  assertEquals(one.saved[0][2], "12h");
  assertStringIncludes(one.logged[0], "another lifetime for this: infinite");
});

Deno.test("run_tools: stops at the agent's time limit and when it is cancelled", async () => {
  const stuck = { runModel: () => new Promise<never>(() => {}) };
  const slow = agent({ over: { limits: { seconds: 1 } }, caller: stuck });
  await assertRejects(() => slow.run(ONE), Error, "longer than 1 seconds");
  const stop = new AbortController();
  const one = agent({
    caller: {
      runModel: () => {
        stop.abort();
        return stuck.runModel();
      },
    },
    as: { signal: stop.signal },
  });
  await assertRejects(() => one.run(ONE), Error, "cancelled");
  assertEquals([slow.saved, one.saved, slow.state.closed, one.state.closed], [
    [],
    [],
    1,
    1,
  ]);
});

Deno.test("run_tools: says that nothing found may be nothing allowed", async () => {
  const one = agent({ caller: { runModel: gives() } });
  await one.run({ ...ONE, calculation: { where: [], then: "count" } });
  assertEquals(one.saved[0][1], { count: 0 });
  assertStringIncludes(one.logged[0], "may not be allowed to see everything");
});

Deno.test("recordsIn: a list alone stands for its records, and anything else is one", () => {
  const [a, b] = [{ n: 1 }, { n: 2 }];
  const cases: [Record<string, unknown>[], Record<string, unknown>[]][] = [
    [[{ servers: [a, b] }], [a, b]],
    [[{ servers: [] }], []],
    [[a, b], [a, b]],
    [[{ servers: [a] }, { servers: [b] }], [a, b]],
    // what stands beside a list would be lost
    [[{ host: "x", disks: [a, b] }], [{ host: "x", disks: [a, b] }]],
    [[{ tags: ["x"] }], [{ tags: ["x"] }]],
  ];
  for (const [given, records] of cases) {
    assertEquals(recordsIn(given.map((one) => thing(one))), records);
  }
});

Deno.test("run_tools: takes 1 to 10 calls and only a listed calculation", () => {
  const ok = (args: unknown) => RunToolsSchema.safeParse(args).success;
  assert(ok(ONE) && ok({ calls: Array(10).fill(call()) }));
  for (
    const args of [
      {},
      { calls: [] },
      { calls: Array(11).fill(call()) },
      { calls: [{ ...call(), behavior: "web" }] },
      { ...ONE, calculation: { where: [], then: "input.x" } },
    ]
  ) assert(!ok(args), JSON.stringify(args).slice(0, 80));
});

Deno.test("run_tools: whoever may not run the tool is told so, and only after a plain no", async () => {
  const says = async (callerMay: string) => {
    const { request } = fakeCaller({ "web.look_up": LOOK_UP }).me;
    const asked: unknown[] = [];
    const one = agent({
      caller: {
        runModel: () =>
          Promise.resolve({ ok: false, error: { message: "no VALUE" } }),
        request: (type, payload) => {
          if (type !== "access.can-i") return request(type, payload);
          asked.push(payload);
          return Promise.resolve({ ok: true, payload: { callerMay } });
        },
      },
    });
    const { message } = await assertRejects(
      () => one.run({ calls: [call({ host: "a" })] }),
      Error,
    );
    assertEquals(asked, [
      { action: "run", resource: "behavior:web", method: "look_up" },
    ]);
    assertStringIncludes(one.logged.join("\n"), "no VALUE");
    return message;
  };
  assertStringIncludes(await says("no"), "may not be used with these rights");
  for (const other of ["yes", "depends"]) {
    assertEquals(
      await says(other),
      "The tool look failed. The run's log says why",
    );
  }
});

Deno.test("run_tools: access that ends between two calls leaves nothing of the first", async () => {
  let calls = 0;
  const one = agent({
    caller: {
      runModel: () =>
        ++calls === 1
          ? gives(thing({ seen: "FIRST" }))()
          : Promise.resolve({ ok: false, error: { message: "revoked" } }),
    },
  });
  await assertRejects(
    () => one.run({ calls: [call(), call({ host: "b" }), call()] }),
    Error,
    "failed",
  );
  assertEquals([calls, one.saved, one.state.closed], [2, [], 1]);
  assert(!one.logged.join("\n").includes("FIRST"));
});
