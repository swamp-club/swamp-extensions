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

// Auto-generated extension model for @swamp/azure/migrate/project-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/projects/machines.
 *
 * Get the machine with the specified name. Returns a json object of type 'machine' defined in Models section.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/machines/{machineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "list:listByProject": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/machines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "projects/machines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/machines/{machineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "machineName": "name",
    },
    "knownApiVersions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const Disk = z.looseObject({
  "gigabytesAllocated": z.number().describe(
    "Gigabytes of storage provisioned for this disk.",
  ).nullish(),
  "gigabytesConsumed": z.number().describe(
    "Gigabytes of storage consumed by this disk.",
  ).nullish(),
});

const NetworkAdapter = z.looseObject({
  "macAddress": z.string().describe("MAC Address of the network adapter.")
    .nullish(),
  "ipAddresses": z.array(z.string()).describe(
    "List of IP Addresses on the network adapter.",
  ).nullish(),
});

const MachineProperties = z.looseObject({
  "bootType": z.string().describe("Boot type of the machine.").nullish(),
  "datacenterContainer": z.string().describe(
    "Container defined in the management solution that this machine is part of in the datacenter.",
  ).nullish(),
  "datacenterManagementServer": z.string().describe(
    "Name of the server hosting the datacenter management solution.",
  ).nullish(),
  "datacenterMachineId": z.string().describe(
    "ID of the machine as tracked by the datacenter management solution.",
  ).nullish(),
  "datacenterManagementServerId": z.string().describe(
    "ID of the server hosting the datacenter management solution.",
  ).nullish(),
  "description": z.string().describe("Description of the machine").nullish(),
  "displayName": z.string().describe(
    "User readable name of the machine as defined by the user in their private datacenter.",
  ).nullish(),
  "megabytesOfMemory": z.number().describe("Memory in Megabytes.").nullish(),
  "numberOfCores": z.number().int().describe("Processor count.").nullish(),
  "operatingSystem": z.string().describe("Operating System of the machine.")
    .nullish(),
  "groups": z.array(z.string()).describe(
    "List of references to the groups that the machine is member of.",
  ).nullish(),
  "createdTimestamp": z.string().describe(
    "Time when this machine was created. Date-Time represented in ISO-8601 format.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Time when this machine was last updated. Date-Time represented in ISO-8601 format.",
  ).nullish(),
  "discoveredTimestamp": z.string().describe(
    "Time when this machine was discovered by Azure Migrate agent. Date-Time represented in ISO-8601 format.",
  ).nullish(),
  "disks": z.record(z.string(), Disk.nullable()).describe(
    "Dictionary of disks attached to the machine. Key is ID of disk. Value is a disk object",
  ).nullish(),
  "networkAdapters": z.record(z.string(), NetworkAdapter.nullable()).describe(
    "Dictionary of network adapters attached to the machine. Key is ID of network adapter. Value is a network adapter object",
  ).nullish(),
});

const Machine = z.looseObject({
  "id": z.string().describe(
    "Path reference to this machine. /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/machines/{machineName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the machine. It is a GUID which is unique identifier of machine in private data center. For user-readable name, we have a displayName property on this machine.",
  ).nullish(),
  "eTag": z.string().describe("For optimistic concurrency control.").nullish(),
  "type": z.string().describe(
    "Type of the object = [Microsoft.Migrate/projects/machines].",
  ).nullish(),
  "properties": MachineProperties.describe("Properties of the machine.")
    .nullish(),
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
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the project-machine (path parameter machineName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/projects/machines. Registered at `@swamp/azure/migrate/project-machine`. */
export const model = {
  type: "@swamp/azure/migrate/project-machine",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, projectName, name",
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
        "Microsoft.Migrate/projects/machines as last read from Azure",
      schema: Machine,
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
      description: "A project-machine found by list, named from its ARM ID",
      schema: Machine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the machine with the specified name. Returns a json object of type 'machine' defined in Models section.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the project-machine is gone.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List project-machine resources; each is stored as an item named from its ARM ID. Operations: listByProject.",
      arguments: z.object({
        listOperation: z.enum(["listByProject"]).default("listByProject")
          .describe("Which list operation to call"),
        "Accept-Language": z.string().describe(
          "Standard request header. Used by service to respond to client in appropriate language.",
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
