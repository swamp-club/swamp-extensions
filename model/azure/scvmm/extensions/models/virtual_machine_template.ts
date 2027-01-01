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

// Auto-generated extension model for @swamp/azure/scvmm/virtual-machine-template
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ScVmm/virtualMachineTemplates.
 *
 * The VirtualMachineTemplates resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachineTemplates/{virtualMachineTemplateName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachineTemplates/{virtualMachineTemplateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachineTemplates/{virtualMachineTemplateName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachineTemplates/{virtualMachineTemplateName}",
    "lro": true,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachineTemplates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ScVmm/virtualMachineTemplates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ScVmm",
    "resourceType": "virtualMachineTemplates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/virtualMachineTemplates/{virtualMachineTemplateName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualMachineTemplateName": "name",
    },
    "knownApiVersions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-07",
        null,
      ],
      [
        "tags",
        "2023-10-07",
        null,
      ],
      [
        "location",
        "2023-10-07",
        null,
      ],
      [
        "properties",
        "2023-10-07",
        null,
      ],
      [
        "properties.inventoryItemId",
        "2023-10-07",
        null,
      ],
      [
        "properties.uuid",
        "2023-10-07",
        null,
      ],
      [
        "properties.vmmServerId",
        "2023-10-07",
        null,
      ],
      [
        "extendedLocation",
        "2023-10-07",
        null,
      ],
      [
        "extendedLocation.type",
        "2023-10-07",
        null,
      ],
      [
        "extendedLocation.name",
        "2023-10-07",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VirtualMachineTemplatePropertiesInput = z.object({
  "inventoryItemId": z.string().describe(
    "Gets or sets the inventory Item ID for the resource.",
  ).nullish(),
  "uuid": z.string().describe("Unique ID of the virtual machine template.")
    .nullish(),
  "vmmServerId": z.string().describe(
    "ARM Id of the vmmServer resource in which this resource resides.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const VirtualMachineTemplatePropertiesCreate: z.ZodType = z.object({
  "inventoryItemId": z.string().nullish(),
  "uuid": z.string().nullish(),
  "vmmServerId": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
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

const NetworkInterface = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the network interface.")
    .nullish(),
  "displayName": z.string().describe(
    "Gets the display name of the network interface as shown in the vmmServer. This is the fallback label for a NIC when the name is not set.",
  ).nullish(),
  "ipv4Addresses": z.array(z.string()).describe("Gets the nic ipv4 addresses.")
    .nullish(),
  "ipv6Addresses": z.array(z.string()).describe("Gets the nic ipv6 addresses.")
    .nullish(),
  "macAddress": z.string().describe("Gets or sets the nic MAC address.")
    .nullish(),
  "virtualNetworkId": z.string().describe(
    "Gets or sets the ARM Id of the Microsoft.ScVmm/virtualNetwork resource to connect the nic.",
  ).nullish(),
  "networkName": z.string().describe(
    "Gets the name of the virtual network in vmmServer that the nic is connected to.",
  ).nullish(),
  "ipv4AddressType": z.string().describe("Gets or sets the ipv4 address type.")
    .nullish(),
  "ipv6AddressType": z.string().describe("Gets or sets the ipv6 address type.")
    .nullish(),
  "macAddressType": z.string().describe("Gets or sets the mac address type.")
    .nullish(),
  "nicId": z.string().describe("Gets or sets the nic id.").nullish(),
});

const StorageQosPolicyDetails = z.looseObject({
  "name": z.string().describe("The name of the policy.").nullish(),
  "id": z.string().describe("The ID of the QoS policy.").nullish(),
});

const VirtualDisk = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the disk.").nullish(),
  "displayName": z.string().describe(
    "Gets the display name of the virtual disk as shown in the vmmServer. This is the fallback label for a disk when the name is not set.",
  ).nullish(),
  "diskId": z.string().describe("Gets or sets the disk id.").nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk total size.")
    .nullish(),
  "maxDiskSizeGB": z.number().int().describe("Gets the max disk size.")
    .nullish(),
  "bus": z.number().int().describe("Gets or sets the disk bus.").nullish(),
  "lun": z.number().int().describe("Gets or sets the disk lun.").nullish(),
  "busType": z.string().describe("Gets or sets the disk bus type.").nullish(),
  "vhdType": z.string().describe("Gets or sets the disk vhd type.").nullish(),
  "volumeType": z.string().describe("Gets the disk volume type.").nullish(),
  "vhdFormatType": z.string().describe("Gets the disk vhd format type.")
    .nullish(),
  "templateDiskId": z.string().describe(
    "Gets or sets the disk id in the template.",
  ).nullish(),
  "storageQosPolicy": StorageQosPolicyDetails.describe(
    "The QoS policy for the disk.",
  ).nullish(),
  "createDiffDisk": z.string().describe(
    "Gets or sets a value indicating diff disk.",
  ).nullish(),
});

const VirtualMachineTemplateProperties = z.looseObject({
  "inventoryItemId": z.string().describe(
    "Gets or sets the inventory Item ID for the resource.",
  ).nullish(),
  "uuid": z.string().describe("Unique ID of the virtual machine template.")
    .nullish(),
  "vmmServerId": z.string().describe(
    "ARM Id of the vmmServer resource in which this resource resides.",
  ).nullish(),
  "osType": z.string().describe("Gets the type of the os.").nullish(),
  "osName": z.string().describe("Gets os name.").nullish(),
  "computerName": z.string().describe("Gets computer name.").nullish(),
  "memoryMB": z.number().int().describe(
    "MemoryMB is the desired size of a virtual machine's memory, in MB.",
  ).nullish(),
  "cpuCount": z.number().int().describe(
    "Gets the desired number of vCPUs for the vm.",
  ).nullish(),
  "limitCpuForMigration": z.string().describe(
    "Gets a value indicating whether to enable processor compatibility mode for live migration of VMs.",
  ).nullish(),
  "dynamicMemoryEnabled": z.string().describe(
    "Gets a value indicating whether to enable dynamic memory or not.",
  ).nullish(),
  "isCustomizable": z.string().describe(
    "Gets a value indicating whether the vm template is customizable or not.",
  ).nullish(),
  "dynamicMemoryMaxMB": z.number().int().describe(
    "Gets the max dynamic memory for the vm.",
  ).nullish(),
  "dynamicMemoryMinMB": z.number().int().describe(
    "Gets the min dynamic memory for the vm.",
  ).nullish(),
  "isHighlyAvailable": z.string().describe("Gets highly available property.")
    .nullish(),
  "generation": z.number().int().describe("Gets the generation for the vm.")
    .nullish(),
  "networkInterfaces": z.array(NetworkInterface).describe(
    "Gets the network interfaces of the template.",
  ).nullish(),
  "disks": z.array(VirtualDisk).describe("Gets the disks of the template.")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("Created"),
  ]).describe("Provisioning state of the resource.").nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const VirtualMachineTemplate = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the VirtualMachineTemplate.").nullish(),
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
  "properties": VirtualMachineTemplateProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe("The extended location.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": VirtualMachineTemplatePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
    "Name of the virtual-machine-template (path parameter virtualMachineTemplateName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": VirtualMachineTemplatePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe("The extended location.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ScVmm/virtualMachineTemplates. Registered at `@swamp/azure/scvmm/virtual-machine-template`. */
export const model = {
  type: "@swamp/azure/scvmm/virtual-machine-template",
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
        "Microsoft.ScVmm/virtualMachineTemplates as last read from Azure",
      schema: VirtualMachineTemplate,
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
        "A virtual-machine-template found by list, named from its ARM ID",
      schema: VirtualMachineTemplate,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-machine-template, or converge it to the definition (PUT is idempotent).",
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
      description: "Implements VirtualMachineTemplate GET method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-machine-template is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the VirtualMachineTemplate resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deregisters the ScVmm VM Template from Azure.",
      arguments: z.object({
        "force": z.string().describe(
          "Forces the resource to be deleted. Known values: true, false.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-machine-template resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
