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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-group-sql-assessment-assessed-sql-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/groups/sqlAssessments/assessedSqlMachines.
 *
 * Get a AssessedSqlMachine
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/sqlAssessments/{assessmentName}/assessedSqlMachines/{assessedSqlMachineName}",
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
    ],
  },
  "list:listBySqlAssessmentV2": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/sqlAssessments/{assessmentName}/assessedSqlMachines",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType":
      "assessmentProjects/groups/sqlAssessments/assessedSqlMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/sqlAssessments/{assessmentName}/assessedSqlMachines/{assessedSqlMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "groupName": "groupName",
      "assessmentName": "assessmentName",
      "assessedSqlMachineName": "name",
    },
    "knownApiVersions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-15",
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

const AssessedSqlInstanceSummary = z.looseObject({
  "instanceId": z.string().describe("Gets the instance id.").nullish(),
  "instanceName": z.string().describe("Gets the instance name.").nullish(),
  "sqlInstanceSdsArmId": z.string().describe("Gets the instance arm id.")
    .nullish(),
  "sqlInstanceEntityId": z.string().describe("Gets the instance entity id.")
    .nullish(),
  "sqlEdition": z.string().describe("Gets the Sql edition.").nullish(),
  "sqlVersion": z.string().describe("Gets the Sql version.").nullish(),
  "isClustered": z.boolean().describe("Gets whether Sql is clustered.")
    .nullish(),
  "isHighAvailabilityEnabled": z.boolean().describe(
    "Gets whether Sql is highly available.",
  ).nullish(),
  "sqlFciState": z.string().describe("Gets the Sql Fci state.").nullish(),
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

const AssessedDiskData = z.looseObject({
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
  "recommendedDiskSizeGigabytes": z.number().int().describe(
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

const SqlAssessedNetworkAdapter = z.looseObject({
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
  "name": z.string().describe("Gets the name.").nullish(),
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

const CostComponent = z.looseObject({
  "name": z.string().describe("Gets the name of the component.").nullish(),
  "value": z.number().describe("The value of the component.").nullish(),
  "description": z.string().describe(
    "The textual description of the component.",
  ).nullish(),
});

const MigrationGuidelineContext = z.looseObject({
  "contextKey": z.string().describe("Gets the reasoning context key.")
    .nullish(),
  "contextValue": z.string().describe("Gets the reasoning context value.")
    .nullish(),
});

const SqlMigrationGuideline = z.looseObject({
  "guidelineId": z.string().describe("Gets the guideline id.").nullish(),
  "migrationGuidelineCategory": z.string().describe(
    "Gets the migration guideline category.",
  ).nullish(),
  "migrationGuidelineContext": z.array(MigrationGuidelineContext).describe(
    "Gets the migration guideline context.",
  ).nullish(),
});

const AssessedSqlMachineProperties = z.looseObject({
  "biosGuid": z.string().describe("Gets or sets the BIOS GUID for the machine.")
    .nullish(),
  "fqdn": z.string().describe("Gets or sets the FQDN for the machine.")
    .nullish(),
  "sqlInstances": z.array(AssessedSqlInstanceSummary).describe(
    "Gets the list of SQL instances discovered on the machine.",
  ).nullish(),
  "suitabilityDetail": z.string().describe(
    "Gets or sets the detailed messages that were set on the machine during\nevaluation.",
  ).nullish(),
  "suitabilityExplanation": z.string().describe(
    "Gets or sets the explanation if machine is not suitable for cloud.",
  ).nullish(),
  "recommendedVmSize": z.string().describe(
    "Gets or sets the Recommended Azure Size for the machine.",
  ).nullish(),
  "recommendedVmFamily": z.string().describe(
    "Gets or sets the Recommended Azure VM Family for the machine.",
  ).nullish(),
  "productSupportStatus": ProductSupportStatus.describe(
    "Gets the product support status related details.",
  ).nullish(),
  "recommendedVmSizeNumberOfCores": z.number().int().describe(
    "Gets or sets the Number of cores for recommended size.",
  ).nullish(),
  "recommendedVmSizeMegabytesOfMemory": z.number().describe(
    "Gets or sets the Megabytes of memory for recommended size.",
  ).nullish(),
  "monthlyComputeCost": z.number().describe(
    "Gets or sets the monthly compute cost calculated for recommended size.",
  ).nullish(),
  "disks": z.record(z.string(), AssessedDiskData.nullable()).describe(
    "Gets the list of data disks that were assessed as part of this assessment.",
  ).nullish(),
  "networkAdapters": z.record(z.string(), SqlAssessedNetworkAdapter.nullable())
    .describe(
      "Gets the list of network adapters that were assessed as part of this assessment.",
    ).nullish(),
  "monthlyBandwidthCost": z.number().describe(
    "Gets or sets the monthly networking cost.",
  ).nullish(),
  "monthlyStorageCost": z.number().describe(
    "Gets or sets the monthly total storage cost.",
  ).nullish(),
  "costComponents": z.array(CostComponent).describe(
    "Gets the collection of cost components.",
  ).nullish(),
  "securitySuitability": z.string().describe(
    "Gets the suitability for Microsoft cloud defender.",
  ).nullish(),
  "migrationGuidelines": z.array(SqlMigrationGuideline).describe(
    "Gets the list of migration guidelines applicable.",
  ).nullish(),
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
  "type": z.string().describe("Assessed machine type.").nullish(),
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
  "sizingCriterion": z.string().describe("Assessment sizing criterion.")
    .nullish(),
});

const AssessedSqlMachine = z.looseObject({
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
  "properties": AssessedSqlMachineProperties.describe(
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
    "Name of the assessment-project-group-sql-assessment-assessed-sql-machine (path parameter assessedSqlMachineName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/groups/sqlAssessments/assessedSqlMachines. Registered at `@swamp/azure/migrate/assessment-project-group-sql-assessment-assessed-sql-machine`. */
export const model = {
  type:
    "@swamp/azure/migrate/assessment-project-group-sql-assessment-assessed-sql-machine",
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
        "Microsoft.Migrate/assessmentProjects/groups/sqlAssessments/assessedSqlMachines as last read from Azure",
      schema: AssessedSqlMachine,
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
        "A assessment-project-group-sql-assessment-assessed-sql-machine found by list, named from its ARM ID",
      schema: AssessedSqlMachine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a AssessedSqlMachine",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-group-sql-assessment-assessed-sql-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List assessment-project-group-sql-assessment-assessed-sql-machine resources; each is stored as an item named from its ARM ID. Operations: listBySqlAssessmentV2.",
      arguments: z.object({
        listOperation: z.enum(["listBySqlAssessmentV2"]).default(
          "listBySqlAssessmentV2",
        )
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
