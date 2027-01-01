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

// Auto-generated extension model for @swamp/azure/connectedvmwarevsphere/virtual-machine-template
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ConnectedVMwarevSphere/virtualMachineTemplates.
 *
 * Implements virtual machine template GET method.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineTemplates/{virtualMachineTemplateName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineTemplates/{virtualMachineTemplateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineTemplates/{virtualMachineTemplateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineTemplates/{virtualMachineTemplateName}",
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
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineTemplates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineTemplates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ConnectedVMwarevSphere",
    "resourceType": "virtualMachineTemplates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachineTemplates/{virtualMachineTemplateName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualMachineTemplateName": "name",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2023-10-01",
        null,
      ],
      [
        "properties.vCenterId",
        "2023-10-01",
        null,
      ],
      [
        "properties.moRefId",
        "2023-10-01",
        null,
      ],
      [
        "properties.inventoryItemId",
        "2023-10-01",
        null,
      ],
      [
        "location",
        "2023-10-01",
        null,
      ],
      [
        "extendedLocation",
        "2023-10-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2023-10-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2023-10-01",
        null,
      ],
      [
        "tags",
        "2023-10-01",
        null,
      ],
      [
        "kind",
        "2023-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VirtualMachineTemplatePropertiesInput = z.object({
  "vCenterId": z.string().describe(
    "Gets or sets the ARM Id of the vCenter resource in which this template resides.",
  ).nullish(),
  "moRefId": z.string().describe(
    "Gets or sets the vCenter MoRef (Managed Object Reference) ID for the virtual machine\r\ntemplate.",
  ).nullish(),
  "inventoryItemId": z.string().describe(
    "Gets or sets the inventory Item ID for the virtual machine template.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const VirtualMachineTemplatePropertiesCreate: z.ZodType = z.object({
  "vCenterId": z.string().nullish(),
  "moRefId": z.string().nullish(),
  "inventoryItemId": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const NicIPAddressSettings = z.looseObject({
  "allocationMethod": z.string().describe(
    "Gets the ip address allocation method.",
  ).nullish(),
  "ipAddress": z.string().describe("Gets the ip address for the nic.")
    .nullish(),
  "subnetMask": z.string().describe("Gets the mask.").nullish(),
});

const NicIPSettings = z.looseObject({
  "allocationMethod": z.string().describe(
    "Gets or sets the nic allocation method.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe("Gets or sets the dns servers.")
    .nullish(),
  "gateway": z.array(z.string()).describe("Gets or sets the gateway.")
    .nullish(),
  "ipAddress": z.string().describe("Gets or sets the ip address for the nic.")
    .nullish(),
  "subnetMask": z.string().describe("Gets or sets the mask.").nullish(),
  "primaryWinsServer": z.string().describe("Gets or sets the primary server.")
    .nullish(),
  "secondaryWinsServer": z.string().describe(
    "Gets or sets the secondary server.",
  ).nullish(),
  "ipAddressInfo": z.array(NicIPAddressSettings).describe(
    "Gets or sets the IP address information being reported for this NIC. This contains the same IPv4 information above plus IPV6 information.",
  ).nullish(),
});

const NetworkInterface = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the network interface.")
    .nullish(),
  "label": z.string().describe(
    "Gets or sets the label of the virtual network in vCenter that the nic is connected to.",
  ).nullish(),
  "ipAddresses": z.array(z.string()).describe(
    "Gets or sets the nic ip addresses.",
  ).nullish(),
  "macAddress": z.string().describe("Gets or sets the NIC MAC address.")
    .nullish(),
  "networkId": z.string().describe(
    "Gets or sets the ARM Id of the network resource to connect the virtual machine.",
  ).nullish(),
  "nicType": z.string().describe("NIC type").nullish(),
  "powerOnBoot": z.string().describe("Gets or sets the power on boot.")
    .nullish(),
  "networkMoRefId": z.string().describe(
    "Gets or sets the vCenter MoRef (Managed Object Reference) ID of the virtual network\r\nthat the nic is connected to.",
  ).nullish(),
  "networkMoName": z.string().describe(
    "Gets or sets the name of the virtual network in vCenter that the nic is connected to.",
  ).nullish(),
  "deviceKey": z.number().int().describe("Gets or sets the device key value.")
    .nullish(),
  "ipSettings": NicIPSettings.describe("Gets or sets the ipsettings.")
    .nullish(),
});

const VirtualDisk = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the virtual disk.")
    .nullish(),
  "label": z.string().describe(
    "Gets or sets the label of the virtual disk in vCenter.",
  ).nullish(),
  "diskObjectId": z.string().describe("Gets or sets the disk object id.")
    .nullish(),
  "diskSizeGB": z.number().int().describe("Gets or sets the disk total size.")
    .nullish(),
  "deviceKey": z.number().int().describe("Gets or sets the device key value.")
    .nullish(),
  "diskMode": z.string().describe("Gets or sets the disk mode.").nullish(),
  "controllerKey": z.number().int().describe("Gets or sets the controller id.")
    .nullish(),
  "unitNumber": z.number().int().describe(
    "Gets or sets the unit number of the disk on the controller.",
  ).nullish(),
  "deviceName": z.string().describe("Gets or sets the device name.").nullish(),
  "diskType": z.string().describe("Gets or sets the disk backing type.")
    .nullish(),
});

const ResourceStatus = z.looseObject({
  "type": z.string().describe("The type of the condition.").nullish(),
  "status": z.string().describe("Status of the condition.").nullish(),
  "reason": z.string().describe("The reason for the condition's status.")
    .nullish(),
  "message": z.string().describe(
    "A human readable message indicating details about the status.",
  ).nullish(),
  "severity": z.string().describe(
    "Severity with which to treat failures of this type of condition.",
  ).nullish(),
  "lastUpdatedAt": z.string().describe(
    "The last update time for this condition.",
  ).nullish(),
});

const VirtualMachineTemplateProperties = z.looseObject({
  "uuid": z.string().describe(
    "Gets or sets a unique identifier for this resource.",
  ).nullish(),
  "vCenterId": z.string().describe(
    "Gets or sets the ARM Id of the vCenter resource in which this template resides.",
  ).nullish(),
  "moRefId": z.string().describe(
    "Gets or sets the vCenter MoRef (Managed Object Reference) ID for the virtual machine\r\ntemplate.",
  ).nullish(),
  "inventoryItemId": z.string().describe(
    "Gets or sets the inventory Item ID for the virtual machine template.",
  ).nullish(),
  "moName": z.string().describe(
    "Gets or sets the vCenter Managed Object name for the virtual machine template.",
  ).nullish(),
  "memorySizeMB": z.number().int().describe(
    "Gets or sets memory size in MBs for the template.",
  ).nullish(),
  "numCPUs": z.number().int().describe(
    "Gets or sets the number of vCPUs for the template.",
  ).nullish(),
  "numCoresPerSocket": z.number().int().describe(
    "Gets or sets the number of cores per socket for the template.\r\nDefaults to 1 if unspecified.",
  ).nullish(),
  "osType": z.string().describe("Gets or sets the type of the os.").nullish(),
  "osName": z.string().describe("Gets or sets os name.").nullish(),
  "folderPath": z.string().describe(
    "Gets or sets the folder path of the template.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterface).describe(
    "Gets or sets the network interfaces of the template.",
  ).nullish(),
  "disks": z.array(VirtualDisk).describe("Gets or sets the disks the template.")
    .nullish(),
  "customResourceName": z.string().describe(
    "Gets the name of the corresponding resource in Kubernetes.",
  ).nullish(),
  "toolsVersionStatus": z.string().describe(
    "Gets or sets the current version status of VMware Tools installed in the guest operating system.",
  ).nullish(),
  "toolsVersion": z.string().describe(
    "Gets or sets the current version of VMware Tools.",
  ).nullish(),
  "firmwareType": z.string().describe("Firmware type").nullish(),
  "statuses": z.array(ResourceStatus).describe(
    "The resource status information.",
  ).nullish(),
  "provisioningState": z.string().describe("Gets the provisioning state.")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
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

const VirtualMachineTemplate = z.looseObject({
  "properties": VirtualMachineTemplateProperties.describe(
    "Resource properties.",
  ).nullish(),
  "location": z.string().describe("Gets or sets the location.").nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Gets or sets the extended location.",
  ).nullish(),
  "systemData": SystemData.describe("The system data.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the Resource tags.",
  ).nullish(),
  "name": z.string().describe("Gets or sets the name.").nullish(),
  "id": z.string().describe("Gets or sets the Id.").nullish(),
  "type": z.string().describe("Gets or sets the type of the resource.")
    .nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VirtualMachineTemplatePropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["properties", "location"];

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
  "properties": VirtualMachineTemplatePropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
  "location": z.string().describe(
    "Gets or sets the location. Set at create; cannot change.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Gets or sets the extended location.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the Resource tags.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ConnectedVMwarevSphere/virtualMachineTemplates. Registered at `@swamp/azure/connectedvmwarevsphere/virtual-machine-template`. */
export const model = {
  type: "@swamp/azure/connectedvmwarevsphere/virtual-machine-template",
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
        "Microsoft.ConnectedVMwarevSphere/virtualMachineTemplates as last read from Azure",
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
      description: "Implements virtual machine template GET method.",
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
      description:
        "API to update certain properties of the virtual machine template resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Implements virtual machine template DELETE method.",
      arguments: z.object({
        "force": z.boolean().describe("Whether force delete was specified.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-machine-template resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
  },
};
