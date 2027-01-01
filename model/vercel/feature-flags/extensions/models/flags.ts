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

// Auto-generated extension model for @swamp/vercel/feature-flags/flags
// Do not edit manually. Re-generate with: deno task generate:vercel

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Vercel Flags.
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
  projectIdOrName: z.string().describe("The project id or name"),
  createdBy: z.string().describe("The user who created this patch").optional(),
  message: z.string().describe("Additional message for this version")
    .optional(),
  variants: z.array(z.object({
    id: z.string(),
    label: z.string().optional(),
    description: z.string().optional(),
    value: z.string(),
  })).describe("The variants of the flag").optional(),
  environments: z.object({
    production: z.object({
      active: z.boolean(),
      reuse: z.object({
        active: z.boolean(),
        environment: z.string(),
      }).optional(),
      targets: z.record(z.string(), z.unknown()).optional(),
      pausedOutcome: z.object({
        type: z.string(),
        variantId: z.string(),
      }),
      rules: z.array(z.object({
        id: z.string(),
        conditions: z.array(z.object({
          lhs: z.object({
            type: z.string(),
          }),
          cmp: z.enum([
            "eq",
            "!eq",
            "oneOf",
            "!oneOf",
            "containsAllOf",
            "containsAnyOf",
            "containsNoneOf",
            "startsWith",
            "!startsWith",
            "endsWith",
            "!endsWith",
            "contains",
            "!contains",
            "ex",
            "!ex",
            "gt",
            "gte",
            "lt",
            "lte",
            "regex",
            "!regex",
            "before",
            "after",
          ]),
          rhs: z.object({
            type: z.enum(["list/inline", "list"]),
            items: z.array(z.object({
              label: z.string().optional(),
              note: z.string().optional(),
              value: z.number(),
            })),
          }).optional(),
          cmpOptions: z.object({
            ignoreCase: z.boolean().optional(),
          }).optional(),
        })),
        outcome: z.object({
          type: z.string(),
          variantId: z.string(),
        }),
      })),
      fallthrough: z.object({
        type: z.string(),
        variantId: z.string(),
      }),
      revision: z.number().optional(),
    }),
    preview: z.object({
      active: z.boolean(),
      reuse: z.object({
        active: z.boolean(),
        environment: z.string(),
      }).optional(),
      targets: z.record(z.string(), z.unknown()).optional(),
      pausedOutcome: z.object({
        type: z.string(),
        variantId: z.string(),
      }),
      rules: z.array(z.object({
        id: z.string(),
        conditions: z.array(z.object({
          lhs: z.object({
            type: z.string(),
          }),
          cmp: z.enum([
            "eq",
            "!eq",
            "oneOf",
            "!oneOf",
            "containsAllOf",
            "containsAnyOf",
            "containsNoneOf",
            "startsWith",
            "!startsWith",
            "endsWith",
            "!endsWith",
            "contains",
            "!contains",
            "ex",
            "!ex",
            "gt",
            "gte",
            "lt",
            "lte",
            "regex",
            "!regex",
            "before",
            "after",
          ]),
          rhs: z.object({
            type: z.enum(["list/inline", "list"]),
            items: z.array(z.object({
              label: z.string().optional(),
              note: z.string().optional(),
              value: z.number(),
            })),
          }).optional(),
          cmpOptions: z.object({
            ignoreCase: z.boolean().optional(),
          }).optional(),
        })),
        outcome: z.object({
          type: z.string(),
          variantId: z.string(),
        }),
      })),
      fallthrough: z.object({
        type: z.string(),
        variantId: z.string(),
      }),
      revision: z.number().optional(),
    }),
    development: z.object({
      active: z.boolean(),
      reuse: z.object({
        active: z.boolean(),
        environment: z.string(),
      }).optional(),
      targets: z.record(z.string(), z.unknown()).optional(),
      pausedOutcome: z.object({
        type: z.string(),
        variantId: z.string(),
      }),
      rules: z.array(z.object({
        id: z.string(),
        conditions: z.array(z.object({
          lhs: z.object({
            type: z.string(),
          }),
          cmp: z.enum([
            "eq",
            "!eq",
            "oneOf",
            "!oneOf",
            "containsAllOf",
            "containsAnyOf",
            "containsNoneOf",
            "startsWith",
            "!startsWith",
            "endsWith",
            "!endsWith",
            "contains",
            "!contains",
            "ex",
            "!ex",
            "gt",
            "gte",
            "lt",
            "lte",
            "regex",
            "!regex",
            "before",
            "after",
          ]),
          rhs: z.object({
            type: z.enum(["list/inline", "list"]),
            items: z.array(z.object({
              label: z.string().optional(),
              note: z.string().optional(),
              value: z.number(),
            })),
          }).optional(),
          cmpOptions: z.object({
            ignoreCase: z.boolean().optional(),
          }).optional(),
        })),
        outcome: z.object({
          type: z.string(),
          variantId: z.string(),
        }),
      })),
      fallthrough: z.object({
        type: z.string(),
        variantId: z.string(),
      }),
      revision: z.number().optional(),
    }),
  }).optional(),
  seed: z.number().min(0).max(2147483647).describe(
    "A random seed to prevent split points in different flags from having the same targets",
  ).optional(),
  description: z.string().describe("A description of the flag").optional(),
  state: z.enum(["active", "archived"]).optional(),
  maintainerIds: z.array(z.string().max(24)).describe(
    "The user ids of the maintainers of the flag",
  ).optional(),
  permanent: z.boolean().describe(
    "Whether this flag is marked as permanent, indicating it should not be removed",
  ).optional(),
  tags: z.array(z.string().max(64)).describe("Tags for categorizing the flag")
    .optional(),
  resourceSlug: z.string().regex(new RegExp("^[a-zA-Z0-9_-]{1,512}$")).describe(
    "A unique (per project) key for the flag, composed of letters, numbers, dashes, and underscores",
  ).optional(),
  kind: z.enum(["boolean", "string", "number", "json"]).describe(
    "The kind of flag",
  ).optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "Vercel API token; overrides the VERCEL_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
});

const ResourceSchema = z.object({
  createdAt: z.number().nullable().optional(),
  createdBy: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  environments: z.record(z.string(), z.unknown()).nullable().optional(),
  id: z.string(),
  kind: z.string().nullable().optional(),
  maintainerIds: z.array(z.string()).nullable().optional(),
  ownerId: z.string().nullable().optional(),
  permanent: z.boolean().nullable().optional(),
  projectId: z.string().nullable().optional(),
  revision: z.number().nullable().optional(),
  seed: z.number().nullable().optional(),
  seenInProduction: z.boolean().nullable().optional(),
  slug: z.string().nullable().optional(),
  state: z.string().nullable().optional(),
  tags: z.array(z.string()).nullable().optional(),
  typeName: z.string().nullable().optional(),
  updatedAt: z.number().nullable().optional(),
  updatedBy: z.string().nullable().optional(),
  variants: z.array(z.object({
    description: z.string().optional(),
    id: z.string().optional(),
    label: z.string().optional(),
    value: z.string().optional(),
  })).nullable().optional(),
  metadata: z.object({
    creator: z.object({
      id: z.string().optional(),
      name: z.string().optional(),
    }).optional(),
  }).nullable().optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  teamId: z.string().optional(),
  slug: z.string().optional(),
  projectIdOrName: z.string().optional(),
  createdBy: z.string().optional(),
  message: z.string().optional(),
  variants: z.array(z.object({
    id: z.string(),
    label: z.string().optional(),
    description: z.string().optional(),
    value: z.string(),
  })).optional(),
  environments: z.object({
    production: z.object({
      active: z.boolean(),
      reuse: z.object({
        active: z.boolean(),
        environment: z.string(),
      }).optional(),
      targets: z.record(z.string(), z.unknown()).optional(),
      pausedOutcome: z.object({
        type: z.string(),
        variantId: z.string(),
      }),
      rules: z.array(z.object({
        id: z.string(),
        conditions: z.array(z.object({
          lhs: z.object({
            type: z.string(),
          }),
          cmp: z.enum([
            "eq",
            "!eq",
            "oneOf",
            "!oneOf",
            "containsAllOf",
            "containsAnyOf",
            "containsNoneOf",
            "startsWith",
            "!startsWith",
            "endsWith",
            "!endsWith",
            "contains",
            "!contains",
            "ex",
            "!ex",
            "gt",
            "gte",
            "lt",
            "lte",
            "regex",
            "!regex",
            "before",
            "after",
          ]),
          rhs: z.object({
            type: z.enum(["list/inline", "list"]),
            items: z.array(z.object({
              label: z.string().optional(),
              note: z.string().optional(),
              value: z.number(),
            })),
          }).optional(),
          cmpOptions: z.object({
            ignoreCase: z.boolean().optional(),
          }).optional(),
        })),
        outcome: z.object({
          type: z.string(),
          variantId: z.string(),
        }),
      })),
      fallthrough: z.object({
        type: z.string(),
        variantId: z.string(),
      }),
      revision: z.number().optional(),
    }),
    preview: z.object({
      active: z.boolean(),
      reuse: z.object({
        active: z.boolean(),
        environment: z.string(),
      }).optional(),
      targets: z.record(z.string(), z.unknown()).optional(),
      pausedOutcome: z.object({
        type: z.string(),
        variantId: z.string(),
      }),
      rules: z.array(z.object({
        id: z.string(),
        conditions: z.array(z.object({
          lhs: z.object({
            type: z.string(),
          }),
          cmp: z.enum([
            "eq",
            "!eq",
            "oneOf",
            "!oneOf",
            "containsAllOf",
            "containsAnyOf",
            "containsNoneOf",
            "startsWith",
            "!startsWith",
            "endsWith",
            "!endsWith",
            "contains",
            "!contains",
            "ex",
            "!ex",
            "gt",
            "gte",
            "lt",
            "lte",
            "regex",
            "!regex",
            "before",
            "after",
          ]),
          rhs: z.object({
            type: z.enum(["list/inline", "list"]),
            items: z.array(z.object({
              label: z.string().optional(),
              note: z.string().optional(),
              value: z.number(),
            })),
          }).optional(),
          cmpOptions: z.object({
            ignoreCase: z.boolean().optional(),
          }).optional(),
        })),
        outcome: z.object({
          type: z.string(),
          variantId: z.string(),
        }),
      })),
      fallthrough: z.object({
        type: z.string(),
        variantId: z.string(),
      }),
      revision: z.number().optional(),
    }),
    development: z.object({
      active: z.boolean(),
      reuse: z.object({
        active: z.boolean(),
        environment: z.string(),
      }).optional(),
      targets: z.record(z.string(), z.unknown()).optional(),
      pausedOutcome: z.object({
        type: z.string(),
        variantId: z.string(),
      }),
      rules: z.array(z.object({
        id: z.string(),
        conditions: z.array(z.object({
          lhs: z.object({
            type: z.string(),
          }),
          cmp: z.enum([
            "eq",
            "!eq",
            "oneOf",
            "!oneOf",
            "containsAllOf",
            "containsAnyOf",
            "containsNoneOf",
            "startsWith",
            "!startsWith",
            "endsWith",
            "!endsWith",
            "contains",
            "!contains",
            "ex",
            "!ex",
            "gt",
            "gte",
            "lt",
            "lte",
            "regex",
            "!regex",
            "before",
            "after",
          ]),
          rhs: z.object({
            type: z.enum(["list/inline", "list"]),
            items: z.array(z.object({
              label: z.string().optional(),
              note: z.string().optional(),
              value: z.number(),
            })),
          }).optional(),
          cmpOptions: z.object({
            ignoreCase: z.boolean().optional(),
          }).optional(),
        })),
        outcome: z.object({
          type: z.string(),
          variantId: z.string(),
        }),
      })),
      fallthrough: z.object({
        type: z.string(),
        variantId: z.string(),
      }),
      revision: z.number().optional(),
    }),
  }).optional(),
  seed: z.number().min(0).max(2147483647).optional(),
  description: z.string().optional(),
  state: z.enum(["active", "archived"]).optional(),
  maintainerIds: z.array(z.string().max(24)).optional(),
  permanent: z.boolean().optional(),
  tags: z.array(z.string().max(64)).optional(),
  resourceSlug: z.string().regex(new RegExp("^[a-zA-Z0-9_-]{1,512}$"))
    .optional(),
  kind: z.enum(["boolean", "string", "number", "json"]).optional(),
  token: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for Vercel Flags. Registered at `@swamp/vercel/feature-flags/flags`. */
export const model = {
  type: "@swamp/vercel/feature-flags/flags",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.08.02.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.02.3",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.02.4",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.02.5",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.03.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.03.3",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.03.4",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.19.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.16.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.01.1",
      description: "Added: resourceSlug",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.02.1",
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
      toVersion: "2026.10.17.1",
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
      description: "Flags resource state",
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
      description: "Create a Flags",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["environments", "kind", "resourceSlug"].filter((k) =>
          g[k] === undefined
        );
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const endpoint = "/v1/projects/" +
          encodeURIComponent(g.projectIdOrName) + "/feature-flags/flags";
        const body: Record<string, unknown> = {};
        if (g.environments !== undefined) body.environments = g.environments;
        if (g.resourceSlug !== undefined) body.slug = g.resourceSlug;
        if (g.kind !== undefined) body.kind = g.kind;
        if (g.variants !== undefined) body.variants = g.variants;
        if (g.seed !== undefined) body.seed = g.seed;
        if (g.description !== undefined) body.description = g.description;
        if (g.state !== undefined) body.state = g.state;
        if (g.maintainerIds !== undefined) body.maintainerIds = g.maintainerIds;
        if (g.permanent !== undefined) body.permanent = g.permanent;
        if (g.tags !== undefined) body.tags = g.tags;
        const raw = await create(endpoint, body, { token: g.token }, {
          teamId: g.teamId,
          slug: g.slug,
        }, "PUT");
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
      description: "Get a Flags",
      arguments: z.object({ id: z.string().describe("The ID of the Flags") }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/v1/projects/" +
          encodeURIComponent(g.projectIdOrName) + "/feature-flags/flags";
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
        "Look up an existing Flags by matching global argument values and import it into state",
      arguments: z.object({
        allowMissing: z.boolean().optional().describe(
          "Succeed and record found: false in lookupResult when nothing matches, instead of failing",
        ),
      }),
      execute: async (args: { allowMissing?: boolean }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/v1/projects/" +
          encodeURIComponent(g.projectIdOrName) + "/feature-flags/flags";
        const filters: [string, string][] = [];
        if (g.createdBy !== undefined) {
          filters.push(["createdBy", String(g.createdBy)]);
        }
        if (g.seed !== undefined) filters.push(["seed", String(g.seed)]);
        if (g.description !== undefined) {
          filters.push(["description", String(g.description)]);
        }
        if (g.state !== undefined) filters.push(["state", String(g.state)]);
        if (g.permanent !== undefined) {
          filters.push(["permanent", String(g.permanent)]);
        }
        if (g.resourceSlug !== undefined) {
          filters.push(["slug", String(g.resourceSlug)]);
        }
        if (g.kind !== undefined) filters.push(["kind", String(g.kind)]);
        if (g.createdAt !== undefined) {
          filters.push(["createdAt", String(g.createdAt)]);
        }
        if (g.id !== undefined) filters.push(["id", String(g.id)]);
        if (g.ownerId !== undefined) {
          filters.push(["ownerId", String(g.ownerId)]);
        }
        if (g.projectId !== undefined) {
          filters.push(["projectId", String(g.projectId)]);
        }
        if (g.revision !== undefined) {
          filters.push(["revision", String(g.revision)]);
        }
        if (g.seenInProduction !== undefined) {
          filters.push(["seenInProduction", String(g.seenInProduction)]);
        }
        if (g.typeName !== undefined) {
          filters.push(["typeName", String(g.typeName)]);
        }
        if (g.updatedAt !== undefined) {
          filters.push(["updatedAt", String(g.updatedAt)]);
        }
        if (g.updatedBy !== undefined) {
          filters.push(["updatedBy", String(g.updatedBy)]);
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
          throw new Error(`No flags found matching filters: ${filterDesc}`);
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
      description: "Import an existing Flags by ID into state for management",
      arguments: z.object({
        id: z.string().describe("The ID of the Flags to import"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/v1/projects/" +
          encodeURIComponent(g.projectIdOrName) + "/feature-flags/flags";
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
      description: "Update Flags attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Flags by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/v1/projects/" +
          encodeURIComponent(g.projectIdOrName) + "/feature-flags/flags";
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
        if (g.createdBy !== undefined) body.createdBy = g.createdBy;
        if (g.message !== undefined) body.message = g.message;
        if (g.variants !== undefined) body.variants = g.variants;
        if (g.environments !== undefined) body.environments = g.environments;
        if (g.seed !== undefined) body.seed = g.seed;
        if (
          g.description !== undefined && g.description !== existing.description
        ) body.description = g.description;
        if (g.state !== undefined) body.state = g.state;
        if (g.maintainerIds !== undefined) body.maintainerIds = g.maintainerIds;
        if (g.permanent !== undefined) body.permanent = g.permanent;
        if (g.tags !== undefined) body.tags = g.tags;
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
      description: "Delete the Flags",
      arguments: z.object({ id: z.string().describe("The ID of the Flags") }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/v1/projects/" +
          encodeURIComponent(g.projectIdOrName) + "/feature-flags/flags";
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
      description: "Sync Flags state from Vercel",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Flags by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/v1/projects/" +
          encodeURIComponent(g.projectIdOrName) + "/feature-flags/flags";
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
