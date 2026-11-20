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

// Auto-generated extension model for @swamp/digitalocean/harness-runtime-session
// Do not edit manually. Re-generate with: deno task generate:digitalocean

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a DigitalOcean harness runtime session.
 *
 * Wraps the `/v2/harness-runtime/sessions` API as a swamp model so create, get, update,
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
    "A partial agent manifest, as a YAML string, that holds only the sections to change. Can't\nbe combined with `resume_on_topoff`. Requires session settings updates to be enabled for\nyour team (`403` otherwise).\n\nSupported sections are `tools`, `env`, and `secrets`. Sections you omit are not changed.\nAny other top-level key returns `400`, including `model` (to change the model, set\n`HARNESS_INFERENCE_MODEL` in `env`) and `permissions` (can't be changed on an existing\nsession).\n\nEach section you include replaces that section in full:\n\n- `tools`: the complete list of tools for the session. Only Action Gateway tools\n  (`do.actions` entries) can be added, removed, or changed. Custom MCP servers can't be\n  changed on an existing session: include the session's current custom MCP servers\n  exactly as they are. Adding, removing, or changing one returns `422`. To remove all Action Gateway tools from a session that has no custom\n  MCP servers, send `tools: []`. `tools: null` returns `400`.\n- `env`: the complete set of environment variables, as name-value pairs. A variable you\n  leave out is removed. `env: {}` removes all variables; `env: null` returns `400`.\n- `secrets`: the complete set of secrets, as name-value pairs. A secret you leave out is\n  removed. For each secret, set the value to a string to add or rotate it, or to `{}` to\n  keep its current value. A `null` value returns `400`.\n\n**Changing the model.** The only way to change a session's model is through `env`. Set\n`HARNESS_INFERENCE_MODEL` to a DigitalOcean Serverless Inference model ID, or to\n`router:<name>` for an inference router. This works\nonly on sessions created with `HARNESS_INFERENCE_MODEL` set and without their own\ninference endpoint. Adding, removing, or changing the key on any other session, or moving\na session to its own endpoint, returns `422`. A malformed value (empty, multi-line, or over\n256 bytes) returns `400`. Whether the model exists is not checked when you send the\nrequest; an unknown model fails on the agent's next turn.\n\n**Reserved keys.** `HARNESS_INFERENCE_API_KEY` and `HARNESS_INFERENCE_BASE_URL` are\nmanaged by the platform: include them with their current values, or the request returns\n`422`. Framework keys can't be changed either (`422`). Secrets that are not plain values\n(such as URL-bound or OAuth secrets) can't be changed on an existing session (`422`).\n\nExample that changes the model, keeps one secret, and rotates another. Because each\nsection is a full replacement, the example assumes the session has no other env\nvariables or secrets:\n\n```yaml\nenv:\n  HARNESS_INFERENCE_MODEL: llama3.3-70b-instruct\n  LOG_LEVEL: info\nsecrets:\n  GITHUB_TOKEN: {}\n  JIRA_API_TOKEN: new-token-value\n```",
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

/** Swamp extension model for DigitalOcean harness runtime session. Registered at `@swamp/digitalocean/harness-runtime-session`. */
export const model = {
  type: "@swamp/digitalocean/harness-runtime-session",
  version: "2026.11.20.1",
  upgrades: [
    {
      toVersion: "2026.11.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "Harness Runtime Session resource state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a harness runtime session",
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
            "/v2/harness-runtime/sessions",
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
          "/v2/harness-runtime/sessions",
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
      description: "Get a harness runtime session",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe(
          "The ID of the harness runtime session",
        ),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const result = await read(
          "/v2/harness-runtime/sessions",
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
      description: "Update harness runtime session attributes",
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
          "/v2/harness-runtime/sessions",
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
      description: "Delete the harness runtime session",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe(
          "The ID of the harness runtime session",
        ),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const { existed } = await remove(
          "/v2/harness-runtime/sessions",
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
      description: "Sync harness runtime session state from DigitalOcean",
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
          "/v2/harness-runtime/sessions",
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
