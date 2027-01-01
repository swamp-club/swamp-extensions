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

// Auto-generated extension model for @swamp/azure/vmwarecloudsimple/virtual-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.VMwareCloudSimple/virtualMachines.
 *
 * Get virtual machine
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
    "headers": [
      {
        "arg": "Referer",
        "wire": "Referer",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/virtualMachines/{virtualMachineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-04-01",
    ],
    "headers": [
      {
        "arg": "Referer",
        "wire": "Referer",
      },
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/virtualMachines",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.VMwareCloudSimple/virtualMachines",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/virtualMachines/{virtualMachineName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-04-01",
    ],
    "headers": [
      {
        "arg": "Referer",
        "wire": "Referer",
      },
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/virtualMachines/{virtualMachineName}/stop",
    "lro": true,
    "query": [
      {
        "arg": "mode",
        "wire": "mode",
      },
    ],
    "bodyFields": [],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-04-01",
    ],
    "headers": [
      {
        "arg": "Referer",
        "wire": "Referer",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.VMwareCloudSimple",
    "resourceType": "virtualMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.VMwareCloudSimple/virtualMachines/{virtualMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualMachineName": "name",
    },
    "knownApiVersions": [
      "2019-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const GuestOSCustomizationInput = z.object({
  "dnsServers": z.array(z.string()).describe("List of dns servers to use")
    .nullish(),
  "hostName": z.string().describe("Virtual Machine hostname").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password for login",
  ).nullish(),
  "policyId": z.string().describe("id of customization policy").nullish(),
  "username": z.string().describe("Username for login").nullish(),
});

const VirtualDiskInput = z.object({
  "controllerId": z.string().describe("Disk's Controller id"),
  "independenceMode": z.enum([
    "persistent",
    "independent_persistent",
    "independent_nonpersistent",
  ]).describe("Disk's independence mode type"),
  "totalSize": z.number().int().describe("Disk's total size"),
  "virtualDiskId": z.string().describe("Disk's id").nullish(),
});

const GuestOSNICCustomizationInput = z.object({
  "allocation": z.string().describe(
    "IP address allocation method Known values: static, dynamic.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe("List of dns servers to use")
    .nullish(),
  "gateway": z.array(z.string()).describe("Gateway addresses assigned to nic")
    .nullish(),
  "ipAddress": z.string().describe("Static ip address for nic").nullish(),
  "mask": z.string().describe("Network mask for nic").nullish(),
  "primaryWinsServer": z.string().describe("primary WINS server for Windows")
    .nullish(),
  "secondaryWinsServer": z.string().describe(
    "secondary WINS server for Windows",
  ).nullish(),
});

const VirtualNetworkPropertiesInput = z.object({});

const VirtualNetworkInput = z.object({
  "id": z.string().describe("virtual network id (privateCloudId:vsphereId)"),
  "properties": VirtualNetworkPropertiesInput.describe(
    "Virtual Network properties",
  ).nullish(),
});

const VirtualNicInput = z.object({
  "customization": GuestOSNICCustomizationInput.describe(
    "guest OS customization for nic",
  ).nullish(),
  "ipAddresses": z.array(z.string()).describe("NIC ip address").nullish(),
  "macAddress": z.string().describe("NIC MAC address").nullish(),
  "network": VirtualNetworkInput.describe("Virtual Network"),
  "nicType": z.enum([
    "E1000",
    "E1000E",
    "PCNET32",
    "VMXNET",
    "VMXNET2",
    "VMXNET3",
  ]).describe("NIC type"),
  "powerOnBoot": z.boolean().describe("Is NIC powered on/off on boot")
    .nullish(),
  "virtualNicId": z.string().describe("NIC id").nullish(),
});

const ResourcePoolPropertiesInput = z.object({});

const ResourcePoolInput = z.object({
  "id": z.string().describe("resource pool id (privateCloudId:vsphereId)"),
  "properties": ResourcePoolPropertiesInput.describe("Resource pool properties")
    .nullish(),
});

const VirtualMachinePropertiesInput = z.object({
  "amountOfRam": z.number().int().describe("The amount of memory"),
  "customization": GuestOSCustomizationInput.describe(
    "Virtual machine properties",
  ).nullish(),
  "disks": z.array(VirtualDiskInput).describe("The list of Virtual Disks")
    .nullish(),
  "exposeToGuestVM": z.boolean().describe("Expose Guest OS or not").nullish(),
  "nics": z.array(VirtualNicInput).describe("The list of Virtual NICs")
    .nullish(),
  "numberOfCores": z.number().int().describe("The number of CPU cores"),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password for login. Deprecated - use customization property",
  ).nullish(),
  "privateCloudId": z.string().describe("Private Cloud Id"),
  "resourcePool": ResourcePoolInput.describe("Virtual Machines Resource Pool")
    .nullish(),
  "templateId": z.string().describe("Virtual Machine Template Id").nullish(),
  "username": z.string().describe(
    "Username for login. Deprecated - use customization property",
  ).nullish(),
  "vSphereNetworks": z.array(z.string()).describe(
    "The list of Virtual VSphere Networks",
  ).nullish(),
});

const GuestOSCustomizationCreate: z.ZodType = z.object({
  "dnsServers": z.array(z.string()).nullish(),
  "hostName": z.string().nullish(),
  "password": z.string().nullish(),
  "policyId": z.string().nullish(),
  "username": z.string().nullish(),
});

const VirtualDiskCreate: z.ZodType = z.object({
  "controllerId": z.string().nullish(),
  "independenceMode": z.string().nullish(),
  "totalSize": z.number().int().nullish(),
  "virtualDiskId": z.string().nullish(),
});

const GuestOSNICCustomizationCreate: z.ZodType = z.object({
  "allocation": z.string().nullish(),
  "dnsServers": z.array(z.string()).nullish(),
  "gateway": z.array(z.string()).nullish(),
  "ipAddress": z.string().nullish(),
  "mask": z.string().nullish(),
  "primaryWinsServer": z.string().nullish(),
  "secondaryWinsServer": z.string().nullish(),
});

const VirtualNetworkPropertiesCreate: z.ZodType = z.object({});

const VirtualNetworkCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": VirtualNetworkPropertiesCreate.nullish(),
});

const VirtualNicCreate: z.ZodType = z.object({
  "customization": GuestOSNICCustomizationCreate.nullish(),
  "ipAddresses": z.array(z.string()).nullish(),
  "macAddress": z.string().nullish(),
  "network": VirtualNetworkCreate.nullish(),
  "nicType": z.string().nullish(),
  "powerOnBoot": z.boolean().nullish(),
  "virtualNicId": z.string().nullish(),
});

const ResourcePoolPropertiesCreate: z.ZodType = z.object({});

const ResourcePoolCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": ResourcePoolPropertiesCreate.nullish(),
});

const VirtualMachinePropertiesCreate: z.ZodType = z.object({
  "amountOfRam": z.number().int().nullish(),
  "customization": GuestOSCustomizationCreate.nullish(),
  "disks": z.array(VirtualDiskCreate).nullish(),
  "exposeToGuestVM": z.boolean().nullish(),
  "nics": z.array(VirtualNicCreate).nullish(),
  "numberOfCores": z.number().int().nullish(),
  "password": z.string().nullish(),
  "privateCloudId": z.string().nullish(),
  "resourcePool": ResourcePoolCreate.nullish(),
  "templateId": z.string().nullish(),
  "username": z.string().nullish(),
  "vSphereNetworks": z.array(z.string()).nullish(),
});

const VirtualDiskController = z.looseObject({
  "id": z.string().describe("Controller's id").nullish(),
  "name": z.string().describe("The display name of Controller").nullish(),
  "subType": z.string().describe(
    "dik controller subtype (VMWARE_PARAVIRTUAL, BUS_PARALLEL, LSI_PARALLEL, LSI_SAS)",
  ).nullish(),
  "type": z.string().describe("disk controller type (SCSI)").nullish(),
});

const GuestOSCustomization = z.looseObject({
  "dnsServers": z.array(z.string()).describe("List of dns servers to use")
    .nullish(),
  "hostName": z.string().describe("Virtual Machine hostname").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password for login",
  ).nullish(),
  "policyId": z.string().describe("id of customization policy").nullish(),
  "username": z.string().describe("Username for login").nullish(),
});

const VirtualDisk = z.looseObject({
  "controllerId": z.string().describe("Disk's Controller id").nullish(),
  "independenceMode": z.string().describe("Disk's independence mode type")
    .nullish(),
  "totalSize": z.number().int().describe("Disk's total size").nullish(),
  "virtualDiskId": z.string().describe("Disk's id").nullish(),
  "virtualDiskName": z.string().describe("Disk's display name").nullish(),
});

const GuestOSNICCustomization = z.looseObject({
  "allocation": z.string().describe("IP address allocation method").nullish(),
  "dnsServers": z.array(z.string()).describe("List of dns servers to use")
    .nullish(),
  "gateway": z.array(z.string()).describe("Gateway addresses assigned to nic")
    .nullish(),
  "ipAddress": z.string().describe("Static ip address for nic").nullish(),
  "mask": z.string().describe("Network mask for nic").nullish(),
  "primaryWinsServer": z.string().describe("primary WINS server for Windows")
    .nullish(),
  "secondaryWinsServer": z.string().describe(
    "secondary WINS server for Windows",
  ).nullish(),
});

const VirtualNetworkProperties = z.looseObject({
  "privateCloudId": z.string().describe("The Private Cloud id").nullish(),
});

const VirtualNetwork = z.looseObject({
  "assignable": z.boolean().describe("can be used in vm creation/deletion")
    .nullish(),
  "id": z.string().describe("virtual network id (privateCloudId:vsphereId)")
    .nullish(),
  "location": z.string().describe("Azure region").nullish(),
  "name": z.string().describe("{VirtualNetworkName}").nullish(),
  "properties": VirtualNetworkProperties.describe("Virtual Network properties")
    .nullish(),
  "type": z.string().describe("{resourceProviderNamespace}/{resourceType}")
    .nullish(),
});

const VirtualNic = z.looseObject({
  "customization": GuestOSNICCustomization.describe(
    "guest OS customization for nic",
  ).nullish(),
  "ipAddresses": z.array(z.string()).describe("NIC ip address").nullish(),
  "macAddress": z.string().describe("NIC MAC address").nullish(),
  "network": VirtualNetwork.describe("Virtual Network").nullish(),
  "nicType": z.string().describe("NIC type").nullish(),
  "powerOnBoot": z.boolean().describe("Is NIC powered on/off on boot")
    .nullish(),
  "virtualNicId": z.string().describe("NIC id").nullish(),
  "virtualNicName": z.string().describe("NIC name").nullish(),
});

const ResourcePoolProperties = z.looseObject({
  "fullName": z.string().describe("Hierarchical resource pool name").nullish(),
});

const ResourcePool = z.looseObject({
  "id": z.string().describe("resource pool id (privateCloudId:vsphereId)")
    .nullish(),
  "location": z.string().describe("Azure region").nullish(),
  "name": z.string().describe("{ResourcePoolName}").nullish(),
  "privateCloudId": z.string().describe("The Private Cloud Id").nullish(),
  "properties": ResourcePoolProperties.describe("Resource pool properties")
    .nullish(),
  "type": z.string().describe("{resourceProviderNamespace}/{resourceType}")
    .nullish(),
});

const VirtualMachineProperties = z.looseObject({
  "amountOfRam": z.number().int().describe("The amount of memory").nullish(),
  "controllers": z.array(VirtualDiskController).describe(
    "The list of Virtual Disks' Controllers",
  ).nullish(),
  "customization": GuestOSCustomization.describe("Virtual machine properties")
    .nullish(),
  "disks": z.array(VirtualDisk).describe("The list of Virtual Disks").nullish(),
  "dnsname": z.string().describe("The DNS name of Virtual Machine in VCenter")
    .nullish(),
  "exposeToGuestVM": z.boolean().describe("Expose Guest OS or not").nullish(),
  "folder": z.string().describe("The path to virtual machine folder in VCenter")
    .nullish(),
  "guestOS": z.string().describe("The name of Guest OS").nullish(),
  "guestOSType": z.string().describe("The Guest OS type").nullish(),
  "nics": z.array(VirtualNic).describe("The list of Virtual NICs").nullish(),
  "numberOfCores": z.number().int().describe("The number of CPU cores")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password for login. Deprecated - use customization property",
  ).nullish(),
  "privateCloudId": z.string().describe("Private Cloud Id").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource",
  ).nullish(),
  "publicIP": z.string().describe("The public ip of Virtual Machine").nullish(),
  "resourcePool": ResourcePool.describe("Virtual Machines Resource Pool")
    .nullish(),
  "status": z.string().describe("The status of Virtual machine").nullish(),
  "templateId": z.string().describe("Virtual Machine Template Id").nullish(),
  "username": z.string().describe(
    "Username for login. Deprecated - use customization property",
  ).nullish(),
  "vSphereNetworks": z.array(z.string()).describe(
    "The list of Virtual VSphere Networks",
  ).nullish(),
  "vmId": z.string().describe("The internal id of Virtual Machine in VCenter")
    .nullish(),
  "vmwaretools": z.string().describe("VMware tools version").nullish(),
});

const VirtualMachine = z.looseObject({
  "id": z.string().describe(
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/virtualMachines/{virtualMachineName}",
  ).nullish(),
  "location": z.string().describe("Azure region").nullish(),
  "name": z.string().describe("{virtualMachineName}").nullish(),
  "properties": VirtualMachineProperties.describe("Virtual machine properties")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The list of tags",
  ).nullish(),
  "type": z.string().describe("{resourceProviderNamespace}/{resourceType}")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "properties": VirtualMachinePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the virtual-machine (path parameter virtualMachineName).",
  ).optional(),
  "location": z.string().describe("Azure region Set at create; cannot change.")
    .nullish(),
  "properties": VirtualMachinePropertiesInput.describe(
    "Virtual machine properties",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The list of tags",
  ).nullish(),
});

/** Swamp extension model for Microsoft.VMwareCloudSimple/virtualMachines. Registered at `@swamp/azure/vmwarecloudsimple/virtual-machine`. */
export const model = {
  type: "@swamp/azure/vmwarecloudsimple/virtual-machine",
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
        "Microsoft.VMwareCloudSimple/virtualMachines as last read from Azure",
      schema: VirtualMachine,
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
      description: "A virtual-machine found by list, named from its ARM ID",
      schema: VirtualMachine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-machine, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "Referer": z.string().describe("referer url"),
      }),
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
      description: "Get virtual machine",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch virtual machine properties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete virtual machine",
      arguments: z.object({
        "Referer": z.string().describe("referer url"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-machine resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the list operation",
        ).optional(),
        "$top": z.number().int().describe(
          "The maximum number of record sets to return",
        ).optional(),
        "$skipToken": z.string().describe(
          "to be used by nextLink implementation",
        ).optional(),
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
      description: "Power on virtual machine",
      arguments: z.object({
        "Referer": z.string().describe("referer url"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description:
        "Power off virtual machine, options: shutdown, poweroff, and suspend",
      arguments: z.object({
        "Referer": z.string().describe("referer url"),
        "mode": z.enum(["reboot", "suspend", "shutdown", "poweroff"]).describe(
          "query stop mode parameter (reboot, shutdown, etc...)",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
