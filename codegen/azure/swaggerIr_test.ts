// Swagger -> IR conversion for services Azure only describes in Swagger.

import { assert, assertEquals } from "@std/assert";
import { join } from "@std/path";
import type { IrModel, IrProject } from "./ir.ts";
import { SwaggerHistory } from "./swagger.ts";
import { swaggerToIr } from "./swaggerIr.ts";

const RG = "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}";
const GADGETS = `${RG}/providers/Microsoft.Gadget/gadgets`;
const GADGET = `${GADGETS}/{gadgetName}`;

const ok = (ref: string) => ({ "200": { schema: { $ref: ref } } });
const body = (ref: string) => ({
  name: "body",
  in: "body",
  schema: { $ref: ref },
});

function spec(extraProps: Record<string, unknown>) {
  return {
    swagger: "2.0",
    paths: {
      [GADGET]: {
        get: {
          operationId: "Gadgets_Get",
          description: "Gets a gadget.",
          responses: ok("#/definitions/Gadget"),
        },
        put: {
          operationId: "Gadgets_CreateOrUpdate",
          "x-ms-long-running-operation": true,
          parameters: [body("#/definitions/Gadget")],
          responses: ok("#/definitions/Gadget"),
        },
        patch: {
          operationId: "Gadgets_Update",
          parameters: [body("#/definitions/GadgetUpdate")],
          responses: ok("#/definitions/Gadget"),
        },
        delete: {
          operationId: "Gadgets_Delete",
          parameters: [{ name: "force", in: "query", type: "boolean" }, {
            name: "api-version",
            in: "query",
            type: "string",
          }],
          responses: { "200": {} },
        },
      },
      [GADGETS]: {
        get: {
          operationId: "Gadgets_ListByResourceGroup",
          "x-ms-pageable": { nextLinkName: "nextLink" },
          responses: ok("#/definitions/GadgetList"),
        },
      },
      "/subscriptions/{subscriptionId}/providers/Microsoft.Gadget/gadgets": {
        get: {
          operationId: "Gadgets_List",
          "x-ms-pageable": { nextLinkName: "nextLink" },
          responses: ok("#/definitions/GadgetList"),
        },
      },
      [`${GADGET}/listKeys`]: {
        post: {
          operationId: "Gadgets_ListKeys",
          responses: ok("#/definitions/Keys"),
        },
      },
      [`${GADGET}/parts`]: {
        get: {
          operationId: "Parts_List",
          "x-ms-pageable": {},
          responses: ok("#/definitions/GadgetList"),
        },
      },
      [`${GADGET}/parts/{partName}`]: {
        get: { operationId: "Parts_Get", responses: ok("#/definitions/Part") },
        put: {
          operationId: "Parts_CreateOrUpdate",
          parameters: [body("#/definitions/Part")],
          responses: ok("#/definitions/Part"),
        },
      },
      "/subscriptions/{subscriptionId}/providers/Microsoft.Gadget/locations/{location}/usages/{usageName}":
        {
          get: {
            operationId: "Usages_Get",
            responses: ok("#/definitions/Part"),
          },
        },
      "/providers/Microsoft.Gadget/operations": {
        get: {
          operationId: "Operations_List",
          responses: ok("#/definitions/GadgetList"),
        },
      },
    },
    definitions: {
      "Common.Resource": {
        properties: {
          id: { type: "string", readOnly: true },
          name: { type: "string", readOnly: true },
          kind: { type: "string" },
        },
        discriminator: "kind",
      },
      Gadget: {
        allOf: [{ $ref: "#/definitions/Common.Resource" }],
        required: ["location"],
        properties: {
          location: { type: "string", "x-ms-mutability": ["read", "create"] },
          properties: { $ref: "#/definitions/GadgetProperties" },
        },
      },
      GadgetProperties: {
        properties: {
          size: {
            type: "string",
            enum: ["Small", "Large"],
            "x-ms-enum": { name: "Size", modelAsString: true },
          },
          mode: {
            type: "string",
            enum: ["On", "Off"],
            "x-ms-enum": { name: "Mode", modelAsString: false },
          },
          password: {
            type: "string",
            "x-ms-secret": true,
            "x-ms-mutability": ["create"],
          },
          labels: { type: "object", additionalProperties: { type: "string" } },
          context: { $ref: "#/definitions/Common.Context" },
          ...extraProps,
        },
      },
      "Common.Context": { properties: { source: { type: "string" } } },
      GadgetUpdate: {
        properties: {
          labels: { type: "object", additionalProperties: { type: "string" } },
        },
      },
      GadgetList: {
        properties: {
          value: { type: "array", items: { $ref: "#/definitions/Gadget" } },
          nextLink: { type: "string" },
        },
      },
      Keys: {
        properties: { keys: { type: "array", items: { type: "string" } } },
      },
      Part: {
        properties: {
          id: { type: "string", readOnly: true },
          colour: { type: "string" },
        },
      },
    },
  };
}

async function convert(): Promise<IrProject> {
  const dir = await Deno.makeTempDir();
  try {
    for (
      const [status, version, extra] of [
        ["stable", "2023-01-01", {}],
        ["preview", "2024-06-01-preview", { shiny: { type: "boolean" } }],
      ] as const
    ) {
      await Deno.mkdir(join(dir, status, version), { recursive: true });
      await Deno.writeTextFile(
        join(dir, status, version, "gadget.json"),
        JSON.stringify(spec(extra)),
      );
    }
    return swaggerToIr(
      SwaggerHistory.load([join(dir, "stable"), join(dir, "preview")]),
      "gadget",
    );
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

Deno.test("swaggerToIr finds resource types by ARM path shape", async () => {
  const ir = await convert();
  assertEquals(
    ir.resources.map((r) => `${r.provider}/${r.types.join("/")}`).sort(),
    [
      "Microsoft.Gadget/gadgets",
      "Microsoft.Gadget/gadgets/parts",
      "Microsoft.Gadget/locations/usages",
    ],
  );
  assertEquals(ir.namespaceVersions, []);
  assertEquals(ir.resources.every((r) => r.kind === "Swagger"), true);
});

Deno.test("swaggerToIr classifies lifecycle, lists and actions", async () => {
  const ir = await convert();
  const gadget = ir.resources.find((r) => r.types.join("/") === "gadgets")!;
  assertEquals(
    gadget.operations.map((o) => [o.name, o.group, o.kind, o.verb, o.lro]),
    [
      ["get", "Gadgets", "read", "GET", false],
      ["createOrUpdate", "Gadgets", "createOrUpdate", "PUT", true],
      ["update", "Gadgets", "update", "PATCH", false],
      ["delete", "Gadgets", "delete", "DELETE", false],
      ["listByResourceGroup", "Gadgets", "list", "GET", false],
      ["list", "Gadgets", "list", "GET", false],
      ["listKeys", "Gadgets", "action", "POST", false],
    ],
  );
  // The child collection (GET .../parts) is not an action.
  assert(!gadget.operations.some((o) => o.path.endsWith("/parts")));
  const del = gadget.operations.find((o) => o.kind === "delete")!;
  assertEquals(del.query.map((q) => q.name), ["force"]);
  assert(
    gadget.operations.find((o) => o.name === "createOrUpdate")!.body?.model,
  );
});

Deno.test("swaggerToIr maps visibility, secrets, enums, inheritance and takes the newest schema", async () => {
  const ir = await convert();
  const gadget = ir.resources.find((r) => r.types.join("/") === "gadgets")!;
  const model = ir.types[gadget.model] as IrModel;
  assertEquals(model.polymorphic, true);
  const byName = Object.fromEntries(model.props.map((p) => [p.name, p]));
  assertEquals(byName.id.visibility, ["Read"]);
  assertEquals(byName.location.visibility, ["Create", "Read"]);
  assertEquals(byName.location.optional, false);
  const props = ir.types[byName.properties.type] as IrModel;
  const p = Object.fromEntries(props.props.map((x) => [x.name, x]));
  assertEquals(p.password.secret, true);
  assertEquals(p.password.visibility, ["Create"]);
  assertEquals(ir.types[p.size.type], {
    kind: "enum",
    values: ["Small", "Large"],
    open: true,
  });
  assertEquals(ir.types[p.mode.type], {
    kind: "enum",
    values: ["On", "Off"],
    open: false,
  });
  assertEquals(ir.types[p.labels.type].kind, "record");
  // The schema comes from the newest version, here a preview.
  assert("shiny" in p, "field from the newest (preview) version");
  // Dotted definition names survive as the model name (the emitter makes
  // them identifiers).
  assert(
    Object.values(ir.types).some((t) =>
      t.kind === "model" && t.name === "Common.Context"
    ),
  );
});

Deno.test("swaggerToIr maps boolean and nullable enums to usable types", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const doc = spec({
      enabled: { type: "boolean", enum: [true] },
      tier: {
        type: "string",
        enum: ["Basic", "Premium", null],
        "x-ms-enum": { name: "Tier", modelAsString: false },
      },
    });
    await Deno.mkdir(join(dir, "stable", "2023-01-01"), { recursive: true });
    await Deno.writeTextFile(
      join(dir, "stable", "2023-01-01", "gadget.json"),
      JSON.stringify(doc),
    );
    const ir = swaggerToIr(
      SwaggerHistory.load([join(dir, "stable")]),
      "gadget",
    );
    const gadget = ir.resources.find((r) => r.types.join("/") === "gadgets")!;
    const model = ir.types[gadget.model] as IrModel;
    const props = ir.types[
      model.props.find((p) => p.name === "properties")!.type
    ] as IrModel;
    const byName = Object.fromEntries(
      props.props.map((p) => [p.name, ir.types[p.type]]),
    );
    assertEquals(byName.enabled, { kind: "scalar", scalar: "boolean" });
    assertEquals(byName.tier, {
      kind: "enum",
      values: ["Basic", "Premium"],
      open: false,
    });
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("subtypes come from allOf by x-ms-discriminator-value; typeless schemas are free-form", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.mkdir(join(dir, "stable", "2023-01-01"), { recursive: true });
    await Deno.writeTextFile(
      join(dir, "stable", "2023-01-01", "gadget.json"),
      JSON.stringify({
        swagger: "2.0",
        paths: {
          [GADGET]: {
            get: {
              operationId: "Gadgets_Get",
              responses: ok("#/definitions/Gadget"),
            },
            put: {
              operationId: "Gadgets_CreateOrUpdate",
              parameters: [body("#/definitions/Gadget")],
              responses: ok("#/definitions/Gadget"),
            },
          },
        },
        definitions: {
          Gadget: {
            properties: {
              trigger: { $ref: "#/definitions/Trigger" },
              settings: { description: "Free-form JSON." },
              config: { type: "object" },
              empty: { type: "string", properties: {} },
            },
          },
          Trigger: {
            discriminator: "kind",
            required: ["kind"],
            properties: { kind: { type: "string" } },
          },
          Schedule: {
            "x-ms-discriminator-value": "ScheduleTrigger",
            allOf: [{ $ref: "#/definitions/Trigger" }],
            properties: { cron: { type: "string" } },
          },
          Daily: {
            allOf: [{ $ref: "#/definitions/Schedule" }],
            properties: { hour: { type: "integer" } },
          },
        },
      }),
    );
    const ir = swaggerToIr(
      SwaggerHistory.load([join(dir, "stable")]),
      "gadget",
    );
    const gadget = ir.types[ir.resources[0].model] as IrModel;
    const byName = Object.fromEntries(gadget.props.map((p) => [p.name, p]));
    const trigger = ir.types[byName.trigger.type] as IrModel;
    assertEquals(trigger.discriminator?.property, "kind");
    assertEquals(Object.keys(trigger.discriminator!.subtypes).sort(), [
      "Daily",
      "ScheduleTrigger",
    ]);
    const daily = ir.types[trigger.discriminator!.subtypes.Daily] as IrModel;
    assertEquals(daily.props.map((p) => p.name), ["kind", "cron", "hour"]);
    for (const free of ["settings", "config"]) {
      assertEquals(ir.types[byName[free].type], {
        kind: "scalar",
        scalar: "unknown",
      }, free);
    }
    assertEquals(ir.types[byName.empty.type], {
      kind: "scalar",
      scalar: "string",
    });
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("swaggerToIr: provider operations, with no resource behind them", async () => {
  const dir = await Deno.makeTempDir();
  const SUBP = "/subscriptions/{subscriptionId}/providers/Microsoft.Gadget";
  try {
    const v = join(dir, "stable", "2023-01-01");
    await Deno.mkdir(v, { recursive: true });
    await Deno.writeTextFile(join(v, "gadget.json"), JSON.stringify(spec({})));
    await Deno.writeTextFile(
      join(v, "provider.json"),
      JSON.stringify({
        swagger: "2.0",
        paths: {
          [`${SUBP}/checkNameAvailability`]: {
            post: {
              operationId: "Gadgets_CheckNameAvailability",
              description: "Checks a gadget name.",
              parameters: [body("#/definitions/NameCheck")],
              responses: ok("#/definitions/NameCheckResult"),
            },
          },
          [`${SUBP}/locations/{location}/capabilities`]: {
            get: {
              operationId: "Capabilities_ListByLocation",
              parameters: [{
                name: "location",
                in: "path",
                required: true,
                type: "string",
              }],
              "x-ms-pageable": { nextLinkName: "nextLink" },
              responses: ok("#/definitions/UsageList"),
            },
          },
          // Not provider operations: the operations list and a status endpoint.
          "/providers/Microsoft.Gadget/operations": {
            get: {
              operationId: "Operations_List",
              responses: ok("#/definitions/UsageList"),
            },
          },
          [`${SUBP}/locations/{location}/operationResults/{operationId}`]: {
            get: {
              operationId: "OperationResults_Get",
              responses: { "200": {} },
            },
          },
        },
        definitions: {
          NameCheck: {
            properties: { name: { type: "string" }, type: { type: "string" } },
          },
          NameCheckResult: {
            properties: { nameAvailable: { type: "boolean" } },
          },
          UsageList: {
            properties: {
              value: {
                type: "array",
                items: { properties: { currentValue: { type: "integer" } } },
              },
              nextLink: { type: "string" },
            },
          },
        },
      }),
    );
    const ir = swaggerToIr(
      SwaggerHistory.load([join(dir, "stable")]),
      "gadget",
    );
    // The subscription-wide gadgets list and the location's usages belong to
    // resources (the gadget, and the usage type spec() declares).
    assertEquals(
      (ir.providerOperations ?? []).map((
        o,
      ) => [o.name, o.group, o.verb, o.path]),
      [
        [
          "checkNameAvailability",
          "Gadgets",
          "POST",
          `${SUBP}/checkNameAvailability`,
        ],
        [
          "listByLocation",
          "Capabilities",
          "GET",
          `${SUBP}/locations/{location}/capabilities`,
        ],
      ],
    );
    const [check] = ir.providerOperations!;
    assert(check.body?.model, "the name check takes a body model");
    assertEquals(check.doc, "Checks a gadget name.");
    // The provider file adds no resources: the same as spec() on its own.
    assertEquals(
      ir.resources.map((r) => r.instancePath).sort(),
      (await convert()).resources.map((r) => r.instancePath).sort(),
    );
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("swaggerToIr: operations below a resource no resource claims", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const v = join(dir, "stable", "2023-01-01");
    await Deno.mkdir(v, { recursive: true });
    await Deno.writeTextFile(join(v, "gadget.json"), JSON.stringify(spec({})));
    await Deno.writeTextFile(
      join(v, "nested.json"),
      JSON.stringify({
        swagger: "2.0",
        paths: {
          // Two literal segments below the gadget: no resource rule takes it.
          [`${GADGET}/parts/inspect`]: {
            post: {
              operationId: "GadgetParts_Inspect",
              responses: ok("#/definitions/Inspection"),
            },
            head: {
              operationId: "GadgetParts_Exists",
              responses: { "200": {} },
            },
          },
        },
        definitions: {
          Inspection: { properties: { ok: { type: "boolean" } } },
        },
      }),
    );
    const ir = swaggerToIr(
      SwaggerHistory.load([join(dir, "stable")]),
      "gadget",
    );
    // HEAD is left out; POST is kept.
    assertEquals(
      (ir.nestedOperations ?? []).map((o) => [o.name, o.group, o.verb, o.path]),
      [["inspect", "GadgetParts", "POST", `${GADGET}/parts/inspect`]],
    );
    assertEquals(ir.providerOperations, undefined);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("swaggerToIr: a type segment that is an enum parameter carries its values", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const v = join(dir, "stable", "2023-01-01");
    await Deno.mkdir(v, { recursive: true });
    const RS = `${GADGET}/{recordType}/{relativeRecordSetName}`;
    await Deno.writeTextFile(
      join(v, "records.json"),
      JSON.stringify({
        swagger: "2.0",
        paths: {
          [RS]: {
            parameters: [{
              name: "recordType",
              in: "path",
              required: true,
              type: "string",
              enum: ["A", "TXT"],
            }],
            get: {
              operationId: "RecordSets_Get",
              responses: ok("#/definitions/RecordSet"),
            },
          },
        },
        definitions: {
          RecordSet: { properties: { id: { type: "string", readOnly: true } } },
        },
      }),
    );
    const ir = swaggerToIr(
      SwaggerHistory.load([join(dir, "stable")]),
      "gadget",
    );
    const r = ir.resources.find((x) => x.types.includes("{recordType}"))!;
    assertEquals(r.segmentValues, { recordType: ["A", "TXT"] });
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});
