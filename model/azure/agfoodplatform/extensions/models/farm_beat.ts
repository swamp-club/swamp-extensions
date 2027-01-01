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

// Auto-generated extension model for @swamp/azure/agfoodplatform/farm-beat
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AgFoodPlatform/farmBeats.
 *
 * Get DataManagerForAgriculture resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
      "2020-05-12-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
      "2020-05-12-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
      "2020-05-12-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
      "2020-05-12-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats",
    "lro": false,
    "query": [
      {
        "arg": "$maxPageSize",
        "wire": "$maxPageSize",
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
      "2023-06-01-preview",
      "2021-09-01-preview",
      "2020-05-12-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AgFoodPlatform/farmBeats",
    "lro": false,
    "query": [
      {
        "arg": "$maxPageSize",
        "wire": "$maxPageSize",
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
      "2023-06-01-preview",
      "2021-09-01-preview",
      "2020-05-12-preview",
    ],
  },
  "listByResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}/privateEndpointConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
    ],
  },
  "privateLinkResourcesListByResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AgFoodPlatform",
    "resourceType": "farmBeats",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "dataManagerForAgricultureResourceName": "name",
    },
    "knownApiVersions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
      "2020-05-12-preview",
    ],
    "fieldVersions": [
      [
        "identity",
        "2021-09-01-preview",
        null,
      ],
      [
        "identity.type",
        "2021-09-01-preview",
        null,
      ],
      [
        "properties.sensorIntegration",
        "2021-09-01-preview",
        null,
      ],
      [
        "properties.sensorIntegration.enabled",
        "2021-09-01-preview",
        null,
      ],
      [
        "properties.sensorIntegration.provisioningInfo",
        "2021-09-01-preview",
        null,
      ],
      [
        "properties.sensorIntegration.provisioningInfo.error",
        "2021-09-01-preview",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-09-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentityInput: z.ZodType = z.object({
  "type": z.enum(["SystemAssigned"]).describe("The identity type.").nullish(),
});

const ErrorDetailInput: z.ZodType = z.object({});

const ErrorResponseInput: z.ZodType = z.object({
  "error": ErrorDetailInput.describe("The error object.").nullish(),
});

const SensorIntegrationInput: z.ZodType = z.object({
  "enabled": z.string().describe("Sensor integration enable state.").nullish(),
  "provisioningInfo": ErrorResponseInput.describe(
    "Common error response for all Azure Resource Manager APIs to return error details for failed operations. (This also follows the OData error response format.).",
  ).nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ErrorDetailCreate: z.ZodType = z.object({});

const ErrorResponseCreate: z.ZodType = z.object({
  "error": ErrorDetailCreate.nullish(),
});

const SensorIntegrationCreate: z.ZodType = z.object({
  "enabled": z.string().nullish(),
  "provisioningInfo": ErrorResponseCreate.nullish(),
});

const DataManagerForAgriculturePropertiesCreate: z.ZodType = z.object({
  "sensorIntegration": SensorIntegrationCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ErrorDetailUpdate: z.ZodType = z.object({});

const ErrorResponseUpdate: z.ZodType = z.object({
  "error": ErrorDetailUpdate.nullish(),
});

const SensorIntegrationUpdate: z.ZodType = z.object({
  "enabled": z.string().nullish(),
  "provisioningInfo": ErrorResponseUpdate.nullish(),
});

const DataManagerForAgricultureUpdatePropertiesUpdate: z.ZodType = z.object({
  "sensorIntegration": SensorIntegrationUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const Identity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of resource identity. The value must be an UUID.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of resource. The value must be an UUID.",
  ).nullish(),
  "type": z.string().describe("The identity type.").nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const ErrorResponse: z.ZodType = z.looseObject({
  "error": ErrorDetail.describe("The error object.").nullish(),
});

const SensorIntegration: z.ZodType = z.looseObject({
  "enabled": z.string().describe("Sensor integration enable state.").nullish(),
  "provisioningState": z.string().describe(
    "Sensor integration instance provisioning state.",
  ).nullish(),
  "provisioningInfo": ErrorResponse.describe(
    "Common error response for all Azure Resource Manager APIs to return error details for failed operations. (This also follows the OData error response format.).",
  ).nullish(),
});

const PrivateEndpoint: z.ZodType = z.looseObject({
  "id": z.string().describe("The ARM identifier for private endpoint.")
    .nullish(),
});

const PrivateLinkServiceConnectionState: z.ZodType = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties: z.ZodType = z.looseObject({
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection: z.ZodType = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const DataManagerForAgricultureProperties: z.ZodType = z.looseObject({
  "instanceUri": z.string().describe(
    "Uri of the Data Manager For Agriculture instance.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Data Manager For Agriculture instance provisioning state.",
  ).nullish(),
  "sensorIntegration": SensorIntegration.describe(
    "Sensor integration request model.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Property to allow or block public traffic for an Azure Data Manager For Agriculture resource.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "Private endpoints.",
  ).nullish(),
});

const DataManagerForAgriculture: z.ZodType = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "identity": Identity.describe("Identity for the resource.").nullish(),
  "properties": DataManagerForAgricultureProperties.describe(
    "Data Manager For Agriculture ARM Resource properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "identity": IdentityCreate.nullish(),
  "properties": DataManagerForAgriculturePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "identity": IdentityUpdate.nullish(),
  "properties": DataManagerForAgricultureUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the farm-beat (path parameter dataManagerForAgricultureResourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "identity": IdentityInput.describe("Identity for the resource.").nullish(),
  "properties": z.object({
    "sensorIntegration": SensorIntegrationInput.describe(
      "Sensor integration request model.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Property to allow or block public traffic for an Azure Data Manager For Agriculture resource. Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("Data Manager For Agriculture ARM Resource properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.AgFoodPlatform/farmBeats. Registered at `@swamp/azure/agfoodplatform/farm-beat`. */
export const model = {
  type: "@swamp/azure/agfoodplatform/farm-beat",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, identity, properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: listByResource, privateLinkResourcesListByResource",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
      description: "Microsoft.AgFoodPlatform/farmBeats as last read from Azure",
      schema: DataManagerForAgriculture,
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
      description: "A farm-beat found by list, named from its ARM ID",
      schema: DataManagerForAgriculture,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the farm-beat, or converge it to the definition (PUT is idempotent).",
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
      description: "Get DataManagerForAgriculture resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the farm-beat is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Data Manager For Agriculture resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Data Manager For Agriculture resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List farm-beat resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$maxPageSize": z.number().int().describe(
          "Maximum number of items needed (inclusive).\r\nMinimum = 10, Maximum = 1000, Default value = 50.",
        ).optional(),
        "$skipToken": z.string().describe(
          "Continuation token for getting next set of results.",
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
    "listByResource": {
      description: "Get list of Private endpoint connections.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByResource"],
          "listByResource",
          args,
          false,
        ),
    },
    "privateLinkResourcesListByResource": {
      description: "Get list of Private link resources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["privateLinkResourcesListByResource"],
          "privateLinkResourcesListByResource",
          args,
          false,
        ),
    },
  },
};
