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

// Auto-generated extension model for @swamp/azure/servicefabric/managed-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceFabric/managedClusters.
 *
 * The managed cluster resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters",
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/managedClusters",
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
  "getFaultSimulation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/getFaultSimulation",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/listFaultSimulation",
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
  "startFaultSimulation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/startFaultSimulation",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/stopFaultSimulation",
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
  "managedAzResiliencyStatusGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/getazresiliencystatus",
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
    ],
  },
  "postNoBody": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applyMaintenanceWindow",
    "lro": false,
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
    ],
  },
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applyMaintenanceWindow",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "startDateTime",
        "wire": "startDateTime",
      },
      {
        "arg": "duration",
        "wire": "duration",
      },
      {
        "arg": "timeZone",
        "wire": "timeZone",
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
    ],
  },
  "managedMaintenanceWindowStatusGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/getMaintenanceWindowStatus",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "managedClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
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
        "tags",
        "2021-05-01",
        null,
      ],
      [
        "location",
        "2021-05-01",
        null,
      ],
      [
        "properties",
        "2021-05-01",
        null,
      ],
      [
        "properties.dnsName",
        "2021-05-01",
        null,
      ],
      [
        "properties.clientConnectionPort",
        "2021-05-01",
        null,
      ],
      [
        "properties.httpGatewayConnectionPort",
        "2021-05-01",
        null,
      ],
      [
        "properties.adminUserName",
        "2021-05-01",
        null,
      ],
      [
        "properties.adminPassword",
        "2021-05-01",
        null,
      ],
      [
        "properties.loadBalancingRules",
        "2021-05-01",
        null,
      ],
      [
        "properties.loadBalancingRules[].frontendPort",
        "2021-05-01",
        null,
      ],
      [
        "properties.loadBalancingRules[].backendPort",
        "2021-05-01",
        null,
      ],
      [
        "properties.loadBalancingRules[].protocol",
        "2021-05-01",
        null,
      ],
      [
        "properties.loadBalancingRules[].probePort",
        "2021-05-01",
        null,
      ],
      [
        "properties.loadBalancingRules[].probeProtocol",
        "2021-05-01",
        null,
      ],
      [
        "properties.loadBalancingRules[].probeRequestPath",
        "2021-05-01",
        null,
      ],
      [
        "properties.loadBalancingRules[].loadDistribution",
        "2022-01-01",
        null,
      ],
      [
        "properties.allowRdpAccess",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkSecurityRules",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].name",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].description",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].protocol",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].sourceAddressPrefixes",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].destinationAddressPrefixes",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].sourcePortRanges",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].destinationPortRanges",
        "2021-05-01",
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
        "2021-05-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].priority",
        "2021-05-01",
        null,
      ],
      [
        "properties.networkSecurityRules[].direction",
        "2021-05-01",
        null,
      ],
      [
        "properties.clients",
        "2021-05-01",
        null,
      ],
      [
        "properties.clients[].isAdmin",
        "2021-05-01",
        null,
      ],
      [
        "properties.clients[].thumbprint",
        "2021-05-01",
        null,
      ],
      [
        "properties.clients[].commonName",
        "2021-05-01",
        null,
      ],
      [
        "properties.clients[].issuerThumbprint",
        "2021-05-01",
        null,
      ],
      [
        "properties.azureActiveDirectory",
        "2021-05-01",
        null,
      ],
      [
        "properties.azureActiveDirectory.tenantId",
        "2021-05-01",
        null,
      ],
      [
        "properties.azureActiveDirectory.clusterApplication",
        "2021-05-01",
        null,
      ],
      [
        "properties.azureActiveDirectory.clientApplication",
        "2021-05-01",
        null,
      ],
      [
        "properties.fabricSettings",
        "2021-05-01",
        null,
      ],
      [
        "properties.fabricSettings[].name",
        "2021-05-01",
        null,
      ],
      [
        "properties.fabricSettings[].parameters",
        "2021-05-01",
        null,
      ],
      [
        "properties.fabricSettings[].parameters[].name",
        "2021-05-01",
        null,
      ],
      [
        "properties.fabricSettings[].parameters[].value",
        "2021-05-01",
        null,
      ],
      [
        "properties.clusterCodeVersion",
        "2021-05-01",
        null,
      ],
      [
        "properties.clusterUpgradeMode",
        "2021-05-01",
        null,
      ],
      [
        "properties.clusterUpgradeCadence",
        "2021-05-01",
        null,
      ],
      [
        "properties.addonFeatures",
        "2021-05-01",
        null,
      ],
      [
        "properties.enableAutoOSUpgrade",
        "2021-05-01",
        null,
      ],
      [
        "properties.zonalResiliency",
        "2021-05-01",
        null,
      ],
      [
        "properties.applicationTypeVersionsCleanupPolicy",
        "2021-05-01",
        null,
      ],
      [
        "properties.applicationTypeVersionsCleanupPolicy.maxUnusedVersionsToKeep",
        "2021-05-01",
        null,
      ],
      [
        "properties.enableIpv6",
        "2022-01-01",
        null,
      ],
      [
        "properties.subnetId",
        "2022-01-01",
        null,
      ],
      [
        "properties.ipTags",
        "2022-01-01",
        null,
      ],
      [
        "properties.ipTags[].ipTagType",
        "2022-01-01",
        null,
      ],
      [
        "properties.ipTags[].tag",
        "2022-01-01",
        null,
      ],
      [
        "properties.enableServicePublicIP",
        "2022-01-01",
        null,
      ],
      [
        "properties.auxiliarySubnets",
        "2022-01-01",
        null,
      ],
      [
        "properties.auxiliarySubnets[].name",
        "2022-01-01",
        null,
      ],
      [
        "properties.auxiliarySubnets[].enableIpv6",
        "2022-01-01",
        null,
      ],
      [
        "properties.auxiliarySubnets[].privateEndpointNetworkPolicies",
        "2022-01-01",
        null,
      ],
      [
        "properties.auxiliarySubnets[].privateLinkServiceNetworkPolicies",
        "2022-01-01",
        null,
      ],
      [
        "properties.auxiliarySubnets[].networkSecurityGroupId",
        "2022-01-01",
        null,
      ],
      [
        "properties.serviceEndpoints",
        "2022-01-01",
        null,
      ],
      [
        "properties.serviceEndpoints[].service",
        "2022-01-01",
        null,
      ],
      [
        "properties.serviceEndpoints[].locations",
        "2022-01-01",
        null,
      ],
      [
        "properties.serviceEndpoints[].networkIdentifier",
        "2026-02-01",
        null,
      ],
      [
        "properties.zonalUpdateMode",
        "2024-04-01",
        null,
      ],
      [
        "properties.useCustomVnet",
        "2024-04-01",
        null,
      ],
      [
        "properties.publicIPPrefixId",
        "2024-04-01",
        null,
      ],
      [
        "properties.publicIPv6PrefixId",
        "2024-04-01",
        null,
      ],
      [
        "properties.ddosProtectionPlanId",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.forceRestart",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.healthPolicy",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.healthPolicy.maxPercentUnhealthyNodes",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.healthPolicy.maxPercentUnhealthyApplications",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.deltaHealthPolicy",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.deltaHealthPolicy.maxPercentDeltaUnhealthyNodes",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.deltaHealthPolicy.maxPercentUpgradeDomainDeltaUnhealthyNodes",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.deltaHealthPolicy.maxPercentDeltaUnhealthyApplications",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.monitoringPolicy",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.monitoringPolicy.healthCheckWaitDuration",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.monitoringPolicy.healthCheckStableDuration",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.monitoringPolicy.healthCheckRetryTimeout",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.monitoringPolicy.upgradeTimeout",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.monitoringPolicy.upgradeDomainTimeout",
        "2024-04-01",
        null,
      ],
      [
        "properties.upgradeDescription.upgradeReplicaSetCheckTimeout",
        "2024-04-01",
        null,
      ],
      [
        "properties.httpGatewayTokenAuthConnectionPort",
        "2024-04-01",
        null,
      ],
      [
        "properties.enableHttpGatewayExclusiveAuthMode",
        "2024-04-01",
        null,
      ],
      [
        "properties.autoGeneratedDomainNameLabelScope",
        "2026-02-01",
        null,
      ],
      [
        "properties.allocatedOutboundPorts",
        "2026-02-01",
        null,
      ],
      [
        "properties.VMImage",
        "2026-02-01",
        null,
      ],
      [
        "properties.enableOutboundOnlyNodeTypes",
        "2026-02-01",
        null,
      ],
      [
        "properties.skipManagedNsgAssignment",
        "2026-02-01",
        null,
      ],
      [
        "sku",
        "2021-05-01",
        null,
      ],
      [
        "sku.name",
        "2021-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LoadBalancingRuleInput = z.object({
  "frontendPort": z.number().int().describe(
    "The port for the external endpoint. Port numbers for each rule must be unique within the Load Balancer. Acceptable values are between 1 and 65534.",
  ),
  "backendPort": z.number().int().describe(
    "The port used for internal connections on the endpoint. Acceptable values are between 1 and 65535.",
  ),
  "protocol": z.string().describe(
    "The reference to the transport protocol used by the load balancing rule. Known values: tcp, udp.",
  ),
  "probePort": z.number().int().describe(
    "The prob port used by the load balancing rule. Acceptable values are between 1 and 65535.",
  ).nullish(),
  "probeProtocol": z.string().describe(
    "the reference to the load balancer probe used by the load balancing rule. Known values: tcp, http, https.",
  ),
  "probeRequestPath": z.string().describe(
    "The probe request path. Only supported for HTTP/HTTPS probes.",
  ).nullish(),
  "loadDistribution": z.string().describe(
    "The load distribution policy for this rule.",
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

const ClientCertificateInput = z.object({
  "isAdmin": z.boolean().describe(
    "Indicates if the client certificate has admin access to the cluster. Non admin clients can perform only read only operations on the cluster.",
  ),
  "thumbprint": z.string().describe("Certificate thumbprint.").nullish(),
  "commonName": z.string().describe("Certificate common name.").nullish(),
  "issuerThumbprint": z.string().describe(
    "Issuer thumbprint for the certificate. Only used together with CommonName.",
  ).nullish(),
});

const AzureActiveDirectoryInput = z.object({
  "tenantId": z.string().describe("Azure active directory tenant id.")
    .nullish(),
  "clusterApplication": z.string().describe(
    "Azure active directory cluster application id.",
  ).nullish(),
  "clientApplication": z.string().describe(
    "Azure active directory client application id.",
  ).nullish(),
});

const SettingsParameterDescriptionInput = z.object({
  "name": z.string().describe("The parameter name of fabric setting."),
  "value": z.string().describe("The parameter value of fabric setting."),
});

const SettingsSectionDescriptionInput = z.object({
  "name": z.string().describe("The section name of the fabric settings."),
  "parameters": z.array(SettingsParameterDescriptionInput).describe(
    "The collection of parameters in the section.",
  ),
});

const ApplicationTypeVersionsCleanupPolicyInput = z.object({
  "maxUnusedVersionsToKeep": z.number().int().describe(
    "Number of unused versions per application type to keep.",
  ),
});

const IpTagInput = z.object({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage."),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ),
});

const SubnetInput = z.object({
  "name": z.string().describe("Subnet name."),
  "enableIpv6": z.boolean().describe(
    "Indicates wether to enable Ipv6 or not. If not provided, it will take the same configuration as the cluster.",
  ).nullish(),
  "privateEndpointNetworkPolicies": z.string().describe(
    "Enable or Disable apply network policies on private end point in the subnet. Known values: enabled, disabled.",
  ).nullish(),
  "privateLinkServiceNetworkPolicies": z.string().describe(
    "Enable or Disable apply network policies on private link service in the subnet. Known values: enabled, disabled.",
  ).nullish(),
  "networkSecurityGroupId": z.string().describe(
    "Full resource id for the network security group.",
  ).nullish(),
});

const ServiceEndpointInput = z.object({
  "service": z.string().describe("The type of the endpoint service."),
  "locations": z.array(z.string()).describe("A list of locations.").nullish(),
  "networkIdentifier": z.string().describe(
    "Specifies the resource id of the service endpoint to be used in the cluster.",
  ).nullish(),
});

const ClusterHealthPolicyInput = z.object({
  "maxPercentUnhealthyNodes": z.number().int().describe(
    "The maximum allowed percentage of unhealthy nodes before reporting an error. For example, to allow 10% of nodes to be unhealthy, this value would be 10.\n\nThe percentage represents the maximum tolerated percentage of nodes that can be unhealthy before the cluster is considered in error.\nIf the percentage is respected but there is at least one unhealthy node, the health is evaluated as Warning.\nThe percentage is calculated by dividing the number of unhealthy nodes over the total number of nodes in the cluster.\nThe computation rounds up to tolerate one failure on small numbers of nodes. Default percentage is zero.\n\nIn large clusters, some nodes will always be down or out for repairs, so this percentage should be configured to tolerate that.",
  ),
  "maxPercentUnhealthyApplications": z.number().int().describe(
    "The maximum allowed percentage of unhealthy applications before reporting an error. For example, to allow 10% of applications to be unhealthy, this value would be 10.\n\nThe percentage represents the maximum tolerated percentage of applications that can be unhealthy before the cluster is considered in error.\nIf the percentage is respected but there is at least one unhealthy application, the health is evaluated as Warning.\nThis is calculated by dividing the number of unhealthy applications over the total number of application instances in the cluster, excluding applications of application types that are included in the ApplicationTypeHealthPolicyMap.\nThe computation rounds up to tolerate one failure on small numbers of applications. Default percentage is zero.",
  ),
});

const ClusterUpgradeDeltaHealthPolicyInput = z.object({
  "maxPercentDeltaUnhealthyNodes": z.number().int().describe(
    "The maximum allowed percentage of nodes health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the nodes at the beginning of upgrade and the state of the nodes at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion to make sure the global state of the cluster is within tolerated limits.",
  ),
  "maxPercentUpgradeDomainDeltaUnhealthyNodes": z.number().int().describe(
    "The maximum allowed percentage of upgrade domain nodes health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the upgrade domain nodes at the beginning of upgrade and the state of the upgrade domain nodes at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion for all completed upgrade domains to make sure the state of the upgrade domains is within tolerated limits.",
  ).nullish(),
  "maxPercentDeltaUnhealthyApplications": z.number().int().describe(
    "The maximum allowed percentage of applications health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the applications at the beginning of upgrade and the state of the applications at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion to make sure the global state of the cluster is within tolerated limits. System services are not included in this.\nNOTE: This value will overwrite the value specified in properties.UpgradeDescription.HealthPolicy.MaxPercentUnhealthyApplications",
  ).nullish(),
});

const ClusterMonitoringPolicyInput = z.object({
  "healthCheckWaitDuration": z.string().describe(
    "The length of time to wait after completing an upgrade domain before performing health checks. The duration can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ),
  "healthCheckStableDuration": z.string().describe(
    "The amount of time that the application or cluster must remain healthy before the upgrade proceeds to the next upgrade domain. The duration can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ),
  "healthCheckRetryTimeout": z.string().describe(
    "The amount of time to retry health evaluation when the application or cluster is unhealthy before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ),
  "upgradeTimeout": z.string().describe(
    "The amount of time the overall upgrade has to complete before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ),
  "upgradeDomainTimeout": z.string().describe(
    "The amount of time each upgrade domain has to complete before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ),
});

const ClusterUpgradePolicyInput = z.object({
  "forceRestart": z.boolean().describe(
    "If true, then processes are forcefully restarted during upgrade even when the code version has not changed (the upgrade only changes configuration or data).",
  ).nullish(),
  "healthPolicy": ClusterHealthPolicyInput.describe(
    "The cluster health policy defines a health policy used to evaluate the health of the cluster during a cluster upgrade.",
  ).nullish(),
  "deltaHealthPolicy": ClusterUpgradeDeltaHealthPolicyInput.describe(
    "The cluster delta health policy defines a health policy used to evaluate the health of the cluster during a cluster upgrade.",
  ).nullish(),
  "monitoringPolicy": ClusterMonitoringPolicyInput.describe(
    "The cluster monitoring policy describes the parameters for monitoring an upgrade in Monitored mode.",
  ).nullish(),
  "upgradeReplicaSetCheckTimeout": z.string().describe(
    "The maximum amount of time to block processing of an upgrade domain and prevent loss of availability when there are unexpected issues.\nWhen this timeout expires, processing of the upgrade domain will proceed regardless of availability loss issues.\nThe timeout is reset at the start of each upgrade domain. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.\nThis value must be between 00:00:00 and 49710.06:28:15 (unsigned 32 bit integer for seconds)",
  ).nullish(),
});

const ManagedClusterPropertiesInput = z.object({
  "dnsName": z.string().describe("The cluster dns name."),
  "clientConnectionPort": z.number().int().describe(
    "The port used for client connections to the cluster.",
  ).nullish(),
  "httpGatewayConnectionPort": z.number().int().describe(
    "The port used for HTTP connections to the cluster.",
  ).nullish(),
  "adminUserName": z.string().describe("VM admin user name."),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "VM admin user password.",
  ).nullish(),
  "loadBalancingRules": z.array(LoadBalancingRuleInput).describe(
    "Load balancing rules that are applied to the public load balancer of the cluster.",
  ).nullish(),
  "allowRdpAccess": z.boolean().describe(
    "Setting this to true enables RDP access to the VM. The default NSG rule opens RDP port to Internet which can be overridden with custom Network Security Rules. The default value for this setting is false.",
  ).nullish(),
  "networkSecurityRules": z.array(NetworkSecurityRuleInput).describe(
    "Custom Network Security Rules that are applied to the Virtual Network of the cluster.",
  ).nullish(),
  "clients": z.array(ClientCertificateInput).describe(
    "Client certificates that are allowed to manage the cluster.",
  ).nullish(),
  "azureActiveDirectory": AzureActiveDirectoryInput.describe(
    "The AAD authentication settings of the cluster.",
  ).nullish(),
  "fabricSettings": z.array(SettingsSectionDescriptionInput).describe(
    "The list of custom fabric settings to configure the cluster.",
  ).nullish(),
  "clusterCodeVersion": z.string().describe(
    "The Service Fabric runtime version of the cluster. This property is required when **clusterUpgradeMode** is set to 'Manual'. To get list of available Service Fabric versions for new clusters use [ClusterVersion API](./ClusterVersion.md). To get the list of available version for existing clusters use **availableClusterVersions**.",
  ).nullish(),
  "clusterUpgradeMode": z.string().describe(
    "The upgrade mode of the cluster when new Service Fabric runtime version is available. Known values: Automatic, Manual.",
  ).nullish(),
  "clusterUpgradeCadence": z.string().describe(
    "Indicates when new cluster runtime version upgrades will be applied after they are released. By default is Wave0. Only applies when **clusterUpgradeMode** is set to 'Automatic'. Known values: Wave0, Wave1, Wave2.",
  ).nullish(),
  "addonFeatures": z.array(z.string()).describe(
    "List of add-on features to enable on the cluster.",
  ).nullish(),
  "enableAutoOSUpgrade": z.boolean().describe(
    "Enables automatic OS upgrade for node types created using OS images with version 'latest'. The default value for this setting is false.",
  ).nullish(),
  "zonalResiliency": z.boolean().describe(
    "Indicates if the cluster has zone resiliency.",
  ).nullish(),
  "applicationTypeVersionsCleanupPolicy":
    ApplicationTypeVersionsCleanupPolicyInput.describe(
      "The policy used to clean up unused versions.",
    ).nullish(),
  "enableIpv6": z.boolean().describe(
    "Setting this to true creates IPv6 address space for the default VNet used by the cluster. This setting cannot be changed once the cluster is created. The default value for this setting is false.",
  ).nullish(),
  "subnetId": z.string().describe(
    "If specified, the node types for the cluster are created in this subnet instead of the default VNet. The **networkSecurityRules** specified for the cluster are also applied to this subnet. This setting cannot be changed once the cluster is created.",
  ).nullish(),
  "ipTags": z.array(IpTagInput).describe(
    "The list of IP tags associated with the default public IP address of the cluster.",
  ).nullish(),
  "enableServicePublicIP": z.boolean().describe(
    "Setting this to true will link the IPv4 address as the ServicePublicIP of the IPv6 address. It can only be set to True if IPv6 is enabled on the cluster.",
  ).nullish(),
  "auxiliarySubnets": z.array(SubnetInput).describe(
    "Auxiliary subnets for the cluster.",
  ).nullish(),
  "serviceEndpoints": z.array(ServiceEndpointInput).describe(
    "Service endpoints for subnets in the cluster.",
  ).nullish(),
  "zonalUpdateMode": z.string().describe(
    "Indicates the update mode for Cross Az clusters. Known values: Standard, Fast.",
  ).nullish(),
  "useCustomVnet": z.boolean().describe(
    "For new clusters, this parameter indicates that it uses Bring your own VNet, but the subnet is specified at node type level; and for such clusters, the subnetId property is required for node types.",
  ).nullish(),
  "publicIPPrefixId": z.string().describe(
    "Specify the resource id of a public IPv4 prefix that the load balancer will allocate a public IPv4 address from. This setting cannot be changed once the cluster is created.",
  ).nullish(),
  "publicIPv6PrefixId": z.string().describe(
    "Specify the resource id of a public IPv6 prefix that the load balancer will allocate a public IPv6 address from. This setting cannot be changed once the cluster is created.",
  ).nullish(),
  "ddosProtectionPlanId": z.string().describe(
    "Specify the resource id of a DDoS network protection plan that will be associated with the virtual network of the cluster.",
  ).nullish(),
  "upgradeDescription": ClusterUpgradePolicyInput.describe(
    "The policy to use when upgrading the cluster.",
  ).nullish(),
  "httpGatewayTokenAuthConnectionPort": z.number().int().describe(
    "The port used for token-auth based HTTPS connections to the cluster. Cannot be set to the same port as HttpGatewayEndpoint.",
  ).nullish(),
  "enableHttpGatewayExclusiveAuthMode": z.boolean().describe(
    "If true, token-based authentication is not allowed on the HttpGatewayEndpoint. This is required to support TLS versions 1.3 and above. If token-based authentication is used, HttpGatewayTokenAuthConnectionPort must be defined.",
  ).nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().describe(
    "This property is the entry point to using a public CA cert for your cluster cert. It specifies the level of reuse allowed for the custom FQDN created, matching the subject of the public CA cert. Known values: TenantReuse, SubscriptionReuse, ResourceGroupReuse, NoReuse.",
  ).nullish(),
  "allocatedOutboundPorts": z.number().int().describe(
    "The number of outbound ports allocated for SNAT for each node in the backend pool of the default load balancer. The default value is 0 which provides dynamic port allocation based on pool size.",
  ).nullish(),
  "VMImage": z.string().describe(
    "The VM image the node types are configured with. This property controls the Service Fabric component packages to be used for the cluster. Allowed values are: 'Windows'. The default value is 'Windows'.",
  ).nullish(),
  "enableOutboundOnlyNodeTypes": z.boolean().describe(
    "Enable the creation of node types with only outbound traffic enabled. If set, a separate load balancer backend pool will be created for node types with inbound traffic enabled. Can only be set at the time of cluster creation.",
  ).nullish(),
  "skipManagedNsgAssignment": z.boolean().describe(
    "Determines whether to skip the assignment of the managed network security group (SF-NSG) to the cluster subnet when using a bring-your-own virtual network (BYOVNET) configuration. The default value is false.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe("Sku Name. Known values: Basic, Standard."),
});

const LoadBalancingRuleCreate: z.ZodType = z.object({
  "frontendPort": z.number().int().nullish(),
  "backendPort": z.number().int().nullish(),
  "protocol": z.string().nullish(),
  "probePort": z.number().int().nullish(),
  "probeProtocol": z.string().nullish(),
  "probeRequestPath": z.string().nullish(),
  "loadDistribution": z.string().nullish(),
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

const ClientCertificateCreate: z.ZodType = z.object({
  "isAdmin": z.boolean().nullish(),
  "thumbprint": z.string().nullish(),
  "commonName": z.string().nullish(),
  "issuerThumbprint": z.string().nullish(),
});

const AzureActiveDirectoryCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "clusterApplication": z.string().nullish(),
  "clientApplication": z.string().nullish(),
});

const SettingsParameterDescriptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const SettingsSectionDescriptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "parameters": z.array(SettingsParameterDescriptionCreate).nullish(),
});

const ApplicationTypeVersionsCleanupPolicyCreate: z.ZodType = z.object({
  "maxUnusedVersionsToKeep": z.number().int().nullish(),
});

const IpTagCreate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
});

const SubnetCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "enableIpv6": z.boolean().nullish(),
  "privateEndpointNetworkPolicies": z.string().nullish(),
  "privateLinkServiceNetworkPolicies": z.string().nullish(),
  "networkSecurityGroupId": z.string().nullish(),
});

const ServiceEndpointCreate: z.ZodType = z.object({
  "service": z.string().nullish(),
  "locations": z.array(z.string()).nullish(),
  "networkIdentifier": z.string().nullish(),
});

const ClusterHealthPolicyCreate: z.ZodType = z.object({
  "maxPercentUnhealthyNodes": z.number().int().nullish(),
  "maxPercentUnhealthyApplications": z.number().int().nullish(),
});

const ClusterUpgradeDeltaHealthPolicyCreate: z.ZodType = z.object({
  "maxPercentDeltaUnhealthyNodes": z.number().int().nullish(),
  "maxPercentUpgradeDomainDeltaUnhealthyNodes": z.number().int().nullish(),
  "maxPercentDeltaUnhealthyApplications": z.number().int().nullish(),
});

const ClusterMonitoringPolicyCreate: z.ZodType = z.object({
  "healthCheckWaitDuration": z.string().nullish(),
  "healthCheckStableDuration": z.string().nullish(),
  "healthCheckRetryTimeout": z.string().nullish(),
  "upgradeTimeout": z.string().nullish(),
  "upgradeDomainTimeout": z.string().nullish(),
});

const ClusterUpgradePolicyCreate: z.ZodType = z.object({
  "forceRestart": z.boolean().nullish(),
  "healthPolicy": ClusterHealthPolicyCreate.nullish(),
  "deltaHealthPolicy": ClusterUpgradeDeltaHealthPolicyCreate.nullish(),
  "monitoringPolicy": ClusterMonitoringPolicyCreate.nullish(),
  "upgradeReplicaSetCheckTimeout": z.string().nullish(),
});

const ManagedClusterPropertiesCreate: z.ZodType = z.object({
  "dnsName": z.string().nullish(),
  "clientConnectionPort": z.number().int().nullish(),
  "httpGatewayConnectionPort": z.number().int().nullish(),
  "adminUserName": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "loadBalancingRules": z.array(LoadBalancingRuleCreate).nullish(),
  "allowRdpAccess": z.boolean().nullish(),
  "networkSecurityRules": z.array(NetworkSecurityRuleCreate).nullish(),
  "clients": z.array(ClientCertificateCreate).nullish(),
  "azureActiveDirectory": AzureActiveDirectoryCreate.nullish(),
  "fabricSettings": z.array(SettingsSectionDescriptionCreate).nullish(),
  "clusterCodeVersion": z.string().nullish(),
  "clusterUpgradeMode": z.string().nullish(),
  "clusterUpgradeCadence": z.string().nullish(),
  "addonFeatures": z.array(z.string()).nullish(),
  "enableAutoOSUpgrade": z.boolean().nullish(),
  "zonalResiliency": z.boolean().nullish(),
  "applicationTypeVersionsCleanupPolicy":
    ApplicationTypeVersionsCleanupPolicyCreate.nullish(),
  "enableIpv6": z.boolean().nullish(),
  "subnetId": z.string().nullish(),
  "ipTags": z.array(IpTagCreate).nullish(),
  "enableServicePublicIP": z.boolean().nullish(),
  "auxiliarySubnets": z.array(SubnetCreate).nullish(),
  "serviceEndpoints": z.array(ServiceEndpointCreate).nullish(),
  "zonalUpdateMode": z.string().nullish(),
  "useCustomVnet": z.boolean().nullish(),
  "publicIPPrefixId": z.string().nullish(),
  "publicIPv6PrefixId": z.string().nullish(),
  "ddosProtectionPlanId": z.string().nullish(),
  "upgradeDescription": ClusterUpgradePolicyCreate.nullish(),
  "httpGatewayTokenAuthConnectionPort": z.number().int().nullish(),
  "enableHttpGatewayExclusiveAuthMode": z.boolean().nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().nullish(),
  "allocatedOutboundPorts": z.number().int().nullish(),
  "VMImage": z.string().nullish(),
  "enableOutboundOnlyNodeTypes": z.boolean().nullish(),
  "skipManagedNsgAssignment": z.boolean().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const LoadBalancingRule = z.looseObject({
  "frontendPort": z.number().int().describe(
    "The port for the external endpoint. Port numbers for each rule must be unique within the Load Balancer. Acceptable values are between 1 and 65534.",
  ).nullish(),
  "backendPort": z.number().int().describe(
    "The port used for internal connections on the endpoint. Acceptable values are between 1 and 65535.",
  ).nullish(),
  "protocol": z.string().describe(
    "The reference to the transport protocol used by the load balancing rule.",
  ).nullish(),
  "probePort": z.number().int().describe(
    "The prob port used by the load balancing rule. Acceptable values are between 1 and 65535.",
  ).nullish(),
  "probeProtocol": z.string().describe(
    "the reference to the load balancer probe used by the load balancing rule.",
  ).nullish(),
  "probeRequestPath": z.string().describe(
    "The probe request path. Only supported for HTTP/HTTPS probes.",
  ).nullish(),
  "loadDistribution": z.string().describe(
    "The load distribution policy for this rule.",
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

const ClientCertificate = z.looseObject({
  "isAdmin": z.boolean().describe(
    "Indicates if the client certificate has admin access to the cluster. Non admin clients can perform only read only operations on the cluster.",
  ).nullish(),
  "thumbprint": z.string().describe("Certificate thumbprint.").nullish(),
  "commonName": z.string().describe("Certificate common name.").nullish(),
  "issuerThumbprint": z.string().describe(
    "Issuer thumbprint for the certificate. Only used together with CommonName.",
  ).nullish(),
});

const AzureActiveDirectory = z.looseObject({
  "tenantId": z.string().describe("Azure active directory tenant id.")
    .nullish(),
  "clusterApplication": z.string().describe(
    "Azure active directory cluster application id.",
  ).nullish(),
  "clientApplication": z.string().describe(
    "Azure active directory client application id.",
  ).nullish(),
});

const SettingsParameterDescription = z.looseObject({
  "name": z.string().describe("The parameter name of fabric setting.")
    .nullish(),
  "value": z.string().describe("The parameter value of fabric setting.")
    .nullish(),
});

const SettingsSectionDescription = z.looseObject({
  "name": z.string().describe("The section name of the fabric settings.")
    .nullish(),
  "parameters": z.array(SettingsParameterDescription).describe(
    "The collection of parameters in the section.",
  ).nullish(),
});

const ApplicationTypeVersionsCleanupPolicy = z.looseObject({
  "maxUnusedVersionsToKeep": z.number().int().describe(
    "Number of unused versions per application type to keep.",
  ).nullish(),
});

const IpTag = z.looseObject({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ).nullish(),
});

const Subnet = z.looseObject({
  "name": z.string().describe("Subnet name.").nullish(),
  "enableIpv6": z.boolean().describe(
    "Indicates wether to enable Ipv6 or not. If not provided, it will take the same configuration as the cluster.",
  ).nullish(),
  "privateEndpointNetworkPolicies": z.string().describe(
    "Enable or Disable apply network policies on private end point in the subnet.",
  ).nullish(),
  "privateLinkServiceNetworkPolicies": z.string().describe(
    "Enable or Disable apply network policies on private link service in the subnet.",
  ).nullish(),
  "networkSecurityGroupId": z.string().describe(
    "Full resource id for the network security group.",
  ).nullish(),
});

const ServiceEndpoint = z.looseObject({
  "service": z.string().describe("The type of the endpoint service.").nullish(),
  "locations": z.array(z.string()).describe("A list of locations.").nullish(),
  "networkIdentifier": z.string().describe(
    "Specifies the resource id of the service endpoint to be used in the cluster.",
  ).nullish(),
});

const ClusterHealthPolicy = z.looseObject({
  "maxPercentUnhealthyNodes": z.number().int().describe(
    "The maximum allowed percentage of unhealthy nodes before reporting an error. For example, to allow 10% of nodes to be unhealthy, this value would be 10.\n\nThe percentage represents the maximum tolerated percentage of nodes that can be unhealthy before the cluster is considered in error.\nIf the percentage is respected but there is at least one unhealthy node, the health is evaluated as Warning.\nThe percentage is calculated by dividing the number of unhealthy nodes over the total number of nodes in the cluster.\nThe computation rounds up to tolerate one failure on small numbers of nodes. Default percentage is zero.\n\nIn large clusters, some nodes will always be down or out for repairs, so this percentage should be configured to tolerate that.",
  ).nullish(),
  "maxPercentUnhealthyApplications": z.number().int().describe(
    "The maximum allowed percentage of unhealthy applications before reporting an error. For example, to allow 10% of applications to be unhealthy, this value would be 10.\n\nThe percentage represents the maximum tolerated percentage of applications that can be unhealthy before the cluster is considered in error.\nIf the percentage is respected but there is at least one unhealthy application, the health is evaluated as Warning.\nThis is calculated by dividing the number of unhealthy applications over the total number of application instances in the cluster, excluding applications of application types that are included in the ApplicationTypeHealthPolicyMap.\nThe computation rounds up to tolerate one failure on small numbers of applications. Default percentage is zero.",
  ).nullish(),
});

const ClusterUpgradeDeltaHealthPolicy = z.looseObject({
  "maxPercentDeltaUnhealthyNodes": z.number().int().describe(
    "The maximum allowed percentage of nodes health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the nodes at the beginning of upgrade and the state of the nodes at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion to make sure the global state of the cluster is within tolerated limits.",
  ).nullish(),
  "maxPercentUpgradeDomainDeltaUnhealthyNodes": z.number().int().describe(
    "The maximum allowed percentage of upgrade domain nodes health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the upgrade domain nodes at the beginning of upgrade and the state of the upgrade domain nodes at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion for all completed upgrade domains to make sure the state of the upgrade domains is within tolerated limits.",
  ).nullish(),
  "maxPercentDeltaUnhealthyApplications": z.number().int().describe(
    "The maximum allowed percentage of applications health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the applications at the beginning of upgrade and the state of the applications at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion to make sure the global state of the cluster is within tolerated limits. System services are not included in this.\nNOTE: This value will overwrite the value specified in properties.UpgradeDescription.HealthPolicy.MaxPercentUnhealthyApplications",
  ).nullish(),
});

const ClusterMonitoringPolicy = z.looseObject({
  "healthCheckWaitDuration": z.string().describe(
    "The length of time to wait after completing an upgrade domain before performing health checks. The duration can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ).nullish(),
  "healthCheckStableDuration": z.string().describe(
    "The amount of time that the application or cluster must remain healthy before the upgrade proceeds to the next upgrade domain. The duration can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ).nullish(),
  "healthCheckRetryTimeout": z.string().describe(
    "The amount of time to retry health evaluation when the application or cluster is unhealthy before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ).nullish(),
  "upgradeTimeout": z.string().describe(
    "The amount of time the overall upgrade has to complete before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ).nullish(),
  "upgradeDomainTimeout": z.string().describe(
    "The amount of time each upgrade domain has to complete before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ).nullish(),
});

const ClusterUpgradePolicy = z.looseObject({
  "forceRestart": z.boolean().describe(
    "If true, then processes are forcefully restarted during upgrade even when the code version has not changed (the upgrade only changes configuration or data).",
  ).nullish(),
  "healthPolicy": ClusterHealthPolicy.describe(
    "The cluster health policy defines a health policy used to evaluate the health of the cluster during a cluster upgrade.",
  ).nullish(),
  "deltaHealthPolicy": ClusterUpgradeDeltaHealthPolicy.describe(
    "The cluster delta health policy defines a health policy used to evaluate the health of the cluster during a cluster upgrade.",
  ).nullish(),
  "monitoringPolicy": ClusterMonitoringPolicy.describe(
    "The cluster monitoring policy describes the parameters for monitoring an upgrade in Monitored mode.",
  ).nullish(),
  "upgradeReplicaSetCheckTimeout": z.string().describe(
    "The maximum amount of time to block processing of an upgrade domain and prevent loss of availability when there are unexpected issues.\nWhen this timeout expires, processing of the upgrade domain will proceed regardless of availability loss issues.\nThe timeout is reset at the start of each upgrade domain. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.\nThis value must be between 00:00:00 and 49710.06:28:15 (unsigned 32 bit integer for seconds)",
  ).nullish(),
});

const ManagedClusterProperties = z.looseObject({
  "dnsName": z.string().describe("The cluster dns name.").nullish(),
  "fqdn": z.string().describe(
    "The fully qualified domain name associated with the public load balancer of the cluster.",
  ).nullish(),
  "ipv4Address": z.string().describe(
    "The IPv4 address associated with the public load balancer of the cluster.",
  ).nullish(),
  "clusterId": z.string().describe(
    "A service generated unique identifier for the cluster resource.",
  ).nullish(),
  "clusterState": z.string().describe("The current state of the cluster.")
    .nullish(),
  "clusterCertificateThumbprints": z.array(z.string()).describe(
    "List of thumbprints of the cluster certificates.",
  ).nullish(),
  "clientConnectionPort": z.number().int().describe(
    "The port used for client connections to the cluster.",
  ).nullish(),
  "httpGatewayConnectionPort": z.number().int().describe(
    "The port used for HTTP connections to the cluster.",
  ).nullish(),
  "adminUserName": z.string().describe("VM admin user name.").nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "VM admin user password.",
  ).nullish(),
  "loadBalancingRules": z.array(LoadBalancingRule).describe(
    "Load balancing rules that are applied to the public load balancer of the cluster.",
  ).nullish(),
  "allowRdpAccess": z.boolean().describe(
    "Setting this to true enables RDP access to the VM. The default NSG rule opens RDP port to Internet which can be overridden with custom Network Security Rules. The default value for this setting is false.",
  ).nullish(),
  "networkSecurityRules": z.array(NetworkSecurityRule).describe(
    "Custom Network Security Rules that are applied to the Virtual Network of the cluster.",
  ).nullish(),
  "clients": z.array(ClientCertificate).describe(
    "Client certificates that are allowed to manage the cluster.",
  ).nullish(),
  "azureActiveDirectory": AzureActiveDirectory.describe(
    "The AAD authentication settings of the cluster.",
  ).nullish(),
  "fabricSettings": z.array(SettingsSectionDescription).describe(
    "The list of custom fabric settings to configure the cluster.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the managed cluster resource.",
  ).nullish(),
  "clusterCodeVersion": z.string().describe(
    "The Service Fabric runtime version of the cluster. This property is required when **clusterUpgradeMode** is set to 'Manual'. To get list of available Service Fabric versions for new clusters use [ClusterVersion API](./ClusterVersion.md). To get the list of available version for existing clusters use **availableClusterVersions**.",
  ).nullish(),
  "clusterUpgradeMode": z.string().describe(
    "The upgrade mode of the cluster when new Service Fabric runtime version is available.",
  ).nullish(),
  "clusterUpgradeCadence": z.string().describe(
    "Indicates when new cluster runtime version upgrades will be applied after they are released. By default is Wave0. Only applies when **clusterUpgradeMode** is set to 'Automatic'.",
  ).nullish(),
  "addonFeatures": z.array(z.string()).describe(
    "List of add-on features to enable on the cluster.",
  ).nullish(),
  "enableAutoOSUpgrade": z.boolean().describe(
    "Enables automatic OS upgrade for node types created using OS images with version 'latest'. The default value for this setting is false.",
  ).nullish(),
  "zonalResiliency": z.boolean().describe(
    "Indicates if the cluster has zone resiliency.",
  ).nullish(),
  "applicationTypeVersionsCleanupPolicy": ApplicationTypeVersionsCleanupPolicy
    .describe("The policy used to clean up unused versions.").nullish(),
  "enableIpv6": z.boolean().describe(
    "Setting this to true creates IPv6 address space for the default VNet used by the cluster. This setting cannot be changed once the cluster is created. The default value for this setting is false.",
  ).nullish(),
  "subnetId": z.string().describe(
    "If specified, the node types for the cluster are created in this subnet instead of the default VNet. The **networkSecurityRules** specified for the cluster are also applied to this subnet. This setting cannot be changed once the cluster is created.",
  ).nullish(),
  "ipTags": z.array(IpTag).describe(
    "The list of IP tags associated with the default public IP address of the cluster.",
  ).nullish(),
  "ipv6Address": z.string().describe(
    "IPv6 address for the cluster if IPv6 is enabled.",
  ).nullish(),
  "enableServicePublicIP": z.boolean().describe(
    "Setting this to true will link the IPv4 address as the ServicePublicIP of the IPv6 address. It can only be set to True if IPv6 is enabled on the cluster.",
  ).nullish(),
  "auxiliarySubnets": z.array(Subnet).describe(
    "Auxiliary subnets for the cluster.",
  ).nullish(),
  "serviceEndpoints": z.array(ServiceEndpoint).describe(
    "Service endpoints for subnets in the cluster.",
  ).nullish(),
  "zonalUpdateMode": z.string().describe(
    "Indicates the update mode for Cross Az clusters.",
  ).nullish(),
  "useCustomVnet": z.boolean().describe(
    "For new clusters, this parameter indicates that it uses Bring your own VNet, but the subnet is specified at node type level; and for such clusters, the subnetId property is required for node types.",
  ).nullish(),
  "publicIPPrefixId": z.string().describe(
    "Specify the resource id of a public IPv4 prefix that the load balancer will allocate a public IPv4 address from. This setting cannot be changed once the cluster is created.",
  ).nullish(),
  "publicIPv6PrefixId": z.string().describe(
    "Specify the resource id of a public IPv6 prefix that the load balancer will allocate a public IPv6 address from. This setting cannot be changed once the cluster is created.",
  ).nullish(),
  "ddosProtectionPlanId": z.string().describe(
    "Specify the resource id of a DDoS network protection plan that will be associated with the virtual network of the cluster.",
  ).nullish(),
  "upgradeDescription": ClusterUpgradePolicy.describe(
    "The policy to use when upgrading the cluster.",
  ).nullish(),
  "httpGatewayTokenAuthConnectionPort": z.number().int().describe(
    "The port used for token-auth based HTTPS connections to the cluster. Cannot be set to the same port as HttpGatewayEndpoint.",
  ).nullish(),
  "enableHttpGatewayExclusiveAuthMode": z.boolean().describe(
    "If true, token-based authentication is not allowed on the HttpGatewayEndpoint. This is required to support TLS versions 1.3 and above. If token-based authentication is used, HttpGatewayTokenAuthConnectionPort must be defined.",
  ).nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().describe(
    "This property is the entry point to using a public CA cert for your cluster cert. It specifies the level of reuse allowed for the custom FQDN created, matching the subject of the public CA cert.",
  ).nullish(),
  "allocatedOutboundPorts": z.number().int().describe(
    "The number of outbound ports allocated for SNAT for each node in the backend pool of the default load balancer. The default value is 0 which provides dynamic port allocation based on pool size.",
  ).nullish(),
  "VMImage": z.string().describe(
    "The VM image the node types are configured with. This property controls the Service Fabric component packages to be used for the cluster. Allowed values are: 'Windows'. The default value is 'Windows'.",
  ).nullish(),
  "enableOutboundOnlyNodeTypes": z.boolean().describe(
    "Enable the creation of node types with only outbound traffic enabled. If set, a separate load balancer backend pool will be created for node types with inbound traffic enabled. Can only be set at the time of cluster creation.",
  ).nullish(),
  "skipManagedNsgAssignment": z.boolean().describe(
    "Determines whether to skip the assignment of the managed network security group (SF-NSG) to the cluster subnet when using a bring-your-own virtual network (BYOVNET) configuration. The default value is false.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Sku Name.").nullish(),
});

const ManagedCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cluster resource.").nullish(),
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
  "properties": ManagedClusterProperties.describe(
    "The managed cluster resource properties",
  ).nullish(),
  "etag": z.string().describe(
    'If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",',
  ).nullish(),
  "sku": Sku.describe("The sku of the managed cluster").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ManagedClusterPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
    "Name of the managed-cluster (path parameter clusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ManagedClusterPropertiesInput.describe(
    "The managed cluster resource properties",
  ).nullish(),
  "sku": SkuInput.describe("The sku of the managed cluster").nullish(),
});

/** Swamp extension model for Microsoft.ServiceFabric/managedClusters. Registered at `@swamp/azure/servicefabric/managed-cluster`. */
export const model = {
  type: "@swamp/azure/servicefabric/managed-cluster",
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
        "Microsoft.ServiceFabric/managedClusters as last read from Azure",
      schema: ManagedCluster,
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
      description: "A managed-cluster found by list, named from its ARM ID",
      schema: ManagedCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-cluster, or converge it to the definition (PUT is idempotent).",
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
        "Get a Service Fabric managed cluster resource created or in the process of being created in the specified resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update the tags of of a Service Fabric managed cluster resource with the specified name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a Service Fabric managed cluster resource with the specified name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
      description: "Gets the list of recent fault simulations for the cluster.",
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
    "startFaultSimulation": {
      description: "Starts a fault simulation on the cluster.",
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
      description: "Stops a fault simulation on the cluster.",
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
    "managedAzResiliencyStatusGet": {
      description:
        "Action to get Az Resiliency Status of all the Base resources constituting Service Fabric Managed Clusters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["managedAzResiliencyStatusGet"],
          "managedAzResiliencyStatusGet",
          args,
          false,
        ),
    },
    "postNoBody": {
      description:
        "Action to Apply Maintenance window on the Service Fabric Managed Clusters, right now. Any pending update will be applied.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["postNoBody"],
          "postNoBody",
          args,
          true,
        ),
    },
    "post": {
      description:
        "Action to Apply Maintenance window on the Service Fabric Managed Clusters. Any pending update will be applied.",
      arguments: z.object({
        "startDateTime": z.string().describe(
          "Effective start date of the maintenance window in yyyy-MM-dd HH:mm format. If not provided, defaults to the current time.",
        ).nullish(),
        "duration": z.string().describe(
          "Duration of the maintenance window in hh:mm format. If not provided, defaults to 5 hours. Example: 08:30 for 8 and a half hours.",
        ).nullish(),
        "timeZone": z.string().describe(
          "Name of the timezone. List of timezones can be obtained by executing [System.TimeZoneInfo]::GetSystemTimeZones() in PowerShell. If not provided, defaults to UTC. Example: Pacific Standard Time, UTC, W. Europe Standard Time, Korea Standard Time, Central Australia Standard Time.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["post"], "post", args, true),
    },
    "managedMaintenanceWindowStatusGet": {
      description:
        "Action to get Maintenance Window Status of the Service Fabric Managed Clusters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["managedMaintenanceWindowStatusGet"],
          "managedMaintenanceWindowStatusGet",
          args,
          false,
        ),
    },
  },
};
