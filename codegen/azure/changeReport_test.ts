import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import {
  compareModel,
  hasBreaking,
  methodNamesOf,
  renderChangeReport,
  requiredOf,
  upgradeNote,
} from "./changeReport.ts";
import { buildAzureModel } from "./extensionModelGenerator.ts";
import { extractGlobalArgsFieldNames } from "../shared/upgradesGenerator.ts";
import { formatCode } from "../shared/version.ts";
import type { IrOperation, IrProp, IrType } from "./ir.ts";

const PATH =
  "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Widget/widgets/{widgetName}";
const V = ["2026-01-01"];
const prop = (
  name: string,
  optional = true,
  visibility: IrProp["visibility"] = ["Create", "Read", "Update"],
): IrProp => ({
  name,
  type: "scalar:string",
  optional,
  visibility,
  secret: false,
});

function render(props: IrProp[], actions: string[]): string {
  const op = (
    o: Partial<IrOperation> & Pick<IrOperation, "name" | "kind" | "verb">,
  ) => ({
    group: "Widgets",
    path: PATH,
    lro: false,
    query: [],
    versions: V,
    ...o,
  });
  const types: Record<string, IrType> = {
    "scalar:string": { kind: "scalar", scalar: "string" },
    "model:Widget": {
      kind: "model",
      name: "Widget",
      polymorphic: false,
      props,
    },
  };
  const built = buildAzureModel({
    resource: {
      provider: "Microsoft.Widget",
      types: ["widgets"],
      kind: "Tracked",
      singleton: false,
      instancePath: PATH,
      model: "model:Widget",
      versions: V,
      operations: [
        op({ name: "get", kind: "read", verb: "GET" }),
        op({
          name: "createOrUpdate",
          kind: "createOrUpdate",
          verb: "PUT",
          body: { type: "model:Widget", model: true },
        }),
        ...actions.map((a) =>
          op({ name: a, kind: "action", verb: "POST", path: `${PATH}/${a}` })
        ),
      ],
    },
    types,
    namespaceVersions: V,
    history: null,
  });
  if ("skipped" in built) throw new Error(built.skipped);
  return built.render("2026.01.01.1");
}

Deno.test("methods and required arguments are read from a rendered model", () => {
  const src = render([prop("location", false), prop("sku")], ["start", "stop"]);
  assertEquals(methodNamesOf(src), ["create", "get", "sync", "start", "stop"]);
  assertEquals(requiredOf(src), ["location"]);
});

Deno.test("removed methods and arguments and newly required ones are breaking", () => {
  const before = render([prop("location", false), prop("sku"), prop("tier")], [
    "start",
    "stop",
  ]);
  const after = render([
    prop("location", false),
    prop("sku", false),
    prop("zone"),
  ], [
    "start",
    "restart",
  ]);
  const change = compareModel("@swamp/azure/widget/widget", before, after)!;
  assertEquals(change.removedMethods, ["stop"]);
  assertEquals(change.addedMethods, ["restart"]);
  assertEquals(change.removedArgs, ["tier"]);
  assertEquals(change.addedArgs, ["zone"]);
  assertEquals(change.newlyRequired, ["sku"]);
  const report = { changes: [change], newModels: [], retired: [] };
  assert(hasBreaking(report));
  const md = renderChangeReport(report);
  assertStringIncludes(md, "**Breaking changes: 1 changed model(s).**");
  assertStringIncludes(
    md,
    "| `@swamp/azure/widget/widget` | `stop` | `tier` | `sku` |",
  );
});

Deno.test("an unchanged model and a purely additive one are not breaking", () => {
  const before = render([prop("location", false)], ["start"]);
  assertEquals(
    compareModel("@swamp/azure/widget/widget", before, before),
    null,
  );
  const after = render([prop("location", false), prop("sku")], [
    "start",
    "stop",
  ]);
  const change = compareModel("@swamp/azure/widget/widget", before, after)!;
  const report = {
    changes: [change],
    newModels: ["@swamp/azure/widget/gadget"],
    retired: [],
  };
  assertEquals(hasBreaking(report), false);
  const md = renderChangeReport(report);
  assertStringIncludes(md, "No breaking changes.");
  assertStringIncludes(md, "- New models: 1");
});

Deno.test("a retired model is breaking", () => {
  const report = {
    changes: [],
    newModels: [],
    retired: ["@swamp/azure/widget/old"],
  };
  assert(hasBreaking(report));
  assertStringIncludes(
    renderChangeReport(report),
    "- `@swamp/azure/widget/old`",
  );
});

Deno.test("formatting is not a change: wrapped keys and multi-line REQUIRED", () => {
  const before = `const REQUIRED: string[] = [
  "location",
  "veryLongArgumentNameThatTheFormatterWraps",
];
const GlobalArgsSchema = z.object({
  "location": z.string(),
  "veryLongArgumentNameThatTheFormatterWraps":
    z.string().describe("x").optional(),
});
  methods: {
    create: {
    },
  },
`;
  const after =
    `const REQUIRED: string[] = ["location","veryLongArgumentNameThatTheFormatterWraps"];
const GlobalArgsSchema = z.object({
  "location": z.string(),
  "veryLongArgumentNameThatTheFormatterWraps": z.string().describe("x").optional(),
});
  methods: {
    create: {
    },
  },
`;
  assertEquals(compareModel("@swamp/azure/w/w", before, after), null);
});

const withDescriptor = (
  versions: string[],
  fields: [string, string | null, string | null][],
  methods: string[],
) =>
  `const OPS = {};
const RESOURCE = {
    "knownApiVersions": ${JSON.stringify(versions)},
    "fieldVersions": [
${
    fields.map(([p, a, r]) =>
      `      [\n        "${p}",\n        ${a ? `"${a}"` : "null"},\n        ${
        r ? `"${r}"` : "null"
      },\n      ],`
    ).join("\n")
  }
    ],
};
const GlobalArgsSchema = z.object({
  "name": z.string(),
});
export const model = {
  methods: {
${methods.map((m) => `    ${m}: {\n      description: "x",`).join("\n")}
  },
};`;

Deno.test("upgradeNote names new API versions, methods and nested fields", () => {
  const before = withDescriptor(
    ["2025-01-01"],
    [["properties.size", "2025-01-01", null]],
    ["create", "get"],
  );
  const after = withDescriptor(
    ["2026-01-01", "2025-01-01"],
    [
      ["properties.size", "2025-01-01", "2026-01-01"],
      ["properties.comment", "2026-01-01", null],
    ],
    ["create", "get", "restart"],
  );
  assertEquals(
    upgradeNote(before, after),
    "API versions added: 2026-01-01. Methods added: restart. " +
      "Nested fields added: properties.comment. " +
      "Nested fields removed in the new API versions: properties.size",
  );
});

Deno.test("upgradeNote says plainly when no argument, method or version changed", () => {
  const same = withDescriptor(["2025-01-01"], [], ["get"]);
  assertEquals(
    upgradeNote(same, same.replace('description: "x"', 'description: "y"')),
    "Descriptions or types updated from the specs; stored attributes need no change",
  );
});

Deno.test("a removed model is breaking and names its replacement", () => {
  const r = {
    changes: [],
    newModels: [],
    retired: [],
    removed: [{
      type: "@swamp/azure/widget/old",
      replacedBy: "@swamp/azure/widget/new",
    }],
  };
  assert(hasBreaking(r));
  const md = renderChangeReport(r);
  assertStringIncludes(md, "1 removed model(s)");
  assertStringIncludes(
    md,
    "- `@swamp/azure/widget/old`: use `@swamp/azure/widget/new`",
  );
});

Deno.test("compareModel: a formatted model and its unformatted render are the same", async () => {
  // An inline (anonymous) nested object, as compute's disk has: unformatted,
  // its keys sit at the top level's indent.
  const vis: IrProp["visibility"] = ["Create", "Read", "Update"];
  const built = buildAzureModel({
    resource: {
      provider: "Microsoft.Widget",
      types: ["widgets"],
      kind: "Tracked",
      singleton: false,
      instancePath: PATH,
      model: "model:Widget",
      versions: V,
      operations: [
        {
          name: "get",
          group: "Widgets",
          kind: "read",
          verb: "GET",
          path: PATH,
          lro: false,
          query: [],
          versions: V,
        },
        {
          name: "createOrUpdate",
          group: "Widgets",
          kind: "createOrUpdate",
          verb: "PUT",
          path: PATH,
          lro: false,
          query: [],
          versions: V,
          body: { type: "model:Widget", model: true },
        },
      ],
    },
    types: {
      "scalar:string": { kind: "scalar", scalar: "string" },
      "model:anon": {
        kind: "model",
        name: "",
        polymorphic: false,
        props: ["osType", "tier"].map((name) => ({
          name,
          type: "scalar:string",
          optional: true,
          visibility: vis,
          secret: false,
        })),
      },
      "model:Widget": {
        kind: "model",
        name: "Widget",
        polymorphic: false,
        props: [{
          name: "properties",
          type: "model:anon",
          optional: true,
          visibility: vis,
          secret: false,
        }],
      },
    },
    namespaceVersions: V,
    history: null,
  });
  assert(!("skipped" in built));
  const raw = built.render("2026.01.01.1");
  const formatted = await formatCode(raw);
  assertEquals(compareModel("w", formatted, raw), null);
  assertEquals(
    extractGlobalArgsFieldNames(raw),
    extractGlobalArgsFieldNames(formatted),
  );
});
