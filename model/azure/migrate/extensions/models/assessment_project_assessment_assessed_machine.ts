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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-assessment-assessed-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/assessments/assessedMachines.
 *
 * Machine assessment V2 Assessed Machine resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/assessments/{assessmentName}/assessedMachines/{assessedMachineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/assessments/{assessmentName}/assessedMachines",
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
      "2024-03-03-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "assessmentProjects/assessments/assessedMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/assessments/{assessmentName}/assessedMachines/{assessedMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "assessmentName": "assessmentName",
      "assessedMachineName": "name",
    },
    "knownApiVersions": [
      "2024-03-03-preview",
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

const Linkages = z.looseObject({
  "workloadName": z.string().describe("The workload name").nullish(),
  "linkageType": z.string().describe("The linkage type.").nullish(),
  "kind": z.string().describe("The linkage kind.").nullish(),
  "armId": z.string().describe("The arm id.").nullish(),
});

const Configuration = z.looseObject({
  "azureTarget": z.string().describe("The azure target.").nullish(),
  "sizingCriterion": z.string().describe("The azure target.").nullish(),
});

const RecommendedFor = z.looseObject({
  "strategies": z.array(z.string()).describe("The list of strategy type.")
    .nullish(),
});

const MigrationSuitability = z.looseObject({
  "readiness": z.string().describe("The migration suitability.").nullish(),
});

const SecuritySuitability = z.looseObject({
  "readiness": z.string().describe("The security suitability.").nullish(),
});

const NameValuePair = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "value": z.number().describe("The value.").nullish(),
});

const CostDetailsCommon = z.looseObject({
  "savingOptions": z.string().describe("The savings options.").nullish(),
  "costDetail": z.array(NameValuePair).describe(
    "The sku cost details per azure offer type.",
  ).nullish(),
});

const NameValuePair2 = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "value": z.number().describe("The value.").nullish(),
});

const SavingsDetailsCommon = z.looseObject({
  "savingOptions": z.string().describe("The savings options.").nullish(),
  "savingsDetail": z.array(NameValuePair2).describe(
    "The sku cost details per azure offer type.",
  ).nullish(),
});

const MoreInformation = z.looseObject({
  "title": z.string().describe("The title of the information.").nullish(),
  "url": z.string().describe("The URL of the information.").nullish(),
});

const MigrationIssues = z.looseObject({
  "issueCode": z.string().describe("The issue id.").nullish(),
  "issueCategory": z.string().describe("The issue category.").nullish(),
  "issueDescription": z.string().describe("The issue description.").nullish(),
  "possibleCause": z.string().describe("The possible causes.").nullish(),
  "recommendedActions": z.array(z.string()).describe("The recommended action.")
    .nullish(),
  "moreInformation": z.array(MoreInformation).describe(
    "The more information list.",
  ).nullish(),
});

const SourceRecommendation = z.looseObject({
  "name": z.string().describe("The sku name.").nullish(),
  "migrationSuitability": MigrationSuitability.describe("The sku type.")
    .nullish(),
});

const NameValuePair3 = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "value": z.string().describe("The value.").nullish(),
});

const SkuDetails = z.looseObject({
  "skuType": z.string().describe("The sku type.").nullish(),
  "skuName": z.string().describe("The sku name.").nullish(),
  "capabilities": z.array(NameValuePair3).describe("The capabilities.")
    .nullish(),
  "totalCost": z.array(CostDetailsCommon).describe("The sku cost details.")
    .nullish(),
  "totalSavings": z.array(SavingsDetailsCommon).describe(
    "The sku savings details.",
  ).nullish(),
});

const Skus = z.looseObject({
  "kind": z.string().describe("The Sku kind.").nullish(),
  "resourceUri": z.string().describe("The resource uri.").nullish(),
  "displayName": z.string().describe("The sku name.").nullish(),
  "id": z.string().describe("The sku id.").nullish(),
  "type": z.string().describe("The sku type.").nullish(),
  "sources": z.array(SourceRecommendation).describe("The source name.")
    .nullish(),
  "details": SkuDetails.describe("The sku details.").nullish(),
});

const VmSecuritySuitability = z.looseObject({
  "vmSecurityType": z.string().describe(
    "Gets and sets the security type for this secure VM.",
  ).nullish(),
  "securitySuitability": z.string().describe(
    "Gets the suitability for this secure VM.",
  ).nullish(),
  "securitySuitabilityDetails": z.array(z.string()).describe(
    "Gets the security suitability details for this VM.",
  ).nullish(),
});

const MachineAssessmentRecommendation = z.looseObject({
  "configuration": Configuration.describe("The configuration data.").nullish(),
  "recommendedFor": RecommendedFor.describe("The recommended details.")
    .nullish(),
  "migrationPlatform": z.string().describe("The migration Platform.").nullish(),
  "confidenceScore": z.number().describe("The confidence score.").nullish(),
  "migrationSuitability": MigrationSuitability.describe(
    "The migration suitability.",
  ).nullish(),
  "securitySuitability": SecuritySuitability.describe(
    "The security suitability.",
  ).nullish(),
  "totalCost": z.array(CostDetailsCommon).describe("The total cost details.")
    .nullish(),
  "totalSavings": z.array(SavingsDetailsCommon).describe(
    "The total cost details.",
  ).nullish(),
  "migrationIssues": z.array(MigrationIssues).describe(
    "The migration issues list.",
  ).nullish(),
  "skus": z.array(Skus).describe("The Skus list.").nullish(),
  "vmSecuritySuitabilityResults": z.array(VmSecuritySuitability).describe(
    "VM Security Suitability Results.",
  ).nullish(),
  "recommendedVmSecurityType": z.string().describe(
    "Recommended security type for the VM.",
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

const AssessedDiskDataV3 = z.looseObject({
  "name": z.string().describe("The disk name.").nullish(),
  "displayName": z.string().describe("The disk display name.").nullish(),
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

const AssessedMachineNetworkAdaptersV3 = z.looseObject({
  "name": z.string().describe("The disk name.").nullish(),
  "netGigabytesTransmittedPerMonth": z.number().describe(
    "Gets the net gigabytes transmitted per month.",
  ).nullish(),
  "macAddress": z.string().describe("Gets the mac address.").nullish(),
  "ipAddresses": z.array(z.string()).describe("Gets the ip addresses.")
    .nullish(),
  "megabytesPerSecondRecieved": z.number().describe(
    "Gets the megabytes per second received.",
  ).nullish(),
  "megabytesPerSecondTransmitted": z.number().describe(
    "Gets the megabytes per second transmitted.",
  ).nullish(),
  "displayName": z.string().describe("Display Name of the Machine.").nullish(),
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
  "messageParameters": z.array(NameValuePair3).describe(
    "Gets the error message parameters.",
  ).nullish(),
  "updatedTimeStamp": z.string().describe(
    "Gets the time stamp when the error was updated.",
  ).nullish(),
  "impactedAssessmentType": z.string().describe(
    "Gets the type of assessment impacted by this error.",
  ).nullish(),
});

const AssessedMachineExtendedDetails = z.looseObject({
  "displayName": z.string().describe("Display Name of the Machine.").nullish(),
  "productSupportStatus": ProductSupportStatus.describe(
    "Gets the product support status related details.",
  ).nullish(),
  "disks": z.array(AssessedDiskDataV3).describe(
    "Dictionary of disks attached to the machine. Key is ID of disk. Value is a disk object.",
  ).nullish(),
  "hostProcessor": ProcessorInfo.describe(
    "Gets or sets the processor details of the host.",
  ).nullish(),
  "networkAdapters": z.array(AssessedMachineNetworkAdaptersV3).describe(
    "List of Network Adapters that were assessed as part of this machine's\nassessment.",
  ).nullish(),
  "assessedMachineType": z.string().describe("Assessed machine type.")
    .nullish(),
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
  "description": z.string().describe("Description for the machine.").nullish(),
  "megabytesOfMemory": z.number().describe(
    "Megabytes of memory found allocated for the machine in private data center.",
  ).nullish(),
  "numberOfCores": z.number().int().describe(
    "Number of CPU cores found on the machine.",
  ).nullish(),
  "percentageCoresUtilization": z.number().describe(
    "Percentile of Percentage of Cores Utilized noted during time period T.\n   Here N and T are settings on Assessment.",
  ).nullish(),
  "percentageMemoryUtilization": z.number().describe(
    "Percentile of Percentage of Memory Utilized noted during time period T.\n    Here N and T are settings on Assessment.",
  ).nullish(),
  "errors": z.array(ErrorSchema).describe("List of errors for this machine.")
    .nullish(),
});

const AssessedMachineV2Properties = z.looseObject({
  "workloadType": z.string().describe("The workload type").nullish(),
  "linkages": z.array(Linkages).describe("The linkages list.").nullish(),
  "recommendations": z.array(MachineAssessmentRecommendation).describe(
    "The recommendation list.",
  ).nullish(),
  "extendedDetails": AssessedMachineExtendedDetails.describe(
    "The assessed machine extended details.",
  ).nullish(),
  "createdTimestamp": z.string().describe("When was machine first created.")
    .nullish(),
  "updatedTimestamp": z.string().describe("When was machine last updated.")
    .nullish(),
});

const AssessedMachineV2 = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Machine assessment V2 Assessed Machine ARM name")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AssessedMachineV2Properties.describe(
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
  "assessmentName": z.string().describe("Path parameter assessmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the assessment-project-assessment-assessed-machine (path parameter assessedMachineName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/assessments/assessedMachines. Registered at `@swamp/azure/migrate/assessment-project-assessment-assessed-machine`. */
export const model = {
  type: "@swamp/azure/migrate/assessment-project-assessment-assessed-machine",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, projectName, assessmentName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
      description:
        "Added: subscriptionId, resourceGroupName, projectName, assessmentName, name",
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
        "Microsoft.Migrate/assessmentProjects/assessments/assessedMachines as last read from Azure",
      schema: AssessedMachineV2,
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
        "A assessment-project-assessment-assessed-machine found by list, named from its ARM ID",
      schema: AssessedMachineV2,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a AssessedMachineV2",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-assessment-assessed-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List assessment-project-assessment-assessed-machine resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
