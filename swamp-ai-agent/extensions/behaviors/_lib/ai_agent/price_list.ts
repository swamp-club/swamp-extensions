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
import type { ModelTerms } from "./provider.ts";
import {
  cheaperAnywhere,
  dearerOf,
  type ModelPricing,
  ModelPricingSchema,
  raised,
} from "./pricing.ts";

const HOUR_MS = 60 * 60 * 1000;
export const REFETCH_AFTER_MS = HOUR_MS;
export const FRESH_FOR_MS = 24 * HOUR_MS;
export const USABLE_FOR_MS = 3 * 24 * HOUR_MS;
/** room for a price to go back up when a promotion ends */
export const STALE_FACTOR = 1.5;
/** a mistake in the list must not loosen a spending cap at once */
const DROP_WAITS_MS = 24 * HOUR_MS;

export type PriceListAge = "fresh" | "stale" | "expired";

/** an age that is not known is expired */
export function priceListAge(ageMs: number): PriceListAge {
  if (ageMs <= FRESH_FOR_MS) return "fresh";
  return ageMs <= USABLE_FOR_MS ? "stale" : "expired";
}

const ProblemSchema = z.enum([
  "not_listed",
  "no_price",
  "unknown_format",
  "varies",
  "no_tools",
  "variant",
  "ambiguous",
]);

/** why a model on the list can't be used */
export type PriceProblem = z.infer<typeof ProblemSchema>;

/** the list never says that a model is free */
export interface ListedTerms extends ModelTerms {
  readonly pricing: ModelPricing;
}

export type ListedModel = ListedTerms | { readonly problem: PriceProblem };

const EntrySchema = z.object({
  listed: z.union([
    z.object({
      pricing: ModelPricingSchema,
      maxOutputTokens: z.number().int().positive(),
    }),
    z.object({ problem: ProblemSchema }),
  ]),
  // dearer prices, each held for a while after the list drops it
  held: z.array(z.object({
    pricing: ModelPricingSchema,
    until: z.string().datetime(),
  })),
});

type Entry = z.infer<typeof EntrySchema>;

export const PriceListRecordSchema = z.object({
  formatVersion: z.literal(1),
  fetchedAt: z.string().datetime(),
  models: z.record(z.string(), EntrySchema),
});

export type PriceListRecord = z.infer<typeof PriceListRecordSchema>;

export type PricedModel =
  | {
    readonly ok: true;
    readonly terms: ListedTerms;
    readonly fetchedAt: Date;
    readonly ageMs: number;
    /** the prices were raised, since the list could not be read for a day */
    readonly stale: boolean;
    /** the copy before could not be read, so a price that just fell counts */
    readonly replacedUnreadable?: true;
  }
  | { readonly ok: false; readonly problem: PriceProblem | "expired" };

/** where the prices of runs come from */
export interface ModelPrices {
  termsFor(priceId: string): Promise<PricedModel>;
}

/** one copy of the public price list, and the dearer prices still held */
export class PriceList {
  readonly #record: PriceListRecord;

  private constructor(record: PriceListRecord) {
    this.#record = record;
  }

  static fromRecord(value: unknown): PriceList {
    return new PriceList(PriceListRecordSchema.parse(value));
  }

  /** the list as just read; a price that fell waits a day before it counts */
  static read(
    listed: ReadonlyMap<string, ListedModel>,
    previous: PriceList | undefined,
    at: Date,
  ): PriceList {
    const until = new Date(at.getTime() + DROP_WAITS_MS).toISOString();
    const before = previous === undefined ? {} : previous.#record.models;
    const models: Record<string, Entry> = {};
    for (const id of new Set([...listed.keys(), ...Object.keys(before)])) {
      const now = listed.get(id) ?? { problem: "not_listed" as const };
      const entry = Object.hasOwn(before, id) ? before[id] : undefined;
      const held = (entry?.held ?? []).filter((price) =>
        Date.parse(price.until) > at.getTime()
      );
      if (
        entry !== undefined && "pricing" in entry.listed &&
        (!("pricing" in now) ||
          cheaperAnywhere(now.pricing, entry.listed.pricing))
      ) held.push({ pricing: entry.listed.pricing, until });
      if (listed.has(id) || held.length > 0) models[id] = { listed: now, held };
    }
    return PriceList.fromRecord({
      formatVersion: 1,
      fetchedAt: at.toISOString(),
      models,
    });
  }

  get fetchedAt(): Date {
    return new Date(this.#record.fetchedAt);
  }

  toRecord(): PriceListRecord {
    return structuredClone(this.#record);
  }

  /** what a run that starts now pays; its age is measured by whoever keeps it */
  priceOf(id: string, ageMs: number, now: Date): PricedModel {
    const age = priceListAge(ageMs);
    if (age === "expired") return { ok: false, problem: "expired" };
    const entry = Object.hasOwn(this.#record.models, id)
      ? this.#record.models[id]
      : undefined;
    if (entry === undefined) return { ok: false, problem: "not_listed" };
    const { listed, held } = entry;
    if ("problem" in listed) return { ok: false, problem: listed.problem };
    const stale = age === "stale";
    const dearest = held
      // no newer list has confirmed a drop once the copy is stale
      .filter(({ until }) => stale || Date.parse(until) > now.getTime())
      .reduce<ModelPricing>(
        (price, { pricing }) => dearerOf(price, pricing),
        listed.pricing,
      );
    return {
      ok: true,
      terms: {
        pricing: stale ? raised(dearest, STALE_FACTOR) : dearest,
        maxOutputTokens: listed.maxOutputTokens,
      },
      fetchedAt: this.fetchedAt,
      ageMs: Math.max(0, ageMs),
      stale,
    };
  }
}
