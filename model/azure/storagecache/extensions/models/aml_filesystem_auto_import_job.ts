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

// Auto-generated extension model for @swamp/azure/storagecache/aml-filesystem-auto-import-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageCache/amlFilesystems/autoImportJobs.
 *
 * An auto import job instance. Follows Azure Resource Manager standards: https://github.com/Azure/azure-resource-manager-rpc/blob/master/v1.0/resource-api-reference.md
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/autoImportJobs/{autoImportJobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/autoImportJobs/{autoImportJobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/autoImportJobs/{autoImportJobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/autoImportJobs/{autoImportJobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
    ],
  },
  "list:listByAmlFilesystem": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/autoImportJobs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageCache",
    "resourceType": "amlFilesystems/autoImportJobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/autoImportJobs/{autoImportJobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "amlFilesystemName": "amlFilesystemName",
      "autoImportJobName": "name",
    },
    "knownApiVersions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AutoImportJobPropertiesInput = z.object({
  "adminStatus": z.string().describe(
    "The administrative status of the auto import job. Possible values: 'Enable', 'Disable'. Passing in a value of 'Disable' will disable the current active auto import job. By default it is set to 'Enable'. Known values: Enable, Disable.",
  ).nullish(),
  "autoImportPrefixes": z.array(z.string()).describe(
    "An array of blob paths/prefixes that get auto imported to the cluster namespace. It has '/' as the default value. Number of maximum allowed paths is 100. Set at create; cannot change.",
  ).nullish(),
  "conflictResolutionMode": z.string().describe(
    "How the auto import job will handle conflicts. For example, if the auto import job is trying to bring in a directory, but a file is at that path, how it handles it. Fail indicates that the auto import job should stop immediately and not do anything with the conflict. Skip indicates that it should pass over the conflict. OverwriteIfDirty causes the auto import job to delete and re-import the file or directory if it is a conflicting type, is dirty, or is currently released. OverwriteAlways extends OverwriteIfDirty to include releasing files that had been restored but were not dirty. Please reference https://learn.microsoft.com/en-us/azure/azure-managed-lustre/blob-integration#conflict-resolution-mode for a thorough explanation of these resolution modes. Known values: Fail, Skip, OverwriteIfDirty, OverwriteAlways. Set at create; cannot change.",
  ).nullish(),
  "enableDeletions": z.boolean().describe(
    "Whether or not to enable deletions during auto import. This only affects overwrite-dirty. Set at create; cannot change.",
  ).nullish(),
  "maximumErrors": z.number().int().describe(
    "Total non-conflict-oriented errors (e.g., OS errors) Import will tolerate before exiting with failure. -1 means infinite. 0 means exit immediately on any error. Set at create; cannot change.",
  ).nullish(),
});

const AutoImportJobPropertiesCreate: z.ZodType = z.object({
  "adminStatus": z.string().nullish(),
  "autoImportPrefixes": z.array(z.string()).nullish(),
  "conflictResolutionMode": z.string().nullish(),
  "enableDeletions": z.boolean().nullish(),
  "maximumErrors": z.number().int().nullish(),
});

const AutoImportJobUpdatePropertiesUpdate: z.ZodType = z.object({
  "adminStatus": z.string().nullish(),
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

const AutoImportJobPropertiesStatusBlobSyncEvents = z.looseObject({
  "importedFiles": z.number().int().describe(
    "Number of files imported during auto import.",
  ).nullish(),
  "importedDirectories": z.number().int().describe(
    "Number of directories imported during auto import.",
  ).nullish(),
  "importedSymlinks": z.number().int().describe(
    "Number of symlinks imported during auto import.",
  ).nullish(),
  "preexistingFiles": z.number().int().describe(
    "Number of preexisting files during auto import.",
  ).nullish(),
  "preexistingDirectories": z.number().int().describe(
    "Number of preexisting directories during auto import.",
  ).nullish(),
  "preexistingSymlinks": z.number().int().describe(
    "Number of preexisting symlinks during auto import.",
  ).nullish(),
  "totalBlobsImported": z.number().int().describe(
    "Total number of blobs imported during auto import.",
  ).nullish(),
  "rateOfBlobImport": z.number().int().describe(
    "Rate of blob import per second during auto import.",
  ).nullish(),
  "totalErrors": z.number().int().describe(
    "Total errors encountered during auto import.",
  ).nullish(),
  "totalConflicts": z.number().int().describe(
    "Total conflicts encountered during auto import.",
  ).nullish(),
  "deletions": z.number().int().describe(
    "Number of deletions during auto import.",
  ).nullish(),
  "lastChangeFeedEventConsumedTime": z.string().describe(
    "Date and time of the last Change Feed event consumed.",
  ).nullish(),
  "lastTimeFullySynchronized": z.string().describe(
    "Date and time when last fully synchronized.",
  ).nullish(),
});

const AutoImportJobPropertiesStatus = z.looseObject({
  "state": z.string().describe("The state of the auto import operation.")
    .nullish(),
  "statusCode": z.string().describe(
    "Server-defined status code for auto import job.",
  ).nullish(),
  "statusMessage": z.string().describe(
    "Server-defined status message for auto import job.",
  ).nullish(),
  "scanStartTime": z.string().describe(
    "Date and time of when the currently running full scan began.",
  ).nullish(),
  "scanEndTime": z.string().describe(
    "Date and time of when the full scan ended.",
  ).nullish(),
  "totalBlobsWalked": z.number().int().describe(
    "Total number of blobs walked during full scan.",
  ).nullish(),
  "rateOfBlobWalk": z.number().int().describe(
    "Rate of blobs walked during full scan.",
  ).nullish(),
  "totalBlobsImported": z.number().int().describe(
    "Total number of blobs imported during full scan.",
  ).nullish(),
  "rateOfBlobImport": z.number().int().describe(
    "Rate of blob import during full scan.",
  ).nullish(),
  "importedFiles": z.number().int().describe(
    "Number of files imported during full scan.",
  ).nullish(),
  "importedDirectories": z.number().int().describe(
    "Number of directories imported during full scan.",
  ).nullish(),
  "importedSymlinks": z.number().int().describe(
    "Number of symlinks imported during full scan.",
  ).nullish(),
  "preexistingFiles": z.number().int().describe(
    "Number of preexisting files during full scan.",
  ).nullish(),
  "preexistingDirectories": z.number().int().describe(
    "Number of preexisting directories during full scan.",
  ).nullish(),
  "preexistingSymlinks": z.number().int().describe(
    "Number of preexisting symlinks during full scan.",
  ).nullish(),
  "totalErrors": z.number().int().describe(
    "Total errors encountered during full scan.",
  ).nullish(),
  "totalConflicts": z.number().int().describe(
    "Total conflicts encountered during full scan.",
  ).nullish(),
  "blobSyncEvents": AutoImportJobPropertiesStatusBlobSyncEvents.describe(
    "The storage account blob change feed status of the auto import job.",
  ).nullish(),
  "lastStartedTimeUTC": z.string().describe(
    "The time (in UTC) the latest auto import job started.",
  ).nullish(),
  "lastCompletionTimeUTC": z.string().describe(
    "The time (in UTC) of the last completed auto import job.",
  ).nullish(),
});

const AutoImportJobProperties = z.looseObject({
  "provisioningState": z.string().describe("ARM provisioning state.").nullish(),
  "adminStatus": z.string().describe(
    "The administrative status of the auto import job. Possible values: 'Enable', 'Disable'. Passing in a value of 'Disable' will disable the current active auto import job. By default it is set to 'Enable'.",
  ).nullish(),
  "autoImportPrefixes": z.array(z.string()).describe(
    "An array of blob paths/prefixes that get auto imported to the cluster namespace. It has '/' as the default value. Number of maximum allowed paths is 100.",
  ).nullish(),
  "conflictResolutionMode": z.string().describe(
    "How the auto import job will handle conflicts. For example, if the auto import job is trying to bring in a directory, but a file is at that path, how it handles it. Fail indicates that the auto import job should stop immediately and not do anything with the conflict. Skip indicates that it should pass over the conflict. OverwriteIfDirty causes the auto import job to delete and re-import the file or directory if it is a conflicting type, is dirty, or is currently released. OverwriteAlways extends OverwriteIfDirty to include releasing files that had been restored but were not dirty. Please reference https://learn.microsoft.com/en-us/azure/azure-managed-lustre/blob-integration#conflict-resolution-mode for a thorough explanation of these resolution modes.",
  ).nullish(),
  "enableDeletions": z.boolean().describe(
    "Whether or not to enable deletions during auto import. This only affects overwrite-dirty.",
  ).nullish(),
  "maximumErrors": z.number().int().describe(
    "Total non-conflict-oriented errors (e.g., OS errors) Import will tolerate before exiting with failure. -1 means infinite. 0 means exit immediately on any error.",
  ).nullish(),
  "status": AutoImportJobPropertiesStatus.describe(
    "The status of the auto import job.",
  ).nullish(),
});

const AutoImportJob = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name for the auto import job. Allows alphanumerics, underscores, and hyphens. Start and end with alphanumeric.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": AutoImportJobProperties.describe(
    "Properties of the auto import job.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AutoImportJobPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AutoImportJobUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "amlFilesystemName": z.string().describe("Path parameter amlFilesystemName.")
    .optional(),
  "name": z.string().describe(
    "Name of the aml-filesystem-auto-import-job (path parameter autoImportJobName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "adminStatus": z.string().describe(
      "The administrative status of the auto import job. Possible values: 'Enable', 'Disable'. Passing in a value of 'Disable' will disable the current active auto import job. By default it is set to 'Enable'. Known values: Enable, Disable.",
    ).nullish(),
    "autoImportPrefixes": z.array(z.string()).describe(
      "An array of blob paths/prefixes that get auto imported to the cluster namespace. It has '/' as the default value. Number of maximum allowed paths is 100. Set at create; cannot change.",
    ).nullish(),
    "conflictResolutionMode": z.string().describe(
      "How the auto import job will handle conflicts. For example, if the auto import job is trying to bring in a directory, but a file is at that path, how it handles it. Fail indicates that the auto import job should stop immediately and not do anything with the conflict. Skip indicates that it should pass over the conflict. OverwriteIfDirty causes the auto import job to delete and re-import the file or directory if it is a conflicting type, is dirty, or is currently released. OverwriteAlways extends OverwriteIfDirty to include releasing files that had been restored but were not dirty. Please reference https://learn.microsoft.com/en-us/azure/azure-managed-lustre/blob-integration#conflict-resolution-mode for a thorough explanation of these resolution modes. Known values: Fail, Skip, OverwriteIfDirty, OverwriteAlways. Set at create; cannot change.",
    ).nullish(),
    "enableDeletions": z.boolean().describe(
      "Whether or not to enable deletions during auto import. This only affects overwrite-dirty. Set at create; cannot change.",
    ).nullish(),
    "maximumErrors": z.number().int().describe(
      "Total non-conflict-oriented errors (e.g., OS errors) Import will tolerate before exiting with failure. -1 means infinite. 0 means exit immediately on any error. Set at create; cannot change.",
    ).nullish(),
  }).describe("Properties of the auto import job.").nullish(),
});

/** Swamp extension model for Microsoft.StorageCache/amlFilesystems/autoImportJobs. Registered at `@swamp/azure/storagecache/aml-filesystem-auto-import-job`. */
export const model = {
  type: "@swamp/azure/storagecache/aml-filesystem-auto-import-job",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.StorageCache/amlFilesystems/autoImportJobs as last read from Azure",
      schema: AutoImportJob,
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
        "A aml-filesystem-auto-import-job found by list, named from its ARM ID",
      schema: AutoImportJob,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the aml-filesystem-auto-import-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns an auto import job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the aml-filesystem-auto-import-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an auto import job instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Schedules an auto import job for deletion.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List aml-filesystem-auto-import-job resources; each is stored as an item named from its ARM ID. Operations: listByAmlFilesystem.",
      arguments: z.object({
        listOperation: z.enum(["listByAmlFilesystem"]).default(
          "listByAmlFilesystem",
        )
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
