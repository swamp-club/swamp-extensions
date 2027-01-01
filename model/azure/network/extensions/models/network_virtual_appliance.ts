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

// Auto-generated extension model for @swamp/azure/network/network-virtual-appliance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkVirtualAppliances.
 *
 * NetworkVirtualAppliance Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}",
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
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/networkVirtualAppliances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
    ],
  },
  "networkVirtualApplianceConnectionsCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "idArg",
        "wire": "id",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
    ],
    "pathArgs": {
      "connectionName": "connectionName",
    },
  },
  "networkVirtualApplianceConnectionsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
    ],
    "pathArgs": {
      "connectionName": "connectionName",
    },
  },
  "networkVirtualApplianceConnectionsDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
    ],
    "pathArgs": {
      "connectionName": "connectionName",
    },
  },
  "networkVirtualApplianceConnectionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
    ],
  },
  "reimage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/reimage",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
    ],
  },
  "getBootDiagnosticLogs": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/getBootDiagnosticLogs",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "instanceId",
        "wire": "instanceId",
      },
      {
        "arg": "serialConsoleStorageSasUrl",
        "wire": "serialConsoleStorageSasUrl",
      },
      {
        "arg": "consoleScreenshotStorageSasUrl",
        "wire": "consoleScreenshotStorageSasUrl",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
    ],
  },
  "prepareMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/prepareMigration",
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
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
  "executeMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/executeMigration",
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
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
  "commitMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/commitMigration",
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
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
  "abortMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/abortMigration",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "networkVirtualAppliances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkVirtualApplianceName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.nvaSku",
        "2020-05-01",
        null,
      ],
      [
        "properties.nvaSku.vendor",
        "2020-05-01",
        null,
      ],
      [
        "properties.nvaSku.bundledScaleUnit",
        "2020-05-01",
        null,
      ],
      [
        "properties.nvaSku.marketPlaceVersion",
        "2020-05-01",
        null,
      ],
      [
        "properties.loadBalancerConfiguration",
        "2026-05-01",
        null,
      ],
      [
        "properties.loadBalancerConfiguration.loadDistribution",
        "2025-05-01",
        null,
      ],
      [
        "properties.loadBalancerConfiguration.idleTimeoutInMinutes",
        "2025-05-01",
        null,
      ],
      [
        "properties.bootStrapConfigurationBlobs",
        "2020-05-01",
        null,
      ],
      [
        "properties.cloudInitConfigurationBlobs",
        "2020-05-01",
        null,
      ],
      [
        "properties.cloudInitConfiguration",
        "2020-05-01",
        null,
      ],
      [
        "properties.sshPublicKey",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile",
        "2023-11-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations",
        "2023-11-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].type",
        "2023-11-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties",
        "2023-11-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations",
        "2023-11-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].name",
        "2023-11-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties",
        "2023-11-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.primary",
        "2023-11-01",
        null,
      ],
      [
        "properties.additionalNics",
        "2022-11-01",
        null,
      ],
      [
        "properties.additionalNics[].name",
        "2022-11-01",
        null,
      ],
      [
        "properties.additionalNics[].hasPublicIp",
        "2022-11-01",
        null,
      ],
      [
        "properties.internetIngressPublicIps",
        "2023-06-01",
        null,
      ],
      [
        "properties.internetIngressPublicIps[].id",
        "2023-06-01",
        null,
      ],
      [
        "properties.delegation",
        "2022-07-01",
        null,
      ],
      [
        "properties.delegation.serviceName",
        "2022-07-01",
        null,
      ],
      [
        "properties.partnerManagedResource",
        "2022-07-01",
        null,
      ],
      [
        "properties.nvaInterfaceConfigurations",
        "2024-10-01",
        null,
      ],
      [
        "properties.nvaInterfaceConfigurations[].subnet",
        "2024-10-01",
        null,
      ],
      [
        "properties.nvaInterfaceConfigurations[].subnet.id",
        "2024-10-01",
        null,
      ],
      [
        "properties.nvaInterfaceConfigurations[].type",
        "2024-10-01",
        null,
      ],
      [
        "properties.nvaInterfaceConfigurations[].name",
        "2024-10-01",
        null,
      ],
      [
        "properties.addressFamily",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VirtualApplianceSkuPropertiesInput = z.object({
  "vendor": z.string().describe("Virtual Appliance Vendor.").nullish(),
  "bundledScaleUnit": z.string().describe("Virtual Appliance Scale Unit.")
    .nullish(),
  "marketPlaceVersion": z.string().describe("Virtual Appliance Version.")
    .nullish(),
});

const NetworkVirtualApplianceLoadBalancerConfigurationInput = z.object({
  "loadDistribution": z.string().describe(
    "The load distribution policy. Default uses a five-tuple hash of source IP, destination IP, source port, destination port, and protocol. SourceIP uses a two-tuple hash of source IP and destination IP. SourceIPProtocol uses a three-tuple hash of source IP, destination IP, and protocol. When omitted, Default is used. Known values: Default, SourceIP, SourceIPProtocol.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the load-balancing rule, in minutes. When omitted, the managed NVA platform default of 5 minutes is used. Values outside 4 through 100 are rejected with HTTP 400 InvalidParameter.",
  ).nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const VirtualApplianceIPConfigurationPropertiesInput = z.object({
  "primary": z.boolean().describe(
    "Whether or not this is primary IP configuration of the NIC.",
  ).nullish(),
});

const VirtualApplianceIPConfigurationInput = z.object({
  "name": z.string().describe(
    "For hub NVAs, primary IP configs must be named 'privatenicipconfig' and 'publicnicipconfig', with non-primary configs using these prefixes; no naming restrictions apply for NVAs in VNets. Maximum 80 character are allowed.",
  ).nullish(),
  "properties": VirtualApplianceIPConfigurationPropertiesInput.describe(
    "Represents a single IP configuration properties.",
  ).nullish(),
});

const VirtualApplianceNetworkInterfaceConfigurationPropertiesInput = z.object({
  "ipConfigurations": z.array(VirtualApplianceIPConfigurationInput).nullish(),
});

const VirtualApplianceNetworkInterfaceConfigurationInput = z.object({
  "type": z.string().describe(
    "NIC type. This should be either PublicNic or PrivateNic. Known values: PublicNic, PrivateNic.",
  ).nullish(),
  "properties": VirtualApplianceNetworkInterfaceConfigurationPropertiesInput
    .describe("Represents a single NIC configuration properties.").nullish(),
});

const NetworkVirtualAppliancePropertiesFormatNetworkProfileInput = z.object({
  "networkInterfaceConfigurations": z.array(
    VirtualApplianceNetworkInterfaceConfigurationInput,
  ).nullish(),
});

const VirtualApplianceAdditionalNicPropertiesInput = z.object({
  "name": z.string().describe("Name of additional nic").nullish(),
  "hasPublicIp": z.boolean().describe(
    "Flag (true or false) for Intent for Public Ip on additional nic",
  ).nullish(),
});

const InternetIngressPublicIpsPropertiesInput = z.object({
  "id": z.string().describe("Resource Uri of Public Ip").nullish(),
});

const DelegationPropertiesInput = z.object({
  "serviceName": z.string().describe(
    "The service name to which the NVA is delegated.",
  ).nullish(),
});

const PartnerManagedResourcePropertiesInput = z.object({});

const NvaInVnetSubnetReferencePropertiesInput = z.object({
  "id": z.string().describe("Resource Uri of Subnet").nullish(),
});

const NvaInterfaceConfigurationsPropertiesInput = z.object({
  "subnet": NvaInVnetSubnetReferencePropertiesInput.describe(
    "A subnet resource id where the NIC will be deployed. Each subnet resource uri should be unique.",
  ).nullish(),
  "type": z.array(z.string()).describe(
    "Specifies the NIC types for the NVA interface configuration. Allowed values: PrivateNic, PublicNic, AdditionalPrivateNic, AdditionalPublicNic. Only the combination of PrivateNic and PublicNic is currently supported.",
  ).nullish(),
  "name": z.string().describe(
    "Specifies the name of the interface. Maximum length is 70 characters.",
  ).nullish(),
});

const NetworkVirtualAppliancePropertiesFormatInput = z.object({
  "nvaSku": VirtualApplianceSkuPropertiesInput.describe(
    "Network Virtual Appliance SKU.",
  ).nullish(),
  "loadBalancerConfiguration":
    NetworkVirtualApplianceLoadBalancerConfigurationInput.describe(
      "Configuration of the internal load balancer for a managed Network Virtual Appliance in a virtual hub or virtual network. Not applicable to partner-managed load balancers on SaaS NVAs. When omitted on create or update, Default distribution and a 5-minute idle timeout are used.",
    ).nullish(),
  "bootStrapConfigurationBlobs": z.array(z.string()).describe(
    "BootStrapConfigurationBlobs storage URLs.",
  ).nullish(),
  "virtualHub": SubResourceInput.describe(
    "The Virtual Hub where Network Virtual Appliance is being deployed.",
  ).nullish(),
  "cloudInitConfigurationBlobs": z.array(z.string()).describe(
    "CloudInitConfigurationBlob storage URLs.",
  ).nullish(),
  "cloudInitConfiguration": z.string().describe(
    "CloudInitConfiguration string in plain text.",
  ).nullish(),
  "virtualApplianceAsn": z.number().int().describe(
    "VirtualAppliance ASN. Microsoft private, public and IANA reserved ASN are not supported.",
  ).nullish(),
  "sshPublicKey": z.string().describe("Public key for SSH login.").nullish(),
  "networkProfile": NetworkVirtualAppliancePropertiesFormatNetworkProfileInput
    .describe(
      "Network Profile containing configurations for Public and Private NIC.",
    ).nullish(),
  "additionalNics": z.array(VirtualApplianceAdditionalNicPropertiesInput)
    .describe(
      "Details required for Additional Network Interface. This property is not compatible with the NVA deployed in VNets.",
    ).nullish(),
  "internetIngressPublicIps": z.array(InternetIngressPublicIpsPropertiesInput)
    .describe(
      "List of Resource Uri of Public IPs for Internet Ingress Scenario.",
    ).nullish(),
  "delegation": DelegationPropertiesInput.describe(
    "The delegation for the Virtual Appliance. Only appliable for SaaS NVA.",
  ).nullish(),
  "partnerManagedResource": PartnerManagedResourcePropertiesInput.describe(
    "The delegation for the Virtual Appliance",
  ).nullish(),
  "nvaInterfaceConfigurations": z.array(
    NvaInterfaceConfigurationsPropertiesInput,
  ).describe("The NVA in VNet interface configurations").nullish(),
  "addressFamily": z.array(z.string()).describe(
    'The address families to deploy the NVA in. ["IPv4", "IPv6"] deploys a dual-stack NVA (the vHub/VNet must also be dual-stack). ["IPv4"], an empty array, or omitting the field deploys an IPv4-only NVA. The value "IPv6" may only appear in combination with "IPv4"; standalone ["IPv6"] is reserved for future use and is rejected by the service today.',
  ).nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesInput =
  z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesInput
      .nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const VirtualApplianceSkuPropertiesCreate: z.ZodType = z.object({
  "vendor": z.string().nullish(),
  "bundledScaleUnit": z.string().nullish(),
  "marketPlaceVersion": z.string().nullish(),
});

const NetworkVirtualApplianceLoadBalancerConfigurationCreate: z.ZodType = z
  .object({
    "loadDistribution": z.string().nullish(),
    "idleTimeoutInMinutes": z.number().int().nullish(),
  });

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VirtualApplianceIPConfigurationPropertiesCreate: z.ZodType = z.object({
  "primary": z.boolean().nullish(),
});

const VirtualApplianceIPConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualApplianceIPConfigurationPropertiesCreate.nullish(),
});

const VirtualApplianceNetworkInterfaceConfigurationPropertiesCreate: z.ZodType =
  z.object({
    "ipConfigurations": z.array(VirtualApplianceIPConfigurationCreate)
      .nullish(),
  });

const VirtualApplianceNetworkInterfaceConfigurationCreate: z.ZodType = z.object(
  {
    "type": z.string().nullish(),
    "properties": VirtualApplianceNetworkInterfaceConfigurationPropertiesCreate
      .nullish(),
  },
);

const NetworkVirtualAppliancePropertiesFormatNetworkProfileCreate: z.ZodType = z
  .object({
    "networkInterfaceConfigurations": z.array(
      VirtualApplianceNetworkInterfaceConfigurationCreate,
    ).nullish(),
  });

const VirtualApplianceAdditionalNicPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "hasPublicIp": z.boolean().nullish(),
});

const InternetIngressPublicIpsPropertiesCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DelegationPropertiesCreate: z.ZodType = z.object({
  "serviceName": z.string().nullish(),
});

const PartnerManagedResourcePropertiesCreate: z.ZodType = z.object({});

const NvaInVnetSubnetReferencePropertiesCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NvaInterfaceConfigurationsPropertiesCreate: z.ZodType = z.object({
  "subnet": NvaInVnetSubnetReferencePropertiesCreate.nullish(),
  "type": z.array(z.string()).nullish(),
  "name": z.string().nullish(),
});

const NetworkVirtualAppliancePropertiesFormatCreate: z.ZodType = z.object({
  "nvaSku": VirtualApplianceSkuPropertiesCreate.nullish(),
  "loadBalancerConfiguration":
    NetworkVirtualApplianceLoadBalancerConfigurationCreate.nullish(),
  "bootStrapConfigurationBlobs": z.array(z.string()).nullish(),
  "virtualHub": SubResourceCreate.nullish(),
  "cloudInitConfigurationBlobs": z.array(z.string()).nullish(),
  "cloudInitConfiguration": z.string().nullish(),
  "virtualApplianceAsn": z.number().int().nullish(),
  "sshPublicKey": z.string().nullish(),
  "networkProfile": NetworkVirtualAppliancePropertiesFormatNetworkProfileCreate
    .nullish(),
  "additionalNics": z.array(VirtualApplianceAdditionalNicPropertiesCreate)
    .nullish(),
  "internetIngressPublicIps": z.array(InternetIngressPublicIpsPropertiesCreate)
    .nullish(),
  "delegation": DelegationPropertiesCreate.nullish(),
  "partnerManagedResource": PartnerManagedResourcePropertiesCreate.nullish(),
  "nvaInterfaceConfigurations": z.array(
    NvaInterfaceConfigurationsPropertiesCreate,
  ).nullish(),
  "addressFamily": z.array(z.string()).nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesCreate:
  z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesCreate
      .nullable(),
  ).nullish(),
});

const PropagatedRouteTableInput = z.object({
  "labels": z.array(z.string()).describe("The list of labels.").nullish(),
  "ids": z.array(SubResourceInput).describe(
    "The list of resource ids of all the RouteTables.",
  ).nullish(),
});

const StaticRoutesConfigInput = z.object({
  "propagateStaticRoutes": z.boolean().describe(
    "Boolean indicating whether static routes on this connection are automatically propagate to route tables which this connection propagates to.",
  ).nullish(),
  "vnetLocalRouteOverrideCriteria": z.string().describe(
    "Parameter determining whether NVA in spoke vnet is bypassed for traffic with destination in spoke. Known values: Contains, Equal.",
  ).nullish(),
});

const StaticRouteInput = z.object({
  "name": z.string().describe(
    "The name of the StaticRoute that is unique within a VnetRoute.",
  ).nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "List of all address prefixes.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe("The ip address of the next hop.")
    .nullish(),
});

const VnetRouteInput = z.object({
  "staticRoutesConfig": StaticRoutesConfigInput.describe(
    "Configuration for static routes on this HubVnetConnection.",
  ).nullish(),
  "staticRoutes": z.array(StaticRouteInput).describe(
    "List of all Static Routes.",
  ).nullish(),
});

const RoutingConfigurationInput = z.object({
  "associatedRouteTable": SubResourceInput.describe(
    "The resource id RouteTable associated with this RoutingConfiguration.",
  ).nullish(),
  "propagatedRouteTables": PropagatedRouteTableInput.describe(
    "The list of RouteTables to advertise the routes to.",
  ).nullish(),
  "vnetRoutes": VnetRouteInput.describe(
    "List of routes that control routing from VirtualHub into a virtual network connection.",
  ).nullish(),
  "inboundRouteMap": SubResourceInput.describe(
    "The resource id of the RouteMap associated with this RoutingConfiguration for inbound learned routes.",
  ).nullish(),
  "outboundRouteMap": SubResourceInput.describe(
    "The resource id of theRouteMap associated with this RoutingConfiguration for outbound advertised routes.",
  ).nullish(),
});

const NetworkVirtualApplianceConnectionPropertiesInput = z.object({
  "name": z.string().describe("The name of the resource.").nullish(),
  "asn": z.number().int().describe("Network Virtual Appliance ASN.").nullish(),
  "tunnelIdentifier": z.number().int().describe(
    "Unique identifier for the connection.",
  ).nullish(),
  "bgpPeerAddress": z.array(z.string()).describe(
    "List of bgpPeerAddresses for the NVA instances",
  ).nullish(),
  "enableInternetSecurity": z.boolean().describe("Enable internet security.")
    .nullish(),
  "routingConfiguration": RoutingConfigurationInput.describe(
    "The Routing Configuration indicating the associated and propagated route tables on this connection.",
  ).nullish(),
});

const NetworkVirtualAppliancePrepareMigrationPropertiesInput = z.object({
  "migrationType": z.string().describe(
    "The type of migration workflow to prepare. Known values: MigrateToNewOSVersion, MigrateToNewILBArchitecture.",
  ),
  "marketPlaceVersion": z.string().describe(
    "The marketplace version to migrate to. Applicable when migrationType is MigrateToNewOSVersion.",
  ).nullish(),
});

const NetworkVirtualApplianceExecuteMigrationPropertiesInput = z.object({
  "migrationType": z.string().describe(
    "The type of migration workflow to execute. Known values: MigrateToNewOSVersion, MigrateToNewILBArchitecture.",
  ),
});

const NetworkVirtualApplianceCommitMigrationPropertiesInput = z.object({
  "migrationType": z.string().describe(
    "The type of migration workflow to commit. Known values: MigrateToNewOSVersion, MigrateToNewILBArchitecture.",
  ),
});

const VirtualApplianceSkuProperties = z.looseObject({
  "vendor": z.string().describe("Virtual Appliance Vendor.").nullish(),
  "bundledScaleUnit": z.string().describe("Virtual Appliance Scale Unit.")
    .nullish(),
  "marketPlaceVersion": z.string().describe("Virtual Appliance Version.")
    .nullish(),
});

const NetworkVirtualApplianceLoadBalancerConfiguration = z.looseObject({
  "loadDistribution": z.string().describe(
    "The load distribution policy. Default uses a five-tuple hash of source IP, destination IP, source port, destination port, and protocol. SourceIP uses a two-tuple hash of source IP and destination IP. SourceIPProtocol uses a three-tuple hash of source IP, destination IP, and protocol. When omitted, Default is used.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the load-balancing rule, in minutes. When omitted, the managed NVA platform default of 5 minutes is used. Values outside 4 through 100 are rejected with HTTP 400 InvalidParameter.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const VirtualApplianceNicProperties = z.looseObject({
  "nicType": z.string().describe(
    "NIC type - PublicNic, PrivateNic, or AdditionalNic; AdditionalPrivateNic and AdditionalPublicNic are only supported for NVAs deployed in VNets.",
  ).nullish(),
  "name": z.string().describe("NIC name.").nullish(),
  "publicIpAddress": z.string().describe("Public IP address.").nullish(),
  "privateIpAddress": z.string().describe("Private IP address.").nullish(),
  "publicIpAddressV6": z.string().describe(
    "Public IPv6 address. Populated for dual-stack NVAs, including on additional-NIC configurations when the NVA is dual-stack.",
  ).nullish(),
  "privateIpAddressV6": z.string().describe(
    "Private IPv6 address. Populated for dual-stack NVAs, including on additional-NIC configurations when the NVA is dual-stack.",
  ).nullish(),
  "instanceName": z.string().describe("Instance on which nic is attached.")
    .nullish(),
});

const VirtualApplianceIPConfigurationProperties = z.looseObject({
  "primary": z.boolean().describe(
    "Whether or not this is primary IP configuration of the NIC.",
  ).nullish(),
});

const VirtualApplianceIPConfiguration = z.looseObject({
  "name": z.string().describe(
    "For hub NVAs, primary IP configs must be named 'privatenicipconfig' and 'publicnicipconfig', with non-primary configs using these prefixes; no naming restrictions apply for NVAs in VNets. Maximum 80 character are allowed.",
  ).nullish(),
  "properties": VirtualApplianceIPConfigurationProperties.describe(
    "Represents a single IP configuration properties.",
  ).nullish(),
});

const VirtualApplianceNetworkInterfaceConfigurationProperties = z.looseObject({
  "ipConfigurations": z.array(VirtualApplianceIPConfiguration).nullish(),
});

const VirtualApplianceNetworkInterfaceConfiguration = z.looseObject({
  "type": z.string().describe(
    "NIC type. This should be either PublicNic or PrivateNic.",
  ).nullish(),
  "properties": VirtualApplianceNetworkInterfaceConfigurationProperties
    .describe("Represents a single NIC configuration properties.").nullish(),
});

const NetworkVirtualAppliancePropertiesFormatNetworkProfile = z.looseObject({
  "networkInterfaceConfigurations": z.array(
    VirtualApplianceNetworkInterfaceConfiguration,
  ).nullish(),
});

const VirtualApplianceAdditionalNicProperties = z.looseObject({
  "name": z.string().describe("Name of additional nic").nullish(),
  "hasPublicIp": z.boolean().describe(
    "Flag (true or false) for Intent for Public Ip on additional nic",
  ).nullish(),
});

const InternetIngressPublicIpsProperties = z.looseObject({
  "id": z.string().describe("Resource Uri of Public Ip").nullish(),
});

const DelegationProperties = z.looseObject({
  "serviceName": z.string().describe(
    "The service name to which the NVA is delegated.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning states of a resource.")
    .nullish(),
});

const PartnerManagedResourceProperties = z.looseObject({
  "id": z.string().describe("The partner managed resource id.").nullish(),
  "internalLoadBalancerId": z.string().describe(
    "The partner managed ILB resource id",
  ).nullish(),
  "standardLoadBalancerId": z.string().describe(
    "The partner managed SLB resource id",
  ).nullish(),
});

const NvaInVnetSubnetReferenceProperties = z.looseObject({
  "id": z.string().describe("Resource Uri of Subnet").nullish(),
});

const NvaInterfaceConfigurationsProperties = z.looseObject({
  "subnet": NvaInVnetSubnetReferenceProperties.describe(
    "A subnet resource id where the NIC will be deployed. Each subnet resource uri should be unique.",
  ).nullish(),
  "type": z.array(z.string()).describe(
    "Specifies the NIC types for the NVA interface configuration. Allowed values: PrivateNic, PublicNic, AdditionalPrivateNic, AdditionalPublicNic. Only the combination of PrivateNic and PublicNic is currently supported.",
  ).nullish(),
  "name": z.string().describe(
    "Specifies the name of the interface. Maximum length is 70 characters.",
  ).nullish(),
});

const NetworkVirtualApplianceMigrationStatus = z.looseObject({
  "migrationType": z.string().describe(
    "The type of migration workflow currently in progress or last performed.",
  ).nullish(),
  "migrationPhase": z.string().describe(
    "The current phase of the migration workflow (for example, Prepare, Execute, Commit, or Abort).",
  ).nullish(),
  "migrationPhaseStatus": z.string().describe(
    "The detailed status of the current migration phase.",
  ).nullish(),
});

const NetworkVirtualAppliancePropertiesFormat = z.looseObject({
  "nvaSku": VirtualApplianceSkuProperties.describe(
    "Network Virtual Appliance SKU.",
  ).nullish(),
  "loadBalancerConfiguration": NetworkVirtualApplianceLoadBalancerConfiguration
    .describe(
      "Configuration of the internal load balancer for a managed Network Virtual Appliance in a virtual hub or virtual network. Not applicable to partner-managed load balancers on SaaS NVAs. When omitted on create or update, Default distribution and a 5-minute idle timeout are used.",
    ).nullish(),
  "addressPrefix": z.string().describe("Address Prefix.").nullish(),
  "addressPrefixV6": z.string().describe("Address Prefix for Dual-Stack NVAs.")
    .nullish(),
  "bootStrapConfigurationBlobs": z.array(z.string()).describe(
    "BootStrapConfigurationBlobs storage URLs.",
  ).nullish(),
  "virtualHub": SubResource.describe(
    "The Virtual Hub where Network Virtual Appliance is being deployed.",
  ).nullish(),
  "cloudInitConfigurationBlobs": z.array(z.string()).describe(
    "CloudInitConfigurationBlob storage URLs.",
  ).nullish(),
  "cloudInitConfiguration": z.string().describe(
    "CloudInitConfiguration string in plain text.",
  ).nullish(),
  "virtualApplianceAsn": z.number().int().describe(
    "VirtualAppliance ASN. Microsoft private, public and IANA reserved ASN are not supported.",
  ).nullish(),
  "sshPublicKey": z.string().describe("Public key for SSH login.").nullish(),
  "virtualApplianceNics": z.array(VirtualApplianceNicProperties).describe(
    "List of Virtual Appliance Network Interfaces.",
  ).nullish(),
  "networkProfile": NetworkVirtualAppliancePropertiesFormatNetworkProfile
    .describe(
      "Network Profile containing configurations for Public and Private NIC.",
    ).nullish(),
  "additionalNics": z.array(VirtualApplianceAdditionalNicProperties).describe(
    "Details required for Additional Network Interface. This property is not compatible with the NVA deployed in VNets.",
  ).nullish(),
  "internetIngressPublicIps": z.array(InternetIngressPublicIpsProperties)
    .describe(
      "List of Resource Uri of Public IPs for Internet Ingress Scenario.",
    ).nullish(),
  "virtualApplianceSites": z.array(SubResource).describe(
    "List of references to VirtualApplianceSite.",
  ).nullish(),
  "virtualApplianceConnections": z.array(SubResource).describe(
    "List of references to VirtualApplianceConnections.",
  ).nullish(),
  "inboundSecurityRules": z.array(SubResource).describe(
    "List of references to InboundSecurityRules.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "deploymentType": z.string().describe(
    "The deployment type. PartnerManaged for the SaaS NVA",
  ).nullish(),
  "delegation": DelegationProperties.describe(
    "The delegation for the Virtual Appliance. Only appliable for SaaS NVA.",
  ).nullish(),
  "partnerManagedResource": PartnerManagedResourceProperties.describe(
    "The delegation for the Virtual Appliance",
  ).nullish(),
  "nvaInterfaceConfigurations": z.array(NvaInterfaceConfigurationsProperties)
    .describe("The NVA in VNet interface configurations").nullish(),
  "addressFamily": z.array(z.string()).describe(
    'The address families to deploy the NVA in. ["IPv4", "IPv6"] deploys a dual-stack NVA (the vHub/VNet must also be dual-stack). ["IPv4"], an empty array, or omitting the field deploys an IPv4-only NVA. The value "IPv6" may only appear in combination with "IPv4"; standalone ["IPv6"] is reserved for future use and is rejected by the service today.',
  ).nullish(),
  "privateIpAddress": z.string().describe(
    "A Internal Load Balancer's HA port frontend IP address. Can be used to set routes & UDR to load balance traffic between NVA instances",
  ).nullish(),
  "privateIpAddressV6": z.string().describe(
    "An Internal Load Balancer's HA port frontend IPv6 address. Can be used to set routes & UDR to load balance traffic between NVA instances. This field appears in dual-stack NVAs.",
  ).nullish(),
  "migrationStatus": NetworkVirtualApplianceMigrationStatus.describe(
    "The migration status of the Network Virtual Appliance.",
  ).nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalproperties =
  z.looseObject({
    "principalId": z.string().describe(
      "The principal id of user assigned identity.",
    ).nullish(),
    "clientId": z.string().describe("The client id of user assigned identity.")
      .nullish(),
  });

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalproperties
      .nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const NetworkVirtualAppliance = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of Network Virtual Appliance.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkVirtualAppliancePropertiesFormat.describe(
    "Properties of the Network Virtual Appliance.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The service principal that has read access to cloud-init and config blob.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NetworkVirtualAppliancePropertiesFormatCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the network-virtual-appliance (path parameter networkVirtualApplianceName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkVirtualAppliancePropertiesFormatInput.describe(
    "Properties of the Network Virtual Appliance.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The service principal that has read access to cloud-init and config blob.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkVirtualAppliances. Registered at `@swamp/azure/network/network-virtual-appliance`. */
export const model = {
  type: "@swamp/azure/network/network-virtual-appliance",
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
      toVersion: "2026.12.23.1",
      description: "API versions added: 2026-07-01",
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
        "Microsoft.Network/networkVirtualAppliances as last read from Azure",
      schema: NetworkVirtualAppliance,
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
        "A network-virtual-appliance found by list, named from its ARM ID",
      schema: NetworkVirtualAppliance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-virtual-appliance, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified Network Virtual Appliance.",
      arguments: z.object({
        "$expand": z.string().describe("Expands referenced resources.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-virtual-appliance is gone.",
      arguments: z.object({
        "$expand": z.string().describe("Expands referenced resources.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a Network Virtual Appliance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Network Virtual Appliance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-virtual-appliance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "networkVirtualApplianceConnectionsCreateOrUpdate": {
      description:
        "Creates a connection to Network Virtual Appliance, if it doesn't exist else updates the existing NVA connection'",
      arguments: z.object({
        "connectionName": z.string().describe("Path parameter connectionName."),
        "idArg": z.string().describe("Resource ID.").nullish(),
        "propertiesArg": NetworkVirtualApplianceConnectionPropertiesInput
          .describe("Properties of the express route connection.").nullish(),
        "nameArg": z.string().describe("The name of the resource.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["networkVirtualApplianceConnectionsCreateOrUpdate"],
          "networkVirtualApplianceConnectionsCreateOrUpdate",
          args,
          true,
        ),
    },
    "networkVirtualApplianceConnectionsGet": {
      description: "Retrieves the details of specified NVA connection.",
      arguments: z.object({
        "connectionName": z.string().describe("Path parameter connectionName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["networkVirtualApplianceConnectionsGet"],
          "networkVirtualApplianceConnectionsGet",
          args,
          false,
        ),
    },
    "networkVirtualApplianceConnectionsDelete": {
      description: "Deletes a NVA connection.",
      arguments: z.object({
        "connectionName": z.string().describe("Path parameter connectionName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["networkVirtualApplianceConnectionsDelete"],
          "networkVirtualApplianceConnectionsDelete",
          args,
          true,
        ),
    },
    "networkVirtualApplianceConnectionsList": {
      description: "Lists NetworkVirtualApplianceConnections under the NVA.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["networkVirtualApplianceConnectionsList"],
          "networkVirtualApplianceConnectionsList",
          args,
          false,
        ),
    },
    "restart": {
      description:
        "Restarts one or more VMs belonging to the specified Network Virtual Appliance.",
      arguments: z.object({
        "instanceIds": z.array(z.string()).describe(
          "The network virtual appliance instance ids. Omitting the network virtual appliance instance ids will result in the operation being performed on all virtual machines belonging to the network virtual appliance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "reimage": {
      description:
        "Reimages one VM belonging to the specified Network Virtual Appliance.",
      arguments: z.object({
        "instanceIds": z.array(z.string()).describe(
          "The network virtual appliance instance ids. Omitting the network virtual appliance instance ids will result in the operation being performed on all virtual machines belonging to the network virtual appliance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reimage"], "reimage", args, true),
    },
    "getBootDiagnosticLogs": {
      description:
        "Retrieves the boot diagnostic logs for a VM instance belonging to the specified Network Virtual Appliance.",
      arguments: z.object({
        "instanceId": z.number().int().describe(
          "The network virtual appliance instance id for which boot diagnostic logs is being requested",
        ).nullish(),
        "serialConsoleStorageSasUrl": z.string().meta({ sensitive: true })
          .describe(
            "Specifies the sas-url to the storage blob into which serial console logs for the requested instance will be written",
          ).nullish(),
        "consoleScreenshotStorageSasUrl": z.string().meta({ sensitive: true })
          .describe(
            "Specifies the sas-url to the storage blob into which console screen shot for the requested instance will be written",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getBootDiagnosticLogs"],
          "getBootDiagnosticLogs",
          args,
          false,
        ),
    },
    "prepareMigration": {
      description:
        "Prepares the migration of the specified Network Virtual Appliance. This is the first step of a migration workflow, such as migrating to a new OS version or to the new internal load balancer architecture.",
      arguments: z.object({
        "propertiesArg": NetworkVirtualAppliancePrepareMigrationPropertiesInput
          .describe("Properties of the prepare migration request.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["prepareMigration"],
          "prepareMigration",
          args,
          true,
        ),
    },
    "executeMigration": {
      description:
        "Executes the migration of the specified Network Virtual Appliance. This step performs the migration workflow that was previously prepared.",
      arguments: z.object({
        "propertiesArg": NetworkVirtualApplianceExecuteMigrationPropertiesInput
          .describe("Properties of the execute migration request.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["executeMigration"],
          "executeMigration",
          args,
          true,
        ),
    },
    "commitMigration": {
      description:
        "Commits the migration of the specified Network Virtual Appliance. This finalizes a previously executed migration workflow.",
      arguments: z.object({
        "propertiesArg": NetworkVirtualApplianceCommitMigrationPropertiesInput
          .describe("Properties of the commit migration request.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["commitMigration"],
          "commitMigration",
          args,
          true,
        ),
    },
    "abortMigration": {
      description:
        "Aborts an in-progress migration of the specified Network Virtual Appliance and rolls back to the previous state.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["abortMigration"],
          "abortMigration",
          args,
          true,
        ),
    },
  },
};
