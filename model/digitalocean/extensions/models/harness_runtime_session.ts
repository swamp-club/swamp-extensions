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
  storeDeleted,
  tryFindByField,
  tryRead,
  update,
} from "./_lib/digitalocean.ts";

const GlobalArgsSchema = z.object({
  resume_on_topoff: z.boolean().describe(
    "Opt the new session in to automatic resumption when the team's prepayment balance is restored. Defaults to false. Session-scoped, not config-scoped: the referenced config never confers this, so one shared config cannot enrol every session created from it. Omit to leave the default (or to let the ?resume_on_topoff= query parameter supply it).",
  ).optional(),
  name: z.string().min(1).max(64).describe(
    "Session name, independent of the config name. Must satisfy the existing environment-spec metadata.name rules and must not be UUID-shaped.",
  ),
  keep_warm: z.boolean().describe(
    "Whether the session is exempt from idle auto-pause, replacing the value set when the session was created. Setting it to `true` doesn't resume a paused session and doesn't stop a pause that is already running; setting it to `false` starts a full idle timeout from the time of the request, and a running agent turn still defers the pause. Returns `409` when the session has `idle_timeout_seconds` set. A fork of the session inherits the current value. Changing `keep_warm` must be enabled for your team (`403` otherwise). Can't be combined with `manifest_yaml`.",
  ).optional(),
  manifest_yaml: z.string().describe(
    "A partial agent manifest, as a YAML string, that holds only the sections to change. Can't\nbe combined with `resume_on_topoff`. Requires session settings updates to be enabled for\nyour team (`403` otherwise).\n\nSupported sections are `tools`, `env`, `secrets`, `egress`, `permissions`, and `skills`.\nSections you omit are not changed. Any other top-level key returns `400`, including `model`\n(set the model in `env` instead; see **Changing the model**).\n\nEach section you include replaces that section in full:\n\n- `tools`: the complete list of tools for the session. Action Gateway tools\n  (`do.actions` entries) can be added, removed, or changed. A custom MCP server can be\n  added, modified, or removed only where the session's `mutability.custom_tools` is\n  `true`; otherwise the request returns `409`. Include the session's current custom MCP\n  servers exactly as they are unless you are changing them. A server with `auth` that is\n  added, moved to another `url`, or given another secret slot needs its secret's value in\n  the same request, or a URL-bound secret that covers its `url`; otherwise the request\n  returns `400`. To remove all Action Gateway tools from a session that has no custom MCP\n  servers, send `tools: []`. `tools: null` returns `400`.\n- `env`: the complete set of environment variables, as name-value pairs. A variable you\n  leave out is removed. `env: {}` removes all variables; `env: null` returns `400`.\n- `secrets`: the complete set of secrets, as name-value pairs. A secret you leave out is\n  removed. For each secret, set the value to a string to add or rotate it, or to `{}` to\n  keep its current value. URL-bound and OAuth secrets also accept an object; see\n  **URL-bound secrets** and **Switching an OAuth connection**. A `null` value returns\n  `400`.\n- `egress`: the complete egress allowlist, as an object with `allow_hosts` (hostnames) and\n  `allow_ips` (exact IPv4 or IPv6 addresses, not CIDR ranges). Only this object form is\n  supported in an update. It replaces the session's\n  current allowlist: a host or IP address you leave out is removed. Leave out `vpc_uuid`\n  and `subnet_uuid` to keep the session's current VPC, or set them to their current values.\n  A different value returns `422`. See **Egress**.\n- `permissions`: the complete permission policy, `default` and the full `rules` list,\n  with the same fields as at session creation. A rule you leave out is removed.\n  `permissions: {}` removes the policy (the agent's built-in default applies);\n  `permissions: null` returns `400`. What can change depends on the session's agent, and\n  `permissions.filesystem` and `permissions.network` can't be changed. Removing a rule is\n  a change too: a rule of a type the agent can't change must be kept, so `{}` returns\n  `409` while the policy has one. If any change\n  can't be applied on the agent, the request returns `409` and nothing is applied; the\n  error message names the unsupported changes so you can remove them and send the update\n  again. Sessions created before live permissions updates were released return `409`.\n- `skills`: the complete list of inline skills, with the same fields and limits as at\n  session creation. A skill you leave out is removed. `skills: []` removes every skill;\n  `skills: null` returns `400`. The same skills in a different order are not a change.\n  Supported on `claude-code`, `codex`, and `opencode` sessions (`409` otherwise), and must\n  be enabled for your team (`403` otherwise). The agent reloads its skills without a\n  restart. If the agent refuses them (for example, a skill named like one the session's\n  repository already ships), the update ends in `FAILED` with `error` set to\n  `update_failed` and the session keeps its previous skills: rename the skill and send the\n  update again. Only an agent that can't reload skills on a running session ends with\n  `requires_new_session`.\n\n**URL-bound secrets.** The egress proxy sends a URL-bound secret only to requests that\nmatch its `url`; the agent never receives the value. An update to a URL-bound secret\ndoesn't restart the agent. In `secrets`, you can:\n\n- Rotate the value: set the secret to the new value as a string. Its `url` and `scheme`\n  don't change.\n- Move it to another URL or scheme: set it to `{value, url, scheme}`. A new host or path,\n  or a change to `scheme: raw`, requires `value` (`400` otherwise). Sending the current\n  `value`, `url`, and `scheme` again is not a change.\n- Add one: set it to `{value, url}`. `scheme` is optional and defaults to `bearer`\n  (`Authorization: Bearer <value>`); `raw` sends the value exactly as stored.\n- Bind an existing plain secret to a URL: set it to `{url}`. The secret keeps its current\n  value.\n- Keep one unchanged: set it to `{}`.\n- Remove one: leave it out of `secrets`.\n\n`url` must use `https://` and name an exact hostname (no wildcards, IP addresses, or\n`localhost`), with an optional path and no port, query, or fragment. A session can have up\nto 16 URL-bound secrets, fewer if it has storage mounts, which count toward the same limit. A URL-bound secret can't be changed back to a plain secret. If\nthe session has an egress allowlist, the secret's host is added to it. After a rollback or\nfork, a URL-bound secret that was moved off its agent config's URL can need its value\nagain: the request returns `409` until you send `value`.\n\n**Egress.** `egress` changes the hosts and IP addresses the session can reach. The new\nallowlist takes effect on the session's next outbound connection, without an agent\nrestart. Connections that are already open stay open, including connections to a host you\nremoved. Only `allow_hosts` and `allow_ips` can change; the VPC is fixed when the session\nis created. A session created with unrestricted egress and no URL-bound secrets can't gain\nan allowlist: the update ends in `FAILED` with `error` set to `requires_new_session`.\n\n**Switching an OAuth connection.** An OAuth secret that was created with `actor` can move\nto another connection of the same provider: set it to `{source: oauth, provider, actor}`\nwith the new connection's `user_id` as `actor`; leaving out `provider` or `actor` returns\n`400`. The connection must be active and owned by you, except when you switch back to the\nconnection the agent config names. Another team member's connection returns `400`.\nSwitching OAuth connections must be enabled for your team (`403` otherwise). The agent\nrestarts to read the new token. Sending the connection the secret already uses is not a\nchange. Adding or removing an OAuth secret, changing its provider, or switching one that\nwas created without `actor` returns `422`.\nThis example switches `GITHUB_TOKEN` to the connection `github2` and assumes the session\nhas no other secrets:\n\n```yaml\nsecrets:\n  GITHUB_TOKEN:\n    source: oauth\n    provider: github\n    actor: github2\n```\n\n**Changing the model.** You change a session's model through `env`. The key to set depends\non the model endpoint the session was created with:\n\n- DigitalOcean Serverless Inference (created with `HARNESS_INFERENCE_MODEL` and without\n  `OPENAI_BASE_URL`, `ANTHROPIC_BASE_URL`, or an `ANTHROPIC_API_KEY` secret): set\n  `HARNESS_INFERENCE_MODEL` to a Serverless Inference model ID, or to `router:<name>` for\n  an inference router. Removing the key, or moving the session to its own endpoint,\n  returns `422`. Adding the key to a session that was created without it also returns\n  `422`.\n- Your own OpenAI-compatible endpoint (created with `OPENAI_BASE_URL`): set `MODEL`. The\n  session reads `MODEL` before `OPENAI_MODEL`, so set `OPENAI_MODEL` only if the session\n  uses it and doesn't have `MODEL`.\n- Your own Anthropic endpoint (created with `ANTHROPIC_BASE_URL`), or the Anthropic API\n  (created with an `ANTHROPIC_API_KEY` secret and no base URL): set `ANTHROPIC_MODEL`. The\n  session reads `ANTHROPIC_MODEL` before `MODEL`.\n\nOn a session that uses its own endpoint, the following rules also apply:\n\n- Removing the model key makes the agent use its default model for that endpoint.\n- The model provider and the base URL (`OPENAI_BASE_URL` or `ANTHROPIC_BASE_URL`) can't be\n  changed (`422`). Include the base URL with its current value.\n- The provider API key (`OPENAI_API_KEY` or `ANTHROPIC_API_KEY`) can only be rotated: set\n  it to the new value as a string, or to `{}` to keep it. Removing it, adding it to a\n  session that was created without it, or changing its `url` or `scheme` returns `422`.\n  If the key is URL-bound, rotating it follows the URL-bound secret rules: the agent isn't\n  restarted, and URL-bound secret updates must be enabled for your team (`403`\n  otherwise).\n\nA model name can't be empty, start or end with whitespace, span more than one line, be\nlonger than 256 bytes, or contain ` #` or `: ` (`400`). Whether the endpoint serves the\nmodel is not checked when you send the request; an unknown model fails on the agent's next\nturn.\n\n**Reserved keys.** `HARNESS_INFERENCE_API_KEY` and `HARNESS_INFERENCE_BASE_URL` are\nmanaged by the platform: include them with their current values, or the request returns\n`422`. Framework keys can't be changed either (`422`). Mount-only secrets (`env: false`)\ncan't be changed on an existing session: set them to `{}` (`422` otherwise). Set an OAuth\nsecret to `{}` unless you switch its connection.\n\nExample that changes the model, keeps one secret, and rotates another. Because each\nsection is a full replacement, the example assumes the session has no other env\nvariables or secrets:\n\n```yaml\nenv:\n  HARNESS_INFERENCE_MODEL: llama3.3-70b-instruct\n  LOG_LEVEL: info\nsecrets:\n  GITHUB_TOKEN: {}\n  JIRA_API_TOKEN: new-token-value\n```\n\nExample that changes the model and rotates the provider API key of a session that was\ncreated with its own OpenAI-compatible endpoint. The example assumes the session has no\nother env variables or secrets:\n\n```yaml\nenv:\n  OPENAI_BASE_URL: https://llm.example.com/v1\n  MODEL: my-model-v2\nsecrets:\n  OPENAI_API_KEY: new-api-key\n```\n\nExample that keeps one URL-bound secret, moves another to a new URL, and replaces the\negress allowlist. The example assumes the session has no other secrets:\n\n```yaml\nsecrets:\n  GITHUB_TOKEN: {}\n  JIRA_API_TOKEN:\n    value: new-token-value\n    url: https://example.atlassian.net/rest/api/3\negress:\n  allow_hosts:\n    - api.github.com\n    - example.atlassian.net\n  allow_ips:\n    - 203.0.113.10\n```",
  ).optional(),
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
      egress: z.object({
        mode: z.string().optional(),
        added: z.array(z.string()).optional(),
        removed: z.array(z.string()).optional(),
      }).optional(),
      permissions: z.object({
        default: z.string().optional(),
        rules: z.object({
          added: z.array(z.string()).optional(),
          removed: z.array(z.string()).optional(),
          changed: z.array(z.string()).optional(),
        }).optional(),
      }).optional(),
      skills: z.object({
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
    egress: z.object({
      mode: z.string().optional(),
      added: z.array(z.string()).optional(),
      removed: z.array(z.string()).optional(),
    }).optional(),
    permissions: z.object({
      default: z.string().optional(),
      rules: z.object({
        added: z.array(z.string()).optional(),
        removed: z.array(z.string()).optional(),
        changed: z.array(z.string()).optional(),
      }).optional(),
    }).optional(),
    skills: z.object({
      added: z.array(z.string()).optional(),
      removed: z.array(z.string()).optional(),
      changed: z.array(z.string()).optional(),
    }).optional(),
  }).optional(),
  manifest: z.record(z.string(), z.unknown()).optional(),
  mutability: z.object({
    model: z.boolean().optional(),
    env: z.boolean().optional(),
    secrets: z.boolean().optional(),
    tools: z.boolean().optional(),
    permissions: z.boolean().optional(),
    egress: z.boolean().optional(),
    system_prompt: z.boolean().optional(),
    custom_tools: z.boolean().optional(),
    skills: z.boolean().optional(),
  }).optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  resume_on_topoff: z.boolean().optional(),
  name: z.string().min(1).max(64).optional(),
  keep_warm: z.boolean().optional(),
  manifest_yaml: z.string().optional(),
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
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.11.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.24.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.25.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.26.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.08.1",
      description: "Added: keep_warm",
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
        if (g.name !== undefined) body.name = g.name;
        if (g.keep_warm !== undefined) body.keep_warm = g.keep_warm;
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
        return await storeDeleted(context, {
          id: args.id,
          idField: "session_id",
          nameField: "name",
          instanceName,
        }, {
          id: args.id,
          session_id: args.id,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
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
