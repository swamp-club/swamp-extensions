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

// Auto-generated extension model for @swamp/digitalocean/action-gateway-connection
// Do not edit manually. Re-generate with: deno task generate:digitalocean

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a DigitalOcean action gateway connection.
 *
 * Wraps the `/v2/action-gateway/connections` API as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createEnveloped,
  read,
  remove,
  storeDeleted,
  tryFindByField,
  tryRead,
  update,
} from "./_lib/digitalocean.ts";

const GlobalArgsSchema = z.object({
  update_mask: z.string().describe(
    'Fields to update: `connection_parameters`, `network`, `deletion_protected`, `name`, `api_key`, or `is_default` (comma-separated string, array of strings, or `{"paths": [...]}`). Omitted defaults to `connection_parameters`. Pass `"status"` alone with no other fields to check credential health. Pass `is_default` alone.',
  ).optional(),
  name: z.string().min(1).max(128).describe(
    "Optional editable label (1-128 characters after trimming).",
  ).optional(),
  is_default: z.boolean().describe(
    "Set to `true` with `is_default` as the only `update_mask` path to make this active connection your default for its provider and `user_id`. The new default applies to every `single` endpoint version for that actor. You can only choose a private connection you own. You cannot clear the default.",
  ).optional(),
  connection_parameters: z.record(z.string(), z.unknown()).describe(
    "Values for the provider's `connection_parameters`, validated against their specifications.",
  ).optional(),
  network: z.object({
    vpc: z.object({
      vpc_uuid: z.string().optional(),
      destinations: z.array(z.object({
        host: z.string().optional(),
        port: z.number().int().optional(),
        allowed_ip_cidrs: z.array(z.string()).optional(),
      })).optional(),
    }).optional(),
  }).describe(
    "Optional private network for the connection's calls. Requires VPC networking to be enabled for your account (403 otherwise).",
  ).optional(),
  deletion_protected: z.boolean().describe(
    "Protect this connection from deletion unless `force=true` is passed.",
  ).optional(),
  api_key: z.string().max(4096).meta({ sensitive: true }).describe(
    "Required for MCP servers registered with `credentialRefSource: user_api_key` and rejected for all other providers. Write-only. Omit `credential`, `scopes`, `connection_parameters`, and `network` when setting `api_key`.",
  ).optional(),
  provider: z.string().describe(
    "Required provider slug from the provider list, or `serverRef` of a registered MCP server.",
  ).optional(),
  user_id: z.string().regex(new RegExp("^[A-Za-z0-9._-]{1,64}$")).describe(
    "Required. Your identifier for the user the connection acts for: 1 to 64 characters from `[A-Za-z0-9._-]`. A session or endpoint whose `actor_id` equals it uses this connection.",
  ).optional(),
  reusable_by_team: z.boolean().describe(
    "True shares this connection with your team (requires a catalog provider and team-reusable OAuth client). False creates a private connection.",
  ).optional(),
  scopes: z.array(z.string()).describe(
    "Optional OAuth scopes to request. Defaults to the provider's default scopes; scopes outside its supported set are rejected. Ignored for API-key credentials.",
  ).optional(),
  credential: z.object({
    digitalocean_oauth: z.record(z.string(), z.unknown()).optional(),
    team_credential: z.object({
      credential_id: z.string().optional(),
    }).optional(),
    saved_oauth: z.object({
      source_connection_id: z.string().optional(),
    }).optional(),
    none: z.record(z.string(), z.unknown()).optional(),
  }).describe(
    "Optional credential to connect through. Omitted uses DigitalOcean's shared OAuth application (or a registered OAuth MCP server's client).",
  ).optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "DigitalOcean API token; overrides the DO_API_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
});

const ResourceSchema = z.object({
  id: z.string(),
  provider: z.string().optional(),
  provider_display_name: z.string().optional(),
  user_id: z.string().optional(),
  status: z.string().optional(),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
  revoked_at: z.string().nullable().optional(),
  connection_parameters: z.record(z.string(), z.unknown()).nullable()
    .optional(),
  credential_kind: z.string().optional(),
  credential_id: z.string().optional(),
  deletion_protected: z.boolean().optional(),
  reusable_by_team: z.boolean().optional(),
  source_connection_id: z.string().optional(),
  is_default: z.boolean().optional(),
  name: z.string().optional(),
  provider_data: z.record(z.string(), z.unknown()).optional(),
  network: z.object({
    vpc: z.object({
      vpc_uuid: z.string().optional(),
      region: z.string().optional(),
      destinations: z.array(z.object({
        host: z.string().optional(),
        port: z.number().optional(),
        allowed_ip_cidrs: z.array(z.string()).optional(),
      })).optional(),
    }).optional(),
  }).nullable().optional(),
  oauth: z.object({
    scopes: z.array(z.string()).optional(),
    requested_scopes: z.array(z.string()).optional(),
    granted_scopes: z.array(z.string()).optional(),
    granted_at: z.string().optional(),
    scope_coverage: z.object({
      status: z.string().optional(),
      missing_scopes: z.array(z.string()).optional(),
      scope_tools: z.array(z.object({
        scope: z.string().optional(),
        tools: z.array(z.string()).optional(),
      })).optional(),
    }).optional(),
  }).optional(),
  api_key: z.record(z.string(), z.unknown()).meta({ sensitive: true })
    .optional(),
  scopes: z.array(z.string()).optional(),
  granted_at: z.string().nullable().optional(),
  owning_user_id: z.string().optional(),
  authorization: z.object({
    status: z.string().optional(),
    connect_url: z.string().optional(),
    verification_code: z.string().optional(),
    authorization_url: z.string().optional(),
    state: z.string().optional(),
    expires_at: z.string().optional(),
  }).nullable().optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  update_mask: z.string().optional(),
  name: z.string().min(1).max(128).optional(),
  is_default: z.boolean().optional(),
  connection_parameters: z.record(z.string(), z.unknown()).optional(),
  network: z.object({
    vpc: z.object({
      vpc_uuid: z.string().optional(),
      destinations: z.array(z.object({
        host: z.string().optional(),
        port: z.number().int().optional(),
        allowed_ip_cidrs: z.array(z.string()).optional(),
      })).optional(),
    }).optional(),
  }).optional(),
  deletion_protected: z.boolean().optional(),
  api_key: z.string().max(4096).meta({ sensitive: true }).optional(),
  provider: z.string().optional(),
  user_id: z.string().regex(new RegExp("^[A-Za-z0-9._-]{1,64}$")).optional(),
  reusable_by_team: z.boolean().optional(),
  scopes: z.array(z.string()).optional(),
  credential: z.object({
    digitalocean_oauth: z.record(z.string(), z.unknown()).optional(),
    team_credential: z.object({
      credential_id: z.string().optional(),
    }).optional(),
    saved_oauth: z.object({
      source_connection_id: z.string().optional(),
    }).optional(),
    none: z.record(z.string(), z.unknown()).optional(),
  }).optional(),
  token: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for DigitalOcean action gateway connection. Registered at `@swamp/digitalocean/action-gateway-connection`. */
export const model = {
  type: "@swamp/digitalocean/action-gateway-connection",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.10.01.1",
      description: "Added: credential, network. Removed: id",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { id: _id, ...rest } = old;
        return rest;
      },
    },
    {
      toVersion: "2026.10.05.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.06.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.12.1",
      description:
        "Added: update_mask, deletion_protected, api_key, reusable_by_team",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.16.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.17.1",
      description: "Added: is_default",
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
      description: "Action Gateway Connection resource state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a action gateway connection",
      arguments: z.object({
        checkExists: z.boolean().describe(
          "If true, check whether a resource with this name already exists before creating and fail if it does (default: false)",
        ).optional(),
      }),
      execute: async (args: { checkExists?: boolean }, context: any) => {
        const g = context.globalArgs;
        const missing = ["provider", "user_id"].filter((k) =>
          g[k] === undefined
        );
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        if (args.checkExists) {
          const existing = await tryFindByField(
            "/v2/action-gateway/connections",
            "name",
            g.name?.toString() ?? "",
            g.token,
          );
          if (existing) {
            throw new Error(`Resource already exists with name: ${g.name}`);
          }
        }
        const body: Record<string, unknown> = {};
        if (g.provider !== undefined) body.provider = g.provider;
        if (g.user_id !== undefined) body.user_id = g.user_id;
        if (g.name !== undefined) body.name = g.name;
        if (g.reusable_by_team !== undefined) {
          body.reusable_by_team = g.reusable_by_team;
        }
        if (g.deletion_protected !== undefined) {
          body.deletion_protected = g.deletion_protected;
        }
        if (g.scopes !== undefined) body.scopes = g.scopes;
        if (g.connection_parameters !== undefined) {
          body.connection_parameters = g.connection_parameters;
        }
        if (g.credential !== undefined) body.credential = g.credential;
        if (g.api_key !== undefined) body.api_key = g.api_key;
        if (g.network !== undefined) body.network = g.network;
        const result = await createEnveloped(
          "/v2/action-gateway/connections",
          body,
          "connection",
          ["authorization"],
          g.token,
        ) as ResourceData;
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a action gateway connection",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe(
          "The ID of the action gateway connection",
        ),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const result = await read(
          "/v2/action-gateway/connections",
          args.id,
          undefined,
          context.globalArgs.token,
        ) as ResourceData;
        const instanceName = (result.name?.toString() ?? args.id.toString())
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update action gateway connection attributes",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) throw new Error("No data found - run create first");
        const existing = JSON.parse(new TextDecoder().decode(content));
        const storedId = existing.id;
        if (storedId === undefined || storedId === null) {
          throw new Error(
            "Stored state for " + instanceName +
              " has no id; run get with the resource ID first",
          );
        }
        const body: Record<string, unknown> = {};
        if (g.update_mask !== undefined) body.update_mask = g.update_mask;
        if (g.name !== undefined) body.name = g.name;
        if (g.is_default !== undefined) body.is_default = g.is_default;
        if (g.connection_parameters !== undefined) {
          body.connection_parameters = g.connection_parameters;
        }
        if (g.network !== undefined) body.network = g.network;
        if (g.deletion_protected !== undefined) {
          body.deletion_protected = g.deletion_protected;
        }
        if (g.api_key !== undefined) body.api_key = g.api_key;
        const result = await update(
          "/v2/action-gateway/connections",
          storedId,
          body,
          "PATCH",
          undefined,
          g.token,
        ) as ResourceData;
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete the action gateway connection",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe(
          "The ID of the action gateway connection",
        ),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const { existed } = await remove(
          "/v2/action-gateway/connections",
          args.id,
          undefined,
          context.globalArgs.token,
        );
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.id.toString()).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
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
      description: "Sync action gateway connection state from DigitalOcean",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No data found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const storedId = existing.id;
        if (storedId === undefined || storedId === null) {
          throw new Error(
            "Stored state for " + instanceName +
              " has no id; run get with the resource ID first",
          );
        }
        const result = await tryRead(
          "/v2/action-gateway/connections",
          storedId,
          undefined,
          g.token,
        ) as ResourceData | null;
        if (result) {
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        }
        const handle = await context.writeResource("state", instanceName, {
          id: storedId,
          status: "not_found",
          syncedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
