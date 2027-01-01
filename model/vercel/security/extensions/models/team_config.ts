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

// Auto-generated extension model for @swamp/vercel/security/team-config
// Do not edit manually. Re-generate with: deno task generate:vercel

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Vercel Team Config.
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
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
  action: z.enum(["rulesets.insert"]).optional(),
  id: z.string().optional(),
  value: z.object({
    name: z.string().max(160),
    description: z.string().max(256).optional(),
    active: z.boolean(),
    conditionGroup: z.array(z.object({
      conditions: z.array(z.object({
        type: z.enum([
          "host",
          "path",
          "method",
          "header",
          "query",
          "cookie",
          "target_path",
          "route",
          "raw_path",
          "ip_address",
          "region",
          "protocol",
          "scheme",
          "environment",
          "domain_environment",
          "user_agent",
          "geo_continent",
          "geo_country",
          "geo_country_region",
          "geo_city",
          "geo_as_number",
          "ja4_digest",
          "ja3_digest",
          "rate_limit_api_id",
          "server_action",
          "bot_name",
          "bot_category",
          "bot_status",
          "bot_protection",
          "shared_condition",
          "traffic_source",
          "ruleset",
          "response_code",
          "response_header",
        ]),
        op: z.enum([
          "re",
          "eq",
          "neq",
          "ex",
          "nex",
          "inc",
          "ninc",
          "pre",
          "suf",
          "sub",
          "gt",
          "gte",
          "lt",
          "lte",
          "list",
        ]),
        neg: z.boolean().optional(),
        key: z.string().optional(),
        value: z.string().optional(),
      })),
    })),
    action: z.object({
      mitigate: z.object({
        action: z.enum(["deny", "challenge", "log"]),
      }).optional(),
    }).optional(),
    valid: z.boolean().optional(),
    validationErrors: z.array(z.string()).optional(),
  }).optional(),
  firewallEnabled: z.boolean().optional(),
  managedRules: z.record(z.string(), z.unknown()).optional(),
  crs: z.object({
    sd: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    ma: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    lfi: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    rfi: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    rce: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    php: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    gen: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    xss: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    sqli: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    sf: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    java: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
  }).optional(),
  rules: z.array(z.object({
    id: z.string().optional(),
    name: z.string().max(160),
    description: z.string().max(256).optional(),
    active: z.boolean(),
    conditionGroup: z.array(z.object({
      conditions: z.array(z.object({
        type: z.enum([
          "host",
          "path",
          "method",
          "header",
          "query",
          "cookie",
          "target_path",
          "route",
          "raw_path",
          "ip_address",
          "region",
          "protocol",
          "scheme",
          "environment",
          "domain_environment",
          "user_agent",
          "geo_continent",
          "geo_country",
          "geo_country_region",
          "geo_city",
          "geo_as_number",
          "ja4_digest",
          "ja3_digest",
          "rate_limit_api_id",
          "server_action",
          "bot_name",
          "bot_category",
          "bot_status",
          "bot_protection",
          "shared_condition",
          "traffic_source",
          "ruleset",
          "response_code",
          "response_header",
        ]),
        op: z.enum([
          "re",
          "eq",
          "neq",
          "ex",
          "nex",
          "inc",
          "ninc",
          "pre",
          "suf",
          "sub",
          "gt",
          "gte",
          "lt",
          "lte",
          "list",
        ]),
        neg: z.boolean().optional(),
        key: z.string().optional(),
        value: z.string().optional(),
      })),
    })),
    action: z.object({
      mitigate: z.object({
        action: z.enum([
          "log",
          "challenge",
          "deny",
          "bypass",
          "rate_limit",
          "redirect",
        ]),
        rateLimit: z.object({
          algo: z.enum(["fixed_window", "token_bucket"]),
          window: z.number(),
          limit: z.number(),
          keys: z.array(z.string()),
          action: z.enum(["log", "challenge", "deny", "rate_limit"]).optional(),
        }).optional(),
        redirect: z.object({
          location: z.string(),
          permanent: z.boolean(),
        }).optional(),
        actionDuration: z.string().optional(),
        bypassSystem: z.boolean().optional(),
        logHeaders: z.string().optional(),
      }).optional(),
    }),
    valid: z.boolean().optional(),
    validationErrors: z.array(z.string()).optional(),
  })).optional(),
  rulesets: z.array(z.object({
    id: z.string().optional(),
    name: z.string().max(160),
    description: z.string().max(256).optional(),
    active: z.boolean(),
    conditionGroup: z.array(z.object({
      conditions: z.array(z.object({
        type: z.enum([
          "host",
          "path",
          "method",
          "header",
          "query",
          "cookie",
          "target_path",
          "route",
          "raw_path",
          "ip_address",
          "region",
          "protocol",
          "scheme",
          "environment",
          "domain_environment",
          "user_agent",
          "geo_continent",
          "geo_country",
          "geo_country_region",
          "geo_city",
          "geo_as_number",
          "ja4_digest",
          "ja3_digest",
          "rate_limit_api_id",
          "server_action",
          "bot_name",
          "bot_category",
          "bot_status",
          "bot_protection",
          "shared_condition",
          "traffic_source",
          "ruleset",
          "response_code",
          "response_header",
        ]),
        op: z.enum([
          "re",
          "eq",
          "neq",
          "ex",
          "nex",
          "inc",
          "ninc",
          "pre",
          "suf",
          "sub",
          "gt",
          "gte",
          "lt",
          "lte",
          "list",
        ]),
        neg: z.boolean().optional(),
        key: z.string().optional(),
        value: z.string().optional(),
      })),
    })),
    action: z.object({
      mitigate: z.object({
        action: z.enum(["deny", "challenge", "log"]),
      }).optional(),
    }).optional(),
    valid: z.boolean().optional(),
    validationErrors: z.array(z.string()).optional(),
  })).optional(),
  ips: z.array(z.object({
    id: z.string().optional(),
    hostname: z.string(),
    ip: z.string(),
    notes: z.string().optional(),
    action: z.enum(["deny", "challenge", "log", "bypass"]),
  })).optional(),
  botIdEnabled: z.boolean().describe(
    "Enable BotID Deep Analysis. Deep Analysis requires Pro or Enterprise. Basic BotID is available on all plans.",
  ).optional(),
  logHeaders: z.string().optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "Vercel API token; overrides the VERCEL_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
});

const ResourceSchema = z.object({
  botIdEnabled: z.boolean().nullable().optional(),
  botIdRoutes: z.array(z.object({
    id: z.string().optional(),
    method: z.string().optional(),
    path: z.string().optional(),
  })).nullable().optional(),
  changes: z.array(z.object({
    creator: z.object({
      id: z.string().optional(),
      type: z.string().optional(),
      name: z.string().optional(),
    }).optional(),
  })).nullable().optional(),
  conditions: z.array(z.object({
    active: z.boolean().optional(),
    conditionGroup: z.array(z.object({
      conditions: z.array(z.object({
        key: z.string().optional(),
        neg: z.boolean().optional(),
        op: z.string().optional(),
        type: z.string().optional(),
        value: z.string().optional(),
      })).optional(),
    })).optional(),
    description: z.string().optional(),
    id: z.string().optional(),
    name: z.string().optional(),
  })).nullable().optional(),
  crs: z.object({
    gen: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
    }).optional(),
    java: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
    }).optional(),
    lfi: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
    }).optional(),
    ma: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
    }).optional(),
    php: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
    }).optional(),
    rce: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
    }).optional(),
    rfi: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
    }).optional(),
    sd: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
    }).optional(),
    sf: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
    }).optional(),
    sqli: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
    }).optional(),
    xss: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
    }).optional(),
  }).nullable().optional(),
  firewallEnabled: z.boolean().nullable().optional(),
  id: z.string(),
  ips: z.array(z.object({
    action: z.string().optional(),
    hostname: z.string().optional(),
    id: z.string().optional(),
    ip: z.string().optional(),
    notes: z.string().optional(),
  })).nullable().optional(),
  logHeaders: z.array(z.string()).nullable().optional(),
  managedRules: z.object({
    ai_bots: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
      updatedAt: z.string().optional(),
      userId: z.string().optional(),
      username: z.string().optional(),
    }).optional(),
    bot_protection: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
      updatedAt: z.string().optional(),
      userId: z.string().optional(),
      username: z.string().optional(),
    }).optional(),
    owasp: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
      updatedAt: z.string().optional(),
      userId: z.string().optional(),
      username: z.string().optional(),
    }).optional(),
    traffic_sources: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
      updatedAt: z.string().optional(),
      userId: z.string().optional(),
      username: z.string().optional(),
    }).optional(),
    vercel_ruleset: z.object({
      action: z.string().optional(),
      active: z.boolean().optional(),
      updatedAt: z.string().optional(),
      userId: z.string().optional(),
      username: z.string().optional(),
    }).optional(),
  }).nullable().optional(),
  ownerId: z.string().nullable().optional(),
  projectKey: z.string().nullable().optional(),
  rules: z.array(z.object({
    action: z.object({
      mitigate: z.object({
        action: z.string().optional(),
        actionDuration: z.string().optional(),
        bypassSystem: z.boolean().optional(),
        logHeaders: z.array(z.string()).optional(),
        rateLimit: z.object({
          action: z.string().optional(),
          algo: z.string().optional(),
          keys: z.array(z.string()).optional(),
          limit: z.number().optional(),
          window: z.number().optional(),
        }).optional(),
        redirect: z.object({
          location: z.string().optional(),
          permanent: z.boolean().optional(),
        }).optional(),
      }).optional(),
    }).optional(),
    active: z.boolean().optional(),
    conditionGroup: z.array(z.object({
      conditions: z.array(z.object({
        key: z.string().optional(),
        neg: z.boolean().optional(),
        op: z.string().optional(),
        type: z.string().optional(),
        value: z.string().optional(),
      })).optional(),
    })).optional(),
    description: z.string().optional(),
    id: z.string().optional(),
    name: z.string().optional(),
    valid: z.boolean().optional(),
    validationErrors: z.string().optional(),
  })).nullable().optional(),
  rulesets: z.array(z.object({
    active: z.boolean().optional(),
    conditionGroup: z.array(z.object({
      conditions: z.array(z.object({
        key: z.string().optional(),
        neg: z.boolean().optional(),
        op: z.string().optional(),
        type: z.string().optional(),
        value: z.string().optional(),
      })).optional(),
    })).optional(),
    description: z.string().optional(),
    id: z.string().optional(),
    name: z.string().optional(),
    action: z.object({
      mitigate: z.object({
        action: z.string().optional(),
        actionDuration: z.string().optional(),
        bypassSystem: z.boolean().optional(),
        logHeaders: z.array(z.string()).optional(),
        rateLimit: z.object({
          action: z.string().optional(),
          algo: z.string().optional(),
          keys: z.array(z.string()).optional(),
          limit: z.number().optional(),
          window: z.number().optional(),
        }).optional(),
        redirect: z.object({
          location: z.string().optional(),
          permanent: z.boolean().optional(),
        }).optional(),
      }).optional(),
    }).optional(),
  })).nullable().optional(),
  updatedAt: z.string().nullable().optional(),
  version: z.number().nullable().optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  teamId: z.string().optional(),
  slug: z.string().optional(),
  name: z.string().optional(),
  action: z.enum(["rulesets.insert"]).optional(),
  id: z.string().optional(),
  value: z.object({
    name: z.string().max(160),
    description: z.string().max(256).optional(),
    active: z.boolean(),
    conditionGroup: z.array(z.object({
      conditions: z.array(z.object({
        type: z.enum([
          "host",
          "path",
          "method",
          "header",
          "query",
          "cookie",
          "target_path",
          "route",
          "raw_path",
          "ip_address",
          "region",
          "protocol",
          "scheme",
          "environment",
          "domain_environment",
          "user_agent",
          "geo_continent",
          "geo_country",
          "geo_country_region",
          "geo_city",
          "geo_as_number",
          "ja4_digest",
          "ja3_digest",
          "rate_limit_api_id",
          "server_action",
          "bot_name",
          "bot_category",
          "bot_status",
          "bot_protection",
          "shared_condition",
          "traffic_source",
          "ruleset",
          "response_code",
          "response_header",
        ]),
        op: z.enum([
          "re",
          "eq",
          "neq",
          "ex",
          "nex",
          "inc",
          "ninc",
          "pre",
          "suf",
          "sub",
          "gt",
          "gte",
          "lt",
          "lte",
          "list",
        ]),
        neg: z.boolean().optional(),
        key: z.string().optional(),
        value: z.string().optional(),
      })),
    })),
    action: z.object({
      mitigate: z.object({
        action: z.enum(["deny", "challenge", "log"]),
      }).optional(),
    }).optional(),
    valid: z.boolean().optional(),
    validationErrors: z.array(z.string()).optional(),
  }).optional(),
  firewallEnabled: z.boolean().optional(),
  managedRules: z.record(z.string(), z.unknown()).optional(),
  crs: z.object({
    sd: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    ma: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    lfi: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    rfi: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    rce: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    php: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    gen: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    xss: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    sqli: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    sf: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
    java: z.object({
      active: z.boolean(),
      action: z.enum(["deny", "log"]),
    }).optional(),
  }).optional(),
  rules: z.array(z.object({
    id: z.string().optional(),
    name: z.string().max(160),
    description: z.string().max(256).optional(),
    active: z.boolean(),
    conditionGroup: z.array(z.object({
      conditions: z.array(z.object({
        type: z.enum([
          "host",
          "path",
          "method",
          "header",
          "query",
          "cookie",
          "target_path",
          "route",
          "raw_path",
          "ip_address",
          "region",
          "protocol",
          "scheme",
          "environment",
          "domain_environment",
          "user_agent",
          "geo_continent",
          "geo_country",
          "geo_country_region",
          "geo_city",
          "geo_as_number",
          "ja4_digest",
          "ja3_digest",
          "rate_limit_api_id",
          "server_action",
          "bot_name",
          "bot_category",
          "bot_status",
          "bot_protection",
          "shared_condition",
          "traffic_source",
          "ruleset",
          "response_code",
          "response_header",
        ]),
        op: z.enum([
          "re",
          "eq",
          "neq",
          "ex",
          "nex",
          "inc",
          "ninc",
          "pre",
          "suf",
          "sub",
          "gt",
          "gte",
          "lt",
          "lte",
          "list",
        ]),
        neg: z.boolean().optional(),
        key: z.string().optional(),
        value: z.string().optional(),
      })),
    })),
    action: z.object({
      mitigate: z.object({
        action: z.enum([
          "log",
          "challenge",
          "deny",
          "bypass",
          "rate_limit",
          "redirect",
        ]),
        rateLimit: z.object({
          algo: z.enum(["fixed_window", "token_bucket"]),
          window: z.number(),
          limit: z.number(),
          keys: z.array(z.string()),
          action: z.enum(["log", "challenge", "deny", "rate_limit"]).optional(),
        }).optional(),
        redirect: z.object({
          location: z.string(),
          permanent: z.boolean(),
        }).optional(),
        actionDuration: z.string().optional(),
        bypassSystem: z.boolean().optional(),
        logHeaders: z.string().optional(),
      }).optional(),
    }),
    valid: z.boolean().optional(),
    validationErrors: z.array(z.string()).optional(),
  })).optional(),
  rulesets: z.array(z.object({
    id: z.string().optional(),
    name: z.string().max(160),
    description: z.string().max(256).optional(),
    active: z.boolean(),
    conditionGroup: z.array(z.object({
      conditions: z.array(z.object({
        type: z.enum([
          "host",
          "path",
          "method",
          "header",
          "query",
          "cookie",
          "target_path",
          "route",
          "raw_path",
          "ip_address",
          "region",
          "protocol",
          "scheme",
          "environment",
          "domain_environment",
          "user_agent",
          "geo_continent",
          "geo_country",
          "geo_country_region",
          "geo_city",
          "geo_as_number",
          "ja4_digest",
          "ja3_digest",
          "rate_limit_api_id",
          "server_action",
          "bot_name",
          "bot_category",
          "bot_status",
          "bot_protection",
          "shared_condition",
          "traffic_source",
          "ruleset",
          "response_code",
          "response_header",
        ]),
        op: z.enum([
          "re",
          "eq",
          "neq",
          "ex",
          "nex",
          "inc",
          "ninc",
          "pre",
          "suf",
          "sub",
          "gt",
          "gte",
          "lt",
          "lte",
          "list",
        ]),
        neg: z.boolean().optional(),
        key: z.string().optional(),
        value: z.string().optional(),
      })),
    })),
    action: z.object({
      mitigate: z.object({
        action: z.enum(["deny", "challenge", "log"]),
      }).optional(),
    }).optional(),
    valid: z.boolean().optional(),
    validationErrors: z.array(z.string()).optional(),
  })).optional(),
  ips: z.array(z.object({
    id: z.string().optional(),
    hostname: z.string(),
    ip: z.string(),
    notes: z.string().optional(),
    action: z.enum(["deny", "challenge", "log", "bypass"]),
  })).optional(),
  botIdEnabled: z.boolean().optional(),
  logHeaders: z.string().optional(),
  token: z.string().meta({ sensitive: true }).optional(),
});

function unwrapResponse(
  data: Record<string, unknown>,
): Record<string, unknown> {
  const inner = data["active"];
  if (inner && typeof inner === "object" && !Array.isArray(inner)) {
    return inner as Record<string, unknown>;
  }
  return data;
}

/** Swamp extension model for Vercel Team Config. Registered at `@swamp/vercel/security/team-config`. */
export const model = {
  type: "@swamp/vercel/security/team-config",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "Team Config resource state",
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
      description: "Create a Team Config",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["firewallEnabled"].filter((k) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const endpoint = "/v1/security/firewall/team-config";
        const body: Record<string, unknown> = {};
        if (g.firewallEnabled !== undefined) {
          body.firewallEnabled = g.firewallEnabled;
        }
        if (g.managedRules !== undefined) body.managedRules = g.managedRules;
        if (g.crs !== undefined) body.crs = g.crs;
        if (g.rules !== undefined) body.rules = g.rules;
        if (g.rulesets !== undefined) body.rulesets = g.rulesets;
        if (g.ips !== undefined) body.ips = g.ips;
        if (g.botIdEnabled !== undefined) body.botIdEnabled = g.botIdEnabled;
        if (g.logHeaders !== undefined) body.logHeaders = g.logHeaders;
        const raw = await create(endpoint, body, { token: g.token }, {
          teamId: g.teamId,
          slug: g.slug,
        }, "PUT");
        const result =
          (raw as Record<string, unknown>)["active"] as ResourceData;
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
      description: "Get a Team Config",
      arguments: z.object({
        id: z.string().describe("The ID of the Team Config"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/v1/security/firewall/team-config";
        const rawResult = await read(endpoint, args.id, { token: g.token }, {
          teamId: g.teamId,
          slug: g.slug,
        }) as ResourceData;
        const result = unwrapResponse(
          rawResult as Record<string, unknown>,
        ) as ResourceData;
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
        "Look up an existing Team Config by matching global argument values and import it into state",
      arguments: z.object({
        allowMissing: z.boolean().optional().describe(
          "Succeed and record found: false in lookupResult when nothing matches, instead of failing",
        ),
      }),
      execute: async (args: { allowMissing?: boolean }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/v1/security/firewall/team-config";
        const filters: [string, string][] = [];
        if (g.id !== undefined) filters.push(["id", String(g.id)]);
        if (g.firewallEnabled !== undefined) {
          filters.push(["firewallEnabled", String(g.firewallEnabled)]);
        }
        if (g.botIdEnabled !== undefined) {
          filters.push(["botIdEnabled", String(g.botIdEnabled)]);
        }
        if (g.logHeaders !== undefined) {
          filters.push(["logHeaders", String(g.logHeaders)]);
        }
        if (g.ownerId !== undefined) {
          filters.push(["ownerId", String(g.ownerId)]);
        }
        if (g.projectKey !== undefined) {
          filters.push(["projectKey", String(g.projectKey)]);
        }
        if (g.updatedAt !== undefined) {
          filters.push(["updatedAt", String(g.updatedAt)]);
        }
        if (g.version !== undefined) {
          filters.push(["version", String(g.version)]);
        }
        if (filters.length === 0) {
          throw new Error(
            "At least one global argument must be set to filter by",
          );
        }
        const items = await listAll(endpoint, "none", { token: g.token }, {
          teamId: g.teamId,
          slug: g.slug,
        }, undefined);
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
            `No team config found matching filters: ${filterDesc}`,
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
        "Import an existing Team Config by ID into state for management",
      arguments: z.object({
        id: z.string().describe("The ID of the Team Config to import"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/v1/security/firewall/team-config";
        const rawResult = await read(endpoint, args.id, { token: g.token }, {
          teamId: g.teamId,
          slug: g.slug,
        }) as ResourceData;
        const result = unwrapResponse(
          rawResult as Record<string, unknown>,
        ) as ResourceData;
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
      description: "Update Team Config attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Team Config by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/v1/security/firewall/team-config";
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
        if (g.action !== undefined) body.action = g.action;
        if (g.id !== undefined) body.id = g.id;
        if (g.value !== undefined) body.value = g.value;
        const rawResult = await update(endpoint, existing.id, body, "PATCH", {
          token: g.token,
        }, { teamId: g.teamId, slug: g.slug }) as ResourceData;
        const result = unwrapResponse(
          rawResult as Record<string, unknown>,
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
      description: "Delete the Team Config",
      arguments: z.object({
        id: z.string().describe("The ID of the Team Config"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/v1/security/firewall/team-config";
        const { existed } = await remove(
          endpoint,
          args.id,
          { token: g.token },
          { teamId: g.teamId, slug: g.slug },
        );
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
      description: "Sync Team Config state from Vercel",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Team Config by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/v1/security/firewall/team-config";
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
        const rawSyncResult = await tryRead(endpoint, existing.id, {
          token: g.token,
        }, { teamId: g.teamId, slug: g.slug }) as ResourceData | null;
        const result = rawSyncResult
          ? unwrapResponse(
            rawSyncResult as Record<string, unknown>,
          ) as ResourceData
          : null;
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
