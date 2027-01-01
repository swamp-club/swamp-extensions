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

// Auto-generated extension model for @swamp/cloudflare/hyperdrive/configs
// Do not edit manually. Re-generate with: deno task generate:cloudflare

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Cloudflare Configs.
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
//   args "origin.access_client_secret"
//   args "origin.password"
//   state "origin.access_client_secret"
//   state "origin.password"

const GlobalArgsSchema = z.object({
  account_id: z.string().describe("Cloudflare account ID"),
  caching: z.object({
    disabled: z.boolean(),
    max_age: z.number().int().optional(),
    stale_while_revalidate: z.number().int().optional(),
  }).optional(),
  mtls: z.object({
    ca_certificate_id: z.string().optional(),
    mtls_certificate_id: z.string().optional(),
    sslmode: z.string().optional(),
  }).describe(
    "mTLS configuration for the origin connection. Cannot be used with VPC Service origins; TLS must be managed on the VPC Service.",
  ).optional(),
  name: z.string().max(2048).describe(
    "The name of the Hyperdrive configuration. Used to identify the configuration in the Cloudflare dashboard and API.",
  ).optional(),
  origin: z.object({
    database: z.string().max(2048).optional(),
    password: z.string().max(2048).meta({ sensitive: true }).optional(),
    scheme: z.enum(["postgres", "postgresql", "mysql"]).optional(),
    user: z.string().max(2048).optional(),
    host: z.string().optional(),
    port: z.number().int().min(1).max(65535).optional(),
    access_client_id: z.string().optional(),
    access_client_secret: z.string().meta({ sensitive: true }).optional(),
    service_id: z.string().optional(),
  }).optional(),
  origin_connection_limit: z.number().int().min(5).describe(
    "The (soft) maximum number of connections the Hyperdrive is allowed to make to the origin database.\n\nMaximum allowed: 20 for free tier accounts, 100 for paid tier accounts.\nIf not specified, defaults to 20 for free tier and 60 for paid tier.\nCertain Cloudflare-managed origins may be permitted a higher limit.\nContact Cloudflare if you need a higher limit.\n",
  ).optional(),
  startup_options: z.record(z.string(), z.unknown()).describe(
    'Session variables for connections to the origin database. PostgreSQL interprets values according to the setting\'s type, so string values do not need SQL quotes. For MySQL, wrap string literals in single quotes within the JSON string (for example, `"time_zone": "\'+00:00\'"`).\nDouble an embedded single quote in a MySQL string literal; a backslash is treated as literal data.\nKeys must not be empty. The combined size of all keys and values must not exceed 4 KiB, measured in UTF-8 bytes after JSON decoding.\nOmit to start with no options on create or to preserve existing options on replace or edit.\nA supplied object replaces the entire map; use `{}` to clear it. Null is not accepted for the map or its entries.\nEmpty maps are omitted from responses. Do not include credentials or secrets in this field.\nSuccessful requests that supply startup options can include advisory messages in the top-level `messages` array.\n',
  ).optional(),
  integration: z.record(z.string(), z.unknown()).optional(),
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
  caching: z.object({
    disabled: z.boolean().optional(),
    max_age: z.number().optional(),
    stale_while_revalidate: z.number().optional(),
  }).optional(),
  created_on: z.string().optional(),
  id: z.string(),
  integration: z.object({
    custom_database_name: z.string().optional(),
    database_branch_name: z.string().optional(),
    database_name: z.string().optional(),
    organization_name: z.string().optional(),
    provider: z.string().optional(),
    scheme: z.string().optional(),
  }).optional(),
  modified_on: z.string().optional(),
  mtls: z.object({
    ca_certificate_id: z.string().optional(),
    mtls_certificate_id: z.string().optional(),
    sslmode: z.string().optional(),
  }).optional(),
  name: z.string().optional(),
  origin: z.object({
    database: z.string().optional(),
    password: z.string().meta({ sensitive: true }).optional(),
    scheme: z.string().optional(),
    user: z.string().optional(),
    host: z.string().optional(),
    port: z.number().optional(),
    access_client_id: z.string().optional(),
    access_client_secret: z.string().meta({ sensitive: true }).optional(),
    service_id: z.string().optional(),
  }).optional(),
  origin_connection_limit: z.number().optional(),
  restarted_on: z.string().optional(),
  startup_options: z.record(z.string(), z.unknown()).optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  account_id: z.string().optional(),
  caching: z.object({
    disabled: z.boolean(),
    max_age: z.number().int().optional(),
    stale_while_revalidate: z.number().int().optional(),
  }).optional(),
  mtls: z.object({
    ca_certificate_id: z.string().optional(),
    mtls_certificate_id: z.string().optional(),
    sslmode: z.string().optional(),
  }).optional(),
  name: z.string().max(2048).optional(),
  origin: z.object({
    database: z.string().max(2048).optional(),
    password: z.string().max(2048).meta({ sensitive: true }).optional(),
    scheme: z.enum(["postgres", "postgresql", "mysql"]).optional(),
    user: z.string().max(2048).optional(),
    host: z.string().optional(),
    port: z.number().int().min(1).max(65535).optional(),
    access_client_id: z.string().optional(),
    access_client_secret: z.string().meta({ sensitive: true }).optional(),
    service_id: z.string().optional(),
  }).optional(),
  origin_connection_limit: z.number().int().min(5).optional(),
  startup_options: z.record(z.string(), z.unknown()).optional(),
  integration: z.record(z.string(), z.unknown()).optional(),
  apiToken: z.string().meta({ sensitive: true }).optional(),
  apiKey: z.string().meta({ sensitive: true }).optional(),
  email: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for Cloudflare Configs. Registered at `@swamp/cloudflare/hyperdrive/configs`. */
export const model = {
  type: "@swamp/cloudflare/hyperdrive/configs",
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
      toVersion: "2026.07.24.1",
      description: "Added: restarted_on",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.05.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.11.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.25.2",
      description: "Added: restarted_on",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.18.1",
      description:
        "Added: integration. Removed: created_on, id, modified_on, restarted_on",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const {
          created_on: _created_on,
          id: _id,
          modified_on: _modified_on,
          restarted_on: _restarted_on,
          ...rest
        } = old;
        return rest;
      },
    },
    {
      toVersion: "2026.09.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.30.1",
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
      toVersion: "2026.11.16.1",
      description:
        "Marks sensitive: origin.access_client_secret, origin.password. A literal value in one of these global arguments now fails when the definition is saved; set it with a vault.get(...) expression. Stored values are written to a vault, so writing state needs one",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.2",
      description: "Added: startup_options",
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
      description: "Configs resource state",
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
      description: "Create a Configs",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["name"].filter((k) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const endpoint = "/accounts/" + g.account_id + "/hyperdrive/configs";
        const body: Record<string, unknown> = {};
        if (g.caching !== undefined) body.caching = g.caching;
        if (g.mtls !== undefined) body.mtls = g.mtls;
        if (g.name !== undefined) body.name = g.name;
        if (g.origin_connection_limit !== undefined) {
          body.origin_connection_limit = g.origin_connection_limit;
        }
        if (g.startup_options !== undefined) {
          body.startup_options = g.startup_options;
        }
        if (g.integration !== undefined) body.integration = g.integration;
        if (g.origin !== undefined) body.origin = g.origin;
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
      description: "Get a Configs",
      arguments: z.object({ id: z.string().describe("The ID of the Configs") }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/hyperdrive/configs";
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
        "Look up an existing Configs by matching global argument values and import it into state",
      arguments: z.object({
        allowMissing: z.boolean().optional().describe(
          "Succeed and record found: false in lookupResult when nothing matches, instead of failing",
        ),
      }),
      execute: async (args: { allowMissing?: boolean }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/hyperdrive/configs";
        const filters: [string, string][] = [];
        if (g.name !== undefined) filters.push(["name", String(g.name)]);
        if (g.origin_connection_limit !== undefined) {
          filters.push([
            "origin_connection_limit",
            String(g.origin_connection_limit),
          ]);
        }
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
          throw new Error(`No configs found matching filters: ${filterDesc}`);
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
      description: "Import an existing Configs by ID into state for management",
      arguments: z.object({
        id: z.string().describe("The ID of the Configs to import"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/hyperdrive/configs";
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
      description: "Update Configs attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Configs by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/hyperdrive/configs";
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
        if (g.caching !== undefined) body.caching = g.caching;
        if (g.mtls !== undefined) body.mtls = g.mtls;
        if (g.name !== undefined) body.name = g.name;
        if (g.origin !== undefined) body.origin = g.origin;
        if (g.origin_connection_limit !== undefined) {
          body.origin_connection_limit = g.origin_connection_limit;
        }
        if (g.startup_options !== undefined) {
          body.startup_options = g.startup_options;
        }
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
      description: "Delete the Configs",
      arguments: z.object({ id: z.string().describe("The ID of the Configs") }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/hyperdrive/configs";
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
      description: "Sync Configs state from Cloudflare",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Configs by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/hyperdrive/configs";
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
