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

// Auto-generated extension model for @swamp/azure/sql/server-elastic-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/servers/elasticPools.
 *
 * An elastic pool.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
      "2014-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
      "2014-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
      "2014-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
      "2014-04-01",
    ],
  },
  "list:listByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
      "2014-04-01",
    ],
  },
  "listByElasticPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/databases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2019-06-01-preview",
      "2017-10-01-preview",
      "2017-03-01-preview",
      "2014-04-01",
    ],
  },
  "elasticPoolOperationsListByElasticPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/operations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/operations/{operationId}/cancel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
    ],
    "pathArgs": {
      "operationId": "operationId",
    },
  },
  "failover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/failover",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2018-06-01-preview",
    ],
  },
  "elasticPoolActivitiesListByElasticPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/elasticPoolActivity",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-04-01-legacy",
      "2014-04-01",
    ],
  },
  "elasticPoolDatabaseActivitiesListByElasticPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/elasticPoolDatabaseActivity",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-04-01-legacy",
      "2014-04-01",
    ],
  },
  "listMetricDefinitions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/metricDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-04-01",
    ],
  },
  "listMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "servers/elasticPools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "elasticPoolName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
      "2014-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "properties.maxSizeBytes",
        "2021-11-01",
        null,
      ],
      [
        "properties.minCapacity",
        "2021-11-01",
        null,
      ],
      [
        "properties.perDatabaseSettings",
        "2021-11-01",
        null,
      ],
      [
        "properties.perDatabaseSettings.minCapacity",
        "2021-11-01",
        null,
      ],
      [
        "properties.perDatabaseSettings.maxCapacity",
        "2021-11-01",
        null,
      ],
      [
        "properties.perDatabaseSettings.autoPauseDelay",
        "2023-08-01",
        null,
      ],
      [
        "properties.licenseType",
        "2021-11-01",
        null,
      ],
      [
        "properties.maintenanceConfigurationId",
        "2021-11-01",
        null,
      ],
      [
        "properties.highAvailabilityReplicaCount",
        "2021-11-01",
        null,
      ],
      [
        "properties.autoPauseDelay",
        "2023-08-01",
        null,
      ],
      [
        "properties.preferredEnclaveType",
        "2023-08-01",
        null,
      ],
      [
        "properties.availabilityZone",
        "2023-08-01",
        null,
      ],
      [
        "sku",
        "2021-11-01",
        null,
      ],
      [
        "sku.name",
        "2021-11-01",
        null,
      ],
      [
        "sku.tier",
        "2021-11-01",
        null,
      ],
      [
        "sku.size",
        "2021-11-01",
        null,
      ],
      [
        "sku.family",
        "2021-11-01",
        null,
      ],
      [
        "sku.capacity",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ElasticPoolPerDatabaseSettingsInput = z.object({
  "minCapacity": z.number().describe(
    "The minimum capacity all databases are guaranteed.",
  ).nullish(),
  "maxCapacity": z.number().describe(
    "The maximum capacity any one database can consume.",
  ).nullish(),
  "autoPauseDelay": z.number().int().describe(
    "Auto Pause Delay for per database within pool",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU, typically, a letter + Number code, e.g. P3.",
  ),
  "tier": z.string().describe(
    "The tier or edition of the particular SKU, e.g. Basic, Premium.",
  ).nullish(),
  "size": z.string().describe("Size of the particular SKU").nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe("Capacity of the particular SKU.")
    .nullish(),
});

const ElasticPoolPerDatabaseSettingsCreate: z.ZodType = z.object({
  "minCapacity": z.number().nullish(),
  "maxCapacity": z.number().nullish(),
  "autoPauseDelay": z.number().int().nullish(),
});

const ElasticPoolPropertiesCreate: z.ZodType = z.object({
  "maxSizeBytes": z.number().int().nullish(),
  "minCapacity": z.number().nullish(),
  "perDatabaseSettings": ElasticPoolPerDatabaseSettingsCreate.nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "licenseType": z.string().nullish(),
  "maintenanceConfigurationId": z.string().nullish(),
  "highAvailabilityReplicaCount": z.number().int().nullish(),
  "autoPauseDelay": z.number().int().nullish(),
  "preferredEnclaveType": z.string().nullish(),
  "availabilityZone": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const ElasticPoolPerDatabaseSettingsUpdate: z.ZodType = z.object({
  "minCapacity": z.number().nullish(),
  "maxCapacity": z.number().nullish(),
  "autoPauseDelay": z.number().int().nullish(),
});

const ElasticPoolUpdatePropertiesUpdate: z.ZodType = z.object({
  "maxSizeBytes": z.number().int().nullish(),
  "minCapacity": z.number().nullish(),
  "perDatabaseSettings": ElasticPoolPerDatabaseSettingsUpdate.nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "licenseType": z.string().nullish(),
  "maintenanceConfigurationId": z.string().nullish(),
  "highAvailabilityReplicaCount": z.number().int().nullish(),
  "autoPauseDelay": z.number().int().nullish(),
  "preferredEnclaveType": z.string().nullish(),
  "availabilityZone": z.string().nullish(),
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

const ElasticPoolPerDatabaseSettings = z.looseObject({
  "minCapacity": z.number().describe(
    "The minimum capacity all databases are guaranteed.",
  ).nullish(),
  "maxCapacity": z.number().describe(
    "The maximum capacity any one database can consume.",
  ).nullish(),
  "autoPauseDelay": z.number().int().describe(
    "Auto Pause Delay for per database within pool",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU, typically, a letter + Number code, e.g. P3.",
  ).nullish(),
  "tier": z.string().describe(
    "The tier or edition of the particular SKU, e.g. Basic, Premium.",
  ).nullish(),
  "size": z.string().describe("Size of the particular SKU").nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe("Capacity of the particular SKU.")
    .nullish(),
});

const ElasticPoolProperties = z.looseObject({
  "state": z.string().describe("The state of the elastic pool.").nullish(),
  "creationDate": z.string().describe(
    "The creation date of the elastic pool (ISO8601 format).",
  ).nullish(),
  "maxSizeBytes": z.number().int().describe(
    "The storage limit for the database elastic pool in bytes.",
  ).nullish(),
  "minCapacity": z.number().describe(
    "Minimal capacity that serverless pool will not shrink below, if not paused",
  ).nullish(),
  "perDatabaseSettings": ElasticPoolPerDatabaseSettings.describe(
    "The per database settings for the elastic pool.",
  ).nullish(),
  "zoneRedundant": z.boolean().describe(
    "Whether or not this elastic pool is zone redundant, which means the replicas of this elastic pool will be spread across multiple availability zones.",
  ).nullish(),
  "licenseType": z.string().describe(
    "The license type to apply for this elastic pool.",
  ).nullish(),
  "maintenanceConfigurationId": z.string().describe(
    "Maintenance configuration id assigned to the elastic pool. This configuration defines the period when the maintenance updates will will occur.",
  ).nullish(),
  "highAvailabilityReplicaCount": z.number().int().describe(
    "The number of secondary replicas associated with the Business Critical, Premium, or Hyperscale edition elastic pool that are used to provide high availability. Applicable only to Hyperscale elastic pools.",
  ).nullish(),
  "autoPauseDelay": z.number().int().describe(
    "Time in minutes after which elastic pool is automatically paused. A value of -1 means that automatic pause is disabled",
  ).nullish(),
  "preferredEnclaveType": z.string().describe(
    "Type of enclave requested on the elastic pool.",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "Specifies the availability zone the pool's primary replica is pinned to.",
  ).nullish(),
  "currentSku": Sku.describe("The name and tier of the current SKU.").nullish(),
});

const ElasticPool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the elastic pool.").nullish(),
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
  "properties": ElasticPoolProperties.describe("Resource properties.")
    .nullish(),
  "sku": Sku.describe(
    "The elastic pool SKU.\n\nThe list of SKUs may vary by region and support offer. To determine the SKUs (including the SKU name, tier/edition, family, and capacity) that are available to your subscription in an Azure region, use the `Capabilities_ListByLocation` REST API or the following command:\n\n```azurecli\naz sql elastic-pool list-editions -l <location> -o table\n```",
  ).nullish(),
  "kind": z.string().describe(
    "Kind of elastic pool. This is metadata used for the Azure portal experience.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ElasticPoolPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
  "properties": ElasticPoolUpdatePropertiesUpdate.nullish(),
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
  "serverName": z.string().describe("Path parameter serverName.").optional(),
  "name": z.string().describe(
    "Name of the server-elastic-pool (path parameter elasticPoolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "maxSizeBytes": z.number().int().describe(
      "The storage limit for the database elastic pool in bytes.",
    ).nullish(),
    "minCapacity": z.number().describe(
      "Minimal capacity that serverless pool will not shrink below, if not paused",
    ).nullish(),
    "perDatabaseSettings": ElasticPoolPerDatabaseSettingsInput.describe(
      "The per database settings for the elastic pool.",
    ).nullish(),
    "zoneRedundant": z.boolean().describe(
      "Whether or not this elastic pool is zone redundant, which means the replicas of this elastic pool will be spread across multiple availability zones.",
    ).nullish(),
    "licenseType": z.string().describe(
      "The license type to apply for this elastic pool. Known values: LicenseIncluded, BasePrice.",
    ).nullish(),
    "maintenanceConfigurationId": z.string().describe(
      "Maintenance configuration id assigned to the elastic pool. This configuration defines the period when the maintenance updates will will occur.",
    ).nullish(),
    "highAvailabilityReplicaCount": z.number().int().describe(
      "The number of secondary replicas associated with the Business Critical, Premium, or Hyperscale edition elastic pool that are used to provide high availability. Applicable only to Hyperscale elastic pools.",
    ).nullish(),
    "autoPauseDelay": z.number().int().describe(
      "Time in minutes after which elastic pool is automatically paused. A value of -1 means that automatic pause is disabled",
    ).nullish(),
    "preferredEnclaveType": z.string().describe(
      "Type of enclave requested on the elastic pool. Known values: Default, VBS.",
    ).nullish(),
    "availabilityZone": z.string().describe(
      "Specifies the availability zone the pool's primary replica is pinned to. Known values: NoPreference, 1, 2, 3.",
    ).nullish(),
  }).describe("Resource properties.").nullish(),
  "sku": SkuInput.describe(
    "The elastic pool SKU.\n\nThe list of SKUs may vary by region and support offer. To determine the SKUs (including the SKU name, tier/edition, family, and capacity) that are available to your subscription in an Azure region, use the `Capabilities_ListByLocation` REST API or the following command:\n\n```azurecli\naz sql elastic-pool list-editions -l <location> -o table\n```",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/servers/elasticPools. Registered at `@swamp/azure/sql/server-elastic-pool`. */
export const model = {
  type: "@swamp/azure/sql/server-elastic-pool",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, serverName, name, tags, location, properties, sku",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: elasticPoolActivitiesListByElasticPool, elasticPoolDatabaseActivitiesListByElasticPool, listMetricDefinitions, listMetrics",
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
      description: "Microsoft.Sql/servers/elasticPools as last read from Azure",
      schema: ElasticPool,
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
      description: "A server-elastic-pool found by list, named from its ARM ID",
      schema: ElasticPool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the server-elastic-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an elastic pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-elastic-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an elastic pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an elastic pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List server-elastic-pool resources; each is stored as an item named from its ARM ID. Operations: listByServer.",
      arguments: z.object({
        listOperation: z.enum(["listByServer"]).default("listByServer")
          .describe("Which list operation to call"),
        "$skip": z.number().int().describe(
          "The number of elements in the collection to skip.",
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
    "listByElasticPool": {
      description: "Gets a list of databases in an elastic pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByElasticPool"],
          "listByElasticPool",
          args,
          false,
        ),
    },
    "elasticPoolOperationsListByElasticPool": {
      description: "Gets a list of operations performed on the elastic pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["elasticPoolOperationsListByElasticPool"],
          "elasticPoolOperationsListByElasticPool",
          args,
          false,
        ),
    },
    "cancel": {
      description: "Cancels the asynchronous operation on the elastic pool.",
      arguments: z.object({
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "failover": {
      description: "Failovers an elastic pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failover"], "failover", args, true),
    },
    "elasticPoolActivitiesListByElasticPool": {
      description: "Returns elastic pool activities.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["elasticPoolActivitiesListByElasticPool"],
          "elasticPoolActivitiesListByElasticPool",
          args,
          false,
        ),
    },
    "elasticPoolDatabaseActivitiesListByElasticPool": {
      description: "Returns activity on databases inside of an elastic pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["elasticPoolDatabaseActivitiesListByElasticPool"],
          "elasticPoolDatabaseActivitiesListByElasticPool",
          args,
          false,
        ),
    },
    "listMetricDefinitions": {
      description: "Returns elastic pool metric definitions.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetricDefinitions"],
          "listMetricDefinitions",
          args,
          false,
        ),
    },
    "listMetrics": {
      description: "Returns elastic pool  metrics.",
      arguments: z.object({
        "$filter": z.string().describe(
          "An OData filter expression that describes a subset of metrics to return.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetrics"],
          "listMetrics",
          args,
          false,
        ),
    },
  },
};
