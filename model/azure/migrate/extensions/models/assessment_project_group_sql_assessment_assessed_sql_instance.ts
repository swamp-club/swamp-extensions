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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-group-sql-assessment-assessed-sql-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/groups/sqlAssessments/assessedSqlInstances.
 *
 * Get a AssessedSqlInstanceV2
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/sqlAssessments/{assessmentName}/assessedSqlInstances/{assessedSqlInstanceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/sqlAssessments/{assessmentName}/assessedSqlInstances",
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
      "assessmentProjects/groups/sqlAssessments/assessedSqlInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/groups/{groupName}/sqlAssessments/{assessmentName}/assessedSqlInstances/{assessedSqlInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "groupName": "groupName",
      "assessmentName": "assessmentName",
      "assessedSqlInstanceName": "name",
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

const AzureSqlPaasSkuDTO = z.looseObject({
  "azureSqlServiceTier": z.string().describe("Gets the service tier.")
    .nullish(),
  "azureSqlComputeTier": z.string().describe("Gets the compute tier.")
    .nullish(),
  "azureSqlHardwareGeneration": z.string().describe(
    "Gets the hardware generation.",
  ).nullish(),
  "storageMaxSizeInMB": z.number().describe(
    "Gets the storage maximum size in megabytes.",
  ).nullish(),
  "predictedDataSizeInMB": z.number().describe(
    "Gets the predicted data size in megabytes in the Azure SQL, will impact the\nbilling cost.",
  ).nullish(),
  "predictedLogSizeInMB": z.number().describe(
    "Gets the predicted log size in megabytes in the Azure SQL, will impact the\nbilling cost.",
  ).nullish(),
  "cores": z.number().int().describe("Gets the number of cores.").nullish(),
  "azureSqlTargetType": z.string().describe("Gets the target type.").nullish(),
});

const AzureManagedDiskSkuDTO = z.looseObject({
  "diskType": z.string().describe(
    'Gets the Type ("tier") of disk - e.g. standard, premium, ultra.',
  ).nullish(),
  "diskSize": z.string().describe(
    "Gets the Size of the managed disk - e.g. P30, P40.",
  ).nullish(),
  "diskRedundancy": z.string().describe("Gets disk redundancy - e.g. LRS, ZRS.")
    .nullish(),
  "storageCost": z.number().describe("Gets the managed disk storage cost.")
    .nullish(),
  "recommendedSizeInGib": z.number().describe(
    "Gets the recommended in GB of the managed disk.",
  ).nullish(),
  "recommendedThroughputInMbps": z.number().describe(
    "Gets the recommended throughput in MBPS of the managed disk.",
  ).nullish(),
  "recommendedIops": z.number().describe(
    "Gets the recommended IOPS of the managed disk.",
  ).nullish(),
});

const AzureQuorumWitnessDTO = z.looseObject({
  "quorumWitnessType": z.string().describe("Gets quorum witness type.")
    .nullish(),
});

const SharedResourcesDTO = z.looseObject({
  "sharedDataDisks": z.array(AzureManagedDiskSkuDTO).describe(
    "Gets the list of shared data disks.",
  ).nullish(),
  "sharedLogDisks": z.array(AzureManagedDiskSkuDTO).describe(
    "Gets the list of shared log disks.",
  ).nullish(),
  "sharedTempDbDisks": z.array(AzureManagedDiskSkuDTO).describe(
    "Gets the list of shared Temporary database disks.",
  ).nullish(),
  "numberOfMounts": z.number().int().describe(
    "Gets number of mounts of shared disks.",
  ).nullish(),
  "quorumWitness": AzureQuorumWitnessDTO.describe("Gets quorum witness.")
    .nullish(),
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

const SqlRecommendationReasoningContext = z.looseObject({
  "contextKey": z.string().describe("Gets the reasoning context key.")
    .nullish(),
  "contextValue": z.string().describe("Gets the reasoning context value.")
    .nullish(),
});

const SqlRecommendationReasoning = z.looseObject({
  "reasoningId": z.string().describe("Gets the reasoning id.").nullish(),
  "reasoningString": z.string().describe("Gets the reasoning status.")
    .nullish(),
  "reasoningCategory": z.string().describe("Gets the reasoning category.")
    .nullish(),
  "contextParameters": z.array(SqlRecommendationReasoningContext).describe(
    "Gets the Sql recommended reasoning parameters.",
  ).nullish(),
});

const ImpactedAssessmentObject = z.looseObject({
  "objectName": z.string().describe("Gets the object name.").nullish(),
  "objectType": z.string().describe("Gets the object type.").nullish(),
});

const SqlAssessmentMigrationIssue = z.looseObject({
  "issueId": z.string().describe("Gets the issue id.").nullish(),
  "issueCategory": z.string().describe("Gets the issue category.").nullish(),
  "impactedObjects": z.array(ImpactedAssessmentObject).describe(
    "Gets the list of impacted objects.",
  ).nullish(),
});

const SqlAssessmentV2PaasSuitabilityData = z.looseObject({
  "azureSqlSku": AzureSqlPaasSkuDTO.describe("Gets the azure SQL PAAS SKU.")
    .nullish(),
  "replicaAzureSqlSku": z.array(AzureSqlPaasSkuDTO).describe(
    "Gets the replica azure SQL PAAS SKU.",
  ).nullish(),
  "sharedResources": SharedResourcesDTO.describe("Gets the shared resources.")
    .nullish(),
  "monthlyComputeCost": z.number().describe("Gets the monthly compute cost.")
    .nullish(),
  "monthlyStorageCost": z.number().describe("Gets the monthly storage cost.")
    .nullish(),
  "costComponents": z.array(CostComponent).describe(
    "Gets the collection of cost components.",
  ).nullish(),
  "securitySuitability": z.string().describe(
    "Gets the suitability for Microsoft cloud defender.",
  ).nullish(),
  "shouldProvisionReplicas": z.boolean().describe(
    "Gets a value indicating whether replicas should be provisioned.",
  ).nullish(),
  "skuReplicationMode": z.string().describe("Gets the replication mode.")
    .nullish(),
  "migrationGuidelines": z.array(SqlMigrationGuideline).describe(
    "Gets the list of migration guidelines applicable to this target.",
  ).nullish(),
  "recommendationReasonings": z.array(SqlRecommendationReasoning).describe(
    "Gets the list of SQL recommendation Reasoning.",
  ).nullish(),
  "migrationTargetPlatform": z.string().describe(
    "Gets the migration target platform.",
  ).nullish(),
  "suitability": z.string().describe("Gets the azure suitability.").nullish(),
  "migrationIssues": z.array(SqlAssessmentMigrationIssue).describe(
    "Gets the list of migrations issues.",
  ).nullish(),
});

const AzureVirtualMachineSkuDTO = z.looseObject({
  "azureVmFamily": z.string().describe(
    "Gets the Virtual Machine Family, for example : standardMSFamily.",
  ).nullish(),
  "cores": z.number().int().describe("Gets the Compute Size in vCores.")
    .nullish(),
  "azureSkuName": z.string().describe(
    "Gets the Virtual Machine SKU name,: E.g. : Standard_F16s.",
  ).nullish(),
  "availableCores": z.number().int().describe(
    "Gets the Available vCores. This can be less than the vCores in the Constrained\nvCPU VM Sizes.",
  ).nullish(),
  "maxNetworkInterfaces": z.number().int().describe(
    "Gets the Max network interfaces.",
  ).nullish(),
});

const AzureSqlIaasSkuDTO = z.looseObject({
  "virtualMachineSize": AzureVirtualMachineSkuDTO.describe(
    "Gets the The Azure Compute Virtual Machine.",
  ).nullish(),
  "dataDiskSizes": z.array(AzureManagedDiskSkuDTO).describe(
    "Gets the The list of data disk sizes.",
  ).nullish(),
  "logDiskSizes": z.array(AzureManagedDiskSkuDTO).describe(
    "Gets the The list of log disk sizes.",
  ).nullish(),
  "azureSqlTargetType": z.string().describe("Gets the target type.").nullish(),
});

const SqlAssessmentV2IaasSuitabilityData = z.looseObject({
  "azureSqlSku": AzureSqlIaasSkuDTO.describe("Gets the azure SQL IAAS SKU.")
    .nullish(),
  "replicaAzureSqlSku": z.array(AzureSqlIaasSkuDTO).describe(
    "Gets the replica azure SQL IAAS SKU.",
  ).nullish(),
  "sharedResources": SharedResourcesDTO.describe("Gets the shared resources.")
    .nullish(),
  "monthlyComputeCost": z.number().describe("Gets the monthly compute cost.")
    .nullish(),
  "monthlyStorageCost": z.number().describe("Gets the monthly storage cost.")
    .nullish(),
  "costComponents": z.array(CostComponent).describe(
    "Gets the collection of cost components.",
  ).nullish(),
  "securitySuitability": z.string().describe(
    "Gets the suitability for Microsoft cloud defender.",
  ).nullish(),
  "shouldProvisionReplicas": z.boolean().describe(
    "Gets a value indicating whether replicas should be provisioned.",
  ).nullish(),
  "skuReplicationMode": z.string().describe("Gets the replication mode.")
    .nullish(),
  "migrationGuidelines": z.array(SqlMigrationGuideline).describe(
    "Gets the list of migration guidelines applicable to this target.",
  ).nullish(),
  "recommendationReasonings": z.array(SqlRecommendationReasoning).describe(
    "Gets the list of SQL recommendation Reasoning.",
  ).nullish(),
  "migrationTargetPlatform": z.string().describe(
    "Gets the migration target platform.",
  ).nullish(),
  "suitability": z.string().describe("Gets the azure suitability.").nullish(),
  "migrationIssues": z.array(SqlAssessmentMigrationIssue).describe(
    "Gets the list of migrations issues.",
  ).nullish(),
});

const AssessedSqlInstanceStorageDetails = z.looseObject({
  "storageType": z.string().describe("Gets the storage type.").nullish(),
  "diskSizeInMB": z.number().describe("Gets the disk size in mb.").nullish(),
  "megabytesPerSecondOfRead": z.number().describe(
    "Gets the megabytes per second of read.",
  ).nullish(),
  "megabytesPerSecondOfWrite": z.number().describe(
    "Gets the megabytes per second of read.",
  ).nullish(),
  "numberOfReadOperationsPerSecond": z.number().describe(
    "Gets the number of read operations per second.",
  ).nullish(),
  "numberOfWriteOperationsPerSecond": z.number().describe(
    "Gets the number of write operations per second.",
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

const SqlFCIMetadata = z.looseObject({
  "state": z.string().describe("Gets the Sql fci meta data state.").nullish(),
  "isMultiSubnet": z.boolean().describe("Gets whether fci is multi subnet.")
    .nullish(),
  "fciSharedDiskCount": z.number().int().describe(
    "Gets the fci shared disk count.",
  ).nullish(),
});

const SqlAvailabilityReplicaSummary = z.looseObject({
  "numberOfSynchronousReadReplicas": z.number().int().describe(
    "Gets the number Of synchronous read replicas.",
  ).nullish(),
  "numberOfSynchronousNonReadReplicas": z.number().int().describe(
    "Gets the number Of synchronous non read replicas.",
  ).nullish(),
  "numberOfAsynchronousReadReplicas": z.number().int().describe(
    "Gets the number Of asynchronous read replicas.",
  ).nullish(),
  "numberOfAsynchronousNonReadReplicas": z.number().int().describe(
    "Gets the number Of asynchronous non read replicas.",
  ).nullish(),
  "numberOfPrimaryReplicas": z.number().int().describe(
    "Gets the number Of primary replicas.",
  ).nullish(),
});

const AssessedSqlInstanceDiskDetails = z.looseObject({
  "diskId": z.string().describe("Gets the disk id.").nullish(),
  "diskSizeInMB": z.number().describe("Gets the disk size in mb.").nullish(),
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

const AssessedSqlInstanceDatabaseSummary = z.looseObject({
  "numberOfUserDatabases": z.number().int().describe(
    "Gets the number of user databases.",
  ).nullish(),
  "totalDatabaseSizeInMB": z.number().describe(
    "Gets the total database size in MB.",
  ).nullish(),
  "largestDatabaseSizeInMB": z.number().describe(
    "Gets the largest database size in MB.",
  ).nullish(),
  "totalDiscoveredUserDatabases": z.number().int().describe(
    "Gets the total discovered user databases.",
  ).nullish(),
});

const AssessedSqlInstanceV2Properties = z.looseObject({
  "memoryInUseInMB": z.number().describe(
    "Gets or sets the memory used by SQL instance in megabytes.",
  ).nullish(),
  "hasScanOccurred": z.boolean().describe(
    "Gets or sets a value indicating whether SQL instance has been deep discovered.",
  ).nullish(),
  "recommendedAzureSqlTargetType": z.string().describe(
    "Gets or sets the recommended azure SQL target type.",
  ).nullish(),
  "recommendedSuitability": z.string().describe(
    "Gets or sets the recommended azure SQL suitability.",
  ).nullish(),
  "azureSqlMISuitabilityDetails": SqlAssessmentV2PaasSuitabilityData.describe(
    "SQL instance azure SQL MI suitability details.",
  ).nullish(),
  "azureSqlDBSuitabilityDetails": SqlAssessmentV2PaasSuitabilityData.describe(
    "SQL instance azure SQL DB suitability details.",
  ).nullish(),
  "azureSqlVMSuitabilityDetails": SqlAssessmentV2IaasSuitabilityData.describe(
    "SQL instance azure SQL VM suitability details.",
  ).nullish(),
  "storageTypeBasedDetails": z.array(AssessedSqlInstanceStorageDetails)
    .describe("Gets the storage details.").nullish(),
  "productSupportStatus": ProductSupportStatus.describe(
    "Gets the product support status related details.",
  ).nullish(),
  "fciMetadata": SqlFCIMetadata.describe(
    "Gets the FCI metadata if this instance represents an FCI instance.",
  ).nullish(),
  "availabilityReplicaSummary": SqlAvailabilityReplicaSummary.describe(
    "Gets the overview counts of availability replicas in the assessed instance, by\ncommit mode and read type.",
  ).nullish(),
  "isClustered": z.boolean().describe(
    "Gets a value indicating whether the SQL instance is clustered or not.",
  ).nullish(),
  "isHighAvailabilityEnabled": z.boolean().describe(
    "Gets a value indicating whether the high availability is enabled or not.",
  ).nullish(),
  "recommendedTargetReasonings": z.array(SqlRecommendationReasoning).describe(
    "Gets the list of recommended target reasoning.",
  ).nullish(),
  "machineArmId": z.string().describe("Machine arm id.").nullish(),
  "machineName": z.string().describe("Machine display name.").nullish(),
  "instanceName": z.string().describe("SQL instance name.").nullish(),
  "sqlInstanceSdsArmId": z.string().describe("SQL instance SDS arm id.")
    .nullish(),
  "sqlEdition": z.string().describe("SQL instance edition.").nullish(),
  "sqlVersion": z.string().describe("SQL instance version.").nullish(),
  "numberOfCoresAllocated": z.number().int().describe(
    "Number of CPU cores assigned to the SQL instance.",
  ).nullish(),
  "percentageCoresUtilization": z.number().describe(
    "The percentage of the total number of cores being utilized by the SQL instance.",
  ).nullish(),
  "logicalDisks": z.array(AssessedSqlInstanceDiskDetails).describe(
    "The logical disk details.",
  ).nullish(),
  "databaseSummary": AssessedSqlInstanceDatabaseSummary.describe(
    "The databases summary.",
  ).nullish(),
  "confidenceRatingInPercentage": z.number().describe(
    "Confidence Rating in Percentage.",
  ).nullish(),
  "sizingCriterion": z.string().describe("Assessment sizing criterion.")
    .nullish(),
  "createdTimestamp": z.string().describe(
    "When was assessed SQL instance first created.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "When was assessed SQL instance last updated.",
  ).nullish(),
});

const AssessedSqlInstanceV2 = z.looseObject({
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
  "properties": AssessedSqlInstanceV2Properties.describe(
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
    "Name of the assessment-project-group-sql-assessment-assessed-sql-instance (path parameter assessedSqlInstanceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/groups/sqlAssessments/assessedSqlInstances. Registered at `@swamp/azure/migrate/assessment-project-group-sql-assessment-assessed-sql-instance`. */
export const model = {
  type:
    "@swamp/azure/migrate/assessment-project-group-sql-assessment-assessed-sql-instance",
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
        "Microsoft.Migrate/assessmentProjects/groups/sqlAssessments/assessedSqlInstances as last read from Azure",
      schema: AssessedSqlInstanceV2,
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
        "A assessment-project-group-sql-assessment-assessed-sql-instance found by list, named from its ARM ID",
      schema: AssessedSqlInstanceV2,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a AssessedSqlInstanceV2",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-group-sql-assessment-assessed-sql-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List assessment-project-group-sql-assessment-assessed-sql-instance resources; each is stored as an item named from its ARM ID. Operations: listBySqlAssessmentV2.",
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
