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

import { z } from "npm:zod@4.6.7";

const rate = z.number().finite().positive();

const ModelPriceSchema = z.object({
  input: rate,
  output: rate,
  cacheRead: rate,
  cacheWrite: rate,
});

/** US dollars per million tokens, which is also millionths of a dollar per token */
export type ModelPrice = Readonly<z.infer<typeof ModelPriceSchema>>;

export const ModelPricingSchema = ModelPriceSchema.extend({
  // what every token of a call costs once its prompt is longer than this
  longPrompt: ModelPriceSchema.extend({
    overInputTokens: z.number().int().min(0),
  }).optional(),
  // what a call kept in a region is multiplied by
  regions: z.record(z.string(), z.number().finite().min(1)).optional(),
});

export interface ModelPricing extends ModelPrice {
  readonly longPrompt?: ModelPrice & { readonly overInputTokens: number };
  readonly regions?: Readonly<Record<string, number>>;
}

/** a model that costs nothing; never a price of zero, which can't be divided by */
export type Free = "free";

const RATES = ["input", "output", "cacheRead", "cacheWrite"] as const;

export function priceFor(
  pricing: ModelPricing,
  promptTokens: number,
): ModelPrice {
  const { longPrompt } = pricing;
  return longPrompt !== undefined && promptTokens > longPrompt.overInputTokens
    ? longPrompt
    : pricing;
}

/** the most any prompt up to this long pays: a real one may fall short of its bound */
export function dearestUpTo(
  pricing: ModelPricing,
  promptTokens: number,
): ModelPrice {
  const longest = priceFor(pricing, promptTokens);
  return eachRate((rate) => Math.max(pricing[rate], longest[rate]));
}

/** the most any region multiplies the price by */
export function maxFactorOf({ regions = {} }: ModelPricing): number {
  return Object.values(regions).reduce((a, b) => Math.max(a, b), 1);
}

/** no region listed says nothing of what a regional call costs */
export function hasRegionalPrice(pricing: ModelPricing | Free): boolean {
  return pricing !== "free" && Object.keys(pricing.regions ?? {}).length > 0;
}

/** a region without a price of its own counts as the dearest */
export function factorIn(pricing: ModelPricing, region?: string): number {
  if (region === undefined) return 1;
  const { regions = {} } = pricing;
  return Object.hasOwn(regions, region)
    ? regions[region]
    : maxFactorOf(pricing);
}

function eachRate(of: (rate: typeof RATES[number]) => number): ModelPrice {
  return {
    input: of("input"),
    output: of("output"),
    cacheRead: of("cacheRead"),
    cacheWrite: of("cacheWrite"),
  };
}

/** no call costs less by this than by either of the two */
export function dearerOf(a: ModelPricing, b: ModelPricing): ModelPricing {
  const limits = [a, b].flatMap(({ longPrompt }) =>
    longPrompt === undefined ? [] : [longPrompt.overInputTokens]
  );
  const named = new Set(
    [a, b].flatMap(({ regions = {} }) => Object.keys(regions)),
  );
  return {
    ...eachRate((rate) => Math.max(a[rate], b[rate])),
    ...(limits.length === 0 ? {} : {
      longPrompt: {
        overInputTokens: limits.reduce((x, y) => Math.min(x, y)),
        ...eachRate((rate) =>
          Math.max(
            a[rate],
            b[rate],
            a.longPrompt?.[rate] ?? 0,
            b.longPrompt?.[rate] ?? 0,
          )
        ),
      },
    }),
    ...(named.size === 0 ? {} : {
      regions: Object.fromEntries(
        [...named].map((region) => [
          region,
          Math.max(factorIn(a, region), factorIn(b, region)),
        ]),
      ),
    }),
  };
}

/** whether some call would cost less by `a` than by `b` */
export function cheaperAnywhere(a: ModelPricing, b: ModelPricing): boolean {
  const prompts = [0].concat(
    [a, b].flatMap(({ longPrompt }) =>
      longPrompt === undefined ? [] : [longPrompt.overInputTokens + 1]
    ),
  );
  return prompts.some((tokens) =>
    RATES.some((rate) => priceFor(a, tokens)[rate] < priceFor(b, tokens)[rate])
  ) || maxFactorOf(a) < maxFactorOf(b) ||
    Object.keys({ ...a.regions, ...b.regions }).some((region) =>
      factorIn(a, region) < factorIn(b, region)
    );
}

/** every price raised alike; a region's factor applies on top */
export function raised(pricing: ModelPricing, by: number): ModelPricing {
  const { longPrompt, regions } = pricing;
  return {
    ...eachRate((rate) => pricing[rate] * by),
    ...(longPrompt === undefined ? {} : {
      longPrompt: {
        overInputTokens: longPrompt.overInputTokens,
        ...eachRate((rate) => longPrompt[rate] * by),
      },
    }),
    ...(regions === undefined ? {} : { regions }),
  };
}

/** for a provider that does not say where a call was kept */
export function atDearestRegion(pricing: ModelPricing): ModelPricing {
  const { regions: _, ...usual } = raised(pricing, maxFactorOf(pricing));
  return usual;
}
