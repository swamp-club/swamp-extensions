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

// Auto-generated extension model for @swamp/azure/hybridcontainerservice/virtual-network
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridContainerService/virtualNetworks.
 *
 * The Virtual Network resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridContainerService/virtualNetworks/{virtualNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridContainerService/virtualNetworks/{virtualNetworkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridContainerService/virtualNetworks/{virtualNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridContainerService/virtualNetworks/{virtualNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridContainerService/virtualNetworks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridContainerService/virtualNetworks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridContainerService",
    "resourceType": "virtualNetworks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridContainerService/virtualNetworks/{virtualNetworkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualNetworkName": "name",
    },
    "knownApiVersions": [
      "2026-04-01-preview",
      "2024-01-01",
      "2023-11-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-01-preview",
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
        "properties.infraVnetProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.infraVnetProfile.hci",
        "2024-01-01",
        null,
      ],
      [
        "properties.infraVnetProfile.hci.mocGroup",
        "2024-01-01",
        null,
      ],
      [
        "properties.infraVnetProfile.hci.mocLocation",
        "2024-01-01",
        null,
      ],
      [
        "properties.infraVnetProfile.hci.mocVnetName",
        "2024-01-01",
        null,
      ],
      [
        "properties.vipPool",
        "2024-01-01",
        null,
      ],
      [
        "properties.vipPool[].startIP",
        "2024-01-01",
        null,
      ],
      [
        "properties.vipPool[].endIP",
        "2024-01-01",
        null,
      ],
      [
        "properties.vmipPool",
        "2024-01-01",
        null,
      ],
      [
        "properties.vmipPool[].startIP",
        "2024-01-01",
        null,
      ],
      [
        "properties.vmipPool[].endIP",
        "2024-01-01",
        null,
      ],
      [
        "properties.dnsServers",
        "2024-01-01",
        null,
      ],
      [
        "properties.gateway",
        "2024-01-01",
        null,
      ],
      [
        "properties.ipAddressPrefix",
        "2024-01-01",
        null,
      ],
      [
        "properties.vlanID",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VirtualNetworkPropertiesInfraVnetProfileHciInput = z.object({
  "mocGroup": z.string().describe("Group in MOC(Microsoft On-premises Cloud)")
    .nullish(),
  "mocLocation": z.string().describe(
    "Location in MOC(Microsoft On-premises Cloud)",
  ).nullish(),
  "mocVnetName": z.string().describe(
    "Virtual Network name in MOC(Microsoft On-premises Cloud)",
  ).nullish(),
});

const VirtualNetworkPropertiesInfraVnetProfileInput = z.object({
  "hci": VirtualNetworkPropertiesInfraVnetProfileHciInput.describe(
    "Infrastructure network profile for HCI platform",
  ).nullish(),
});

const VirtualNetworkPropertiesVipPoolItemInput = z.object({
  "startIP": z.string().describe("Starting IP address for the IP Pool")
    .nullish(),
  "endIP": z.string().describe("Ending IP address for the IP Pool").nullish(),
});

const VirtualNetworkPropertiesVmipPoolItemInput = z.object({
  "startIP": z.string().describe("Starting IP address for the IP Pool")
    .nullish(),
  "endIP": z.string().describe("Ending IP address for the IP Pool").nullish(),
});

const VirtualNetworkPropertiesInput = z.object({
  "infraVnetProfile": VirtualNetworkPropertiesInfraVnetProfileInput.describe(
    "Infrastructure network profile for HCI platform",
  ).nullish(),
  "vipPool": z.array(VirtualNetworkPropertiesVipPoolItemInput).describe(
    "Range of IP Addresses for Kubernetes API Server and services if using HA Proxy load balancer",
  ).nullish(),
  "vmipPool": z.array(VirtualNetworkPropertiesVmipPoolItemInput).describe(
    "Range of IP Addresses for Kubernetes node VMs",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe(
    "List of DNS server IP Addresses associated with the network",
  ).nullish(),
  "gateway": z.string().describe(
    "IP Address of the Gateway associated with the network",
  ).nullish(),
  "ipAddressPrefix": z.string().describe("IP Address Prefix of the network")
    .nullish(),
  "vlanID": z.number().int().describe("VLAN Id used by the network").nullish(),
});

const VirtualNetworkExtendedLocationInput = z.object({
  "type": z.string().describe(
    "The extended location type. Allowed value: 'CustomLocation' Known values: CustomLocation.",
  ).nullish(),
  "name": z.string().describe("ARM Id of the extended location.").nullish(),
});

const VirtualNetworkPropertiesInfraVnetProfileHciCreate: z.ZodType = z.object({
  "mocGroup": z.string().nullish(),
  "mocLocation": z.string().nullish(),
  "mocVnetName": z.string().nullish(),
});

const VirtualNetworkPropertiesInfraVnetProfileCreate: z.ZodType = z.object({
  "hci": VirtualNetworkPropertiesInfraVnetProfileHciCreate.nullish(),
});

const VirtualNetworkPropertiesVipPoolItemCreate: z.ZodType = z.object({
  "startIP": z.string().nullish(),
  "endIP": z.string().nullish(),
});

const VirtualNetworkPropertiesVmipPoolItemCreate: z.ZodType = z.object({
  "startIP": z.string().nullish(),
  "endIP": z.string().nullish(),
});

const VirtualNetworkPropertiesCreate: z.ZodType = z.object({
  "infraVnetProfile": VirtualNetworkPropertiesInfraVnetProfileCreate.nullish(),
  "vipPool": z.array(VirtualNetworkPropertiesVipPoolItemCreate).nullish(),
  "vmipPool": z.array(VirtualNetworkPropertiesVmipPoolItemCreate).nullish(),
  "dnsServers": z.array(z.string()).nullish(),
  "gateway": z.string().nullish(),
  "ipAddressPrefix": z.string().nullish(),
  "vlanID": z.number().int().nullish(),
});

const VirtualNetworkExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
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

const VirtualNetworkPropertiesInfraVnetProfileHci = z.looseObject({
  "mocGroup": z.string().describe("Group in MOC(Microsoft On-premises Cloud)")
    .nullish(),
  "mocLocation": z.string().describe(
    "Location in MOC(Microsoft On-premises Cloud)",
  ).nullish(),
  "mocVnetName": z.string().describe(
    "Virtual Network name in MOC(Microsoft On-premises Cloud)",
  ).nullish(),
});

const VirtualNetworkPropertiesInfraVnetProfile = z.looseObject({
  "hci": VirtualNetworkPropertiesInfraVnetProfileHci.describe(
    "Infrastructure network profile for HCI platform",
  ).nullish(),
});

const VirtualNetworkPropertiesVipPoolItem = z.looseObject({
  "startIP": z.string().describe("Starting IP address for the IP Pool")
    .nullish(),
  "endIP": z.string().describe("Ending IP address for the IP Pool").nullish(),
});

const VirtualNetworkPropertiesVmipPoolItem = z.looseObject({
  "startIP": z.string().describe("Starting IP address for the IP Pool")
    .nullish(),
  "endIP": z.string().describe("Ending IP address for the IP Pool").nullish(),
});

const VirtualNetworkPropertiesStatusOperationStatusError = z.looseObject({
  "code": z.string().describe("The error code from the operation.").nullish(),
  "message": z.string().describe("The error message from the operation.")
    .nullish(),
});

const VirtualNetworkPropertiesStatusOperationStatus = z.looseObject({
  "error": VirtualNetworkPropertiesStatusOperationStatusError.describe(
    "The error if any from the operation.",
  ).nullish(),
  "operationId": z.string().describe("The identifier of the operation.")
    .nullish(),
  "status": z.string().describe("The status of the operation.").nullish(),
});

const VirtualNetworkPropertiesStatus = z.looseObject({
  "operationStatus": VirtualNetworkPropertiesStatusOperationStatus.describe(
    "The detailed status of the long running operation.",
  ).nullish(),
});

const VirtualNetworkProperties = z.looseObject({
  "infraVnetProfile": VirtualNetworkPropertiesInfraVnetProfile.describe(
    "Infrastructure network profile for HCI platform",
  ).nullish(),
  "vipPool": z.array(VirtualNetworkPropertiesVipPoolItem).describe(
    "Range of IP Addresses for Kubernetes API Server and services if using HA Proxy load balancer",
  ).nullish(),
  "vmipPool": z.array(VirtualNetworkPropertiesVmipPoolItem).describe(
    "Range of IP Addresses for Kubernetes node VMs",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe(
    "List of DNS server IP Addresses associated with the network",
  ).nullish(),
  "gateway": z.string().describe(
    "IP Address of the Gateway associated with the network",
  ).nullish(),
  "ipAddressPrefix": z.string().describe("IP Address Prefix of the network")
    .nullish(),
  "vlanID": z.number().int().describe("VLAN Id used by the network").nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Pending"),
    z.literal("Creating"),
    z.literal("Deleting"),
    z.literal("Updating"),
    z.literal("Upgrading"),
    z.literal("Accepted"),
  ]).describe("The provisioning state of the virtual network resource")
    .nullish(),
  "status": VirtualNetworkPropertiesStatus.describe(
    "Status of the virtual network resource",
  ).nullish(),
});

const VirtualNetworkExtendedLocation = z.looseObject({
  "type": z.string().describe(
    "The extended location type. Allowed value: 'CustomLocation'",
  ).nullish(),
  "name": z.string().describe("ARM Id of the extended location.").nullish(),
});

const VirtualNetwork = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Parameter for the name of the virtual network")
    .nullish(),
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
  "properties": VirtualNetworkProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": VirtualNetworkExtendedLocation.describe(
    "Extended location pointing to the underlying infrastructure",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": VirtualNetworkPropertiesCreate.nullish(),
  "extendedLocation": VirtualNetworkExtendedLocationCreate.nullish(),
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
    "Name of the virtual-network (path parameter virtualNetworkName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": VirtualNetworkPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": VirtualNetworkExtendedLocationInput.describe(
    "Extended location pointing to the underlying infrastructure",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HybridContainerService/virtualNetworks. Registered at `@swamp/azure/hybridcontainerservice/virtual-network`. */
export const model = {
  type: "@swamp/azure/hybridcontainerservice/virtual-network",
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
        "Microsoft.HybridContainerService/virtualNetworks as last read from Azure",
      schema: VirtualNetwork,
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
      description: "A virtual-network found by list, named from its ARM ID",
      schema: VirtualNetwork,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-network, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified virtual network resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-network is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patches the virtual network resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified virtual network resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-network resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
