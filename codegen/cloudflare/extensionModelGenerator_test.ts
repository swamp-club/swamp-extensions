import { assertSnapshot } from "@std/testing/snapshot";
import { findBareSpecifiers } from "../shared/importSpecifiers.ts";
import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import {
  generateCloudflareExtensionModel,
  readSensitiveComment,
  sensitiveFieldPaths,
  sensitiveUpgradeNote,
  updateFilledWithSecretFields,
  updateNotFilledFields,
  updateNowRequiredFields,
} from "./extensionModelGenerator.ts";
import type { CloudflareProperty, CloudflareResource } from "./pipeline.ts";

function makeResource(
  overrides: Partial<CloudflareResource> & {
    resourcePath: string;
    service: string;
    modelSlug: string;
    fileName: string;
  },
): CloudflareResource {
  return {
    displayName: overrides.modelSlug.replace(/-/g, " ").replace(
      /\b\w/g,
      (c) => c.toUpperCase(),
    ),
    scope: "account",
    basePath: `/accounts/{account_id}/${overrides.resourcePath}`,
    idPath:
      `/accounts/{account_id}/${overrides.resourcePath}/{${overrides.modelSlug}_id}`,
    createProperties: {},
    updateProperties: {},
    resourceProperties: {},
    createRequiredProperties: [],
    handlers: { create: true, read: true, update: true, delete: true },
    updateMethod: "PATCH",
    identifyingField: "id",
    idParam: `${overrides.modelSlug}_id`,
    namingField: "name",
    syntheticName: false,
    createOnlyProperties: new Set<string>(),
    paginationStyle: "page",
    listEndpointSuffix: "",
    ...overrides,
  };
}

const stringProp: CloudflareProperty = { type: "string" };
const numberProp: CloudflareProperty = { type: "number" };

// ---------------------------------------------------------------------------
// Snapshot: account-scoped resource with all CRUD handlers
// ---------------------------------------------------------------------------

Deno.test("generateCloudflareExtensionModel - account-scoped, all handlers", async (t) => {
  const resource = makeResource({
    resourcePath: "d1/database",
    service: "d1",
    modelSlug: "database",
    fileName: "database.ts",
    displayName: "Database",
    scope: "account",
    basePath: "/accounts/{account_id}/d1/database",
    idPath: "/accounts/{account_id}/d1/database/{database_id}",
    idParam: "database_id",
    createProperties: {
      name: { type: "string", description: "Database name" },
      primary_location_hint: {
        type: "string",
        description: "Location hint",
        enum: ["wnam", "enam", "weur", "eeur", "apac"],
      },
    },
    updateProperties: {},
    resourceProperties: {
      id: stringProp,
      name: stringProp,
      version: stringProp,
      num_tables: numberProp,
      file_size: numberProp,
    },
    createRequiredProperties: ["name"],
    handlers: { create: true, read: true, update: false, delete: true },
  });

  await assertGenerated(
    t,
    generateCloudflareExtensionModel({
      resource,
      extensionName: "@swamp/cloudflare/d1",
      version: "2026.01.01.1",
    }),
  );
});

// ---------------------------------------------------------------------------
// Snapshot: zone-scoped resource with PATCH update
// ---------------------------------------------------------------------------

Deno.test("generateCloudflareExtensionModel - zone-scoped, PATCH update", async (t) => {
  const resource = makeResource({
    resourcePath: "dns_records",
    service: "dns",
    modelSlug: "dns-records",
    fileName: "dns_records.ts",
    displayName: "DNS Record",
    scope: "zone",
    basePath: "/zones/{zone_id}/dns_records",
    idPath: "/zones/{zone_id}/dns_records/{dns_record_id}",
    idParam: "dns_record_id",
    createProperties: {
      name: {
        type: "string",
        description: "Record name",
        minLength: 1,
        maxLength: 255,
      },
      type: {
        type: "string",
        description: "Record type",
        enum: ["A", "AAAA", "CNAME", "MX", "TXT"],
      },
      content: { type: "string", description: "Record content" },
      ttl: { type: "integer", description: "TTL", minimum: 30, maximum: 86400 },
      proxied: { type: "boolean", description: "Cloudflare proxy" },
    },
    updateProperties: {
      name: { type: "string", description: "Record name" },
      content: { type: "string", description: "Record content" },
      ttl: { type: "integer", description: "TTL" },
      proxied: { type: "boolean", description: "Cloudflare proxy" },
    },
    resourceProperties: {
      id: stringProp,
      name: stringProp,
      type: stringProp,
      content: stringProp,
      ttl: numberProp,
      proxied: { type: "boolean" },
    },
    createRequiredProperties: ["name", "type", "content"],
    updateMethod: "PATCH",
  });

  await assertGenerated(
    t,
    generateCloudflareExtensionModel({
      resource,
      extensionName: "@swamp/cloudflare/dns",
      version: "2026.01.01.1",
    }),
  );
});

// ---------------------------------------------------------------------------
// Snapshot: dual-scoped resource (account + zone)
// ---------------------------------------------------------------------------

Deno.test("generateCloudflareExtensionModel - dual-scoped resource", async (t) => {
  const resource = makeResource({
    resourcePath: "rulesets",
    service: "rulesets",
    modelSlug: "rulesets",
    fileName: "rulesets.ts",
    displayName: "Ruleset",
    scope: "both",
    basePath: "/accounts/{account_id}/rulesets",
    idPath: "/accounts/{account_id}/rulesets/{ruleset_id}",
    idParam: "ruleset_id",
    createProperties: {
      name: { type: "string", description: "Ruleset name" },
      kind: {
        type: "string",
        description: "Kind",
        enum: ["root", "zone", "managed"],
      },
      phase: { type: "string", description: "Phase" },
    },
    updateProperties: {
      name: { type: "string", description: "Ruleset name" },
    },
    resourceProperties: {
      id: stringProp,
      name: stringProp,
      kind: stringProp,
      phase: stringProp,
      version: stringProp,
    },
    createRequiredProperties: ["name", "kind", "phase"],
    updateMethod: "PUT",
  });

  await assertGenerated(
    t,
    generateCloudflareExtensionModel({
      resource,
      extensionName: "@swamp/cloudflare/rulesets",
      version: "2026.01.01.1",
    }),
  );
});

// ---------------------------------------------------------------------------
// Snapshot: synthetic name (no natural naming field)
// ---------------------------------------------------------------------------

Deno.test("generateCloudflareExtensionModel - synthetic name", async (t) => {
  const resource = makeResource({
    resourcePath: "addressing/address_maps",
    service: "addressing",
    modelSlug: "address-maps",
    fileName: "address_maps.ts",
    displayName: "Address Map",
    scope: "account",
    basePath: "/accounts/{account_id}/addressing/address_maps",
    idPath: "/accounts/{account_id}/addressing/address_maps/{address_map_id}",
    idParam: "address_map_id",
    createProperties: {
      enabled: {
        type: "boolean",
        description: "Whether the address map is enabled",
      },
    },
    updateProperties: {
      enabled: {
        type: "boolean",
        description: "Whether the address map is enabled",
      },
    },
    resourceProperties: {
      id: stringProp,
      enabled: { type: "boolean" },
      created_at: stringProp,
    },
    createRequiredProperties: [],
    namingField: "name",
    syntheticName: true,
  });

  await assertGenerated(
    t,
    generateCloudflareExtensionModel({
      resource,
      extensionName: "@swamp/cloudflare/addressing",
      version: "2026.01.01.1",
    }),
  );
});

// ---------------------------------------------------------------------------
// Snapshot: with upgrades block
// ---------------------------------------------------------------------------

Deno.test("generateCloudflareExtensionModel - with upgrades block", async (t) => {
  const resource = makeResource({
    resourcePath: "workers/scripts",
    service: "workers",
    modelSlug: "scripts",
    fileName: "scripts.ts",
    displayName: "Worker Script",
    scope: "account",
    basePath: "/accounts/{account_id}/workers/scripts",
    idPath: "/accounts/{account_id}/workers/scripts/{script_name}",
    idParam: "script_name",
    identifyingField: "name",
    createProperties: {
      name: { type: "string", description: "Script name" },
    },
    updateProperties: {},
    resourceProperties: {
      id: stringProp,
      name: stringProp,
      created_on: stringProp,
      modified_on: stringProp,
    },
    createRequiredProperties: ["name"],
    handlers: { create: true, read: true, update: false, delete: true },
  });

  await assertGenerated(
    t,
    generateCloudflareExtensionModel({
      resource,
      extensionName: "@swamp/cloudflare/workers",
      version: "2026.01.02.1",
      upgradesBlock:
        `  upgrades: [\n    {\n      toVersion: "2026.01.02.1",\n      description: "Added: metadata field",\n      upgradeAttributes: (old: Record<string, unknown>) => old,\n    },\n  ],`,
    }),
  );
});

// ---------------------------------------------------------------------------
// Vault-wireable credential arguments
// ---------------------------------------------------------------------------

Deno.test("vault auth - injects all three sensitive args when no collision", () => {
  const resource = makeResource({
    resourcePath: "dns_records",
    service: "dns",
    modelSlug: "dns-records",
    fileName: "dns_records.ts",
    displayName: "DNS Record",
    scope: "zone",
    basePath: "/zones/{zone_id}/dns_records",
    idPath: "/zones/{zone_id}/dns_records/{dns_record_id}",
    idParam: "dns_record_id",
    createProperties: {
      name: { type: "string", description: "Record name" },
      content: { type: "string", description: "Record content" },
    },
    updateProperties: {
      content: { type: "string", description: "Record content" },
    },
    resourceProperties: { id: stringProp, name: stringProp },
    createRequiredProperties: ["name"],
    updateMethod: "PATCH",
  });

  const out = generateCloudflareExtensionModel({
    resource,
    extensionName: "@swamp/cloudflare/dns",
    version: "2026.01.01.1",
  });

  // All three args present in GlobalArgsSchema, each flagged sensitive.
  assertStringIncludes(
    out,
    `apiToken: z.string().meta({ sensitive: true }).describe(`,
  );
  assertStringIncludes(
    out,
    `apiKey: z.string().meta({ sensitive: true }).describe(`,
  );
  assertStringIncludes(
    out,
    `email: z.string().meta({ sensitive: true }).describe(`,
  );
  // Mirrored (without describe) in InputsSchema.
  assertStringIncludes(
    out,
    `apiToken: z.string().meta({ sensitive: true }).optional(),`,
  );
  assertStringIncludes(
    out,
    `apiKey: z.string().meta({ sensitive: true }).optional(),`,
  );
  assertStringIncludes(
    out,
    `email: z.string().meta({ sensitive: true }).optional(),`,
  );

  // Threaded into every CRUD/sync call site.
  const authObj = `{ apiToken: g.apiToken, apiKey: g.apiKey, email: g.email }`;
  assertStringIncludes(out, `await create(endpoint, body, ${authObj})`);
  assertStringIncludes(out, `await read(endpoint, args.id, ${authObj})`);
  assertStringIncludes(
    out,
    `await update(endpoint, existing.id, body, "PATCH", ${authObj})`,
  );
  assertStringIncludes(out, `await remove(endpoint, args.id, ${authObj})`);
  assertStringIncludes(out, `await tryRead(endpoint, existing.id, ${authObj})`);
});

Deno.test("vault auth - pair-guard suppresses apiKey+email when resource owns 'email'", () => {
  // access/users-style resource: the schema itself defines an `email` property,
  // so the legacy key+email pair must NOT be injected, but apiToken still is.
  const resource = makeResource({
    resourcePath: "access/users",
    service: "access",
    modelSlug: "users",
    fileName: "users.ts",
    displayName: "User",
    scope: "account",
    basePath: "/accounts/{account_id}/access/users",
    idPath: "/accounts/{account_id}/access/users/{user_id}",
    idParam: "user_id",
    createProperties: {
      name: { type: "string", description: "User name" },
      email: { type: "string", description: "The email of the user." },
    },
    updateProperties: {},
    resourceProperties: { id: stringProp, email: stringProp },
    createRequiredProperties: ["email"],
    handlers: { create: true, read: true, update: false, delete: true },
  });

  const out = generateCloudflareExtensionModel({
    resource,
    extensionName: "@swamp/cloudflare/access",
    version: "2026.01.01.1",
  });

  // apiToken is still injected as a sensitive arg.
  assertStringIncludes(
    out,
    `apiToken: z.string().meta({ sensitive: true }).describe(`,
  );
  // The legacy pair is suppressed — no sensitive apiKey/email args emitted.
  assert(
    !out.includes(`apiKey: z.string().meta({ sensitive: true })`),
    "apiKey sensitive arg should be suppressed when email collides",
  );
  assert(
    !out.includes(`email: z.string().meta({ sensitive: true })`),
    "email sensitive arg should be suppressed when it collides with a property",
  );
  // The resource's own `email` property is preserved (non-sensitive).
  assertStringIncludes(out, `email: z.string()`);
  // Call sites thread only the apiToken override.
  assertStringIncludes(
    out,
    `await create(endpoint, body, { apiToken: g.apiToken })`,
  );
  assertStringIncludes(
    out,
    `await read(endpoint, args.id, { apiToken: g.apiToken })`,
  );
  assertStringIncludes(
    out,
    `await remove(endpoint, args.id, { apiToken: g.apiToken })`,
  );
});

// ---------------------------------------------------------------------------
// Lookup and adopt methods
// ---------------------------------------------------------------------------

Deno.test("lookup - filters by scalar GlobalArgs fields only", () => {
  const resource = makeResource({
    resourcePath: "dns_records",
    service: "dns",
    modelSlug: "dns-records",
    fileName: "dns_records.ts",
    displayName: "DNS Record",
    scope: "zone",
    basePath: "/zones/{zone_id}/dns_records",
    idPath: "/zones/{zone_id}/dns_records/{dns_record_id}",
    idParam: "dns_record_id",
    createProperties: {
      name: { type: "string", description: "Record name" },
      type: { type: "string", description: "Record type", enum: ["A", "AAAA"] },
      content: { type: "string", description: "Record content" },
      proxied: { type: "boolean", description: "Cloudflare proxy" },
      ttl: { type: "integer", description: "TTL" },
      data: {
        type: "object",
        description: "Record data",
        properties: { flags: { type: "number" } },
      },
      tags: { type: "array", description: "Tags", items: { type: "string" } },
    },
    updateProperties: {},
    resourceProperties: { id: stringProp, name: stringProp },
    createRequiredProperties: ["name", "type"],
    updateMethod: "PATCH",
  });

  const out = generateCloudflareExtensionModel({
    resource,
    extensionName: "@swamp/cloudflare/dns",
    version: "2026.01.01.1",
  });

  // Scalar fields included in filter
  assertStringIncludes(out, `filters.push(["name", String(g.name)])`);
  assertStringIncludes(out, `filters.push(["type", String(g.type)])`);
  assertStringIncludes(out, `filters.push(["content", String(g.content)])`);
  assertStringIncludes(out, `filters.push(["proxied", String(g.proxied)])`);
  assertStringIncludes(out, `filters.push(["ttl", String(g.ttl)])`);

  // Object and array fields excluded from filter
  assert(
    !out.includes(`filters.push(["data"`),
    "object fields should not be filterable",
  );
  assert(
    !out.includes(`filters.push(["tags"`),
    "array fields should not be filterable",
  );

  // Auth fields excluded from filter
  assert(
    !out.includes(`filters.push(["apiToken"`),
    "auth fields should not be filterable",
  );
  assert(
    !out.includes(`filters.push(["apiKey"`),
    "auth fields should not be filterable",
  );
  assert(
    !out.includes(`filters.push(["email"`),
    "auth fields should not be filterable",
  );

  // Uses listAll with pagination style
  assertStringIncludes(out, `await listAll(endpoint, "page"`);

  // Error messages include filter details
  assertStringIncludes(out, "No dns record found matching filters:");
  assertStringIncludes(out, "Expected exactly 1 match, found");
});

Deno.test("lookup - allowMissing records a miss in lookupResult instead of throwing", () => {
  const out = generateCloudflareExtensionModel({
    resource: makeResource({
      resourcePath: "d1/database",
      service: "d1",
      modelSlug: "database",
      fileName: "database.ts",
      createProperties: { name: stringProp },
      resourceProperties: { id: stringProp, name: stringProp },
    }),
    extensionName: "@swamp/cloudflare/d1",
    version: "2026.01.01.1",
  });
  const lookup = out.slice(
    out.indexOf("    lookup: {"),
    out.indexOf("    adopt: {"),
  );

  assertStringIncludes(out, "    lookupResult: {");
  assertStringIncludes(lookup, "allowMissing: z.boolean().optional()");
  assertStringIncludes(
    lookup,
    "execute: async (args: { allowMissing?: boolean }, context: any)",
  );

  // A miss is recorded only when allowMissing is set, under its own data name.
  const noMatch = lookup.slice(
    lookup.indexOf("if (matches.length === 0) {"),
    lookup.indexOf("if (matches.length > 1) {"),
  );
  assertStringIncludes(noMatch, "if (args.allowMissing) {");
  assertStringIncludes(
    noMatch,
    'context.writeResource("lookupResult", resultName, { found: false, filters: Object.fromEntries(filters) })',
  );
  assertStringIncludes(noMatch, "No database found matching filters:");

  // lookupResult is named from the query, so a miss and a hit share it.
  assertStringIncludes(
    lookup,
    'const resultName = `lookup-${(g.name?.toString() ?? "current")',
  );

  // More than one match always throws.
  const multiMatch = lookup.slice(
    lookup.indexOf("if (matches.length > 1) {"),
    lookup.indexOf("const result = matches[0]"),
  );
  assert(
    !multiMatch.includes("allowMissing"),
    "multiple matches must throw whatever allowMissing says",
  );

  // A hit writes state first, then lookupResult.
  assertStringIncludes(
    lookup,
    'context.writeResource("lookupResult", resultName, { found: true, filters: Object.fromEntries(filters), id: result.id?.toString() })',
  );
  assertStringIncludes(
    lookup,
    "return { dataHandles: [handle, resultHandle] };",
  );
});

Deno.test("lookup - skips synthetic name field from filters", () => {
  const resource = makeResource({
    resourcePath: "addressing/address_maps",
    service: "addressing",
    modelSlug: "address-maps",
    fileName: "address_maps.ts",
    displayName: "Address Map",
    scope: "account",
    createProperties: {
      enabled: { type: "boolean", description: "Enabled" },
      description: { type: "string", description: "Description" },
    },
    updateProperties: {},
    resourceProperties: { id: stringProp },
    createRequiredProperties: [],
    namingField: "name",
    syntheticName: true,
  });

  const out = generateCloudflareExtensionModel({
    resource,
    extensionName: "@swamp/cloudflare/addressing",
    version: "2026.01.01.1",
  });

  // Synthetic name excluded from filters
  assert(
    !out.includes(`filters.push(["name"`),
    "synthetic name should not be filterable",
  );
  // Real scalar fields included
  assertStringIncludes(out, `filters.push(["enabled", String(g.enabled)])`);
  assertStringIncludes(
    out,
    `filters.push(["description", String(g.description)])`,
  );
});

Deno.test("adopt - imports by ID with no validation", () => {
  const resource = makeResource({
    resourcePath: "dns_records",
    service: "dns",
    modelSlug: "dns-records",
    fileName: "dns_records.ts",
    displayName: "DNS Record",
    scope: "zone",
    basePath: "/zones/{zone_id}/dns_records",
    idPath: "/zones/{zone_id}/dns_records/{dns_record_id}",
    idParam: "dns_record_id",
    createProperties: {
      name: { type: "string", description: "Record name" },
    },
    updateProperties: {},
    resourceProperties: { id: stringProp, name: stringProp },
    createRequiredProperties: ["name"],
    updateMethod: "PATCH",
  });

  const out = generateCloudflareExtensionModel({
    resource,
    extensionName: "@swamp/cloudflare/dns",
    version: "2026.01.01.1",
  });

  // Adopt method exists with correct description
  assertStringIncludes(
    out,
    `"Import an existing DNS Record by ID into state for management"`,
  );
  // Adopt takes an id argument
  assertStringIncludes(
    out,
    `id: z.string().describe("The ID of the DNS Record to import")`,
  );
  // Adopt calls read()
  assertStringIncludes(out, `await read(endpoint, args.id`);
  // Adopt prefers result.name for instance naming (not globalArgs)
  assertStringIncludes(
    out,
    `result.name?.toString() ?? g.name?.toString() ?? args.id`,
  );
});

Deno.test("adopt - uses cursor pagination style in lookup for cursor-paginated resources", () => {
  const resource = makeResource({
    resourcePath: "workers/scripts",
    service: "workers",
    modelSlug: "scripts",
    fileName: "scripts.ts",
    displayName: "Worker Script",
    scope: "account",
    createProperties: {
      name: { type: "string", description: "Script name" },
    },
    updateProperties: {},
    resourceProperties: { id: stringProp, name: stringProp },
    createRequiredProperties: ["name"],
    paginationStyle: "cursor",
    handlers: { create: true, read: true, update: false, delete: true },
  });

  const out = generateCloudflareExtensionModel({
    resource,
    extensionName: "@swamp/cloudflare/workers",
    version: "2026.01.01.1",
  });

  assertStringIncludes(out, `await listAll(endpoint, "cursor"`);
});

// ---------------------------------------------------------------------------
// Create-required fields: optional in GlobalArgsSchema, enforced by create
// ---------------------------------------------------------------------------

function createRequiredResource(
  overrides: Partial<CloudflareResource> = {},
): CloudflareResource {
  return makeResource({
    resourcePath: "alerting/v3/policies",
    service: "alerting",
    modelSlug: "policies",
    fileName: "policies.ts",
    createProperties: {
      name: stringProp,
      type: stringProp,
      enabled: { type: "boolean" },
      comment: stringProp,
    },
    createRequiredProperties: ["type", "name", "enabled"],
    resourceProperties: { id: stringProp, name: stringProp },
    ...overrides,
  });
}

function globalArgsBlock(code: string): string {
  const start = code.indexOf("const GlobalArgsSchema = z.object({");
  return code.slice(start, code.indexOf("});", start));
}

Deno.test("generateCloudflareExtensionModel - create-required fields are optional in GlobalArgsSchema", () => {
  const code = generateCloudflareExtensionModel({
    resource: createRequiredResource(),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const block = globalArgsBlock(code);
  assertStringIncludes(block, "  name: z.string().optional(),");
  assertStringIncludes(block, "  type: z.string().optional(),");
  assertStringIncludes(block, "  enabled: z.boolean().optional(),");
  // Scope args are emitted separately and stay required.
  assertStringIncludes(
    block,
    `  account_id: z.string().describe("Cloudflare account ID"),`,
  );
});

Deno.test("generateCloudflareExtensionModel - synthetic name stays required", () => {
  const code = generateCloudflareExtensionModel({
    resource: createRequiredResource({
      createProperties: { type: stringProp },
      createRequiredProperties: ["type"],
      syntheticName: true,
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const block = globalArgsBlock(code);
  assertStringIncludes(
    block,
    `  name: z.string().describe("Instance name for this resource`,
  );
  assertStringIncludes(block, "  type: z.string().optional(),");
});

Deno.test("generateCloudflareExtensionModel - create guards create-required fields in sorted order", () => {
  const code = generateCloudflareExtensionModel({
    resource: createRequiredResource(),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  assertStringIncludes(
    code,
    `const missing = ["enabled","name","type"].filter((k) => g[k] === undefined);`,
  );
  assertStringIncludes(
    code,
    `throw new Error("create requires global arguments: " + missing.join(", "));`,
  );
  // The guard runs before the endpoint is built or any API call is made.
  const create = code.slice(code.indexOf("    create: {"));
  assert(
    create.indexOf("const missing") < create.indexOf("const endpoint"),
    "create guard must precede the endpoint and the API call",
  );
});

Deno.test("generateCloudflareExtensionModel - create emits no guard without create-required fields", () => {
  const code = generateCloudflareExtensionModel({
    resource: createRequiredResource({ createRequiredProperties: [] }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  assertEquals(code.includes("create requires global arguments"), false);
});

Deno.test("generateCloudflareExtensionModel - a required email property stays guarded", () => {
  // `email` is a real property here, so the legacy apiKey+email auth pair is
  // not injected and `email` must be enforced like any create-required field.
  const code = generateCloudflareExtensionModel({
    resource: createRequiredResource({
      createProperties: { email: stringProp, name: stringProp },
      createRequiredProperties: ["email"],
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  assertStringIncludes(
    code,
    `const missing = ["email"].filter((k) => g[k] === undefined);`,
  );
});

Deno.test("generateCloudflareExtensionModel - PUT update fills every unset field from the live resource and guards create-required ones", () => {
  const code = generateCloudflareExtensionModel({
    resource: createRequiredResource({
      updateMethod: "PUT",
      updateProperties: {
        name: stringProp,
        enabled: { type: "boolean" },
        comment: stringProp,
      },
      resourceProperties: {
        id: stringProp,
        name: stringProp,
        comment: stringProp,
      },
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const update = code.slice(
    code.indexOf("    update: {"),
    code.indexOf("    delete: {"),
  );
  // Every update-body field is filled, including the optional comment.
  assertStringIncludes(
    update,
    `const unset = ["comment","enabled","name"].filter((k) => body[k] === undefined);`,
  );
  assertStringIncludes(
    update,
    `const live = await read(endpoint, existing.id, { apiToken: g.apiToken, apiKey: g.apiKey, email: g.email });`,
  );
  // Only create-required fields are guarded; `type` is create-only (not in
  // the update body).
  assertStringIncludes(
    update,
    `const missingForUpdate = ["enabled","name"].filter((k) => body[k] === undefined);`,
  );
  assertStringIncludes(
    update,
    `throw new Error("update requires global arguments: " + missingForUpdate.join(", "));`,
  );
  // Never fill from stored state: it can be stale.
  assertEquals(update.includes("= existing"), false);
  assert(
    update.indexOf("missingForUpdate.length") <
      update.indexOf("await update("),
    "update guard must precede the PUT",
  );
});

Deno.test("generateCloudflareExtensionModel - PUT update guards only create-required fields its own body requires", () => {
  const code = generateCloudflareExtensionModel({
    resource: createRequiredResource({
      updateMethod: "PUT",
      updateProperties: {
        name: stringProp,
        enabled: { type: "boolean" },
        comment: stringProp,
      },
      // The PUT body requires only `enabled` (dlp entries: `name` is required
      // by one branch only).
      updateRequiredProperties: ["enabled"],
      resourceProperties: {
        id: stringProp,
        name: stringProp,
        comment: stringProp,
      },
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const update = code.slice(
    code.indexOf("    update: {"),
    code.indexOf("    delete: {"),
  );
  // `name` is still filled from the live resource when there ...
  assertStringIncludes(
    update,
    `const unset = ["comment","enabled","name"].filter((k) => body[k] === undefined);`,
  );
  // ... but only `enabled` is demanded.
  assertStringIncludes(
    update,
    `const missingForUpdate = ["enabled"].filter((k) => body[k] === undefined);`,
  );

  // A PUT body that requires none of them guards nothing.
  const none = generateCloudflareExtensionModel({
    resource: createRequiredResource({
      updateMethod: "PUT",
      updateProperties: { name: stringProp, enabled: { type: "boolean" } },
      updateRequiredProperties: [],
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  assertEquals(none.includes("missingForUpdate"), false);
});

Deno.test("generateCloudflareExtensionModel - PATCH update does not fill or guard fields", () => {
  const code = generateCloudflareExtensionModel({
    resource: createRequiredResource({
      updateMethod: "PATCH",
      updateProperties: { name: stringProp, enabled: { type: "boolean" } },
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  assertEquals(code.includes("missingForUpdate"), false);
  assertEquals(code.includes("const live = await read("), false);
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
// Object variants (swamp-club#4419)
// ---------------------------------------------------------------------------

const caaData: CloudflareProperty = {
  type: "object",
  description: "Components of a CAA record.",
  properties: {
    flags: { type: "number", minimum: 0, maximum: 255 },
    tag: stringProp,
  },
};
const srvData: CloudflareProperty = {
  type: "object",
  description: "Components of a SRV record.",
  properties: { port: numberProp, target: stringProp },
  requiredProperties: ["target"],
};

function variantResource(): CloudflareResource {
  const data: CloudflareProperty = {
    type: "object",
    description: "Components of a CAA record. | Components of a SRV record.",
    variants: [caaData, srvData],
  };
  return makeResource({
    resourcePath: "dns_records",
    service: "dns",
    modelSlug: "dns-records",
    fileName: "dns_records.ts",
    createProperties: { name: stringProp, data },
    updateProperties: { name: stringProp, data },
    resourceProperties: { id: stringProp, data },
  });
}

Deno.test("generateCloudflareExtensionModel - object variants", async (t) => {
  const code = generateCloudflareExtensionModel({
    resource: variantResource(),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  await assertGenerated(t, code);
});

Deno.test("generateCloudflareExtensionModel - variants are strict in arguments and loose in the resource", () => {
  const code = generateCloudflareExtensionModel({
    resource: variantResource(),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const section = (start: string, end: string) =>
    code.slice(code.indexOf(start), code.indexOf(end, code.indexOf(start)));

  const globalArgs = section("const GlobalArgsSchema", "\n});");
  const resource = section("const ResourceSchema", "\n}).passthrough();");
  const inputs = section("const InputsSchema", "\n});");

  for (const schema of [globalArgs, inputs]) {
    assertStringIncludes(schema, "data: z.union([");
    assertEquals(schema.split("z.strictObject(").length - 1, 2);
    assertEquals(schema.includes("z.looseObject("), false);
  }
  assertStringIncludes(resource, "data: z.union([");
  assertEquals(resource.split("z.looseObject(").length - 1, 2);
  assertEquals(resource.includes("z.strictObject("), false);
  // The union keeps each variant's own required fields.
  assertStringIncludes(globalArgs, "target: z.string(),");
});

Deno.test("generateCloudflareExtensionModel - variants that render identically emit a plain object", () => {
  const data: CloudflareProperty = {
    type: "object",
    variants: [
      { ...caaData, description: "a" },
      { ...caaData, description: "b" },
    ],
  };
  const code = generateCloudflareExtensionModel({
    resource: makeResource({
      resourcePath: "dns_records",
      service: "dns",
      modelSlug: "dns-records",
      fileName: "dns_records.ts",
      createProperties: { data },
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  assertEquals(code.includes("z.union(["), false);
  assertEquals(code.includes("z.strictObject("), false);
  assertStringIncludes(code, "data: z.object({");
});

Deno.test("generateCloudflareExtensionModel - objects nested in a variant share its strictness", () => {
  // Variants that differ only inside a nested object: a lenient nested
  // object would let the first variant strip the second's nested field.
  const nested = (props: Record<string, CloudflareProperty>) => ({
    type: "object" as const,
    properties: {
      cfg: { type: "object" as const, properties: props },
      list: {
        type: "array" as const,
        items: { type: "object" as const, properties: props },
      },
    },
  });
  const data: CloudflareProperty = {
    type: "object",
    variants: [
      nested({ a: stringProp }),
      nested({ a: stringProp, b: stringProp }),
    ],
  };
  const code = generateCloudflareExtensionModel({
    resource: makeResource({
      resourcePath: "dns_records",
      service: "dns",
      modelSlug: "dns-records",
      fileName: "dns_records.ts",
      createProperties: {
        data,
        other: { type: "object", properties: { x: stringProp } },
      },
      resourceProperties: { id: stringProp, data },
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const section = (start: string, end: string) =>
    code.slice(code.indexOf(start), code.indexOf(end, code.indexOf(start)));
  const globalArgs = section("const GlobalArgsSchema", "\n});");
  const resource = section("const ResourceSchema", "\n}).passthrough();");

  // 2 variants x (variant + cfg + list items) = 6 strict objects.
  assertEquals(globalArgs.split("z.strictObject(").length - 1, 6);
  assertEquals(resource.split("z.looseObject(").length - 1, 6);
  // Objects outside a variant are unchanged.
  assertStringIncludes(globalArgs, "other: z.object({");
});

Deno.test("generateCloudflareExtensionModel - a nested property whose variants render alike keeps the outer variant's strictness", () => {
  // `cfg` has two variants that render identically (they differ only in
  // something the generator ignores), so it collapses — but it sits inside
  // a strict outer variant and must stay strict there.
  const cfg: CloudflareProperty = {
    type: "object",
    variants: [
      { type: "object", properties: { a: stringProp }, description: "x" },
      { type: "object", properties: { a: stringProp }, description: "y" },
    ],
  };
  const data: CloudflareProperty = {
    type: "object",
    variants: [
      { type: "object", properties: { cfg } },
      { type: "object", properties: { cfg, other: stringProp } },
    ],
  };
  const code = generateCloudflareExtensionModel({
    resource: makeResource({
      resourcePath: "dns_records",
      service: "dns",
      modelSlug: "dns-records",
      fileName: "dns_records.ts",
      createProperties: { data },
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const globalArgs = code.slice(
    code.indexOf("const GlobalArgsSchema"),
    code.indexOf("\n});", code.indexOf("const GlobalArgsSchema")),
  );
  // 2 outer variants, each with a strict cfg.
  assertEquals(globalArgs.split("z.strictObject(").length - 1, 4);
  assertEquals(globalArgs.includes("cfg: z.object("), false);
});

// ---------------------------------------------------------------------------
// Mixed-type unions (swamp-club#4426)
// ---------------------------------------------------------------------------

/** page-rules action value: a string enum, a TTL, or a forwarding object. */
const actionValue: CloudflareProperty = {
  type: "union",
  description: "The action's value.",
  variants: [
    { type: "string", enum: ["on", "off"] },
    { type: "integer", minimum: 0 },
    {
      type: "object",
      properties: { url: stringProp, status_code: numberProp },
      requiredProperties: ["url"],
    },
  ],
};

function unionResource(
  overrides: Partial<CloudflareResource> = {},
): CloudflareResource {
  return makeResource({
    resourcePath: "pagerules",
    service: "page-rules",
    modelSlug: "pagerules",
    fileName: "pagerules.ts",
    createProperties: { name: stringProp, value: actionValue },
    updateProperties: { name: stringProp, value: actionValue },
    resourceProperties: { id: stringProp, value: actionValue },
    ...overrides,
  });
}

Deno.test("generateCloudflareExtensionModel - mixed-type union", async (t) => {
  const code = generateCloudflareExtensionModel({
    resource: unionResource(),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  await assertGenerated(t, code);
});

Deno.test("generateCloudflareExtensionModel - union members keep their constraints, strict objects in arguments and loose in the resource", () => {
  const code = generateCloudflareExtensionModel({
    resource: unionResource(),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const section = (start: string, end: string) =>
    code.slice(code.indexOf(start), code.indexOf(end, code.indexOf(start)));
  const globalArgs = section("const GlobalArgsSchema", "\n});");
  const resource = section("const ResourceSchema", "\n}).passthrough();");

  assertStringIncludes(globalArgs, "value: z.union([");
  assertStringIncludes(globalArgs, `z.enum(["on", "off"])`);
  assertStringIncludes(globalArgs, "z.number().int().min(0)");
  assertEquals(globalArgs.split("z.strictObject(").length - 1, 1);
  assertStringIncludes(globalArgs, "url: z.string(),");
  assertStringIncludes(globalArgs, `.describe("The action's value.")`);

  assertStringIncludes(resource, "value: z.union([");
  assertStringIncludes(resource, "z.string()");
  assertStringIncludes(resource, "z.number()");
  assertEquals(resource.split("z.looseObject(").length - 1, 1);
  assertEquals(resource.includes("z.strictObject("), false);
});

Deno.test("generateCloudflareExtensionModel - union members that render alike collapse to one", () => {
  // Distinct enums in the arguments, but both are z.string() in the
  // resource schema.
  const value: CloudflareProperty = {
    type: "union",
    variants: [
      { type: "string", enum: ["a"] },
      { type: "string", pattern: "^b" },
    ],
  };
  const code = generateCloudflareExtensionModel({
    resource: unionResource({
      createProperties: { value },
      updateProperties: {},
      resourceProperties: { id: stringProp, value },
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const resource = code.slice(
    code.indexOf("const ResourceSchema"),
    code.indexOf("\n}).passthrough();", code.indexOf("const ResourceSchema")),
  );
  assertStringIncludes(resource, "value: z.string().optional()");
  assertStringIncludes(code, "value: z.union([");
});

Deno.test("lookup - a union of scalars is filterable, a union with an object is not", () => {
  const ttl: CloudflareProperty = {
    type: "union",
    variants: [{ type: "number", minimum: 30 }, { type: "number", enum: [1] }],
  };
  const code = generateCloudflareExtensionModel({
    resource: unionResource({
      createProperties: { name: stringProp, value: actionValue, ttl },
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const lookup = code.slice(code.indexOf("    lookup: {"));
  assertEquals(lookup.includes(`"value"`), false);
  assertStringIncludes(lookup, `filters.push(["ttl", String(g.ttl)]);`);
  assertStringIncludes(lookup, `"name"`);
});

Deno.test("generateCloudflareExtensionModel - PUT update does not live-fill a union whose response members differ", () => {
  // The response can hold a boolean, which no request member accepts.
  const responseValue: CloudflareProperty = {
    type: "union",
    variants: [stringProp, { type: "boolean" }],
  };
  const nested = (value: CloudflareProperty): CloudflareProperty => ({
    type: "array",
    items: { type: "object", properties: { id: stringProp, value } },
  });
  const updateOf = (resource: CloudflareResource) => {
    const code = generateCloudflareExtensionModel({
      resource,
      extensionName: "@swamp/cloudflare",
      version: "2026.01.01.1",
    });
    return code.slice(
      code.indexOf("    update: {"),
      code.indexOf("    delete: {"),
    );
  };

  // Top-level and nested (page-rules actions[].value) mismatches are skipped.
  const mismatched = updateOf(unionResource({
    updateMethod: "PUT",
    updateProperties: {
      name: stringProp,
      value: actionValue,
      actions: nested(actionValue),
    },
    resourceProperties: {
      id: stringProp,
      name: stringProp,
      value: responseValue,
      actions: nested(responseValue),
    },
  }));
  assertStringIncludes(
    mismatched,
    `const unset = ["name"].filter((k) => body[k] === undefined);`,
  );

  // Same members in another order, and response objects with extra fields
  // (cloudforce-one structured `meta`), are still filled.
  const reordered: CloudflareProperty = {
    type: "union",
    variants: [stringProp, { type: "boolean" }, numberProp],
  };
  const meta = (value: CloudflareProperty, extra = {}) => ({
    type: "array" as const,
    items: {
      type: "object" as const,
      properties: { key: stringProp, value, ...extra },
    },
  });
  const structural = updateOf(unionResource({
    updateMethod: "PUT",
    updateProperties: {
      name: stringProp,
      meta: meta({
        type: "union",
        variants: [stringProp, numberProp, { type: "boolean" }],
      }),
    },
    resourceProperties: {
      id: stringProp,
      name: stringProp,
      meta: meta(reordered, { type: stringProp }),
    },
  }));
  assertStringIncludes(
    structural,
    `const unset = ["meta","name"].filter((k) => body[k] === undefined);`,
  );

  // A response member the request does not accept is not filled, even if
  // every request member appears in the response.
  const wider = updateOf(unionResource({
    updateMethod: "PUT",
    updateProperties: {
      name: stringProp,
      value: { type: "union", variants: [stringProp, numberProp] },
    },
    resourceProperties: {
      id: stringProp,
      name: stringProp,
      value: {
        type: "union",
        variants: [stringProp, numberProp, { type: "boolean" }],
      },
    },
  }));
  assertStringIncludes(
    wider,
    `const unset = ["name"].filter((k) => body[k] === undefined);`,
  );

  // A plain response type that fits the request union is filled, at the
  // top level and nested.
  const intOrString: CloudflareProperty = {
    type: "union",
    variants: [stringProp, { type: "integer" }],
  };
  const plainResponse = updateOf(unionResource({
    updateMethod: "PUT",
    updateProperties: {
      name: stringProp,
      value: intOrString,
      actions: nested(intOrString),
    },
    resourceProperties: {
      id: stringProp,
      name: stringProp,
      value: stringProp,
      actions: nested(stringProp),
    },
  }));
  assertStringIncludes(
    plainResponse,
    `const unset = ["actions","name","value"].filter((k) => body[k] === undefined);`,
  );

  // Identical unions are still filled.
  const matching = updateOf(unionResource({
    updateMethod: "PUT",
    updateProperties: {
      name: stringProp,
      value: actionValue,
      actions: nested(actionValue),
    },
    resourceProperties: {
      id: stringProp,
      name: stringProp,
      value: actionValue,
      actions: nested(actionValue),
    },
  }));
  assertStringIncludes(
    matching,
    `const unset = ["actions","name","value"].filter((k) => body[k] === undefined);`,
  );
});

// --- Sensitive fields (swamp-club#4437, #4425) ---

function sensitiveResource(updateMethod: "PATCH" | "PUT" = "PATCH") {
  const secret: CloudflareProperty = {
    type: "string",
    description: "The client secret.",
    sensitive: true,
  };
  const props: Record<string, CloudflareProperty> = {
    name: stringProp,
    client_secret: secret,
    destination_conf: { type: "string", sensitive: true },
    config: {
      type: "object",
      properties: { access_client_secret: { type: "string", sensitive: true } },
    },
    keys: {
      type: "array",
      items: { type: "string", sensitive: true },
    },
    source: {
      type: "object",
      variants: [
        {
          type: "object",
          properties: { secretAccessKey: { type: "string", sensitive: true } },
        },
        {
          type: "object",
          properties: { privateKey: { type: "string", sensitive: true } },
        },
      ],
    },
  };
  return makeResource({
    resourcePath: "things",
    service: "things",
    modelSlug: "things",
    fileName: "things.ts",
    createProperties: props,
    updateProperties: props,
    resourceProperties: {
      id: stringProp,
      name: stringProp,
      client_secret: { type: "string", sensitive: true },
      destination_conf: { type: "string", sensitive: true },
      config: {
        type: "object",
        properties: {
          access_client_secret: { type: "string", sensitive: true },
        },
      },
    },
    updateMethod,
  });
}

Deno.test("generateCloudflareExtensionModel - marks sensitive fields at any depth in every schema", () => {
  const code = generateCloudflareExtensionModel({
    resource: sensitiveResource(),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const globalArgs = globalArgsBlock(code);
  assertStringIncludes(
    globalArgs,
    `client_secret: z.string().meta({ sensitive: true }).describe("The client secret. Sensitive: wire with a vault.get(...) expression to source it from a vault.").optional()`,
  );
  assertStringIncludes(
    globalArgs,
    `destination_conf: z.string().meta({ sensitive: true }).describe("Sensitive: wire with a vault.get(...) expression to source it from a vault.").optional()`,
  );
  assertStringIncludes(
    globalArgs,
    `access_client_secret: z.string().meta({ sensitive: true }).optional()`,
  );
  assertStringIncludes(
    globalArgs,
    `z.array(z.string().meta({ sensitive: true }))`,
  );
  assertStringIncludes(
    globalArgs,
    `secretAccessKey: z.string().meta({ sensitive: true }).optional()`,
  );
  assertStringIncludes(
    globalArgs,
    `privateKey: z.string().meta({ sensitive: true }).optional()`,
  );
  // The credential args are unchanged.
  assertStringIncludes(
    globalArgs,
    `apiToken: z.string().meta({ sensitive: true }).describe("Cloudflare API token;`,
  );

  const inputs = code.slice(
    code.indexOf("const InputsSchema"),
    code.indexOf("});", code.indexOf("const InputsSchema")),
  );
  assertStringIncludes(
    inputs,
    `client_secret: z.string().meta({ sensitive: true }).optional(),`,
  );

  const resource = code.slice(
    code.indexOf("const ResourceSchema"),
    code.indexOf("}).passthrough();"),
  );
  assertStringIncludes(
    resource,
    `client_secret: z.string().meta({ sensitive: true }).optional(),`,
  );
  assertStringIncludes(
    resource,
    `access_client_secret: z.string().meta({ sensitive: true }).optional()`,
  );
});

Deno.test("generateCloudflareExtensionModel - records the sensitive set in a comment", () => {
  const code = generateCloudflareExtensionModel({
    resource: sensitiveResource(),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  assertStringIncludes(
    code,
    [
      "// Sensitive fields:",
      '//   args "client_secret"',
      '//   args "config.access_client_secret"',
      '//   args "destination_conf"',
      '//   args "keys[]"',
      '//   args "source.privateKey"',
      '//   args "source.secretAccessKey"',
      '//   state "client_secret"',
      '//   state "config.access_client_secret"',
      '//   state "destination_conf"',
      "",
    ].join("\n"),
  );
  assertEquals(
    readSensitiveComment(code).length,
    9,
  );
});

Deno.test("generateCloudflareExtensionModel - sensitive fields are never lookup filters", () => {
  const code = generateCloudflareExtensionModel({
    resource: sensitiveResource(),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const lookup = code.slice(
    code.indexOf("lookup: {"),
    code.indexOf("adopt: {"),
  );
  assert(lookup.includes(`"name"`), "name is still a filter");
  assert(!lookup.includes(`"client_secret"`), "client_secret is not a filter");
  assert(
    !lookup.includes(`"destination_conf"`),
    "destination_conf is not a filter",
  );
});

Deno.test("generateCloudflareExtensionModel - a PUT update never fills a sensitive field from the live resource", () => {
  const code = generateCloudflareExtensionModel({
    resource: sensitiveResource("PUT"),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const unset = code.match(/const unset = (\[[^\]]*\])/);
  assert(unset, "a live fill is generated");
  const filled = JSON.parse(unset[1]) as string[];
  assert(filled.includes("name"));
  assert(
    !filled.includes("destination_conf"),
    "spec-marked field is not filled",
  );
  assert(!filled.includes("client_secret"));
});

Deno.test("sensitiveUpgradeNote - names the set when it changes, and nothing when it does not", () => {
  const resource = sensitiveResource();
  const before = generateCloudflareExtensionModel({
    resource: makeResource({
      resourcePath: "things",
      service: "things",
      modelSlug: "things",
      fileName: "things.ts",
      createProperties: { name: stringProp },
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const note = sensitiveUpgradeNote(before, resource);
  assertStringIncludes(
    note ?? "",
    "Marks sensitive: client_secret, config.access_client_secret, destination_conf, keys[], source.privateKey, source.secretAccessKey",
  );
  assertStringIncludes(note ?? "", "fails when the definition is saved");
  assertStringIncludes(note ?? "", "writing state needs one");

  const after = generateCloudflareExtensionModel({
    resource,
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  assertEquals(sensitiveUpgradeNote(after, resource), undefined);
});

Deno.test("sensitiveFieldPaths - stored fields in arrays or variants are listed as not vaulted", () => {
  const resource = makeResource({
    resourcePath: "things",
    service: "things",
    modelSlug: "things",
    fileName: "things.ts",
    createProperties: { name: stringProp },
    resourceProperties: {
      id: stringProp,
      headers: { type: "object", sensitive: true },
      list: {
        type: "array",
        items: {
          type: "object",
          properties: { value: { type: "string", sensitive: true } },
        },
      },
      top: { type: "string", sensitive: true },
    },
  });
  const paths = sensitiveFieldPaths(resource);
  assertEquals(paths.state, ["headers", "list[].value", "top"]);
  assertEquals(paths.stateNotVaulted, ["list[].value"]);
  assertEquals(paths.stateObjects, ["headers"]);
});

Deno.test("readSensitiveComment - reads quoted paths back whole, with any spacing", () => {
  const source = [
    "// Sensitive fields:",
    '//   args "config.client secret"',
    '//  state   "a\\nb"',
    "",
    "const GlobalArgsSchema = z.object({",
  ].join("\n");
  assertEquals(readSensitiveComment(source), [
    "args config.client secret",
    "state a\nb",
  ]);
});

Deno.test("generateCloudflareExtensionModel - a PUT update fails when a required sensitive field is unset", () => {
  const resource = sensitiveResource("PUT");
  resource.createRequiredProperties = ["client_secret", "name"];
  const code = generateCloudflareExtensionModel({
    resource,
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  assertStringIncludes(
    code,
    `const missingForUpdate = ["client_secret","name"].filter((k) => body[k] === undefined);`,
  );
  const unset = code.match(/const unset = (\[[^\]]*\])/);
  assert(unset);
  assert(!(JSON.parse(unset[1]) as string[]).includes("client_secret"));
});

Deno.test("sensitiveFieldPaths - a sensitive union in stored state is listed as not vaulted", () => {
  const resource = makeResource({
    resourcePath: "things",
    service: "things",
    modelSlug: "things",
    fileName: "things.ts",
    createProperties: { name: stringProp },
    resourceProperties: {
      id: stringProp,
      secret: {
        type: "union",
        sensitive: true,
        variants: [{ type: "string" }, { type: "integer" }],
      },
    },
  });
  assertEquals(sensitiveFieldPaths(resource).stateNotVaulted, ["secret"]);
});

Deno.test("sensitiveUpgradeNote - names only the fields that changed", () => {
  const previous = [
    "// Sensitive fields:",
    '//   args "client_secret"',
    '//   args "password"',
    '//   state "client_secret"',
    "",
  ].join("\n");
  const resource = makeResource({
    resourcePath: "things",
    service: "things",
    modelSlug: "things",
    fileName: "things.ts",
    createProperties: {
      client_secret: { type: "string", sensitive: true },
      password: stringProp,
      psk: { type: "string", sensitive: true },
    },
    resourceProperties: {
      id: stringProp,
      client_secret: { type: "string", sensitive: true },
    },
  });
  assertEquals(
    sensitiveUpgradeNote(previous, resource),
    "Marks sensitive: psk. A literal value in one of these global arguments " +
      "now fails when the definition is saved; set it with a vault.get(...) " +
      "expression. No longer sensitive: password",
  );
});

Deno.test("updateNotFilledFields - lists unguarded sensitive fields of a PUT update only", () => {
  const put = sensitiveResource("PUT");
  put.createRequiredProperties = ["client_secret"];
  assertEquals(updateNotFilledFields(put), ["destination_conf"]);
  assertEquals(updateNotFilledFields(sensitiveResource("PATCH")), []);
});

Deno.test("sensitiveUpgradeNote - warns when a PUT update no longer fills a new sensitive field", () => {
  const before = generateCloudflareExtensionModel({
    resource: makeResource({
      resourcePath: "things",
      service: "things",
      modelSlug: "things",
      fileName: "things.ts",
      createProperties: { name: stringProp },
    }),
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  assertStringIncludes(
    sensitiveUpgradeNote(before, sensitiveResource("PUT")) ?? "",
    "A PUT update no longer copies client_secret, destination_conf from the " +
      "live resource, so set each one on every update or Cloudflare may clear it",
  );
});

Deno.test("generateCloudflareExtensionModel - a field only the create body marks is not live-filled on PUT", () => {
  const resource = makeResource({
    resourcePath: "jobs",
    service: "logpush",
    modelSlug: "jobs",
    fileName: "jobs.ts",
    createProperties: {
      name: stringProp,
      destination_conf: { type: "string", sensitive: true },
    },
    updateProperties: { name: stringProp, destination_conf: stringProp },
    resourceProperties: {
      id: stringProp,
      name: stringProp,
      destination_conf: stringProp,
    },
    updateMethod: "PUT",
  });
  const code = generateCloudflareExtensionModel({
    resource,
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const unset = code.match(/const unset = (\[[^\]]*\])/);
  assert(unset);
  assertEquals(JSON.parse(unset[1]), ["name"]);
  assertEquals(updateNotFilledFields(resource), ["destination_conf"]);
});

Deno.test("generateCloudflareExtensionModel - a field only the update body marks is still a sensitive argument", () => {
  const resource = makeResource({
    resourcePath: "jobs",
    service: "logpush",
    modelSlug: "jobs",
    fileName: "jobs.ts",
    createProperties: {
      name: stringProp,
      destination_conf: stringProp,
      config: { type: "object", properties: { key: stringProp } },
    },
    updateProperties: {
      name: stringProp,
      destination_conf: { type: "string", sensitive: true },
      config: {
        type: "object",
        properties: { key: { type: "string", sensitive: true } },
      },
    },
    resourceProperties: { id: stringProp, name: stringProp },
  });
  const code = generateCloudflareExtensionModel({
    resource,
    extensionName: "@swamp/cloudflare",
    version: "2026.01.01.1",
  });
  const globalArgs = globalArgsBlock(code);
  assertStringIncludes(
    globalArgs,
    `destination_conf: z.string().meta({ sensitive: true }).describe(`,
  );
  assertStringIncludes(globalArgs, `key: z.string().meta({ sensitive: true })`);
  assertEquals(sensitiveFieldPaths(resource).args, [
    "config.key",
    "destination_conf",
  ]);
  const lookup = code.slice(
    code.indexOf("lookup: {"),
    code.indexOf("adopt: {"),
  );
  assert(!lookup.includes(`"destination_conf"`), "not a lookup filter");
  // The create body's definition is otherwise kept.
  assertEquals(resource.createProperties.destination_conf.sensitive, undefined);
});

Deno.test("generateCloudflareExtensionModel - an update-body marking inside a variant reaches the argument", () => {
  const variant = (token: CloudflareProperty): CloudflareProperty => ({
    type: "object",
    properties: { kind: stringProp, token },
  });
  const resource = makeResource({
    resourcePath: "things",
    service: "things",
    modelSlug: "things",
    fileName: "things.ts",
    createProperties: {
      name: stringProp,
      auth: {
        type: "object",
        variants: [variant(numberProp), variant(stringProp)],
      },
    },
    updateProperties: {
      name: stringProp,
      auth: {
        type: "object",
        variants: [
          variant(numberProp),
          variant({ type: "string", sensitive: true }),
        ],
      },
    },
  });
  assertEquals(sensitiveFieldPaths(resource).args, ["auth.token"]);
  assertStringIncludes(
    globalArgsBlock(generateCloudflareExtensionModel({
      resource,
      extensionName: "@swamp/cloudflare",
      version: "2026.01.01.1",
    })),
    `token: z.string().meta({ sensitive: true })`,
  );
});

Deno.test("sensitiveUpgradeNote - names a field an update now requires and an object it copies whole", () => {
  const resource = makeResource({
    resourcePath: "jobs",
    service: "logpush",
    modelSlug: "jobs",
    fileName: "jobs.ts",
    createProperties: {
      name: stringProp,
      destination_conf: { type: "string", sensitive: true },
      config: {
        type: "object",
        properties: { client_secret: { type: "string", sensitive: true } },
      },
    },
    resourceProperties: {
      id: stringProp,
      name: stringProp,
      config: {
        type: "object",
        properties: { client_secret: { type: "string", sensitive: true } },
      },
      list: {
        type: "array",
        items: { type: "string", sensitive: true },
      },
    },
    createRequiredProperties: ["destination_conf"],
    updateMethod: "PUT",
  });
  assertEquals(updateNowRequiredFields(resource), ["destination_conf"]);
  assertEquals(updateFilledWithSecretFields(resource), ["config"]);
  const note = sensitiveUpgradeNote("", resource) ?? "";
  assertStringIncludes(
    note,
    "A PUT update no longer copies destination_conf from the live resource and fails unless it is set",
  );
  assertStringIncludes(note, "A PUT update still copies config whole");
  // config.client_secret is vaulted, so the vault sentence stays.
  assertStringIncludes(note, "writing state needs one");

  const arrayOnly = makeResource({
    resourcePath: "things",
    service: "things",
    modelSlug: "things",
    fileName: "things.ts",
    createProperties: { name: stringProp },
    resourceProperties: {
      id: stringProp,
      list: { type: "array", items: { type: "string", sensitive: true } },
    },
  });
  assert(
    !(sensitiveUpgradeNote("", arrayOnly) ?? "").includes("needs one"),
    "no vault claim when every new stored path is not vaulted",
  );
});
