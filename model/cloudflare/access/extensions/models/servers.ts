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

// Auto-generated extension model for @swamp/cloudflare/access/servers
// Do not edit manually. Re-generate with: deno task generate:cloudflare

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Cloudflare Servers.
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
//   args "auth_credentials"
//   args "client_secret"

const GlobalArgsSchema = z.object({
  account_id: z.string().describe("Cloudflare account ID"),
  auth_credentials: z.string().meta({ sensitive: true }).describe(
    'Credential configuration for the upstream MCP server. For auth_type "bearer", either a raw token string (e.g. "sk-abc123"), which is wrapped server-side as `Authorization: Bearer <token>`, or a JSON-encoded object of the form `{"headers":{"Header-Name":"value",...}}` for custom or multiple static headers (e.g. Cloudflare Access service tokens: `{"headers":{"cf-access-client-id":"...","cf-access-client-secret":"..."}}`). For auth_type "oauth" with a pre-registered client, send a JSON-encoded object containing `auth_mode:"manual"`, `config.authorization_endpoint`, `config.token_endpoint`, and `registration_info.client_id`. Also provide `registration_info.redirect_uris` unless `is_shared_oauth_callback_enabled` is true. Optional fields include `config.issuer`, `config.revocation_endpoint`, `registration_info.scope`, and `registration_info.token_endpoint_auth_method`. Send the client secret in the separate `client_secret` field. Omit `auth_credentials` on update to preserve the existing configuration. Sensitive: wire with a vault.get(...) expression to source it from a vault.',
  ).optional(),
  automatic_xaa_enabled: z.boolean().describe(
    "Compatibility field for xaa_mode. Both automatic and allow_unadvertised read as true. Writing this field alone selects automatic for true or off for false. Omit it on unrelated updates to preserve the current mode. New servers default to off.",
  ).optional(),
  client_secret: z.string().meta({ sensitive: true }).describe(
    "Provides 'client_secret' for a pre-registered OAuth client. This field is accepted on create or update only when 'auth_credentials.auth_mode' is 'manual'. It is required when creating an MCP server with manual OAuth credentials or changing an existing server to use manual OAuth credentials. Omit 'client_secret' on update to preserve the existing secret. Provide a new 'client_secret' to rotate the secret. The secret is never returned by read, create, or update requests. Sensitive: wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  description: z.string().max(512).describe(
    "Optional description of the MCP server.",
  ).optional(),
  is_shared_oauth_callback_enabled: z.boolean().describe(
    "When true, per-user authorization uses the shared Cloudflare callback URL as the 'redirect_uri' instead of the portal callback URL. The default is false. Set 'is_shared_oauth_callback_enabled' to true to enable the shared Cloudflare callback URL for this MCP server.",
  ).optional(),
  name: z.string().max(350).describe("Display name for the MCP server.")
    .optional(),
  secure_web_gateway: z.boolean().describe(
    "Route outbound traffic to this MCP server through Zero Trust Secure Web Gateway.",
  ).optional(),
  updated_prompts: z.array(z.object({
    alias: z.string().max(40).regex(
      new RegExp("^[a-zA-Z0-9]+([_-][a-zA-Z0-9]+)*$"),
    ).optional(),
    description: z.string().optional(),
    enabled: z.boolean().optional(),
    name: z.string(),
  })).describe("Server-wide prompt capability overrides.").optional(),
  updated_tools: z.array(z.object({
    alias: z.string().max(40).regex(
      new RegExp("^[a-zA-Z0-9]+([_-][a-zA-Z0-9]+)*$"),
    ).optional(),
    description: z.string().optional(),
    enabled: z.boolean().optional(),
    name: z.string(),
  })).describe("Server-wide tool capability overrides.").optional(),
  xaa_mode: z.enum(["automatic", "allow_unadvertised", "off"]).describe(
    "Per-server XAA preference for on-behalf connections. The automatic mode requires advertised support. The allow_unadvertised mode also permits attempts after successful discovery without the profile. Off skips attempts. Unknown discovery never enables a new attempt. Omit on create for off or on update to preserve the setting.",
  ).optional(),
  auth_type: z.enum(["oauth", "bearer", "unauthenticated"]).describe(
    "Authentication method used to connect to the upstream MCP server.",
  ).optional(),
  hostname: z.string().describe("URL of the upstream MCP endpoint.").optional(),
  id: z.string().min(1).max(32).regex(new RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$"))
    .describe("Unique identifier for the MCP server.").optional(),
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
  auth_config_summary: z.object({
    auth_mode: z.string().optional(),
    client_secret_version: z.number().optional(),
    config: z.object({
      authorization_endpoint: z.string().optional(),
      issuer: z.string().optional(),
      resource: z.string().optional(),
      revocation_endpoint: z.string().optional(),
      token_endpoint: z.string().optional(),
    }).optional(),
    has_client_secret: z.boolean().optional(),
    registration_info: z.object({
      client_id: z.string().optional(),
      redirect_uris: z.array(z.string()).optional(),
      scope: z.string().optional(),
      token_endpoint_auth_method: z.string().optional(),
    }).optional(),
  }).optional(),
  auth_type: z.string().optional(),
  authentication_status: z.string().optional(),
  automatic_xaa_enabled: z.boolean().optional(),
  created_at: z.string().optional(),
  created_by: z.string().optional(),
  description: z.string().optional(),
  error: z.string().optional(),
  error_details: z.object({
    cause: z.string().optional(),
    is_upstream: z.boolean().optional(),
    mcp_code: z.number().optional(),
    retryable: z.boolean().optional(),
    status_code: z.number().optional(),
  }).optional(),
  hostname: z.string().optional(),
  id: z.string(),
  is_shared_oauth_callback_enabled: z.boolean().optional(),
  last_successful_sync: z.string().optional(),
  last_synced: z.string().optional(),
  modified_at: z.string().optional(),
  modified_by: z.string().optional(),
  name: z.string().optional(),
  prompts: z.array(z.record(z.string(), z.unknown())).optional(),
  registered_at: z.string().optional(),
  secure_web_gateway: z.boolean().optional(),
  status: z.string().optional(),
  tools: z.array(z.record(z.string(), z.unknown())).optional(),
  updated_prompts: z.array(z.object({
    alias: z.string().optional(),
    description: z.string().optional(),
    enabled: z.boolean().optional(),
    name: z.string().optional(),
  })).optional(),
  updated_tools: z.array(z.object({
    alias: z.string().optional(),
    description: z.string().optional(),
    enabled: z.boolean().optional(),
    name: z.string().optional(),
  })).optional(),
  xaa_last_checked_at: z.string().optional(),
  xaa_mode: z.string().optional(),
  xaa_support: z.string().optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  account_id: z.string().optional(),
  auth_credentials: z.string().meta({ sensitive: true }).optional(),
  automatic_xaa_enabled: z.boolean().optional(),
  client_secret: z.string().meta({ sensitive: true }).optional(),
  description: z.string().max(512).optional(),
  is_shared_oauth_callback_enabled: z.boolean().optional(),
  name: z.string().max(350).optional(),
  secure_web_gateway: z.boolean().optional(),
  updated_prompts: z.array(z.object({
    alias: z.string().max(40).regex(
      new RegExp("^[a-zA-Z0-9]+([_-][a-zA-Z0-9]+)*$"),
    ).optional(),
    description: z.string().optional(),
    enabled: z.boolean().optional(),
    name: z.string(),
  })).optional(),
  updated_tools: z.array(z.object({
    alias: z.string().max(40).regex(
      new RegExp("^[a-zA-Z0-9]+([_-][a-zA-Z0-9]+)*$"),
    ).optional(),
    description: z.string().optional(),
    enabled: z.boolean().optional(),
    name: z.string(),
  })).optional(),
  xaa_mode: z.enum(["automatic", "allow_unadvertised", "off"]).optional(),
  auth_type: z.enum(["oauth", "bearer", "unauthenticated"]).optional(),
  hostname: z.string().optional(),
  id: z.string().min(1).max(32).regex(new RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$"))
    .optional(),
  apiToken: z.string().meta({ sensitive: true }).optional(),
  apiKey: z.string().meta({ sensitive: true }).optional(),
  email: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for Cloudflare Servers. Registered at `@swamp/cloudflare/access/servers`. */
export const model = {
  type: "@swamp/cloudflare/access/servers",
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
      toVersion: "2026.06.08.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.24.1",
      description: "Added: secure_web_gateway",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.1",
      description: "Added: client_secret",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.02.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.07.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.25.2",
      description: "Added: client_secret, secure_web_gateway",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.11.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.29.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.15.1",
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
      toVersion: "2026.10.30.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.16.1",
      description:
        "Marks sensitive: auth_credentials, client_secret. A literal value in one of these global arguments now fails when the definition is saved; set it with a vault.get(...) expression. A PUT update no longer copies auth_credentials, client_secret from the live resource, so set each one on every update or Cloudflare may clear it",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.17.1",
      description: "Added: automatic_xaa_enabled, xaa_mode",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "No schema changes",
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
      description: "Servers resource state",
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
      description: "Create a Servers",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["auth_type", "hostname", "id", "name"].filter((k) =>
          g[k] === undefined
        );
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const endpoint = "/accounts/" + g.account_id +
          "/access/ai-controls/mcp/servers";
        const body: Record<string, unknown> = {};
        if (g.auth_credentials !== undefined) {
          body.auth_credentials = g.auth_credentials;
        }
        if (g.auth_type !== undefined) body.auth_type = g.auth_type;
        if (g.automatic_xaa_enabled !== undefined) {
          body.automatic_xaa_enabled = g.automatic_xaa_enabled;
        }
        if (g.client_secret !== undefined) body.client_secret = g.client_secret;
        if (g.description !== undefined) body.description = g.description;
        if (g.hostname !== undefined) body.hostname = g.hostname;
        if (g.id !== undefined) body.id = g.id;
        if (g.is_shared_oauth_callback_enabled !== undefined) {
          body.is_shared_oauth_callback_enabled =
            g.is_shared_oauth_callback_enabled;
        }
        if (g.name !== undefined) body.name = g.name;
        if (g.secure_web_gateway !== undefined) {
          body.secure_web_gateway = g.secure_web_gateway;
        }
        if (g.updated_prompts !== undefined) {
          body.updated_prompts = g.updated_prompts;
        }
        if (g.updated_tools !== undefined) body.updated_tools = g.updated_tools;
        if (g.xaa_mode !== undefined) body.xaa_mode = g.xaa_mode;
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
      description: "Get a Servers",
      arguments: z.object({ id: z.string().describe("The ID of the Servers") }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/access/ai-controls/mcp/servers";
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
        "Look up an existing Servers by matching global argument values and import it into state",
      arguments: z.object({
        allowMissing: z.boolean().optional().describe(
          "Succeed and record found: false in lookupResult when nothing matches, instead of failing",
        ),
      }),
      execute: async (args: { allowMissing?: boolean }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/access/ai-controls/mcp/servers";
        const filters: [string, string][] = [];
        if (g.automatic_xaa_enabled !== undefined) {
          filters.push([
            "automatic_xaa_enabled",
            String(g.automatic_xaa_enabled),
          ]);
        }
        if (g.description !== undefined) {
          filters.push(["description", String(g.description)]);
        }
        if (g.is_shared_oauth_callback_enabled !== undefined) {
          filters.push([
            "is_shared_oauth_callback_enabled",
            String(g.is_shared_oauth_callback_enabled),
          ]);
        }
        if (g.name !== undefined) filters.push(["name", String(g.name)]);
        if (g.secure_web_gateway !== undefined) {
          filters.push(["secure_web_gateway", String(g.secure_web_gateway)]);
        }
        if (g.xaa_mode !== undefined) {
          filters.push(["xaa_mode", String(g.xaa_mode)]);
        }
        if (g.auth_type !== undefined) {
          filters.push(["auth_type", String(g.auth_type)]);
        }
        if (g.hostname !== undefined) {
          filters.push(["hostname", String(g.hostname)]);
        }
        if (g.id !== undefined) filters.push(["id", String(g.id)]);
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
          throw new Error(`No servers found matching filters: ${filterDesc}`);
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
      description: "Import an existing Servers by ID into state for management",
      arguments: z.object({
        id: z.string().describe("The ID of the Servers to import"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/access/ai-controls/mcp/servers";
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
      description: "Update Servers attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Servers by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/access/ai-controls/mcp/servers";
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
        if (g.auth_credentials !== undefined) {
          body.auth_credentials = g.auth_credentials;
        }
        if (g.automatic_xaa_enabled !== undefined) {
          body.automatic_xaa_enabled = g.automatic_xaa_enabled;
        }
        if (g.client_secret !== undefined) body.client_secret = g.client_secret;
        if (g.description !== undefined) body.description = g.description;
        if (g.is_shared_oauth_callback_enabled !== undefined) {
          body.is_shared_oauth_callback_enabled =
            g.is_shared_oauth_callback_enabled;
        }
        if (g.name !== undefined) body.name = g.name;
        if (g.secure_web_gateway !== undefined) {
          body.secure_web_gateway = g.secure_web_gateway;
        }
        if (g.updated_prompts !== undefined) {
          body.updated_prompts = g.updated_prompts;
        }
        if (g.updated_tools !== undefined) body.updated_tools = g.updated_tools;
        if (g.xaa_mode !== undefined) body.xaa_mode = g.xaa_mode;
        const unset = [
          "automatic_xaa_enabled",
          "description",
          "is_shared_oauth_callback_enabled",
          "name",
          "secure_web_gateway",
          "updated_prompts",
          "updated_tools",
          "xaa_mode",
        ].filter((k) => body[k] === undefined);
        if (unset.length > 0) {
          const live = await read(endpoint, existing.id, {
            apiToken: g.apiToken,
            apiKey: g.apiKey,
            email: g.email,
          });
          for (const k of unset) {
            if (live[k] !== undefined && live[k] !== null) body[k] = live[k];
          }
        }
        const missingForUpdate = ["name"].filter((k) => body[k] === undefined);
        if (missingForUpdate.length > 0) {
          throw new Error(
            "update requires global arguments: " + missingForUpdate.join(", "),
          );
        }
        const result = await update(endpoint, existing.id, body, "PUT", {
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
      description: "Delete the Servers",
      arguments: z.object({ id: z.string().describe("The ID of the Servers") }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/access/ai-controls/mcp/servers";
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
      description: "Sync Servers state from Cloudflare",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Servers by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/access/ai-controls/mcp/servers";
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
