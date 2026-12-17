// Generator tests on a hand-built IR covering the shapes the full sweep of
// azure-rest-api-specs surfaced (codegen/designs/azure.md §14).

import {
  assert,
  assertEquals,
  assertMatch,
  assertStringIncludes,
} from "@std/assert";
import { join } from "@std/path";
import { type AzureModel, buildAzureModel } from "./extensionModelGenerator.ts";
import type { IrModel, IrOperation, IrProp, IrResource, IrType } from "./ir.ts";
import { generateAzureLibFile } from "./libGenerator.ts";
import { SwaggerHistory } from "./swagger.ts";

const RW = ["Create", "Read", "Update"] as IrProp["visibility"];
const prop = (
  name: string,
  type: string,
  over: Partial<IrProp> = {},
): IrProp => ({
  name,
  type,
  optional: true,
  visibility: RW,
  secret: false,
  ...over,
});

const types: Record<string, IrType> = {
  "scalar:string": { kind: "scalar", scalar: "string" },
  "scalar:boolean": { kind: "scalar", scalar: "boolean" },
  "scalar:integer": { kind: "scalar", scalar: "integer" },
  "enum:colour:open": { kind: "enum", values: ["Red", "Blue"], open: true },
  "record:scalar:string": { kind: "record", values: "scalar:string" },
  "array:model:Node": { kind: "array", items: "model:Node" },
  "array:model:Key": { kind: "array", items: "model:Key" },
  "model:Node": {
    kind: "model",
    name: "Node",
    polymorphic: false,
    props: [
      prop("label", "scalar:string"),
      prop("children", "array:model:Node"),
    ],
  },
  "model:WidgetProperties": {
    kind: "model",
    name: "WidgetProperties",
    polymorphic: false,
    props: [
      prop("colour", "enum:colour:open", { doc: "Paint colour." }),
      prop("adminPassword", "scalar:string", {
        visibility: ["Create"],
        secret: true,
      }),
      prop("provisioningState", "scalar:string", { visibility: ["Read"] }),
      prop("tree", "model:Node"),
      prop("shiny", "scalar:boolean", { added: "2026-01-01" }),
    ],
  },
  "model:Widget": {
    kind: "model",
    name: "Widget",
    polymorphic: false,
    props: [
      prop("id", "scalar:string", { visibility: ["Read"] }),
      prop("name", "scalar:string", { visibility: ["Read"] }),
      prop("location", "scalar:string", {
        optional: false,
        visibility: ["Create", "Read"],
      }),
      prop("tags", "record:scalar:string"),
      prop("properties", "model:WidgetProperties"),
    ],
  },
  "model:WidgetUpdate": {
    kind: "model",
    name: "WidgetUpdate",
    polymorphic: false,
    props: [
      prop("tags", "record:scalar:string"),
      prop("name", "scalar:string"),
    ],
  },
  "model:StartParams": {
    kind: "model",
    name: "StartParams",
    polymorphic: false,
    props: [prop("force", "scalar:boolean")],
  },
  "model:Key": {
    kind: "model",
    name: "Key",
    polymorphic: false,
    props: [prop("value", "scalar:string", { visibility: ["Read"] })],
  },
  "model:KeyList": {
    kind: "model",
    name: "KeyList",
    polymorphic: false,
    props: [prop("keys", "array:model:Key", { visibility: ["Read"] })],
  },
  "model:Lock": {
    kind: "model",
    name: "Lock",
    polymorphic: false,
    props: [
      prop("id", "scalar:string", { visibility: ["Read"] }),
      prop("level", "scalar:string"),
    ],
  },
};

const WIDGET_PATH =
  "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/sites/{name}/widgets/{widgetName}";
const V = ["2025-01-01", "2026-01-01"];

function op(
  over: Partial<IrOperation> & Pick<IrOperation, "name" | "kind" | "verb">,
): IrOperation {
  return {
    group: "Widgets",
    path: WIDGET_PATH,
    lro: false,
    query: [],
    versions: V,
    ...over,
  };
}

const widget: IrResource = {
  provider: "Microsoft.Widget",
  types: ["sites", "widgets"],
  kind: "Tracked",
  singleton: false,
  instancePath: WIDGET_PATH,
  model: "model:Widget",
  versions: V,
  doc: "A widget on a site.",
  operations: [
    op({ name: "get", kind: "read", verb: "GET", response: "model:Widget" }),
    op({
      name: "createOrUpdate",
      kind: "createOrUpdate",
      verb: "PUT",
      lro: true,
      body: { type: "model:Widget", model: true },
      response: "model:Widget",
    }),
    op({
      name: "update",
      kind: "update",
      verb: "PATCH",
      body: { type: "model:WidgetUpdate", model: true },
    }),
    op({
      name: "delete",
      kind: "delete",
      verb: "DELETE",
      query: [{
        name: "forceDeletion",
        type: "scalar:boolean",
        optional: true,
        secret: false,
      }],
    }),
    op({
      name: "listBySite",
      kind: "list",
      verb: "GET",
      path:
        "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/sites/{name}/widgets",
    }),
    op({
      name: "start",
      kind: "action",
      verb: "POST",
      path: `${WIDGET_PATH}/start`,
      lro: true,
      body: { type: "model:StartParams", model: true },
      query: [{
        name: "timeout",
        type: "scalar:integer",
        optional: true,
        secret: false,
      }],
      versions: ["2026-01-01"],
    }),
    op({
      name: "start",
      group: "Legacy",
      kind: "action",
      verb: "POST",
      path: `${WIDGET_PATH}/legacyStart`,
    }),
    op({
      name: "delete",
      group: "Locks",
      kind: "action",
      verb: "POST",
      path: `${WIDGET_PATH}/deleteLocks`,
    }),
    op({
      name: "listKeys",
      kind: "action",
      verb: "POST",
      path: `${WIDGET_PATH}/listKeys`,
      response: "model:KeyList",
    }),
    op({
      name: "getStatus",
      kind: "action",
      verb: "GET",
      path: `${WIDGET_PATH}/status`,
      response: "model:Node",
    }),
  ],
};

const LOCK_PATH = "/{resourceUri}/providers/Microsoft.Widget/locks/{lockName}";
const lock: IrResource = {
  provider: "Microsoft.Widget",
  types: ["locks"],
  kind: "Proxy",
  singleton: false,
  instancePath: LOCK_PATH,
  model: "model:Lock",
  versions: V,
  operations: [
    op({ name: "get", kind: "read", verb: "GET", path: LOCK_PATH }),
    op({
      name: "create",
      kind: "createOrUpdate",
      verb: "PUT",
      path: LOCK_PATH,
      body: { type: "model:Lock", model: true },
    }),
  ],
};

function build(
  resource: IrResource,
  history: SwaggerHistory | null = null,
): AzureModel {
  const built = buildAzureModel({
    resource,
    types,
    namespaceVersions: V,
    history,
  });
  assert(!("skipped" in built), "model was built");
  return built as AzureModel;
}

Deno.test("names follow @swamp/azure/<namespace>/<joined singular type>", () => {
  const m = build(widget);
  assertEquals(m.modelType, "@swamp/azure/widget/site-widget");
  assertEquals(m.fileName, "site_widget.ts");
  assertEquals(m.namespace, "widget");
});

Deno.test("a parent {name} parameter is renamed so it can't clash with the model's own name", () => {
  const m = build(widget);
  const src = m.render("2026.01.01.1");
  assertStringIncludes(src, `"name": "siteName"`);
  assertStringIncludes(src, `"widgetName": "name"`);
  assert(m.globalArgNames.includes("siteName"));
  assertEquals(m.globalArgNames.filter((n) => n === "name").length, 1);
});

Deno.test("only writable fields become global arguments; secrets are sensitive", () => {
  const m = build(widget);
  const src = m.render("2026.01.01.1");
  assertEquals(
    m.globalArgNames,
    [
      "accessToken",
      "endpoint",
      "subscriptionId",
      "resourceGroupName",
      "siteName",
      "name",
      "location",
      "tags",
      "properties",
    ],
  );
  assertStringIncludes(
    src,
    `"adminPassword": z.string().meta({ sensitive: true })`,
  );
  assertStringIncludes(src, "Set at create; cannot change.");
  assertStringIncludes(src, "Known values: Red, Blue.");
  assertStringIncludes(src, `const REQUIRED: string[] = ["location"]`);
  // Each body is parsed out of the globals by its own schema
  // (bodyShapes_test.ts runs them): create has no create-only `name` here
  // (it is read-only), update sends the PATCH model's own name and tags.
  assertMatch(
    s2(src, "CreateBodySchema"),
    /^\{\s*"location"[^]*"tags"[^]*"properties"[^]*\}$/,
  );
  assertMatch(s2(src, "UpdateBodySchema"), /^\{\s*"tags"[^]*"name"[^]*\}$/);
});

/** The object literal of a generated `const <name>: z.ZodType = z.object(...)`. */
function s2(src: string, name: string): string {
  const m = new RegExp(
    `const ${name}: z\\.ZodType = z\\.object\\((\\{[^]*?\\n\\})\\);`,
  )
    .exec(src);
  return m?.[1] ?? "";
}

Deno.test("actions: repeated and reserved names get their operation group as prefix", () => {
  const src = build(widget).render("2026.01.01.1");
  for (
    const name of [
      "start",
      "legacyStart",
      "locksDelete",
      "listKeys",
      "getStatus",
    ]
  ) {
    assertStringIncludes(src, `"${name}": {`);
  }
  // The action only exists from 2026-01-01, so it carries its own version list.
  assertMatch(
    src,
    /"start": \{\s*"verb"[\s\S]*?"versions": \[\s*"2026-01-01"\s*\]/,
  );
});

Deno.test("key-returning actions store their response in the vault-backed secretResult", () => {
  const m = build(widget);
  const src = m.render("2026.01.01.1");
  assertEquals(m.report.secretResultActions, ["listKeys"]);
  assertStringIncludes(src, "sensitiveOutput: true");
  assertStringIncludes(src, `"listKeys", args, false, "secretResult")`);
  assertStringIncludes(src, `"getStatus", args, false)`);
});

Deno.test("extension resources take their scope as a global argument", () => {
  const m = build(lock);
  assertEquals(m.report.scope, "extension");
  assertStringIncludes(
    m.render("2026.01.01.1"),
    `"resourceUri": z.string().describe("Resource ID this lock applies to`,
  );
});

Deno.test("a resource type without a read operation is skipped", () => {
  const noRead = {
    ...lock,
    operations: lock.operations.filter((o) => o.kind !== "read"),
  };
  const built = buildAzureModel({
    resource: noRead,
    types,
    namespaceVersions: V,
    history: null,
  });
  assertEquals(built, {
    skipped: "no read operation",
    key: "Microsoft.Widget/locks",
  });
});

Deno.test("preview versions, preview-only actions and preview-only types are generated", () => {
  const P = "2026-06-01-preview";
  const withPreview: IrResource = {
    ...widget,
    versions: [...V, P],
    operations: [
      ...widget.operations.map((o) => ({ ...o, versions: [...o.versions, P] })),
      op({
        name: "previewOnly",
        kind: "action",
        verb: "POST",
        path: `${WIDGET_PATH}/previewOnly`,
        versions: [P],
      }),
    ],
  };
  // A field first added in a preview counts, for stable callers, from the
  // first stable version after it.
  const previewField = structuredClone(types);
  const wp = previewField["model:WidgetProperties"] as IrModel;
  wp.props = wp.props.map((p) =>
    p.name === "shiny" ? { ...p, added: "2025-06-01-preview" } : p
  );
  const built = buildAzureModel({
    resource: withPreview,
    types: previewField,
    namespaceVersions: [...V, P],
    history: null,
  });
  assert(!("skipped" in built));
  assertEquals(built.modelType, "@swamp/azure/widget/site-widget");
  const src = built.render("2026.01.01.1");
  assertStringIncludes(src, `"previewOnly": {`);
  assertMatch(
    src,
    /"knownApiVersions": \[\s*"2026-06-01-preview",\s*"2026-01-01",\s*"2025-01-01"/,
  );
  assertMatch(src, /"properties\.shiny",\s*"2026-01-01"/);

  // A type that exists only in preview keeps its ordinary name.
  const previewType: IrResource = {
    ...lock,
    versions: [P],
    operations: lock.operations.map((o) => ({ ...o, versions: [P] })),
  };
  const lockModel = buildAzureModel({
    resource: previewType,
    types,
    namespaceVersions: [...V, P],
    history: null,
  });
  assert(!("skipped" in lockModel));
  assertEquals(lockModel.modelType, "@swamp/azure/widget/lock");
  assertStringIncludes(
    lockModel.render("2026.01.01.1"),
    `"2026-06-01-preview"`,
  );
});

Deno.test("a type no API version declares is skipped", () => {
  const unversioned: IrResource = {
    ...lock,
    versions: [],
    operations: lock.operations.map((o) => ({ ...o, versions: [] })),
  };
  const built = buildAzureModel({
    resource: unversioned,
    types,
    namespaceVersions: [],
    history: null,
  });
  assertEquals("skipped" in built && built.skipped, "no API version");
});

Deno.test("a type addressed only by a full resource ID is skipped", () => {
  const byId: IrResource = {
    ...lock,
    provider: "{roleAssignmentId}",
    types: [],
    instancePath: "/{roleAssignmentId}",
    operations: lock.operations.map((o) => ({
      ...o,
      path: "/{roleAssignmentId}",
    })),
  };
  const built = buildAzureModel({
    resource: byId,
    types,
    namespaceVersions: V,
    history: null,
  });
  assertEquals(
    "skipped" in built && built.skipped,
    "addressed only by a full resource ID",
  );
});

Deno.test("older Swagger versions extend known versions and field history", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const body = (props: Record<string, unknown>) => ({
      swagger: "2.0",
      paths: {
        [WIDGET_PATH]: {
          get: {},
          put: {
            parameters: [{
              in: "body",
              name: "b",
              schema: { properties: props },
            }],
          },
        },
      },
    });
    for (
      const [v, props] of [
        ["2020-01-01", {
          location: {},
          properties: { properties: { colour: {} } },
        }],
        ["2022-01-01", {
          location: {},
          tags: {},
          properties: { properties: { colour: {}, tree: {} } },
        }],
      ] as const
    ) {
      await Deno.mkdir(join(dir, v), { recursive: true });
      await Deno.writeTextFile(
        join(dir, v, "w.json"),
        JSON.stringify(body(props)),
      );
    }
    const m = build(widget, SwaggerHistory.load([dir]));
    assertEquals(m.knownVersions, 4);
    assertEquals(m.report.swaggerOnlyVersions, 2);
    const src = m.render("2026.01.01.1");
    const fv = JSON.parse(
      src.match(/"fieldVersions": (\[[\s\S]*?\n {2}\])/)![1],
    );
    const added = Object.fromEntries(
      fv.map(([p, a]: [string, string]) => [p, a]),
    );
    assertEquals(added["tags"], "2022-01-01");
    assertEquals(added["properties.tree"], "2022-01-01");
    assertEquals(added["properties.shiny"], "2026-01-01");
    // Not in any Swagger version: first seen at the start of the TypeSpec range.
    assertEquals(added["properties.adminPassword"], "2025-01-01");
    assertEquals("location" in added, false, "present in every version");
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("rendered model loads and its schemas validate, including recursion", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.mkdir(join(dir, "_lib"));
    await Deno.writeTextFile(
      join(dir, "_lib", "azure.ts"),
      generateAzureLibFile(),
    );
    await Deno.writeTextFile(
      join(dir, "site_widget.ts"),
      build(widget).render("2026.01.01.1"),
    );
    const { model } = await import(join(dir, "site_widget.ts"));
    assertEquals(model.type, "@swamp/azure/widget/site-widget");
    assertEquals(
      Object.keys(model.methods).sort(),
      [
        "create",
        "delete",
        "get",
        "getStatus",
        "legacyStart",
        "list",
        "listKeys",
        "locksDelete",
        "start",
        "sync",
        "update",
      ],
    );
    const args = model.globalArguments.parse({
      siteName: "s",
      name: "w",
      location: "westeurope",
      properties: {
        colour: "Green",
        tree: { label: "a", children: [{ label: "b", children: [] }] },
      },
    });
    assertEquals(args.properties.tree.children[0].label, "b");
    // Stored state keeps fields a newer API version adds.
    const state = model.resources.state.schema.parse({
      id: "x",
      future: 1,
      properties: { provisioningState: "Succeeded" },
    });
    assertEquals(state.future, 1);
    assertEquals(
      model.methods.delete.arguments.parse({ forceDeletion: true }),
      { forceDeletion: true },
    );
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("a type whose path uses a parameter as its type name is skipped", () => {
  const generic: IrResource = {
    ...lock,
    types: ["{parentType}", "privateEndpointConnections"],
    instancePath:
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/{parentType}/{parentName}/privateEndpointConnections/{name}",
  };
  const built = buildAzureModel({
    resource: generic,
    types,
    namespaceVersions: V,
    history: null,
  });
  assertEquals(
    "skipped" in built && built.skipped,
    "resource type is a path parameter",
  );
});

Deno.test("a path that repeats a parameter name yields one identity argument", () => {
  const path =
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/locks/{lockName}/status/{lockName}";
  const repeated: IrResource = {
    ...lock,
    types: ["locks", "status"],
    instancePath: path,
    operations: lock.operations.map((o) => ({ ...o, path })),
  };
  const m = build(repeated);
  assertEquals(m.globalArgNames.filter((n) => n === "name").length, 1);
});

Deno.test("action arguments named like global arguments are renamed and mapped back", () => {
  const withMove: IrResource = {
    ...widget,
    operations: [
      ...widget.operations,
      op({
        name: "move",
        kind: "action",
        verb: "POST",
        path: `${WIDGET_PATH}/move`,
        body: { type: "model:Widget", model: true },
      }),
    ],
  };
  const src = build(withMove).render("2026.01.01.1");
  // location and tags are global arguments, so the action's copies are renamed.
  assertStringIncludes(src, `"locationArg": z.string()`);
  assertStringIncludes(src, `"tagsArg": z.record(`);
  assertMatch(src, /"arg": "locationArg",\s*"wire": "location"/);
});

Deno.test("query parameters become method arguments; required ones stay required", () => {
  const withExpand: IrResource = {
    ...widget,
    operations: widget.operations.map((o) =>
      o.kind === "read"
        ? {
          ...o,
          query: [{
            name: "$expand",
            type: "scalar:string",
            optional: false,
            secret: false,
          }],
        }
        : o
    ),
  };
  const src = build(withExpand).render("2026.01.01.1");
  assertMatch(src, /get: \{[\s\S]*?"\$expand": z\.string\(\),\n/);
  assertMatch(src, /"arg": "\$expand",\s*"wire": "\$expand"/);
});

Deno.test("list writes items to their own resource and merges list arguments", () => {
  const src = build(widget).render("2026.01.01.1");
  assertStringIncludes(src, "item: {");
  assertStringIncludes(src, "named from its ARM ID");
  assertStringIncludes(
    src,
    'listResources(context, RESOURCE, OPS["list:" + args.listOperation], args)',
  );
});

Deno.test("comment-closing text in upstream descriptions is escaped", () => {
  const src = build({
    ...widget,
    doc: "Lists /subscriptions/*/resourceGroups widgets.",
  }).render("2026.01.01.1");
  assert(
    !src.includes("/subscriptions/*/resourceGroups"),
    "raw */ would end the comment",
  );
  assertStringIncludes(src, "/subscriptions/*\\/resourceGroups");
});

Deno.test("polymorphic and open models accept fields they don't name on input", () => {
  const open = structuredClone(types);
  (open["model:WidgetProperties"] as IrModel).polymorphic = true;
  (open["model:StartParams"] as IrModel).additionalProperties = true;
  const built = buildAzureModel({
    resource: widget,
    types: open,
    namespaceVersions: V,
    history: null,
  });
  assert(!("skipped" in built));
  const src = built.render("2026.01.01.1");
  assertMatch(
    src,
    /const WidgetPropertiesInput(: z\.ZodType)? = z\.looseObject\(/,
  );
  assertMatch(
    src,
    /"start": \{[\s\S]*?arguments: z\.object\(\{[\s\S]*?"force"/,
  );
});

Deno.test("callback URL actions store their response in the vault", () => {
  const withCallback: IrResource = {
    ...widget,
    operations: [
      ...widget.operations,
      op({
        name: "listCallbackUrl",
        kind: "action",
        verb: "POST",
        path: `${WIDGET_PATH}/listCallbackUrl`,
        response: "model:Key",
      }),
    ],
  };
  assert(
    build(withCallback).report.secretResultActions.includes("listCallbackUrl"),
  );
});

Deno.test("resource groups, whose path has no /providers/ segment, are generated", () => {
  const path =
    "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}";
  const rg: IrResource = {
    ...lock,
    provider: "Microsoft.Resources",
    types: ["resourceGroups"],
    instancePath: path,
    operations: lock.operations.map((o) => ({ ...o, path })),
  };
  const m = build(rg);
  assertEquals(m.modelType, "@swamp/azure/resources/resource-group");
});

Deno.test("operations map differently spelled path parameters and add their own", () => {
  const withRoutes: IrResource = {
    ...widget,
    operations: [
      ...widget.operations,
      op({
        name: "learnedRoutes",
        kind: "action",
        verb: "POST",
        path:
          "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/sites/{siteName}/widgets/{widget}/routes/{routeName}",
      }),
    ],
  };
  const src = build(withRoutes).render("2026.01.01.1");
  assertMatch(
    src,
    /"learnedRoutes": \{[\s\S]*?"pathArgs": \{\s*"siteName": "siteName",\s*"widget": "name",\s*"routeName": "routeName"/,
  );
  assertMatch(
    src,
    /"learnedRoutes": \{\n\s+description[\s\S]*?"routeName": z\.string\(\)\.describe\("Path parameter routeName\."\),/,
  );
});

Deno.test("methods that re-read the resource accept the read's required query arguments", () => {
  const withExpand: IrResource = {
    ...widget,
    operations: widget.operations.map((o) =>
      o.kind === "read"
        ? {
          ...o,
          query: [{
            name: "$expand",
            type: "scalar:string",
            optional: false,
            secret: false,
          }],
        }
        : o
    ),
  };
  const src = build(withExpand).render("2026.01.01.1");
  assertMatch(src, /create: \{[\s\S]*?"\$expand": z\.string\(\),/);
  assertStringIncludes(src, "read: OPS.get,");
});

Deno.test("a property in both PUT and PATCH bodies accepts both models' fields; update is trimmed", () => {
  const t = structuredClone(types);
  t["model:WidgetUpdateProperties"] = {
    kind: "model",
    name: "WidgetUpdateProperties",
    polymorphic: false,
    props: [
      prop("colour", "enum:colour:open"),
      prop("maintenanceWindow", "scalar:string"),
    ],
  };
  (t["model:WidgetUpdate"] as IrModel).props.push(
    prop("properties", "model:WidgetUpdateProperties"),
  );
  const built = buildAzureModel({
    resource: widget,
    types: t,
    namespaceVersions: V,
    history: null,
  });
  assert(!("skipped" in built));
  const src = built.render("2026.01.01.1");
  // The global accepts the PATCH-only field next to the PUT fields.
  assertMatch(
    src,
    /"properties": z\.object\(\{[\s\S]*?"adminPassword"[\s\S]*?"maintenanceWindow"/,
  );
  // What each body sends is checked end to end in bodyShapes_test.ts.
});

Deno.test("responses with credential-named fields, grantAccess and app settings go to the vault", () => {
  const t = structuredClone(types);
  t["model:AccessUri"] = {
    kind: "model",
    name: "AccessUri",
    polymorphic: false,
    props: [prop("accessSAS", "scalar:string", { visibility: ["Read"] })],
  };
  const withAccess: IrResource = {
    ...widget,
    operations: [
      ...widget.operations,
      op({
        name: "beginExport",
        kind: "action",
        verb: "POST",
        path: `${WIDGET_PATH}/export`,
        response: "model:AccessUri",
      }),
      op({
        name: "grantAccess",
        kind: "action",
        verb: "POST",
        path: `${WIDGET_PATH}/grant`,
        response: "model:Node",
      }),
      op({
        name: "listApplicationSettings",
        kind: "action",
        verb: "POST",
        path: `${WIDGET_PATH}/config`,
        response: "record:scalar:string",
      }),
    ],
  };
  const built = buildAzureModel({
    resource: withAccess,
    types: t,
    namespaceVersions: V,
    history: null,
  });
  assert(!("skipped" in built));
  for (const a of ["beginExport", "grantAccess", "listApplicationSettings"]) {
    assert(built.report.secretResultActions.includes(a), a);
  }
});

Deno.test("listed items use the state schema, so their secret fields are vault-backed too", () => {
  const src = build(widget).render("2026.01.01.1");
  assertMatch(src, /item: \{\n\s+description: [^\n]+\n\s+schema: Widget,/);
});

Deno.test("a list operation's own path parameter and its query parameters are both arguments", () => {
  const withLocationList: IrResource = {
    ...widget,
    operations: [
      ...widget.operations,
      op({
        name: "listByLocation",
        kind: "list",
        verb: "GET",
        path:
          "/subscriptions/{subscriptionId}/providers/Microsoft.Widget/locations/{location}/widgets",
        query: [{
          name: "$filter",
          type: "scalar:string",
          optional: true,
          secret: false,
        }],
      }),
    ],
  };
  const src = build(withLocationList).render("2026.01.01.1");
  const list = src.slice(src.indexOf("    list: {"));
  // location is a global argument here, so the path argument is renamed.
  assertMatch(
    list,
    /"locationArg": z\.string\(\)\.describe\("Path parameter location\."\)\.optional\(\),/,
  );
  assertMatch(list, /"\$filter": z\.string\(\)\.optional\(\),/);
});

Deno.test("repeated type segments map each parameter to itself", () => {
  const path =
    "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourcetypeRegistrations/{resourceType}/resourcetypeRegistrations/{nestedResourceTypeFirst}/skus/{sku}";
  const nested: IrResource = {
    ...lock,
    provider: "Microsoft.ProviderHub",
    types: [
      "providerRegistrations",
      "resourcetypeRegistrations",
      "resourcetypeRegistrations",
      "skus",
    ],
    instancePath: path,
    operations: [
      ...lock.operations.map((o) => ({ ...o, path })),
      op({
        name: "refresh",
        kind: "action",
        verb: "POST",
        path: `${path}/refresh`,
      }),
    ],
  };
  const src = build(nested).render("2026.01.01.1");
  assert(
    !src.includes('"pathArgs"'),
    "every parameter already matches its own global argument",
  );
  assertStringIncludes(src, `"resourceType": z.string()`);
  assertStringIncludes(src, `"nestedResourceTypeFirst": z.string()`);
});

Deno.test("header parameters become arguments; required ones stay required", () => {
  const withIfMatch: IrResource = {
    ...widget,
    operations: widget.operations.map((o) =>
      o.kind === "createOrUpdate"
        ? {
          ...o,
          headers: [{
            name: "If-Match",
            type: "scalar:string",
            optional: false,
            secret: false,
          }],
        }
        : o
    ),
  };
  const src = build(withIfMatch).render("2026.01.01.1");
  assertMatch(src, /create: \{[\s\S]*?"If-Match": z\.string\(\),/);
  assertMatch(
    src,
    /"headers": \[\s*\{\s*"arg": "If-Match",\s*"wire": "If-Match"/,
  );
});

Deno.test("credential-named string fields are sensitive even without @secret", () => {
  const t = structuredClone(types);
  (t["model:WidgetProperties"] as IrModel).props.push(
    prop("connectionString", "scalar:string"),
  );
  const built = buildAzureModel({
    resource: widget,
    types: t,
    namespaceVersions: V,
    history: null,
  });
  assert(!("skipped" in built));
  const src = built.render("2026.01.01.1");
  assertMatch(
    src,
    /"connectionString": z\.string\(\)\.meta\(\{ sensitive: true \}\)/,
  );
});

Deno.test("kubeconfig and boot-diagnostics results go to the vault", () => {
  const t = structuredClone(types);
  t["model:Access"] = {
    kind: "model",
    name: "Access",
    polymorphic: false,
    props: [prop("kubeConfig", "scalar:string", { visibility: ["Read"] })],
  };
  t["model:Diag"] = {
    kind: "model",
    name: "Diag",
    polymorphic: false,
    props: [
      prop("consoleScreenshotBlobUri", "scalar:string", {
        visibility: ["Read"],
      }),
    ],
  };
  const withActions: IrResource = {
    ...widget,
    operations: [
      ...widget.operations,
      op({
        name: "fetchAccess",
        kind: "action",
        verb: "POST",
        path: `${WIDGET_PATH}/a`,
        response: "model:Access",
      }),
      op({
        name: "retrieveBootDiagnosticsData",
        kind: "action",
        verb: "POST",
        path: `${WIDGET_PATH}/b`,
        response: "model:Diag",
      }),
      op({
        name: "getAccessProfile",
        kind: "action",
        verb: "POST",
        path: `${WIDGET_PATH}/c`,
        response: "model:Node",
      }),
    ],
  };
  const built = buildAzureModel({
    resource: withActions,
    types: t,
    namespaceVersions: V,
    history: null,
  });
  assert(!("skipped" in built));
  for (
    const a of [
      "fetchAccess",
      "retrieveBootDiagnosticsData",
      "getAccessProfile",
    ]
  ) {
    assert(built.report.secretResultActions.includes(a), a);
  }
});
