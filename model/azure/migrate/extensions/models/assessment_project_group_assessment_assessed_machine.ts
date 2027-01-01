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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-group-assessment-assessed-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/groups/assessments/assessedMachines.
 *
 * Get a AssessedMachine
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/assessments/{assessmentName}/assessedMachines/{assessedMachineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
      "2019-10-01",
    ],
  },
  "list:listByAssessment": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/assessments/{assessmentName}/assessedMachines",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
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
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
      "2019-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "assessmentProjects/groups/assessments/assessedMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/assessments/{assessmentName}/assessedMachines/{assessedMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "groupName": "groupName",
      "assessmentName": "assessmentName",
      "assessedMachineName": "name",
    },
    "knownApiVersions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
      "2019-10-01",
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

const ErrorSchema = z.looseObject({
  "id": z.number().int().describe("Gets the error ID.").nullish(),
  "code": z.string().describe("Gets the error code.").nullish(),
  "runAsAccountId": z.string().describe("Gets the Run as account ID.")
    .nullish(),
  "applianceName": z.string().describe("Gets the Appliance name.").nullish(),
  "message": z.string().describe("Gets the error message.").nullish(),
  "summaryMessage": z.string().describe("Gets the error summary message.")
    .nullish(),
  "agentScenario": z.string().describe(
    "Gets the agent scenario where this error occurred.",
  ).nullish(),
  "possibleCauses": z.string().describe("Gets the error possible causes.")
    .nullish(),
  "recommendedAction": z.string().describe(
    "Gets the recommended action for the error.",
  ).nullish(),
  "severity": z.string().describe("Gets the error severity.").nullish(),
  "messageParameters": z.record(z.string(), z.string().nullable()).describe(
    "Gets the error message parameters.",
  ).nullish(),
  "updatedTimeStamp": z.string().describe(
    "Gets the time stamp when the error was updated.",
  ).nullish(),
  "impactedAssessmentType": z.string().describe(
    "Gets the type of assessment impacted by this error.",
  ).nullish(),
});

const AssessedDisk = z.looseObject({
  "suitability": z.string().describe("Gets the suitability.").nullish(),
  "suitabilityExplanation": z.string().describe(
    "Gets the suitability explanation.",
  ).nullish(),
  "suitabilityDetail": z.string().describe("Gets the suitability detail.")
    .nullish(),
  "recommendedDiskSize": z.string().describe("Gets the recommended disk size.")
    .nullish(),
  "recommendedDiskType": z.string().describe("Gets the recommended disk type.")
    .nullish(),
  "gigabytesForRecommendedDiskSize": z.number().int().describe(
    "Gets the recommended disk size.",
  ).nullish(),
  "recommendDiskThroughputInMbps": z.number().describe(
    "Gets the recommended disk throughput.",
  ).nullish(),
  "recommendedDiskIops": z.number().describe("Gets the recommended disk iops.")
    .nullish(),
  "monthlyStorageCost": z.number().describe("Gets the monthly storage cost.")
    .nullish(),
  "name": z.string().describe("Gets the name.").nullish(),
  "displayName": z.string().describe("Gets the machine display name.")
    .nullish(),
  "gigabytesProvisioned": z.number().describe("Gets the gigabytes provisioned.")
    .nullish(),
  "megabytesPerSecondOfRead": z.number().describe(
    "Gets the megabytes per second of read.",
  ).nullish(),
  "megabytesPerSecondOfWrite": z.number().describe(
    "Gets the megabytes per second of write.",
  ).nullish(),
  "numberOfReadOperationsPerSecond": z.number().describe(
    "Gets the number of read operations per second.",
  ).nullish(),
  "numberOfWriteOperationsPerSecond": z.number().describe(
    "Gets the number of write operations per second.",
  ).nullish(),
});

const ProcessorInfo = z.looseObject({
  "name": z.string().describe("Gets or sets the name \\ model of a processor.")
    .nullish(),
  "numberOfSockets": z.number().int().describe(
    "Gets or sets the number of sockets.",
  ).nullish(),
  "numberOfCoresPerSocket": z.number().int().describe(
    "Gets or sets the number of cores in a socket.",
  ).nullish(),
});

const CostComponent = z.looseObject({
  "name": z.string().describe("Gets the name of the component.").nullish(),
  "value": z.number().describe("The value of the component.").nullish(),
  "description": z.string().describe(
    "The textual description of the component.",
  ).nullish(),
});

const ProductSupportStatus = z.looseObject({
  "currentVersion": z.string().describe(
    "Gets or sets current version of ServicePack.",
  ).nullish(),
  "servicePackStatus": z.string().describe(
    "Gets or sets ServicePack of the product.",
  ).nullish(),
  "esuStatus": z.string().describe(
    "Gets or sets the Extended Security Update ESU status.",
  ).nullish(),
  "supportStatus": z.string().describe(
    "Gets or sets the support status of the product.",
  ).nullish(),
  "eta": z.number().int().describe("Gets or sets the ETA.").nullish(),
  "currentEsuYear": z.string().describe(
    "Gets or sets the current ESU support year.",
  ).nullish(),
  "mainstreamEndDate": z.string().describe(
    "Gets or sets the main stream end date of the product.",
  ).nullish(),
  "extendedSupportEndDate": z.string().describe(
    "Gets or sets the extended support end date of the product.",
  ).nullish(),
  "extendedSecurityUpdateYear1EndDate": z.string().describe(
    "Gets or sets the extended security update year 1 end date of the product.",
  ).nullish(),
  "extendedSecurityUpdateYear2EndDate": z.string().describe(
    "Gets or sets the extended security update year 2 end date of the product.",
  ).nullish(),
  "extendedSecurityUpdateYear3EndDate": z.string().describe(
    "Gets or sets the extended security update year 3 end date of the product.",
  ).nullish(),
});

const AssessedNetworkAdapter = z.looseObject({
  "suitability": z.string().describe("Gets the suitability.").nullish(),
  "suitabilityDetail": z.string().describe("Gets the suitability detail.")
    .nullish(),
  "suitabilityExplanation": z.string().describe(
    "Gets the suitability explanation.",
  ).nullish(),
  "monthlyBandwidthCosts": z.number().describe(
    "Gets the monthly bandwidth costs.",
  ).nullish(),
  "netGigabytesTransmittedPerMonth": z.number().describe(
    "Gets the net gigabytes transmitted per month.",
  ).nullish(),
  "displayName": z.string().describe("Gets the display name.").nullish(),
  "macAddress": z.string().describe("Gets the mac address.").nullish(),
  "ipAddresses": z.array(z.string()).describe("Gets the ip addresses.")
    .nullish(),
  "megabytesPerSecondReceived": z.number().describe(
    "Gets the megabytes per second received.",
  ).nullish(),
  "megabytesPerSecondTransmitted": z.number().describe(
    "Gets the megabytes per second transmitted.",
  ).nullish(),
});

const AssessedMachineProperties = z.looseObject({
  "errors": z.array(ErrorSchema).describe("List of errors for this machine.")
    .nullish(),
  "disks": z.record(z.string(), AssessedDisk.nullable()).describe(
    "Dictionary of disks attached to the machine. Key is ID of disk. Value is a disk object.",
  ).nullish(),
  "monthlyUltraStorageCost": z.number().describe("Monthly ultra storage cost.")
    .nullish(),
  "hostProcessor": ProcessorInfo.describe(
    "Gets or sets the processor details of the host.",
  ).nullish(),
  "costComponents": z.array(CostComponent).describe(
    "Gets or sets the collection of cost components.",
  ).nullish(),
  "productSupportStatus": ProductSupportStatus.describe(
    "Gets the product support status related details.",
  ).nullish(),
  "monthlyBandwidthCost": z.number().describe("Monthly networking cost.")
    .nullish(),
  "monthlyStorageCost": z.number().describe("Monthly storage cost.").nullish(),
  "monthlyPremiumStorageCost": z.number().describe(
    "Monthly premium storage cost.",
  ).nullish(),
  "monthlyStandardSsdStorageCost": z.number().describe(
    "Monthly standard SSD storage cost.",
  ).nullish(),
  "networkAdapters": z.record(z.string(), AssessedNetworkAdapter.nullable())
    .describe(
      "List of Network Adapters that were assessed as part of this machine's\nassessment.",
    ).nullish(),
  "recommendedSize": z.string().describe(
    "Recommended Azure Size for the machine.",
  ).nullish(),
  "numberOfCoresForRecommendedSize": z.number().int().describe(
    "Number of cores for recommended size. Read Only.",
  ).nullish(),
  "megabytesOfMemoryForRecommendedSize": z.number().describe(
    "Megabytes of memory for recommended size. Read Only.",
  ).nullish(),
  "monthlyComputeCostForRecommendedSize": z.number().describe(
    "Monthly Compute cost calculated for Recommended size, for a 31-day month.",
  ).nullish(),
  "suitabilityExplanation": z.string().describe(
    "Gets the explanation if machine is not suitable for cloud.",
  ).nullish(),
  "suitabilityDetail": z.string().describe(
    "Gets the details if machine is not suitable for cloud.",
  ).nullish(),
  "type": z.string().describe("Assessed machine type.").nullish(),
  "bootType": z.string().describe(
    "Boot type of machine discovered in private data center.",
  ).nullish(),
  "operatingSystemType": z.string().describe(
    "Operating system as reported by datacenter management solution.",
  ).nullish(),
  "operatingSystemName": z.string().describe(
    "Operating system as reported by datacenter management solution.",
  ).nullish(),
  "operatingSystemVersion": z.string().describe(
    "Operating system version as reported by datacenter management solution.",
  ).nullish(),
  "operatingSystemArchitecture": z.string().describe(
    "Operating system architecture as reported by datacenter management solution.",
  ).nullish(),
  "createdTimestamp": z.string().describe("When was machine first created.")
    .nullish(),
  "updatedTimestamp": z.string().describe("When was machine last updated.")
    .nullish(),
  "displayName": z.string().describe("Display Name of the Machine.").nullish(),
  "description": z.string().describe("Description for the machine.").nullish(),
  "datacenterMachineArmId": z.string().describe("Data center machine ARM id.")
    .nullish(),
  "datacenterManagementServerArmId": z.string().describe(
    "Data center management server ARM id.",
  ).nullish(),
  "datacenterManagementServerName": z.string().describe(
    "Data center management server name.",
  ).nullish(),
  "megabytesOfMemory": z.number().describe(
    "Megabytes of memory found allocated for the machine in private data center.",
  ).nullish(),
  "numberOfCores": z.number().int().describe(
    "Number of CPU cores found on the machine.",
  ).nullish(),
  "confidenceRatingInPercentage": z.number().describe(
    "Confidence Rating in Percentage.",
  ).nullish(),
  "percentageCoresUtilization": z.number().describe(
    "Percentile of Percentage of Cores Utilized noted during time period T.\n        \n   Here N and T are settings on Assessment.",
  ).nullish(),
  "percentageMemoryUtilization": z.number().describe(
    "Percentile of Percentage of Memory Utilized noted during time period T.\n       \n    Here N and T are settings on Assessment.",
  ).nullish(),
  "suitability": z.string().describe(
    "Gets a value indicating whether machine is suitable for the cloud platform\nselected.",
  ).nullish(),
});

const AssessedMachine = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AssessedMachineProperties.describe(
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
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "groupName": z.string().describe("Path parameter groupName.").optional(),
  "assessmentName": z.string().describe("Path parameter assessmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the assessment-project-group-assessment-assessed-machine (path parameter assessedMachineName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/groups/assessments/assessedMachines. Registered at `@swamp/azure/migrate/assessment-project-group-assessment-assessed-machine`. */
export const model = {
  type:
    "@swamp/azure/migrate/assessment-project-group-assessment-assessed-machine",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, projectName, groupName, assessmentName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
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
        "Microsoft.Migrate/assessmentProjects/groups/assessments/assessedMachines as last read from Azure",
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
        "A assessment-project-group-assessment-assessed-machine found by list, named from its ARM ID",
      schema: AssessedMachine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a AssessedMachine",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-group-assessment-assessed-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List assessment-project-group-assessment-assessed-machine resources; each is stored as an item named from its ARM ID. Operations: listByAssessment.",
      arguments: z.object({
        listOperation: z.enum(["listByAssessment"]).default("listByAssessment")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("Filter query.").optional(),
        "pageSize": z.number().int().describe(
          "Optional parameter for page size.",
        ).optional(),
        "continuationToken": z.string().describe(
          "Optional parameter for continuation token.",
        ).optional(),
        "totalRecordCount": z.number().int().describe("Total record count.")
          .optional(),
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
