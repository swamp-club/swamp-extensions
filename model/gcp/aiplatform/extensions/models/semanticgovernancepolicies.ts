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

// Auto-generated extension model for @swamp/gcp/aiplatform/semanticgovernancepolicies
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud Agent Platform SemanticGovernancePolicies.
 *
 * Represents a governance policy applied to a specific Agent and optionally a specific Tool within that Agent.
 *
 * Wraps the GCP resource as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createResource,
  deleteResource,
  type ExplicitGcpCredentials,
  getProjectId,
  isResourceNotFoundError,
  listResources,
  readResource,
  storeDeleted,
  updateResource,
} from "./_lib/gcp.ts";

/** Construct the fully-qualified resource name from parent and short name. */
function buildResourceName(parent: string, shortName: string): string {
  return `${parent}/semanticGovernancePolicies/${shortName}`;
}

const BASE_URL = "https://aiplatform.googleapis.com/";

const GET_CONFIG = {
  "id": "aiplatform.projects.locations.semanticGovernancePolicies.get",
  "path": "v1/{+name}",
  "httpMethod": "GET",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "name": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const INSERT_CONFIG = {
  "id": "aiplatform.projects.locations.semanticGovernancePolicies.create",
  "path": "v1/{+parent}/semanticGovernancePolicies",
  "httpMethod": "POST",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "ignoreConflicts": {
      "location": "query",
    },
    "parent": {
      "location": "path",
      "required": true,
    },
    "semanticGovernancePolicyId": {
      "location": "query",
    },
    "validateOnly": {
      "location": "query",
    },
  },
} as const;

const PATCH_CONFIG = {
  "id": "aiplatform.projects.locations.semanticGovernancePolicies.patch",
  "path": "v1/{+name}",
  "httpMethod": "PATCH",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "ignoreConflicts": {
      "location": "query",
    },
    "name": {
      "location": "path",
      "required": true,
    },
    "updateMask": {
      "location": "query",
    },
    "validateOnly": {
      "location": "query",
    },
  },
} as const;

const DELETE_CONFIG = {
  "id": "aiplatform.projects.locations.semanticGovernancePolicies.delete",
  "path": "v1/{+name}",
  "httpMethod": "DELETE",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "etag": {
      "location": "query",
    },
    "name": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const LIST_CONFIG = {
  "id": "aiplatform.projects.locations.semanticGovernancePolicies.list",
  "path": "v1/{+parent}/semanticGovernancePolicies",
  "httpMethod": "GET",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "pageSize": {
      "location": "query",
    },
    "pageToken": {
      "location": "query",
    },
    "parent": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "GCP OAuth2 access token; overrides GCP_ACCESS_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  credentialsJson: z.string().meta({ sensitive: true }).describe(
    "GCP service account JSON credentials; overrides GOOGLE_APPLICATION_CREDENTIALS_JSON environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  project: z.string().describe(
    "GCP project ID; overrides GCP_PROJECT / GOOGLE_CLOUD_PROJECT environment variables.",
  ).optional(),
  scopes: z.string().describe(
    "Comma-separated OAuth scopes to request when minting access tokens via gcloud. Defaults to the API's Discovery Document scopes.",
  ).optional(),
  quotaProject: z.string().describe(
    "GCP project ID for quota and billing attribution; sets the x-goog-user-project header. Overrides GOOGLE_CLOUD_QUOTA_PROJECT environment variable. Required for APIs like Cloud Identity when using user credentials.",
  ).optional(),
  apiEndpoint: z.string().describe(
    "Custom API endpoint for emulators; overrides GCP_API_ENDPOINT environment variable. Defaults to the service's production URL.",
  ).optional(),
  agent: z.string().describe(
    "Required. The name of the agent in Agent Registry that is affected by this policy. Format: `projects/{project}/locations/{location}/agents/{agent}`",
  ).optional(),
  agentResponseCustomization: z.object({
    denialMessage: z.string().describe(
      "Optional. Custom message shown to the end user when the policy check results in a denial. Use this to explain the rationale to the user. Max 1000 characters.",
    ).optional(),
  }).describe(
    "Optional. Settings for customizing the agent's response to end users when this policy is evaluated, such as messages displayed when the policy denies a request.",
  ).optional(),
  description: z.string().describe(
    "Optional. The description of the SemanticGovernancePolicy.",
  ).optional(),
  displayName: z.string().describe(
    "Optional. The user-defined name of the SemanticGovernancePolicy.",
  ).optional(),
  dryRun: z.boolean().describe(
    "Optional. If true, this policy is evaluated and its result is reported, but the policy is not enforced: a violation does not block the agent's action. Use this to validate a policy against real traffic before turning enforcement on. Defaults to `false`, meaning the policy is enforced. This setting applies only to this policy. If the SemanticGovernancePolicyEngine for the project is itself in dry run, every policy behaves as dry run regardless of this field.",
  ).optional(),
  mcpTools: z.array(z.object({
    mcpServer: z.string().describe(
      "Required. The resource name of the McpServer in Agent Registry that is affected by this policy. Format: `projects/{project}/locations/{location}/mcpServers/{mcp_server}`",
    ).optional(),
    tools: z.array(z.string()).describe(
      "Required. The resource names of the tools used by the Agent that is affected by this policy. Currently, exactly one tool must be specified.",
    ).optional(),
  })).describe("Optional. The McpTools that are affected by this policy.")
    .optional(),
  name: z.string().describe(
    "Identifier. Resource name of the SemanticGovernancePolicy.",
  ).optional(),
  naturalLanguageConstraint: z.string().describe(
    "Optional. The natural language constraint of the SemanticGovernancePolicy. Exactly one of this field and `tool_call_rule` must be set.",
  ).optional(),
  toolCallRule: z.object({
    expression: z.string().describe(
      'Required. The CEL expression, as written. It must evaluate to a boolean: `true` allows the call and `false` denies it. It reads an argument of the tool defined in `tool_definition` as `toolCall.`, and the text of the latest user turn that has text as `request.prompt`. An argument is readable only if its name is a valid CEL identifier, so an argument such as `user-id` can\'t be read. For example: `toolCall.amount <= 100 && toolCall.currency == "USD"`.',
    ).optional(),
    normalizedExpression: z.string().describe(
      "Output only. The expression the runtime evaluates: `expression` with each integer literal that is compared with a `DOUBLE` value rewritten as a double (for example, `100` becomes `100.0`). Equal to `expression` when nothing needs rewriting.",
    ).optional(),
    parameters: z.array(z.object({
      elementType: z.enum([
        "TYPE_UNSPECIFIED",
        "STRING",
        "INT",
        "DOUBLE",
        "BOOL",
        "TIMESTAMP",
        "LIST",
        "MESSAGE",
      ]).describe(
        "Output only. The type of the elements of a `LIST`: `STRING`, `INT`, `DOUBLE`, `BOOL`, or `TIMESTAMP`. Set only when `type` is `LIST`.",
      ).optional(),
      fields: z.array(z.record(z.string(), z.unknown())).describe(
        "Output only. The properties of an object that the expression reads. Set only when `type` is `MESSAGE`.",
      ).optional(),
      name: z.string().describe(
        "Output only. The argument's name in the tool's input schema. The expression reads a top-level argument as `toolCall.`, and a property of an object argument as `toolCall..`.",
      ).optional(),
      required: z.boolean().describe(
        "Output only. Whether the tool's input schema lists the argument as required. When `false`, a call can omit the argument or send it as null, so the expression must use `has()` before it reads the argument, for example `!has(toolCall.limit) || toolCall.limit <= 10`. When `true`, a call that omits the argument is blocked.",
      ).optional(),
      type: z.enum([
        "TYPE_UNSPECIFIED",
        "STRING",
        "INT",
        "DOUBLE",
        "BOOL",
        "TIMESTAMP",
        "LIST",
        "MESSAGE",
      ]).describe("Output only. The type the argument must have.").optional(),
    })).describe(
      "Output only. A declaration for each tool argument that `expression` reads, derived from `tool_definition`. Arguments the expression doesn't read are not declared and are not checked.",
    ).optional(),
    toolDefinition: z.record(z.string(), z.string()).describe(
      "Optional. The definition of the tool the rule governs, as the MCP server returns it in a `tools/list` result: an object with the tool's `name` and its `inputSchema`, a JSON Schema. `name` must match the tool in the policy's `mcp_tools`. The server reads `inputSchema` to derive `parameters`, and stores the definition so that an update can change `expression` alone. Other members of the object are kept but not read.",
    ).optional(),
  }).describe(
    "Optional. A rule, written in Common Expression Language (CEL), that allows or blocks each call the agent makes to the MCP tool named in `mcp_tools`. A policy that sets this field must have exactly one `mcp_tools` entry, and that entry's `tools` must list exactly one tool. Exactly one of this field and `natural_language_constraint` must be set.",
  ).optional(),
  ignoreConflicts: z.string().describe(
    "Optional. Optional. If true, the policy is saved without running the conflict check, even if it conflicts with other policies on its agent. `policy_analysis.state` is then SKIPPED, because the check didn't run. If false, the check runs when it's enabled for the project, and a conflict fails the operation. The check compares only policies that set `natural_language_constraint`. Set it after an operation failed with SEMANTIC_GOVERNANCE_POLICY_CONFLICTS_FOUND.",
  ).optional(),
  semanticGovernancePolicyId: z.string().describe(
    "Required. The ID to use for the SemanticGovernancePolicy, which will become the final component of the SemanticGovernancePolicy's resource name. This value may be up to 63 characters, and valid characters are `[a-z0-9-]`. The first character cannot be a number or hyphen. The last character must be a letter or a number.",
  ).optional(),
  location: z.string().describe(
    "The location for this resource (e.g., 'us', 'us-central1', 'europe-west1')",
  ).optional(),
});

const StateSchema = z.object({
  agent: z.string().optional(),
  agentIdentity: z.string().optional(),
  agentResponseCustomization: z.object({
    denialMessage: z.string(),
  }).partial().optional(),
  createTime: z.string().optional(),
  description: z.string().optional(),
  displayName: z.string().optional(),
  dryRun: z.boolean().optional(),
  etag: z.string().optional(),
  mcpTools: z.array(
    z.object({
      mcpServer: z.string(),
      tools: z.array(z.string()),
    }).partial(),
  ).optional(),
  name: z.string(),
  naturalLanguageConstraint: z.string().optional(),
  toolCallRule: z.object({
    expression: z.string(),
    normalizedExpression: z.string(),
    parameters: z.array(
      z.object({
        elementType: z.string(),
        fields: z.array(z.record(z.string(), z.unknown())),
        name: z.string(),
        required: z.boolean(),
        type: z.string(),
      }).partial(),
    ),
    toolDefinition: z.record(z.string(), z.unknown()),
  }).partial().optional(),
  updateTime: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).optional(),
  credentialsJson: z.string().meta({ sensitive: true }).optional(),
  project: z.string().optional(),
  scopes: z.string().optional(),
  quotaProject: z.string().optional(),
  apiEndpoint: z.string().optional(),
  agent: z.string().describe(
    "Required. The name of the agent in Agent Registry that is affected by this policy. Format: `projects/{project}/locations/{location}/agents/{agent}`",
  ).optional(),
  agentResponseCustomization: z.object({
    denialMessage: z.string().describe(
      "Optional. Custom message shown to the end user when the policy check results in a denial. Use this to explain the rationale to the user. Max 1000 characters.",
    ).optional(),
  }).describe(
    "Optional. Settings for customizing the agent's response to end users when this policy is evaluated, such as messages displayed when the policy denies a request.",
  ).optional(),
  description: z.string().describe(
    "Optional. The description of the SemanticGovernancePolicy.",
  ).optional(),
  displayName: z.string().describe(
    "Optional. The user-defined name of the SemanticGovernancePolicy.",
  ).optional(),
  dryRun: z.boolean().describe(
    "Optional. If true, this policy is evaluated and its result is reported, but the policy is not enforced: a violation does not block the agent's action. Use this to validate a policy against real traffic before turning enforcement on. Defaults to `false`, meaning the policy is enforced. This setting applies only to this policy. If the SemanticGovernancePolicyEngine for the project is itself in dry run, every policy behaves as dry run regardless of this field.",
  ).optional(),
  mcpTools: z.array(z.object({
    mcpServer: z.string().describe(
      "Required. The resource name of the McpServer in Agent Registry that is affected by this policy. Format: `projects/{project}/locations/{location}/mcpServers/{mcp_server}`",
    ).optional(),
    tools: z.array(z.string()).describe(
      "Required. The resource names of the tools used by the Agent that is affected by this policy. Currently, exactly one tool must be specified.",
    ).optional(),
  })).describe("Optional. The McpTools that are affected by this policy.")
    .optional(),
  name: z.string().describe(
    "Identifier. Resource name of the SemanticGovernancePolicy.",
  ).optional(),
  naturalLanguageConstraint: z.string().describe(
    "Optional. The natural language constraint of the SemanticGovernancePolicy. Exactly one of this field and `tool_call_rule` must be set.",
  ).optional(),
  toolCallRule: z.object({
    expression: z.string().describe(
      'Required. The CEL expression, as written. It must evaluate to a boolean: `true` allows the call and `false` denies it. It reads an argument of the tool defined in `tool_definition` as `toolCall.`, and the text of the latest user turn that has text as `request.prompt`. An argument is readable only if its name is a valid CEL identifier, so an argument such as `user-id` can\'t be read. For example: `toolCall.amount <= 100 && toolCall.currency == "USD"`.',
    ).optional(),
    normalizedExpression: z.string().describe(
      "Output only. The expression the runtime evaluates: `expression` with each integer literal that is compared with a `DOUBLE` value rewritten as a double (for example, `100` becomes `100.0`). Equal to `expression` when nothing needs rewriting.",
    ).optional(),
    parameters: z.array(z.object({
      elementType: z.enum([
        "TYPE_UNSPECIFIED",
        "STRING",
        "INT",
        "DOUBLE",
        "BOOL",
        "TIMESTAMP",
        "LIST",
        "MESSAGE",
      ]).describe(
        "Output only. The type of the elements of a `LIST`: `STRING`, `INT`, `DOUBLE`, `BOOL`, or `TIMESTAMP`. Set only when `type` is `LIST`.",
      ).optional(),
      fields: z.array(z.record(z.string(), z.unknown())).describe(
        "Output only. The properties of an object that the expression reads. Set only when `type` is `MESSAGE`.",
      ).optional(),
      name: z.string().describe(
        "Output only. The argument's name in the tool's input schema. The expression reads a top-level argument as `toolCall.`, and a property of an object argument as `toolCall..`.",
      ).optional(),
      required: z.boolean().describe(
        "Output only. Whether the tool's input schema lists the argument as required. When `false`, a call can omit the argument or send it as null, so the expression must use `has()` before it reads the argument, for example `!has(toolCall.limit) || toolCall.limit <= 10`. When `true`, a call that omits the argument is blocked.",
      ).optional(),
      type: z.enum([
        "TYPE_UNSPECIFIED",
        "STRING",
        "INT",
        "DOUBLE",
        "BOOL",
        "TIMESTAMP",
        "LIST",
        "MESSAGE",
      ]).describe("Output only. The type the argument must have.").optional(),
    })).describe(
      "Output only. A declaration for each tool argument that `expression` reads, derived from `tool_definition`. Arguments the expression doesn't read are not declared and are not checked.",
    ).optional(),
    toolDefinition: z.record(z.string(), z.string()).describe(
      "Optional. The definition of the tool the rule governs, as the MCP server returns it in a `tools/list` result: an object with the tool's `name` and its `inputSchema`, a JSON Schema. `name` must match the tool in the policy's `mcp_tools`. The server reads `inputSchema` to derive `parameters`, and stores the definition so that an update can change `expression` alone. Other members of the object are kept but not read.",
    ).optional(),
  }).describe(
    "Optional. A rule, written in Common Expression Language (CEL), that allows or blocks each call the agent makes to the MCP tool named in `mcp_tools`. A policy that sets this field must have exactly one `mcp_tools` entry, and that entry's `tools` must list exactly one tool. Exactly one of this field and `natural_language_constraint` must be set.",
  ).optional(),
  ignoreConflicts: z.string().describe(
    "Optional. Optional. If true, the policy is saved without running the conflict check, even if it conflicts with other policies on its agent. `policy_analysis.state` is then SKIPPED, because the check didn't run. If false, the check runs when it's enabled for the project, and a conflict fails the operation. The check compares only policies that set `natural_language_constraint`. Set it after an operation failed with SEMANTIC_GOVERNANCE_POLICY_CONFLICTS_FOUND.",
  ).optional(),
  semanticGovernancePolicyId: z.string().describe(
    "Required. The ID to use for the SemanticGovernancePolicy, which will become the final component of the SemanticGovernancePolicy's resource name. This value may be up to 63 characters, and valid characters are `[a-z0-9-]`. The first character cannot be a number or hyphen. The last character must be a letter or a number.",
  ).optional(),
  location: z.string().describe(
    "The location for this resource (e.g., 'us', 'us-central1', 'europe-west1')",
  ).optional(),
});

const _credentialKeys = new Set([
  "accessToken",
  "credentialsJson",
  "project",
  "scopes",
  "quotaProject",
  "apiEndpoint",
]);

function _buildGcpCredentials(
  g: Record<string, unknown>,
): ExplicitGcpCredentials {
  return {
    accessToken: g.accessToken as string | undefined,
    credentialsJson: g.credentialsJson as string | undefined,
    project: g.project as string | undefined,
    scopes: typeof g.scopes === "string"
      ? g.scopes.split(",").map((s: string) => s.trim())
      : undefined,
    quotaProject: g.quotaProject as string | undefined,
  };
}

/** Swamp extension model for Google Cloud Agent Platform SemanticGovernancePolicies. Registered at `@swamp/gcp/aiplatform/semanticgovernancepolicies`. */
export const model = {
  type: "@swamp/gcp/aiplatform/semanticgovernancepolicies",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.07.21.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.12.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.04.1",
      description: "Added: agentResponseCustomization",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.03.1",
      description: "Added: dryRun",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.11.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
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
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.12.1",
      description: "Added: ignoreConflicts",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.15.1",
      description: "Added: toolCallRule",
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
      description:
        "Represents a governance policy applied to a specific Agent and optionally a s...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a semanticGovernancePolicies",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["parent"] = `projects/${projectId}/locations/${
          String(g["location"] ?? "")
        }`;
        const body: Record<string, unknown> = {};
        if (g["agent"] !== undefined) body["agent"] = g["agent"];
        if (g["agentResponseCustomization"] !== undefined) {
          body["agentResponseCustomization"] = g["agentResponseCustomization"];
        }
        if (g["description"] !== undefined) {
          body["description"] = g["description"];
        }
        if (g["displayName"] !== undefined) {
          body["displayName"] = g["displayName"];
        }
        if (g["dryRun"] !== undefined) body["dryRun"] = g["dryRun"];
        if (g["mcpTools"] !== undefined) body["mcpTools"] = g["mcpTools"];
        if (g["name"] !== undefined) body["name"] = g["name"];
        if (g["naturalLanguageConstraint"] !== undefined) {
          body["naturalLanguageConstraint"] = g["naturalLanguageConstraint"];
        }
        if (g["toolCallRule"] !== undefined) {
          body["toolCallRule"] = g["toolCallRule"];
        }
        if (g["ignoreConflicts"] !== undefined) {
          params["ignoreConflicts"] = String(g["ignoreConflicts"]);
        }
        if (g["semanticGovernancePolicyId"] !== undefined) {
          params["semanticGovernancePolicyId"] = String(
            g["semanticGovernancePolicyId"],
          );
        }
        if (g["name"] !== undefined) {
          params["name"] = buildResourceName(
            `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
            String(g["name"]),
          );
        }
        const result = await createResource(
          baseUrl,
          INSERT_CONFIG,
          params,
          body,
          GET_CONFIG,
          undefined,
          {
            listConfig: LIST_CONFIG,
            listParams: {
              "parent": `projects/${projectId}/locations/${
                String(g["location"] ?? "")
              }`,
            },
            matchField: "displayName",
            matchValue: String(g["displayName"] ?? ""),
          },
          credentials,
        ) as StateData;
        const instanceName = ((g.name ?? result.name)?.toString() ?? "current")
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a semanticGovernancePolicies",
      arguments: z.object({
        identifier: z.string().describe(
          "The name of the semanticGovernancePolicies",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["name"] = buildResourceName(
          `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
          args.identifier,
        );
        const result = await readResource(
          baseUrl,
          GET_CONFIG,
          params,
          credentials,
        ) as StateData;
        const instanceName =
          ((g.name ?? result.name)?.toString() ?? args.identifier).replace(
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
      description: "Update semanticGovernancePolicies attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific semanticGovernancePolicies by name (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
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
          throw new Error(
            "No existing state found - run create, get, or list first",
          );
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const params: Record<string, string> = { project: projectId };
        const existingName = existing["name"]?.toString();
        if (existingName && existingName.includes("/")) {
          params["name"] = existingName;
        } else {
          params["name"] = buildResourceName(
            `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
            existingName ?? g["name"]?.toString() ?? "",
          );
        }
        const body: Record<string, unknown> = {};
        if (g["agent"] !== undefined) body["agent"] = g["agent"];
        if (g["agentResponseCustomization"] !== undefined) {
          body["agentResponseCustomization"] = g["agentResponseCustomization"];
        }
        if (g["description"] !== undefined) {
          body["description"] = g["description"];
        }
        if (g["displayName"] !== undefined) {
          body["displayName"] = g["displayName"];
        }
        if (g["dryRun"] !== undefined) body["dryRun"] = g["dryRun"];
        if (g["mcpTools"] !== undefined) body["mcpTools"] = g["mcpTools"];
        if (g["naturalLanguageConstraint"] !== undefined) {
          body["naturalLanguageConstraint"] = g["naturalLanguageConstraint"];
        }
        if (g["toolCallRule"] !== undefined) {
          body["toolCallRule"] = g["toolCallRule"];
        }
        const updateMaskKeys = Object.keys(body);
        if (updateMaskKeys.length > 0) {
          params["updateMask"] = updateMaskKeys.join(",");
        }
        for (const key of Object.keys(existing)) {
          if (
            key === "fingerprint" || key === "labelFingerprint" ||
            key === "etag" || key.endsWith("Fingerprint")
          ) {
            body[key] = existing[key];
          }
        }
        const result = await updateResource(
          baseUrl,
          PATCH_CONFIG,
          params,
          body,
          GET_CONFIG,
          undefined,
          credentials,
        ) as StateData;
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete the semanticGovernancePolicies",
      arguments: z.object({
        identifier: z.string().describe(
          "The name of the semanticGovernancePolicies",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["name"] = buildResourceName(
          `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
          args.identifier,
        );
        const { existed } = await deleteResource(
          baseUrl,
          DELETE_CONFIG,
          params,
          credentials,
        );
        const instanceName = (g.name?.toString() ?? args.identifier).replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(context, {
          config: DELETE_CONFIG,
          params,
          idPaths: { "name": ["name"] },
          instanceName,
        }, {
          identifier: args.identifier,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
      },
    },
    sync: {
      description: "Sync semanticGovernancePolicies state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific semanticGovernancePolicies by name (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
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
          throw new Error(
            "No existing state found - run create, get, or list first",
          );
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        try {
          const params: Record<string, string> = { project: projectId };
          const existingName = existing.name?.toString();
          if (existingName && existingName.includes("/")) {
            params["name"] = existingName;
          } else {
            const shortName = existingName ?? g["name"]?.toString();
            if (!shortName) throw new Error("No identifier found");
            params["name"] = buildResourceName(
              `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
              shortName,
            );
          }
          const result = await readResource(
            baseUrl,
            GET_CONFIG,
            params,
            credentials,
          ) as StateData;
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        } catch (error: unknown) {
          if (isResourceNotFoundError(error)) {
            const handle = await context.writeResource("state", instanceName, {
              status: "not_found",
              syncedAt: new Date().toISOString(),
            });
            return { dataHandles: [handle] };
          }
          throw error;
        }
      },
    },
    list: {
      description: "List semanticGovernancePolicies resources",
      arguments: z.object({
        pageSize: z.number().describe(
          "Optional. The list page size. If zero, a default page size of 10 is used.",
        ).optional(),
        maxPages: z.number().describe(
          "Maximum number of pages to fetch (default: 10)",
        ).optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["parent"] = `projects/${projectId}/locations/${
          String(g["location"] ?? "")
        }`;
        if (args["pageSize"] !== undefined) {
          params["pageSize"] = String(args["pageSize"]);
        }
        const { items, nextPageToken } = await listResources(
          baseUrl,
          LIST_CONFIG,
          params,
          "semanticGovernancePolicies",
          (args.maxPages as number | undefined) ?? 10,
          credentials,
        );
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i] as StateData;
          const instanceName = (item.name?.toString() ?? String(i)).replace(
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
        return { dataHandles, result: { count: items.length, nextPageToken } };
      },
    },
  },
};
