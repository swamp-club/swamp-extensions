/**
 * The registry's extension names, for covered CLIs (swamp-club#4621): the
 * assessment's only network call. The list is public, so it is fetched
 * without credentials and nothing about the user is sent. It is cached in
 * repo data for a day; when the registry cannot be reached a stale cache is
 * used, else only installed extensions count, and the run says which.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";

/** Data name of the cached registry list. */
export const REGISTRY_INDEX_NAME = "registry-index";

/** How long a cached list is used without asking the registry again. */
export const REGISTRY_CACHE_MS = 24 * 60 * 60 * 1000;

/** The whole fetch gives up after this long. */
export const REGISTRY_TIMEOUT_MS = 10_000;

/** Results per page, the most the registry returns, and pages fetched at once. */
const PER_PAGE = 100;
const CONCURRENCY = 4;
/** A bound on pages, so a registry answering forever cannot loop the run. */
const MAX_PAGES = 200;

export const DEFAULT_REGISTRY_URL = "https://swamp-club.com";

/** The cached list: extension names and when they were fetched. */
export const RegistryIndexSchema = z.object({
  version: z.literal(1),
  fetchedAt: z.iso.datetime(),
  names: z.array(z.string()),
});
export type RegistryIndex = z.infer<typeof RegistryIndexSchema>;

const PageSchema = z.object({
  extensions: z.array(
    z.object({
      name: z.string(),
      deprecatedAt: z.string().nullish(),
      yankedAt: z.string().nullish(),
      isPrivate: z.boolean().nullish(),
    }).loose(),
  ),
  meta: z.object({ total: z.number().int().nonnegative() }).loose().optional(),
}).loose();

/** Where the names came from, so the run can say so. */
export type RegistrySource =
  | { readonly kind: "fetched" }
  | { readonly kind: "cached"; readonly fetchedAt: string }
  | { readonly kind: "stale"; readonly fetchedAt: string }
  | { readonly kind: "offline" };

export interface RegistryResult {
  readonly names: readonly string[];
  readonly source: RegistrySource;
  /** A list to store as the new cache, when one was fetched. */
  readonly store?: RegistryIndex;
}

export type Fetcher = (
  url: string,
  init: { signal: AbortSignal },
) => Promise<Response>;

/** Fetches every page of public, live extension names. */
export async function fetchRegistryNames(
  baseUrl: string,
  fetcher: Fetcher,
  timeoutMs = REGISTRY_TIMEOUT_MS,
): Promise<string[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const base = baseUrl.replace(/\/+$/, "");
  const page = async (n: number) => {
    const res = await fetcher(
      `${base}/api/v1/extensions/search?perPage=${PER_PAGE}&page=${n}`,
      { signal: controller.signal },
    );
    if (!res.ok) {
      await res.body?.cancel();
      throw new Error(`registry answered HTTP ${res.status}`);
    }
    const parsed = PageSchema.safeParse(await res.json());
    if (!parsed.success) throw new Error("registry page has no extension list");
    return parsed.data;
  };
  try {
    const first = await page(1);
    const total = first.meta?.total ?? first.extensions.length;
    const pages = Math.min(MAX_PAGES, Math.max(1, Math.ceil(total / PER_PAGE)));
    const all = [first];
    for (let n = 2; n <= pages; n += CONCURRENCY) {
      const batch = [];
      for (let k = n; k < n + CONCURRENCY && k <= pages; k++) {
        batch.push(page(k));
      }
      all.push(...await Promise.all(batch));
    }
    const names = new Set<string>();
    for (const p of all) {
      for (const e of p.extensions) {
        if (e.deprecatedAt || e.yankedAt || e.isPrivate) continue;
        names.add(e.name);
      }
    }
    return [...names].sort();
  } catch (error) {
    // Stop any page still in flight.
    controller.abort();
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * The registry names to match against: a fresh cache, else a fetch, else a
 * stale cache, else none (offline).
 */
export async function registryNames(options: {
  readonly cached: unknown;
  readonly now: Date;
  readonly baseUrl: string;
  readonly fetcher: Fetcher;
  readonly timeoutMs?: number;
}): Promise<RegistryResult> {
  const cache = RegistryIndexSchema.safeParse(options.cached);
  const cached = cache.success ? cache.data : undefined;
  if (
    cached &&
    options.now.getTime() - Date.parse(cached.fetchedAt) < REGISTRY_CACHE_MS &&
    Date.parse(cached.fetchedAt) <= options.now.getTime()
  ) {
    return {
      names: cached.names,
      source: { kind: "cached", fetchedAt: cached.fetchedAt },
    };
  }
  try {
    const names = await fetchRegistryNames(
      options.baseUrl,
      options.fetcher,
      options.timeoutMs,
    );
    return {
      names,
      source: { kind: "fetched" },
      store: { version: 1, fetchedAt: options.now.toISOString(), names },
    };
  } catch {
    if (cached) {
      return {
        names: cached.names,
        source: { kind: "stale", fetchedAt: cached.fetchedAt },
      };
    }
    return { names: [], source: { kind: "offline" } };
  }
}
