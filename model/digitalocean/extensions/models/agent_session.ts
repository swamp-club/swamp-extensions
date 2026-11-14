// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/digitalocean/agent-session
// Do not edit manually. Re-generate with: deno task generate:digitalocean

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a DigitalOcean agent session.
 *
 * Wraps the `/v2/agents/sessions` API as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  create,
  read,
  remove,
  tryFindByField,
  tryRead,
  update,
} from "./_lib/digitalocean.ts";

const GlobalArgsSchema = z.object({
  resume_on_topoff: z.boolean().describe(
    "Opt the new session in to automatic resumption when the team's prepayment balance is restored. Defaults to false. Session-scoped, not config-scoped: the referenced config never confers this, so one shared config cannot enrol every session created from it. Omit to leave the default (or to let the ?resume_on_topoff= query parameter supply it).",
  ).optional(),
  manifest_yaml: z.string().describe(
    "A partial manifest, as YAML, holding only the sections to change: `tools`, `env`, `secrets`. Absent sections are untouched; any other top-level key is 400, and `model` / `permissions` return 501. `tools` is the full replacement list (`tools: []` detaches every MCP server; `tools: null` is 400). `env` and `secrets` are full sets: a key left out is removed. A secret value is a string (set or rotate) or `{}` (keep the current value); per-key `null` is 400. Platform and framework keys and non-plain secrets must be sent back unchanged, or the request is 422. Cannot be combined with `resume_on_topoff`. Requires the team to be enrolled in the config-update feature (403 otherwise).",
  ).optional(),
  name: z.string().min(1).max(64).describe(
    "Session name, independent of the config name. Must satisfy the existing environment-spec metadata.name rules and must not be UUID-shaped.",
  ),
  config_id: z.string().optional(),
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
    "Optional placement check, not a placement choice: the session is always created in the region whose API host served the request. If set, it must equal that region, or the request fails with 400 and a region_mismatch message. Honored only for teams on the regional routing rollout; ignored otherwise.",
  ).optional(),
  workspace_id: z.string().max(255).describe(
    "Optional persistent workspace to attach at create; its files are mounted at `/workspace`. The workspace must be `AVAILABLE`, otherwise the request returns 409. Accepted only in this JSON form; an environment spec that contains workspace_id is rejected with 400. Returns 403 when persistent workspaces are not enabled for the team.",
  ).optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "DigitalOcean API token; overrides the DO_API_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
});

const ResourceSchema = z.object({
  session_id: z.string(),
  name: z.string().optional(),
  parent_session_id: z.string().optional(),
  fork_id: z.string().optional(),
  fork_from_checkpoint_id: z.string().optional(),
  agent_kind: z.string().optional(),
  status: z.string().optional(),
  sandbox_id: z.string().optional(),
  created_at: z.string().optional(),
  last_event_at: z.string().optional(),
  keep_warm: z.boolean().optional(),
  resume_on_topoff: z.boolean().optional(),
  pause_reason: z.string().optional(),
  idle_timeout_seconds: z.number().optional(),
  repo_hint: z.string().optional(),
  warnings: z.array(z.string()).optional(),
  config_id: z.string().optional(),
  openai_session_id: z.string().optional(),
  openai_environment_id: z.string().optional(),
  region: z.string().optional(),
  workspace_id: z.string().optional(),
  update: z.object({
    update_id: z.string().optional(),
    session_id: z.string().optional(),
    kind: z.string().optional(),
    state: z.string().optional(),
    sections: z.array(z.string()).optional(),
    changes: z.object({
      tools: z.object({
        added: z.array(z.string()).optional(),
        removed: z.array(z.string()).optional(),
        changed: z.array(z.string()).optional(),
      }).optional(),
      env: z.object({
        added: z.array(z.string()).optional(),
        removed: z.array(z.string()).optional(),
        changed: z.array(z.string()).optional(),
      }).optional(),
      secrets: z.object({
        added: z.array(z.string()).optional(),
        removed: z.array(z.string()).optional(),
        changed: z.array(z.string()).optional(),
      }).optional(),
    }).optional(),
    error: z.string().optional(),
    reverted: z.boolean().optional(),
    detail: z.string().optional(),
    manifest_hash: z.string().optional(),
    previous_hash: z.string().optional(),
    user_uuid: z.string().optional(),
    user_email: z.string().optional(),
    started_at: z.string().optional(),
    finished_at: z.string().optional(),
  }).optional(),
  config_drifted: z.boolean().optional(),
  config_diff: z.object({
    tools: z.object({
      added: z.array(z.string()).optional(),
      removed: z.array(z.string()).optional(),
      changed: z.array(z.string()).optional(),
    }).optional(),
    env: z.object({
      added: z.array(z.string()).optional(),
      removed: z.array(z.string()).optional(),
      changed: z.array(z.string()).optional(),
    }).optional(),
    secrets: z.object({
      added: z.array(z.string()).optional(),
      removed: z.array(z.string()).optional(),
      changed: z.array(z.string()).optional(),
    }).optional(),
  }).optional(),
  manifest: z.record(z.string(), z.unknown()).optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  resume_on_topoff: z.boolean().optional(),
  manifest_yaml: z.string().optional(),
  name: z.string().min(1).max(64).optional(),
  config_id: z.string().optional(),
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
  workspace_id: z.string().max(255).optional(),
  token: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for DigitalOcean agent session. Registered at `@swamp/digitalocean/agent-session`. */
export const model = {
  type: "@swamp/digitalocean/agent-session",
  version: "2026.11.14.1",
  upgrades: [
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.31.1",
      description: "Added: region",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.05.1",
      description: "Added: workspace_id",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.14.1",
      description: "Added: manifest_yaml",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "Agent Session resource state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a agent session",
      arguments: z.object({
        checkExists: z.boolean().describe(
          "If true, check whether a resource with this name already exists before creating and fail if it does (default: false)",
        ).optional(),
      }),
      execute: async (args: { checkExists?: boolean }, context: any) => {
        const g = context.globalArgs;
        const missing = ["config_id", "name"].filter((k) => g[k] === undefined);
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
            "/v2/agents/sessions",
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
        if (g.config_id !== undefined) body.config_id = g.config_id;
        if (g.resume_on_topoff !== undefined) {
          body.resume_on_topoff = g.resume_on_topoff;
        }
        if (g.region !== undefined) body.region = g.region;
        if (g.workspace_id !== undefined) body.workspace_id = g.workspace_id;
        const result = await create(
          "/v2/agents/sessions",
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
      description: "Get a agent session",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe(
          "The ID of the agent session",
        ),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const result = await read(
          "/v2/agents/sessions",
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
      description: "Update agent session attributes",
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
        const storedId = existing.session_id ?? existing.id;
        if (storedId === undefined || storedId === null) {
          throw new Error(
            "Stored state for " + instanceName +
              " has no session_id; run get with the resource ID first",
          );
        }
        const body: Record<string, unknown> = {};
        if (g.resume_on_topoff !== undefined) {
          body.resume_on_topoff = g.resume_on_topoff;
        }
        if (g.manifest_yaml !== undefined) body.manifest_yaml = g.manifest_yaml;
        const result = await update(
          "/v2/agents/sessions",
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
      description: "Delete the agent session",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe(
          "The ID of the agent session",
        ),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const { existed } = await remove(
          "/v2/agents/sessions",
          args.id,
          undefined,
          context.globalArgs.token,
        );
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.id.toString()).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource("state", instanceName, {
          id: args.id,
          session_id: args.id,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
    sync: {
      description: "Sync agent session state from DigitalOcean",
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
        const storedId = existing.session_id ?? existing.id;
        if (storedId === undefined || storedId === null) {
          throw new Error(
            "Stored state for " + instanceName +
              " has no session_id; run get with the resource ID first",
          );
        }
        const result = await tryRead(
          "/v2/agents/sessions",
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
          session_id: storedId,
          status: "not_found",
          syncedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
