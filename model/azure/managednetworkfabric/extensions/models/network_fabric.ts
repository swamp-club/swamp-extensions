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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/network-fabric
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/networkFabrics.
 *
 * The Network Fabric resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetworkFabric/networkFabrics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "provisionDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/provision",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "provision": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/provision",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "deprovisionDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/deprovision",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "deprovision": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/deprovision",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "upgradeDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/upgrade",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "version",
        "wire": "version",
      },
      {
        "arg": "action",
        "wire": "action",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "upgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/upgrade",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "version",
        "wire": "version",
      },
      {
        "arg": "action",
        "wire": "action",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "refreshConfigurationDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/refreshConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "refreshConfigurationDeprecatedV2": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/refreshConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "refreshConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/refreshConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "generateBaseConfiguration",
        "wire": "generateBaseConfiguration",
      },
      {
        "arg": "configurationRegenerationType",
        "wire": "configurationRegenerationType",
      },
      {
        "arg": "deviceTypes",
        "wire": "deviceTypes",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "updateWorkloadManagementBfdConfigurationDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/updateWorkloadManagementBfdConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "updateWorkloadManagementBfdConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/updateWorkloadManagementBfdConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "updateInfraManagementBfdConfigurationDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/updateInfraManagementBfdConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "updateInfraManagementBfdConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/updateInfraManagementBfdConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "validateConfigurationDeprecatedV2": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/validateConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "validateAction",
        "wire": "validateAction",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "validateConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/validateConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "validateAction",
        "wire": "validateAction",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "getTopologyDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/getTopology",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "getTopology": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/getTopology",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "commitConfigurationDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/commitConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "commitConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/commitConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "commitStage",
        "wire": "commitStage",
      },
      {
        "arg": "commitPolicy",
        "wire": "commitPolicy",
      },
      {
        "arg": "devices",
        "wire": "devices",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "commitBatchStatusDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/commitBatchStatus",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "commitBatchId",
        "wire": "commitBatchId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "commitBatchStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/commitBatchStatus",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "commitBatchId",
        "wire": "commitBatchId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "discardCommitBatchDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/discardCommitBatch",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "commitBatchId",
        "wire": "commitBatchId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "discardCommitBatch": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/discardCommitBatch",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "commitBatchId",
        "wire": "commitBatchId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "lockFabricDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/lockFabric",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "lockType",
        "wire": "lockType",
      },
      {
        "arg": "action",
        "wire": "action",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "lockFabric": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/lockFabric",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "lockType",
        "wire": "lockType",
      },
      {
        "arg": "action",
        "wire": "action",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "viewDeviceConfigurationDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/viewDeviceConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "viewDeviceConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/viewDeviceConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "armConfigurationDiffDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/armConfigurationDiff",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "armConfigurationDiff": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/armConfigurationDiff",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "rotatePasswords": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/rotatePasswords",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
    ],
  },
  "resyncPasswords": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/resyncPasswords",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
    ],
  },
  "rotateCertificates": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/rotateCertificates",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
    ],
  },
  "resyncCertificates": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/resyncCertificates",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedNetworkFabric",
    "resourceType": "networkFabrics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkFabricName": "name",
    },
    "knownApiVersions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-15",
        null,
      ],
      [
        "tags",
        "2023-06-15",
        null,
      ],
      [
        "location",
        "2023-06-15",
        null,
      ],
      [
        "properties",
        "2023-06-15",
        null,
      ],
      [
        "properties.annotation",
        "2023-06-15",
        null,
      ],
      [
        "properties.networkFabricSku",
        "2023-06-15",
        null,
      ],
      [
        "properties.fabricVersion",
        "2023-06-15",
        null,
      ],
      [
        "properties.storageAccountConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.storageAccountConfiguration.storageAccountId",
        "2025-07-15",
        null,
      ],
      [
        "properties.storageAccountConfiguration.storageAccountIdentity",
        "2025-07-15",
        null,
      ],
      [
        "properties.storageAccountConfiguration.storageAccountIdentity.identityType",
        "2025-07-15",
        null,
      ],
      [
        "properties.storageAccountConfiguration.storageAccountIdentity.userAssignedIdentityResourceId",
        "2025-07-15",
        null,
      ],
      [
        "properties.networkFabricControllerId",
        "2023-06-15",
        null,
      ],
      [
        "properties.rackCount",
        "2023-06-15",
        null,
      ],
      [
        "properties.serverCountPerRack",
        "2023-06-15",
        null,
      ],
      [
        "properties.ipv4Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.ipv6Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.fabricASN",
        "2023-06-15",
        null,
      ],
      [
        "properties.terminalServerConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.terminalServerConfiguration.username",
        "2023-06-15",
        null,
      ],
      [
        "properties.terminalServerConfiguration.password",
        "2023-06-15",
        null,
      ],
      [
        "properties.terminalServerConfiguration.serialNumber",
        "2023-06-15",
        null,
      ],
      [
        "properties.terminalServerConfiguration.primaryIpv4Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.terminalServerConfiguration.primaryIpv6Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.terminalServerConfiguration.secondaryIpv4Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.terminalServerConfiguration.secondaryIpv6Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.networkToNetworkInterconnectId",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.peeringOption",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionBProperties",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionBProperties.importRouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionBProperties.exportRouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionBProperties.routeTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionBProperties.routeTargets.importIpv4RouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionBProperties.routeTargets.importIpv6RouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionBProperties.routeTargets.exportIpv4RouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionBProperties.routeTargets.exportIpv6RouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionAProperties",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionAProperties.primaryIpv4Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionAProperties.primaryIpv6Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionAProperties.secondaryIpv4Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionAProperties.secondaryIpv6Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionAProperties.mtu",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionAProperties.vlanId",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionAProperties.peerASN",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionAProperties.bfdConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionAProperties.bfdConfiguration.intervalInMilliSeconds",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.infrastructureVpnConfiguration.optionAProperties.bfdConfiguration.multiplier",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.networkToNetworkInterconnectId",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.peeringOption",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionBProperties",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionBProperties.importRouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionBProperties.exportRouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionBProperties.routeTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionBProperties.routeTargets.importIpv4RouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionBProperties.routeTargets.importIpv6RouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionBProperties.routeTargets.exportIpv4RouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionBProperties.routeTargets.exportIpv6RouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionAProperties",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionAProperties.primaryIpv4Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionAProperties.primaryIpv6Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionAProperties.secondaryIpv4Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionAProperties.secondaryIpv6Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionAProperties.mtu",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionAProperties.vlanId",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionAProperties.peerASN",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionAProperties.bfdConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionAProperties.bfdConfiguration.intervalInMilliSeconds",
        "2023-06-15",
        null,
      ],
      [
        "properties.managementNetworkConfiguration.workloadVpnConfiguration.optionAProperties.bfdConfiguration.multiplier",
        "2023-06-15",
        null,
      ],
      [
        "properties.hardwareAlertThreshold",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAcls",
        "2025-07-15",
        null,
      ],
      [
        "properties.featureFlags",
        "2025-07-15",
        null,
      ],
      [
        "properties.featureFlags[].featureFlagName",
        "2025-07-15",
        null,
      ],
      [
        "properties.featureFlags[].featureFlagValue",
        "2025-07-15",
        null,
      ],
      [
        "properties.trustedIpPrefixes",
        "2025-07-15",
        null,
      ],
      [
        "properties.uniqueRdConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.uniqueRdConfiguration.uniqueRdConfigurationState",
        "2025-07-15",
        null,
      ],
      [
        "properties.uniqueRdConfiguration.nniDerivedUniqueRdConfigurationState",
        "2025-07-15",
        null,
      ],
      [
        "properties.storageArrayCount",
        "2025-07-15",
        null,
      ],
      [
        "properties.authorizedTransceiver",
        "2025-07-15",
        null,
      ],
      [
        "properties.authorizedTransceiver.vendor",
        "2025-07-15",
        null,
      ],
      [
        "properties.authorizedTransceiver.key",
        "2025-07-15",
        null,
      ],
      [
        "properties.qosConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.qosConfiguration.qosConfigurationState",
        "2025-07-15",
        null,
      ],
      [
        "properties.secretArchiveSettings",
        "2026-01-15-preview",
        null,
      ],
      [
        "properties.secretArchiveSettings.associatedIdentity",
        "2026-01-15-preview",
        null,
      ],
      [
        "properties.secretArchiveSettings.associatedIdentity.identityType",
        "2025-07-15",
        null,
      ],
      [
        "properties.secretArchiveSettings.associatedIdentity.userAssignedIdentityResourceId",
        "2025-07-15",
        null,
      ],
      [
        "properties.secretArchiveSettings.vaultUri",
        "2026-01-15-preview",
        null,
      ],
      [
        "properties.upgradeProfile",
        "2026-01-15-preview",
        null,
      ],
      [
        "properties.upgradeProfile[].preUpgradeProfile",
        "2025-07-15",
        null,
      ],
      [
        "properties.upgradeProfile[].preUpgradeProfile.maxEnteringMaintenanceTimeoutInSeconds",
        "2025-07-15",
        null,
      ],
      [
        "properties.upgradeProfile[].postUpgradeProfile",
        "2025-07-15",
        null,
      ],
      [
        "properties.upgradeProfile[].postUpgradeProfile.maxExitingMaintenanceTimeoutInSeconds",
        "2025-07-15",
        null,
      ],
      [
        "properties.upgradeProfile[].postUpgradeProfile.mlagReloadDelayTimeoutInSeconds",
        "2025-07-15",
        null,
      ],
      [
        "identity",
        "2025-07-15",
        null,
      ],
      [
        "identity.type",
        "2025-07-15",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-07-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentitySelectorInput = z.object({
  "identityType": z.string().describe(
    "The type of managed identity that is being selected. Known values: SystemAssignedIdentity, UserAssignedIdentity.",
  ),
  "userAssignedIdentityResourceId": z.string().describe(
    "The user assigned managed identity resource ID to use. Mutually exclusive with a system assigned identity type.",
  ).nullish(),
});

const StorageAccountConfigurationInput = z.object({
  "storageAccountId": z.string().describe(
    "Network Fabric storage account resource identifier.",
  ).nullish(),
  "storageAccountIdentity": IdentitySelectorInput.describe(
    "The selection of the managed identity to use with this storage account. The identity type must be either system assigned or user assigned.",
  ).nullish(),
});

const TerminalServerConfigurationInput = z.object({
  "username": z.string().describe(
    "Username for the terminal server connection.",
  ),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password for the terminal server connection.",
  ),
  "serialNumber": z.string().describe("Serial Number of Terminal server.")
    .nullish(),
  "primaryIpv4Prefix": z.string().describe("IPv4 Address Prefix."),
  "primaryIpv6Prefix": z.string().describe("IPv6 Address Prefix.").nullish(),
  "secondaryIpv4Prefix": z.string().describe("Secondary IPv4 Address Prefix."),
  "secondaryIpv6Prefix": z.string().describe("Secondary IPv6 Address Prefix.")
    .nullish(),
});

const RouteTargetInformationInput = z.object({
  "importIpv4RouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for incoming routes into CE.",
  ).nullish(),
  "importIpv6RouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for incoming routes from CE.",
  ).nullish(),
  "exportIpv4RouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for outgoing routes into CE.",
  ).nullish(),
  "exportIpv6RouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for outgoing routes from CE.",
  ).nullish(),
});

const VpnOptionBPropertiesInput = z.object({
  "importRouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for incoming routes into CE. This is for backward compatibility.",
  ).nullish(),
  "exportRouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for outgoing routes from CE. This is for backward compatibility.",
  ).nullish(),
  "routeTargets": RouteTargetInformationInput.describe(
    "Route Targets to be applied.",
  ).nullish(),
});

const BfdConfigurationInput = z.object({
  "intervalInMilliSeconds": z.number().int().describe(
    "Interval in milliseconds. Example: 300.",
  ).nullish(),
  "multiplier": z.number().int().describe(
    "Multiplier for the Bfd Configuration. Example: 5.",
  ).nullish(),
});

const VpnOptionAPropertiesInput = z.object({
  "primaryIpv4Prefix": z.string().describe("IPv4 Address Prefix.").nullish(),
  "primaryIpv6Prefix": z.string().describe("IPv6 Address Prefix.").nullish(),
  "secondaryIpv4Prefix": z.string().describe("Secondary IPv4 Address Prefix.")
    .nullish(),
  "secondaryIpv6Prefix": z.string().describe("Secondary IPv6 Address Prefix.")
    .nullish(),
  "mtu": z.number().int().describe("MTU to use for option A peering.")
    .nullish(),
  "vlanId": z.number().int().describe("Vlan Id.Example : 501"),
  "peerASN": z.number().int().describe("Peer ASN number.Example : 28"),
  "bfdConfiguration": BfdConfigurationInput.describe(
    "BFD Configuration properties.",
  ).nullish(),
});

const VpnConfigurationPropertiesInput = z.object({
  "networkToNetworkInterconnectId": z.string().describe(
    "ARM Resource ID of the Network To Network Interconnect.",
  ).nullish(),
  "peeringOption": z.string().describe(
    "Peering option list. Known values: OptionA, OptionB.",
  ),
  "optionBProperties": VpnOptionBPropertiesInput.describe("option B properties")
    .nullish(),
  "optionAProperties": VpnOptionAPropertiesInput.describe("option A properties")
    .nullish(),
});

const ManagementNetworkConfigurationPropertiesInput = z.object({
  "infrastructureVpnConfiguration": VpnConfigurationPropertiesInput.describe(
    "VPN Configuration properties.",
  ),
  "workloadVpnConfiguration": VpnConfigurationPropertiesInput.describe(
    "VPN Configuration properties.",
  ),
});

const FeatureFlagPropertiesInput = z.object({
  "featureFlagName": z.string().describe("Feature flag name.").nullish(),
  "featureFlagValue": z.string().describe("Feature flag value.").nullish(),
});

const UniqueRouteDistinguisherPropertiesInput = z.object({
  "uniqueRdConfigurationState": z.string().describe(
    "Unique Route Distinguisher configuration state. Default is Enabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "nniDerivedUniqueRdConfigurationState": z.string().describe(
    "NNI derived unique Route Distinguisher state. Default is Disabled. Known values: Enabled, Disabled.",
  ).nullish(),
});

const AuthorizedTransceiverPropertiesInput = z.object({
  "vendor": z.string().describe("Vendor of the transceiver.").nullish(),
  "key": z.string().describe("Key that must be configured on the fabric.")
    .nullish(),
});

const QosPropertiesInput = z.object({
  "qosConfigurationState": z.string().describe(
    "QoS configuration state. Default is Disabled. Known values: Disabled, Enabled.",
  ).nullish(),
});

const SecretArchiveSettingsInput = z.object({
  "associatedIdentity": IdentitySelectorInput.describe(
    "The selection of the managed identity to use with this vault URI. The identity type must be either system assigned or user assigned.",
  ),
  "vaultUri": z.string().describe(
    "The URI for the key vault used as the secret archive.",
  ),
});

const PreUpgradeProfilePropertiesInput = z.object({
  "maxEnteringMaintenanceTimeoutInSeconds": z.number().int().describe(
    "Maximum wait time in seconds for during the pre-upgrade process for devices in the network fabric to successfully move into maintenance mode.",
  ).nullish(),
});

const PostUpgradeProfilePropertiesInput = z.object({
  "maxExitingMaintenanceTimeoutInSeconds": z.number().int().describe(
    "Maximum wait time in seconds for during the post-upgrade process for devices in the network fabric to successfully move out of maintenance mode.",
  ).nullish(),
  "mlagReloadDelayTimeoutInSeconds": z.number().int().describe(
    "Maximum time in seconds to wait for MLAG reload delay on devices in the network fabric.",
  ).nullish(),
});

const UpgradeProfilePropertiesInput = z.object({
  "preUpgradeProfile": PreUpgradeProfilePropertiesInput.describe(
    "The pre-upgrade configuration parameters to be used by devices in the network fabric during device upgrade operations",
  ).nullish(),
  "postUpgradeProfile": PostUpgradeProfilePropertiesInput.describe(
    "The post-upgrade configuration parameters to be used by devices in the network fabric during device upgrade operations",
  ).nullish(),
});

const NetworkFabricPropertiesInput = z.object({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "networkFabricSku": z.string().describe(
    "Supported Network Fabric SKU.Example: Compute / Aggregate racks. Once the user chooses a particular SKU, only supported racks can be added to the Network Fabric. The SKU determines whether it is a single / multi rack Network Fabric. Set at create; cannot change.",
  ),
  "fabricVersion": z.string().describe("The version of Network Fabric.")
    .nullish(),
  "storageAccountConfiguration": StorageAccountConfigurationInput.describe(
    "Bring your own storage account configurations for Network Fabric.",
  ).nullish(),
  "networkFabricControllerId": z.string().describe(
    "Azure resource ID for the NetworkFabricController the NetworkFabric belongs. Set at create; cannot change.",
  ),
  "rackCount": z.number().int().describe(
    "Number of compute racks associated to Network Fabric.",
  ).nullish(),
  "serverCountPerRack": z.number().int().describe(
    "Number of servers.Possible values are from 1-16.",
  ),
  "ipv4Prefix": z.string().describe(
    "IPv4Prefix for Management Network. Example: 10.1.0.0/19.",
  ),
  "ipv6Prefix": z.string().describe(
    "IPv6Prefix for Management Network. Example: 3FFE:FFFF:0:CD40::/59",
  ).nullish(),
  "fabricASN": z.number().int().describe(
    "ASN of CE devices for CE/PE connectivity.",
  ),
  "terminalServerConfiguration": TerminalServerConfigurationInput.describe(
    "Network and credentials configuration currently applied to terminal server.",
  ),
  "managementNetworkConfiguration":
    ManagementNetworkConfigurationPropertiesInput.describe(
      "Configuration to be used to setup the management network.",
    ),
  "hardwareAlertThreshold": z.number().int().describe(
    "Hardware alert threshold percentage. Possible values are from 20 to 100.",
  ).nullish(),
  "controlPlaneAcls": z.array(z.string()).describe(
    "Control Plane Access Control List ARM resource IDs.",
  ).nullish(),
  "featureFlags": z.array(FeatureFlagPropertiesInput).describe(
    "NetworkFabric feature flag configuration information",
  ).nullish(),
  "trustedIpPrefixes": z.array(z.string()).describe(
    "Trusted IP Prefixes ARM resource IDs.",
  ).nullish(),
  "uniqueRdConfiguration": UniqueRouteDistinguisherPropertiesInput.describe(
    "Unique Route Distinguisher configuration",
  ).nullish(),
  "storageArrayCount": z.number().int().describe(
    "Number of Storage arrays associated with the Network Fabric.",
  ).nullish(),
  "authorizedTransceiver": AuthorizedTransceiverPropertiesInput.describe(
    "Authorized transciever configuration for NetworkFabric.",
  ).nullish(),
  "qosConfiguration": QosPropertiesInput.describe(
    "NetworkFabric QoS Configuration",
  ).nullish(),
  "secretArchiveSettings": SecretArchiveSettingsInput.describe(
    "The settings for a customer secret archive that may be used to hold copies of credentials for the Network Fabric.",
  ).nullish(),
  "upgradeProfile": z.array(UpgradeProfilePropertiesInput).describe(
    "The upgrade profile to be used by devices in the network fabric during device operations",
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

const IdentitySelectorPatchInput = z.object({
  "identityType": z.string().describe(
    "The type of managed identity that is being selected. Known values: SystemAssignedIdentity, UserAssignedIdentity.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "The user assigned managed identity resource ID to use. Mutually exclusive with a system assigned identity type.",
  ).nullish(),
});

const SecretArchivePatchSettingsInput = z.object({
  "associatedIdentity": IdentitySelectorPatchInput.describe(
    "The selection of the managed identity to use with this vault URI. The identity type must be either system assigned or user assigned.",
  ).nullish(),
  "vaultUri": z.string().describe(
    "The URI for the key vault used as the secret archive.",
  ).nullish(),
});

const PreUpgradeProfilePatchPropertiesInput = z.object({
  "maxEnteringMaintenanceTimeoutInSeconds": z.number().int().describe(
    "Maximum wait time in seconds for during the pre-upgrade process for devices in the network fabric to successfully move into maintenance mode.",
  ).nullish(),
});

const PostUpgradeProfilePatchPropertiesInput = z.object({
  "maxExitingMaintenanceTimeoutInSeconds": z.number().int().describe(
    "Maximum wait time in seconds for during the post-upgrade process for devices in the network fabric to successfully move out of maintenance mode.",
  ).nullish(),
  "mlagReloadDelayTimeoutInSeconds": z.number().int().describe(
    "Maximum time in seconds to wait for MLAG reload delay on devices in the network fabric.",
  ).nullish(),
});

const UpgradeProfilePropertiesPatchPropertiesInput = z.object({
  "preUpgradeProfile": PreUpgradeProfilePatchPropertiesInput.describe(
    "The pre-upgrade configuration parameters to be used by devices in the network fabric during device upgrade operations",
  ).nullish(),
  "postUpgradeProfile": PostUpgradeProfilePatchPropertiesInput.describe(
    "The post-upgrade configuration parameters to be used by devices in the network fabric during device upgrade operations",
  ).nullish(),
});

const IdentitySelectorCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const StorageAccountConfigurationCreate: z.ZodType = z.object({
  "storageAccountId": z.string().nullish(),
  "storageAccountIdentity": IdentitySelectorCreate.nullish(),
});

const TerminalServerConfigurationCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "serialNumber": z.string().nullish(),
  "primaryIpv4Prefix": z.string().nullish(),
  "primaryIpv6Prefix": z.string().nullish(),
  "secondaryIpv4Prefix": z.string().nullish(),
  "secondaryIpv6Prefix": z.string().nullish(),
});

const RouteTargetInformationCreate: z.ZodType = z.object({
  "importIpv4RouteTargets": z.array(z.string()).nullish(),
  "importIpv6RouteTargets": z.array(z.string()).nullish(),
  "exportIpv4RouteTargets": z.array(z.string()).nullish(),
  "exportIpv6RouteTargets": z.array(z.string()).nullish(),
});

const VpnOptionBPropertiesCreate: z.ZodType = z.object({
  "importRouteTargets": z.array(z.string()).nullish(),
  "exportRouteTargets": z.array(z.string()).nullish(),
  "routeTargets": RouteTargetInformationCreate.nullish(),
});

const BfdConfigurationCreate: z.ZodType = z.object({
  "intervalInMilliSeconds": z.number().int().nullish(),
  "multiplier": z.number().int().nullish(),
});

const VpnOptionAPropertiesCreate: z.ZodType = z.object({
  "primaryIpv4Prefix": z.string().nullish(),
  "primaryIpv6Prefix": z.string().nullish(),
  "secondaryIpv4Prefix": z.string().nullish(),
  "secondaryIpv6Prefix": z.string().nullish(),
  "mtu": z.number().int().nullish(),
  "vlanId": z.number().int().nullish(),
  "peerASN": z.number().int().nullish(),
  "bfdConfiguration": BfdConfigurationCreate.nullish(),
});

const VpnConfigurationPropertiesCreate: z.ZodType = z.object({
  "networkToNetworkInterconnectId": z.string().nullish(),
  "peeringOption": z.string().nullish(),
  "optionBProperties": VpnOptionBPropertiesCreate.nullish(),
  "optionAProperties": VpnOptionAPropertiesCreate.nullish(),
});

const ManagementNetworkConfigurationPropertiesCreate: z.ZodType = z.object({
  "infrastructureVpnConfiguration": VpnConfigurationPropertiesCreate.nullish(),
  "workloadVpnConfiguration": VpnConfigurationPropertiesCreate.nullish(),
});

const FeatureFlagPropertiesCreate: z.ZodType = z.object({
  "featureFlagName": z.string().nullish(),
  "featureFlagValue": z.string().nullish(),
});

const UniqueRouteDistinguisherPropertiesCreate: z.ZodType = z.object({
  "uniqueRdConfigurationState": z.string().nullish(),
  "nniDerivedUniqueRdConfigurationState": z.string().nullish(),
});

const AuthorizedTransceiverPropertiesCreate: z.ZodType = z.object({
  "vendor": z.string().nullish(),
  "key": z.string().nullish(),
});

const QosPropertiesCreate: z.ZodType = z.object({
  "qosConfigurationState": z.string().nullish(),
});

const SecretArchiveSettingsCreate: z.ZodType = z.object({
  "associatedIdentity": IdentitySelectorCreate.nullish(),
  "vaultUri": z.string().nullish(),
});

const PreUpgradeProfilePropertiesCreate: z.ZodType = z.object({
  "maxEnteringMaintenanceTimeoutInSeconds": z.number().int().nullish(),
});

const PostUpgradeProfilePropertiesCreate: z.ZodType = z.object({
  "maxExitingMaintenanceTimeoutInSeconds": z.number().int().nullish(),
  "mlagReloadDelayTimeoutInSeconds": z.number().int().nullish(),
});

const UpgradeProfilePropertiesCreate: z.ZodType = z.object({
  "preUpgradeProfile": PreUpgradeProfilePropertiesCreate.nullish(),
  "postUpgradeProfile": PostUpgradeProfilePropertiesCreate.nullish(),
});

const NetworkFabricPropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "networkFabricSku": z.string().nullish(),
  "fabricVersion": z.string().nullish(),
  "storageAccountConfiguration": StorageAccountConfigurationCreate.nullish(),
  "networkFabricControllerId": z.string().nullish(),
  "rackCount": z.number().int().nullish(),
  "serverCountPerRack": z.number().int().nullish(),
  "ipv4Prefix": z.string().nullish(),
  "ipv6Prefix": z.string().nullish(),
  "fabricASN": z.number().int().nullish(),
  "terminalServerConfiguration": TerminalServerConfigurationCreate.nullish(),
  "managementNetworkConfiguration":
    ManagementNetworkConfigurationPropertiesCreate.nullish(),
  "hardwareAlertThreshold": z.number().int().nullish(),
  "controlPlaneAcls": z.array(z.string()).nullish(),
  "featureFlags": z.array(FeatureFlagPropertiesCreate).nullish(),
  "trustedIpPrefixes": z.array(z.string()).nullish(),
  "uniqueRdConfiguration": UniqueRouteDistinguisherPropertiesCreate.nullish(),
  "storageArrayCount": z.number().int().nullish(),
  "authorizedTransceiver": AuthorizedTransceiverPropertiesCreate.nullish(),
  "qosConfiguration": QosPropertiesCreate.nullish(),
  "secretArchiveSettings": SecretArchiveSettingsCreate.nullish(),
  "upgradeProfile": z.array(UpgradeProfilePropertiesCreate).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const TerminalServerPatchConfigurationUpdate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "serialNumber": z.string().nullish(),
  "primaryIpv4Prefix": z.string().nullish(),
  "primaryIpv6Prefix": z.string().nullish(),
  "secondaryIpv4Prefix": z.string().nullish(),
  "secondaryIpv6Prefix": z.string().nullish(),
});

const RouteTargetPatchInformationUpdate: z.ZodType = z.object({
  "importIpv4RouteTargets": z.array(z.string()).nullish(),
  "importIpv6RouteTargets": z.array(z.string()).nullish(),
  "exportIpv4RouteTargets": z.array(z.string()).nullish(),
  "exportIpv6RouteTargets": z.array(z.string()).nullish(),
});

const VpnOptionBPatchPropertiesUpdate: z.ZodType = z.object({
  "importRouteTargets": z.array(z.string()).nullish(),
  "exportRouteTargets": z.array(z.string()).nullish(),
  "routeTargets": RouteTargetPatchInformationUpdate.nullish(),
});

const BfdPatchConfigurationUpdate: z.ZodType = z.object({
  "intervalInMilliSeconds": z.number().int().nullish(),
  "multiplier": z.number().int().nullish(),
});

const VpnOptionAPatchPropertiesUpdate: z.ZodType = z.object({
  "primaryIpv4Prefix": z.string().nullish(),
  "primaryIpv6Prefix": z.string().nullish(),
  "secondaryIpv4Prefix": z.string().nullish(),
  "secondaryIpv6Prefix": z.string().nullish(),
  "mtu": z.number().int().nullish(),
  "vlanId": z.number().int().nullish(),
  "peerASN": z.number().int().nullish(),
  "bfdConfiguration": BfdPatchConfigurationUpdate.nullish(),
});

const VpnConfigurationPatchablePropertiesUpdate: z.ZodType = z.object({
  "networkToNetworkInterconnectId": z.string().nullish(),
  "peeringOption": z.string().nullish(),
  "optionBProperties": VpnOptionBPatchPropertiesUpdate.nullish(),
  "optionAProperties": VpnOptionAPatchPropertiesUpdate.nullish(),
});

const ManagementNetworkPatchConfigurationUpdate: z.ZodType = z.object({
  "infrastructureVpnConfiguration": VpnConfigurationPatchablePropertiesUpdate
    .nullish(),
  "workloadVpnConfiguration": VpnConfigurationPatchablePropertiesUpdate
    .nullish(),
});

const IdentitySelectorPatchUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const StorageAccountPatchConfigurationUpdate: z.ZodType = z.object({
  "storageAccountId": z.string().nullish(),
  "storageAccountIdentity": IdentitySelectorPatchUpdate.nullish(),
});

const UniqueRouteDistinguisherPatchPropertiesUpdate: z.ZodType = z.object({
  "uniqueRdConfigurationState": z.string().nullish(),
  "nniDerivedUniqueRdConfigurationState": z.string().nullish(),
});

const QosPatchPropertiesUpdate: z.ZodType = z.object({
  "qosConfigurationState": z.string().nullish(),
});

const FeatureFlagPropertiesUpdate: z.ZodType = z.object({
  "featureFlagName": z.string().nullish(),
  "featureFlagValue": z.string().nullish(),
});

const AuthorizedTransceiverPatchPropertiesUpdate: z.ZodType = z.object({
  "vendor": z.string().nullish(),
  "key": z.string().nullish(),
});

const SecretArchivePatchSettingsUpdate: z.ZodType = z.object({
  "associatedIdentity": IdentitySelectorPatchUpdate.nullish(),
  "vaultUri": z.string().nullish(),
});

const PreUpgradeProfilePatchPropertiesUpdate: z.ZodType = z.object({
  "maxEnteringMaintenanceTimeoutInSeconds": z.number().int().nullish(),
});

const PostUpgradeProfilePatchPropertiesUpdate: z.ZodType = z.object({
  "maxExitingMaintenanceTimeoutInSeconds": z.number().int().nullish(),
  "mlagReloadDelayTimeoutInSeconds": z.number().int().nullish(),
});

const UpgradeProfilePropertiesPatchPropertiesUpdate: z.ZodType = z.object({
  "preUpgradeProfile": PreUpgradeProfilePatchPropertiesUpdate.nullish(),
  "postUpgradeProfile": PostUpgradeProfilePatchPropertiesUpdate.nullish(),
});

const NetworkFabricPatchPropertiesUpdate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "rackCount": z.number().int().nullish(),
  "serverCountPerRack": z.number().int().nullish(),
  "ipv4Prefix": z.string().nullish(),
  "ipv6Prefix": z.string().nullish(),
  "fabricASN": z.number().int().nullish(),
  "terminalServerConfiguration": TerminalServerPatchConfigurationUpdate
    .nullish(),
  "managementNetworkConfiguration": ManagementNetworkPatchConfigurationUpdate
    .nullish(),
  "storageAccountConfiguration": StorageAccountPatchConfigurationUpdate
    .nullish(),
  "hardwareAlertThreshold": z.number().int().nullish(),
  "controlPlaneAcls": z.array(z.string()).nullish(),
  "trustedIpPrefixes": z.array(z.string()).nullish(),
  "uniqueRdConfiguration": UniqueRouteDistinguisherPatchPropertiesUpdate
    .nullish(),
  "qosConfiguration": QosPatchPropertiesUpdate.nullish(),
  "featureFlags": z.array(FeatureFlagPropertiesUpdate).nullish(),
  "authorizedTransceiver": AuthorizedTransceiverPatchPropertiesUpdate.nullish(),
  "secretArchiveSettings": SecretArchivePatchSettingsUpdate.nullable()
    .nullish(),
  "upgradeProfile": z.array(UpgradeProfilePropertiesPatchPropertiesUpdate)
    .nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityPatchUpdate: z.ZodType = z.object({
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

const IdentitySelector = z.looseObject({
  "identityType": z.string().describe(
    "The type of managed identity that is being selected.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "The user assigned managed identity resource ID to use. Mutually exclusive with a system assigned identity type.",
  ).nullish(),
});

const StorageAccountConfiguration = z.looseObject({
  "storageAccountId": z.string().describe(
    "Network Fabric storage account resource identifier.",
  ).nullish(),
  "storageAccountIdentity": IdentitySelector.describe(
    "The selection of the managed identity to use with this storage account. The identity type must be either system assigned or user assigned.",
  ).nullish(),
});

const FabricLockProperties = z.looseObject({
  "lockState": z.string().describe("NetworkFabric Lock State.").nullish(),
  "lockType": z.string().describe("NetworkFabric Lock Type.").nullish(),
});

const SecretArchiveReference = z.looseObject({
  "keyVaultUri": z.string().describe(
    "A Uniform Resource Identifier (URI) for the secret in the key vault.",
  ).nullish(),
  "keyVaultId": z.string().describe(
    "The resource ID of the key vault containing the secret.",
  ).nullish(),
  "secretName": z.string().describe("The name of the secret in the key vault.")
    .nullish(),
  "secretVersion": z.string().describe(
    "The version of the secret in the key vault.",
  ).nullish(),
});

const SecretRotationStatus = z.looseObject({
  "lastRotationTime": z.string().describe(
    "The date and time when the secret was last changed.",
  ).nullish(),
  "synchronizationStatus": z.string().describe(
    "Whether the device has been configured with the latest version of the secret.",
  ).nullish(),
  "secretArchiveReference": SecretArchiveReference.describe(
    "Reference to the currently configured version of the secret in a key vault.",
  ).nullish(),
  "secretType": z.string().describe(
    "Identifies the secret according to its purpose.",
  ).nullish(),
});

const TerminalServerConfiguration = z.looseObject({
  "username": z.string().describe(
    "Username for the terminal server connection.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password for the terminal server connection.",
  ).nullish(),
  "serialNumber": z.string().describe("Serial Number of Terminal server.")
    .nullish(),
  "primaryIpv4Prefix": z.string().describe("IPv4 Address Prefix.").nullish(),
  "primaryIpv6Prefix": z.string().describe("IPv6 Address Prefix.").nullish(),
  "secondaryIpv4Prefix": z.string().describe("Secondary IPv4 Address Prefix.")
    .nullish(),
  "secondaryIpv6Prefix": z.string().describe("Secondary IPv6 Address Prefix.")
    .nullish(),
  "networkDeviceId": z.string().describe(
    "ARM Resource ID used for the NetworkDevice.",
  ).nullish(),
  "secretRotationStatus": z.array(SecretRotationStatus).describe(
    "Secret rotation status for the terminal server's secrets.",
  ).nullish(),
});

const RouteTargetInformation = z.looseObject({
  "importIpv4RouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for incoming routes into CE.",
  ).nullish(),
  "importIpv6RouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for incoming routes from CE.",
  ).nullish(),
  "exportIpv4RouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for outgoing routes into CE.",
  ).nullish(),
  "exportIpv6RouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for outgoing routes from CE.",
  ).nullish(),
});

const VpnOptionBProperties = z.looseObject({
  "importRouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for incoming routes into CE. This is for backward compatibility.",
  ).nullish(),
  "exportRouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for outgoing routes from CE. This is for backward compatibility.",
  ).nullish(),
  "routeTargets": RouteTargetInformation.describe(
    "Route Targets to be applied.",
  ).nullish(),
});

const BfdConfiguration = z.looseObject({
  "administrativeState": z.string().describe(
    "Administrative state of the BfdConfiguration. Example: Enabled | Disabled.",
  ).nullish(),
  "intervalInMilliSeconds": z.number().int().describe(
    "Interval in milliseconds. Example: 300.",
  ).nullish(),
  "multiplier": z.number().int().describe(
    "Multiplier for the Bfd Configuration. Example: 5.",
  ).nullish(),
});

const VpnOptionAProperties = z.looseObject({
  "primaryIpv4Prefix": z.string().describe("IPv4 Address Prefix.").nullish(),
  "primaryIpv6Prefix": z.string().describe("IPv6 Address Prefix.").nullish(),
  "secondaryIpv4Prefix": z.string().describe("Secondary IPv4 Address Prefix.")
    .nullish(),
  "secondaryIpv6Prefix": z.string().describe("Secondary IPv6 Address Prefix.")
    .nullish(),
  "mtu": z.number().int().describe("MTU to use for option A peering.")
    .nullish(),
  "vlanId": z.number().int().describe("Vlan Id.Example : 501").nullish(),
  "peerASN": z.number().int().describe("Peer ASN number.Example : 28")
    .nullish(),
  "bfdConfiguration": BfdConfiguration.describe("BFD Configuration properties.")
    .nullish(),
});

const VpnConfigurationProperties = z.looseObject({
  "networkToNetworkInterconnectId": z.string().describe(
    "ARM Resource ID of the Network To Network Interconnect.",
  ).nullish(),
  "administrativeState": z.string().describe(
    "Administrative state of the resource.",
  ).nullish(),
  "peeringOption": z.string().describe("Peering option list.").nullish(),
  "optionBProperties": VpnOptionBProperties.describe("option B properties")
    .nullish(),
  "optionAProperties": VpnOptionAProperties.describe("option A properties")
    .nullish(),
});

const ManagementNetworkConfigurationProperties = z.looseObject({
  "infrastructureVpnConfiguration": VpnConfigurationProperties.describe(
    "VPN Configuration properties.",
  ).nullish(),
  "workloadVpnConfiguration": VpnConfigurationProperties.describe(
    "VPN Configuration properties.",
  ).nullish(),
});

const FeatureFlagProperties = z.looseObject({
  "featureFlagName": z.string().describe("Feature flag name.").nullish(),
  "featureFlagValue": z.string().describe("Feature flag value.").nullish(),
});

const UniqueRouteDistinguisherProperties = z.looseObject({
  "uniqueRdConfigurationState": z.string().describe(
    "Unique Route Distinguisher configuration state. Default is Enabled.",
  ).nullish(),
  "uniqueRds": z.array(z.string()).describe(
    "List of Unique Route Distinguisher addresses.",
  ).nullish(),
  "nniDerivedUniqueRdConfigurationState": z.string().describe(
    "NNI derived unique Route Distinguisher state. Default is Disabled.",
  ).nullish(),
});

const SecretRotationSummary = z.looseObject({
  "activePasswordSetCount": z.number().int().describe(
    "The number of active password sets configured on the devices.",
  ).nullish(),
});

const LastOperationProperties = z.looseObject({
  "details": z.string().describe(
    "Details status of the last operation performed on the resource.",
  ).nullish(),
});

const AuthorizedTransceiverProperties = z.looseObject({
  "vendor": z.string().describe("Vendor of the transceiver.").nullish(),
  "key": z.string().describe("Key that must be configured on the fabric.")
    .nullish(),
});

const QosProperties = z.looseObject({
  "qosConfigurationState": z.string().describe(
    "QoS configuration state. Default is Disabled.",
  ).nullish(),
});

const SecretArchiveSettings = z.looseObject({
  "associatedIdentity": IdentitySelector.describe(
    "The selection of the managed identity to use with this vault URI. The identity type must be either system assigned or user assigned.",
  ).nullish(),
  "vaultUri": z.string().describe(
    "The URI for the key vault used as the secret archive.",
  ).nullish(),
});

const PreUpgradeProfileProperties = z.looseObject({
  "maxEnteringMaintenanceTimeoutInSeconds": z.number().int().describe(
    "Maximum wait time in seconds for during the pre-upgrade process for devices in the network fabric to successfully move into maintenance mode.",
  ).nullish(),
});

const PostUpgradeProfileProperties = z.looseObject({
  "maxExitingMaintenanceTimeoutInSeconds": z.number().int().describe(
    "Maximum wait time in seconds for during the post-upgrade process for devices in the network fabric to successfully move out of maintenance mode.",
  ).nullish(),
  "mlagReloadDelayTimeoutInSeconds": z.number().int().describe(
    "Maximum time in seconds to wait for MLAG reload delay on devices in the network fabric.",
  ).nullish(),
});

const UpgradeProfileProperties = z.looseObject({
  "preUpgradeProfile": PreUpgradeProfileProperties.describe(
    "The pre-upgrade configuration parameters to be used by devices in the network fabric during device upgrade operations",
  ).nullish(),
  "postUpgradeProfile": PostUpgradeProfileProperties.describe(
    "The post-upgrade configuration parameters to be used by devices in the network fabric during device upgrade operations",
  ).nullish(),
});

const NetworkFabricProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "networkFabricSku": z.string().describe(
    "Supported Network Fabric SKU.Example: Compute / Aggregate racks. Once the user chooses a particular SKU, only supported racks can be added to the Network Fabric. The SKU determines whether it is a single / multi rack Network Fabric.",
  ).nullish(),
  "fabricVersion": z.string().describe("The version of Network Fabric.")
    .nullish(),
  "routerIds": z.array(z.string()).describe("Array of router IDs.").nullish(),
  "storageAccountConfiguration": StorageAccountConfiguration.describe(
    "Bring your own storage account configurations for Network Fabric.",
  ).nullish(),
  "fabricLocks": z.array(FabricLockProperties).describe(
    "Network Fabric Lock details",
  ).nullish(),
  "networkFabricControllerId": z.string().describe(
    "Azure resource ID for the NetworkFabricController the NetworkFabric belongs.",
  ).nullish(),
  "rackCount": z.number().int().describe(
    "Number of compute racks associated to Network Fabric.",
  ).nullish(),
  "serverCountPerRack": z.number().int().describe(
    "Number of servers.Possible values are from 1-16.",
  ).nullish(),
  "ipv4Prefix": z.string().describe(
    "IPv4Prefix for Management Network. Example: 10.1.0.0/19.",
  ).nullish(),
  "ipv6Prefix": z.string().describe(
    "IPv6Prefix for Management Network. Example: 3FFE:FFFF:0:CD40::/59",
  ).nullish(),
  "fabricASN": z.number().int().describe(
    "ASN of CE devices for CE/PE connectivity.",
  ).nullish(),
  "networkBootstrapDeviceId": z.string().describe(
    "Azure resource ID for the NetworkBootstrapDevice belonging to this Network Fabric.",
  ).nullish(),
  "terminalServerConfiguration": TerminalServerConfiguration.describe(
    "Network and credentials configuration currently applied to terminal server.",
  ).nullish(),
  "managementNetworkConfiguration": ManagementNetworkConfigurationProperties
    .describe("Configuration to be used to setup the management network.")
    .nullish(),
  "racks": z.array(z.string()).describe(
    "List of NetworkRack resource IDs under the Network Fabric. The number of racks allowed depends on the Network Fabric SKU.",
  ).nullish(),
  "l2IsolationDomains": z.array(z.string()).describe(
    "List of L2 Isolation Domain resource IDs under the Network Fabric.",
  ).nullish(),
  "l3IsolationDomains": z.array(z.string()).describe(
    "List of L3 Isolation Domain resource IDs under the Network Fabric.",
  ).nullish(),
  "hardwareAlertThreshold": z.number().int().describe(
    "Hardware alert threshold percentage. Possible values are from 20 to 100.",
  ).nullish(),
  "controlPlaneAcls": z.array(z.string()).describe(
    "Control Plane Access Control List ARM resource IDs.",
  ).nullish(),
  "featureFlags": z.array(FeatureFlagProperties).describe(
    "NetworkFabric feature flag configuration information",
  ).nullish(),
  "trustedIpPrefixes": z.array(z.string()).describe(
    "Trusted IP Prefixes ARM resource IDs.",
  ).nullish(),
  "uniqueRdConfiguration": UniqueRouteDistinguisherProperties.describe(
    "Unique Route Distinguisher configuration",
  ).nullish(),
  "storageArrayCount": z.number().int().describe(
    "Number of Storage arrays associated with the Network Fabric.",
  ).nullish(),
  "activeCommitBatches": z.array(z.string()).describe(
    "Active commit batch identifiers",
  ).nullish(),
  "secretRotationSummary": SecretRotationSummary.describe(
    "Overview of secret rotation for the Network Fabric.",
  ).nullish(),
  "lastOperation": LastOperationProperties.describe(
    "Details of the last operation performed on the resource",
  ).nullish(),
  "authorizedTransceiver": AuthorizedTransceiverProperties.describe(
    "Authorized transciever configuration for NetworkFabric.",
  ).nullish(),
  "configurationState": z.string().describe(
    "Configuration state of the resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provides you the latest status of the NFC service, whether it is Accepted, updating, Succeeded or Failed. During this process, the states keep changing based on the status of NFC provisioning.",
  ).nullish(),
  "administrativeState": z.string().describe(
    "Administrative state of the resource.",
  ).nullish(),
  "operationalState": z.string().describe(
    "Operational state of networkFabric indicating if the resources of the fabric are reachable and services are available.",
  ).nullish(),
  "qosConfiguration": QosProperties.describe("NetworkFabric QoS Configuration")
    .nullish(),
  "secretArchiveSettings": SecretArchiveSettings.describe(
    "The settings for a customer secret archive that may be used to hold copies of credentials for the Network Fabric.",
  ).nullish(),
  "upgradeProfile": z.array(UpgradeProfileProperties).describe(
    "The upgrade profile to be used by devices in the network fabric during device operations",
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

const NetworkFabric = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Network Fabric.").nullish(),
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
  "properties": NetworkFabricProperties.describe("The NetworkFabric Properties")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkFabricPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NetworkFabricPatchPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityPatchUpdate.nullish(),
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
    "Name of the network-fabric (path parameter networkFabricName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "annotation": z.string().describe("Switch configuration description.")
      .nullish(),
    "networkFabricSku": z.string().describe(
      "Supported Network Fabric SKU.Example: Compute / Aggregate racks. Once the user chooses a particular SKU, only supported racks can be added to the Network Fabric. The SKU determines whether it is a single / multi rack Network Fabric. Set at create; cannot change.",
    ).nullish(),
    "fabricVersion": z.string().describe("The version of Network Fabric.")
      .nullish(),
    "storageAccountConfiguration": z.object({
      "storageAccountId": z.string().describe(
        "Network Fabric storage account resource identifier.",
      ).nullish(),
      "storageAccountIdentity": z.object({
        "identityType": z.string().describe(
          "The type of managed identity that is being selected. Known values: SystemAssignedIdentity, UserAssignedIdentity.",
        ).nullish(),
        "userAssignedIdentityResourceId": z.string().describe(
          "The user assigned managed identity resource ID to use. Mutually exclusive with a system assigned identity type.",
        ).nullish(),
      }).describe(
        "The selection of the managed identity to use with this storage account. The identity type must be either system assigned or user assigned.",
      ).nullish(),
    }).describe(
      "Bring your own storage account configurations for Network Fabric.",
    ).nullish(),
    "networkFabricControllerId": z.string().describe(
      "Azure resource ID for the NetworkFabricController the NetworkFabric belongs. Set at create; cannot change.",
    ).nullish(),
    "rackCount": z.number().int().describe(
      "Number of compute racks associated to Network Fabric.",
    ).nullish(),
    "serverCountPerRack": z.number().int().describe(
      "Number of servers.Possible values are from 1-16.",
    ).nullish(),
    "ipv4Prefix": z.string().describe(
      "IPv4Prefix for Management Network. Example: 10.1.0.0/19.",
    ).nullish(),
    "ipv6Prefix": z.string().describe(
      "IPv6Prefix for Management Network. Example: 3FFE:FFFF:0:CD40::/59",
    ).nullish(),
    "fabricASN": z.number().int().describe(
      "ASN of CE devices for CE/PE connectivity.",
    ).nullish(),
    "terminalServerConfiguration": z.object({
      "username": z.string().describe(
        "Username for the terminal server connection.",
      ).nullish(),
      "password": z.string().meta({ sensitive: true }).describe(
        "Password for the terminal server connection.",
      ).nullish(),
      "serialNumber": z.string().describe("Serial Number of Terminal server.")
        .nullish(),
      "primaryIpv4Prefix": z.string().describe("IPv4 Address Prefix.")
        .nullish(),
      "primaryIpv6Prefix": z.string().describe("IPv6 Address Prefix.")
        .nullish(),
      "secondaryIpv4Prefix": z.string().describe(
        "Secondary IPv4 Address Prefix.",
      ).nullish(),
      "secondaryIpv6Prefix": z.string().describe(
        "Secondary IPv6 Address Prefix.",
      ).nullish(),
    }).describe(
      "Network and credentials configuration currently applied to terminal server.",
    ).nullish(),
    "managementNetworkConfiguration": z.object({
      "infrastructureVpnConfiguration": z.object({
        "networkToNetworkInterconnectId": z.string().describe(
          "ARM Resource ID of the Network To Network Interconnect.",
        ).nullish(),
        "peeringOption": z.string().describe(
          "Peering option list. Known values: OptionA, OptionB.",
        ).nullish(),
        "optionBProperties": z.object({
          "importRouteTargets": z.array(z.string()).describe(
            "Route Targets to be applied for incoming routes into CE. This is for backward compatibility.",
          ).nullish(),
          "exportRouteTargets": z.array(z.string()).describe(
            "Route Targets to be applied for outgoing routes from CE. This is for backward compatibility.",
          ).nullish(),
          "routeTargets": z.object({
            "importIpv4RouteTargets": z.array(z.string()).describe(
              "Route Targets to be applied for incoming routes into CE.",
            ).nullish(),
            "importIpv6RouteTargets": z.array(z.string()).describe(
              "Route Targets to be applied for incoming routes from CE.",
            ).nullish(),
            "exportIpv4RouteTargets": z.array(z.string()).describe(
              "Route Targets to be applied for outgoing routes into CE.",
            ).nullish(),
            "exportIpv6RouteTargets": z.array(z.string()).describe(
              "Route Targets to be applied for outgoing routes from CE.",
            ).nullish(),
          }).describe("Route Targets to be applied.").nullish(),
        }).describe("option B properties").nullish(),
        "optionAProperties": z.object({
          "primaryIpv4Prefix": z.string().describe("IPv4 Address Prefix.")
            .nullish(),
          "primaryIpv6Prefix": z.string().describe("IPv6 Address Prefix.")
            .nullish(),
          "secondaryIpv4Prefix": z.string().describe(
            "Secondary IPv4 Address Prefix.",
          ).nullish(),
          "secondaryIpv6Prefix": z.string().describe(
            "Secondary IPv6 Address Prefix.",
          ).nullish(),
          "mtu": z.number().int().describe("MTU to use for option A peering.")
            .nullish(),
          "vlanId": z.number().int().describe("Vlan Id.Example : 501")
            .nullish(),
          "peerASN": z.number().int().describe("Peer ASN number.Example : 28")
            .nullish(),
          "bfdConfiguration": z.object({
            "intervalInMilliSeconds": z.number().int().describe(
              "Interval in milliseconds. Example: 300.",
            ).nullish(),
            "multiplier": z.number().int().describe(
              "Multiplier for the Bfd Configuration. Example: 5.",
            ).nullish(),
          }).describe("BFD Configuration properties.").nullish(),
        }).describe("option A properties").nullish(),
      }).describe("VPN Configuration properties.").nullish(),
      "workloadVpnConfiguration": z.object({
        "networkToNetworkInterconnectId": z.string().describe(
          "ARM Resource ID of the Network To Network Interconnect.",
        ).nullish(),
        "peeringOption": z.string().describe(
          "Peering option list. Known values: OptionA, OptionB.",
        ).nullish(),
        "optionBProperties": z.object({
          "importRouteTargets": z.array(z.string()).describe(
            "Route Targets to be applied for incoming routes into CE. This is for backward compatibility.",
          ).nullish(),
          "exportRouteTargets": z.array(z.string()).describe(
            "Route Targets to be applied for outgoing routes from CE. This is for backward compatibility.",
          ).nullish(),
          "routeTargets": z.object({
            "importIpv4RouteTargets": z.array(z.string()).describe(
              "Route Targets to be applied for incoming routes into CE.",
            ).nullish(),
            "importIpv6RouteTargets": z.array(z.string()).describe(
              "Route Targets to be applied for incoming routes from CE.",
            ).nullish(),
            "exportIpv4RouteTargets": z.array(z.string()).describe(
              "Route Targets to be applied for outgoing routes into CE.",
            ).nullish(),
            "exportIpv6RouteTargets": z.array(z.string()).describe(
              "Route Targets to be applied for outgoing routes from CE.",
            ).nullish(),
          }).describe("Route Targets to be applied.").nullish(),
        }).describe("option B properties").nullish(),
        "optionAProperties": z.object({
          "primaryIpv4Prefix": z.string().describe("IPv4 Address Prefix.")
            .nullish(),
          "primaryIpv6Prefix": z.string().describe("IPv6 Address Prefix.")
            .nullish(),
          "secondaryIpv4Prefix": z.string().describe(
            "Secondary IPv4 Address Prefix.",
          ).nullish(),
          "secondaryIpv6Prefix": z.string().describe(
            "Secondary IPv6 Address Prefix.",
          ).nullish(),
          "mtu": z.number().int().describe("MTU to use for option A peering.")
            .nullish(),
          "vlanId": z.number().int().describe("Vlan Id.Example : 501")
            .nullish(),
          "peerASN": z.number().int().describe("Peer ASN number.Example : 28")
            .nullish(),
          "bfdConfiguration": z.object({
            "intervalInMilliSeconds": z.number().int().describe(
              "Interval in milliseconds. Example: 300.",
            ).nullish(),
            "multiplier": z.number().int().describe(
              "Multiplier for the Bfd Configuration. Example: 5.",
            ).nullish(),
          }).describe("BFD Configuration properties.").nullish(),
        }).describe("option A properties").nullish(),
      }).describe("VPN Configuration properties.").nullish(),
    }).describe("Configuration to be used to setup the management network.")
      .nullish(),
    "hardwareAlertThreshold": z.number().int().describe(
      "Hardware alert threshold percentage. Possible values are from 20 to 100.",
    ).nullish(),
    "controlPlaneAcls": z.array(z.string()).describe(
      "Control Plane Access Control List ARM resource IDs.",
    ).nullish(),
    "featureFlags": z.array(FeatureFlagPropertiesInput).describe(
      "NetworkFabric feature flag configuration information",
    ).nullish(),
    "trustedIpPrefixes": z.array(z.string()).describe(
      "Trusted IP Prefixes ARM resource IDs.",
    ).nullish(),
    "uniqueRdConfiguration": z.object({
      "uniqueRdConfigurationState": z.string().describe(
        "Unique Route Distinguisher configuration state. Default is Enabled. Known values: Enabled, Disabled.",
      ).nullish(),
      "nniDerivedUniqueRdConfigurationState": z.string().describe(
        "NNI derived unique Route Distinguisher state. Default is Disabled. Known values: Enabled, Disabled.",
      ).nullish(),
    }).describe("Unique Route Distinguisher configuration").nullish(),
    "storageArrayCount": z.number().int().describe(
      "Number of Storage arrays associated with the Network Fabric.",
    ).nullish(),
    "authorizedTransceiver": z.object({
      "vendor": z.string().describe("Vendor of the transceiver.").nullish(),
      "key": z.string().describe("Key that must be configured on the fabric.")
        .nullish(),
    }).describe("Authorized transciever configuration for NetworkFabric.")
      .nullish(),
    "qosConfiguration": z.object({
      "qosConfigurationState": z.string().describe(
        "QoS configuration state. Default is Disabled. Known values: Disabled, Enabled.",
      ).nullish(),
    }).describe("NetworkFabric QoS Configuration").nullish(),
    "secretArchiveSettings": z.union([
      SecretArchiveSettingsInput,
      SecretArchivePatchSettingsInput.nullable(),
    ]).describe(
      "The settings for a customer secret archive that may be used to hold copies of credentials for the Network Fabric.",
    ).nullish(),
    "upgradeProfile": z.union([
      z.array(UpgradeProfilePropertiesInput),
      z.array(UpgradeProfilePropertiesPatchPropertiesInput),
    ]).describe(
      "The upgrade profile to be used by devices in the network fabric during device operations",
    ).nullish(),
  }).describe("The NetworkFabric Properties").nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable().nullable(),
    ).describe("The identities assigned to this resource by the user.")
      .nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/networkFabrics. Registered at `@swamp/azure/managednetworkfabric/network-fabric`. */
export const model = {
  type: "@swamp/azure/managednetworkfabric/network-fabric",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ManagedNetworkFabric/networkFabrics as last read from Azure",
      schema: NetworkFabric,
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
      description: "A network-fabric found by list, named from its ARM ID",
      schema: NetworkFabric,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-fabric, or converge it to the definition (PUT is idempotent).",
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
      description: "Get Network Fabric resource details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-fabric is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update certain properties of the Network Fabric resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete Network Fabric resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-fabric resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "provisionDeprecated": {
      description:
        "Provisions the underlying resources in the given Network Fabric instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["provisionDeprecated"],
          "provisionDeprecated",
          args,
          true,
        ),
    },
    "provision": {
      description:
        "Provisions the underlying resources in the given Network Fabric instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["provision"], "provision", args, true),
    },
    "deprovisionDeprecated": {
      description:
        "Deprovisions the underlying resources in the given Network Fabric instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deprovisionDeprecated"],
          "deprovisionDeprecated",
          args,
          true,
        ),
    },
    "deprovision": {
      description:
        "Deprovisions the underlying resources in the given Network Fabric instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deprovision"],
          "deprovision",
          args,
          true,
        ),
    },
    "upgradeDeprecated": {
      description:
        "Upgrades the version of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({
        "version": z.string().describe("Specify the version.").nullish(),
        "action": z.string().describe(
          "Action to be performed while upgrading the fabric. Known values: Start, Complete.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upgradeDeprecated"],
          "upgradeDeprecated",
          args,
          true,
        ),
    },
    "upgrade": {
      description:
        "Upgrades the version of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({
        "version": z.string().describe("Specify the version.").nullish(),
        "action": z.string().describe(
          "Action to be performed while upgrading the fabric. Known values: Start, Complete.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upgrade"], "upgrade", args, true),
    },
    "refreshConfigurationDeprecated": {
      description:
        "Refreshes the configuration of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshConfigurationDeprecated"],
          "refreshConfigurationDeprecated",
          args,
          true,
        ),
    },
    "refreshConfigurationDeprecatedV2": {
      description:
        "Refreshes the configuration of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshConfigurationDeprecatedV2"],
          "refreshConfigurationDeprecatedV2",
          args,
          true,
        ),
    },
    "refreshConfiguration": {
      description:
        "Refreshes the configuration of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({
        "generateBaseConfiguration": z.string().describe(
          "Indicates if base configuration needs to be generated afresh. Known values: Disabled, Enabled.",
        ).nullish(),
        "configurationRegenerationType": z.string().describe(
          "Type of configuration regeneration to be performed. Known values: Partial.",
        ).nullish(),
        "deviceTypes": z.array(z.string()).describe(
          "The types of devices for which the configuration needs to be refreshed. If not provided, configuration will be refreshed for all device types.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshConfiguration"],
          "refreshConfiguration",
          args,
          true,
        ),
    },
    "updateWorkloadManagementBfdConfigurationDeprecated": {
      description:
        "Updates the Workload Management BFD Configuration of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable, UnderMaintenance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateWorkloadManagementBfdConfigurationDeprecated"],
          "updateWorkloadManagementBfdConfigurationDeprecated",
          args,
          true,
        ),
    },
    "updateWorkloadManagementBfdConfiguration": {
      description:
        "Updates the Workload Management BFD Configuration of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable, UnderMaintenance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateWorkloadManagementBfdConfiguration"],
          "updateWorkloadManagementBfdConfiguration",
          args,
          true,
        ),
    },
    "updateInfraManagementBfdConfigurationDeprecated": {
      description:
        "Updates the Infra Management BFD Configuration of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable, UnderMaintenance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateInfraManagementBfdConfigurationDeprecated"],
          "updateInfraManagementBfdConfigurationDeprecated",
          args,
          true,
        ),
    },
    "updateInfraManagementBfdConfiguration": {
      description:
        "Updates the Infra Management BFD Configuration of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable, UnderMaintenance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateInfraManagementBfdConfiguration"],
          "updateInfraManagementBfdConfiguration",
          args,
          true,
        ),
    },
    "validateConfigurationDeprecatedV2": {
      description:
        "Validates the configuration of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({
        "validateAction": z.string().describe(
          "Validate action that to be performed Known values: Cabling, Configuration, Connectivity.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateConfigurationDeprecatedV2"],
          "validateConfigurationDeprecatedV2",
          args,
          true,
        ),
    },
    "validateConfiguration": {
      description:
        "Validates the configuration of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({
        "validateAction": z.string().describe(
          "Validate action that to be performed Known values: Cabling, Configuration, Connectivity.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateConfiguration"],
          "validateConfiguration",
          args,
          true,
        ),
    },
    "getTopologyDeprecated": {
      description:
        "Gets Topology of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getTopologyDeprecated"],
          "getTopologyDeprecated",
          args,
          false,
        ),
    },
    "getTopology": {
      description:
        "Gets Topology of the underlying resources in the given Network Fabric instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getTopology"],
          "getTopology",
          args,
          false,
        ),
    },
    "commitConfigurationDeprecated": {
      description:
        "Atomic update of the given Network Fabric instance. Sync update of NFA resources at Fabric level.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["commitConfigurationDeprecated"],
          "commitConfigurationDeprecated",
          args,
          true,
        ),
    },
    "commitConfiguration": {
      description:
        "Atomic update of the given Network Fabric instance. Sync update of NFA resources at Fabric level.",
      arguments: z.object({
        "commitStage": z.string().describe(
          "Commit stage Action to be performed. Known values: Start, Continue, Rollback.",
        ).nullish(),
        "commitPolicy": z.string().describe(
          "Commit configuration Policy. Supported policy is StageCEConfiguration, which indicates to prepare the configuration for the CE device type. Known values: StageCEConfiguration.",
        ).nullish(),
        "devices": z.array(z.string()).describe(
          "List of ARM resource IDs of devices to be included in the commit operation. Either CE1 or CE2 is allowed.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["commitConfiguration"],
          "commitConfiguration",
          args,
          true,
        ),
    },
    "commitBatchStatusDeprecated": {
      description: "Post action: Returns a status of commit batch operation.",
      arguments: z.object({
        "commitBatchId": z.string().describe(
          "Commit Batch Identifier. If not provided, the latest commit batch status will be returned.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["commitBatchStatusDeprecated"],
          "commitBatchStatusDeprecated",
          args,
          true,
        ),
    },
    "commitBatchStatus": {
      description: "Post action: Returns a status of commit batch operation.",
      arguments: z.object({
        "commitBatchId": z.string().describe(
          "Commit Batch Identifier. If not provided, the latest commit batch status will be returned.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["commitBatchStatus"],
          "commitBatchStatus",
          args,
          true,
        ),
    },
    "discardCommitBatchDeprecated": {
      description: "Post action: Discards a Batch operation in progress.",
      arguments: z.object({
        "commitBatchId": z.string().describe(
          "Commit Batch Identifier. If not provided, the latest commit batch status will be returned.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["discardCommitBatchDeprecated"],
          "discardCommitBatchDeprecated",
          args,
          true,
        ),
    },
    "discardCommitBatch": {
      description: "Post action: Discards a Batch operation in progress.",
      arguments: z.object({
        "commitBatchId": z.string().describe(
          "Commit Batch Identifier. If not provided, the latest commit batch status will be returned.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["discardCommitBatch"],
          "discardCommitBatch",
          args,
          true,
        ),
    },
    "lockFabricDeprecated": {
      description: "Post action: Triggers network fabric lock operation.",
      arguments: z.object({
        "lockType": z.string().describe(
          "Type of lock to be applied Known values: Administrative, Configuration.",
        ).nullish(),
        "action": z.string().describe(
          "Action to be performed on the lock Known values: Lock, Unlock.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["lockFabricDeprecated"],
          "lockFabricDeprecated",
          args,
          true,
        ),
    },
    "lockFabric": {
      description: "Post action: Triggers network fabric lock operation.",
      arguments: z.object({
        "lockType": z.string().describe(
          "Type of lock to be applied Known values: Administrative, Configuration.",
        ).nullish(),
        "action": z.string().describe(
          "Action to be performed on the lock Known values: Lock, Unlock.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["lockFabric"],
          "lockFabric",
          args,
          true,
        ),
    },
    "viewDeviceConfigurationDeprecated": {
      description:
        "Post action: Triggers view of network fabric configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["viewDeviceConfigurationDeprecated"],
          "viewDeviceConfigurationDeprecated",
          args,
          true,
        ),
    },
    "viewDeviceConfiguration": {
      description:
        "Post action: Triggers view of network fabric configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["viewDeviceConfiguration"],
          "viewDeviceConfiguration",
          args,
          true,
        ),
    },
    "armConfigurationDiffDeprecated": {
      description:
        "Post action: Triggers diff of NetworkFabric ARM Configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["armConfigurationDiffDeprecated"],
          "armConfigurationDiffDeprecated",
          args,
          true,
        ),
    },
    "armConfigurationDiff": {
      description:
        "Post action: Triggers diff of NetworkFabric ARM Configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["armConfigurationDiff"],
          "armConfigurationDiff",
          args,
          true,
        ),
    },
    "rotatePasswords": {
      description:
        "Creates new passwords, then updates the Terminal Server and Network Devices to use the new passwords.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rotatePasswords"],
          "rotatePasswords",
          args,
          true,
        ),
    },
    "resyncPasswords": {
      description:
        "Updates the Terminal Server and all Network Devices to use the latest passwords. Does not generate new passwords.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resyncPasswords"],
          "resyncPasswords",
          args,
          true,
        ),
    },
    "rotateCertificates": {
      description:
        "Creates new certificates, then updates the Network Devices to use the new certificates. Note that disabled devices cannot be updated and must be resynchronized with the new certificates once they are enabled.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rotateCertificates"],
          "rotateCertificates",
          args,
          true,
        ),
    },
    "resyncCertificates": {
      description:
        "Updates all Network Devices to use the latest certificates. Does not generate new certificates. Allows network devices missed during a previous certificate rotation to be brought back into sync.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resyncCertificates"],
          "resyncCertificates",
          args,
          true,
        ),
    },
  },
};
