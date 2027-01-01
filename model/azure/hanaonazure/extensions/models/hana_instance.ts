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

// Auto-generated extension model for @swamp/azure/hanaonazure/hana-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HanaOnAzure/hanaInstances.
 *
 * Gets properties of a SAP HANA instance for the specified subscription, resource group, and instance name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HanaOnAzure/hanaInstances/{hanaInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-11-03-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HanaOnAzure/hanaInstances/{hanaInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-11-03-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HanaOnAzure/hanaInstances/{hanaInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-11-03-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HanaOnAzure/hanaInstances/{hanaInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-11-03-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HanaOnAzure/hanaInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-11-03-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HanaOnAzure/hanaInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-11-03-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HanaOnAzure/hanaInstances/{hanaInstanceName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-11-03-preview",
    ],
  },
  "shutdown": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HanaOnAzure/hanaInstances/{hanaInstanceName}/shutdown",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-11-03-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HanaOnAzure/hanaInstances/{hanaInstanceName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-11-03-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HanaOnAzure",
    "resourceType": "hanaInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HanaOnAzure/hanaInstances/{hanaInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hanaInstanceName": "name",
    },
    "knownApiVersions": [
      "2017-11-03-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const HardwareProfileInput = z.object({});

const DiskInput = z.object({
  "name": z.string().describe("The disk name.").nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes.",
  ).nullish(),
});

const SAPSystemIDInput = z.object({
  "gid": z.string().describe("Group ID of the HANA database user.").nullish(),
  "sid": z.string().describe("SAP system ID as database identifier.").nullish(),
  "username": z.string().describe("Name of the HANA database user.").nullish(),
  "uid": z.string().describe("User ID of the HANA database user.").nullish(),
});

const StorageProfileInput = z.object({
  "osDisks": z.array(DiskInput).describe(
    "Specifies information about the operating system disk used by the hana instance.",
  ).nullish(),
  "hanaSids": z.array(SAPSystemIDInput).describe(
    "Specifies information related to SAP system IDs for the hana instance.",
  ).nullish(),
});

const OSProfileInput = z.object({
  "computerName": z.string().describe(
    "Specifies the host OS name of the HANA instance.",
  ).nullish(),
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
    "Specifies the network interfaces for the HANA instance.",
  ).nullish(),
});

const HanaInstancePropertiesInput = z.object({
  "hardwareProfile": HardwareProfileInput.describe(
    "Specifies the hardware settings for the HANA instance.",
  ).nullish(),
  "storageProfile": StorageProfileInput.describe(
    "Specifies the storage settings for the HANA instance disks.",
  ).nullish(),
  "osProfile": OSProfileInput.describe(
    "Specifies the operating system settings for the HANA instance.",
  ).nullish(),
  "networkProfile": NetworkProfileInput.describe(
    "Specifies the network settings for the HANA instance.",
  ).nullish(),
  "partnerNodeId": z.string().describe(
    "ARM ID of another HanaInstance that will share a network with this HanaInstance",
  ).nullish(),
});

const HardwareProfileCreate: z.ZodType = z.object({});

const DiskCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
});

const SAPSystemIDCreate: z.ZodType = z.object({
  "gid": z.string().nullish(),
  "sid": z.string().nullish(),
  "username": z.string().nullish(),
  "uid": z.string().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "osDisks": z.array(DiskCreate).nullish(),
  "hanaSids": z.array(SAPSystemIDCreate).nullish(),
});

const OSProfileCreate: z.ZodType = z.object({
  "computerName": z.string().nullish(),
  "sshPublicKey": z.string().nullish(),
});

const IpAddressCreate: z.ZodType = z.object({
  "ipAddress": z.string().nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "networkInterfaces": z.array(IpAddressCreate).nullish(),
});

const HanaInstancePropertiesCreate: z.ZodType = z.object({
  "hardwareProfile": HardwareProfileCreate.nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "osProfile": OSProfileCreate.nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "partnerNodeId": z.string().nullish(),
});

const HardwareProfile = z.looseObject({
  "hardwareType": z.string().describe(
    "Name of the hardware type (vendor and/or their product name)",
  ).nullish(),
  "hanaInstanceSize": z.string().describe("Specifies the HANA instance SKU.")
    .nullish(),
});

const Disk = z.looseObject({
  "name": z.string().describe("The disk name.").nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes.",
  ).nullish(),
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.",
  ).nullish(),
});

const SAPSystemID = z.looseObject({
  "gid": z.string().describe("Group ID of the HANA database user.").nullish(),
  "memoryAllocation": z.string().describe(
    "Percent of memory to allocate to this SID.",
  ).nullish(),
  "sid": z.string().describe("SAP system ID as database identifier.").nullish(),
  "username": z.string().describe("Name of the HANA database user.").nullish(),
  "uid": z.string().describe("User ID of the HANA database user.").nullish(),
});

const StorageProfile = z.looseObject({
  "nfsIpAddress": z.string().describe("IP Address to connect to storage.")
    .nullish(),
  "osDisks": z.array(Disk).describe(
    "Specifies information about the operating system disk used by the hana instance.",
  ).nullish(),
  "hanaSids": z.array(SAPSystemID).describe(
    "Specifies information related to SAP system IDs for the hana instance.",
  ).nullish(),
});

const OSProfile = z.looseObject({
  "computerName": z.string().describe(
    "Specifies the host OS name of the HANA instance.",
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
    "Specifies the network interfaces for the HANA instance.",
  ).nullish(),
  "circuitId": z.string().describe(
    "Specifies the circuit id for connecting to express route.",
  ).nullish(),
});

const HanaInstanceProperties = z.looseObject({
  "hardwareProfile": HardwareProfile.describe(
    "Specifies the hardware settings for the HANA instance.",
  ).nullish(),
  "storageProfile": StorageProfile.describe(
    "Specifies the storage settings for the HANA instance disks.",
  ).nullish(),
  "osProfile": OSProfile.describe(
    "Specifies the operating system settings for the HANA instance.",
  ).nullish(),
  "networkProfile": NetworkProfile.describe(
    "Specifies the network settings for the HANA instance.",
  ).nullish(),
  "hanaInstanceId": z.string().describe(
    "Specifies the HANA instance unique ID.",
  ).nullish(),
  "powerState": z.string().describe("Resource power state").nullish(),
  "proximityPlacementGroup": z.string().describe(
    "Resource proximity placement group",
  ).nullish(),
  "hwRevision": z.string().describe("Hardware revision of a HANA instance")
    .nullish(),
  "partnerNodeId": z.string().describe(
    "ARM ID of another HanaInstance that will share a network with this HanaInstance",
  ).nullish(),
  "provisioningState": z.string().describe(
    "State of provisioning of the HanaInstance",
  ).nullish(),
});

const HanaInstance = z.looseObject({
  "id": z.string().describe("Resource ID").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": HanaInstanceProperties.describe("HANA instance properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": HanaInstancePropertiesCreate.nullish(),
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
    "Name of the hana-instance (path parameter hanaInstanceName).",
  ).optional(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": HanaInstancePropertiesInput.describe("HANA instance properties")
    .nullish(),
});

/** Swamp extension model for Microsoft.HanaOnAzure/hanaInstances. Registered at `@swamp/azure/hanaonazure/hana-instance`. */
export const model = {
  type: "@swamp/azure/hanaonazure/hana-instance",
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
        "Microsoft.HanaOnAzure/hanaInstances as last read from Azure",
      schema: HanaInstance,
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
      description: "A hana-instance found by list, named from its ARM ID",
      schema: HanaInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hana-instance, or converge it to the definition (PUT is idempotent).",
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
        "Gets properties of a SAP HANA instance for the specified subscription, resource group, and instance name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hana-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patches the Tags field of a SAP HANA instance for the specified subscription, resource group, and instance name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "This action must be performed through our operations team.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hana-instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "restart": {
      description: "The operation to restart a SAP HANA instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "shutdown": {
      description: "The operation to shutdown a SAP HANA instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["shutdown"], "shutdown", args, true),
    },
    "start": {
      description: "The operation to start a SAP HANA instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
  },
};
