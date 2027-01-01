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

// Auto-generated extension model for @swamp/digitalocean/microvm
// Do not edit manually. Re-generate with: deno task generate:digitalocean

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a DigitalOcean microvm.
 *
 * Wraps the `/v2/microvms` API as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  create,
  discover,
  read,
  remove,
  storeDeleted,
  subResourceUpdate,
  tryFindByField,
  tryRead,
  update,
} from "./_lib/digitalocean.ts";

const GlobalArgsSchema = z.object({
  name: z.string().regex(new RegExp("^[a-z0-9-]{1,63}$")).describe(
    "The name of the MicroVM. Must be unique in the region and contain 1 to 63 lowercase letters, digits, and hyphens.",
  ),
  tags: z.array(z.string()).describe("Tags to apply to the MicroVM.")
    .optional(),
  auto_pause: z.object({
    enabled: z.boolean().optional(),
    idle_timeout: z.string().optional(),
  }).describe(
    "Automatic pause settings. A MicroVM always pauses after it is idle for `idle_timeout`. Sending `enabled` set to `false` is rejected.",
  ).optional(),
  source: z.object({
    oci_ref: z.string().optional(),
    registry_credential: z.object({
      username: z.string().max(255),
      password: z.string().max(8192).meta({ sensitive: true }),
    }).optional(),
    checkpoint_id: z.string().optional(),
  }).describe(
    "What the MicroVM runs. Set exactly one of `oci_ref` or `checkpoint_id`.",
  ).optional(),
  region: z.enum([
    "nyc1",
    "sfo1",
    "nyc2",
    "ams2",
    "sgp1",
    "lon1",
    "nyc3",
    "ams3",
    "fra1",
    "tor1",
    "sfo2",
    "blr1",
    "sfo3",
    "syd1",
    "atl1",
  ]).describe(
    "The slug of the region to create the MicroVM in. Required with `source.oci_ref`.",
  ).optional(),
  size: z.object({
    cpu: z.number().int(),
    memory: z.number().int(),
    disk: z.number().int().optional(),
  }).describe(
    "The MicroVM's size. `cpu` and `memory` must be one of the pairs `1`/`2048`, `2`/`4096`, `8`/`16384`, or `16`/`32768`. The size sets the disk, which is returned in responses.",
  ).optional(),
  networking: z.enum(["public", "vpc"]).describe(
    "`public` sends outbound traffic through a shared NAT gateway. `vpc` places the MicroVM in the VPC network set by `vpc_uuid`.",
  ).optional(),
  vpc_uuid: z.string().describe(
    "The ID of a VPC network in the same region that belongs to your team. When `networking` is `vpc` and this is omitted, the team's default VPC is used.",
  ).optional(),
  egress_policy: z.object({
    default_action: z.enum(["deny", "allow"]).optional(),
    rules: z.array(z.object({
      domain: z.string().optional(),
      ip: z.string().optional(),
    })).optional(),
    credentials: z.array(z.object({
      host: z.string(),
      path_prefix: z.string().optional(),
      scheme: z.enum(["bearer", "raw"]).optional(),
      secret: z.string().max(8192).meta({ sensitive: true }),
    })).optional(),
  }).describe(
    "An outbound allow list. A destination that matches any rule is allowed; `default_action` decides every other destination. Only valid with `public` networking, and fixed at create: there is no way to change it later. With a policy set, direct connections out of the MicroVM are dropped; only HTTP and HTTPS through the platform proxy to the allowed destinations works, so clients must honor the injected `HTTP_PROXY` / `HTTPS_PROXY` environment. The registries needed to pull the workload image and any `image_mounts` are allowed automatically. A mount in the same registry as the workload adds no extra hosts. On a MicroVM this is the policy set at create, as supplied, except that credential secrets are never returned. On a checkpoint it is the policy a restored MicroVM inherits; a restore cannot change it. Omitted when egress is unrestricted.",
  ).optional(),
  project_id: z.string().describe(
    "The project to place the MicroVM in. Omit to use the team's default project. A project that does not belong to the team is rejected.",
  ).optional(),
  ingress: z.boolean().describe(
    "Whether to create the MicroVM with a default public URL. Defaults to `true`. Set to `false` to create the MicroVM without one; URLs can be added later with POST `/v2/microvms/{microvm_id}/urls`.",
  ).optional(),
  auto_resume: z.boolean().describe(
    "Whether an HTTP request, command, or console session resumes the MicroVM when it is paused. Set to `false` to require a manual resume.",
  ).optional(),
  http_port: z.number().int().describe(
    "The guest port the workload serves HTTP on. Defaults to `8080`. Not returned in responses. When creating from a checkpoint without `ports`, must be one of the checkpoint's ports.",
  ).optional(),
  http_protocol: z.enum(["http", "http2"]).describe(
    "The protocol the HTTP port serves.",
  ).optional(),
  ports: z.array(z.number().int()).describe(
    "The guest ports to declare, up to five. Must include `http_port`. Defaults to only the HTTP port. During the public preview, only the HTTP port is reachable through the MicroVM's endpoint.",
  ).optional(),
  environment: z.record(z.string(), z.unknown()).describe(
    "Environment variables passed into the MicroVM at boot, as key and value pairs. Not returned in responses.",
  ).optional(),
  entrypoint: z.array(z.string().min(1).max(4096)).describe(
    "Replaces the container image's `ENTRYPOINT`. Only valid with `source.oci_ref` and fixed at create. Rejected with `source.checkpoint_id`, because a restored MicroVM keeps its origin's entrypoint. Setting `entrypoint` without `command` also drops the image's `CMD`, as with `docker run --entrypoint`. Up to 128 non-empty elements, each up to 4096 bytes and 64 KiB in total. Not returned in responses. Do not put secrets here; use `environment` instead.",
  ).optional(),
  command: z.array(z.string().min(1).max(4096)).describe(
    "Replaces the container image's `CMD`, the arguments passed to the entrypoint. Set it alone to keep the image's `ENTRYPOINT`. Follows the same rules and limits as `entrypoint`.",
  ).optional(),
  image_mounts: z.array(z.object({
    oci_ref: z.string().max(1024),
    target: z.string().max(4096),
  })).describe(
    "Read-only OCI images mounted into the workload container before start. At most two. Only valid with `source.oci_ref`. A create from `source.checkpoint_id` that sets `image_mounts` at all, an empty list included, returns 400 `INVALID_IMAGE_MOUNTS`: a restore inherits the origin's mounts and cannot change or clear them. Requires the `image_mounts` feature.\nEach `oci_ref` is a public image or an image in your team's own DigitalOcean Container Registry. An image in another team's registry returns 403. Private images in other registries are not supported.\nWhen `egress_policy` is set, the registry hosts needed to pull each mounted image are allowed automatically, alongside the workload image's registry hosts. A mount in the same registry as the workload adds no extra hosts.",
  ).optional(),
  privileged: z.boolean().describe(
    "Whether the workload runs under the privileged profile, which an image\nthat runs its own container engine, such as Docker, needs. A privileged\nworkload has every Linux capability, access to the MicroVM's devices,\nand a writable `/sys`. Fixed at create.\n\nOmit it to use your team's default: privileged when Docker workloads\nare enabled for your team, and unprivileged otherwise. Set it to\n`false` to run this MicroVM unprivileged on a team that has Docker\nworkloads enabled. `true` is rejected for a team that does not.\n\nOnly valid with `source.oci_ref`. With `source.checkpoint_id`, setting\nit at all is rejected: a MicroVM restored from a checkpoint captured\nfrom a MicroVM keeps its origin's value, and a MicroVM created from a\ncheckpoint prepared from an image is unprivileged.\n",
  ).optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "DigitalOcean API token; overrides the DO_API_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
});

const ResourceSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  region: z.string().optional(),
  size: z.object({
    cpu: z.number().optional(),
    memory: z.number().optional(),
    disk: z.number().optional(),
  }).optional(),
  source: z.object({
    oci_ref: z.string().optional(),
    registry_credential: z.object({
      username: z.string().optional(),
      password: z.string().meta({ sensitive: true }).optional(),
    }).optional(),
    checkpoint_id: z.string().optional(),
  }).optional(),
  state: z.string().optional(),
  failure_reason: z.string().optional(),
  networking: z.string().optional(),
  egress_policy: z.object({
    default_action: z.string().optional(),
    rules: z.array(z.object({
      domain: z.string().optional(),
      ip: z.string().optional(),
    })).optional(),
    credentials: z.array(z.object({
      host: z.string().optional(),
      path_prefix: z.string().optional(),
      scheme: z.string().optional(),
      secret: z.string().meta({ sensitive: true }).optional(),
    })).optional(),
  }).optional(),
  auto_pause: z.object({
    enabled: z.boolean().optional(),
    idle_timeout: z.string().optional(),
  }).optional(),
  auto_resume: z.boolean().optional(),
  privileged: z.boolean().optional(),
  image_mounts: z.array(z.object({
    oci_ref: z.string().optional(),
    target: z.string().optional(),
  })).optional(),
  http_protocol: z.string().nullable().optional(),
  ports: z.array(z.number()).optional(),
  urls: z.array(z.object({
    id: z.string().optional(),
    hostname: z.string().optional(),
    port: z.number().optional(),
    default: z.boolean().optional(),
    status: z.string().optional(),
  })).optional(),
  created_at: z.string().optional(),
  tags: z.array(z.string()).optional(),
  project_id: z.string().optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  name: z.string().regex(new RegExp("^[a-z0-9-]{1,63}$")).optional(),
  tags: z.array(z.string()).optional(),
  auto_pause: z.object({
    enabled: z.boolean().optional(),
    idle_timeout: z.string().optional(),
  }).optional(),
  source: z.object({
    oci_ref: z.string().optional(),
    registry_credential: z.object({
      username: z.string().max(255),
      password: z.string().max(8192).meta({ sensitive: true }),
    }).optional(),
    checkpoint_id: z.string().optional(),
  }).optional(),
  region: z.enum([
    "nyc1",
    "sfo1",
    "nyc2",
    "ams2",
    "sgp1",
    "lon1",
    "nyc3",
    "ams3",
    "fra1",
    "tor1",
    "sfo2",
    "blr1",
    "sfo3",
    "syd1",
    "atl1",
  ]).optional(),
  size: z.object({
    cpu: z.number().int(),
    memory: z.number().int(),
    disk: z.number().int().optional(),
  }).optional(),
  networking: z.enum(["public", "vpc"]).optional(),
  vpc_uuid: z.string().optional(),
  egress_policy: z.object({
    default_action: z.enum(["deny", "allow"]).optional(),
    rules: z.array(z.object({
      domain: z.string().optional(),
      ip: z.string().optional(),
    })).optional(),
    credentials: z.array(z.object({
      host: z.string(),
      path_prefix: z.string().optional(),
      scheme: z.enum(["bearer", "raw"]).optional(),
      secret: z.string().max(8192).meta({ sensitive: true }),
    })).optional(),
  }).optional(),
  project_id: z.string().optional(),
  ingress: z.boolean().optional(),
  auto_resume: z.boolean().optional(),
  http_port: z.number().int().optional(),
  http_protocol: z.enum(["http", "http2"]).optional(),
  ports: z.array(z.number().int()).optional(),
  environment: z.record(z.string(), z.unknown()).optional(),
  entrypoint: z.array(z.string().min(1).max(4096)).optional(),
  command: z.array(z.string().min(1).max(4096)).optional(),
  image_mounts: z.array(z.object({
    oci_ref: z.string().max(1024),
    target: z.string().max(4096),
  })).optional(),
  privileged: z.boolean().optional(),
  token: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for DigitalOcean microvm. Registered at `@swamp/digitalocean/microvm`. */
export const model = {
  type: "@swamp/digitalocean/microvm",
  version: "2027.01.01.1",
  upgrades: [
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
      toVersion: "2026.11.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.12.1",
      description: "Added: egress_policy, project_id, ingress",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.19.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.05.1",
      description: "Added: entrypoint, command",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.07.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.11.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.1",
      description: "Added: privileged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Added: image_mounts",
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
      description: "Microvm resource state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a microvm",
      arguments: z.object({
        checkExists: z.boolean().describe(
          "If true, check whether a resource with this name already exists before creating and fail if it does (default: false)",
        ).optional(),
      }),
      execute: async (args: { checkExists?: boolean }, context: any) => {
        const g = context.globalArgs;
        const missing = ["name", "source"].filter((k) => g[k] === undefined);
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
            "/v2/microvms",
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
        if (g.source !== undefined) body.source = g.source;
        if (g.region !== undefined) body.region = g.region;
        if (g.size !== undefined) body.size = g.size;
        if (g.networking !== undefined) body.networking = g.networking;
        if (g.vpc_uuid !== undefined) body.vpc_uuid = g.vpc_uuid;
        if (g.egress_policy !== undefined) body.egress_policy = g.egress_policy;
        if (g.project_id !== undefined) body.project_id = g.project_id;
        if (g.ingress !== undefined) body.ingress = g.ingress;
        if (g.auto_pause !== undefined) body.auto_pause = g.auto_pause;
        if (g.auto_resume !== undefined) body.auto_resume = g.auto_resume;
        if (g.http_port !== undefined) body.http_port = g.http_port;
        if (g.http_protocol !== undefined) body.http_protocol = g.http_protocol;
        if (g.ports !== undefined) body.ports = g.ports;
        if (g.environment !== undefined) body.environment = g.environment;
        if (g.entrypoint !== undefined) body.entrypoint = g.entrypoint;
        if (g.command !== undefined) body.command = g.command;
        if (g.image_mounts !== undefined) body.image_mounts = g.image_mounts;
        if (g.privileged !== undefined) body.privileged = g.privileged;
        if (g.tags !== undefined) body.tags = g.tags;
        const result = await create(
          "/v2/microvms",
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
      description: "Get a microvm",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe("The ID of the microvm"),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const result = await read(
          "/v2/microvms",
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
      description: "Update microvm attributes",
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
        if (g.name !== undefined) body.name = g.name;
        if (g.tags !== undefined) body.tags = g.tags;
        if (g.auto_pause !== undefined) body.auto_pause = g.auto_pause;
        const result = await update(
          "/v2/microvms",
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
      description: "Delete the microvm",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe("The ID of the microvm"),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const { existed } = await remove(
          "/v2/microvms",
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
      description: "Sync microvm state from DigitalOcean",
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
          "/v2/microvms",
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
    files: {
      description: "files the microvm",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe("The ID of the microvm"),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const body: Record<string, unknown> = {};
        await subResourceUpdate(
          "/v2/microvms",
          args.id,
          "files",
          body,
          "PUT",
          context.globalArgs.token,
        );
        const result = await read(
          "/v2/microvms",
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
    list_options: {
      description:
        "List available options for microvm (versions, sizes, regions)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const result = await discover(
          "/v2/microvms/options",
          context.globalArgs.token,
        );
        const handle = await context.writeResource("state", "options", result);
        return { dataHandles: [handle] };
      },
    },
  },
};
