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

// Auto-generated extension model for @swamp/azure/elasticsan/elastic-san
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ElasticSan/elasticSans.
 *
 * Response for ElasticSan request.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ElasticSan/elasticSans",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "listByElasticSan": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ElasticSan",
    "resourceType": "elasticSans",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "elasticSanName": "name",
    },
    "knownApiVersions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "tags",
        "2023-01-01",
        null,
      ],
      [
        "location",
        "2023-01-01",
        null,
      ],
      [
        "properties",
        "2023-01-01",
        null,
      ],
      [
        "properties.sku",
        "2023-01-01",
        null,
      ],
      [
        "properties.sku.name",
        "2023-01-01",
        null,
      ],
      [
        "properties.sku.tier",
        "2023-01-01",
        null,
      ],
      [
        "properties.availabilityZones",
        "2023-01-01",
        null,
      ],
      [
        "properties.baseSizeTiB",
        "2023-01-01",
        null,
      ],
      [
        "properties.extendedCapacitySizeTiB",
        "2023-01-01",
        null,
      ],
      [
        "properties.totalIops",
        "2025-09-01",
        null,
      ],
      [
        "properties.totalMBps",
        "2025-09-01",
        null,
      ],
      [
        "properties.totalSizeTiB",
        "2025-09-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2023-01-01",
        null,
      ],
      [
        "properties.autoScaleProperties",
        "2025-09-01",
        null,
      ],
      [
        "properties.autoScaleProperties.scaleUpProperties",
        "2025-09-01",
        null,
      ],
      [
        "properties.autoScaleProperties.scaleUpProperties.unusedSizeTiB",
        "2025-09-01",
        null,
      ],
      [
        "properties.autoScaleProperties.scaleUpProperties.increaseCapacityUnitByTiB",
        "2025-09-01",
        null,
      ],
      [
        "properties.autoScaleProperties.scaleUpProperties.capacityUnitScaleUpLimitTiB",
        "2025-09-01",
        null,
      ],
      [
        "properties.autoScaleProperties.scaleUpProperties.autoScalePolicyEnforcement",
        "2025-09-01",
        null,
      ],
      [
        "properties.version",
        "2026-05-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe(
    "The sku name. Known values: Premium_LRS, Premium_ZRS, ElasticSAN_LRS.",
  ),
  "tier": z.string().describe("The sku tier. Known values: Premium.").nullish(),
});

const ScaleUpPropertiesInput = z.object({
  "unusedSizeTiB": z.number().int().describe(
    "Unused size on Elastic San appliance in TiB.",
  ).nullish(),
  "increaseCapacityUnitByTiB": z.number().int().describe(
    "Unit to increase Capacity Unit on Elastic San appliance in TiB.",
  ).nullish(),
  "capacityUnitScaleUpLimitTiB": z.number().int().describe(
    "Maximum scale up size on Elastic San appliance in TiB.",
  ).nullish(),
  "autoScalePolicyEnforcement": z.string().describe(
    "Enable or Disable scale up setting on Elastic San Appliance. Known values: None, Enabled, Disabled.",
  ).nullish(),
});

const AutoScalePropertiesInput = z.object({
  "scaleUpProperties": ScaleUpPropertiesInput.describe(
    "Scale up settings on Elastic San Appliance.",
  ).nullish(),
});

const ElasticSanPropertiesInput = z.object({
  "sku": SkuInput.describe("resource sku"),
  "availabilityZones": z.array(z.string()).describe(
    'Logical zone for Elastic San resource; example: ["1"].',
  ).nullish(),
  "baseSizeTiB": z.number().int().describe(
    "Base size of the Elastic San appliance in TiB. Set at create; cannot change.",
  ).nullish(),
  "extendedCapacitySizeTiB": z.number().int().describe(
    "Extended size of the Elastic San appliance in TiB. Set at create; cannot change.",
  ).nullish(),
  "totalIops": z.number().int().describe(
    "Total Provisioned IOPS of the Elastic San appliance. Settable only for ElasticSanVersion V2, where it is required; read-only for V1. Set at create; cannot change.",
  ).nullish(),
  "totalMBps": z.number().int().describe(
    "Total Provisioned MBps Elastic San appliance. Settable only for ElasticSanVersion V2, where it is required; read-only for V1. Set at create; cannot change.",
  ).nullish(),
  "totalSizeTiB": z.number().int().describe(
    "Total size of the Elastic San appliance in TB. Settable only for ElasticSanVersion V2, where it is required; read-only for V1. Set at create; cannot change.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Allow or disallow public network access to ElasticSan. Value is optional but if passed in, must be 'Enabled' or 'Disabled'. Known values: Enabled, Disabled.",
  ).nullish(),
  "autoScaleProperties": AutoScalePropertiesInput.describe(
    "Auto Scale Properties for Elastic San Appliance.",
  ).nullish(),
  "version": z.string().describe(
    "Elastic San appliance version. Defaults to V1 if not specified. Known values: V1, V2. Set at create; cannot change.",
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const ScaleUpPropertiesCreate: z.ZodType = z.object({
  "unusedSizeTiB": z.number().int().nullish(),
  "increaseCapacityUnitByTiB": z.number().int().nullish(),
  "capacityUnitScaleUpLimitTiB": z.number().int().nullish(),
  "autoScalePolicyEnforcement": z.string().nullish(),
});

const AutoScalePropertiesCreate: z.ZodType = z.object({
  "scaleUpProperties": ScaleUpPropertiesCreate.nullish(),
});

const ElasticSanPropertiesCreate: z.ZodType = z.object({
  "sku": SkuCreate.nullish(),
  "availabilityZones": z.array(z.string()).nullish(),
  "baseSizeTiB": z.number().int().nullish(),
  "extendedCapacitySizeTiB": z.number().int().nullish(),
  "totalIops": z.number().int().nullish(),
  "totalMBps": z.number().int().nullish(),
  "totalSizeTiB": z.number().int().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "autoScaleProperties": AutoScalePropertiesCreate.nullish(),
  "version": z.string().nullish(),
});

const ScaleUpPropertiesUpdate: z.ZodType = z.object({
  "unusedSizeTiB": z.number().int().nullish(),
  "increaseCapacityUnitByTiB": z.number().int().nullish(),
  "capacityUnitScaleUpLimitTiB": z.number().int().nullish(),
  "autoScalePolicyEnforcement": z.string().nullish(),
});

const AutoScalePropertiesUpdate: z.ZodType = z.object({
  "scaleUpProperties": ScaleUpPropertiesUpdate.nullish(),
});

const ElasticSanUpdatePropertiesUpdate: z.ZodType = z.object({
  "baseSizeTiB": z.number().int().nullish(),
  "extendedCapacitySizeTiB": z.number().int().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "autoScaleProperties": AutoScalePropertiesUpdate.nullish(),
  "totalIops": z.number().int().nullish(),
  "totalMBps": z.number().int().nullish(),
  "totalSizeTiB": z.number().int().nullish(),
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

const Sku = z.looseObject({
  "name": z.string().describe("The sku name.").nullish(),
  "tier": z.string().describe("The sku tier.").nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for Private Endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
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

const PrivateEndpointConnectionProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning State of Private Endpoint connection resource",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("Private Endpoint resource")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("Private Link Service Connection State.").nullish(),
  "groupIds": z.array(z.string()).describe(
    "List of resources private endpoint is mapped",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Private Endpoint connection.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Private Endpoint Connection Properties.",
  ).nullish(),
});

const ScaleUpProperties = z.looseObject({
  "unusedSizeTiB": z.number().int().describe(
    "Unused size on Elastic San appliance in TiB.",
  ).nullish(),
  "increaseCapacityUnitByTiB": z.number().int().describe(
    "Unit to increase Capacity Unit on Elastic San appliance in TiB.",
  ).nullish(),
  "capacityUnitScaleUpLimitTiB": z.number().int().describe(
    "Maximum scale up size on Elastic San appliance in TiB.",
  ).nullish(),
  "autoScalePolicyEnforcement": z.string().describe(
    "Enable or Disable scale up setting on Elastic San Appliance.",
  ).nullish(),
});

const AutoScaleProperties = z.looseObject({
  "scaleUpProperties": ScaleUpProperties.describe(
    "Scale up settings on Elastic San Appliance.",
  ).nullish(),
});

const ElasticSanProperties = z.looseObject({
  "sku": Sku.describe("resource sku").nullish(),
  "availabilityZones": z.array(z.string()).describe(
    'Logical zone for Elastic San resource; example: ["1"].',
  ).nullish(),
  "provisioningState": z.string().describe(
    "State of the operation on the resource.",
  ).nullish(),
  "baseSizeTiB": z.number().int().describe(
    "Base size of the Elastic San appliance in TiB.",
  ).nullish(),
  "extendedCapacitySizeTiB": z.number().int().describe(
    "Extended size of the Elastic San appliance in TiB.",
  ).nullish(),
  "totalVolumeSizeGiB": z.number().int().describe(
    "Total size of the provisioned Volumes in GiB.",
  ).nullish(),
  "volumeGroupCount": z.number().int().describe(
    "Total number of volume groups in this Elastic San appliance.",
  ).nullish(),
  "totalIops": z.number().int().describe(
    "Total Provisioned IOPS of the Elastic San appliance. Settable only for ElasticSanVersion V2, where it is required; read-only for V1.",
  ).nullish(),
  "totalMBps": z.number().int().describe(
    "Total Provisioned MBps Elastic San appliance. Settable only for ElasticSanVersion V2, where it is required; read-only for V1.",
  ).nullish(),
  "totalSizeTiB": z.number().int().describe(
    "Total size of the Elastic San appliance in TB. Settable only for ElasticSanVersion V2, where it is required; read-only for V1.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The list of Private Endpoint Connections.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Allow or disallow public network access to ElasticSan. Value is optional but if passed in, must be 'Enabled' or 'Disabled'.",
  ).nullish(),
  "autoScaleProperties": AutoScaleProperties.describe(
    "Auto Scale Properties for Elastic San Appliance.",
  ).nullish(),
  "version": z.string().describe(
    "Elastic San appliance version. Defaults to V1 if not specified.",
  ).nullish(),
  "usedCapacityGiB": z.number().int().describe("Used capacity in GiB.")
    .nullish(),
  "totalReservedIops": z.number().int().describe(
    "Total IOPS reserved by all the volume groups under an ElasticSan",
  ).nullish(),
  "totalReservedMBps": z.number().int().describe(
    "Total MBps reserved by all the volume groups under an ElasticSan",
  ).nullish(),
});

const ElasticSan = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ElasticSan.").nullish(),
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
  "properties": ElasticSanProperties.describe("Properties of ElasticSan.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ElasticSanPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ElasticSanUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the elastic-san (path parameter elasticSanName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "sku": SkuInput.describe("resource sku").nullish(),
    "availabilityZones": z.array(z.string()).describe(
      'Logical zone for Elastic San resource; example: ["1"].',
    ).nullish(),
    "baseSizeTiB": z.number().int().describe(
      "Base size of the Elastic San appliance in TiB. Set at create; cannot change.",
    ).nullish(),
    "extendedCapacitySizeTiB": z.number().int().describe(
      "Extended size of the Elastic San appliance in TiB. Set at create; cannot change.",
    ).nullish(),
    "totalIops": z.number().int().describe(
      "Total Provisioned IOPS of the Elastic San appliance. Settable only for ElasticSanVersion V2, where it is required; read-only for V1. Set at create; cannot change.",
    ).nullish(),
    "totalMBps": z.number().int().describe(
      "Total Provisioned MBps Elastic San appliance. Settable only for ElasticSanVersion V2, where it is required; read-only for V1. Set at create; cannot change.",
    ).nullish(),
    "totalSizeTiB": z.number().int().describe(
      "Total size of the Elastic San appliance in TB. Settable only for ElasticSanVersion V2, where it is required; read-only for V1. Set at create; cannot change.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Allow or disallow public network access to ElasticSan. Value is optional but if passed in, must be 'Enabled' or 'Disabled'. Known values: Enabled, Disabled.",
    ).nullish(),
    "autoScaleProperties": AutoScalePropertiesInput.describe(
      "Auto Scale Properties for Elastic San Appliance.",
    ).nullish(),
    "version": z.string().describe(
      "Elastic San appliance version. Defaults to V1 if not specified. Known values: V1, V2. Set at create; cannot change.",
    ).nullish(),
  }).describe("Properties of ElasticSan.").nullish(),
});

/** Swamp extension model for Microsoft.ElasticSan/elasticSans. Registered at `@swamp/azure/elasticsan/elastic-san`. */
export const model = {
  type: "@swamp/azure/elasticsan/elastic-san",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.ElasticSan/elasticSans as last read from Azure",
      schema: ElasticSan,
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
      description: "A elastic-san found by list, named from its ARM ID",
      schema: ElasticSan,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the elastic-san, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ElasticSan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the elastic-san is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Elastic San.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Elastic San.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List elastic-san resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "listByElasticSan": {
      description:
        "Gets the private link resources that need to be created for a elastic San.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByElasticSan"],
          "listByElasticSan",
          args,
          false,
        ),
    },
  },
};
