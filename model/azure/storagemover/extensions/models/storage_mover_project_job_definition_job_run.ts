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

// Auto-generated extension model for @swamp/azure/storagemover/storage-mover-project-job-definition-job-run
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageMover/storageMovers/projects/jobDefinitions/jobRuns.
 *
 * The Job Run resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/projects/{projectName}/jobDefinitions/{jobDefinitionName}/jobRuns/{jobRunName}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/projects/{projectName}/jobDefinitions/{jobDefinitionName}/jobRuns",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageMover",
    "resourceType": "storageMovers/projects/jobDefinitions/jobRuns",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/projects/{projectName}/jobDefinitions/{jobDefinitionName}/jobRuns/{jobRunName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storageMoverName": "storageMoverName",
      "projectName": "projectName",
      "jobDefinitionName": "jobDefinitionName",
      "jobRunName": "name",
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

const JobRunError = z.looseObject({
  "code": z.string().describe("Error code of the given entry.").nullish(),
  "message": z.string().describe("Error message of the given entry.").nullish(),
  "target": z.string().describe("Target of the given error entry.").nullish(),
});

const JobRunWarning = z.looseObject({
  "code": z.string().describe("Error code of the given entry.").nullish(),
  "message": z.string().describe("Warning message of the given entry.")
    .nullish(),
  "target": z.string().describe("Target of the given error entry.").nullish(),
});

const JobRunProperties = z.looseObject({
  "status": z.string().describe("The state of the job execution.").nullish(),
  "scanStatus": z.string().describe("The status of Agent's scanning of source.")
    .nullish(),
  "agentName": z.string().describe("Name of the Agent assigned to this run.")
    .nullish(),
  "agentResourceId": z.string().describe(
    "Fully qualified resource id of the Agent assigned to this run.",
  ).nullish(),
  "executionStartTime": z.string().describe(
    "Start time of the run. Null if no Agent reported that the job has started.",
  ).nullish(),
  "executionEndTime": z.string().describe(
    "End time of the run. Null if Agent has not reported that the job has ended.",
  ).nullish(),
  "triggerType": z.string().describe(
    "Trigger type for the job run. Default is manual.",
  ).nullish(),
  "scheduledExecutionTime": z.string().describe(
    "Scheduled execution time. Null if Trigger type is manual.",
  ).nullish(),
  "lastStatusUpdate": z.string().describe(
    "The last updated time of the Job Run.",
  ).nullish(),
  "itemsScanned": z.number().int().describe(
    "Number of items scanned so far in source.",
  ).nullish(),
  "itemsExcluded": z.number().int().describe(
    "Number of items that will not be transferred, as they are excluded by user configuration.",
  ).nullish(),
  "itemsUnsupported": z.number().int().describe(
    "Number of items that will not be transferred, as they are unsupported on target.",
  ).nullish(),
  "itemsNoTransferNeeded": z.number().int().describe(
    "Number of items that will not be transferred, as they are already found on target (e.g. mirror mode).",
  ).nullish(),
  "itemsFailed": z.number().int().describe(
    "Number of items that were attempted to transfer and failed.",
  ).nullish(),
  "itemsTransferred": z.number().int().describe(
    "Number of items successfully transferred to target.",
  ).nullish(),
  "bytesScanned": z.number().int().describe(
    "Bytes of data scanned so far in source.",
  ).nullish(),
  "bytesExcluded": z.number().int().describe(
    "Bytes of data that will not be transferred, as they are excluded by user configuration.",
  ).nullish(),
  "bytesUnsupported": z.number().int().describe(
    "Bytes of data that will not be transferred, as they are unsupported on target.",
  ).nullish(),
  "bytesNoTransferNeeded": z.number().int().describe(
    "Bytes of data that will not be transferred, as they are already found on target (e.g. mirror mode).",
  ).nullish(),
  "bytesFailed": z.number().int().describe(
    "Bytes of data that were attempted to transfer and failed.",
  ).nullish(),
  "bytesTransferred": z.number().int().describe(
    "Bytes of data successfully transferred to target.",
  ).nullish(),
  "sourceName": z.string().describe(
    "Name of source Endpoint resource. This resource may no longer exist.",
  ).nullish(),
  "sourceResourceId": z.string().describe(
    "Fully qualified resource id of source Endpoint. This id may no longer exist.",
  ).nullish(),
  "sourceProperties": z.unknown().describe(
    "Copy of source Endpoint resource's properties at time of Job Run creation.",
  ).nullish(),
  "targetName": z.string().describe(
    "Name of target Endpoint resource. This resource may no longer exist.",
  ).nullish(),
  "targetResourceId": z.string().describe(
    "Fully qualified resource id of of Endpoint. This id may no longer exist.",
  ).nullish(),
  "targetProperties": z.unknown().describe(
    "Copy of Endpoint resource's properties at time of Job Run creation.",
  ).nullish(),
  "jobDefinitionProperties": z.unknown().describe(
    "Copy of parent Job Definition's properties at time of Job Run creation.",
  ).nullish(),
  "error": JobRunError.describe("Error details.").nullish(),
  "warnings": z.array(JobRunWarning).describe("Warning details.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of this resource.",
  ).nullish(),
});

const JobRun = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Job Run resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": JobRunProperties.describe("Job run properties.").nullish(),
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
  "storageMoverName": z.string().describe("Path parameter storageMoverName.")
    .optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "jobDefinitionName": z.string().describe("Path parameter jobDefinitionName.")
    .optional(),
  "name": z.string().describe(
    "Name of the storage-mover-project-job-definition-job-run (path parameter jobRunName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.StorageMover/storageMovers/projects/jobDefinitions/jobRuns. Registered at `@swamp/azure/storagemover/storage-mover-project-job-definition-job-run`. */
export const model = {
  type:
    "@swamp/azure/storagemover/storage-mover-project-job-definition-job-run",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, storageMoverName, projectName, jobDefinitionName, name",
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
        "Microsoft.StorageMover/storageMovers/projects/jobDefinitions/jobRuns as last read from Azure",
      schema: JobRun,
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
        "A storage-mover-project-job-definition-job-run found by list, named from its ARM ID",
      schema: JobRun,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a Job Run resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-mover-project-job-definition-job-run is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List storage-mover-project-job-definition-job-run resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
