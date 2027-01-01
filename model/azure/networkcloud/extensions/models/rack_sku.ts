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

// Auto-generated extension model for @swamp/azure/networkcloud/rack-sku
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkCloud/rackSkus.
 *
 * RackSku represents the SKU information of the rack.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetworkCloud/rackSkus/{rackSkuName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetworkCloud/rackSkus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkCloud",
    "resourceType": "rackSkus",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetworkCloud/rackSkus/{rackSkuName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "rackSkuName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const MachineDisk = z.looseObject({
  "capacityGb": z.number().int().describe(
    "The maximum amount of storage. Measured in gibibytes.",
  ).nullish(),
  "connection": z.string().describe(
    "The connection type of the rack SKU resource.",
  ).nullish(),
  "type": z.string().describe("The disk type of rack SKU resource.").nullish(),
});

const NetworkInterface = z.looseObject({
  "address": z.string().describe(
    "The partial address of Peripheral Component Interconnect (PCI).",
  ).nullish(),
  "deviceConnectionType": z.string().describe(
    "The connection type of the device.",
  ).nullish(),
  "model": z.string().describe("The model name of the device.").nullish(),
  "physicalSlot": z.number().int().describe(
    "The physical slot for this device.",
  ).nullish(),
  "portCount": z.number().int().describe("The number of ports on the device.")
    .nullish(),
  "portSpeed": z.number().int().describe(
    "The maximum amount of data in gigabits that the line card transmits through a port at any given second.",
  ).nullish(),
  "vendor": z.string().describe("The vendor name of the device.").nullish(),
});

const MachineSkuProperties = z.looseObject({
  "bootstrapProtocol": z.string().describe(
    "The type of bootstrap protocol used.",
  ).nullish(),
  "cpuCores": z.number().int().describe(
    "The count of CPU cores for this machine.",
  ).nullish(),
  "cpuSockets": z.number().int().describe(
    "The count of CPU sockets for this machine.",
  ).nullish(),
  "disks": z.array(MachineDisk).describe("The list of disks.").nullish(),
  "generation": z.string().describe("The generation of the architecture.")
    .nullish(),
  "hardwareVersion": z.string().describe("The hardware version of the machine.")
    .nullish(),
  "memoryCapacityGb": z.number().int().describe(
    "The maximum amount of memory. Measured in gibibytes.",
  ).nullish(),
  "model": z.string().describe("The model of the machine.").nullish(),
  "networkInterfaces": z.array(NetworkInterface).describe(
    "The list of network interfaces.",
  ).nullish(),
  "totalThreads": z.number().int().describe(
    "The count of SMT and physical core threads for this machine.",
  ).nullish(),
  "vendor": z.string().describe("The make of the machine.").nullish(),
});

const MachineSkuSlot = z.looseObject({
  "properties": MachineSkuProperties.describe(
    "The list of the resource properties.",
  ).nullish(),
  "rackSlot": z.number().int().describe(
    "The position in the rack for the machine.",
  ).nullish(),
});

const StorageApplianceSkuProperties = z.looseObject({
  "capacityGb": z.number().int().describe(
    "The maximum capacity of the storage appliance. Measured in gibibytes.",
  ).nullish(),
  "model": z.string().describe("The model of the storage appliance.").nullish(),
});

const StorageApplianceSkuSlot = z.looseObject({
  "properties": StorageApplianceSkuProperties.describe(
    "The list of the resource properties.",
  ).nullish(),
  "rackSlot": z.number().int().describe(
    "The position in the rack for the storage appliance.",
  ).nullish(),
});

const RackSkuProperties = z.looseObject({
  "computeMachines": z.array(MachineSkuSlot).describe(
    "The list of machine SKUs and associated rack slot for the compute-dedicated machines in this rack model.",
  ).nullish(),
  "controllerMachines": z.array(MachineSkuSlot).describe(
    "The list of machine SKUs and associated rack slot for the control-plane dedicated machines in this rack model.",
  ).nullish(),
  "deploymentType": z.string().describe(
    "The deployment type supported by the rack SKU.",
  ).nullish(),
  "description": z.string().describe("The free-form text describing the rack.")
    .nullish(),
  "maxClusterSlots": z.number().int().describe(
    'The maximum number of compute racks supported by an aggregator rack. 0 if this is a compute rack or a rack for a single rack cluster(rackType="Single").',
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the rack SKU resource.",
  ).nullish(),
  "rackType": z.string().describe("The type of the rack.").nullish(),
  "storageAppliances": z.array(StorageApplianceSkuSlot).describe(
    "The list of appliance SKUs and associated rack slot for the storage appliance(s) in this rack model.",
  ).nullish(),
  "supportedRackSkuIds": z.array(z.string()).describe(
    "The list of supported SKUs if the rack is an aggregator.",
  ).nullish(),
});

const RackSku = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the rack SKU.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RackSkuProperties.describe(
    "The list of the resource properties.",
  ).nullish(),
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
  "name": z.string().describe(
    "Name of the rack-sku (path parameter rackSkuName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.NetworkCloud/rackSkus. Registered at `@swamp/azure/networkcloud/rack-sku`. */
export const model = {
  type: "@swamp/azure/networkcloud/rack-sku",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, name",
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
      description: "Microsoft.NetworkCloud/rackSkus as last read from Azure",
      schema: RackSku,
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
      description: "A rack-sku found by list, named from its ARM ID",
      schema: RackSku,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get the properties of the provided rack SKU.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the rack-sku is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List rack-sku resources; each is stored as an item named from its ARM ID. Operations: listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription"]).default(
          "listBySubscription",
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
