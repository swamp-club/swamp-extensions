import { assertSnapshot } from "@std/testing/snapshot";
import { findBareSpecifiers } from "../shared/importSpecifiers.ts";
import {
  assert,
  assertEquals,
  assertFalse,
  assertStringIncludes,
} from "@std/assert";
import { generateHetznerExtensionModel } from "./extensionModelGenerator.ts";
import type { HetznerProperty, HetznerResource } from "./pipeline.ts";

function makeResource(
  overrides: Partial<HetznerResource> & {
    noun: string;
    modelSlug: string;
    fileName: string;
  },
): HetznerResource {
  return {
    createProperties: {},
    updateProperties: {},
    resourceProperties: {},
    createRequiredProperties: [],
    handlers: {
      create: true,
      read: true,
      update: true,
      delete: true,
      list: true,
    },
    identifyingField: "id",
    actions: [],
    ...overrides,
  };
}

const stringProp: HetznerProperty = { type: "string" };
const intProp: HetznerProperty = { type: "integer" };

// ---------------------------------------------------------------------------
// Snapshot: all CRUD handlers, natural name field
// ---------------------------------------------------------------------------

Deno.test("generateHetznerExtensionModel - all handlers, natural name", async (t) => {
  const resource = makeResource({
    noun: "servers",
    modelSlug: "servers",
    fileName: "servers.ts",
    createProperties: {
      name: { type: "string", description: "Name of the server" },
      server_type: {
        type: "string",
        description: "ID or name of the server type",
      },
      image: { type: "string", description: "ID or name of the image" },
    },
    updateProperties: {
      name: { type: "string", description: "New name for the server" },
    },
    resourceProperties: {
      id: intProp,
      name: stringProp,
      status: stringProp,
      server_type: {
        type: "object",
        properties: { id: intProp, name: stringProp },
      },
      public_net: {
        type: "object",
        properties: {
          ipv4: { type: "object", properties: { ip: stringProp } },
        },
      },
    },
    createRequiredProperties: ["name", "server_type", "image"],
  });

  await assertGenerated(
    t,
    generateHetznerExtensionModel({
      resource,
      extensionName: "@swamp/hetzner-cloud",
      version: "2026.01.01.1",
    }),
  );
});

// ---------------------------------------------------------------------------
// Snapshot: no update handler, no delete handler
// ---------------------------------------------------------------------------

Deno.test("generateHetznerExtensionModel - read-only (no update, no delete)", async (t) => {
  const resource = makeResource({
    noun: "zones",
    modelSlug: "zones",
    fileName: "zones.ts",
    handlers: {
      create: true,
      read: true,
      update: false,
      delete: false,
      list: true,
    },
    createProperties: {
      name: { type: "string", description: "Zone name" },
      ttl: { type: "integer", description: "TTL" },
    },
    resourceProperties: {
      id: intProp,
      name: stringProp,
      ttl: intProp,
      status: stringProp,
    },
    createRequiredProperties: ["name"],
  });

  await assertGenerated(
    t,
    generateHetznerExtensionModel({
      resource,
      extensionName: "@swamp/hetzner-cloud",
      version: "2026.01.01.1",
    }),
  );
});

// ---------------------------------------------------------------------------
// Snapshot: synthetic name (no "name" or "label" in create properties)
// ---------------------------------------------------------------------------

Deno.test("generateHetznerExtensionModel - synthetic name", async (t) => {
  const resource = makeResource({
    noun: "primary_ips",
    modelSlug: "primary-ips",
    fileName: "primary_ips.ts",
    createProperties: {
      type: {
        type: "string",
        description: "IP type (ipv4 or ipv6)",
        enum: ["ipv4", "ipv6"],
      },
      datacenter: { type: "string", description: "Datacenter name" },
      assignee_type: { type: "string", description: "Resource type (server)" },
    },
    updateProperties: {},
    resourceProperties: {
      id: intProp,
      ip: stringProp,
      type: stringProp,
      datacenter: {
        type: "object",
        properties: { id: intProp, name: stringProp },
      },
    },
    createRequiredProperties: ["type", "assignee_type"],
    handlers: {
      create: true,
      read: true,
      update: false,
      delete: true,
      list: true,
    },
  });

  await assertGenerated(
    t,
    generateHetznerExtensionModel({
      resource,
      extensionName: "@swamp/hetzner-cloud",
      version: "2026.01.01.1",
    }),
  );
});

// ---------------------------------------------------------------------------
// Behavior assertions: token auth arg, list method, validation preserved
// ---------------------------------------------------------------------------

function serversResource(
  handlers?: Partial<HetznerResource["handlers"]>,
): HetznerResource {
  return makeResource({
    noun: "servers",
    modelSlug: "servers",
    fileName: "servers.ts",
    createProperties: {
      name: { type: "string", description: "Name of the server" },
      server_type: { type: "string", description: "Server type" },
      image: { type: "string", description: "Image" },
    },
    updateProperties: {
      name: { type: "string", description: "New name for the server" },
    },
    resourceProperties: { id: intProp, name: stringProp },
    createRequiredProperties: ["name", "server_type", "image"],
    handlers: {
      create: true,
      read: true,
      update: true,
      delete: true,
      list: true,
      ...handlers,
    },
  });
}

function generateServers(handlers?: Partial<HetznerResource["handlers"]>) {
  return generateHetznerExtensionModel({
    resource: serversResource(handlers),
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
}

Deno.test("emits an optional, sensitive token global argument", () => {
  const out = generateServers();
  assertStringIncludes(out, "token: z.string().meta({ sensitive: true })");
  // present in both GlobalArgsSchema (described) and InputsSchema (bare optional)
  assertStringIncludes(
    out,
    "token: z.string().meta({ sensitive: true }).optional(),",
  );
});

Deno.test("threads the token into every lib call but never the request body", () => {
  const out = generateServers();
  // auth-only: must never be serialized into a create/update body
  assert(
    !out.includes("body.token"),
    "token must never be assigned into a request body",
  );
  // threaded as the trailing auth arg on each helper
  assertStringIncludes(out, 'create("/servers", body, g.token)');
  assertStringIncludes(
    out,
    'read("/servers", args.id, context.globalArgs.token)',
  );
  assertStringIncludes(out, 'update("/servers", existing.id, body, g.token)');
  assertStringIncludes(
    out,
    'remove("/servers", args.id, context.globalArgs.token)',
  );
  assertStringIncludes(out, 'tryRead("/servers", existing.id, g.token)');
});

Deno.test("emits a list method when handlers.list is true", () => {
  const out = generateServers({ list: true });
  assertStringIncludes(out, "list: {");
  assertStringIncludes(out, 'listAll("/servers", queryParams, g.token)');
  assertStringIncludes(out, "label_selector");
  assertStringIncludes(out, "result: { count: items.length }");
});

Deno.test("omits the list method when handlers.list is false", () => {
  const out = generateServers({ list: false });
  assert(!out.includes("list: {"), "no list method should be emitted");
  assert(!out.includes("listAll"), "listAll should not be imported or called");
});

Deno.test("create-required args are optional in GlobalArgsSchema", () => {
  const out = generateServers();
  const gas = out.slice(
    out.indexOf("const GlobalArgsSchema"),
    out.indexOf("const ResourceSchema"),
  );
  // swamp validates the whole schema on `model create` and type-based
  // `workflow validate`, so create-only fields must not be required there.
  assertStringIncludes(
    gas,
    `name: z.string().describe("Name of the server").optional(),`,
  );
  assertStringIncludes(
    gas,
    `server_type: z.string().describe("Server type").optional(),`,
  );
  assertStringIncludes(gas, `image: z.string().describe("Image").optional(),`);
  assertStringIncludes(gas, "token: z.string().meta({ sensitive: true })");
});

Deno.test("create checks create-required args, sorted, before any API call", () => {
  const out = generateServers();
  const create = out.slice(
    out.indexOf("    create: {"),
    out.indexOf("    get: {"),
  );
  const check =
    `const missing = ["image","name","server_type"].filter((k) => g[k] === undefined || g[k] === null || g[k] === "");`;
  assertStringIncludes(create, check);
  assertStringIncludes(
    create,
    `if (missing.length > 0) throw new Error("create requires global arguments: " + missing.join(", "));`,
  );
  assert(
    create.indexOf(check) < create.indexOf("await create("),
    "check must run before the create API call",
  );
});

Deno.test("state-lookup methods require a create-required naming field", () => {
  const out = generateServers();
  const check = (method: string) =>
    `if (g.name === undefined || g.name === null || g.name === "") throw new Error("${method} requires global argument: name");`;
  for (
    const [method, next] of [
      ["update", "    delete: {"],
      ["sync", "    list: {"],
    ]
  ) {
    const body = out.slice(
      out.indexOf(`    ${method}: {`),
      out.indexOf(next, out.indexOf(`    ${method}: {`)),
    );
    assertStringIncludes(body, check(method));
    assert(
      body.indexOf(check(method)) < body.indexOf("const instanceName"),
      `${method} must check before resolving the instance name`,
    );
  }
});

Deno.test("state-lookup methods keep the current fallback when the naming field is optional", () => {
  const resource = makeResource({
    noun: "floating_ips",
    modelSlug: "floating-ips",
    fileName: "floating_ips.ts",
    createProperties: { name: stringProp, type: stringProp },
    updateProperties: { name: stringProp },
    resourceProperties: { id: intProp, name: stringProp },
    createRequiredProperties: ["type"],
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertFalse(out.includes("requires global argument: name"));
  assertStringIncludes(out, `g.name?.toString() ?? "current"`);
});

Deno.test("create emits no check when nothing is create-required", () => {
  const resource = makeResource({
    noun: "floating_ips",
    modelSlug: "floating-ips",
    fileName: "floating_ips.ts",
    createProperties: { name: stringProp, description: stringProp },
    resourceProperties: { id: intProp, name: stringProp },
    createRequiredProperties: [],
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertFalse(out.includes("create requires global arguments"));
  assertFalse(out.includes("const missing ="));
});

Deno.test("synthetic name stays required when every field is optional", () => {
  const resource = makeResource({
    noun: "primary_ips",
    modelSlug: "primary-ips",
    fileName: "primary_ips.ts",
    createProperties: { type: stringProp, assignee_type: stringProp },
    resourceProperties: { id: intProp, type: stringProp },
    createRequiredProperties: ["type", "assignee_type"],
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  const gas = out.slice(
    out.indexOf("const GlobalArgsSchema"),
    out.indexOf("const ResourceSchema"),
  );
  assertStringIncludes(
    gas,
    `  name: z.string().describe("Instance name for this resource (used as the unique identifier in the factory pattern)"),`,
  );
  assertStringIncludes(gas, "  type: z.string().optional(),");
  assertStringIncludes(gas, "  assignee_type: z.string().optional(),");
  assertFalse(out.includes("requires global argument: name"));
  assertStringIncludes(
    out,
    `const missing = ["assignee_type","type"].filter((k) => g[k] === undefined || g[k] === null || g[k] === "");`,
  );
});

// ---------------------------------------------------------------------------
// Snapshot: label-based naming (no "name", has "label")
// ---------------------------------------------------------------------------

Deno.test("generateHetznerExtensionModel - label-based naming", async (t) => {
  const resource = makeResource({
    noun: "placement_groups",
    modelSlug: "placement-groups",
    fileName: "placement_groups.ts",
    createProperties: {
      label: { type: "string", description: "User-defined label" },
      type: { type: "string", description: "Placement group type" },
    },
    updateProperties: {
      label: { type: "string", description: "Updated label" },
    },
    resourceProperties: {
      id: intProp,
      label: stringProp,
      type: stringProp,
    },
    createRequiredProperties: ["label", "type"],
  });

  await assertGenerated(
    t,
    generateHetznerExtensionModel({
      resource,
      extensionName: "@swamp/hetzner-cloud",
      version: "2026.01.01.1",
    }),
  );
});

// ---------------------------------------------------------------------------
// Snapshot: with upgrades block
// ---------------------------------------------------------------------------

Deno.test("generateHetznerExtensionModel - with upgrades block", async (t) => {
  const resource = makeResource({
    noun: "ssh_keys",
    modelSlug: "ssh-keys",
    fileName: "ssh_keys.ts",
    createProperties: {
      name: { type: "string", description: "Name of the SSH key" },
      public_key: { type: "string", description: "Public key" },
    },
    updateProperties: {
      name: { type: "string", description: "New name" },
    },
    resourceProperties: {
      id: intProp,
      name: stringProp,
      public_key: stringProp,
      fingerprint: stringProp,
    },
    createRequiredProperties: ["name", "public_key"],
  });

  await assertGenerated(
    t,
    generateHetznerExtensionModel({
      resource,
      extensionName: "@swamp/hetzner-cloud",
      version: "2026.01.02.1",
      upgradesBlock:
        `  upgrades: [\n    {\n      toVersion: "2026.01.02.1",\n      description: "Removed: labels",\n      upgradeAttributes: (old: Record<string, unknown>) => {\n        const { labels: _labels, ...rest } = old;\n        return rest;\n      },\n    },\n  ],`,
    }),
  );
});

// ---------------------------------------------------------------------------
// Snapshot: enum and constraint properties
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Snapshot: GET-only resource (no create, no update, no delete, no sync)
// ---------------------------------------------------------------------------

Deno.test("generateHetznerExtensionModel - GET-only resource (list + get)", async (t) => {
  const resource = makeResource({
    noun: "server_types",
    modelSlug: "server-types",
    fileName: "server_types.ts",
    handlers: {
      create: false,
      read: true,
      update: false,
      delete: false,
      list: true,
    },
    createProperties: {},
    updateProperties: {},
    resourceProperties: {
      id: intProp,
      name: stringProp,
      description: stringProp,
      cores: intProp,
      memory: { type: "number" },
      disk: intProp,
      architecture: stringProp,
      prices: {
        type: "array",
        items: {
          type: "object",
          properties: {
            location: stringProp,
            price_hourly: {
              type: "object",
              properties: { gross: stringProp, net: stringProp },
            },
          },
        },
      },
    },
    createRequiredProperties: [],
    identifyingField: "name",
  });

  await assertGenerated(
    t,
    generateHetznerExtensionModel({
      resource,
      extensionName: "@swamp/hetzner-cloud",
      version: "2026.01.01.1",
    }),
  );
});

// ---------------------------------------------------------------------------
// Snapshot: list-only resource (no create, no get, no update, no delete)
// ---------------------------------------------------------------------------

Deno.test("generateHetznerExtensionModel - list-only resource (no single GET)", async (t) => {
  const resource = makeResource({
    noun: "pricing",
    modelSlug: "pricing",
    fileName: "pricing.ts",
    handlers: {
      create: false,
      read: false,
      update: false,
      delete: false,
      list: true,
    },
    createProperties: {},
    updateProperties: {},
    resourceProperties: {
      id: intProp,
    },
    createRequiredProperties: [],
    identifyingField: "id",
  });

  await assertGenerated(
    t,
    generateHetznerExtensionModel({
      resource,
      extensionName: "@swamp/hetzner-cloud",
      version: "2026.01.01.1",
    }),
  );
});

// ---------------------------------------------------------------------------
// Behavior: GET-only resources emit correct imports and methods
// ---------------------------------------------------------------------------

Deno.test("GET-only resource imports only read, tryRead, listAll — no create, update, remove", () => {
  const resource = makeResource({
    noun: "server_types",
    modelSlug: "server-types",
    fileName: "server_types.ts",
    handlers: {
      create: false,
      read: true,
      update: false,
      delete: false,
      list: true,
    },
    createProperties: {},
    updateProperties: {},
    resourceProperties: { id: intProp, name: stringProp },
    createRequiredProperties: [],
    identifyingField: "name",
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertStringIncludes(out, "import { read, listAll } from");
  assertFalse(
    out.includes("import") && out.includes(", create"),
    "create should not be imported",
  );
  assertFalse(out.includes("remove"), "remove should not be imported");
  assertFalse(out.includes(", update"), "update should not be imported");
  assertFalse(
    out.includes("tryRead"),
    "tryRead should not be imported (no sync method)",
  );
});

Deno.test("GET-only resource has no create, update, delete, or sync methods", () => {
  const resource = makeResource({
    noun: "server_types",
    modelSlug: "server-types",
    fileName: "server_types.ts",
    handlers: {
      create: false,
      read: true,
      update: false,
      delete: false,
      list: true,
    },
    createProperties: {},
    updateProperties: {},
    resourceProperties: { id: intProp, name: stringProp },
    createRequiredProperties: [],
    identifyingField: "name",
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertStringIncludes(out, "get: {");
  assertStringIncludes(out, "list: {");
  assertFalse(out.includes("create: {"), "create method should not be emitted");
  assertFalse(out.includes("update: {"), "update method should not be emitted");
  assertFalse(out.includes("delete: {"), "delete method should not be emitted");
  assertFalse(out.includes("sync: {"), "sync method should not be emitted");
  assertFalse(
    out.includes("lookup: {"),
    "lookup should not be emitted for GET-only resources without naming field in globalArgs",
  );
});

Deno.test("GET-only resource GlobalArgsSchema has only token", () => {
  const resource = makeResource({
    noun: "server_types",
    modelSlug: "server-types",
    fileName: "server_types.ts",
    handlers: {
      create: false,
      read: true,
      update: false,
      delete: false,
      list: true,
    },
    createProperties: {},
    updateProperties: {},
    resourceProperties: { id: intProp, name: stringProp },
    createRequiredProperties: [],
    identifyingField: "name",
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  const gas = out.slice(
    out.indexOf("const GlobalArgsSchema"),
    out.indexOf("const ResourceSchema"),
  );
  assertStringIncludes(gas, "token: z.string().meta({ sensitive: true })");
  assertFalse(
    gas.includes("name:"),
    "name should not appear in GlobalArgsSchema for natural-name GET-only resource",
  );
});

Deno.test("list-only resource imports only listAll — no read, tryRead, create", () => {
  const resource = makeResource({
    noun: "pricing",
    modelSlug: "pricing",
    fileName: "pricing.ts",
    handlers: {
      create: false,
      read: false,
      update: false,
      delete: false,
      list: true,
    },
    createProperties: {},
    updateProperties: {},
    resourceProperties: { id: intProp },
    createRequiredProperties: [],
    identifyingField: "id",
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertStringIncludes(out, "import { listAll } from");
  assertFalse(
    out.includes("read,") || out.includes(", read"),
    "read should not be imported",
  );
  assertFalse(
    out.includes("create"),
    "create should not be imported or called",
  );
});

// ---------------------------------------------------------------------------
// Snapshot: enum and constraint properties
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Behavior: lookup method
// ---------------------------------------------------------------------------

Deno.test("emits lookup method for resource with natural name + read + list", () => {
  const out = generateServers();
  assertStringIncludes(out, "lookup: {");
  assertStringIncludes(
    out,
    "Find an existing server by name and import it into state",
  );
  assertStringIncludes(out, 'listAll("/servers", {}, g.token)');
  assertStringIncludes(
    out,
    "item.name === expectedName",
  );
  assertStringIncludes(out, "No server found matching name=");
  assertStringIncludes(out, "Use adopt with a specific ID instead.");
});

Deno.test("lookup - allowMissing records a miss in lookupResult instead of throwing", () => {
  const out = generateServers();
  const lookup = out.slice(
    out.indexOf("    lookup: {"),
    out.indexOf("    adopt: {"),
  );

  assertStringIncludes(out, "    lookupResult: {");
  assertStringIncludes(lookup, "allowMissing: z.boolean().optional()");

  const noMatch = lookup.slice(
    lookup.indexOf("if (matches.length === 0) {"),
    lookup.indexOf("if (matches.length > 1) {"),
  );
  assertStringIncludes(noMatch, "if (args.allowMissing) {");
  assertStringIncludes(
    noMatch,
    'context.writeResource("lookupResult", `lookup-${missName}`, { found: false, filters: { "name": String(expectedName) } })',
  );
  assertStringIncludes(noMatch, "No server found matching name=");

  const multiMatch = lookup.slice(
    lookup.indexOf("if (matches.length > 1) {"),
    lookup.indexOf("const result = matches[0]"),
  );
  assertFalse(multiMatch.includes("allowMissing"));

  assertStringIncludes(
    lookup,
    'context.writeResource("lookupResult", `lookup-${instanceName}`, { found: true, filters: { "name": String(expectedName) }, id: result.id?.toString() })',
  );
  assertStringIncludes(
    lookup,
    "return { dataHandles: [handle, resultHandle] };",
  );
});

Deno.test("omits lookupResult when no lookup method is emitted", () => {
  const out = generateServers({ list: false });
  assertFalse(out.includes("lookup: {"));
  assertFalse(out.includes("lookupResult"));
});

Deno.test("omits lookup method for resource with synthetic name", () => {
  const resource = makeResource({
    noun: "primary_ips",
    modelSlug: "primary-ips",
    fileName: "primary_ips.ts",
    createProperties: {
      type: { type: "string", enum: ["ipv4", "ipv6"] },
    },
    resourceProperties: { id: intProp, ip: stringProp },
    createRequiredProperties: ["type"],
    actions: [],
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertFalse(
    out.includes("lookup: {"),
    "lookup should not be emitted for synthetic name",
  );
});

Deno.test("omits lookup method when list handler is false", () => {
  const out = generateServers({ list: false });
  assertFalse(out.includes("lookup: {"), "lookup requires list handler");
});

// ---------------------------------------------------------------------------
// Behavior: adopt method
// ---------------------------------------------------------------------------

Deno.test("emits adopt method with expected_name validation for natural name", () => {
  const out = generateServers();
  assertStringIncludes(out, "adopt: {");
  assertStringIncludes(
    out,
    "Adopt an existing server by ID into managed state",
  );
  assertStringIncludes(out, "expected_name: z.string()");
  assertStringIncludes(out, "Identity mismatch: expected name=");
  assertStringIncludes(out, 'read("/servers", args.id,');
});

Deno.test("emits adopt method without expected_name for synthetic name", () => {
  const resource = makeResource({
    noun: "primary_ips",
    modelSlug: "primary-ips",
    fileName: "primary_ips.ts",
    createProperties: {
      type: { type: "string", enum: ["ipv4", "ipv6"] },
    },
    resourceProperties: { id: intProp, ip: stringProp },
    createRequiredProperties: ["type"],
    actions: [],
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertStringIncludes(out, "adopt: {");
  assertFalse(
    out.includes("expected_name"),
    "synthetic name resource should not have expected_name",
  );
  assertFalse(
    out.includes("Identity mismatch"),
    "no identity validation for synthetic name",
  );
});

Deno.test("omits adopt method when read handler is false", () => {
  const resource = makeResource({
    noun: "pricing",
    modelSlug: "pricing",
    fileName: "pricing.ts",
    handlers: {
      create: false,
      read: false,
      update: false,
      delete: false,
      list: true,
    },
    createProperties: {},
    resourceProperties: { id: intProp },
    createRequiredProperties: [],
    actions: [],
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertFalse(out.includes("adopt: {"), "adopt requires read handler");
});

// ---------------------------------------------------------------------------
// Behavior: change_protection method
// ---------------------------------------------------------------------------

Deno.test("emits change_protection with delete+rebuild for servers", () => {
  const resource = serversResource();
  resource.actions = ["change_protection"];
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertStringIncludes(out, "change_protection: {");
  assertStringIncludes(out, "delete: z.boolean()");
  assertStringIncludes(out, "rebuild: z.boolean()");
  assertStringIncludes(
    out,
    'postAction("/servers", existing.id, "change_protection"',
  );
  assertStringIncludes(out, "postAction");
  assert(
    out.includes("postAction") && out.includes('from "./_lib/hetzner.ts"'),
    "postAction should be imported from lib",
  );
});

Deno.test("emits change_protection with delete-only for non-servers", () => {
  const resource = makeResource({
    noun: "primary_ips",
    modelSlug: "primary-ips",
    fileName: "primary_ips.ts",
    createProperties: { type: { type: "string" } },
    resourceProperties: { id: intProp },
    createRequiredProperties: ["type"],
    actions: ["change_protection"],
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertStringIncludes(out, "change_protection: {");
  assertStringIncludes(out, "delete: z.boolean()");
  assertFalse(out.includes("rebuild: z.boolean()"), "only servers get rebuild");
});

// ---------------------------------------------------------------------------
// Behavior: server power methods
// ---------------------------------------------------------------------------

const POWER = ["poweron", "shutdown", "poweroff", "reboot", "reset"];

Deno.test("emits each server power method only when its action is present", () => {
  const resource = serversResource();
  resource.actions = ["poweron", "reboot"];
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertStringIncludes(out, "poweron: {");
  assertStringIncludes(out, "reboot: {");
  for (const missing of ["shutdown", "poweroff", "reset"]) {
    assertFalse(out.includes(`${missing}: {`), `no ${missing} without action`);
  }
  assertStringIncludes(out, "waitForAction");
  assertStringIncludes(out, "waitForStatus");
});

Deno.test("emits no power methods or wait imports without power actions", () => {
  const resource = serversResource();
  resource.actions = ["change_protection"];
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  for (const method of POWER) {
    assertFalse(out.includes(`${method}: {`), `no ${method}`);
  }
  assertFalse(out.includes("waitForAction"), "no waitForAction import");
});

Deno.test("does not emit power methods on a non-server resource", () => {
  const resource = makeResource({
    noun: "load_balancers",
    modelSlug: "load-balancers",
    fileName: "load_balancers.ts",
    createProperties: { name: stringProp },
    resourceProperties: { id: intProp, name: stringProp },
    actions: ["reset"],
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertFalse(out.includes("reset: {"), "power methods are servers-only");
  assertFalse(out.includes("waitForStatus"), "no wait imports");
});

Deno.test("power methods: guards, default timeouts and shutdown hint", () => {
  const resource = serversResource();
  resource.actions = [...POWER].sort();
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  const block = (method: string): string => {
    const start = out.indexOf(`    ${method}: {`);
    assert(start >= 0, `${method} emitted`);
    const end = out.indexOf("\n    },\n", start);
    return out.slice(start, end);
  };
  assertStringIncludes(block("poweron"), 'if (current.status === "running")');
  assertStringIncludes(block("poweroff"), 'if (current.status === "off")');
  assertStringIncludes(block("shutdown"), 'if (current.status === "off")');
  assertStringIncludes(block("reboot"), 'if (current.status !== "running")');
  assertStringIncludes(block("reset"), 'if (current.status !== "running")');
  assertStringIncludes(block("shutdown"), "args.timeoutSeconds ?? 300");
  assertStringIncludes(block("poweroff"), "args.timeoutSeconds ?? 120");
  assertStringIncludes(block("shutdown"), "use poweroff to force it off");
  assertFalse(
    block("poweroff").includes("use poweroff"),
    "hint is shutdown-only",
  );
  assertStringIncludes(
    block("reset"),
    'postAction("/servers", existing.id, "reset", {}, g.token)',
  );
  assertStringIncludes(block("reboot"), "returned no action id");
  for (const method of POWER) {
    assertFalse(block(method).includes("id: z.number()"), "no id argument");
  }
});

// ---------------------------------------------------------------------------
// Behavior: firewall action methods
// ---------------------------------------------------------------------------

Deno.test("emits set_rules, apply_to_resources, remove_from_resources for firewalls", () => {
  const resource = makeResource({
    noun: "firewalls",
    modelSlug: "firewalls",
    fileName: "firewalls.ts",
    createProperties: { name: { type: "string" } },
    resourceProperties: { id: intProp, name: stringProp },
    createRequiredProperties: ["name"],
    actions: ["apply_to_resources", "remove_from_resources", "set_rules"],
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertStringIncludes(out, "set_rules: {");
  assertStringIncludes(out, 'direction: z.enum(["in", "out"])');
  assertStringIncludes(
    out,
    'protocol: z.enum(["tcp", "udp", "icmp", "esp", "gre"])',
  );
  assertStringIncludes(
    out,
    'postAction("/firewalls", existing.id, "set_rules"',
  );

  assertStringIncludes(out, "apply_to_resources: {");
  assertStringIncludes(out, 'type: z.enum(["server", "label_selector"])');
  assertStringIncludes(
    out,
    'postAction("/firewalls", existing.id, "apply_to_resources"',
  );

  assertStringIncludes(out, "remove_from_resources: {");
  assertStringIncludes(
    out,
    'postAction("/firewalls", existing.id, "remove_from_resources"',
  );
});

Deno.test("does not emit firewall action methods when actions is empty", () => {
  const out = generateServers();
  assertFalse(out.includes("set_rules: {"), "no set_rules without action");
  assertFalse(
    out.includes("apply_to_resources: {"),
    "no apply_to without action",
  );
  assertFalse(
    out.includes("remove_from_resources: {"),
    "no remove_from without action",
  );
});

// ---------------------------------------------------------------------------
// Snapshot: enum and constraint properties
// ---------------------------------------------------------------------------

Deno.test("generateHetznerExtensionModel - properties with enums and constraints", async (t) => {
  const resource = makeResource({
    noun: "firewalls",
    modelSlug: "firewalls",
    fileName: "firewalls.ts",
    createProperties: {
      name: { type: "string", description: "Firewall name", maxLength: 128 },
      rules: {
        type: "array",
        description: "Array of rules",
        items: {
          type: "object",
          properties: {
            direction: { type: "string", enum: ["in", "out"] },
            protocol: {
              type: "string",
              enum: ["tcp", "udp", "icmp", "esp", "gre"],
            },
            port: { type: "string" },
          },
          requiredProperties: ["direction", "protocol"],
        },
      },
    },
    resourceProperties: {
      id: intProp,
      name: stringProp,
      rules: {
        type: "array",
        items: {
          type: "object",
          properties: { direction: stringProp, protocol: stringProp },
        },
      },
    },
    createRequiredProperties: ["name"],
  });

  await assertGenerated(
    t,
    generateHetznerExtensionModel({
      resource,
      extensionName: "@swamp/hetzner-cloud",
      version: "2026.01.01.1",
    }),
  );
});

Deno.test("update sends only the fields set, without a live read", () => {
  // Hetzner's PUT updates only the fields it is sent (omitted fields keep
  // their value), so there is nothing to fill from the live resource.
  const out = generateServers();
  const update = out.slice(
    out.indexOf("    update: {"),
    out.indexOf("    delete: {"),
  );
  assertStringIncludes(update, "if (g.name !== undefined) body.name = g.name;");
  assertFalse(update.includes("await read("));
});

// ---------------------------------------------------------------------------
// List filters and non-unique names (swamp-club #2725, #2731)
// ---------------------------------------------------------------------------

// Shaped like /images: no create, so `name` is not a global argument, and
// names repeat across architectures.
function imagesResource(): HetznerResource {
  return makeResource({
    noun: "images",
    modelSlug: "images",
    fileName: "images.ts",
    updateProperties: {
      description: { type: "string", description: "New description" },
    },
    resourceProperties: { id: intProp, name: stringProp },
    handlers: {
      create: false,
      read: true,
      update: true,
      delete: true,
      list: true,
    },
    identifyingField: "name",
    actions: ["change_protection"],
    listFilters: [
      { name: "include_deprecated", kind: "boolean" },
      {
        name: "type",
        description: "Filter by type.",
        kind: "enum-array",
        enumValues: ["system", "app", "snapshot", "backup"],
      },
    ],
    nameUnique: false,
  });
}

function generateImages() {
  return generateHetznerExtensionModel({
    resource: imagesResource(),
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
}

function methodBlock(out: string, method: string): string {
  const start = out.indexOf(`    ${method}: {`);
  assert(start >= 0, `${method} method not emitted`);
  const end = out.indexOf("\n    },\n", start);
  return out.slice(start, end);
}

Deno.test("list emits typed filter arguments and forwards them as query params", () => {
  const list = methodBlock(generateImages(), "list");
  assertStringIncludes(
    list,
    'type: z.union([z.array(z.enum(["system","app","snapshot","backup"])), z.enum(["system","app","snapshot","backup"])]).describe("Filter by type.").optional()',
  );
  assertStringIncludes(list, "include_deprecated: z.boolean().optional()");
  assertStringIncludes(
    list,
    "queryParams.include_deprecated = String(args.include_deprecated)",
  );
  assertStringIncludes(list, "queryParams.type = args.type");
  assertStringIncludes(list, "Record<string, string | string[]>");
});

Deno.test("list filters named like a global argument get another name", () => {
  const list = methodBlock(
    generateHetznerExtensionModel({
      resource: {
        ...serversResource(),
        listFilters: [
          { name: "name", kind: "string" },
          { name: "status", kind: "string" },
        ],
      },
      extensionName: "@swamp/hetzner-cloud",
      version: "2026.01.01.1",
    }),
    "list",
  );
  // Swamp fills in an input left out from the global argument of its name.
  assertFalse(/\bname: z\.string/.test(list));
  assertStringIncludes(list, "name: z.any().describe(");
  assertStringIncludes(list, "withName: z.string()");
  assertStringIncludes(list, "queryParams.name = args.withName");
  assertStringIncludes(list, "status: z.string().optional()");
});

Deno.test("non-unique names append the id in list, get and adopt", () => {
  const out = generateImages();
  for (
    const [method, expr] of [
      [
        "list",
        'item.name == null ? item.id?.toString() ?? "unknown" : `${item.name}-${item.id?.toString() ?? "unknown"}`',
      ],
      [
        "get",
        "result.name == null ? args.id.toString() : `${result.name}-${args.id.toString()}`",
      ],
      [
        "adopt",
        "result.name == null ? args.id.toString() : `${result.name}-${args.id.toString()}`",
      ],
    ]
  ) {
    assertStringIncludes(methodBlock(out, method), expr);
  }
});

Deno.test("naming field outside global args: update, change_protection and delete target an id", () => {
  const out = generateImages();
  for (const method of ["update", "change_protection", "delete"]) {
    const block = methodBlock(out, method);
    assertStringIncludes(
      block,
      'id: z.number().int().describe("The ID of the image")',
    );
    assertFalse(
      block.includes('"current"'),
      `${method} must not read "current"`,
    );
    assertFalse(
      block.includes("getContent"),
      `${method} must not read stored state`,
    );
  }
  assertStringIncludes(
    methodBlock(out, "update"),
    'update("/images", args.id, body, g.token)',
  );
  const del = methodBlock(out, "delete");
  assertStringIncludes(
    del,
    'tryRead("/images", args.id, context.globalArgs.token)',
  );
  assertStringIncludes(del, "current?.name == null ? args.id.toString()");
  assertStringIncludes(out, "tryRead,");
});

Deno.test("unique names and global-arg naming keep today's list/get/update shape", () => {
  const out = generateHetznerExtensionModel({
    resource: {
      ...serversResource(),
      listFilters: [{ name: "name", kind: "string" }],
    },
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertStringIncludes(
    methodBlock(out, "list"),
    'item.name?.toString() ?? item.id?.toString() ?? "unknown"',
  );
  assertStringIncludes(
    methodBlock(out, "get"),
    "result.name?.toString() ?? args.id.toString()",
  );
  const update = methodBlock(out, "update");
  assertStringIncludes(update, "arguments: z.object({})");
  assertStringIncludes(update, "getContent");
  assertFalse(methodBlock(out, "delete").includes("tryRead"));
});

// Generated models must import with explicit npm:/jsr: or relative
// specifiers: the registry scorer cannot resolve bare names.
async function assertGenerated(
  t: Deno.TestContext,
  source: string,
): Promise<void> {
  assertEquals(findBareSpecifiers(source), []);
  await assertSnapshot(t, source);
}

// ---------------------------------------------------------------------------
// Behavior: metrics method (GET /{noun}/{id}/metrics)
// ---------------------------------------------------------------------------

function metricsBlock(out: string): string {
  const start = out.indexOf(`    metrics: {\n      description: "Get metrics`);
  assert(start >= 0, "metrics method emitted");
  const end = out.indexOf("\n    },\n", start);
  return out.slice(start, end);
}

Deno.test("metrics: emits the method, resource and imports for servers", () => {
  const resource = serversResource();
  resource.metrics = { types: ["cpu", "disk", "network"] };
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertStringIncludes(out, "getMetrics, summarizeTimeSeries }");
  // resource
  assertStringIncludes(
    out,
    'description: "Metrics time series for the server, with a per-series summary"',
  );
  assertStringIncludes(out, "summary: z.record(z.string(), z.object({");
  // method
  const block = metricsBlock(out);
  assertStringIncludes(
    block,
    'type: z.array(z.enum(["cpu","disk","network"])).min(1).default(["cpu","disk","network"])',
  );
  assertStringIncludes(block, `--input 'type:json=[\\"cpu\\"]'`);
  assertStringIncludes(block, "start: z.iso.datetime({ offset: true })");
  assertStringIncludes(block, "end: z.iso.datetime({ offset: true })");
  assertStringIncludes(block, "step: z.number().int().positive()");
  assertStringIncludes(block, "lowers the resolution of long periods");
  assertStringIncludes(block, "GET /servers/{id}/metrics");
  // servers require a name, so the method guards it before reading state
  assertStringIncludes(
    block,
    'throw new Error("metrics requires global argument: name")',
  );
  assertStringIncludes(
    block,
    "No data found - run create, lookup, or adopt first",
  );
  assertStringIncludes(block, 'await getMetrics("/servers", existing.id,');
  // metrics-<name>: the bare name would replace the state it reads its id from
  assertStringIncludes(
    block,
    'context.writeResource("metrics", `metrics-${instanceName}`,',
  );
  assertFalse(
    block.includes('writeResource("metrics", instanceName'),
    "metrics never written under the state's name",
  );
  assertFalse(block.includes('writeResource("state"'), "state not rewritten");
  assertFalse(block.includes("id: z.number()"), "no id argument");
  // listed in the module doc
  assertStringIncludes(out, "lookup, adopt, metrics");
});

Deno.test("metrics: load balancer types come from the resource", () => {
  const resource = makeResource({
    noun: "load_balancers",
    modelSlug: "load-balancers",
    fileName: "load_balancers.ts",
    createProperties: { name: stringProp },
    resourceProperties: { id: intProp, name: stringProp },
    createRequiredProperties: ["name"],
    metrics: {
      types: [
        "bandwidth",
        "connections_per_second",
        "open_connections",
        "requests_per_second",
      ],
    },
  });
  const out = generateHetznerExtensionModel({
    resource,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  const block = metricsBlock(out);
  assertStringIncludes(
    block,
    'z.enum(["bandwidth","connections_per_second","open_connections","requests_per_second"])',
  );
  assertStringIncludes(block, `type:json=[\\"bandwidth\\"]`);
  assertStringIncludes(
    block,
    'await getMetrics("/load_balancers", existing.id,',
  );
  assertStringIncludes(out, "Metrics time series for the load balancer");
});

Deno.test("metrics: nothing emitted without metrics or for an id-targeted resource", () => {
  const plain = serversResource();
  for (
    const resource of [plain, { ...serversResource(), metrics: { types: [] } }]
  ) {
    const out = generateHetznerExtensionModel({
      resource,
      extensionName: "@swamp/hetzner-cloud",
      version: "2026.01.01.1",
    });
    assertFalse(out.includes("metrics: {"), "no metrics method or resource");
    assertFalse(out.includes("getMetrics"), "no getMetrics import");
  }
  // images-style: naming field not a global argument, so no stored-state key
  const byId = makeResource({
    noun: "images",
    modelSlug: "images",
    fileName: "images.ts",
    resourceProperties: { id: intProp, name: stringProp },
    handlers: {
      create: false,
      read: true,
      update: true,
      delete: true,
      list: true,
    },
    metrics: { types: ["cpu"] },
  });
  const out = generateHetznerExtensionModel({
    resource: byId,
    extensionName: "@swamp/hetzner-cloud",
    version: "2026.01.01.1",
  });
  assertFalse(out.includes("getMetrics"), "id-targeted resource skipped");
});
