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

// Auto-generated extension model for @swamp/azure/databoxedge/data-box-edge-device-operations-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/operationsStatus.
 *
 * A device job.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/operationsStatus/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataBoxEdge",
    "resourceType": "dataBoxEdgeDevices/operationsStatus",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/operationsStatus/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deviceName": "deviceName",
      "name": "name",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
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

const UpdateDownloadProgress = z.looseObject({
  "downloadPhase": z.string().describe("The download phase.").nullish(),
  "percentComplete": z.number().int().describe("Percentage of completion.")
    .nullish(),
  "totalBytesToDownload": z.number().describe("Total bytes to download.")
    .nullish(),
  "totalBytesDownloaded": z.number().describe("Total bytes downloaded.")
    .nullish(),
  "numberOfUpdatesToDownload": z.number().int().describe(
    "Number of updates to download.",
  ).nullish(),
  "numberOfUpdatesDownloaded": z.number().int().describe(
    "Number of updates downloaded.",
  ).nullish(),
});

const UpdateInstallProgress = z.looseObject({
  "percentComplete": z.number().int().describe("Percentage completed.")
    .nullish(),
  "numberOfUpdatesToInstall": z.number().int().describe(
    "Number of updates to install.",
  ).nullish(),
  "numberOfUpdatesInstalled": z.number().int().describe(
    "Number of updates installed.",
  ).nullish(),
});

const JobProperties = z.looseObject({
  "jobType": z.string().describe("The type of the job.").nullish(),
  "currentStage": z.string().describe("Current stage of the update operation.")
    .nullish(),
  "downloadProgress": UpdateDownloadProgress.describe("The download progress.")
    .nullish(),
  "installProgress": UpdateInstallProgress.describe("The install progress.")
    .nullish(),
  "totalRefreshErrors": z.number().int().describe(
    "Total number of errors encountered during the refresh process.",
  ).nullish(),
  "errorManifestFile": z.string().describe(
    "Local share/remote container relative path to the error manifest file of the refresh.",
  ).nullish(),
  "refreshedEntityId": z.string().describe(
    "ARM ID of the entity that was refreshed.",
  ).nullish(),
  "folder": z.string().describe(
    "If only subfolders need to be refreshed, then the subfolder path inside the share or container. (The path is empty if there are no subfolders.)",
  ).nullish(),
});

const JobErrorItem = z.looseObject({
  "recommendations": z.array(z.string()).describe("The recommended actions.")
    .nullish(),
  "code": z.string().describe("The code intended for programmatic access.")
    .nullish(),
  "message": z.string().describe(
    "The message that describes the error in detail.",
  ).nullish(),
});

const JobErrorDetails = z.looseObject({
  "errorDetails": z.array(JobErrorItem).describe("The error details.")
    .nullish(),
  "code": z.string().describe("The code intended for programmatic access.")
    .nullish(),
  "message": z.string().describe(
    "The message that describes the error in detail.",
  ).nullish(),
});

const Job = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The job name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": JobProperties.describe("The properties of the job.").nullish(),
  "status": z.string().describe("The current status of the job.").nullish(),
  "startTime": z.string().describe(
    "The UTC date and time at which the job started.",
  ).nullish(),
  "endTime": z.string().describe(
    "The UTC date and time at which the job completed.",
  ).nullish(),
  "percentComplete": z.number().int().describe(
    "The percentage of the job that is complete.",
  ).nullish(),
  "error": JobErrorDetails.describe("The error details.").nullish(),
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
  "deviceName": z.string().describe("Path parameter deviceName.").optional(),
  "name": z.string().describe(
    "Name of the data-box-edge-device-operations-status (path parameter name).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/operationsStatus. Registered at `@swamp/azure/databoxedge/data-box-edge-device-operations-status`. */
export const model = {
  type: "@swamp/azure/databoxedge/data-box-edge-device-operations-status",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, deviceName, name",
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
        "Microsoft.DataBoxEdge/dataBoxEdgeDevices/operationsStatus as last read from Azure",
      schema: Job,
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
        "Gets the details of a specified job on a Data Box Edge/Data Box Gateway device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-box-edge-device-operations-status is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
