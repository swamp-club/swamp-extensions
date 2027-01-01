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

// Auto-generated extension model for @swamp/azure/servicefabric/managed-cluster-node-type
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceFabric/managedClusters/nodeTypes.
 *
 * Describes a node type in the cluster, each node type represents sub set of nodes in the cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "list:listByManagedClusters": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "deallocate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}/deallocate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nodes",
        "wire": "nodes",
      },
      {
        "arg": "force",
        "wire": "force",
      },
      {
        "arg": "updateType",
        "wire": "updateType",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
    ],
  },
  "deleteNode": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}/deleteNode",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nodes",
        "wire": "nodes",
      },
      {
        "arg": "force",
        "wire": "force",
      },
      {
        "arg": "updateType",
        "wire": "updateType",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "redeploy": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}/redeploy",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nodes",
        "wire": "nodes",
      },
      {
        "arg": "force",
        "wire": "force",
      },
      {
        "arg": "updateType",
        "wire": "updateType",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
    ],
  },
  "reimage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}/reimage",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nodes",
        "wire": "nodes",
      },
      {
        "arg": "force",
        "wire": "force",
      },
      {
        "arg": "updateType",
        "wire": "updateType",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "reimageAllDisks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}/reimageAllDisks",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nodes",
        "wire": "nodes",
      },
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nodes",
        "wire": "nodes",
      },
      {
        "arg": "force",
        "wire": "force",
      },
      {
        "arg": "updateType",
        "wire": "updateType",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}/start",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nodes",
        "wire": "nodes",
      },
      {
        "arg": "force",
        "wire": "force",
      },
      {
        "arg": "updateType",
        "wire": "updateType",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
    ],
  },
  "startFaultSimulation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}/startFaultSimulation",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "parameters",
        "wire": "parameters",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
    ],
  },
  "stopFaultSimulation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}/stopFaultSimulation",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "simulationId",
        "wire": "simulationId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
    ],
  },
  "getFaultSimulation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}/getFaultSimulation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "simulationId",
        "wire": "simulationId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
    ],
  },
  "listFaultSimulation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}/listFaultSimulation",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
    ],
  },
  "nodeTypeSkusList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "managedClusters/nodeTypes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/nodeTypes/{nodeTypeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "nodeTypeName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2021-05-01",
        null,
      ],
      [
        "properties.isPrimary",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmInstanceCount",
        "2021-05-01",
        null,
      ],
      [
        "properties.dataDiskSizeGB",
        "2021-05-01",
        null,
      ],
      [
        "properties.dataDiskType",
        "2021-05-01",
        null,
      ],
      [
        "properties.dataDiskLetter",
        "2022-01-01",
        null,
      ],
      [
        "properties.placementProperties",
        "2021-05-01",
        null,
      ],
      [
        "properties.capacities",
        "2021-05-01",
        null,
      ],
      [
        "properties.applicationPorts",
        "2021-05-01",
        null,
      ],
      [
        "properties.applicationPorts.startPort",
        "2021-05-01",
        null,
      ],
      [
        "properties.applicationPorts.endPort",
        "2021-05-01",
        null,
      ],
      [
        "properties.ephemeralPorts",
        "2021-05-01",
        null,
      ],
      [
        "properties.ephemeralPorts.startPort",
        "2021-05-01",
        null,
      ],
      [
        "properties.ephemeralPorts.endPort",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmSize",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmImagePublisher",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmImageOffer",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmImageSku",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmImageVersion",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmSecrets",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmSecrets[].sourceVault",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmSecrets[].sourceVault.id",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmSecrets[].vaultCertificates",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmSecrets[].vaultCertificates[].certificateUrl",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmSecrets[].vaultCertificates[].certificateStore",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmExtensions",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmExtensions[].name",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmExtensions[].properties",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmExtensions[].properties.publisher",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmExtensions[].properties.type",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmExtensions[].properties.typeHandlerVersion",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmExtensions[].properties.autoUpgradeMinorVersion",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmExtensions[].properties.settings",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmExtensions[].properties.protectedSettings",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmExtensions[].properties.forceUpdateTag",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmExtensions[].properties.provisionAfterExtensions",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmExtensions[].properties.enableAutomaticUpgrade",
        "2022-01-01",
        null,
      ],
      [
        "properties.vmExtensions[].properties.setupOrder",
        "2024-04-01",
        null,
      ],
      [
        "properties.vmManagedIdentity",
        "2021-05-01",
        null,
      ],
      [
        "properties.vmManagedIdentity.userAssignedIdentities",
        "2021-05-01",
        null,
      ],
      [
        "properties.isStateless",
        "2021-05-01",
        null,
      ],
      [
        "properties.multiplePlacementGroups",
        "2021-05-01",
        null,
      ],
      [
        "properties.frontendConfigurations",
        "2022-01-01",
        null,
      ],
      [
        "properties.frontendConfigurations[].ipAddressType",
        "2022-01-01",
        null,
      ],
      [
        "properties.frontendConfigurations[].loadBalancerBackendAddressPoolId",
        "2022-01-01",
        null,
      ],
      [
        "properties.frontendConfigurations[].loadBalancerInboundNatPoolId",
        "2022-01-01",
        null,
      ],
      [
        "properties.frontendConfigurations[].applicationGatewayBackendAddressPoolId",
        "2024-04-01",
        null,
      ],
      [
        "properties.networkSecurityRules",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].name",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].description",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].protocol",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].sourceAddressPrefixes",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].destinationAddressPrefixes",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].sourcePortRanges",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].destinationPortRanges",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].sourceAddressPrefix",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].destinationAddressPrefix",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].sourcePortRange",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].destinationPortRange",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].access",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].priority",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].direction",
        "2022-01-01",
        null,
      ],
      [
        "properties.additionalDataDisks",
        "2022-01-01",
        null,
      ],
      [
        "properties.additionalDataDisks[].lun",
        "2022-01-01",
        null,
      ],
      [
        "properties.additionalDataDisks[].diskSizeGB",
        "2022-01-01",
        null,
      ],
      [
        "properties.additionalDataDisks[].diskType",
        "2022-01-01",
        null,
      ],
      [
        "properties.additionalDataDisks[].diskLetter",
        "2022-01-01",
        null,
      ],
      [
        "properties.additionalDataDisks[].caching",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.additionalDataDisks[].writeAcceleratorEnabled",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.additionalDataDisks[].diskIOPSReadWrite",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.additionalDataDisks[].diskMBpsReadWrite",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.enableEncryptionAtHost",
        "2022-01-01",
        null,
      ],
      [
        "properties.enableAcceleratedNetworking",
        "2022-01-01",
        null,
      ],
      [
        "properties.useDefaultPublicLoadBalancer",
        "2022-01-01",
        null,
      ],
      [
        "properties.useTempDataDisk",
        "2022-01-01",
        null,
      ],
      [
        "properties.enableOverProvisioning",
        "2022-01-01",
        null,
      ],
      [
        "properties.zones",
        "2024-04-01",
        null,
      ],
      [
        "properties.isSpotVM",
        "2024-04-01",
        null,
      ],
      [
        "properties.hostGroupId",
        "2024-04-01",
        null,
      ],
      [
        "properties.useEphemeralOSDisk",
        "2024-04-01",
        null,
      ],
      [
        "properties.spotRestoreTimeout",
        "2024-04-01",
        null,
      ],
      [
        "properties.evictionPolicy",
        "2024-04-01",
        null,
      ],
      [
        "properties.vmImageResourceId",
        "2024-04-01",
        null,
      ],
      [
        "properties.subnetId",
        "2024-04-01",
        null,
      ],
      [
        "properties.vmSetupActions",
        "2024-04-01",
        null,
      ],
      [
        "properties.securityType",
        "2024-04-01",
        null,
      ],
      [
        "properties.securityEncryptionType",
        "2026-02-01",
        null,
      ],
      [
        "properties.secureBootEnabled",
        "2024-04-01",
        null,
      ],
      [
        "properties.enableNodePublicIP",
        "2024-04-01",
        null,
      ],
      [
        "properties.enableNodePublicIPv6",
        "2024-04-01",
        null,
      ],
      [
        "properties.vmSharedGalleryImageId",
        "2024-04-01",
        null,
      ],
      [
        "properties.natGatewayId",
        "2024-04-01",
        null,
      ],
      [
        "properties.natConfigurations",
        "2024-04-01",
        null,
      ],
      [
        "properties.natConfigurations[].backendPort",
        "2024-04-01",
        null,
      ],
      [
        "properties.natConfigurations[].frontendPortRangeStart",
        "2024-04-01",
        null,
      ],
      [
        "properties.natConfigurations[].frontendPortRangeEnd",
        "2024-04-01",
        null,
      ],
      [
        "properties.vmImagePlan",
        "2024-04-01",
        null,
      ],
      [
        "properties.vmImagePlan.name",
        "2024-04-01",
        null,
      ],
      [
        "properties.vmImagePlan.product",
        "2024-04-01",
        null,
      ],
      [
        "properties.vmImagePlan.promotionCode",
        "2024-04-01",
        null,
      ],
      [
        "properties.vmImagePlan.publisher",
        "2024-04-01",
        null,
      ],
      [
        "properties.serviceArtifactReferenceId",
        "2024-04-01",
        null,
      ],
      [
        "properties.dscpConfigurationId",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].name",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].enableAcceleratedNetworking",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].dscpConfiguration",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].dscpConfiguration.id",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].name",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].applicationGatewayBackendAddressPools",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].applicationGatewayBackendAddressPools[].id",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].loadBalancerBackendAddressPools",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].loadBalancerBackendAddressPools[].id",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].loadBalancerInboundNatPools",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].loadBalancerInboundNatPools[].id",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].subnet",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].subnet.id",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].privateIPAddressVersion",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].publicIPAddressConfiguration",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].publicIPAddressConfiguration.name",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].publicIPAddressConfiguration.ipTags",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].publicIPAddressConfiguration.ipTags[].ipTagType",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].publicIPAddressConfiguration.ipTags[].tag",
        "2024-04-01",
        null,
      ],
      [
        "properties.additionalNetworkInterfaceConfigurations[].ipConfigurations[].publicIPAddressConfiguration.publicIPAddressVersion",
        "2024-04-01",
        null,
      ],
      [
        "properties.computerNamePrefix",
        "2024-04-01",
        null,
      ],
      [
        "properties.vmApplications",
        "2026-02-01",
        null,
      ],
      [
        "properties.vmApplications[].configurationReference",
        "2026-02-01",
        null,
      ],
      [
        "properties.vmApplications[].enableAutomaticUpgrade",
        "2026-02-01",
        null,
      ],
      [
        "properties.vmApplications[].order",
        "2026-02-01",
        null,
      ],
      [
        "properties.vmApplications[].packageReferenceId",
        "2026-02-01",
        null,
      ],
      [
        "properties.vmApplications[].vmGalleryTags",
        "2026-02-01",
        null,
      ],
      [
        "properties.vmApplications[].treatFailureAsDeploymentFailure",
        "2026-02-01",
        null,
      ],
      [
        "properties.zoneBalance",
        "2026-02-01",
        null,
      ],
      [
        "properties.isOutboundOnly",
        "2026-02-01",
        null,
      ],
      [
        "properties.enableResilientEphemeralOsDisk",
        "2026-02-01",
        null,
      ],
      [
        "properties.scaleInPolicy",
        "2026-05-01-preview",
        null,
      ],
      [
        "properties.scaleInPolicy.mode",
        "2026-02-01",
        null,
      ],
      [
        "properties.proxyAgentSettings",
        "2026-05-01-preview",
        null,
      ],
      [
        "properties.proxyAgentSettings.enabled",
        "2026-02-01",
        null,
      ],
      [
        "properties.proxyAgentSettings.keyIncarnationId",
        "2026-02-01",
        null,
      ],
      [
        "properties.proxyAgentSettings.wireServer",
        "2026-02-01",
        null,
      ],
      [
        "properties.proxyAgentSettings.wireServer.mode",
        "2026-02-01",
        null,
      ],
      [
        "properties.proxyAgentSettings.wireServer.inVMAccessControlProfileReferenceId",
        "2026-02-01",
        null,
      ],
      [
        "properties.proxyAgentSettings.imds",
        "2026-02-01",
        null,
      ],
      [
        "properties.proxyAgentSettings.imds.mode",
        "2026-02-01",
        null,
      ],
      [
        "properties.proxyAgentSettings.imds.inVMAccessControlProfileReferenceId",
        "2026-02-01",
        null,
      ],
      [
        "properties.proxyAgentSettings.addProxyAgentExtension",
        "2026-02-01",
        null,
      ],
      [
        "properties.skuProfile",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.skuProfile.vmSizes",
        "2026-02-01",
        null,
      ],
      [
        "properties.skuProfile.vmSizes[].name",
        "2026-02-01",
        null,
      ],
      [
        "properties.skuProfile.vmSizes[].rank",
        "2026-02-01",
        null,
      ],
      [
        "properties.skuProfile.allocationStrategy",
        "2026-02-01",
        null,
      ],
      [
        "properties.dataDiskCaching",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.dataDiskWriteAcceleratorEnabled",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.dataDiskIOPSReadWrite",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.dataDiskMBpsReadWrite",
        "2026-09-01-preview",
        null,
      ],
      [
        "tags",
        "2021-05-01",
        null,
      ],
      [
        "sku",
        "2022-01-01",
        null,
      ],
      [
        "sku.name",
        "2022-01-01",
        null,
      ],
      [
        "sku.tier",
        "2022-01-01",
        null,
      ],
      [
        "sku.capacity",
        "2022-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EndpointRangeDescriptionInput = z.object({
  "startPort": z.number().int().describe("Starting port of a range of ports"),
  "endPort": z.number().int().describe("End port of a range of ports"),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Azure resource identifier.").nullish(),
});

const VaultCertificateInput = z.object({
  "certificateUrl": z.string().describe(
    "This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add).",
  ),
  "certificateStore": z.string().describe(
    "For Windows VMs, specifies the certificate store on the Virtual Machine to which the certificate should be added. The specified certificate store is implicitly in the LocalMachine account. For Linux VMs, the certificate file is placed under the /var/lib/waagent directory, with the file name {UppercaseThumbprint}.crt for the X509 certificate file and {UppercaseThumbprint}.prv for private key. Both of these files are .pem formatted.",
  ),
});

const VaultSecretGroupInput = z.object({
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing all of the certificates in VaultCertificates.",
  ),
  "vaultCertificates": z.array(VaultCertificateInput).describe(
    "The list of key vault references in SourceVault which contain certificates.",
  ),
});

const VMSSExtensionPropertiesInput = z.object({
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "settings": z.unknown().describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.unknown().describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "forceUpdateTag": z.string().describe(
    "If a value is provided and is different from the previous value, the extension handler will be forced to update even if the extension configuration has not changed.",
  ).nullish(),
  "provisionAfterExtensions": z.array(z.string()).describe(
    "Collection of extension names after which this extension needs to be provisioned.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.",
  ).nullish(),
  "setupOrder": z.array(z.string()).describe(
    "Indicates the setup order for the extension.",
  ).nullish(),
});

const VMSSExtensionInput = z.object({
  "name": z.string().describe("The name of the extension."),
  "properties": VMSSExtensionPropertiesInput.describe(
    "Describes the properties of a Virtual Machine Scale Set Extension.",
  ),
});

const VmManagedIdentityInput = z.object({
  "userAssignedIdentities": z.array(z.string()).describe(
    "The list of user identities associated with the virtual machine scale set under the node type. Each entry will be an ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const FrontendConfigurationInput = z.object({
  "ipAddressType": z.string().describe(
    "The IP address type of this frontend configuration. If omitted the default value is IPv4. Known values: IPv4, IPv6.",
  ).nullish(),
  "loadBalancerBackendAddressPoolId": z.string().describe(
    "The resource Id of the Load Balancer backend address pool that the VM instances of the node type are associated with. The format of the resource Id is '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/backendAddressPools/{backendAddressPoolName}'.",
  ).nullish(),
  "loadBalancerInboundNatPoolId": z.string().describe(
    "The resource Id of the Load Balancer inbound NAT pool that the VM instances of the node type are associated with. The format of the resource Id is '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/inboundNatPools/{inboundNatPoolName}'.",
  ).nullish(),
  "applicationGatewayBackendAddressPoolId": z.string().describe(
    "The resource Id of application gateway backend address pool. The format of the resource Id is '/subscriptions/<subscriptionId>/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/applicationGateways/{applicationGatewayName}/backendAddressPools/{backendAddressPoolName}'.",
  ).nullish(),
});

const NetworkSecurityRuleInput = z.object({
  "name": z.string().describe("Network security rule name."),
  "description": z.string().describe("Network security rule description.")
    .nullish(),
  "protocol": z.string().describe(
    "Network protocol this rule applies to. Known values: http, https, tcp, udp, icmp, ah, esp.",
  ),
  "sourceAddressPrefixes": z.array(z.string()).describe(
    "The CIDR or source IP ranges.",
  ).nullish(),
  "destinationAddressPrefixes": z.array(z.string()).describe(
    "The destination address prefixes. CIDR or destination IP ranges.",
  ).nullish(),
  "sourcePortRanges": z.array(z.string()).describe("The source port ranges.")
    .nullish(),
  "destinationPortRanges": z.array(z.string()).describe(
    "The destination port ranges.",
  ).nullish(),
  "sourceAddressPrefix": z.string().describe(
    "The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from.",
  ).nullish(),
  "destinationAddressPrefix": z.string().describe(
    "The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used.",
  ).nullish(),
  "sourcePortRange": z.string().describe(
    "The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "destinationPortRange": z.string().describe(
    "he destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "access": z.string().describe(
    "The network traffic is allowed or denied. Known values: allow, deny.",
  ),
  "priority": z.number().int().describe(
    "The priority of the rule. The value can be in the range 1000 to 3000. Values outside this range are reserved for Service Fabric ManagerCluster Resource Provider. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.",
  ),
  "direction": z.string().describe(
    "Network security rule direction. Known values: inbound, outbound.",
  ),
});

const VmssDataDiskInput = z.object({
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM. Lun 0 is reserved for the service fabric data disk.",
  ),
  "diskSizeGB": z.number().int().describe(
    "Disk size for each vm in the node type in GBs.",
  ),
  "diskType": z.string().describe(
    "Managed data disk type. Specifies the storage account type for the managed disk Known values: Standard_LRS, StandardSSD_LRS, Premium_LRS, PremiumV2_LRS, StandardSSD_ZRS, Premium_ZRS.",
  ),
  "diskLetter": z.string().describe(
    "Managed data disk letter. It can not use the reserved letter C or D and it can not change after created.",
  ),
  "caching": z.string().describe(
    "Specifies the caching requirements for the managed data disk. Possible values include: None, ReadOnly, ReadWrite. Known values: None, ReadOnly, ReadWrite.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether write accelerator should be enabled or disabled on the managed data disk.",
  ).nullish(),
  "diskIOPSReadWrite": z.number().int().describe(
    "Specifies the Read-Write IOPS for the managed data disk.",
  ).nullish(),
  "diskMBpsReadWrite": z.number().int().describe(
    "Specifies the bandwidth in MB per second for the managed data disk.",
  ).nullish(),
});

const NodeTypeNatConfigInput = z.object({
  "backendPort": z.number().int().describe(
    "The internal port for the NAT configuration.",
  ).nullish(),
  "frontendPortRangeStart": z.number().int().describe(
    "The port range start for the external endpoint.",
  ).nullish(),
  "frontendPortRangeEnd": z.number().int().describe(
    "The port range end for the external endpoint.",
  ).nullish(),
});

const VmImagePlanInput = z.object({
  "name": z.string().describe("The plan ID.").nullish(),
  "product": z.string().describe(
    "Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.",
  ).nullish(),
  "promotionCode": z.string().describe("The promotion code.").nullish(),
  "publisher": z.string().describe("The publisher ID.").nullish(),
});

const IpTagInput = z.object({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage."),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ),
});

const PublicIPAddressConfigurationInput = z.object({
  "name": z.string().describe("Name of the network interface."),
  "ipTags": z.array(IpTagInput).describe(
    "Specifies the list of IP tags associated with the public IP address.",
  ).nullish(),
  "publicIPAddressVersion": z.string().describe(
    "Specifies whether the IP configuration's public IP is IPv4 or IPv6. Default is IPv4. Known values: IPv4, IPv6.",
  ).nullish(),
});

const IpConfigurationInput = z.object({
  "name": z.string().describe("Name of the network interface."),
  "applicationGatewayBackendAddressPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to backend address pools of application gateways. A node type can reference backend address pools of multiple application gateways. Multiple node types cannot use the same application gateway.",
  ).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to backend address pools of load balancers. A node type can reference backend address pools of one public and one internal load balancer. Multiple node types cannot use the same basic sku load balancer.",
  ).nullish(),
  "loadBalancerInboundNatPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to inbound Nat pools of the load balancers. A node type can reference inbound nat pools of one public and one internal load balancer. Multiple node types cannot use the same basic sku load balancer.",
  ).nullish(),
  "subnet": SubResourceInput.describe(
    "Specifies the subnet of the network interface.",
  ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Specifies whether the IP configuration's private IP is IPv4 or IPv6. Default is IPv4. Known values: IPv4, IPv6.",
  ).nullish(),
  "publicIPAddressConfiguration": PublicIPAddressConfigurationInput.describe(
    "The public IP address configuration of the network interface.",
  ).nullish(),
});

const AdditionalNetworkInterfaceConfigurationInput = z.object({
  "name": z.string().describe("Name of the network interface."),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Specifies whether the network interface is accelerated networking-enabled.",
  ).nullish(),
  "dscpConfiguration": SubResourceInput.describe(
    "Specifies the DSCP configuration to apply to the network interface.",
  ).nullish(),
  "ipConfigurations": z.array(IpConfigurationInput).describe(
    "Specifies the IP configurations of the network interface.",
  ),
});

const VmApplicationInput = z.object({
  "configurationReference": z.string().describe(
    "Optional, Specifies the uri to an azure blob that will replace the default configuration for the package if provided.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "If set to true, when a new Gallery Application version is available in PIR/SIG, it will be automatically updated for the underlying VMSS.",
  ).nullish(),
  "order": z.number().int().describe(
    "Optional, Specifies the order in which the packages have to be installed.",
  ).nullish(),
  "packageReferenceId": z.string().describe(
    "Specifies the GalleryApplicationVersion resource id on the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{application}/versions/{version}.",
  ),
  "vmGalleryTags": z.string().describe(
    'Optional, Specifies a passthrough value for more generic context. Accepts a JSON-formatted string e.g. \'{"Tag1":"Value1","Tag2":"Value2"}\'.',
  ).nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().describe(
    "Optional, If true, any failure for any operation in the VmApplication will fail the deployment.",
  ).nullish(),
});

const ScaleInPolicyInput = z.object({
  "mode": z.string().describe(
    "The scale in policy mode for a node type. Known values: Default, OldestNodeFirst, NewestNodeFirst.",
  ).nullish(),
});

const HostEndpointSettingsInput = z.object({
  "mode": z.string().describe(
    "Specifies the execution mode. In Audit mode, the system acts as if it is enforcing the access control policy, including emitting access denial entries in the logs but it does not actually deny any requests to host endpoints. In Enforce mode, the system will enforce the access control and it is the recommended mode of operation.",
  ).nullish(),
  "inVMAccessControlProfileReferenceId": z.string().describe(
    "Specifies the InVMAccessControlProfileVersion resource id in the format of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{profile}/versions/{version}",
  ).nullish(),
});

const ProxyAgentSettingsInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether ProxyAgent feature should be enabled on the virtual machine or virtual machine scale set.",
  ).nullish(),
  "keyIncarnationId": z.number().int().describe(
    "Increasing the value of this property allows users to reset the key used for securing communication channel between guest and host.",
  ).nullish(),
  "wireServer": HostEndpointSettingsInput.describe(
    "Specifies the Wire Server endpoint settings while creating the virtual machine or virtual machine scale set.",
  ).nullish(),
  "imds": HostEndpointSettingsInput.describe(
    "Specifies the IMDS endpoint settings while creating the virtual machine or virtual machine scale set.",
  ).nullish(),
  "addProxyAgentExtension": z.boolean().describe(
    "Specify whether to implicitly install the ProxyAgent Extension. This option is currently applicable only for Linux Os.",
  ).nullish(),
});

const SkuProfileVmSizeInput = z.object({
  "name": z.string().describe(
    "The name of the VM size. For example, Standard_D2s_v3.",
  ),
  "rank": z.number().int().describe(
    "Specifies the rank or priority of the VM size when allocationStrategy is Prioritized. Lower values indicate higher priority.",
  ).nullish(),
});

const SkuProfileInput = z.object({
  "vmSizes": z.array(SkuProfileVmSizeInput).describe(
    "Specifies the VM sizes for the node type.",
  ),
  "allocationStrategy": z.string().describe(
    "Specifies the allocation strategy for the VM sizes in the sku profile. Known values: LowestPrice, CapacityOptimized, Prioritized.",
  ).nullish(),
});

const NodeTypePropertiesInput = z.object({
  "isPrimary": z.boolean().describe(
    "Indicates the Service Fabric system services for the cluster will run on this node type. This setting cannot be changed once the node type is created.",
  ),
  "vmInstanceCount": z.number().int().describe(
    "The number of nodes in the node type. **Values:** -1 - Use when auto scale rules are configured or sku.capacity is defined 0 - Not supported >0 - Use for manual scale.",
  ),
  "dataDiskSizeGB": z.number().int().describe(
    "Disk size for the managed disk attached to the vms on the node type in GBs.",
  ).nullish(),
  "dataDiskType": z.string().describe(
    "Managed data disk type. Specifies the storage account type for the managed disk Known values: Standard_LRS, StandardSSD_LRS, Premium_LRS, PremiumV2_LRS, StandardSSD_ZRS, Premium_ZRS.",
  ).nullish(),
  "dataDiskLetter": z.string().describe(
    "Managed data disk letter. It can not use the reserved letter C or D and it can not change after created.",
  ).nullish(),
  "placementProperties": z.record(z.string(), z.string().nullable()).describe(
    "The placement tags applied to nodes in the node type, which can be used to indicate where certain services (workload) should run.",
  ).nullish(),
  "capacities": z.record(z.string(), z.string().nullable()).describe(
    "The capacity tags applied to the nodes in the node type, the cluster resource manager uses these tags to understand how much resource a node has.",
  ).nullish(),
  "applicationPorts": EndpointRangeDescriptionInput.describe(
    "The range of ports from which cluster assigned port to Service Fabric applications.",
  ).nullish(),
  "ephemeralPorts": EndpointRangeDescriptionInput.describe(
    "The range of ephemeral ports that nodes in this node type should be configured with.",
  ).nullish(),
  "vmSize": z.string().describe(
    "The size of virtual machines in the pool. All virtual machines in a pool are the same size. For example, Standard_D3.",
  ).nullish(),
  "vmImagePublisher": z.string().describe(
    "The publisher of the Azure Virtual Machines Marketplace image. For example, Canonical or MicrosoftWindowsServer.",
  ).nullish(),
  "vmImageOffer": z.string().describe(
    "The offer type of the Azure Virtual Machines Marketplace image. For example, UbuntuServer or WindowsServer.",
  ).nullish(),
  "vmImageSku": z.string().describe(
    "The SKU of the Azure Virtual Machines Marketplace image. For example, 14.04.0-LTS or 2012-R2-Datacenter.",
  ).nullish(),
  "vmImageVersion": z.string().describe(
    "The version of the Azure Virtual Machines Marketplace image. A value of 'latest' can be specified to select the latest version of an image. If omitted, the default is 'latest'.",
  ).nullish(),
  "vmSecrets": z.array(VaultSecretGroupInput).describe(
    "The secrets to install in the virtual machines.",
  ).nullish(),
  "vmExtensions": z.array(VMSSExtensionInput).describe(
    "Set of extensions that should be installed onto the virtual machines.",
  ).nullish(),
  "vmManagedIdentity": VmManagedIdentityInput.describe(
    "Identities to assign to the virtual machine scale set under the node type.",
  ).nullish(),
  "isStateless": z.boolean().describe(
    "Indicates if the node type can only host Stateless workloads.",
  ).nullish(),
  "multiplePlacementGroups": z.boolean().describe(
    "Indicates if scale set associated with the node type can be composed of multiple placement groups.",
  ).nullish(),
  "frontendConfigurations": z.array(FrontendConfigurationInput).describe(
    "Indicates the node type uses its own frontend configurations instead of the default one for the cluster. This setting can only be specified for non-primary node types and can not be added or removed after the node type is created.",
  ).nullish(),
  "networkSecurityRules": z.array(NetworkSecurityRuleInput).describe(
    "The Network Security Rules for this node type. This setting can only be specified for node types that are configured with frontend configurations.",
  ).nullish(),
  "additionalDataDisks": z.array(VmssDataDiskInput).describe(
    "Additional managed data disks.",
  ).nullish(),
  "enableEncryptionAtHost": z.boolean().describe(
    "Enable or disable the Host Encryption for the virtual machines on the node type. This will enable the encryption for all the disks including Resource/Temp disk at host itself. Default: The Encryption at host will be disabled unless this property is set to true for the resource.",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Specifies whether the network interface is accelerated networking-enabled.",
  ).nullish(),
  "useDefaultPublicLoadBalancer": z.boolean().describe(
    "Specifies whether the use public load balancer. If not specified and the node type doesn't have its own frontend configuration, it will be attached to the default load balancer. If the node type uses its own Load balancer and useDefaultPublicLoadBalancer is true, then the frontend has to be an Internal Load Balancer. If the node type uses its own Load balancer and useDefaultPublicLoadBalancer is false or not set, then the custom load balancer must include a public load balancer to provide outbound connectivity.",
  ).nullish(),
  "useTempDataDisk": z.boolean().describe(
    "Specifies whether to use the temporary disk for the service fabric data root, in which case no managed data disk will be attached and the temporary disk will be used. It is only allowed for stateless node types.",
  ).nullish(),
  "enableOverProvisioning": z.boolean().describe(
    "Specifies whether the node type should be overprovisioned. It is only allowed for stateless node types.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "Specifies the availability zones where the node type would span across. If the cluster is not spanning across availability zones, initiates az migration for the cluster.",
  ).nullish(),
  "isSpotVM": z.boolean().describe(
    "Indicates whether the node type will be Spot Virtual Machines. Azure will allocate the VMs if there is capacity available and the VMs can be evicted at any time.",
  ).nullish(),
  "hostGroupId": z.string().describe(
    "Specifies the full host group resource Id. This property is used for deploying on azure dedicated hosts.",
  ).nullish(),
  "useEphemeralOSDisk": z.boolean().describe(
    "Indicates whether to use ephemeral os disk. The sku selected on the vmSize property needs to support this feature.",
  ).nullish(),
  "spotRestoreTimeout": z.string().describe(
    "Indicates the time duration after which the platform will not try to restore the VMSS SPOT instances specified as ISO 8601.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Specifies the eviction policy for virtual machines in a SPOT node type. Default is Delete. Known values: Delete, Deallocate.",
  ).nullish(),
  "vmImageResourceId": z.string().describe(
    "Indicates the resource id of the vm image. This parameter is used for custom vm image.",
  ).nullish(),
  "subnetId": z.string().describe(
    "Indicates the resource id of the subnet for the node type.",
  ).nullish(),
  "vmSetupActions": z.array(z.string()).describe(
    "Specifies the actions to be performed on the vms before bootstrapping the service fabric runtime.",
  ).nullish(),
  "securityType": z.string().describe(
    "Specifies the security type of the nodeType. Supported values include Standard, TrustedLaunch and ConfidentialVM. Known values: TrustedLaunch, Standard, ConfidentialVM.",
  ).nullish(),
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob and VMGuestStateOnly for encryption of just the VMGuestState blob. Note: It can be set for only Confidential VMs. Known values: DiskWithVMGuestState, VMGuestStateOnly.",
  ).nullish(),
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the nodeType. Can only be used with TrustedLaunch and ConfidentialVM SecurityType.",
  ).nullish(),
  "enableNodePublicIP": z.boolean().describe(
    "Specifies whether each node is allocated its own public IPv4 address. This is only supported on secondary node types with custom Load Balancers.",
  ).nullish(),
  "enableNodePublicIPv6": z.boolean().describe(
    "Specifies whether each node is allocated its own public IPv6 address. This is only supported on secondary node types with custom Load Balancers.",
  ).nullish(),
  "vmSharedGalleryImageId": z.string().describe(
    "Indicates the resource id of the vm shared galleries image. This parameter is used for custom vm image.",
  ).nullish(),
  "natGatewayId": z.string().describe(
    "Specifies the resource id of a NAT Gateway to attach to the subnet of this node type. Node type must use custom load balancer.",
  ).nullish(),
  "natConfigurations": z.array(NodeTypeNatConfigInput).describe(
    "Specifies the NAT configuration on default public Load Balancer for the node type. This is only supported for node types use the default public Load Balancer.",
  ).nullish(),
  "vmImagePlan": VmImagePlanInput.describe(
    "Specifies information about the marketplace image used to create the virtual machine. This element is only used for marketplace images. Before you can use a marketplace image from an API, you must enable the image for programmatic use. In the Azure portal, find the marketplace image that you want to use and then click Want to deploy programmatically, Get Started ->. Enter any required information and then click Save.",
  ).nullish(),
  "serviceArtifactReferenceId": z.string().describe(
    "Specifies the service artifact reference id used to set same image version for all virtual machines in the scale set when using 'latest' image version.",
  ).nullish(),
  "dscpConfigurationId": z.string().describe(
    "Specifies the resource id of the DSCP configuration to apply to the node type network interface.",
  ).nullish(),
  "additionalNetworkInterfaceConfigurations": z.array(
    AdditionalNetworkInterfaceConfigurationInput,
  ).describe(
    "Specifies the settings for any additional secondary network interfaces to attach to the node type.",
  ).nullish(),
  "computerNamePrefix": z.string().describe(
    "Specifies the computer name prefix. Limited to 9 characters. If specified, allows for a longer name to be specified for the node type name.",
  ).nullish(),
  "vmApplications": z.array(VmApplicationInput).describe(
    "Specifies the gallery applications that should be made available to the underlying VMSS.",
  ).nullish(),
  "zoneBalance": z.boolean().describe(
    "Setting this to true allows stateless node types to scale out without equal distribution across zones.",
  ).nullish(),
  "isOutboundOnly": z.boolean().describe(
    "Specifies the node type should be configured for only outbound traffic and not inbound traffic.",
  ).nullish(),
  "enableResilientEphemeralOsDisk": z.boolean().describe(
    "Specifies whether the node type should use a resilient ephemeral OS disk when using a supported SKU size. A resilient ephemeral OS disk provides improved reliability for ephemeral OS disks by enabling full caching.",
  ).nullish(),
  "scaleInPolicy": ScaleInPolicyInput.describe(
    "Specifies the scale in policy for the node type, which will be used when scale in happens on the cluster. If not specified, the default is Default which means the platform will decide which nodes to remove during scale in.",
  ).nullish(),
  "proxyAgentSettings": ProxyAgentSettingsInput.describe(
    "Specifies the settings for the proxy agent on the node type.",
  ).nullish(),
  "skuProfile": SkuProfileInput.describe(
    "Specifies the sku profile for the node type when vmSize is set to Mix. This allows specifying multiple VM sizes and an allocation strategy for Instance Mix scenarios.",
  ).nullish(),
  "dataDiskCaching": z.string().describe(
    "Specifies the caching requirements for the primary Service Fabric data disk. Possible values include: None, ReadOnly, ReadWrite. Known values: None, ReadOnly, ReadWrite.",
  ).nullish(),
  "dataDiskWriteAcceleratorEnabled": z.boolean().describe(
    "Specifies whether write accelerator should be enabled or disabled on the primary Service Fabric data disk.",
  ).nullish(),
  "dataDiskIOPSReadWrite": z.number().int().describe(
    "Specifies the Read-Write IOPS for the primary Service Fabric data disk.",
  ).nullish(),
  "dataDiskMBpsReadWrite": z.number().int().describe(
    "Specifies the bandwidth in MB per second for the primary Service Fabric data disk.",
  ).nullish(),
});

const NodeTypeSkuInput = z.object({
  "name": z.string().describe(
    "The sku name. Name is internally generated and is used in auto-scale scenarios. Property does not allow to be changed to other values than generated. To avoid deployment errors please omit the property.",
  ).nullish(),
  "tier": z.string().describe(
    "Specifies the tier of the node type. Possible Values: **Standard**",
  ).nullish(),
  "capacity": z.number().int().describe(
    "The number of nodes in the node type. If present in request it will override properties.vmInstanceCount.",
  ),
});

const EndpointRangeDescriptionCreate: z.ZodType = z.object({
  "startPort": z.number().int().nullish(),
  "endPort": z.number().int().nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VaultCertificateCreate: z.ZodType = z.object({
  "certificateUrl": z.string().nullish(),
  "certificateStore": z.string().nullish(),
});

const VaultSecretGroupCreate: z.ZodType = z.object({
  "sourceVault": SubResourceCreate.nullish(),
  "vaultCertificates": z.array(VaultCertificateCreate).nullish(),
});

const VMSSExtensionPropertiesCreate: z.ZodType = z.object({
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "settings": z.unknown().nullish(),
  "protectedSettings": z.unknown().nullish(),
  "forceUpdateTag": z.string().nullish(),
  "provisionAfterExtensions": z.array(z.string()).nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "setupOrder": z.array(z.string()).nullish(),
});

const VMSSExtensionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VMSSExtensionPropertiesCreate.nullish(),
});

const VmManagedIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentities": z.array(z.string()).nullish(),
});

const FrontendConfigurationCreate: z.ZodType = z.object({
  "ipAddressType": z.string().nullish(),
  "loadBalancerBackendAddressPoolId": z.string().nullish(),
  "loadBalancerInboundNatPoolId": z.string().nullish(),
  "applicationGatewayBackendAddressPoolId": z.string().nullish(),
});

const NetworkSecurityRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "protocol": z.string().nullish(),
  "sourceAddressPrefixes": z.array(z.string()).nullish(),
  "destinationAddressPrefixes": z.array(z.string()).nullish(),
  "sourcePortRanges": z.array(z.string()).nullish(),
  "destinationPortRanges": z.array(z.string()).nullish(),
  "sourceAddressPrefix": z.string().nullish(),
  "destinationAddressPrefix": z.string().nullish(),
  "sourcePortRange": z.string().nullish(),
  "destinationPortRange": z.string().nullish(),
  "access": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "direction": z.string().nullish(),
});

const VmssDataDiskCreate: z.ZodType = z.object({
  "lun": z.number().int().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "diskType": z.string().nullish(),
  "diskLetter": z.string().nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "diskIOPSReadWrite": z.number().int().nullish(),
  "diskMBpsReadWrite": z.number().int().nullish(),
});

const NodeTypeNatConfigCreate: z.ZodType = z.object({
  "backendPort": z.number().int().nullish(),
  "frontendPortRangeStart": z.number().int().nullish(),
  "frontendPortRangeEnd": z.number().int().nullish(),
});

const VmImagePlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "publisher": z.string().nullish(),
});

const IpTagCreate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
});

const PublicIPAddressConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "ipTags": z.array(IpTagCreate).nullish(),
  "publicIPAddressVersion": z.string().nullish(),
});

const IpConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "applicationGatewayBackendAddressPools": z.array(SubResourceCreate).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResourceCreate).nullish(),
  "loadBalancerInboundNatPools": z.array(SubResourceCreate).nullish(),
  "subnet": SubResourceCreate.nullish(),
  "privateIPAddressVersion": z.string().nullish(),
  "publicIPAddressConfiguration": PublicIPAddressConfigurationCreate.nullish(),
});

const AdditionalNetworkInterfaceConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "enableAcceleratedNetworking": z.boolean().nullish(),
  "dscpConfiguration": SubResourceCreate.nullish(),
  "ipConfigurations": z.array(IpConfigurationCreate).nullish(),
});

const VmApplicationCreate: z.ZodType = z.object({
  "configurationReference": z.string().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "order": z.number().int().nullish(),
  "packageReferenceId": z.string().nullish(),
  "vmGalleryTags": z.string().nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().nullish(),
});

const ScaleInPolicyCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const HostEndpointSettingsCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "inVMAccessControlProfileReferenceId": z.string().nullish(),
});

const ProxyAgentSettingsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "keyIncarnationId": z.number().int().nullish(),
  "wireServer": HostEndpointSettingsCreate.nullish(),
  "imds": HostEndpointSettingsCreate.nullish(),
  "addProxyAgentExtension": z.boolean().nullish(),
});

const SkuProfileVmSizeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "rank": z.number().int().nullish(),
});

const SkuProfileCreate: z.ZodType = z.object({
  "vmSizes": z.array(SkuProfileVmSizeCreate).nullish(),
  "allocationStrategy": z.string().nullish(),
});

const NodeTypePropertiesCreate: z.ZodType = z.object({
  "isPrimary": z.boolean().nullish(),
  "vmInstanceCount": z.number().int().nullish(),
  "dataDiskSizeGB": z.number().int().nullish(),
  "dataDiskType": z.string().nullish(),
  "dataDiskLetter": z.string().nullish(),
  "placementProperties": z.record(z.string(), z.string().nullable()).nullish(),
  "capacities": z.record(z.string(), z.string().nullable()).nullish(),
  "applicationPorts": EndpointRangeDescriptionCreate.nullish(),
  "ephemeralPorts": EndpointRangeDescriptionCreate.nullish(),
  "vmSize": z.string().nullish(),
  "vmImagePublisher": z.string().nullish(),
  "vmImageOffer": z.string().nullish(),
  "vmImageSku": z.string().nullish(),
  "vmImageVersion": z.string().nullish(),
  "vmSecrets": z.array(VaultSecretGroupCreate).nullish(),
  "vmExtensions": z.array(VMSSExtensionCreate).nullish(),
  "vmManagedIdentity": VmManagedIdentityCreate.nullish(),
  "isStateless": z.boolean().nullish(),
  "multiplePlacementGroups": z.boolean().nullish(),
  "frontendConfigurations": z.array(FrontendConfigurationCreate).nullish(),
  "networkSecurityRules": z.array(NetworkSecurityRuleCreate).nullish(),
  "additionalDataDisks": z.array(VmssDataDiskCreate).nullish(),
  "enableEncryptionAtHost": z.boolean().nullish(),
  "enableAcceleratedNetworking": z.boolean().nullish(),
  "useDefaultPublicLoadBalancer": z.boolean().nullish(),
  "useTempDataDisk": z.boolean().nullish(),
  "enableOverProvisioning": z.boolean().nullish(),
  "zones": z.array(z.string()).nullish(),
  "isSpotVM": z.boolean().nullish(),
  "hostGroupId": z.string().nullish(),
  "useEphemeralOSDisk": z.boolean().nullish(),
  "spotRestoreTimeout": z.string().nullish(),
  "evictionPolicy": z.string().nullish(),
  "vmImageResourceId": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "vmSetupActions": z.array(z.string()).nullish(),
  "securityType": z.string().nullish(),
  "securityEncryptionType": z.string().nullish(),
  "secureBootEnabled": z.boolean().nullish(),
  "enableNodePublicIP": z.boolean().nullish(),
  "enableNodePublicIPv6": z.boolean().nullish(),
  "vmSharedGalleryImageId": z.string().nullish(),
  "natGatewayId": z.string().nullish(),
  "natConfigurations": z.array(NodeTypeNatConfigCreate).nullish(),
  "vmImagePlan": VmImagePlanCreate.nullish(),
  "serviceArtifactReferenceId": z.string().nullish(),
  "dscpConfigurationId": z.string().nullish(),
  "additionalNetworkInterfaceConfigurations": z.array(
    AdditionalNetworkInterfaceConfigurationCreate,
  ).nullish(),
  "computerNamePrefix": z.string().nullish(),
  "vmApplications": z.array(VmApplicationCreate).nullish(),
  "zoneBalance": z.boolean().nullish(),
  "isOutboundOnly": z.boolean().nullish(),
  "enableResilientEphemeralOsDisk": z.boolean().nullish(),
  "scaleInPolicy": ScaleInPolicyCreate.nullish(),
  "proxyAgentSettings": ProxyAgentSettingsCreate.nullish(),
  "skuProfile": SkuProfileCreate.nullish(),
  "dataDiskCaching": z.string().nullish(),
  "dataDiskWriteAcceleratorEnabled": z.boolean().nullish(),
  "dataDiskIOPSReadWrite": z.number().int().nullish(),
  "dataDiskMBpsReadWrite": z.number().int().nullish(),
});

const NodeTypeSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const NodeTypeSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const FaultSimulationConstraintsInput = z.object({
  "expirationTime": z.string().describe(
    "The absolute expiration timestamp (UTC) after which this fault simulation should be stopped if it's still active.",
  ).nullish(),
});

const FaultSimulationContentInput = z.looseObject({
  "faultKind": z.string().describe(
    "The kind of fault to be simulated. Known values: Zone.",
  ),
  "force": z.boolean().describe(
    "Force the action to go through without any check on the cluster.",
  ).nullish(),
  "constraints": FaultSimulationConstraintsInput.describe(
    "Constraints for Fault Simulation action.",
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

const EndpointRangeDescription = z.looseObject({
  "startPort": z.number().int().describe("Starting port of a range of ports")
    .nullish(),
  "endPort": z.number().int().describe("End port of a range of ports")
    .nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Azure resource identifier.").nullish(),
});

const VaultCertificate = z.looseObject({
  "certificateUrl": z.string().describe(
    "This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add).",
  ).nullish(),
  "certificateStore": z.string().describe(
    "For Windows VMs, specifies the certificate store on the Virtual Machine to which the certificate should be added. The specified certificate store is implicitly in the LocalMachine account. For Linux VMs, the certificate file is placed under the /var/lib/waagent directory, with the file name {UppercaseThumbprint}.crt for the X509 certificate file and {UppercaseThumbprint}.prv for private key. Both of these files are .pem formatted.",
  ).nullish(),
});

const VaultSecretGroup = z.looseObject({
  "sourceVault": SubResource.describe(
    "The relative URL of the Key Vault containing all of the certificates in VaultCertificates.",
  ).nullish(),
  "vaultCertificates": z.array(VaultCertificate).describe(
    "The list of key vault references in SourceVault which contain certificates.",
  ).nullish(),
});

const VMSSExtensionProperties = z.looseObject({
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ).nullish(),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "settings": z.unknown().describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.unknown().describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "forceUpdateTag": z.string().describe(
    "If a value is provided and is different from the previous value, the extension handler will be forced to update even if the extension configuration has not changed.",
  ).nullish(),
  "provisionAfterExtensions": z.array(z.string()).describe(
    "Collection of extension names after which this extension needs to be provisioned.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.",
  ).nullish(),
  "setupOrder": z.array(z.string()).describe(
    "Indicates the setup order for the extension.",
  ).nullish(),
});

const VMSSExtension = z.looseObject({
  "name": z.string().describe("The name of the extension.").nullish(),
  "properties": VMSSExtensionProperties.describe(
    "Describes the properties of a Virtual Machine Scale Set Extension.",
  ).nullish(),
});

const VmManagedIdentity = z.looseObject({
  "userAssignedIdentities": z.array(z.string()).describe(
    "The list of user identities associated with the virtual machine scale set under the node type. Each entry will be an ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const FrontendConfiguration = z.looseObject({
  "ipAddressType": z.string().describe(
    "The IP address type of this frontend configuration. If omitted the default value is IPv4.",
  ).nullish(),
  "loadBalancerBackendAddressPoolId": z.string().describe(
    "The resource Id of the Load Balancer backend address pool that the VM instances of the node type are associated with. The format of the resource Id is '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/backendAddressPools/{backendAddressPoolName}'.",
  ).nullish(),
  "loadBalancerInboundNatPoolId": z.string().describe(
    "The resource Id of the Load Balancer inbound NAT pool that the VM instances of the node type are associated with. The format of the resource Id is '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/inboundNatPools/{inboundNatPoolName}'.",
  ).nullish(),
  "applicationGatewayBackendAddressPoolId": z.string().describe(
    "The resource Id of application gateway backend address pool. The format of the resource Id is '/subscriptions/<subscriptionId>/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/applicationGateways/{applicationGatewayName}/backendAddressPools/{backendAddressPoolName}'.",
  ).nullish(),
});

const NetworkSecurityRule = z.looseObject({
  "name": z.string().describe("Network security rule name.").nullish(),
  "description": z.string().describe("Network security rule description.")
    .nullish(),
  "protocol": z.string().describe("Network protocol this rule applies to.")
    .nullish(),
  "sourceAddressPrefixes": z.array(z.string()).describe(
    "The CIDR or source IP ranges.",
  ).nullish(),
  "destinationAddressPrefixes": z.array(z.string()).describe(
    "The destination address prefixes. CIDR or destination IP ranges.",
  ).nullish(),
  "sourcePortRanges": z.array(z.string()).describe("The source port ranges.")
    .nullish(),
  "destinationPortRanges": z.array(z.string()).describe(
    "The destination port ranges.",
  ).nullish(),
  "sourceAddressPrefix": z.string().describe(
    "The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from.",
  ).nullish(),
  "destinationAddressPrefix": z.string().describe(
    "The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used.",
  ).nullish(),
  "sourcePortRange": z.string().describe(
    "The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "destinationPortRange": z.string().describe(
    "he destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "access": z.string().describe("The network traffic is allowed or denied.")
    .nullish(),
  "priority": z.number().int().describe(
    "The priority of the rule. The value can be in the range 1000 to 3000. Values outside this range are reserved for Service Fabric ManagerCluster Resource Provider. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.",
  ).nullish(),
  "direction": z.string().describe("Network security rule direction.")
    .nullish(),
});

const VmssDataDisk = z.looseObject({
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM. Lun 0 is reserved for the service fabric data disk.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Disk size for each vm in the node type in GBs.",
  ).nullish(),
  "diskType": z.string().describe(
    "Managed data disk type. Specifies the storage account type for the managed disk",
  ).nullish(),
  "diskLetter": z.string().describe(
    "Managed data disk letter. It can not use the reserved letter C or D and it can not change after created.",
  ).nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements for the managed data disk. Possible values include: None, ReadOnly, ReadWrite.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether write accelerator should be enabled or disabled on the managed data disk.",
  ).nullish(),
  "diskIOPSReadWrite": z.number().int().describe(
    "Specifies the Read-Write IOPS for the managed data disk.",
  ).nullish(),
  "diskMBpsReadWrite": z.number().int().describe(
    "Specifies the bandwidth in MB per second for the managed data disk.",
  ).nullish(),
});

const NodeTypeNatConfig = z.looseObject({
  "backendPort": z.number().int().describe(
    "The internal port for the NAT configuration.",
  ).nullish(),
  "frontendPortRangeStart": z.number().int().describe(
    "The port range start for the external endpoint.",
  ).nullish(),
  "frontendPortRangeEnd": z.number().int().describe(
    "The port range end for the external endpoint.",
  ).nullish(),
});

const VmImagePlan = z.looseObject({
  "name": z.string().describe("The plan ID.").nullish(),
  "product": z.string().describe(
    "Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.",
  ).nullish(),
  "promotionCode": z.string().describe("The promotion code.").nullish(),
  "publisher": z.string().describe("The publisher ID.").nullish(),
});

const IpTag = z.looseObject({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ).nullish(),
});

const PublicIPAddressConfiguration = z.looseObject({
  "name": z.string().describe("Name of the network interface.").nullish(),
  "ipTags": z.array(IpTag).describe(
    "Specifies the list of IP tags associated with the public IP address.",
  ).nullish(),
  "publicIPAddressVersion": z.string().describe(
    "Specifies whether the IP configuration's public IP is IPv4 or IPv6. Default is IPv4.",
  ).nullish(),
});

const IpConfiguration = z.looseObject({
  "name": z.string().describe("Name of the network interface.").nullish(),
  "applicationGatewayBackendAddressPools": z.array(SubResource).describe(
    "Specifies an array of references to backend address pools of application gateways. A node type can reference backend address pools of multiple application gateways. Multiple node types cannot use the same application gateway.",
  ).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResource).describe(
    "Specifies an array of references to backend address pools of load balancers. A node type can reference backend address pools of one public and one internal load balancer. Multiple node types cannot use the same basic sku load balancer.",
  ).nullish(),
  "loadBalancerInboundNatPools": z.array(SubResource).describe(
    "Specifies an array of references to inbound Nat pools of the load balancers. A node type can reference inbound nat pools of one public and one internal load balancer. Multiple node types cannot use the same basic sku load balancer.",
  ).nullish(),
  "subnet": SubResource.describe(
    "Specifies the subnet of the network interface.",
  ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Specifies whether the IP configuration's private IP is IPv4 or IPv6. Default is IPv4.",
  ).nullish(),
  "publicIPAddressConfiguration": PublicIPAddressConfiguration.describe(
    "The public IP address configuration of the network interface.",
  ).nullish(),
});

const AdditionalNetworkInterfaceConfiguration = z.looseObject({
  "name": z.string().describe("Name of the network interface.").nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Specifies whether the network interface is accelerated networking-enabled.",
  ).nullish(),
  "dscpConfiguration": SubResource.describe(
    "Specifies the DSCP configuration to apply to the network interface.",
  ).nullish(),
  "ipConfigurations": z.array(IpConfiguration).describe(
    "Specifies the IP configurations of the network interface.",
  ).nullish(),
});

const VmApplication = z.looseObject({
  "configurationReference": z.string().describe(
    "Optional, Specifies the uri to an azure blob that will replace the default configuration for the package if provided.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "If set to true, when a new Gallery Application version is available in PIR/SIG, it will be automatically updated for the underlying VMSS.",
  ).nullish(),
  "order": z.number().int().describe(
    "Optional, Specifies the order in which the packages have to be installed.",
  ).nullish(),
  "packageReferenceId": z.string().describe(
    "Specifies the GalleryApplicationVersion resource id on the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{application}/versions/{version}.",
  ).nullish(),
  "vmGalleryTags": z.string().describe(
    'Optional, Specifies a passthrough value for more generic context. Accepts a JSON-formatted string e.g. \'{"Tag1":"Value1","Tag2":"Value2"}\'.',
  ).nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().describe(
    "Optional, If true, any failure for any operation in the VmApplication will fail the deployment.",
  ).nullish(),
});

const ScaleInPolicy = z.looseObject({
  "mode": z.string().describe("The scale in policy mode for a node type.")
    .nullish(),
});

const HostEndpointSettings = z.looseObject({
  "mode": z.string().describe(
    "Specifies the execution mode. In Audit mode, the system acts as if it is enforcing the access control policy, including emitting access denial entries in the logs but it does not actually deny any requests to host endpoints. In Enforce mode, the system will enforce the access control and it is the recommended mode of operation.",
  ).nullish(),
  "inVMAccessControlProfileReferenceId": z.string().describe(
    "Specifies the InVMAccessControlProfileVersion resource id in the format of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{profile}/versions/{version}",
  ).nullish(),
});

const ProxyAgentSettings = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether ProxyAgent feature should be enabled on the virtual machine or virtual machine scale set.",
  ).nullish(),
  "keyIncarnationId": z.number().int().describe(
    "Increasing the value of this property allows users to reset the key used for securing communication channel between guest and host.",
  ).nullish(),
  "wireServer": HostEndpointSettings.describe(
    "Specifies the Wire Server endpoint settings while creating the virtual machine or virtual machine scale set.",
  ).nullish(),
  "imds": HostEndpointSettings.describe(
    "Specifies the IMDS endpoint settings while creating the virtual machine or virtual machine scale set.",
  ).nullish(),
  "addProxyAgentExtension": z.boolean().describe(
    "Specify whether to implicitly install the ProxyAgent Extension. This option is currently applicable only for Linux Os.",
  ).nullish(),
});

const SkuProfileVmSize = z.looseObject({
  "name": z.string().describe(
    "The name of the VM size. For example, Standard_D2s_v3.",
  ).nullish(),
  "rank": z.number().int().describe(
    "Specifies the rank or priority of the VM size when allocationStrategy is Prioritized. Lower values indicate higher priority.",
  ).nullish(),
});

const SkuProfile = z.looseObject({
  "vmSizes": z.array(SkuProfileVmSize).describe(
    "Specifies the VM sizes for the node type.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "Specifies the allocation strategy for the VM sizes in the sku profile.",
  ).nullish(),
});

const NodeTypeProperties = z.looseObject({
  "isPrimary": z.boolean().describe(
    "Indicates the Service Fabric system services for the cluster will run on this node type. This setting cannot be changed once the node type is created.",
  ).nullish(),
  "vmInstanceCount": z.number().int().describe(
    "The number of nodes in the node type. **Values:** -1 - Use when auto scale rules are configured or sku.capacity is defined 0 - Not supported >0 - Use for manual scale.",
  ).nullish(),
  "dataDiskSizeGB": z.number().int().describe(
    "Disk size for the managed disk attached to the vms on the node type in GBs.",
  ).nullish(),
  "dataDiskType": z.string().describe(
    "Managed data disk type. Specifies the storage account type for the managed disk",
  ).nullish(),
  "dataDiskLetter": z.string().describe(
    "Managed data disk letter. It can not use the reserved letter C or D and it can not change after created.",
  ).nullish(),
  "placementProperties": z.record(z.string(), z.string().nullable()).describe(
    "The placement tags applied to nodes in the node type, which can be used to indicate where certain services (workload) should run.",
  ).nullish(),
  "capacities": z.record(z.string(), z.string().nullable()).describe(
    "The capacity tags applied to the nodes in the node type, the cluster resource manager uses these tags to understand how much resource a node has.",
  ).nullish(),
  "applicationPorts": EndpointRangeDescription.describe(
    "The range of ports from which cluster assigned port to Service Fabric applications.",
  ).nullish(),
  "ephemeralPorts": EndpointRangeDescription.describe(
    "The range of ephemeral ports that nodes in this node type should be configured with.",
  ).nullish(),
  "vmSize": z.string().describe(
    "The size of virtual machines in the pool. All virtual machines in a pool are the same size. For example, Standard_D3.",
  ).nullish(),
  "vmImagePublisher": z.string().describe(
    "The publisher of the Azure Virtual Machines Marketplace image. For example, Canonical or MicrosoftWindowsServer.",
  ).nullish(),
  "vmImageOffer": z.string().describe(
    "The offer type of the Azure Virtual Machines Marketplace image. For example, UbuntuServer or WindowsServer.",
  ).nullish(),
  "vmImageSku": z.string().describe(
    "The SKU of the Azure Virtual Machines Marketplace image. For example, 14.04.0-LTS or 2012-R2-Datacenter.",
  ).nullish(),
  "vmImageVersion": z.string().describe(
    "The version of the Azure Virtual Machines Marketplace image. A value of 'latest' can be specified to select the latest version of an image. If omitted, the default is 'latest'.",
  ).nullish(),
  "vmSecrets": z.array(VaultSecretGroup).describe(
    "The secrets to install in the virtual machines.",
  ).nullish(),
  "vmExtensions": z.array(VMSSExtension).describe(
    "Set of extensions that should be installed onto the virtual machines.",
  ).nullish(),
  "vmManagedIdentity": VmManagedIdentity.describe(
    "Identities to assign to the virtual machine scale set under the node type.",
  ).nullish(),
  "isStateless": z.boolean().describe(
    "Indicates if the node type can only host Stateless workloads.",
  ).nullish(),
  "multiplePlacementGroups": z.boolean().describe(
    "Indicates if scale set associated with the node type can be composed of multiple placement groups.",
  ).nullish(),
  "frontendConfigurations": z.array(FrontendConfiguration).describe(
    "Indicates the node type uses its own frontend configurations instead of the default one for the cluster. This setting can only be specified for non-primary node types and can not be added or removed after the node type is created.",
  ).nullish(),
  "networkSecurityRules": z.array(NetworkSecurityRule).describe(
    "The Network Security Rules for this node type. This setting can only be specified for node types that are configured with frontend configurations.",
  ).nullish(),
  "additionalDataDisks": z.array(VmssDataDisk).describe(
    "Additional managed data disks.",
  ).nullish(),
  "enableEncryptionAtHost": z.boolean().describe(
    "Enable or disable the Host Encryption for the virtual machines on the node type. This will enable the encryption for all the disks including Resource/Temp disk at host itself. Default: The Encryption at host will be disabled unless this property is set to true for the resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the node type resource.",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Specifies whether the network interface is accelerated networking-enabled.",
  ).nullish(),
  "useDefaultPublicLoadBalancer": z.boolean().describe(
    "Specifies whether the use public load balancer. If not specified and the node type doesn't have its own frontend configuration, it will be attached to the default load balancer. If the node type uses its own Load balancer and useDefaultPublicLoadBalancer is true, then the frontend has to be an Internal Load Balancer. If the node type uses its own Load balancer and useDefaultPublicLoadBalancer is false or not set, then the custom load balancer must include a public load balancer to provide outbound connectivity.",
  ).nullish(),
  "useTempDataDisk": z.boolean().describe(
    "Specifies whether to use the temporary disk for the service fabric data root, in which case no managed data disk will be attached and the temporary disk will be used. It is only allowed for stateless node types.",
  ).nullish(),
  "enableOverProvisioning": z.boolean().describe(
    "Specifies whether the node type should be overprovisioned. It is only allowed for stateless node types.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "Specifies the availability zones where the node type would span across. If the cluster is not spanning across availability zones, initiates az migration for the cluster.",
  ).nullish(),
  "isSpotVM": z.boolean().describe(
    "Indicates whether the node type will be Spot Virtual Machines. Azure will allocate the VMs if there is capacity available and the VMs can be evicted at any time.",
  ).nullish(),
  "hostGroupId": z.string().describe(
    "Specifies the full host group resource Id. This property is used for deploying on azure dedicated hosts.",
  ).nullish(),
  "useEphemeralOSDisk": z.boolean().describe(
    "Indicates whether to use ephemeral os disk. The sku selected on the vmSize property needs to support this feature.",
  ).nullish(),
  "spotRestoreTimeout": z.string().describe(
    "Indicates the time duration after which the platform will not try to restore the VMSS SPOT instances specified as ISO 8601.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Specifies the eviction policy for virtual machines in a SPOT node type. Default is Delete.",
  ).nullish(),
  "vmImageResourceId": z.string().describe(
    "Indicates the resource id of the vm image. This parameter is used for custom vm image.",
  ).nullish(),
  "subnetId": z.string().describe(
    "Indicates the resource id of the subnet for the node type.",
  ).nullish(),
  "vmSetupActions": z.array(z.string()).describe(
    "Specifies the actions to be performed on the vms before bootstrapping the service fabric runtime.",
  ).nullish(),
  "securityType": z.string().describe(
    "Specifies the security type of the nodeType. Supported values include Standard, TrustedLaunch and ConfidentialVM.",
  ).nullish(),
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob and VMGuestStateOnly for encryption of just the VMGuestState blob. Note: It can be set for only Confidential VMs.",
  ).nullish(),
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the nodeType. Can only be used with TrustedLaunch and ConfidentialVM SecurityType.",
  ).nullish(),
  "enableNodePublicIP": z.boolean().describe(
    "Specifies whether each node is allocated its own public IPv4 address. This is only supported on secondary node types with custom Load Balancers.",
  ).nullish(),
  "enableNodePublicIPv6": z.boolean().describe(
    "Specifies whether each node is allocated its own public IPv6 address. This is only supported on secondary node types with custom Load Balancers.",
  ).nullish(),
  "vmSharedGalleryImageId": z.string().describe(
    "Indicates the resource id of the vm shared galleries image. This parameter is used for custom vm image.",
  ).nullish(),
  "natGatewayId": z.string().describe(
    "Specifies the resource id of a NAT Gateway to attach to the subnet of this node type. Node type must use custom load balancer.",
  ).nullish(),
  "natConfigurations": z.array(NodeTypeNatConfig).describe(
    "Specifies the NAT configuration on default public Load Balancer for the node type. This is only supported for node types use the default public Load Balancer.",
  ).nullish(),
  "vmImagePlan": VmImagePlan.describe(
    "Specifies information about the marketplace image used to create the virtual machine. This element is only used for marketplace images. Before you can use a marketplace image from an API, you must enable the image for programmatic use. In the Azure portal, find the marketplace image that you want to use and then click Want to deploy programmatically, Get Started ->. Enter any required information and then click Save.",
  ).nullish(),
  "serviceArtifactReferenceId": z.string().describe(
    "Specifies the service artifact reference id used to set same image version for all virtual machines in the scale set when using 'latest' image version.",
  ).nullish(),
  "dscpConfigurationId": z.string().describe(
    "Specifies the resource id of the DSCP configuration to apply to the node type network interface.",
  ).nullish(),
  "additionalNetworkInterfaceConfigurations": z.array(
    AdditionalNetworkInterfaceConfiguration,
  ).describe(
    "Specifies the settings for any additional secondary network interfaces to attach to the node type.",
  ).nullish(),
  "computerNamePrefix": z.string().describe(
    "Specifies the computer name prefix. Limited to 9 characters. If specified, allows for a longer name to be specified for the node type name.",
  ).nullish(),
  "vmApplications": z.array(VmApplication).describe(
    "Specifies the gallery applications that should be made available to the underlying VMSS.",
  ).nullish(),
  "zoneBalance": z.boolean().describe(
    "Setting this to true allows stateless node types to scale out without equal distribution across zones.",
  ).nullish(),
  "isOutboundOnly": z.boolean().describe(
    "Specifies the node type should be configured for only outbound traffic and not inbound traffic.",
  ).nullish(),
  "enableResilientEphemeralOsDisk": z.boolean().describe(
    "Specifies whether the node type should use a resilient ephemeral OS disk when using a supported SKU size. A resilient ephemeral OS disk provides improved reliability for ephemeral OS disks by enabling full caching.",
  ).nullish(),
  "scaleInPolicy": ScaleInPolicy.describe(
    "Specifies the scale in policy for the node type, which will be used when scale in happens on the cluster. If not specified, the default is Default which means the platform will decide which nodes to remove during scale in.",
  ).nullish(),
  "proxyAgentSettings": ProxyAgentSettings.describe(
    "Specifies the settings for the proxy agent on the node type.",
  ).nullish(),
  "skuProfile": SkuProfile.describe(
    "Specifies the sku profile for the node type when vmSize is set to Mix. This allows specifying multiple VM sizes and an allocation strategy for Instance Mix scenarios.",
  ).nullish(),
  "dataDiskCaching": z.string().describe(
    "Specifies the caching requirements for the primary Service Fabric data disk. Possible values include: None, ReadOnly, ReadWrite.",
  ).nullish(),
  "dataDiskWriteAcceleratorEnabled": z.boolean().describe(
    "Specifies whether write accelerator should be enabled or disabled on the primary Service Fabric data disk.",
  ).nullish(),
  "dataDiskIOPSReadWrite": z.number().int().describe(
    "Specifies the Read-Write IOPS for the primary Service Fabric data disk.",
  ).nullish(),
  "dataDiskMBpsReadWrite": z.number().int().describe(
    "Specifies the bandwidth in MB per second for the primary Service Fabric data disk.",
  ).nullish(),
});

const NodeTypeSku = z.looseObject({
  "name": z.string().describe(
    "The sku name. Name is internally generated and is used in auto-scale scenarios. Property does not allow to be changed to other values than generated. To avoid deployment errors please omit the property.",
  ).nullish(),
  "tier": z.string().describe(
    "Specifies the tier of the node type. Possible Values: **Standard**",
  ).nullish(),
  "capacity": z.number().int().describe(
    "The number of nodes in the node type. If present in request it will override properties.vmInstanceCount.",
  ).nullish(),
});

const NodeType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the node type.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NodeTypeProperties.describe("The node type properties")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "sku": NodeTypeSku.describe("The node type sku.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": NodeTypePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": NodeTypeSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": NodeTypeSkuUpdate.nullish(),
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
    "Name of the managed-cluster-node-type (path parameter nodeTypeName).",
  ).optional(),
  "properties": NodeTypePropertiesInput.describe("The node type properties")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "sku": NodeTypeSkuInput.describe("The node type sku.").nullish(),
});

/** Swamp extension model for Microsoft.ServiceFabric/managedClusters/nodeTypes. Registered at `@swamp/azure/servicefabric/managed-cluster-node-type`. */
export const model = {
  type: "@swamp/azure/servicefabric/managed-cluster-node-type",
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
        "Microsoft.ServiceFabric/managedClusters/nodeTypes as last read from Azure",
      schema: NodeType,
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
        "A managed-cluster-node-type found by list, named from its ARM ID",
      schema: NodeType,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-cluster-node-type, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Service Fabric node type of a given managed cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-node-type is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update the configuration of a node type of a given managed cluster, only updating tags or capacity.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a Service Fabric node type of a given managed cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-cluster-node-type resources; each is stored as an item named from its ARM ID. Operations: listByManagedClusters.",
      arguments: z.object({
        listOperation: z.enum(["listByManagedClusters"]).default(
          "listByManagedClusters",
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
    "deallocate": {
      description:
        "Deallocates one or more nodes on the node type. It will disable the fabric nodes, trigger a shutdown on the VMs and release them from the cluster.",
      arguments: z.object({
        "nodes": z.array(z.string()).describe(
          "List of node names from the node type.",
        ).nullish(),
        "force": z.boolean().describe("Force the action to go through.")
          .nullish(),
        "updateType": z.string().describe(
          "Specifies the way the operation will be performed. Known values: Default, ByUpgradeDomain.",
        ).nullish(),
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
    "deleteNode": {
      description:
        "Deletes one or more nodes on the node type. It will disable the fabric nodes, trigger a delete on the VMs and removes the state from the cluster.",
      arguments: z.object({
        "nodes": z.array(z.string()).describe(
          "List of node names from the node type.",
        ).nullish(),
        "force": z.boolean().describe("Force the action to go through.")
          .nullish(),
        "updateType": z.string().describe(
          "Specifies the way the operation will be performed. Known values: Default, ByUpgradeDomain.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteNode"],
          "deleteNode",
          args,
          true,
        ),
    },
    "redeploy": {
      description:
        "Redeploys one or more nodes on the node type. It will disable the fabric nodes, trigger a shut down on the VMs, move them to a new node, and power them back on.",
      arguments: z.object({
        "nodes": z.array(z.string()).describe(
          "List of node names from the node type.",
        ).nullish(),
        "force": z.boolean().describe("Force the action to go through.")
          .nullish(),
        "updateType": z.string().describe(
          "Specifies the way the operation will be performed. Known values: Default, ByUpgradeDomain.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["redeploy"], "redeploy", args, true),
    },
    "reimage": {
      description:
        "Reimages one or more nodes on the node type. It will disable the fabric nodes, trigger a reimage on the VMs and activate the nodes back again.",
      arguments: z.object({
        "nodes": z.array(z.string()).describe(
          "List of node names from the node type.",
        ).nullish(),
        "force": z.boolean().describe("Force the action to go through.")
          .nullish(),
        "updateType": z.string().describe(
          "Specifies the way the operation will be performed. Known values: Default, ByUpgradeDomain.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reimage"], "reimage", args, true),
    },
    "reimageAllDisks": {
      description:
        "Reimages a single node on the node type, including its OS disk and all data disks.",
      arguments: z.object({
        "nodes": z.array(z.string()).describe(
          "The name of the node to reimage.",
        ).nullish(),
        "force": z.boolean().describe("Force the action to go through.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["reimageAllDisks"],
          "reimageAllDisks",
          args,
          true,
        ),
    },
    "restart": {
      description:
        "Restarts one or more nodes on the node type. It will disable the fabric nodes, trigger a restart on the VMs and activate the nodes back again.",
      arguments: z.object({
        "nodes": z.array(z.string()).describe(
          "List of node names from the node type.",
        ).nullish(),
        "force": z.boolean().describe("Force the action to go through.")
          .nullish(),
        "updateType": z.string().describe(
          "Specifies the way the operation will be performed. Known values: Default, ByUpgradeDomain.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "start": {
      description:
        "Starts one or more nodes on the node type. It will trigger an allocation of the fabric node if needed and activate them.",
      arguments: z.object({
        "nodes": z.array(z.string()).describe(
          "List of node names from the node type.",
        ).nullish(),
        "force": z.boolean().describe("Force the action to go through.")
          .nullish(),
        "updateType": z.string().describe(
          "Specifies the way the operation will be performed. Known values: Default, ByUpgradeDomain.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "startFaultSimulation": {
      description: "Starts a fault simulation on the node type.",
      arguments: z.object({
        "parameters": FaultSimulationContentInput.describe(
          "Parameters for Fault Simulation start action.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startFaultSimulation"],
          "startFaultSimulation",
          args,
          true,
        ),
    },
    "stopFaultSimulation": {
      description: "Stops a fault simulation on the node type.",
      arguments: z.object({
        "simulationId": z.string().describe(
          "unique identifier for the fault simulation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopFaultSimulation"],
          "stopFaultSimulation",
          args,
          true,
        ),
    },
    "getFaultSimulation": {
      description: "Gets a fault simulation by the simulationId.",
      arguments: z.object({
        "simulationId": z.string().describe(
          "unique identifier for the fault simulation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getFaultSimulation"],
          "getFaultSimulation",
          args,
          false,
        ),
    },
    "listFaultSimulation": {
      description:
        "Gets the list of recent fault simulations for the node type.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listFaultSimulation"],
          "listFaultSimulation",
          args,
          false,
        ),
    },
    "nodeTypeSkusList": {
      description: "Get a Service Fabric node type supported SKUs.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["nodeTypeSkusList"],
          "nodeTypeSkusList",
          args,
          false,
        ),
    },
  },
};
