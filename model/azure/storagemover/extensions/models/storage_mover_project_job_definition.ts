// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/storagemover/storage-mover-project-job-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageMover/storageMovers/projects/jobDefinitions.
 *
 * The Job Definition resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/projects/{projectName}/jobDefinitions/{jobDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/projects/{projectName}/jobDefinitions/{jobDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/projects/{projectName}/jobDefinitions/{jobDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/projects/{projectName}/jobDefinitions/{jobDefinitionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/projects/{projectName}/jobDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "startJob": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/projects/{projectName}/jobDefinitions/{jobDefinitionName}/startJob",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "stopJob": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/projects/{projectName}/jobDefinitions/{jobDefinitionName}/stopJob",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "reconcileJob": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/projects/{projectName}/jobDefinitions/{jobDefinitionName}/reconcileJob",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageMover",
    "resourceType": "storageMovers/projects/jobDefinitions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/projects/{projectName}/jobDefinitions/{jobDefinitionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storageMoverName": "storageMoverName",
      "projectName": "projectName",
      "jobDefinitionName": "name",
    },
    "knownApiVersions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-07-01",
        null,
      ],
      [
        "properties",
        "2023-03-01",
        null,
      ],
      [
        "properties.description",
        "2023-03-01",
        null,
      ],
      [
        "properties.jobType",
        "2025-07-01",
        null,
      ],
      [
        "properties.copyMode",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceName",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceSubpath",
        "2023-03-01",
        null,
      ],
      [
        "properties.targetName",
        "2023-03-01",
        null,
      ],
      [
        "properties.targetSubpath",
        "2023-03-01",
        null,
      ],
      [
        "properties.agentName",
        "2023-03-01",
        null,
      ],
      [
        "properties.sourceTargetMap",
        "2025-07-01",
        null,
      ],
      [
        "properties.connections",
        "2025-08-01",
        null,
      ],
      [
        "properties.schedule",
        "2025-12-01",
        null,
      ],
      [
        "properties.schedule.frequency",
        "2024-07-01",
        null,
      ],
      [
        "properties.schedule.isActive",
        "2024-07-01",
        null,
      ],
      [
        "properties.schedule.executionTime",
        "2024-07-01",
        null,
      ],
      [
        "properties.schedule.executionTime.hour",
        "2024-07-01",
        null,
      ],
      [
        "properties.schedule.executionTime.minute",
        "2024-07-01",
        null,
      ],
      [
        "properties.schedule.startDate",
        "2024-07-01",
        null,
      ],
      [
        "properties.schedule.daysOfWeek",
        "2024-07-01",
        null,
      ],
      [
        "properties.schedule.daysOfMonth",
        "2024-07-01",
        null,
      ],
      [
        "properties.schedule.cronExpression",
        "2024-07-01",
        null,
      ],
      [
        "properties.schedule.endDate",
        "2024-07-01",
        null,
      ],
      [
        "properties.schedule.repeatInterval",
        "2026-05-01",
        null,
      ],
      [
        "properties.dataIntegrityValidation",
        "2025-08-01",
        null,
      ],
      [
        "properties.preservePermissions",
        "2025-12-01",
        null,
      ],
      [
        "properties.isCrossTenantJob",
        "2026-05-01",
        null,
      ],
      [
        "properties.crossTenantEndpointTenantId",
        "2026-05-01",
        null,
      ],
      [
        "properties.crossTenantEndpointResourceId",
        "2026-05-01",
        null,
      ],
      [
        "properties.syncMode",
        "2026-05-01",
        null,
      ],
      [
        "properties.moverSyncedUntil",
        "2026-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SchedulerTimeInput = z.object({
  "hour": z.number().int().describe(
    "The hour element of the time. Allowed values range from 0 (start of the selected day) to 24 (end of the selected day). Hour value 24 cannot be combined with any other minute value but 0.",
  ).nullish(),
  "minute": z.union([z.number().int(), z.literal(0), z.literal(30)]).describe(
    "The minute element of the time. Allowed values are 0 and 30. If not specified, its value defaults to 0.",
  ).nullish(),
});

const ScheduleInfoInput = z.object({
  "frequency": z.string().describe(
    "Type of schedule — Monthly, Weekly, or Daily Known values: Monthly, Weekly, Daily, Onetime, None, Hourly.",
  ).nullish(),
  "isActive": z.boolean().describe("Whether the schedule is currently active")
    .nullish(),
  "executionTime": SchedulerTimeInput.describe(
    "Time of day to execute (hours and minutes)",
  ).nullish(),
  "startDate": z.string().describe("Specific one-time execution date and time")
    .nullish(),
  "daysOfWeek": z.array(z.string()).describe(
    "Days of the week for weekly schedules",
  ).nullish(),
  "daysOfMonth": z.array(z.number().int()).describe(
    "Days of the month for monthly schedules",
  ).nullish(),
  "cronExpression": z.string().describe(
    "Optional CRON expression for advanced scheduling",
  ).nullish(),
  "endDate": z.string().describe("End time of the schedule (in UTC)").nullish(),
  "repeatInterval": z.string().describe(
    "Repeat interval used for sub-daily schedules.",
  ).nullish(),
});

const JobDefinitionPropertiesInput = z.object({
  "description": z.string().describe(
    "A description for the Job Definition. OnPremToCloud is for migrating data from on-premises to cloud. CloudToCloud is for migrating data between cloud to cloud.",
  ).nullish(),
  "jobType": z.string().describe(
    "The type of the Job. Known values: OnPremToCloud, CloudToCloud, OnPremToCloudAgentLess.",
  ).nullish(),
  "copyMode": z.string().describe(
    "Strategy to use for copy. Known values: Additive, Mirror.",
  ),
  "sourceName": z.string().describe(
    "The name of the source Endpoint. Set at create; cannot change.",
  ),
  "sourceSubpath": z.string().describe(
    "The subpath to use when reading from the source Endpoint. Set at create; cannot change.",
  ).nullish(),
  "targetName": z.string().describe(
    "The name of the target Endpoint. Set at create; cannot change.",
  ),
  "targetSubpath": z.string().describe(
    "The subpath to use when writing to the target Endpoint. Set at create; cannot change.",
  ).nullish(),
  "agentName": z.string().describe(
    "Name of the Agent to assign for new Job Runs of this Job Definition.",
  ).nullish(),
  "sourceTargetMap": z.object({}).describe(
    "The list of cloud endpoints to migrate.",
  ).nullish(),
  "connections": z.array(z.string()).describe(
    "List of connections associated to this job",
  ).nullish(),
  "schedule": ScheduleInfoInput.describe(
    "Schedule information for the Job Definition.",
  ).nullish(),
  "dataIntegrityValidation": z.string().describe(
    "The checksum validation mode for the job definition. Known values: SaveVerifyFileMD5, SaveFileMD5, None.",
  ).nullish(),
  "preservePermissions": z.boolean().describe(
    "Boolean to preserve permissions or not.",
  ).nullish(),
  "isCrossTenantJob": z.boolean().describe(
    "Indicates that this Job Definition is a cross-tenant job where the\ncounterpart endpoint resides in a different Azure AD tenant. When true,\n`crossTenantEndpointTenantId` and `crossTenantEndpointResourceId` must be\nprovided. Defaults to false. Cannot be modified after the Job Definition is\ncreated. Set at create; cannot change.",
  ).nullish(),
  "crossTenantEndpointTenantId": z.string().describe(
    "The Azure AD tenant ID of the cross-tenant source endpoint. Required when\n`isCrossTenantJob` is true. Cannot be modified after the Job Definition is\ncreated. Set at create; cannot change.",
  ).nullish(),
  "crossTenantEndpointResourceId": z.string().describe(
    "Full ARM resource ID of the cross-tenant (foreign) endpoint. On the\nsource-tenant copy this is the TARGET endpoint; on the\ntarget-tenant copy this is the SOURCE endpoint. Set at create; cannot change.",
  ).nullish(),
  "syncMode": z.string().describe(
    "The synchronization mode for the Job Definition.",
  ).nullish(),
  "moverSyncedUntil": z.string().describe(
    "The last time the mover was synchronized.",
  ).nullish(),
});

const SchedulerTimeCreate: z.ZodType = z.object({
  "hour": z.number().int().nullish(),
  "minute": z.union([z.number().int(), z.literal(0), z.literal(30)]).nullish(),
});

const ScheduleInfoCreate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "isActive": z.boolean().nullish(),
  "executionTime": SchedulerTimeCreate.nullish(),
  "startDate": z.string().nullish(),
  "daysOfWeek": z.array(z.string()).nullish(),
  "daysOfMonth": z.array(z.number().int()).nullish(),
  "cronExpression": z.string().nullish(),
  "endDate": z.string().nullish(),
  "repeatInterval": z.string().nullish(),
});

const JobDefinitionPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "jobType": z.string().nullish(),
  "copyMode": z.string().nullish(),
  "sourceName": z.string().nullish(),
  "sourceSubpath": z.string().nullish(),
  "targetName": z.string().nullish(),
  "targetSubpath": z.string().nullish(),
  "agentName": z.string().nullish(),
  "sourceTargetMap": z.object({}).nullish(),
  "connections": z.array(z.string()).nullish(),
  "schedule": ScheduleInfoCreate.nullish(),
  "dataIntegrityValidation": z.string().nullish(),
  "preservePermissions": z.boolean().nullish(),
  "isCrossTenantJob": z.boolean().nullish(),
  "crossTenantEndpointTenantId": z.string().nullish(),
  "crossTenantEndpointResourceId": z.string().nullish(),
  "syncMode": z.string().nullish(),
  "moverSyncedUntil": z.string().nullish(),
});

const SchedulerTimeUpdate: z.ZodType = z.object({
  "hour": z.number().int().nullish(),
  "minute": z.union([z.number().int(), z.literal(0), z.literal(30)]).nullish(),
});

const ScheduleInfoUpdate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "isActive": z.boolean().nullish(),
  "executionTime": SchedulerTimeUpdate.nullish(),
  "startDate": z.string().nullish(),
  "daysOfWeek": z.array(z.string()).nullish(),
  "daysOfMonth": z.array(z.number().int()).nullish(),
  "cronExpression": z.string().nullish(),
  "endDate": z.string().nullish(),
  "repeatInterval": z.string().nullish(),
});

const JobDefinitionUpdatePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "copyMode": z.string().nullish(),
  "agentName": z.string().nullish(),
  "connections": z.array(z.string()).nullish(),
  "dataIntegrityValidation": z.string().nullish(),
  "schedule": ScheduleInfoUpdate.nullish(),
  "syncMode": z.string().nullish(),
  "moverSyncedUntil": z.string().nullish(),
});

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

const SourceEndpointProperties = z.looseObject({
  "name": z.string().describe(
    "The name of the cloud source endpoint to migrate.",
  ).nullish(),
  "sourceEndpointResourceId": z.string().describe(
    "The fully qualified ARM resource ID of the cloud source endpoint to migrate.",
  ).nullish(),
  "awsS3BucketId": z.string().describe(
    "The fully qualified ARM resource ID of the AWS S3 bucket to migrate.",
  ).nullish(),
});

const SourceEndpoint = z.looseObject({
  "properties": SourceEndpointProperties.describe(
    "The properties of the cloud source endpoint to migrate.",
  ).nullish(),
});

const TargetEndpointProperties = z.looseObject({
  "name": z.string().describe(
    "The name of the cloud target endpoint to migrate.",
  ).nullish(),
  "targetEndpointResourceId": z.string().describe(
    "The fully qualified ARM resource ID of the cloud target endpoint to migrate.",
  ).nullish(),
  "azureStorageAccountResourceId": z.string().describe(
    "The fully qualified ARM resource ID of the Azure Storage account.",
  ).nullish(),
  "azureStorageBlobContainerName": z.string().describe(
    "The name of the Azure Storage blob container.",
  ).nullish(),
});

const TargetEndpoint = z.looseObject({
  "properties": TargetEndpointProperties.describe(
    "The properties of the cloud target endpoint to migrate.",
  ).nullish(),
});

const SourceTargetMap = z.looseObject({
  "sourceEndpoint": SourceEndpoint.nullish(),
  "targetEndpoint": TargetEndpoint.nullish(),
});

const SchedulerTime = z.looseObject({
  "hour": z.number().int().describe(
    "The hour element of the time. Allowed values range from 0 (start of the selected day) to 24 (end of the selected day). Hour value 24 cannot be combined with any other minute value but 0.",
  ).nullish(),
  "minute": z.union([z.number().int(), z.literal(0), z.literal(30)]).describe(
    "The minute element of the time. Allowed values are 0 and 30. If not specified, its value defaults to 0.",
  ).nullish(),
});

const ScheduleInfo = z.looseObject({
  "frequency": z.string().describe(
    "Type of schedule — Monthly, Weekly, or Daily",
  ).nullish(),
  "isActive": z.boolean().describe("Whether the schedule is currently active")
    .nullish(),
  "executionTime": SchedulerTime.describe(
    "Time of day to execute (hours and minutes)",
  ).nullish(),
  "startDate": z.string().describe("Specific one-time execution date and time")
    .nullish(),
  "daysOfWeek": z.array(z.string()).describe(
    "Days of the week for weekly schedules",
  ).nullish(),
  "daysOfMonth": z.array(z.number().int()).describe(
    "Days of the month for monthly schedules",
  ).nullish(),
  "cronExpression": z.string().describe(
    "Optional CRON expression for advanced scheduling",
  ).nullish(),
  "endDate": z.string().describe("End time of the schedule (in UTC)").nullish(),
  "repeatInterval": z.string().describe(
    "Repeat interval used for sub-daily schedules.",
  ).nullish(),
});

const JobDefinitionProperties = z.looseObject({
  "description": z.string().describe(
    "A description for the Job Definition. OnPremToCloud is for migrating data from on-premises to cloud. CloudToCloud is for migrating data between cloud to cloud.",
  ).nullish(),
  "jobType": z.string().describe("The type of the Job.").nullish(),
  "copyMode": z.string().describe("Strategy to use for copy.").nullish(),
  "sourceName": z.string().describe("The name of the source Endpoint.")
    .nullish(),
  "sourceResourceId": z.string().describe(
    "Fully qualified resource ID of the source Endpoint.",
  ).nullish(),
  "sourceSubpath": z.string().describe(
    "The subpath to use when reading from the source Endpoint.",
  ).nullish(),
  "targetName": z.string().describe("The name of the target Endpoint.")
    .nullish(),
  "targetResourceId": z.string().describe(
    "Fully qualified resource ID of the target Endpoint.",
  ).nullish(),
  "targetSubpath": z.string().describe(
    "The subpath to use when writing to the target Endpoint.",
  ).nullish(),
  "latestJobRunName": z.string().describe(
    "The name of the Job Run in a non-terminal state, if exists.",
  ).nullish(),
  "latestJobRunResourceId": z.string().describe(
    "The fully qualified resource ID of the Job Run in a non-terminal state, if exists.",
  ).nullish(),
  "latestJobRunStatus": z.string().describe(
    "The current status of the Job Run in a non-terminal state, if exists.",
  ).nullish(),
  "agentName": z.string().describe(
    "Name of the Agent to assign for new Job Runs of this Job Definition.",
  ).nullish(),
  "agentResourceId": z.string().describe(
    "Fully qualified resource id of the Agent to assign for new Job Runs of this Job Definition.",
  ).nullish(),
  "sourceTargetMap": z.looseObject({
    "value": z.array(SourceTargetMap).nullish(),
  }).describe("The list of cloud endpoints to migrate.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of this resource.",
  ).nullish(),
  "connections": z.array(z.string()).describe(
    "List of connections associated to this job",
  ).nullish(),
  "schedule": ScheduleInfo.describe(
    "Schedule information for the Job Definition.",
  ).nullish(),
  "dataIntegrityValidation": z.string().describe(
    "The checksum validation mode for the job definition.",
  ).nullish(),
  "preservePermissions": z.boolean().describe(
    "Boolean to preserve permissions or not.",
  ).nullish(),
  "isCrossTenantJob": z.boolean().describe(
    "Indicates that this Job Definition is a cross-tenant job where the\ncounterpart endpoint resides in a different Azure AD tenant. When true,\n`crossTenantEndpointTenantId` and `crossTenantEndpointResourceId` must be\nprovided. Defaults to false. Cannot be modified after the Job Definition is\ncreated.",
  ).nullish(),
  "crossTenantEndpointTenantId": z.string().describe(
    "The Azure AD tenant ID of the cross-tenant source endpoint. Required when\n`isCrossTenantJob` is true. Cannot be modified after the Job Definition is\ncreated.",
  ).nullish(),
  "crossTenantEndpointResourceId": z.string().describe(
    "Full ARM resource ID of the cross-tenant (foreign) endpoint. On the\nsource-tenant copy this is the TARGET endpoint; on the\ntarget-tenant copy this is the SOURCE endpoint.",
  ).nullish(),
  "syncMode": z.string().describe(
    "The synchronization mode for the Job Definition.",
  ).nullish(),
  "moverSyncedUntil": z.string().describe(
    "The last time the mover was synchronized.",
  ).nullish(),
});

const JobDefinition = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Job Definition resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": JobDefinitionProperties.describe("Job definition properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": JobDefinitionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": JobDefinitionUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "storageMoverName": z.string().describe("Path parameter storageMoverName.")
    .optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the storage-mover-project-job-definition (path parameter jobDefinitionName).",
  ).optional(),
  "properties": z.object({
    "description": z.string().describe(
      "A description for the Job Definition. OnPremToCloud is for migrating data from on-premises to cloud. CloudToCloud is for migrating data between cloud to cloud.",
    ).nullish(),
    "jobType": z.string().describe(
      "The type of the Job. Known values: OnPremToCloud, CloudToCloud, OnPremToCloudAgentLess.",
    ).nullish(),
    "copyMode": z.string().describe(
      "Strategy to use for copy. Known values: Additive, Mirror.",
    ).nullish(),
    "sourceName": z.string().describe(
      "The name of the source Endpoint. Set at create; cannot change.",
    ).nullish(),
    "sourceSubpath": z.string().describe(
      "The subpath to use when reading from the source Endpoint. Set at create; cannot change.",
    ).nullish(),
    "targetName": z.string().describe(
      "The name of the target Endpoint. Set at create; cannot change.",
    ).nullish(),
    "targetSubpath": z.string().describe(
      "The subpath to use when writing to the target Endpoint. Set at create; cannot change.",
    ).nullish(),
    "agentName": z.string().describe(
      "Name of the Agent to assign for new Job Runs of this Job Definition.",
    ).nullish(),
    "sourceTargetMap": z.object({}).describe(
      "The list of cloud endpoints to migrate.",
    ).nullish(),
    "connections": z.array(z.string()).describe(
      "List of connections associated to this job",
    ).nullish(),
    "schedule": ScheduleInfoInput.describe(
      "Schedule information for the Job Definition.",
    ).nullish(),
    "dataIntegrityValidation": z.string().describe(
      "The checksum validation mode for the job definition. Known values: SaveVerifyFileMD5, SaveFileMD5, None.",
    ).nullish(),
    "preservePermissions": z.boolean().describe(
      "Boolean to preserve permissions or not.",
    ).nullish(),
    "isCrossTenantJob": z.boolean().describe(
      "Indicates that this Job Definition is a cross-tenant job where the\ncounterpart endpoint resides in a different Azure AD tenant. When true,\n`crossTenantEndpointTenantId` and `crossTenantEndpointResourceId` must be\nprovided. Defaults to false. Cannot be modified after the Job Definition is\ncreated. Set at create; cannot change.",
    ).nullish(),
    "crossTenantEndpointTenantId": z.string().describe(
      "The Azure AD tenant ID of the cross-tenant source endpoint. Required when\n`isCrossTenantJob` is true. Cannot be modified after the Job Definition is\ncreated. Set at create; cannot change.",
    ).nullish(),
    "crossTenantEndpointResourceId": z.string().describe(
      "Full ARM resource ID of the cross-tenant (foreign) endpoint. On the\nsource-tenant copy this is the TARGET endpoint; on the\ntarget-tenant copy this is the SOURCE endpoint. Set at create; cannot change.",
    ).nullish(),
    "syncMode": z.string().describe(
      "The synchronization mode for the Job Definition.",
    ).nullish(),
    "moverSyncedUntil": z.string().describe(
      "The last time the mover was synchronized.",
    ).nullish(),
  }).describe("Job definition properties.").nullish(),
});

/** Swamp extension model for Microsoft.StorageMover/storageMovers/projects/jobDefinitions. Registered at `@swamp/azure/storagemover/storage-mover-project-job-definition`. */
export const model = {
  type: "@swamp/azure/storagemover/storage-mover-project-job-definition",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.StorageMover/storageMovers/projects/jobDefinitions as last read from Azure",
      schema: JobDefinition,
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
        "A storage-mover-project-job-definition found by list, named from its ARM ID",
      schema: JobDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-mover-project-job-definition, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description: "Gets a Job Definition resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-mover-project-job-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates properties for a Job Definition resource. Properties not specified in the request body will be unchanged.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Job Definition resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-mover-project-job-definition resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "startJob": {
      description:
        "Creates a new Job Run resource for the specified Job Definition and passes it to the Agent for execution.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["startJob"], "startJob", args, true),
    },
    "stopJob": {
      description:
        "Requests the Agent of any active instance of this Job Definition to stop.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stopJob"], "stopJob", args, true),
    },
    "reconcileJob": {
      description: "Post action to reconcile the running job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["reconcileJob"],
          "reconcileJob",
          args,
          true,
        ),
    },
  },
};
