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

// Auto-generated extension model for @swamp/azure/vmwarecloudsimple/location-private-cloud
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.VMwareCloudSimple/locations/privateClouds.
 *
 * Returns private cloud by its name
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.VMwareCloudSimple/locations/{regionId}/privateClouds/{pcName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.VMwareCloudSimple/locations/{regionId}/privateClouds",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.VMwareCloudSimple",
    "resourceType": "locations/privateClouds",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.VMwareCloudSimple/locations/{regionId}/privateClouds/{pcName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "regionId": "regionId",
      "pcName": "name",
    },
    "knownApiVersions": [
      "2019-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const VirtualDiskController = z.looseObject({
  "id": z.string().describe("Controller's id").nullish(),
  "name": z.string().describe("The display name of Controller").nullish(),
  "subType": z.string().describe(
    "dik controller subtype (VMWARE_PARAVIRTUAL, BUS_PARALLEL, LSI_PARALLEL, LSI_SAS)",
  ).nullish(),
  "type": z.string().describe("disk controller type (SCSI)").nullish(),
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

const VirtualMachineTemplateProperties = z.looseObject({
  "amountOfRam": z.number().int().describe("The amount of memory").nullish(),
  "controllers": z.array(VirtualDiskController).describe(
    "The list of Virtual Disk Controllers",
  ).nullish(),
  "description": z.string().describe(
    "The description of Virtual Machine Template",
  ).nullish(),
  "disks": z.array(VirtualDisk).describe("The list of Virtual Disks").nullish(),
  "exposeToGuestVM": z.boolean().describe("Expose Guest OS or not").nullish(),
  "guestOS": z.string().describe("The Guest OS").nullish(),
  "guestOSType": z.string().describe("The Guest OS types").nullish(),
  "nics": z.array(VirtualNic).describe("The list of Virtual NICs").nullish(),
  "numberOfCores": z.number().int().describe("The number of CPU cores")
    .nullish(),
  "path": z.string().describe("path to folder").nullish(),
  "privateCloudId": z.string().describe("The Private Cloud Id").nullish(),
  "vSphereNetworks": z.array(z.string()).describe(
    "The list of VSphere networks",
  ).nullish(),
  "vSphereTags": z.array(z.string()).describe("The tags from VSphere")
    .nullish(),
  "vmwaretools": z.string().describe("The VMware tools version").nullish(),
});

const VirtualMachineTemplate = z.looseObject({
  "id": z.string().describe(
    "virtual machine template id (privateCloudId:vsphereId)",
  ).nullish(),
  "location": z.string().describe("Azure region").nullish(),
  "name": z.string().describe("{virtualMachineTemplateName}").nullish(),
  "properties": VirtualMachineTemplateProperties.describe(
    "The Virtual Machine Template properties",
  ).nullish(),
  "type": z.string().describe("{resourceProviderNamespace}/{resourceType}")
    .nullish(),
});

const PrivateCloudProperties = z.looseObject({
  "availabilityZoneId": z.string().describe('Availability Zone id, e.g. "az1"')
    .nullish(),
  "availabilityZoneName": z.string().describe(
    'Availability Zone name, e.g. "Availability Zone 1"',
  ).nullish(),
  "clustersNumber": z.number().int().describe("Number of clusters").nullish(),
  "createdBy": z.string().describe("User's emails who created cloud").nullish(),
  "createdOn": z.string().describe("When private cloud was created").nullish(),
  "dnsServers": z.array(z.string()).describe("Array of DNS servers").nullish(),
  "expires": z.string().describe("Expiration date of PC").nullish(),
  "nsxType": z.string().describe('Nsx Type, e.g. "Advanced"').nullish(),
  "placementGroupId": z.string().describe('Placement Group id, e.g. "n1"')
    .nullish(),
  "placementGroupName": z.string().describe("Placement Group name").nullish(),
  "privateCloudId": z.string().describe("Id of a private cloud").nullish(),
  "resourcePools": z.array(ResourcePool).describe("The list of Resource Pools")
    .nullish(),
  "state": z.string().describe('Private Cloud state, e.g. "operational"')
    .nullish(),
  "totalCpuCores": z.number().int().describe("Number of cores").nullish(),
  "totalNodes": z.number().int().describe("Number of nodes").nullish(),
  "totalRam": z.number().int().describe("Memory size").nullish(),
  "totalStorage": z.number().describe("Disk space in TB").nullish(),
  "type": z.string().describe('Virtualization type e.g. "vSphere"').nullish(),
  "vSphereVersion": z.string().describe('e.g. "6.5u2"').nullish(),
  "vcenterFqdn": z.string().describe("FQDN for vcenter access").nullish(),
  "vcenterRefid": z.string().describe("Vcenter ip address").nullish(),
  "virtualMachineTemplates": z.array(VirtualMachineTemplate).describe(
    "The list of Virtual Machine Templates",
  ).nullish(),
  "virtualNetworks": z.array(VirtualNetwork).describe(
    "The list of Virtual Networks",
  ).nullish(),
  "vrOpsEnabled": z.boolean().describe(
    "Is vRealize Operations Manager enabled/disabled",
  ).nullish(),
});

const PrivateCloud = z.looseObject({
  "id": z.string().describe(
    'Azure Id, e.g. "/subscriptions/4da99247-a172-4ed6-8ae9-ebed2d12f839/providers/Microsoft.VMwareCloudSimple/privateClouds/cloud123"',
  ).nullish(),
  "location": z.string().describe(
    'Location where private cloud created, e.g "westus"',
  ).nullish(),
  "name": z.string().describe("Private cloud name").nullish(),
  "properties": PrivateCloudProperties.describe("Private cloud properties")
    .nullish(),
  "type": z.string().describe("Azure Resource type").nullish(),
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
  "regionId": z.string().describe("Path parameter regionId.").optional(),
  "name": z.string().describe(
    "Name of the location-private-cloud (path parameter pcName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.VMwareCloudSimple/locations/privateClouds. Registered at `@swamp/azure/vmwarecloudsimple/location-private-cloud`. */
export const model = {
  type: "@swamp/azure/vmwarecloudsimple/location-private-cloud",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, regionId, name",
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
        "Microsoft.VMwareCloudSimple/locations/privateClouds as last read from Azure",
      schema: PrivateCloud,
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
        "A location-private-cloud found by list, named from its ARM ID",
      schema: PrivateCloud,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns private cloud by its name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-private-cloud is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-private-cloud resources; each is stored as an item named from its ARM ID. Operations: list.",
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
