// Generates individual Cloudflare extension model .ts files
// Each file exports `const model = { ... }` using the swamp extension model pattern.

import type { CloudflareProperty, CloudflareResource } from "./pipeline.ts";
import { generateCopyrightHeader } from "../shared/licenseGenerator.ts";
import { wrapWithSanitize } from "../shared/instanceName.ts";
import { liveFillFields } from "../shared/liveFill.ts";

const VALID_JS_IDENT = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
function quoteProp(name: string): string {
  return VALID_JS_IDENT.test(name) ? name : JSON.stringify(name);
}

export interface ExtensionModelInput {
  resource: CloudflareResource;
  extensionName: string;
  version: string;
  upgradesBlock?: string;
}

export function generateCloudflareExtensionModel(
  input: ExtensionModelInput,
): string {
  const { resource, extensionName, version } = input;
  const modelType = `${extensionName}/${resource.modelSlug}`;

  const lines: string[] = [];

  lines.push(generateCopyrightHeader());
  lines.push("");
  lines.push(
    `// Auto-generated extension model for ${modelType}`,
  );
  lines.push(
    `// Do not edit manually. Re-generate with: deno task generate:cloudflare`,
  );
  lines.push("");
  lines.push(`// deno-lint-ignore-file no-explicit-any`);
  lines.push("");

  const singular = resource.displayName;
  lines.push(`/**`);
  lines.push(` * Swamp extension model for a Cloudflare ${singular}.`);
  lines.push(` *`);
  lines.push(
    ` * Wraps the Cloudflare API as a swamp model so create, get, lookup,`,
  );
  lines.push(
    ` * adopt, update, delete, and sync can be driven through \`swamp model\`.`,
  );
  lines.push(` *`);
  lines.push(` * @module`);
  lines.push(` */`);
  lines.push("");

  lines.push(`import { z } from "npm:zod@4.6.7";`);

  const helperImports: string[] = ["create", "listAll", "read", "tryRead"];
  if (resource.handlers.delete) helperImports.push("remove", "storeDeleted");
  if (resource.handlers.update) helperImports.push("update");
  const filterFields = lookupFilterFields(resource);
  const matching = lookupMatching(resource, filterFields);
  if (matching) helperImports.push("matchListed");
  lines.push(
    `import { ${helperImports.join(", ")} } from "./_lib/cloudflare.ts";`,
  );
  lines.push("");

  // --- Scope helper ---
  const scopeType = buildScopePrefix(resource);

  // The sensitive set, one path per line. The pipeline reads it back from the
  // file on disk to tell when a regeneration changes the set.
  const sensitive = sensitiveFieldPaths(resource);
  const sensitiveLines = formatSensitiveComment(sensitive);
  if (sensitiveLines.length > 0) {
    lines.push(...sensitiveLines);
    lines.push("");
  }

  // --- GlobalArgsSchema ---
  const globalArgsProps = buildGlobalArgsProperties(resource);
  lines.push(`const GlobalArgsSchema = z.object({`);

  // Scope parameters
  if (resource.scope === "account") {
    lines.push(
      `  account_id: z.string().describe("Cloudflare account ID"),`,
    );
  } else if (resource.scope === "zone") {
    lines.push(
      `  zone_id: z.string().describe("Cloudflare zone ID"),`,
    );
  } else {
    lines.push(
      `  account_id: z.string().optional().describe("Cloudflare account ID (provide account_id or zone_id)"),`,
    );
    lines.push(
      `  zone_id: z.string().optional().describe("Cloudflare zone ID (provide account_id or zone_id)"),`,
    );
  }

  // Only inject synthetic name if the merged globalArgs don't already have the naming field
  const allPropNames = new Set([
    ...Object.keys(resource.createProperties),
    ...Object.keys(resource.updateProperties),
  ]);

  // Vault-wireable, sensitive credential args. `apiToken` is injected
  // independently; the legacy `apiKey` + `email` pair is injected only when
  // BOTH names are free, so a resource property named `email` (which several
  // Cloudflare resources have) doesn't leave the key+email path half-wired —
  // those models fall back to the CLOUDFLARE_* env vars for the legacy path.
  // Each injected name is also mirrored into pipeline.ts's newFieldNames.
  const injectApiToken = !allPropNames.has("apiToken");
  const injectKeyPair = !allPropNames.has("apiKey") &&
    !allPropNames.has("email");
  const authParts: string[] = [];
  if (injectApiToken) authParts.push("apiToken: g.apiToken");
  if (injectKeyPair) authParts.push("apiKey: g.apiKey", "email: g.email");
  // Trailing call-site argument: the auth overrides object, or "" when every
  // credential name collided with a real property (env-var-only auth).
  const authSuffix = authParts.length > 0
    ? `, { ${authParts.join(", ")} }`
    : "";
  if (resource.syntheticName && !allPropNames.has(resource.namingField)) {
    lines.push(
      `  name: z.string().describe("Instance name for this resource (used as the unique identifier in the factory pattern)"),`,
    );
  }
  for (const prop of globalArgsProps) {
    lines.push(`  ${prop.line},`);
  }
  if (injectApiToken) {
    lines.push(
      `  apiToken: z.string().meta({ sensitive: true }).describe("Cloudflare API token; overrides the CLOUDFLARE_API_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.").optional(),`,
    );
  }
  if (injectKeyPair) {
    lines.push(
      `  apiKey: z.string().meta({ sensitive: true }).describe("Cloudflare API key for the legacy key+email auth path; overrides the CLOUDFLARE_API_KEY environment variable. Wire with a vault.get(...) expression. Requires email.").optional(),`,
    );
    lines.push(
      `  email: z.string().meta({ sensitive: true }).describe("Cloudflare account email for the legacy key+email auth path; overrides the CLOUDFLARE_EMAIL environment variable. Requires apiKey.").optional(),`,
    );
  }
  lines.push(`});`);
  lines.push("");

  // --- ResourceSchema ---
  lines.push(`const ResourceSchema = z.object({`);
  for (const [name, prop] of Object.entries(resource.resourceProperties)) {
    const expr = generateSimplifiedZod(prop);
    let line = `  ${quoteProp(name)}: ${expr}`;
    if (name !== "id") {
      line += `.optional()`;
    }
    lines.push(`${line},`);
  }
  lines.push(`}).passthrough();`);
  lines.push("");
  lines.push(`type ResourceData = z.infer<typeof ResourceSchema>;`);
  lines.push("");

  // --- InputsSchema ---
  lines.push(`const InputsSchema = z.object({`);
  if (resource.scope === "account") {
    lines.push(`  account_id: z.string().optional(),`);
  } else if (resource.scope === "zone") {
    lines.push(`  zone_id: z.string().optional(),`);
  } else {
    lines.push(`  account_id: z.string().optional(),`);
    lines.push(`  zone_id: z.string().optional(),`);
  }
  if (resource.syntheticName && !allPropNames.has(resource.namingField)) {
    lines.push(`  name: z.string().optional(),`);
  }
  for (const prop of globalArgsProps) {
    lines.push(`  ${prop.nameOnly}: ${prop.baseExpr}.optional(),`);
  }
  if (injectApiToken) {
    lines.push(`  apiToken: z.string().meta({ sensitive: true }).optional(),`);
  }
  if (injectKeyPair) {
    lines.push(`  apiKey: z.string().meta({ sensitive: true }).optional(),`);
    lines.push(`  email: z.string().meta({ sensitive: true }).optional(),`);
  }
  lines.push(`});`);
  lines.push("");

  // The resource path relative to the scope prefix
  const relPath = resource.resourcePath;

  // --- Model export ---
  lines.push(
    `/** Swamp extension model for Cloudflare ${singular}. Registered at \`${modelType}\`. */`,
  );
  lines.push(`export const model = {`);
  lines.push(`  type: "${modelType}",`);
  lines.push(`  version: "${version}",`);
  if (input.upgradesBlock) {
    lines.push(input.upgradesBlock);
  }
  lines.push(`  globalArguments: GlobalArgsSchema,`);
  lines.push(`  inputsSchema: InputsSchema,`);
  lines.push(`  resources: {`);
  lines.push(`    state: {`);
  lines.push(`      description: "${singular} resource state",`);
  lines.push(`      schema: ResourceSchema,`);
  lines.push(`      lifetime: "infinite",`);
  lines.push(`      garbageCollection: 10,`);
  lines.push(`    },`);
  // Outcome of the latest lookup, so a caller can branch on found instead of
  // telling a no-match failure apart from an API failure.
  lines.push(`    lookupResult: {`);
  lines.push(`      description: "Outcome of the most recent lookup",`);
  lines.push(`      schema: z.object({`);
  lines.push(`        found: z.boolean(),`);
  lines.push(`        filters: z.record(z.string(), z.string()),`);
  lines.push(`        id: z.string().optional(),`);
  lines.push(`      }),`);
  lines.push(`      lifetime: "infinite",`);
  lines.push(`      garbageCollection: 10,`);
  lines.push(`    },`);
  lines.push(`  },`);
  lines.push(`  methods: {`);

  const namingField = resource.namingField;

  // --- create method ---
  lines.push(`    create: {`);
  lines.push(`      description: "Create a ${singular}",`);
  lines.push(`      arguments: z.object({}),`);
  lines.push(
    `      execute: async (_args: Record<string, never>, context: any) => {`,
  );
  lines.push(`        const g = context.globalArgs;`);
  // Create-only required fields are optional in GlobalArgsSchema so other
  // methods can run without them; enforce them here before any API call.
  const createRequired = [...resource.createRequiredProperties].sort();
  if (createRequired.length > 0) {
    lines.push(
      `        const missing = ${
        JSON.stringify(createRequired)
      }.filter((k) => g[k] === undefined);`,
    );
    lines.push(
      `        if (missing.length > 0) throw new Error("create requires global arguments: " + missing.join(", "));`,
    );
  }
  lines.push(...buildEndpointLines(scopeType, relPath));
  lines.push(`        const body: Record<string, unknown> = {};`);
  for (const name of Object.keys(resource.createProperties)) {
    const access = VALID_JS_IDENT.test(name)
      ? `.${name}`
      : `[${JSON.stringify(name)}]`;
    lines.push(
      `        if (g${access} !== undefined) body${access} = g${access};`,
    );
  }
  lines.push(
    `        const result = await create(endpoint, body${authSuffix}) as ResourceData;`,
  );
  lines.push(
    `        const instanceName = ${
      wrapWithSanitize(`g.${namingField}?.toString() ?? "current"`)
    };`,
  );
  lines.push(
    `        const handle = await context.writeResource("state", instanceName, result);`,
  );
  lines.push(`        return { dataHandles: [handle] };`);
  lines.push(`      },`);
  lines.push(`    },`);

  // --- get method ---
  lines.push(`    get: {`);
  lines.push(`      description: "Get a ${singular}",`);
  lines.push(
    `      arguments: z.object({ id: z.string().describe("The ID of the ${singular}") }),`,
  );
  lines.push(
    `      execute: async (args: { id: string }, context: any) => {`,
  );
  lines.push(`        const g = context.globalArgs;`);
  lines.push(...buildEndpointLines(scopeType, relPath));
  lines.push(
    `        const result = await read(endpoint, args.id${authSuffix}) as ResourceData;`,
  );
  // Prefer globalArgs name over API response name — Cloudflare may transform
  // the name (e.g., appending the zone domain to DNS record names), so using
  // g.name keeps the instance key consistent across create/get/update/sync.
  lines.push(
    `        const instanceName = ${
      wrapWithSanitize(
        `g.${namingField}?.toString() ?? args.id`,
      )
    };`,
  );
  lines.push(
    `        const handle = await context.writeResource("state", instanceName, result);`,
  );
  lines.push(`        return { dataHandles: [handle] };`);
  lines.push(`      },`);
  lines.push(`    },`);

  // --- lookup method ---
  lines.push(`    lookup: {`);
  lines.push(
    `      description: "Look up an existing ${singular} by matching global argument values and import it into state",`,
  );
  lines.push(`      arguments: z.object({`);
  lines.push(
    `        allowMissing: z.boolean().optional().describe("Succeed and record found: false in lookupResult when nothing matches, instead of failing"),`,
  );
  lines.push(`      }),`);
  lines.push(
    `      execute: async (args: { allowMissing?: boolean }, context: any) => {`,
  );
  lines.push(`        const g = context.globalArgs;`);
  lines.push(...buildEndpointLines(scopeType, relPath));
  lines.push(
    `        const filters: [string, string][] = [];`,
  );
  for (const name of filterFields) {
    const access = VALID_JS_IDENT.test(name)
      ? `.${name}`
      : `[${JSON.stringify(name)}]`;
    lines.push(
      `        if (g${access} !== undefined) filters.push([${
        JSON.stringify(name)
      }, String(g${access})]);`,
    );
  }
  lines.push(
    `        if (filters.length === 0) throw new Error("At least one global argument must be set to filter by");`,
  );
  if (resource.listEndpointSuffix) {
    lines.push(
      `        const listEndpoint = endpoint + "${resource.listEndpointSuffix}";`,
    );
  }
  const listTarget = resource.listEndpointSuffix ? "listEndpoint" : "endpoint";
  const listArgs = [listTarget, JSON.stringify(resource.paginationStyle)];
  if (resource.listOptions) {
    listArgs.push(
      `undefined${authSuffix || ", undefined"}`,
      JSON.stringify(resource.listOptions),
    );
  } else if (authSuffix) {
    listArgs.push(`undefined${authSuffix}`);
  }
  lines.push(`        const items = await listAll(${listArgs.join(", ")});`);
  // The filters that decided the outcome: all of them, unless the list does
  // not return every filter field.
  const applied = matching ? "applied" : "filters";
  if (matching) {
    lines.push(
      `        const { applied, matches } = matchListed(items, filters, ${
        JSON.stringify(matching.fields)
      }, ${JSON.stringify(matching.unlisted)});`,
    );
  } else {
    lines.push(`        const matches = items.filter(item => {`);
    lines.push(`          for (const [key, val] of filters) {`);
    lines.push(
      `            if (String((item as Record<string, unknown>)[key]) !== val) return false;`,
    );
    lines.push(`          }`);
    lines.push(`          return true;`);
    lines.push(`        });`);
  }
  // Named from the query, not the result, so a miss and a later hit write the
  // same lookupResult record.
  lines.push(
    `        const resultName = \`lookup-\${${
      wrapWithSanitize(`g.${namingField}?.toString() ?? "current"`)
    }}\`;`,
  );
  lines.push(`        if (matches.length === 0) {`);
  lines.push(`          if (args.allowMissing) {`);
  lines.push(
    `            const missHandle = await context.writeResource("lookupResult", resultName, { found: false, filters: Object.fromEntries(${applied}) });`,
  );
  lines.push(`            return { dataHandles: [missHandle] };`);
  lines.push(`          }`);
  lines.push(
    `          const filterDesc = ${applied}.map(([k, v]) => \`\${k}=\${JSON.stringify(v)}\`).join(", ");`,
  );
  lines.push(
    `          throw new Error(\`No ${singular.toLowerCase()} found matching filters: \${filterDesc}\`);`,
  );
  lines.push(`        }`);
  lines.push(`        if (matches.length > 1) {`);
  lines.push(
    `          const filterDesc = ${applied}.map(([k, v]) => \`\${k}=\${JSON.stringify(v)}\`).join(", ");`,
  );
  lines.push(
    `          throw new Error(\`Expected exactly 1 match, found \${matches.length} for filters: \${filterDesc}\`);`,
  );
  lines.push(`        }`);
  lines.push(`        const result = matches[0] as ResourceData;`);
  lines.push(
    `        const instanceName = ${
      wrapWithSanitize(
        `g.${namingField}?.toString() ?? result.${resource.identifyingField}?.toString() ?? "current"`,
      )
    };`,
  );
  lines.push(
    `        const handle = await context.writeResource("state", instanceName, result);`,
  );
  lines.push(
    `        const resultHandle = await context.writeResource("lookupResult", resultName, { found: true, filters: Object.fromEntries(${applied}), id: result.${resource.identifyingField}?.toString() });`,
  );
  lines.push(`        return { dataHandles: [handle, resultHandle] };`);
  lines.push(`      },`);
  lines.push(`    },`);

  // --- adopt method ---
  lines.push(`    adopt: {`);
  lines.push(
    `      description: "Import an existing ${singular} by ID into state for management",`,
  );
  lines.push(
    `      arguments: z.object({ id: z.string().describe("The ID of the ${singular} to import") }),`,
  );
  lines.push(
    `      execute: async (args: { id: string }, context: any) => {`,
  );
  lines.push(`        const g = context.globalArgs;`);
  lines.push(...buildEndpointLines(scopeType, relPath));
  lines.push(
    `        const result = await read(endpoint, args.id${authSuffix}) as ResourceData;`,
  );
  lines.push(
    `        const instanceName = ${
      wrapWithSanitize(
        `result.${namingField}?.toString() ?? g.${namingField}?.toString() ?? args.id`,
      )
    };`,
  );
  lines.push(
    `        const handle = await context.writeResource("state", instanceName, result);`,
  );
  lines.push(`        return { dataHandles: [handle] };`);
  lines.push(`      },`);
  lines.push(`    },`);

  // --- update method ---
  if (resource.handlers.update) {
    lines.push(`    update: {`);
    lines.push(`      description: "Update ${singular} attributes",`);
    lines.push(
      `      arguments: z.object({ identifier: z.string().describe("Target a specific ${singular} by ${resource.identifyingField} (e.g. one discovered by list)").optional() }),`,
    );
    lines.push(
      `      execute: async (args: { identifier?: string }, context: any) => {`,
    );
    lines.push(`        const g = context.globalArgs;`);
    lines.push(...buildEndpointLines(scopeType, relPath));
    lines.push(
      `        const instanceName = ${
        wrapWithSanitize(
          `g.${namingField}?.toString() ?? args.identifier ?? "current"`,
        )
      };`,
    );
    lines.push(
      `        const content = await context.dataRepository.getContent(`,
    );
    lines.push(
      `          context.modelType, context.modelId, instanceName,`,
    );
    lines.push(`        );`);
    lines.push(
      `        if (!content) throw new Error("No data found - run create, get, or list first");`,
    );
    lines.push(
      `        const existing = JSON.parse(new TextDecoder().decode(content));`,
    );
    lines.push(`        const body: Record<string, unknown> = {};`);
    const updateKeys = updateKeysOf(resource);
    // A PUT body replaces the resource, so every field left unset in
    // globalArgs would be cleared or reset to its default. Fill unset fields
    // from the live resource, so an unset field keeps its current value
    // (see liveFillFields for which fields qualify).
    // Stored state is not used: it can be stale, and sending it would
    // silently revert changes made outside swamp since the last get/sync.
    // Create-only required fields are optional in GlobalArgsSchema, so the
    // update still throws if one is unset in both globalArgs and the live
    // resource. When the update body declares its own `required` list, only
    // a field that list also names is guarded: one that create requires but
    // the PUT body does not (dlp entries `pattern`, needed by custom entries
    // only) is still filled from the live resource, but its absence is not an
    // error. A body that declares no `required` keeps the full guard.
    const isFullReplacement = resource.updateMethod === "PUT";
    const guardedSet = guardedUpdateFields(resource);
    const updateRequired: string[] = [];
    for (const name of updateKeys) {
      const access = VALID_JS_IDENT.test(name)
        ? `.${name}`
        : `[${JSON.stringify(name)}]`;
      lines.push(
        `        if (g${access} !== undefined) body${access} = g${access};`,
      );
      if (isFullReplacement && guardedSet.has(name)) {
        updateRequired.push(name);
      }
    }
    const liveFill = isFullReplacement ? liveFillList(resource) : [];
    if (liveFill.length > 0) {
      lines.push(
        `        const unset = ${
          JSON.stringify(liveFill)
        }.filter((k) => body[k] === undefined);`,
      );
      lines.push(`        if (unset.length > 0) {`);
      lines.push(
        `          const live = await read(endpoint, existing.${resource.identifyingField}${authSuffix});`,
      );
      lines.push(
        `          for (const k of unset) if (live[k] !== undefined && live[k] !== null) body[k] = live[k];`,
      );
      lines.push(`        }`);
    }
    if (updateRequired.length > 0) {
      lines.push(
        `        const missingForUpdate = ${
          JSON.stringify([...updateRequired].sort())
        }.filter((k) => body[k] === undefined);`,
      );
      lines.push(
        `        if (missingForUpdate.length > 0) throw new Error("update requires global arguments: " + missingForUpdate.join(", "));`,
      );
    }
    lines.push(
      `        const result = await update(endpoint, existing.${resource.identifyingField}, body, "${resource.updateMethod}"${authSuffix}) as ResourceData;`,
    );
    lines.push(
      `        const handle = await context.writeResource("state", instanceName, result);`,
    );
    lines.push(`        return { dataHandles: [handle] };`);
    lines.push(`      },`);
    lines.push(`    },`);
  }

  // --- delete method ---
  if (resource.handlers.delete) {
    lines.push(`    delete: {`);
    lines.push(`      description: "Delete the ${singular}",`);
    lines.push(
      `      arguments: z.object({ id: z.string().describe("The ID of the ${singular}") }),`,
    );
    lines.push(
      `      execute: async (args: { id: string }, context: any) => {`,
    );
    lines.push(`        const g = context.globalArgs;`);
    lines.push(...buildEndpointLines(scopeType, relPath));
    lines.push(
      `        const { existed } = await remove(endpoint, args.id${authSuffix});`,
    );
    lines.push(
      `        const instanceName = ${
        wrapWithSanitize(
          `context.globalArgs.${namingField}?.toString() ?? args.id`,
        )
      };`,
    );
    lines.push(
      `        return await storeDeleted(context, { id: args.id, idField: ${
        JSON.stringify(resource.identifyingField)
      }, nameField: ${JSON.stringify(namingField)}, instanceName }, {`,
    );
    lines.push(`          id: args.id,`);
    lines.push(`          existed,`);
    lines.push(
      `          status: existed ? "deleted" : "not_found",`,
    );
    lines.push(`          deletedAt: new Date().toISOString(),`);
    lines.push(`        });`);
    lines.push(`      },`);
    lines.push(`    },`);
  }

  // --- sync method ---
  lines.push(`    sync: {`);
  lines.push(`      description: "Sync ${singular} state from Cloudflare",`);
  lines.push(
    `      arguments: z.object({ identifier: z.string().describe("Target a specific ${singular} by ${resource.identifyingField} (e.g. one discovered by list)").optional() }),`,
  );
  lines.push(
    `      execute: async (args: { identifier?: string }, context: any) => {`,
  );
  lines.push(`        const g = context.globalArgs;`);
  lines.push(...buildEndpointLines(scopeType, relPath));
  lines.push(
    `        const instanceName = ${
      wrapWithSanitize(
        `g.${namingField}?.toString() ?? args.identifier ?? "current"`,
      )
    };`,
  );
  lines.push(
    `        const content = await context.dataRepository.getContent(`,
  );
  lines.push(
    `          context.modelType, context.modelId, instanceName,`,
  );
  lines.push(`        );`);
  lines.push(
    `        if (!content) throw new Error("No data found - run create, get, or list first");`,
  );
  lines.push(
    `        const existing = JSON.parse(new TextDecoder().decode(content));`,
  );
  lines.push(
    `        if (!existing.${resource.identifyingField}) throw new Error("Stored state has no ${resource.identifyingField} - cannot sync");`,
  );
  lines.push(
    `        const result = await tryRead(endpoint, existing.${resource.identifyingField}${authSuffix}) as ResourceData | null;`,
  );
  lines.push(`        if (result) {`);
  lines.push(
    `          const handle = await context.writeResource("state", instanceName, result);`,
  );
  lines.push(`          return { dataHandles: [handle] };`);
  lines.push(`        }`);
  lines.push(
    `        const handle = await context.writeResource("state", instanceName, {`,
  );
  lines.push(`          id: existing.${resource.identifyingField},`);
  lines.push(`          status: "not_found",`);
  lines.push(`          syncedAt: new Date().toISOString(),`);
  lines.push(`        });`);
  lines.push(`        return { dataHandles: [handle] };`);
  lines.push(`      },`);
  lines.push(`    },`);

  lines.push(`  },`);
  lines.push(`};`);
  lines.push("");

  return lines.join("\n");
}

function buildEndpointLines(
  scopeType: string,
  relPath: string,
): string[] {
  if (scopeType === "account") {
    return [
      `        const endpoint = "/accounts/" + g.account_id + "/${relPath}";`,
    ];
  }
  if (scopeType === "zone") {
    return [
      `        const endpoint = "/zones/" + g.zone_id + "/${relPath}";`,
    ];
  }
  // dual-scope
  return [
    `        if ((g.account_id == null) === (g.zone_id == null)) throw new Error("Exactly one of account_id or zone_id must be provided");`,
    `        const scopePrefix = g.account_id ? "/accounts/" + g.account_id : "/zones/" + g.zone_id;`,
    `        const endpoint = scopePrefix + "/${relPath}";`,
  ];
}

function buildScopePrefix(resource: CloudflareResource): string {
  if (resource.scope === "account") {
    return "account";
  }
  if (resource.scope === "zone") {
    return "zone";
  }
  return "both";
}

function buildGlobalArgsProperties(
  resource: CloudflareResource,
): { line: string; nameOnly: string; baseExpr: string }[] {
  const result: { line: string; nameOnly: string; baseExpr: string }[] = [];

  const allProps = argProperties(resource);

  for (const [name, prop] of Object.entries(allProps)) {
    const baseExpr = generateFullFidelityZod(prop);
    const qName = quoteProp(name);
    let line = `${qName}: ${baseExpr}`;

    const description = prop.sensitive
      ? `${prop.description ? `${prop.description} ` : ""}${VAULT_HINT}`
      : prop.description;
    if (description) {
      line += `.describe(${JSON.stringify(description)})`;
    }

    // Every resource field is optional: create-required ones are enforced by
    // the generated create method (see createRequiredProperties).
    line += `.optional()`;

    result.push({ line, nameOnly: qName, baseExpr });
  }

  return result;
}

/** Description suffix on a sensitive resource field, as on apiToken. */
const VAULT_HINT =
  "Sensitive: wire with a vault.get(...) expression to source it from a vault.";

/** `expr` with `.meta({ sensitive: true })` when `prop` holds a secret. */
function withSensitiveMeta(prop: CloudflareProperty, expr: string): string {
  return prop.sensitive ? `${expr}.meta({ sensitive: true })` : expr;
}

/**
 * `objectCtor` is the constructor for every object at and below this point.
 * It is `z.object` except inside a variant, where the whole variant is
 * strict: a lenient nested object would still strip another variant's nested
 * fields. A sensitive property gets `.meta({ sensitive: true })` at any depth.
 */
function generateFullFidelityZod(
  prop: CloudflareProperty,
  objectCtor = "z.object",
): string {
  return withSensitiveMeta(prop, fullFidelityZodBase(prop, objectCtor));
}

function fullFidelityZodBase(
  prop: CloudflareProperty,
  objectCtor: string,
): string {
  switch (prop.type) {
    case "boolean":
      return "z.boolean()";

    case "string": {
      if (prop.enum && prop.enum.length > 0) {
        const stringVals = prop.enum.filter((v): v is string =>
          typeof v === "string"
        );
        if (stringVals.length > 0) {
          const vals = stringVals.map((v) => JSON.stringify(v));
          return `z.enum([${vals.join(", ")}])`;
        }
      }
      let expr = "z.string()";
      if (prop.minLength !== undefined) expr += `.min(${prop.minLength})`;
      if (prop.maxLength !== undefined) expr += `.max(${prop.maxLength})`;
      if (prop.pattern) {
        expr += `.regex(new RegExp(${JSON.stringify(prop.pattern)}))`;
      }
      return expr;
    }

    case "number":
    case "integer": {
      if (prop.enum && prop.enum.length > 0) {
        const literals = prop.enum.map((v) => `z.literal(${v})`);
        return `z.union([${literals.join(", ")}])`;
      }
      let expr = prop.type === "integer" ? "z.number().int()" : "z.number()";
      if (prop.minimum !== undefined) expr += `.min(${prop.minimum})`;
      if (prop.maximum !== undefined) expr += `.max(${prop.maximum})`;
      return expr;
    }

    case "array": {
      if (prop.items) {
        const itemExpr = generateFullFidelityZod(prop.items, objectCtor);
        return `z.array(${itemExpr})`;
      }
      return "z.array(z.unknown())";
    }

    case "object": {
      if (prop.variants && prop.variants.length > 0) {
        // Strict variants: zod tries union members in order, and a lenient
        // all-optional member would accept another variant's payload and
        // strip it to {} (swamp-club#4419).
        return variantUnion(
          prop.variants,
          fullFidelityObject,
          "z.strictObject",
          objectCtor,
        );
      }
      return fullFidelityObject(prop, objectCtor);
    }

    case "union":
      // Mixed-type union (swamp-club#4426). Object members are strict for
      // the same reason as object variants above.
      return variantUnion(
        prop.variants ?? [],
        generateFullFidelityZod,
        "z.strictObject",
        objectCtor,
      );

    default:
      return "z.unknown()";
  }
}

/** Whether a property contains a mixed-type union at any depth. */
function containsUnion(prop: CloudflareProperty | undefined): boolean {
  if (!prop) return false;
  if (prop.type === "union") return true;
  if (containsUnion(prop.items)) return true;
  if (prop.variants?.some(containsUnion)) return true;
  return Object.values(prop.properties ?? {}).some(containsUnion);
}

/**
 * Live fill must not copy a field whose live value the request may reject.
 * liveFillFields compares types, and two unions always share the type
 * "union" whatever their members, at the top level or nested in items and
 * properties. A field containing a union is filled only when every shape the
 * response allows is accepted by the request (see responseFits).
 */
function unionMismatch(
  request: CloudflareProperty | undefined,
  response: CloudflareProperty | undefined,
): boolean {
  if (!request || !response) return false;
  if (!containsUnion(request) && !containsUnion(response)) return false;
  return !responseFits(response, request);
}

/**
 * The request properties liveFillFields should compare. A field containing a
 * union that the response fits (see responseFits) is given the response's
 * shape, with the request's description: sameShape compares types, and would
 * otherwise reject a request union against a plain response type (a request
 * `string | integer` whose response is a `string`). Fields that do not fit
 * are already filtered out by unionMismatch; the rest are unchanged.
 */
function unionFitShapes(
  requestProps: Record<string, CloudflareProperty>,
  responseProps: Record<string, CloudflareProperty>,
): Record<string, CloudflareProperty> {
  const out: Record<string, CloudflareProperty> = { ...requestProps };
  for (const [name, request] of Object.entries(requestProps)) {
    const response = responseProps[name];
    if (!response) continue;
    if (!containsUnion(request) && !containsUnion(response)) continue;
    if (!responseFits(response, request)) continue;
    out[name] = { ...response, description: request.description };
  }
  return out;
}

/** The alternatives a property allows: its union or variant members, or itself. */
function alternatives(prop: CloudflareProperty): CloudflareProperty[] {
  return prop.variants && prop.variants.length > 0
    ? prop.variants.flatMap(alternatives)
    : [prop];
}

/**
 * Whether every value the response shape allows fits the request shape:
 * each response alternative matches some request alternative (member order
 * does not matter), integer and number count as one type, and objects are
 * compared on the properties both sides declare, as sameShape does.
 */
function responseFits(
  response: CloudflareProperty,
  request: CloudflareProperty,
  depth = 0,
): boolean {
  if (depth > 8) return true;
  const requestAlts = alternatives(request);
  return alternatives(response).every((res) =>
    requestAlts.some((req) => alternativeFits(res, req, depth))
  );
}

function alternativeFits(
  response: CloudflareProperty,
  request: CloudflareProperty,
  depth: number,
): boolean {
  const kind = (t: string) => t === "integer" ? "number" : t;
  if (kind(response.type) !== kind(request.type)) return false;
  if (response.items || request.items) {
    if (!response.items || !request.items) return false;
    if (!responseFits(response.items, request.items, depth + 1)) return false;
  }
  for (const [name, req] of Object.entries(request.properties ?? {})) {
    const res = response.properties?.[name];
    if (res && !responseFits(res, req, depth + 1)) return false;
  }
  return true;
}

function fullFidelityObject(
  prop: CloudflareProperty,
  ctor = "z.object",
): string {
  if (prop.properties && Object.keys(prop.properties).length > 0) {
    const requiredSet = new Set(prop.requiredProperties ?? []);
    const fields = Object.entries(prop.properties).map(
      ([k, v]) => {
        const suffix = requiredSet.has(k) ? "" : ".optional()";
        return `    ${quoteProp(k)}: ${
          generateFullFidelityZod(v, ctor)
        }${suffix}`;
      },
    );
    return `${ctor}({\n${fields.join(",\n")},\n  })`;
  }
  return "z.record(z.string(), z.unknown())";
}

/**
 * Emit a union over an object property's variants, deduplicated by the
 * generated expression. `build(variant, ctor)` renders one variant with the
 * given object constructor applied at every depth. A single surviving variant
 * is emitted as a property without variants would be: with `outerCtor`,
 * which is z.object at the top level and the enclosing variant's constructor
 * when this property sits inside another variant.
 */
function variantUnion(
  variants: CloudflareProperty[],
  build: (variant: CloudflareProperty, ctor?: string) => string,
  unionCtor: string,
  outerCtor: string,
): string {
  const plain = [...new Set(variants.map((v) => build(v, outerCtor)))];
  if (plain.length === 1) return plain[0];
  const members = [...new Set(variants.map((v) => build(v, unionCtor)))];
  return `z.union([\n${members.join(",\n")},\n])`;
}

/**
 * `objectCtor`: see generateFullFidelityZod (loose inside a variant). A
 * sensitive property gets `.meta({ sensitive: true })` at any depth.
 */
function generateSimplifiedZod(
  prop: CloudflareProperty,
  objectCtor = "z.object",
): string {
  return withSensitiveMeta(prop, simplifiedZodBase(prop, objectCtor));
}

function simplifiedZodBase(
  prop: CloudflareProperty,
  objectCtor: string,
): string {
  switch (prop.type) {
    case "boolean":
      return "z.boolean()";
    case "string":
      return "z.string()";
    case "number":
    case "integer":
      return "z.number()";
    case "array": {
      if (prop.items) {
        return `z.array(${generateSimplifiedZod(prop.items, objectCtor)})`;
      }
      return "z.array(z.unknown())";
    }
    case "object": {
      if (prop.variants && prop.variants.length > 0) {
        // ResourceSchema parses API responses, so variants stay loose: an
        // unknown field the API adds must neither fail the parse nor be
        // stripped from stored state.
        return variantUnion(
          prop.variants,
          simplifiedObject,
          "z.looseObject",
          objectCtor,
        );
      }
      return simplifiedObject(prop, objectCtor);
    }
    case "union":
      // Loose object members, as for object variants above.
      return variantUnion(
        prop.variants ?? [],
        generateSimplifiedZod,
        "z.looseObject",
        objectCtor,
      );
    default:
      return "z.unknown()";
  }
}

function simplifiedObject(
  prop: CloudflareProperty,
  ctor = "z.object",
): string {
  if (prop.properties && Object.keys(prop.properties).length > 0) {
    const fields = Object.entries(prop.properties).map(
      ([k, v]) =>
        `    ${quoteProp(k)}: ${generateSimplifiedZod(v, ctor)}.optional()`,
    );
    return `${ctor}({\n${fields.join(",\n")},\n  })`;
  }
  return "z.record(z.string(), z.unknown())";
}

const SCALAR_TYPES = new Set(["string", "number", "integer", "boolean"]);

/** A scalar, or a union of scalars (dns `ttl`: a number or 1 for auto). */
function isScalar(prop: CloudflareProperty): boolean {
  if (prop.type === "union") return (prop.variants ?? []).every(isScalar);
  return SCALAR_TYPES.has(prop.type);
}

/** The global arguments a lookup filters by. */
function lookupFilterFields(resource: CloudflareResource): string[] {
  const allProps = argProperties(resource);
  // Scope arguments are part of the endpoint. Injected ones (credentials, the
  // synthetic name) are not among the properties, so they need no exclusion.
  const skipFields = new Set(["account_id", "zone_id"]);
  for (const [name, field] of Object.entries(resource.lookupFieldMap ?? {})) {
    if (field === null) skipFields.add(name);
  }
  const result: string[] = [];
  for (const [name, prop] of Object.entries(allProps)) {
    if (skipFields.has(name)) continue;
    // A sensitive value must never appear in a lookup's no-match error.
    if (prop.sensitive) continue;
    if (!isScalar(prop)) continue;
    result.push(name);
  }
  return result;
}

/**
 * How a lookup matches its filters when the list does not return them all
 * under their own name: the renamed fields, and the arguments the list is not
 * known to return. Undefined when a plain comparison will do.
 */
function lookupMatching(
  resource: CloudflareResource,
  filterFields: string[],
): { fields: Record<string, string>; unlisted: string[] } | undefined {
  const listed = resource.listItemFields;
  const fields: Record<string, string> = {};
  const unlisted: string[] = [];
  for (const name of filterFields) {
    const field = resource.lookupFieldMap?.[name];
    if (field) fields[name] = field;
    else if (listed && !listed.has(name)) unlisted.push(name);
  }
  return Object.keys(fields).length > 0 || unlisted.length > 0
    ? { fields, unlisted }
    : undefined;
}

/**
 * The fields a PUT update fills from the live resource when they are unset
 * (see liveFillFields). A sensitive field is never filled: the API may return
 * it masked, and the mask would be sent back over the real secret.
 * liveFillFields skips secret-like names; this also covers fields only the
 * spec marks (logpush destination_conf). An object that only contains a
 * sensitive field is still filled whole, as before: leaving it out would
 * clear it (see updateFilledWithSecret).
 */
function liveFillList(resource: CloudflareResource): string[] {
  const updateKeys = updateKeysOf(resource);
  const createRequired = new Set(resource.createRequiredProperties);
  const requestProps = Object.keys(resource.updateProperties).length > 0
    ? resource.updateProperties
    : resource.createProperties;
  return liveFillFields(
    updateKeys.filter((k) =>
      !isSensitiveField(resource, k) && (
        createRequired.has(k) ||
        !unionMismatch(requestProps[k], resource.resourceProperties[k])
      )
    ),
    unionFitShapes(requestProps, resource.resourceProperties),
    resource.resourceProperties,
    new Set(updateKeys.filter((k) => createRequired.has(k))),
  );
}

/**
 * The sensitive top-level fields a PUT update now requires: create-required
 * and guarded, they were filled from the live resource before they were
 * sensitive, so an update that leaves one unset now fails. Empty for PATCH.
 */
export function updateNowRequiredFields(
  resource: CloudflareResource,
): string[] {
  if (!resource.handlers.update || resource.updateMethod !== "PUT") return [];
  const guarded = guardedUpdateFields(resource);
  return updateKeysOf(resource)
    .filter((k) => isSensitiveField(resource, k) && guarded.has(k))
    .sort();
}

/**
 * The objects a PUT update still fills whole from the live resource although
 * they contain a sensitive field, so a masked nested secret could be sent
 * back unless the object is set in full. Empty for PATCH.
 */
export function updateFilledWithSecretFields(
  resource: CloudflareResource,
): string[] {
  if (!resource.handlers.update || resource.updateMethod !== "PUT") return [];
  const args = argProperties(resource);
  return liveFillList(resource)
    .filter((k) =>
      containsSensitive(args[k]) ||
      containsSensitive(resource.resourceProperties[k])
    )
    .sort();
}

/** Whether a property has a sensitive property anywhere below it. */
function containsSensitive(prop: CloudflareProperty | undefined): boolean {
  if (!prop) return false;
  const below = [
    ...(prop.items ? [prop.items] : []),
    ...(prop.variants ?? []),
    ...Object.values(prop.properties ?? {}),
  ];
  return below.some((p) => p.sensitive || containsSensitive(p));
}

/** The top-level fields an update sends when set. */
function updateKeysOf(resource: CloudflareResource): string[] {
  return Object.keys(resource.updateProperties).length > 0
    ? Object.keys(resource.updateProperties)
    : Object.keys(resource.createProperties).filter(
      (k) => !resource.createOnlyProperties.has(k),
    );
}

/**
 * The create-required fields a PUT update fails without. When the update body
 * declares its own `required` list, only a field that list also names.
 */
function guardedUpdateFields(resource: CloudflareResource): Set<string> {
  const ownRequired = resource.updateRequiredProperties;
  return new Set(
    resource.createRequiredProperties.filter((k) =>
      !ownRequired || ownRequired.includes(k)
    ),
  );
}

/**
 * The global-argument properties: both bodies merged, the create body's
 * definition winning, with a sensitive marking from either body kept at any
 * depth, so a field only the update body marks is still a sensitive argument.
 */
function argProperties(
  resource: CloudflareResource,
): Record<string, CloudflareProperty> {
  const merged: Record<string, CloudflareProperty> = {
    ...resource.updateProperties,
  };
  for (const [name, prop] of Object.entries(resource.createProperties)) {
    const other = resource.updateProperties[name];
    merged[name] = other ? withSensitiveFrom(prop, other) : prop;
  }
  return merged;
}

/**
 * `prop` with `other`'s sensitive markings added where the two share a path
 * (object properties, array items, and variants or union members by
 * position: create and update bodies list a disjunction's branches in the
 * spec's order, so the same index is the same branch). Returns `prop` itself when nothing is
 * added, so the merged definition is otherwise the create body's.
 */
function withSensitiveFrom(
  prop: CloudflareProperty,
  other: CloudflareProperty,
): CloudflareProperty {
  let result = prop;
  const set = (patch: Partial<CloudflareProperty>) => {
    result = { ...result, ...patch };
  };
  if (other.sensitive && !prop.sensitive) set({ sensitive: true });
  if (prop.items && other.items) {
    const items = withSensitiveFrom(prop.items, other.items);
    if (items !== prop.items) set({ items });
  }
  if (prop.properties && other.properties) {
    let changed = false;
    const properties: Record<string, CloudflareProperty> = {};
    for (const [name, child] of Object.entries(prop.properties)) {
      const otherChild = other.properties[name];
      properties[name] = otherChild
        ? withSensitiveFrom(child, otherChild)
        : child;
      if (properties[name] !== child) changed = true;
    }
    if (changed) set({ properties });
  }
  // Variants and union members pair up by position: both bodies' shapes come
  // from the same spec disjunction, in the order it lists them.
  if (prop.variants && other.variants) {
    const variants = prop.variants.map((variant, i) =>
      other.variants![i]
        ? withSensitiveFrom(variant, other.variants![i])
        : variant
    );
    if (variants.some((v, i) => v !== prop.variants![i])) set({ variants });
  }
  return result;
}

/**
 * Whether a top-level field is itself sensitive in the create body, the
 * update body or stored state. argProperties keeps a marking from either
 * body, so a field this finds in a body is also a sensitive argument.
 */
function isSensitiveField(resource: CloudflareResource, name: string): boolean {
  return !!(resource.createProperties[name]?.sensitive ||
    resource.updateProperties[name]?.sensitive ||
    resource.resourceProperties[name]?.sensitive);
}

/**
 * The sensitive top-level fields a PUT update leaves out when they are unset
 * (it never fills them from the live resource, and does not require them), so
 * an API that resets an omitted field would clear them. Empty for PATCH.
 */
export function updateNotFilledFields(resource: CloudflareResource): string[] {
  if (!resource.handlers.update || resource.updateMethod !== "PUT") return [];
  const guarded = guardedUpdateFields(resource);
  return updateKeysOf(resource)
    .filter((k) => isSensitiveField(resource, k) && !guarded.has(k))
    .sort();
}

/** A model's sensitive fields, by path (`[]` steps into array items). */
export interface CloudflareSensitivePaths {
  /** Global argument paths. */
  args: string[];
  /** Stored state paths. */
  state: string[];
  /**
   * Stored paths swamp core does not vault yet: inside array items, a
   * record or a union member (swamp-club#3038).
   */
  stateNotVaulted: string[];
  /** Stored paths whose value is an object, vaulted whole. */
  stateObjects: string[];
  /** Fields a PUT update leaves out when unset (see updateNotFilledFields). */
  updateNotFilled: string[];
  /** Fields a PUT update now requires (see updateNowRequiredFields). */
  updateNowRequired: string[];
  /** Objects a PUT update fills whole despite a secret inside them. */
  updateFilledWithSecret: string[];
}

/** The sensitive fields of a resource, each list sorted and unique. */
export function sensitiveFieldPaths(
  resource: CloudflareResource,
): CloudflareSensitivePaths {
  const args = new Set<string>();
  const allProps = argProperties(resource);
  for (const [name, prop] of Object.entries(allProps)) {
    collectSensitive(prop, name, false, (path) => args.add(path));
  }
  const state = new Set<string>();
  const notVaulted = new Set<string>();
  const objects = new Set<string>();
  for (const [name, prop] of Object.entries(resource.resourceProperties)) {
    collectSensitive(prop, name, false, (path, nested, p) => {
      state.add(path);
      if (nested) notVaulted.add(path);
      else if (p.type === "object") objects.add(path);
    });
  }
  const sorted = (s: Set<string>) => [...s].sort();
  return {
    args: sorted(args),
    state: sorted(state),
    stateNotVaulted: sorted(notVaulted),
    stateObjects: sorted(objects),
    updateNotFilled: updateNotFilledFields(resource),
    updateNowRequired: updateNowRequiredFields(resource),
    updateFilledWithSecret: updateFilledWithSecretFields(resource),
  };
}

/**
 * Visit every sensitive property under `prop`. `nested` is true below an
 * array, a union member or a variant, where swamp core does not vault yet.
 */
function collectSensitive(
  prop: CloudflareProperty,
  path: string,
  nested: boolean,
  visit: (path: string, nested: boolean, prop: CloudflareProperty) => void,
): void {
  // swamp core does not vault a union value yet either (swamp-club#3038).
  if (prop.sensitive) visit(path, nested || prop.type === "union", prop);
  if (prop.items) collectSensitive(prop.items, `${path}[]`, true, visit);
  for (const variant of prop.variants ?? []) {
    collectSensitive(variant, path, true, visit);
  }
  for (const [name, child] of Object.entries(prop.properties ?? {})) {
    collectSensitive(child, `${path}.${name}`, nested, visit);
  }
}

const SENSITIVE_COMMENT_HEADER = "// Sensitive fields:";

/** The generated comment that records a model's sensitive set. */
function formatSensitiveComment(paths: CloudflareSensitivePaths): string[] {
  if (paths.args.length === 0 && paths.state.length === 0) return [];
  return [
    SENSITIVE_COMMENT_HEADER,
    // JSON-quoted, so a name with a space or newline reads back whole and
    // cannot end the comment.
    ...paths.args.map((p) => `//   args ${JSON.stringify(p)}`),
    ...paths.state.map((p) => `//   state ${JSON.stringify(p)}`),
  ];
}

/**
 * The sensitive set recorded in a generated model's source, as sorted
 * `args <path>` and `state <path>` entries; empty for a model generated
 * before sensitive fields were recorded.
 */
export function readSensitiveComment(source: string): string[] {
  const lines = source.split("\n");
  const start = lines.indexOf(SENSITIVE_COMMENT_HEADER);
  if (start === -1) return [];
  const result: string[] = [];
  for (const line of lines.slice(start + 1)) {
    const match = line.match(/^\/\/\s+(args|state)\s+(".*")\s*$/);
    if (!match) break;
    try {
      result.push(`${match[1]} ${JSON.parse(match[2])}`);
    } catch {
      break;
    }
  }
  return result.sort();
}

/**
 * The upgrade-entry note for a model whose sensitive set changed, or
 * undefined when it did not.
 */
export function sensitiveUpgradeNote(
  existingSource: string,
  resource: CloudflareResource,
): string | undefined {
  const paths = sensitiveFieldPaths(resource);
  const current = [
    ...paths.args.map((p) => `args ${p}`),
    ...paths.state.map((p) => `state ${p}`),
  ].sort();
  const previous = readSensitiveComment(existingSource);
  if (current.join("\n") === previous.join("\n")) return undefined;
  const before = new Set(previous);
  const after = new Set(current);
  const added = current.filter((e) => !before.has(e));
  const dropped = previous.filter((e) => !after.has(e));
  const pathOf = (entry: string) => entry.slice(entry.indexOf(" ") + 1);
  const names = (entries: string[]) =>
    [...new Set(entries.map(pathOf))].sort().join(", ");

  const parts: string[] = [];
  if (added.length > 0) {
    parts.push(`Marks sensitive: ${names(added)}`);
    if (added.some((e) => e.startsWith("args "))) {
      parts.push(
        "A literal value in one of these global arguments now fails when " +
          "the definition is saved; set it with a vault.get(...) expression",
      );
    }
    // Only a stored path swamp core vaults today (not inside an array,
    // record or union, swamp-club#3038) makes writing state need a vault.
    const notVaulted = new Set(paths.stateNotVaulted);
    if (
      added.some((e) => e.startsWith("state ") && !notVaulted.has(pathOf(e)))
    ) {
      parts.push(
        "Stored values are written to a vault, so writing state needs one",
      );
    }
    const addedNames = new Set(added.map(pathOf));
    const notFilled = paths.updateNotFilled.filter((n) => addedNames.has(n));
    if (notFilled.length > 0) {
      parts.push(
        `A PUT update no longer copies ${notFilled.join(", ")} from the ` +
          `live resource, so set ${
            notFilled.length > 1 ? "each one" : "it"
          } on every update or Cloudflare may clear it`,
      );
    }
    const nowRequired = paths.updateNowRequired.filter((n) =>
      addedNames.has(n)
    );
    if (nowRequired.length > 0) {
      parts.push(
        `A PUT update no longer copies ${nowRequired.join(", ")} from the ` +
          "live resource and fails unless it is set",
      );
    }
    const filledWhole = paths.updateFilledWithSecret.filter((n) =>
      [...addedNames].some((p) =>
        p.startsWith(`${n}.`) || p.startsWith(`${n}[]`)
      )
    );
    if (filledWhole.length > 0) {
      parts.push(
        `A PUT update still copies ${filledWhole.join(", ")} whole from the ` +
          "live resource; set it in full, with its secrets from a vault, so " +
          "a masked value is not sent back",
      );
    }
  }
  if (dropped.length > 0) {
    parts.push(`No longer sensitive: ${names(dropped)}`);
  }
  return parts.join(". ");
}
