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

// Auto-generated extension model for @swamp/azure/documentdb/database-account-mongodb-database-collection-throughput-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/databaseAccounts/mongodbDatabases/collections/throughputSettings.
 *
 * An Azure Cosmos DB resource throughput.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/mongodbDatabases/{databaseName}/collections/{collectionName}/throughputSettings/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/mongodbDatabases/{databaseName}/collections/{collectionName}/throughputSettings/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
    ],
  },
  "mongoDBContainerRetrieveThroughputDistribution": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/mongodbDatabases/{databaseName}/collections/{collectionName}/throughputSettings/default/retrieveThroughputDistribution",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "identityArg",
        "wire": "identity",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-09-15-preview",
      "2023-03-15-preview",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
    ],
  },
  "mongoDBContainerRedistributeThroughput": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/mongodbDatabases/{databaseName}/collections/{collectionName}/throughputSettings/default/redistributeThroughput",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "identityArg",
        "wire": "identity",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-04-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-05-15-preview",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-09-15-preview",
      "2023-03-15-preview",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-08-15-preview",
      "2022-05-15-preview",
      "2022-02-15-preview",
    ],
  },
  "migrateMongoDBCollectionToAutoscale": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/mongodbDatabases/{databaseName}/collections/{collectionName}/throughputSettings/default/migrateToAutoscale",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-04-01",
      "2020-03-01",
    ],
  },
  "migrateMongoDBCollectionToManualThroughput": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/mongodbDatabases/{databaseName}/collections/{collectionName}/throughputSettings/default/migrateToManualThroughput",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-04-01",
      "2020-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType":
      "databaseAccounts/mongodbDatabases/collections/throughputSettings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/mongodbDatabases/{databaseName}/collections/{collectionName}/throughputSettings/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "databaseName": "databaseName",
      "collectionName": "collectionName",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-05-15",
      "2021-04-15",
      "2021-04-01-preview",
      "2021-03-15",
      "2021-03-01-preview",
      "2021-01-15",
      "2020-09-01",
      "2020-06-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2019-12-12",
      "2019-08-01",
    ],
    "fieldVersions": [
      [
        "identity",
        "2026-03-15",
        null,
      ],
      [
        "identity.type",
        "2026-03-15",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2026-03-15",
        null,
      ],
      [
        "properties.resource.autoscaleSettings",
        "2020-04-01",
        null,
      ],
      [
        "properties.resource.autoscaleSettings.maxThroughput",
        "2020-04-01",
        null,
      ],
      [
        "properties.resource.autoscaleSettings.autoUpgradePolicy",
        "2020-04-01",
        null,
      ],
      [
        "properties.resource.autoscaleSettings.autoUpgradePolicy.throughputPolicy",
        "2020-04-01",
        null,
      ],
      [
        "properties.resource.autoscaleSettings.autoUpgradePolicy.throughputPolicy.isEnabled",
        "2020-04-01",
        null,
      ],
      [
        "properties.resource.autoscaleSettings.autoUpgradePolicy.throughputPolicy.incrementPercent",
        "2020-04-01",
        null,
      ],
      [
        "properties.resource.throughputBuckets",
        "2026-07-15",
        null,
      ],
      [
        "properties.resource.throughputBuckets[].id",
        "2026-03-15",
        null,
      ],
      [
        "properties.resource.throughputBuckets[].maxThroughputPercentage",
        "2026-03-15",
        null,
      ],
      [
        "properties.resource.throughputBuckets[].isDefaultBucket",
        "2026-03-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedServiceIdentityUserAssignedIdentitiesInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned,UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the resource. The type 'SystemAssigned,UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the service.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentitiesInput.nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ThroughputPolicyResourceInput = z.object({
  "isEnabled": z.boolean().describe(
    "Determines whether the ThroughputPolicy is active or not",
  ).nullish(),
  "incrementPercent": z.number().int().describe(
    "Represents the percentage by which throughput can increase every time throughput policy kicks in.",
  ).nullish(),
});

const AutoUpgradePolicyResourceInput = z.object({
  "throughputPolicy": ThroughputPolicyResourceInput.describe(
    "Represents throughput policy which service must adhere to for auto-upgrade",
  ).nullish(),
});

const AutoscaleSettingsResourceInput = z.object({
  "maxThroughput": z.number().int().describe(
    "Represents maximum throughput container can scale up to.",
  ),
  "autoUpgradePolicy": AutoUpgradePolicyResourceInput.describe(
    "Cosmos DB resource auto-upgrade policy",
  ).nullish(),
});

const ThroughputBucketResourceInput = z.object({
  "id": z.number().int().describe("Represents the throughput bucket id"),
  "maxThroughputPercentage": z.number().int().describe(
    "Represents maximum percentage throughput that can be used by the bucket",
  ),
  "isDefaultBucket": z.boolean().describe(
    "Indicates whether this is the default throughput bucket",
  ).nullish(),
});

const ThroughputSettingsResourceInput = z.object({
  "throughput": z.number().int().describe(
    "Value of the Cosmos DB resource throughput. Either throughput is required or autoscaleSettings is required, but not both.",
  ).nullish(),
  "autoscaleSettings": AutoscaleSettingsResourceInput.describe(
    "Cosmos DB resource for autoscale settings. Either throughput is required or autoscaleSettings is required, but not both.",
  ).nullish(),
  "throughputBuckets": z.array(ThroughputBucketResourceInput).describe(
    "Array of throughput bucket limits to be applied to the Cosmos DB container",
  ).nullish(),
});

const ThroughputSettingsUpdatePropertiesInput = z.object({
  "resource": ThroughputSettingsResourceInput.describe(
    "The standard JSON format of a resource throughput",
  ),
});

const ManagedServiceIdentityUserAssignedIdentitiesCreate: z.ZodType = z.object(
  {},
);

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentitiesCreate.nullable(),
  ).nullish(),
});

const ThroughputPolicyResourceCreate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
  "incrementPercent": z.number().int().nullish(),
});

const AutoUpgradePolicyResourceCreate: z.ZodType = z.object({
  "throughputPolicy": ThroughputPolicyResourceCreate.nullish(),
});

const AutoscaleSettingsResourceCreate: z.ZodType = z.object({
  "maxThroughput": z.number().int().nullish(),
  "autoUpgradePolicy": AutoUpgradePolicyResourceCreate.nullish(),
});

const ThroughputBucketResourceCreate: z.ZodType = z.object({
  "id": z.number().int().nullish(),
  "maxThroughputPercentage": z.number().int().nullish(),
  "isDefaultBucket": z.boolean().nullish(),
});

const ThroughputSettingsResourceCreate: z.ZodType = z.object({
  "throughput": z.number().int().nullish(),
  "autoscaleSettings": AutoscaleSettingsResourceCreate.nullish(),
  "throughputBuckets": z.array(ThroughputBucketResourceCreate).nullish(),
});

const ThroughputSettingsUpdatePropertiesCreate: z.ZodType = z.object({
  "resource": ThroughputSettingsResourceCreate.nullish(),
});

const PhysicalPartitionIdInput = z.object({
  "id": z.string().describe("Id of a physical partition"),
});

const RetrieveThroughputPropertiesResourceInput = z.object({
  "physicalPartitionIds": z.array(PhysicalPartitionIdInput).describe(
    "Array of PhysicalPartitionId objects.",
  ),
});

const RetrieveThroughputPropertiesInput = z.object({
  "resource": RetrieveThroughputPropertiesResourceInput.describe(
    "The standard JSON format of a resource throughput",
  ),
});

const PhysicalPartitionThroughputInfoResourceInput = z.object({
  "id": z.string().describe("Id of a physical partition"),
  "throughput": z.number().describe("Throughput of a physical partition")
    .nullish(),
  "targetThroughput": z.number().describe(
    "Target throughput of a physical partition",
  ).nullish(),
});

const RedistributeThroughputPropertiesResourceInput = z.object({
  "throughputPolicy": z.string().describe(
    "ThroughputPolicy to apply for throughput redistribution Known values: none, equal, custom.",
  ),
  "targetPhysicalPartitionThroughputInfo": z.array(
    PhysicalPartitionThroughputInfoResourceInput,
  ).describe("Array of PhysicalPartitionThroughputInfoResource objects."),
  "sourcePhysicalPartitionThroughputInfo": z.array(
    PhysicalPartitionThroughputInfoResourceInput,
  ).describe("Array of PhysicalPartitionThroughputInfoResource objects."),
});

const RedistributeThroughputPropertiesInput = z.object({
  "resource": RedistributeThroughputPropertiesResourceInput.describe(
    "The standard JSON format of a resource throughput",
  ),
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

const ThroughputPolicyResource = z.looseObject({
  "isEnabled": z.boolean().describe(
    "Determines whether the ThroughputPolicy is active or not",
  ).nullish(),
  "incrementPercent": z.number().int().describe(
    "Represents the percentage by which throughput can increase every time throughput policy kicks in.",
  ).nullish(),
});

const AutoUpgradePolicyResource = z.looseObject({
  "throughputPolicy": ThroughputPolicyResource.describe(
    "Represents throughput policy which service must adhere to for auto-upgrade",
  ).nullish(),
});

const AutoscaleSettingsResource = z.looseObject({
  "maxThroughput": z.number().int().describe(
    "Represents maximum throughput container can scale up to.",
  ).nullish(),
  "autoUpgradePolicy": AutoUpgradePolicyResource.describe(
    "Cosmos DB resource auto-upgrade policy",
  ).nullish(),
  "targetMaxThroughput": z.number().int().describe(
    "Represents target maximum throughput container can scale up to once offer is no longer in pending state.",
  ).nullish(),
});

const ThroughputBucketResource = z.looseObject({
  "id": z.number().int().describe("Represents the throughput bucket id")
    .nullish(),
  "maxThroughputPercentage": z.number().int().describe(
    "Represents maximum percentage throughput that can be used by the bucket",
  ).nullish(),
  "isDefaultBucket": z.boolean().describe(
    "Indicates whether this is the default throughput bucket",
  ).nullish(),
});

const ThroughputSettingsGetPropertiesResource = z.looseObject({
  "throughput": z.number().int().describe(
    "Value of the Cosmos DB resource throughput. Either throughput is required or autoscaleSettings is required, but not both.",
  ).nullish(),
  "autoscaleSettings": AutoscaleSettingsResource.describe(
    "Cosmos DB resource for autoscale settings. Either throughput is required or autoscaleSettings is required, but not both.",
  ).nullish(),
  "minimumThroughput": z.string().describe(
    "The minimum throughput of the resource",
  ).nullish(),
  "offerReplacePending": z.string().describe(
    "The throughput replace is pending",
  ).nullish(),
  "instantMaximumThroughput": z.string().describe(
    "The offer throughput value to instantly scale up without triggering splits",
  ).nullish(),
  "softAllowedMaximumThroughput": z.string().describe(
    "The maximum throughput value or the maximum maxThroughput value (for autoscale) that can be specified",
  ).nullish(),
  "throughputBuckets": z.array(ThroughputBucketResource).describe(
    "Array of throughput bucket limits to be applied to the Cosmos DB container",
  ).nullish(),
  "_rid": z.string().describe(
    "A system generated property. A unique identifier.",
  ).nullish(),
  "_ts": z.number().describe(
    "A system generated property that denotes the last updated timestamp of the resource.",
  ).nullish(),
  "_etag": z.string().describe(
    "A system generated property representing the resource etag required for optimistic concurrency control.",
  ).nullish(),
});

const ThroughputSettingsGetProperties = z.looseObject({
  "resource": ThroughputSettingsGetPropertiesResource.nullish(),
});

const ManagedServiceIdentityUserAssignedIdentities = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned,UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the service.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentities.nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ThroughputSettingsGetResults = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ThroughputSettingsGetProperties.describe(
    "The properties of an Azure Cosmos DB resource throughput",
  ).nullish(),
  "location": z.string().describe(
    "The location of the resource group to which the resource belongs.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with \\"defaultExperience\\": \\"Cassandra\\". Current \\"defaultExperience\\" values also include \\"Table\\", \\"Graph\\", \\"DocumentDB\\", and \\"MongoDB\\".',
  ).nullish(),
  "identity": ManagedServiceIdentity.describe("Identity for the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "properties": ThroughputSettingsUpdatePropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "collectionName": z.string().describe("Path parameter collectionName.")
    .optional(),
  "location": z.string().describe(
    "The location of the resource group to which the resource belongs.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with "defaultExperience": "Cassandra". Current "defaultExperience" values also include "Table", "Graph", "DocumentDB", and "MongoDB".',
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe("Identity for the resource.")
    .nullish(),
  "properties": ThroughputSettingsUpdatePropertiesInput.describe(
    "Properties to update Azure Cosmos DB resource throughput.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/databaseAccounts/mongodbDatabases/collections/throughputSettings. Registered at `@swamp/azure/documentdb/database-account-mongodb-database-collection-throughput-setting`. */
export const model = {
  type:
    "@swamp/azure/documentdb/database-account-mongodb-database-collection-throughput-setting",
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
        "Microsoft.DocumentDB/databaseAccounts/mongodbDatabases/collections/throughputSettings as last read from Azure",
      schema: ThroughputSettingsGetResults,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the database-account-mongodb-database-collection-throughput-setting, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the RUs per second of the MongoDB collection under an existing Azure Cosmos DB database account with the provided name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-account-mongodb-database-collection-throughput-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    "mongoDBContainerRetrieveThroughputDistribution": {
      description:
        "Retrieve throughput distribution for an Azure Cosmos DB MongoDB container",
      arguments: z.object({
        "locationArg": z.string().describe(
          "The location of the resource group to which the resource belongs.",
        ).nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with "defaultExperience": "Cassandra". Current "defaultExperience" values also include "Table", "Graph", "DocumentDB", and "MongoDB".',
        ).nullish(),
        "identityArg": ManagedServiceIdentityInput.describe(
          "Identity for the resource.",
        ).nullish(),
        "propertiesArg": RetrieveThroughputPropertiesInput.describe(
          "Properties to retrieve throughput parameters object",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["mongoDBContainerRetrieveThroughputDistribution"],
          "mongoDBContainerRetrieveThroughputDistribution",
          args,
          true,
        ),
    },
    "mongoDBContainerRedistributeThroughput": {
      description:
        "Redistribute throughput for an Azure Cosmos DB MongoDB container",
      arguments: z.object({
        "locationArg": z.string().describe(
          "The location of the resource group to which the resource belongs.",
        ).nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with "defaultExperience": "Cassandra". Current "defaultExperience" values also include "Table", "Graph", "DocumentDB", and "MongoDB".',
        ).nullish(),
        "identityArg": ManagedServiceIdentityInput.describe(
          "Identity for the resource.",
        ).nullish(),
        "propertiesArg": RedistributeThroughputPropertiesInput.describe(
          "Properties to redistribute throughput parameters object",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["mongoDBContainerRedistributeThroughput"],
          "mongoDBContainerRedistributeThroughput",
          args,
          true,
        ),
    },
    "migrateMongoDBCollectionToAutoscale": {
      description:
        "Migrate an Azure Cosmos DB MongoDB collection from manual throughput to autoscale",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrateMongoDBCollectionToAutoscale"],
          "migrateMongoDBCollectionToAutoscale",
          args,
          true,
        ),
    },
    "migrateMongoDBCollectionToManualThroughput": {
      description:
        "Migrate an Azure Cosmos DB MongoDB collection from autoscale to manual throughput",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrateMongoDBCollectionToManualThroughput"],
          "migrateMongoDBCollectionToManualThroughput",
          args,
          true,
        ),
    },
  },
};
