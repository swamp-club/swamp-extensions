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

// Auto-generated extension model for @swamp/azure/appplatform/spring
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring.
 *
 * Get a Service and its properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AppPlatform/Spring",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "listForCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/buildpackBindings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
    ],
  },
  "deploymentsListForCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/deployments",
    "lro": false,
    "query": [
      {
        "arg": "version",
        "wire": "version",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "disableApmGlobally": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/disableApmGlobally",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
    ],
  },
  "disableTestEndpoint": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/disableTestEndpoint",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "enableApmGlobally": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/enableApmGlobally",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
    ],
  },
  "enableTestEndpoint": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/enableTestEndpoint",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "flushVnetDnsSetting": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/flushVirtualNetworkDnsSettings",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
  },
  "listGloballyEnabledApms": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/listGloballyEnabledApms",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
    ],
  },
  "listTestKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/listTestKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "regenerateTestKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/regenerateTestKey",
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
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
    ],
  },
  "listSupportedApmTypes": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/supportedApmTypes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
    ],
  },
  "listSupportedServerVersions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/supportedServerVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configServers/validate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "gitProperty",
        "wire": "gitProperty",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "eurekaServersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/eurekaServers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppPlatform",
    "resourceType": "Spring",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "name",
    },
    "knownApiVersions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
    "fieldVersions": [
      [
        "properties.networkProfile.ingressConfig",
        "2022-12-01",
        null,
      ],
      [
        "properties.networkProfile.ingressConfig.readTimeoutInSeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.networkProfile.outboundType",
        "2022-12-01",
        null,
      ],
      [
        "properties.vnetAddons",
        "2022-12-01",
        null,
      ],
      [
        "properties.vnetAddons.logStreamPublicEndpoint",
        "2022-12-01",
        null,
      ],
      [
        "properties.vnetAddons.dataPlanePublicEndpoint",
        "2023-12-01",
        null,
      ],
      [
        "properties.vnetAddons.privateStorageAccess",
        "2024-05-01-preview",
        null,
      ],
      [
        "properties.vnetAddons.privateDnsZoneId",
        "2024-05-01-preview",
        null,
      ],
      [
        "properties.maintenanceScheduleConfiguration",
        "2023-07-01-preview",
        null,
      ],
      [
        "properties.maintenanceScheduleConfiguration.frequency",
        "2023-07-01-preview",
        null,
      ],
      [
        "properties.managedEnvironmentId",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.infraResourceGroup",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.zoneRedundant",
        "2022-04-01",
        null,
      ],
      [
        "properties.marketplaceResource",
        "2023-12-01",
        null,
      ],
      [
        "properties.marketplaceResource.plan",
        "2023-12-01",
        null,
      ],
      [
        "properties.marketplaceResource.publisher",
        "2023-12-01",
        null,
      ],
      [
        "properties.marketplaceResource.product",
        "2023-12-01",
        null,
      ],
      [
        "identity",
        "2024-05-01-preview",
        null,
      ],
      [
        "identity.type",
        "2024-05-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IngressConfigInput = z.object({
  "readTimeoutInSeconds": z.number().int().describe(
    "Ingress read time out in seconds.",
  ).nullish(),
});

const NetworkProfileInput = z.object({
  "serviceRuntimeSubnetId": z.string().describe(
    "Fully qualified resource Id of the subnet to host Azure Spring Apps Service Runtime Set at create; cannot change.",
  ).nullish(),
  "appSubnetId": z.string().describe(
    "Fully qualified resource Id of the subnet to host customer apps in Azure Spring Apps Set at create; cannot change.",
  ).nullish(),
  "serviceCidr": z.string().describe(
    "Azure Spring Apps service reserved CIDR Set at create; cannot change.",
  ).nullish(),
  "serviceRuntimeNetworkResourceGroup": z.string().describe(
    "Name of the resource group containing network resources of Azure Spring Apps Service Runtime Set at create; cannot change.",
  ).nullish(),
  "appNetworkResourceGroup": z.string().describe(
    "Name of the resource group containing network resources for customer apps in Azure Spring Apps Set at create; cannot change.",
  ).nullish(),
  "ingressConfig": IngressConfigInput.describe(
    "Ingress configuration payload for Azure Spring Apps resource.",
  ).nullish(),
  "outboundType": z.string().describe(
    "The egress traffic type of Azure Spring Apps VNet instances. Set at create; cannot change.",
  ).nullish(),
});

const ServiceVNetAddonsInput = z.object({
  "logStreamPublicEndpoint": z.boolean().describe(
    "Indicates whether the log stream in vnet injection instance could be accessed from internet.",
  ).nullish(),
  "dataPlanePublicEndpoint": z.boolean().describe(
    "Indicates whether the data plane components(log stream, app connect, remote debugging) in vnet injection instance could be accessed from internet.",
  ).nullish(),
  "privateStorageAccess": z.string().describe(
    "Indicates whether the vnet injection service enables private links for backend storage account and container registry. Known values: Enabled, Disabled.",
  ).nullish(),
  "privateDnsZoneId": z.string().describe(
    "Fully qualified resource Id of the Private DNS zone to link with the customer virtual network.",
  ).nullish(),
});

const MaintenanceScheduleConfigurationInput = z.looseObject({
  "frequency": z.string().describe(
    "The frequency to run the maintenance job Known values: Weekly.",
  ),
});

const MarketplaceResourceInput = z.object({
  "plan": z.string().describe(
    "The plan id of the 3rd Party Artifact that is being procured.",
  ).nullish(),
  "publisher": z.string().describe(
    "The publisher id of the 3rd Party Artifact that is being bought.",
  ).nullish(),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured.",
  ).nullish(),
});

const ClusterResourcePropertiesInput = z.object({
  "networkProfile": NetworkProfileInput.describe(
    "Network profile of the Service",
  ).nullish(),
  "vnetAddons": ServiceVNetAddonsInput.describe(
    "Additional Service settings in vnet injection instance",
  ).nullish(),
  "maintenanceScheduleConfiguration": MaintenanceScheduleConfigurationInput
    .describe("Additional Service settings for planned maintenance").nullish(),
  "managedEnvironmentId": z.string().describe(
    "The resource Id of the Managed Environment that the Spring Apps instance builds on",
  ).nullish(),
  "infraResourceGroup": z.string().describe(
    "The name of the resource group that contains the infrastructure resources",
  ).nullish(),
  "zoneRedundant": z.boolean().describe("Set at create; cannot change.")
    .nullish(),
  "marketplaceResource": MarketplaceResourceInput.describe(
    "Purchasing 3rd party product of the Service resource.",
  ).nullish(),
});

const SystemAssignedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity (either system assigned, or none). Known values: None, SystemAssigned.",
  ),
});

const SkuInput = z.object({
  "name": z.string().describe("Name of the Sku").nullish(),
  "tier": z.string().describe("Tier of the Sku").nullish(),
  "capacity": z.number().int().describe(
    "Current capacity of the target resource",
  ).nullish(),
});

const IngressConfigCreate: z.ZodType = z.object({
  "readTimeoutInSeconds": z.number().int().nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "serviceRuntimeSubnetId": z.string().nullish(),
  "appSubnetId": z.string().nullish(),
  "serviceCidr": z.string().nullish(),
  "serviceRuntimeNetworkResourceGroup": z.string().nullish(),
  "appNetworkResourceGroup": z.string().nullish(),
  "ingressConfig": IngressConfigCreate.nullish(),
  "outboundType": z.string().nullish(),
});

const ServiceVNetAddonsCreate: z.ZodType = z.object({
  "logStreamPublicEndpoint": z.boolean().nullish(),
  "dataPlanePublicEndpoint": z.boolean().nullish(),
  "privateStorageAccess": z.string().nullish(),
  "privateDnsZoneId": z.string().nullish(),
});

const WeeklyMaintenanceScheduleConfigurationCreate: z.ZodType = z.preprocess(
  dropKeys(["duration"]),
  z.looseObject({
    "frequency": z.literal("Weekly"),
    "hour": z.number().int().nullish(),
    "day": z.string().nullish(),
  }),
);

const MaintenanceScheduleConfigurationCreate: z.ZodType = z.union([
  WeeklyMaintenanceScheduleConfigurationCreate,
  z.object({
    "frequency": z.string().nullish(),
  }),
]);

const MarketplaceResourceCreate: z.ZodType = z.object({
  "plan": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
});

const ClusterResourcePropertiesCreate: z.ZodType = z.object({
  "networkProfile": NetworkProfileCreate.nullish(),
  "vnetAddons": ServiceVNetAddonsCreate.nullish(),
  "maintenanceScheduleConfiguration": MaintenanceScheduleConfigurationCreate
    .nullish(),
  "managedEnvironmentId": z.string().nullish(),
  "infraResourceGroup": z.string().nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "marketplaceResource": MarketplaceResourceCreate.nullish(),
});

const SystemAssignedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const IngressConfigUpdate: z.ZodType = z.object({
  "readTimeoutInSeconds": z.number().int().nullish(),
});

const NetworkProfileUpdate: z.ZodType = z.object({
  "ingressConfig": IngressConfigUpdate.nullish(),
});

const ServiceVNetAddonsUpdate: z.ZodType = z.object({
  "logStreamPublicEndpoint": z.boolean().nullish(),
  "dataPlanePublicEndpoint": z.boolean().nullish(),
  "privateStorageAccess": z.string().nullish(),
  "privateDnsZoneId": z.string().nullish(),
});

const WeeklyMaintenanceScheduleConfigurationUpdate: z.ZodType = z.preprocess(
  dropKeys(["duration"]),
  z.looseObject({
    "frequency": z.literal("Weekly"),
    "hour": z.number().int().nullish(),
    "day": z.string().nullish(),
  }),
);

const MaintenanceScheduleConfigurationUpdate: z.ZodType = z.union([
  WeeklyMaintenanceScheduleConfigurationUpdate,
  z.object({
    "frequency": z.string().nullish(),
  }),
]);

const MarketplaceResourceUpdate: z.ZodType = z.object({
  "plan": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
});

const ClusterResourcePropertiesUpdate: z.ZodType = z.object({
  "networkProfile": NetworkProfileUpdate.nullish(),
  "vnetAddons": ServiceVNetAddonsUpdate.nullish(),
  "maintenanceScheduleConfiguration": MaintenanceScheduleConfigurationUpdate
    .nullish(),
  "managedEnvironmentId": z.string().nullish(),
  "infraResourceGroup": z.string().nullish(),
  "marketplaceResource": MarketplaceResourceUpdate.nullish(),
});

const SystemAssignedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const GitPatternRepositoryInput = z.object({
  "name": z.string().describe("Name of the repository"),
  "pattern": z.array(z.string()).describe(
    "Collection of pattern of the repository",
  ).nullish(),
  "uri": z.string().describe("URI of the repository"),
  "label": z.string().describe("Label of the repository").nullish(),
  "searchPaths": z.array(z.string()).describe(
    "Searching path of the repository",
  ).nullish(),
  "username": z.string().describe("Username of git repository basic auth.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password of git repository basic auth.",
  ).nullish(),
  "hostKey": z.string().describe("Public sshKey of git repository.").nullish(),
  "hostKeyAlgorithm": z.string().describe("SshKey algorithm of git repository.")
    .nullish(),
  "privateKey": z.string().describe(
    "Private sshKey algorithm of git repository.",
  ).nullish(),
  "strictHostKeyChecking": z.boolean().describe(
    "Strict host key checking or not.",
  ).nullish(),
});

const ConfigServerGitPropertyInput = z.object({
  "repositories": z.array(GitPatternRepositoryInput).describe(
    "Repositories of git.",
  ).nullish(),
  "uri": z.string().describe("URI of the repository"),
  "label": z.string().describe("Label of the repository").nullish(),
  "searchPaths": z.array(z.string()).describe(
    "Searching path of the repository",
  ).nullish(),
  "username": z.string().describe("Username of git repository basic auth.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password of git repository basic auth.",
  ).nullish(),
  "hostKey": z.string().describe("Public sshKey of git repository.").nullish(),
  "hostKeyAlgorithm": z.string().describe("SshKey algorithm of git repository.")
    .nullish(),
  "privateKey": z.string().describe(
    "Private sshKey algorithm of git repository.",
  ).nullish(),
  "strictHostKeyChecking": z.boolean().describe(
    "Strict host key checking or not.",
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
    "The timestamp of resource modification (UTC).",
  ).nullish(),
});

const RequiredTraffic = z.looseObject({
  "protocol": z.string().describe("The protocol of required traffic").nullish(),
  "port": z.number().int().describe("The port of required traffic").nullish(),
  "ips": z.array(z.string()).describe("The ip list of required traffic")
    .nullish(),
  "fqdns": z.array(z.string()).describe("The FQDN list of required traffic")
    .nullish(),
  "direction": z.string().describe("The direction of required traffic")
    .nullish(),
});

const IngressConfig = z.looseObject({
  "readTimeoutInSeconds": z.number().int().describe(
    "Ingress read time out in seconds.",
  ).nullish(),
});

const NetworkProfile = z.looseObject({
  "serviceRuntimeSubnetId": z.string().describe(
    "Fully qualified resource Id of the subnet to host Azure Spring Apps Service Runtime",
  ).nullish(),
  "appSubnetId": z.string().describe(
    "Fully qualified resource Id of the subnet to host customer apps in Azure Spring Apps",
  ).nullish(),
  "serviceCidr": z.string().describe("Azure Spring Apps service reserved CIDR")
    .nullish(),
  "serviceRuntimeNetworkResourceGroup": z.string().describe(
    "Name of the resource group containing network resources of Azure Spring Apps Service Runtime",
  ).nullish(),
  "appNetworkResourceGroup": z.string().describe(
    "Name of the resource group containing network resources for customer apps in Azure Spring Apps",
  ).nullish(),
  "outboundIPs": z.looseObject({
    "publicIPs": z.array(z.string()).describe("A list of public IP addresses.")
      .nullish(),
  }).describe("Desired outbound IP resources for Azure Spring Apps resource.")
    .nullish(),
  "requiredTraffics": z.array(RequiredTraffic).describe(
    "Required inbound or outbound traffics for Azure Spring Apps resource.",
  ).nullish(),
  "ingressConfig": IngressConfig.describe(
    "Ingress configuration payload for Azure Spring Apps resource.",
  ).nullish(),
  "outboundType": z.string().describe(
    "The egress traffic type of Azure Spring Apps VNet instances.",
  ).nullish(),
});

const ServiceVNetAddons = z.looseObject({
  "logStreamPublicEndpoint": z.boolean().describe(
    "Indicates whether the log stream in vnet injection instance could be accessed from internet.",
  ).nullish(),
  "dataPlanePublicEndpoint": z.boolean().describe(
    "Indicates whether the data plane components(log stream, app connect, remote debugging) in vnet injection instance could be accessed from internet.",
  ).nullish(),
  "privateStorageAccess": z.string().describe(
    "Indicates whether the vnet injection service enables private links for backend storage account and container registry.",
  ).nullish(),
  "privateDnsZoneId": z.string().describe(
    "Fully qualified resource Id of the Private DNS zone to link with the customer virtual network.",
  ).nullish(),
});

const MaintenanceScheduleConfiguration = z.looseObject({
  "frequency": z.string().describe("The frequency to run the maintenance job")
    .nullish(),
});

const MarketplaceResource = z.looseObject({
  "plan": z.string().describe(
    "The plan id of the 3rd Party Artifact that is being procured.",
  ).nullish(),
  "publisher": z.string().describe(
    "The publisher id of the 3rd Party Artifact that is being bought.",
  ).nullish(),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured.",
  ).nullish(),
});

const ClusterResourceProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning state of the Service")
    .nullish(),
  "networkProfile": NetworkProfile.describe("Network profile of the Service")
    .nullish(),
  "vnetAddons": ServiceVNetAddons.describe(
    "Additional Service settings in vnet injection instance",
  ).nullish(),
  "maintenanceScheduleConfiguration": MaintenanceScheduleConfiguration.describe(
    "Additional Service settings for planned maintenance",
  ).nullish(),
  "version": z.number().int().describe("Version of the Service").nullish(),
  "serviceId": z.string().describe(
    "ServiceInstanceEntity Id which uniquely identifies a created resource",
  ).nullish(),
  "managedEnvironmentId": z.string().describe(
    "The resource Id of the Managed Environment that the Spring Apps instance builds on",
  ).nullish(),
  "infraResourceGroup": z.string().describe(
    "The name of the resource group that contains the infrastructure resources",
  ).nullish(),
  "powerState": z.string().describe("Power state of the Service").nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "fqdn": z.string().describe(
    "Fully qualified dns name of the service instance",
  ).nullish(),
  "marketplaceResource": MarketplaceResource.describe(
    "Purchasing 3rd party product of the Service resource.",
  ).nullish(),
});

const SystemAssignedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "Type of managed service identity (either system assigned, or none).",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the Sku").nullish(),
  "tier": z.string().describe("Tier of the Sku").nullish(),
  "capacity": z.number().int().describe(
    "Current capacity of the target resource",
  ).nullish(),
});

const ServiceResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "location": z.string().describe("The GEO location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags of the service which is a list of key value pairs that describe the resource.",
  ).nullish(),
  "properties": ClusterResourceProperties.describe(
    "Properties of the Service resource",
  ).nullish(),
  "identity": SystemAssignedServiceIdentity.describe(
    "Managed Identity of the Service resource",
  ).nullish(),
  "sku": Sku.describe("Sku of the Service resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ClusterResourcePropertiesCreate.nullish(),
  "identity": SystemAssignedServiceIdentityCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ClusterResourcePropertiesUpdate.nullish(),
  "identity": SystemAssignedServiceIdentityUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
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
    "Name of the spring (path parameter serviceName).",
  ).optional(),
  "location": z.string().describe("The GEO location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags of the service which is a list of key value pairs that describe the resource.",
  ).nullish(),
  "properties": ClusterResourcePropertiesInput.describe(
    "Properties of the Service resource",
  ).nullish(),
  "identity": SystemAssignedServiceIdentityInput.describe(
    "Managed Identity of the Service resource",
  ).nullish(),
  "sku": SkuInput.describe("Sku of the Service resource").nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring. Registered at `@swamp/azure/appplatform/spring`. */
export const model = {
  type: "@swamp/azure/appplatform/spring",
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
      description: "Methods added: validate, eurekaServersList",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
      description: "Microsoft.AppPlatform/Spring as last read from Azure",
      schema: ServiceResource,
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
      description: "A spring found by list, named from its ARM ID",
      schema: ServiceResource,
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
        "Create the spring, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Service and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Operation to update an exiting Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Operation to delete a Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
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
    "listForCluster": {
      description: "Get collection of buildpack bindings under all builders.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listForCluster"],
          "listForCluster",
          args,
          false,
          "secretResult",
        ),
    },
    "deploymentsListForCluster": {
      description: "List deployments for a certain service",
      arguments: z.object({
        "version": z.array(z.string()).describe(
          "Version of the deployments to be listed",
        ).optional(),
        "$expand": z.string().describe(
          "The expand expression to apply on the operation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deploymentsListForCluster"],
          "deploymentsListForCluster",
          args,
          false,
        ),
    },
    "disableApmGlobally": {
      description: "Disable an APM globally.",
      arguments: z.object({
        "resourceId": z.string().describe("Resource Id of the APM").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableApmGlobally"],
          "disableApmGlobally",
          args,
          true,
        ),
    },
    "disableTestEndpoint": {
      description: "Disable test endpoint functionality for a Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableTestEndpoint"],
          "disableTestEndpoint",
          args,
          true,
        ),
    },
    "enableApmGlobally": {
      description: "Enable an APM globally.",
      arguments: z.object({
        "resourceId": z.string().describe("Resource Id of the APM").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableApmGlobally"],
          "enableApmGlobally",
          args,
          true,
        ),
    },
    "enableTestEndpoint": {
      description: "Enable test endpoint functionality for a Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableTestEndpoint"],
          "enableTestEndpoint",
          args,
          true,
          "secretResult",
        ),
    },
    "flushVnetDnsSetting": {
      description:
        "Flush Virtual Network DNS settings for a VNET injected Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["flushVnetDnsSetting"],
          "flushVnetDnsSetting",
          args,
          true,
        ),
    },
    "listGloballyEnabledApms": {
      description: "List globally enabled APMs for a Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listGloballyEnabledApms"],
          "listGloballyEnabledApms",
          args,
          false,
        ),
    },
    "listTestKeys": {
      description: "List test keys for a Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listTestKeys"],
          "listTestKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateTestKey": {
      description: "Regenerate a test key for a Service.",
      arguments: z.object({
        "keyType": z.string().describe(
          "Type of the test key Known values: Primary, Secondary.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateTestKey"],
          "regenerateTestKey",
          args,
          true,
          "secretResult",
        ),
    },
    "start": {
      description: "Start a Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stop a Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "listSupportedApmTypes": {
      description: "List supported APM types for a Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSupportedApmTypes"],
          "listSupportedApmTypes",
          args,
          false,
        ),
    },
    "listSupportedServerVersions": {
      description:
        "Lists all of the available server versions supported by Microsoft.AppPlatform provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSupportedServerVersions"],
          "listSupportedServerVersions",
          args,
          false,
        ),
    },
    "validate": {
      description: "Check if the config server settings are valid.",
      arguments: z.object({
        "gitProperty": ConfigServerGitPropertyInput.describe(
          "Property of git environment.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
    "eurekaServersList": {
      description: "List the eureka server settings.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["eurekaServersList"],
          "eurekaServersList",
          args,
          false,
        ),
    },
  },
};
