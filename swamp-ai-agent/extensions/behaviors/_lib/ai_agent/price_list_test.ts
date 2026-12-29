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
import { cheaperAnywhere, dearerOf, type ModelPricing } from "./pricing.ts";
import {
  FRESH_FOR_MS,
  type ListedModel,
  PriceList,
  priceListAge,
  USABLE_FOR_MS,
} from "./price_list.ts";
import { costMicros, type TokenUsage } from "./budget.ts";

const HOUR = 60 * 60 * 1000;
const NOON = new Date("2026-12-27T12:00:00.000Z");
const later = (ms: number) => new Date(NOON.getTime() + ms);

const rate = fc.integer({ min: 1, max: 100_000 }).map((n) => n / 1000);
const price = fc.record({
  input: rate,
  output: rate,
  cacheRead: rate,
  cacheWrite: rate,
});
const pricing: fc.Arbitrary<ModelPricing> = fc.tuple(
  price,
  fc.option(fc.tuple(price, fc.integer({ min: 0, max: 400 }))),
  fc.option(fc.dictionary(
    fc.constantFrom("us", "eu", "jp"),
    fc.constantFrom(1, 1.1, 1.25),
  )),
).map(([base, long, regions]) => ({
  ...base,
  ...(long === null
    ? {}
    : { longPrompt: { ...long[0], overInputTokens: long[1] } }),
  ...(regions === null ? {} : { regions }),
}));
const tokens = fc.integer({ min: 0, max: 300 });
const usage: fc.Arbitrary<TokenUsage> = fc.record({
  inputTokens: tokens,
  outputTokens: tokens,
  cacheReadTokens: tokens,
  cacheWriteTokens: tokens,
}).chain((usage) =>
  fc.constantFrom(undefined, "us", "eu", "jp", "nowhere").map((region) => ({
    ...usage,
    ...(region === undefined ? {} : { region }),
  }))
);

const listing = (pricing: ModelPricing) =>
  new Map<string, ListedModel>([["m", { pricing, maxOutputTokens: 1000 }]]);

function pricingOf(list: PriceList, ageMs: number, now: Date): ModelPricing {
  const priced = list.priceOf("m", ageMs, now);
  assert(priced.ok);
  return priced.terms.pricing;
}

Deno.test("dearerOf: no call costs less than by either price", () => {
  fc.assert(
    fc.property(pricing, pricing, usage, (a, b, used) => {
      const cost = costMicros(used, dearerOf(a, b));
      assert(cost >= costMicros(used, a) && cost >= costMicros(used, b));
    }),
    { numRuns: 2000 },
  );
});

Deno.test("cheaperAnywhere: a price that is not cheaper costs no less for any call", () => {
  fc.assert(
    fc.property(pricing, pricing, usage, (a, b, used) => {
      const top = dearerOf(a, b);
      assert(!cheaperAnywhere(top, a) && !cheaperAnywhere(top, b));
      if (!cheaperAnywhere(a, b)) {
        assert(costMicros(used, a) >= costMicros(used, b));
      }
    }),
    { numRuns: 5000 },
  );
});

Deno.test("PriceList: a stale copy never prices a call below what it did when fresh", () => {
  fc.assert(
    fc.property(
      fc.array(fc.record({ pricing, after: fc.integer({ min: 0, max: 30 }) }), {
        minLength: 1,
        maxLength: 4,
      }),
      usage,
      fc.integer({ min: 0, max: FRESH_FOR_MS }),
      fc.integer({ min: FRESH_FOR_MS + 1, max: USABLE_FOR_MS }),
      (reads, used, freshAge, staleAge) => {
        let list: PriceList | undefined;
        let at = 0;
        for (const { pricing, after } of reads) {
          at += after * HOUR;
          list = PriceList.read(listing(pricing), list, later(at));
        }
        const cost = (age: number) =>
          costMicros(used, pricingOf(list!, age, later(at + age)));
        assert(cost(staleAge) >= cost(freshAge));
        // and it is raised by half, except for rounding
        const listed = costMicros(used, reads[reads.length - 1].pricing);
        assert(cost(staleAge) >= Math.floor(listed * 1.5) - 1);
      },
    ),
    { numRuns: 2000 },
  );
});

Deno.test("PriceList: its age counts from the exact millisecond", () => {
  const ages: [number, string][] = [
    [0, "fresh"],
    [24 * HOUR, "fresh"],
    [24 * HOUR + 1, "stale"],
    [72 * HOUR, "stale"],
    [72 * HOUR + 1, "expired"],
    [Infinity, "expired"],
    [NaN, "expired"],
  ];
  for (const [ms, age] of ages) assertEquals(priceListAge(ms), age, `${ms}`);
});

const flat = (input: number): ModelPricing => ({
  input,
  output: 5,
  cacheRead: 0.1,
  cacheWrite: 1.25,
});

Deno.test("PriceList: a drop waits a day, and a rise counts at once", () => {
  const inputAt = (list: PriceList, hours: number) =>
    pricingOf(list, 0, later(hours * HOUR)).input;
  const first = PriceList.read(listing(flat(10)), undefined, NOON);
  const dropped = PriceList.read(listing(flat(2)), first, later(5 * HOUR));
  assertEquals(inputAt(first, 5), 10);
  assertEquals(inputAt(dropped, 5), 10);
  // read again each hour, which must not start the day over
  let list = dropped;
  for (let hour = 6; hour < 29; hour++) {
    list = PriceList.read(listing(flat(2)), list, later(hour * HOUR));
    assertEquals(inputAt(list, hour), 10, `hour ${hour}`);
  }
  assertEquals(pricingOf(list, 0, later(29 * HOUR - 1)).input, 10);
  assertEquals(inputAt(list, 29), 2);
  const risen = PriceList.read(listing(flat(30)), list, later(6 * HOUR));
  assertEquals(inputAt(risen, 6), 30);
});

Deno.test("PriceList: a model that leaves the list and comes back cheaper waits a day too", () => {
  const first = PriceList.read(listing(flat(10)), undefined, NOON);
  const gone = PriceList.read(new Map(), first, later(HOUR));
  assertEquals(gone.priceOf("m", 0, later(HOUR)), {
    ok: false,
    problem: "not_listed",
  });
  const back = PriceList.read(listing(flat(2)), gone, later(2 * HOUR));
  assertEquals(pricingOf(back, 0, later(2 * HOUR)).input, 10);
  // nothing is kept for a model that stays away
  const forgotten = PriceList.read(new Map(), gone, later(26 * HOUR));
  assertEquals(forgotten.toRecord().models, {});
});

Deno.test("PriceList: comes back from its record as it was", () => {
  const list = PriceList.read(
    listing(flat(2)),
    PriceList.read(listing(flat(10)), undefined, NOON),
    later(HOUR),
  );
  const kept = PriceList.fromRecord(
    JSON.parse(JSON.stringify(list.toRecord())),
  );
  assertEquals(kept.toRecord(), list.toRecord());
  // names every object has are not models
  assertEquals(kept.priceOf("constructor", 0, NOON).ok, false);
});

Deno.test("PriceList: holds no price a budget can't be kept by", () => {
  const good = PriceList.read(listing(flat(1)), undefined, NOON).toRecord();
  for (
    const bad of [
      { output: 0 },
      { input: NaN },
      { cacheRead: Infinity },
      { cacheWrite: -1 },
      { regions: { eu: 0.5 } },
      { longPrompt: { ...flat(0), overInputTokens: 10 } },
    ]
  ) {
    const pricing = { ...flat(1), ...bad };
    assertThrows(() => PriceList.read(listing(pricing), undefined, NOON));
    assertThrows(() =>
      PriceList.fromRecord({
        ...good,
        models: { m: { listed: { pricing, maxOutputTokens: 1 }, held: [] } },
      })
    );
  }
});
