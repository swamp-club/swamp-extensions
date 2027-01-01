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

// Auto-generated extension model for @swamp/digitalocean/sandbox
// Do not edit manually. Re-generate with: deno task generate:digitalocean

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a DigitalOcean sandbox.
 *
 * Wraps the `/v2/sandboxes` API as a swamp model so create, get, update,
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
  tryRead,
  update,
} from "./_lib/digitalocean.ts";

const GlobalArgsSchema = z.object({
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
  max_timeout_seconds: z.number().int().min(60).max(86400).describe(
    "Optional lifetime of the sandbox in seconds (between 60 and 86400, for example 3600), counted from when it becomes ready. When reached, the sandbox is automatically deleted, whether it is running or paused. Traffic, pausing, resuming and rolling back do not extend it; `PATCH /v2/sandboxes/{sandbox_id}` with a new `max_timeout_seconds` does, on a running or paused sandbox. A forked sandbox gets its own `max_timeout_seconds` lifetime, counted from when it becomes ready. When omitted, no max-timeout applies.",
  ).optional(),
  template: z.string().describe(
    "The name of the template to create the sandbox from.",
  ).optional(),
  size_slug: z.string().describe(
    "The size of the sandbox, as a size slug. It must be an enabled size.",
  ).optional(),
  allow_internet_access: z.boolean().describe(
    "Let the sandbox reach the internet. When unset or true and `network` is omitted, egress is unrestricted. When false and `network` is omitted, the sandbox can reach only the platform file-transfer host. It cannot be false when `network.allow_hosts`, `network.allow_ips`, or `network.vpc_uuid` is set.",
  ).optional(),
  env_vars: z.record(z.string(), z.unknown()).describe(
    "Environment variables for the sandbox. The values are secrets.",
  ).optional(),
  restore_from_snapshot_id: z.string().describe(
    "Start the sandbox from a `COMPLETE` snapshot of your team (see the sandbox snapshot endpoints). The sandbox resumes the captured memory and boot disk. `template` and `size_slug` must match the snapshot's source sandbox. `env_vars` must be empty: the snapshot keeps its environment. Cannot be combined with `agent`, `workspace_id`, or `mounts`. A snapshot of a sandbox created with an agent cannot be restored (`FAILED_PRECONDITION`); those snapshots are for rollback only.",
  ).optional(),
  network: z.object({
    allow_hosts: z.array(z.string()).optional(),
    allow_ips: z.array(z.string()).optional(),
    vpc_uuid: z.string().optional(),
    subnet_uuid: z.string().optional(),
  }).describe(
    "Egress for a sandbox: optional forward-proxy allow lists and an optional customer VPC attachment. A sandbox created with an agent returns it in `agent.egress` and can change its allow lists with `PATCH /v2/sandboxes/{sandbox_id}/agent`. For a sandbox without an agent it is applied at create only and is not returned. When set, at least one of `allow_hosts`, `allow_ips`, or `vpc_uuid` is required.",
  ).optional(),
  workspace_id: z.string().describe(
    "The ID of a persistent workspace to attach to the sandbox. The workspace must be `WORKSPACE_STATE_AVAILABLE`. Create one with `POST /v2/sandboxes/workspaces`.",
  ).optional(),
  ingress_ports: z.array(z.number().int().min(1024).max(65535)).describe(
    "Optional. Guest ports the sandbox may publish as preview URLs (see `GET /v2/sandboxes/{sandbox_id}/ingress`). Empty or omitted takes the default preview ports (8642, 8080, 9090, 8000, 9000); a non-empty list replaces them. At most 5, each 1024–65535, no duplicates. Ports the platform uses inside the sandbox (4317, 4318, 8443, 9100, 9101, 9119, 18000, 49983, 50051) are refused. Fixed for the life of the sandbox. The `openhands` template publishes none.",
  ).optional(),
  mounts: z.array(z.object({
    path: z.string().optional(),
    bucket: z.string().optional(),
    endpoint: z.string().optional(),
    access_key: z.string().meta({ sensitive: true }).optional(),
    secret_key: z.string().optional(),
    prefix: z.string().optional(),
    read_only: z.boolean().optional(),
  })).describe(
    "Optional Spaces/S3 FUSE mounts attached after the sandbox boots and before create returns. Cap 8. Cannot be combined with `restore_from_snapshot_id` or `agent`. When network/deny-all egress is set, mount endpoint hosts are unioned into the allowlist.",
  ).optional(),
  agent: z.object({
    harness: z.string(),
    model: z.string().optional(),
    permissions: z.object({
      default: z.string().optional(),
      rules: z.array(z.object({
        tool: z.string(),
        match: z.record(z.string(), z.unknown()).optional(),
        action: z.string(),
        enforcement: z.string().optional(),
      })).optional(),
    }).optional(),
    secrets: z.record(z.string(), z.unknown()).optional(),
    framework: z.object({
      repo: z.string(),
      repo_sha: z.string(),
      subdir: z.string().optional(),
      object: z.string().optional(),
    }).optional(),
    inputs: z.object({
      prompt_key: z.string().optional(),
      defaults: z.record(z.string(), z.unknown()).optional(),
      schema: z.record(z.string(), z.unknown()).optional(),
    }).optional(),
    runtime_config: z.record(z.string(), z.unknown()).optional(),
    openai_session_id: z.string().optional(),
    system_prompt: z.string().optional(),
    skills: z.array(z.object({
      name: z.string(),
      description: z.string(),
      instructions: z.string(),
      license: z.string().optional(),
      metadata: z.record(z.string(), z.unknown()).optional(),
      allowed_tools: z.array(z.string()).optional(),
    })).optional(),
    tools: z.array(z.object({
      name: z.string(),
      url: z.string().optional(),
      tools: z.array(z.string()).optional(),
      preload_tools: z.array(z.string()).optional(),
      auth: z.object({
        header: z.string(),
        secret: z.string().meta({ sensitive: true }),
      }).optional(),
    })).optional(),
    name: z.string().optional(),
    keep_warm: z.boolean().optional(),
    resume_on_topoff: z.boolean().optional(),
    egress: z.object({
      allow_hosts: z.array(z.string()).optional(),
      allow_ips: z.array(z.string()).optional(),
      vpc_uuid: z.string().optional(),
      subnet_uuid: z.string().optional(),
    }).optional(),
    allow_internet_access: z.boolean().optional(),
  }).describe(
    "Create the sandbox with a managed coding agent already running in it. The template must be one that carries the agent (for example `coding-claude-code` for harness `claude-code`). `env_vars` are given to the agent as secrets. May be combined with `workspace_id`. Cannot be combined with `restore_from_snapshot_id` or `mounts`. Omit it for a sandbox without an agent.",
  ).optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "DigitalOcean API token; overrides the DO_API_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
});

const ResourceSchema = z.object({
  sandbox_id: z.string(),
  template: z.string().optional(),
  state: z.string().optional(),
  size_slug: z.string().optional(),
  created_at: z.string().optional(),
  workspace_id: z.string().optional(),
  restored_from_snapshot_id: z.string().optional(),
  ingress_ports: z.array(z.number()).optional(),
  max_timeout_seconds: z.number().optional(),
  expires_at: z.string().optional(),
  agent: z.object({
    harness: z.string().optional(),
    model: z.string().optional(),
    permissions: z.object({
      default: z.string().optional(),
      rules: z.array(z.object({
        tool: z.string().optional(),
        match: z.record(z.string(), z.unknown()).optional(),
        action: z.string().optional(),
        enforcement: z.string().optional(),
      })).optional(),
    }).optional(),
    secrets: z.record(z.string(), z.unknown()).optional(),
    framework: z.object({
      repo: z.string().optional(),
      repo_sha: z.string().optional(),
      subdir: z.string().optional(),
      object: z.string().optional(),
    }).optional(),
    inputs: z.object({
      prompt_key: z.string().optional(),
      defaults: z.record(z.string(), z.unknown()).optional(),
      schema: z.record(z.string(), z.unknown()).optional(),
    }).optional(),
    runtime_config: z.record(z.string(), z.unknown()).optional(),
    openai_session_id: z.string().optional(),
    system_prompt: z.string().optional(),
    skills: z.array(z.object({
      name: z.string().optional(),
      description: z.string().optional(),
      instructions: z.string().optional(),
      license: z.string().optional(),
      metadata: z.record(z.string(), z.unknown()).optional(),
      allowed_tools: z.array(z.string()).optional(),
    })).optional(),
    tools: z.array(z.object({
      name: z.string().optional(),
      url: z.string().optional(),
      tools: z.array(z.string()).optional(),
      preload_tools: z.array(z.string()).optional(),
      auth: z.object({
        header: z.string().optional(),
        secret: z.string().meta({ sensitive: true }).optional(),
      }).optional(),
    })).optional(),
    name: z.string().optional(),
    keep_warm: z.boolean().optional(),
    resume_on_topoff: z.boolean().optional(),
    egress: z.object({
      allow_hosts: z.array(z.string()).optional(),
      allow_ips: z.array(z.string()).optional(),
      vpc_uuid: z.string().optional(),
      subnet_uuid: z.string().optional(),
    }).optional(),
    allow_internet_access: z.boolean().optional(),
  }).optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  name: z.string().optional(),
  max_timeout_seconds: z.number().int().min(60).max(86400).optional(),
  template: z.string().optional(),
  size_slug: z.string().optional(),
  allow_internet_access: z.boolean().optional(),
  env_vars: z.record(z.string(), z.unknown()).optional(),
  restore_from_snapshot_id: z.string().optional(),
  network: z.object({
    allow_hosts: z.array(z.string()).optional(),
    allow_ips: z.array(z.string()).optional(),
    vpc_uuid: z.string().optional(),
    subnet_uuid: z.string().optional(),
  }).optional(),
  workspace_id: z.string().optional(),
  ingress_ports: z.array(z.number().int().min(1024).max(65535)).optional(),
  mounts: z.array(z.object({
    path: z.string().optional(),
    bucket: z.string().optional(),
    endpoint: z.string().optional(),
    access_key: z.string().meta({ sensitive: true }).optional(),
    secret_key: z.string().optional(),
    prefix: z.string().optional(),
    read_only: z.boolean().optional(),
  })).optional(),
  agent: z.object({
    harness: z.string(),
    model: z.string().optional(),
    permissions: z.object({
      default: z.string().optional(),
      rules: z.array(z.object({
        tool: z.string(),
        match: z.record(z.string(), z.unknown()).optional(),
        action: z.string(),
        enforcement: z.string().optional(),
      })).optional(),
    }).optional(),
    secrets: z.record(z.string(), z.unknown()).optional(),
    framework: z.object({
      repo: z.string(),
      repo_sha: z.string(),
      subdir: z.string().optional(),
      object: z.string().optional(),
    }).optional(),
    inputs: z.object({
      prompt_key: z.string().optional(),
      defaults: z.record(z.string(), z.unknown()).optional(),
      schema: z.record(z.string(), z.unknown()).optional(),
    }).optional(),
    runtime_config: z.record(z.string(), z.unknown()).optional(),
    openai_session_id: z.string().optional(),
    system_prompt: z.string().optional(),
    skills: z.array(z.object({
      name: z.string(),
      description: z.string(),
      instructions: z.string(),
      license: z.string().optional(),
      metadata: z.record(z.string(), z.unknown()).optional(),
      allowed_tools: z.array(z.string()).optional(),
    })).optional(),
    tools: z.array(z.object({
      name: z.string(),
      url: z.string().optional(),
      tools: z.array(z.string()).optional(),
      preload_tools: z.array(z.string()).optional(),
      auth: z.object({
        header: z.string(),
        secret: z.string().meta({ sensitive: true }),
      }).optional(),
    })).optional(),
    name: z.string().optional(),
    keep_warm: z.boolean().optional(),
    resume_on_topoff: z.boolean().optional(),
    egress: z.object({
      allow_hosts: z.array(z.string()).optional(),
      allow_ips: z.array(z.string()).optional(),
      vpc_uuid: z.string().optional(),
      subnet_uuid: z.string().optional(),
    }).optional(),
    allow_internet_access: z.boolean().optional(),
  }).optional(),
  token: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for DigitalOcean sandbox. Registered at `@swamp/digitalocean/sandbox`. */
export const model = {
  type: "@swamp/digitalocean/sandbox",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.03.1",
      description: "Added: restore_from_snapshot_id, network",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.07.1",
      description: "Added: workspace_id",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.08.1",
      description: "Added: ingress_ports",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.11.1",
      description: "Added: mounts",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.12.1",
      description: "Added: max_timeout_seconds, agent",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.31.1",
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
      description: "Sandbox resource state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a sandbox",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["size_slug", "template"].filter((k) =>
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
        const body: Record<string, unknown> = {};
        if (g.template !== undefined) body.template = g.template;
        if (g.size_slug !== undefined) body.size_slug = g.size_slug;
        if (g.allow_internet_access !== undefined) {
          body.allow_internet_access = g.allow_internet_access;
        }
        if (g.env_vars !== undefined) body.env_vars = g.env_vars;
        if (g.restore_from_snapshot_id !== undefined) {
          body.restore_from_snapshot_id = g.restore_from_snapshot_id;
        }
        if (g.network !== undefined) body.network = g.network;
        if (g.workspace_id !== undefined) body.workspace_id = g.workspace_id;
        if (g.ingress_ports !== undefined) body.ingress_ports = g.ingress_ports;
        if (g.mounts !== undefined) body.mounts = g.mounts;
        if (g.agent !== undefined) body.agent = g.agent;
        if (g.max_timeout_seconds !== undefined) {
          body.max_timeout_seconds = g.max_timeout_seconds;
        }
        const result = await create(
          "/v2/sandboxes",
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
      description: "Get a sandbox",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe("The ID of the sandbox"),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const result = await read(
          "/v2/sandboxes",
          args.id,
          undefined,
          context.globalArgs.token,
        ) as ResourceData;
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.id.toString()).replace(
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
      description: "Update sandbox attributes",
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
        const storedId = existing.sandbox_id ?? existing.id;
        if (storedId === undefined || storedId === null) {
          throw new Error(
            "Stored state for " + instanceName +
              " has no sandbox_id; run get with the resource ID first",
          );
        }
        const body: Record<string, unknown> = {};
        if (g.max_timeout_seconds !== undefined) {
          body.max_timeout_seconds = g.max_timeout_seconds;
        }
        const result = await update(
          "/v2/sandboxes",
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
      description: "Delete the sandbox",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe("The ID of the sandbox"),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const { existed } = await remove(
          "/v2/sandboxes",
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
          idField: "sandbox_id",
          nameField: "name",
          instanceName,
        }, {
          id: args.id,
          sandbox_id: args.id,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
      },
    },
    sync: {
      description: "Sync sandbox state from DigitalOcean",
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
        const storedId = existing.sandbox_id ?? existing.id;
        if (storedId === undefined || storedId === null) {
          throw new Error(
            "Stored state for " + instanceName +
              " has no sandbox_id; run get with the resource ID first",
          );
        }
        const result = await tryRead(
          "/v2/sandboxes",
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
          sandbox_id: storedId,
          status: "not_found",
          syncedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
