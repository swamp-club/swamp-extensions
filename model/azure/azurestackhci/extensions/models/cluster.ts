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

// Auto-generated extension model for @swamp/azure/azurestackhci/cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/clusters.
 *
 * Cluster details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
      "2020-10-01",
      "2020-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
      "2020-10-01",
      "2020-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
      "2020-10-01",
      "2020-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
      "2020-10-01",
      "2020-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
      "2020-10-01",
      "2020-03-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/clusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
      "2020-10-01",
      "2020-03-01-preview",
    ],
  },
  "updateSecretsLocations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updateSecretsLocations",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
    ],
  },
  "uploadCertificate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/uploadCertificate",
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
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
    ],
  },
  "createIdentity": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/createClusterIdentity",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
    ],
  },
  "extendSoftwareAssuranceBenefit": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/extendSoftwareAssuranceBenefit",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
    ],
  },
  "changeRing": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/changeRing",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
      "2025-11-01-preview",
    ],
  },
  "triggerLogCollection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/triggerLogCollection",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
    ],
  },
  "configureRemoteSupport": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/configureRemoteSupport",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
    ],
  },
  "listByCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/offers",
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
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "clusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
      "2020-10-01",
      "2020-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "tags",
        "2020-10-01",
        null,
      ],
      [
        "location",
        "2020-10-01",
        null,
      ],
      [
        "properties",
        "2020-10-01",
        null,
      ],
      [
        "properties.cloudManagementEndpoint",
        "2021-09-01",
        null,
      ],
      [
        "properties.aadClientId",
        "2020-10-01",
        null,
      ],
      [
        "properties.aadTenantId",
        "2020-10-01",
        null,
      ],
      [
        "properties.aadApplicationObjectId",
        "2022-03-01",
        null,
      ],
      [
        "properties.aadServicePrincipalObjectId",
        "2022-03-01",
        null,
      ],
      [
        "properties.softwareAssuranceProperties",
        "2022-09-01",
        null,
      ],
      [
        "properties.softwareAssuranceProperties.softwareAssuranceIntent",
        "2022-09-01",
        null,
      ],
      [
        "properties.logCollectionProperties",
        "2024-04-01",
        null,
      ],
      [
        "properties.remoteSupportProperties",
        "2024-04-01",
        null,
      ],
      [
        "properties.desiredProperties",
        "2021-09-01",
        null,
      ],
      [
        "properties.desiredProperties.windowsServerSubscription",
        "2021-09-01",
        null,
      ],
      [
        "properties.desiredProperties.diagnosticLevel",
        "2021-09-01",
        null,
      ],
      [
        "properties.secretsLocations",
        "2025-10-01",
        null,
      ],
      [
        "properties.secretsLocations[].secretsType",
        "2025-10-01",
        null,
      ],
      [
        "properties.secretsLocations[].secretsLocation",
        "2025-10-01",
        null,
      ],
      [
        "properties.localAvailabilityZones",
        "2025-10-01",
        null,
      ],
      [
        "properties.localAvailabilityZones[].localAvailabilityZoneName",
        "2025-10-01",
        null,
      ],
      [
        "properties.localAvailabilityZones[].nodes",
        "2025-10-01",
        null,
      ],
      [
        "identity",
        "2022-10-01",
        null,
      ],
      [
        "identity.type",
        "2022-10-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-10-01",
        null,
      ],
      [
        "kind",
        "2026-04-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SoftwareAssurancePropertiesInput = z.object({
  "softwareAssuranceIntent": z.string().describe(
    "Customer Intent for Software Assurance Benefit. Known values: Enable, Disable.",
  ).nullish(),
});

const LogCollectionPropertiesInput = z.object({});

const RemoteSupportPropertiesInput = z.object({});

const ClusterDesiredPropertiesInput = z.object({
  "windowsServerSubscription": z.string().describe(
    "Desired state of Windows Server Subscription. Known values: Disabled, Enabled.",
  ).nullish(),
  "diagnosticLevel": z.string().describe(
    "Desired level of diagnostic data emitted by the cluster. Known values: Off, Basic, Enhanced.",
  ).nullish(),
});

const SecretsLocationDetailsInput = z.object({
  "secretsType": z.string().describe(
    "Type of secrets to store Known values: BackupSecrets.",
  ),
  "secretsLocation": z.string().describe("secrets location"),
});

const LocalAvailabilityZonesInput = z.object({
  "localAvailabilityZoneName": z.string().describe(
    "Local Availability Zone name for HCI cluster",
  ).nullish(),
  "nodes": z.array(z.string()).describe("Nodes belonging to a particular zone")
    .nullish(),
});

const ClusterPropertiesInput = z.object({
  "cloudManagementEndpoint": z.string().describe(
    "Endpoint configured for management from the Azure portal.",
  ).nullish(),
  "aadClientId": z.string().describe("App id of cluster AAD identity.")
    .nullish(),
  "aadTenantId": z.string().describe("Tenant id of cluster AAD identity.")
    .nullish(),
  "aadApplicationObjectId": z.string().describe(
    "Object id of cluster AAD identity.",
  ).nullish(),
  "aadServicePrincipalObjectId": z.string().describe(
    "Id of cluster identity service principal.",
  ).nullish(),
  "softwareAssuranceProperties": SoftwareAssurancePropertiesInput.describe(
    "Software Assurance properties of the cluster.",
  ).nullish(),
  "logCollectionProperties": LogCollectionPropertiesInput.describe(
    "Log Collection properties of the cluster.",
  ).nullish(),
  "remoteSupportProperties": RemoteSupportPropertiesInput.describe(
    "RemoteSupport properties of the cluster.",
  ).nullish(),
  "desiredProperties": ClusterDesiredPropertiesInput.describe(
    "Desired properties of the cluster.",
  ).nullish(),
  "secretsLocations": z.array(SecretsLocationDetailsInput).describe(
    "List of secret locations.",
  ).nullish(),
  "localAvailabilityZones": z.array(LocalAvailabilityZonesInput).describe(
    "Local Availability Zone information for HCI cluster",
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

const SoftwareAssurancePropertiesCreate: z.ZodType = z.object({
  "softwareAssuranceIntent": z.string().nullish(),
});

const LogCollectionPropertiesCreate: z.ZodType = z.object({});

const RemoteSupportPropertiesCreate: z.ZodType = z.object({});

const ClusterDesiredPropertiesCreate: z.ZodType = z.object({
  "windowsServerSubscription": z.string().nullish(),
  "diagnosticLevel": z.string().nullish(),
});

const SecretsLocationDetailsCreate: z.ZodType = z.object({
  "secretsType": z.string().nullish(),
  "secretsLocation": z.string().nullish(),
});

const LocalAvailabilityZonesCreate: z.ZodType = z.object({
  "localAvailabilityZoneName": z.string().nullish(),
  "nodes": z.array(z.string()).nullish(),
});

const ClusterPropertiesCreate: z.ZodType = z.object({
  "cloudManagementEndpoint": z.string().nullish(),
  "aadClientId": z.string().nullish(),
  "aadTenantId": z.string().nullish(),
  "aadApplicationObjectId": z.string().nullish(),
  "aadServicePrincipalObjectId": z.string().nullish(),
  "softwareAssuranceProperties": SoftwareAssurancePropertiesCreate.nullish(),
  "logCollectionProperties": LogCollectionPropertiesCreate.nullish(),
  "remoteSupportProperties": RemoteSupportPropertiesCreate.nullish(),
  "desiredProperties": ClusterDesiredPropertiesCreate.nullish(),
  "secretsLocations": z.array(SecretsLocationDetailsCreate).nullish(),
  "localAvailabilityZones": z.array(LocalAvailabilityZonesCreate).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const ClusterDesiredPropertiesUpdate: z.ZodType = z.object({
  "windowsServerSubscription": z.string().nullish(),
  "diagnosticLevel": z.string().nullish(),
});

const ClusterPatchPropertiesUpdate: z.ZodType = z.object({
  "cloudManagementEndpoint": z.string().nullish(),
  "aadClientId": z.string().nullish(),
  "aadTenantId": z.string().nullish(),
  "desiredProperties": ClusterDesiredPropertiesUpdate.nullish(),
});

const RawCertificateDataInput = z.object({
  "certificates": z.array(z.string()).nullish(),
});

const SoftwareAssuranceChangeRequestPropertiesInput = z.object({
  "softwareAssuranceIntent": z.string().describe(
    "Customer Intent for Software Assurance Benefit. This indicates whether the customer wishes to opt in or out of the Software Assurance program, which provides licensing and support benefits. Known values: Enable, Disable.",
  ).nullish(),
});

const ChangeRingRequestPropertiesInput = z.object({
  "targetRing": z.string().describe("The target ring for the cluster."),
});

const LogCollectionRequestPropertiesInput = z.object({
  "fromDate": z.string().describe(
    "From DateTimeStamp from when logs need to be connected",
  ),
  "toDate": z.string().describe(
    "To DateTimeStamp till when logs need to be connected",
  ),
});

const RemoteSupportRequestPropertiesInput = z.object({
  "expirationTimeStamp": z.string().describe(
    "Expiration DateTimeStamp when Remote Support Access will be expired",
  ).nullish(),
  "remoteSupportType": z.string().describe(
    "Remote Support Type for cluster Known values: Enable, Revoke.",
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

const SoftwareAssuranceProperties = z.looseObject({
  "softwareAssuranceStatus": z.string().describe(
    "Status of the Software Assurance for the cluster.",
  ).nullish(),
  "softwareAssuranceIntent": z.string().describe(
    "Customer Intent for Software Assurance Benefit.",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "TimeStamp denoting the latest SA benefit applicability is validated.",
  ).nullish(),
});

const LogCollectionError = z.looseObject({
  "errorCode": z.string().describe("Error Code of the log collection")
    .nullish(),
  "errorMessage": z.string().describe("Error Message of the log collection")
    .nullish(),
});

const LogCollectionSession = z.looseObject({
  "logStartTime": z.string().describe(
    "Start Time of the logs when it was collected",
  ).nullish(),
  "logEndTime": z.string().describe(
    "End Time of the logs when it was collected",
  ).nullish(),
  "timeCollected": z.string().describe("Duration of logs collected").nullish(),
  "logSize": z.number().int().describe("Size of the logs collected").nullish(),
  "logCollectionStatus": z.string().describe("LogCollection status").nullish(),
  "correlationId": z.string().describe("CorrelationId of the log collection")
    .nullish(),
  "logCollectionJobType": z.string().describe(
    "Specifies the type of log collection job. Determines whether the logs are collected immediately on demand or as part of a scheduled operation.",
  ).nullish(),
  "endTimeCollected": z.string().describe(
    "End Time of the logs when it was collected",
  ).nullish(),
  "logCollectionError": LogCollectionError.describe(
    "Log Collection Error details of the cluster.",
  ).nullish(),
});

const LogCollectionProperties = z.looseObject({
  "fromDate": z.string().describe(
    "From DateTimeStamp from when logs need to be connected",
  ).nullish(),
  "toDate": z.string().describe(
    "To DateTimeStamp till when logs need to be connected",
  ).nullish(),
  "lastLogGenerated": z.string().describe(
    "Recent DateTimeStamp where logs are successfully generated",
  ).nullish(),
  "logCollectionSessionDetails": z.array(LogCollectionSession).nullish(),
});

const RemoteSupportNodeSettings = z.looseObject({
  "arcResourceId": z.string().describe("Arc ResourceId of the Node").nullish(),
  "state": z.string().describe(
    "Remote Support Access Connection State on the Node",
  ).nullish(),
  "createdAt": z.string().describe(
    "Remote Support Enablement Request Created TimeStamp on the Node",
  ).nullish(),
  "updatedAt": z.string().describe(
    "Remote Support Enablement Request Updated TimeStamp on the Node",
  ).nullish(),
  "connectionStatus": z.string().describe(
    "Remote Support Access Connection Status on the Node",
  ).nullish(),
  "connectionErrorMessage": z.string().describe(
    "Remote Support Access Connection Error Message on the Node",
  ).nullish(),
  "transcriptLocation": z.string().describe(
    "Remote Support Transcript location on the node",
  ).nullish(),
});

const PerNodeRemoteSupportSession = z.looseObject({
  "sessionStartTime": z.string().describe(
    "Remote Support Session StartTime on the Node",
  ).nullish(),
  "sessionEndTime": z.string().describe(
    "Remote Support Session EndTime on the Node",
  ).nullish(),
  "nodeName": z.string().describe("Name of the node").nullish(),
  "duration": z.number().int().describe("Duration of Remote Support Enablement")
    .nullish(),
  "accessLevel": z.string().describe("Remote Support Access Level").nullish(),
  "transcriptLocation": z.string().describe(
    "The location where the session transcript is stored.",
  ).nullish(),
});

const RemoteSupportProperties = z.looseObject({
  "accessLevel": z.string().describe("Remote Support Access Level").nullish(),
  "expirationTimeStamp": z.string().describe(
    "Expiration DateTimeStamp when Remote Support Access will be expired",
  ).nullish(),
  "remoteSupportType": z.string().describe("Remote Support Type for cluster")
    .nullish(),
  "remoteSupportNodeSettings": z.array(RemoteSupportNodeSettings).nullish(),
  "remoteSupportSessionDetails": z.array(PerNodeRemoteSupportSession).nullish(),
  "remoteSupportProvisioningState": z.string().describe(
    "Remote Support Provisioning State",
  ).nullish(),
});

const ClusterDesiredProperties = z.looseObject({
  "windowsServerSubscription": z.string().describe(
    "Desired state of Windows Server Subscription.",
  ).nullish(),
  "diagnosticLevel": z.string().describe(
    "Desired level of diagnostic data emitted by the cluster.",
  ).nullish(),
});

const ClusterNode = z.looseObject({
  "name": z.string().describe("Name of the cluster node.").nullish(),
  "id": z.number().describe("Id of the node in the cluster.").nullish(),
  "windowsServerSubscription": z.string().describe(
    "State of Windows Server Subscription.",
  ).nullish(),
  "nodeType": z.string().describe("Type of the cluster node hardware.")
    .nullish(),
  "ehcResourceId": z.string().describe("Edge Hardware Center Resource Id")
    .nullish(),
  "manufacturer": z.string().describe(
    "Manufacturer of the cluster node hardware.",
  ).nullish(),
  "model": z.string().describe("Model name of the cluster node hardware.")
    .nullish(),
  "osName": z.string().describe("Operating system running on the cluster node.")
    .nullish(),
  "osVersion": z.string().describe(
    "Version of the operating system running on the cluster node.",
  ).nullish(),
  "osDisplayVersion": z.string().describe(
    "Display version of the operating system running on the cluster node.",
  ).nullish(),
  "serialNumber": z.string().describe("Immutable id of the cluster node.")
    .nullish(),
  "coreCount": z.number().describe(
    "Number of physical cores on the cluster node.",
  ).nullish(),
  "memoryInGiB": z.number().describe(
    "Total available memory on the cluster node (in GiB).",
  ).nullish(),
  "lastLicensingTimestamp": z.string().describe(
    "Most recent licensing timestamp.",
  ).nullish(),
  "oemActivation": z.string().describe("OEM activation status of the node.")
    .nullish(),
  "nodeState": z.string().describe(
    "Failover cluster membership state of the node, as most recently reported by the cluster agent. This reflects the last reported state and is not a live health probe. The value is `Unknown` when the cluster agent does not report a state or reports an unrecognized state.",
  ).nullish(),
});

const ClusterReportedProperties = z.looseObject({
  "clusterName": z.string().describe(
    "Name of the on-prem cluster connected to this resource.",
  ).nullish(),
  "clusterId": z.string().describe(
    "Unique id generated by the on-prem cluster.",
  ).nullish(),
  "clusterVersion": z.string().describe("Version of the cluster software.")
    .nullish(),
  "nodes": z.array(ClusterNode).describe(
    "List of nodes reported by the cluster.",
  ).nullish(),
  "lastUpdated": z.string().describe("Last time the cluster reported the data.")
    .nullish(),
  "msiExpirationTimeStamp": z.string().describe(
    "Specifies the expiration timestamp of the cluster's Managed Service Identity (MSI). The value is expressed in Coordinated Universal Time (UTC).",
  ).nullish(),
  "imdsAttestation": z.string().describe(
    "IMDS attestation status of the cluster.",
  ).nullish(),
  "diagnosticLevel": z.string().describe(
    "Level of diagnostic data emitted by the cluster.",
  ).nullish(),
  "supportedCapabilities": z.array(z.string()).describe(
    "Capabilities supported by the cluster.",
  ).nullish(),
  "clusterType": z.string().describe(
    "Specifies the type of hardware vendor for all nodes in the cluster. Indicates whether the nodes are provided by Microsoft or a third-party vendor.",
  ).nullish(),
  "manufacturer": z.string().describe(
    "The manufacturer of all the nodes of the cluster.",
  ).nullish(),
  "oemActivation": z.string().describe("OEM activation status of the cluster.")
    .nullish(),
  "hardwareClass": z.string().describe("Hardware class of the cluster.")
    .nullish(),
  "localAvailabilityZoneCount": z.number().int().describe(
    "Number of local availability zones configured in the cluster.",
  ).nullish(),
});

const IsolatedVmAttestationConfiguration = z.looseObject({
  "attestationResourceId": z.string().describe(
    "Fully qualified Azure resource id of the Microsoft Azure attestation resource associated with this cluster.",
  ).nullish(),
  "relyingPartyServiceEndpoint": z.string().describe(
    "Region specific endpoint for relying party service.",
  ).nullish(),
  "attestationServiceEndpoint": z.string().describe(
    "Region specific endpoint for Microsoft Azure Attestation service for the cluster",
  ).nullish(),
});

const NextBillingModel = z.looseObject({
  "billingModel": z.string().describe("Type of billing model.").nullish(),
  "capabilitiesEnabled": z.array(z.string()).describe(
    "Capabilities enabled under this billing model.",
  ).nullish(),
  "trialDaysRemaining": z.number().describe(
    "Number of days remaining in the trial period.",
  ).nullish(),
});

const ClusterBillingProperties = z.looseObject({
  "nextBillingModel": NextBillingModel.describe(
    "The next billing model to be applied to the cluster.",
  ).nullish(),
});

const SecretsLocationDetails = z.looseObject({
  "secretsType": z.string().describe("Type of secrets to store").nullish(),
  "secretsLocation": z.string().describe("secrets location").nullish(),
});

const ConfidentialVmProperties = z.looseObject({
  "confidentialVmIntent": z.string().describe(
    "Captures the customer's intent to enable or disable CVM support on the cluster, either during initial deployment (Day-0) or at a later stage (Day-N).",
  ).nullish(),
  "confidentialVmStatus": z.string().describe(
    "Captures the current status of CVM support on the cluster.",
  ).nullish(),
  "confidentialVmStatusSummary": z.string().describe(
    "Additional context about CVM support on the cluster, such as reasons for partial enablement or hardware constraints.",
  ).nullish(),
});

const ClusterSdnProperties = z.looseObject({
  "sdnStatus": z.string().describe(
    "Indicates the current Software Defined Networking (SDN) status of the resource, which may be an individual device or a cluster.",
  ).nullish(),
  "sdnDomainName": z.string().describe(
    "The fully qualified domain name (FQDN) associated with the SDN deployment. This value is propagated from the Device Management Extension to the cluster resource. It is typically in the format `<sdnPrefix>-nc.<domain>` when SDN is enabled. May be null or absent in unsupported or disabled states.",
  ).nullish(),
  "sdnApiAddress": z.string().describe(
    "Represents the API address for the SDN deployment.",
  ).nullish(),
  "sdnIntegrationIntent": z.string().describe(
    "Indicates whether Software Defined Networking (SDN) integration should be enabled or disabled for this deployment.",
  ).nullish(),
});

const ArcGatewayProperties = z.looseObject({
  "arcGatewayStatus": z.string().describe(
    "Status of the Azure Arc Gateway on the cluster.",
  ).nullish(),
});

const LocalAvailabilityZones = z.looseObject({
  "localAvailabilityZoneName": z.string().describe(
    "Local Availability Zone name for HCI cluster",
  ).nullish(),
  "nodes": z.array(z.string()).describe("Nodes belonging to a particular zone")
    .nullish(),
});

const ClusterProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state. Indicates the current lifecycle status of the resource, including creation, update, deletion, connectivity, and error states.",
  ).nullish(),
  "status": z.string().describe(
    "Status of the cluster agent. Indicates the current connectivity, validation, and deployment state of the agent within the cluster.",
  ).nullish(),
  "connectivityStatus": z.string().describe(
    "Overall connectivity status for the cluster resource. Indicates whether the cluster is connected to Azure, partially connected, or has not recently communicated.",
  ).nullish(),
  "cloudId": z.string().describe("Unique, immutable resource id.").nullish(),
  "ring": z.string().describe("The ring to which this cluster belongs to.")
    .nullish(),
  "cloudManagementEndpoint": z.string().describe(
    "Endpoint configured for management from the Azure portal.",
  ).nullish(),
  "aadClientId": z.string().describe("App id of cluster AAD identity.")
    .nullish(),
  "aadTenantId": z.string().describe("Tenant id of cluster AAD identity.")
    .nullish(),
  "aadApplicationObjectId": z.string().describe(
    "Object id of cluster AAD identity.",
  ).nullish(),
  "aadServicePrincipalObjectId": z.string().describe(
    "Id of cluster identity service principal.",
  ).nullish(),
  "softwareAssuranceProperties": SoftwareAssuranceProperties.describe(
    "Software Assurance properties of the cluster.",
  ).nullish(),
  "isManagementCluster": z.boolean().describe(
    "Is Management Cluster, when true indicates that the cluster is used for managing other clusters",
  ).nullish(),
  "managementClusterType": z.string().describe("Management cluster type.")
    .nullish(),
  "logCollectionProperties": LogCollectionProperties.describe(
    "Log Collection properties of the cluster.",
  ).nullish(),
  "remoteSupportProperties": RemoteSupportProperties.describe(
    "RemoteSupport properties of the cluster.",
  ).nullish(),
  "desiredProperties": ClusterDesiredProperties.describe(
    "Desired properties of the cluster.",
  ).nullish(),
  "reportedProperties": ClusterReportedProperties.describe(
    "Properties reported by cluster agent.",
  ).nullish(),
  "isolatedVmAttestationConfiguration": IsolatedVmAttestationConfiguration
    .describe(
      "Attestation configurations for isolated VM (e.g. TVM, CVM) of the cluster.",
    ).nullish(),
  "trialDaysRemaining": z.number().describe(
    "Number of days remaining in the trial period.",
  ).nullish(),
  "billingModel": z.string().describe(
    "Type of billing applied to the resource.",
  ).nullish(),
  "billingProperties": ClusterBillingProperties.describe(
    "Billing properties of the cluster, including upcoming billing model details.",
  ).nullish(),
  "registrationTimestamp": z.string().describe("First cluster sync timestamp.")
    .nullish(),
  "lastSyncTimestamp": z.string().describe(
    "Most recent cluster sync timestamp.",
  ).nullish(),
  "lastBillingTimestamp": z.string().describe(
    "Most recent billing meter timestamp.",
  ).nullish(),
  "serviceEndpoint": z.string().describe(
    "Region specific DataPath Endpoint of the cluster.",
  ).nullish(),
  "resourceProviderObjectId": z.string().describe(
    "Object id of RP Service Principal",
  ).nullish(),
  "secretsLocations": z.array(SecretsLocationDetails).describe(
    "List of secret locations.",
  ).nullish(),
  "clusterPattern": z.string().describe(
    "Supported Storage Type for HCI Cluster",
  ).nullish(),
  "confidentialVmProperties": ConfidentialVmProperties.describe(
    "Represents the Confidential Virtual Machine (CVM) support intent and current status for the cluster resource.",
  ).nullish(),
  "sdnProperties": ClusterSdnProperties.describe(
    "Software Defined Networking Properties of the cluster",
  ).nullish(),
  "arcGatewayProperties": ArcGatewayProperties.describe(
    "Azure Arc Gateway properties of the cluster.",
  ).nullish(),
  "localAvailabilityZones": z.array(LocalAvailabilityZones).describe(
    "Local Availability Zone information for HCI cluster",
  ).nullish(),
  "identityProvider": z.string().describe("Identity Provider for the cluster")
    .nullish(),
  "storageType": z.string().describe(
    "Storage type of the cluster. Indicates whether the cluster uses S2D, SAN, or a combination.",
  ).nullish(),
  "useManagedIdentityForWitness": z.boolean().describe(
    "Indicates this cluster uses a managed identity (MSI / passwordless) cloud witness rather than a storage account access key.",
  ).nullish(),
  "deployAksArc": z.boolean().describe(
    "Indicates whether to deploy AKS enabled by Azure Arc for the cluster. After an EnableAksArcDeployment job succeeds, this reflects the deployment intent acknowledged by the device, not whether AKS Arc is installed.",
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

const Cluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cluster.").nullish(),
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
  "properties": ClusterProperties.describe("Cluster properties.").nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "kind": z.string().describe(
    "This property identifies the purpose of the Cluster deployment. For example, a valid value is AzureLocal",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ClusterPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": ClusterPatchPropertiesUpdate.nullish(),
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
    "Name of the cluster (path parameter clusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "cloudManagementEndpoint": z.string().describe(
      "Endpoint configured for management from the Azure portal.",
    ).nullish(),
    "aadClientId": z.string().describe("App id of cluster AAD identity.")
      .nullish(),
    "aadTenantId": z.string().describe("Tenant id of cluster AAD identity.")
      .nullish(),
    "aadApplicationObjectId": z.string().describe(
      "Object id of cluster AAD identity.",
    ).nullish(),
    "aadServicePrincipalObjectId": z.string().describe(
      "Id of cluster identity service principal.",
    ).nullish(),
    "softwareAssuranceProperties": SoftwareAssurancePropertiesInput.describe(
      "Software Assurance properties of the cluster.",
    ).nullish(),
    "logCollectionProperties": LogCollectionPropertiesInput.describe(
      "Log Collection properties of the cluster.",
    ).nullish(),
    "remoteSupportProperties": RemoteSupportPropertiesInput.describe(
      "RemoteSupport properties of the cluster.",
    ).nullish(),
    "desiredProperties": ClusterDesiredPropertiesInput.describe(
      "Desired properties of the cluster.",
    ).nullish(),
    "secretsLocations": z.array(SecretsLocationDetailsInput).describe(
      "List of secret locations.",
    ).nullish(),
    "localAvailabilityZones": z.array(LocalAvailabilityZonesInput).describe(
      "Local Availability Zone information for HCI cluster",
    ).nullish(),
  }).describe("Cluster properties.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "kind": z.string().describe(
    "This property identifies the purpose of the Cluster deployment. For example, a valid value is AzureLocal Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/clusters. Registered at `@swamp/azure/azurestackhci/cluster`. */
export const model = {
  type: "@swamp/azure/azurestackhci/cluster",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.AzureStackHCI/clusters as last read from Azure",
      schema: Cluster,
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
      description: "A cluster found by list, named from its ARM ID",
      schema: Cluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get HCI cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an HCI cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an HCI cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "updateSecretsLocations": {
      description: "Update cluster secrets locations.",
      arguments: z.object({
        "propertiesArg": z.array(SecretsLocationDetailsInput).describe(
          "List of secret locations",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateSecretsLocations"],
          "updateSecretsLocations",
          args,
          true,
        ),
    },
    "uploadCertificate": {
      description: "Upload certificate.",
      arguments: z.object({
        "propertiesArg": RawCertificateDataInput.nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["uploadCertificate"],
          "uploadCertificate",
          args,
          true,
        ),
    },
    "createIdentity": {
      description: "Create cluster identity.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createIdentity"],
          "createIdentity",
          args,
          true,
        ),
    },
    "extendSoftwareAssuranceBenefit": {
      description: "Extends Software Assurance Benefit to a cluster",
      arguments: z.object({
        "propertiesArg": SoftwareAssuranceChangeRequestPropertiesInput
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["extendSoftwareAssuranceBenefit"],
          "extendSoftwareAssuranceBenefit",
          args,
          true,
        ),
    },
    "changeRing": {
      description: "Changes ring of a cluster",
      arguments: z.object({
        "propertiesArg": ChangeRingRequestPropertiesInput.describe(
          "Properties of the change-ring request.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["changeRing"],
          "changeRing",
          args,
          true,
        ),
    },
    "triggerLogCollection": {
      description: "Trigger Log Collection on a cluster",
      arguments: z.object({
        "propertiesArg": LogCollectionRequestPropertiesInput.describe(
          "Properties for Log Collection Request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggerLogCollection"],
          "triggerLogCollection",
          args,
          true,
        ),
    },
    "configureRemoteSupport": {
      description: "Configure RemoteSupport on a cluster",
      arguments: z.object({
        "propertiesArg": RemoteSupportRequestPropertiesInput.describe(
          "Properties for Remote Support Request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["configureRemoteSupport"],
          "configureRemoteSupport",
          args,
          true,
        ),
    },
    "listByCluster": {
      description:
        "List Offers available across publishers for the HCI Cluster.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify $expand=content,contentVersion to populate additional fields related to the marketplace offer.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByCluster"],
          "listByCluster",
          args,
          false,
        ),
    },
  },
};
