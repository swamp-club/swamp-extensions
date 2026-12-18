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

// Auto-generated extension model for @swamp/azure/cache/redis
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cache/redis.
 *
 * A single Redis item in List or Get Operation.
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
  dropKeys,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
      "2015-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
      "2015-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
      "2015-08-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.Cache/redis",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
    ],
  },
  "listUpgradeNotifications": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{name}/listUpgradeNotifications",
    "lro": false,
    "query": [
      {
        "arg": "history",
        "wire": "history",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{name}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
      "2015-08-01",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{name}/regenerateKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyType",
        "wire": "keyType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
      "2015-08-01",
    ],
  },
  "forceReboot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{name}/forceReboot",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "rebootType",
        "wire": "rebootType",
      },
      {
        "arg": "shardId",
        "wire": "shardId",
      },
      {
        "arg": "ports",
        "wire": "ports",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
      "2015-08-01",
    ],
  },
  "importData": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{name}/import",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "format",
        "wire": "format",
      },
      {
        "arg": "files",
        "wire": "files",
      },
      {
        "arg": "preferred-data-archive-auth-method",
        "wire": "preferred-data-archive-auth-method",
      },
      {
        "arg": "storage-subscription-id",
        "wire": "storage-subscription-id",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
    ],
  },
  "exportData": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{name}/export",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "format",
        "wire": "format",
      },
      {
        "arg": "prefix",
        "wire": "prefix",
      },
      {
        "arg": "container",
        "wire": "container",
      },
      {
        "arg": "preferred-data-archive-auth-method",
        "wire": "preferred-data-archive-auth-method",
      },
      {
        "arg": "storage-subscription-id",
        "wire": "storage-subscription-id",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
    ],
  },
  "flushCache": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{cacheName}/flush",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
    ],
    "pathArgs": {
      "cacheName": "name",
    },
  },
  "listByRedisCache": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{cacheName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
    ],
    "pathArgs": {
      "cacheName": "name",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cache",
    "resourceType": "redis",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2025-08-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-04-01",
      "2022-06-01",
      "2022-05-01",
      "2021-06-01",
      "2020-12-01",
      "2020-06-01",
      "2019-07-01",
      "2018-03-01",
      "2017-10-01",
      "2017-02-01",
      "2016-04-01",
      "2015-08-01",
    ],
    "fieldVersions": [
      [
        "properties.redisConfiguration.rdb-backup-enabled",
        "2020-06-01",
        null,
      ],
      [
        "properties.redisConfiguration.rdb-backup-frequency",
        "2020-06-01",
        null,
      ],
      [
        "properties.redisConfiguration.rdb-backup-max-snapshot-count",
        "2020-06-01",
        null,
      ],
      [
        "properties.redisConfiguration.rdb-storage-connection-string",
        "2020-06-01",
        null,
      ],
      [
        "properties.redisConfiguration.aof-backup-enabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.redisConfiguration.aof-storage-connection-string-0",
        "2020-06-01",
        null,
      ],
      [
        "properties.redisConfiguration.aof-storage-connection-string-1",
        "2020-06-01",
        null,
      ],
      [
        "properties.redisConfiguration.maxfragmentationmemory-reserved",
        "2020-06-01",
        null,
      ],
      [
        "properties.redisConfiguration.maxmemory-policy",
        "2020-06-01",
        null,
      ],
      [
        "properties.redisConfiguration.maxmemory-reserved",
        "2020-06-01",
        null,
      ],
      [
        "properties.redisConfiguration.maxmemory-delta",
        "2020-06-01",
        null,
      ],
      [
        "properties.redisConfiguration.notify-keyspace-events",
        "2021-06-01",
        null,
      ],
      [
        "properties.redisConfiguration.preferred-data-persistence-auth-method",
        "2022-05-01",
        null,
      ],
      [
        "properties.redisConfiguration.authnotrequired",
        "2020-12-01",
        null,
      ],
      [
        "properties.redisConfiguration.storage-subscription-id",
        "2023-04-01",
        null,
      ],
      [
        "properties.redisConfiguration.aad-enabled",
        "2023-08-01",
        null,
      ],
      [
        "properties.replicasPerMaster",
        "2019-07-01",
        null,
      ],
      [
        "properties.replicasPerPrimary",
        "2020-12-01",
        null,
      ],
      [
        "properties.minimumTlsVersion",
        "2018-03-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2020-06-01",
        null,
      ],
      [
        "properties.updateChannel",
        "2023-08-01",
        null,
      ],
      [
        "properties.disableAccessKeyAuthentication",
        "2024-03-01",
        null,
      ],
      [
        "properties.zonalAllocationPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.subnetId",
        "2016-04-01",
        null,
      ],
      [
        "zones",
        "2017-10-01",
        null,
      ],
      [
        "identity",
        "2021-06-01",
        null,
      ],
      [
        "identity.type",
        "2021-06-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RedisCommonPropertiesRedisConfigurationInput = z.looseObject({
  "rdb-backup-enabled": z.string().describe(
    "Specifies whether the RDB backup is enabled",
  ).nullish(),
  "rdb-backup-frequency": z.string().describe(
    "Specifies the frequency for creating rdb backup in minutes. Valid values: (15, 30, 60, 360, 720, 1440)",
  ).nullish(),
  "rdb-backup-max-snapshot-count": z.string().describe(
    "Specifies the maximum number of snapshots for rdb backup",
  ).nullish(),
  "rdb-storage-connection-string": z.string().describe(
    "The storage account connection string for storing rdb file",
  ).nullish(),
  "aof-backup-enabled": z.string().describe(
    "Specifies whether the aof backup is enabled",
  ).nullish(),
  "aof-storage-connection-string-0": z.string().describe(
    "First storage account connection string",
  ).nullish(),
  "aof-storage-connection-string-1": z.string().describe(
    "Second storage account connection string",
  ).nullish(),
  "maxfragmentationmemory-reserved": z.string().describe(
    "Value in megabytes reserved for fragmentation per shard",
  ).nullish(),
  "maxmemory-policy": z.string().describe(
    "The eviction strategy used when your data won't fit within its memory limit.",
  ).nullish(),
  "maxmemory-reserved": z.string().describe(
    "Value in megabytes reserved for non-cache usage per shard e.g. failover.",
  ).nullish(),
  "maxmemory-delta": z.string().describe(
    "Value in megabytes reserved for non-cache usage per shard e.g. failover.",
  ).nullish(),
  "notify-keyspace-events": z.string().describe(
    "The keyspace events which should be monitored.",
  ).nullish(),
  "preferred-data-persistence-auth-method": z.string().describe(
    "Preferred auth method to communicate to storage account used for data persistence, specify SAS or ManagedIdentity, default value is SAS",
  ).nullish(),
  "authnotrequired": z.string().describe(
    "Specifies whether the authentication is disabled. Setting this property is highly discouraged from security point of view; you should never disable authentication using this property!",
  ).nullish(),
  "storage-subscription-id": z.string().describe(
    "SubscriptionId of the storage account for persistence (aof/rdb) using ManagedIdentity.",
  ).nullish(),
  "aad-enabled": z.string().describe(
    "Specifies whether AAD based authentication has been enabled or disabled for the cache",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The type of Redis cache to deploy. Valid values: (Basic, Standard, Premium) Known values: Basic, Standard, Premium.",
  ),
  "family": z.string().describe(
    "The SKU family to use. Valid values: (C, P). (C = Basic/Standard, P = Premium). Known values: C, P.",
  ),
  "capacity": z.number().int().describe(
    "The size of the Redis cache to deploy. Valid values: for C (Basic/Standard) family (0, 1, 2, 3, 4, 5, 6), for P (Premium) family (1, 2, 3, 4).",
  ),
});

const RedisCreatePropertiesInput = z.object({
  "redisConfiguration": RedisCommonPropertiesRedisConfigurationInput.describe(
    "All Redis Settings. Few possible keys: rdb-backup-enabled,rdb-storage-connection-string,rdb-backup-frequency,maxmemory-delta, maxmemory-policy,notify-keyspace-events, aof-backup-enabled, aof-storage-connection-string-0, aof-storage-connection-string-1 etc.",
  ).nullish(),
  "redisVersion": z.string().describe(
    "Redis version. This should be in the form 'major[.minor]' (only 'major' is required) or the value 'latest' which refers to the latest stable Redis version that is available. Supported versions: 4.0, 6.0 (latest). Default value is 'latest'.",
  ).nullish(),
  "enableNonSslPort": z.boolean().describe(
    "Specifies whether the non-ssl Redis server port (6379) is enabled.",
  ).nullish(),
  "replicasPerMaster": z.number().int().describe(
    "The number of replicas to be created per primary.",
  ).nullish(),
  "replicasPerPrimary": z.number().int().describe(
    "The number of replicas to be created per primary.",
  ).nullish(),
  "tenantSettings": z.record(z.string(), z.string().nullable()).describe(
    "A dictionary of tenant settings",
  ).nullish(),
  "shardCount": z.number().int().describe(
    "The number of shards to be created on a Premium Cluster Cache.",
  ).nullish(),
  "minimumTlsVersion": z.string().describe(
    "Optional: requires clients to use a specified TLS version (or higher) to connect (e,g, '1.0', '1.1', '1.2') Known values: 1.0, 1.1, 1.2.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public endpoint access is allowed for this cache.  Value is optional but if passed in, must be 'Enabled' or 'Disabled'. If 'Disabled', private endpoints are the exclusive access method. Known values: Enabled, Disabled.",
  ).nullish(),
  "updateChannel": z.string().describe(
    "Optional: Specifies the update channel for the monthly Redis updates your Redis Cache will receive. Caches using 'Preview' update channel get latest Redis updates at least 4 weeks ahead of 'Stable' channel caches. Default value is 'Stable'. Known values: Stable, Preview.",
  ).nullish(),
  "disableAccessKeyAuthentication": z.boolean().describe(
    "Authentication to Redis through access keys is disabled when set as true. Default value is false.",
  ).nullish(),
  "zonalAllocationPolicy": z.string().describe(
    "Optional: Specifies how availability zones are allocated to the Redis cache. 'Automatic' enables zone redundancy and Azure will automatically select zones based on regional availability and capacity. 'UserDefined' will select availability zones passed in by you using the 'zones' parameter. 'NoZones' will produce a non-zonal cache. If 'zonalAllocationPolicy' is not passed, it will be set to 'UserDefined' when zones are passed in, otherwise, it will be set to 'Automatic' in regions where zones are supported and 'NoZones' in regions where zones are not supported. Known values: Automatic, UserDefined, NoZones.",
  ).nullish(),
  "sku": SkuInput.describe("The SKU of the Redis cache to deploy."),
  "subnetId": z.string().describe(
    "The full resource ID of a subnet in a virtual network to deploy the Redis cache in. Example format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/Microsoft.{Network|ClassicNetwork}/VirtualNetworks/vnet1/subnets/subnet1",
  ).nullish(),
  "staticIP": z.string().describe(
    "Static IP address. Optionally, may be specified when deploying a Redis cache inside an existing Azure Virtual Network; auto assigned by default. Set at create; cannot change.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const RedisCommonPropertiesRedisConfigurationCreate: z.ZodType = z.preprocess(
  dropKeys([
    "maxclients",
    "preferred-data-archive-auth-method",
    "zonal-configuration",
  ]),
  z.looseObject({
    "rdb-backup-enabled": z.string().nullish(),
    "rdb-backup-frequency": z.string().nullish(),
    "rdb-backup-max-snapshot-count": z.string().nullish(),
    "rdb-storage-connection-string": z.string().nullish(),
    "aof-backup-enabled": z.string().nullish(),
    "aof-storage-connection-string-0": z.string().nullish(),
    "aof-storage-connection-string-1": z.string().nullish(),
    "maxfragmentationmemory-reserved": z.string().nullish(),
    "maxmemory-policy": z.string().nullish(),
    "maxmemory-reserved": z.string().nullish(),
    "maxmemory-delta": z.string().nullish(),
    "notify-keyspace-events": z.string().nullish(),
    "preferred-data-persistence-auth-method": z.string().nullish(),
    "authnotrequired": z.string().nullish(),
    "storage-subscription-id": z.string().nullish(),
    "aad-enabled": z.string().nullish(),
  }),
);

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const RedisCreatePropertiesCreate: z.ZodType = z.object({
  "redisConfiguration": RedisCommonPropertiesRedisConfigurationCreate.nullish(),
  "redisVersion": z.string().nullish(),
  "enableNonSslPort": z.boolean().nullish(),
  "replicasPerMaster": z.number().int().nullish(),
  "replicasPerPrimary": z.number().int().nullish(),
  "tenantSettings": z.record(z.string(), z.string().nullable()).nullish(),
  "shardCount": z.number().int().nullish(),
  "minimumTlsVersion": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "updateChannel": z.string().nullish(),
  "disableAccessKeyAuthentication": z.boolean().nullish(),
  "zonalAllocationPolicy": z.string().nullish(),
  "sku": SkuCreate.nullish(),
  "subnetId": z.string().nullish(),
  "staticIP": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const RedisCommonPropertiesRedisConfigurationUpdate: z.ZodType = z.preprocess(
  dropKeys([
    "maxclients",
    "preferred-data-archive-auth-method",
    "zonal-configuration",
  ]),
  z.looseObject({
    "rdb-backup-enabled": z.string().nullish(),
    "rdb-backup-frequency": z.string().nullish(),
    "rdb-backup-max-snapshot-count": z.string().nullish(),
    "rdb-storage-connection-string": z.string().nullish(),
    "aof-backup-enabled": z.string().nullish(),
    "aof-storage-connection-string-0": z.string().nullish(),
    "aof-storage-connection-string-1": z.string().nullish(),
    "maxfragmentationmemory-reserved": z.string().nullish(),
    "maxmemory-policy": z.string().nullish(),
    "maxmemory-reserved": z.string().nullish(),
    "maxmemory-delta": z.string().nullish(),
    "notify-keyspace-events": z.string().nullish(),
    "preferred-data-persistence-auth-method": z.string().nullish(),
    "authnotrequired": z.string().nullish(),
    "storage-subscription-id": z.string().nullish(),
    "aad-enabled": z.string().nullish(),
  }),
);

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const RedisUpdatePropertiesUpdate: z.ZodType = z.object({
  "redisConfiguration": RedisCommonPropertiesRedisConfigurationUpdate.nullish(),
  "redisVersion": z.string().nullish(),
  "enableNonSslPort": z.boolean().nullish(),
  "replicasPerMaster": z.number().int().nullish(),
  "replicasPerPrimary": z.number().int().nullish(),
  "tenantSettings": z.record(z.string(), z.string().nullable()).nullish(),
  "shardCount": z.number().int().nullish(),
  "minimumTlsVersion": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "updateChannel": z.string().nullish(),
  "disableAccessKeyAuthentication": z.boolean().nullish(),
  "zonalAllocationPolicy": z.string().nullish(),
  "sku": SkuUpdate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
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

const RedisCommonPropertiesRedisConfiguration = z.looseObject({
  "rdb-backup-enabled": z.string().describe(
    "Specifies whether the RDB backup is enabled",
  ).nullish(),
  "rdb-backup-frequency": z.string().describe(
    "Specifies the frequency for creating rdb backup in minutes. Valid values: (15, 30, 60, 360, 720, 1440)",
  ).nullish(),
  "rdb-backup-max-snapshot-count": z.string().describe(
    "Specifies the maximum number of snapshots for rdb backup",
  ).nullish(),
  "rdb-storage-connection-string": z.string().describe(
    "The storage account connection string for storing rdb file",
  ).nullish(),
  "aof-backup-enabled": z.string().describe(
    "Specifies whether the aof backup is enabled",
  ).nullish(),
  "aof-storage-connection-string-0": z.string().describe(
    "First storage account connection string",
  ).nullish(),
  "aof-storage-connection-string-1": z.string().describe(
    "Second storage account connection string",
  ).nullish(),
  "maxfragmentationmemory-reserved": z.string().describe(
    "Value in megabytes reserved for fragmentation per shard",
  ).nullish(),
  "maxmemory-policy": z.string().describe(
    "The eviction strategy used when your data won't fit within its memory limit.",
  ).nullish(),
  "maxmemory-reserved": z.string().describe(
    "Value in megabytes reserved for non-cache usage per shard e.g. failover.",
  ).nullish(),
  "maxmemory-delta": z.string().describe(
    "Value in megabytes reserved for non-cache usage per shard e.g. failover.",
  ).nullish(),
  "maxclients": z.string().describe("The max clients config").nullish(),
  "notify-keyspace-events": z.string().describe(
    "The keyspace events which should be monitored.",
  ).nullish(),
  "preferred-data-archive-auth-method": z.string().describe(
    "Preferred auth method to communicate to storage account used for data archive, specify SAS or ManagedIdentity, default value is SAS",
  ).nullish(),
  "preferred-data-persistence-auth-method": z.string().describe(
    "Preferred auth method to communicate to storage account used for data persistence, specify SAS or ManagedIdentity, default value is SAS",
  ).nullish(),
  "zonal-configuration": z.string().describe("Zonal Configuration").nullish(),
  "authnotrequired": z.string().describe(
    "Specifies whether the authentication is disabled. Setting this property is highly discouraged from security point of view; you should never disable authentication using this property!",
  ).nullish(),
  "storage-subscription-id": z.string().describe(
    "SubscriptionId of the storage account for persistence (aof/rdb) using ManagedIdentity.",
  ).nullish(),
  "aad-enabled": z.string().describe(
    "Specifies whether AAD based authentication has been enabled or disabled for the cache",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The type of Redis cache to deploy. Valid values: (Basic, Standard, Premium)",
  ).nullish(),
  "family": z.string().describe(
    "The SKU family to use. Valid values: (C, P). (C = Basic/Standard, P = Premium).",
  ).nullish(),
  "capacity": z.number().int().describe(
    "The size of the Redis cache to deploy. Valid values: for C (Basic/Standard) family (0, 1, 2, 3, 4, 5, 6), for P (Premium) family (1, 2, 3, 4).",
  ).nullish(),
});

const RedisAccessKeys = z.looseObject({
  "primaryKey": z.string().meta({ sensitive: true }).describe(
    "The current primary key that clients can use to authenticate with Redis cache.",
  ).nullish(),
  "secondaryKey": z.string().meta({ sensitive: true }).describe(
    "The current secondary key that clients can use to authenticate with Redis cache.",
  ).nullish(),
});

const RedisLinkedServer = z.looseObject({
  "id": z.string().describe("Linked server Id.").nullish(),
});

const RedisInstanceDetails = z.looseObject({
  "sslPort": z.number().int().describe("Redis instance SSL port.").nullish(),
  "nonSslPort": z.number().int().describe(
    "If enableNonSslPort is true, provides Redis instance Non-SSL port.",
  ).nullish(),
  "zone": z.string().describe(
    "If the Cache uses availability zones, specifies availability zone where this instance is located.",
  ).nullish(),
  "shardId": z.number().int().describe(
    "If clustering is enabled, the Shard ID of Redis Instance",
  ).nullish(),
  "isMaster": z.boolean().describe(
    "Specifies whether the instance is a primary node.",
  ).nullish(),
  "isPrimary": z.boolean().describe(
    "Specifies whether the instance is a primary node.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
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

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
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

const RedisProperties = z.looseObject({
  "redisConfiguration": RedisCommonPropertiesRedisConfiguration.describe(
    "All Redis Settings. Few possible keys: rdb-backup-enabled,rdb-storage-connection-string,rdb-backup-frequency,maxmemory-delta, maxmemory-policy,notify-keyspace-events, aof-backup-enabled, aof-storage-connection-string-0, aof-storage-connection-string-1 etc.",
  ).nullish(),
  "redisVersion": z.string().describe(
    "Redis version. This should be in the form 'major[.minor]' (only 'major' is required) or the value 'latest' which refers to the latest stable Redis version that is available. Supported versions: 4.0, 6.0 (latest). Default value is 'latest'.",
  ).nullish(),
  "enableNonSslPort": z.boolean().describe(
    "Specifies whether the non-ssl Redis server port (6379) is enabled.",
  ).nullish(),
  "replicasPerMaster": z.number().int().describe(
    "The number of replicas to be created per primary.",
  ).nullish(),
  "replicasPerPrimary": z.number().int().describe(
    "The number of replicas to be created per primary.",
  ).nullish(),
  "tenantSettings": z.record(z.string(), z.string().nullable()).describe(
    "A dictionary of tenant settings",
  ).nullish(),
  "shardCount": z.number().int().describe(
    "The number of shards to be created on a Premium Cluster Cache.",
  ).nullish(),
  "minimumTlsVersion": z.string().describe(
    "Optional: requires clients to use a specified TLS version (or higher) to connect (e,g, '1.0', '1.1', '1.2')",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public endpoint access is allowed for this cache.  Value is optional but if passed in, must be 'Enabled' or 'Disabled'. If 'Disabled', private endpoints are the exclusive access method.",
  ).nullish(),
  "updateChannel": z.string().describe(
    "Optional: Specifies the update channel for the monthly Redis updates your Redis Cache will receive. Caches using 'Preview' update channel get latest Redis updates at least 4 weeks ahead of 'Stable' channel caches. Default value is 'Stable'.",
  ).nullish(),
  "disableAccessKeyAuthentication": z.boolean().describe(
    "Authentication to Redis through access keys is disabled when set as true. Default value is false.",
  ).nullish(),
  "zonalAllocationPolicy": z.string().describe(
    "Optional: Specifies how availability zones are allocated to the Redis cache. 'Automatic' enables zone redundancy and Azure will automatically select zones based on regional availability and capacity. 'UserDefined' will select availability zones passed in by you using the 'zones' parameter. 'NoZones' will produce a non-zonal cache. If 'zonalAllocationPolicy' is not passed, it will be set to 'UserDefined' when zones are passed in, otherwise, it will be set to 'Automatic' in regions where zones are supported and 'NoZones' in regions where zones are not supported.",
  ).nullish(),
  "sku": Sku.describe("The SKU of the Redis cache to deploy.").nullish(),
  "subnetId": z.string().describe(
    "The full resource ID of a subnet in a virtual network to deploy the Redis cache in. Example format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/Microsoft.{Network|ClassicNetwork}/VirtualNetworks/vnet1/subnets/subnet1",
  ).nullish(),
  "staticIP": z.string().describe(
    "Static IP address. Optionally, may be specified when deploying a Redis cache inside an existing Azure Virtual Network; auto assigned by default.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Redis instance provisioning status.",
  ).nullish(),
  "hostName": z.string().describe("Redis host name.").nullish(),
  "port": z.number().int().describe("Redis non-SSL port.").nullish(),
  "sslPort": z.number().int().describe("Redis SSL port.").nullish(),
  "accessKeys": RedisAccessKeys.describe(
    "The keys of the Redis cache - not set if this object is not the response to Create or Update redis cache",
  ).nullish(),
  "linkedServers": z.array(RedisLinkedServer).describe(
    "List of the linked servers associated with the cache",
  ).nullish(),
  "instances": z.array(RedisInstanceDetails).describe(
    "List of the Redis instances associated with the cache",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connection associated with the specified redis cache",
  ).nullish(),
  "targetAmrResourceId": z.string().describe(
    "The resource ID of the target Azure Managed Redis resource that this Azure Cache for Redis resource is being migrated to.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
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

const RedisResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Redis cache.").nullish(),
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
  "properties": RedisProperties.describe("Redis cache properties.").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RedisCreatePropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": RedisUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["properties", "location"];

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
  "name": z.string().describe("Name of the redis (path parameter name).")
    .optional(),
  "properties": z.object({
    "redisConfiguration": RedisCommonPropertiesRedisConfigurationInput.describe(
      "All Redis Settings. Few possible keys: rdb-backup-enabled,rdb-storage-connection-string,rdb-backup-frequency,maxmemory-delta, maxmemory-policy,notify-keyspace-events, aof-backup-enabled, aof-storage-connection-string-0, aof-storage-connection-string-1 etc.",
    ).nullish(),
    "redisVersion": z.string().describe(
      "Redis version. This should be in the form 'major[.minor]' (only 'major' is required) or the value 'latest' which refers to the latest stable Redis version that is available. Supported versions: 4.0, 6.0 (latest). Default value is 'latest'.",
    ).nullish(),
    "enableNonSslPort": z.boolean().describe(
      "Specifies whether the non-ssl Redis server port (6379) is enabled.",
    ).nullish(),
    "replicasPerMaster": z.number().int().describe(
      "The number of replicas to be created per primary.",
    ).nullish(),
    "replicasPerPrimary": z.number().int().describe(
      "The number of replicas to be created per primary.",
    ).nullish(),
    "tenantSettings": z.record(z.string(), z.string().nullable()).describe(
      "A dictionary of tenant settings",
    ).nullish(),
    "shardCount": z.number().int().describe(
      "The number of shards to be created on a Premium Cluster Cache.",
    ).nullish(),
    "minimumTlsVersion": z.string().describe(
      "Optional: requires clients to use a specified TLS version (or higher) to connect (e,g, '1.0', '1.1', '1.2') Known values: 1.0, 1.1, 1.2.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Whether or not public endpoint access is allowed for this cache.  Value is optional but if passed in, must be 'Enabled' or 'Disabled'. If 'Disabled', private endpoints are the exclusive access method. Known values: Enabled, Disabled.",
    ).nullish(),
    "updateChannel": z.string().describe(
      "Optional: Specifies the update channel for the monthly Redis updates your Redis Cache will receive. Caches using 'Preview' update channel get latest Redis updates at least 4 weeks ahead of 'Stable' channel caches. Default value is 'Stable'. Known values: Stable, Preview.",
    ).nullish(),
    "disableAccessKeyAuthentication": z.boolean().describe(
      "Authentication to Redis through access keys is disabled when set as true. Default value is false.",
    ).nullish(),
    "zonalAllocationPolicy": z.string().describe(
      "Optional: Specifies how availability zones are allocated to the Redis cache. 'Automatic' enables zone redundancy and Azure will automatically select zones based on regional availability and capacity. 'UserDefined' will select availability zones passed in by you using the 'zones' parameter. 'NoZones' will produce a non-zonal cache. If 'zonalAllocationPolicy' is not passed, it will be set to 'UserDefined' when zones are passed in, otherwise, it will be set to 'Automatic' in regions where zones are supported and 'NoZones' in regions where zones are not supported. Known values: Automatic, UserDefined, NoZones.",
    ).nullish(),
    "sku": SkuInput.describe("The SKU of the Redis cache to deploy.").nullish(),
    "subnetId": z.string().describe(
      "The full resource ID of a subnet in a virtual network to deploy the Redis cache in. Example format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/Microsoft.{Network|ClassicNetwork}/VirtualNetworks/vnet1/subnets/subnet1",
    ).nullish(),
    "staticIP": z.string().describe(
      "Static IP address. Optionally, may be specified when deploying a Redis cache inside an existing Azure Virtual Network; auto assigned by default. Set at create; cannot change.",
    ).nullish(),
  }).describe("Redis cache properties.").nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting where the resource needs to come from.",
  ).nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The identity of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cache/redis. Registered at `@swamp/azure/cache/redis`. */
export const model = {
  type: "@swamp/azure/cache/redis",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Cache/redis as last read from Azure",
      schema: RedisResource,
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
      description: "A redis found by list, named from its ARM ID",
      schema: RedisResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the redis, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Redis cache (resource description).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the redis is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an existing Redis cache.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Redis cache.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List redis resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "listUpgradeNotifications": {
      description:
        "[Deprecated] Gets any upgrade notifications for a Redis cache.",
      arguments: z.object({
        "history": z.number().describe(
          "how many minutes in past to look for upgrade notifications",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listUpgradeNotifications"],
          "listUpgradeNotifications",
          args,
          false,
        ),
    },
    "listKeys": {
      description:
        "Retrieve a Redis cache's access keys. This operation requires write permission to the cache resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKey": {
      description:
        "Regenerate Redis cache's access keys. This operation requires write permission to the cache resource.",
      arguments: z.object({
        "keyType": z.enum(["Primary", "Secondary"]).describe(
          "The Redis access key to regenerate.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKey"],
          "regenerateKey",
          args,
          true,
          "secretResult",
        ),
    },
    "forceReboot": {
      description:
        "Reboot specified Redis node(s). This operation requires write permission to the cache resource. There can be potential data loss.",
      arguments: z.object({
        "rebootType": z.string().describe(
          "Which Redis node(s) to reboot. Depending on this value data loss is possible. Known values: PrimaryNode, SecondaryNode, AllNodes.",
        ).nullish(),
        "shardId": z.number().int().describe(
          "If clustering is enabled, the ID of the shard to be rebooted.",
        ).nullish(),
        "ports": z.array(z.number().int()).describe(
          "A list of redis instances to reboot, specified by per-instance SSL ports or non-SSL ports.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["forceReboot"],
          "forceReboot",
          args,
          true,
        ),
    },
    "importData": {
      description: "Import data into Redis cache.",
      arguments: z.object({
        "format": z.string().describe("File format.").nullish(),
        "files": z.array(z.string()).describe("files to import.").nullish(),
        "preferred-data-archive-auth-method": z.string().describe(
          "Preferred auth method to communicate to storage account used for data archive, specify SAS or ManagedIdentity, default value is SAS",
        ).nullish(),
        "storage-subscription-id": z.string().describe(
          "Subscription id of the storage container containing files to import using Managed Identity.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["importData"],
          "importData",
          args,
          true,
        ),
    },
    "exportData": {
      description: "Export data from the redis cache to blobs in a container.",
      arguments: z.object({
        "format": z.string().describe("File format.").nullish(),
        "prefix": z.string().describe("Prefix to use for exported files.")
          .nullish(),
        "container": z.string().describe("Container name to export to.")
          .nullish(),
        "preferred-data-archive-auth-method": z.string().describe(
          "Preferred auth method to communicate to storage account used for data archive, specify SAS or ManagedIdentity, default value is SAS",
        ).nullish(),
        "storage-subscription-id": z.string().describe(
          "Subscription id of the storage container for data to be exported using ManagedIdentity.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportData"],
          "exportData",
          args,
          true,
        ),
    },
    "flushCache": {
      description: "Deletes all of the keys in a cache.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["flushCache"],
          "flushCache",
          args,
          true,
        ),
    },
    "listByRedisCache": {
      description:
        "Gets the private link resources that need to be created for a redis cache.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByRedisCache"],
          "listByRedisCache",
          args,
          false,
        ),
    },
  },
};
