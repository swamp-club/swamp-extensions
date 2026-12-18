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

// Auto-generated extension model for @swamp/azure/cache/redis-enterprise-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cache/redisEnterprise/databases.
 *
 * Describes a database on the Redis Enterprise cluster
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "list:listByCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/regenerateKey",
    "lro": true,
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
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "import": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/import",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sasUris",
        "wire": "sasUris",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "export": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/export",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sasUri",
        "wire": "sasUri",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "forceUnlink": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/forceUnlink",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "ids",
        "wire": "ids",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-02-01-preview",
    ],
  },
  "forceLinkToReplicationGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/forceLinkToReplicationGroup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "geoReplication",
        "wire": "geoReplication",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
  },
  "flush": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/flush",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "ids",
        "wire": "ids",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
    ],
  },
  "upgradeDBRedisVersion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}/upgradeDBRedisVersion",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cache",
    "resourceType": "redisEnterprise/databases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/databases/{databaseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "databaseName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-09-01",
        null,
      ],
      [
        "properties",
        "2021-03-01",
        null,
      ],
      [
        "properties.clientProtocol",
        "2021-03-01",
        null,
      ],
      [
        "properties.port",
        "2021-03-01",
        null,
      ],
      [
        "properties.clusteringPolicy",
        "2021-03-01",
        null,
      ],
      [
        "properties.evictionPolicy",
        "2021-03-01",
        null,
      ],
      [
        "properties.persistence",
        "2021-03-01",
        null,
      ],
      [
        "properties.persistence.aofEnabled",
        "2021-03-01",
        null,
      ],
      [
        "properties.persistence.rdbEnabled",
        "2021-03-01",
        null,
      ],
      [
        "properties.persistence.aofFrequency",
        "2021-03-01",
        null,
      ],
      [
        "properties.persistence.rdbFrequency",
        "2021-03-01",
        null,
      ],
      [
        "properties.modules",
        "2021-03-01",
        null,
      ],
      [
        "properties.modules[].name",
        "2021-03-01",
        null,
      ],
      [
        "properties.modules[].args",
        "2021-03-01",
        null,
      ],
      [
        "properties.geoReplication",
        "2022-01-01",
        null,
      ],
      [
        "properties.geoReplication.groupNickname",
        "2022-01-01",
        null,
      ],
      [
        "properties.geoReplication.linkedDatabases",
        "2022-01-01",
        null,
      ],
      [
        "properties.geoReplication.linkedDatabases[].id",
        "2022-01-01",
        null,
      ],
      [
        "properties.deferUpgrade",
        "2025-04-01",
        null,
      ],
      [
        "properties.accessKeysAuthentication",
        "2025-04-01",
        null,
      ],
      [
        "properties.notifyKeyspaceEvents",
        "2026-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PersistenceInput = z.object({
  "aofEnabled": z.boolean().describe(
    "Sets whether AOF is enabled. Note that at most one of AOF or RDB persistence may be enabled.",
  ).nullish(),
  "rdbEnabled": z.boolean().describe(
    "Sets whether RDB is enabled. Note that at most one of AOF or RDB persistence may be enabled.",
  ).nullish(),
  "aofFrequency": z.string().describe(
    "Sets the frequency at which data is written to disk. Defaults to '1s', meaning 'every second'. Note that the 'always' setting is deprecated, because of its performance impact. Known values: 1s, always.",
  ).nullish(),
  "rdbFrequency": z.string().describe(
    "Sets the frequency at which a snapshot of the database is created. Known values: 1h, 6h, 12h.",
  ).nullish(),
});

const ModuleInput = z.object({
  "name": z.string().describe(
    "The name of the module, e.g. 'RedisBloom', 'RediSearch', 'RedisTimeSeries' Set at create; cannot change.",
  ),
  "args": z.string().describe(
    "Configuration options for the module, e.g. 'ERROR_RATE 0.01 INITIAL_SIZE 400'. Set at create; cannot change.",
  ).nullish(),
});

const LinkedDatabaseInput = z.object({
  "id": z.string().describe(
    "Resource ID of a database resource to link with this database. Set at create; cannot change.",
  ).nullish(),
});

const DatabasePropertiesGeoReplicationInput = z.object({
  "groupNickname": z.string().describe(
    "Name for the group of linked database resources Set at create; cannot change.",
  ).nullish(),
  "linkedDatabases": z.array(LinkedDatabaseInput).describe(
    "List of database resources to link with this database",
  ).nullish(),
});

const DatabaseCreatePropertiesInput = z.object({
  "clientProtocol": z.string().describe(
    "Specifies whether redis clients can connect using TLS-encrypted or plaintext redis protocols. Default is TLS-encrypted. Known values: Encrypted, Plaintext.",
  ).nullish(),
  "port": z.number().int().describe(
    "TCP port of the database endpoint. Specified at create time. Defaults to an available port. Set at create; cannot change.",
  ).nullish(),
  "clusteringPolicy": z.string().describe(
    "Clustering policy - default is OSSCluster. This property can be updated only if the current value is NoCluster. If the value is OSSCluster or EnterpriseCluster, it cannot be updated without deleting the database. Known values: EnterpriseCluster, OSSCluster, NoCluster.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Redis eviction policy - default is VolatileLRU Known values: AllKeysLFU, AllKeysLRU, AllKeysRandom, VolatileLRU, VolatileLFU, VolatileTTL, VolatileRandom, NoEviction.",
  ).nullish(),
  "persistence": PersistenceInput.describe("Persistence settings").nullish(),
  "modules": z.array(ModuleInput).describe(
    "Optional set of redis modules to enable in this database - modules can only be added at creation time. Set at create; cannot change.",
  ).nullish(),
  "geoReplication": DatabasePropertiesGeoReplicationInput.describe(
    "Optional set of properties to configure geo replication for this database. Set at create; cannot change.",
  ).nullish(),
  "deferUpgrade": z.string().describe(
    "Option to defer upgrade when newest version is released - default is NotDeferred. Learn more: https://aka.ms/redisversionupgrade Known values: Deferred, NotDeferred.",
  ).nullish(),
  "accessKeysAuthentication": z.string().describe(
    "This property can be Enabled/Disabled to allow or deny access with the current access keys. Can be updated even after database is created. Default is Disabled. Known values: Disabled, Enabled.",
  ).nullish(),
  "notifyKeyspaceEvents": z.string().describe(
    "Specifies which keyspace events should trigger notifications. Default is an empty string, meaning this feature is disabled. When enabled, at least 'K' (keyspace events) or 'E' (keyevent events) must be present. For example, 'AKE' enables all standard events. See https://redis.io/docs/latest/develop/use/keyspace-notifications/ for the complete list of event types.",
  ).nullish(),
});

const PersistenceCreate: z.ZodType = z.object({
  "aofEnabled": z.boolean().nullish(),
  "rdbEnabled": z.boolean().nullish(),
  "aofFrequency": z.string().nullish(),
  "rdbFrequency": z.string().nullish(),
});

const ModuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "args": z.string().nullish(),
});

const LinkedDatabaseCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DatabasePropertiesGeoReplicationCreate: z.ZodType = z.object({
  "groupNickname": z.string().nullish(),
  "linkedDatabases": z.array(LinkedDatabaseCreate).nullish(),
});

const DatabaseCreatePropertiesCreate: z.ZodType = z.object({
  "clientProtocol": z.string().nullish(),
  "port": z.number().int().nullish(),
  "clusteringPolicy": z.string().nullish(),
  "evictionPolicy": z.string().nullish(),
  "persistence": PersistenceCreate.nullish(),
  "modules": z.array(ModuleCreate).nullish(),
  "geoReplication": DatabasePropertiesGeoReplicationCreate.nullish(),
  "deferUpgrade": z.string().nullish(),
  "accessKeysAuthentication": z.string().nullish(),
  "notifyKeyspaceEvents": z.string().nullish(),
});

const PersistenceUpdate: z.ZodType = z.object({
  "aofEnabled": z.boolean().nullish(),
  "rdbEnabled": z.boolean().nullish(),
  "aofFrequency": z.string().nullish(),
  "rdbFrequency": z.string().nullish(),
});

const DatabaseUpdatePropertiesUpdate: z.ZodType = z.object({
  "clientProtocol": z.string().nullish(),
  "clusteringPolicy": z.string().nullish(),
  "evictionPolicy": z.string().nullish(),
  "persistence": PersistenceUpdate.nullish(),
  "deferUpgrade": z.string().nullish(),
  "accessKeysAuthentication": z.string().nullish(),
  "notifyKeyspaceEvents": z.string().nullish(),
});

const ForceLinkParametersGeoReplicationInput = z.object({
  "groupNickname": z.string().describe(
    "The name of the group of linked database resources. This should match the existing replication group name. Set at create; cannot change.",
  ).nullish(),
  "linkedDatabases": z.array(LinkedDatabaseInput).describe(
    "The resource IDs of the databases that are expected to be linked and included in the replication group. This parameter is used to validate that the linking is to the expected (unlinked) part of the replication group, if it is splintered.",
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

const Persistence = z.looseObject({
  "aofEnabled": z.boolean().describe(
    "Sets whether AOF is enabled. Note that at most one of AOF or RDB persistence may be enabled.",
  ).nullish(),
  "rdbEnabled": z.boolean().describe(
    "Sets whether RDB is enabled. Note that at most one of AOF or RDB persistence may be enabled.",
  ).nullish(),
  "aofFrequency": z.string().describe(
    "Sets the frequency at which data is written to disk. Defaults to '1s', meaning 'every second'. Note that the 'always' setting is deprecated, because of its performance impact.",
  ).nullish(),
  "rdbFrequency": z.string().describe(
    "Sets the frequency at which a snapshot of the database is created.",
  ).nullish(),
});

const Module = z.looseObject({
  "name": z.string().describe(
    "The name of the module, e.g. 'RedisBloom', 'RediSearch', 'RedisTimeSeries'",
  ).nullish(),
  "args": z.string().describe(
    "Configuration options for the module, e.g. 'ERROR_RATE 0.01 INITIAL_SIZE 400'.",
  ).nullish(),
  "version": z.string().describe("The version of the module, e.g. '1.0'.")
    .nullish(),
});

const LinkedDatabase = z.looseObject({
  "id": z.string().describe(
    "Resource ID of a database resource to link with this database.",
  ).nullish(),
  "state": z.string().describe(
    "State of the link between the database resources.",
  ).nullish(),
});

const DatabasePropertiesGeoReplication = z.looseObject({
  "groupNickname": z.string().describe(
    "Name for the group of linked database resources",
  ).nullish(),
  "linkedDatabases": z.array(LinkedDatabase).describe(
    "List of database resources to link with this database",
  ).nullish(),
});

const DatabaseCreateProperties = z.looseObject({
  "clientProtocol": z.string().describe(
    "Specifies whether redis clients can connect using TLS-encrypted or plaintext redis protocols. Default is TLS-encrypted.",
  ).nullish(),
  "port": z.number().int().describe(
    "TCP port of the database endpoint. Specified at create time. Defaults to an available port.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Current provisioning status of the database",
  ).nullish(),
  "resourceState": z.string().describe(
    "Current resource status of the database",
  ).nullish(),
  "clusteringPolicy": z.string().describe(
    "Clustering policy - default is OSSCluster. This property can be updated only if the current value is NoCluster. If the value is OSSCluster or EnterpriseCluster, it cannot be updated without deleting the database.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Redis eviction policy - default is VolatileLRU",
  ).nullish(),
  "persistence": Persistence.describe("Persistence settings").nullish(),
  "modules": z.array(Module).describe(
    "Optional set of redis modules to enable in this database - modules can only be added at creation time.",
  ).nullish(),
  "geoReplication": DatabasePropertiesGeoReplication.describe(
    "Optional set of properties to configure geo replication for this database.",
  ).nullish(),
  "redisVersion": z.string().describe(
    "Version of Redis the database is running on, e.g. '6.0'",
  ).nullish(),
  "deferUpgrade": z.string().describe(
    "Option to defer upgrade when newest version is released - default is NotDeferred. Learn more: https://aka.ms/redisversionupgrade",
  ).nullish(),
  "accessKeysAuthentication": z.string().describe(
    "This property can be Enabled/Disabled to allow or deny access with the current access keys. Can be updated even after database is created. Default is Disabled.",
  ).nullish(),
  "notifyKeyspaceEvents": z.string().describe(
    "Specifies which keyspace events should trigger notifications. Default is an empty string, meaning this feature is disabled. When enabled, at least 'K' (keyspace events) or 'E' (keyevent events) must be present. For example, 'AKE' enables all standard events. See https://redis.io/docs/latest/develop/use/keyspace-notifications/ for the complete list of event types.",
  ).nullish(),
});

const Database = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Redis Enterprise database.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DatabaseCreateProperties.describe(
    "Other properties of the database.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DatabaseCreatePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DatabaseUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the redis-enterprise-database (path parameter databaseName).",
  ).optional(),
  "properties": z.object({
    "clientProtocol": z.string().describe(
      "Specifies whether redis clients can connect using TLS-encrypted or plaintext redis protocols. Default is TLS-encrypted. Known values: Encrypted, Plaintext.",
    ).nullish(),
    "port": z.number().int().describe(
      "TCP port of the database endpoint. Specified at create time. Defaults to an available port. Set at create; cannot change.",
    ).nullish(),
    "clusteringPolicy": z.string().describe(
      "Clustering policy - default is OSSCluster. This property can be updated only if the current value is NoCluster. If the value is OSSCluster or EnterpriseCluster, it cannot be updated without deleting the database. Known values: EnterpriseCluster, OSSCluster, NoCluster.",
    ).nullish(),
    "evictionPolicy": z.string().describe(
      "Redis eviction policy - default is VolatileLRU Known values: AllKeysLFU, AllKeysLRU, AllKeysRandom, VolatileLRU, VolatileLFU, VolatileTTL, VolatileRandom, NoEviction.",
    ).nullish(),
    "persistence": PersistenceInput.describe("Persistence settings").nullish(),
    "modules": z.array(ModuleInput).describe(
      "Optional set of redis modules to enable in this database - modules can only be added at creation time. Set at create; cannot change.",
    ).nullish(),
    "geoReplication": DatabasePropertiesGeoReplicationInput.describe(
      "Optional set of properties to configure geo replication for this database. Set at create; cannot change.",
    ).nullish(),
    "deferUpgrade": z.string().describe(
      "Option to defer upgrade when newest version is released - default is NotDeferred. Learn more: https://aka.ms/redisversionupgrade Known values: Deferred, NotDeferred.",
    ).nullish(),
    "accessKeysAuthentication": z.string().describe(
      "This property can be Enabled/Disabled to allow or deny access with the current access keys. Can be updated even after database is created. Default is Disabled. Known values: Disabled, Enabled.",
    ).nullish(),
    "notifyKeyspaceEvents": z.string().describe(
      "Specifies which keyspace events should trigger notifications. Default is an empty string, meaning this feature is disabled. When enabled, at least 'K' (keyspace events) or 'E' (keyevent events) must be present. For example, 'AKE' enables all standard events. See https://redis.io/docs/latest/develop/use/keyspace-notifications/ for the complete list of event types.",
    ).nullish(),
  }).describe("Other properties of the database.").nullish(),
});

/** Swamp extension model for Microsoft.Cache/redisEnterprise/databases. Registered at `@swamp/azure/cache/redis-enterprise-database`. */
export const model = {
  type: "@swamp/azure/cache/redis-enterprise-database",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Cache/redisEnterprise/databases as last read from Azure",
      schema: Database,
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
        "A redis-enterprise-database found by list, named from its ARM ID",
      schema: Database,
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
        "Create the redis-enterprise-database, or converge it to the definition (PUT is idempotent).",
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
        "Gets information about a database in a Redis Enterprise cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the redis-enterprise-database is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a database",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a single database",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List redis-enterprise-database resources; each is stored as an item named from its ARM ID. Operations: listByCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByCluster"]).default("listByCluster")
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
    "listKeys": {
      description:
        "Retrieves the access keys for the Redis Enterprise database.",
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
      description: "Regenerates the Redis Enterprise database's access keys.",
      arguments: z.object({
        "keyType": z.enum(["Primary", "Secondary"]).describe(
          "Which access key to regenerate.",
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
    "import": {
      description: "Imports database files to target database.",
      arguments: z.object({
        "sasUris": z.array(z.string()).describe(
          "SAS URIs for the target blobs to import from",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["import"], "import", args, true),
    },
    "export": {
      description: "Exports a database file from target database.",
      arguments: z.object({
        "sasUri": z.string().meta({ sensitive: true }).describe(
          "SAS URI for the target directory to export to",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["export"], "export", args, true),
    },
    "forceUnlink": {
      description:
        "Forcibly removes the link to the specified database resource.",
      arguments: z.object({
        "ids": z.array(z.string()).describe(
          "The resource IDs of the database resources to be unlinked.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["forceUnlink"],
          "forceUnlink",
          args,
          true,
        ),
    },
    "forceLinkToReplicationGroup": {
      description:
        "Forcibly recreates an existing database on the specified cluster, and rejoins it to an existing replication group. **IMPORTANT NOTE:** All data in this database will be discarded, and the database will temporarily be unavailable while rejoining the replication group.",
      arguments: z.object({
        "geoReplication": ForceLinkParametersGeoReplicationInput.describe(
          "Properties to configure geo replication for this database. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["forceLinkToReplicationGroup"],
          "forceLinkToReplicationGroup",
          args,
          true,
        ),
    },
    "flush": {
      description:
        "Flushes all the keys in this database and also from its linked databases.",
      arguments: z.object({
        "ids": z.array(z.string()).describe(
          "The identifiers of all the other database resources in the georeplication group to be flushed.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["flush"], "flush", args, true),
    },
    "upgradeDBRedisVersion": {
      description:
        "Upgrades the database Redis version to the latest available.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upgradeDBRedisVersion"],
          "upgradeDBRedisVersion",
          args,
          true,
        ),
    },
  },
};
