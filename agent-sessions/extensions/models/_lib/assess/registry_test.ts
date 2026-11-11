import { assertEquals } from "jsr:@std/assert@1.0.19";
import { type Fetcher, REGISTRY_CACHE_MS, registryNames } from "./registry.ts";

const NOW = new Date("2026-11-10T12:00:00.000Z");
const BASE = "https://registry.example";

function pages(total: number, perPage = 100): Fetcher {
  return (url) => {
    const page = Number(new URL(url).searchParams.get("page"));
    const start = (page - 1) * perPage;
    const extensions = Array.from(
      { length: Math.max(0, Math.min(perPage, total - start)) },
      (_, i) => ({ name: `@acme/tool-${String(start + i).padStart(4, "0")}` }),
    );
    return Promise.resolve(Response.json({ extensions, meta: { total } }));
  };
}

Deno.test("every page is fetched, without credentials, and live names kept", async () => {
  const urls: string[] = [];
  const base = pages(250);
  const r = await registryNames({
    cached: null,
    now: NOW,
    baseUrl: `${BASE}/`,
    fetcher: (url, init) => {
      urls.push(url);
      return base(url, init);
    },
  });
  assertEquals(r.source.kind, "fetched");
  assertEquals(r.names.length, 250);
  assertEquals(
    urls.sort(),
    [1, 2, 3].map((p) =>
      `${BASE}/api/v1/extensions/search?perPage=100&page=${p}`
    ),
  );
  assertEquals(r.store?.fetchedAt, NOW.toISOString());
});

Deno.test("deprecated, yanked and private extensions are left out", async () => {
  const r = await registryNames({
    cached: null,
    now: NOW,
    baseUrl: BASE,
    fetcher: () =>
      Promise.resolve(Response.json({
        extensions: [
          { name: "@a/live", extra: 1 },
          { name: "@a/old", deprecatedAt: "2026-01-01T00:00:00Z" },
          { name: "@a/gone", yankedAt: "2026-01-01T00:00:00Z" },
          { name: "@a/mine", isPrivate: true },
        ],
        meta: { total: 4 },
      })),
  });
  assertEquals(r.names, ["@a/live"]);
});

Deno.test("a fresh cache is used without asking the registry", async () => {
  let asked = 0;
  const r = await registryNames({
    cached: {
      version: 1,
      fetchedAt: new Date(NOW.getTime() - 60_000).toISOString(),
      names: ["@a/x"],
    },
    now: NOW,
    baseUrl: BASE,
    fetcher: () => {
      asked++;
      return Promise.reject(new Error("no"));
    },
  });
  assertEquals(asked, 0);
  assertEquals(r.source.kind, "cached");
  assertEquals(r.names, ["@a/x"]);
  assertEquals(r.store, undefined);
});

const bad: Array<[string, Fetcher]> = [
  [
    "an HTML error page",
    () =>
      Promise.resolve(
        new Response("<!DOCTYPE html><html>busy</html>", {
          status: 200,
          headers: { "content-type": "text/html" },
        }),
      ),
  ],
  ["HTTP 500", () => Promise.resolve(new Response("boom", { status: 500 }))],
  [
    "truncated JSON",
    () => Promise.resolve(new Response('{"extensions":[{"na')),
  ],
  [
    "a page with no extension list",
    () => Promise.resolve(Response.json({ items: [] })),
  ],
  [
    "a network error",
    () => Promise.reject(new TypeError("connection refused")),
  ],
  [
    "a hang past the timeout",
    (_url, init) =>
      new Promise((_resolve, reject) => {
        init.signal.addEventListener(
          "abort",
          () => reject(new Error("aborted")),
        );
      }),
  ],
];

for (const [name, fetcher] of bad) {
  Deno.test(`${name} falls back to a stale cache, else offline`, async () => {
    const stale = {
      version: 1,
      fetchedAt: new Date(NOW.getTime() - 2 * REGISTRY_CACHE_MS).toISOString(),
      names: ["@a/x"],
    };
    const withCache = await registryNames({
      cached: stale,
      now: NOW,
      baseUrl: BASE,
      fetcher,
      timeoutMs: 50,
    });
    assertEquals(withCache.source, {
      kind: "stale",
      fetchedAt: stale.fetchedAt,
    });
    assertEquals(withCache.names, ["@a/x"]);
    const without = await registryNames({
      cached: { not: "an index" },
      now: NOW,
      baseUrl: BASE,
      fetcher,
      timeoutMs: 50,
    });
    assertEquals(without.source, { kind: "offline" });
    assertEquals(without.names, []);
  });
}
