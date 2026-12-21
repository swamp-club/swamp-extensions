import { assert, assertEquals } from "@std/assert";
import {
  attachNestedOperations,
  type NestedTarget,
  releaseUnreadable,
} from "./nested.ts";
import type { IrOperation, IrProject } from "./ir.ts";
import type { SwaggerHistory } from "./swagger.ts";

const RG =
  "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget";
const SITE = `${RG}/sites/{siteName}`;
const SLOT = `${SITE}/slots/{slotName}`;

const op = (
  verb: IrOperation["verb"],
  path: string,
  extra: Partial<IrOperation> = {},
): IrOperation => ({
  name: path.split("/").pop()!.replace(/[{}]/g, ""),
  group: "Widgets",
  kind: "action",
  verb,
  path,
  lro: false,
  query: [],
  versions: ["2026-01-01"],
  ...extra,
});

const project = (ops: Partial<IrProject> = {}): IrProject => ({
  schemaVersion: 1,
  project: "widget",
  namespaceVersions: ["2026-01-01"],
  resources: [],
  types: {},
  warnings: [],
  ...ops,
});

const target = (
  types: string[],
  instancePath: string,
  ops: IrOperation[],
): NestedTarget => ({
  resource: {
    provider: "Microsoft.Widget",
    types,
    kind: "Tracked",
    singleton: false,
    instancePath,
    model: "Widget",
    versions: ["2026-01-01"],
    operations: [
      op("GET", instancePath, { kind: "read", name: "get" }),
      ...ops,
    ],
  },
  ir: project(),
});

const noHistory = { opVersions: () => [] } as unknown as SwaggerHistory;

Deno.test("nested operations attach to the deepest modelled resource, in its namespace", () => {
  const site = target(["sites"], SITE, [
    op("GET", `${SITE}/children/{childName}`, { kind: "list" }),
  ]);
  const slot = target(["sites", "slots"], SLOT, []);
  const nested: IrOperation[] = [
    // Two literal segments below the site: a site method.
    op("POST", `${SITE}/parts/inspect`, { response: "Inspection" }),
    // Below the slot variant: the slot's, not the site's.
    op("POST", `${SLOT}/restart2`),
    // Below a parameter that is no resource: a site method taking fabricName.
    op("POST", `${SITE}/fabrics/{fabricName}/refresh`),
    // Through a child something reads with GET: a resource (phase 2).
    op("POST", `${SITE}/children/{childName}/poke`),
    // Another provider's extension below the site (phase 2).
    op("GET", `${SITE}/providers/Microsoft.Insights/metrics`),
    // Already the site's.
    op("GET", `${SITE}/children/{childName}`),
    // Nothing modelled above it.
    op("POST", `${RG}/gadgets/{gadgetName}/ping`),
  ];
  const r = attachNestedOperations([site, slot], [{
    ir: project({
      nestedOperations: nested,
      types: {
        Inspection: {
          kind: "model",
          name: "Inspection",
          props: [],
          polymorphic: false,
        },
      },
    }),
    history: noHistory,
  }]);
  assertEquals(r.attached, 3);
  assertEquals(r.skipped, {
    "below a child resource the rules skip": 1,
    "provider method: the nearest model is another provider's": 1,
    "a modelled resource already has it": 1,
    "provider method: no modelled resource above it": 1,
  });
  // Handed to their namespaces' provider models instead (§19).
  assertEquals([...r.forProvider].map((o) => o.path).sort(), [
    `${RG}/gadgets/{gadgetName}/ping`,
    `${SITE}/providers/Microsoft.Insights/metrics`,
  ]);
  const added = (t: NestedTarget) =>
    t.resource.operations.slice(t === site ? 2 : 1).map((
      o,
    ) => [o.verb, o.path, o.kind]);
  assertEquals(added(site), [
    ["POST", `${SITE}/parts/inspect`, "action"],
    ["POST", `${SITE}/fabrics/{fabricName}/refresh`, "action"],
  ]);
  assertEquals(added(slot), [["POST", `${SLOT}/restart2`, "action"]]);
  // Its types come along, renamed so they can't collide.
  const inspect = site.resource.operations[2];
  assert(inspect.response?.startsWith("nested"), inspect.response);
  assert(site.ir.types[inspect.response!]);
});

Deno.test("a nested operation found in two sources (TypeSpec, then Swagger) is attached once", () => {
  const site = target(["sites"], SITE, []);
  const path = `${SITE}/parts/inspect`;
  const r = attachNestedOperations([site], [
    {
      ir: project({ nestedOperations: [op("POST", path)] }),
      history: noHistory,
    },
    {
      ir: project({
        namespaceVersions: [],
        nestedOperations: [op("POST", path, { versions: [] })],
      }),
      history: noHistory,
    },
  ]);
  assertEquals(r.attached, 1);
  assertEquals(site.resource.operations.length, 2);
});

Deno.test("an operation on a model's own path with a query in its route is that model's", () => {
  // Document DB's restore: a DELETE on the database's own path, told apart
  // by ?softDeleteActionKind=, not an operation below its account.
  const ACCOUNT = `${RG}/softDeletedAccounts/{accountName}`;
  const DB = `${ACCOUNT}/databases/{databaseName}`;
  const account = target(["softDeletedAccounts"], ACCOUNT, []);
  const db = target(["softDeletedAccounts", "databases"], DB, [
    op("DELETE", DB, { kind: "delete", name: "delete" }),
  ]);
  const r = attachNestedOperations([account, db], [{
    ir: project({
      nestedOperations: [
        op("DELETE", `${DB}?softDeleteActionKind=Restore`, { name: "restore" }),
      ],
    }),
    history: noHistory,
  }]);
  assertEquals(r.attached, 1);
  assertEquals(account.resource.operations.length, 1);
  assertEquals(db.resource.operations.map((o) => o.name), [
    "get",
    "delete",
    "restore",
  ]);
});

Deno.test("an operation through a readable child two parameters down is left out", () => {
  // fabrics/{fabricName} has no GET, but its containers/{name} does.
  const site = target(["sites"], SITE, [
    op("GET", `${SITE}/fabrics/{fabricName}/containers/{containerName}`, {
      kind: "read",
    }),
  ]);
  const r = attachNestedOperations([site], [{
    ir: project({
      nestedOperations: [
        op(
          "POST",
          `${SITE}/fabrics/{fabricName}/containers/{containerName}/inquire`,
        ),
        op("POST", `${SITE}/fabrics/{fabricName}/refresh`),
      ],
    }),
    history: noHistory,
  }]);
  assertEquals(r.attached, 1);
  assertEquals(r.skipped, { "below a child resource the rules skip": 1 });
  assertEquals(
    site.resource.operations.at(-1)!.path,
    `${SITE}/fabrics/{fabricName}/refresh`,
  );
});

Deno.test("an operation whose parameter spans segments is handed to its provider model too", () => {
  const site = target(["sites"], SITE, []);
  const r = attachNestedOperations([site], [{
    ir: project({
      nestedOperations: [
        op(
          "GET",
          `${RG}/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/roleAssignments`,
        ),
      ],
    }),
    history: noHistory,
  }]);
  // The runtime fills {parentResourcePath} segment by segment (§21).
  assertEquals(r.forProvider.size, 1);
});

Deno.test("a resource type with no read releases its operations: parent methods, provider methods, no status", () => {
  const SUBP = "/subscriptions/{subscriptionId}/providers/Microsoft.Widget";
  const site = {
    ...target(["sites"], SITE, []),
    history: noHistory,
    source: "typespec" as const,
  };
  // A link: PUT and DELETE on its own path, a list on its parent, no GET.
  const LINK = `${SITE}/apis/{apiId}`;
  const link = {
    ...target(["sites", "apis"], LINK, []),
    history: noHistory,
    source: "typespec" as const,
  };
  link.resource = {
    ...link.resource,
    operations: [
      op("PUT", LINK, {
        kind: "createOrUpdate",
        name: "createOrUpdate",
        group: "SiteApi",
      }),
      op("DELETE", LINK, { kind: "delete", name: "delete", group: "SiteApi" }),
      op("GET", `${SITE}/apis`, {
        kind: "list",
        name: "listBySite",
        group: "SiteApi",
      }),
    ],
  };
  // At provider level, with no read: a setting, and its status endpoint.
  const SETTING = `${SUBP}/settings/{settingName}`;
  const setting = {
    ...target(["settings"], SETTING, []),
    history: noHistory,
    source: "typespec" as const,
  };
  setting.resource = {
    ...setting.resource,
    operations: [
      op("PUT", SETTING, {
        kind: "createOrUpdate",
        name: "createOrUpdate",
        group: "Settings",
      }),
      op("GET", `${SUBP}/locations/{location}/operationResults/{operationId}`, {
        kind: "action",
        name: "status",
      }),
    ],
  };
  const { released, sources } = releaseUnreadable([site, link, setting]);
  assertEquals([...released], [link, setting]);
  const r = attachNestedOperations(
    [site, link, setting].filter((c) => !released.has(c)),
    sources,
  );
  // The link's three operations are the site's now (apiId an argument).
  assertEquals(r.attached, 3);
  assertEquals(
    site.resource.operations.slice(1).map((o) => [o.verb, o.path, o.kind]),
    [
      ["PUT", LINK, "action"],
      ["DELETE", LINK, "action"],
      ["GET", `${SITE}/apis`, "action"],
    ],
  );
  // The setting's PUT goes to the provider model; its status endpoint is
  // never released.
  assertEquals([...r.forProvider].map((o) => [o.verb, o.path]), [[
    "PUT",
    SETTING,
  ]]);
});
