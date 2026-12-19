import { assertEquals } from "@std/assert";
import { carryOlderOperations, resourceKey } from "./carry.ts";
import type { IrOperation, IrProject } from "./ir.ts";
import type { SwaggerHistory } from "./swagger.ts";

const P =
  "/subscriptions/{subscriptionId}/providers/Microsoft.Widget/widgets/{widgetName}";

const op = (
  kind: IrOperation["kind"],
  verb: IrOperation["verb"],
  path: string,
  extra: Partial<IrOperation> = {},
): IrOperation => ({
  name: kind,
  group: "Widgets",
  kind,
  verb,
  path,
  lro: false,
  query: [],
  versions: [],
  ...extra,
});

const project = (
  ops: IrOperation[],
  types: IrProject["types"],
  namespaceVersions: string[],
): IrProject => ({
  schemaVersion: 1,
  project: "widget",
  namespaceVersions,
  resources: [{
    provider: "Microsoft.Widget",
    types: ["widgets"],
    kind: "Tracked",
    singleton: false,
    instancePath: P,
    model: "Widget",
    versions: namespaceVersions,
    operations: ops,
  }],
  types,
  warnings: [],
});

/** Older versions by operation: verb and path -> versions. */
const history = (byOp: Record<string, string[]>) =>
  ({
    opVersions: (verb: string, path: string) =>
      byOp[`${verb} ${path.replace(/\{[^}]+\}/g, "{}")}`] ?? [],
  }) as unknown as SwaggerHistory;

Deno.test("an operation only older API versions have is carried, with its types", () => {
  const ts = project(
    [op("read", "GET", P, { versions: ["2026-01-01"] })],
    {
      Widget: { kind: "model", name: "Widget", props: [], polymorphic: false },
    },
    ["2026-01-01"],
  );
  const older = project(
    [
      op("read", "GET", P),
      op("action", "POST", `${P}/restart`, {
        name: "restart",
        body: { type: "RestartBody", model: true },
      }),
    ],
    {
      RestartBody: {
        kind: "model",
        name: "RestartBody",
        props: [{
          name: "mode",
          type: "scalar:string",
          optional: true,
          visibility: [],
          secret: false,
        }],
        polymorphic: false,
      },
      "scalar:string": { kind: "scalar", scalar: "string" },
    },
    [],
  );
  const shape = `${P}/restart`.replace(/\{[^}]+\}/g, "{}");
  const kept = carryOlderOperations(
    { resource: ts.resources[0], ir: ts },
    {
      resource: older.resources[0],
      ir: older,
      history: history({
        [`POST ${shape}`]: ["2024-01-01", "2026-01-01"],
        [`GET ${P.replace(/\{[^}]+\}/g, "{}")}`]: ["2024-01-01"],
      }),
    },
    new Set(ts.namespaceVersions),
  )!;
  // The read TypeSpec has is not carried; restart is, with the older version
  // only (TypeSpec has the last word on its own versions).
  assertEquals(kept.carried, [`POST ${P}/restart`]);
  const restart = kept.resource.operations[1];
  assertEquals(restart.versions, ["2024-01-01"]);
  // Its types come along, renamed, and refer to each other by new names.
  assertEquals(restart.body?.type, "older:RestartBody");
  const body = kept.ir.types["older:RestartBody"];
  assertEquals(
    body.kind === "model" ? body.props[0].type : null,
    "older:scalar:string",
  );
  // The project's own types are untouched.
  assertEquals(kept.ir.types.Widget, ts.types.Widget);
  assertEquals(ts.resources[0].operations.length, 1);
});

Deno.test("nothing is carried when TypeSpec covers every version that has an operation", () => {
  const ts = project(
    [op("read", "GET", P, { versions: ["2026-01-01"] })],
    {},
    ["2026-01-01"],
  );
  const older = project([op("action", "POST", `${P}/restart`)], {}, []);
  assertEquals(
    carryOlderOperations(
      { resource: ts.resources[0], ir: ts },
      {
        resource: older.resources[0],
        ir: older,
        history: history({
          [`POST ${`${P}/restart`.replace(/\{[^}]+\}/g, "{}")}`]: [
            "2026-01-01",
          ],
        }),
      },
      new Set(ts.namespaceVersions),
    ),
    null,
  );
});

Deno.test("resourceKey matches across parameter names and case", () => {
  const a = project([], {}, []).resources[0];
  const b = {
    ...a,
    provider: "microsoft.widget",
    instancePath: P.replace("{widgetName}", "{name}").toLowerCase(),
  };
  assertEquals(resourceKey(a), resourceKey(b));
});

Deno.test("a resource with a fixed name gains no list from older versions", () => {
  const fixed = `${P}/config/logs`;
  const ts = project(
    [op("read", "GET", fixed, { versions: ["2026-01-01"] })],
    {},
    [
      "2026-01-01",
    ],
  );
  ts.resources[0] = { ...ts.resources[0], instancePath: fixed };
  const collection = `${P}/config`;
  const older = project(
    [
      op("list", "GET", collection),
      op("action", "POST", `${fixed}/reset`),
    ],
    {},
    [],
  );
  const shape = (p: string) => p.replace(/\{[^}]+\}/g, "{}");
  const kept = carryOlderOperations(
    { resource: ts.resources[0], ir: ts },
    {
      resource: older.resources[0],
      ir: older,
      history: history({
        [`GET ${shape(collection)}`]: ["2024-01-01"],
        [`POST ${shape(`${fixed}/reset`)}`]: ["2024-01-01"],
      }),
    },
    new Set(ts.namespaceVersions),
  )!;
  assertEquals(kept.carried, [`POST ${fixed}/reset`]);
});
