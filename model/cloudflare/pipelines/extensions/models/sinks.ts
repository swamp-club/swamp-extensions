// Copyright (C) 2027 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

// Auto-generated extension model for @swamp/cloudflare/pipelines/sinks
// Do not edit manually. Re-generate with: deno task generate:cloudflare

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Cloudflare Sinks.
 *
 * Wraps the Cloudflare API as a swamp model so create, get, lookup,
 * adopt, update, delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  create,
  listAll,
  read,
  remove,
  storeDeleted,
  tryRead,
  update,
} from "./_lib/cloudflare.ts";

// Sensitive fields:
//   args "config.credentials.secret_access_key"
//   args "config.token"

const GlobalArgsSchema = z.object({
  account_id: z.string().describe("Cloudflare account ID"),
  config: z.object({
    account_id: z.string(),
    bucket: z.string(),
    credentials: z.object({
      access_key_id: z.string(),
      secret_access_key: z.string().meta({ sensitive: true }),
    }).optional(),
    file_naming: z.object({
      prefix: z.string().optional(),
      strategy: z.enum(["serial", "uuid", "uuid_v7", "ulid"]).optional(),
      suffix: z.string().optional(),
    }).optional(),
    jurisdiction: z.string().optional(),
    partitioning: z.object({
      time_pattern: z.string().optional(),
    }).optional(),
    path: z.string().optional(),
    rolling_policy: z.object({
      file_size_bytes: z.number().int().min(0).optional(),
      inactivity_seconds: z.number().int().min(1).optional(),
      interval_seconds: z.number().int().min(1).optional(),
    }).optional(),
    namespace: z.string().optional(),
    table_name: z.string().optional(),
    token: z.string().meta({ sensitive: true }).optional(),
  }).optional(),
  format: z.object({
    decimal_encoding: z.enum(["number", "string", "bytes"]).optional(),
    timestamp_format: z.enum(["rfc3339", "unix_millis"]).optional(),
    unstructured: z.boolean().optional(),
    compression: z.enum(["uncompressed", "gzip", "snappy", "zstd", "lz4"])
      .optional(),
    type: z.enum(["json", "parquet"]),
    row_group_bytes: z.number().int().min(0).optional(),
  }).optional(),
  name: z.string().min(1).max(128).describe("Defines the name of the Sink.")
    .optional(),
  schema: z.object({
    fields: z.array(z.object({
      type: z.enum([
        "int32",
        "int64",
        "float32",
        "float64",
        "bool",
        "string",
        "binary",
        "timestamp",
        "json",
        "struct",
        "list",
      ]),
      metadata_key: z.string().optional(),
      name: z.string(),
      required: z.boolean().optional(),
      sql_name: z.string().optional(),
      unit: z.enum(["second", "millisecond", "microsecond", "nanosecond"])
        .optional(),
      fields: z.array(z.record(z.string(), z.unknown())).optional(),
      items: z.record(z.string(), z.unknown()).optional(),
    })).optional(),
    inferred: z.boolean().optional(),
  }).describe("Defines the schema of the events in the data stream.")
    .optional(),
  type: z.enum(["r2", "r2_data_catalog", "basin_catalog"]).describe(
    "Specifies the type of sink.",
  ).optional(),
  apiToken: z.string().meta({ sensitive: true }).describe(
    "Cloudflare API token; overrides the CLOUDFLARE_API_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  apiKey: z.string().meta({ sensitive: true }).describe(
    "Cloudflare API key for the legacy key+email auth path; overrides the CLOUDFLARE_API_KEY environment variable. Wire with a vault.get(...) expression. Requires email.",
  ).optional(),
  email: z.string().meta({ sensitive: true }).describe(
    "Cloudflare account email for the legacy key+email auth path; overrides the CLOUDFLARE_EMAIL environment variable. Requires apiKey.",
  ).optional(),
});

const ResourceSchema = z.object({
  config: z.object({
    account_id: z.string().optional(),
    bucket: z.string().optional(),
    file_naming: z.object({
      prefix: z.string().optional(),
      strategy: z.string().optional(),
      suffix: z.string().optional(),
    }).optional(),
    jurisdiction: z.string().optional(),
    partitioning: z.object({
      time_pattern: z.string().optional(),
    }).optional(),
    path: z.string().optional(),
    rolling_policy: z.object({
      file_size_bytes: z.number().optional(),
      inactivity_seconds: z.number().optional(),
      interval_seconds: z.number().optional(),
    }).optional(),
    namespace: z.string().optional(),
    table_name: z.string().optional(),
  }).optional(),
  created_at: z.string().optional(),
  format: z.object({
    decimal_encoding: z.string().optional(),
    timestamp_format: z.string().optional(),
    unstructured: z.boolean().optional(),
    compression: z.string().optional(),
    type: z.string().optional(),
    row_group_bytes: z.number().optional(),
  }).optional(),
  id: z.string(),
  latest: z.number().optional(),
  modified_at: z.string().optional(),
  name: z.string().optional(),
  schema: z.object({
    fields: z.array(z.object({
      type: z.string().optional(),
      metadata_key: z.string().optional(),
      name: z.string().optional(),
      required: z.boolean().optional(),
      sql_name: z.string().optional(),
      unit: z.string().optional(),
      fields: z.array(z.record(z.string(), z.unknown())).optional(),
      items: z.record(z.string(), z.unknown()).optional(),
    })).optional(),
    inferred: z.boolean().optional(),
  }).optional(),
  type: z.string().optional(),
  used_by: z.array(z.object({
    href: z.string().optional(),
    id: z.string().optional(),
    type: z.string().optional(),
  })).optional(),
  version: z.number().optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  account_id: z.string().optional(),
  config: z.object({
    account_id: z.string(),
    bucket: z.string(),
    credentials: z.object({
      access_key_id: z.string(),
      secret_access_key: z.string().meta({ sensitive: true }),
    }).optional(),
    file_naming: z.object({
      prefix: z.string().optional(),
      strategy: z.enum(["serial", "uuid", "uuid_v7", "ulid"]).optional(),
      suffix: z.string().optional(),
    }).optional(),
    jurisdiction: z.string().optional(),
    partitioning: z.object({
      time_pattern: z.string().optional(),
    }).optional(),
    path: z.string().optional(),
    rolling_policy: z.object({
      file_size_bytes: z.number().int().min(0).optional(),
      inactivity_seconds: z.number().int().min(1).optional(),
      interval_seconds: z.number().int().min(1).optional(),
    }).optional(),
    namespace: z.string().optional(),
    table_name: z.string().optional(),
    token: z.string().meta({ sensitive: true }).optional(),
  }).optional(),
  format: z.object({
    decimal_encoding: z.enum(["number", "string", "bytes"]).optional(),
    timestamp_format: z.enum(["rfc3339", "unix_millis"]).optional(),
    unstructured: z.boolean().optional(),
    compression: z.enum(["uncompressed", "gzip", "snappy", "zstd", "lz4"])
      .optional(),
    type: z.enum(["json", "parquet"]),
    row_group_bytes: z.number().int().min(0).optional(),
  }).optional(),
  name: z.string().min(1).max(128).optional(),
  schema: z.object({
    fields: z.array(z.object({
      type: z.enum([
        "int32",
        "int64",
        "float32",
        "float64",
        "bool",
        "string",
        "binary",
        "timestamp",
        "json",
        "struct",
        "list",
      ]),
      metadata_key: z.string().optional(),
      name: z.string(),
      required: z.boolean().optional(),
      sql_name: z.string().optional(),
      unit: z.enum(["second", "millisecond", "microsecond", "nanosecond"])
        .optional(),
      fields: z.array(z.record(z.string(), z.unknown())).optional(),
      items: z.record(z.string(), z.unknown()).optional(),
    })).optional(),
    inferred: z.boolean().optional(),
  }).optional(),
  type: z.enum(["r2", "r2_data_catalog", "basin_catalog"]).optional(),
  apiToken: z.string().meta({ sensitive: true }).optional(),
  apiKey: z.string().meta({ sensitive: true }).optional(),
  email: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for Cloudflare Sinks. Registered at `@swamp/cloudflare/pipelines/sinks`. */
export const model = {
  type: "@swamp/cloudflare/pipelines/sinks",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.05.29.1",
      description: "Added: apiToken, apiKey, email",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.11.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.02.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.04.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.11.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.16.1",
      description:
        "Marks sensitive: config.credentials.secret_access_key, config.token. A literal value in one of these global arguments now fails when the definition is saved; set it with a vault.get(...) expression",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "Sinks resource state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
    lookupResult: {
      description: "Outcome of the most recent lookup",
      schema: z.object({
        found: z.boolean(),
        filters: z.record(z.string(), z.string()),
        id: z.string().optional(),
      }),
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Sinks",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["name", "type"].filter((k) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const endpoint = "/accounts/" + g.account_id + "/pipelines/v1/sinks";
        const body: Record<string, unknown> = {};
        if (g.config !== undefined) body.config = g.config;
        if (g.format !== undefined) body.format = g.format;
        if (g.name !== undefined) body.name = g.name;
        if (g.schema !== undefined) body.schema = g.schema;
        if (g.type !== undefined) body.type = g.type;
        const result = await create(endpoint, body, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a Sinks",
      arguments: z.object({ id: z.string().describe("The ID of the Sinks") }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/pipelines/v1/sinks";
        const result = await read(endpoint, args.id, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData;
        const instanceName = (g.name?.toString() ?? args.id).replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    lookup: {
      description:
        "Look up an existing Sinks by matching global argument values and import it into state",
      arguments: z.object({
        allowMissing: z.boolean().optional().describe(
          "Succeed and record found: false in lookupResult when nothing matches, instead of failing",
        ),
      }),
      execute: async (args: { allowMissing?: boolean }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/pipelines/v1/sinks";
        const filters: [string, string][] = [];
        if (g.name !== undefined) filters.push(["name", String(g.name)]);
        if (g.type !== undefined) filters.push(["type", String(g.type)]);
        if (filters.length === 0) {
          throw new Error(
            "At least one global argument must be set to filter by",
          );
        }
        const items = await listAll(endpoint, "page", undefined, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        });
        const matches = items.filter((item) => {
          for (const [key, val] of filters) {
            if (String((item as Record<string, unknown>)[key]) !== val) {
              return false;
            }
          }
          return true;
        });
        const resultName = `lookup-${
          (g.name?.toString() ?? "current").replace(/[\/\\]/g, "_").replace(
            /\.\./g,
            "_",
          ).replace(/\0/g, "")
        }`;
        if (matches.length === 0) {
          if (args.allowMissing) {
            const missHandle = await context.writeResource(
              "lookupResult",
              resultName,
              { found: false, filters: Object.fromEntries(filters) },
            );
            return { dataHandles: [missHandle] };
          }
          const filterDesc = filters.map(([k, v]) =>
            `${k}=${JSON.stringify(v)}`
          ).join(", ");
          throw new Error(`No sinks found matching filters: ${filterDesc}`);
        }
        if (matches.length > 1) {
          const filterDesc = filters.map(([k, v]) =>
            `${k}=${JSON.stringify(v)}`
          ).join(", ");
          throw new Error(
            `Expected exactly 1 match, found ${matches.length} for filters: ${filterDesc}`,
          );
        }
        const result = matches[0] as ResourceData;
        const instanceName =
          (g.name?.toString() ?? result.id?.toString() ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        const resultHandle = await context.writeResource(
          "lookupResult",
          resultName,
          {
            found: true,
            filters: Object.fromEntries(filters),
            id: result.id?.toString(),
          },
        );
        return { dataHandles: [handle, resultHandle] };
      },
    },
    adopt: {
      description: "Import an existing Sinks by ID into state for management",
      arguments: z.object({
        id: z.string().describe("The ID of the Sinks to import"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/pipelines/v1/sinks";
        const result = await read(endpoint, args.id, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData;
        const instanceName =
          (result.name?.toString() ?? g.name?.toString() ?? args.id).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update Sinks attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Sinks by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/pipelines/v1/sinks";
        const instanceName =
          (g.name?.toString() ?? args.identifier ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No data found - run create, get, or list first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const body: Record<string, unknown> = {};
        if (g.config !== undefined) body.config = g.config;
        const result = await update(endpoint, existing.id, body, "PATCH", {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData;
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete the Sinks",
      arguments: z.object({ id: z.string().describe("The ID of the Sinks") }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/pipelines/v1/sinks";
        const { existed } = await remove(endpoint, args.id, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        });
        const instanceName = (context.globalArgs.name?.toString() ?? args.id)
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(context, {
          id: args.id,
          idField: "id",
          nameField: "name",
          instanceName,
        }, {
          id: args.id,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
      },
    },
    sync: {
      description: "Sync Sinks state from Cloudflare",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Sinks by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/pipelines/v1/sinks";
        const instanceName =
          (g.name?.toString() ?? args.identifier ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No data found - run create, get, or list first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        if (!existing.id) {
          throw new Error("Stored state has no id - cannot sync");
        }
        const result = await tryRead(endpoint, existing.id, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData | null;
        if (result) {
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        }
        const handle = await context.writeResource("state", instanceName, {
          id: existing.id,
          status: "not_found",
          syncedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
