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

// Auto-generated extension model for @swamp/azure/offazure/import-site-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OffAzure/importSites/machines.
 *
 * An machine resource belonging to a site resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/machines/{machineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/machines/{machineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
  "list:listByImportSite": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/machines",
    "lro": false,
    "query": [
      {
        "arg": "filter",
        "wire": "filter",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "totalRecordCount",
        "wire": "totalRecordCount",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OffAzure",
    "resourceType": "importSites/machines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OffAzure/importSites/{siteName}/machines/{machineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "siteName": "siteName",
      "machineName": "name",
    },
    "knownApiVersions": [
      "2024-12-01-preview",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2023-10-01-preview",
      "2023-06-06",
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

const WebRoleImportDisk = z.looseObject({
  "megabytesPerSecondOfRead": z.number().describe("Disk read throughput.")
    .nullish(),
  "megabytesPerSecondOfWrite": z.number().describe("Disk write throughput.")
    .nullish(),
  "numberOfReadOperationsPerSecond": z.number().describe("Disk read IOPS.")
    .nullish(),
  "numberOfWriteOperationsPerSecond": z.number().describe("Disk write IOPS.")
    .nullish(),
  "maxSizeInBytes": z.number().int().describe(
    "Gets or sets Bytes allocated for the disk.",
  ).nullish(),
  "name": z.string().describe("Gets or sets Name of the disk.").nullish(),
  "diskType": z.string().describe("Gets or sets Type of the disk.").nullish(),
  "lun": z.number().int().describe("Gets or sets LUN of the disk.").nullish(),
  "path": z.string().describe("Gets or sets Path of the disk.").nullish(),
});

const WebRoleOperatingSystem = z.looseObject({
  "osType": z.string().describe(
    "Gets or sets the type of the operating system.",
  ).nullish(),
  "osName": z.string().describe(
    "Gets or sets the Name of the operating system.",
  ).nullish(),
  "osVersion": z.string().describe(
    "Gets or sets the Version of the operating system.",
  ).nullish(),
  "osArchitecture": z.string().describe(
    "Gets or sets the Architecture of the operating system.",
  ).nullish(),
});

const ImportMachineProperties = z.looseObject({
  "firmware": z.string().describe("Firmware of the machine.").nullish(),
  "percentageCpuUtilization": z.number().describe("CPU utilization.").nullish(),
  "percentageMemoryUtilization": z.number().describe("Memory utilization.")
    .nullish(),
  "numberOfDisks": z.number().int().describe("Number of disks.").nullish(),
  "totalDiskReadOperationsPerSecond": z.number().describe(
    "Total disk read operations per second.",
  ).nullish(),
  "totalDiskWriteOperationsPerSecond": z.number().describe(
    "Total disk write operations per second.",
  ).nullish(),
  "totalDiskWriteThroughput": z.number().describe(
    "Total disk write throughput.",
  ).nullish(),
  "totalDiskReadThroughput": z.number().describe("Total disk read throughput.")
    .nullish(),
  "macAddress": z.string().describe("MAC Address.").nullish(),
  "ipAddresses": z.array(z.string()).describe("IP Addresses.").nullish(),
  "machineId": z.string().describe("Machine ID.").nullish(),
  "machineManagerId": z.string().describe("Machine manager ID.").nullish(),
  "numberOfNetworkAdapters": z.number().int().describe(
    "Number of network adapters.",
  ).nullish(),
  "networkInThroughput": z.number().describe("Network in throughput.")
    .nullish(),
  "networkOutThroughput": z.number().describe("Network out throughput.")
    .nullish(),
  "serverType": z.string().describe("Server type.").nullish(),
  "hypervisor": z.string().describe("Fabric type.").nullish(),
  "hypervisorVersionNumber": z.string().describe("Hypervisor version number.")
    .nullish(),
  "disks": z.array(WebRoleImportDisk).describe("Disks attached to the machine.")
    .nullish(),
  "vmFqdn": z.string().describe("Server FQDN.").nullish(),
  "storageInUseGb": z.number().describe("Total storage in use.").nullish(),
  "numberOfProcessorCore": z.number().int().describe(
    "Gets or sets the Number of Processor Cores\nallocated for the\nmachine.",
  ).nullish(),
  "allocatedMemoryInMb": z.number().describe(
    "Gets or sets the allocated Memory in MB.",
  ).nullish(),
  "operatingSystemDetails": WebRoleOperatingSystem.describe(
    "Gets or sets the Operating System Details installed on the machine.",
  ).nullish(),
  "biosSerialNumber": z.string().describe(
    "Gets or sets the Machine BIOS serial number.",
  ).nullish(),
  "biosGuid": z.string().describe("Gets or sets the BIOS GUID.").nullish(),
  "displayName": z.string().describe("Gets the Display name of the machine.")
    .nullish(),
  "discoverySource": z.string().describe(
    "Gets the discovery state of the server.",
  ).nullish(),
  "isDeleted": z.boolean().describe("Value indicating whether VM is deleted.")
    .nullish(),
  "createdTimestamp": z.string().describe("Gets the marking machine creation.")
    .nullish(),
  "updatedTimestamp": z.string().describe(
    "Gets the timestamp marking last updated on the machine.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("machine tags")
    .nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const ImportMachine = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Machine name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ImportMachineProperties.describe(
    "The resource-specific properties for this resource.",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "siteName": z.string().describe("Path parameter siteName.").optional(),
  "name": z.string().describe(
    "Name of the import-site-machine (path parameter machineName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.OffAzure/importSites/machines. Registered at `@swamp/azure/offazure/import-site-machine`. */
export const model = {
  type: "@swamp/azure/offazure/import-site-machine",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, siteName, name",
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
        "Microsoft.OffAzure/importSites/machines as last read from Azure",
      schema: ImportMachine,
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
      description: "A import-site-machine found by list, named from its ARM ID",
      schema: ImportMachine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a ImportMachine",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the import-site-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a ImportMachine",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List import-site-machine resources; each is stored as an item named from its ARM ID. Operations: listByImportSite.",
      arguments: z.object({
        listOperation: z.enum(["listByImportSite"]).default("listByImportSite")
          .describe("Which list operation to call"),
        "filter": z.string().describe("filter query").optional(),
        "top": z.string().describe("page size  query").optional(),
        "continuationToken": z.string().describe(
          "Optional parameter for continuation token.",
        ).optional(),
        "totalRecordCount": z.number().int().describe(
          "Total count of machines in the given site.",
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
  },
};
