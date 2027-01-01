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

// Auto-generated extension model for @swamp/cloudflare/cloudforce-one/priority-intelligence
// Do not edit manually. Re-generate with: deno task generate:cloudflare

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Cloudflare Priority-intelligence.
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
  based_on: z.object({
    profile_revision: z.number().int().min(0),
    topic_fingerprint: z.string().regex(new RegExp("^[0-9a-f]{64}$")),
  }).describe(
    "`resolved.based_on` from the resolution the user reviewed. Required with `definition`; if the organization profile or topic has changed since, the save fails with 409 and must be resolved again.",
  ).optional(),
  confirm_query: z.boolean().describe(
    "Write-only. `true` confirms the query still fits the requirement, clearing `query_stale` without changing the query or its version. Requires a query.",
  ).optional(),
  dataset_scope: z.object({
    type: z.enum(["default", "datasets"]),
    dataset_ids: z.array(z.string()).optional(),
  }).optional(),
  definition: z.object({
    additional_criteria: z.array(z.object({
      band: z.enum(["highly", "somewhat", "not"]),
      id: z.string().regex(new RegExp("^[a-z0-9][a-z0-9-]{0,63}$")),
      text: z.string().min(1).max(300),
    })).optional(),
    criterion_selections: z.object({
      add: z.array(z.string().regex(new RegExp("^[a-z0-9][a-z0-9-]{0,63}$")))
        .optional(),
      remove: z.array(z.string().regex(new RegExp("^[a-z0-9][a-z0-9-]{0,63}$")))
        .optional(),
    }).optional(),
    event_source: z.enum(["operational", "analytics"]).optional(),
    mode: z.enum(["managed", "custom"]),
    question: z.union([
      z.strictObject({
        mode: z.enum(["inherit"]),
      }),
      z.strictObject({
        mode: z.enum(["replace"]),
        value: z.string().min(1).max(1000),
      }),
      z.string().min(1).max(1000),
    ]).optional(),
    schema_version: z.union([z.literal(1)]),
    selections: z.object({
      actor_notes: z.string().min(1).max(500).optional(),
      actor_types: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(
          z.enum([
            "nation-state",
            "crime-syndicate",
            "criminal",
            "activist",
            "hacker",
            "insider-disgruntled",
            "insider-accidental",
            "spy",
            "terrorist",
            "competitor",
            "sensationalist",
          ]),
        ).optional(),
      }).optional(),
      actors: z.object({
        add: z.array(z.string()).optional(),
        remove: z.array(z.string()).optional(),
      }).optional(),
      attributed_countries: z.array(z.string()).optional(),
      countries: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(z.string()).optional(),
      }).optional(),
      cves: z.array(z.string().regex(new RegExp("^CVE-\\d{4}-\\d{4,}$")))
        .optional(),
      excluded_actors: z.array(z.string()).optional(),
      key_suppliers: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(z.object({
          domains: z.array(
            z.string().max(253).regex(
              new RegExp(
                "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z][a-z0-9-]{0,62}$",
              ),
            ),
          ).optional(),
          name: z.string().min(1).max(200),
        })).optional(),
      }).optional(),
      malware_tools: z.array(z.string().min(1).max(100)).optional(),
      motivations: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(
          z.enum([
            "personal-gain",
            "organizational-gain",
            "ideology",
            "dominance",
            "notoriety",
            "coercion",
            "revenge",
          ]),
        ).optional(),
      }).optional(),
      peers: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(z.object({
          domains: z.array(
            z.string().max(253).regex(
              new RegExp(
                "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z][a-z0-9-]{0,62}$",
              ),
            ),
          ).optional(),
          name: z.string().min(1).max(200),
        })).optional(),
      }).optional(),
      sectors: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(
          z.enum([
            "aerospace",
            "agriculture",
            "automotive",
            "chemical",
            "commercial",
            "communications",
            "construction",
            "defense",
            "education",
            "energy",
            "entertainment",
            "financial-services",
            "government-local",
            "government-national",
            "government-public-services",
            "government-regional",
            "healthcare",
            "hospitality-leisure",
            "infrastructure",
            "insurance",
            "manufacturing",
            "mining",
            "non-profit",
            "pharmaceuticals",
            "professional-services",
            "retail",
            "technology",
            "telecommunications",
            "transportation",
            "utilities",
          ]),
        ).optional(),
      }).optional(),
      targets: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(
          z.enum([
            "organization",
            "customers",
            "employees",
            "executives",
            "partners",
            "events",
            "products-infrastructure",
          ]),
        ).optional(),
      }).optional(),
      technique_ids: z.array(
        z.string().regex(new RegExp("^T\\d{4}(?:\\.\\d{3})?$")),
      ).optional(),
      technologies: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(z.string().min(1).max(100)).optional(),
      }).optional(),
    }).optional(),
    title: z.union([
      z.strictObject({
        mode: z.enum(["inherit"]),
      }),
      z.strictObject({
        mode: z.enum(["replace"]),
        value: z.string().min(1).max(200),
      }),
      z.string().min(1).max(200),
    ]).optional(),
    topic_id: z.string().min(1).max(100).optional(),
    relevance_criteria: z.array(z.object({
      band: z.enum(["highly", "somewhat", "not"]),
      id: z.string().regex(new RegExp("^[a-z0-9][a-z0-9-]{0,63}$")),
      text: z.string().min(1).max(300),
    })).optional(),
  }).optional(),
  digest_interval_hours: z.union([z.literal(6), z.literal(12), z.literal(24)])
    .describe(
      "Hours between digests: 6, 12, or 24. Used only when `notification_mode` is `digest`.",
    ).optional(),
  intent: z.object({
    clauses: z.array(z.object({
      actors: z.array(z.string().min(1).max(200)),
      attacker_countries: z.array(z.string().min(1).max(200)),
      categories: z.array(z.string().min(1).max(200)),
      cves: z.array(z.string().min(1).max(200)),
      keywords: z.array(z.string().min(1).max(200)),
      target_countries: z.array(z.string().min(1).max(200)),
      target_industries: z.array(z.string().min(1).max(200)),
      techniques: z.array(z.string().min(1).max(200)),
    })),
    exclusions: z.object({
      actors: z.array(z.string().min(1).max(200)),
      attacker_countries: z.array(z.string().min(1).max(200)),
      categories: z.array(z.string().min(1).max(200)),
      cves: z.array(z.string().min(1).max(200)),
      keywords: z.array(z.string().min(1).max(200)),
      target_countries: z.array(z.string().min(1).max(200)),
      target_industries: z.array(z.string().min(1).max(200)),
      techniques: z.array(z.string().min(1).max(200)),
    }).optional(),
    indicators: z.array(z.string().min(1).max(200)),
    unsupported_terms: z.array(z.string().min(1).max(200)),
  }).optional(),
  labels: z.array(z.string().max(100)).optional(),
  model: z.string().min(1).max(200).optional(),
  notification_mode: z.enum(["none", "immediate", "digest"]).describe(
    "`none` or `digest`. Notifications are opt-in. `immediate` is reserved and currently rejected.",
  ).optional(),
  priority: z.number().int().min(0).optional(),
  query: z.object({
    branches: z.array(z.array(z.object({
      field: z.enum([
        "attacker",
        "attackerCountry",
        "category",
        "createdAt",
        "date",
        "event",
        "indicator",
        "indicatorType",
        "mitreAttack",
        "mitreCapec",
        "tags",
        "targetCountry",
        "targetIndustry",
        "tlp",
        "uuid",
        "killChain",
        "hasChildren",
      ]),
      op: z.enum([
        "equals",
        "not",
        "gt",
        "gte",
        "lt",
        "lte",
        "like",
        "contains",
        "startsWith",
        "endsWith",
        "find",
        "notContains",
        "in",
        "notIn",
        "containsAny",
      ]),
      value: z.union([
        z.string().min(1).max(512),
        z.array(z.string().min(1).max(512)),
        z.number(),
        z.string().regex(new RegExp("^-?(?:\\d+\\.?\\d*|\\.\\d+)$")),
        z.array(z.union([
          z.number(),
          z.string().regex(new RegExp("^-?(?:\\d+\\.?\\d*|\\.\\d+)$")),
        ])),
        z.boolean(),
        z.enum(["true", "false", "1", "0"]),
        z.array(z.union([
          z.boolean(),
          z.enum(["true", "false", "1", "0"]),
          z.union([z.literal(1), z.literal(0)]),
        ])),
      ]),
    }))),
    version: z.number().int().optional(),
  }).optional(),
  query_source: z.enum(["generated", "edited"]).optional(),
  requirement: z.string().min(1).max(4000).describe(
    "Free-form requirement. Required unless `definition` is sent.",
  ).optional(),
  revision: z.number().int().min(1).describe(
    "The `revision` the change is based on. Required for structured PIRs and when sending a `definition`; a different stored revision returns 409.",
  ).optional(),
  status: z.enum(["draft", "active"]).describe(
    "`draft`: not monitored. `active`: monitored, unless `pause_reason` is set. Setting `active` on a PIR with a `pause_reason` resumes it. Moving a PIR back to `draft` and activating it again starts matching afresh with a 30-day backfill.",
  ).optional(),
  title: z.string().min(1).max(200).optional(),
  tlp: z.string().optional(),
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
  id: z.string(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  account_id: z.string().optional(),
  name: z.string().optional(),
  based_on: z.object({
    profile_revision: z.number().int().min(0),
    topic_fingerprint: z.string().regex(new RegExp("^[0-9a-f]{64}$")),
  }).optional(),
  confirm_query: z.boolean().optional(),
  dataset_scope: z.object({
    type: z.enum(["default", "datasets"]),
    dataset_ids: z.array(z.string()).optional(),
  }).optional(),
  definition: z.object({
    additional_criteria: z.array(z.object({
      band: z.enum(["highly", "somewhat", "not"]),
      id: z.string().regex(new RegExp("^[a-z0-9][a-z0-9-]{0,63}$")),
      text: z.string().min(1).max(300),
    })).optional(),
    criterion_selections: z.object({
      add: z.array(z.string().regex(new RegExp("^[a-z0-9][a-z0-9-]{0,63}$")))
        .optional(),
      remove: z.array(z.string().regex(new RegExp("^[a-z0-9][a-z0-9-]{0,63}$")))
        .optional(),
    }).optional(),
    event_source: z.enum(["operational", "analytics"]).optional(),
    mode: z.enum(["managed", "custom"]),
    question: z.union([
      z.strictObject({
        mode: z.enum(["inherit"]),
      }),
      z.strictObject({
        mode: z.enum(["replace"]),
        value: z.string().min(1).max(1000),
      }),
      z.string().min(1).max(1000),
    ]).optional(),
    schema_version: z.union([z.literal(1)]),
    selections: z.object({
      actor_notes: z.string().min(1).max(500).optional(),
      actor_types: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(
          z.enum([
            "nation-state",
            "crime-syndicate",
            "criminal",
            "activist",
            "hacker",
            "insider-disgruntled",
            "insider-accidental",
            "spy",
            "terrorist",
            "competitor",
            "sensationalist",
          ]),
        ).optional(),
      }).optional(),
      actors: z.object({
        add: z.array(z.string()).optional(),
        remove: z.array(z.string()).optional(),
      }).optional(),
      attributed_countries: z.array(z.string()).optional(),
      countries: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(z.string()).optional(),
      }).optional(),
      cves: z.array(z.string().regex(new RegExp("^CVE-\\d{4}-\\d{4,}$")))
        .optional(),
      excluded_actors: z.array(z.string()).optional(),
      key_suppliers: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(z.object({
          domains: z.array(
            z.string().max(253).regex(
              new RegExp(
                "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z][a-z0-9-]{0,62}$",
              ),
            ),
          ).optional(),
          name: z.string().min(1).max(200),
        })).optional(),
      }).optional(),
      malware_tools: z.array(z.string().min(1).max(100)).optional(),
      motivations: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(
          z.enum([
            "personal-gain",
            "organizational-gain",
            "ideology",
            "dominance",
            "notoriety",
            "coercion",
            "revenge",
          ]),
        ).optional(),
      }).optional(),
      peers: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(z.object({
          domains: z.array(
            z.string().max(253).regex(
              new RegExp(
                "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z][a-z0-9-]{0,62}$",
              ),
            ),
          ).optional(),
          name: z.string().min(1).max(200),
        })).optional(),
      }).optional(),
      sectors: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(
          z.enum([
            "aerospace",
            "agriculture",
            "automotive",
            "chemical",
            "commercial",
            "communications",
            "construction",
            "defense",
            "education",
            "energy",
            "entertainment",
            "financial-services",
            "government-local",
            "government-national",
            "government-public-services",
            "government-regional",
            "healthcare",
            "hospitality-leisure",
            "infrastructure",
            "insurance",
            "manufacturing",
            "mining",
            "non-profit",
            "pharmaceuticals",
            "professional-services",
            "retail",
            "technology",
            "telecommunications",
            "transportation",
            "utilities",
          ]),
        ).optional(),
      }).optional(),
      targets: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(
          z.enum([
            "organization",
            "customers",
            "employees",
            "executives",
            "partners",
            "events",
            "products-infrastructure",
          ]),
        ).optional(),
      }).optional(),
      technique_ids: z.array(
        z.string().regex(new RegExp("^T\\d{4}(?:\\.\\d{3})?$")),
      ).optional(),
      technologies: z.object({
        mode: z.enum(["inherit", "replace"]),
        value: z.array(z.string().min(1).max(100)).optional(),
      }).optional(),
    }).optional(),
    title: z.union([
      z.strictObject({
        mode: z.enum(["inherit"]),
      }),
      z.strictObject({
        mode: z.enum(["replace"]),
        value: z.string().min(1).max(200),
      }),
      z.string().min(1).max(200),
    ]).optional(),
    topic_id: z.string().min(1).max(100).optional(),
    relevance_criteria: z.array(z.object({
      band: z.enum(["highly", "somewhat", "not"]),
      id: z.string().regex(new RegExp("^[a-z0-9][a-z0-9-]{0,63}$")),
      text: z.string().min(1).max(300),
    })).optional(),
  }).optional(),
  digest_interval_hours: z.union([z.literal(6), z.literal(12), z.literal(24)])
    .optional(),
  intent: z.object({
    clauses: z.array(z.object({
      actors: z.array(z.string().min(1).max(200)),
      attacker_countries: z.array(z.string().min(1).max(200)),
      categories: z.array(z.string().min(1).max(200)),
      cves: z.array(z.string().min(1).max(200)),
      keywords: z.array(z.string().min(1).max(200)),
      target_countries: z.array(z.string().min(1).max(200)),
      target_industries: z.array(z.string().min(1).max(200)),
      techniques: z.array(z.string().min(1).max(200)),
    })),
    exclusions: z.object({
      actors: z.array(z.string().min(1).max(200)),
      attacker_countries: z.array(z.string().min(1).max(200)),
      categories: z.array(z.string().min(1).max(200)),
      cves: z.array(z.string().min(1).max(200)),
      keywords: z.array(z.string().min(1).max(200)),
      target_countries: z.array(z.string().min(1).max(200)),
      target_industries: z.array(z.string().min(1).max(200)),
      techniques: z.array(z.string().min(1).max(200)),
    }).optional(),
    indicators: z.array(z.string().min(1).max(200)),
    unsupported_terms: z.array(z.string().min(1).max(200)),
  }).optional(),
  labels: z.array(z.string().max(100)).optional(),
  model: z.string().min(1).max(200).optional(),
  notification_mode: z.enum(["none", "immediate", "digest"]).optional(),
  priority: z.number().int().min(0).optional(),
  query: z.object({
    branches: z.array(z.array(z.object({
      field: z.enum([
        "attacker",
        "attackerCountry",
        "category",
        "createdAt",
        "date",
        "event",
        "indicator",
        "indicatorType",
        "mitreAttack",
        "mitreCapec",
        "tags",
        "targetCountry",
        "targetIndustry",
        "tlp",
        "uuid",
        "killChain",
        "hasChildren",
      ]),
      op: z.enum([
        "equals",
        "not",
        "gt",
        "gte",
        "lt",
        "lte",
        "like",
        "contains",
        "startsWith",
        "endsWith",
        "find",
        "notContains",
        "in",
        "notIn",
        "containsAny",
      ]),
      value: z.union([
        z.string().min(1).max(512),
        z.array(z.string().min(1).max(512)),
        z.number(),
        z.string().regex(new RegExp("^-?(?:\\d+\\.?\\d*|\\.\\d+)$")),
        z.array(z.union([
          z.number(),
          z.string().regex(new RegExp("^-?(?:\\d+\\.?\\d*|\\.\\d+)$")),
        ])),
        z.boolean(),
        z.enum(["true", "false", "1", "0"]),
        z.array(z.union([
          z.boolean(),
          z.enum(["true", "false", "1", "0"]),
          z.union([z.literal(1), z.literal(0)]),
        ])),
      ]),
    }))),
    version: z.number().int().optional(),
  }).optional(),
  query_source: z.enum(["generated", "edited"]).optional(),
  requirement: z.string().min(1).max(4000).optional(),
  revision: z.number().int().min(1).optional(),
  status: z.enum(["draft", "active"]).optional(),
  title: z.string().min(1).max(200).optional(),
  tlp: z.string().optional(),
  apiToken: z.string().meta({ sensitive: true }).optional(),
  apiKey: z.string().meta({ sensitive: true }).optional(),
  email: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for Cloudflare Priority-intelligence. Registered at `@swamp/cloudflare/cloudforce-one/priority-intelligence`. */
export const model = {
  type: "@swamp/cloudflare/cloudforce-one/priority-intelligence",
  version: "2027.01.01.1",
  upgrades: [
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
      toVersion: "2026.10.13.1",
      description:
        "Added: confirm_query, dataset_scope, intent, model, notification_mode, query, query_source, status, title",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.14.1",
      description: "Added: digest_interval_hours",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.16.1",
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
      toVersion: "2026.11.05.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.05.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.12.1",
      description: "Added: based_on, definition, revision",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.19.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.10.1",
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
      description: "Priority-intelligence resource state",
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
      description: "Create a Priority-intelligence",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/cloudforce-one/v2/priority-intelligence";
        const body: Record<string, unknown> = {};
        if (g.based_on !== undefined) body.based_on = g.based_on;
        if (g.dataset_scope !== undefined) body.dataset_scope = g.dataset_scope;
        if (g.definition !== undefined) body.definition = g.definition;
        if (g.digest_interval_hours !== undefined) {
          body.digest_interval_hours = g.digest_interval_hours;
        }
        if (g.intent !== undefined) body.intent = g.intent;
        if (g.labels !== undefined) body.labels = g.labels;
        if (g.model !== undefined) body.model = g.model;
        if (g.notification_mode !== undefined) {
          body.notification_mode = g.notification_mode;
        }
        if (g.priority !== undefined) body.priority = g.priority;
        if (g.query !== undefined) body.query = g.query;
        if (g.query_source !== undefined) body.query_source = g.query_source;
        if (g.requirement !== undefined) body.requirement = g.requirement;
        if (g.status !== undefined) body.status = g.status;
        if (g.title !== undefined) body.title = g.title;
        if (g.tlp !== undefined) body.tlp = g.tlp;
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
      description: "Get a Priority-intelligence",
      arguments: z.object({
        id: z.string().describe("The ID of the Priority-intelligence"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/cloudforce-one/v2/priority-intelligence";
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
        "Look up an existing Priority-intelligence by matching global argument values and import it into state",
      arguments: z.object({
        allowMissing: z.boolean().optional().describe(
          "Succeed and record found: false in lookupResult when nothing matches, instead of failing",
        ),
      }),
      execute: async (args: { allowMissing?: boolean }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/cloudforce-one/v2/priority-intelligence";
        const filters: [string, string][] = [];
        if (g.confirm_query !== undefined) {
          filters.push(["confirm_query", String(g.confirm_query)]);
        }
        if (g.digest_interval_hours !== undefined) {
          filters.push([
            "digest_interval_hours",
            String(g.digest_interval_hours),
          ]);
        }
        if (g.model !== undefined) filters.push(["model", String(g.model)]);
        if (g.notification_mode !== undefined) {
          filters.push(["notification_mode", String(g.notification_mode)]);
        }
        if (g.priority !== undefined) {
          filters.push(["priority", String(g.priority)]);
        }
        if (g.query_source !== undefined) {
          filters.push(["query_source", String(g.query_source)]);
        }
        if (g.requirement !== undefined) {
          filters.push(["requirement", String(g.requirement)]);
        }
        if (g.revision !== undefined) {
          filters.push(["revision", String(g.revision)]);
        }
        if (g.status !== undefined) filters.push(["status", String(g.status)]);
        if (g.title !== undefined) filters.push(["title", String(g.title)]);
        if (g.tlp !== undefined) filters.push(["tlp", String(g.tlp)]);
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
          throw new Error(
            `No priority-intelligence found matching filters: ${filterDesc}`,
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
      description:
        "Import an existing Priority-intelligence by ID into state for management",
      arguments: z.object({
        id: z.string().describe(
          "The ID of the Priority-intelligence to import",
        ),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/cloudforce-one/v2/priority-intelligence";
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
      description: "Update Priority-intelligence attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Priority-intelligence by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/cloudforce-one/v2/priority-intelligence";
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
        if (g.based_on !== undefined) body.based_on = g.based_on;
        if (g.confirm_query !== undefined) body.confirm_query = g.confirm_query;
        if (g.dataset_scope !== undefined) body.dataset_scope = g.dataset_scope;
        if (g.definition !== undefined) body.definition = g.definition;
        if (g.digest_interval_hours !== undefined) {
          body.digest_interval_hours = g.digest_interval_hours;
        }
        if (g.intent !== undefined) body.intent = g.intent;
        if (g.labels !== undefined) body.labels = g.labels;
        if (g.model !== undefined) body.model = g.model;
        if (g.notification_mode !== undefined) {
          body.notification_mode = g.notification_mode;
        }
        if (g.priority !== undefined) body.priority = g.priority;
        if (g.query !== undefined) body.query = g.query;
        if (g.query_source !== undefined) body.query_source = g.query_source;
        if (g.requirement !== undefined) body.requirement = g.requirement;
        if (g.revision !== undefined) body.revision = g.revision;
        if (g.status !== undefined) body.status = g.status;
        if (g.title !== undefined) body.title = g.title;
        if (g.tlp !== undefined) body.tlp = g.tlp;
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
      description: "Delete the Priority-intelligence",
      arguments: z.object({
        id: z.string().describe("The ID of the Priority-intelligence"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/cloudforce-one/v2/priority-intelligence";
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
      description: "Sync Priority-intelligence state from Cloudflare",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Priority-intelligence by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/cloudforce-one/v2/priority-intelligence";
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
