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

// Auto-generated extension model for @swamp/vercel/ai-gateway/virtual-model-configs
// Do not edit manually. Re-generate with: deno task generate:vercel

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Vercel Virtual Model Configs.
 *
 * Wraps the Vercel API as a swamp model so create, get, lookup,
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
} from "./_lib/vercel.ts";

const GlobalArgsSchema = z.object({
  teamId: z.string().optional().describe("Vercel team ID"),
  slug: z.string().optional().describe(
    "Vercel team slug (alternative to teamId)",
  ),
  displayName: z.string().describe("The name shown in the UI.").optional(),
  description: z.string().optional(),
  status: z.string().describe(
    "The lifecycle status: `draft`, `active`, or `archived`. Any value other than `active` stops it serving requests. Defaults to `active`.",
  ).optional(),
  modelSlug: z.string().describe(
    "The model that the virtual model resolves to: a catalog model such as `openai/gpt-4o-mini`, or one of your team's private models as `private/<slug>`. Required on create.",
  ).optional(),
  models: z.array(z.string()).describe(
    "The ordered fallback models, optionally led by one conditional `{ model, when }` entry.",
  ).optional(),
  providerOrder: z.array(z.string()).describe("The providers to try, in order.")
    .optional(),
  providerOnly: z.array(z.string()).describe(
    "Restrict routing to these providers.",
  ).optional(),
  observabilityTags: z.array(z.string()).describe(
    "Observability tags attached to requests through this virtual model.",
  ).optional(),
  deleted: z.boolean().describe(
    "Set to `false` to restore a deleted virtual model.",
  ).optional(),
  providerOptions: z.record(z.string(), z.unknown()).describe(
    "Provider-specific options, keyed by provider slug. The slug of one of your team's private providers is also valid.",
  ).optional(),
  byokCredentialIds: z.array(z.string()).describe(
    "The BYOK credentials that this virtual model can use.",
  ).optional(),
  inferenceRegion: z.object({
    scope: z.enum(["zone", "global"]).optional(),
    geoRegion: z.string().optional(),
    providers: z.record(z.string(), z.unknown()).optional(),
  }).describe("The region that requests are pinned to.").optional(),
  sort: z.enum([
    "@default",
    "cost",
    "ttft",
    "tps",
    "price",
    "latency",
    "throughput",
  ]).describe(
    "Rank eligible providers by an attribute. `@default` ignores the value from the inference request.",
  ).optional(),
  has: z.array(
    z.enum([
      "implicit-caching",
      "reasoning",
      "structured-output",
      "tool-use",
      "vision",
    ]),
  ).describe("Limit providers to those with these features.").optional(),
  caching: z.enum(["@default", "auto"]).describe(
    "Use caching if available. `@default` ignores the value from the inference request.",
  ).optional(),
  serviceTier: z.enum(["@default", "flex", "priority", "fast"]).describe(
    "The service tier for providers that support it. `@default` ignores the value from the inference request.",
  ).optional(),
  providerTimeouts: z.enum(["@default"]).optional(),
  zeroDataRetention: z.boolean().describe(
    "Only use providers with zero data retention.",
  ).optional(),
  hipaaCompliant: z.boolean().describe("Only use HIPAA-compliant providers.")
    .optional(),
  disallowPromptTraining: z.boolean().describe(
    "Only use providers that do not train on prompts.",
  ).optional(),
  speed: z.enum(["fast"]).describe(
    "Only use the fastest providers, with short timeouts.",
  ).optional(),
  allowFallbackFromFast: z.boolean().describe(
    "Allow fallback from fast to standard providers on failure.",
  ).optional(),
  virtualModelSlug: z.string().regex(new RegExp("^[a-zA-Z0-9_.-]+$")).describe(
    "The slug of the virtual model. Requests name it as `vmc/<slug>`. `list` is reserved.",
  ).optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "Vercel API token; overrides the VERCEL_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
});

const ResourceSchema = z.object({
  allowFallbackFromFast: z.boolean().nullable().optional(),
  autoRouterDefaultVersion: z.number().nullable().optional(),
  baseUrl: z.string().nullable().optional(),
  byokCredentialIds: z.array(z.string()).nullable().optional(),
  caching: z.string().nullable().optional(),
  createdAt: z.number().nullable().optional(),
  createdBy: z.string().nullable().optional(),
  deleted: z.boolean().nullable().optional(),
  description: z.string().nullable().optional(),
  disallowPromptTraining: z.boolean().nullable().optional(),
  displayName: z.string().nullable().optional(),
  has: z.array(z.string()).nullable().optional(),
  hipaaCompliant: z.boolean().nullable().optional(),
  inferenceRegion: z.object({
    geoRegion: z.string().optional(),
    providerRegion: z.string().optional(),
    providers: z.record(z.string(), z.unknown()).optional(),
    scope: z.string().optional(),
  }).nullable().optional(),
  instanceId: z.string().nullable().optional(),
  kind: z.string().nullable().optional(),
  models: z.array(z.string()).nullable().optional(),
  modelSlug: z.string().nullable().optional(),
  observabilityTags: z.array(z.string()).nullable().optional(),
  ownerId: z.string().nullable().optional(),
  providerOnly: z.array(z.string()).nullable().optional(),
  providerOptions: z.record(z.string(), z.unknown()).nullable().optional(),
  providerOrder: z.array(z.string()).nullable().optional(),
  providerTimeouts: z.object({
    byok: z.record(z.string(), z.unknown()).optional(),
  }).nullable().optional(),
  selector: z.string().nullable().optional(),
  selectorOptions: z.object({
    cost: z.record(z.string(), z.unknown()).optional(),
    intelligence: z.record(z.string(), z.unknown()).optional(),
    tps: z.record(z.string(), z.unknown()).optional(),
    ttft: z.record(z.string(), z.unknown()).optional(),
  }).nullable().optional(),
  serviceTier: z.string().nullable().optional(),
  sort: z.string().nullable().optional(),
  speed: z.string().nullable().optional(),
  status: z.string().nullable().optional(),
  updatedAt: z.number().nullable().optional(),
  updatedBy: z.string().nullable().optional(),
  virtualModelSlug: z.string().nullable().optional(),
  visibility: z.string().nullable().optional(),
  zeroDataRetention: z.boolean().nullable().optional(),
  id: z.string(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  teamId: z.string().optional(),
  slug: z.string().optional(),
  displayName: z.string().optional(),
  description: z.string().optional(),
  status: z.string().optional(),
  modelSlug: z.string().optional(),
  models: z.array(z.string()).optional(),
  providerOrder: z.array(z.string()).optional(),
  providerOnly: z.array(z.string()).optional(),
  observabilityTags: z.array(z.string()).optional(),
  deleted: z.boolean().optional(),
  providerOptions: z.record(z.string(), z.unknown()).optional(),
  byokCredentialIds: z.array(z.string()).optional(),
  inferenceRegion: z.object({
    scope: z.enum(["zone", "global"]).optional(),
    geoRegion: z.string().optional(),
    providers: z.record(z.string(), z.unknown()).optional(),
  }).optional(),
  sort: z.enum([
    "@default",
    "cost",
    "ttft",
    "tps",
    "price",
    "latency",
    "throughput",
  ]).optional(),
  has: z.array(
    z.enum([
      "implicit-caching",
      "reasoning",
      "structured-output",
      "tool-use",
      "vision",
    ]),
  ).optional(),
  caching: z.enum(["@default", "auto"]).optional(),
  serviceTier: z.enum(["@default", "flex", "priority", "fast"]).optional(),
  providerTimeouts: z.enum(["@default"]).optional(),
  zeroDataRetention: z.boolean().optional(),
  hipaaCompliant: z.boolean().optional(),
  disallowPromptTraining: z.boolean().optional(),
  speed: z.enum(["fast"]).optional(),
  allowFallbackFromFast: z.boolean().optional(),
  virtualModelSlug: z.string().regex(new RegExp("^[a-zA-Z0-9_.-]+$"))
    .optional(),
  token: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for Vercel Virtual Model Configs. Registered at `@swamp/vercel/ai-gateway/virtual-model-configs`. */
export const model = {
  type: "@swamp/vercel/ai-gateway/virtual-model-configs",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.11.25.1",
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
      description: "Virtual Model Configs resource state",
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
      description: "Create a Virtual Model Configs",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["virtualModelSlug"].filter((k) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const endpoint = "/ai-gateway/virtual-model-configs";
        const body: Record<string, unknown> = {};
        if (g.virtualModelSlug !== undefined) {
          body.virtualModelSlug = g.virtualModelSlug;
        }
        if (g.displayName !== undefined) body.displayName = g.displayName;
        if (g.description !== undefined) body.description = g.description;
        if (g.status !== undefined) body.status = g.status;
        if (g.modelSlug !== undefined) body.modelSlug = g.modelSlug;
        if (g.models !== undefined) body.models = g.models;
        if (g.providerOrder !== undefined) body.providerOrder = g.providerOrder;
        if (g.providerOnly !== undefined) body.providerOnly = g.providerOnly;
        if (g.observabilityTags !== undefined) {
          body.observabilityTags = g.observabilityTags;
        }
        if (g.providerOptions !== undefined) {
          body.providerOptions = g.providerOptions;
        }
        if (g.byokCredentialIds !== undefined) {
          body.byokCredentialIds = g.byokCredentialIds;
        }
        if (g.inferenceRegion !== undefined) {
          body.inferenceRegion = g.inferenceRegion;
        }
        if (g.sort !== undefined) body.sort = g.sort;
        if (g.has !== undefined) body.has = g.has;
        if (g.caching !== undefined) body.caching = g.caching;
        if (g.serviceTier !== undefined) body.serviceTier = g.serviceTier;
        if (g.providerTimeouts !== undefined) {
          body.providerTimeouts = g.providerTimeouts;
        }
        if (g.zeroDataRetention !== undefined) {
          body.zeroDataRetention = g.zeroDataRetention;
        }
        if (g.hipaaCompliant !== undefined) {
          body.hipaaCompliant = g.hipaaCompliant;
        }
        if (g.disallowPromptTraining !== undefined) {
          body.disallowPromptTraining = g.disallowPromptTraining;
        }
        if (g.speed !== undefined) body.speed = g.speed;
        if (g.allowFallbackFromFast !== undefined) {
          body.allowFallbackFromFast = g.allowFallbackFromFast;
        }
        const raw = await create(endpoint, body, { token: g.token }, {
          teamId: g.teamId,
          slug: g.slug,
        });
        const result = raw as ResourceData;
        const instanceName = (g.description?.toString() ?? "current").replace(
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
      description: "Get a Virtual Model Configs",
      arguments: z.object({
        id: z.string().describe("The ID of the Virtual Model Configs"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/ai-gateway/virtual-model-configs";
        const result = await read(endpoint, args.id, { token: g.token }, {
          teamId: g.teamId,
          slug: g.slug,
        }) as ResourceData;
        const instanceName = (g.description?.toString() ?? args.id).replace(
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
        "Look up an existing Virtual Model Configs by matching global argument values and import it into state",
      arguments: z.object({
        allowMissing: z.boolean().optional().describe(
          "Succeed and record found: false in lookupResult when nothing matches, instead of failing",
        ),
      }),
      execute: async (args: { allowMissing?: boolean }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/ai-gateway/virtual-model-configs";
        const filters: [string, string][] = [];
        if (g.displayName !== undefined) {
          filters.push(["displayName", String(g.displayName)]);
        }
        if (g.description !== undefined) {
          filters.push(["description", String(g.description)]);
        }
        if (g.status !== undefined) filters.push(["status", String(g.status)]);
        if (g.modelSlug !== undefined) {
          filters.push(["modelSlug", String(g.modelSlug)]);
        }
        if (g.deleted !== undefined) {
          filters.push(["deleted", String(g.deleted)]);
        }
        if (g.sort !== undefined) filters.push(["sort", String(g.sort)]);
        if (g.caching !== undefined) {
          filters.push(["caching", String(g.caching)]);
        }
        if (g.serviceTier !== undefined) {
          filters.push(["serviceTier", String(g.serviceTier)]);
        }
        if (g.providerTimeouts !== undefined) {
          filters.push(["providerTimeouts", String(g.providerTimeouts)]);
        }
        if (g.zeroDataRetention !== undefined) {
          filters.push(["zeroDataRetention", String(g.zeroDataRetention)]);
        }
        if (g.hipaaCompliant !== undefined) {
          filters.push(["hipaaCompliant", String(g.hipaaCompliant)]);
        }
        if (g.disallowPromptTraining !== undefined) {
          filters.push([
            "disallowPromptTraining",
            String(g.disallowPromptTraining),
          ]);
        }
        if (g.speed !== undefined) filters.push(["speed", String(g.speed)]);
        if (g.allowFallbackFromFast !== undefined) {
          filters.push([
            "allowFallbackFromFast",
            String(g.allowFallbackFromFast),
          ]);
        }
        if (g.virtualModelSlug !== undefined) {
          filters.push(["virtualModelSlug", String(g.virtualModelSlug)]);
        }
        if (g.autoRouterDefaultVersion !== undefined) {
          filters.push([
            "autoRouterDefaultVersion",
            String(g.autoRouterDefaultVersion),
          ]);
        }
        if (g.baseUrl !== undefined) {
          filters.push(["baseUrl", String(g.baseUrl)]);
        }
        if (g.createdAt !== undefined) {
          filters.push(["createdAt", String(g.createdAt)]);
        }
        if (g.createdBy !== undefined) {
          filters.push(["createdBy", String(g.createdBy)]);
        }
        if (g.instanceId !== undefined) {
          filters.push(["instanceId", String(g.instanceId)]);
        }
        if (g.kind !== undefined) filters.push(["kind", String(g.kind)]);
        if (g.ownerId !== undefined) {
          filters.push(["ownerId", String(g.ownerId)]);
        }
        if (g.selector !== undefined) {
          filters.push(["selector", String(g.selector)]);
        }
        if (g.updatedAt !== undefined) {
          filters.push(["updatedAt", String(g.updatedAt)]);
        }
        if (g.updatedBy !== undefined) {
          filters.push(["updatedBy", String(g.updatedBy)]);
        }
        if (g.visibility !== undefined) {
          filters.push(["visibility", String(g.visibility)]);
        }
        if (filters.length === 0) {
          throw new Error(
            "At least one global argument must be set to filter by",
          );
        }
        const items = await listAll(
          endpoint,
          "cursor",
          { token: g.token },
          { teamId: g.teamId, slug: g.slug },
          undefined,
          "next",
        );
        const matches = items.filter((item) => {
          for (const [key, val] of filters) {
            if (String((item as Record<string, unknown>)[key]) !== val) {
              return false;
            }
          }
          return true;
        });
        const resultName = `lookup-${
          (g.description?.toString() ?? "current").replace(/[\/\\]/g, "_")
            .replace(/\.\./g, "_").replace(/\0/g, "")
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
          throw new Error(
            `No virtual model configs found matching filters: ${filterDesc}`,
          );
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
          (g.description?.toString() ?? result.id?.toString() ?? "current")
            .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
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
      description:
        "Import an existing Virtual Model Configs by ID into state for management",
      arguments: z.object({
        id: z.string().describe(
          "The ID of the Virtual Model Configs to import",
        ),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/ai-gateway/virtual-model-configs";
        const result = await read(endpoint, args.id, { token: g.token }, {
          teamId: g.teamId,
          slug: g.slug,
        }) as ResourceData;
        const instanceName =
          (result.description?.toString() ?? g.description?.toString() ??
            args.id).replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(
              /\0/g,
              "",
            );
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update Virtual Model Configs attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Virtual Model Configs by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/ai-gateway/virtual-model-configs";
        const instanceName =
          (g.description?.toString() ?? args.identifier ?? "current").replace(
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
        if (g.displayName !== undefined) body.displayName = g.displayName;
        if (
          g.description !== undefined && g.description !== existing.description
        ) body.description = g.description;
        if (g.status !== undefined) body.status = g.status;
        if (g.modelSlug !== undefined) body.modelSlug = g.modelSlug;
        if (g.models !== undefined) body.models = g.models;
        if (g.providerOrder !== undefined) body.providerOrder = g.providerOrder;
        if (g.providerOnly !== undefined) body.providerOnly = g.providerOnly;
        if (g.observabilityTags !== undefined) {
          body.observabilityTags = g.observabilityTags;
        }
        if (g.deleted !== undefined) body.deleted = g.deleted;
        if (g.providerOptions !== undefined) {
          body.providerOptions = g.providerOptions;
        }
        if (g.byokCredentialIds !== undefined) {
          body.byokCredentialIds = g.byokCredentialIds;
        }
        if (g.inferenceRegion !== undefined) {
          body.inferenceRegion = g.inferenceRegion;
        }
        if (g.sort !== undefined) body.sort = g.sort;
        if (g.has !== undefined) body.has = g.has;
        if (g.caching !== undefined) body.caching = g.caching;
        if (g.serviceTier !== undefined) body.serviceTier = g.serviceTier;
        if (g.providerTimeouts !== undefined) {
          body.providerTimeouts = g.providerTimeouts;
        }
        if (g.zeroDataRetention !== undefined) {
          body.zeroDataRetention = g.zeroDataRetention;
        }
        if (g.hipaaCompliant !== undefined) {
          body.hipaaCompliant = g.hipaaCompliant;
        }
        if (g.disallowPromptTraining !== undefined) {
          body.disallowPromptTraining = g.disallowPromptTraining;
        }
        if (g.speed !== undefined) body.speed = g.speed;
        if (g.allowFallbackFromFast !== undefined) {
          body.allowFallbackFromFast = g.allowFallbackFromFast;
        }
        if (Object.keys(body).length === 0) {
          const handle = await context.writeResource(
            "state",
            instanceName,
            existing,
          );
          return { dataHandles: [handle] };
        }
        const result = await update(endpoint, existing.id, body, "PATCH", {
          token: g.token,
        }, { teamId: g.teamId, slug: g.slug }) as ResourceData;
        if (
          result && typeof result === "object" &&
          (result as Record<string, unknown>).description === undefined
        ) {
          (result as Record<string, unknown>).description = body.description ??
            existing.description;
        }
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete the Virtual Model Configs",
      arguments: z.object({
        id: z.string().describe("The ID of the Virtual Model Configs"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/ai-gateway/virtual-model-configs";
        const { existed } = await remove(
          endpoint,
          args.id,
          { token: g.token },
          { teamId: g.teamId, slug: g.slug },
        );
        const instanceName =
          (context.globalArgs.description?.toString() ?? args.id).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(context, {
          id: args.id,
          idField: "id",
          nameField: "description",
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
      description: "Sync Virtual Model Configs state from Vercel",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Virtual Model Configs by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/ai-gateway/virtual-model-configs";
        const instanceName =
          (g.description?.toString() ?? args.identifier ?? "current").replace(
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
        const result = await tryRead(
          endpoint,
          existing.id,
          { token: g.token },
          { teamId: g.teamId, slug: g.slug },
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
          id: existing.id,
          status: "not_found",
          syncedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
