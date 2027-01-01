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

// Auto-generated extension model for @swamp/azure/databoxedge/data-box-edge-device-update-summary
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/updateSummary.
 *
 * Details about ongoing updates and availability of updates on the device.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/updateSummary/default",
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
    "resourceType": "dataBoxEdgeDevices/updateSummary",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/updateSummary/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deviceName": "deviceName",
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

const UpdateDetails = z.looseObject({
  "updateTitle": z.string().describe("Title of the Update").nullish(),
  "updateSize": z.number().describe("Size of the update(In Bytes)").nullish(),
  "updateType": z.string().describe("Type of the Update").nullish(),
  "targetVersion": z.string().describe("Target Version number").nullish(),
  "friendlyVersionNumber": z.string().describe("Friendly Version Number")
    .nullish(),
  "estimatedInstallTimeInMins": z.number().int().describe(
    "Estimated Install Time for the update",
  ).nullish(),
  "rebootBehavior": z.string().describe(
    "Indicates if updates are available and at least one of the updates needs a reboot.",
  ).nullish(),
  "installationImpact": z.string().describe(
    "Impact of Installing an updateType",
  ).nullish(),
  "status": z.string().describe("Status of the update.").nullish(),
});

const UpdateSummaryProperties = z.looseObject({
  "deviceVersionNumber": z.string().describe(
    'The current version of the device in format: 1.2.17312.13.",',
  ).nullish(),
  "friendlyDeviceVersionName": z.string().describe(
    "The current version of the device in text format.",
  ).nullish(),
  "deviceLastScannedDateTime": z.string().describe(
    "The last time when a scan was done on the device.",
  ).nullish(),
  "lastCompletedScanJobDateTime": z.string().describe(
    "The time when the last scan job was completed (success/cancelled/failed) on the appliance.",
  ).nullish(),
  "lastSuccessfulScanJobTime": z.string().describe(
    "Time when the last scan job is successfully completed.",
  ).nullish(),
  "lastCompletedDownloadJobDateTime": z.string().describe(
    "The time when the last Download job was completed (success/cancelled/failed) on the appliance.",
  ).nullish(),
  "lastCompletedDownloadJobId": z.string().describe(
    "JobId of the last ran download job.(Can be success/cancelled/failed)",
  ).nullish(),
  "lastDownloadJobStatus": z.string().describe(
    "JobStatus of the last ran download job.",
  ).nullish(),
  "lastSuccessfulInstallJobDateTime": z.string().describe(
    "The time when the Last Install job was completed successfully on the appliance",
  ).nullish(),
  "lastCompletedInstallJobDateTime": z.string().describe(
    "The time when the last Install job was completed (success/cancelled/failed) on the appliance.",
  ).nullish(),
  "lastCompletedInstallJobId": z.string().describe(
    "JobId of the last ran install job.(Can be success/cancelled/failed)",
  ).nullish(),
  "lastInstallJobStatus": z.string().describe(
    "JobStatus of the last ran install job.",
  ).nullish(),
  "totalNumberOfUpdatesAvailable": z.number().int().describe(
    "The number of updates available for the current device version as per the last device scan.",
  ).nullish(),
  "totalNumberOfUpdatesPendingDownload": z.number().int().describe(
    "The total number of items pending download.",
  ).nullish(),
  "totalNumberOfUpdatesPendingInstall": z.number().int().describe(
    "The total number of items pending install.",
  ).nullish(),
  "rebootBehavior": z.string().describe(
    "Indicates if updates are available and at least one of the updates needs a reboot.",
  ).nullish(),
  "ongoingUpdateOperation": z.string().describe("The current update operation.")
    .nullish(),
  "inProgressDownloadJobId": z.string().describe(
    "The job ID of the download job in progress.",
  ).nullish(),
  "inProgressInstallJobId": z.string().describe(
    "The job ID of the install job in progress.",
  ).nullish(),
  "inProgressDownloadJobStartedDateTime": z.string().describe(
    "The time when the currently running download (if any) started.",
  ).nullish(),
  "inProgressInstallJobStartedDateTime": z.string().describe(
    "The time when the currently running install (if any) started.",
  ).nullish(),
  "updateTitles": z.array(z.string()).describe(
    "The list of updates available for install.",
  ).nullish(),
  "updates": z.array(UpdateDetails).describe(
    "The list of updates available for install.",
  ).nullish(),
  "totalUpdateSizeInBytes": z.number().describe(
    "The total size of updates available for download in bytes.",
  ).nullish(),
  "totalTimeInMinutes": z.number().int().describe("The total time in Minutes")
    .nullish(),
});

const UpdateSummary = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": UpdateSummaryProperties.describe(
    "The device update information summary.",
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
  "deviceName": z.string().describe("Path parameter deviceName.").optional(),
});

/** Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/updateSummary. Registered at `@swamp/azure/databoxedge/data-box-edge-device-update-summary`. */
export const model = {
  type: "@swamp/azure/databoxedge/data-box-edge-device-update-summary",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, deviceName",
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
        "Microsoft.DataBoxEdge/dataBoxEdgeDevices/updateSummary as last read from Azure",
      schema: UpdateSummary,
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
        "Gets information about the availability of updates based on the last scan of the device. It also gets information about any ongoing download or install jobs on the device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-box-edge-device-update-summary is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
