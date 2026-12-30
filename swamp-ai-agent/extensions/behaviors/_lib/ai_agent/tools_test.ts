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
import fc from "npm:fast-check@3.23.2";
import {
  fakeCaller,
  type FakeMethod,
  LOOK_UP,
} from "../../../../testing/fake_caller.ts";
import { ceilingOf, settingsProblems, SettingsSchema } from "./config.ts";
import { type CelEnvironment, openTools } from "./tools.ts";

/** guards here are "ok", "no" or "breaks" */
const cel = (): CelEnvironment => ({
  parse: (guard) => {
    if (guard === "((") throw new Error("syntax");
  },
  evaluate: (guard) => {
    if (guard === "breaks") throw new Error("no such field");
    return guard === "ok" ? true : guard === "truthy" ? 1 : false;
  },
});

const settingsOf = (over: Record<string, unknown>) =>
  SettingsSchema.parse({
    model: { provider: "anthropic", id: "m", apiKey: "KEY" },
    instructions: "I",
    ...over,
  });

const tool = (over: Record<string, unknown> = {}) => ({
  name: "look",
  behavior: "web",
  method: "look_up",
  ...over,
});

function open(
  tools: Record<string, unknown>[],
  over: Parameters<typeof fakeCaller>[1] & { reads?: unknown } = {},
  methods: Record<string, FakeMethod> = { "web.look_up": LOOK_UP },
) {
  const { reads, ...rest } = over;
  const caller = fakeCaller(methods, rest);
  const settings = settingsOf({ tools, ...(reads ? { reads } : {}) });
  return { ...caller, opened: openTools(caller.me, settings, cel) };
}

Deno.test("openTools: shows the model a method's own arguments, less the fixed ones", async () => {
  const { opened, ran } = open([tool({ arguments: { depth: 3 } })]);
  const { tools, missing } = await opened;
  assertEquals(missing, 0);
  assertEquals(tools.definitions, [{
    name: "look",
    description: "Looks up.",
    inputSchema: {
      type: "object",
      properties: { host: { type: "string" } },
      required: ["host"],
      additionalProperties: false,
    },
  }]);
  const reply = await tools.call("look", { host: "a" });
  assertEquals(ran, [{
    definition: "web",
    method: "look_up",
    arguments: { host: "a", depth: 3 },
  }]);
  assertEquals([reply.ok, JSON.parse(reply.text)], [true, [
    { spec: "found", name: "one", data: { seen: "SEEN" } },
    { spec: "extra", name: "two", data: { more: "MORE" } },
  ]]);
});

Deno.test("openTools: gives the model only the specs a tool returns, cut to its size", async () => {
  const only = await open([tool({ returns: ["found"] })]).opened;
  const { text } = await only.tools.call("look", { host: "a" });
  assert(text.includes("SEEN") && !text.includes("MORE"));
  const small = await open([tool({ maxResultChars: 100 })], {
    runModel: () =>
      Promise.resolve({ ok: false, error: { message: "x".repeat(500) } }),
  }).opened;
  const failed = await small.tools.call("look", { host: "a" });
  assertEquals(failed, {
    ok: false,
    text: `${"x".repeat(100)}\n[cut: 500 characters in all]`,
    // so that it can be masked before it is cut
    whole: { text: "x".repeat(500), most: 100 },
  });
});

Deno.test("openTools: says that nothing found may be nothing allowed", async () => {
  const { opened } = open([tool()], {
    reads: { resources: ["data:*"] },
    runModel: () => Promise.resolve({ ok: true, resources: [] }),
  });
  const { tools } = await opened;
  for (
    const reply of [
      await tools.call("look", { host: "a" }),
      await tools.call("data_query", {}),
    ]
  ) assertStringIncludes(reply.text, "may not be allowed to see everything");
  for (
    const text of [
      '{"data":{"results":[{"name":"a","tags":[]}],"total":1}}',
      '{"data":{"results":[],"projected":{"values":[1]},"total":1}}',
      '{"data":{"name":"a","tags":[]}}',
      "not JSON",
    ]
  ) {
    const found = await open([], {
      reads: { resources: ["data:*"] },
      callTool: () => Promise.resolve({ ok: true, text }),
    }).opened;
    assertEquals((await found.tools.call("data_query", {})).text, text);
  }
});

Deno.test("openTools: offers swamp's read tools only when asked to, and few unless told", async () => {
  const names = async (reads?: unknown) =>
    (await open([], { reads }).opened).tools.definitions.map(({ name }) =>
      name
    );
  assertEquals(await names(), []);
  assertEquals(await names({ resources: ["data:*"] }), ["data_query"]);
  assertEquals(await names({ resources: ["data:*"], tools: "all" }), [
    "data_query",
    "access_can_i",
  ]);
});

Deno.test("openTools: leaves out a tool the asker can't see, and says only how many", async () => {
  const { opened } = open([tool(), tool({ name: "other" })], {
    hidden: ["web.look_up"],
  });
  const { tools, missing } = await opened;
  assertEquals([tools.definitions, missing], [[], 2]);
  assertEquals((await tools.call("look", { host: "a" })).ok, false);
});

Deno.test("openTools: a tool that is set up wrong stops the question", async (t) => {
  const cases: [string, Record<string, unknown>, FakeMethod, string][] = [
    ["a write", {}, { ...LOOK_UP, kind: "update" }, "not declared read"],
    ["no kind", {}, { ...LOOK_UP, kind: undefined }, "not declared read"],
    [
      "a kind guessed from its name",
      {},
      { ...LOOK_UP, kindSource: "inferred" },
      "not declared read",
    ],
    ["its guard", { guard: "((" }, LOOK_UP, "guard"],
    ["what it returns", { returns: ["gone"] }, LOOK_UP, "gone"],
    ["what it exposes", { expose: ["host", "gone"] }, LOOK_UP, "gone"],
    ["an argument it needs", { expose: ["depth"] }, LOOK_UP, "needs host"],
    [
      "an argument both fixed and exposed",
      { arguments: { host: "a" }, expose: ["host"] },
      LOOK_UP,
      "both exposes and fixes",
    ],
  ];
  for (const [name, over, method, says] of cases) {
    await t.step(name, async () => {
      const { opened, ran } = open([tool(over)], {}, { "web.look_up": method });
      await assertRejects(() => opened, Error, says);
      assertEquals(ran, []);
    });
  }
  await t.step("the name of one of swamp's own", async () => {
    await assertRejects(
      () =>
        open([tool({ name: "data_query" })], {
          reads: { resources: ["data:*"] },
        }).opened,
      Error,
      "one of swamp's own",
    );
  });
});

Deno.test("openTools: a guard that is not exactly true refuses the call", async () => {
  for (const guard of ["no", "truthy", "breaks"]) {
    const { opened, ran } = open([tool({ guard, guardMessage: "NOT THAT" })]);
    const { tools } = await opened;
    const { ok, text } = await tools.call("look", { host: "a" });
    assertEquals([ok, text], [false, "NOT THAT"]);
    assertEquals(ran, []);
  }
  const { opened, ran } = open([tool({ guard: "ok" })]);
  await (await opened).tools.call("look", { host: "a" });
  assertEquals(ran.length, 1);
});

Deno.test("openTools: refuses arguments the method does not take, and says which", async () => {
  // a schema of its own that would let any x_ name through, a fixed one too
  const loose = {
    ...LOOK_UP,
    arguments: {
      ...LOOK_UP.arguments,
      properties: { host: { type: "string" }, x_fixed: { type: "string" } },
      patternProperties: { "^x_": {} },
    },
  };
  const { opened, ran } = open(
    [tool({ arguments: { x_fixed: "SET" } })],
    {},
    { "web.look_up": loose },
  );
  const { tools } = await opened;
  for (
    const [args, says] of [
      [{ host: 5 }, "host"],
      [{}, "host"],
      [{ host: "a", x_fixed: "MINE" }, "x_fixed"],
      [{ host: "a", x_other: 1 }, "x_other"],
      ["host", "object"],
    ] as const
  ) {
    const reply = await tools.call("look", args);
    assertEquals(reply.ok, false);
    assertStringIncludes(reply.text, says);
  }
  assertEquals(ran, []);
});

Deno.test("openTools: whatever a model asks for, only what was offered runs, as the settings say", async () => {
  const OFFERED = ["look", "fixed"];
  const key = fc.oneof(
    fc.constantFrom(
      "host",
      "depth",
      "modelType",
      "name",
      "definition",
      "method",
      "__proto__",
      "constructor",
    ),
    fc.string(),
  );
  const args = fc.oneof(
    fc.array(fc.tuple(key, fc.jsonValue()), { maxLength: 5 }).map((entries) =>
      // as a model's JSON arrives, where __proto__ is a key like any other
      JSON.parse(
        `{${
          entries.map(([k, v]) => `${JSON.stringify(k)}:${JSON.stringify(v)}`)
            .join(",")
        }}`,
      )
    ),
    fc.record({ host: fc.string() }),
    fc.jsonValue(),
  );
  const name = fc.oneof(
    fc.constantFrom(
      ...OFFERED,
      "data_query",
      "access_can_i",
      "hidden",
      "constructor",
      "__proto__",
    ),
    fc.string(),
  );
  let ranSome = 0;
  await fc.assert(
    fc.asyncProperty(name, args, async (called, given) => {
      const { opened, ran, read } = open(
        [
          tool(),
          tool({ name: "fixed", arguments: { depth: 1 } }),
          tool({ name: "hidden", method: "gone" }),
        ],
        { reads: { resources: ["data:web"] } },
      );
      const { tools } = await opened;
      const before = JSON.stringify(given);
      const reply = await tools.call(called, given);
      assertEquals(typeof reply.text, "string");
      assertEquals(JSON.stringify(given), before);
      assertEquals(read, called === "data_query" ? ["data_query"] : []);
      if (!OFFERED.includes(called)) return assertEquals(ran, []);
      if (ran.length === 0) return assertEquals(reply.ok, false);
      ranSome++;
      assertEquals(ran.length, 1);
      const [{ definition, method, arguments: sent, ...rest }] = ran;
      assertEquals([definition, method, rest], ["web", "look_up", {}]);
      const names = Object.keys(sent as object);
      assert(names.every((n) => n === "host" || n === "depth"), `${names}`);
      if (called === "fixed") {
        assertEquals((sent as { depth: number }).depth, 1);
        assert(!Object.hasOwn(given as object, "depth"));
      }
    }),
    { numRuns: 2000, seed: 6545 },
  );
  assert(ranSome > 50, `${ranSome} ran`);
});

Deno.test("ceilingOf: holds what the settings name, and one behavior for each tool", () => {
  assertEquals(
    ceilingOf(settingsOf({
      tools: [tool()],
      reads: { resources: ["data:web-*", "behavior:web-*", "workflow:deploy"] },
    })),
    [
      { actions: ["read", "run"], resource: "model:web" },
      { actions: ["read"], resource: "data:web-*" },
      { actions: ["read"], resource: "behavior:web-*" },
      { actions: ["read"], resource: "workflow:deploy" },
    ],
  );
  for (
    const wrong of [
      { tools: [tool({ behavior: "web*" })] },
      { tools: [tool(), tool()] },
      { tools: [tool({ modelType: "@a/b" })] },
      { reads: { resources: ["vault:*"] } },
      { reads: { resources: ["access:*"] } },
      { limits: { cost: 5 } },
      { limits: { costUsd: 0 } },
      { headers: {} },
    ]
  ) {
    assertEquals(
      SettingsSchema.safeParse({
        model: { provider: "anthropic", id: "m", apiKey: "KEY" },
        instructions: "I",
        ...wrong,
      }).success,
      false,
      JSON.stringify(wrong),
    );
  }
});

Deno.test("SettingsSchema: the key is never sent in the clear", () => {
  const takes = (baseURL: string) => {
    const { success, data } = SettingsSchema.safeParse({
      model: { provider: "openai", id: "m", apiKey: "KEY", baseURL },
      instructions: "I",
    });
    return success && settingsProblems(data).length === 0;
  };
  for (
    const [address, taken] of [
      ["https://eu.api.openai.com/v1", true],
      ["http://127.0.0.1:8080/v1", true],
      ["http://localhost/v1", true],
      ["http://example.com/v1", false],
      ["http://127.0.0.1.example.com/v1", false],
      ["https://user:word@example.com", false],
      ["file:///etc/passwd", false],
      ["not an address", false],
    ] as const
  ) assertEquals(takes(address), taken, address);
});

Deno.test("openTools: gives the whole of a result, unless swamp had cut it", async () => {
  const read = async (truncated?: boolean, text = "PART", ok = true) => {
    const { tools } = await open([], {
      reads: { resources: ["data:*"] },
      callTool: () => Promise.resolve({ ok, text, truncated }),
    }).opened;
    return (await tools.call("data_query", {})).whole;
  };
  assertEquals(await read(false), { text: "PART", most: 4 });
  // a secret can have been cut in two
  assertEquals(await read(true), undefined);
  // an error that long can have been cut too, and swamp doesn't say so
  assertEquals(await read(false, "x".repeat(515), false), undefined);
  assertEquals((await read(false, "BAD", false))?.text, "BAD");
  assertEquals((await read(false, "x".repeat(515)))?.text.length, 515);
  // it did not say
  assertEquals(await read(), undefined);
});
