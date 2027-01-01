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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-mcp-server-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/mcpServerConnections.
 *
 * An MCP server connection resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpServerConnections/{mcpServerConnectionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpServerConnections/{mcpServerConnectionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpServerConnections/{mcpServerConnectionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpServerConnections",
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
    "resourceType": "instances/mcpServerConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/mcpServerConnections/{mcpServerConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "mcpServerConnectionName": "name",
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
        "properties.service",
        "2024-11-01",
        null,
      ],
      [
        "properties.service.name",
        "2024-11-01",
        null,
      ],
      [
        "properties.service.namespace",
        "2026-12-01-preview",
        null,
      ],
      [
        "properties.service.port",
        "2026-12-01-preview",
        null,
      ],
      [
        "properties.service.path",
        "2024-11-01",
        null,
      ],
      [
        "properties.trustedCaCertificateConfigMapRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.mcpProtocolVersion",
        "2024-11-01",
        null,
      ],
      [
        "properties.authentication",
        "2026-12-01-preview",
        null,
      ],
      [
        "properties.authentication.method",
        "2024-11-01",
        null,
      ],
      [
        "properties.authentication.serviceAccountTokenSettings",
        "2024-11-01",
        null,
      ],
      [
        "properties.authentication.serviceAccountTokenSettings.audience",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorization",
        "2024-11-01",
        null,
      ],
      [
        "properties.authorization.mode",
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

const McpServerConnectionServiceInput = z.object({
  "name": z.string().describe("The name of the Kubernetes service."),
  "namespace": z.string().describe("The namespace of the Kubernetes service.")
    .nullish(),
  "port": z.number().int().describe(
    "The port of the Kubernetes service that hosts the MCP endpoint.",
  ).nullish(),
  "path": z.string().describe("The HTTP path of the MCP endpoint.").nullish(),
});

const McpServerConnectionServiceAccountTokenSettingsInput = z.object({
  "audience": z.string().describe("The audience for the service account token.")
    .nullish(),
});

const McpServerConnectionAuthenticationInput = z.object({
  "method": z.string().describe(
    "The authentication method. Only ServiceAccountToken is supported. Known values: ServiceAccountToken.",
  ),
  "serviceAccountTokenSettings":
    McpServerConnectionServiceAccountTokenSettingsInput.describe(
      "The Kubernetes service account token authentication settings.",
    ).nullish(),
});

const McpServerConnectionAuthorizationInput = z.looseObject({
  "mode": z.string().describe(
    "The authorization mode. Known values: PolicyBased, Disabled.",
  ),
});

const McpServerConnectionPropertiesInput = z.object({
  "service": McpServerConnectionServiceInput.describe(
    "The Kubernetes service that hosts the MCP server.",
  ),
  "trustedCaCertificateConfigMapRef": z.string().describe(
    "The name of the ConfigMap that contains the trusted certificate authority bundle.",
  ).nullish(),
  "mcpProtocolVersion": z.string().describe(
    "The MCP protocol version in YYYY-MM-DD format.",
  ).nullish(),
  "authentication": McpServerConnectionAuthenticationInput.describe(
    "The authentication configuration used to connect to the MCP server.",
  ).nullish(),
  "authorization": McpServerConnectionAuthorizationInput.describe(
    "The authorization configuration for the MCP server connection.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const McpServerConnectionServiceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "namespace": z.string().nullish(),
  "port": z.number().int().nullish(),
  "path": z.string().nullish(),
});

const McpServerConnectionServiceAccountTokenSettingsCreate: z.ZodType = z
  .object({
    "audience": z.string().nullish(),
  });

const McpServerConnectionAuthenticationCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "serviceAccountTokenSettings":
    McpServerConnectionServiceAccountTokenSettingsCreate.nullish(),
});

const McpAuthorizationPolicyReferenceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const McpServerConnectionPolicyBasedAuthorizationCreate: z.ZodType = z.object({
  "mode": z.literal("PolicyBased"),
  "policyRef": McpAuthorizationPolicyReferenceCreate.nullish(),
});

const McpServerConnectionDisabledAuthorizationCreate: z.ZodType = z.object({
  "mode": z.literal("Disabled"),
});

const McpServerConnectionAuthorizationCreate: z.ZodType = z.union([
  McpServerConnectionPolicyBasedAuthorizationCreate,
  McpServerConnectionDisabledAuthorizationCreate,
  z.object({
    "mode": z.string().nullish(),
  }),
]);

const McpServerConnectionPropertiesCreate: z.ZodType = z.object({
  "service": McpServerConnectionServiceCreate.nullish(),
  "trustedCaCertificateConfigMapRef": z.string().nullish(),
  "mcpProtocolVersion": z.string().nullish(),
  "authentication": McpServerConnectionAuthenticationCreate.nullish(),
  "authorization": McpServerConnectionAuthorizationCreate.nullish(),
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

const McpServerConnectionService = z.looseObject({
  "name": z.string().describe("The name of the Kubernetes service.").nullish(),
  "namespace": z.string().describe("The namespace of the Kubernetes service.")
    .nullish(),
  "port": z.number().int().describe(
    "The port of the Kubernetes service that hosts the MCP endpoint.",
  ).nullish(),
  "path": z.string().describe("The HTTP path of the MCP endpoint.").nullish(),
});

const McpServerConnectionServiceAccountTokenSettings = z.looseObject({
  "audience": z.string().describe("The audience for the service account token.")
    .nullish(),
});

const McpServerConnectionAuthentication = z.looseObject({
  "method": z.string().describe(
    "The authentication method. Only ServiceAccountToken is supported.",
  ).nullish(),
  "serviceAccountTokenSettings": McpServerConnectionServiceAccountTokenSettings
    .describe("The Kubernetes service account token authentication settings.")
    .nullish(),
});

const McpServerConnectionAuthorization = z.looseObject({
  "mode": z.string().describe("The authorization mode.").nullish(),
});

const ResourceHealthStatus = z.looseObject({
  "status": z.string().describe("The high-level health status of the resource.")
    .nullish(),
  "lastTransitionTime": z.string().describe(
    "The timestamp (RFC3339) when the health status last changed.",
  ).nullish(),
  "lastUpdateTime": z.string().describe(
    "The timestamp (RFC3339) when the health status was last updated, even if the status did not change.",
  ).nullish(),
  "message": z.string().describe(
    "A human-readable message describing the last transition.",
  ).nullish(),
  "reasonCode": z.string().describe(
    "Unique, CamelCase reason code describing the cause of the last health state transition.",
  ).nullish(),
});

const McpServerConnectionStatus = z.looseObject({
  "healthState": ResourceHealthStatus.describe(
    "The health state of the MCP server connection.",
  ).nullish(),
});

const McpServerConnectionProperties = z.looseObject({
  "service": McpServerConnectionService.describe(
    "The Kubernetes service that hosts the MCP server.",
  ).nullish(),
  "trustedCaCertificateConfigMapRef": z.string().describe(
    "The name of the ConfigMap that contains the trusted certificate authority bundle.",
  ).nullish(),
  "mcpProtocolVersion": z.string().describe(
    "The MCP protocol version in YYYY-MM-DD format.",
  ).nullish(),
  "authentication": McpServerConnectionAuthentication.describe(
    "The authentication configuration used to connect to the MCP server.",
  ).nullish(),
  "authorization": McpServerConnectionAuthorization.describe(
    "The authorization configuration for the MCP server connection.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "status": McpServerConnectionStatus.describe(
    "The runtime status of the MCP server connection.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const McpServerConnectionResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the MCP server connection resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": McpServerConnectionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": McpServerConnectionPropertiesCreate.nullish(),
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
    "Name of the instance-mcp-server-connection (path parameter mcpServerConnectionName).",
  ).optional(),
  "properties": McpServerConnectionPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/mcpServerConnections. Registered at `@swamp/azure/iotoperations/instance-mcp-server-connection`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-mcp-server-connection",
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
        "Microsoft.IoTOperations/instances/mcpServerConnections as last read from Azure",
      schema: McpServerConnectionResource,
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
        "A instance-mcp-server-connection found by list, named from its ARM ID",
      schema: McpServerConnectionResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-mcp-server-connection, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a McpServerConnectionResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the instance-mcp-server-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a McpServerConnectionResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-mcp-server-connection resources; each is stored as an item named from its ARM ID. Operations: listByInstanceResource.",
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
