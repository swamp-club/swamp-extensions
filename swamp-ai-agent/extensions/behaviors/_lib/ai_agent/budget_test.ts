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

import { assert, assertEquals, assertThrows } from "jsr:@std/assert@1.0.19";
import fc from "npm:fast-check@3.23.2";
import type { Free, ModelPrice, ModelPricing } from "./pricing.ts";
import {
  costMicros,
  microsOf,
  type QuestionLimits,
  RunBudget,
  type TokenUsage,
} from "./budget.ts";

const START = new Date("2026-12-27T10:00:00.000Z");
const PRICE: ModelPrice = {
  input: 3,
  output: 15,
  cacheRead: 0.3,
  cacheWrite: 3.75,
};
const LIMITS: QuestionLimits = {
  costUsd: 0.1,
  seconds: 60,
  modelCalls: 20,
  toolCalls: 2,
};
const CALL = {
  inputTokenBound: 1000,
  maxOutputTokens: 1000,
  minOutputTokens: 10,
};

const NOTHING: TokenUsage = {
  inputTokens: 0,
  outputTokens: 0,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
};

const budget = (
  overrides: Partial<QuestionLimits> = {},
  price: ModelPricing | Free = PRICE,
) => new RunBudget({ ...LIMITS, ...overrides }, price, START);

Deno.test("RunBudget: never spends past its cost limit, lost and unreadable replies included", () => {
  const rate = fc.double({ min: 0, max: 100, noNaN: true });
  fc.assert(
    fc.property(
      fc.record({
        input: rate,
        output: fc.double({ min: 0.01, max: 100, noNaN: true }),
        cacheRead: rate,
        cacheWrite: rate,
      }),
      fc.integer({ min: 1, max: 5_000_000 }),
      fc.array(
        fc.record({
          bound: fc.integer({ min: 0, max: 200_000 }),
          output: fc.integer({ min: 10, max: 64_000 }),
          // how the bound was really used, or a reply that never came
          used: fc.option(
            fc.tuple(fc.nat(100), fc.nat(100), fc.nat(100), fc.nat(100)),
          ),
          broken: fc.boolean(),
        }),
        { maxLength: 40 },
      ),
      (price, limitMicros, calls) => {
        const costUsd = limitMicros / 1_000_000;
        const run = budget({ costUsd, modelCalls: 200 }, price);
        for (const { bound, output, used, broken } of calls) {
          const before = run.spentMicros;
          const admitted = run.admitModelCall({
            inputTokenBound: bound,
            maxOutputTokens: output,
            minOutputTokens: 10,
          }, START);
          if (!admitted.ok) {
            assertEquals(admitted.limit, "cost");
            continue;
          }
          const { maxOutputTokens, worstCase } = admitted.value;
          assert(maxOutputTokens <= output);
          const share = (percent: number, of: number) =>
            Math.floor(of * percent / 100);
          let usage;
          if (used !== null) {
            const fresh = share(used[0], bound);
            const read = share(used[1], bound - fresh);
            usage = {
              inputTokens: broken ? -1 : fresh,
              cacheReadTokens: read,
              cacheWriteTokens: share(used[2], bound - fresh - read),
              outputTokens: share(used[3], maxOutputTokens),
            };
          }
          const settled = run.settleModelCall(usage);
          assertEquals(settled.estimated, usage === undefined || broken);
          if (settled.estimated) assertEquals(settled.spend, worstCase);
          assertEquals(run.spentMicros, before + settled.spend.costMicros);
          assert(run.spentMicros <= limitMicros, `${run.spentMicros}`);
        }
      },
    ),
    { numRuns: 500 },
  );
});

Deno.test("RunBudget: shortens the last answer to what is left, and refuses one too short", () => {
  // 3,750 for the input leaves 6,250 of 10,000, which buys 416 output tokens
  const admitted = budget({ costUsd: 0.01 }).admitModelCall(CALL, START);
  assert(admitted.ok);
  assertEquals(admitted.value.maxOutputTokens, 416);
  assertEquals(
    budget({ costUsd: 0.01 }).admitModelCall(
      { ...CALL, minOutputTokens: 417 },
      START,
    ),
    { ok: false, limit: "cost" },
  );
});

Deno.test("RunBudget: stops at its model calls, its time and its tool calls", () => {
  const turns = budget({ modelCalls: 1 });
  assert(turns.admitModelCall(CALL, START).ok);
  assertThrows(() => turns.admitModelCall(CALL, START), Error, "under way");
  turns.settleModelCall(undefined);
  assertThrows(() => turns.settleModelCall(undefined), Error, "No model call");
  assertEquals(turns.admitModelCall(CALL, START), {
    ok: false,
    limit: "model_calls",
  });

  const end = new Date(START.getTime() + 60_000);
  assertEquals(budget().remainingMs(new Date(end.getTime() - 1)), 1);
  assertEquals(budget().admitModelCall(CALL, end), {
    ok: false,
    limit: "seconds",
  });
  assertEquals(budget().admitToolCall(end), { ok: false, limit: "seconds" });

  const tools = budget();
  assert(tools.admitToolCall(START).ok && tools.admitToolCall(START).ok);
  assertEquals(tools.admitToolCall(START), { ok: false, limit: "tool_calls" });
});

Deno.test("costMicros: prices each kind of token, rounding up", () => {
  assertEquals(
    costMicros({
      inputTokens: 1_000_000,
      outputTokens: 100,
      cacheReadTokens: 1,
      cacheWriteTokens: 0,
    }, PRICE),
    3_000_000 + 1500 + 1,
  );
  assertEquals(microsOf(0.1 + 0.2), 300_000);
});

Deno.test("RunBudget: a price that is multiplied can't round a call past the limit", () => {
  const at = new Date("2027-01-01T00:00:00Z");
  const limits = {
    seconds: 60,
    modelCalls: 9,
    toolCalls: 9,
    toolResultBytes: 1024,
  };
  const pricing = {
    input: 0,
    output: 0.5,
    cacheRead: 0,
    cacheWrite: 0,
    regions: { us: 1.1 },
  };
  for (let micros = 1000; micros < 3000; micros++) {
    const budget = new RunBudget(
      { ...limits, costUsd: micros / 1_000_000 },
      pricing,
      at,
    );
    const call = budget.admitModelCall({
      inputTokenBound: 0,
      maxOutputTokens: 100_000,
      minOutputTokens: 1,
    }, at);
    assert(call.ok && call.value.worstCase.costMicros <= micros);
  }
});

Deno.test("costMicros: a prompt past the threshold costs the higher price for every token", () => {
  const base = { input: 1, output: 5, cacheRead: 0.1, cacheWrite: 1 };
  const pricing = {
    ...base,
    longPrompt: {
      overInputTokens: 100,
      input: 5,
      output: 25,
      cacheRead: 0.5,
      cacheWrite: 5,
    },
  };
  const usage = { inputTokens: 40, cacheReadTokens: 40, cacheWriteTokens: 20 };
  assertEquals(costMicros({ ...usage, outputTokens: 10 }, pricing), 114);
  // one more token read from the cache, and everything costs five times as much
  assertEquals(
    costMicros({ ...usage, cacheReadTokens: 41, outputTokens: 10 }, pricing),
    571,
  );
});

Deno.test("RunBudget: holds the dearest region's price and charges the one named", () => {
  const pricing = {
    input: 1,
    output: 1,
    cacheRead: 1,
    cacheWrite: 1,
    regions: { us: 1.1, jp: 1.5 },
  };
  const usage = {
    inputTokens: 1000,
    outputTokens: 0,
    cacheReadTokens: 0,
    cacheWriteTokens: 0,
  };
  assertEquals(
    [undefined, "us", "jp", "elsewhere", "constructor"].map((region) =>
      costMicros({ ...usage, region }, pricing)
    ),
    [1000, 1100, 1500, 1500, 1500],
  );
  const call = {
    inputTokenBound: 1000,
    maxOutputTokens: 1,
    minOutputTokens: 1,
  };
  // 1001 tokens at one and a half times the price
  const admits = (costUsd: number) =>
    budget({ costUsd }, pricing).admitModelCall(call, START).ok;
  assertEquals([admits(0.001501), admits(0.001502)], [false, true]);
});

Deno.test("RunBudget: a regional call counts at its most when no region has a price", () => {
  const run = budget({}, PRICE);
  assert(run.admitModelCall(CALL, START).ok);
  const usage = {
    inputTokens: 1,
    outputTokens: 1,
    cacheReadTokens: 0,
    cacheWriteTokens: 0,
  };
  const usual = run.settleModelCall(usage);
  assertEquals(usual.estimated, false);
  const admitted = run.admitModelCall(CALL, START);
  assert(admitted.ok);
  assertEquals(run.settleModelCall({ ...usage, region: "eu" }), {
    spend: admitted.value.worstCase,
    estimated: true,
  });
});

Deno.test("RunBudget: a regional reply that uses the whole hold never costs more than was held", () => {
  const rate = fc.double({ min: 0.01, max: 100, noNaN: true });
  const factor = fc.double({ min: 1, max: 3, noNaN: true });
  fc.assert(
    fc.property(
      fc.record({
        input: rate,
        output: rate,
        cacheRead: rate,
        cacheWrite: rate,
      }),
      fc.record({ us: factor, eu: factor }),
      fc.constantFrom("us" as const, "eu" as const, "elsewhere" as const),
      fc.constantFrom("inputTokens", "cacheReadTokens", "cacheWriteTokens"),
      fc.integer({ min: 1, max: 100_000 }),
      (price, regions, region, kind, inputTokenBound) => {
        const pricing = { ...price, regions };
        const run = budget({ costUsd: 1000 }, pricing);
        const held = run.admitModelCall(
          { inputTokenBound, maxOutputTokens: 5000, minOutputTokens: 1 },
          START,
        );
        assert(held.ok);
        const usage = {
          inputTokens: 0,
          cacheReadTokens: 0,
          cacheWriteTokens: 0,
          [kind]: inputTokenBound,
          outputTokens: held.value.maxOutputTokens,
          region,
        };
        const { spend, estimated } = run.settleModelCall(usage);
        assertEquals(estimated, false);
        assertEquals(spend.costMicros, costMicros(usage, pricing));
        assert(spend.costMicros <= held.value.worstCase.costMicros);
        const { region: _, ...usual } = usage;
        const times = region === "elsewhere"
          ? Math.max(regions.us, regions.eu)
          : regions[region];
        assert(spend.costMicros >= costMicros(usual, price) * times - times);
      },
    ),
    { numRuns: 1000 },
  );
});

Deno.test("RunBudget: a long prompt that costs less does not shrink what is held", () => {
  const price = (rate: number) => ({
    input: rate,
    output: rate,
    cacheRead: rate,
    cacheWrite: rate,
  });
  const pricing = {
    ...price(10),
    longPrompt: { ...price(2), overInputTokens: 200 },
  };
  const run = budget({}, pricing);
  // the bound is past the step, but the real prompt was not
  const held = run.admitModelCall(
    { inputTokenBound: 210, maxOutputTokens: 100, minOutputTokens: 1 },
    START,
  );
  assert(held.ok);
  assertEquals(held.value.worstCase.costMicros, 3100);
  const { spend } = run.settleModelCall({
    inputTokens: 200,
    outputTokens: 100,
    cacheReadTokens: 0,
    cacheWriteTokens: 0,
  });
  assertEquals(spend.costMicros, 3000);
});

Deno.test("RunBudget: a free model costs nothing, however little is left", () => {
  for (const costUsd of [0, 0.0000001, 0.5]) {
    const run = budget({ costUsd, modelCalls: 3 }, "free");
    for (const usage of [NOTHING, undefined, { ...NOTHING, outputTokens: 9 }]) {
      const held = run.admitModelCall(CALL, START);
      assert(held.ok);
      assertEquals(held.value.maxOutputTokens, CALL.maxOutputTokens);
      assertEquals(held.value.worstCase.costMicros, 0);
      const { spend, overHeldMicros } = run.settleModelCall(usage);
      assertEquals([spend.costMicros, overHeldMicros], [0, undefined]);
    }
    assertEquals(run.spentMicros, 0);
    // the other limits hold as ever
    assertEquals(run.admitModelCall(CALL, START), {
      ok: false,
      limit: "model_calls",
    });
  }
});

Deno.test("RunBudget: of our count and what the provider says it charged, the higher counts", () => {
  const pricing = { input: 1, output: 1, cacheRead: 1, cacheWrite: 3 };
  const usage = { ...NOTHING, inputTokens: 100, outputTokens: 50 };
  const settled = (
    given: TokenUsage | undefined,
    reported?: number,
  ) => {
    const run = budget({ costUsd: 1 }, pricing);
    assert(run.admitModelCall(CALL, START).ok);
    const { spend, ...rest } = run.settleModelCall(given, reported);
    assertEquals(run.spentMicros, spend.costMicros);
    return { cost: spend.costMicros, ...rest };
  };
  const held = 1000 * 3 + 1000;
  assertEquals(settled(usage), { cost: 150, estimated: false });
  assertEquals(settled(usage, 149.5), { cost: 150, estimated: false });
  assertEquals(settled(usage, 150.5), { cost: 151, estimated: false });
  assertEquals(settled(undefined, 10), { cost: held, estimated: true });
  assertEquals(settled(undefined, held + 1), {
    cost: held + 1,
    estimated: true,
    overHeldMicros: held,
  });
  // all of the input may have been written to the cache
  assertEquals(
    settled({ ...usage, cacheWritesUnstated: true }),
    { cost: 350, estimated: false },
  );
});
