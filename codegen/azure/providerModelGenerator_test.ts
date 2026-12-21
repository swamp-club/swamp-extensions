import { assert, assertEquals } from "@std/assert";
import { join } from "@std/path";
import type { IrOperation, IrType } from "./ir.ts";
import { operationKey } from "./modelNames.ts";
import {
  buildProviderModel,
  providerIdentity,
  type ProviderOperation,
} from "./providerModelGenerator.ts";
import { formatCode } from "../shared/version.ts";

const SUBP = "/subscriptions/{subscriptionId}/providers/Microsoft.Widget";

const types: Record<string, IrType> = {
  "scalar:string": { kind: "scalar", scalar: "string" },
  "scalar:boolean": { kind: "scalar", scalar: "boolean" },
  NameCheck: {
    kind: "model",
    name: "NameCheck",
    props: [
      {
        name: "name",
        type: "scalar:string",
        optional: false,
        visibility: ["Read", "Create", "Update"],
        secret: false,
      },
      {
        name: "type",
        type: "scalar:string",
        optional: true,
        visibility: ["Read", "Create", "Update"],
        secret: false,
      },
    ],
    polymorphic: false,
  },
  NameCheckResult: {
    kind: "model",
    name: "NameCheckResult",
    props: [{
      name: "nameAvailable",
      type: "scalar:boolean",
      optional: true,
      visibility: ["Read", "Create", "Update"],
      secret: false,
    }],
    polymorphic: false,
  },
  Keys: {
    kind: "model",
    name: "Keys",
    props: [{
      name: "primaryKey",
      type: "scalar:string",
      optional: true,
      visibility: ["Read", "Create", "Update"],
      secret: true,
    }],
    polymorphic: false,
  },
};

const op = (
  name: string,
  group: string,
  verb: IrOperation["verb"],
  path: string,
  extra: Partial<IrOperation> = {},
): IrOperation => ({
  name,
  group,
  kind: "action",
  verb,
  path,
  lro: false,
  query: [],
  versions: ["2026-01-01", "2025-01-01"],
  ...extra,
});

const provider = (o: IrOperation, resourceType: string): ProviderOperation => ({
  op: o,
  types,
  namespace: "Microsoft.Widget",
  resourceType,
  source: "typespec",
});

const OPS = [
  provider(
    op(
      "checkNameAvailability",
      "Widgets",
      "POST",
      `${SUBP}/checkNameAvailability`,
      {
        body: { type: "NameCheck", model: true },
        response: "NameCheckResult",
        doc: "Checks a widget name.\nMore text.",
      },
    ),
    "checkNameAvailability",
  ),
  // Two operations named list, in different groups, and one named delete.
  provider(
    op("list", "Usages", "GET", `${SUBP}/locations/{location}/usages`),
    "locations/usages",
  ),
  provider(op("list", "SkusOperationGroup", "GET", `${SUBP}/skus`), "skus"),
  provider(op("delete", "Caches", "POST", `${SUBP}/purgeCache`), "purgeCache"),
  provider(
    op(
      "listKeys",
      "Tenant",
      "POST",
      "/providers/Microsoft.Widget/listTenantKeys",
      { response: "Keys" },
    ),
    "listTenantKeys",
  ),
  provider(
    op(
      "list",
      "Metrics",
      "GET",
      "/{resourceUri}/providers/Microsoft.Widget/metrics",
      {
        query: [{
          name: "metricnames",
          type: "scalar:string",
          optional: true,
          secret: false,
        }],
      },
    ),
    "metrics",
  ),
];

Deno.test("provider model: names, descriptors and arguments", async () => {
  const m = buildProviderModel({
    extension: "widget",
    namespace: "Microsoft.Widget",
    operations: OPS,
  });
  assertEquals(m.modelType, "@swamp/azure/widget/provider");
  assertEquals(m.fileName, "provider.ts");
  assertEquals(m.identity, providerIdentity("Microsoft.Widget", "widget"));
  assertEquals(m.globalArgNames, ["accessToken", "endpoint", "subscriptionId"]);
  // A shared or reserved name takes its operation group as a prefix.
  assertEquals(Object.values(m.methodNames).sort(), [
    "cachesDelete",
    "checkNameAvailability",
    "listKeys",
    "metricsList",
    "skusList",
    "usagesList",
  ]);
  assertEquals(
    m.methodNames[
      operationKey("action", "POST", `${SUBP}/checkNameAvailability`)
    ],
    "checkNameAvailability",
  );
  const src = await formatCode(m.render("2026.12.21.1"));
  // The type its path names, for the registration; results named provider-<method>.
  assert(src.includes(`"resourceType": "locations/usages"`));
  assert(
    src.includes(`"instancePath": "/providers/Microsoft.Widget/provider"`),
  );
  // A response with a secret field goes to the vault.
  assert(
    /runAction\([^)]*"listKeys",\s*args,\s*false,\s*"secretResult"/.test(src),
  );
  assert(src.includes("secretResult: {"));
  assert(src.includes(`description: "Checks a widget name."`));

  // The rendered model loads, and its methods take the right arguments.
  const dir = await Deno.makeTempDir();
  try {
    await Deno.mkdir(join(dir, "_lib"));
    await Deno.copyFile(
      new URL("./runtime/azure.ts", import.meta.url),
      join(dir, "_lib", "azure.ts"),
    );
    await Deno.writeTextFile(join(dir, "provider.ts"), src);
    const { model } = await import(join(dir, "provider.ts"));
    assertEquals(
      Object.keys(model.methods).sort(),
      Object.values(m.methodNames).sort(),
    );
    const check = model.methods.checkNameAvailability.arguments;
    assertEquals(check.parse({ name: "w1" }), { name: "w1" });
    // Body fields are optional, as on resource actions: Azure validates them.
    assertEquals(check.parse({}), {});
    // Path parameters other than the subscription are method arguments.
    assert(!model.methods.usagesList.arguments.safeParse({}).success);
    assertEquals(
      model.methods.usagesList.arguments.parse({ location: "westus" }),
      { location: "westus" },
    );
    assertEquals(
      model.methods.metricsList.arguments.parse({
        resourceUri: "/x",
        metricnames: "cpu",
      }),
      { resourceUri: "/x", metricnames: "cpu" },
    );
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("provider model: published names win, and a removed one is never reused", () => {
  const usagesKey = operationKey(
    "action",
    "GET",
    `${SUBP}/locations/{location}/usages`,
  );
  const m = buildProviderModel({
    extension: "widget",
    namespace: "Microsoft.Widget",
    operations: OPS,
    publishedMethods: {
      [usagesKey]: "listUsages",
      // An operation Azure removed: its name stays taken.
      [operationKey("action", "POST", `${SUBP}/gone`)]: "skusList",
    },
  });
  assertEquals(m.methodNames[usagesKey], "listUsages");
  assertEquals(
    m.methodNames[operationKey("action", "GET", `${SUBP}/skus`)],
    "skusList2",
  );
});

Deno.test("provider model: no subscription argument when no operation needs one", () => {
  const m = buildProviderModel({
    extension: "widget",
    namespace: "Microsoft.Widget",
    operations: [OPS[4]],
  });
  assertEquals(m.globalArgNames, ["accessToken", "endpoint"]);
  assert(!m.render("2026.12.21.1").includes(`"subscriptionId":`));
});
