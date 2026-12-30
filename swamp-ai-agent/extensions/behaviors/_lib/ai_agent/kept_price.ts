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
  type ListedModel,
  type PricedModel,
  PriceList,
  REFETCH_AFTER_MS,
} from "./price_list.ts";
import { fetchPriceCatalog, listedModel } from "./price_catalog.ts";
import type { ModelProvider } from "./provider.ts";

/** how far two servers' clocks may differ */
const CLOCK_SKEW_MS = 5 * 60 * 1000;

export interface KeptPriceDeps {
  readonly load: () => Promise<unknown>;
  readonly save: (record: Record<string, unknown>) => Promise<unknown>;
  readonly warn: (message: string) => void;
  readonly signal: AbortSignal;
  readonly now?: () => Date;
  /** the agent has a price without the list, so it need not be read each time */
  readonly optional?: boolean;
  readonly fetchCatalog?: (
    signal: AbortSignal,
  ) => Promise<Map<string, ListedModel>>;
}

/**
 * What a question that starts now pays for its model. The agent keeps its own
 * model's prices, so a day without the public list does not stop it
 */
export async function termsOf(
  provider: Pick<ModelProvider, "name" | "modelName" | "listPrefix">,
  model: string,
  deps: KeptPriceDeps,
): Promise<PricedModel> {
  const now = deps.now?.() ?? new Date();
  const id = `${provider.listPrefix ?? `${provider.name}/`}${model}`;
  const kept = keptList(await deps.load(), deps.warn);
  const age = kept === undefined ? Infinity : ageOf(kept, now);
  const price = kept?.priceOf(id, age, now) ??
    { ok: false as const, problem: "expired" as const };
  // one that can't be used may have been listed since
  if ((price.ok || deps.optional) && age <= REFETCH_AFTER_MS) return price;

  let list: PriceList;
  try {
    const catalog = await (deps.fetchCatalog ?? ((signal) =>
      fetchPriceCatalog(signal)))(
        deps.signal,
      );
    list = PriceList.read(
      new Map([[id, listedModel(catalog, provider, model)]]),
      kept,
      now,
    );
  } catch (error) {
    if (deps.signal.aborted) throw error;
    deps.warn(
      `The public price list could not be read${
        price.ok && price.stale
          ? ", and the kept price is over a day old, so it counts as half as much again"
          : ""
      }: ${error instanceof Error ? error.message : "unknown error"}`,
    );
    return price;
  }
  try {
    await deps.save({ ...list.toRecord() });
  } catch {
    deps.warn("The model's price could not be kept for the next question");
  }
  return list.priceOf(id, 0, now);
}

function keptList(
  record: unknown,
  warn: (message: string) => void,
): PriceList | undefined {
  if (record === null || record === undefined) return undefined;
  try {
    return PriceList.fromRecord(record);
  } catch {
    warn("The kept price can't be read, so a new one replaces it");
    return undefined;
  }
}

/** how old a copy from the future is can't be told */
function ageOf(list: PriceList, now: Date): number {
  const age = now.getTime() - list.fetchedAt.getTime();
  return age < -CLOCK_SKEW_MS ? Infinity : Math.max(0, age);
}
