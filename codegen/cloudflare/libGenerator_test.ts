import {
  assertEquals,
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "@std/assert";
import { generateCloudflareLibFile } from "./libGenerator.ts";
import { findBareSpecifiers } from "../shared/importSpecifiers.ts";

interface AuthOverrides {
  apiToken?: string;
  apiKey?: string;
  email?: string;
}

interface CloudflareLib {
  create: (
    endpoint: string,
    body: Record<string, unknown>,
    auth?: AuthOverrides,
  ) => Promise<Record<string, unknown>>;
  read: (
    endpoint: string,
    id: string,
    auth?: AuthOverrides,
  ) => Promise<Record<string, unknown>>;
  tryRead: (
    endpoint: string,
    id: string,
    auth?: AuthOverrides,
  ) => Promise<Record<string, unknown> | null>;
  remove: (
    endpoint: string,
    id: string,
    auth?: AuthOverrides,
  ) => Promise<{ existed: boolean }>;
  listAll: (
    endpoint: string,
    style: "page" | "cursor" | "offset" | "none",
    queryParams?: Record<string, string>,
    auth?: AuthOverrides,
    options?: {
      itemsPath?: string[];
      pageSize?: { param: string; size: number } | null;
      cursorParam?: string;
      nextPath?: string[];
    },
  ) => Promise<Record<string, unknown>[]>;
  matchListed: (
    items: Record<string, unknown>[],
    filters: [string, string][],
    fields: Record<string, string>,
    unlisted: string[],
  ) => { applied: [string, string][]; matches: Record<string, unknown>[] };
}

async function importFreshLib(): Promise<
  { mod: CloudflareLib; cleanup: () => Promise<void> }
> {
  const tmp = await Deno.makeTempFile({ suffix: ".ts" });
  await Deno.writeTextFile(tmp, generateCloudflareLibFile());
  try {
    const mod = await import(
      `file://${tmp}?v=${crypto.randomUUID()}`
    ) as unknown as CloudflareLib;
    return {
      mod,
      cleanup: async () => {
        await Deno.remove(tmp);
      },
    };
  } catch (err) {
    await Deno.remove(tmp);
    throw err;
  }
}

type StubResponse = Response | ((req: Request) => Response | Promise<Response>);

async function withFetchQueue(
  queue: StubResponse[],
  fn: () => Promise<void>,
): Promise<void> {
  const originalFetch = globalThis.fetch;
  const calls: Array<{ method: string; url: string }> = [];
  let index = 0;
  globalThis.fetch = ((input: RequestInfo | URL, init?: RequestInit) => {
    const req = input instanceof Request ? input : new Request(input, init);
    calls.push({ method: req.method, url: req.url });
    if (index >= queue.length) {
      throw new Error(
        `fetch called ${calls.length} times, stub queue only has ${queue.length} responses. Call history: ${
          JSON.stringify(calls)
        }`,
      );
    }
    const entry = queue[index++];
    return Promise.resolve(
      typeof entry === "function" ? entry(req) : entry,
    );
  }) as typeof fetch;
  try {
    await fn();
  } finally {
    globalThis.fetch = originalFetch;
  }
}

function okTokenVerify(): Response {
  return new Response(
    JSON.stringify({ success: true, result: { status: "active" } }),
    { status: 200 },
  );
}

function cfResponse(result: unknown): Response {
  return new Response(
    JSON.stringify({ success: true, errors: [], messages: [], result }),
    { status: 200, headers: { "Content-Type": "application/json" } },
  );
}

function cfErrorResponse(
  status: number,
  errors: Array<{ code: number; message: string }>,
): Response {
  return new Response(
    JSON.stringify({ success: false, errors, messages: [], result: null }),
    { status, headers: { "Content-Type": "application/json" } },
  );
}

function withTestToken(): () => void {
  const original = Deno.env.get("CLOUDFLARE_API_TOKEN");
  const originalKey = Deno.env.get("CLOUDFLARE_API_KEY");
  const originalEmail = Deno.env.get("CLOUDFLARE_EMAIL");
  Deno.env.set("CLOUDFLARE_API_TOKEN", "test-cf-token");
  Deno.env.delete("CLOUDFLARE_API_KEY");
  Deno.env.delete("CLOUDFLARE_EMAIL");
  return () => {
    if (original === undefined) {
      Deno.env.delete("CLOUDFLARE_API_TOKEN");
    } else {
      Deno.env.set("CLOUDFLARE_API_TOKEN", original);
    }
    if (originalKey === undefined) {
      Deno.env.delete("CLOUDFLARE_API_KEY");
    } else {
      Deno.env.set("CLOUDFLARE_API_KEY", originalKey);
    }
    if (originalEmail === undefined) {
      Deno.env.delete("CLOUDFLARE_EMAIL");
    } else {
      Deno.env.set("CLOUDFLARE_EMAIL", originalEmail);
    }
  };
}

// ---------------------------------------------------------------------------

// importFreshLib() dynamically imports a module that performs async fetch
// operations for token validation. These connections outlive the test scope
// and trigger Deno's resource leak detector — sanitizeResources: false is
// safe here because the module is written to a temp file and cleaned up.

Deno.test(
  "create: POST with envelope unwrapping",
  { sanitizeResources: false },
  async () => {
    const restoreToken = withTestToken();
    const { mod, cleanup } = await importFreshLib();
    try {
      await withFetchQueue(
        [
          okTokenVerify(),
          cfResponse({ id: "abc123", name: "test-record", type: "A" }),
        ],
        async () => {
          const result = await mod.create("/zones/z1/dns_records", {
            name: "example.com",
            type: "A",
            content: "1.2.3.4",
          });
          assertEquals(result.id, "abc123");
          assertEquals(result.name, "test-record");
        },
      );
    } finally {
      await cleanup();
      restoreToken();
    }
  },
);

Deno.test(
  "read: GET with envelope unwrapping",
  { sanitizeResources: false },
  async () => {
    const restoreToken = withTestToken();
    const { mod, cleanup } = await importFreshLib();
    try {
      await withFetchQueue(
        [
          okTokenVerify(),
          cfResponse({ id: "abc123", name: "example.com", ttl: 300 }),
        ],
        async () => {
          const result = await mod.read("/zones/z1/dns_records", "abc123");
          assertEquals(result.id, "abc123");
          assertEquals(result.ttl, 300);
        },
      );
    } finally {
      await cleanup();
      restoreToken();
    }
  },
);

Deno.test(
  "tryRead: returns null on 404",
  { sanitizeResources: false },
  async () => {
    const restoreToken = withTestToken();
    const { mod, cleanup } = await importFreshLib();
    try {
      await withFetchQueue(
        [
          okTokenVerify(),
          new Response("not found", { status: 404 }),
        ],
        async () => {
          const result = await mod.tryRead("/zones/z1/dns_records", "missing");
          assertEquals(result, null);
        },
      );
    } finally {
      await cleanup();
      restoreToken();
    }
  },
);

Deno.test(
  "read: throws on 404",
  { sanitizeResources: false },
  async () => {
    const restoreToken = withTestToken();
    const { mod, cleanup } = await importFreshLib();
    try {
      await withFetchQueue(
        [
          okTokenVerify(),
          new Response("not found", { status: 404 }),
        ],
        async () => {
          await assertRejects(
            () => mod.read("/zones/z1/dns_records", "missing"),
            Error,
            "not found",
          );
        },
      );
    } finally {
      await cleanup();
      restoreToken();
    }
  },
);

Deno.test(
  "remove: returns existed=true on 200",
  { sanitizeResources: false },
  async () => {
    const restoreToken = withTestToken();
    const { mod, cleanup } = await importFreshLib();
    try {
      await withFetchQueue(
        [
          okTokenVerify(),
          cfResponse({ id: "abc123" }),
        ],
        async () => {
          const result = await mod.remove("/zones/z1/dns_records", "abc123");
          assertEquals(result, { existed: true });
        },
      );
    } finally {
      await cleanup();
      restoreToken();
    }
  },
);

Deno.test(
  "remove: returns existed=false on 404",
  { sanitizeResources: false },
  async () => {
    const restoreToken = withTestToken();
    const { mod, cleanup } = await importFreshLib();
    try {
      await withFetchQueue(
        [
          okTokenVerify(),
          new Response("not found", { status: 404 }),
        ],
        async () => {
          const result = await mod.remove("/zones/z1/dns_records", "missing");
          assertEquals(result, { existed: false });
        },
      );
    } finally {
      await cleanup();
      restoreToken();
    }
  },
);

Deno.test(
  "request: throws on API error with success=false",
  { sanitizeResources: false },
  async () => {
    const restoreToken = withTestToken();
    const { mod, cleanup } = await importFreshLib();
    try {
      await withFetchQueue(
        [
          okTokenVerify(),
          cfErrorResponse(400, [
            { code: 1003, message: "Invalid or missing zone id." },
          ]),
        ],
        async () => {
          const err = await assertRejects(
            () => mod.read("/zones/bad/dns_records", "abc123"),
            Error,
            "returned 400",
          );
          assertStringIncludes(err.message, "Cloudflare API error");
        },
      );
    } finally {
      await cleanup();
      restoreToken();
    }
  },
);

Deno.test(
  "request: retries on 429 rate limit",
  { sanitizeResources: false },
  async () => {
    const restoreToken = withTestToken();
    const { mod, cleanup } = await importFreshLib();
    try {
      const originalSetTimeout = globalThis.setTimeout;
      (globalThis as unknown as { setTimeout: typeof setTimeout }).setTimeout =
        ((fn: () => void) => {
          queueMicrotask(fn);
          return 0 as unknown as ReturnType<typeof setTimeout>;
        }) as typeof setTimeout;
      try {
        await withFetchQueue(
          [
            okTokenVerify(),
            new Response("rate limited", {
              status: 429,
              headers: { "Retry-After": "1" },
            }),
            cfResponse({ id: "abc123", name: "test" }),
          ],
          async () => {
            const result = await mod.read("/zones/z1/dns_records", "abc123");
            assertEquals(result.id, "abc123");
          },
        );
      } finally {
        globalThis.setTimeout = originalSetTimeout;
      }
    } finally {
      await cleanup();
      restoreToken();
    }
  },
);

// ---------------------------------------------------------------------------
// Vault-wireable credential threading
// ---------------------------------------------------------------------------

/**
 * Save and replace the three CLOUDFLARE_* env vars; deletes any not supplied.
 * Returns a restore function that puts the original environment back. Mirrors
 * the env-restore discipline of withTestToken for the auth-override tests.
 */
function withEnv(
  vars: { token?: string; key?: string; email?: string },
): () => void {
  const keys = [
    "CLOUDFLARE_API_TOKEN",
    "CLOUDFLARE_API_KEY",
    "CLOUDFLARE_EMAIL",
  ] as const;
  const originals = keys.map((k) => Deno.env.get(k));
  const next: Record<string, string | undefined> = {
    CLOUDFLARE_API_TOKEN: vars.token,
    CLOUDFLARE_API_KEY: vars.key,
    CLOUDFLARE_EMAIL: vars.email,
  };
  for (const k of keys) {
    if (next[k] === undefined) Deno.env.delete(k);
    else Deno.env.set(k, next[k]!);
  }
  return () => {
    keys.forEach((k, i) => {
      const original = originals[i];
      if (original === undefined) Deno.env.delete(k);
      else Deno.env.set(k, original);
    });
  };
}

/** Captures method, url, headers, and body for each stubbed fetch call. */
interface CapturedRequest {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string | null;
}

function capturing(
  captured: CapturedRequest[],
  responses: Response[],
): StubResponse[] {
  return responses.map((resp) => async (req: Request) => {
    captured.push({
      method: req.method,
      url: req.url,
      headers: Object.fromEntries(req.headers.entries()),
      body: req.body ? await req.clone().text() : null,
    });
    return resp;
  });
}

Deno.test(
  "auth: explicit apiToken override takes precedence over the env var",
  { sanitizeResources: false },
  async () => {
    // Env holds a DIFFERENT token; the override must win.
    const restore = withEnv({ token: "env-token" });
    const { mod, cleanup } = await importFreshLib();
    const captured: CapturedRequest[] = [];
    try {
      await withFetchQueue(
        capturing(captured, [okTokenVerify(), cfResponse({ id: "abc123" })]),
        async () => {
          await mod.create("/zones/z1/dns_records", { type: "A" }, {
            apiToken: "vault-token",
          });
        },
      );
      assertStringIncludes(captured[0].url, "/user/tokens/verify");
      assertEquals(captured[0].headers["authorization"], "Bearer vault-token");
      assertEquals(captured[1].headers["authorization"], "Bearer vault-token");
    } finally {
      await cleanup();
      restore();
    }
  },
);

Deno.test(
  "auth: explicit apiKey+email override uses key-style headers",
  { sanitizeResources: false },
  async () => {
    // No token anywhere — the legacy key+email path must be selected.
    const restore = withEnv({});
    const { mod, cleanup } = await importFreshLib();
    const captured: CapturedRequest[] = [];
    try {
      await withFetchQueue(
        capturing(captured, [
          cfResponse({ id: "u1" }),
          cfResponse({ id: "abc123" }),
        ]),
        async () => {
          await mod.read("/zones/z1/dns_records", "abc123", {
            apiKey: "vault-key",
            email: "vault@example.com",
          });
        },
      );
      // Validation hits GET /user, not /user/tokens/verify.
      assertStringIncludes(captured[0].url, "/user");
      assertEquals(captured[1].headers["x-auth-key"], "vault-key");
      assertEquals(captured[1].headers["x-auth-email"], "vault@example.com");
      assertEquals(captured[1].headers["authorization"], undefined);
    } finally {
      await cleanup();
      restore();
    }
  },
);

Deno.test(
  "auth: each distinct credential is validated exactly once",
  { sanitizeResources: false },
  async () => {
    const restore = withEnv({});
    const { mod, cleanup } = await importFreshLib();
    const captured: CapturedRequest[] = [];
    try {
      await withFetchQueue(
        capturing(captured, [
          okTokenVerify(),
          cfResponse({ id: "a" }),
          cfResponse({ id: "b" }),
        ]),
        async () => {
          const auth = { apiToken: "vault-token" };
          await mod.read("/zones/z1/dns_records", "a", auth);
          await mod.read("/zones/z1/dns_records", "b", auth);
        },
      );
      // Only ONE verify call across two reads with the same token.
      const verifyCalls = captured.filter((c) =>
        c.url.includes("/user/tokens/verify")
      );
      assertEquals(verifyCalls.length, 1);
      assertEquals(captured.length, 3);
    } finally {
      await cleanup();
      restore();
    }
  },
);

Deno.test(
  "auth: credentials are never written into a request body",
  { sanitizeResources: false },
  async () => {
    const restore = withEnv({});
    const { mod, cleanup } = await importFreshLib();
    const captured: CapturedRequest[] = [];
    try {
      await withFetchQueue(
        capturing(captured, [okTokenVerify(), cfResponse({ id: "abc123" })]),
        async () => {
          await mod.create("/zones/z1/dns_records", { type: "A" }, {
            apiToken: "super-secret-token",
          });
        },
      );
      const postBody = captured[1].body ?? "";
      assertEquals(postBody.includes("super-secret-token"), false);
      assertEquals(postBody.includes("apiToken"), false);
    } finally {
      await cleanup();
      restore();
    }
  },
);

Deno.test(
  "auth: throws a helpful error when no credentials are available",
  { sanitizeResources: false },
  async () => {
    const restore = withEnv({});
    const { mod, cleanup } = await importFreshLib();
    try {
      await withFetchQueue([], async () => {
        const err = await assertRejects(
          () => mod.read("/zones/z1/dns_records", "abc123"),
          Error,
          "Cloudflare credentials not set",
        );
        assertStringIncludes(err.message, "vault.get");
        assertStringIncludes(err.message, "CLOUDFLARE_API_TOKEN");
      });
    } finally {
      await cleanup();
      restore();
    }
  },
);

/** The response Cloudflare gives an account-owned token at /user/tokens/verify. */
function accountTokenUserVerify(): Response {
  return cfErrorResponse(401, [{ code: 1000, message: "Invalid API Token" }]);
}

Deno.test(
  "auth: account-owned token is verified at /accounts/{id}/tokens/verify",
  { sanitizeResources: false },
  async () => {
    const restore = withEnv({});
    const { mod, cleanup } = await importFreshLib();
    const captured: CapturedRequest[] = [];
    try {
      await withFetchQueue(
        capturing(captured, [
          accountTokenUserVerify(),
          okTokenVerify(),
          cfResponse({ id: "t1" }),
        ]),
        async () => {
          const result = await mod.read("/accounts/acc1/tokens", "t1", {
            apiToken: "account-token",
          });
          assertEquals(result.id, "t1");
        },
      );
      assertEquals(captured.map((c) => new URL(c.url).pathname), [
        "/client/v4/user/tokens/verify",
        "/client/v4/accounts/acc1/tokens/verify",
        "/client/v4/accounts/acc1/tokens/t1",
      ]);
      assertEquals(
        captured[1].headers["authorization"],
        "Bearer account-token",
      );
    } finally {
      await cleanup();
      restore();
    }
  },
);

Deno.test(
  "auth: account-owned token on a zone path skips the up-front check",
  { sanitizeResources: false },
  async () => {
    const restore = withEnv({});
    const { mod, cleanup } = await importFreshLib();
    const captured: CapturedRequest[] = [];
    try {
      await withFetchQueue(
        capturing(captured, [
          accountTokenUserVerify(),
          cfResponse({ id: "r1" }),
        ]),
        async () => {
          await mod.read("/zones/z1/dns_records", "r1", {
            apiToken: "account-token",
          });
        },
      );
      assertEquals(captured.map((c) => new URL(c.url).pathname), [
        "/client/v4/user/tokens/verify",
        "/client/v4/zones/z1/dns_records/r1",
      ]);
    } finally {
      await cleanup();
      restore();
    }
  },
);

Deno.test(
  "auth: throws naming both endpoints when the account verify also fails",
  { sanitizeResources: false },
  async () => {
    const restore = withEnv({});
    const { mod, cleanup } = await importFreshLib();
    try {
      await withFetchQueue(
        [
          accountTokenUserVerify(),
          cfErrorResponse(401, [{ code: 1000, message: "Invalid API Token" }]),
        ],
        async () => {
          const err = await assertRejects(
            () =>
              mod.read("/accounts/acc1/tokens", "t1", {
                apiToken: "bad-token",
              }),
            Error,
            "Cloudflare API token is invalid",
          );
          assertStringIncludes(err.message, "/user/tokens/verify returned 401");
          assertStringIncludes(
            err.message,
            "/accounts/acc1/tokens/verify returned 401",
          );
        },
      );
    } finally {
      await cleanup();
      restore();
    }
  },
);

Deno.test(
  "auth: other verify failures throw without an account fallback",
  { sanitizeResources: false },
  async () => {
    const failures: Array<[string, () => Response]> = [
      [
        "401 with another code",
        () => cfErrorResponse(401, [{ code: 9109, message: "Unauthorized" }]),
      ],
      [
        "403 with code 1000",
        () => cfErrorResponse(403, [{ code: 1000, message: "Forbidden" }]),
      ],
      ["non-JSON 401", () => new Response("Unauthorized", { status: 401 })],
    ];
    for (const [label, failure] of failures) {
      const restore = withEnv({});
      const { mod, cleanup } = await importFreshLib();
      const captured: CapturedRequest[] = [];
      try {
        await withFetchQueue(capturing(captured, [failure()]), async () => {
          await assertRejects(
            () =>
              mod.read("/accounts/acc1/tokens", "t1", { apiToken: "token" }),
            Error,
            "GET /user/tokens/verify returned",
          );
        });
        assertEquals(captured.length, 1, label);
      } finally {
        await cleanup();
        restore();
      }
    }
  },
);

Deno.test(
  "auth: account-owned token is verified exactly once",
  { sanitizeResources: false },
  async () => {
    const restore = withEnv({});
    const { mod, cleanup } = await importFreshLib();
    const captured: CapturedRequest[] = [];
    try {
      await withFetchQueue(
        capturing(captured, [
          accountTokenUserVerify(),
          okTokenVerify(),
          cfResponse({ id: "a" }),
          cfResponse({ id: "b" }),
        ]),
        async () => {
          const auth = { apiToken: "account-token" };
          await mod.read("/accounts/acc1/tokens", "a", auth);
          await mod.read("/accounts/acc1/tokens", "b", auth);
        },
      );
      assertEquals(
        captured.filter((c) => c.url.includes("/tokens/verify")).length,
        2,
      );
      assertEquals(captured.length, 4);
    } finally {
      await cleanup();
      restore();
    }
  },
);

Deno.test(
  "auth: a token skipped on a zone path is still verified on an account path",
  { sanitizeResources: false },
  async () => {
    const restore = withEnv({});
    const { mod, cleanup } = await importFreshLib();
    const captured: CapturedRequest[] = [];
    try {
      await withFetchQueue(
        capturing(captured, [
          accountTokenUserVerify(),
          cfResponse({ id: "r1" }),
          cfResponse({ id: "r2" }),
          cfErrorResponse(401, [{ code: 1000, message: "Invalid API Token" }]),
        ]),
        async () => {
          const auth = { apiToken: "revoked-token" };
          await mod.read("/zones/z1/dns_records", "r1", auth);
          await mod.read("/zones/z1/dns_records", "r2", auth);
          await assertRejects(
            () => mod.read("/accounts/acc1/tokens", "t1", auth),
            Error,
            "/accounts/acc1/tokens/verify returned 401",
          );
        },
      );
      // The user verify runs once; the account path still gets its own check.
      assertEquals(captured.map((c) => new URL(c.url).pathname), [
        "/client/v4/user/tokens/verify",
        "/client/v4/zones/z1/dns_records/r1",
        "/client/v4/zones/z1/dns_records/r2",
        "/client/v4/accounts/acc1/tokens/verify",
      ]);
    } finally {
      await cleanup();
      restore();
    }
  },
);

Deno.test("generateCloudflareLibFile - imports only explicit or relative specifiers", () => {
  assertEquals(findBareSpecifiers(generateCloudflareLibFile()), []);
});

// ---------------------------------------------------------------------------
// listAll: where the items are, and every way a list is paged
// ---------------------------------------------------------------------------

type ListArgs = Parameters<CloudflareLib["listAll"]>;

/** Runs listAll on "/things"; `respond` answers each request by its query. */
async function runList(
  style: ListArgs[1],
  options: ListArgs[4],
  respond: (query: URLSearchParams, request: number) => unknown,
): Promise<{ items: Record<string, unknown>[]; queries: string[] }> {
  const restore = withTestToken();
  const { mod, cleanup } = await importFreshLib();
  const originalFetch = globalThis.fetch;
  const queries: string[] = [];
  globalThis.fetch = ((input: string) => {
    const url = new URL(input);
    if (url.pathname.endsWith("/tokens/verify")) {
      return Promise.resolve(okTokenVerify());
    }
    if (queries.length >= 20) throw new Error("listAll does not stop");
    queries.push(url.searchParams.toString());
    const answer = respond(url.searchParams, queries.length);
    return Promise.resolve(
      answer instanceof Response ? answer : Response.json(answer),
    );
  }) as typeof fetch;
  try {
    const items = await mod.listAll(
      "/things",
      style,
      undefined,
      undefined,
      options,
    );
    return { items, queries };
  } finally {
    globalThis.fetch = originalFetch;
    await cleanup();
    restore();
  }
}

const numbered = (from: number, count: number) =>
  Array.from({ length: count }, (_, i) => ({ id: String(from + i) }));

Deno.test("listAll: reads the items from every documented location", async () => {
  const items = numbered(1, 2);
  const cases: [string[] | undefined, unknown][] = [
    [undefined, { success: true, result: items }],
    [["result", "buckets"], { success: true, result: { buckets: items } }],
    [["items"], { items, next: null }],
    [[], items],
    // The spec promised a nested list, the API returns a plain one.
    [["result", "buckets"], { success: true, result: items }],
  ];
  for (const [itemsPath, body] of cases) {
    const { items: got } = await runList("none", { itemsPath }, () => body);
    assertEquals(got, items);
  }
});

Deno.test("listAll: a null list is empty, a missing one is an error", async () => {
  const itemsPath = ["result", "buckets"];
  for (
    const body of [
      { success: true, result: null },
      { success: true, result: { buckets: null } },
      { success: true, result: { buckets: [] } },
    ]
  ) {
    const { items } = await runList("none", { itemsPath }, () => body);
    assertEquals(items, []);
  }
  for (
    const body of [
      { success: true },
      { success: true, result: {} },
      { success: true, result: { buckets: { a: 1 } } },
    ]
  ) {
    await assertRejects(
      () => runList("none", { itemsPath }, () => body),
      Error,
      "returned no list in result.buckets: GET /things",
    );
  }
  await assertRejects(
    () => runList("page", undefined, () => ({ result: { rules: [] } })),
    Error,
    "returned no list in result: GET /things",
  );
});

Deno.test("listAll: page lists end by total_pages, total_count or a short page", async () => {
  const pageOf = (q: URLSearchParams, total: number, size: number) => {
    const from = (Number(q.get("page")) - 1) * size;
    return numbered(from + 1, Math.max(0, Math.min(size, total - from)));
  };
  const byPages = await runList("page", undefined, (q) => ({
    result: pageOf(q, 250, 100),
    result_info: { total_pages: 3 },
  }));
  assertEquals(byPages.items.length, 250);
  assertEquals(byPages.queries[2], "per_page=100&page=3");
  assertEquals(byPages.queries.length, 3);

  // The server returns fewer than asked for, so only the count can tell.
  const byCount = await runList("page", undefined, (q) => ({
    result: pageOf(q, 120, 50),
    result_info: { total_count: 120 },
  }));
  assertEquals(byCount.items.length, 120);
  assertEquals(byCount.queries.length, 3);

  const byShortPage = await runList(
    "page",
    { pageSize: { param: "perPage", size: 50 } },
    (q) => ({ result: pageOf(q, 70, 50) }),
  );
  assertEquals(byShortPage.items.length, 70);
  assertEquals(byShortPage.queries, ["perPage=50&page=1", "perPage=50&page=2"]);
});

Deno.test("listAll: an error past a full last page ends the list, any other is thrown", async () => {
  const failOn2 = (status: number, result_info?: unknown) =>
    runList(
      "page",
      undefined,
      (_q, n) =>
        n === 1
          ? { result: numbered(1, 100), result_info }
          : new Response(JSON.stringify({ success: false }), { status }),
    );

  // Nothing said whether page 2 exists, and the API says it does not.
  for (const status of [400, 404, 416, 422]) {
    assertEquals((await failOn2(status)).items.length, 100, String(status));
  }
  // Not about the page, or a page the API itself announced.
  await assertRejects(() => failOn2(403), Error, "returned 403");
  await assertRejects(() => failOn2(500), Error, "returned 500");
  await assertRejects(
    () => failOn2(400, { total_pages: 2 }),
    Error,
    "returned 400",
  );
  await assertRejects(
    () => failOn2(400, { total_count: 150 }),
    Error,
    "returned 400",
  );
});

Deno.test("listAll: follows the next token wherever it is returned", async () => {
  const cases: [
    ListArgs[4],
    (next: string | null) => unknown,
    string,
  ][] = [
    [undefined, (cursor) => ({ result_info: { cursor } }), "cursor"],
    [
      { nextPath: ["result_info", "next_cursor"] },
      (next_cursor) => ({ result_info: { next_cursor } }),
      "cursor",
    ],
    [
      {
        cursorParam: "page_token",
        nextPath: ["result_info", "next_page_token"],
      },
      (next_page_token) => ({ result_info: { next_page_token } }),
      "page_token",
    ],
    [{ nextPath: ["next"] }, (next) => ({ next }), "cursor"],
  ];
  for (const [options, info, param] of cases) {
    const { items, queries } = await runList("cursor", options, (_q, n) => ({
      result: numbered(n, 1),
      ...info(n < 3 ? `t${n}` : null) as Record<string, unknown>,
    }));
    assertEquals(items, numbered(1, 3));
    assertEquals(queries, [
      "per_page=100",
      `per_page=100&${param}=t1`,
      `per_page=100&${param}=t2`,
    ]);
  }
});

Deno.test("listAll: offset lists advance by the items read", async () => {
  const { items, queries } = await runList(
    "offset",
    { pageSize: { param: "limit", size: 50 } },
    (q) => ({
      result: numbered(
        Number(q.get("offset")) + 1,
        q.get("offset") === "0" ? 50 : 10,
      ),
    }),
  );
  assertEquals(items.length, 60);
  assertEquals(queries, ["limit=50&offset=0", "limit=50&offset=50"]);
});

Deno.test("listAll: stops when the server ignores the paging parameters", async () => {
  for (const style of ["page", "cursor", "offset"] as const) {
    const { items, queries } = await runList(style, undefined, () => ({
      result: numbered(1, 100),
      result_info: { cursor: "same", total_count: 500 },
    }));
    assertEquals(items.length, 100, style);
    assertEquals(queries.length, 2, style);
  }
});

Deno.test("matchListed: renamed fields, and fields the list leaves out", async () => {
  const { mod, cleanup } = await importFreshLib();
  try {
    const items = [
      { name: "a", storage_class: "Standard" },
      { name: "b", storage_class: "Standard", note: "x" },
    ];
    const fields = { storageClass: "storage_class" };

    // A renamed field is compared under the name the list uses.
    assertEquals(
      mod.matchListed(
        items,
        [["name", "a"], ["storageClass", "Standard"]],
        fields,
        [],
      ).matches,
      [items[0]],
    );
    assertEquals(
      mod.matchListed(items, [["storageClass", "Other"]], fields, []).matches,
      [],
    );

    // The API may still return the argument's own name.
    assertEquals(
      mod.matchListed(
        [{ storageClass: "Standard" }],
        [["storageClass", "Standard"]],
        fields,
        [],
      ).matches.length,
      1,
    );

    // No item has `hint`: it is dropped, and not reported as applied.
    assertEquals(
      mod.matchListed(items, [["name", "a"], ["hint", "z"]], {}, ["hint"]),
      { applied: [["name", "a"]], matches: [items[0]] },
    );

    // `note` is compared with the item that has it. The other item is not
    // matched on nothing at all.
    assertEquals(
      mod.matchListed(items, [["note", "x"]], {}, ["note"]).matches,
      [items[1]],
    );
    assertEquals(
      mod.matchListed(items, [["name", "b"], ["note", "y"]], {}, ["note"])
        .matches,
      [],
    );

    // Nothing left to compare is an error, unless the list is empty.
    assertThrows(
      () => mod.matchListed(items, [["hint", "z"]], {}, ["hint"]),
      Error,
      "Cannot look up by hint",
    );
    assertEquals(mod.matchListed([], [["hint", "z"]], {}, ["hint"]), {
      applied: [["hint", "z"]],
      matches: [],
    });
  } finally {
    await cleanup();
  }
});
