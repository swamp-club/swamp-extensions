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

// Auto-generated extension model for @swamp/cloudflare/builds/workers
// Do not edit manually. Re-generate with: deno task generate:cloudflare

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Cloudflare Workers.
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

const GlobalArgsSchema = z.object({
  account_id: z.string().describe("Cloudflare account ID"),
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
  git_repository: z.object({
    branch: z.string().min(1).max(256),
    provider_account_id: z.string(),
    provider_account_name: z.string(),
    provider_type: z.enum(["github", "gitlab", "gitlab_internal", "origin"]),
    repo_id: z.string(),
    repo_name: z.string(),
    grant_id: z.string().min(1).optional(),
  }).optional(),
  previews_base_config: z.object({
    build_caching_enabled: z.boolean().optional(),
    build_command: z.string(),
    build_token_uuid: z.string(),
    deploy_command: z.string(),
    environment_variables: z.record(z.string(), z.unknown()).optional(),
    path_excludes: z.array(z.string()).optional(),
    path_includes: z.array(z.string()).optional(),
    root_directory: z.string().optional(),
  }).describe(
    "Build and deploy settings when creating a Worker build configuration",
  ).optional(),
  previews_enabled: z.boolean().describe(
    "Whether Previews are enabled for this Worker",
  ).optional(),
  production_settings: z.object({
    build_caching_enabled: z.boolean().optional(),
    build_command: z.string(),
    build_token_uuid: z.string(),
    deploy_command: z.string(),
    environment_variables: z.record(z.string(), z.unknown()).optional(),
    path_excludes: z.array(z.string()).optional(),
    path_includes: z.array(z.string()).optional(),
    root_directory: z.string().optional(),
  }).describe(
    "Build and deploy settings when creating a Worker build configuration",
  ).optional(),
  script_tag: z.string().describe(
    "System-generated tag of the Worker. This is not the Worker name.",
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
  git_repository: z.object({
    branch: z.string().optional(),
    grant_id: z.string().optional(),
    provider_account_id: z.string().optional(),
    provider_account_name: z.string().optional(),
    provider_type: z.string().optional(),
    repo_id: z.string().optional(),
    repo_name: z.string().optional(),
  }).optional(),
  previews_base_config: z.object({
    build_caching_enabled: z.boolean().optional(),
    build_command: z.string().optional(),
    build_token_uuid: z.string().optional(),
    deploy_command: z.string().optional(),
    environment_variables: z.record(z.string(), z.unknown()).optional(),
    path_excludes: z.array(z.string()).optional(),
    path_includes: z.array(z.string()).optional(),
    proposed_deploy_command: z.string().optional(),
    root_directory: z.string().optional(),
  }).optional(),
  previews_enabled: z.boolean().optional(),
  production_settings: z.object({
    build_caching_enabled: z.boolean().optional(),
    build_command: z.string().optional(),
    build_token_uuid: z.string().optional(),
    deploy_command: z.string().optional(),
    environment_variables: z.record(z.string(), z.unknown()).optional(),
    path_excludes: z.array(z.string()).optional(),
    path_includes: z.array(z.string()).optional(),
    proposed_deploy_command: z.string().optional(),
    root_directory: z.string().optional(),
  }).optional(),
  script_tag: z.string().optional(),
  id: z.string(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  account_id: z.string().optional(),
  name: z.string().optional(),
  git_repository: z.object({
    branch: z.string().min(1).max(256),
    provider_account_id: z.string(),
    provider_account_name: z.string(),
    provider_type: z.enum(["github", "gitlab", "gitlab_internal", "origin"]),
    repo_id: z.string(),
    repo_name: z.string(),
    grant_id: z.string().min(1).optional(),
  }).optional(),
  previews_base_config: z.object({
    build_caching_enabled: z.boolean().optional(),
    build_command: z.string(),
    build_token_uuid: z.string(),
    deploy_command: z.string(),
    environment_variables: z.record(z.string(), z.unknown()).optional(),
    path_excludes: z.array(z.string()).optional(),
    path_includes: z.array(z.string()).optional(),
    root_directory: z.string().optional(),
  }).optional(),
  previews_enabled: z.boolean().optional(),
  production_settings: z.object({
    build_caching_enabled: z.boolean().optional(),
    build_command: z.string(),
    build_token_uuid: z.string(),
    deploy_command: z.string(),
    environment_variables: z.record(z.string(), z.unknown()).optional(),
    path_excludes: z.array(z.string()).optional(),
    path_includes: z.array(z.string()).optional(),
    root_directory: z.string().optional(),
  }).optional(),
  script_tag: z.string().optional(),
  apiToken: z.string().meta({ sensitive: true }).optional(),
  apiKey: z.string().meta({ sensitive: true }).optional(),
  email: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for Cloudflare Workers. Registered at `@swamp/cloudflare/builds/workers`. */
export const model = {
  type: "@swamp/cloudflare/builds/workers",
  version: "2027.01.01.1",
  upgrades: [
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
      toVersion: "2026.09.04.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.11.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.22.1",
      description: "Added: previews_base_config, previews_enabled",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.29.1",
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
      description: "Workers resource state",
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
      description: "Create a Workers",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "git_repository",
          "previews_base_config",
          "previews_enabled",
          "production_settings",
          "script_tag",
        ].filter((k) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const endpoint = "/accounts/" + g.account_id + "/builds/workers";
        const body: Record<string, unknown> = {};
        if (g.git_repository !== undefined) {
          body.git_repository = g.git_repository;
        }
        if (g.previews_base_config !== undefined) {
          body.previews_base_config = g.previews_base_config;
        }
        if (g.previews_enabled !== undefined) {
          body.previews_enabled = g.previews_enabled;
        }
        if (g.production_settings !== undefined) {
          body.production_settings = g.production_settings;
        }
        if (g.script_tag !== undefined) body.script_tag = g.script_tag;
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
      description: "Get a Workers",
      arguments: z.object({ id: z.string().describe("The ID of the Workers") }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/builds/workers";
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
        "Look up an existing Workers by matching global argument values and import it into state",
      arguments: z.object({
        allowMissing: z.boolean().optional().describe(
          "Succeed and record found: false in lookupResult when nothing matches, instead of failing",
        ),
      }),
      execute: async (args: { allowMissing?: boolean }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/builds/workers";
        const filters: [string, string][] = [];
        if (g.previews_enabled !== undefined) {
          filters.push(["previews_enabled", String(g.previews_enabled)]);
        }
        if (g.script_tag !== undefined) {
          filters.push(["script_tag", String(g.script_tag)]);
        }
        if (filters.length === 0) {
          throw new Error(
            "At least one global argument must be set to filter by",
          );
        }
        const items = await listAll(endpoint, "none", undefined, {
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
          throw new Error(`No workers found matching filters: ${filterDesc}`);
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
      description: "Import an existing Workers by ID into state for management",
      arguments: z.object({
        id: z.string().describe("The ID of the Workers to import"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/builds/workers";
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
      description: "Update Workers attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Workers by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/builds/workers";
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
        if (g.git_repository !== undefined) {
          body.git_repository = g.git_repository;
        }
        if (g.previews_base_config !== undefined) {
          body.previews_base_config = g.previews_base_config;
        }
        if (g.previews_enabled !== undefined) {
          body.previews_enabled = g.previews_enabled;
        }
        if (g.production_settings !== undefined) {
          body.production_settings = g.production_settings;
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
      description: "Delete the Workers",
      arguments: z.object({ id: z.string().describe("The ID of the Workers") }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/builds/workers";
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
      description: "Sync Workers state from Cloudflare",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Workers by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/builds/workers";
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
