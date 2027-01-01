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

// Auto-generated extension model for @swamp/azure/hardwaresecuritymodules/cloud-hsm-cluster-backup-operation-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HardwareSecurityModules/cloudHsmClusters/backupOperationStatus.
 *
 * Gets the backup operation status of the specified Cloud HSM Cluster
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/backupOperationStatus/{jobId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HardwareSecurityModules",
    "resourceType": "cloudHsmClusters/backupOperationStatus",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/backupOperationStatus/{jobId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudHsmClusterName": "cloudHsmClusterName",
      "jobId": "name",
    },
    "knownApiVersions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const BackupResultProperties: z.ZodType = z.looseObject({
  "status": z.string().describe("Status of the backup/restore operation")
    .nullish(),
  "statusDetails": z.string().describe(
    "The status details of backup/restore operation",
  ).nullish(),
  "error": ErrorDetail.describe(
    "Error encountered, if any, during the backup/restore operation.",
  ).nullish(),
  "startTime": z.string().describe(
    "The start time of the backup/restore operation in UTC",
  ).nullish(),
  "endTime": z.string().describe(
    "The end time of the backup/restore operation in UTC",
  ).nullish(),
  "jobId": z.string().describe("Identifier for the backup/restore operation.")
    .nullish(),
  "azureStorageBlobContainerUri": z.string().describe(
    "The Azure blob storage container Uri which contains the backup",
  ).nullish(),
  "backupId": z.string().describe("The ID of the backup.").nullish(),
});

const BackupResult: z.ZodType = z.looseObject({
  "properties": BackupResultProperties.describe(
    "Properties of the Cloud HSM Cluster",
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
  "cloudHsmClusterName": z.string().describe(
    "Path parameter cloudHsmClusterName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the cloud-hsm-cluster-backup-operation-status (path parameter jobId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.HardwareSecurityModules/cloudHsmClusters/backupOperationStatus. Registered at `@swamp/azure/hardwaresecuritymodules/cloud-hsm-cluster-backup-operation-status`. */
export const model = {
  type:
    "@swamp/azure/hardwaresecuritymodules/cloud-hsm-cluster-backup-operation-status",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, cloudHsmClusterName, name",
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
        "Microsoft.HardwareSecurityModules/cloudHsmClusters/backupOperationStatus as last read from Azure",
      schema: BackupResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the backup operation status of the specified Cloud HSM Cluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-hsm-cluster-backup-operation-status is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
