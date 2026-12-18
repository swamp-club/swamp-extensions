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

// Auto-generated extension model for @swamp/azure/storagecache/aml-filesystem-import-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageCache/amlFilesystems/importJobs.
 *
 * An import job instance. Follows Azure Resource Manager standards: https://github.com/Azure/azure-resource-manager-rpc/blob/master/v1.0/resource-api-reference.md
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/importJobs/{importJobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/importJobs/{importJobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/importJobs/{importJobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/importJobs/{importJobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
    ],
  },
  "list:listByAmlFilesystem": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/importJobs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageCache",
    "resourceType": "amlFilesystems/importJobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/amlFilesystems/{amlFilesystemName}/importJobs/{importJobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "amlFilesystemName": "amlFilesystemName",
      "importJobName": "name",
    },
    "knownApiVersions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties.adminStatus",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ImportJobPropertiesInput = z.object({
  "adminStatus": z.string().describe(
    "The administrative status of the import job. Possible values: 'Active', 'Cancel'. Passing in a value of 'Cancel' will cancel the current active import job. By default it is set to 'Active'. Known values: Active, Cancel. Set at create; cannot change.",
  ).nullish(),
  "importPrefixes": z.array(z.string()).describe(
    "An array of blob paths/prefixes that get imported into the cluster namespace. It has '/' as the default value. Set at create; cannot change.",
  ).nullish(),
  "conflictResolutionMode": z.string().describe(
    "How the import job will handle conflicts. For example, if the import job is trying to bring in a directory, but a file is at that path, how it handles it. Fail indicates that the import job should stop immediately and not do anything with the conflict. Skip indicates that it should pass over the conflict. OverwriteIfDirty causes the import job to delete and re-import the file or directory if it is a conflicting type, is dirty, or was not previously imported. OverwriteAlways extends OverwriteIfDirty to include releasing files that had been restored but were not dirty. Please reference https://learn.microsoft.com/en-us/azure/azure-managed-lustre/ for a thorough explanation of these resolution modes. Known values: Fail, Skip, OverwriteIfDirty, OverwriteAlways. Set at create; cannot change.",
  ).nullish(),
  "maximumErrors": z.number().int().describe(
    "Total non-conflict oriented errors the import job will tolerate before exiting with failure. -1 means infinite. 0 means exit immediately and is the default. Set at create; cannot change.",
  ).nullish(),
});

const ImportJobPropertiesCreate: z.ZodType = z.object({
  "adminStatus": z.string().nullish(),
  "importPrefixes": z.array(z.string()).nullish(),
  "conflictResolutionMode": z.string().nullish(),
  "maximumErrors": z.number().int().nullish(),
});

const ImportJobUpdatePropertiesUpdate: z.ZodType = z.object({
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

const ImportJobPropertiesStatus = z.looseObject({
  "state": z.string().describe(
    "The operational state of the import job. InProgress indicates the import is still running. Canceled indicates it has been canceled by the user. Completed indicates import finished, successfully importing all discovered blobs into the Lustre namespace. CompletedPartial indicates the import finished but some blobs either were found to be conflicting and could not be imported or other errors were encountered. Failed means the import was unable to complete due to a fatal error.",
  ).nullish(),
  "statusMessage": z.string().describe("The status message of the import job.")
    .nullish(),
  "totalBlobsWalked": z.number().int().describe(
    "The total blob objects walked.",
  ).nullish(),
  "blobsWalkedPerSecond": z.number().int().describe(
    "A recent and frequently updated rate of blobs walked per second.",
  ).nullish(),
  "totalBlobsImported": z.number().int().describe(
    "The total blobs that have been imported since import began.",
  ).nullish(),
  "importedFiles": z.number().int().describe(
    "New or modified files that have been imported into the filesystem.",
  ).nullish(),
  "importedDirectories": z.number().int().describe(
    "New or modified directories that have been imported into the filesystem.",
  ).nullish(),
  "importedSymlinks": z.number().int().describe(
    "Newly added symbolic links into the filesystem.",
  ).nullish(),
  "preexistingFiles": z.number().int().describe(
    "Files that already exist in the filesystem and have not been modified.",
  ).nullish(),
  "preexistingDirectories": z.number().int().describe(
    "Directories that already exist in the filesystem and have not been modified.",
  ).nullish(),
  "preexistingSymlinks": z.number().int().describe(
    "Symbolic links that already exist in the filesystem and have not been modified.",
  ).nullish(),
  "blobsImportedPerSecond": z.number().int().describe(
    "A recent and frequently updated rate of total files, directories, and symlinks imported per second.",
  ).nullish(),
  "lastCompletionTime": z.string().describe(
    "The time (in UTC) of the last completed import job.",
  ).nullish(),
  "lastStartedTime": z.string().describe(
    "The time (in UTC) the latest import job started.",
  ).nullish(),
  "totalErrors": z.number().int().describe(
    "Number of errors in the import job.",
  ).nullish(),
  "totalConflicts": z.number().int().describe(
    "Number of conflicts in the import job.",
  ).nullish(),
});

const ImportJobProperties = z.looseObject({
  "provisioningState": z.string().describe("ARM provisioning state.").nullish(),
  "adminStatus": z.string().describe(
    "The administrative status of the import job. Possible values: 'Active', 'Cancel'. Passing in a value of 'Cancel' will cancel the current active import job. By default it is set to 'Active'.",
  ).nullish(),
  "importPrefixes": z.array(z.string()).describe(
    "An array of blob paths/prefixes that get imported into the cluster namespace. It has '/' as the default value.",
  ).nullish(),
  "conflictResolutionMode": z.string().describe(
    "How the import job will handle conflicts. For example, if the import job is trying to bring in a directory, but a file is at that path, how it handles it. Fail indicates that the import job should stop immediately and not do anything with the conflict. Skip indicates that it should pass over the conflict. OverwriteIfDirty causes the import job to delete and re-import the file or directory if it is a conflicting type, is dirty, or was not previously imported. OverwriteAlways extends OverwriteIfDirty to include releasing files that had been restored but were not dirty. Please reference https://learn.microsoft.com/en-us/azure/azure-managed-lustre/ for a thorough explanation of these resolution modes.",
  ).nullish(),
  "maximumErrors": z.number().int().describe(
    "Total non-conflict oriented errors the import job will tolerate before exiting with failure. -1 means infinite. 0 means exit immediately and is the default.",
  ).nullish(),
  "status": ImportJobPropertiesStatus.describe("The status of the import")
    .nullish(),
});

const ImportJob = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name for the import job. Allows alphanumerics, underscores, and hyphens. Start and end with alphanumeric.",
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
  "properties": ImportJobProperties.describe("Properties of the import job.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ImportJobPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ImportJobUpdatePropertiesUpdate.nullish(),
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
    "Name of the aml-filesystem-import-job (path parameter importJobName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "adminStatus": z.string().describe(
      "The administrative status of the import job. Possible values: 'Active', 'Cancel'. Passing in a value of 'Cancel' will cancel the current active import job. By default it is set to 'Active'. Known values: Active, Cancel. Set at create; cannot change.",
    ).nullish(),
    "importPrefixes": z.array(z.string()).describe(
      "An array of blob paths/prefixes that get imported into the cluster namespace. It has '/' as the default value. Set at create; cannot change.",
    ).nullish(),
    "conflictResolutionMode": z.string().describe(
      "How the import job will handle conflicts. For example, if the import job is trying to bring in a directory, but a file is at that path, how it handles it. Fail indicates that the import job should stop immediately and not do anything with the conflict. Skip indicates that it should pass over the conflict. OverwriteIfDirty causes the import job to delete and re-import the file or directory if it is a conflicting type, is dirty, or was not previously imported. OverwriteAlways extends OverwriteIfDirty to include releasing files that had been restored but were not dirty. Please reference https://learn.microsoft.com/en-us/azure/azure-managed-lustre/ for a thorough explanation of these resolution modes. Known values: Fail, Skip, OverwriteIfDirty, OverwriteAlways. Set at create; cannot change.",
    ).nullish(),
    "maximumErrors": z.number().int().describe(
      "Total non-conflict oriented errors the import job will tolerate before exiting with failure. -1 means infinite. 0 means exit immediately and is the default. Set at create; cannot change.",
    ).nullish(),
  }).describe("Properties of the import job.").nullish(),
});

/** Swamp extension model for Microsoft.StorageCache/amlFilesystems/importJobs. Registered at `@swamp/azure/storagecache/aml-filesystem-import-job`. */
export const model = {
  type: "@swamp/azure/storagecache/aml-filesystem-import-job",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.StorageCache/amlFilesystems/importJobs as last read from Azure",
      schema: ImportJob,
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
        "A aml-filesystem-import-job found by list, named from its ARM ID",
      schema: ImportJob,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the aml-filesystem-import-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns an import job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the aml-filesystem-import-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an import job instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Schedules an import job for deletion.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List aml-filesystem-import-job resources; each is stored as an item named from its ARM ID. Operations: listByAmlFilesystem.",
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
