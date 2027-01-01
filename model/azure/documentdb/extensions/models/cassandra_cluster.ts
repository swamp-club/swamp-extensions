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

// Auto-generated extension model for @swamp/azure/documentdb/cassandra-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/cassandraClusters.
 *
 * Representation of a managed Cassandra cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}",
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
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}",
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
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}",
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
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters",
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
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/cassandraClusters",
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
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "invokeCommand": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/invokeCommand",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "command",
        "wire": "command",
      },
      {
        "arg": "arguments",
        "wire": "arguments",
      },
      {
        "arg": "host",
        "wire": "host",
      },
      {
        "arg": "cassandra-stop-start",
        "wire": "cassandra-stop-start",
      },
      {
        "arg": "readwrite",
        "wire": "readwrite",
      },
    ],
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
    ],
  },
  "invokeCommandAsync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/invokeCommandAsync",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "command",
        "wire": "command",
      },
      {
        "arg": "arguments",
        "wire": "arguments",
      },
      {
        "arg": "host",
        "wire": "host",
      },
      {
        "arg": "cassandra-stop-start",
        "wire": "cassandra-stop-start",
      },
      {
        "arg": "readWrite",
        "wire": "readWrite",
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
    ],
  },
  "listCommand": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/commands",
    "lro": false,
    "query": [],
    "bodyFields": null,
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
    ],
  },
  "listBackups": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/backups",
    "lro": false,
    "query": [],
    "bodyFields": null,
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
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-07-01-preview",
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "deallocate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/deallocate",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
    ],
    "headers": [
      {
        "arg": "x-ms-force-deallocate",
        "wire": "x-ms-force-deallocate",
      },
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
    ],
  },
  "status": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/status",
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
    ],
  },
  "fetchNodeStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/fetchNodeStatus",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-07-01-preview",
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "requestRepair": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/repair",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyspace",
        "wire": "keyspace",
      },
      {
        "arg": "tables",
        "wire": "tables",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-07-01-preview",
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "cassandraClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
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
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-03-15",
        null,
      ],
      [
        "properties",
        "2021-10-15",
        null,
      ],
      [
        "properties.provisioningState",
        "2021-10-15",
        null,
      ],
      [
        "properties.restoreFromBackupId",
        "2021-10-15",
        null,
      ],
      [
        "properties.delegatedManagementSubnetId",
        "2021-10-15",
        null,
      ],
      [
        "properties.cassandraVersion",
        "2021-10-15",
        null,
      ],
      [
        "properties.clusterNameOverride",
        "2021-10-15",
        null,
      ],
      [
        "properties.authenticationMethod",
        "2021-10-15",
        null,
      ],
      [
        "properties.initialCassandraAdminPassword",
        "2021-10-15",
        null,
      ],
      [
        "properties.prometheusEndpoint",
        "2021-10-15",
        null,
      ],
      [
        "properties.prometheusEndpoint.ipAddress",
        "2021-10-15",
        null,
      ],
      [
        "properties.repairEnabled",
        "2021-10-15",
        null,
      ],
      [
        "properties.autoReplicate",
        "2026-03-15",
        null,
      ],
      [
        "properties.clientCertificates",
        "2021-10-15",
        null,
      ],
      [
        "properties.clientCertificates[].pem",
        "2021-10-15",
        null,
      ],
      [
        "properties.externalGossipCertificates",
        "2021-10-15",
        null,
      ],
      [
        "properties.externalGossipCertificates[].pem",
        "2021-10-15",
        null,
      ],
      [
        "properties.externalSeedNodes",
        "2021-10-15",
        null,
      ],
      [
        "properties.externalSeedNodes[].ipAddress",
        "2021-10-15",
        null,
      ],
      [
        "properties.externalDataCenters",
        "2026-03-15",
        null,
      ],
      [
        "properties.hoursBetweenBackups",
        "2021-10-15",
        null,
      ],
      [
        "properties.deallocated",
        "2021-10-15",
        null,
      ],
      [
        "properties.cassandraAuditLoggingEnabled",
        "2021-10-15",
        null,
      ],
      [
        "properties.clusterType",
        "2026-07-15",
        null,
      ],
      [
        "properties.provisionError",
        "2023-03-15",
        null,
      ],
      [
        "properties.provisionError.code",
        "2023-03-15",
        null,
      ],
      [
        "properties.provisionError.message",
        "2023-03-15",
        null,
      ],
      [
        "properties.provisionError.target",
        "2023-03-15",
        null,
      ],
      [
        "properties.provisionError.additionalErrorInfo",
        "2023-03-15",
        null,
      ],
      [
        "properties.extensions",
        "2026-03-15",
        null,
      ],
      [
        "properties.backupSchedules",
        "2026-03-15",
        null,
      ],
      [
        "properties.backupSchedules[].scheduleName",
        "2026-03-15",
        null,
      ],
      [
        "properties.backupSchedules[].cronExpression",
        "2026-03-15",
        null,
      ],
      [
        "properties.backupSchedules[].retentionInHours",
        "2026-03-15",
        null,
      ],
      [
        "properties.scheduledEventStrategy",
        "2026-03-15",
        null,
      ],
      [
        "properties.azureConnectionMethod",
        "2024-05-15",
        null,
      ],
      [
        "location",
        "2021-10-15",
        null,
      ],
      [
        "tags",
        "2021-10-15",
        null,
      ],
      [
        "identity",
        "2021-10-15",
        null,
      ],
      [
        "identity.type",
        "2021-10-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SeedNodeInput = z.object({
  "ipAddress": z.string().describe("IP address of this seed node.").nullish(),
});

const CertificateInput = z.object({
  "pem": z.string().describe("PEM formatted public key.").nullish(),
});

const CassandraErrorInput = z.object({
  "code": z.string().describe("The code of error that occurred.").nullish(),
  "message": z.string().describe("The message of the error.").nullish(),
  "target": z.string().describe("The target resource of the error.").nullish(),
  "additionalErrorInfo": z.string().describe(
    "Additional information about the error.",
  ).nullish(),
});

const BackupScheduleInput = z.object({
  "scheduleName": z.string().describe(
    "The unique identifier of backup schedule.",
  ).nullish(),
  "cronExpression": z.string().describe(
    "The cron expression that defines when you want to back up your data.",
  ).nullish(),
  "retentionInHours": z.number().int().describe(
    "The retention period (hours) of the backups. If you want to retain data forever, set retention to 0.",
  ).nullish(),
});

const ClusterResourcePropertiesInput = z.object({
  "provisioningState": z.string().describe(
    "The status of the resource at the time the operation was called. Known values: Creating, Updating, Deleting, Succeeded, Failed, Canceled.",
  ).nullish(),
  "restoreFromBackupId": z.string().describe(
    "To create an empty cluster, omit this field or set it to null. To restore a backup into a new cluster, set this field to the resource id of the backup. Set at create; cannot change.",
  ).nullish(),
  "delegatedManagementSubnetId": z.string().describe(
    "Resource id of a subnet that this cluster's management service should have its network interface attached to. The subnet must be routable to all subnets that will be delegated to data centers. The resource id must be of the form '/subscriptions/<subscription id>/resourceGroups/<resource group>/providers/Microsoft.Network/virtualNetworks/<virtual network>/subnets/<subnet>' Set at create; cannot change.",
  ).nullish(),
  "cassandraVersion": z.string().describe(
    "Which version of Cassandra should this cluster converge to running (e.g., 3.11). When updated, the cluster may take some time to migrate to the new version.",
  ).nullish(),
  "clusterNameOverride": z.string().describe(
    "If you need to set the clusterName property in cassandra.yaml to something besides the resource name of the cluster, set the value to use on this property. Set at create; cannot change.",
  ).nullish(),
  "authenticationMethod": z.string().describe(
    "Which authentication method Cassandra should use to authenticate clients. 'None' turns off authentication, so should not be used except in emergencies. 'Cassandra' is the default password based authentication. The default is 'Cassandra'. Known values: None, Cassandra, Ldap.",
  ).nullish(),
  "initialCassandraAdminPassword": z.string().meta({ sensitive: true })
    .describe(
      "Initial password for clients connecting as admin to the cluster. Should be changed after cluster creation. Returns null on GET. This field only applies when the authenticationMethod field is 'Cassandra'. Set at create; cannot change.",
    ).nullish(),
  "prometheusEndpoint": SeedNodeInput.describe(
    "Hostname or IP address where the Prometheus endpoint containing data about the managed Cassandra nodes can be reached.",
  ).nullish(),
  "repairEnabled": z.boolean().describe(
    "Should automatic repairs run on this cluster? If omitted, this is true, and should stay true unless you are running a hybrid cluster where you are already doing your own repairs.",
  ).nullish(),
  "autoReplicate": z.string().describe(
    "The form of AutoReplicate that is being used by this cluster. Known values: None, SystemKeyspaces, AllKeyspaces.",
  ).nullish(),
  "clientCertificates": z.array(CertificateInput).describe(
    "List of TLS certificates used to authorize clients connecting to the cluster. All connections are TLS encrypted whether clientCertificates is set or not, but if clientCertificates is set, the managed Cassandra cluster will reject all connections not bearing a TLS client certificate that can be validated from one or more of the public certificates in this property.",
  ).nullish(),
  "externalGossipCertificates": z.array(CertificateInput).describe(
    "List of TLS certificates used to authorize gossip from unmanaged data centers. The TLS certificates of all nodes in unmanaged data centers must be verifiable using one of the certificates provided in this property.",
  ).nullish(),
  "externalSeedNodes": z.array(SeedNodeInput).describe(
    "List of IP addresses of seed nodes in unmanaged data centers. These will be added to the seed node lists of all managed nodes.",
  ).nullish(),
  "externalDataCenters": z.array(z.string()).describe(
    "List of the data center names for unmanaged data centers in this cluster to be included in auto-replication.",
  ).nullish(),
  "hoursBetweenBackups": z.number().int().describe(
    "(Deprecated) Number of hours to wait between taking a backup of the cluster.",
  ).nullish(),
  "deallocated": z.boolean().describe(
    "Whether the cluster and associated data centers has been deallocated.",
  ).nullish(),
  "cassandraAuditLoggingEnabled": z.boolean().describe(
    "Whether Cassandra audit logging is enabled",
  ).nullish(),
  "clusterType": z.string().describe(
    "Type of the cluster. If set to Production, some operations might not be permitted on cluster. Known values: Production, NonProduction.",
  ).nullish(),
  "provisionError": CassandraErrorInput.describe(
    "Error related to resource provisioning.",
  ).nullish(),
  "extensions": z.array(z.string()).describe(
    "Extensions to be added or updated on cluster.",
  ).nullish(),
  "backupSchedules": z.array(BackupScheduleInput).describe(
    "List of backup schedules that define when you want to back up your data.",
  ).nullish(),
  "scheduledEventStrategy": z.string().describe(
    "How the nodes in the cluster react to scheduled events Known values: Ignore, StopAny, StopByRack.",
  ).nullish(),
  "azureConnectionMethod": z.string().describe(
    "How to connect to the azure services needed for running the cluster Known values: None, VPN.",
  ).nullish(),
});

const ManagedCassandraManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of the resource. Known values: SystemAssigned, None.",
  ).nullish(),
});

const SeedNodeCreate: z.ZodType = z.object({
  "ipAddress": z.string().nullish(),
});

const CertificateCreate: z.ZodType = z.object({
  "pem": z.string().nullish(),
});

const CassandraErrorCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
  "target": z.string().nullish(),
  "additionalErrorInfo": z.string().nullish(),
});

const BackupScheduleCreate: z.ZodType = z.object({
  "scheduleName": z.string().nullish(),
  "cronExpression": z.string().nullish(),
  "retentionInHours": z.number().int().nullish(),
});

const ClusterResourcePropertiesCreate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "restoreFromBackupId": z.string().nullish(),
  "delegatedManagementSubnetId": z.string().nullish(),
  "cassandraVersion": z.string().nullish(),
  "clusterNameOverride": z.string().nullish(),
  "authenticationMethod": z.string().nullish(),
  "initialCassandraAdminPassword": z.string().nullish(),
  "prometheusEndpoint": SeedNodeCreate.nullish(),
  "repairEnabled": z.boolean().nullish(),
  "autoReplicate": z.string().nullish(),
  "clientCertificates": z.array(CertificateCreate).nullish(),
  "externalGossipCertificates": z.array(CertificateCreate).nullish(),
  "externalSeedNodes": z.array(SeedNodeCreate).nullish(),
  "externalDataCenters": z.array(z.string()).nullish(),
  "hoursBetweenBackups": z.number().int().nullish(),
  "deallocated": z.boolean().nullish(),
  "cassandraAuditLoggingEnabled": z.boolean().nullish(),
  "clusterType": z.string().nullish(),
  "provisionError": CassandraErrorCreate.nullish(),
  "extensions": z.array(z.string()).nullish(),
  "backupSchedules": z.array(BackupScheduleCreate).nullish(),
  "scheduledEventStrategy": z.string().nullish(),
  "azureConnectionMethod": z.string().nullish(),
});

const ManagedCassandraManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const SeedNodeUpdate: z.ZodType = z.object({
  "ipAddress": z.string().nullish(),
});

const CertificateUpdate: z.ZodType = z.object({
  "pem": z.string().nullish(),
});

const CassandraErrorUpdate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
  "target": z.string().nullish(),
  "additionalErrorInfo": z.string().nullish(),
});

const BackupScheduleUpdate: z.ZodType = z.object({
  "scheduleName": z.string().nullish(),
  "cronExpression": z.string().nullish(),
  "retentionInHours": z.number().int().nullish(),
});

const ClusterResourcePropertiesUpdate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "cassandraVersion": z.string().nullish(),
  "authenticationMethod": z.string().nullish(),
  "prometheusEndpoint": SeedNodeUpdate.nullish(),
  "repairEnabled": z.boolean().nullish(),
  "autoReplicate": z.string().nullish(),
  "clientCertificates": z.array(CertificateUpdate).nullish(),
  "externalGossipCertificates": z.array(CertificateUpdate).nullish(),
  "externalSeedNodes": z.array(SeedNodeUpdate).nullish(),
  "externalDataCenters": z.array(z.string()).nullish(),
  "hoursBetweenBackups": z.number().int().nullish(),
  "deallocated": z.boolean().nullish(),
  "cassandraAuditLoggingEnabled": z.boolean().nullish(),
  "clusterType": z.string().nullish(),
  "provisionError": CassandraErrorUpdate.nullish(),
  "extensions": z.array(z.string()).nullish(),
  "backupSchedules": z.array(BackupScheduleUpdate).nullish(),
  "scheduledEventStrategy": z.string().nullish(),
  "azureConnectionMethod": z.string().nullish(),
});

const ManagedCassandraManagedServiceIdentityUpdate: z.ZodType = z.object({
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

const SeedNode = z.looseObject({
  "ipAddress": z.string().describe("IP address of this seed node.").nullish(),
});

const Certificate = z.looseObject({
  "pem": z.string().describe("PEM formatted public key.").nullish(),
});

const CassandraError = z.looseObject({
  "code": z.string().describe("The code of error that occurred.").nullish(),
  "message": z.string().describe("The message of the error.").nullish(),
  "target": z.string().describe("The target resource of the error.").nullish(),
  "additionalErrorInfo": z.string().describe(
    "Additional information about the error.",
  ).nullish(),
});

const BackupSchedule = z.looseObject({
  "scheduleName": z.string().describe(
    "The unique identifier of backup schedule.",
  ).nullish(),
  "cronExpression": z.string().describe(
    "The cron expression that defines when you want to back up your data.",
  ).nullish(),
  "retentionInHours": z.number().int().describe(
    "The retention period (hours) of the backups. If you want to retain data forever, set retention to 0.",
  ).nullish(),
});

const ClusterResourceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The status of the resource at the time the operation was called.",
  ).nullish(),
  "restoreFromBackupId": z.string().describe(
    "To create an empty cluster, omit this field or set it to null. To restore a backup into a new cluster, set this field to the resource id of the backup.",
  ).nullish(),
  "delegatedManagementSubnetId": z.string().describe(
    "Resource id of a subnet that this cluster's management service should have its network interface attached to. The subnet must be routable to all subnets that will be delegated to data centers. The resource id must be of the form '/subscriptions/<subscription id>/resourceGroups/<resource group>/providers/Microsoft.Network/virtualNetworks/<virtual network>/subnets/<subnet>'",
  ).nullish(),
  "cassandraVersion": z.string().describe(
    "Which version of Cassandra should this cluster converge to running (e.g., 3.11). When updated, the cluster may take some time to migrate to the new version.",
  ).nullish(),
  "clusterNameOverride": z.string().describe(
    "If you need to set the clusterName property in cassandra.yaml to something besides the resource name of the cluster, set the value to use on this property.",
  ).nullish(),
  "authenticationMethod": z.string().describe(
    "Which authentication method Cassandra should use to authenticate clients. 'None' turns off authentication, so should not be used except in emergencies. 'Cassandra' is the default password based authentication. The default is 'Cassandra'.",
  ).nullish(),
  "initialCassandraAdminPassword": z.string().meta({ sensitive: true })
    .describe(
      "Initial password for clients connecting as admin to the cluster. Should be changed after cluster creation. Returns null on GET. This field only applies when the authenticationMethod field is 'Cassandra'.",
    ).nullish(),
  "prometheusEndpoint": SeedNode.describe(
    "Hostname or IP address where the Prometheus endpoint containing data about the managed Cassandra nodes can be reached.",
  ).nullish(),
  "repairEnabled": z.boolean().describe(
    "Should automatic repairs run on this cluster? If omitted, this is true, and should stay true unless you are running a hybrid cluster where you are already doing your own repairs.",
  ).nullish(),
  "autoReplicate": z.string().describe(
    "The form of AutoReplicate that is being used by this cluster.",
  ).nullish(),
  "clientCertificates": z.array(Certificate).describe(
    "List of TLS certificates used to authorize clients connecting to the cluster. All connections are TLS encrypted whether clientCertificates is set or not, but if clientCertificates is set, the managed Cassandra cluster will reject all connections not bearing a TLS client certificate that can be validated from one or more of the public certificates in this property.",
  ).nullish(),
  "externalGossipCertificates": z.array(Certificate).describe(
    "List of TLS certificates used to authorize gossip from unmanaged data centers. The TLS certificates of all nodes in unmanaged data centers must be verifiable using one of the certificates provided in this property.",
  ).nullish(),
  "gossipCertificates": z.array(Certificate).describe(
    "List of TLS certificates that unmanaged nodes must trust for gossip with managed nodes. All managed nodes will present TLS client certificates that are verifiable using one of the certificates provided in this property.",
  ).nullish(),
  "externalSeedNodes": z.array(SeedNode).describe(
    "List of IP addresses of seed nodes in unmanaged data centers. These will be added to the seed node lists of all managed nodes.",
  ).nullish(),
  "seedNodes": z.array(SeedNode).describe(
    "List of IP addresses of seed nodes in the managed data centers. These should be added to the seed node lists of all unmanaged nodes.",
  ).nullish(),
  "externalDataCenters": z.array(z.string()).describe(
    "List of the data center names for unmanaged data centers in this cluster to be included in auto-replication.",
  ).nullish(),
  "hoursBetweenBackups": z.number().int().describe(
    "(Deprecated) Number of hours to wait between taking a backup of the cluster.",
  ).nullish(),
  "deallocated": z.boolean().describe(
    "Whether the cluster and associated data centers has been deallocated.",
  ).nullish(),
  "cassandraAuditLoggingEnabled": z.boolean().describe(
    "Whether Cassandra audit logging is enabled",
  ).nullish(),
  "clusterType": z.string().describe(
    "Type of the cluster. If set to Production, some operations might not be permitted on cluster.",
  ).nullish(),
  "provisionError": CassandraError.describe(
    "Error related to resource provisioning.",
  ).nullish(),
  "extensions": z.array(z.string()).describe(
    "Extensions to be added or updated on cluster.",
  ).nullish(),
  "backupSchedules": z.array(BackupSchedule).describe(
    "List of backup schedules that define when you want to back up your data.",
  ).nullish(),
  "scheduledEventStrategy": z.string().describe(
    "How the nodes in the cluster react to scheduled events",
  ).nullish(),
  "azureConnectionMethod": z.string().describe(
    "How to connect to the azure services needed for running the cluster",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "If the Connection Method is Vpn, this is the Id of the private link resource that the datacenters need to connect to.",
  ).nullish(),
});

const ManagedCassandraManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe("The object id of the identity resource.")
    .nullish(),
  "tenantId": z.string().describe("The tenant id of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
});

const ClusterResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Managed Cassandra cluster name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ClusterResourceProperties.describe(
    "Properties of a managed Cassandra cluster.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the resource group to which the resource belongs.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with \\"defaultExperience\\": \\"Cassandra\\". Current \\"defaultExperience\\" values also include \\"Table\\", \\"Graph\\", \\"DocumentDB\\", and \\"MongoDB\\".',
  ).nullish(),
  "identity": ManagedCassandraManagedServiceIdentity.describe(
    "Identity for the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ClusterResourcePropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedCassandraManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ClusterResourcePropertiesUpdate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedCassandraManagedServiceIdentityUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the cassandra-cluster (path parameter clusterName).",
  ).optional(),
  "properties": ClusterResourcePropertiesInput.describe(
    "Properties of a managed Cassandra cluster.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the resource group to which the resource belongs.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with \\"defaultExperience\\": \\"Cassandra\\". Current \\"defaultExperience\\" values also include \\"Table\\", \\"Graph\\", \\"DocumentDB\\", and \\"MongoDB\\".',
  ).nullish(),
  "identity": ManagedCassandraManagedServiceIdentityInput.describe(
    "Identity for the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/cassandraClusters. Registered at `@swamp/azure/documentdb/cassandra-cluster`. */
export const model = {
  type: "@swamp/azure/documentdb/cassandra-cluster",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: fetchNodeStatus, requestRepair",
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
        "Microsoft.DocumentDB/cassandraClusters as last read from Azure",
      schema: ClusterResource,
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
      description: "A cassandra-cluster found by list, named from its ARM ID",
      schema: ClusterResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cassandra-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the properties of a managed Cassandra cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cassandra-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates some of the properties of a managed Cassandra cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a managed Cassandra cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cassandra-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "invokeCommand": {
      description: "Invoke a command like nodetool for cassandra maintenance",
      arguments: z.object({
        "command": z.string().describe("The command which should be run")
          .nullish(),
        "arguments": z.record(z.string(), z.string().nullable()).describe(
          "The arguments for the command to be run",
        ).nullish(),
        "host": z.string().describe(
          "IP address of the cassandra host to run the command on",
        ).nullish(),
        "cassandra-stop-start": z.boolean().describe(
          "If true, stops cassandra before executing the command and then start it again",
        ).nullish(),
        "readwrite": z.boolean().describe(
          "If true, allows the command to *write* to the cassandra directory, otherwise read-only.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["invokeCommand"],
          "invokeCommand",
          args,
          true,
        ),
    },
    "invokeCommandAsync": {
      description:
        "Invoke a command like nodetool for cassandra maintenance asynchronously",
      arguments: z.object({
        "command": z.string().describe("The command which should be run")
          .nullish(),
        "arguments": z.unknown().describe(
          "The arguments for the command to be run",
        ).nullish(),
        "host": z.string().describe(
          "IP address of the cassandra host to run the command on",
        ).nullish(),
        "cassandra-stop-start": z.boolean().describe(
          "If true, stops cassandra before executing the command and then start it again",
        ).nullish(),
        "readWrite": z.boolean().describe(
          "If true, allows the command to *write* to the cassandra directory, otherwise read-only.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["invokeCommandAsync"],
          "invokeCommandAsync",
          args,
          true,
        ),
    },
    "listCommand": {
      description: "List all commands currently running on ring info",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCommand"],
          "listCommand",
          args,
          false,
        ),
    },
    "listBackups": {
      description:
        "List the backups of this cluster that are available to restore.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listBackups"],
          "listBackups",
          args,
          false,
        ),
    },
    "deallocate": {
      description:
        "Deallocate the Managed Cassandra Cluster and Associated Data Centers. Deallocation will deallocate the host virtual machine of this cluster, and reserved the data disk. This won't do anything on an already deallocated cluster. Use Start to restart the cluster.",
      arguments: z.object({
        "x-ms-force-deallocate": z.string().describe(
          "Force to deallocate a cluster of Cluster Type Production. Force to deallocate a cluster of Cluster Type Production might cause data loss",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deallocate"],
          "deallocate",
          args,
          true,
        ),
    },
    "start": {
      description:
        "Start the Managed Cassandra Cluster and Associated Data Centers. Start will start the host virtual machine of this cluster with reserved data disk. This won't do anything on an already running cluster. Use Deallocate to deallocate the cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "status": {
      description:
        "Gets the CPU, memory, and disk usage statistics for each Cassandra node in a cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["status"], "status", args, false),
    },
    "fetchNodeStatus": {
      description:
        "Request the status of all nodes in the cluster (as returned by 'nodetool status').",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fetchNodeStatus"],
          "fetchNodeStatus",
          args,
          true,
        ),
    },
    "requestRepair": {
      description:
        "Request that repair begin on this cluster as soon as possible.",
      arguments: z.object({
        "keyspace": z.string().describe(
          "The name of the keyspace that repair should be run on.",
        ).nullish(),
        "tables": z.array(z.string()).describe(
          "List of tables in the keyspace to repair. If omitted, repair all tables in the keyspace.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["requestRepair"],
          "requestRepair",
          args,
          true,
        ),
    },
  },
};
