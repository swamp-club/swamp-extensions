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

// Auto-generated extension model for @swamp/azure/insights/data-collection-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/dataCollectionEndpoints.
 *
 * Definition of ARM tracked top level resource.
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/dataCollectionEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
    ],
  },
  "listByDataCollectionEndpoint": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/associations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "dataCollectionEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "dataCollectionEndpointName": "name",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-11",
        null,
      ],
      [
        "properties.metricsIngestion",
        "2022-06-01",
        null,
      ],
      [
        "sku",
        "2024-03-11",
        null,
      ],
      [
        "sku.name",
        "2024-03-11",
        null,
      ],
      [
        "sku.tier",
        "2024-03-11",
        null,
      ],
      [
        "sku.size",
        "2024-03-11",
        null,
      ],
      [
        "sku.family",
        "2024-03-11",
        null,
      ],
      [
        "sku.capacity",
        "2024-03-11",
        null,
      ],
      [
        "identity",
        "2022-06-01",
        null,
      ],
      [
        "identity.type",
        "2022-06-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DataCollectionEndpointConfigurationAccessInput = z.object({});

const DataCollectionEndpointLogsIngestionInput = z.object({});

const DataCollectionEndpointMetricsIngestionInput = z.object({});

const DataCollectionEndpointNetworkAclsInput = z.object({
  "publicNetworkAccess": z.string().describe(
    "The configuration to set whether network access from public internet to the endpoints are allowed. Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
});

const DataCollectionEndpointResourcePropertiesInput = z.object({
  "description": z.string().describe(
    "Description of the data collection endpoint.",
  ).nullish(),
  "immutableId": z.string().describe(
    "The immutable ID of this data collection endpoint resource. This property is READ-ONLY.",
  ).nullish(),
  "configurationAccess": DataCollectionEndpointConfigurationAccessInput
    .describe("The endpoint used by clients to access their configuration.")
    .nullish(),
  "logsIngestion": DataCollectionEndpointLogsIngestionInput.describe(
    "The endpoint used by clients to ingest logs.",
  ).nullish(),
  "metricsIngestion": DataCollectionEndpointMetricsIngestionInput.describe(
    "The endpoint used by clients to ingest metrics.",
  ).nullish(),
  "networkAcls": DataCollectionEndpointNetworkAclsInput.describe(
    "Network access control rules for the endpoints.",
  ).nullish(),
});

const DataCollectionEndpointResourceSkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const DataCollectionEndpointConfigurationAccessCreate: z.ZodType = z.object({});

const DataCollectionEndpointLogsIngestionCreate: z.ZodType = z.object({});

const DataCollectionEndpointMetricsIngestionCreate: z.ZodType = z.object({});

const DataCollectionEndpointNetworkAclsCreate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
});

const DataCollectionEndpointResourcePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "immutableId": z.string().nullish(),
  "configurationAccess": DataCollectionEndpointConfigurationAccessCreate
    .nullish(),
  "logsIngestion": DataCollectionEndpointLogsIngestionCreate.nullish(),
  "metricsIngestion": DataCollectionEndpointMetricsIngestionCreate.nullish(),
  "networkAcls": DataCollectionEndpointNetworkAclsCreate.nullish(),
});

const DataCollectionEndpointResourceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const DataCollectionEndpointResourceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ResourceForUpdateIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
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

const DataCollectionEndpointConfigurationAccess = z.looseObject({
  "endpoint": z.string().describe("The endpoint. This property is READ-ONLY.")
    .nullish(),
});

const DataCollectionEndpointLogsIngestion = z.looseObject({
  "endpoint": z.string().describe("The endpoint. This property is READ-ONLY.")
    .nullish(),
});

const DataCollectionEndpointMetricsIngestion = z.looseObject({
  "endpoint": z.string().describe("The endpoint. This property is READ-ONLY.")
    .nullish(),
});

const DataCollectionEndpointNetworkAcls = z.looseObject({
  "publicNetworkAccess": z.string().describe(
    "The configuration to set whether network access from public internet to the endpoints are allowed.",
  ).nullish(),
});

const PrivateLinkScopedResource = z.looseObject({
  "resourceId": z.string().describe(
    "The resourceId of the Azure Monitor Private Link Scope Scoped Resource through which this DCE is associated with a Azure Monitor Private Link Scope.",
  ).nullish(),
  "scopeId": z.string().describe(
    "The immutableId of the Azure Monitor Private Link Scope Resource to which the association is.",
  ).nullish(),
});

const LocationSpec = z.looseObject({
  "location": z.string().describe("Name of location.").nullish(),
  "provisioningStatus": z.string().describe(
    "The resource provisioning state in this location.",
  ).nullish(),
});

const DataCollectionEndpointFailoverConfiguration = z.looseObject({
  "activeLocation": z.string().describe(
    "Active location where data flow will occur.",
  ).nullish(),
  "locations": z.array(LocationSpec).describe(
    "Locations that are configured for failover.",
  ).nullish(),
});

const DataCollectionEndpointMetadata = z.looseObject({
  "provisionedBy": z.string().describe(
    "Azure offering managing this resource on-behalf-of customer.",
  ).nullish(),
  "provisionedByResourceId": z.string().describe(
    "Resource Id of azure offering managing this resource on-behalf-of customer.",
  ).nullish(),
  "provisionedByImmutableId": z.string().describe(
    "Immutable Id of azure offering managing this resource on-behalf-of customer.",
  ).nullish(),
});

const DataCollectionEndpointResourceProperties = z.looseObject({
  "description": z.string().describe(
    "Description of the data collection endpoint.",
  ).nullish(),
  "immutableId": z.string().describe(
    "The immutable ID of this data collection endpoint resource. This property is READ-ONLY.",
  ).nullish(),
  "configurationAccess": DataCollectionEndpointConfigurationAccess.describe(
    "The endpoint used by clients to access their configuration.",
  ).nullish(),
  "logsIngestion": DataCollectionEndpointLogsIngestion.describe(
    "The endpoint used by clients to ingest logs.",
  ).nullish(),
  "metricsIngestion": DataCollectionEndpointMetricsIngestion.describe(
    "The endpoint used by clients to ingest metrics.",
  ).nullish(),
  "networkAcls": DataCollectionEndpointNetworkAcls.describe(
    "Network access control rules for the endpoints.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The resource provisioning state. This property is READ-ONLY.",
  ).nullish(),
  "privateLinkScopedResources": z.array(PrivateLinkScopedResource).describe(
    "List of Azure Monitor Private Link Scope Resources to which this data collection endpoint resource is associated. This property is READ-ONLY.",
  ).nullish(),
  "failoverConfiguration": DataCollectionEndpointFailoverConfiguration.describe(
    "Metadata for the resource. This property can only be updated by Log Analytics Control Plane for Data Collection Endpoint with Log Analytics Destination.",
  ).nullish(),
  "metadata": DataCollectionEndpointMetadata.describe(
    "Metadata for the resource. This property can only be updated by Log Analytics Control Plane for Data Collection Endpoint with Log Analytics Destination.",
  ).nullish(),
});

const DataCollectionEndpointResourceSku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const DataCollectionEndpointResourceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const DataCollectionEndpointResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the data collection endpoint. The name is case insensitive.",
  ).nullish(),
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
  "properties": DataCollectionEndpointResourceProperties.nullish(),
  "kind": z.string().describe("The kind of the resource.").nullish(),
  "sku": DataCollectionEndpointResourceSku.describe("The SKU of the resource.")
    .nullish(),
  "identity": DataCollectionEndpointResourceIdentity.describe(
    "Managed service identity of the resource.",
  ).nullish(),
  "etag": z.string().describe("Resource entity tag (ETag).").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DataCollectionEndpointResourcePropertiesCreate.nullish(),
  "kind": z.string().nullish(),
  "sku": DataCollectionEndpointResourceSkuCreate.nullish(),
  "identity": DataCollectionEndpointResourceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ResourceForUpdateIdentityUpdate.nullish(),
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
    "Name of the data-collection-endpoint (path parameter dataCollectionEndpointName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": DataCollectionEndpointResourcePropertiesInput.nullish(),
  "kind": z.string().describe(
    "The kind of the resource. Known values: Linux, Windows.",
  ).nullish(),
  "sku": DataCollectionEndpointResourceSkuInput.describe(
    "The SKU of the resource.",
  ).nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable().nullable(),
    ).describe("The identities assigned to this resource by the user.")
      .nullish(),
  }).describe("Managed service identity of the resource.").nullish(),
});

/** Swamp extension model for Microsoft.Insights/dataCollectionEndpoints. Registered at `@swamp/azure/insights/data-collection-endpoint`. */
export const model = {
  type: "@swamp/azure/insights/data-collection-endpoint",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, kind, sku, identity",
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
        "Microsoft.Insights/dataCollectionEndpoints as last read from Azure",
      schema: DataCollectionEndpointResource,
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
        "A data-collection-endpoint found by list, named from its ARM ID",
      schema: DataCollectionEndpointResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the data-collection-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns the specified data collection endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-collection-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates part of a data collection endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a data collection endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-collection-endpoint resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "listByDataCollectionEndpoint": {
      description:
        "Lists associations for the specified data collection endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByDataCollectionEndpoint"],
          "listByDataCollectionEndpoint",
          args,
          false,
        ),
    },
  },
};
