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

// Auto-generated extension model for @swamp/azure/sql-managed-instance/managed-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/managedInstances.
 *
 * An Azure SQL managed instance.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}",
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
      "2018-06-01-preview",
      "2015-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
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
      "2018-06-01-preview",
      "2015-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}",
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
      "2018-06-01-preview",
      "2015-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}",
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
      "2015-05-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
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
      "2018-06-01-preview",
      "2015-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/managedInstances",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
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
      "2018-06-01-preview",
      "2015-05-01-preview",
    ],
  },
  "listInaccessibleByInstance": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/inaccessibleManagedDatabases",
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
    ],
  },
  "failover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/failover",
    "lro": true,
    "query": [
      {
        "arg": "replicaType",
        "wire": "replicaType",
      },
    ],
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
      "2019-06-01-preview",
    ],
  },
  "listOutboundNetworkDependenciesByManagedInstance": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/outboundNetworkDependenciesEndpoints",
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
    ],
  },
  "reevaluateInaccessibleDatabaseState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/reevaluateInaccessibleDatabaseState",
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
    ],
  },
  "refreshStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/refreshExternalGovernanceStatus",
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
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/start",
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
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/stop",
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
    ],
  },
  "listByManagedInstance": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/topqueries",
    "lro": false,
    "query": [
      {
        "arg": "numberOfQueries",
        "wire": "numberOfQueries",
      },
      {
        "arg": "databases",
        "wire": "databases",
      },
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "interval",
        "wire": "interval",
      },
      {
        "arg": "aggregationFunction",
        "wire": "aggregationFunction",
      },
      {
        "arg": "observationMetric",
        "wire": "observationMetric",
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
    ],
  },
  "validateAzureKeyVaultEncryptionKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/validateAzureKeyVaultEncryptionKey",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "tdeKeyUri",
        "wire": "tdeKeyUri",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
    ],
  },
  "managedInstancesCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/tdeCertificates",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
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
  },
  "listByInstance": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/serverTrustGroups",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "managedInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "managedInstanceName": "name",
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
      "2018-06-01-preview",
      "2015-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "tags",
        "2021-11-01",
        null,
      ],
      [
        "location",
        "2021-11-01",
        null,
      ],
      [
        "properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.managedInstanceCreateMode",
        "2021-11-01",
        null,
      ],
      [
        "properties.isGeneralPurposeV2",
        "2023-08-01",
        null,
      ],
      [
        "properties.administratorLogin",
        "2021-11-01",
        null,
      ],
      [
        "properties.administratorLoginPassword",
        "2021-11-01",
        null,
      ],
      [
        "properties.subnetId",
        "2021-11-01",
        null,
      ],
      [
        "properties.licenseType",
        "2021-11-01",
        null,
      ],
      [
        "properties.hybridSecondaryUsage",
        "2023-08-01",
        null,
      ],
      [
        "properties.vCores",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageSizeInGB",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageIOps",
        "2023-08-01",
        null,
      ],
      [
        "properties.storageThroughputMBps",
        "2023-08-01",
        null,
      ],
      [
        "properties.memorySizeInGB",
        "2025-01-01",
        null,
      ],
      [
        "properties.collation",
        "2021-11-01",
        null,
      ],
      [
        "properties.dnsZonePartner",
        "2021-11-01",
        null,
      ],
      [
        "properties.publicDataEndpointEnabled",
        "2021-11-01",
        null,
      ],
      [
        "properties.sourceManagedInstanceId",
        "2021-11-01",
        null,
      ],
      [
        "properties.restorePointInTime",
        "2021-11-01",
        null,
      ],
      [
        "properties.proxyOverride",
        "2021-11-01",
        null,
      ],
      [
        "properties.timezoneId",
        "2021-11-01",
        null,
      ],
      [
        "properties.instancePoolId",
        "2021-11-01",
        null,
      ],
      [
        "properties.maintenanceConfigurationId",
        "2021-11-01",
        null,
      ],
      [
        "properties.minimalTlsVersion",
        "2021-11-01",
        null,
      ],
      [
        "properties.requestedBackupStorageRedundancy",
        "2021-11-01",
        null,
      ],
      [
        "properties.zoneRedundant",
        "2021-11-01",
        null,
      ],
      [
        "properties.primaryUserAssignedIdentityId",
        "2021-11-01",
        null,
      ],
      [
        "properties.keyId",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.administratorType",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.principalType",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.login",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.sid",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.tenantId",
        "2021-11-01",
        null,
      ],
      [
        "properties.administrators.azureADOnlyAuthentication",
        "2021-11-01",
        null,
      ],
      [
        "properties.servicePrincipal",
        "2021-11-01",
        null,
      ],
      [
        "properties.servicePrincipal.type",
        "2021-11-01",
        null,
      ],
      [
        "properties.pricingModel",
        "2023-08-01",
        null,
      ],
      [
        "properties.authenticationMetadata",
        "2023-08-01",
        null,
      ],
      [
        "properties.databaseFormat",
        "2023-08-01",
        null,
      ],
      [
        "properties.requestedLogicalAvailabilityZone",
        "2025-01-01",
        null,
      ],
      [
        "identity",
        "2021-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-11-01",
        null,
      ],
      [
        "identity.type",
        "2021-11-01",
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

const ManagedInstanceExternalAdministratorInput = z.object({
  "administratorType": z.string().describe(
    "Type of the sever administrator. Known values: ActiveDirectory.",
  ).nullish(),
  "principalType": z.string().describe(
    "Principal Type of the sever administrator. Known values: User, Group, Application.",
  ).nullish(),
  "login": z.string().describe("Login name of the server administrator.")
    .nullish(),
  "sid": z.string().describe("SID (object ID) of the server administrator.")
    .nullish(),
  "tenantId": z.string().describe("Tenant ID of the administrator.").nullish(),
  "azureADOnlyAuthentication": z.boolean().describe(
    "Azure Active Directory only Authentication enabled.",
  ).nullish(),
});

const ServicePrincipalInput = z.object({
  "type": z.string().describe(
    "Service principal type. Known values: None, SystemAssigned.",
  ).nullish(),
});

const ManagedInstancePropertiesInput = z.object({
  "managedInstanceCreateMode": z.string().describe(
    "Specifies the mode of database creation.\n\nDefault: Regular instance creation.\n\nRestore: Creates an instance by restoring a set of backups to specific point in time. RestorePointInTime and SourceManagedInstanceId must be specified. Known values: Default, PointInTimeRestore. Set at create; cannot change.",
  ).nullish(),
  "isGeneralPurposeV2": z.boolean().describe(
    "Whether or not this is a GPv2 variant of General Purpose edition. Starting with API version 2026-11-01, this property cannot be used to create a GPv1 instance or change an existing instance to GPv1.",
  ).nullish(),
  "administratorLogin": z.string().describe(
    "Administrator username for the managed instance. Can only be specified when the managed instance is being created (and is required for creation). Set at create; cannot change.",
  ).nullish(),
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "The administrator login password (required for managed instance creation).",
  ).nullish(),
  "subnetId": z.string().describe(
    "Subnet resource ID for the managed instance.",
  ).nullish(),
  "licenseType": z.string().describe(
    "The license type. Possible values are 'LicenseIncluded' (regular price inclusive of a new SQL license) and 'BasePrice' (discounted AHB price for bringing your own SQL licenses). Known values: LicenseIncluded, BasePrice.",
  ).nullish(),
  "hybridSecondaryUsage": z.string().describe(
    "Hybrid secondary usage. Possible values are 'Active' (default value) and 'Passive' (customer uses the secondary as Passive DR). Known values: Active, Passive.",
  ).nullish(),
  "vCores": z.number().int().describe(
    "The number of vCores. Allowed values: 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 128. Supported vCores depends on the selected hardware family and service tier.",
  ).nullish(),
  "storageSizeInGB": z.number().int().describe(
    "Storage size in GB. Minimum value: 32. Maximum value: 32768. Increments of 32 GB allowed only. Maximum value depends on the selected hardware family and number of vCores.",
  ).nullish(),
  "storageIOps": z.number().int().describe(
    "Storage IOps. Minimum value: 300. Maximum value: 80000. Increments of 1 IOps allowed only. Maximum value depends on the selected hardware family and number of vCores.",
  ).nullish(),
  "storageThroughputMBps": z.number().int().describe(
    "Storage throughput MBps parameter is not supported in the instance create/update operation.",
  ).nullish(),
  "memorySizeInGB": z.number().int().describe(
    "Memory size in GB. Minimum value: 28. Maximum value: 870. Minimum and maximum value depend on the number of vCores and service tier. Read more about resource limits: https://aka.ms/mi-resource-limits-api.",
  ).nullish(),
  "collation": z.string().describe(
    "Collation of the managed instance. Set at create; cannot change.",
  ).nullish(),
  "dnsZonePartner": z.string().describe(
    "The resource id of another managed instance whose DNS zone this managed instance will share after creation. Set at create; cannot change.",
  ).nullish(),
  "publicDataEndpointEnabled": z.boolean().describe(
    "Whether or not the public data endpoint is enabled.",
  ).nullish(),
  "sourceManagedInstanceId": z.string().describe(
    "The resource identifier of the source managed instance associated with create operation of this instance. Set at create; cannot change.",
  ).nullish(),
  "restorePointInTime": z.string().describe(
    "Specifies the point in time (ISO8601 format) of the source database that will be restored to create the new database. Set at create; cannot change.",
  ).nullish(),
  "proxyOverride": z.string().describe(
    "Connection type used for connecting to the instance. Known values: Proxy, Redirect, Default.",
  ).nullish(),
  "timezoneId": z.string().describe(
    'Id of the timezone. Allowed values are timezones supported by Windows.\nWindows keeps details on supported timezones, including the id, in registry under\nKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Time Zones.\nYou can get those registry values via SQL Server by querying SELECT name AS timezone_id FROM sys.time_zone_info.\nList of Ids can also be obtained by executing [System.TimeZoneInfo]::GetSystemTimeZones() in PowerShell.\nAn example of valid timezone id is "Pacific Standard Time" or "W. Europe Standard Time". Set at create; cannot change.',
  ).nullish(),
  "instancePoolId": z.string().describe(
    "The Id of the instance pool this managed server belongs to.",
  ).nullish(),
  "maintenanceConfigurationId": z.string().describe(
    "Specifies maintenance configuration id to apply to this managed instance.",
  ).nullish(),
  "minimalTlsVersion": z.string().describe(
    "Minimal TLS version. Allowed values: 'None', '1.0', '1.1', '1.2'",
  ).nullish(),
  "requestedBackupStorageRedundancy": z.string().describe(
    "The storage account type to be used to store backups for this instance. The options are Local (LocallyRedundantStorage), Zone (ZoneRedundantStorage), Geo (GeoRedundantStorage) and GeoZone(GeoZoneRedundantStorage) Known values: Geo, Local, Zone, GeoZone.",
  ).nullish(),
  "zoneRedundant": z.boolean().describe(
    "Whether or not the zone-redundancy is enabled.",
  ).nullish(),
  "primaryUserAssignedIdentityId": z.string().describe(
    "The resource id of a user assigned identity to be used by default.",
  ).nullish(),
  "keyId": z.string().describe(
    "A CMK URI of the key to use for encryption. Set at create; cannot change.",
  ).nullish(),
  "administrators": ManagedInstanceExternalAdministratorInput.describe(
    "The Azure Active Directory administrator can be utilized during instance creation and for instance updates, except for the azureADOnlyAuthentication property. To update the azureADOnlyAuthentication property, individual API must be used. Set at create; cannot change.",
  ).nullish(),
  "servicePrincipal": ServicePrincipalInput.describe(
    "The managed instance's service principal.",
  ).nullish(),
  "pricingModel": z.string().describe(
    "Pricing model of Managed Instance. Known values: Regular, Freemium.",
  ).nullish(),
  "authenticationMetadata": z.string().describe(
    "The managed instance's authentication metadata lookup mode. Known values: AzureAD, Paired, Windows.",
  ).nullish(),
  "databaseFormat": z.string().describe(
    "Specifies the internal format of instance databases specific to the SQL engine version. Known values: AlwaysUpToDate, SQLServer2022, SQLServer2025.",
  ).nullish(),
  "requestedLogicalAvailabilityZone": z.string().describe(
    "Specifies the logical availability zone Managed Instance is pinned to. Known values: NoPreference, 1, 2, 3.",
  ).nullish(),
});

const UserIdentityInput = z.object({});

const ResourceIdentityInput = z.object({
  "userAssignedIdentities": z.record(z.string(), UserIdentityInput.nullable())
    .describe("The resource ids of the user assigned identities to use")
    .nullish(),
  "type": z.string().describe(
    "The identity type. Set this to 'SystemAssigned' in order to automatically create and assign an Azure Active Directory principal for the resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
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

const ManagedInstanceExternalAdministratorCreate: z.ZodType = z.object({
  "administratorType": z.string().nullish(),
  "principalType": z.string().nullish(),
  "login": z.string().nullish(),
  "sid": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "azureADOnlyAuthentication": z.boolean().nullish(),
});

const ServicePrincipalCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ManagedInstancePropertiesCreate: z.ZodType = z.object({
  "managedInstanceCreateMode": z.string().nullish(),
  "isGeneralPurposeV2": z.boolean().nullish(),
  "administratorLogin": z.string().nullish(),
  "administratorLoginPassword": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "licenseType": z.string().nullish(),
  "hybridSecondaryUsage": z.string().nullish(),
  "vCores": z.number().int().nullish(),
  "storageSizeInGB": z.number().int().nullish(),
  "storageIOps": z.number().int().nullish(),
  "storageThroughputMBps": z.number().int().nullish(),
  "memorySizeInGB": z.number().int().nullish(),
  "collation": z.string().nullish(),
  "dnsZonePartner": z.string().nullish(),
  "publicDataEndpointEnabled": z.boolean().nullish(),
  "sourceManagedInstanceId": z.string().nullish(),
  "restorePointInTime": z.string().nullish(),
  "proxyOverride": z.string().nullish(),
  "timezoneId": z.string().nullish(),
  "instancePoolId": z.string().nullish(),
  "maintenanceConfigurationId": z.string().nullish(),
  "minimalTlsVersion": z.string().nullish(),
  "requestedBackupStorageRedundancy": z.string().nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "primaryUserAssignedIdentityId": z.string().nullish(),
  "keyId": z.string().nullish(),
  "administrators": ManagedInstanceExternalAdministratorCreate.nullish(),
  "servicePrincipal": ServicePrincipalCreate.nullish(),
  "pricingModel": z.string().nullish(),
  "authenticationMetadata": z.string().nullish(),
  "databaseFormat": z.string().nullish(),
  "requestedLogicalAvailabilityZone": z.string().nullish(),
});

const UserIdentityCreate: z.ZodType = z.object({});

const ResourceIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentities": z.record(z.string(), UserIdentityCreate.nullable())
    .nullish(),
  "type": z.string().nullish(),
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

const UserIdentityUpdate: z.ZodType = z.object({});

const ResourceIdentityUpdate: z.ZodType = z.object({
  "userAssignedIdentities": z.record(z.string(), UserIdentityUpdate.nullable())
    .nullish(),
  "type": z.string().nullish(),
});

const ServicePrincipalUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ManagedInstancePropertiesUpdate: z.ZodType = z.object({
  "isGeneralPurposeV2": z.boolean().nullish(),
  "administratorLoginPassword": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "licenseType": z.string().nullish(),
  "hybridSecondaryUsage": z.string().nullish(),
  "vCores": z.number().int().nullish(),
  "storageSizeInGB": z.number().int().nullish(),
  "storageIOps": z.number().int().nullish(),
  "storageThroughputMBps": z.number().int().nullish(),
  "memorySizeInGB": z.number().int().nullish(),
  "publicDataEndpointEnabled": z.boolean().nullish(),
  "proxyOverride": z.string().nullish(),
  "instancePoolId": z.string().nullish(),
  "maintenanceConfigurationId": z.string().nullish(),
  "minimalTlsVersion": z.string().nullish(),
  "requestedBackupStorageRedundancy": z.string().nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "primaryUserAssignedIdentityId": z.string().nullish(),
  "servicePrincipal": ServicePrincipalUpdate.nullish(),
  "pricingModel": z.string().nullish(),
  "authenticationMetadata": z.string().nullish(),
  "databaseFormat": z.string().nullish(),
  "requestedLogicalAvailabilityZone": z.string().nullish(),
});

const TdeCertificatePropertiesInput = z.object({
  "privateBlob": z.string().describe(
    "The base64 encoded certificate private blob.",
  ),
  "certPassword": z.string().meta({ sensitive: true }).describe(
    "The certificate password.",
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

const ManagedInstancePrivateEndpointProperty = z.looseObject({
  "id": z.string().describe("Resource id of the private endpoint.").nullish(),
});

const ManagedInstancePrivateLinkServiceConnectionStateProperty = z.looseObject({
  "status": z.string().describe("The private link service connection status.")
    .nullish(),
  "description": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
});

const ManagedInstancePrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": ManagedInstancePrivateEndpointProperty.describe(
    "Private endpoint which the connection belongs to.",
  ).nullish(),
  "privateLinkServiceConnectionState":
    ManagedInstancePrivateLinkServiceConnectionStateProperty.describe(
      "Connection State of the Private Endpoint Connection.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "State of the Private Endpoint Connection.",
  ).nullish(),
});

const ManagedInstancePecProperty = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ManagedInstancePrivateEndpointConnectionProperties.describe(
    "Private endpoint connection properties",
  ).nullish(),
});

const ManagedInstanceExternalAdministrator = z.looseObject({
  "administratorType": z.string().describe("Type of the sever administrator.")
    .nullish(),
  "principalType": z.string().describe(
    "Principal Type of the sever administrator.",
  ).nullish(),
  "login": z.string().describe("Login name of the server administrator.")
    .nullish(),
  "sid": z.string().describe("SID (object ID) of the server administrator.")
    .nullish(),
  "tenantId": z.string().describe("Tenant ID of the administrator.").nullish(),
  "azureADOnlyAuthentication": z.boolean().describe(
    "Azure Active Directory only Authentication enabled.",
  ).nullish(),
});

const ServicePrincipal = z.looseObject({
  "principalId": z.string().describe(
    "The Azure Active Directory application object id.",
  ).nullish(),
  "clientId": z.string().describe(
    "The Azure Active Directory application client id.",
  ).nullish(),
  "tenantId": z.string().describe("The Azure Active Directory tenant id.")
    .nullish(),
  "type": z.string().describe("Service principal type.").nullish(),
});

const ManagedInstanceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of managed instance.",
  ).nullish(),
  "managedInstanceCreateMode": z.string().describe(
    "Specifies the mode of database creation.\n\nDefault: Regular instance creation.\n\nRestore: Creates an instance by restoring a set of backups to specific point in time. RestorePointInTime and SourceManagedInstanceId must be specified.",
  ).nullish(),
  "fullyQualifiedDomainName": z.string().describe(
    "The fully qualified domain name of the managed instance.",
  ).nullish(),
  "isGeneralPurposeV2": z.boolean().describe(
    "Whether or not this is a GPv2 variant of General Purpose edition. Starting with API version 2026-11-01, this property cannot be used to create a GPv1 instance or change an existing instance to GPv1.",
  ).nullish(),
  "administratorLogin": z.string().describe(
    "Administrator username for the managed instance. Can only be specified when the managed instance is being created (and is required for creation).",
  ).nullish(),
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "The administrator login password (required for managed instance creation).",
  ).nullish(),
  "subnetId": z.string().describe(
    "Subnet resource ID for the managed instance.",
  ).nullish(),
  "state": z.string().describe("The state of the managed instance.").nullish(),
  "licenseType": z.string().describe(
    "The license type. Possible values are 'LicenseIncluded' (regular price inclusive of a new SQL license) and 'BasePrice' (discounted AHB price for bringing your own SQL licenses).",
  ).nullish(),
  "hybridSecondaryUsage": z.string().describe(
    "Hybrid secondary usage. Possible values are 'Active' (default value) and 'Passive' (customer uses the secondary as Passive DR).",
  ).nullish(),
  "hybridSecondaryUsageDetected": z.string().describe(
    "Hybrid secondary usage detected. Possible values are 'Active' (customer does not meet the requirements to use the secondary as Passive DR) and 'Passive' (customer meets the requirements to use the secondary as Passive DR).",
  ).nullish(),
  "vCores": z.number().int().describe(
    "The number of vCores. Allowed values: 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 128. Supported vCores depends on the selected hardware family and service tier.",
  ).nullish(),
  "storageSizeInGB": z.number().int().describe(
    "Storage size in GB. Minimum value: 32. Maximum value: 32768. Increments of 32 GB allowed only. Maximum value depends on the selected hardware family and number of vCores.",
  ).nullish(),
  "storageIOps": z.number().int().describe(
    "Storage IOps. Minimum value: 300. Maximum value: 80000. Increments of 1 IOps allowed only. Maximum value depends on the selected hardware family and number of vCores.",
  ).nullish(),
  "storageThroughputMBps": z.number().int().describe(
    "Storage throughput MBps parameter is not supported in the instance create/update operation.",
  ).nullish(),
  "memorySizeInGB": z.number().int().describe(
    "Memory size in GB. Minimum value: 28. Maximum value: 870. Minimum and maximum value depend on the number of vCores and service tier. Read more about resource limits: https://aka.ms/mi-resource-limits-api.",
  ).nullish(),
  "collation": z.string().describe("Collation of the managed instance.")
    .nullish(),
  "dnsZone": z.string().describe(
    "The Dns Zone that the managed instance is in.",
  ).nullish(),
  "dnsZonePartner": z.string().describe(
    "The resource id of another managed instance whose DNS zone this managed instance will share after creation.",
  ).nullish(),
  "publicDataEndpointEnabled": z.boolean().describe(
    "Whether or not the public data endpoint is enabled.",
  ).nullish(),
  "sourceManagedInstanceId": z.string().describe(
    "The resource identifier of the source managed instance associated with create operation of this instance.",
  ).nullish(),
  "restorePointInTime": z.string().describe(
    "Specifies the point in time (ISO8601 format) of the source database that will be restored to create the new database.",
  ).nullish(),
  "proxyOverride": z.string().describe(
    "Connection type used for connecting to the instance.",
  ).nullish(),
  "timezoneId": z.string().describe(
    'Id of the timezone. Allowed values are timezones supported by Windows.\nWindows keeps details on supported timezones, including the id, in registry under\nKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Time Zones.\nYou can get those registry values via SQL Server by querying SELECT name AS timezone_id FROM sys.time_zone_info.\nList of Ids can also be obtained by executing [System.TimeZoneInfo]::GetSystemTimeZones() in PowerShell.\nAn example of valid timezone id is "Pacific Standard Time" or "W. Europe Standard Time".',
  ).nullish(),
  "instancePoolId": z.string().describe(
    "The Id of the instance pool this managed server belongs to.",
  ).nullish(),
  "maintenanceConfigurationId": z.string().describe(
    "Specifies maintenance configuration id to apply to this managed instance.",
  ).nullish(),
  "privateEndpointConnections": z.array(ManagedInstancePecProperty).describe(
    "List of private endpoint connections on a managed instance.",
  ).nullish(),
  "minimalTlsVersion": z.string().describe(
    "Minimal TLS version. Allowed values: 'None', '1.0', '1.1', '1.2'",
  ).nullish(),
  "currentBackupStorageRedundancy": z.string().describe(
    "The storage account type used to store backups for this instance. The options are Local (LocallyRedundantStorage), Zone (ZoneRedundantStorage), Geo (GeoRedundantStorage) and GeoZone(GeoZoneRedundantStorage)",
  ).nullish(),
  "requestedBackupStorageRedundancy": z.string().describe(
    "The storage account type to be used to store backups for this instance. The options are Local (LocallyRedundantStorage), Zone (ZoneRedundantStorage), Geo (GeoRedundantStorage) and GeoZone(GeoZoneRedundantStorage)",
  ).nullish(),
  "zoneRedundant": z.boolean().describe(
    "Whether or not the zone-redundancy is enabled.",
  ).nullish(),
  "primaryUserAssignedIdentityId": z.string().describe(
    "The resource id of a user assigned identity to be used by default.",
  ).nullish(),
  "keyId": z.string().describe("A CMK URI of the key to use for encryption.")
    .nullish(),
  "administrators": ManagedInstanceExternalAdministrator.describe(
    "The Azure Active Directory administrator can be utilized during instance creation and for instance updates, except for the azureADOnlyAuthentication property. To update the azureADOnlyAuthentication property, individual API must be used.",
  ).nullish(),
  "servicePrincipal": ServicePrincipal.describe(
    "The managed instance's service principal.",
  ).nullish(),
  "virtualClusterId": z.string().describe(
    "Virtual cluster resource id for the Managed Instance.",
  ).nullish(),
  "externalGovernanceStatus": z.string().describe(
    "Status of external governance.",
  ).nullish(),
  "pricingModel": z.string().describe("Pricing model of Managed Instance.")
    .nullish(),
  "createTime": z.string().describe(
    "Specifies the point in time (ISO8601 format) of the Managed Instance creation.",
  ).nullish(),
  "authenticationMetadata": z.string().describe(
    "The managed instance's authentication metadata lookup mode.",
  ).nullish(),
  "databaseFormat": z.string().describe(
    "Specifies the internal format of instance databases specific to the SQL engine version.",
  ).nullish(),
  "requestedLogicalAvailabilityZone": z.string().describe(
    "Specifies the logical availability zone Managed Instance is pinned to.",
  ).nullish(),
});

const UserIdentity = z.looseObject({
  "principalId": z.string().describe("The Azure Active Directory principal id.")
    .nullish(),
  "clientId": z.string().describe("The Azure Active Directory client id.")
    .nullish(),
});

const ResourceIdentity = z.looseObject({
  "userAssignedIdentities": z.record(z.string(), UserIdentity.nullable())
    .describe("The resource ids of the user assigned identities to use")
    .nullish(),
  "principalId": z.string().describe("The Azure Active Directory principal id.")
    .nullish(),
  "type": z.string().describe(
    "The identity type. Set this to 'SystemAssigned' in order to automatically create and assign an Azure Active Directory principal for the resource.",
  ).nullish(),
  "tenantId": z.string().describe("The Azure Active Directory tenant id.")
    .nullish(),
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

const ManagedInstance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the managed instance.").nullish(),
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
  "properties": ManagedInstanceProperties.describe("Resource properties.")
    .nullish(),
  "identity": ResourceIdentity.describe(
    "The Azure Active Directory identity of the managed instance.",
  ).nullish(),
  "sku": Sku.describe(
    "Managed instance SKU. Allowed values for sku.name: GP_Gen5 (General Purpose, Standard-series); GP_G8IM (General Purpose, Premium-series); GP_G8IH (General Purpose, Premium-series memory optimized); BC_Gen5 (Business Critical, Standard-Series); BC_G8IM (Business Critical, Premium-series); BC_G8IH (Business Critical, Premium-series memory optimized).",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ManagedInstancePropertiesCreate.nullish(),
  "identity": ResourceIdentityCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
  "identity": ResourceIdentityUpdate.nullish(),
  "properties": ManagedInstancePropertiesUpdate.nullish(),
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
    "Name of the managed-instance (path parameter managedInstanceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ManagedInstancePropertiesInput.describe("Resource properties.")
    .nullish(),
  "identity": ResourceIdentityInput.describe(
    "The Azure Active Directory identity of the managed instance. Set at create; cannot change.",
  ).nullish(),
  "sku": SkuInput.describe(
    "Managed instance SKU. Allowed values for sku.name: GP_Gen5 (General Purpose, Standard-series); GP_G8IM (General Purpose, Premium-series); GP_G8IH (General Purpose, Premium-series memory optimized); BC_Gen5 (Business Critical, Standard-Series); BC_G8IM (Business Critical, Premium-series); BC_G8IH (Business Critical, Premium-series memory optimized).",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/managedInstances. Registered at `@swamp/azure/sql-managed-instance/managed-instance`. */
export const model = {
  type: "@swamp/azure/sql-managed-instance/managed-instance",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "Microsoft.Sql/managedInstances as last read from Azure",
      schema: ManagedInstance,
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
      description: "A managed-instance found by list, named from its ARM ID",
      schema: ManagedInstance,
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
        "Create the managed-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a managed instance.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The child resources to include in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-instance is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The child resources to include in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a managed instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a managed instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "The child resources to include in the response.",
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
    "listInaccessibleByInstance": {
      description:
        "Gets a list of inaccessible managed databases in a managed instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listInaccessibleByInstance"],
          "listInaccessibleByInstance",
          args,
          false,
          "secretResult",
        ),
    },
    "failover": {
      description: "Failovers a managed instance.",
      arguments: z.object({
        "replicaType": z.string().describe(
          "The type of replica to be failed over. Known values: Primary, ReadableSecondary.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failover"], "failover", args, true),
    },
    "listOutboundNetworkDependenciesByManagedInstance": {
      description:
        "Gets the collection of outbound network dependencies for the given managed instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listOutboundNetworkDependenciesByManagedInstance"],
          "listOutboundNetworkDependenciesByManagedInstance",
          args,
          false,
        ),
    },
    "reevaluateInaccessibleDatabaseState": {
      description:
        "Reevaluates the inaccessibility state of all managed databases.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["reevaluateInaccessibleDatabaseState"],
          "reevaluateInaccessibleDatabaseState",
          args,
          true,
        ),
    },
    "refreshStatus": {
      description: "Refresh external governance enablement status.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshStatus"],
          "refreshStatus",
          args,
          true,
        ),
    },
    "start": {
      description: "Starts the managed instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["start"],
          "start",
          args,
          true,
          "secretResult",
        ),
    },
    "stop": {
      description: "Stops the managed instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stop"],
          "stop",
          args,
          true,
          "secretResult",
        ),
    },
    "listByManagedInstance": {
      description: "Get top resource consuming queries of a managed instance.",
      arguments: z.object({
        "numberOfQueries": z.number().int().describe(
          "How many 'top queries' to return. Default is 5.",
        ).optional(),
        "databases": z.string().describe(
          "Comma separated list of databases to be included into search. All DB's are included if this parameter is not specified.",
        ).optional(),
        "startTime": z.string().describe("Start time for observed period.")
          .optional(),
        "endTime": z.string().describe("End time for observed period.")
          .optional(),
        "interval": z.string().describe(
          "The time step to be used to summarize the metric values. Default value is PT1H Known values: PT1H, P1D.",
        ).optional(),
        "aggregationFunction": z.string().describe(
          "Aggregation function to be used, default value is 'sum' Known values: avg, min, max, stdev, sum.",
        ).optional(),
        "observationMetric": z.string().describe(
          "Metric to be used for ranking top queries. Default is 'cpu' Known values: cpu, io, logIo, duration, dtu.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByManagedInstance"],
          "listByManagedInstance",
          args,
          false,
        ),
    },
    "validateAzureKeyVaultEncryptionKey": {
      description: "Validates customer managed key.",
      arguments: z.object({
        "tdeKeyUri": z.string().describe("The URI of the key.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateAzureKeyVaultEncryptionKey"],
          "validateAzureKeyVaultEncryptionKey",
          args,
          true,
        ),
    },
    "managedInstancesCreate": {
      description: "Creates a TDE certificate for a given server.",
      arguments: z.object({
        "propertiesArg": TdeCertificatePropertiesInput.describe(
          "Resource properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["managedInstancesCreate"],
          "managedInstancesCreate",
          args,
          true,
        ),
    },
    "listByInstance": {
      description: "Gets a server trust groups by instance name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByInstance"],
          "listByInstance",
          args,
          false,
        ),
    },
  },
};
