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

// Auto-generated extension model for @swamp/azure/azurestackhci/virtual-network
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/virtualNetworks.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualNetworks/{virtualNetworkName}",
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
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualNetworks/{virtualNetworkName}",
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
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualNetworks/{virtualNetworkName}",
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
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualNetworks/{virtualNetworkName}",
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
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualNetworks",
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
      "2023-07-01-preview",
      "2022-12-15-preview",
      "2021-09-01-preview",
      "2021-07-01-preview",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/virtualNetworks",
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
    "resourceType": "virtualNetworks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualNetworks/{virtualNetworkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualNetworkName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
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
        "properties.addressSpace",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.addressSpace.addressPrefixes",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.dhcpOptions",
        "2022-12-15-preview",
        null,
      ],
      [
        "properties.dhcpOptions.dnsServers",
        "2022-12-15-preview",
        null,
      ],
      [
        "properties.status",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.status.errorCode",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.status.errorMessage",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.status.provisioningStatus",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.status.provisioningStatus.operationId",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.status.provisioningStatus.status",
        "2024-02-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VirtualNetworkAddressSpaceInput = z.object({
  "addressPrefixes": z.array(z.string()).describe(
    "A list of one or more CIDR blocks that define the address space.",
  ),
});

const VirtualNetworkDhcpOptionsInput = z.object({
  "dnsServers": z.array(z.string()).describe(
    "An array of DNS server IP addresses that VMs or wokloads in the vnet can inherit",
  ).nullish(),
});

const VirtualNetworkStatusProvisioningStatusInput = z.object({
  "operationId": z.string().describe(
    "The ID of the operation performed on the virtual network",
  ).nullish(),
  "status": z.string().describe(
    "The status of the operation performed on the virtual network [Succeeded, Failed, InProgress] Known values: Succeeded, Failed, InProgress.",
  ).nullish(),
});

const VirtualNetworkStatusInput = z.object({
  "errorCode": z.string().describe("VirtualNetwork provisioning error code")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive error message").nullish(),
  "provisioningStatus": VirtualNetworkStatusProvisioningStatusInput.describe(
    "virtual network provisioning status",
  ).nullish(),
});

const VirtualNetworkPropertiesInput = z.object({
  "addressSpace": VirtualNetworkAddressSpaceInput.describe(
    "Virtual Network address space. All subnets must be within the defined range.",
  ),
  "dhcpOptions": VirtualNetworkDhcpOptionsInput.describe(
    "Virtual Network DHCP options. Inherited by all subnets and VMs.",
  ),
  "status": VirtualNetworkStatusInput.describe(
    "The observed status of Virtual Network",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
});

const VirtualNetworkAddressSpaceCreate: z.ZodType = z.object({
  "addressPrefixes": z.array(z.string()).nullish(),
});

const VirtualNetworkDhcpOptionsCreate: z.ZodType = z.object({
  "dnsServers": z.array(z.string()).nullish(),
});

const VirtualNetworkStatusProvisioningStatusCreate: z.ZodType = z.object({
  "operationId": z.string().nullish(),
  "status": z.string().nullish(),
});

const VirtualNetworkStatusCreate: z.ZodType = z.object({
  "errorCode": z.string().nullish(),
  "errorMessage": z.string().nullish(),
  "provisioningStatus": VirtualNetworkStatusProvisioningStatusCreate.nullish(),
});

const VirtualNetworkPropertiesCreate: z.ZodType = z.object({
  "addressSpace": VirtualNetworkAddressSpaceCreate.nullish(),
  "dhcpOptions": VirtualNetworkDhcpOptionsCreate.nullish(),
  "status": VirtualNetworkStatusCreate.nullish(),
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

const VirtualNetworkAddressSpace = z.looseObject({
  "addressPrefixes": z.array(z.string()).describe(
    "A list of one or more CIDR blocks that define the address space.",
  ).nullish(),
});

const VirtualNetworkDhcpOptions = z.looseObject({
  "dnsServers": z.array(z.string()).describe(
    "An array of DNS server IP addresses that VMs or wokloads in the vnet can inherit",
  ).nullish(),
});

const VirtualNetworkStatusProvisioningStatus = z.looseObject({
  "operationId": z.string().describe(
    "The ID of the operation performed on the virtual network",
  ).nullish(),
  "status": z.string().describe(
    "The status of the operation performed on the virtual network [Succeeded, Failed, InProgress]",
  ).nullish(),
});

const VirtualNetworkStatus = z.looseObject({
  "errorCode": z.string().describe("VirtualNetwork provisioning error code")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive error message").nullish(),
  "provisioningStatus": VirtualNetworkStatusProvisioningStatus.describe(
    "virtual network provisioning status",
  ).nullish(),
});

const VirtualNetworkProperties = z.looseObject({
  "addressSpace": VirtualNetworkAddressSpace.describe(
    "Virtual Network address space. All subnets must be within the defined range.",
  ).nullish(),
  "dhcpOptions": VirtualNetworkDhcpOptions.describe(
    "Virtual Network DHCP options. Inherited by all subnets and VMs.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual network resource.",
  ).nullish(),
  "status": VirtualNetworkStatus.describe(
    "The observed status of Virtual Network",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const VirtualNetwork = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the virtual network").nullish(),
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
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": VirtualNetworkPropertiesCreate.nullish(),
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
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/virtualNetworks. Registered at `@swamp/azure/azurestackhci/virtual-network`. */
export const model = {
  type: "@swamp/azure/azurestackhci/virtual-network",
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
        "Microsoft.AzureStackHCI/virtualNetworks as last read from Azure",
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
      description: "The operation to get a virtual network.",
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
      description: "Updates a virtual network tags.",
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
        "List virtual-network resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listAll.",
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
