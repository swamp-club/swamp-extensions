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

// Auto-generated extension model for @swamp/azure/migrate/project-group-assessment-assessed-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/projects/groups/assessments/assessedMachines.
 *
 * Get an assessed machine with its size & cost estimate that was evaluated in the specified assessment.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}/assessments/{assessmentName}/assessedMachines/{assessedMachineName}",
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
  "list:listByAssessment": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}/assessments/{assessmentName}/assessedMachines",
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
    "resourceType": "projects/groups/assessments/assessedMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}/assessments/{assessmentName}/assessedMachines/{assessedMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "groupName": "groupName",
      "assessmentName": "assessmentName",
      "assessedMachineName": "name",
    },
    "knownApiVersions": [
      "2018-02-02",
      "2017-11-11-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AssessedDisk = z.looseObject({
  "name": z.string().describe("Name of the assessed disk.").nullish(),
  "gigabytesProvisioned": z.number().describe(
    "Gigabytes of storage provisioned for this disk.",
  ).nullish(),
  "gigabytesConsumed": z.number().describe(
    "Gigabytes of storage consumed by this disk.",
  ).nullish(),
  "megabytesPerSecondOfRead": z.number().describe(
    "Disk throughput in MegaBytes per second.",
  ).nullish(),
  "megabytesPerSecondOfReadDataPointsExpected": z.number().int().describe(
    "Expected data points for MegaBytes per second of read.",
  ).nullish(),
  "megabytesPerSecondOfReadDataPointsReceived": z.number().int().describe(
    "Received data points for MegaBytes per second of read.",
  ).nullish(),
  "megabytesPerSecondOfWrite": z.number().describe(
    "Disk throughput in MegaBytes per second.",
  ).nullish(),
  "megabytesPerSecondOfWriteDataPointsExpected": z.number().int().describe(
    "Expected data points for MegaBytes per second of write.",
  ).nullish(),
  "megabytesPerSecondOfWriteDataPointsReceived": z.number().int().describe(
    "Received data points for MegaBytes per second of write.",
  ).nullish(),
  "numberOfReadOperationsPerSecond": z.number().describe(
    "Number of read operations per second for the disk.",
  ).nullish(),
  "numberOfReadOperationsPerSecondDataPointsExpected": z.number().int()
    .describe("Expected number of data points for read operations per second.")
    .nullish(),
  "numberOfReadOperationsPerSecondDataPointsReceived": z.number().int()
    .describe("Received number of data points for read operations per second.")
    .nullish(),
  "numberOfWriteOperationsPerSecond": z.number().describe(
    "Number of read and write operations per second for the disk.",
  ).nullish(),
  "numberOfWriteOperationsPerSecondDataPointsExpected": z.number().int()
    .describe("Expected number of data points for write operations per second.")
    .nullish(),
  "numberOfWriteOperationsPerSecondDataPointsReceived": z.number().int()
    .describe("Received number of data points for write operations per second.")
    .nullish(),
  "monthlyStorageCost": z.number().describe(
    "Estimated aggregate storage cost for a 31-day month for this disk.",
  ).nullish(),
  "recommendedDiskType": z.string().describe(
    "Storage type selected for this disk.",
  ).nullish(),
  "recommendedDiskSize": z.string().describe(
    "Recommended Azure size for the disk, given utilization data and preferences set on Assessment.",
  ).nullish(),
  "gigabytesForRecommendedDiskSize": z.number().int().describe(
    "Gigabytes of storage provided by the recommended Azure disk size.",
  ).nullish(),
  "suitability": z.string().describe("Whether this disk is suitable for Azure.")
    .nullish(),
  "suitabilityExplanation": z.string().describe(
    "If disk is suitable, this explains the reasons and mitigation steps.",
  ).nullish(),
});

const AssessedNetworkAdapter = z.looseObject({
  "macAddress": z.string().describe("MAC Address of the network adapter.")
    .nullish(),
  "ipAddresses": z.array(z.string()).describe(
    "List of IP Addresses on the network adapter.",
  ).nullish(),
  "monthlyBandwidthCosts": z.number().describe(
    "Monthly cost estimate for network bandwidth used by this network adapter.",
  ).nullish(),
  "megabytesPerSecondReceived": z.number().describe(
    "Adapter throughput for incoming traffic in MegaBytes per second.",
  ).nullish(),
  "megabytesPerSecondReceivedDataPointsExpected": z.number().int().describe(
    "Expected data points for incoming traffic in MegaBytes per second.",
  ).nullish(),
  "megabytesPerSecondOfReadDataPointsReceived": z.number().int().describe(
    "Received data points for incoming traffic in MegaBytes per second.",
  ).nullish(),
  "megabytesPerSecondTransmitted": z.number().describe(
    "Adapter throughput for outgoing traffic in MegaBytes per second.",
  ).nullish(),
  "megabytesPerSecondTransmittedDataPointsExpected": z.number().int().describe(
    "Expected data points for outgoing traffic in MegaBytes per second.",
  ).nullish(),
  "megabytesPerSecondTransmittedDataPointsReceived": z.number().int().describe(
    "Received data points for outgoing traffic in MegaBytes per second.",
  ).nullish(),
  "netGigabytesTransmittedPerMonth": z.number().describe(
    "Gigabytes transmitted through this adapter each month.",
  ).nullish(),
  "suitability": z.string().describe(
    "Whether this adapter is suitable for Azure.",
  ).nullish(),
  "suitabilityExplanation": z.string().describe(
    "If network adapter is suitable, this explains the reasons and mitigation steps.",
  ).nullish(),
});

const AssessedMachineProperties = z.looseObject({
  "groups": z.array(z.string()).describe(
    "List of references to the groups that the machine is member of.",
  ).nullish(),
  "discoveredTimestamp": z.string().describe(
    "Time when this machine was discovered by Azure Migrate agent. Date-Time represented in ISO-8601 format.",
  ).nullish(),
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
  "monthlyBandwidthCost": z.number().describe(
    "Monthly network cost estimate for the network adapters that are attached to this machine as a group, for a 31-day month.",
  ).nullish(),
  "monthlyStorageCost": z.number().describe(
    "Monthly storage cost estimate for the disks that are attached to this machine as a group, for a 31-day month.",
  ).nullish(),
  "disks": z.record(z.string(), AssessedDisk.nullable()).describe(
    "Dictionary of disks attached to the machine. Key is ID of disk. Value is a disk object.",
  ).nullish(),
  "networkAdapters": z.record(z.string(), AssessedNetworkAdapter.nullable())
    .describe(
      "Dictionary of network adapters attached to the machine. Key is name of the adapter. Value is a network adapter object.",
    ).nullish(),
  "recommendedSize": z.string().describe(
    "Recommended Azure size for this machine.",
  ).nullish(),
  "numberOfCoresForRecommendedSize": z.number().int().describe(
    "Number of CPU cores in the Recommended Azure VM Size.",
  ).nullish(),
  "megabytesOfMemoryForRecommendedSize": z.number().describe(
    "Megabytes of memory in the Recommended Azure VM Size.",
  ).nullish(),
  "monthlyComputeCostForRecommendedSize": z.number().describe(
    "Compute Cost for a 31-day month, if the machine is migrated to Azure with the Recommended Size.",
  ).nullish(),
  "percentageCoresUtilization": z.number().describe(
    "Utilization percentage of the processor core as observed in the private data center, in the Time Range selected on Assessment, reported as the Percentile value based on the percentile number selected in assessment.",
  ).nullish(),
  "percentageMemoryUtilization": z.number().describe(
    "Utilization percentage of the memory as observed in the private data center, in the Time Range selected on Assessment, reported as the Percentile value based on the percentile number selected in assessment.",
  ).nullish(),
  "percentageCoresUtilizationDataPointsExpected": z.number().int().describe(
    "Expected data points for percentage of cores utilization.",
  ).nullish(),
  "percentageCoresUtilizationDataPointsReceived": z.number().int().describe(
    "Received data points for percentage of cores utilization.",
  ).nullish(),
  "percentageMemoryUtilizationDataPointsExpected": z.number().int().describe(
    "Expected data points for percentage of memory utilization.",
  ).nullish(),
  "percentageMemoryUtilizationDataPointsReceived": z.number().int().describe(
    "Received data points for percentage of memory utilization.",
  ).nullish(),
  "suitability": z.string().describe(
    "Whether machine is suitable for migration to Azure.",
  ).nullish(),
  "suitabilityExplanation": z.string().describe(
    "If machine is not ready to be migrated, this explains the reasons and mitigation steps.",
  ).nullish(),
  "createdTimestamp": z.string().describe(
    "Time when this machine was created. Date-Time represented in ISO-8601 format.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Time when this machine was last updated. Date-Time represented in ISO-8601 format.",
  ).nullish(),
});

const AssessedMachine = z.looseObject({
  "id": z.string().describe(
    "Path reference to this assessed machine. /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/projects/{projectName}/groups/{groupName}/assessments/{assessmentName}/assessedMachines/{assessedMachineName}",
  ).nullish(),
  "name": z.string().describe("Name of the machine.").nullish(),
  "eTag": z.string().describe("For optimistic concurrency control.").nullish(),
  "type": z.string().describe(
    "Type of the object = [Microsoft.Migrate/projects/groups/assessments/assessedMachines].",
  ).nullish(),
  "properties": AssessedMachineProperties.describe(
    "Properties of an assessed machine.",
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
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "groupName": z.string().describe("Path parameter groupName.").optional(),
  "assessmentName": z.string().describe("Path parameter assessmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the project-group-assessment-assessed-machine (path parameter assessedMachineName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/projects/groups/assessments/assessedMachines. Registered at `@swamp/azure/migrate/project-group-assessment-assessed-machine`. */
export const model = {
  type: "@swamp/azure/migrate/project-group-assessment-assessed-machine",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, projectName, groupName, assessmentName, name",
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
        "Microsoft.Migrate/projects/groups/assessments/assessedMachines as last read from Azure",
      schema: AssessedMachine,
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
        "A project-group-assessment-assessed-machine found by list, named from its ARM ID",
      schema: AssessedMachine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get an assessed machine with its size & cost estimate that was evaluated in the specified assessment.",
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
        "Refresh stored state from Azure; records notFound when the project-group-assessment-assessed-machine is gone.",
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
        "List project-group-assessment-assessed-machine resources; each is stored as an item named from its ARM ID. Operations: listByAssessment.",
      arguments: z.object({
        listOperation: z.enum(["listByAssessment"]).default("listByAssessment")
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
