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

// Auto-generated extension model for @swamp/azure/azurestackhci/virtual-network-subnet
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/virtualNetworks/subnets.
 *
 * The virtual network resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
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
    ],
  },
  "list:listByVirtualNetwork": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualNetworks/{virtualNetworkName}/subnets",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "virtualNetworks/subnets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualNetworkName": "virtualNetworkName",
      "subnetName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.addressPrefix",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.networkSecurityGroup",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.networkSecurityGroup.id",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.natGateway",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.natGateway.resourceId",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.routeTable",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.routeTable.properties",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.routeTable.properties.routes",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.routeTable.properties.routes[].properties",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.routeTable.properties.routes[].properties.addressPrefix",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.routeTable.properties.routes[].properties.nextHopIpAddress",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.routeTable.properties.routes[].name",
        "2024-02-01-preview",
        null,
      ],
      [
        "extendedLocation",
        "2024-02-01-preview",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-02-01-preview",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-02-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NetworkSecurityGroupArmReferenceInput = z.object({
  "id": z.string().describe(
    "The Azure Resource ID for a Network Security Group.",
  ).nullish(),
});

const NatGatewayArmReferenceInput = z.object({
  "resourceId": z.string().describe("The ARM ID for a Network Security Group.")
    .nullish(),
});

const RoutePropertiesInput = z.object({
  "addressPrefix": z.string().describe(
    "The destination CIDR to which the route applies.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe(
    "The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.",
  ).nullish(),
});

const RouteInput = z.object({
  "properties": RoutePropertiesInput.describe("Properties of the route.")
    .nullish(),
  "name": z.string().describe("Name - name of the subnet").nullish(),
});

const RouteTablePropertiesInput = z.object({
  "routes": z.array(RouteInput).describe(
    "Collection of routes contained within a route table.",
  ).nullish(),
});

const RouteTableInput = z.object({
  "properties": RouteTablePropertiesInput.describe(
    "Properties of the route table.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
});

const NetworkSecurityGroupArmReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NatGatewayArmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const RoutePropertiesCreate: z.ZodType = z.object({
  "addressPrefix": z.string().nullish(),
  "nextHopIpAddress": z.string().nullish(),
});

const RouteCreate: z.ZodType = z.object({
  "properties": RoutePropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const RouteTablePropertiesCreate: z.ZodType = z.object({
  "routes": z.array(RouteCreate).nullish(),
});

const RouteTableCreate: z.ZodType = z.object({
  "properties": RouteTablePropertiesCreate.nullish(),
});

const VirtualNetworkSubnetPropertiesCreate: z.ZodType = z.object({
  "addressPrefix": z.string().nullish(),
  "networkSecurityGroup": NetworkSecurityGroupArmReferenceCreate.nullish(),
  "natGateway": NatGatewayArmReferenceCreate.nullish(),
  "routeTable": RouteTableCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const NetworkSecurityGroupArmReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NatGatewayArmReferenceUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const VirtualNetworkSubnetUpdatePropertiesUpdate: z.ZodType = z.object({
  "networkSecurityGroup": NetworkSecurityGroupArmReferenceUpdate.nullish(),
  "natGateway": NatGatewayArmReferenceUpdate.nullish(),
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

const NetworkSecurityGroupArmReference = z.looseObject({
  "id": z.string().describe(
    "The Azure Resource ID for a Network Security Group.",
  ).nullish(),
});

const NatGatewayArmReference = z.looseObject({
  "resourceId": z.string().describe("The ARM ID for a Network Security Group.")
    .nullish(),
});

const RouteProperties = z.looseObject({
  "addressPrefix": z.string().describe(
    "The destination CIDR to which the route applies.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe(
    "The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.",
  ).nullish(),
});

const Route = z.looseObject({
  "properties": RouteProperties.describe("Properties of the route.").nullish(),
  "name": z.string().describe("Name - name of the subnet").nullish(),
});

const RouteTableProperties = z.looseObject({
  "routes": z.array(Route).describe(
    "Collection of routes contained within a route table.",
  ).nullish(),
});

const RouteTable = z.looseObject({
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": RouteTableProperties.describe("Properties of the route table.")
    .nullish(),
});

const VirtualNetworkSubnetIpConfigurationReference = z.looseObject({
  "id": z.string().describe("The Azure Resource ID for a Network Interface.")
    .nullish(),
});

const VirtualNetworkSubnetStatusProvisioningStatus = z.looseObject({
  "operationId": z.string().describe(
    "The ID of the operation performed on the virtual network subnet",
  ).nullish(),
  "status": z.string().describe(
    "The status of the operation performed on the virtual network subnet [Succeeded, Failed, InProgress]",
  ).nullish(),
});

const VirtualNetworkSubnetStatus = z.looseObject({
  "errorCode": z.string().describe(
    "VirtualNetworkSubnet provisioning error code",
  ).nullish(),
  "errorMessage": z.string().describe("Descriptive error message").nullish(),
  "provisioningStatus": VirtualNetworkSubnetStatusProvisioningStatus.describe(
    "Public IP provisioning status",
  ).nullish(),
});

const VirtualNetworkSubnetProperties = z.looseObject({
  "addressPrefix": z.string().describe("Subnet CIDR").nullish(),
  "networkSecurityGroup": NetworkSecurityGroupArmReference.describe(
    "Network Security Group attached to the subnet.",
  ).nullish(),
  "natGateway": NatGatewayArmReference.describe(
    "Nat Gateway attached to the subnet for non-vnet traffic.",
  ).nullish(),
  "routeTable": RouteTable.describe(
    "RouteTable defining custom routes for the subnet.",
  ).nullish(),
  "ipConfigurations": z.array(VirtualNetworkSubnetIpConfigurationReference)
    .describe("List of ip configurations for the subnet").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual network subnet resource.",
  ).nullish(),
  "status": VirtualNetworkSubnetStatus.describe(
    "The observed status of the virtual network subnet resource.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const VirtualNetworkSubnet = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the virtual network subnet").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": VirtualNetworkSubnetProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VirtualNetworkSubnetPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": VirtualNetworkSubnetUpdatePropertiesUpdate.nullish(),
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
  "virtualNetworkName": z.string().describe(
    "Path parameter virtualNetworkName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the virtual-network-subnet (path parameter subnetName).",
  ).optional(),
  "properties": z.object({
    "addressPrefix": z.string().describe("Subnet CIDR").nullish(),
    "networkSecurityGroup": NetworkSecurityGroupArmReferenceInput.describe(
      "Network Security Group attached to the subnet.",
    ).nullish(),
    "natGateway": NatGatewayArmReferenceInput.describe(
      "Nat Gateway attached to the subnet for non-vnet traffic.",
    ).nullish(),
    "routeTable": RouteTableInput.describe(
      "RouteTable defining custom routes for the subnet.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/virtualNetworks/subnets. Registered at `@swamp/azure/azurestackhci/virtual-network-subnet`. */
export const model = {
  type: "@swamp/azure/azurestackhci/virtual-network-subnet",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, virtualNetworkName, name, properties, extendedLocation",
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
        "Microsoft.AzureStackHCI/virtualNetworks/subnets as last read from Azure",
      schema: VirtualNetworkSubnet,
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
        "A virtual-network-subnet found by list, named from its ARM ID",
      schema: VirtualNetworkSubnet,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-network-subnet, or converge it to the definition (PUT is idempotent).",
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
      description: "The operation to get a virtual network subnet.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-network-subnet is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a virtual network subnet.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a virtual network.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-network-subnet resources; each is stored as an item named from its ARM ID. Operations: listByVirtualNetwork.",
      arguments: z.object({
        listOperation: z.enum(["listByVirtualNetwork"]).default(
          "listByVirtualNetwork",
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
