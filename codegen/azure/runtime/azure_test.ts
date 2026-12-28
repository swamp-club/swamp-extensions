// Tests for the Azure runtime (copied into every generated extension as
// extensions/models/_lib/azure.ts). A local fake ARM endpoint stands in for
// Azure: provider registration, async PUT, polled actions, paging and a token
// endpoint.

import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
} from "@std/assert";
import {
  type BodySpec,
  buildBody,
  createOrReplace,
  deleteResource,
  dropKeys,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  resolveApiVersion,
  type ResourceDescriptor,
  runAction,
  stripUnsupported,
} from "./azure.ts";

/** A body spec that sends the named global arguments (a stand-in schema). */
function pickBody(fields: string[]): BodySpec {
  return {
    schema: {
      parse: (g) => {
        const src = g as Record<string, unknown>;
        return Object.fromEntries(
          fields.filter((f) => src[f] !== undefined).map((f) => [f, src[f]]),
        );
      },
    },
  };
}

interface Seen {
  method: string;
  path: string;
  apiVersion: string | null;
  query: Record<string, string>;
  body: Record<string, unknown> | null;
  auth: string | null;
}

type Handler = (
  req: Request,
  url: URL,
  body: Record<string, unknown> | null,
) => Response | Promise<Response> | null;

const json = (
  status: number,
  body: unknown,
  headers: Record<string, string> = {},
) =>
  new Response(body === null ? null : JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", ...headers },
  });

/**
 * Fake ARM endpoint for Microsoft.Widget. `registered` lists the resource
 * types (and versions) the provider registration reports; `extra` handles
 * requests before the default behaviour.
 */
function fakeArm(
  served: string[],
  options: {
    registered?: Record<string, string[]>;
    extra?: Handler;
    tokenTtl?: number;
  } = {},
) {
  const seen: Seen[] = [];
  const store = new Map<string, Record<string, unknown>>();
  let tokens = 0;
  let base = "";
  const server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen() {} },
    async (req) => {
      const url = new URL(req.url);
      const text = await req.text();
      const body = text && req.headers.get("content-type")?.includes("json")
        ? JSON.parse(text)
        : null;
      seen.push({
        method: req.method,
        path: url.pathname,
        apiVersion: url.searchParams.get("api-version"),
        query: Object.fromEntries(
          [...url.searchParams].filter(([k]) => k !== "api-version"),
        ),
        body,
        auth: req.headers.get("authorization"),
      });
      const p = url.pathname;
      if (p.endsWith("/oauth2/v2.0/token")) {
        const form = new URLSearchParams(text);
        tokens++;
        return json(200, {
          token_type: "Bearer",
          access_token: `cc-${form.get("client_id")}-${tokens}`,
          expires_in: options.tokenTtl ?? 3600,
        });
      }
      if (/\/providers\/Microsoft\.Widget$/.test(p)) {
        const reg = options.registered ?? { widgets: served };
        return json(200, {
          namespace: "Microsoft.Widget",
          resourceTypes: Object.entries(reg).map((
            [resourceType, apiVersions],
          ) => ({ resourceType, apiVersions })),
        });
      }
      const custom = await options.extra?.(req, url, body);
      if (custom) return custom;
      if (p.startsWith("/ops/")) return json(200, { status: "Succeeded" });
      const v = url.searchParams.get("api-version");
      if (v && !served.includes(v)) {
        return json(400, {
          error: { code: "InvalidApiVersion" },
        });
      }
      if (req.method === "PUT") {
        store.set(p, {
          ...body,
          id: p,
          name: p.split("/").pop(),
          properties: { provisioningState: "Succeeded" },
        });
        return json(201, store.get(p), {
          "azure-asyncoperation": `${base}/ops/put`,
          "retry-after": "0",
        });
      }
      if (req.method === "GET") {
        return store.has(p)
          ? json(200, store.get(p))
          : json(404, { error: { code: "ResourceNotFound" } });
      }
      if (req.method === "DELETE") {
        return store.delete(p) ? json(200, null) : json(204, null);
      }
      return json(404, {
        error: { code: "ResourceNotFound", message: `${req.method} ${p}` },
      });
    },
  );
  base = `http://127.0.0.1:${server.addr.port}`;
  return { base, seen, server, store };
}

const RES: ResourceDescriptor = {
  provider: "Microsoft.Widget",
  resourceType: "widgets",
  instancePath:
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/widgets/{widgetName}",
  pathParams: {
    subscriptionId: "subscriptionId",
    resourceGroupName: "resourceGroupName",
    widgetName: "name",
  },
  knownApiVersions: ["2026-01-01", "2025-01-01", "2024-01-01"],
  fieldVersions: [
    ["properties.shiny", "2026-01-01", null],
    ["properties.parts[].colour", "2025-01-01", null],
  ],
};
const COLLECTION =
  "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/widgets";

function op(over: Partial<OpDescriptor>): OpDescriptor {
  return {
    verb: "GET",
    path: RES.instancePath,
    lro: false,
    query: [],
    bodyFields: null,
    bodyArg: null,
    returnsBody: true,
    versions: RES.knownApiVersions,
    ...over,
  };
}

function context(endpoint: string, extra: Record<string, unknown> = {}) {
  const writes: {
    spec: string;
    name: string;
    data: Record<string, unknown>;
  }[] = [];
  const logs: string[] = [];
  const ctx: ModelContext = {
    globalArgs: {
      endpoint,
      accessToken: "test-token",
      subscriptionId: "sub-1",
      resourceGroupName: "rg",
      name: "w1",
      ...extra,
    },
    writeResource: (spec, name, data) => {
      writes.push({ spec, name, data });
      return Promise.resolve({ name });
    },
    logger: {
      info: (msg, props) =>
        logs.push(msg.replace(/\{(\w+)\}/g, (_m, k) => String(props?.[k]))),
    },
  };
  return { ctx, writes, logs };
}

async function withEnv(
  vars: Record<string, string | undefined>,
  fn: () => Promise<void>,
) {
  const saved = Object.fromEntries(
    Object.keys(vars).map((k) => [k, Deno.env.get(k)]),
  );
  try {
    for (const [k, v] of Object.entries(vars)) {
      if (v === undefined) Deno.env.delete(k);
      else Deno.env.set(k, v);
    }
    await fn();
  } finally {
    for (const [k, v] of Object.entries(saved)) {
      if (v === undefined) Deno.env.delete(k);
      else Deno.env.set(k, v);
    }
  }
}

// ------------------------------------------------------------ versions

Deno.test("stripUnsupported removes fields newer than the chosen version, inside arrays too", () => {
  const body: Record<string, unknown> = {
    properties: {
      shiny: true,
      parts: [{ colour: "red", size: 1 }, { size: 2 }],
    },
  };
  const stripped = stripUnsupported(body, "2024-01-01", RES.fieldVersions);
  assertEquals(stripped.sort(), [
    "properties.parts[].colour",
    "properties.shiny",
  ]);
  assertEquals(body, { properties: { parts: [{ size: 1 }, { size: 2 }] } });
  assertEquals(
    stripUnsupported(
      { properties: { shiny: true } },
      "2026-01-01",
      RES.fieldVersions,
    ),
    [],
  );
  assertEquals(
    stripUnsupported({ old: 1 }, "2026-01-01", [["old", null, "2025-06-01"]]),
    ["old"],
  );
});

Deno.test("resolveApiVersion picks the newest shared version, stable first, preview as fallback", async () => {
  const mixed = fakeArm(["2026-06-01-preview", "2025-01-01"]);
  const previewOnly = fakeArm(["2026-06-01-preview", "2025-03-01-preview"]);
  const old = fakeArm(["2025-01-01", "2024-01-01"]);
  try {
    const versions = ["2026-06-01-preview", "2025-03-01-preview", "2025-01-01"];
    assertEquals(
      await resolveApiVersion(context(mixed.base).ctx, RES, op({ versions })),
      "2025-01-01",
    );
    assertEquals(
      await resolveApiVersion(
        context(previewOnly.base).ctx,
        RES,
        op({ versions }),
      ),
      "2026-06-01-preview",
    );
    assertEquals(
      await resolveApiVersion(context(old.base).ctx, RES),
      "2025-01-01",
    );
    const err = await assertRejects(() =>
      resolveApiVersion(
        context(old.base).ctx,
        RES,
        op({
          verb: "POST",
          path: `${RES.instancePath}/new`,
          versions: ["2026-01-01"],
        }),
      )
    );
    assertStringIncludes(String(err), "model has it in [2026-01-01]");
    assertStringIncludes(String(err), "cloud serves [2025-01-01, 2024-01-01]");
  } finally {
    await Promise.all([
      mixed.server.shutdown(),
      previewOnly.server.shutdown(),
      old.server.shutdown(),
    ]);
  }
});

Deno.test("resolveApiVersion falls back to the nearest registered parent type", async () => {
  const arm = fakeArm([], { registered: { widgets: ["2025-01-01"] } });
  try {
    const child: ResourceDescriptor = {
      ...RES,
      resourceType: "widgets/parts/bolts",
    };
    const { ctx, logs } = context(arm.base);
    assertEquals(await resolveApiVersion(ctx, child), "2025-01-01");
    assert(
      logs.some((l) => l.includes("using widgets's versions")),
      logs.join("\n"),
    );
    const unlisted: ResourceDescriptor = { ...RES, resourceType: "gadgets" };
    assertEquals(await resolveApiVersion(ctx, unlisted), "2026-01-01");
  } finally {
    await arm.server.shutdown();
  }
});

// ------------------------------------------------------------ lifecycle

Deno.test("createOrReplace strips fields the chosen version lacks, polls, and stores state", async () => {
  const arm = fakeArm(["2025-01-01", "2024-01-01"]);
  try {
    const { ctx, writes } = context(arm.base, {
      location: "westeurope",
      properties: { shiny: true, parts: [{ colour: "red" }] },
    });
    await createOrReplace(
      ctx,
      RES,
      op({ verb: "PUT", lro: true }),
      pickBody([
        "location",
        "properties",
      ]),
      ["location"],
    );
    const put = arm.seen.find((s) => s.method === "PUT")!;
    assertEquals(put.apiVersion, "2025-01-01");
    assertEquals(put.body, {
      location: "westeurope",
      properties: { parts: [{ colour: "red" }] },
    });
    assert(
      arm.seen.some((s) => s.path === "/ops/put"),
      "async operation was polled",
    );
    assertEquals(writes.at(-1)!.spec, "state");
    assertEquals(writes.at(-1)!.name, "w1");
    assertEquals(
      (ctx.globalArgs.properties as { shiny: boolean }).shiny,
      true,
      "definition not modified",
    );
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("createOrReplace refuses to run without required global arguments", async () => {
  const { ctx } = context("http://127.0.0.1:1");
  await assertRejects(
    () =>
      createOrReplace(ctx, RES, op({ verb: "PUT" }), pickBody(["location"]), [
        "location",
      ]),
    Error,
    "create requires global arguments: location",
  );
});

Deno.test("a PUT answered 200 with Azure-AsyncOperation is polled to the end", async () => {
  let polls = 0;
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) => {
      if (req.method === "PUT") {
        return json(200, {
          id: url.pathname,
          name: "w1",
          properties: { provisioningState: "Updating" },
        }, {
          "azure-asyncoperation": `${url.origin}/ops/slow`,
          "retry-after": "0",
        });
      }
      if (url.pathname === "/ops/slow") {
        return json(200, {
          status: ++polls < 2 ? "InProgress" : "Failed",
          error: { code: "Boom" },
        }, { "retry-after": "0" });
      }
      return null;
    },
  });
  try {
    const { ctx } = context(arm.base);
    await assertRejects(
      () =>
        createOrReplace(
          ctx,
          RES,
          op({ verb: "PUT", lro: true }),
          pickBody([]),
          [],
        ),
      Error,
      "operation Failed",
    );
    assertEquals(polls, 2);
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("polling fails on a 404 status URL and honours a date-form Retry-After", async () => {
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) => {
      if (req.method === "PUT") {
        return json(201, {}, {
          "azure-asyncoperation": `${url.origin}/ops/gone`,
          "retry-after": new Date(Date.now() - 1000).toUTCString(),
        });
      }
      if (url.pathname === "/ops/gone") {
        return json(404, { error: { code: "NotFound" } });
      }
      return null;
    },
  });
  try {
    const { ctx } = context(arm.base);
    await assertRejects(
      () =>
        createOrReplace(
          ctx,
          RES,
          op({ verb: "PUT", lro: true }),
          pickBody([]),
          [],
        ),
      Error,
      "status not found",
    );
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("state with a non-terminal provisioningState is polled until it settles", async () => {
  let gets = 0;
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) => {
      if (req.method === "PUT") {
        return json(200, { id: url.pathname, name: "w1" });
      }
      if (req.method === "GET" && url.pathname.endsWith("/w1")) {
        gets++;
        return json(200, {
          id: url.pathname,
          name: "w1",
          properties: { provisioningState: gets < 2 ? "Creating" : "Failed" },
        });
      }
      return null;
    },
  });
  try {
    const { ctx } = context(arm.base);
    await assertRejects(
      () => createOrReplace(ctx, RES, op({ verb: "PUT" }), pickBody([]), []),
      Error,
      "provisioningState is Failed",
    );
    assertEquals(gets, 2);
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("404 is an error for actions, lists and get; sync and delete tolerate it", async () => {
  const arm = fakeArm(["2026-01-01"]);
  try {
    const { ctx, writes } = context(arm.base, { name: "gone" });
    await assertRejects(
      () =>
        runAction(
          ctx,
          RES,
          op({ verb: "POST", path: `${RES.instancePath}/listKeys` }),
          "listKeys",
          {},
          false,
          "secretResult",
        ),
      Error,
      "404",
    );
    await assertRejects(
      () => listResources(ctx, RES, op({ path: `${COLLECTION}/missing` })),
      Error,
      "404",
    );
    await assertRejects(() => readState(ctx, RES, op({}), false), Error, "404");
    assertEquals(writes.length, 0, "nothing stored for failures");
    await readState(ctx, RES, op({}), true);
    assertEquals(writes.at(-1)!.data.notFound, true);
    await deleteResource(ctx, RES, op({ verb: "DELETE" }));
    assertEquals(writes.at(-1)!.data.status, "not_found");
  } finally {
    await arm.server.shutdown();
  }
});

// ------------------------------------------------------------ actions

Deno.test("runAction maps renamed arguments to wire names and polls Location", async () => {
  let polled = 0;
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) => {
      if (req.method === "POST" && url.pathname.endsWith("/start")) {
        return json(202, null, {
          location: `${url.origin}/locs/start`,
          "retry-after": "0",
        });
      }
      if (url.pathname === "/locs/start") {
        return ++polled < 2
          ? json(202, null, {
            location: `${url.origin}/locs/start`,
            "retry-after": "0",
          })
          : json(200, { started: true });
      }
      return null;
    },
  });
  try {
    const { ctx, writes } = context(arm.base);
    arm.store.set(
      "/subscriptions/sub-1/resourceGroups/rg/providers/Microsoft.Widget/widgets/w1",
      { id: "x", name: "w1" },
    );
    await runAction(
      ctx,
      RES,
      op({
        verb: "POST",
        path: `${RES.instancePath}/start`,
        lro: true,
        query: [{ arg: "force", wire: "force" }],
        bodyFields: [{ arg: "locationArg", wire: "location" }],
      }),
      "start",
      { force: true, locationArg: "eastus", ignored: 1 },
      true,
    );
    const post = arm.seen.find((s) => s.method === "POST")!;
    assertEquals(post.query, { force: "true" });
    assertEquals(post.body, { location: "eastus" });
    assertEquals(polled, 2);
    // The long-running action's final body is kept, then state is refreshed.
    assertEquals(writes.map((w) => [w.spec, w.name]), [["result", "w1-start"], [
      "state",
      "w1",
    ]]);
    assertEquals(writes[0].data.started, true);
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("runAction stores a secret-bearing response under secretResult", async () => {
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) =>
      req.method === "POST" && url.pathname.endsWith("/listSecrets")
        ? json(200, { keys: [{ value: "s3cret" }] })
        : null,
  });
  try {
    const { ctx, writes } = context(arm.base);
    await runAction(
      ctx,
      RES,
      op({ verb: "POST", path: `${RES.instancePath}/listSecrets` }),
      "listSecrets",
      {},
      false,
      "secretResult",
    );
    assertEquals(writes.map((w) => [w.spec, w.name]), [[
      "secretResult",
      "w1-listSecrets",
    ]]);
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("action bodies are not filtered by the PUT field history", async () => {
  const arm = fakeArm(["2024-01-01"], {
    extra: (req) => (req.method === "POST" ? json(200, {}) : null),
  });
  try {
    const { ctx } = context(arm.base);
    await runAction(
      ctx,
      RES,
      op({
        verb: "POST",
        path: `${RES.instancePath}/configure`,
        bodyFields: [{ arg: "properties", wire: "properties" }],
      }),
      "configure",
      { properties: { shiny: true } },
      false,
    );
    assertEquals(arm.seen.find((s) => s.method === "POST")!.body, {
      properties: { shiny: true },
    });
  } finally {
    await arm.server.shutdown();
  }
});

// ------------------------------------------------------------ data names

Deno.test("list stores each item under a name from its ARM ID, so same-named resources don't collide", async () => {
  const arm = fakeArm(["2026-01-01"], {
    extra: (_req, url) => {
      if (!url.pathname.endsWith("/providers/Microsoft.Widget/widgets")) {
        return null;
      }
      const id = (rg: string) =>
        `/subscriptions/sub-1/resourceGroups/${rg}/providers/Microsoft.Widget/widgets/web`;
      return url.searchParams.get("page")
        ? json(200, { value: [{ id: id("prod"), name: "web" }] })
        : json(200, {
          value: [{ id: id("dev"), name: "web" }],
          nextLink:
            `${url.origin}${url.pathname}?api-version=2026-01-01&page=2`,
        });
    },
  });
  try {
    const { ctx, writes } = context(arm.base);
    await listResources(
      ctx,
      RES,
      op({
        path:
          "/subscriptions/{subscriptionId}/providers/Microsoft.Widget/widgets",
        query: [{ arg: "filterArg", wire: "$filter" }],
      }),
      { filterArg: "name eq 'web'" },
    );
    assertEquals(writes.map((w) => [w.spec, w.name]), [[
      "item",
      "dev-providers-Microsoft.Widget-widgets-web",
    ], ["item", "prod-providers-Microsoft.Widget-widgets-web"]]);
    const calls = arm.seen.filter((s) => s.path.endsWith("/widgets"));
    assertEquals(calls[0].query, { $filter: "name eq 'web'" });
    assertEquals(
      calls.at(-1)!.query,
      { page: "2" },
      "nextLink is followed as given",
    );
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("a singleton keeps one state name across create, delete and sync", async () => {
  const arm = fakeArm(["2026-01-01"]);
  try {
    const singleton: ResourceDescriptor = {
      ...RES,
      resourceType: "widgets/settings",
      instancePath: `${RES.instancePath}/settings/default`,
      pathParams: {
        subscriptionId: "subscriptionId",
        resourceGroupName: "resourceGroupName",
        widgetName: "widgetName",
      },
    };
    const { ctx, writes } = context(arm.base, {
      name: undefined,
      widgetName: "w1",
    });
    await createOrReplace(
      ctx,
      singleton,
      op({ verb: "PUT", path: singleton.instancePath }),
      pickBody([]),
      [],
    );
    await deleteResource(
      ctx,
      singleton,
      op({ verb: "DELETE", path: singleton.instancePath }),
    );
    await readState(ctx, singleton, op({ path: singleton.instancePath }), true);
    assertEquals(new Set(writes.map((w) => w.name)), new Set(["default"]));
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("path arguments of . or .. are rejected", async () => {
  const arm = fakeArm(["2026-01-01"]);
  try {
    const { ctx } = context(arm.base, { name: ".." });
    await assertRejects(
      () => readState(ctx, RES, op({}), true),
      Error,
      "must not be . or ..",
    );
    assertEquals(
      arm.seen.filter((s) => s.path.includes("/widgets")).length,
      0,
      "nothing sent",
    );
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("extension-scope paths keep the slashes of the scope resource ID", async () => {
  const arm = fakeArm(["2026-01-01"]);
  try {
    const ext: ResourceDescriptor = {
      ...RES,
      instancePath: "/{scope}/providers/Microsoft.Widget/widgets/{widgetName}",
      pathParams: { scope: "scope", widgetName: "name" },
    };
    const { ctx } = context(arm.base, {
      scope: "/subscriptions/sub-1/resourceGroups/rg",
    });
    await createOrReplace(
      ctx,
      ext,
      op({ verb: "PUT", path: ext.instancePath }),
      pickBody([]),
      [],
    );
    assertEquals(
      arm.seen.find((s) => s.method === "PUT")!.path,
      "/subscriptions/sub-1/resourceGroups/rg/providers/Microsoft.Widget/widgets/w1",
    );
  } finally {
    await arm.server.shutdown();
  }
});

// ------------------------------------------------------------ auth

Deno.test("client-credential tokens near expiry are refreshed, and a 401 refreshes once", async () => {
  let rejectNext = false;
  const arm = fakeArm(["2026-01-01"], {
    tokenTtl: 60, // inside the refresh margin, so never reused
    extra: (req) => {
      if (rejectNext && req.url.includes("/widgets/")) {
        rejectNext = false;
        return json(401, { error: { code: "ExpiredAuthenticationToken" } });
      }
      return null;
    },
  });
  try {
    await withEnv({
      AZURE_ACCESS_TOKEN: undefined,
      AZURE_TENANT_ID: "tenant-1",
      AZURE_CLIENT_ID: "app-1",
      AZURE_CLIENT_SECRET: "pw",
      AZURE_AUTHORITY_HOST: arm.base,
    }, async () => {
      const tokenCalls = () =>
        arm.seen.filter((s) => s.path === "/tenant-1/oauth2/v2.0/token").length;
      const { ctx, writes } = context(arm.base, { accessToken: undefined });
      await readState(ctx, RES, op({}), true);
      const afterFirst = tokenCalls();
      assert(afterFirst >= 1, "token endpoint was called");
      rejectNext = true;
      await readState(ctx, RES, op({}), true);
      assertEquals(
        writes.at(-1)!.data.notFound,
        true,
        "succeeded after the retry",
      );
      assert(
        tokenCalls() >= afterFirst + 2,
        "a new token for the call and another after the 401",
      );
    });
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("an explicit access token is never refreshed", async () => {
  const arm = fakeArm(["2026-01-01"], {
    extra: (
      req,
    ) => (req.url.includes("/widgets/")
      ? json(401, { error: { code: "InvalidAuthenticationToken" } })
      : null),
  });
  try {
    const { ctx } = context(arm.base, { accessToken: "fixed" });
    await assertRejects(() => readState(ctx, RES, op({}), true), Error, "401");
    assertEquals(arm.seen.filter((s) => s.path.includes("oauth2")).length, 0);
    assertEquals(
      arm.seen.filter((s) => s.path.includes("/widgets/")).length,
      1,
      "no retry",
    );
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("extension resources under different parents get different item names", async () => {
  const lock = (vm: string) =>
    `/subscriptions/sub-1/resourceGroups/rg/providers/Microsoft.Compute/virtualMachines/${vm}/providers/Microsoft.Authorization/locks/nodelete`;
  const arm = fakeArm(["2026-01-01"], {
    extra: (_req, url) =>
      url.pathname.endsWith("/widgets")
        ? json(200, { value: [{ id: lock("vm1") }, { id: lock("vm2") }] })
        : null,
  });
  try {
    const { ctx, writes } = context(arm.base);
    await listResources(ctx, RES, op({ path: COLLECTION }));
    assertEquals(new Set(writes.map((w) => w.name)).size, 2);
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("delete sends its body arguments", async () => {
  const arm = fakeArm(["2026-01-01"], {
    extra: (req) => (req.method === "DELETE" ? json(200, null) : null),
  });
  try {
    const { ctx } = context(arm.base);
    await deleteResource(
      ctx,
      RES,
      op({ verb: "DELETE", bodyFields: [{ arg: "forceArg", wire: "force" }] }),
      {
        forceArg: true,
      },
    );
    assertEquals(arm.seen.find((s) => s.method === "DELETE")!.body, {
      force: true,
    });
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("an action that removes its resource records notFound instead of failing", async () => {
  const arm = fakeArm(["2026-01-01"], {
    extra: (
      req,
      url,
    ) => (req.method === "POST" && url.pathname.endsWith("/purge")
      ? json(200, null)
      : null),
  });
  try {
    const { ctx, writes } = context(arm.base);
    await runAction(
      ctx,
      RES,
      op({
        verb: "POST",
        path: `${RES.instancePath}/purge`,
        returnsBody: false,
      }),
      "purge",
      {},
      true,
    );
    assertEquals(writes.at(-1)!.data.notFound, true);
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("failed states other than Failed fail at once; unknown final states stop polling", async () => {
  for (
    const [state, fails] of [["UpgradeFailed", true], [
      "Disabled",
      false,
    ]] as const
  ) {
    const arm = fakeArm(["2026-01-01"], {
      extra: (req, url) =>
        req.method === "PUT" || req.method === "GET"
          ? json(200, {
            id: url.pathname,
            name: "w1",
            properties: { provisioningState: state },
          })
          : null,
    });
    try {
      const { ctx } = context(arm.base);
      const run = () =>
        createOrReplace(ctx, RES, op({ verb: "PUT" }), pickBody([]), []);
      if (fails) {
        await assertRejects(run, Error, `provisioningState is ${state}`);
      } else await run();
      assertEquals(
        arm.seen.filter((s) => s.method === "GET" && s.path.endsWith("/w1"))
          .length,
        1,
      );
    } finally {
      await arm.server.shutdown();
    }
  }
});

Deno.test("a status URL that keeps failing stops polling with its error", async () => {
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) => {
      if (req.method === "PUT") {
        return json(202, null, {
          location: `${url.origin}/locs/broken`,
          "retry-after": "0",
        });
      }
      if (url.pathname === "/locs/broken") {
        return json(500, { error: { code: "OperationFailed" } }, {
          "retry-after": "0",
        });
      }
      return null;
    },
  });
  try {
    const { ctx } = context(arm.base);
    await assertRejects(
      () =>
        createOrReplace(
          ctx,
          RES,
          op({ verb: "PUT", lro: true }),
          pickBody([]),
          [],
        ),
      Error,
      "OperationFailed",
    );
    assertEquals(arm.seen.filter((s) => s.path === "/locs/broken").length, 10);
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("paged action results are followed and merged", async () => {
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) => {
      if (req.method === "POST") {
        return json(200, {
          value: [{ n: 1 }],
          nextLink: `${url.origin}/pages/2`,
        });
      }
      if (url.pathname === "/pages/2") return json(200, { value: [{ n: 2 }] });
      return null;
    },
  });
  try {
    const { ctx, writes } = context(arm.base);
    await runAction(
      ctx,
      RES,
      op({ verb: "POST", path: `${RES.instancePath}/listThings` }),
      "listThings",
      {},
      false,
    );
    assertEquals(writes[0].data, { value: [{ n: 1 }, { n: 2 }] });
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("operations fill differently spelled and operation-only path parameters", async () => {
  const arm = fakeArm(["2026-01-01"], {
    extra: (req) => (req.method === "POST" ? json(200, {}) : null),
  });
  try {
    const { ctx } = context(arm.base);
    await runAction(
      ctx,
      RES,
      op({
        verb: "POST",
        path:
          "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/widgets/{widget}/routes/{routeName}/refresh",
        pathArgs: { widget: "name", routeName: "routeName" },
      }),
      "refresh",
      { routeName: "r1" },
      false,
    );
    assertEquals(
      arm.seen.find((s) => s.method === "POST")!.path,
      "/subscriptions/sub-1/resourceGroups/rg/providers/Microsoft.Widget/widgets/w1/routes/r1/refresh",
    );
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("header arguments are sent (If-Match)", async () => {
  const seenHeaders: (string | null)[] = [];
  const arm = fakeArm(["2026-01-01"], {
    extra: (req) => {
      if (req.method === "PUT") seenHeaders.push(req.headers.get("if-match"));
      return null;
    },
  });
  try {
    const { ctx } = context(arm.base);
    await createOrReplace(
      ctx,
      RES,
      op({
        verb: "PUT",
        lro: true,
        headers: [{ arg: "ifMatch", wire: "If-Match" }],
      }),
      pickBody([]),
      [],
      { ifMatch: "*" },
    );
    assertEquals(seenHeaders, ["*"]);
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("the ARM token is not sent to another host named by a response", async () => {
  let foreignAuth: string | null = "unset";
  const foreign = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen() {} },
    (req) => {
      foreignAuth = req.headers.get("authorization");
      return json(200, { done: true });
    },
  );
  const arm = fakeArm(["2026-01-01"], {
    extra: (req) =>
      req.method === "POST"
        ? json(202, null, {
          location: `http://127.0.0.1:${foreign.addr.port}/result`,
          "retry-after": "0",
        })
        : null,
  });
  try {
    const { ctx, writes } = context(arm.base);
    await runAction(
      ctx,
      RES,
      op({ verb: "POST", path: `${RES.instancePath}/export`, lro: true }),
      "export",
      {},
      false,
    );
    assertEquals(foreignAuth, null);
    assertEquals(writes[0].data, { done: true });
  } finally {
    await Promise.all([arm.server.shutdown(), foreign.shutdown()]);
  }
});

Deno.test("network failures while polling are retried, then reported", async () => {
  const closed = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen() {} },
    () => json(200, {}),
  );
  const deadPort = closed.addr.port;
  await closed.shutdown();
  const arm = fakeArm(["2026-01-01"], {
    extra: (req) =>
      req.method === "PUT"
        ? json(202, null, {
          location: `http://127.0.0.1:${deadPort}/gone`,
          "retry-after": "0",
        })
        : null,
  });
  try {
    await withEnv({ AZURE_POLL_SECONDS: "0" }, async () => {
      const { ctx } = context(arm.base);
      await assertRejects(
        () =>
          createOrReplace(
            ctx,
            RES,
            op({ verb: "PUT", lro: true }),
            pickBody([]),
            [],
          ),
        Error,
        "NetworkError",
      );
    });
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("models without a subscription read the tenant-level provider registration", async () => {
  const arm = fakeArm(["2026-01-01"]);
  try {
    await withEnv({ AZURE_SUBSCRIPTION_ID: undefined }, async () => {
      const { ctx } = context(arm.base, { subscriptionId: undefined });
      assertEquals(await resolveApiVersion(ctx, RES), "2026-01-01");
    });
    assertEquals(arm.seen.map((s) => s.path), ["/providers/Microsoft.Widget"]);
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("a purge whose first re-read still shows Deleting records notFound", async () => {
  let gets = 0;
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) => {
      if (req.method === "POST") return json(200, null);
      if (req.method === "GET" && url.pathname.endsWith("/w1")) {
        return ++gets === 1
          ? json(200, {
            id: url.pathname,
            name: "w1",
            properties: { provisioningState: "Deleting" },
          })
          : json(404, { error: { code: "ResourceNotFound" } });
      }
      return null;
    },
  });
  try {
    await withEnv({ AZURE_POLL_SECONDS: "0" }, async () => {
      const { ctx, writes } = context(arm.base);
      await runAction(
        ctx,
        RES,
        op({
          verb: "POST",
          path: `${RES.instancePath}/purge`,
          returnsBody: false,
        }),
        "purge",
        {},
        true,
      );
      assertEquals(writes.at(-1)!.data.notFound, true);
    });
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("a scalar action result is stored wrapped as { value }", async () => {
  const arm = fakeArm(["2026-01-01"], {
    extra: (
      req,
    ) => (req.method === "POST"
      ? json(200, "https://example.invalid/package.zip?sig=x")
      : null),
  });
  try {
    const { ctx, writes } = context(arm.base);
    await runAction(
      ctx,
      RES,
      op({
        verb: "POST",
        path: `${RES.instancePath}/generatevpnclientpackage`,
      }),
      "pkg",
      {},
      false,
    );
    assertEquals(writes[0].data, {
      value: "https://example.invalid/package.zip?sig=x",
    });
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("list sends its header arguments", async () => {
  let cache: string | null = null;
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) => {
      if (!url.pathname.endsWith("/widgets")) return null;
      cache = req.headers.get("cache-control");
      return json(200, { value: [] });
    },
  });
  try {
    const { ctx } = context(arm.base);
    await listResources(
      ctx,
      RES,
      op({
        path: COLLECTION,
        headers: [{ arg: "cacheControl", wire: "Cache-Control" }],
      }),
      {
        cacheControl: "no-cache",
      },
    );
    assertEquals(cache, "no-cache");
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("an action on a resource already Failed stores its state instead of failing", async () => {
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) => {
      if (req.method === "POST") return json(200, null);
      if (req.method === "GET" && url.pathname.endsWith("/w1")) {
        return json(200, {
          id: url.pathname,
          name: "w1",
          properties: { provisioningState: "Failed" },
        });
      }
      return null;
    },
  });
  try {
    const { ctx, writes, logs } = context(arm.base);
    await runAction(
      ctx,
      RES,
      op({
        verb: "POST",
        path: `${RES.instancePath}/powerOff`,
        returnsBody: false,
      }),
      "powerOff",
      {},
      true,
    );
    assertEquals(
      (writes.at(-1)!.data.properties as { provisioningState: string })
        .provisioningState,
      "Failed",
    );
    assert(logs.some((l) => l.includes("provisioningState is Failed")));
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("a throttled read after a successful write is retried", async () => {
  let gets = 0;
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) => {
      if (
        req.method === "GET" && url.pathname.endsWith("/w1") && ++gets === 1
      ) {
        return json(429, { error: { code: "TooManyRequests" } }, {
          "retry-after": "0",
        });
      }
      return null;
    },
  });
  try {
    const { ctx, writes } = context(arm.base);
    await createOrReplace(
      ctx,
      RES,
      op({ verb: "PUT", lro: true }),
      pickBody([]),
      [],
    );
    assertEquals(writes.at(-1)!.data.name, "w1");
    assertEquals(gets, 2);
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("a status URL that never answers times out and is retried, then reported", async () => {
  const hang = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen() {} },
    () =>
      // Answers long after the client's timeout; resolves so shutdown can finish.
      new Promise<Response>((resolve) =>
        setTimeout(() => resolve(json(200, {})), 1500)
      ),
  );
  const arm = fakeArm(["2026-01-01"], {
    extra: (req) =>
      req.method === "PUT"
        ? json(202, null, {
          location: `http://127.0.0.1:${hang.addr.port}/stuck`,
          "retry-after": "0",
        })
        : null,
  });
  try {
    await withEnv({
      AZURE_POLL_SECONDS: "0",
      AZURE_REQUEST_TIMEOUT_SECONDS: "0.05",
    }, async () => {
      const { ctx } = context(arm.base);
      await assertRejects(
        () =>
          createOrReplace(
            ctx,
            RES,
            op({ verb: "PUT", lro: true }),
            pickBody([]),
            [],
          ),
        Error,
        "NetworkError",
      );
    });
  } finally {
    await arm.server.shutdown();
    await hang.shutdown();
  }
});

Deno.test("extension scopes reject encoded dot segments and encode the rest", async () => {
  const arm = fakeArm(["2026-01-01"]);
  try {
    const ext: ResourceDescriptor = {
      ...RES,
      instancePath: "/{scope}/providers/Microsoft.Widget/widgets/{widgetName}",
      pathParams: { scope: "scope", widgetName: "name" },
    };
    const bad = context(arm.base, {
      scope: "subscriptions/s/resourceGroups/a/%2e%2e/b",
    });
    await assertRejects(
      () => readState(bad.ctx, ext, op({ path: ext.instancePath }), true),
      Error,
      ". or ..",
    );
    const odd = context(arm.base, {
      scope: "subscriptions/s/resourceGroups/a?b",
    });
    await readState(odd.ctx, ext, op({ path: ext.instancePath }), true);
    assert(
      arm.seen.some((s) => s.path.includes("/resourceGroups/a%3Fb/")),
      "? is encoded",
    );
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("a field first seen in a preview is never sent to a stable version", () => {
  const body = { properties: { x: 1 } };
  assertEquals(
    stripUnsupported(body, "2023-06-01", [[
      "properties.x",
      "2023-01-01-preview",
      null,
    ]]),
    ["properties.x"],
  );
  assertEquals(
    stripUnsupported({ properties: { x: 1 } }, "2024-01-01-preview", [[
      "properties.x",
      "2023-01-01-preview",
      null,
    ]]),
    [],
  );
});

Deno.test("buildBody parses the globals, sends a raw argument as is, or sends nothing", () => {
  const g = { a: 1, b: [1, 2], accessToken: "t" };
  const only = (keys: string[]) => ({
    parse: (v: unknown) =>
      Object.fromEntries(
        Object.entries(v as Record<string, unknown>).filter(([k]) =>
          keys.includes(k)
        ),
      ),
  });
  assertEquals(buildBody({ schema: only(["a"]) }, g), { a: 1 });
  assertEquals(buildBody({ raw: "b" }, g), [1, 2]);
  assertEquals(buildBody({}, g), undefined);
});

Deno.test("dropKeys removes only the named keys of an object", () => {
  assertEquals(dropKeys(["seed"])({ seed: 1, mode: "x" }), { mode: "x" });
  assertEquals(dropKeys(["seed"])([1]), [1]);
  assertEquals(dropKeys(["seed"])(null), null);
});

Deno.test("patchResource sends the update body and stores the state read back", async () => {
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) =>
      req.method === "PATCH"
        ? json(200, { id: url.pathname, name: "w1" })
        : req.method === "GET"
        ? json(200, {
          id: url.pathname,
          name: "w1",
          properties: { provisioningState: "Succeeded" },
        })
        : null,
  });
  try {
    const { ctx, writes } = context(arm.base, {
      tags: { a: "1" },
      location: "westeurope",
    });
    await patchResource(ctx, RES, op({ verb: "PATCH" }), pickBody(["tags"]));
    const patch = arm.seen.find((s) => s.method === "PATCH")!;
    assertEquals(patch.body, { tags: { a: "1" } });
    assertEquals(writes.at(-1)!.data.name, "w1");
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("buildBody works when global arguments hold values structuredClone refuses", () => {
  const g = { a: { b: 1 }, wrapper: () => "not cloneable" };
  const body = buildBody({
    schema: { parse: (v) => ({ a: (v as { a: unknown }).a }) },
  }, g) as { a: { b: number } };
  assertEquals(body, { a: { b: 1 } });
  // A copy: changing it doesn't touch the global arguments.
  body.a.b = 2;
  assertEquals(g.a.b, 1);
});

Deno.test("a throttled read of a finished operation's result is retried", async () => {
  let reads = 0;
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) => {
      if (req.method === "POST") {
        return json(202, null, {
          "azure-asyncoperation": `${arm.base}/ops/done`,
          location: `${arm.base}/results/r1`,
          "retry-after": "0",
        });
      }
      if (url.pathname === "/results/r1") {
        return ++reads === 1
          ? json(429, { error: { code: "TooManyRequests" } }, {
            "retry-after": "0",
          })
          : json(200, { value: "ready" });
      }
      return null;
    },
  });
  try {
    await withEnv({ AZURE_POLL_SECONDS: "0" }, async () => {
      const { ctx, writes } = context(arm.base);
      await runAction(
        ctx,
        RES,
        op({ verb: "POST", path: `${RES.instancePath}/export`, lro: true }),
        "export",
        {},
        false,
      );
      assertEquals(writes[0].data, { value: "ready" });
      assertEquals(reads, 2);
    });
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("API versions match the registration case-insensitively", async () => {
  const arm = fakeArm(["2026-01-01-preview"], {
    registered: { widgets: ["2026-01-01-Preview"] },
  });
  try {
    const { ctx } = context(arm.base);
    assertEquals(
      await resolveApiVersion(ctx, {
        ...RES,
        knownApiVersions: ["2026-01-01-preview"],
      }),
      "2026-01-01-preview",
    );
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("a settled state that ends in 'ing' (Warning) is not waited on", async () => {
  let gets = 0;
  const arm = fakeArm(["2026-01-01"], {
    extra: (req, url) => {
      if (req.method === "GET" && url.pathname.endsWith("/w1")) {
        gets++;
        return json(200, {
          id: url.pathname,
          name: "w1",
          properties: { provisioningState: "Warning" },
        });
      }
      return null;
    },
  });
  try {
    await withEnv({ AZURE_POLL_SECONDS: "0" }, async () => {
      const { ctx, writes } = context(arm.base);
      await createOrReplace(ctx, RES, op({ verb: "PUT" }), pickBody([]), []);
      assertEquals(gets, 1);
      assertEquals(
        (writes.at(-1)!.data.properties as { provisioningState: string })
          .provisioningState,
        "Warning",
      );
    });
  } finally {
    await arm.server.shutdown();
  }
});

// ------------------------------------------------- served-version retry

/** A provider-level descriptor: a type the registration doesn't list. */
const CHECK: ResourceDescriptor = {
  provider: "Microsoft.Widget",
  resourceType: "checkNameAvailability",
  instancePath: "/providers/Microsoft.Widget/provider",
  pathParams: { subscriptionId: "subscriptionId" },
  knownApiVersions: ["2027-01-01", "2026-01-01", "2025-01-01"],
  fieldVersions: [],
};
const CHECK_OP = op({
  verb: "POST",
  path:
    "/subscriptions/{subscriptionId}/providers/Microsoft.Widget/checkNameAvailability",
  versions: ["2027-01-01", "2026-06-01-preview", "2026-01-01", "2025-01-01"],
  bodyFields: [{ arg: "name", wire: "name" }],
});
/** Refuses any version but 2025-01-01 and 2026-01-01, naming them, as ARM does. */
const refuseUnserved: Handler = (_req, url) => {
  if (!url.pathname.endsWith("/checkNameAvailability")) return null;
  const v = url.searchParams.get("api-version") ?? "";
  return ["2025-01-01", "2026-01-01"].includes(v)
    ? json(200, { nameAvailable: true, apiVersion: v })
    : json(400, {
      error: {
        code: "NoRegisteredProviderFound",
        message:
          `No registered resource provider found for location 'westus' and API version '${v}' for type 'checkNameAvailability'. The supported api-versions are '2024-01-01, 2025-01-01, 2026-01-01'. The supported locations are 'westus'.`,
      },
    });
};

Deno.test("an unserved API version is retried once with the newest the cloud and the model share", async () => {
  // The registration lists no checkNameAvailability: the model's newest
  // stable version is a guess the cloud refuses, naming what it serves.
  const arm = fakeArm(["2026-01-01"], { extra: refuseUnserved });
  try {
    const { ctx, writes, logs } = context(arm.base);
    await runAction(ctx, CHECK, CHECK_OP, "checkNameAvailability", {
      name: "w1",
    }, false);
    const posts = arm.seen.filter((s) => s.method === "POST");
    assertEquals(posts.map((p) => p.apiVersion), ["2027-01-01", "2026-01-01"]);
    assertEquals(posts[1].body, { name: "w1" });
    assertEquals(writes[0].data.apiVersion, "2026-01-01");
    assert(
      logs.some((l) =>
        l.includes("2027-01-01 is not served") &&
        l.includes("retrying with 2026-01-01")
      ),
      logs.join("\n"),
    );
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("no retry when the error names no versions, or none is shared", async () => {
  const other = fakeArm(["2026-01-01"], {
    extra: (_req, url) =>
      url.pathname.endsWith("/checkNameAvailability")
        ? json(400, {
          error: { code: "InvalidRequestContent", message: "name is required" },
        })
        : null,
  });
  try {
    const { ctx } = context(other.base);
    await assertRejects(
      () => runAction(ctx, CHECK, CHECK_OP, "checkNameAvailability", {}, false),
      Error,
      "name is required",
    );
    assertEquals(other.seen.filter((s) => s.method === "POST").length, 1);
  } finally {
    await other.server.shutdown();
  }
  // The cloud serves only versions the model doesn't know: its error stands.
  const disjoint = fakeArm(["2026-01-01"], { extra: refuseUnserved });
  try {
    const { ctx } = context(disjoint.base);
    await assertRejects(
      () =>
        runAction(
          ctx,
          CHECK,
          { ...CHECK_OP, versions: ["2027-01-01", "2023-01-01"] },
          "checkNameAvailability",
          {},
          false,
        ),
      Error,
      "NoRegisteredProviderFound",
    );
    assertEquals(disjoint.seen.filter((s) => s.method === "POST").length, 1);
  } finally {
    await disjoint.server.shutdown();
  }
});

Deno.test("a retry strips the body for its own version, not the refused one's", async () => {
  // A field the newest version removed: stripped for the refused guess,
  // sent again at the version the retry uses.
  const GIZMO: ResourceDescriptor = {
    ...RES,
    resourceType: "gizmos",
    instancePath: RES.instancePath.replace(
      "widgets/{widgetName}",
      "gizmos/{widgetName}",
    ),
    knownApiVersions: ["2027-01-01", "2026-01-01"],
    fieldVersions: [["properties.legacy", null, "2027-01-01"]],
  };
  // Reads are served at either version; only the PUT refuses the guess.
  const arm = fakeArm(["2026-01-01", "2027-01-01"], {
    // The registration lists widgets only: gizmos is a guess.
    registered: { widgets: ["2026-01-01"] },
    extra: (req, url) => {
      if (req.method !== "PUT" || !url.pathname.includes("/gizmos/")) {
        return null;
      }
      return url.searchParams.get("api-version") === "2026-01-01"
        ? null
        : json(400, {
          error: {
            code: "NoRegisteredProviderFound",
            message:
              "No registered resource provider found for API version '2027-01-01' for type 'gizmos'. The supported api-versions are '2026-01-01'.",
          },
        });
    },
  });
  try {
    const { ctx } = context(arm.base, {
      location: "westus",
      properties: { legacy: true },
    });
    await createOrReplace(
      ctx,
      GIZMO,
      op({
        verb: "PUT",
        path: GIZMO.instancePath,
        versions: GIZMO.knownApiVersions,
      }),
      pickBody(["location", "properties"]),
      ["location"],
    );
    const puts = arm.seen.filter((s) => s.method === "PUT");
    assertEquals(puts.map((p) => p.apiVersion), ["2027-01-01", "2026-01-01"]);
    assertEquals((puts[0].body as { properties: unknown }).properties, {});
    assertEquals((puts[1].body as { properties: unknown }).properties, {
      legacy: true,
    });
  } finally {
    await arm.server.shutdown();
  }
});

// ------------------------------------------------- spanning path parameters

const ANY =
  "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/roleAssignments";
const AUTH: ResourceDescriptor = {
  // The test server registers Microsoft.Widget; the path is what's tested.
  provider: "Microsoft.Widget",
  resourceType: "widgets",
  instancePath: "/providers/Microsoft.Authorization/provider",
  pathParams: { subscriptionId: "subscriptionId" },
  knownApiVersions: ["2022-04-01"],
  fieldVersions: [],
};
const anyOp = op({
  path: ANY,
  versions: ["2022-04-01"],
  pathArgs: {
    resourceGroupName: "resourceGroupName",
    resourceProviderNamespace: "resourceProviderNamespace",
    parentResourcePath: "parentResourcePath",
    resourceType: "resourceType",
    resourceName: "resourceName",
  },
  spanArgs: ["parentResourcePath", "resourceType"],
});

Deno.test("a spanning path parameter fills several segments, or none", async () => {
  const arm = fakeArm(["2022-04-01"], {
    extra: (_req, url) =>
      url.pathname.endsWith("/roleAssignments")
        ? json(200, { value: [] })
        : null,
  });
  try {
    const { ctx } = context(arm.base);
    const base = {
      resourceGroupName: "rg",
      resourceProviderNamespace: "Microsoft.Compute",
    };
    // A top-level resource: parentResourcePath is empty.
    await runAction(ctx, AUTH, anyOp, "list", {
      ...base,
      parentResourcePath: "",
      resourceType: "virtualMachines",
      resourceName: "vm1",
    }, false);
    // A child: parentResourcePath spans two segments.
    await runAction(ctx, AUTH, anyOp, "list", {
      ...base,
      resourceProviderNamespace: "Microsoft.Sql",
      parentResourcePath: "servers/s 1",
      resourceType: "databases",
      resourceName: "db1",
    }, false);
    assertEquals(
      arm.seen.filter((s) => s.path.endsWith("/roleAssignments")).map((s) =>
        s.path
      ),
      [
        "/subscriptions/sub-1/resourceGroups/rg/providers/Microsoft.Compute/virtualMachines/vm1/providers/Microsoft.Authorization/roleAssignments",
        "/subscriptions/sub-1/resourceGroups/rg/providers/Microsoft.Sql/servers/s%201/databases/db1/providers/Microsoft.Authorization/roleAssignments",
      ],
    );
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("a spanning parameter refuses . and ..; an ordinary one stays one segment", async () => {
  const arm = fakeArm(["2022-04-01"], {
    extra: (_req, url) =>
      url.pathname.includes("/roleAssignments")
        ? json(200, { value: [] })
        : null,
  });
  try {
    const { ctx } = context(arm.base);
    await assertRejects(
      () =>
        runAction(ctx, AUTH, anyOp, "list", {
          resourceGroupName: "rg",
          resourceProviderNamespace: "Microsoft.Sql",
          parentResourcePath: "servers/../../x",
          resourceType: "databases",
          resourceName: "db1",
        }, false),
      Error,
      "must not contain . or .. segments",
    );
    // resourceName is no spanning parameter: its slash is encoded.
    await runAction(ctx, AUTH, anyOp, "list", {
      resourceGroupName: "rg",
      resourceProviderNamespace: "Microsoft.Compute",
      parentResourcePath: "",
      resourceType: "virtualMachines",
      resourceName: "a/b",
    }, false);
    assertStringIncludes(
      arm.seen.at(-1)!.path,
      "/virtualMachines/a%2Fb/providers/",
    );
  } finally {
    await arm.server.shutdown();
  }
});

Deno.test("only parentResourcePath may be empty; a slash alone fills nothing", async () => {
  const arm = fakeArm(["2022-04-01"], {
    extra: (_req, url) =>
      url.pathname.includes("/roleAssignments")
        ? json(200, { value: [] })
        : null,
  });
  try {
    const { ctx } = context(arm.base);
    const base = {
      resourceGroupName: "rg",
      resourceProviderNamespace: "Microsoft.Compute",
      parentResourcePath: "",
      resourceType: "virtualMachines",
      resourceName: "vm1",
    };
    for (
      const bad of [{ resourceType: "" }, { resourceType: "/" }, {
        resourceProviderNamespace: "",
      }]
    ) {
      await assertRejects(
        () => runAction(ctx, AUTH, anyOp, "list", { ...base, ...bad }, false),
        Error,
        "is required for this method",
      );
    }
    // A namespace is one segment: its slash is encoded.
    await runAction(ctx, AUTH, anyOp, "list", {
      ...base,
      resourceProviderNamespace: "a/b",
    }, false);
    assertStringIncludes(
      arm.seen.at(-1)!.path,
      "/providers/a%2Fb/virtualMachines/vm1/",
    );
  } finally {
    await arm.server.shutdown();
  }
});

// ------------------------------------------------ marking deleted records

const WIDGET =
  "/subscriptions/sub-1/resourceGroups/rg/providers/Microsoft.Widget/widgets/";

type Stored = Record<
  string,
  { spec?: string; gone?: boolean; data: Record<string, unknown> }
>;

/** Deletes w1 and returns the writes, with those marked as deleted. */
async function deleteW1(
  stored: Stored,
  options: {
    status?: number;
    suffix?: string;
    queryData?: null | (() => Promise<unknown[]>);
  } = {},
) {
  const arm = fakeArm(["2026-01-01"], {
    extra: (req) =>
      req.method === "DELETE"
        ? new Response(null, { status: options.status ?? 200 })
        : null,
  });
  try {
    const { ctx } = context(arm.base);
    const writes: {
      spec: string;
      name: string;
      data: Record<string, unknown>;
      marked: boolean;
    }[] = [];
    await deleteResource(
      {
        ...ctx,
        modelId: "m",
        dataOutputOverrides: options.suffix
          ? ["state", "item"].map((specName) => ({
            specName,
            resolvedVarySuffix: options.suffix,
          }))
          : undefined,
        queryData: options.queryData === null
          ? undefined
          : options.queryData ?? (() =>
            Promise.resolve(
              Object.entries(stored).map(([name, r]) => ({
                name,
                specName: r.spec ?? "item",
                lifecycle: r.gone ? "deleted" : "active",
                attributes: r.data,
              })),
            )),
        writeResource: (spec, name, data, opts) => {
          writes.push({
            spec,
            name,
            data,
            marked: opts?.lifecycle === "deleted",
          });
          return Promise.resolve({ name });
        },
      },
      RES,
      op({ verb: "DELETE" }),
    );
    return writes;
  } finally {
    await arm.server.shutdown();
  }
}

/** The names marked as deleted, or "all" when swamp is left to mark them. */
async function markedBy(...args: Parameters<typeof deleteW1>) {
  const writes = await deleteW1(...args);
  return writes.some((w) => !w.marked) ? "all" : writes.map((w) => w.name);
}

const LISTED: Stored = {
  w1: { spec: "state", data: { id: `${WIDGET}w1`, name: "w1" } },
  "rg-w1": { data: { id: `${WIDGET}w1`, name: "w1" } },
  "rg-w2": { data: { id: `${WIDGET}w2`, name: "w2" } },
  "rg2-w1": {
    data: { id: `${WIDGET}w1`.replace("/rg/", "/rg2/"), name: "w1" },
  },
};

Deno.test("delete marks the resource's own records and leaves what list found", async () => {
  assertEquals(await markedBy(LISTED), ["w1", "rg-w1"]);
  assertEquals(await markedBy(LISTED, { status: 204 }), ["w1", "rg-w1"]);
  assertEquals(await markedBy({}), ["w1"], "nothing stored yet");
});

Deno.test("delete writes a record once when its item took the state's name", async () => {
  assertEquals(
    await markedBy({ w1: LISTED["rg-w1"], w2: LISTED["rg-w2"] }),
    ["w1"],
  );
});

Deno.test("delete compares ARM IDs without case and encoding, and keeps Azure's", async () => {
  const id = `${WIDGET}W1`.replace("resourceGroups", "resourcegroups")
    .replace("sub-1", "SUB%2D1");
  const writes = await deleteW1({
    "RG-W1": { data: { id, name: "W1" } },
    "rg-w2": LISTED["rg-w2"],
  });
  assertEquals(writes.map((w) => [w.name, w.marked, w.data.id]), [
    ["w1", true, `${WIDGET}w1`],
    ["RG-W1", true, id],
  ]);
});

Deno.test("delete finds an item whose service writes IDs of its own form", async () => {
  const odd = (name: string) => ({ data: { id: `widgets/${name}`, name } });
  const items = { "widgets-w1": odd("w1"), "widgets-w2": odd("w2") };
  assertEquals(
    await markedBy({ w1: { spec: "state", ...odd("w1") }, ...items }),
    ["w1", "widgets-w1"],
    "the state holds the same form",
  );
  assertEquals(await markedBy(items), "all", "nothing says which is w1");
  assertEquals(
    await markedBy({ "widgets-w2": odd("w2") }),
    ["w1"],
    "another name is another resource",
  );
});

Deno.test("delete does not take a former resource group's ID for its own", async () => {
  const former = `${WIDGET}w1`.replace("/rg/", "/former/");
  assertEquals(
    await markedBy({
      w1: { spec: "state", data: { id: former, name: "w1" } },
      "former-w1": { data: { id: former, name: "w1" } },
      "rg-w1": LISTED["rg-w1"],
    }),
    ["w1", "rg-w1"],
  );
});

Deno.test("delete marks action results without storing vault references again", async () => {
  const writes = await deleteW1({
    ...LISTED,
    "w1-start": { spec: "result", data: { ok: true } },
    "w1-listKeys": { spec: "secretResult", data: { key: "vault-reference" } },
    "w10-start": { spec: "result", data: { ok: true } },
  });
  assertEquals(writes.slice(2).map((w) => [w.name, w.marked, w.data]), [
    ["w1-start", true, { ok: true }],
    ["w1-listKeys", true, {}],
  ]);
});

Deno.test("delete leaves it to swamp when the records cannot be read", async () => {
  assertEquals(await markedBy(LISTED, { queryData: null }), "all");
  assertEquals(
    await markedBy(LISTED, { queryData: () => Promise.reject(new Error("x")) }),
    "all",
  );
});

Deno.test("delete takes a workflow's vary suffix off the names", async () => {
  const varied = Object.fromEntries(
    Object.entries(LISTED).map(([name, r]) => [`${name}-eu`, r]),
  );
  assertEquals(await markedBy(varied, { suffix: "eu" }), ["w1", "rg-w1"]);
  assertEquals(
    await markedBy({ ...varied, "rg-w1-us": LISTED["rg-w1"] }, {
      suffix: "eu",
    }),
    "all",
    "a record of another variation cannot be written from this one",
  );
});
