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

// Auto-generated extension model for @swamp/hetzner-cloud/load-balancers
// Do not edit manually. Re-generate with: deno task generate:hetzner

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Hetzner Cloud load balancer.
 *
 * Wraps the `/load_balancers` API as a swamp model so create, get, update, delete, sync, list, lookup, adopt, change_protection, metrics
 * can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  create,
  getMetrics,
  listAll,
  postAction,
  read,
  remove,
  storeDeleted,
  summarizeTimeSeries,
  tryRead,
  update,
} from "./_lib/hetzner.ts";

const GlobalArgsSchema = z.object({
  name: z.string().min(1).max(128).regex(new RegExp("^\\S(.*\\S)?$")).describe(
    "Name of the Load Balancer.",
  ).optional(),
  labels: z.record(z.string(), z.unknown()).describe(
    'User-defined labels (`key/value` pairs) for the Resource.\nFor more information, see "[Labels](#description/labels)".\n',
  ).optional(),
  load_balancer_type: z.string().describe(
    "ID or name of the Load Balancer type this Load Balancer should be created with.",
  ).optional(),
  algorithm: z.object({
    type: z.enum(["round_robin", "least_connections"]),
  }).describe("Algorithm of the Load Balancer.").optional(),
  services: z.array(z.object({
    protocol: z.enum(["tcp"]),
    listen_port: z.number().int(),
    destination_port: z.number().int(),
    proxyprotocol: z.boolean(),
    health_check: z.object({
      protocol: z.enum(["tcp", "http"]),
      port: z.number().int(),
      interval: z.number().int().min(3).max(60),
      timeout: z.number().int().min(1).max(60),
      retries: z.number().int().min(1).max(5),
      http: z.object({
        domain: z.unknown(),
        path: z.string().min(1).max(256),
        response: z.string().max(256).optional(),
        status_codes: z.array(z.string()).optional(),
        tls: z.boolean().optional(),
      }).optional(),
    }),
  })).describe("Array of services.").optional(),
  targets: z.array(z.object({
    type: z.enum(["server", "label_selector", "ip"]),
    server: z.object({
      id: z.number().int(),
      ip: z.string().optional(),
    }).optional(),
    label_selector: z.object({
      selector: z.string().min(1).max(1000),
    }).optional(),
    ip: z.object({
      ip: z.string(),
    }).optional(),
    use_private_ip: z.boolean().optional(),
  })).describe("Array of targets.").optional(),
  public_interface: z.boolean().describe(
    "Enable or disable the public interface of the Load Balancer.",
  ).optional(),
  public_net: z.object({
    ipv4: z.unknown().optional(),
    ipv6: z.unknown().optional(),
  }).describe(
    "Public network options of the Load Balancer.\n\nOnly allowed if the public interface is enabled.\n",
  ).optional(),
  network: z.number().int().describe(
    "ID of the network the Load Balancer should be attached to on creation.",
  ).optional(),
  network_zone: z.string().describe("Name of network zone.").optional(),
  location: z.string().describe(
    "ID or name of Location to create Load Balancer in.",
  ).optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "Hetzner API token; overrides the HETZNER_API_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
});

const ResourceSchema = z.object({
  id: z.number(),
  name: z.string().optional(),
  public_net: z.object({
    enabled: z.boolean().optional(),
    ipv4: z.object({
      id: z.unknown().optional(),
      ip: z.unknown().optional(),
      blocked: z.boolean().optional(),
      dns_ptr: z.unknown().optional(),
    }).optional(),
    ipv6: z.object({
      id: z.unknown().optional(),
      ip: z.unknown().optional(),
      blocked: z.boolean().optional(),
      dns_ptr: z.unknown().optional(),
    }).optional(),
  }).optional(),
  private_net: z.array(z.object({
    network: z.number().optional(),
    ip: z.string().optional(),
  })).optional(),
  location: z.object({
    id: z.number().optional(),
    name: z.string().optional(),
    description: z.string().optional(),
    country: z.string().optional(),
    city: z.string().optional(),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    network_zone: z.string().optional(),
  }).optional(),
  load_balancer_type: z.object({
    id: z.number().optional(),
    name: z.string().optional(),
    description: z.string().optional(),
    max_connections: z.number().optional(),
    max_services: z.number().optional(),
    max_targets: z.number().optional(),
    max_assigned_certificates: z.number().optional(),
    deprecation: z.unknown().optional(),
    prices: z.array(z.object({
      location: z.string().optional(),
      price_hourly: z.object({
        net: z.string().optional(),
        gross: z.string().optional(),
      }).optional(),
      price_monthly: z.object({
        net: z.string().optional(),
        gross: z.string().optional(),
      }).optional(),
      included_traffic: z.number().optional(),
      price_per_tb_traffic: z.object({
        net: z.string().optional(),
        gross: z.string().optional(),
      }).optional(),
    })).optional(),
  }).optional(),
  protection: z.object({
    delete: z.boolean().optional(),
  }).optional(),
  labels: z.record(z.string(), z.unknown()).optional(),
  created: z.string().optional(),
  services: z.array(z.object({
    protocol: z.string().optional(),
    listen_port: z.number().optional(),
    destination_port: z.number().optional(),
    proxyprotocol: z.boolean().optional(),
    health_check: z.object({
      protocol: z.string().optional(),
      port: z.number().optional(),
      interval: z.number().optional(),
      timeout: z.number().optional(),
      retries: z.number().optional(),
      http: z.object({
        domain: z.unknown().optional(),
        path: z.string().optional(),
        response: z.string().optional(),
        status_codes: z.array(z.string()).optional(),
        tls: z.boolean().optional(),
      }).optional(),
    }).optional(),
  })).optional(),
  targets: z.array(z.object({
    type: z.string().optional(),
    server: z.object({
      id: z.number().optional(),
      ip: z.string().optional(),
    }).optional(),
    health_status: z.array(z.object({
      listen_port: z.number().optional(),
      status: z.string().optional(),
      detail: z.string().optional(),
      http_status_code: z.number().optional(),
    })).optional(),
    use_private_ip: z.boolean().optional(),
  })).optional(),
  algorithm: z.object({
    type: z.string().optional(),
  }).optional(),
  outgoing_traffic: z.unknown().optional(),
  ingoing_traffic: z.unknown().optional(),
  included_traffic: z.number().optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  name: z.string().min(1).max(128).regex(new RegExp("^\\S(.*\\S)?$"))
    .optional(),
  labels: z.record(z.string(), z.unknown()).optional(),
  load_balancer_type: z.string().optional(),
  algorithm: z.object({
    type: z.enum(["round_robin", "least_connections"]),
  }).optional(),
  services: z.array(z.object({
    protocol: z.enum(["tcp"]),
    listen_port: z.number().int(),
    destination_port: z.number().int(),
    proxyprotocol: z.boolean(),
    health_check: z.object({
      protocol: z.enum(["tcp", "http"]),
      port: z.number().int(),
      interval: z.number().int().min(3).max(60),
      timeout: z.number().int().min(1).max(60),
      retries: z.number().int().min(1).max(5),
      http: z.object({
        domain: z.unknown(),
        path: z.string().min(1).max(256),
        response: z.string().max(256).optional(),
        status_codes: z.array(z.string()).optional(),
        tls: z.boolean().optional(),
      }).optional(),
    }),
  })).optional(),
  targets: z.array(z.object({
    type: z.enum(["server", "label_selector", "ip"]),
    server: z.object({
      id: z.number().int(),
      ip: z.string().optional(),
    }).optional(),
    label_selector: z.object({
      selector: z.string().min(1).max(1000),
    }).optional(),
    ip: z.object({
      ip: z.string(),
    }).optional(),
    use_private_ip: z.boolean().optional(),
  })).optional(),
  public_interface: z.boolean().optional(),
  public_net: z.object({
    ipv4: z.unknown().optional(),
    ipv6: z.unknown().optional(),
  }).optional(),
  network: z.number().int().optional(),
  network_zone: z.string().optional(),
  location: z.string().optional(),
  token: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for Hetzner Cloud load balancer. Registered at `@swamp/hetzner-cloud/load-balancers`. */
export const model = {
  type: "@swamp/hetzner-cloud/load-balancers",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.04.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.22.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.2",
      description: "No schema changes (version bump for manifest republish)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.3",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.4",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.28.1",
      description: "Added: token",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.10.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.25.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.09.1",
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
      toVersion: "2026.10.06.1",
      description: "Added: public_net",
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
      toVersion: "2026.11.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.2",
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
      description: "Load balancer resource state",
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
    metrics: {
      description:
        "Metrics time series for the load balancer, with a per-series summary",
      schema: z.object({
        start: z.string().optional(),
        end: z.string().optional(),
        step: z.number().optional(),
        time_series: z.record(
          z.string(),
          z.object({ values: z.array(z.unknown()).optional() }).passthrough(),
        ),
        summary: z.record(
          z.string(),
          z.object({
            max: z.number().nullable(),
            maxAt: z.string().nullable(),
            avg: z.number().nullable(),
            samples: z.number().int(),
          }),
        ),
      }).passthrough(),
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a load balancer",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["load_balancer_type", "name"].filter((k) =>
          g[k] === undefined || g[k] === null || g[k] === ""
        );
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const body: Record<string, unknown> = {};
        if (g.name !== undefined) body.name = g.name;
        if (g.load_balancer_type !== undefined) {
          body.load_balancer_type = g.load_balancer_type;
        }
        if (g.algorithm !== undefined) body.algorithm = g.algorithm;
        if (g.services !== undefined) body.services = g.services;
        if (g.targets !== undefined) body.targets = g.targets;
        if (g.labels !== undefined) body.labels = g.labels;
        if (g.public_interface !== undefined) {
          body.public_interface = g.public_interface;
        }
        if (g.public_net !== undefined) body.public_net = g.public_net;
        if (g.network !== undefined) body.network = g.network;
        if (g.network_zone !== undefined) body.network_zone = g.network_zone;
        if (g.location !== undefined) body.location = g.location;
        const result = await create(
          "/load_balancers",
          body,
          g.token,
        ) as ResourceData;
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
      description: "Get a load balancer",
      arguments: z.object({
        id: z.number().int().describe("The ID of the load balancer"),
      }),
      execute: async (args: { id: number }, context: any) => {
        const result = await read(
          "/load_balancers",
          args.id,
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
      description: "Update load balancer attributes",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        if (g.name === undefined || g.name === null || g.name === "") {
          throw new Error("update requires global argument: name");
        }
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
        const body: Record<string, unknown> = {};
        if (g.name !== undefined) body.name = g.name;
        if (g.labels !== undefined) body.labels = g.labels;
        const result = await update(
          "/load_balancers",
          existing.id,
          body,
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
      description: "Delete the load balancer",
      arguments: z.object({
        id: z.number().int().describe("The ID of the load balancer"),
      }),
      execute: async (args: { id: number }, context: any) => {
        const { existed } = await remove(
          "/load_balancers",
          args.id,
          context.globalArgs.token,
        );
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.id.toString()).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(context, instanceName, {
          id: args.id,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
      },
    },
    sync: {
      description: "Sync load balancer state from Hetzner",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        if (g.name === undefined || g.name === null || g.name === "") {
          throw new Error("sync requires global argument: name");
        }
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
        const result = await tryRead("/load_balancers", existing.id, g.token) as
          | ResourceData
          | null;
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
    list: {
      description:
        "List load balancers, optionally filtered by a Hetzner label selector or withName",
      arguments: z.object({
        label_selector: z.string().describe(
          "Hetzner label selector to filter results, e.g. env=production,role!=db",
        ).optional(),
        withName: z.string().describe(
          "Filter resources by their name. Sent to the API as `name`.",
        ).optional(),
        name: z.any().describe("Renamed to `withName`. Passing it is an error.")
          .optional(),
      }),
      execute: async (
        args: { label_selector?: string; withName?: string; name?: unknown },
        context: any,
      ) => {
        const g = context.globalArgs;
        if (
          args["name"] !== undefined &&
          String(args["name"]) !== String(g["name"])
        ) throw new Error("list: the input `name` is now called `withName`");
        const queryParams: Record<string, string> = {};
        if (args.label_selector !== undefined) {
          queryParams.label_selector = args.label_selector;
        }
        if (args.withName !== undefined) queryParams.name = args.withName;
        const items = await listAll(
          "/load_balancers",
          queryParams,
          g.token,
        ) as ResourceData[];
        const dataHandles: any[] = [];
        for (const item of items) {
          const instanceName =
            (item.name?.toString() ?? item.id?.toString() ?? "unknown").replace(
              /[\/\\]/g,
              "_",
            ).replace(/\.\./g, "_").replace(/\0/g, "");
          const handle = await context.writeResource(
            "state",
            instanceName,
            item,
          );
          dataHandles.push(handle);
        }
        return { dataHandles, result: { count: items.length } };
      },
    },
    lookup: {
      description:
        "Find an existing load balancer by name and import it into state",
      arguments: z.object({
        allowMissing: z.boolean().optional().describe(
          "Succeed and record found: false in lookupResult when nothing matches, instead of failing",
        ),
      }),
      execute: async (args: { allowMissing?: boolean }, context: any) => {
        const g = context.globalArgs;
        const expectedName = g.name;
        if (!expectedName) {
          throw new Error("globalArgs.name is required for lookup");
        }
        const items = await listAll(
          "/load_balancers",
          {},
          g.token,
        ) as ResourceData[];
        const matches = items.filter((item) => item.name === expectedName);
        if (matches.length === 0) {
          if (args.allowMissing) {
            const missName = (String(expectedName)).replace(/[\/\\]/g, "_")
              .replace(/\.\./g, "_").replace(/\0/g, "");
            const missHandle = await context.writeResource(
              "lookupResult",
              `lookup-${missName}`,
              { found: false, filters: { "name": String(expectedName) } },
            );
            return { dataHandles: [missHandle] };
          }
          throw new Error(
            `No load balancer found matching name=${expectedName}`,
          );
        }
        if (matches.length > 1) {
          throw new Error(
            `Multiple load balancers found matching name=${expectedName} (found ${matches.length}). Use adopt with a specific ID instead.`,
          );
        }
        const result = matches[0];
        const instanceName = (result.name?.toString() ?? "current").replace(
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
          `lookup-${instanceName}`,
          {
            found: true,
            filters: { "name": String(expectedName) },
            id: result.id?.toString(),
          },
        );
        return { dataHandles: [handle, resultHandle] };
      },
    },
    adopt: {
      description: "Adopt an existing load balancer by ID into managed state",
      arguments: z.object({
        id: z.number().int().describe("The ID of the load balancer to adopt"),
        expected_name: z.string().describe(
          "Expected name for identity validation",
        ).optional(),
      }),
      execute: async (
        args: { id: number; expected_name?: string },
        context: any,
      ) => {
        const result = await read(
          "/load_balancers",
          args.id,
          context.globalArgs.token,
        ) as ResourceData;
        if (
          args.expected_name !== undefined && result.name !== args.expected_name
        ) {
          throw new Error(
            `Identity mismatch: expected name=${args.expected_name} but got ${result.name}`,
          );
        }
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
    change_protection: {
      description: "Change delete/rebuild protection for the load balancer",
      arguments: z.object({
        delete: z.boolean().describe(
          "Prevent the load balancer from being deleted",
        ),
      }),
      execute: async (args: { delete: boolean }, context: any) => {
        const g = context.globalArgs;
        if (g.name === undefined || g.name === null || g.name === "") {
          throw new Error("change_protection requires global argument: name");
        }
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
          throw new Error("No data found - run create, lookup, or adopt first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const body: Record<string, unknown> = {};
        if (args.delete !== undefined) body.delete = args.delete;
        await postAction(
          "/load_balancers",
          existing.id,
          "change_protection",
          body,
          g.token,
        );
        const result = await read(
          "/load_balancers",
          existing.id,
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
    metrics: {
      description:
        "Get metrics for the load balancer over a period (GET /load_balancers/{id}/metrics) and store the time series with a per-series summary (max, maxAt, avg, samples). Hetzner lowers the resolution of long periods whatever step is asked for (a 57-hour period at step 60 came back at about 7-minute resolution), so read short windows one period at a time.",
      arguments: z.object({
        type: z.array(
          z.enum([
            "bandwidth",
            "connections_per_second",
            "open_connections",
            "requests_per_second",
          ]),
        ).min(1).default([
          "bandwidth",
          "connections_per_second",
          "open_connections",
          "requests_per_second",
        ]).describe(
          "Metric types to read (default: all). On the CLI pass JSON, e.g. --input 'type:json=[\"bandwidth\"]'",
        ),
        start: z.iso.datetime({ offset: true }).describe(
          "Start of the period (RFC3339, e.g. 2026-09-25T06:40:00Z)",
        ),
        end: z.iso.datetime({ offset: true }).describe(
          "End of the period (RFC3339)",
        ),
        step: z.number().int().positive().describe(
          "Resolution in seconds; Hetzner may use a coarser one for long periods",
        ).optional(),
      }),
      execute: async (
        args: { type: string[]; start: string; end: string; step?: number },
        context: any,
      ) => {
        const g = context.globalArgs;
        if (g.name === undefined || g.name === null || g.name === "") {
          throw new Error("metrics requires global argument: name");
        }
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
          throw new Error("No data found - run create, lookup, or adopt first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const metrics = await getMetrics("/load_balancers", existing.id, {
          type: args.type,
          start: args.start,
          end: args.end,
          step: args.step,
        }, g.token);
        const summary = summarizeTimeSeries(
          metrics.time_series as Record<string, unknown>,
        );
        context.logger.info("Metrics summary for {name}: {summary}", {
          name: instanceName,
          summary,
        });
        const handle = await context.writeResource(
          "metrics",
          `metrics-${instanceName}`,
          { ...metrics, summary },
        );
        return { dataHandles: [handle] };
      },
    },
  },
};
