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

// Auto-generated extension model for @swamp/azure/azurelargeinstance/azure-large-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureLargeInstance/azureLargeInstances.
 *
 * Azure Large Instance info on Azure (ARM properties and AzureLargeInstance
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureLargeInstance/azureLargeInstances/{azureLargeInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureLargeInstance/azureLargeInstances/{azureLargeInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2024-04-10",
      "2023-07-20-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureLargeInstance/azureLargeInstances/{azureLargeInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2024-04-10",
      "2023-07-20-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureLargeInstance/azureLargeInstances/{azureLargeInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-08-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureLargeInstance/azureLargeInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2024-04-10",
      "2023-07-20-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureLargeInstance/azureLargeInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2024-04-10",
      "2023-07-20-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureLargeInstance/azureLargeInstances/{azureLargeInstanceName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2024-04-10",
      "2023-07-20-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureLargeInstance/azureLargeInstances/{azureLargeInstanceName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "forceState",
        "wire": "forceState",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2024-04-10",
      "2023-07-20-preview",
    ],
  },
  "shutdown": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureLargeInstance/azureLargeInstances/{azureLargeInstanceName}/shutdown",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2024-04-10",
      "2023-07-20-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureLargeInstance",
    "resourceType": "azureLargeInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureLargeInstance/azureLargeInstances/{azureLargeInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "azureLargeInstanceName": "name",
    },
    "knownApiVersions": [
      "2024-08-01-preview",
      "2024-04-10",
      "2023-07-20-preview",
    ],
    "fieldVersions": [
      [
        "properties.partnerNodeId",
        null,
        "2024-04-10",
      ],
    ],
  },
  read: OPS.get,
};

const HardwareProfileInput = z.object({
  "hardwareType": z.string().describe(
    "Name of the hardware type (vendor and/or their product name) Known values: Cisco_UCS, HPE, SDFLEX.",
  ).nullish(),
  "azureLargeInstanceSize": z.string().describe(
    "Specifies the Azure Large Instance SKU. Known values: S72m, S144m, S72, S144, S192, S192m, S192xm, S96, S112, S224, S224m, S224om, S224oo, S224oom, S224ooo, S224se, S384, S384m, S384xm, S384xxm, S448, S448m, S448om, S448oo, S448oom, S448ooo, S448se, S576m, S576xm, S672, S672m, S672om, S672oo, S672oom, S672ooo, S768, S768m, S768xm, S896, S896m, S896om, S896oo, S896oom, S896ooo, S960m.",
  ).nullish(),
});

const DiskInput = z.object({
  "name": z.string().describe("The disk name.").nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes.",
  ).nullish(),
});

const StorageProfileInput = z.object({
  "nfsIpAddress": z.string().describe("IP Address to connect to storage.")
    .nullish(),
  "osDisks": z.array(DiskInput).describe(
    "Specifies information about the operating system disk used by Azure Large\nInstance.",
  ).nullish(),
});

const OsProfileInput = z.object({
  "computerName": z.string().describe(
    "Specifies the host OS name of the Azure Large Instance.",
  ).nullish(),
  "osType": z.string().describe(
    "This property allows you to specify the type of the OS.",
  ).nullish(),
  "version": z.string().describe("Specifies version of operating system.")
    .nullish(),
  "sshPublicKey": z.string().describe(
    "Specifies the SSH public key used to access the operating system.",
  ).nullish(),
});

const IpAddressInput = z.object({
  "ipAddress": z.string().describe(
    "Specifies the IP address of the network interface.",
  ).nullish(),
});

const NetworkProfileInput = z.object({
  "networkInterfaces": z.array(IpAddressInput).describe(
    "Specifies the network interfaces for the Azure Large Instance.",
  ).nullish(),
  "circuitId": z.string().describe(
    "Specifies the circuit id for connecting to express route.",
  ).nullish(),
});

const AzureLargeInstancePropertiesInput = z.object({
  "hardwareProfile": HardwareProfileInput.describe(
    "Specifies the hardware settings for the Azure Large Instance.",
  ).nullish(),
  "storageProfile": StorageProfileInput.describe(
    "Specifies the storage settings for the Azure Large Instance disks.",
  ).nullish(),
  "osProfile": OsProfileInput.describe(
    "Specifies the operating system settings for the Azure Large Instance.",
  ).nullish(),
  "networkProfile": NetworkProfileInput.describe(
    "Specifies the network settings for the Azure Large Instance.",
  ).nullish(),
  "azureLargeInstanceId": z.string().describe(
    "Specifies the Azure Large Instance unique ID.",
  ).nullish(),
  "powerState": z.string().describe(
    "Resource power state Known values: starting, started, stopping, stopped, restarting, unknown.",
  ).nullish(),
  "proximityPlacementGroup": z.string().describe(
    "Resource proximity placement group",
  ).nullish(),
  "hwRevision": z.string().describe(
    "Hardware revision of an Azure Large Instance",
  ).nullish(),
  "partnerNodeId": z.string().describe(
    "ARM ID of another AzureLargeInstance that will share a network with this\nAzureLargeInstance",
  ).nullish(),
});

const HardwareProfileCreate: z.ZodType = z.object({
  "hardwareType": z.string().nullish(),
  "azureLargeInstanceSize": z.string().nullish(),
});

const DiskCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "nfsIpAddress": z.string().nullish(),
  "osDisks": z.array(DiskCreate).nullish(),
});

const OsProfileCreate: z.ZodType = z.object({
  "computerName": z.string().nullish(),
  "osType": z.string().nullish(),
  "version": z.string().nullish(),
  "sshPublicKey": z.string().nullish(),
});

const IpAddressCreate: z.ZodType = z.object({
  "ipAddress": z.string().nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "networkInterfaces": z.array(IpAddressCreate).nullish(),
  "circuitId": z.string().nullish(),
});

const AzureLargeInstancePropertiesCreate: z.ZodType = z.object({
  "hardwareProfile": HardwareProfileCreate.nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "osProfile": OsProfileCreate.nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "azureLargeInstanceId": z.string().nullish(),
  "powerState": z.string().nullish(),
  "proximityPlacementGroup": z.string().nullish(),
  "hwRevision": z.string().nullish(),
  "partnerNodeId": z.string().nullish(),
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

const HardwareProfile = z.looseObject({
  "hardwareType": z.string().describe(
    "Name of the hardware type (vendor and/or their product name)",
  ).nullish(),
  "azureLargeInstanceSize": z.string().describe(
    "Specifies the Azure Large Instance SKU.",
  ).nullish(),
});

const Disk = z.looseObject({
  "name": z.string().describe("The disk name.").nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes.",
  ).nullish(),
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to\nidentify data disks within the VM and therefore must be unique for each data\ndisk attached to a VM.",
  ).nullish(),
});

const StorageProfile = z.looseObject({
  "nfsIpAddress": z.string().describe("IP Address to connect to storage.")
    .nullish(),
  "osDisks": z.array(Disk).describe(
    "Specifies information about the operating system disk used by Azure Large\nInstance.",
  ).nullish(),
});

const OsProfile = z.looseObject({
  "computerName": z.string().describe(
    "Specifies the host OS name of the Azure Large Instance.",
  ).nullish(),
  "osType": z.string().describe(
    "This property allows you to specify the type of the OS.",
  ).nullish(),
  "version": z.string().describe("Specifies version of operating system.")
    .nullish(),
  "sshPublicKey": z.string().describe(
    "Specifies the SSH public key used to access the operating system.",
  ).nullish(),
});

const IpAddress = z.looseObject({
  "ipAddress": z.string().describe(
    "Specifies the IP address of the network interface.",
  ).nullish(),
});

const NetworkProfile = z.looseObject({
  "networkInterfaces": z.array(IpAddress).describe(
    "Specifies the network interfaces for the Azure Large Instance.",
  ).nullish(),
  "circuitId": z.string().describe(
    "Specifies the circuit id for connecting to express route.",
  ).nullish(),
});

const AzureLargeInstanceProperties = z.looseObject({
  "hardwareProfile": HardwareProfile.describe(
    "Specifies the hardware settings for the Azure Large Instance.",
  ).nullish(),
  "storageProfile": StorageProfile.describe(
    "Specifies the storage settings for the Azure Large Instance disks.",
  ).nullish(),
  "osProfile": OsProfile.describe(
    "Specifies the operating system settings for the Azure Large Instance.",
  ).nullish(),
  "networkProfile": NetworkProfile.describe(
    "Specifies the network settings for the Azure Large Instance.",
  ).nullish(),
  "azureLargeInstanceId": z.string().describe(
    "Specifies the Azure Large Instance unique ID.",
  ).nullish(),
  "powerState": z.string().describe("Resource power state").nullish(),
  "proximityPlacementGroup": z.string().describe(
    "Resource proximity placement group",
  ).nullish(),
  "hwRevision": z.string().describe(
    "Hardware revision of an Azure Large Instance",
  ).nullish(),
  "partnerNodeId": z.string().describe(
    "ARM ID of another AzureLargeInstance that will share a network with this\nAzureLargeInstance",
  ).nullish(),
  "provisioningState": z.string().describe(
    "State of provisioning of the AzureLargeInstance",
  ).nullish(),
});

const AzureLargeInstance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the AzureLargeInstance.").nullish(),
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
  "properties": AzureLargeInstanceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AzureLargeInstancePropertiesCreate.nullish(),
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
    "Name of the azure-large-instance (path parameter azureLargeInstanceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": AzureLargeInstancePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureLargeInstance/azureLargeInstances. Registered at `@swamp/azure/azurelargeinstance/azure-large-instance`. */
export const model = {
  type: "@swamp/azure/azurelargeinstance/azure-large-instance",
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
        "Microsoft.AzureLargeInstance/azureLargeInstances as last read from Azure",
      schema: AzureLargeInstance,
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
        "A azure-large-instance found by list, named from its ARM ID",
      schema: AzureLargeInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the azure-large-instance, or converge it to the definition (PUT is idempotent).",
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
        "Gets an Azure Large Instance for the specified subscription, resource group,",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the azure-large-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patches the Tags field of an Azure Large Instance for the specified",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an Azure Large Instance for the specified subscription, resource group,",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List azure-large-instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "start": {
      description:
        "The operation to start an Azure Large Instance (only for compute instances)",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "restart": {
      description:
        "The operation to restart an Azure Large Instance (only for compute instances)",
      arguments: z.object({
        "forceState": z.string().describe(
          "Whether to force restart by shutting all processes. Known values: active, inactive.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "shutdown": {
      description:
        "The operation to shutdown an Azure Large Instance (only for compute instances)",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["shutdown"], "shutdown", args, true),
    },
  },
};
