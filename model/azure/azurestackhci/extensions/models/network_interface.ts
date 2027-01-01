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

// Auto-generated extension model for @swamp/azure/azurestackhci/network-interface
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/networkInterfaces.
 *
 * The network interface resource definition.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/networkInterfaces/{networkInterfaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/networkInterfaces/{networkInterfaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/networkInterfaces/{networkInterfaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/networkInterfaces/{networkInterfaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/networkInterfaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/networkInterfaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "networkInterfaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/networkInterfaces/{networkInterfaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkInterfaceName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-02-01-preview",
        null,
      ],
      [
        "tags",
        "2024-01-01",
        null,
      ],
      [
        "location",
        "2024-01-01",
        null,
      ],
      [
        "properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.ipConfigurations",
        "2024-01-01",
        null,
      ],
      [
        "properties.ipConfigurations[].name",
        "2024-01-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.privateIPAddress",
        "2024-01-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet",
        "2024-01-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.id",
        "2024-01-01",
        null,
      ],
      [
        "properties.macAddress",
        "2024-01-01",
        null,
      ],
      [
        "properties.dnsSettings",
        "2024-01-01",
        null,
      ],
      [
        "properties.dnsSettings.dnsServers",
        "2024-01-01",
        null,
      ],
      [
        "properties.createFromLocal",
        "2025-02-01-preview",
        null,
      ],
      [
        "properties.networkSecurityGroup",
        "2024-07-15-preview",
        null,
      ],
      [
        "properties.networkSecurityGroup.id",
        "2024-07-15-preview",
        null,
      ],
      [
        "properties.bypassSdnPolicies",
        "2025-09-01-preview",
        null,
      ],
      [
        "extendedLocation",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LogicalNetworkArmReferenceInput = z.object({
  "id": z.string().describe("The Azure Resource ID for a Logical Network.")
    .nullish(),
});

const IPConfigurationPropertiesInput = z.object({
  "privateIPAddress": z.string().describe(
    "PrivateIPAddress - Private IP address of the IP configuration.",
  ).nullish(),
  "subnet": LogicalNetworkArmReferenceInput.describe(
    "Subnet - Name of Subnet bound to the IP configuration.",
  ).nullish(),
});

const IPConfigurationInput = z.object({
  "name": z.string().describe(
    "Name - The name of the resource that is unique within a resource group. This name can be used to access the resource. Set at create; cannot change.",
  ).nullish(),
  "properties": IPConfigurationPropertiesInput.describe(
    "InterfaceIPConfigurationPropertiesFormat properties of IP configuration.",
  ).nullish(),
});

const InterfaceDNSSettingsInput = z.object({
  "dnsServers": z.array(z.string()).describe(
    "List of DNS server IP Addresses for the interface",
  ).nullish(),
});

const NetworkSecurityGroupArmReferenceInput = z.object({
  "id": z.string().describe(
    "The Azure Resource ID for a Network Security Group.",
  ).nullish(),
});

const NetworkInterfacePropertiesInput = z.object({
  "ipConfigurations": z.array(IPConfigurationInput).describe(
    "IPConfigurations - A list of IPConfigurations of the network interface.",
  ).nullish(),
  "macAddress": z.string().describe(
    "MacAddress - The MAC address of the network interface.",
  ).nullish(),
  "dnsSettings": InterfaceDNSSettingsInput.describe(
    "DNS Settings for the interface",
  ).nullish(),
  "createFromLocal": z.boolean().describe(
    "Boolean indicating whether this is a existing local network interface or if one should be created.",
  ).nullish(),
  "networkSecurityGroup": NetworkSecurityGroupArmReferenceInput.describe(
    "NetworkSecurityGroup - Network Security Group attached to the network interface.",
  ).nullish(),
  "bypassSdnPolicies": z.boolean().describe(
    "This setting is applicable only when SDN is supported and enabled in the environment. Indicates whether SDN policies should be bypassed for this network interface. By default, SDN is enabled. Set this value to true only if you want to disable SDN for the network interface.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
});

const LogicalNetworkArmReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IPConfigurationPropertiesCreate: z.ZodType = z.object({
  "privateIPAddress": z.string().nullish(),
  "subnet": LogicalNetworkArmReferenceCreate.nullish(),
});

const IPConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": IPConfigurationPropertiesCreate.nullish(),
});

const InterfaceDNSSettingsCreate: z.ZodType = z.object({
  "dnsServers": z.array(z.string()).nullish(),
});

const NetworkSecurityGroupArmReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NetworkInterfacePropertiesCreate: z.ZodType = z.object({
  "ipConfigurations": z.array(IPConfigurationCreate).nullish(),
  "macAddress": z.string().nullish(),
  "dnsSettings": InterfaceDNSSettingsCreate.nullish(),
  "createFromLocal": z.boolean().nullish(),
  "networkSecurityGroup": NetworkSecurityGroupArmReferenceCreate.nullish(),
  "bypassSdnPolicies": z.boolean().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const LogicalNetworkArmReference = z.looseObject({
  "id": z.string().describe("The Azure Resource ID for a Logical Network.")
    .nullish(),
});

const IPConfigurationProperties = z.looseObject({
  "gateway": z.string().describe("Gateway for network interface").nullish(),
  "prefixLength": z.string().describe("prefixLength for network interface")
    .nullish(),
  "privateIPAddress": z.string().describe(
    "PrivateIPAddress - Private IP address of the IP configuration.",
  ).nullish(),
  "subnet": LogicalNetworkArmReference.describe(
    "Subnet - Name of Subnet bound to the IP configuration.",
  ).nullish(),
});

const IPConfiguration = z.looseObject({
  "name": z.string().describe(
    "Name - The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "properties": IPConfigurationProperties.describe(
    "InterfaceIPConfigurationPropertiesFormat properties of IP configuration.",
  ).nullish(),
});

const InterfaceDNSSettings = z.looseObject({
  "dnsServers": z.array(z.string()).describe(
    "List of DNS server IP Addresses for the interface",
  ).nullish(),
});

const NetworkInterfaceStatusProvisioningStatus = z.looseObject({
  "operationId": z.string().describe(
    "The ID of the operation performed on the network interface",
  ).nullish(),
  "status": z.string().describe(
    "The status of the operation performed on the network interface [Succeeded, Failed, InProgress]",
  ).nullish(),
});

const NetworkInterfaceStatus = z.looseObject({
  "errorCode": z.string().describe("NetworkInterface provisioning error code")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive error message").nullish(),
  "provisioningStatus": NetworkInterfaceStatusProvisioningStatus.describe(
    "Network interface provisioning status",
  ).nullish(),
});

const NetworkSecurityGroupArmReference = z.looseObject({
  "id": z.string().describe(
    "The Azure Resource ID for a Network Security Group.",
  ).nullish(),
});

const NetworkInterfaceProperties = z.looseObject({
  "ipConfigurations": z.array(IPConfiguration).describe(
    "IPConfigurations - A list of IPConfigurations of the network interface.",
  ).nullish(),
  "macAddress": z.string().describe(
    "MacAddress - The MAC address of the network interface.",
  ).nullish(),
  "dnsSettings": InterfaceDNSSettings.describe("DNS Settings for the interface")
    .nullish(),
  "createFromLocal": z.boolean().describe(
    "Boolean indicating whether this is a existing local network interface or if one should be created.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the network interface.",
  ).nullish(),
  "status": NetworkInterfaceStatus.describe(
    "The observed state of network interfaces",
  ).nullish(),
  "networkSecurityGroup": NetworkSecurityGroupArmReference.describe(
    "NetworkSecurityGroup - Network Security Group attached to the network interface.",
  ).nullish(),
  "bypassSdnPolicies": z.boolean().describe(
    "This setting is applicable only when SDN is supported and enabled in the environment. Indicates whether SDN policies should be bypassed for this network interface. By default, SDN is enabled. Set this value to true only if you want to disable SDN for the network interface.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const NetworkInterface = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the network interface").nullish(),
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
  "properties": NetworkInterfaceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkInterfacePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
    "Name of the network-interface (path parameter networkInterfaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": NetworkInterfacePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/networkInterfaces. Registered at `@swamp/azure/azurestackhci/network-interface`. */
export const model = {
  type: "@swamp/azure/azurestackhci/network-interface",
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
        "Microsoft.AzureStackHCI/networkInterfaces as last read from Azure",
      schema: NetworkInterface,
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
      description: "A network-interface found by list, named from its ARM ID",
      schema: NetworkInterface,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-interface, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a network interface",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-interface is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a network interface.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a network interface.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-interface resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listAll.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listAll"]).default(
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
  },
};
