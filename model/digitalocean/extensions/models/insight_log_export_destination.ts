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

// Auto-generated extension model for @swamp/digitalocean/insight-log-export-destination
// Do not edit manually. Re-generate with: deno task generate:digitalocean

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a DigitalOcean insight log export destination.
 *
 * Wraps the `/v2/insights/log-export/destinations` API as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  create,
  read,
  remove,
  storeDeleted,
  tryFindByField,
  tryRead,
  update,
} from "./_lib/digitalocean.ts";

const GlobalArgsSchema = z.object({
  name: z.string().min(1).max(255).describe(
    "The destination's display name, unique within the team.",
  ),
  endpoint: z.string().min(1).max(2048).describe(
    "The HTTPS OTLP/HTTP base URL. The exporter appends `/v1/logs`, so the\nURL must not include it. The scheme must be `https`, the URL must not\ncarry a user name or password, and the host must not be localhost, a\ncluster-internal or DigitalOcean name, or a private, loopback,\nlink-local, or otherwise reserved IP address. Do not put credentials or\ntokens in the URL; it is stored and returned in plaintext. Use headers\ninstead.\n",
  ).optional(),
  enabled: z.boolean().describe("Whether logs are sent to this destination.")
    .optional(),
  headers: z.array(z.object({
    name: z.string().max(256),
    value: z.string().max(8192).optional(),
    secret: z.boolean().optional(),
    secret_configured: z.boolean().optional(),
  })).describe("The headers to send with each export request.").optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "DigitalOcean API token; overrides the DO_API_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
});

const ResourceSchema = z.object({
  uuid: z.string(),
  name: z.string().optional(),
  endpoint: z.string().optional(),
  headers: z.array(z.object({
    name: z.string().optional(),
    value: z.string().optional(),
    secret: z.boolean().optional(),
    secret_configured: z.boolean().optional(),
  })).optional(),
  enabled: z.boolean().optional(),
  status: z.object({
    delivery_status: z.string().optional(),
    regions: z.array(z.object({
      region: z.string().optional(),
      delivery_status: z.string().optional(),
      error: z.object({
        code: z.string().optional(),
        http_status: z.number().optional(),
        message: z.string().optional(),
      }).optional(),
      last_success_at: z.string().optional(),
      last_report_at: z.string().optional(),
    })).optional(),
  }).optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  endpoint: z.string().min(1).max(2048).optional(),
  enabled: z.boolean().optional(),
  headers: z.array(z.object({
    name: z.string().max(256),
    value: z.string().max(8192).optional(),
    secret: z.boolean().optional(),
    secret_configured: z.boolean().optional(),
  })).optional(),
  token: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for DigitalOcean insight log export destination. Registered at `@swamp/digitalocean/insight-log-export-destination`. */
export const model = {
  type: "@swamp/digitalocean/insight-log-export-destination",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "Insight Log Export Destination resource state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a insight log export destination",
      arguments: z.object({
        checkExists: z.boolean().describe(
          "If true, check whether a resource with this name already exists before creating and fail if it does (default: false)",
        ).optional(),
      }),
      execute: async (args: { checkExists?: boolean }, context: any) => {
        const g = context.globalArgs;
        const missing = ["endpoint", "name"].filter((k) => g[k] === undefined);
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
            "/v2/insights/log-export/destinations",
            "name",
            g.name?.toString() ?? "",
            g.token,
          );
          if (existing) {
            throw new Error(`Resource already exists with name: ${g.name}`);
          }
        }
        const body: Record<string, unknown> = {};
        if (g.name !== undefined) body.name = g.name;
        if (g.endpoint !== undefined) body.endpoint = g.endpoint;
        if (g.headers !== undefined) body.headers = g.headers;
        if (g.enabled !== undefined) body.enabled = g.enabled;
        const result = await create(
          "/v2/insights/log-export/destinations",
          body,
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
    get: {
      description: "Get a insight log export destination",
      arguments: z.object({
        uuid: z.string().describe(
          "The UUID of the insight log export destination",
        ),
      }),
      execute: async (args: { uuid: string }, context: any) => {
        const result = await read(
          "/v2/insights/log-export/destinations",
          args.uuid,
          undefined,
          context.globalArgs.token,
        ) as ResourceData;
        const instanceName = (result.name?.toString() ?? args.uuid.toString())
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
      description: "Update insight log export destination attributes",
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
        const storedId = existing.uuid ?? existing.id;
        if (storedId === undefined || storedId === null) {
          throw new Error(
            "Stored state for " + instanceName +
              " has no uuid; run get with the resource ID first",
          );
        }
        const body: Record<string, unknown> = {};
        if (g.name !== undefined) body.name = g.name;
        if (g.endpoint !== undefined) body.endpoint = g.endpoint;
        if (g.enabled !== undefined) body.enabled = g.enabled;
        if (g.headers !== undefined) body.headers = g.headers;
        const unset = ["enabled", "endpoint", "headers", "name"].filter((k) =>
          body[k] === undefined
        );
        if (unset.length > 0) {
          const live = await read(
            "/v2/insights/log-export/destinations",
            storedId,
            undefined,
            g.token,
          );
          for (const k of unset) {
            if (live[k] !== undefined && live[k] !== null) body[k] = live[k];
          }
        }
        const missingForUpdate = ["endpoint", "name"].filter((k) =>
          body[k] === undefined
        );
        if (missingForUpdate.length > 0) {
          throw new Error(
            "update requires global arguments: " + missingForUpdate.join(", "),
          );
        }
        const result = await update(
          "/v2/insights/log-export/destinations",
          storedId,
          body,
          "PUT",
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
      description: "Delete the insight log export destination",
      arguments: z.object({
        uuid: z.string().describe(
          "The UUID of the insight log export destination",
        ),
      }),
      execute: async (args: { uuid: string }, context: any) => {
        const { existed } = await remove(
          "/v2/insights/log-export/destinations",
          args.uuid,
          undefined,
          context.globalArgs.token,
        );
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.uuid.toString()).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(context, {
          id: args.uuid,
          idField: "uuid",
          nameField: "name",
          instanceName,
        }, {
          uuid: args.uuid,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
      },
    },
    sync: {
      description:
        "Sync insight log export destination state from DigitalOcean",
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
        const storedId = existing.uuid ?? existing.id;
        if (storedId === undefined || storedId === null) {
          throw new Error(
            "Stored state for " + instanceName +
              " has no uuid; run get with the resource ID first",
          );
        }
        const result = await tryRead(
          "/v2/insights/log-export/destinations",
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
          uuid: storedId,
          status: "not_found",
          syncedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
