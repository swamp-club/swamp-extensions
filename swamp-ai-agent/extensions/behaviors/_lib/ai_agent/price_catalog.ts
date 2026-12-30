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
import type { ModelPrice, ModelPricing } from "./pricing.ts";
import type { ListedModel, PriceProblem } from "./price_list.ts";
import type { ModelProvider } from "./provider.ts";

/** public, and needs no key */
export const PRICE_CATALOG_URL = "https://ai-gateway.vercel.sh/v1/models";

const FETCH_TIMEOUT_MS = 10_000;
const MAX_BYTES = 20 * 1024 * 1024;

const CatalogSchema = z.object({ data: z.array(z.unknown()) });

const ModelSchema = z.object({
  id: z.string().min(1).max(200),
  type: z.unknown().optional(),
  tags: z.unknown().optional(),
  // a count, not a secret
  // swamp-quality-ignore credentials-sensitive-field
  max_tokens: z.unknown().optional(),
  pricing: z.unknown().optional(),
});

/** the list's own names for a way of calling a model, which providers don't know */
const VARIANT = /^(.+)-(fast|batch)$/;

// says nothing of the answer itself, which anyone on the way could have sent
const UNREADABLE = "The price list is not in a form swamp can read";

class Unusable extends Error {
  constructor(readonly problem: PriceProblem) {
    super(problem);
  }
}

const unknownFormat = () => new Unusable("unknown_format");

type Fields = Readonly<Record<string, unknown>>;

function fieldsOf(value: unknown): Fields {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw unknownFormat();
  }
  return value as Fields;
}

/** US dollars for one token, as text, to dollars per million */
function rateOf(cost: unknown): number | undefined {
  if (cost === undefined || cost === null) return undefined;
  if (typeof cost !== "string" || !/^\d+(\.\d+)?(e-?\d+)?$/i.test(cost)) {
    throw unknownFormat();
  }
  const rate = Math.round(Number(cost) * 1e12) / 1e6;
  if (!Number.isFinite(rate)) throw unknownFormat();
  // a price of zero is one the list does not know
  return rate === 0 ? undefined : rate;
}

const FIELDS = {
  input: "input",
  output: "output",
  cacheRead: "input_cache_read",
  cacheWrite: "input_cache_write",
} as const;

type Rates = { -readonly [K in keyof ModelPrice]?: number };

interface Tiered {
  readonly base: Rates;
  readonly long?: { readonly from: number; readonly rates: Rates };
}

/** only one step up is known, at one prompt length for all four prices */
function tieredOf(pricing: Fields): Tiered {
  const base: Rates = {};
  const long: Rates = {};
  let from: number | undefined;
  for (const [rate, field] of Object.entries(FIELDS)) {
    const key = rate as keyof ModelPrice;
    base[key] = long[key] = rateOf(pricing[field]);
    const tiers = pricing[`${field}_tiers`];
    if (tiers === undefined) continue;
    if (!Array.isArray(tiers) || tiers.length !== 2) throw unknownFormat();
    const [low, high] = tiers.map(fieldsOf);
    if (
      (low.min ?? 0) !== 0 || !Number.isSafeInteger(high.min) ||
      low.max !== high.min || (high.max ?? null) !== null ||
      rateOf(low.cost) !== base[key] ||
      (from !== undefined && from !== high.min)
    ) throw unknownFormat();
    from = high.min as number;
    long[key] = rateOf(high.cost);
  }
  return from === undefined ? { base } : { base, long: { from, rates: long } };
}

function priceOf({ input, output, cacheRead, cacheWrite }: Rates): ModelPrice {
  if (input === undefined || output === undefined) {
    throw new Unusable("no_price");
  }
  return {
    input,
    output,
    // without a price of its own, the most that a provider charges for it
    cacheRead: cacheRead ?? input,
    cacheWrite: cacheWrite ?? input * 2,
  };
}

/** the largest step from a usual price to the region's */
function factorOf(usual: Tiered, region: Tiered): number {
  if (usual.long?.from !== region.long?.from) throw unknownFormat();
  let most = 1;
  for (
    const [there, here] of [
      [region.base, usual.base],
      [region.long?.rates ?? {}, usual.long?.rates ?? {}],
    ]
  ) {
    for (const rate of Object.keys(FIELDS) as (keyof ModelPrice)[]) {
      const cost = there[rate];
      if (cost === undefined) continue;
      const from = here[rate];
      if (from === undefined) throw unknownFormat();
      // up, but not for what floating point adds to 1.1
      most = Math.max(most, Math.ceil(cost / from * 1e6 - 1e-3) / 1e6);
    }
  }
  return most;
}

function pricingOf(value: unknown): ModelPricing {
  if (value === undefined || value === null) throw new Unusable("no_price");
  const pricing = fieldsOf(value);
  if ((pricing.varies_by_provider ?? false) !== false) {
    throw new Unusable("varies");
  }
  const usual = tieredOf(pricing);
  const { long } = usual;
  const regions = Object.entries(fieldsOf(pricing.regional ?? {})).map(
    ([name, region]) =>
      [name, factorOf(usual, tieredOf(fieldsOf(region)))] as const,
  );
  return {
    ...priceOf(usual.base),
    ...(long === undefined ? {} : {
      longPrompt: { ...priceOf(long.rates), overInputTokens: long.from - 1 },
    }),
    ...(regions.length === 0 ? {} : { regions: Object.fromEntries(regions) }),
  };
}

/** a model whose price is not surely understood is listed with what is wrong */
export function parsePriceCatalog(value: unknown): Map<string, ListedModel> {
  const catalog = CatalogSchema.safeParse(value);
  if (!catalog.success) throw new Error(UNREADABLE);
  const listed = new Map<string, ListedModel>();
  let priced = 0;
  for (const entry of catalog.data.data) {
    const read = ModelSchema.safeParse(entry);
    // one odd entry says nothing of the others
    if (!read.success) continue;
    const { id, ...model } = read.data;
    try {
      if (listed.has(id)) throw new Unusable("ambiguous");
      if (
        model.type !== "language" || !Array.isArray(model.tags) ||
        !model.tags.includes("tool-use")
      ) throw new Unusable("no_tools");
      const pricing = pricingOf(model.pricing);
      const most = model.max_tokens;
      if (!Number.isSafeInteger(most) || most as number < 1) {
        throw unknownFormat();
      }
      listed.set(id, { pricing, maxOutputTokens: most as number });
      priced++;
    } catch (error) {
      if (!(error instanceof Unusable)) throw error;
      listed.set(id, { problem: error.problem });
    }
  }
  // such an answer must not replace a good copy
  if (priced === 0) {
    throw new Error("The price list has no price swamp can read");
  }
  for (const id of listed.keys()) {
    const base = VARIANT.exec(id)?.[1];
    if (base !== undefined && listed.has(base)) {
      listed.set(id, { problem: "variant" });
    }
  }
  return listed;
}

/** the entry for a model as its provider names it */
export function listedModel(
  catalog: ReadonlyMap<string, ListedModel>,
  provider: Pick<ModelProvider, "name" | "modelName" | "listPrefix">,
  model: string,
): ListedModel {
  const prefix = provider.listPrefix ?? `${provider.name}/`;
  const found = [...catalog].filter(([id]) =>
    id.startsWith(prefix) &&
    provider.modelName(id.slice(prefix.length)) === model
  );
  if (found.length > 1) return { problem: "ambiguous" };
  return found[0]?.[1] ?? { problem: "not_listed" };
}

async function textOf(response: Response): Promise<string> {
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  for await (const chunk of response.body ?? []) {
    bytes += chunk.length;
    if (bytes > MAX_BYTES) throw new Error("The price list is too long");
    chunks.push(chunk);
  }
  return await new Blob(chunks as BlobPart[]).text();
}

/** tells the list's host nothing but this machine's address */
export async function fetchPriceCatalog(
  signal: AbortSignal,
  {
    url = PRICE_CATALOG_URL,
    fetch = globalThis.fetch,
    timeoutMs = FETCH_TIMEOUT_MS,
  }: {
    /** another copy of the list */
    readonly url?: string;
    readonly fetch?: typeof globalThis.fetch;
    readonly timeoutMs?: number;
  } = {},
): Promise<Map<string, ListedModel>> {
  const response = await fetch(url, {
    headers: { "accept": "application/json", "user-agent": "swamp" },
    signal: AbortSignal.any([signal, AbortSignal.timeout(timeoutMs)]),
  });
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error(`The price list answered ${response.status}`);
  }
  const text = await textOf(response);
  let answer: unknown;
  try {
    answer = JSON.parse(text);
  } catch {
    throw new Error(UNREADABLE);
  }
  return parsePriceCatalog(answer);
}
