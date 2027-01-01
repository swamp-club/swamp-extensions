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

// Auto-generated extension model for @swamp/azure/azurestackhci/edge-machine-network-adapter
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/networkAdapters.
 *
 * Edge Machine Network Adapter Resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/networkAdapters/{networkAdapterName}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/networkAdapters",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "edgeMachines/networkAdapters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/networkAdapters/{networkAdapterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "edgeMachineName": "edgeMachineName",
      "networkAdapterName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const WifiSecret = z.looseObject({
  "secretName": z.string().describe("Name of the secret.").nullish(),
  "secretLocation": z.string().describe("Location of the secret.").nullish(),
  "secretType": z.string().describe("Type of the WiFi secret.").nullish(),
});

const WifiConfigurationDesiredProperties = z.looseObject({
  "ssid": z.string().describe("WiFi SSID.").nullish(),
  "authenticationType": z.string().describe("WiFi authentication type.")
    .nullish(),
  "eapMethod": z.string().describe("EAP method used for authentication.")
    .nullish(),
  "username": z.string().describe(
    "Username for enterprise WiFi authentication.",
  ).nullish(),
  "wifiSecret": WifiSecret.describe("WiFi secret reference.").nullish(),
});

const NetworkAdapterConfiguration = z.looseObject({
  "adapterName": z.string().describe("Adapter name.").nullish(),
  "ip4Address": z.string().describe("IP address.").nullish(),
  "subnetMask": z.string().describe("Subnet mask.").nullish(),
  "defaultGateway": z.string().describe("Default gateway.").nullish(),
  "dnsServers": z.array(z.string()).describe("List of DNS servers.").nullish(),
  "ipInterfaceType": z.string().describe(
    "IP configuration type (Dhcp or Static).",
  ).nullish(),
  "vlanId": z.number().int().describe(
    "VLAN identifier for network segmentation.",
  ).nullish(),
  "interfaceState": z.string().describe(
    "Administrative state of the interface (up or down).",
  ).nullish(),
  "wifiConfiguration": WifiConfigurationDesiredProperties.describe(
    "WiFi configuration desired properties.",
  ).nullish(),
});

const NetworkAdapterProvisioningStatus = z.looseObject({
  "operationId": z.string().describe(
    "The ID of the operation performed on the network adapter.",
  ).nullish(),
  "status": z.string().describe(
    "The status of the operation performed on the network adapter.",
  ).nullish(),
});

const NetworkAdapterStatus = z.looseObject({
  "errorCode": z.string().describe("Network adapter provisioning error code.")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive error message.").nullish(),
  "provisioningStatus": NetworkAdapterProvisioningStatus.describe(
    "Network adapter provisioning status.",
  ).nullish(),
});

const WifiConfigurationReportedProperties = z.looseObject({
  "ssid": z.string().describe("WiFi SSID.").nullish(),
  "authenticationType": z.string().describe("WiFi authentication type.")
    .nullish(),
  "eapMethod": z.string().describe("EAP method used for authentication.")
    .nullish(),
  "signalStrength": z.number().int().describe("WiFi signal strength.")
    .nullish(),
  "lastSuccessfulConnectionTimestamp": z.string().describe(
    "Last successful WiFi connection timestamp.",
  ).nullish(),
  "connectionState": z.string().describe("Current WiFi connection state.")
    .nullish(),
  "username": z.string().describe(
    "Username for enterprise WiFi authentication.",
  ).nullish(),
});

const NetworkAdapterReportedProperties = z.looseObject({
  "adapterName": z.string().describe("Adapter name.").nullish(),
  "ip4Address": z.string().describe("IP address.").nullish(),
  "subnetMask": z.string().describe("Subnet mask.").nullish(),
  "defaultGateway": z.string().describe("Default gateway.").nullish(),
  "dnsServers": z.array(z.string()).describe("List of DNS servers.").nullish(),
  "interfaceDescription": z.string().describe("Interface description of NIC.")
    .nullish(),
  "componentId": z.string().describe("Component ID of NIC.").nullish(),
  "driverVersion": z.string().describe("Driver version of NIC.").nullish(),
  "defaultIsolationId": z.string().describe(
    "Default isolation of management NIC.",
  ).nullish(),
  "macAddress": z.string().describe("MAC address.").nullish(),
  "slot": z.string().describe("The slot attached to the NIC.").nullish(),
  "switchName": z.string().describe("The switch attached to the NIC, if any.")
    .nullish(),
  "interfaceType": z.string().describe("Type of network interface.").nullish(),
  "interfaceSpeed": z.number().int().describe("Interface speed in Mbps.")
    .nullish(),
  "interfaceState": z.string().describe("Current state of the interface.")
    .nullish(),
  "nicType": z.string().describe(
    "The type of NIC (physical, virtual, management).",
  ).nullish(),
  "nicStatus": z.string().describe("The status of NIC (up, disconnected).")
    .nullish(),
  "ipInterfaceType": z.string().describe("IP configuration type.").nullish(),
  "vlanId": z.number().int().describe("VLAN identifier (0-4096).").nullish(),
  "managementInterface": z.boolean().describe(
    "Indicates if this is a management interface.",
  ).nullish(),
  "rdmaCapability": z.string().describe(
    "RDMA capability of the network adapter.",
  ).nullish(),
  "networkAdapterStatus": NetworkAdapterStatus.describe(
    "The observed state of network adapter.",
  ).nullish(),
  "wifiConfiguration": WifiConfigurationReportedProperties.describe(
    "WiFi configuration reported properties.",
  ).nullish(),
});

const EdgeMachineNetworkAdapterProperties = z.looseObject({
  "networkConfiguration": NetworkAdapterConfiguration.describe(
    "The authoritative desired configuration for this specific interface.",
  ).nullish(),
  "reportedProperties": NetworkAdapterReportedProperties.describe(
    "The actual applied configuration reported by the device.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the network adapter resource.",
  ).nullish(),
});

const EdgeMachineNetworkAdapter = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the EdgeMachineNetworkAdapter")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EdgeMachineNetworkAdapterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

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
  "edgeMachineName": z.string().describe("Path parameter edgeMachineName.")
    .optional(),
  "name": z.string().describe(
    "Name of the edge-machine-network-adapter (path parameter networkAdapterName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/networkAdapters. Registered at `@swamp/azure/azurestackhci/edge-machine-network-adapter`. */
export const model = {
  type: "@swamp/azure/azurestackhci/edge-machine-network-adapter",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, edgeMachineName, name",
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
        "Microsoft.AzureStackHCI/edgeMachines/networkAdapters as last read from Azure",
      schema: EdgeMachineNetworkAdapter,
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
        "A edge-machine-network-adapter found by list, named from its ARM ID",
      schema: EdgeMachineNetworkAdapter,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a specific network adapter on an Edge Machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the edge-machine-network-adapter is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List edge-machine-network-adapter resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
  },
};
