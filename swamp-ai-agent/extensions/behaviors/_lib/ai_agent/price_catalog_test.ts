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
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import { createAnthropicProvider } from "./providers/anthropic.ts";
import { createOpenAIProvider } from "./providers/openai.ts";
import {
  fetchPriceCatalog,
  listedModel,
  parsePriceCatalog,
  PRICE_CATALOG_URL,
} from "./price_catalog.ts";

// entries of the public list as it was, some of each kind
const SAVED = await Deno.readTextFile(
  new URL("./testdata/price_catalog.json", import.meta.url),
);

// the prices as the providers published them
const PUBLISHED: Record<string, [number, number, number, number]> = {
  "claude-fable-5-2": [8, 40, 0.2, 10],
  "claude-opus-5-6": [4, 20, 0.2, 5],
  "claude-opus-5-5": [4, 20, 0.2, 5],
  "claude-opus-5": [5, 25, 0.5, 6.25],
  "claude-opus-4-8": [5, 25, 0.5, 6.25],
  "claude-sonnet-5-6": [2, 10, 0.1, 2.5],
  "claude-sonnet-5-5": [2, 10, 0.1, 2.5],
  "claude-sonnet-5": [2, 10, 0.2, 2.5],
  "claude-sonnet-4-6": [3, 15, 0.3, 3.75],
  "claude-haiku-5-5": [0.1, 0.5, 0.01, 0.125],
  "claude-haiku-4-5": [1, 5, 0.1, 1.25],
  "gpt-6.3-astra": [8, 40, 0.4, 10],
  "gpt-6.2-astra": [8, 40, 0.4, 10],
  "gpt-6.2-sol": [2, 10, 0.1, 2.5],
  "gpt-6.1-sol": [2, 10, 0.1, 2.5],
  "gpt-6.1-terra": [1, 5, 0.05, 1.25],
  "gpt-6-astra": [10, 50, 1, 12.5],
  "gpt-6-sol": [2, 10, 0.2, 2.5],
  "gpt-6-luna": [0.1, 0.5, 0.01, 0.125],
  "gpt-5.6-sol": [5, 30, 0.5, 6.25],
  "gpt-5.6-terra": [2, 12, 0.2, 2.5],
  "gpt-5.6-luna": [0.2, 1.2, 0.02, 0.25],
};

const ANTHROPIC = createAnthropicProvider({ apiKey: "k" });
const OPENAI = createOpenAIProvider({ apiKey: "k" });

Deno.test("listedModel: finds each model by its provider's name, at its published price", () => {
  const listed = parsePriceCatalog(JSON.parse(SAVED));
  for (const name of Object.keys(PUBLISHED)) {
    const provider = name.startsWith("gpt-") ? OPENAI : ANTHROPIC;
    const model = listedModel(listed, provider, name);
    assert("pricing" in model, name);
    const { input, output, cacheRead, cacheWrite, longPrompt, regions } =
      model.pricing;
    const [i, o, r, w] = PUBLISHED[name];
    assertEquals([input, output, cacheRead, cacheWrite], [i, o, r, w], name);
    assertEquals(regions?.us, 1.1, name);
    assertEquals(
      model.maxOutputTokens,
      name === "claude-haiku-4-5" ? 64_000 : 128_000,
    );
    if (name.startsWith("gpt-")) {
      assert(longPrompt !== undefined);
      // the list is one token lower for GPT-5.6 than OpenAI's page
      assertEquals(
        longPrompt.overInputTokens,
        name.startsWith("gpt-5.6") ? 271_999 : 272_000,
      );
      const { overInputTokens: _, ...long } = longPrompt;
      for (
        const [rate, cost] of Object.entries({
          input: i * 2,
          output: o * 1.5,
          cacheRead: r * 2,
          cacheWrite: w * 2,
        })
      ) {
        const listedCost = long[rate as keyof typeof long];
        assert(Math.abs(listedCost - cost) < 1e-9, `${name} long ${rate}`);
      }
    } else {
      assertEquals(
        longPrompt?.overInputTokens,
        name === "claude-haiku-5-5" ? 100_000 : undefined,
      );
    }
  }
  assertEquals(listed.get("alibaba/qwen-3-32b"), { problem: "varies" });
  assertEquals(listed.get("openai/tts-1"), { problem: "no_tools" });
});

Deno.test("listedModel: refuses a model by a rule, never by a name it knows", () => {
  const entry = (id: string, over: Record<string, unknown> = {}) => ({
    id,
    type: "language",
    tags: ["tool-use"],
    max_tokens: 1000,
    pricing: GOOD,
    ...over,
  });
  const listed = parsePriceCatalog({
    data: [
      null,
      { id: 7 },
      entry("anthropic/claude-new-9.1"),
      entry("anthropic/claude-new-9.1-fast"),
      entry("anthropic/claude-new-9.1-batch"),
      entry("anthropic/claude-only-fast"),
      entry("anthropic/claude-twice-1.0"),
      entry("anthropic/claude-twice-1-0"),
      entry("anthropic/claude-mute", { tags: ["vision"] }),
      entry("anthropic/claude-untagged", { tags: undefined }),
      entry("anthropic/claude-voice", { type: "speech" }),
      entry("openai/gpt-new"),
      entry("anthropic/claude-again"),
      entry("anthropic/claude-again"),
      { id: "anthropic/claude-bare", type: "language", tags: ["tool-use"] },
    ],
  });
  const problemOf = (model: string) => {
    const found = listedModel(listed, ANTHROPIC, model);
    return "problem" in found ? found.problem : undefined;
  };
  for (
    const [model, problem] of [
      ["claude-new-9-1", undefined],
      ["claude-new-9.1", "not_listed"],
      ["claude-new-9-1-20270101", "not_listed"],
      ["claude-new-9-1-fast", "variant"],
      ["claude-new-9-1-batch", "variant"],
      ["claude-only-fast", undefined],
      ["claude-twice-1-0", "ambiguous"],
      ["claude-mute", "no_tools"],
      ["claude-again", "ambiguous"],
      ["claude-bare", "no_price"],
      ["claude-untagged", "no_tools"],
      ["claude-voice", "no_tools"],
      ["gpt-new", "not_listed"],
      ["anthropic/claude-new-9-1", "not_listed"],
    ]
  ) assertEquals(problemOf(model!), problem, model);
});

const UNSTOPPED = new AbortController().signal;
const GOOD = { input: "0.000001", output: "0.000005" };
const STEP = [{ cost: "0.000001", min: 0, max: 101 }, {
  cost: "0.000002",
  min: 101,
}];

/** beside a model that is fine, since a list without one is no list */
function parsed(pricing: unknown, over: Record<string, unknown> = {}) {
  const model = { type: "language", tags: ["tool-use"], max_tokens: 1000 };
  return parsePriceCatalog({
    data: [
      { ...model, id: "a/fine", pricing: GOOD },
      { ...model, id: "a/b", pricing, ...over },
    ],
  }).get("a/b");
}

Deno.test("parsePriceCatalog: a price it can't surely read is no price", () => {
  const unusable: [string, unknown, string][] = [
    ["none at all", undefined, "no_price"],
    ["empty", {}, "no_price"],
    ["zero", { ...GOOD, input: "0" }, "no_price"],
    ["no output", { input: "0.000001" }, "no_price"],
    ["a number", { ...GOOD, input: 0.000001 }, "unknown_format"],
    ["negative", { ...GOOD, input: "-0.000001" }, "unknown_format"],
    ["words", { ...GOOD, output: "free" }, "unknown_format"],
    ["infinite", { ...GOOD, output: "1e999" }, "unknown_format"],
    ["a list", [GOOD], "unknown_format"],
    ["varies", { ...GOOD, varies_by_provider: true }, "varies"],
    ["one tier", { ...GOOD, input_tiers: [STEP[0]] }, "unknown_format"],
    [
      "three tiers",
      { ...GOOD, input_tiers: [...STEP, STEP[1]] },
      "unknown_format",
    ],
    ["a gap", {
      ...GOOD,
      input_tiers: [STEP[0], { ...STEP[1], min: 102 }],
    }, "unknown_format"],
    ["a first tier at another price", {
      ...GOOD,
      input_tiers: [{ ...STEP[0], cost: "0.0000005" }, STEP[1]],
    }, "unknown_format"],
    ["tiers that end", {
      ...GOOD,
      input_tiers: [STEP[0], { ...STEP[1], max: 500 }],
    }, "unknown_format"],
    ["steps at two lengths", {
      ...GOOD,
      input_tiers: STEP,
      output_tiers: [{ cost: GOOD.output, max: 201 }, { cost: "1", min: 201 }],
    }, "unknown_format"],
    ["a long prompt for nothing", {
      ...GOOD,
      input_tiers: [STEP[0], { ...STEP[1], cost: "0" }],
    }, "no_price"],
    ["a region with its own step", {
      ...GOOD,
      regional: { eu: { ...GOOD, input_tiers: STEP } },
    }, "unknown_format"],
    ["a region without the usual step", {
      ...GOOD,
      input_tiers: STEP,
      regional: { eu: GOOD },
    }, "unknown_format"],
    ["a region with a price the rest lacks", {
      ...GOOD,
      regional: { eu: { ...GOOD, input_cache_read: "1" } },
    }, "unknown_format"],
  ];
  for (const [name, pricing, problem] of unusable) {
    assertEquals(parsed(pricing), { problem } as never, name);
  }
  assertEquals(
    parsed(GOOD, { max_tokens: "many" }),
    { problem: "unknown_format" },
  );
});

Deno.test("parsePriceCatalog: what the list leaves out counts at the most it can cost", () => {
  const plain = { input: 1, output: 5, cacheRead: 1, cacheWrite: 2 };
  assertEquals(parsed(GOOD), { pricing: plain, maxOutputTokens: 1000 });
  assertEquals(
    parsed({ ...GOOD, input_cache_read: "0", input_cache_write: "0" }),
    { pricing: plain, maxOutputTokens: 1000 },
  );
  assertEquals(
    parsed({
      ...GOOD,
      // the first tier may leave out where it starts
      input_tiers: [{ cost: "0.000001", max: 101 }, STEP[1]],
      regional: {
        // the dearest step counts for all of the region's prices
        eu: {
          input: "0.0000011",
          output: "0.000006",
          input_tiers: [{ cost: "0.0000011", max: 101 }, {
            cost: "0.0000022",
            min: 101,
          }],
        },
      },
    }),
    {
      pricing: {
        ...plain,
        longPrompt: {
          overInputTokens: 100,
          input: 2,
          output: 5,
          cacheRead: 2,
          cacheWrite: 4,
        },
        regions: { eu: 1.2 },
      },
      maxOutputTokens: 1000,
    },
  );
});

Deno.test("parsePriceCatalog: a list without a single price is refused whole", () => {
  for (const value of [{}, { data: {} }, { data: [] }, null]) {
    assertThrows(() => parsePriceCatalog(value));
  }
  assertThrows(() =>
    parsePriceCatalog({ data: [{ id: "a/b", type: "language" }] })
  );
});

Deno.test("fetchPriceCatalog: sends nothing about this server, and refuses a bad answer", async () => {
  const answering = (response: () => Response) => {
    const sent: Request[] = [];
    const fetch: typeof globalThis.fetch = (input, init) => {
      sent.push(new Request(input, init));
      return Promise.resolve(response());
    };
    return { fetch, sent };
  };
  const { fetch, sent } = answering(() => new Response(SAVED));
  assert((await fetchPriceCatalog(UNSTOPPED, { fetch })).size > 20);
  assertEquals(sent.map(({ url, method }) => [method, url]), [
    ["GET", PRICE_CATALOG_URL],
  ]);
  assertEquals(Object.fromEntries(sent[0].headers), {
    "accept": "application/json",
    "user-agent": "swamp",
  });
  for (
    const [bad, message] of [
      [() => new Response("busy", { status: 503 }), "answered 503"],
      [() => new Response("<html>"), "not in a form"],
      [() => new Response('{"data":[{"id":7}]}'), "no price swamp can read"],
      [() => new Response(new Uint8Array(21 * 1024 * 1024)), "too long"],
    ] as const
  ) {
    await assertRejects(
      () => fetchPriceCatalog(UNSTOPPED, { fetch: answering(bad).fetch }),
      Error,
      message,
    );
  }
});

Deno.test("fetchPriceCatalog: ends when it is told to", async () => {
  const serve = new AbortController();
  const read = fetchPriceCatalog(
    serve.signal,
    {
      fetch: (_, init) =>
        new Promise((_, reject) => {
          const { signal } = init!;
          signal!.addEventListener("abort", () => reject(signal!.reason));
        }),
    },
  );
  serve.abort(new Error("stopping"));
  await assertRejects(() => read, Error, "stopping");
});
