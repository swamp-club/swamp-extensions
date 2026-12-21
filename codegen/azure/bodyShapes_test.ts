// End-to-end request bodies: each test renders a real model from a small IR,
// imports it, runs create or update against a local fake ARM server, and
// checks the exact body sent. One test per body shape the full sweep of
// azure-rest-api-specs contains (codegen/designs/azure.md §6).

import { assert, assertEquals } from "@std/assert";
import { join } from "@std/path";
import { buildAzureModel } from "./extensionModelGenerator.ts";
import type { IrModel, IrOperation, IrProp, IrType } from "./ir.ts";
import { generateAzureLibFile } from "./libGenerator.ts";
import { DEFAULT_LIST, operationKey, seedMethods } from "./modelNames.ts";

const PATH =
  "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/widgets/{widgetName}";
const V = ["2026-01-01"];

const prop = (
  name: string,
  type: string,
  visibility: IrProp["visibility"] = ["Create", "Read", "Update"],
  optional = true,
): IrProp => ({ name, type, optional, visibility, secret: false });

const model = (name: string, props: IrProp[], over: Partial<IrModel> = {}) => ({
  kind: "model" as const,
  name,
  props,
  polymorphic: false,
  ...over,
});

const BASE: Record<string, IrType> = {
  "scalar:string": { kind: "scalar", scalar: "string" },
  "scalar:boolean": { kind: "scalar", scalar: "boolean" },
  "record:scalar:string": { kind: "record", values: "scalar:string" },
  "array:scalar:string": { kind: "array", items: "scalar:string" },
};

const op = (
  kind: IrOperation["kind"],
  verb: IrOperation["verb"],
  body?: string,
): IrOperation => ({
  name: kind,
  group: "Widgets",
  kind,
  verb,
  path: PATH,
  lro: false,
  query: [],
  versions: V,
  ...(body ? { body: { type: body, model: true } } : {}),
});

interface Seen {
  method: string;
  body: unknown;
}

/** Renders the model, imports it, and runs one method against a fake ARM. */
async function run(
  types: Record<string, IrType>,
  ops: { put?: string; patch?: string; action?: string },
  method: string,
  globals: Record<string, unknown>,
  args: Record<string, unknown> = {},
): Promise<Seen[]> {
  const operations = [op("read", "GET")];
  if (ops.put) operations.push(op("createOrUpdate", "PUT", ops.put));
  if (ops.patch) operations.push(op("update", "PATCH", ops.patch));
  if (ops.action) {
    operations.push({
      ...op("action", "POST", ops.action),
      name: "restore",
      path: `${PATH}/restore`,
    });
  }
  const built = buildAzureModel({
    resource: {
      provider: "Microsoft.Widget",
      types: ["widgets"],
      kind: "Tracked",
      singleton: false,
      instancePath: PATH,
      model: "model:State",
      versions: V,
      operations,
    },
    types: {
      ...BASE,
      "model:State": model("State", [prop("id", "scalar:string", ["Read"])]),
      ...types,
    },
    namespaceVersions: V,
    history: null,
  });
  if ("skipped" in built) throw new Error(built.skipped);

  const seen: Seen[] = [];
  const server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen() {} },
    async (req) => {
      const url = new URL(req.url);
      const text = await req.text();
      if (url.pathname.endsWith("/providers/Microsoft.Widget")) {
        return Response.json({
          namespace: "Microsoft.Widget",
          resourceTypes: [{ resourceType: "widgets", apiVersions: V }],
        });
      }
      if (req.method !== "GET") {
        seen.push({ method: req.method, body: text ? JSON.parse(text) : null });
      }
      return Response.json({
        id: url.pathname,
        properties: { provisioningState: "Succeeded" },
      });
    },
  );
  const dir = await Deno.makeTempDir();
  try {
    await Deno.mkdir(join(dir, "_lib"));
    await Deno.writeTextFile(
      join(dir, "_lib", "azure.ts"),
      generateAzureLibFile(),
    );
    await Deno.writeTextFile(
      join(dir, "widget.ts"),
      built.render("2026.01.01.1"),
    );
    const { model: m } = await import(join(dir, "widget.ts"));
    const globalArgs = m.globalArguments.parse({
      endpoint: `http://127.0.0.1:${server.addr.port}`,
      accessToken: "t",
      subscriptionId: "sub-1",
      resourceGroupName: "rg",
      name: "w1",
      ...globals,
    });
    await m.methods[method].execute(m.methods[method].arguments.parse(args), {
      globalArgs,
      writeResource: (_s: string, name: string) => Promise.resolve({ name }),
      logger: { info: () => {} },
    });
    return seen;
  } finally {
    await server.shutdown();
    await Deno.remove(dir, { recursive: true });
  }
}

const bodyOf = (seen: Seen[], method: string) =>
  seen.find((s) => s.method === method)?.body;

// ------------------------------------------------------------------ shapes

const createOnlyTypes: Record<string, IrType> = {
  "model:OsProfile": model("OsProfile", [
    prop("adminUsername", "scalar:string", ["Create", "Read"]),
    prop("adminPassword", "scalar:string", ["Create"]),
  ]),
  "model:Props": model("Props", [
    prop("osProfile", "model:OsProfile"),
    prop("colour", "scalar:string"),
    prop("provisioningState", "scalar:string", ["Read"]),
  ]),
  "model:Widget": model("Widget", [
    prop("id", "scalar:string", ["Read"]),
    prop("name", "scalar:string", ["Create", "Read"]),
    prop("location", "scalar:string", ["Create", "Read"], false),
    prop("tags", "record:scalar:string"),
    prop("properties", "model:Props"),
  ]),
};
const createOnlyGlobals = {
  location: "westeurope",
  tags: { a: "1" },
  properties: {
    colour: "Red",
    osProfile: { adminUsername: "u", adminPassword: "p" },
  },
};

Deno.test("create sends Create-visible fields at every depth, its own name, never read-only ones", async () => {
  const seen = await run(
    createOnlyTypes,
    { put: "model:Widget" },
    "create",
    createOnlyGlobals,
  );
  // The body model's own `name` is the identity name; parents never go in.
  assertEquals(bodyOf(seen, "PUT"), { name: "w1", ...createOnlyGlobals });
});

Deno.test("update with the full model as PATCH body leaves out create-only fields at every depth", async () => {
  const seen = await run(
    createOnlyTypes,
    { put: "model:Widget", patch: "model:Widget" },
    "update",
    createOnlyGlobals,
  );
  // osProfile is updatable but every field in it is create-only.
  assertEquals(bodyOf(seen, "PATCH"), {
    tags: { a: "1" },
    properties: { colour: "Red", osProfile: {} },
  });
});

Deno.test("PATCH-only nested fields go in the update, not the create", async () => {
  const types: Record<string, IrType> = {
    "model:PutProps": model("PutProps", [prop("sku", "scalar:string")]),
    "model:PatchProps": model("PatchProps", [
      prop("sku", "scalar:string"),
      prop("maintenanceWindow", "scalar:string", ["Update"]),
    ]),
    "model:Widget": model("Widget", [prop("properties", "model:PutProps")]),
    "model:WidgetPatch": model("WidgetPatch", [
      prop("properties", "model:PatchProps"),
    ]),
  };
  const globals = { properties: { sku: "S1", maintenanceWindow: "Sun" } };
  const ops = { put: "model:Widget", patch: "model:WidgetPatch" };
  assertEquals(
    bodyOf(await run(types, ops, "create", globals), "PUT"),
    { properties: { sku: "S1" } },
  );
  assertEquals(
    bodyOf(await run(types, ops, "update", globals), "PATCH"),
    globals,
  );
});

const polyTypes: Record<string, IrType> = {
  "lit:EventHub": { kind: "literal", value: "EventHub" },
  "lit:CosmosDb": { kind: "literal", value: "CosmosDb" },
  "model:EventHubProps": model("EventHubProps", [
    prop("consumerGroup", "scalar:string"),
    prop("state", "scalar:string", ["Read"]),
  ]),
  "model:CosmosProps": model("CosmosProps", [
    prop("database", "scalar:string"),
  ]),
  "model:Connection": model("Connection", [
    prop("location", "scalar:string"),
    prop("kind", "scalar:string", ["Create", "Read", "Update"], false),
  ], {
    polymorphic: true,
    discriminator: {
      property: "kind",
      subtypes: {
        EventHub: "model:EventHubConnection",
        CosmosDb: "model:CosmosConnection",
      },
    },
  }),
  "model:EventHubConnection": model("EventHubConnection", [
    prop("location", "scalar:string"),
    prop("kind", "lit:EventHub", ["Create", "Read", "Update"], false),
    prop("properties", "model:EventHubProps"),
  ]),
  "model:CosmosConnection": model("CosmosConnection", [
    prop("location", "scalar:string"),
    prop("kind", "lit:CosmosDb", ["Create", "Read", "Update"], false),
    prop("properties", "model:CosmosProps"),
  ]),
};

Deno.test("a polymorphic root body sends the chosen subtype's fields", async () => {
  const seen = await run(polyTypes, { put: "model:Connection" }, "create", {
    location: "westeurope",
    kind: "EventHub",
    properties: {
      consumerGroup: "$Default",
      database: "not-an-event-hub-field",
    },
  });
  assertEquals(bodyOf(seen, "PUT"), {
    location: "westeurope",
    kind: "EventHub",
    properties: { consumerGroup: "$Default" },
  });
});

Deno.test("an unknown discriminator value falls back to the base model's fields", async () => {
  const seen = await run(polyTypes, { put: "model:Connection" }, "create", {
    location: "westeurope",
    kind: "SomethingNew",
    properties: { consumerGroup: "x" },
  });
  assertEquals(bodyOf(seen, "PUT"), {
    location: "westeurope",
    kind: "SomethingNew",
  });
});

Deno.test("a nested polymorphic model is narrowed to its subtype, read-only fields dropped", async () => {
  const types: Record<string, IrType> = {
    ...polyTypes,
    "model:Widget": model("Widget", [prop("connection", "model:Connection")]),
  };
  const seen = await run(types, { put: "model:Widget" }, "create", {
    connection: {
      kind: "CosmosDb",
      properties: { database: "db", consumerGroup: "dropped" },
    },
  });
  assertEquals(bodyOf(seen, "PUT"), {
    connection: { kind: "CosmosDb", properties: { database: "db" } },
  });
});

Deno.test("a nested open model keeps extra keys but not another variant's known fields", async () => {
  const types: Record<string, IrType> = {
    "model:Settings": model("Settings", [
      prop("mode", "scalar:string"),
      prop("seed", "scalar:string", ["Create"]),
    ], { additionalProperties: true }),
    "model:Widget": model("Widget", [prop("settings", "model:Settings")]),
  };
  const globals = { settings: { mode: "fast", seed: "42", custom: "kept" } };
  const ops = { put: "model:Widget", patch: "model:Widget" };
  assertEquals(
    bodyOf(await run(types, ops, "create", globals), "PUT"),
    globals,
  );
  assertEquals(
    bodyOf(await run(types, ops, "update", globals), "PATCH"),
    { settings: { mode: "fast", custom: "kept" } },
  );
});

Deno.test("a model that spreads a record is still a model body (Data Factory)", async () => {
  const types: Record<string, IrType> = {
    "model:Factory": model("Factory", [
      prop("location", "scalar:string"),
      prop("tags", "record:scalar:string"),
    ], { additionalProperties: true }),
  };
  const seen = await run(types, { put: "model:Factory" }, "create", {
    location: "westeurope",
    tags: { a: "1" },
  });
  assertEquals(bodyOf(seen, "PUT"), {
    location: "westeurope",
    tags: { a: "1" },
  });
});

Deno.test("a body that isn't a model is one argument sent as is", async () => {
  const seen = await run(
    { "model:Unused": model("Unused", []) },
    { put: "array:scalar:string" },
    "create",
    { requestBody: ["a", "b"] },
  );
  assertEquals(bodyOf(seen, "PUT"), ["a", "b"]);
});

Deno.test("an operation without a body sends none and has no body argument", () => {
  const built = buildAzureModel({
    resource: {
      provider: "Microsoft.Widget",
      types: ["widgets"],
      kind: "Tracked",
      singleton: false,
      instancePath: PATH,
      model: "model:State",
      versions: V,
      operations: [op("read", "GET"), {
        ...op("action", "POST"),
        name: "restart",
        path: `${PATH}/restart`,
      }],
    },
    types: { ...BASE, "model:State": model("State", []) },
    namespaceVersions: V,
    history: null,
  });
  assert(!("skipped" in built));
  const src = built.render("2026.01.01.1");
  assert(!/"body":/.test(src), "no body argument");
});

Deno.test("a property every subtype carries with its own model keeps each subtype's fields", async () => {
  const types: Record<string, IrType> = {
    "lit:A": { kind: "literal", value: "A" },
    "lit:B": { kind: "literal", value: "B" },
    "lit:C": { kind: "literal", value: "C" },
    "model:PA": model("PA", [prop("a", "scalar:string")]),
    "model:PB": model("PB", [prop("b", "scalar:string")]),
    "model:PC": model("PC", [prop("c", "scalar:string")]),
    "model:Base": model("Base", [prop("kind", "scalar:string")], {
      polymorphic: true,
      discriminator: {
        property: "kind",
        subtypes: { A: "model:SA", B: "model:SB", C: "model:SC" },
      },
    }),
    "model:SA": model("SA", [
      prop("kind", "lit:A"),
      prop("properties", "model:PA"),
    ]),
    "model:SB": model("SB", [
      prop("kind", "lit:B"),
      prop("properties", "model:PB"),
    ]),
    "model:SC": model("SC", [
      prop("kind", "lit:C"),
      prop("properties", "model:PC"),
    ]),
  };
  // B is neither the first nor the last subtype: its fields must survive the
  // global argument schema that merges all three.
  const seen = await run(types, { put: "model:Base" }, "create", {
    kind: "B",
    properties: { b: "kept", a: "dropped" },
  });
  assertEquals(bodyOf(seen, "PUT"), { kind: "B", properties: { b: "kept" } });
});

Deno.test("null clears a field in an update and removes a map entry", async () => {
  const types: Record<string, IrType> = {
    "record:model:Identity": { kind: "record", values: "model:Identity" },
    "model:Identity": model("Identity", [prop("clientId", "scalar:string")]),
    "model:Widget": model("Widget", [
      prop("description", "scalar:string"),
      prop("identities", "record:model:Identity"),
    ]),
  };
  const seen = await run(
    types,
    { put: "model:Widget", patch: "model:Widget" },
    "update",
    { description: null, identities: { old: null, kept: { clientId: "x" } } },
  );
  assertEquals(bodyOf(seen, "PATCH"), {
    description: null,
    identities: { old: null, kept: { clientId: "x" } },
  });
});

Deno.test("an embedded child's key name is sent (load balancer frontend configurations)", async () => {
  const types: Record<string, IrType> = {
    "array:model:Frontend": { kind: "array", items: "model:Frontend" },
    "model:Frontend": model("Frontend", [
      { ...prop("name", "scalar:string", ["Read"]), key: true },
      prop("id", "scalar:string", ["Read"]),
      prop("zone", "scalar:string"),
    ]),
    "model:Widget": model("Widget", [
      prop("frontends", "array:model:Frontend"),
    ]),
  };
  const seen = await run(types, { put: "model:Widget" }, "create", {
    frontends: [{ name: "fe1", zone: "1" }],
  });
  assertEquals(bodyOf(seen, "PUT"), {
    frontends: [{ name: "fe1", zone: "1" }],
  });
});

Deno.test("a polymorphic PUT field merged with a PATCH model keeps its subtype's fields", async () => {
  const types: Record<string, IrType> = {
    "lit:K8s": { kind: "literal", value: "K8s" },
    "model:K8sProps": model("K8sProps", [prop("namespace", "scalar:string")]),
    "model:Scale": model("Scale", [prop("maxNodes", "scalar:string")]),
    "model:Compute": model("Compute", [prop("computeType", "scalar:string")], {
      polymorphic: true,
      discriminator: {
        property: "computeType",
        subtypes: { K8s: "model:K8s" },
      },
    }),
    "model:K8s": model("K8s", [
      prop("computeType", "lit:K8s"),
      prop("properties", "model:K8sProps"),
    ]),
    "model:ClusterUpdate": model("ClusterUpdate", [
      prop("properties", "model:Scale", ["Update"]),
    ]),
    "model:Widget": model("Widget", [prop("properties", "model:Compute")]),
    "model:WidgetPatch": model("WidgetPatch", [
      prop("properties", "model:ClusterUpdate"),
    ]),
  };
  const seen = await run(
    types,
    { put: "model:Widget", patch: "model:WidgetPatch" },
    "create",
    { properties: { computeType: "K8s", properties: { namespace: "ns" } } },
  );
  assertEquals(bodyOf(seen, "PUT"), {
    properties: { computeType: "K8s", properties: { namespace: "ns" } },
  });
});

Deno.test("the root's key name comes from the URL and is not sent", async () => {
  const types: Record<string, IrType> = {
    "model:Widget": model("Widget", [
      { ...prop("name", "scalar:string", ["Read"]), key: true },
      prop("colour", "scalar:string"),
    ]),
  };
  const seen = await run(types, { put: "model:Widget" }, "create", {
    colour: "red",
  });
  assertEquals(bodyOf(seen, "PUT"), { colour: "red" });
});

Deno.test("a merged polymorphic input accepts every subtype's discriminator value", async () => {
  const types: Record<string, IrType> = {
    "lit:GitHub": { kind: "literal", value: "GitHub" },
    "lit:AzureDevOps": { kind: "literal", value: "AzureDevOps" },
    "model:Org": model("Org", [prop("kind", "scalar:string")], {
      polymorphic: true,
      discriminator: {
        property: "kind",
        subtypes: { GitHub: "model:GitHubOrg", AzureDevOps: "model:AdoOrg" },
      },
    }),
    "model:GitHubOrg": model("GitHubOrg", [
      prop("kind", "lit:GitHub"),
      prop("repo", "scalar:string"),
    ]),
    "model:AdoOrg": model("AdoOrg", [
      prop("kind", "lit:AzureDevOps"),
      prop("project", "scalar:string"),
    ]),
    "model:OrgUpdate": model("OrgUpdate", [prop("kind", "scalar:string")]),
    "model:Pool": model("Pool", [prop("org", "model:Org")]),
    "model:PoolUpdate": model("PoolUpdate", [prop("org", "model:OrgUpdate")]),
  };
  const seen = await run(
    types,
    { put: "model:Pool", patch: "model:PoolUpdate" },
    "create",
    { org: { kind: "AzureDevOps", project: "p" } },
  );
  assertEquals(bodyOf(seen, "PUT"), {
    org: { kind: "AzureDevOps", project: "p" },
  });
});

Deno.test("a polymorphic action body offers and sends its subtype's fields", async () => {
  const types: Record<string, IrType> = {
    "lit:RecoveryPoint": { kind: "literal", value: "RecoveryPoint" },
    "model:Restore": model("Restore", [prop("objectType", "scalar:string")], {
      polymorphic: true,
      discriminator: {
        property: "objectType",
        subtypes: { RecoveryPoint: "model:PointRestore" },
      },
    }),
    "model:PointRestore": model("PointRestore", [
      prop("objectType", "lit:RecoveryPoint"),
      prop("recoveryPointId", "scalar:string"),
    ]),
  };
  const seen = await run(types, { action: "model:Restore" }, "restore", {}, {
    objectType: "RecoveryPoint",
    recoveryPointId: "rp1",
  });
  assertEquals(bodyOf(seen, "POST"), {
    objectType: "RecoveryPoint",
    recoveryPointId: "rp1",
  });
});

/** Renders a model and runs `deno lint` on it, as `swamp extension push` does. */
async function lintRendered(
  types: Record<string, IrType>,
  operations: IrOperation[],
): Promise<string> {
  const built = buildAzureModel({
    resource: {
      provider: "Microsoft.Widget",
      types: ["widgets"],
      kind: "Tracked",
      singleton: false,
      instancePath: PATH,
      model: "model:State",
      versions: V,
      operations,
    },
    types: {
      ...BASE,
      "model:State": model("State", [prop("id", "scalar:string", ["Read"])]),
      ...types,
    },
    namespaceVersions: V,
    history: null,
  });
  if ("skipped" in built) throw new Error(built.skipped);
  const dir = await Deno.makeTempDir();
  try {
    await Deno.mkdir(join(dir, "_lib"));
    await Deno.writeTextFile(
      join(dir, "_lib", "azure.ts"),
      generateAzureLibFile(),
    );
    await Deno.writeTextFile(
      join(dir, "widget.ts"),
      built.render("2026.01.01.1"),
    );
    const out = await new Deno.Command(Deno.execPath(), {
      args: ["lint", "--no-config", join(dir, "widget.ts")],
    }).output();
    return out.success ? "" : new TextDecoder().decode(out.stdout) +
      new TextDecoder().decode(out.stderr);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

Deno.test("a model with no create or update lints clean (no unused BodySpec import)", async () => {
  assertEquals(await lintRendered({}, [op("read", "GET")]), "");
});

Deno.test("a global merged from PUT and PATCH models leaves no orphaned schema", async () => {
  const types: Record<string, IrType> = {
    "model:PutProps": model("PutProps", [prop("sku", "scalar:string")]),
    "model:PatchProps": model("PatchProps", [
      prop("maintenanceWindow", "scalar:string", ["Update"]),
    ]),
    "model:Widget": model("Widget", [prop("properties", "model:PutProps")]),
    "model:WidgetPatch": model("WidgetPatch", [
      prop("properties", "model:PatchProps"),
    ]),
  };
  assertEquals(
    await lintRendered(types, [
      op("read", "GET"),
      op("createOrUpdate", "PUT", "model:Widget"),
      op("update", "PATCH", "model:WidgetPatch"),
    ]),
    "",
  );
});

/** Renders a model with the given operations and published method names. */
function renderWith(
  operations: IrOperation[],
  publishedMethods?: Record<string, string>,
) {
  const built = buildAzureModel({
    resource: {
      provider: "Microsoft.Widget",
      types: ["widgets"],
      kind: "Tracked",
      singleton: false,
      instancePath: PATH,
      model: "model:State",
      versions: V,
      operations,
    },
    types: { ...BASE, "model:State": model("State", []) },
    namespaceVersions: V,
    history: null,
    publishedMethods,
  });
  if ("skipped" in built) throw new Error(built.skipped);
  return built;
}

const action = (name: string, group: string, path: string): IrOperation => ({
  ...op("action", "POST"),
  name,
  group,
  path,
});

Deno.test("a published action keeps its name when a new operation of the same name appears", () => {
  const old = action("start", "Widgets", `${PATH}/start`);
  // Upstream adds another `start`, earlier in operation order.
  const added = action("start", "Servers", `${PATH}/servers/start`);
  // Without a record, the new one would take `start`.
  const plain = renderWith([op("read", "GET"), added, old]);
  assertEquals(
    plain.methodNames[operationKey("action", "POST", added.path)],
    "start",
  );
  const kept = renderWith([op("read", "GET"), added, old], {
    [operationKey("action", "POST", old.path)]: "start",
  });
  assertEquals(
    kept.methodNames[operationKey("action", "POST", old.path)],
    "start",
  );
  assertEquals(
    kept.methodNames[operationKey("action", "POST", added.path)],
    "serversStart",
  );
});

Deno.test("a removed operation's name is never given to a new one", () => {
  const added = action("stop", "Widgets", `${PATH}/halt`);
  const built = renderWith([op("read", "GET"), added], {
    [operationKey("action", "POST", `${PATH}/stop`)]: "stop",
  });
  assertEquals(
    built.methodNames[operationKey("action", "POST", added.path)],
    "widgetsStop",
  );
});

Deno.test("list operation names and the default list operation stay as published", () => {
  const list = (name: string, path: string): IrOperation => ({
    ...op("list", "GET"),
    name,
    path,
  });
  const byGroup = list("list", PATH.replace("/{widgetName}", ""));
  const bySub = list(
    "listAll",
    "/subscriptions/{subscriptionId}/providers/Microsoft.Widget/widgets",
  );
  // Upstream reorders them; the published default is still listAll.
  const built = renderWith([op("read", "GET"), byGroup, bySub], {
    [operationKey("list", "GET", bySub.path)]: "listAll",
    [operationKey("list", "GET", byGroup.path)]: "list",
    [DEFAULT_LIST]: "listAll",
  });
  assertEquals(built.methodNames[DEFAULT_LIST], "listAll");
  assert(
    /listOperation: z\.enum\(\["list", ?"listAll"\]\)\s*\.default\("listAll"\)/
      .test(
        built.render("2026.01.01.1"),
      ),
  );
});

Deno.test("method names seeded from a rendered model match what generation records", () => {
  const built = renderWith([
    op("read", "GET"),
    action("start", "Widgets", `${PATH}/start`),
    action("start", "Servers", `${PATH}/servers/start`),
  ]);
  assertEquals(seedMethods(built.render("2026.01.01.1")), built.methodNames);
});

Deno.test("two operations on one route keep both their names", () => {
  // One TypeSpec route declared twice (listWithSecretsByAgent and ...V1).
  const a = action("listWithSecrets", "Agents", `${PATH}/listWithSecrets`);
  const b = action("listWithSecretsV1", "Agents", `${PATH}/listWithSecrets`);
  const first = renderWith([op("read", "GET"), a, b]);
  assertEquals(Object.values(first.methodNames).sort(), [
    "listWithSecrets",
    "listWithSecretsV1",
  ]);
  // Seeded from the rendered file (which records the earlier, numbered
  // keys) and fed back: the same names, now under keys order can't change.
  const seeded = seedMethods(first.render("2026.01.01.1"));
  assertEquals(
    Object.values(seeded).sort(),
    Object.values(first.methodNames).sort(),
  );
  assertEquals(
    renderWith([op("read", "GET"), a, b], seeded).methodNames,
    first.methodNames,
  );
  // Reordered, or with the first gone, each keeps its own name.
  const recorded = { ...seeded, ...first.methodNames };
  const swapped = renderWith([op("read", "GET"), b, a], recorded);
  assertEquals(swapped.methodNames, first.methodNames);
  const onlyB = renderWith([op("read", "GET"), b], recorded).methodNames;
  assertEquals(Object.values(onlyB), ["listWithSecretsV1"]);
});

Deno.test("new action names: createOrUpdate takes its group; TypeSpec group suffixes are dropped", () => {
  const built = renderWith([
    op("read", "GET"),
    // An API's policy, below the resource: not the resource's own create.
    action("createOrUpdate", "ApiPolicy", `${PATH}/policy`),
    action("get", "ApiExportOperationGroup", `${PATH}/export`),
  ]);
  assertEquals(Object.values(built.methodNames).sort(), [
    "apiExportGet",
    "apiPolicyCreateOrUpdate",
  ]);
  // A published name is kept whatever the rules say.
  const kept = renderWith(
    [
      op("read", "GET"),
      action("createOrUpdate", "ApiPolicy", `${PATH}/policy`),
    ],
    Object.fromEntries(
      Object.entries(built.methodNames).map((
        [k, v],
      ) => [k, v === "apiPolicyCreateOrUpdate" ? "createOrUpdate" : v]),
    ),
  );
  assertEquals(Object.values(kept.methodNames), ["createOrUpdate"]);
});
