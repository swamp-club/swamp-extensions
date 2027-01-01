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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-mcp-authorization-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/mcpAuthorizationPolicies.
 *
 * An MCP authorization policy resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpAuthorizationPolicies/{mcpAuthorizationPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpAuthorizationPolicies/{mcpAuthorizationPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpAuthorizationPolicies/{mcpAuthorizationPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
  },
  "list:listByInstanceResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpAuthorizationPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType": "instances/mcpAuthorizationPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpAuthorizationPolicies/{mcpAuthorizationPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "mcpAuthorizationPolicyName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties",
        "2024-11-01",
        null,
      ],
      [
        "properties.policies",
        "2024-11-01",
        null,
      ],
      [
        "properties.policies[].action",
        "2024-11-01",
        null,
      ],
      [
        "properties.policies[].principal",
        "2024-11-01",
        null,
      ],
      [
        "properties.policies[].principal.principalType",
        "2024-11-01",
        null,
      ],
      [
        "properties.policies[].resources",
        "2024-11-01",
        null,
      ],
      [
        "properties.policies[].context",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const McpAuthorizationPrincipalInput = z.looseObject({
  "principalType": z.string().describe(
    "The type of principal selector. Known values: Identities, Role.",
  ),
});

const McpAuthorizationPolicyRuleInput = z.object({
  "action": z.string().describe(
    "The action authorized by the rule. Known values: ToolCall.",
  ),
  "principal": McpAuthorizationPrincipalInput.describe(
    "The principal selector that must match the caller.",
  ),
  "resources": z.array(z.string()).describe(
    "The MCP tool names authorized by the rule.",
  ),
  "context": z.record(z.string(), z.unknown().nullable()).describe(
    "Additional values that must match the tool call context.",
  ).nullish(),
});

const McpAuthorizationPolicyPropertiesInput = z.object({
  "policies": z.array(McpAuthorizationPolicyRuleInput).describe(
    "The allow rules evaluated for MCP tool calls.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const McpAuthorizationIdentitiesPrincipalCreate: z.ZodType = z.object({
  "principalType": z.literal("Identities"),
  "identities": z.array(z.string()).nullish(),
});

const McpAuthorizationRolePrincipalCreate: z.ZodType = z.object({
  "principalType": z.literal("Role"),
  "role": z.string().nullish(),
});

const McpAuthorizationPrincipalCreate: z.ZodType = z.union([
  McpAuthorizationIdentitiesPrincipalCreate,
  McpAuthorizationRolePrincipalCreate,
  z.object({
    "principalType": z.string().nullish(),
  }),
]);

const McpAuthorizationPolicyRuleCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "principal": McpAuthorizationPrincipalCreate.nullish(),
  "resources": z.array(z.string()).nullish(),
  "context": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const McpAuthorizationPolicyPropertiesCreate: z.ZodType = z.object({
  "policies": z.array(McpAuthorizationPolicyRuleCreate).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const McpAuthorizationPrincipal = z.looseObject({
  "principalType": z.string().describe("The type of principal selector.")
    .nullish(),
});

const McpAuthorizationPolicyRule = z.looseObject({
  "action": z.string().describe("The action authorized by the rule.").nullish(),
  "principal": McpAuthorizationPrincipal.describe(
    "The principal selector that must match the caller.",
  ).nullish(),
  "resources": z.array(z.string()).describe(
    "The MCP tool names authorized by the rule.",
  ).nullish(),
  "context": z.record(z.string(), z.unknown().nullable()).describe(
    "Additional values that must match the tool call context.",
  ).nullish(),
});

const McpAuthorizationPolicyProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "policies": z.array(McpAuthorizationPolicyRule).describe(
    "The allow rules evaluated for MCP tool calls.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const McpAuthorizationPolicyResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the MCP authorization policy resource.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": McpAuthorizationPolicyProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": McpAuthorizationPolicyPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "instanceName": z.string().describe("Path parameter instanceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the instance-mcp-authorization-policy (path parameter mcpAuthorizationPolicyName).",
  ).optional(),
  "properties": McpAuthorizationPolicyPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/mcpAuthorizationPolicies. Registered at `@swamp/azure/iotoperations/instance-mcp-authorization-policy`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-mcp-authorization-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.IoTOperations/instances/mcpAuthorizationPolicies as last read from Azure",
      schema: McpAuthorizationPolicyResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description:
        "A instance-mcp-authorization-policy found by list, named from its ARM ID",
      schema: McpAuthorizationPolicyResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-mcp-authorization-policy, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description: "Get a McpAuthorizationPolicyResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the instance-mcp-authorization-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a McpAuthorizationPolicyResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-mcp-authorization-policy resources; each is stored as an item named from its ARM ID. Operations: listByInstanceResource.",
      arguments: z.object({
        listOperation: z.enum(["listByInstanceResource"]).default(
          "listByInstanceResource",
        )
          .describe("Which list operation to call"),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
  },
};
