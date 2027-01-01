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

// Auto-generated extension model for @swamp/azure/migrate/migrate-project-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/migrateProjects/machines.
 *
 * Gets a machine in the migrate project.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/machines/{machineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "list:listMachines": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/machines",
    "lro": false,
    "query": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "migrateProjects/machines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/machines/{machineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "migrateProjectName": "migrateProjectName",
      "machineName": "name",
    },
    "knownApiVersions": [
      "2023-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DiscoveryDetails = z.looseObject({
  "id": z.string().describe(
    "Gets the relative URL to get to this DiscoveryDetails resource.",
  ).nullish(),
  "osType": z.string().describe("Gets or sets the OS type.").nullish(),
  "osName": z.string().describe("Gets or sets the OS name.").nullish(),
  "osVersion": z.string().describe("Gets or sets the OS version.").nullish(),
  "enqueueTime": z.string().describe(
    "Gets or sets the time the message was enqueued.",
  ).nullish(),
  "solutionName": z.string().describe(
    "Gets or sets the name of the solution that sent the data.",
  ).nullish(),
  "machineId": z.string().describe(
    "Gets or sets the unique identifier of the machine.",
  ).nullish(),
  "machineManagerId": z.string().describe(
    "Gets or sets the unique identifier of the virtual machine manager(vCenter/VMM).",
  ).nullish(),
  "fabricType": z.string().describe("Gets or sets the fabric type.").nullish(),
  "lastUpdatedTime": z.string().describe(
    "Gets or sets the time of the last modification of the machine details.",
  ).nullish(),
  "machineName": z.string().describe("Gets or sets the name of the machine.")
    .nullish(),
  "ipAddresses": z.array(z.string()).describe(
    "Gets or sets the list of IP addresses of the machine. IP addresses could be IP V4 or IP V6.",
  ).nullish(),
  "fqdn": z.string().describe("Gets or sets the FQDN of the machine.")
    .nullish(),
  "biosId": z.string().describe("Gets or sets the BIOS ID of the machine.")
    .nullish(),
  "macAddresses": z.array(z.string()).describe(
    "Gets or sets the list of MAC addresses of the machine.",
  ).nullish(),
  "extendedInfo": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the ISV specific extended information.",
  ).nullish(),
});

const AssessmentDetails = z.looseObject({
  "id": z.string().describe(
    "Gets the relative URL to get to this AssessmentDetails resource.",
  ).nullish(),
  "assessmentId": z.string().describe(
    "Gets or sets the id of the assessment done on the machine.",
  ).nullish(),
  "targetVMSize": z.string().describe("Gets or sets the target VM size.")
    .nullish(),
  "targetVMLocation": z.string().describe(
    "Gets or sets the target VM location.",
  ).nullish(),
  "targetStorageType": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the target storage type.",
  ).nullish(),
  "enqueueTime": z.string().describe(
    "Gets or sets the time the message was enqueued.",
  ).nullish(),
  "solutionName": z.string().describe(
    "Gets or sets the name of the solution that sent the data.",
  ).nullish(),
  "machineId": z.string().describe(
    "Gets or sets the unique identifier of the machine.",
  ).nullish(),
  "machineManagerId": z.string().describe(
    "Gets or sets the unique identifier of the virtual machine manager(vCenter/VMM).",
  ).nullish(),
  "fabricType": z.string().describe("Gets or sets the fabric type.").nullish(),
  "lastUpdatedTime": z.string().describe(
    "Gets or sets the time of the last modification of the machine details.",
  ).nullish(),
  "machineName": z.string().describe("Gets or sets the name of the machine.")
    .nullish(),
  "ipAddresses": z.array(z.string()).describe(
    "Gets or sets the list of IP addresses of the machine. IP addresses could be IP V4 or IP V6.",
  ).nullish(),
  "fqdn": z.string().describe("Gets or sets the FQDN of the machine.")
    .nullish(),
  "biosId": z.string().describe("Gets or sets the BIOS ID of the machine.")
    .nullish(),
  "macAddresses": z.array(z.string()).describe(
    "Gets or sets the list of MAC addresses of the machine.",
  ).nullish(),
  "extendedInfo": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the ISV specific extended information.",
  ).nullish(),
});

const MigrationDetails = z.looseObject({
  "id": z.string().describe(
    "Gets the relative URL to get to this MigrationDetails resource.",
  ).nullish(),
  "migrationPhase": z.string().describe(
    "Gets or sets the phase of migration of the machine.",
  ).nullish(),
  "migrationTested": z.boolean().describe(
    "Gets or sets a value indicating whether migration was tested on the machine.",
  ).nullish(),
  "replicationProgressPercentage": z.number().int().describe(
    "Gets or sets the progress percentage of migration on the machine.",
  ).nullish(),
  "targetVMArmId": z.string().describe(
    "Gets or sets the ARM id the migrated VM.",
  ).nullish(),
  "enqueueTime": z.string().describe(
    "Gets or sets the time the message was enqueued.",
  ).nullish(),
  "solutionName": z.string().describe(
    "Gets or sets the name of the solution that sent the data.",
  ).nullish(),
  "machineId": z.string().describe(
    "Gets or sets the unique identifier of the machine.",
  ).nullish(),
  "machineManagerId": z.string().describe(
    "Gets or sets the unique identifier of the virtual machine manager(vCenter/VMM).",
  ).nullish(),
  "fabricType": z.string().describe("Gets or sets the fabric type.").nullish(),
  "lastUpdatedTime": z.string().describe(
    "Gets or sets the time of the last modification of the machine details.",
  ).nullish(),
  "machineName": z.string().describe("Gets or sets the name of the machine.")
    .nullish(),
  "ipAddresses": z.array(z.string()).describe(
    "Gets or sets the list of IP addresses of the machine. IP addresses could be IP V4 or IP V6.",
  ).nullish(),
  "fqdn": z.string().describe("Gets or sets the FQDN of the machine.")
    .nullish(),
  "biosId": z.string().describe("Gets or sets the BIOS ID of the machine.")
    .nullish(),
  "macAddresses": z.array(z.string()).describe(
    "Gets or sets the list of MAC addresses of the machine.",
  ).nullish(),
  "extendedInfo": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the ISV specific extended information.",
  ).nullish(),
});

const MachineProperties = z.looseObject({
  "discoveryData": z.array(DiscoveryDetails).describe(
    "Gets or sets the discovery details of the machine published by various sources.",
  ).nullish(),
  "assessmentData": z.array(AssessmentDetails).describe(
    "Gets or sets the assessment details of the machine published by various sources.",
  ).nullish(),
  "migrationData": z.array(MigrationDetails).describe(
    "Gets or sets the migration details of the machine published by various sources.",
  ).nullish(),
  "lastUpdatedTime": z.string().describe(
    "Gets or sets the time of the last modification of the machine.",
  ).nullish(),
});

const Machine = z.looseObject({
  "id": z.string().describe(
    "Gets or sets the relative URL to get to this REST resource.",
  ).nullish(),
  "name": z.string().describe("Gets or sets the name of this REST resource.")
    .nullish(),
  "type": z.string().describe("Gets the type of this REST resource.").nullish(),
  "properties": MachineProperties.describe(
    "Gets or sets the properties of the machine.",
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
  "migrateProjectName": z.string().describe(
    "Path parameter migrateProjectName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the migrate-project-machine (path parameter machineName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/migrateProjects/machines. Registered at `@swamp/azure/migrate/migrate-project-machine`. */
export const model = {
  type: "@swamp/azure/migrate/migrate-project-machine",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, migrateProjectName, name",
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
        "Microsoft.Migrate/migrateProjects/machines as last read from Azure",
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
      description:
        "A migrate-project-machine found by list, named from its ARM ID",
      schema: Machine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a machine in the migrate project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the migrate-project-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List migrate-project-machine resources; each is stored as an item named from its ARM ID. Operations: listMachines.",
      arguments: z.object({
        listOperation: z.enum(["listMachines"]).default("listMachines")
          .describe("Which list operation to call"),
        "continuationToken": z.string().describe("The continuation token.")
          .optional(),
        "pageSize": z.number().int().describe(
          "The number of items to be returned in a single page. This value is honored only if it is less than the 100.",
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
