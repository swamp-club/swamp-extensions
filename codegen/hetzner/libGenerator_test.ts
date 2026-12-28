import { assertEquals, assertRejects, assertStringIncludes } from "@std/assert";
import { generateHetznerLibFile } from "./libGenerator.ts";
import { findBareSpecifiers } from "../shared/importSpecifiers.ts";

// The generated `_lib/hetzner.ts` is a string template. To exercise its runtime
// behavior we write it to a temp file and dynamic-import it with a cache-busting
// URL query so every test gets a fresh module instance (resets the
// module-level `validatedTokens` cache in getToken()).

interface HetznerLib {
  create: (
    endpoint: string,
    body: Record<string, unknown>,
    token?: string,
  ) => Promise<Record<string, unknown>>;
  read: (
    endpoint: string,
    id: number | string,
    token?: string,
  ) => Promise<Record<string, unknown>>;
  listAll: (
    endpoint: string,
    queryParams?: Record<string, string | string[]>,
    token?: string,
  ) => Promise<Record<string, unknown>[]>;
  remove: (
    endpoint: string,
    id: number | string,
    token?: string,
  ) => Promise<{ existed: boolean }>;
  waitForAction: (
    actionId: number,
    deadline: number,
    token?: string,
    pollIntervalMs?: number,
  ) => Promise<Record<string, unknown>>;
  waitForStatus: (
    endpoint: string,
    id: number | string,
    target: string,
    deadline: number,
    token?: string,
    pollIntervalMs?: number,
  ) => Promise<Record<string, unknown>>;
  getMetrics: (
    endpoint: string,
    id: number | string,
    query: { type: string[]; start: string; end: string; step?: number },
    token?: string,
  ) => Promise<Record<string, unknown>>;
  summarizeTimeSeries: (
    timeSeries: Record<string, unknown>,
  ) => Record<
    string,
    {
      max: number | null;
      maxAt: string | null;
      avg: number | null;
      samples: number;
    }
  >;
}

async function importFreshHetznerLib(): Promise<
  { mod: HetznerLib; cleanup: () => Promise<void> }
> {
  const tmp = await Deno.makeTempFile({ suffix: ".ts" });
  await Deno.writeTextFile(tmp, generateHetznerLibFile());
  try {
    const mod = await import(
      `file://${tmp}?v=${crypto.randomUUID()}`
    ) as unknown as HetznerLib;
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

/**
 * Replaces globalThis.fetch with a scripted queue. Each fetch() call pops the
 * next response from `queue`; if the queue is empty, the test fails.
 * Always restores the original fetch in `finally`.
 *
 * The first entry in `queue` must answer the GET /v1/locations call that
 * getToken() makes to validate the token.
 */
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

/**
 * Replaces globalThis.fetch with a request router and records every request so
 * tests can assert on headers, URLs, and call counts. The handler decides the
 * response per request (e.g. answer /locations, paginate /servers). Always
 * restores the original fetch in `finally`.
 */
async function withFetchRouter(
  handler: (req: Request) => Response | Promise<Response>,
  fn: (calls: Request[]) => Promise<void>,
): Promise<void> {
  const originalFetch = globalThis.fetch;
  const calls: Request[] = [];
  globalThis.fetch = ((input: RequestInfo | URL, init?: RequestInit) => {
    const req = input instanceof Request ? input : new Request(input, init);
    calls.push(req);
    return Promise.resolve(handler(req));
  }) as typeof fetch;
  try {
    await fn(calls);
  } finally {
    globalThis.fetch = originalFetch;
  }
}

/** Canned happy-path response for GET /v1/locations (getToken validation). */
function okLocations(): Response {
  return new Response("{}", { status: 200 });
}

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function resourceInUseBody(id: number): unknown {
  return {
    error: {
      code: "resource_in_use",
      message: `firewall with ID ${id} is still in use`,
      details: null,
    },
  };
}

/**
 * Save HETZNER_API_TOKEN, set it to a test value, and return a restore
 * function to call in each test's `finally` block. CLAUDE.md testing rule:
 * env vars must be restored so changes don't leak into later tests.
 */
function withTestToken(): () => void {
  const original = Deno.env.get("HETZNER_API_TOKEN");
  Deno.env.set("HETZNER_API_TOKEN", "test-token");
  return () => {
    if (original === undefined) {
      Deno.env.delete("HETZNER_API_TOKEN");
    } else {
      Deno.env.set("HETZNER_API_TOKEN", original);
    }
  };
}

Deno.test("remove: succeeds on first attempt when API returns 204", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchQueue(
      [
        okLocations(),
        new Response(null, { status: 204 }),
      ],
      async () => {
        const result = await mod.remove("/firewalls", 123);
        assertEquals(result, { existed: true });
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("remove: returns existed=false when API returns 404", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchQueue(
      [
        okLocations(),
        new Response("not found", { status: 404 }),
      ],
      async () => {
        const result = await mod.remove("/firewalls", 999);
        assertEquals(result, { existed: false });
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("remove: retries on 422 resource_in_use, succeeds after propagation clears", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    // The retry uses a 3-second delay. Stub setTimeout to resolve instantly so
    // this test runs in milliseconds instead of ~6 seconds.
    const originalSetTimeout = globalThis.setTimeout;
    (globalThis as unknown as { setTimeout: typeof setTimeout }).setTimeout =
      ((fn: () => void) => {
        queueMicrotask(fn);
        return 0 as unknown as ReturnType<typeof setTimeout>;
      }) as typeof setTimeout;
    try {
      await withFetchQueue(
        [
          okLocations(),
          jsonResponse(422, resourceInUseBody(123)),
          jsonResponse(422, resourceInUseBody(123)),
          new Response(null, { status: 204 }),
        ],
        async () => {
          const result = await mod.remove("/firewalls", 123);
          assertEquals(result, { existed: true });
        },
      );
    } finally {
      globalThis.setTimeout = originalSetTimeout;
    }
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("remove: throws after exhausting retries on persistent 422 resource_in_use", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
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
          okLocations(),
          jsonResponse(422, resourceInUseBody(123)),
          jsonResponse(422, resourceInUseBody(123)),
          jsonResponse(422, resourceInUseBody(123)),
        ],
        async () => {
          const err = await assertRejects(
            () => mod.remove("/firewalls", 123),
            Error,
            "timed out after 3 attempts",
          );
          assertStringIncludes(err.message, "resource_in_use");
          assertStringIncludes(err.message, "DELETE /firewalls/123");
        },
      );
    } finally {
      globalThis.setTimeout = originalSetTimeout;
    }
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("remove: throws immediately on 422 with a different error code (no retry)", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchQueue(
      [
        okLocations(),
        jsonResponse(422, {
          error: {
            code: "invalid_input",
            message: "id must be a positive integer",
            details: null,
          },
        }),
      ],
      async () => {
        const err = await assertRejects(
          () => mod.remove("/firewalls", 123),
          Error,
          "returned 422",
        );
        assertStringIncludes(err.message, "invalid_input");
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("remove: throws immediately on 422 with a non-JSON body (no retry)", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchQueue(
      [
        okLocations(),
        new Response("upstream proxy error", { status: 422 }),
      ],
      async () => {
        const err = await assertRejects(
          () => mod.remove("/firewalls", 123),
          Error,
          "returned 422",
        );
        assertStringIncludes(err.message, "upstream proxy error");
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("remove: surfaces non-422 non-404 error through request() (e.g. 500)", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchQueue(
      [
        okLocations(),
        new Response('{"error":{"code":"service_error"}}', {
          status: 500,
        }),
      ],
      async () => {
        const err = await assertRejects(
          () => mod.remove("/firewalls", 123),
          Error,
          "returned 500",
        );
        assertStringIncludes(err.message, "service_error");
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("getToken: an explicit token overrides the HETZNER_API_TOKEN env var", async () => {
  const restoreToken = withTestToken(); // sets env token to "test-token"
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchRouter(
      (req) =>
        req.url.endsWith("/locations")
          ? okLocations()
          : jsonResponse(200, { server: { id: 1, name: "web" } }),
      async (calls) => {
        await mod.create("/servers", { name: "web" }, "explicit-token");
        // Both the validation call and the create call use the explicit token,
        // never the env var value.
        assertEquals(calls.length, 2);
        for (const req of calls) {
          assertEquals(
            req.headers.get("Authorization"),
            "Bearer explicit-token",
          );
        }
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("getToken: each distinct token is validated exactly once (no leakage)", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchRouter(
      (req) =>
        req.url.endsWith("/locations")
          ? okLocations()
          : jsonResponse(200, { server: { id: 1 } }),
      async (calls) => {
        await mod.create("/servers", {}, "token-a");
        await mod.create("/servers", {}, "token-a"); // cached — no re-validation
        await mod.create("/servers", {}, "token-b");
        const validations = calls.filter((r) => r.url.endsWith("/locations"));
        assertEquals(validations.length, 2); // token-a once, token-b once
        assertEquals(
          validations[0].headers.get("Authorization"),
          "Bearer token-a",
        );
        assertEquals(
          validations[1].headers.get("Authorization"),
          "Bearer token-b",
        );
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("listAll: sends label_selector and pagination as query params", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchRouter(
      (req) =>
        req.url.endsWith("/locations") ? okLocations() : jsonResponse(200, {
          servers: [{ id: 1, name: "web" }],
          meta: { pagination: { next_page: null } },
        }),
      async (calls) => {
        const items = await mod.listAll(
          "/servers",
          { label_selector: "env=prod" },
          "t",
        );
        assertEquals(items.length, 1);
        const listCall = calls.find((r) => r.url.includes("/servers"))!;
        const url = new URL(listCall.url);
        assertEquals(url.searchParams.get("label_selector"), "env=prod");
        assertEquals(url.searchParams.get("per_page"), "50");
        assertEquals(url.searchParams.get("page"), "1");
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("listAll: sends an array query param as repeated keys on every page", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchRouter(
      (req) => {
        if (req.url.endsWith("/locations")) return okLocations();
        const page = new URL(req.url).searchParams.get("page");
        return jsonResponse(200, {
          images: [{ id: Number(page), name: null }],
          meta: { pagination: { next_page: page === "1" ? 2 : null } },
        });
      },
      async (calls) => {
        const items = await mod.listAll(
          "/images",
          { type: ["snapshot", "backup"], architecture: "x86" },
          "t",
        );
        assertEquals(items.length, 2);
        const listCalls = calls.filter((r) => r.url.includes("/images"));
        assertEquals(listCalls.length, 2);
        for (const call of listCalls) {
          const url = new URL(call.url);
          assertEquals(url.searchParams.getAll("type"), ["snapshot", "backup"]);
          assertEquals(url.searchParams.get("architecture"), "x86");
        }
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("listAll: follows meta.pagination.next_page and accumulates every item", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchRouter(
      (req) => {
        if (req.url.endsWith("/locations")) return okLocations();
        const page = new URL(req.url).searchParams.get("page");
        return page === "1"
          ? jsonResponse(200, {
            servers: [{ id: 1 }, { id: 2 }],
            meta: { pagination: { next_page: 2 } },
          })
          : jsonResponse(200, {
            servers: [{ id: 3 }],
            meta: { pagination: { next_page: null } },
          });
      },
      async (calls) => {
        const items = await mod.listAll("/servers", undefined, "t");
        assertEquals(items.map((i) => i.id), [1, 2, 3]);
        const pageCalls = calls.filter((r) => r.url.includes("page="));
        assertEquals(pageCalls.length, 2); // followed exactly one next_page
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("listAll: surfaces a non-OK page response as an error", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchRouter(
      (req) =>
        req.url.endsWith("/locations")
          ? okLocations()
          : new Response('{"error":{"code":"unauthorized"}}', { status: 401 }),
      async () => {
        await assertRejects(
          () => mod.listAll("/servers", undefined, "t"),
          Error,
          "returned 401",
        );
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

// ---------------------------------------------------------------------------
// waitForAction / waitForStatus
// ---------------------------------------------------------------------------

function action(status: string, extra: Record<string, unknown> = {}): Response {
  return jsonResponse(200, {
    action: { id: 7, command: "start_server", status, ...extra },
  });
}

Deno.test("waitForAction: polls a running action until success", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchQueue(
      [okLocations(), action("running"), action("running"), action("success")],
      async () => {
        const result = await mod.waitForAction(
          7,
          Date.now() + 5000,
          undefined,
          1,
        );
        assertEquals(result.status, "success");
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("waitForAction: throws with the action error code and message", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchQueue(
      [
        okLocations(),
        action("error", {
          error: { code: "action_failed", message: "server is locked" },
        }),
      ],
      async () => {
        await assertRejects(
          () => mod.waitForAction(7, Date.now() + 5000, undefined, 1),
          Error,
          "Action 7 (start_server) failed: action_failed: server is locked",
        );
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("waitForAction: throws action-not-found on 404", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchQueue(
      [okLocations(), jsonResponse(404, { error: { code: "not_found" } })],
      async () => {
        await assertRejects(
          () => mod.waitForAction(7, Date.now() + 5000, undefined, 1),
          Error,
          "Action not found: GET /actions/7 returned 404",
        );
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("waitForAction: times out when the deadline passes", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchRouter(
      (req) =>
        new URL(req.url).pathname === "/v1/locations"
          ? okLocations()
          : action("running"),
      async () => {
        await assertRejects(
          () => mod.waitForAction(7, Date.now() + 20, undefined, 5),
          Error,
          "Action 7 (start_server) timed out with status running",
        );
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("waitForStatus: re-reads until the target status", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchQueue(
      [
        okLocations(),
        jsonResponse(200, { server: { id: 1, status: "starting" } }),
        jsonResponse(200, { server: { id: 1, status: "running" } }),
      ],
      async () => {
        const result = await mod.waitForStatus(
          "/servers",
          1,
          "running",
          Date.now() + 5000,
          undefined,
          1,
        );
        assertEquals(result, { id: 1, status: "running" });
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("waitForStatus: times out with the last status seen", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchRouter(
      (req) =>
        new URL(req.url).pathname === "/v1/locations"
          ? okLocations()
          : jsonResponse(200, { server: { id: 1, status: "stopping" } }),
      async () => {
        await assertRejects(
          () =>
            mod.waitForStatus(
              "/servers",
              1,
              "off",
              Date.now() + 20,
              undefined,
              5,
            ),
          Error,
          "Timed out waiting for /servers/1 to reach status off; last status: stopping",
        );
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("waitForAction: keeps polling through 429 and 5xx", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchQueue(
      [
        okLocations(),
        jsonResponse(429, { error: { code: "rate_limit_exceeded" } }),
        jsonResponse(503, { error: { code: "unavailable" } }),
        action("success"),
      ],
      async () => {
        const result = await mod.waitForAction(
          7,
          Date.now() + 5000,
          undefined,
          1,
        );
        assertEquals(result.status, "success");
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("waitForAction: a transient status at the deadline surfaces it", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchRouter(
      (req) =>
        new URL(req.url).pathname === "/v1/locations"
          ? okLocations()
          : jsonResponse(429, { error: { code: "rate_limit_exceeded" } }),
      async () => {
        await assertRejects(
          () => mod.waitForAction(7, Date.now() + 20, undefined, 5),
          Error,
          "GET /actions/7 still returned 429 at the deadline",
        );
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("waitForAction: a reply without an action throws at once", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchQueue(
      [okLocations(), jsonResponse(200, {})],
      async () => {
        await assertRejects(
          () => mod.waitForAction(7, Date.now() + 5000, undefined, 1),
          Error,
          "GET /actions/7 returned no action",
        );
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("waitForStatus: keeps polling through a 502 and throws on 404", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchQueue(
      [
        okLocations(),
        jsonResponse(502, { error: { code: "bad_gateway" } }),
        jsonResponse(200, { server: { id: 1, status: "off" } }),
      ],
      async () => {
        const result = await mod.waitForStatus(
          "/servers",
          1,
          "off",
          Date.now() + 5000,
          undefined,
          1,
        );
        assertEquals(result, { id: 1, status: "off" });
      },
    );
    await withFetchQueue(
      [jsonResponse(404, { error: { code: "not_found" } })],
      async () => {
        await assertRejects(
          () =>
            mod.waitForStatus(
              "/servers",
              1,
              "off",
              Date.now() + 5000,
              undefined,
              1,
            ),
          Error,
          "Resource not found: GET /servers/1 returned 404",
        );
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("generateHetznerLibFile - imports only explicit or relative specifiers", () => {
  assertEquals(findBareSpecifiers(generateHetznerLibFile()), []);
});

const METRICS_QUERY = {
  type: ["cpu", "network"],
  start: "2026-09-25T06:40:00Z",
  end: "2026-09-25T08:15:00Z",
};

Deno.test("getMetrics: sends repeated type params, start, end and step; returns the metrics object", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  const metrics = {
    start: "2026-09-25T06:40:00Z",
    end: "2026-09-25T08:15:00Z",
    step: 60,
    time_series: { cpu: { values: [[1758782400, "12.5"]] } },
  };
  try {
    await withFetchRouter(
      (req) =>
        req.url.endsWith("/locations")
          ? okLocations()
          : jsonResponse(200, { metrics }),
      async (calls) => {
        const result = await mod.getMetrics(
          "/servers",
          42,
          { ...METRICS_QUERY, step: 60 },
          "t",
        );
        assertEquals(result, metrics);
        const call = calls.find((r) => r.url.includes("/metrics"))!;
        assertEquals(call.method, "GET");
        const url = new URL(call.url);
        assertEquals(url.pathname, "/v1/servers/42/metrics");
        assertEquals(url.searchParams.getAll("type"), ["cpu", "network"]);
        assertEquals(url.searchParams.get("start"), METRICS_QUERY.start);
        assertEquals(url.searchParams.get("end"), METRICS_QUERY.end);
        assertEquals(url.searchParams.get("step"), "60");
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("getMetrics: omits step when it is not given", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchRouter(
      (req) =>
        req.url.endsWith("/locations") ? okLocations() : jsonResponse(200, {
          metrics: { start: "a", end: "b", step: 60, time_series: {} },
        }),
      async (calls) => {
        await mod.getMetrics("/load_balancers", 7, METRICS_QUERY, "t");
        const call = calls.find((r) => r.url.includes("/metrics"))!;
        const url = new URL(call.url);
        assertEquals(url.pathname, "/v1/load_balancers/7/metrics");
        assertEquals(url.searchParams.has("step"), false);
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("getMetrics: throws a not-found error on 404", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    await withFetchRouter(
      (req) =>
        req.url.endsWith("/locations") ? okLocations() : jsonResponse(404, {
          error: { code: "not_found", message: "server not found" },
        }),
      async () => {
        const err = await assertRejects(
          () => mod.getMetrics("/servers", 42, METRICS_QUERY, "t"),
          Error,
        );
        assertStringIncludes(
          err.message,
          "Resource not found: GET /servers/42/metrics returned 404",
        );
      },
    );
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("getMetrics: throws on a 200 reply without a metrics object", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    for (const body of [{}, { metrics: null }, { metrics: [] }, { other: 1 }]) {
      await withFetchRouter(
        (req) =>
          req.url.endsWith("/locations")
            ? okLocations()
            : jsonResponse(200, body),
        async () => {
          const err = await assertRejects(
            () => mod.getMetrics("/servers", 42, METRICS_QUERY, "t"),
            Error,
          );
          assertStringIncludes(
            err.message,
            "GET /servers/42/metrics returned no metrics object",
          );
        },
      );
    }
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("getMetrics: throws on a metrics object without time_series", async () => {
  const restoreToken = withTestToken();
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    for (const ts of [undefined, null, [], "x"]) {
      await withFetchRouter(
        (req) =>
          req.url.endsWith("/locations") ? okLocations() : jsonResponse(200, {
            metrics: { start: "a", end: "b", step: 60, time_series: ts },
          }),
        async () => {
          const err = await assertRejects(
            () => mod.getMetrics("/servers", 42, METRICS_QUERY, "t"),
            Error,
          );
          assertStringIncludes(err.message, "without time_series");
        },
      );
    }
  } finally {
    await cleanup();
    restoreToken();
  }
});

Deno.test("summarizeTimeSeries: max, time of the first peak, mean and sample count", async () => {
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    const s = mod.summarizeTimeSeries({
      cpu: { values: [[0, "10"], [60, "90"], [120, "20"], [180, "90"]] },
    });
    assertEquals(s.cpu, {
      max: 90,
      maxAt: "1970-01-01T00:01:00.000Z",
      avg: 52.5,
      samples: 4,
    });
  } finally {
    await cleanup();
  }
});

Deno.test("summarizeTimeSeries: skips non-numeric values and malformed samples", async () => {
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    const s = mod.summarizeTimeSeries({
      "network.0.bandwidth.in": {
        values: [
          [0, "NaN"],
          [60, ""],
          [120, null],
          "bad",
          [180],
          ["x", "5"],
          [200, []],
          [210, ["7"]],
          [220, { v: 1 }],
          [1e15, "99"],
          [230, "  "],
          [240, "4"],
          [300, "8"],
        ],
      },
    });
    assertEquals(s["network.0.bandwidth.in"], {
      max: 8,
      maxAt: "1970-01-01T00:05:00.000Z",
      avg: 6,
      samples: 2,
    });
  } finally {
    await cleanup();
  }
});

Deno.test("summarizeTimeSeries: null stats for an empty series or one without a values array", async () => {
  const { mod, cleanup } = await importFreshHetznerLib();
  try {
    const empty = { max: null, maxAt: null, avg: null, samples: 0 };
    const s = mod.summarizeTimeSeries({
      a: { values: [] },
      b: {},
      c: { values: "nope" },
      d: null,
      e: { values: [[0, "NaN"]] },
    });
    assertEquals(s, { a: empty, b: empty, c: empty, d: empty, e: empty });
  } finally {
    await cleanup();
  }
});

// ---------------------------------------------------------------------------
// storeDeleted
// ---------------------------------------------------------------------------

type Stored = Record<string, {
  spec?: string;
  gone?: boolean;
  data: Record<string, unknown>;
}>;

/** What storeDeleted writes: "name" when marked as deleted, else "name (all)". */
async function markedBy(
  stored: Stored,
  id: number,
  options: {
    instanceName?: string;
    suffix?: string;
    queryData?: () => Promise<unknown>;
  } = {},
): Promise<string[]> {
  const tmp = await Deno.makeTempFile({ suffix: ".ts" });
  try {
    await Deno.writeTextFile(tmp, generateHetznerLibFile());
    const { storeDeleted } = await import(`file://${tmp}`);
    const written: string[] = [];
    const context = {
      modelId: "m",
      dataOutputOverrides: options.suffix
        ? ["state", "lookupResult", "metrics"].map((specName) => ({
          specName,
          resolvedVarySuffix: options.suffix,
        }))
        : undefined,
      queryData: options.queryData ??
        (() =>
          Promise.resolve(
            Object.entries(stored).map(([name, record]) => ({
              name,
              specName: record.spec ?? "state",
              lifecycle: record.gone ? "deleted" : "active",
              attributes: record.data,
            })),
          )),
      writeResource: (
        _spec: string,
        name: string,
        _data: unknown,
        opts?: { lifecycle?: string },
      ) => {
        written.push(opts?.lifecycle === "deleted" ? name : `${name} (all)`);
        return Promise.resolve({ name });
      },
    };
    await storeDeleted(context, options.instanceName ?? "web", {
      id,
      existed: true,
      status: "deleted",
    });
    return written.sort();
  } finally {
    await Deno.remove(tmp);
  }
}

const fleet: Stored = {
  web: { data: { id: 1, name: "web" } },
  db: { data: { id: 2, name: "db" } },
};

Deno.test("storeDeleted marks only the records with the deleted id", async () => {
  assertEquals(await markedBy(fleet, 1), ["web"]);
  assertEquals(await markedBy(fleet, 2), ["db"], "not the definition's own");
  assertEquals(
    await markedBy({ ...fleet, old: { data: { id: 1, name: "old" } } }, 1),
    ["old", "web"],
    "also one stored under a former name",
  );
});

Deno.test("storeDeleted marks the lookup result and metrics of the resource", async () => {
  const stored: Stored = {
    ...fleet,
    "lookup-web": { spec: "lookupResult", data: { found: true, id: "1" } },
    "metrics-web": { spec: "metrics", data: { time_series: {} } },
    "metrics-db": { spec: "metrics", data: { time_series: {} } },
  };
  assertEquals(await markedBy(stored, 1), ["lookup-web", "metrics-web", "web"]);
  assertEquals(await markedBy(stored, 2), ["db", "metrics-db"]);
  assertEquals(
    await markedBy({
      ...stored,
      "lookup-web": { spec: "lookupResult", data: { found: true, id: "9" } },
      "metrics-web": { ...stored["metrics-web"], gone: true },
    }, 1),
    ["web"],
  );
});

Deno.test("storeDeleted never writes a resource without records over another", async () => {
  assertEquals(await markedBy({}, 1), ["web"]);
  assertEquals(await markedBy(fleet, 3), ["3"]);
  assertEquals(
    await markedBy({ ...fleet, "3": { data: { id: 4, name: "3" } } }, 3),
    ["id-3"],
  );
});

Deno.test("storeDeleted leaves it to swamp when it cannot read the records", async () => {
  assertEquals(
    await markedBy(fleet, 1, {
      queryData: () => Promise.reject(new Error("no")),
    }),
    ["web (all)"],
  );
});

Deno.test("storeDeleted takes a workflow's vary suffix off the names", async () => {
  const stored: Stored = {
    "web-eu": { data: { id: 1, name: "web" } },
    "db-eu": { data: { id: 2, name: "db" } },
    "metrics-web-eu": { spec: "metrics", data: { time_series: {} } },
  };
  assertEquals(await markedBy(stored, 1, { suffix: "eu" }), [
    "metrics-web",
    "web",
  ]);
  assertEquals(
    await markedBy({ "web-prod-eu": { data: { id: 1, name: "web" } } }, 1, {
      suffix: "eu",
    }),
    ["web (all)"],
  );
});
