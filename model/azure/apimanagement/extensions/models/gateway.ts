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

// Auto-generated extension model for @swamp/azure/apimanagement/gateway
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/gateways.
 *
 * A single API Management gateway resource in List or Get response.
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ApiManagement/gateways",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
    ],
  },
  "listAvailableSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "gateways",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "gatewayName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01-preview",
        null,
      ],
      [
        "tags",
        "2024-05-01",
        null,
      ],
      [
        "location",
        "2024-05-01",
        null,
      ],
      [
        "properties",
        "2024-05-01",
        null,
      ],
      [
        "properties.frontend",
        "2024-05-01",
        null,
      ],
      [
        "properties.backend",
        "2024-05-01",
        null,
      ],
      [
        "properties.backend.subnet",
        "2024-05-01",
        null,
      ],
      [
        "properties.backend.subnet.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.configurationApi",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkType",
        "2024-05-01",
        null,
      ],
      [
        "sku",
        "2024-05-01",
        null,
      ],
      [
        "sku.name",
        "2024-05-01",
        null,
      ],
      [
        "sku.capacity",
        "2024-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FrontendConfigurationInput = z.object({});

const BackendSubnetConfigurationInput = z.object({
  "id": z.string().describe(
    "The ARM ID of the subnet in which the backend systems are hosted.",
  ).nullish(),
});

const BackendConfigurationInput = z.object({
  "subnet": BackendSubnetConfigurationInput.describe(
    "The default hostname of the data-plane gateway to which requests can be sent.",
  ).nullish(),
});

const GatewayConfigurationApiInput = z.object({});

const ApiManagementGatewayPropertiesInput = z.object({
  "frontend": FrontendConfigurationInput.describe(
    "Information regarding how the gateway should be exposed.",
  ).nullish(),
  "backend": BackendConfigurationInput.describe(
    "Information regarding how the gateway should integrate with backend systems.",
  ).nullish(),
  "configurationApi": GatewayConfigurationApiInput.describe(
    "Information regarding the Configuration API of the API Management gateway. This is only applicable for API gateway with Standard SKU.",
  ).nullish(),
  "virtualNetworkType": z.string().describe(
    "The type of VPN in which API Management gateway needs to be configured in. Known values: None, External, Internal.",
  ).nullish(),
});

const ApiManagementGatewaySkuPropertiesInput = z.object({
  "name": z.string().describe(
    "Name of the Sku. Known values: Standard, WorkspaceGatewayStandard, WorkspaceGatewayPremium.",
  ),
  "capacity": z.number().int().describe(
    "Capacity of the SKU (number of deployed units of the SKU)",
  ).nullish(),
});

const FrontendConfigurationCreate: z.ZodType = z.object({});

const BackendSubnetConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const BackendConfigurationCreate: z.ZodType = z.object({
  "subnet": BackendSubnetConfigurationCreate.nullish(),
});

const GatewayConfigurationApiCreate: z.ZodType = z.object({});

const ApiManagementGatewayPropertiesCreate: z.ZodType = z.object({
  "frontend": FrontendConfigurationCreate.nullish(),
  "backend": BackendConfigurationCreate.nullish(),
  "configurationApi": GatewayConfigurationApiCreate.nullish(),
  "virtualNetworkType": z.string().nullish(),
});

const ApiManagementGatewaySkuPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const FrontendConfigurationUpdate: z.ZodType = z.object({});

const BackendSubnetConfigurationUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const BackendConfigurationUpdate: z.ZodType = z.object({
  "subnet": BackendSubnetConfigurationUpdate.nullish(),
});

const GatewayConfigurationApiUpdate: z.ZodType = z.object({});

const ApiManagementGatewayUpdatePropertiesUpdate: z.ZodType = z.object({
  "frontend": FrontendConfigurationUpdate.nullish(),
  "backend": BackendConfigurationUpdate.nullish(),
  "configurationApi": GatewayConfigurationApiUpdate.nullish(),
  "virtualNetworkType": z.string().nullish(),
});

const ApiManagementGatewaySkuPropertiesForPatchUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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

const FrontendConfiguration = z.looseObject({
  "defaultHostname": z.string().describe(
    "The default hostname of the data-plane gateway to which requests can be sent. This is only applicable for API gateway with Standard SKU.",
  ).nullish(),
});

const BackendSubnetConfiguration = z.looseObject({
  "id": z.string().describe(
    "The ARM ID of the subnet in which the backend systems are hosted.",
  ).nullish(),
});

const BackendConfiguration = z.looseObject({
  "subnet": BackendSubnetConfiguration.describe(
    "The default hostname of the data-plane gateway to which requests can be sent.",
  ).nullish(),
});

const GatewayConfigurationApi = z.looseObject({
  "hostname": z.string().describe(
    "Hostname to which the agent connects to propagate configuration to the cloud.",
  ).nullish(),
});

const ApiManagementGatewayProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The current provisioning state of the API Management gateway which can be one of the following: Created/Activating/Succeeded/Updating/Failed/Stopped/Terminating/TerminationFailed/Deleted.",
  ).nullish(),
  "targetProvisioningState": z.string().describe(
    "The provisioning state of the API Management gateway, which is targeted by the long running operation started on the gateway.",
  ).nullish(),
  "createdAtUtc": z.string().describe(
    "Creation UTC date of the API Management gateway.The date conforms to the following format: `yyyy-MM-ddTHH:mm:ssZ` as specified by the ISO 8601 standard.",
  ).nullish(),
  "frontend": FrontendConfiguration.describe(
    "Information regarding how the gateway should be exposed.",
  ).nullish(),
  "backend": BackendConfiguration.describe(
    "Information regarding how the gateway should integrate with backend systems.",
  ).nullish(),
  "configurationApi": GatewayConfigurationApi.describe(
    "Information regarding the Configuration API of the API Management gateway. This is only applicable for API gateway with Standard SKU.",
  ).nullish(),
  "virtualNetworkType": z.string().describe(
    "The type of VPN in which API Management gateway needs to be configured in.",
  ).nullish(),
});

const ApiManagementGatewaySkuProperties = z.looseObject({
  "name": z.string().describe("Name of the Sku.").nullish(),
  "capacity": z.number().int().describe(
    "Capacity of the SKU (number of deployed units of the SKU)",
  ).nullish(),
});

const ApiManagementGatewayResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the API Management gateway.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ApiManagementGatewayProperties.describe(
    "Properties of the API Management gateway.",
  ).nullish(),
  "sku": ApiManagementGatewaySkuProperties.describe(
    "SKU properties of the API Management gateway.",
  ).nullish(),
  "etag": z.string().describe("ETag of the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ApiManagementGatewayPropertiesCreate.nullish(),
  "sku": ApiManagementGatewaySkuPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ApiManagementGatewayUpdatePropertiesUpdate.nullish(),
  "sku": ApiManagementGatewaySkuPropertiesForPatchUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties", "sku"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "name": z.string().describe(
    "Name of the gateway (path parameter gatewayName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "frontend": FrontendConfigurationInput.describe(
      "Information regarding how the gateway should be exposed.",
    ).nullish(),
    "backend": BackendConfigurationInput.describe(
      "Information regarding how the gateway should integrate with backend systems.",
    ).nullish(),
    "configurationApi": GatewayConfigurationApiInput.describe(
      "Information regarding the Configuration API of the API Management gateway. This is only applicable for API gateway with Standard SKU.",
    ).nullish(),
    "virtualNetworkType": z.string().describe(
      "The type of VPN in which API Management gateway needs to be configured in. Known values: None, External, Internal.",
    ).nullish(),
  }).describe("Properties of the API Management gateway.").nullish(),
  "sku": z.object({
    "name": z.string().describe(
      "Name of the Sku. Known values: Standard, WorkspaceGatewayStandard, WorkspaceGatewayPremium.",
    ).nullish(),
    "capacity": z.number().int().describe(
      "Capacity of the SKU (number of deployed units of the SKU)",
    ).nullish(),
  }).describe("SKU properties of the API Management gateway.").nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/gateways. Registered at `@swamp/azure/apimanagement/gateway`. */
export const model = {
  type: "@swamp/azure/apimanagement/gateway",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.ApiManagement/gateways as last read from Azure",
      schema: ApiManagementGatewayResource,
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
      description: "A gateway found by list, named from its ARM ID",
      schema: ApiManagementGatewayResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the gateway, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an API Management gateway resource description.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the gateway is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing API Management gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing API Management gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gateway resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skipToken": z.string().describe(
          "Skip token for retrieving the next page of results.",
        ).optional(),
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
    "listAvailableSkus": {
      description: "Gets all available SKU for a given API Management gateway",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAvailableSkus"],
          "listAvailableSkus",
          args,
          false,
        ),
    },
  },
};
