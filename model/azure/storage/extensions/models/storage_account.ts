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

// Auto-generated extension model for @swamp/azure/storage/storage-account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts.
 *
 * The storage account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
      "2017-10-01",
      "2017-06-01",
      "2016-12-01",
      "2016-05-01",
      "2016-01-01",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}",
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
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
      "2017-10-01",
      "2017-06-01",
      "2016-12-01",
      "2016-05-01",
      "2016-01-01",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
      "2017-10-01",
      "2017-06-01",
      "2016-12-01",
      "2016-05-01",
      "2016-01-01",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
      "2017-10-01",
      "2017-06-01",
      "2016-12-01",
      "2016-05-01",
      "2016-01-01",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
      "2017-10-01",
      "2017-06-01",
      "2016-12-01",
      "2016-05-01",
      "2016-01-01",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage/storageAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
      "2017-10-01",
      "2017-06-01",
      "2016-12-01",
      "2016-05-01",
      "2016-01-01",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/listKeys",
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
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
      "2017-10-01",
      "2017-06-01",
      "2016-12-01",
      "2016-05-01",
      "2016-01-01",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/regenerateKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyName",
        "wire": "keyName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
      "2017-10-01",
      "2017-06-01",
      "2016-12-01",
      "2016-05-01",
      "2016-01-01",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "listAccountSAS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/listAccountSas",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "signedServices",
        "wire": "signedServices",
      },
      {
        "arg": "signedResourceTypes",
        "wire": "signedResourceTypes",
      },
      {
        "arg": "signedPermission",
        "wire": "signedPermission",
      },
      {
        "arg": "signedIp",
        "wire": "signedIp",
      },
      {
        "arg": "signedProtocol",
        "wire": "signedProtocol",
      },
      {
        "arg": "signedStart",
        "wire": "signedStart",
      },
      {
        "arg": "signedExpiry",
        "wire": "signedExpiry",
      },
      {
        "arg": "keyToSign",
        "wire": "keyToSign",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
      "2017-10-01",
      "2017-06-01",
      "2016-12-01",
      "2016-05-01",
    ],
  },
  "listServiceSAS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/listServiceSas",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "canonicalizedResource",
        "wire": "canonicalizedResource",
      },
      {
        "arg": "signedResource",
        "wire": "signedResource",
      },
      {
        "arg": "signedPermission",
        "wire": "signedPermission",
      },
      {
        "arg": "signedIp",
        "wire": "signedIp",
      },
      {
        "arg": "signedProtocol",
        "wire": "signedProtocol",
      },
      {
        "arg": "signedStart",
        "wire": "signedStart",
      },
      {
        "arg": "signedExpiry",
        "wire": "signedExpiry",
      },
      {
        "arg": "signedIdentifier",
        "wire": "signedIdentifier",
      },
      {
        "arg": "startPk",
        "wire": "startPk",
      },
      {
        "arg": "endPk",
        "wire": "endPk",
      },
      {
        "arg": "startRk",
        "wire": "startRk",
      },
      {
        "arg": "endRk",
        "wire": "endRk",
      },
      {
        "arg": "keyToSign",
        "wire": "keyToSign",
      },
      {
        "arg": "rscc",
        "wire": "rscc",
      },
      {
        "arg": "rscd",
        "wire": "rscd",
      },
      {
        "arg": "rsce",
        "wire": "rsce",
      },
      {
        "arg": "rscl",
        "wire": "rscl",
      },
      {
        "arg": "rsct",
        "wire": "rsct",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
      "2017-10-01",
      "2017-06-01",
      "2016-12-01",
      "2016-05-01",
    ],
  },
  "failover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/failover",
    "lro": true,
    "query": [
      {
        "arg": "failoverType",
        "wire": "failoverType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
    ],
  },
  "hierarchicalNamespaceMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/hnsonmigration",
    "lro": true,
    "query": [
      {
        "arg": "requestType",
        "wire": "requestType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
    ],
  },
  "abortHierarchicalNamespaceMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/aborthnsonmigration",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
    ],
  },
  "customerInitiatedMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/startAccountMigration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
    ],
  },
  "restoreBlobRanges": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/restoreBlobRanges",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "timeToRestore",
        "wire": "timeToRestore",
      },
      {
        "arg": "blobRanges",
        "wire": "blobRanges",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
    ],
  },
  "revokeUserDelegationKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/revokeUserDelegationKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
    ],
  },
  "listByStorageAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
    ],
  },
  "storageTaskAssignmentsInstancesReportList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/reports",
    "lro": false,
    "query": [
      {
        "arg": "$maxpagesize",
        "wire": "$maxpagesize",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
    ],
  },
  "testProposedConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/testBlobAccessPointConfigurationProposedConnection",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "source",
        "wire": "source",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
      "2018-03-01-preview",
      "2018-02-01",
      "2017-10-01",
      "2017-06-01",
      "2016-12-01",
      "2016-05-01",
      "2016-01-01",
      "2015-06-15",
      "2015-05-01-preview",
    ],
    "fieldVersions": [
      [
        "sku",
        "2016-01-01",
        null,
      ],
      [
        "sku.name",
        "2016-01-01",
        null,
      ],
      [
        "kind",
        "2016-01-01",
        null,
      ],
      [
        "location",
        "2015-06-15",
        null,
      ],
      [
        "extendedLocation",
        "2021-01-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2021-01-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2021-01-01",
        null,
      ],
      [
        "zones",
        "2025-01-01",
        null,
      ],
      [
        "placement",
        "2025-01-01",
        null,
      ],
      [
        "placement.zonePlacementPolicy",
        "2025-01-01",
        null,
      ],
      [
        "tags",
        "2015-06-15",
        null,
      ],
      [
        "identity",
        "2017-06-01",
        null,
      ],
      [
        "identity.type",
        "2017-06-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-01-01",
        null,
      ],
      [
        "properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.allowedCopyScope",
        "2021-08-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-06-01",
        null,
      ],
      [
        "properties.sasPolicy",
        "2021-02-01",
        null,
      ],
      [
        "properties.sasPolicy.sasExpirationPeriod",
        "2021-02-01",
        null,
      ],
      [
        "properties.sasPolicy.expirationAction",
        "2021-02-01",
        null,
      ],
      [
        "properties.sasPolicy.requireUserBoundUserDelegationSas",
        "2026-06-01",
        null,
      ],
      [
        "properties.sasPolicy.requireUserBoundUserDelegationSasAction",
        "2026-06-01",
        null,
      ],
      [
        "properties.keyPolicy",
        "2021-02-01",
        null,
      ],
      [
        "properties.keyPolicy.keyExpirationPeriodInDays",
        "2021-02-01",
        null,
      ],
      [
        "properties.customDomain",
        "2016-01-01",
        null,
      ],
      [
        "properties.customDomain.name",
        "2016-01-01",
        null,
      ],
      [
        "properties.customDomain.useSubDomainName",
        "2016-01-01",
        null,
      ],
      [
        "properties.encryption",
        "2016-01-01",
        null,
      ],
      [
        "properties.encryption.services",
        "2016-01-01",
        null,
      ],
      [
        "properties.encryption.services.blob",
        "2016-01-01",
        null,
      ],
      [
        "properties.encryption.services.blob.enabled",
        "2016-01-01",
        null,
      ],
      [
        "properties.encryption.services.blob.keyType",
        "2019-06-01",
        null,
      ],
      [
        "properties.encryption.services.file",
        "2016-12-01",
        null,
      ],
      [
        "properties.encryption.services.file.enabled",
        "2016-12-01",
        null,
      ],
      [
        "properties.encryption.services.file.keyType",
        "2019-06-01",
        null,
      ],
      [
        "properties.encryption.services.table",
        "2019-06-01",
        null,
      ],
      [
        "properties.encryption.services.table.enabled",
        "2019-06-01",
        null,
      ],
      [
        "properties.encryption.services.table.keyType",
        "2019-06-01",
        null,
      ],
      [
        "properties.encryption.services.queue",
        "2019-06-01",
        null,
      ],
      [
        "properties.encryption.services.queue.enabled",
        "2019-06-01",
        null,
      ],
      [
        "properties.encryption.services.queue.keyType",
        "2019-06-01",
        null,
      ],
      [
        "properties.encryption.keySource",
        "2016-01-01",
        null,
      ],
      [
        "properties.encryption.requireInfrastructureEncryption",
        "2019-06-01",
        null,
      ],
      [
        "properties.encryption.keyvaultproperties",
        "2017-06-01",
        null,
      ],
      [
        "properties.encryption.keyvaultproperties.keyname",
        "2017-06-01",
        null,
      ],
      [
        "properties.encryption.keyvaultproperties.keyversion",
        "2017-06-01",
        null,
      ],
      [
        "properties.encryption.keyvaultproperties.keyvaulturi",
        "2017-06-01",
        null,
      ],
      [
        "properties.encryption.identity",
        "2021-01-01",
        null,
      ],
      [
        "properties.encryption.identity.userAssignedIdentity",
        "2021-01-01",
        null,
      ],
      [
        "properties.encryption.identity.federatedIdentityClientId",
        "2021-08-01",
        null,
      ],
      [
        "properties.networkAcls",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkAcls.bypass",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkAcls.resourceAccessRules",
        "2021-01-01",
        null,
      ],
      [
        "properties.networkAcls.resourceAccessRules[].tenantId",
        "2021-01-01",
        null,
      ],
      [
        "properties.networkAcls.resourceAccessRules[].resourceId",
        "2021-01-01",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules[].id",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules[].action",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules[].state",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules[].value",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules[].action",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkAcls.ipv6Rules",
        "2025-01-01",
        null,
      ],
      [
        "properties.networkAcls.ipv6Rules[].value",
        "2025-01-01",
        null,
      ],
      [
        "properties.networkAcls.ipv6Rules[].action",
        "2025-01-01",
        null,
      ],
      [
        "properties.networkAcls.defaultAction",
        "2017-06-01",
        null,
      ],
      [
        "properties.accessTier",
        "2016-01-01",
        null,
      ],
      [
        "properties.turboTier",
        "2026-09-01",
        null,
      ],
      [
        "properties.turboTier.status",
        "2025-06-01",
        null,
      ],
      [
        "properties.turboTier.targetPercent",
        "2025-06-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication",
        "2019-04-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.directoryServiceOptions",
        "2019-04-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.activeDirectoryProperties",
        "2019-04-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.activeDirectoryProperties.domainName",
        "2019-04-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.activeDirectoryProperties.netBiosDomainName",
        "2019-04-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.activeDirectoryProperties.forestName",
        "2019-04-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.activeDirectoryProperties.domainGuid",
        "2019-04-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.activeDirectoryProperties.domainSid",
        "2019-04-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.activeDirectoryProperties.azureStorageSid",
        "2019-04-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.activeDirectoryProperties.samAccountName",
        "2021-08-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.activeDirectoryProperties.accountType",
        "2021-08-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.defaultSharePermission",
        "2021-04-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.smbOAuthSettings",
        "2025-01-01",
        null,
      ],
      [
        "properties.azureFilesIdentityBasedAuthentication.smbOAuthSettings.isSmbOAuthEnabled",
        "2025-01-01",
        null,
      ],
      [
        "properties.supportsHttpsTrafficOnly",
        "2016-12-01",
        null,
      ],
      [
        "properties.isSftpEnabled",
        "2021-08-01",
        null,
      ],
      [
        "properties.isLocalUserEnabled",
        "2021-08-01",
        null,
      ],
      [
        "properties.enableExtendedGroups",
        "2023-05-01",
        null,
      ],
      [
        "properties.isHnsEnabled",
        "2018-02-01",
        null,
      ],
      [
        "properties.largeFileSharesState",
        "2019-04-01",
        null,
      ],
      [
        "properties.routingPreference",
        "2019-06-01",
        null,
      ],
      [
        "properties.routingPreference.routingChoice",
        "2019-06-01",
        null,
      ],
      [
        "properties.routingPreference.publishMicrosoftEndpoints",
        "2019-06-01",
        null,
      ],
      [
        "properties.routingPreference.publishInternetEndpoints",
        "2019-06-01",
        null,
      ],
      [
        "properties.dualStackEndpointPreference",
        "2025-01-01",
        null,
      ],
      [
        "properties.dualStackEndpointPreference.publishIpv6Endpoint",
        "2025-01-01",
        null,
      ],
      [
        "properties.allowBlobPublicAccess",
        "2019-04-01",
        null,
      ],
      [
        "properties.minimumTlsVersion",
        "2019-04-01",
        null,
      ],
      [
        "properties.allowSharedKeyAccess",
        "2019-04-01",
        null,
      ],
      [
        "properties.isNfsV3Enabled",
        "2021-01-01",
        null,
      ],
      [
        "properties.allowCrossTenantReplication",
        "2021-04-01",
        null,
      ],
      [
        "properties.defaultToOAuthAuthentication",
        "2021-06-01",
        null,
      ],
      [
        "properties.immutableStorageWithVersioning",
        "2021-06-01",
        null,
      ],
      [
        "properties.immutableStorageWithVersioning.enabled",
        "2021-06-01",
        null,
      ],
      [
        "properties.immutableStorageWithVersioning.immutabilityPolicy",
        "2021-06-01",
        null,
      ],
      [
        "properties.immutableStorageWithVersioning.immutabilityPolicy.immutabilityPeriodSinceCreationInDays",
        "2021-06-01",
        null,
      ],
      [
        "properties.immutableStorageWithVersioning.immutabilityPolicy.state",
        "2021-06-01",
        null,
      ],
      [
        "properties.immutableStorageWithVersioning.immutabilityPolicy.allowProtectedAppendWrites",
        "2021-06-01",
        null,
      ],
      [
        "properties.dnsEndpointType",
        "2021-09-01",
        null,
      ],
      [
        "properties.geoPriorityReplicationStatus",
        "2025-06-01",
        null,
      ],
      [
        "properties.geoPriorityReplicationStatus.isBlobEnabled",
        "2025-06-01",
        null,
      ],
      [
        "properties.allowSharedKeyAccessForServices",
        "2025-08-01",
        null,
      ],
      [
        "properties.allowSharedKeyAccessForServices.blob",
        "2025-06-01",
        null,
      ],
      [
        "properties.allowSharedKeyAccessForServices.blob.enabled",
        "2025-06-01",
        null,
      ],
      [
        "properties.allowSharedKeyAccessForServices.file",
        "2025-06-01",
        null,
      ],
      [
        "properties.allowSharedKeyAccessForServices.file.enabled",
        "2025-06-01",
        null,
      ],
      [
        "properties.allowSharedKeyAccessForServices.table",
        "2025-06-01",
        null,
      ],
      [
        "properties.allowSharedKeyAccessForServices.table.enabled",
        "2025-06-01",
        null,
      ],
      [
        "properties.allowSharedKeyAccessForServices.queue",
        "2025-06-01",
        null,
      ],
      [
        "properties.allowSharedKeyAccessForServices.queue.enabled",
        "2025-06-01",
        null,
      ],
      [
        "properties.dataCollaborationPolicyProperties",
        "2025-08-01",
        null,
      ],
      [
        "properties.dataCollaborationPolicyProperties.allowStorageConnectors",
        "2025-06-01",
        null,
      ],
      [
        "properties.dataCollaborationPolicyProperties.allowBlobAccessPoints",
        "2026-09-01",
        null,
      ],
      [
        "properties.dataCollaborationPolicyProperties.allowStorageDataShares",
        "2025-06-01",
        null,
      ],
      [
        "properties.dataCollaborationPolicyProperties.allowCrossTenantDataSharing",
        "2025-06-01",
        null,
      ],
      [
        "properties.allowCrossTenantDelegationSas",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe(
    "The SKU name. Required for account creation; optional for update. Note that in older versions, SKU name was called accountType. Known values: Standard_LRS, Standard_GRS, Standard_RAGRS, Standard_ZRS, Premium_LRS, Premium_ZRS, Standard_GZRS, Standard_RAGZRS, StandardV2_LRS, StandardV2_GRS, StandardV2_ZRS, StandardV2_GZRS, PremiumV2_LRS, PremiumV2_ZRS.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone.",
  ).nullish(),
});

const PlacementInput = z.object({
  "zonePlacementPolicy": z.string().describe(
    "The availability zone pinning policy for the storage account. Known values: Any, None.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const IdentityInput = z.object({
  "type": z.string().describe(
    "The identity type. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "Gets or sets a list of key value pairs that describe the set of User Assigned identities that will be used with this storage account. The key is the ARM resource identifier of the identity. Only 1 User Assigned identity is permitted here.",
  ).nullish(),
});

const SasPolicyInput = z.object({
  "sasExpirationPeriod": z.string().describe(
    "The SAS expiration period, DD.HH:MM:SS.",
  ),
  "expirationAction": z.string().describe(
    "The SAS Expiration Action defines the action to be performed when sasPolicy.sasExpirationPeriod is violated. The 'Log' action can be used for audit purposes and the 'Block' action can be used to block and deny the usage of SAS tokens that do not adhere to the sas policy expiration period. Known values: Log, Block.",
  ),
  "requireUserBoundUserDelegationSas": z.boolean().describe(
    "Indicates whether user delegation SAS (shared access signature) tokens are required to be bound to a specific user. The default interpretation is false for this property.",
  ).nullish(),
  "requireUserBoundUserDelegationSasAction": z.string().describe(
    "The action to perform when a user delegation SAS (shared access signature) token is not bound to a user as required by requireUserBoundUserDelegationSas. Known values: None, Log, Block.",
  ).nullish(),
});

const KeyPolicyInput = z.object({
  "keyExpirationPeriodInDays": z.number().int().describe(
    "The key expiration period in days.",
  ),
});

const CustomDomainInput = z.object({
  "name": z.string().describe(
    "Gets or sets the custom domain name assigned to the storage account. Name is the CNAME source.",
  ),
  "useSubDomainName": z.boolean().describe(
    "Indicates whether indirect CName validation is enabled. Default value is false. This should only be set on updates.",
  ).nullish(),
});

const EncryptionServiceInput = z.object({
  "enabled": z.boolean().describe(
    "A boolean indicating whether or not the service encrypts the data as it is stored. Encryption at rest is enabled by default today and cannot be disabled.",
  ).nullish(),
  "keyType": z.string().describe(
    "Encryption key type to be used for the encryption service. 'Account' key type implies that an account-scoped encryption key will be used. 'Service' key type implies that a default service key is used. Known values: Service, Account. Set at create; cannot change.",
  ).nullish(),
});

const EncryptionServicesInput = z.object({
  "blob": EncryptionServiceInput.describe(
    "The encryption function of the blob storage service.",
  ).nullish(),
  "file": EncryptionServiceInput.describe(
    "The encryption function of the file storage service.",
  ).nullish(),
  "table": EncryptionServiceInput.describe(
    "The encryption function of the table storage service.",
  ).nullish(),
  "queue": EncryptionServiceInput.describe(
    "The encryption function of the queue storage service.",
  ).nullish(),
});

const KeyVaultPropertiesInput = z.object({
  "keyname": z.string().describe("The name of KeyVault key.").nullish(),
  "keyversion": z.string().describe("The version of KeyVault key.").nullish(),
  "keyvaulturi": z.string().describe("The Uri of KeyVault.").nullish(),
});

const EncryptionIdentityInput = z.object({
  "userAssignedIdentity": z.string().describe(
    "Resource identifier of the UserAssigned identity to be associated with server-side encryption on the storage account.",
  ).nullish(),
  "federatedIdentityClientId": z.string().describe(
    "ClientId of the multi-tenant application to be used in conjunction with the user-assigned identity for cross-tenant customer-managed-keys server-side encryption on the storage account.",
  ).nullish(),
});

const EncryptionInput = z.object({
  "services": EncryptionServicesInput.describe(
    "List of services which support encryption.",
  ).nullish(),
  "keySource": z.string().describe(
    "The encryption keySource (provider). Possible values (case-insensitive):  Microsoft.Storage, Microsoft.Keyvault Known values: Microsoft.Storage, Microsoft.Keyvault.",
  ).nullish(),
  "requireInfrastructureEncryption": z.boolean().describe(
    "A boolean indicating whether or not the service applies a secondary layer of encryption with platform managed keys for data at rest.",
  ).nullish(),
  "keyvaultproperties": KeyVaultPropertiesInput.describe(
    "Properties provided by key vault.",
  ).nullish(),
  "identity": EncryptionIdentityInput.describe(
    "The identity to be used with service-side encryption at rest.",
  ).nullish(),
});

const ResourceAccessRuleInput = z.object({
  "tenantId": z.string().describe("Tenant Id").nullish(),
  "resourceId": z.string().describe("Resource Id").nullish(),
});

const VirtualNetworkRuleInput = z.object({
  "id": z.string().describe(
    "Resource ID of a subnet, for example: /subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.Network/virtualNetworks/{vnetName}/subnets/{subnetName}.",
  ),
  "action": z.literal("Allow").describe("The action of virtual network rule.")
    .nullish(),
  "state": z.string().describe(
    "Gets the state of virtual network rule. Known values: Provisioning, Deprovisioning, Succeeded, Failed, NetworkSourceDeleted.",
  ).nullish(),
});

const IPRuleInput = z.object({
  "value": z.string().describe("Specifies the IP or IP range in CIDR format."),
  "action": z.literal("Allow").describe("The action of IP ACL rule.").nullish(),
});

const NetworkRuleSetInput = z.object({
  "bypass": z.string().describe(
    'Specifies whether traffic is bypassed for Logging/Metrics/AzureServices. Possible values are any combination of Logging|Metrics|AzureServices (For example, "Logging, Metrics"), or None to bypass none of those traffics. Known values: None, Logging, Metrics, AzureServices.',
  ).nullish(),
  "resourceAccessRules": z.array(ResourceAccessRuleInput).describe(
    "Sets the resource access rules",
  ).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleInput).describe(
    "Sets the virtual network rules",
  ).nullish(),
  "ipRules": z.array(IPRuleInput).describe("Sets the IP ACL rules").nullish(),
  "ipv6Rules": z.array(IPRuleInput).describe("Sets the IPv6 ACL rules.")
    .nullish(),
  "defaultAction": z.enum(["Allow", "Deny"]).describe(
    "Specifies the default action of allow or deny when no other rules match.",
  ),
});

const TurboTierInput = z.object({
  "status": z.string().describe(
    "Indicates whether Turbo Tier is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "targetPercent": z.number().int().describe(
    "The target fill percentage used for placement. The valid range is 10 to 100. When status is Enabled and this property is omitted, the default value is 20.",
  ).nullish(),
});

const ActiveDirectoryPropertiesInput = z.object({
  "domainName": z.string().describe(
    "Specifies the primary domain that the AD DNS server is authoritative for. This property is required if directoryServiceOptions is set to AD (AD DS authentication). If directoryServiceOptions is set to AADDS (Entra DS authentication), providing this property is optional, as it will be inferred automatically if omitted. If directoryServiceOptions is set to AADKERB (Entra authentication), this property is optional; it is needed to support configuration of directory- and file-level permissions via Windows File Explorer, but is not required for authentication.",
  ).nullish(),
  "netBiosDomainName": z.string().describe(
    "Specifies the NetBIOS domain name. If directoryServiceOptions is set to AD (AD DS authentication), this property is required. Otherwise, it can be omitted.",
  ).nullish(),
  "forestName": z.string().describe(
    "Specifies the Active Directory forest to get. If directoryServiceOptions is set to AD (AD DS authentication), this property is required. Otherwise, it can be omitted.",
  ).nullish(),
  "domainGuid": z.string().describe(
    "Specifies the domain GUID. If directoryServiceOptions is set to AD (AD DS authentication), this property is required. If directoryServiceOptions is set to AADDS (Entra DS authentication), this property can be omitted. If directoryServiceOptions is set to AADKERB (Entra authentication), this property is optional; it is needed to support configuration of directory- and file-level permissions via Windows File Explorer, but is not required for authentication.",
  ).nullish(),
  "domainSid": z.string().describe(
    "Specifies the security identifier (SID) of the AD domain. If directoryServiceOptions is set to AD (AD DS authentication), this property is required. Otherwise, it can be omitted.",
  ).nullish(),
  "azureStorageSid": z.string().describe(
    "Specifies the security identifier (SID) for Azure Storage. If directoryServiceOptions is set to AD (AD DS authentication), this property is required. Otherwise, it can be omitted.",
  ).nullish(),
  "samAccountName": z.string().describe(
    "Specifies the Active Directory SAMAccountName for Azure Storage. If directoryServiceOptions is set to AD (AD DS authentication), this property is optional. If provided, accountType should also be provided. For directoryServiceOptions AADDS (Entra DS authentication) or AADKERB (Entra authentication), this property can be omitted.",
  ).nullish(),
  "accountType": z.string().describe(
    "Specifies the Active Directory account type for Azure Storage. If directoryServiceOptions is set to AD (AD DS authentication), this property is optional. If provided, samAccountName should also be provided. For directoryServiceOptions AADDS (Entra DS authentication) or AADKERB (Entra authentication), this property can be omitted. Known values: User, Computer.",
  ).nullish(),
});

const SmbOAuthSettingsInput = z.object({
  "isSmbOAuthEnabled": z.boolean().describe(
    "Specifies if managed identities can access SMB shares using OAuth. The default interpretation is false for this property.",
  ).nullish(),
});

const AzureFilesIdentityBasedAuthenticationInput = z.object({
  "directoryServiceOptions": z.string().describe(
    "Indicates the directory service used. Note that this enum may be extended in the future. Known values: None, AADDS, AD, AADKERB.",
  ),
  "activeDirectoryProperties": ActiveDirectoryPropertiesInput.describe(
    "Additional information about the directory service. Required if directoryServiceOptions is AD (AD DS authentication). Optional for directoryServiceOptions AADDS (Entra DS authentication) and AADKERB (Entra authentication).",
  ).nullish(),
  "defaultSharePermission": z.string().describe(
    "Default share permission for users using Kerberos authentication if RBAC role is not assigned. Known values: None, StorageFileDataSmbShareReader, StorageFileDataSmbShareContributor, StorageFileDataSmbShareElevatedContributor.",
  ).nullish(),
  "smbOAuthSettings": SmbOAuthSettingsInput.describe(
    "Required for Managed Identities access using OAuth over SMB.",
  ).nullish(),
});

const RoutingPreferenceInput = z.object({
  "routingChoice": z.string().describe(
    "Routing Choice defines the kind of network routing opted by the user. Known values: MicrosoftRouting, InternetRouting.",
  ).nullish(),
  "publishMicrosoftEndpoints": z.boolean().describe(
    "A boolean flag which indicates whether microsoft routing storage endpoints are to be published",
  ).nullish(),
  "publishInternetEndpoints": z.boolean().describe(
    "A boolean flag which indicates whether internet routing storage endpoints are to be published",
  ).nullish(),
});

const DualStackEndpointPreferenceInput = z.object({
  "publishIpv6Endpoint": z.boolean().describe(
    "A boolean flag which indicates whether IPv6 storage endpoints are to be published.",
  ).nullish(),
});

const AccountImmutabilityPolicyPropertiesInput = z.object({
  "immutabilityPeriodSinceCreationInDays": z.number().int().describe(
    "The immutability period for the blobs in the container since the policy creation, in days.",
  ).nullish(),
  "state": z.string().describe(
    "The ImmutabilityPolicy state defines the mode of the policy. Disabled state disables the policy, Unlocked state allows increase and decrease of immutability retention time and also allows toggling allowProtectedAppendWrites property, Locked state only allows the increase of the immutability retention time. A policy can only be created in a Disabled or Unlocked state and can be toggled between the two states. Only a policy in an Unlocked state can transition to a Locked state which cannot be reverted. Known values: Unlocked, Locked, Disabled.",
  ).nullish(),
  "allowProtectedAppendWrites": z.boolean().describe(
    "This property can only be changed for disabled and unlocked time-based retention policies. When enabled, new blocks can be written to an append blob while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted.",
  ).nullish(),
});

const ImmutableStorageAccountInput = z.object({
  "enabled": z.boolean().describe(
    "A boolean flag which enables account-level immutability. All the containers under such an account have object-level immutability enabled by default.",
  ).nullish(),
  "immutabilityPolicy": AccountImmutabilityPolicyPropertiesInput.describe(
    "Specifies the default account-level immutability policy which is inherited and applied to objects that do not possess an explicit immutability policy at the object level. The object-level immutability policy has higher precedence than the container-level immutability policy, which has a higher precedence than the account-level immutability policy.",
  ).nullish(),
});

const GeoPriorityReplicationStatusInput = z.object({
  "isBlobEnabled": z.boolean().describe(
    "Indicates whether Blob Geo Priority Replication is enabled for the storage account.",
  ).nullish(),
});

const ServiceSharedKeyAccessPropertiesInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether shared key access is enabled for the service.",
  ).nullish(),
});

const StorageAccountSharedKeyAccessPropertiesInput = z.object({
  "blob": ServiceSharedKeyAccessPropertiesInput.describe(
    "Shared key access settings for Blob service.",
  ).nullish(),
  "file": ServiceSharedKeyAccessPropertiesInput.describe(
    "Shared key access settings for File service.",
  ).nullish(),
  "table": ServiceSharedKeyAccessPropertiesInput.describe(
    "Shared key access settings for Table service.",
  ).nullish(),
  "queue": ServiceSharedKeyAccessPropertiesInput.describe(
    "Shared key access settings for Queue service.",
  ).nullish(),
});

const StorageDataCollaborationPolicyPropertiesInput = z.object({
  "allowStorageConnectors": z.boolean().describe(
    "Indicates whether storage connectors are allowed to created or managed on the storage account.",
  ).nullish(),
  "allowBlobAccessPoints": z.boolean().describe(
    "Indicates whether Blob Access Point configurations are allowed to be created or managed on the storage account.",
  ).nullish(),
  "allowStorageDataShares": z.boolean().describe(
    "Indicates whether data shares are allowed to be created or managed on the storage account.",
  ).nullish(),
  "allowCrossTenantDataSharing": z.boolean().describe(
    "Indicates whether cross-entra tenant data sharing is allowed on the storage account.",
  ).nullish(),
});

const StorageAccountPropertiesCreateParametersInput = z.object({
  "allowedCopyScope": z.string().describe(
    "Restrict copy to and from Storage Accounts within an AAD tenant or with Private Links to the same VNet. Known values: PrivateLink, AAD, All.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Allow, disallow, or let Network Security Perimeter configuration to evaluate public network access to Storage Account. Value is optional but if passed in, must be 'Enabled', 'Disabled' or 'SecuredByPerimeter'. Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "sasPolicy": SasPolicyInput.describe(
    "SasPolicy assigned to the storage account.",
  ).nullish(),
  "keyPolicy": KeyPolicyInput.describe(
    "KeyPolicy assigned to the storage account.",
  ).nullish(),
  "customDomain": CustomDomainInput.describe(
    "User domain assigned to the storage account. Name is the CNAME source. Only one custom domain is supported per storage account at this time. To clear the existing custom domain, use an empty string for the custom domain name property.",
  ).nullish(),
  "encryption": EncryptionInput.describe(
    "Encryption settings to be used for server-side encryption for the storage account.",
  ).nullish(),
  "networkAcls": NetworkRuleSetInput.describe("Network rule set").nullish(),
  "accessTier": z.enum(["Hot", "Cool", "Premium", "Cold", "Smart"]).describe(
    "Required for storage accounts where kind = BlobStorage. The access tier is used for billing. The 'Premium' access tier is the default value for premium block blobs storage account type and it cannot be changed for the premium block blobs storage account type.",
  ).nullish(),
  "turboTier": TurboTierInput.describe(
    "Configures Turbo Tier for the storage account.",
  ).nullish(),
  "azureFilesIdentityBasedAuthentication":
    AzureFilesIdentityBasedAuthenticationInput.describe(
      "Provides the identity based authentication settings for Azure Files.",
    ).nullish(),
  "supportsHttpsTrafficOnly": z.boolean().describe(
    "Allows https traffic only to storage service if sets to true. The default value is true since API version 2019-04-01.",
  ).nullish(),
  "isSftpEnabled": z.boolean().describe(
    "Enables Secure File Transfer Protocol, if set to true",
  ).nullish(),
  "isLocalUserEnabled": z.boolean().describe(
    "Enables local users feature, if set to true",
  ).nullish(),
  "enableExtendedGroups": z.boolean().describe(
    "Enables extended group support with local users feature, if set to true",
  ).nullish(),
  "isHnsEnabled": z.boolean().describe(
    "Account HierarchicalNamespace enabled if sets to true.",
  ).nullish(),
  "largeFileSharesState": z.string().describe(
    "Allow large file shares if sets to Enabled. It cannot be disabled once it is enabled. Known values: Disabled, Enabled.",
  ).nullish(),
  "routingPreference": RoutingPreferenceInput.describe(
    "Maintains information about the network routing choice opted by the user for data transfer",
  ).nullish(),
  "dualStackEndpointPreference": DualStackEndpointPreferenceInput.describe(
    "Maintains information about the Internet protocol opted by the user.",
  ).nullish(),
  "allowBlobPublicAccess": z.boolean().describe(
    "Allow or disallow public access to all blobs or containers in the storage account. The default interpretation is false for this property.",
  ).nullish(),
  "minimumTlsVersion": z.string().describe(
    "Set the minimum TLS version to be permitted on requests to storage. The default interpretation is TLS 1.0 for this property. Minimum TLS version 1.3 version is not supported. Known values: TLS1_0, TLS1_1, TLS1_2, TLS1_3.",
  ).nullish(),
  "allowSharedKeyAccess": z.boolean().describe(
    "Indicates whether the storage account permits requests to be authorized with the account access key via Shared Key. If false, then all requests, including shared access signatures, must be authorized with Azure Active Directory (Azure AD). The default value is null, which is equivalent to true.",
  ).nullish(),
  "isNfsV3Enabled": z.boolean().describe(
    "NFS 3.0 protocol support enabled if set to true.",
  ).nullish(),
  "allowCrossTenantReplication": z.boolean().describe(
    "Allow or disallow cross AAD tenant object replication. Set this property to true for new or existing accounts only if object replication policies will involve storage accounts in different AAD tenants. The default interpretation is false for new accounts to follow best security practices by default.",
  ).nullish(),
  "defaultToOAuthAuthentication": z.boolean().describe(
    "A boolean flag which indicates whether the default authentication is OAuth or not. The default interpretation is false for this property.",
  ).nullish(),
  "immutableStorageWithVersioning": ImmutableStorageAccountInput.describe(
    "The property is immutable and can only be set to true at the account creation time. When set to true, it enables object level immutability for all the new containers in the account by default.",
  ).nullish(),
  "dnsEndpointType": z.string().describe(
    "Allows you to specify the type of endpoint. Set this to AzureDNSZone to create a large number of accounts in a single subscription, which creates accounts in an Azure DNS Zone and the endpoint URL will have an alphanumeric DNS Zone identifier. Known values: Standard, AzureDnsZone.",
  ).nullish(),
  "geoPriorityReplicationStatus": GeoPriorityReplicationStatusInput.describe(
    "Status indicating whether Geo Priority Replication is enabled for the account.",
  ).nullish(),
  "allowSharedKeyAccessForServices":
    StorageAccountSharedKeyAccessPropertiesInput.describe(
      "Indicate shared key access properties at service level",
    ).nullish(),
  "dataCollaborationPolicyProperties":
    StorageDataCollaborationPolicyPropertiesInput.describe(
      "Data Collaboration policy for the storage account.",
    ).nullish(),
  "allowCrossTenantDelegationSas": z.boolean().describe(
    "Allow or disallow cross AAD tenant user delegation SAS (shared access signature). The default interpretation is false for this property.",
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const PlacementCreate: z.ZodType = z.object({
  "zonePlacementPolicy": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const SasPolicyCreate: z.ZodType = z.object({
  "sasExpirationPeriod": z.string().nullish(),
  "expirationAction": z.string().nullish(),
  "requireUserBoundUserDelegationSas": z.boolean().nullish(),
  "requireUserBoundUserDelegationSasAction": z.string().nullish(),
});

const KeyPolicyCreate: z.ZodType = z.object({
  "keyExpirationPeriodInDays": z.number().int().nullish(),
});

const CustomDomainCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "useSubDomainName": z.boolean().nullish(),
});

const EncryptionServiceCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "keyType": z.string().nullish(),
});

const EncryptionServicesCreate: z.ZodType = z.object({
  "blob": EncryptionServiceCreate.nullish(),
  "file": EncryptionServiceCreate.nullish(),
  "table": EncryptionServiceCreate.nullish(),
  "queue": EncryptionServiceCreate.nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyname": z.string().nullish(),
  "keyversion": z.string().nullish(),
  "keyvaulturi": z.string().nullish(),
});

const EncryptionIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
  "federatedIdentityClientId": z.string().nullish(),
});

const EncryptionCreate: z.ZodType = z.object({
  "services": EncryptionServicesCreate.nullish(),
  "keySource": z.string().nullish(),
  "requireInfrastructureEncryption": z.boolean().nullish(),
  "keyvaultproperties": KeyVaultPropertiesCreate.nullish(),
  "identity": EncryptionIdentityCreate.nullish(),
});

const ResourceAccessRuleCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const VirtualNetworkRuleCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "action": z.literal("Allow").nullish(),
  "state": z.string().nullish(),
});

const IPRuleCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "action": z.literal("Allow").nullish(),
});

const NetworkRuleSetCreate: z.ZodType = z.object({
  "bypass": z.string().nullish(),
  "resourceAccessRules": z.array(ResourceAccessRuleCreate).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleCreate).nullish(),
  "ipRules": z.array(IPRuleCreate).nullish(),
  "ipv6Rules": z.array(IPRuleCreate).nullish(),
  "defaultAction": z.string().nullish(),
});

const TurboTierCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "targetPercent": z.number().int().nullish(),
});

const ActiveDirectoryPropertiesCreate: z.ZodType = z.object({
  "domainName": z.string().nullish(),
  "netBiosDomainName": z.string().nullish(),
  "forestName": z.string().nullish(),
  "domainGuid": z.string().nullish(),
  "domainSid": z.string().nullish(),
  "azureStorageSid": z.string().nullish(),
  "samAccountName": z.string().nullish(),
  "accountType": z.string().nullish(),
});

const SmbOAuthSettingsCreate: z.ZodType = z.object({
  "isSmbOAuthEnabled": z.boolean().nullish(),
});

const AzureFilesIdentityBasedAuthenticationCreate: z.ZodType = z.object({
  "directoryServiceOptions": z.string().nullish(),
  "activeDirectoryProperties": ActiveDirectoryPropertiesCreate.nullish(),
  "defaultSharePermission": z.string().nullish(),
  "smbOAuthSettings": SmbOAuthSettingsCreate.nullish(),
});

const RoutingPreferenceCreate: z.ZodType = z.object({
  "routingChoice": z.string().nullish(),
  "publishMicrosoftEndpoints": z.boolean().nullish(),
  "publishInternetEndpoints": z.boolean().nullish(),
});

const DualStackEndpointPreferenceCreate: z.ZodType = z.object({
  "publishIpv6Endpoint": z.boolean().nullish(),
});

const AccountImmutabilityPolicyPropertiesCreate: z.ZodType = z.object({
  "immutabilityPeriodSinceCreationInDays": z.number().int().nullish(),
  "state": z.string().nullish(),
  "allowProtectedAppendWrites": z.boolean().nullish(),
});

const ImmutableStorageAccountCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "immutabilityPolicy": AccountImmutabilityPolicyPropertiesCreate.nullish(),
});

const GeoPriorityReplicationStatusCreate: z.ZodType = z.object({
  "isBlobEnabled": z.boolean().nullish(),
});

const ServiceSharedKeyAccessPropertiesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const StorageAccountSharedKeyAccessPropertiesCreate: z.ZodType = z.object({
  "blob": ServiceSharedKeyAccessPropertiesCreate.nullish(),
  "file": ServiceSharedKeyAccessPropertiesCreate.nullish(),
  "table": ServiceSharedKeyAccessPropertiesCreate.nullish(),
  "queue": ServiceSharedKeyAccessPropertiesCreate.nullish(),
});

const StorageDataCollaborationPolicyPropertiesCreate: z.ZodType = z.object({
  "allowStorageConnectors": z.boolean().nullish(),
  "allowBlobAccessPoints": z.boolean().nullish(),
  "allowStorageDataShares": z.boolean().nullish(),
  "allowCrossTenantDataSharing": z.boolean().nullish(),
});

const StorageAccountPropertiesCreateParametersCreate: z.ZodType = z.object({
  "allowedCopyScope": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "sasPolicy": SasPolicyCreate.nullish(),
  "keyPolicy": KeyPolicyCreate.nullish(),
  "customDomain": CustomDomainCreate.nullish(),
  "encryption": EncryptionCreate.nullish(),
  "networkAcls": NetworkRuleSetCreate.nullish(),
  "accessTier": z.string().nullish(),
  "turboTier": TurboTierCreate.nullish(),
  "azureFilesIdentityBasedAuthentication":
    AzureFilesIdentityBasedAuthenticationCreate.nullish(),
  "supportsHttpsTrafficOnly": z.boolean().nullish(),
  "isSftpEnabled": z.boolean().nullish(),
  "isLocalUserEnabled": z.boolean().nullish(),
  "enableExtendedGroups": z.boolean().nullish(),
  "isHnsEnabled": z.boolean().nullish(),
  "largeFileSharesState": z.string().nullish(),
  "routingPreference": RoutingPreferenceCreate.nullish(),
  "dualStackEndpointPreference": DualStackEndpointPreferenceCreate.nullish(),
  "allowBlobPublicAccess": z.boolean().nullish(),
  "minimumTlsVersion": z.string().nullish(),
  "allowSharedKeyAccess": z.boolean().nullish(),
  "isNfsV3Enabled": z.boolean().nullish(),
  "allowCrossTenantReplication": z.boolean().nullish(),
  "defaultToOAuthAuthentication": z.boolean().nullish(),
  "immutableStorageWithVersioning": ImmutableStorageAccountCreate.nullish(),
  "dnsEndpointType": z.string().nullish(),
  "geoPriorityReplicationStatus": GeoPriorityReplicationStatusCreate.nullish(),
  "allowSharedKeyAccessForServices":
    StorageAccountSharedKeyAccessPropertiesCreate.nullish(),
  "dataCollaborationPolicyProperties":
    StorageDataCollaborationPolicyPropertiesCreate.nullish(),
  "allowCrossTenantDelegationSas": z.boolean().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const CustomDomainUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "useSubDomainName": z.boolean().nullish(),
});

const EncryptionServiceUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const EncryptionServicesUpdate: z.ZodType = z.object({
  "blob": EncryptionServiceUpdate.nullish(),
  "file": EncryptionServiceUpdate.nullish(),
  "table": EncryptionServiceUpdate.nullish(),
  "queue": EncryptionServiceUpdate.nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyname": z.string().nullish(),
  "keyversion": z.string().nullish(),
  "keyvaulturi": z.string().nullish(),
});

const EncryptionIdentityUpdate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
  "federatedIdentityClientId": z.string().nullish(),
});

const EncryptionUpdate: z.ZodType = z.object({
  "services": EncryptionServicesUpdate.nullish(),
  "keySource": z.string().nullish(),
  "requireInfrastructureEncryption": z.boolean().nullish(),
  "keyvaultproperties": KeyVaultPropertiesUpdate.nullish(),
  "identity": EncryptionIdentityUpdate.nullish(),
});

const SasPolicyUpdate: z.ZodType = z.object({
  "sasExpirationPeriod": z.string().nullish(),
  "expirationAction": z.string().nullish(),
  "requireUserBoundUserDelegationSas": z.boolean().nullish(),
  "requireUserBoundUserDelegationSasAction": z.string().nullish(),
});

const KeyPolicyUpdate: z.ZodType = z.object({
  "keyExpirationPeriodInDays": z.number().int().nullish(),
});

const TurboTierUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "targetPercent": z.number().int().nullish(),
});

const ActiveDirectoryPropertiesUpdate: z.ZodType = z.object({
  "domainName": z.string().nullish(),
  "netBiosDomainName": z.string().nullish(),
  "forestName": z.string().nullish(),
  "domainGuid": z.string().nullish(),
  "domainSid": z.string().nullish(),
  "azureStorageSid": z.string().nullish(),
  "samAccountName": z.string().nullish(),
  "accountType": z.string().nullish(),
});

const SmbOAuthSettingsUpdate: z.ZodType = z.object({
  "isSmbOAuthEnabled": z.boolean().nullish(),
});

const AzureFilesIdentityBasedAuthenticationUpdate: z.ZodType = z.object({
  "directoryServiceOptions": z.string().nullish(),
  "activeDirectoryProperties": ActiveDirectoryPropertiesUpdate.nullish(),
  "defaultSharePermission": z.string().nullish(),
  "smbOAuthSettings": SmbOAuthSettingsUpdate.nullish(),
});

const ResourceAccessRuleUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const VirtualNetworkRuleUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "action": z.literal("Allow").nullish(),
  "state": z.string().nullish(),
});

const IPRuleUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "action": z.literal("Allow").nullish(),
});

const NetworkRuleSetUpdate: z.ZodType = z.object({
  "bypass": z.string().nullish(),
  "resourceAccessRules": z.array(ResourceAccessRuleUpdate).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleUpdate).nullish(),
  "ipRules": z.array(IPRuleUpdate).nullish(),
  "ipv6Rules": z.array(IPRuleUpdate).nullish(),
  "defaultAction": z.string().nullish(),
});

const RoutingPreferenceUpdate: z.ZodType = z.object({
  "routingChoice": z.string().nullish(),
  "publishMicrosoftEndpoints": z.boolean().nullish(),
  "publishInternetEndpoints": z.boolean().nullish(),
});

const DualStackEndpointPreferenceUpdate: z.ZodType = z.object({
  "publishIpv6Endpoint": z.boolean().nullish(),
});

const AccountImmutabilityPolicyPropertiesUpdate: z.ZodType = z.object({
  "immutabilityPeriodSinceCreationInDays": z.number().int().nullish(),
  "state": z.string().nullish(),
  "allowProtectedAppendWrites": z.boolean().nullish(),
});

const ImmutableStorageAccountUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "immutabilityPolicy": AccountImmutabilityPolicyPropertiesUpdate.nullish(),
});

const GeoPriorityReplicationStatusUpdate: z.ZodType = z.object({
  "isBlobEnabled": z.boolean().nullish(),
});

const ServiceSharedKeyAccessPropertiesUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const StorageAccountSharedKeyAccessPropertiesUpdate: z.ZodType = z.object({
  "blob": ServiceSharedKeyAccessPropertiesUpdate.nullish(),
  "file": ServiceSharedKeyAccessPropertiesUpdate.nullish(),
  "table": ServiceSharedKeyAccessPropertiesUpdate.nullish(),
  "queue": ServiceSharedKeyAccessPropertiesUpdate.nullish(),
});

const StorageDataCollaborationPolicyPropertiesUpdate: z.ZodType = z.object({
  "allowStorageConnectors": z.boolean().nullish(),
  "allowBlobAccessPoints": z.boolean().nullish(),
  "allowStorageDataShares": z.boolean().nullish(),
  "allowCrossTenantDataSharing": z.boolean().nullish(),
});

const StorageAccountPropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "customDomain": CustomDomainUpdate.nullish(),
  "encryption": EncryptionUpdate.nullish(),
  "sasPolicy": SasPolicyUpdate.nullish(),
  "keyPolicy": KeyPolicyUpdate.nullish(),
  "accessTier": z.string().nullish(),
  "turboTier": TurboTierUpdate.nullish(),
  "azureFilesIdentityBasedAuthentication":
    AzureFilesIdentityBasedAuthenticationUpdate.nullish(),
  "supportsHttpsTrafficOnly": z.boolean().nullish(),
  "isSftpEnabled": z.boolean().nullish(),
  "isLocalUserEnabled": z.boolean().nullish(),
  "enableExtendedGroups": z.boolean().nullish(),
  "networkAcls": NetworkRuleSetUpdate.nullish(),
  "largeFileSharesState": z.string().nullish(),
  "routingPreference": RoutingPreferenceUpdate.nullish(),
  "dualStackEndpointPreference": DualStackEndpointPreferenceUpdate.nullish(),
  "allowBlobPublicAccess": z.boolean().nullish(),
  "minimumTlsVersion": z.string().nullish(),
  "allowSharedKeyAccess": z.boolean().nullish(),
  "allowCrossTenantReplication": z.boolean().nullish(),
  "defaultToOAuthAuthentication": z.boolean().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "immutableStorageWithVersioning": ImmutableStorageAccountUpdate.nullish(),
  "allowedCopyScope": z.string().nullish(),
  "dnsEndpointType": z.string().nullish(),
  "geoPriorityReplicationStatus": GeoPriorityReplicationStatusUpdate.nullish(),
  "allowSharedKeyAccessForServices":
    StorageAccountSharedKeyAccessPropertiesUpdate.nullish(),
  "dataCollaborationPolicyProperties":
    StorageDataCollaborationPolicyPropertiesUpdate.nullish(),
  "allowCrossTenantDelegationSas": z.boolean().nullish(),
});

const PlacementUpdate: z.ZodType = z.object({
  "zonePlacementPolicy": z.string().nullish(),
});

const StorageAccountMigrationPropertiesInput = z.object({
  "targetSkuName": z.string().describe(
    "Target sku name for the account Known values: Standard_LRS, Standard_GRS, Standard_RAGRS, Standard_ZRS, Premium_LRS, Premium_ZRS, Standard_GZRS, Standard_RAGZRS, StandardV2_LRS, StandardV2_GRS, StandardV2_ZRS, StandardV2_GZRS, PremiumV2_LRS, PremiumV2_ZRS.",
  ),
});

const BlobRestoreRangeInput = z.object({
  "startRange": z.string().describe(
    "Blob start range. This is inclusive. Empty means account start.",
  ),
  "endRange": z.string().describe(
    "Blob end range. This is exclusive. Empty means account end.",
  ),
});

const BlobAccessPointSourcePropertiesInput = z.looseObject({
  "sourceType": z.string().describe(
    "The source type. This value determines the remaining shape of the source object. Known values: NetAppOntap, AzureNetAppFiles, DellOneFs, Qumulo, Commvault, Nasuni, S3Compatible.",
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

const StorageAccountMicrosoftEndpoints = z.looseObject({
  "blob": z.string().describe("Gets the blob endpoint.").nullish(),
  "queue": z.string().describe("Gets the queue endpoint.").nullish(),
  "table": z.string().describe("Gets the table endpoint.").nullish(),
  "file": z.string().describe("Gets the file endpoint.").nullish(),
  "web": z.string().describe("Gets the web endpoint.").nullish(),
  "dfs": z.string().describe("Gets the dfs endpoint.").nullish(),
});

const StorageAccountInternetEndpoints = z.looseObject({
  "blob": z.string().describe("Gets the blob endpoint.").nullish(),
  "file": z.string().describe("Gets the file endpoint.").nullish(),
  "web": z.string().describe("Gets the web endpoint.").nullish(),
  "dfs": z.string().describe("Gets the dfs endpoint.").nullish(),
});

const StorageAccountIpv6Endpoints = z.looseObject({
  "blob": z.string().describe("Gets the blob endpoint.").nullish(),
  "queue": z.string().describe("Gets the queue endpoint.").nullish(),
  "table": z.string().describe("Gets the table endpoint.").nullish(),
  "file": z.string().describe("Gets the file endpoint.").nullish(),
  "web": z.string().describe("Gets the web endpoint.").nullish(),
  "dfs": z.string().describe("Gets the dfs endpoint.").nullish(),
  "microsoftEndpoints": StorageAccountMicrosoftEndpoints.describe(
    "Gets the microsoft routing storage endpoints.",
  ).nullish(),
  "internetEndpoints": StorageAccountInternetEndpoints.describe(
    "Gets the internet routing storage endpoints",
  ).nullish(),
});

const Endpoints = z.looseObject({
  "blob": z.string().describe("Gets the blob endpoint.").nullish(),
  "queue": z.string().describe("Gets the queue endpoint.").nullish(),
  "table": z.string().describe("Gets the table endpoint.").nullish(),
  "file": z.string().describe("Gets the file endpoint.").nullish(),
  "web": z.string().describe("Gets the web endpoint.").nullish(),
  "dfs": z.string().describe("Gets the dfs endpoint.").nullish(),
  "microsoftEndpoints": StorageAccountMicrosoftEndpoints.describe(
    "Gets the microsoft routing storage endpoints.",
  ).nullish(),
  "internetEndpoints": StorageAccountInternetEndpoints.describe(
    "Gets the internet routing storage endpoints",
  ).nullish(),
  "ipv6Endpoints": StorageAccountIpv6Endpoints.describe(
    "Gets the IPv6 storage endpoints.",
  ).nullish(),
});

const CustomDomain = z.looseObject({
  "name": z.string().describe(
    "Gets or sets the custom domain name assigned to the storage account. Name is the CNAME source.",
  ).nullish(),
  "useSubDomainName": z.boolean().describe(
    "Indicates whether indirect CName validation is enabled. Default value is false. This should only be set on updates.",
  ).nullish(),
});

const SasPolicy = z.looseObject({
  "sasExpirationPeriod": z.string().describe(
    "The SAS expiration period, DD.HH:MM:SS.",
  ).nullish(),
  "expirationAction": z.string().describe(
    "The SAS Expiration Action defines the action to be performed when sasPolicy.sasExpirationPeriod is violated. The 'Log' action can be used for audit purposes and the 'Block' action can be used to block and deny the usage of SAS tokens that do not adhere to the sas policy expiration period.",
  ).nullish(),
  "requireUserBoundUserDelegationSas": z.boolean().describe(
    "Indicates whether user delegation SAS (shared access signature) tokens are required to be bound to a specific user. The default interpretation is false for this property.",
  ).nullish(),
  "requireUserBoundUserDelegationSasAction": z.string().describe(
    "The action to perform when a user delegation SAS (shared access signature) token is not bound to a user as required by requireUserBoundUserDelegationSas.",
  ).nullish(),
});

const KeyPolicy = z.looseObject({
  "keyExpirationPeriodInDays": z.number().int().describe(
    "The key expiration period in days.",
  ).nullish(),
});

const KeyCreationTime = z.looseObject({
  "key1": z.string().nullish(),
  "key2": z.string().nullish(),
});

const EncryptionService = z.looseObject({
  "enabled": z.boolean().describe(
    "A boolean indicating whether or not the service encrypts the data as it is stored. Encryption at rest is enabled by default today and cannot be disabled.",
  ).nullish(),
  "lastEnabledTime": z.string().describe(
    "Gets a rough estimate of the date/time when the encryption was last enabled by the user. Data is encrypted at rest by default today and cannot be disabled.",
  ).nullish(),
  "keyType": z.string().describe(
    "Encryption key type to be used for the encryption service. 'Account' key type implies that an account-scoped encryption key will be used. 'Service' key type implies that a default service key is used.",
  ).nullish(),
});

const EncryptionServices = z.looseObject({
  "blob": EncryptionService.describe(
    "The encryption function of the blob storage service.",
  ).nullish(),
  "file": EncryptionService.describe(
    "The encryption function of the file storage service.",
  ).nullish(),
  "table": EncryptionService.describe(
    "The encryption function of the table storage service.",
  ).nullish(),
  "queue": EncryptionService.describe(
    "The encryption function of the queue storage service.",
  ).nullish(),
});

const KeyVaultProperties = z.looseObject({
  "keyname": z.string().describe("The name of KeyVault key.").nullish(),
  "keyversion": z.string().describe("The version of KeyVault key.").nullish(),
  "keyvaulturi": z.string().describe("The Uri of KeyVault.").nullish(),
  "currentVersionedKeyIdentifier": z.string().describe(
    "The object identifier of the current versioned Key Vault Key in use.",
  ).nullish(),
  "lastKeyRotationTimestamp": z.string().describe(
    "Timestamp of last rotation of the Key Vault Key.",
  ).nullish(),
  "currentVersionedKeyExpirationTimestamp": z.string().describe(
    "This is a read only property that represents the expiration time of the current version of the customer managed key used for encryption.",
  ).nullish(),
});

const EncryptionIdentity = z.looseObject({
  "userAssignedIdentity": z.string().describe(
    "Resource identifier of the UserAssigned identity to be associated with server-side encryption on the storage account.",
  ).nullish(),
  "federatedIdentityClientId": z.string().describe(
    "ClientId of the multi-tenant application to be used in conjunction with the user-assigned identity for cross-tenant customer-managed-keys server-side encryption on the storage account.",
  ).nullish(),
});

const Encryption = z.looseObject({
  "services": EncryptionServices.describe(
    "List of services which support encryption.",
  ).nullish(),
  "keySource": z.string().describe(
    "The encryption keySource (provider). Possible values (case-insensitive):  Microsoft.Storage, Microsoft.Keyvault",
  ).nullish(),
  "requireInfrastructureEncryption": z.boolean().describe(
    "A boolean indicating whether or not the service applies a secondary layer of encryption with platform managed keys for data at rest.",
  ).nullish(),
  "keyvaultproperties": KeyVaultProperties.describe(
    "Properties provided by key vault.",
  ).nullish(),
  "identity": EncryptionIdentity.describe(
    "The identity to be used with service-side encryption at rest.",
  ).nullish(),
});

const TurboTier = z.looseObject({
  "status": z.string().describe(
    "Indicates whether Turbo Tier is enabled or disabled.",
  ).nullish(),
  "targetPercent": z.number().int().describe(
    "The target fill percentage used for placement. The valid range is 10 to 100. When status is Enabled and this property is omitted, the default value is 20.",
  ).nullish(),
});

const ActiveDirectoryProperties = z.looseObject({
  "domainName": z.string().describe(
    "Specifies the primary domain that the AD DNS server is authoritative for. This property is required if directoryServiceOptions is set to AD (AD DS authentication). If directoryServiceOptions is set to AADDS (Entra DS authentication), providing this property is optional, as it will be inferred automatically if omitted. If directoryServiceOptions is set to AADKERB (Entra authentication), this property is optional; it is needed to support configuration of directory- and file-level permissions via Windows File Explorer, but is not required for authentication.",
  ).nullish(),
  "netBiosDomainName": z.string().describe(
    "Specifies the NetBIOS domain name. If directoryServiceOptions is set to AD (AD DS authentication), this property is required. Otherwise, it can be omitted.",
  ).nullish(),
  "forestName": z.string().describe(
    "Specifies the Active Directory forest to get. If directoryServiceOptions is set to AD (AD DS authentication), this property is required. Otherwise, it can be omitted.",
  ).nullish(),
  "domainGuid": z.string().describe(
    "Specifies the domain GUID. If directoryServiceOptions is set to AD (AD DS authentication), this property is required. If directoryServiceOptions is set to AADDS (Entra DS authentication), this property can be omitted. If directoryServiceOptions is set to AADKERB (Entra authentication), this property is optional; it is needed to support configuration of directory- and file-level permissions via Windows File Explorer, but is not required for authentication.",
  ).nullish(),
  "domainSid": z.string().describe(
    "Specifies the security identifier (SID) of the AD domain. If directoryServiceOptions is set to AD (AD DS authentication), this property is required. Otherwise, it can be omitted.",
  ).nullish(),
  "azureStorageSid": z.string().describe(
    "Specifies the security identifier (SID) for Azure Storage. If directoryServiceOptions is set to AD (AD DS authentication), this property is required. Otherwise, it can be omitted.",
  ).nullish(),
  "samAccountName": z.string().describe(
    "Specifies the Active Directory SAMAccountName for Azure Storage. If directoryServiceOptions is set to AD (AD DS authentication), this property is optional. If provided, accountType should also be provided. For directoryServiceOptions AADDS (Entra DS authentication) or AADKERB (Entra authentication), this property can be omitted.",
  ).nullish(),
  "accountType": z.string().describe(
    "Specifies the Active Directory account type for Azure Storage. If directoryServiceOptions is set to AD (AD DS authentication), this property is optional. If provided, samAccountName should also be provided. For directoryServiceOptions AADDS (Entra DS authentication) or AADKERB (Entra authentication), this property can be omitted.",
  ).nullish(),
});

const SmbOAuthSettings = z.looseObject({
  "isSmbOAuthEnabled": z.boolean().describe(
    "Specifies if managed identities can access SMB shares using OAuth. The default interpretation is false for this property.",
  ).nullish(),
});

const AzureFilesIdentityBasedAuthentication = z.looseObject({
  "directoryServiceOptions": z.string().describe(
    "Indicates the directory service used. Note that this enum may be extended in the future.",
  ).nullish(),
  "activeDirectoryProperties": ActiveDirectoryProperties.describe(
    "Additional information about the directory service. Required if directoryServiceOptions is AD (AD DS authentication). Optional for directoryServiceOptions AADDS (Entra DS authentication) and AADKERB (Entra authentication).",
  ).nullish(),
  "defaultSharePermission": z.string().describe(
    "Default share permission for users using Kerberos authentication if RBAC role is not assigned.",
  ).nullish(),
  "smbOAuthSettings": SmbOAuthSettings.describe(
    "Required for Managed Identities access using OAuth over SMB.",
  ).nullish(),
});

const ResourceAccessRule = z.looseObject({
  "tenantId": z.string().describe("Tenant Id").nullish(),
  "resourceId": z.string().describe("Resource Id").nullish(),
});

const VirtualNetworkRule = z.looseObject({
  "id": z.string().describe(
    "Resource ID of a subnet, for example: /subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.Network/virtualNetworks/{vnetName}/subnets/{subnetName}.",
  ).nullish(),
  "action": z.literal("Allow").describe("The action of virtual network rule.")
    .nullish(),
  "state": z.string().describe("Gets the state of virtual network rule.")
    .nullish(),
});

const IPRule = z.looseObject({
  "value": z.string().describe("Specifies the IP or IP range in CIDR format.")
    .nullish(),
  "action": z.literal("Allow").describe("The action of IP ACL rule.").nullish(),
});

const NetworkRuleSet = z.looseObject({
  "bypass": z.string().describe(
    'Specifies whether traffic is bypassed for Logging/Metrics/AzureServices. Possible values are any combination of Logging|Metrics|AzureServices (For example, "Logging, Metrics"), or None to bypass none of those traffics.',
  ).nullish(),
  "resourceAccessRules": z.array(ResourceAccessRule).describe(
    "Sets the resource access rules",
  ).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRule).describe(
    "Sets the virtual network rules",
  ).nullish(),
  "ipRules": z.array(IPRule).describe("Sets the IP ACL rules").nullish(),
  "ipv6Rules": z.array(IPRule).describe("Sets the IPv6 ACL rules.").nullish(),
  "defaultAction": z.string().describe(
    "Specifies the default action of allow or deny when no other rules match.",
  ).nullish(),
});

const GeoReplicationStats = z.looseObject({
  "status": z.string().describe(
    "The status of the secondary location. Possible values are: - Live: Indicates that the secondary location is active and operational. - Bootstrap: Indicates initial synchronization from the primary location to the secondary location is in progress.This typically occurs when replication is first enabled. - Unavailable: Indicates that the secondary location is temporarily unavailable.",
  ).nullish(),
  "lastSyncTime": z.string().describe(
    "All primary writes preceding this UTC date/time value are guaranteed to be available for read operations. Primary writes following this point in time may or may not be available for reads. Element may be default value if value of LastSyncTime is not available, this can happen if secondary is offline or we are in bootstrap.",
  ).nullish(),
  "canFailover": z.boolean().describe(
    "A boolean flag which indicates whether or not account failover is supported for the account.",
  ).nullish(),
  "canPlannedFailover": z.boolean().describe(
    "A boolean flag which indicates whether or not planned account failover is supported for the account.",
  ).nullish(),
  "postFailoverRedundancy": z.string().describe(
    "The redundancy type of the account after an account failover is performed.",
  ).nullish(),
  "postPlannedFailoverRedundancy": z.string().describe(
    "The redundancy type of the account after a planned account failover is performed.",
  ).nullish(),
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
  "actionRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The resource of private end point.",
  ).nullish(),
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
  "name": z.string().describe(
    "The name of the private endpoint connection associated with the Azure resource",
  ).nullish(),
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

const RoutingPreference = z.looseObject({
  "routingChoice": z.string().describe(
    "Routing Choice defines the kind of network routing opted by the user.",
  ).nullish(),
  "publishMicrosoftEndpoints": z.boolean().describe(
    "A boolean flag which indicates whether microsoft routing storage endpoints are to be published",
  ).nullish(),
  "publishInternetEndpoints": z.boolean().describe(
    "A boolean flag which indicates whether internet routing storage endpoints are to be published",
  ).nullish(),
});

const DualStackEndpointPreference = z.looseObject({
  "publishIpv6Endpoint": z.boolean().describe(
    "A boolean flag which indicates whether IPv6 storage endpoints are to be published.",
  ).nullish(),
});

const BlobRestoreRange = z.looseObject({
  "startRange": z.string().describe(
    "Blob start range. This is inclusive. Empty means account start.",
  ).nullish(),
  "endRange": z.string().describe(
    "Blob end range. This is exclusive. Empty means account end.",
  ).nullish(),
});

const BlobRestoreParameters = z.looseObject({
  "timeToRestore": z.string().describe("Restore blob to the specified time.")
    .nullish(),
  "blobRanges": z.array(BlobRestoreRange).describe("Blob ranges to restore.")
    .nullish(),
});

const BlobRestoreStatus = z.looseObject({
  "status": z.string().describe(
    "The status of blob restore progress. Possible values are: - InProgress: Indicates that blob restore is ongoing. - Complete: Indicates that blob restore has been completed successfully. - Failed: Indicates that blob restore is failed.",
  ).nullish(),
  "failureReason": z.string().describe(
    "Failure reason when blob restore is failed.",
  ).nullish(),
  "restoreId": z.string().describe("Id for tracking blob restore request.")
    .nullish(),
  "parameters": BlobRestoreParameters.describe(
    "Blob restore request parameters.",
  ).nullish(),
});

const AccountImmutabilityPolicyProperties = z.looseObject({
  "immutabilityPeriodSinceCreationInDays": z.number().int().describe(
    "The immutability period for the blobs in the container since the policy creation, in days.",
  ).nullish(),
  "state": z.string().describe(
    "The ImmutabilityPolicy state defines the mode of the policy. Disabled state disables the policy, Unlocked state allows increase and decrease of immutability retention time and also allows toggling allowProtectedAppendWrites property, Locked state only allows the increase of the immutability retention time. A policy can only be created in a Disabled or Unlocked state and can be toggled between the two states. Only a policy in an Unlocked state can transition to a Locked state which cannot be reverted.",
  ).nullish(),
  "allowProtectedAppendWrites": z.boolean().describe(
    "This property can only be changed for disabled and unlocked time-based retention policies. When enabled, new blocks can be written to an append blob while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted.",
  ).nullish(),
});

const ImmutableStorageAccount = z.looseObject({
  "enabled": z.boolean().describe(
    "A boolean flag which enables account-level immutability. All the containers under such an account have object-level immutability enabled by default.",
  ).nullish(),
  "immutabilityPolicy": AccountImmutabilityPolicyProperties.describe(
    "Specifies the default account-level immutability policy which is inherited and applied to objects that do not possess an explicit immutability policy at the object level. The object-level immutability policy has higher precedence than the container-level immutability policy, which has a higher precedence than the account-level immutability policy.",
  ).nullish(),
});

const StorageAccountSkuConversionStatus = z.looseObject({
  "skuConversionStatus": z.string().describe(
    "This property indicates the current sku conversion status.",
  ).nullish(),
  "targetSkuName": z.string().describe(
    "This property represents the target sku name to which the account sku is being converted asynchronously.",
  ).nullish(),
  "startTime": z.string().describe(
    "This property represents the sku conversion start time.",
  ).nullish(),
  "endTime": z.string().describe(
    "This property represents the sku conversion end time.",
  ).nullish(),
});

const GeoPriorityReplicationStatus = z.looseObject({
  "isBlobEnabled": z.boolean().describe(
    "Indicates whether Blob Geo Priority Replication is enabled for the storage account.",
  ).nullish(),
});

const ServiceSharedKeyAccessProperties = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether shared key access is enabled for the service.",
  ).nullish(),
});

const StorageAccountSharedKeyAccessProperties = z.looseObject({
  "blob": ServiceSharedKeyAccessProperties.describe(
    "Shared key access settings for Blob service.",
  ).nullish(),
  "file": ServiceSharedKeyAccessProperties.describe(
    "Shared key access settings for File service.",
  ).nullish(),
  "table": ServiceSharedKeyAccessProperties.describe(
    "Shared key access settings for Table service.",
  ).nullish(),
  "queue": ServiceSharedKeyAccessProperties.describe(
    "Shared key access settings for Queue service.",
  ).nullish(),
});

const StorageDataCollaborationPolicyProperties = z.looseObject({
  "allowStorageConnectors": z.boolean().describe(
    "Indicates whether storage connectors are allowed to created or managed on the storage account.",
  ).nullish(),
  "allowBlobAccessPoints": z.boolean().describe(
    "Indicates whether Blob Access Point configurations are allowed to be created or managed on the storage account.",
  ).nullish(),
  "allowStorageDataShares": z.boolean().describe(
    "Indicates whether data shares are allowed to be created or managed on the storage account.",
  ).nullish(),
  "allowCrossTenantDataSharing": z.boolean().describe(
    "Indicates whether cross-entra tenant data sharing is allowed on the storage account.",
  ).nullish(),
});

const StorageAccountProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Gets the status of the storage account at the time the operation was called.",
  ).nullish(),
  "primaryEndpoints": Endpoints.describe(
    "Gets the URLs that are used to perform a retrieval of a public blob, queue, or table object. Note that Standard_ZRS and Premium_LRS accounts only return the blob endpoint.",
  ).nullish(),
  "primaryLocation": z.string().describe(
    "Gets the location of the primary data center for the storage account.",
  ).nullish(),
  "statusOfPrimary": z.string().describe(
    "Gets the status indicating whether the primary location of the storage account is available or unavailable.",
  ).nullish(),
  "lastGeoFailoverTime": z.string().describe(
    "Gets the timestamp of the most recent instance of a failover to the secondary location. Only the most recent timestamp is retained. This element is not returned if there has never been a failover instance. Only available if the accountType is Standard_GRS or Standard_RAGRS.",
  ).nullish(),
  "secondaryLocation": z.string().describe(
    "Gets the location of the geo-replicated secondary for the storage account. Only available if the accountType is Standard_GRS or Standard_RAGRS.",
  ).nullish(),
  "statusOfSecondary": z.string().describe(
    "Gets the status indicating whether the secondary location of the storage account is available or unavailable. Only available if the SKU name is Standard_GRS or Standard_RAGRS.",
  ).nullish(),
  "creationTime": z.string().describe(
    "Gets the creation date and time of the storage account in UTC.",
  ).nullish(),
  "customDomain": CustomDomain.describe(
    "Gets the custom domain the user assigned to this storage account.",
  ).nullish(),
  "sasPolicy": SasPolicy.describe("SasPolicy assigned to the storage account.")
    .nullish(),
  "keyPolicy": KeyPolicy.describe("KeyPolicy assigned to the storage account.")
    .nullish(),
  "keyCreationTime": KeyCreationTime.describe(
    "Storage account keys creation time.",
  ).nullish(),
  "secondaryEndpoints": Endpoints.describe(
    "Gets the URLs that are used to perform a retrieval of a public blob, queue, or table object from the secondary location of the storage account. Only available if the SKU name is Standard_RAGRS.",
  ).nullish(),
  "encryption": Encryption.describe(
    "Encryption settings to be used for server-side encryption for the storage account.",
  ).nullish(),
  "accessTier": z.string().describe(
    "Required for storage accounts where kind = BlobStorage. The access tier is used for billing. The 'Premium' access tier is the default value for premium block blobs storage account type and it cannot be changed for the premium block blobs storage account type.",
  ).nullish(),
  "turboTier": TurboTier.describe(
    "Configures Turbo Tier for the storage account.",
  ).nullish(),
  "azureFilesIdentityBasedAuthentication": AzureFilesIdentityBasedAuthentication
    .describe(
      "Provides the identity based authentication settings for Azure Files.",
    ).nullish(),
  "supportsHttpsTrafficOnly": z.boolean().describe(
    "Allows https traffic only to storage service if sets to true.",
  ).nullish(),
  "networkAcls": NetworkRuleSet.describe("Network rule set").nullish(),
  "isSftpEnabled": z.boolean().describe(
    "Enables Secure File Transfer Protocol, if set to true",
  ).nullish(),
  "isLocalUserEnabled": z.boolean().describe(
    "Enables local users feature, if set to true",
  ).nullish(),
  "enableExtendedGroups": z.boolean().describe(
    "Enables extended group support with local users feature, if set to true",
  ).nullish(),
  "isHnsEnabled": z.boolean().describe(
    "Account HierarchicalNamespace enabled if sets to true.",
  ).nullish(),
  "geoReplicationStats": GeoReplicationStats.describe("Geo Replication Stats")
    .nullish(),
  "failoverInProgress": z.boolean().describe(
    "If the failover is in progress, the value will be true, otherwise, it will be null.",
  ).nullish(),
  "largeFileSharesState": z.string().describe(
    "Allow large file shares if sets to Enabled. It cannot be disabled once it is enabled.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connection associated with the specified storage account",
  ).nullish(),
  "routingPreference": RoutingPreference.describe(
    "Maintains information about the network routing choice opted by the user for data transfer",
  ).nullish(),
  "dualStackEndpointPreference": DualStackEndpointPreference.describe(
    "Maintains information about the Internet protocol opted by the user.",
  ).nullish(),
  "blobRestoreStatus": BlobRestoreStatus.describe("Blob restore status")
    .nullish(),
  "allowBlobPublicAccess": z.boolean().describe(
    "Allow or disallow public access to all blobs or containers in the storage account. The default interpretation is false for this property.",
  ).nullish(),
  "minimumTlsVersion": z.string().describe(
    "Set the minimum TLS version to be permitted on requests to storage. The default interpretation is TLS 1.0 for this property. Minimum TLS version 1.3 version is not supported.",
  ).nullish(),
  "allowSharedKeyAccess": z.boolean().describe(
    "Indicates whether the storage account permits requests to be authorized with the account access key via Shared Key. If false, then all requests, including shared access signatures, must be authorized with Azure Active Directory (Azure AD). The default value is null, which is equivalent to true.",
  ).nullish(),
  "isNfsV3Enabled": z.boolean().describe(
    "NFS 3.0 protocol support enabled if set to true.",
  ).nullish(),
  "allowCrossTenantReplication": z.boolean().describe(
    "Allow or disallow cross AAD tenant object replication. Set this property to true for new or existing accounts only if object replication policies will involve storage accounts in different AAD tenants. The default interpretation is false for new accounts to follow best security practices by default.",
  ).nullish(),
  "defaultToOAuthAuthentication": z.boolean().describe(
    "A boolean flag which indicates whether the default authentication is OAuth or not. The default interpretation is false for this property.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Allow, disallow, or let Network Security Perimeter configuration to evaluate public network access to Storage Account.",
  ).nullish(),
  "immutableStorageWithVersioning": ImmutableStorageAccount.describe(
    "The property is immutable and can only be set to true at the account creation time. When set to true, it enables object level immutability for all the containers in the account by default.",
  ).nullish(),
  "allowedCopyScope": z.string().describe(
    "Restrict copy to and from Storage Accounts within an AAD tenant or with Private Links to the same VNet.",
  ).nullish(),
  "storageAccountSkuConversionStatus": StorageAccountSkuConversionStatus
    .describe(
      "This property is readOnly and is set by server during asynchronous storage account sku conversion operations.",
    ).nullish(),
  "dnsEndpointType": z.string().describe(
    "Allows you to specify the type of endpoint. Set this to AzureDNSZone to create a large number of accounts in a single subscription, which creates accounts in an Azure DNS Zone and the endpoint URL will have an alphanumeric DNS Zone identifier.",
  ).nullish(),
  "isSkuConversionBlocked": z.boolean().describe(
    "This property will be set to true or false on an event of ongoing migration. Default value is null.",
  ).nullish(),
  "accountMigrationInProgress": z.boolean().describe(
    "If customer initiated account migration is in progress, the value will be true else it will be null.",
  ).nullish(),
  "geoPriorityReplicationStatus": GeoPriorityReplicationStatus.describe(
    "Status indicating whether Geo Priority Replication is enabled for the account.",
  ).nullish(),
  "allowSharedKeyAccessForServices": StorageAccountSharedKeyAccessProperties
    .describe("Indicate shared key access properties at service level")
    .nullish(),
  "dataCollaborationPolicyProperties": StorageDataCollaborationPolicyProperties
    .describe("Data Collaboration policy for the storage account.").nullish(),
  "allowCrossTenantDelegationSas": z.boolean().describe(
    "Allow or disallow cross AAD tenant user delegation SAS (shared access signature). The default interpretation is false for this property.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The SKU name. Required for account creation; optional for update. Note that in older versions, SKU name was called accountType.",
  ).nullish(),
  "tier": z.string().describe("The SKU tier. This is based on the SKU name.")
    .nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe("The principal ID of the identity.")
    .nullish(),
  "clientId": z.string().describe("The client ID of the identity.").nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "Gets or sets a list of key value pairs that describe the set of User Assigned identities that will be used with this storage account. The key is the ARM resource identifier of the identity. Only 1 User Assigned identity is permitted here.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const Placement = z.looseObject({
  "zonePlacementPolicy": z.string().describe(
    "The availability zone pinning policy for the storage account.",
  ).nullish(),
});

const StorageAccount = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the storage account within the specified resource group. Storage account names must be between 3 and 24 characters in length and use numbers and lower-case letters only.",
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
  "properties": StorageAccountProperties.describe(
    "Properties of the storage account.",
  ).nullish(),
  "sku": Sku.describe("Gets the SKU.").nullish(),
  "kind": z.string().describe("Gets the Kind.").nullish(),
  "identity": Identity.describe("The identity of the resource.").nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "placement": Placement.describe(
    "Optional. Gets or sets the zonal placement details for the storage account.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "sku": SkuCreate.nullish(),
  "kind": z.string().nullish(),
  "location": z.string().nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "placement": PlacementCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityCreate.nullish(),
  "properties": StorageAccountPropertiesCreateParametersCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityUpdate.nullish(),
  "properties": StorageAccountPropertiesUpdateParametersUpdate.nullish(),
  "kind": z.string().nullish(),
  "zones": z.array(z.string()).nullish(),
  "placement": PlacementUpdate.nullish(),
});

const REQUIRED: string[] = ["sku", "kind", "location"];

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
    "Name of the storage-account (path parameter accountName).",
  ).optional(),
  "sku": SkuInput.describe("Required. Gets or sets the SKU name.").nullish(),
  "kind": z.string().describe(
    "Required. Indicates the type of storage account. Known values: Storage, StorageV2, BlobStorage, FileStorage, BlockBlobStorage.",
  ).nullish(),
  "location": z.string().describe(
    "Required. Gets or sets the location of the resource. This will be one of the supported and registered Azure Geo Regions (e.g. West US, East US, Southeast Asia, etc.). The geo region of a resource cannot be changed once it is created, but if an identical geo region is specified on update, the request will succeed.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Optional. Set the extended location of the resource. If not set, the storage account will be created in Azure main region. Otherwise it will be created in the specified extended location",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "Optional. Gets or sets the pinned logical availability zone for the storage account.",
  ).nullish(),
  "placement": PlacementInput.describe(
    "Optional. Gets or sets the zonal placement details for the storage account.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets a list of key value pairs that describe the resource. These tags can be used for viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key with a length no greater than 128 characters and a value with a length no greater than 256 characters.",
  ).nullish(),
  "identity": IdentityInput.describe("The identity of the resource.").nullish(),
  "properties": z.object({
    "allowedCopyScope": z.string().describe(
      "Restrict copy to and from Storage Accounts within an AAD tenant or with Private Links to the same VNet. Known values: PrivateLink, AAD, All.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Allow, disallow, or let Network Security Perimeter configuration to evaluate public network access to Storage Account. Value is optional but if passed in, must be 'Enabled', 'Disabled' or 'SecuredByPerimeter'. Known values: Enabled, Disabled, SecuredByPerimeter.",
    ).nullish(),
    "sasPolicy": SasPolicyInput.describe(
      "SasPolicy assigned to the storage account.",
    ).nullish(),
    "keyPolicy": KeyPolicyInput.describe(
      "KeyPolicy assigned to the storage account.",
    ).nullish(),
    "customDomain": CustomDomainInput.describe(
      "User domain assigned to the storage account. Name is the CNAME source. Only one custom domain is supported per storage account at this time. To clear the existing custom domain, use an empty string for the custom domain name property.",
    ).nullish(),
    "encryption": EncryptionInput.describe(
      "Encryption settings to be used for server-side encryption for the storage account.",
    ).nullish(),
    "networkAcls": NetworkRuleSetInput.describe("Network rule set").nullish(),
    "accessTier": z.enum(["Hot", "Cool", "Premium", "Cold", "Smart"]).describe(
      "Required for storage accounts where kind = BlobStorage. The access tier is used for billing. The 'Premium' access tier is the default value for premium block blobs storage account type and it cannot be changed for the premium block blobs storage account type.",
    ).nullish(),
    "turboTier": TurboTierInput.describe(
      "Configures Turbo Tier for the storage account.",
    ).nullish(),
    "azureFilesIdentityBasedAuthentication":
      AzureFilesIdentityBasedAuthenticationInput.describe(
        "Provides the identity based authentication settings for Azure Files.",
      ).nullish(),
    "supportsHttpsTrafficOnly": z.boolean().describe(
      "Allows https traffic only to storage service if sets to true. The default value is true since API version 2019-04-01.",
    ).nullish(),
    "isSftpEnabled": z.boolean().describe(
      "Enables Secure File Transfer Protocol, if set to true",
    ).nullish(),
    "isLocalUserEnabled": z.boolean().describe(
      "Enables local users feature, if set to true",
    ).nullish(),
    "enableExtendedGroups": z.boolean().describe(
      "Enables extended group support with local users feature, if set to true",
    ).nullish(),
    "isHnsEnabled": z.boolean().describe(
      "Account HierarchicalNamespace enabled if sets to true.",
    ).nullish(),
    "largeFileSharesState": z.string().describe(
      "Allow large file shares if sets to Enabled. It cannot be disabled once it is enabled. Known values: Disabled, Enabled.",
    ).nullish(),
    "routingPreference": RoutingPreferenceInput.describe(
      "Maintains information about the network routing choice opted by the user for data transfer",
    ).nullish(),
    "dualStackEndpointPreference": DualStackEndpointPreferenceInput.describe(
      "Maintains information about the Internet protocol opted by the user.",
    ).nullish(),
    "allowBlobPublicAccess": z.boolean().describe(
      "Allow or disallow public access to all blobs or containers in the storage account. The default interpretation is false for this property.",
    ).nullish(),
    "minimumTlsVersion": z.string().describe(
      "Set the minimum TLS version to be permitted on requests to storage. The default interpretation is TLS 1.0 for this property. Minimum TLS version 1.3 version is not supported. Known values: TLS1_0, TLS1_1, TLS1_2, TLS1_3.",
    ).nullish(),
    "allowSharedKeyAccess": z.boolean().describe(
      "Indicates whether the storage account permits requests to be authorized with the account access key via Shared Key. If false, then all requests, including shared access signatures, must be authorized with Azure Active Directory (Azure AD). The default value is null, which is equivalent to true.",
    ).nullish(),
    "isNfsV3Enabled": z.boolean().describe(
      "NFS 3.0 protocol support enabled if set to true.",
    ).nullish(),
    "allowCrossTenantReplication": z.boolean().describe(
      "Allow or disallow cross AAD tenant object replication. Set this property to true for new or existing accounts only if object replication policies will involve storage accounts in different AAD tenants. The default interpretation is false for new accounts to follow best security practices by default.",
    ).nullish(),
    "defaultToOAuthAuthentication": z.boolean().describe(
      "A boolean flag which indicates whether the default authentication is OAuth or not. The default interpretation is false for this property.",
    ).nullish(),
    "immutableStorageWithVersioning": ImmutableStorageAccountInput.describe(
      "The property is immutable and can only be set to true at the account creation time. When set to true, it enables object level immutability for all the new containers in the account by default.",
    ).nullish(),
    "dnsEndpointType": z.string().describe(
      "Allows you to specify the type of endpoint. Set this to AzureDNSZone to create a large number of accounts in a single subscription, which creates accounts in an Azure DNS Zone and the endpoint URL will have an alphanumeric DNS Zone identifier. Known values: Standard, AzureDnsZone.",
    ).nullish(),
    "geoPriorityReplicationStatus": GeoPriorityReplicationStatusInput.describe(
      "Status indicating whether Geo Priority Replication is enabled for the account.",
    ).nullish(),
    "allowSharedKeyAccessForServices":
      StorageAccountSharedKeyAccessPropertiesInput.describe(
        "Indicate shared key access properties at service level",
      ).nullish(),
    "dataCollaborationPolicyProperties":
      StorageDataCollaborationPolicyPropertiesInput.describe(
        "Data Collaboration policy for the storage account.",
      ).nullish(),
    "allowCrossTenantDelegationSas": z.boolean().describe(
      "Allow or disallow cross AAD tenant user delegation SAS (shared access signature). The default interpretation is false for this property.",
    ).nullish(),
  }).describe("The parameters used to create the storage account.").nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts. Registered at `@swamp/azure/storage/storage-account`. */
export const model = {
  type: "@swamp/azure/storage/storage-account",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Storage/storageAccounts as last read from Azure",
      schema: StorageAccount,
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
      description: "A storage-account found by list, named from its ARM ID",
      schema: StorageAccount,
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
        "Create the storage-account, or converge it to the definition (PUT is idempotent).",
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
        "Returns the properties for the specified storage account including but not limited to name, SKU name, location, and account status. The ListKeys operation should be used to retrieve storage keys.",
      arguments: z.object({
        "$expand": z.enum(["geoReplicationStats", "blobRestoreStatus"])
          .describe(
            "May be used to expand the properties within account's properties. By default, data is not included when fetching properties. Currently we only support geoReplicationStats and blobRestoreStatus.",
          ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account is gone.",
      arguments: z.object({
        "$expand": z.enum(["geoReplicationStats", "blobRestoreStatus"])
          .describe(
            "May be used to expand the properties within account's properties. By default, data is not included when fetching properties. Currently we only support geoReplicationStats and blobRestoreStatus.",
          ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "The update operation can be used to update the SKU, encryption, access tier, or tags for a storage account. It can also be used to map the account to a custom domain. Only one custom domain is supported per storage account; the replacement/change of custom domain is not supported. In order to replace an old custom domain, the old value must be cleared/unregistered before a new value can be set. The update of multiple properties is supported. This call does not change the storage keys for the account. If you want to change the storage account keys, use the regenerate keys operation. The location and name of the storage account cannot be changed after creation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a storage account in Microsoft Azure.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-account resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
        "Lists the access keys or Kerberos keys (if active directory enabled) for the specified storage account.",
      arguments: z.object({
        "$expand": z.literal("kerb").describe(
          "Specifies type of the key to be listed. Possible value is kerb.",
        ).optional(),
      }),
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
        "Regenerates one of the access keys or Kerberos keys for the specified storage account.",
      arguments: z.object({
        "keyName": z.string().describe(
          "The name of storage keys that want to be regenerated, possible values are key1, key2, kerb1, kerb2.",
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
    "listAccountSAS": {
      description: "List SAS credentials of a storage account.",
      arguments: z.object({
        "signedServices": z.string().describe(
          "The signed services accessible with the account SAS. Possible values include: Blob (b), Queue (q), Table (t), File (f). Known values: b, q, t, f.",
        ).nullish(),
        "signedResourceTypes": z.string().describe(
          "The signed resource types that are accessible with the account SAS. Service (s): Access to service-level APIs; Container (c): Access to container-level APIs; Object (o): Access to object-level APIs for blobs, queue messages, table entities, and files. Known values: s, c, o.",
        ).nullish(),
        "signedPermission": z.string().describe(
          "The signed permissions for the account SAS. Possible values include: Read (r), Write (w), Delete (d), List (l), Add (a), Create (c), Update (u) and Process (p). Known values: r, d, w, l, a, c, u, p.",
        ).nullish(),
        "signedIp": z.string().describe(
          "An IP address or a range of IP addresses from which to accept requests.",
        ).nullish(),
        "signedProtocol": z.enum(["https,http", "https"]).describe(
          "The protocol permitted for a request made with the account SAS.",
        ).nullish(),
        "signedStart": z.string().describe(
          "The time at which the SAS becomes valid.",
        ).nullish(),
        "signedExpiry": z.string().describe(
          "The time at which the shared access signature becomes invalid.",
        ).nullish(),
        "keyToSign": z.string().describe(
          "The key to sign the account SAS token with.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAccountSAS"],
          "listAccountSAS",
          args,
          false,
          "secretResult",
        ),
    },
    "listServiceSAS": {
      description: "List service SAS credentials of a specific resource.",
      arguments: z.object({
        "canonicalizedResource": z.string().describe(
          "The canonical path to the signed resource.",
        ).nullish(),
        "signedResource": z.string().describe(
          "The signed services accessible with the service SAS. Possible values include: Blob (b), Container (c), File (f), Share (s). Known values: b, c, f, s.",
        ).nullish(),
        "signedPermission": z.string().describe(
          "The signed permissions for the service SAS. Possible values include: Read (r), Write (w), Delete (d), List (l), Add (a), Create (c), Update (u) and Process (p). Known values: r, d, w, l, a, c, u, p.",
        ).nullish(),
        "signedIp": z.string().describe(
          "An IP address or a range of IP addresses from which to accept requests.",
        ).nullish(),
        "signedProtocol": z.enum(["https,http", "https"]).describe(
          "The protocol permitted for a request made with the account SAS.",
        ).nullish(),
        "signedStart": z.string().describe(
          "The time at which the SAS becomes valid.",
        ).nullish(),
        "signedExpiry": z.string().describe(
          "The time at which the shared access signature becomes invalid.",
        ).nullish(),
        "signedIdentifier": z.string().describe(
          "A unique value up to 64 characters in length that correlates to an access policy specified for the container, queue, or table.",
        ).nullish(),
        "startPk": z.string().describe("The start of partition key.").nullish(),
        "endPk": z.string().describe("The end of partition key.").nullish(),
        "startRk": z.string().describe("The start of row key.").nullish(),
        "endRk": z.string().describe("The end of row key.").nullish(),
        "keyToSign": z.string().describe(
          "The key to sign the account SAS token with.",
        ).nullish(),
        "rscc": z.string().describe(
          "The response header override for cache control.",
        ).nullish(),
        "rscd": z.string().describe(
          "The response header override for content disposition.",
        ).nullish(),
        "rsce": z.string().describe(
          "The response header override for content encoding.",
        ).nullish(),
        "rscl": z.string().describe(
          "The response header override for content language.",
        ).nullish(),
        "rsct": z.string().describe(
          "The response header override for content type.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listServiceSAS"],
          "listServiceSAS",
          args,
          false,
          "secretResult",
        ),
    },
    "failover": {
      description:
        "A failover request can be triggered for a storage account in the event a primary endpoint becomes unavailable for any reason. The failover occurs from the storage account's primary cluster to the secondary cluster for RA-GRS accounts. The secondary cluster will become primary after failover and the account is converted to LRS. In the case of a Planned Failover, the primary and secondary clusters are swapped after failover and the account remains geo-replicated. Failover should continue to be used in the event of availability issues as Planned failover is only available while the primary and secondary endpoints are available. The primary use case of a Planned Failover is disaster recovery testing drills. This type of failover is invoked by setting FailoverType parameter to 'Planned'. Learn more about the failover options here- https://learn.microsoft.com/azure/storage/common/storage-disaster-recovery-guidance",
      arguments: z.object({
        "failoverType": z.literal("Planned").describe(
          "The parameter is set to 'Planned' to indicate whether a Planned failover is requested.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failover"], "failover", args, true),
    },
    "hierarchicalNamespaceMigration": {
      description: "Live Migration of storage account to enable Hns",
      arguments: z.object({
        "requestType": z.string().describe(
          "Required. Hierarchical namespace migration type can either be a hierarchical namespace validation request 'HnsOnValidationRequest' or a hydration request 'HnsOnHydrationRequest'. The validation request will validate the migration whereas the hydration request will migrate the account.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["hierarchicalNamespaceMigration"],
          "hierarchicalNamespaceMigration",
          args,
          true,
        ),
    },
    "abortHierarchicalNamespaceMigration": {
      description: "Abort live Migration of storage account to enable Hns",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["abortHierarchicalNamespaceMigration"],
          "abortHierarchicalNamespaceMigration",
          args,
          true,
        ),
    },
    "customerInitiatedMigration": {
      description:
        "Account Migration request can be triggered for a storage account to change its redundancy level. The migration updates the non-zonal redundant storage account to a zonal redundant account or vice-versa in order to have better reliability and availability. Zone-redundant storage (ZRS) replicates your storage account synchronously across three Azure availability zones in the primary region.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "The name of the Storage Account Migration. It should always be 'default' Known values: default.",
        ).nullish(),
        "propertiesArg": StorageAccountMigrationPropertiesInput.describe(
          "The properties of a storage account’s ongoing or enqueued migration.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["customerInitiatedMigration"],
          "customerInitiatedMigration",
          args,
          true,
        ),
    },
    "restoreBlobRanges": {
      description: "Restore blobs in the specified blob ranges",
      arguments: z.object({
        "timeToRestore": z.string().describe(
          "Restore blob to the specified time.",
        ).nullish(),
        "blobRanges": z.array(BlobRestoreRangeInput).describe(
          "Blob ranges to restore.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreBlobRanges"],
          "restoreBlobRanges",
          args,
          true,
        ),
    },
    "revokeUserDelegationKeys": {
      description: "Revoke user delegation keys.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["revokeUserDelegationKeys"],
          "revokeUserDelegationKeys",
          args,
          true,
        ),
    },
    "listByStorageAccount": {
      description:
        "Gets the private link resources that need to be created for a storage account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByStorageAccount"],
          "listByStorageAccount",
          args,
          false,
        ),
    },
    "storageTaskAssignmentsInstancesReportList": {
      description:
        "Fetch the report summary of all the storage task assignments and instances in an account",
      arguments: z.object({
        "$maxpagesize": z.number().int().describe(
          "Optional, specifies the maximum number of storage task assignment instances to be included in the list response.",
        ).optional(),
        "$filter": z.string().describe(
          "Optional. When specified, it can be used to query using reporting properties. See [Constructing Filter Strings](https://learn.microsoft.com/rest/api/storageservices/querying-tables-and-entities#constructing-filter-strings) for details.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["storageTaskAssignmentsInstancesReportList"],
          "storageTaskAssignmentsInstancesReportList",
          args,
          false,
        ),
    },
    "testProposedConnection": {
      description:
        "Test a proposed Blob Access Point connection before the configuration is created. The connection is validated in the context of the storage account in the request path, so no Blob Access Point configuration needs to exist beforehand.",
      arguments: z.object({
        "source": BlobAccessPointSourcePropertiesInput.describe(
          "Information about the backing data source whose connection is tested.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testProposedConnection"],
          "testProposedConnection",
          args,
          true,
        ),
    },
  },
};
