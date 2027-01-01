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

// Auto-generated extension model for @swamp/azure/network/network-watcher-packet-capture
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkWatchers/packetCaptures.
 *
 * Gets a packet capture session by name.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
    ],
  },
  "getStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}/queryStatus",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "networkWatchers/packetCaptures",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkWatcherName": "networkWatcherName",
      "packetCaptureName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
    ],
    "fieldVersions": [
      [
        "properties.scope",
        "2022-01-01",
        null,
      ],
      [
        "properties.scope.include",
        "2022-01-01",
        null,
      ],
      [
        "properties.scope.exclude",
        "2022-01-01",
        null,
      ],
      [
        "properties.targetType",
        "2022-01-01",
        null,
      ],
      [
        "properties.storageLocation.localPath",
        "2023-11-01",
        null,
      ],
      [
        "properties.continuousCapture",
        "2023-11-01",
        null,
      ],
      [
        "properties.captureSettings",
        "2023-11-01",
        null,
      ],
      [
        "properties.captureSettings.fileCount",
        "2023-11-01",
        null,
      ],
      [
        "properties.captureSettings.fileSizeInBytes",
        "2023-11-01",
        null,
      ],
      [
        "properties.captureSettings.sessionTimeLimitInSeconds",
        "2023-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PacketCaptureMachineScopeInput = z.object({
  "include": z.array(z.string()).describe(
    "List of AzureVMSS instances to run packet capture on.",
  ).nullish(),
  "exclude": z.array(z.string()).describe(
    "List of AzureVMSS instances which has to be excluded from the AzureVMSS from running packet capture.",
  ).nullish(),
});

const PacketCaptureStorageLocationInput = z.object({
  "storageId": z.string().describe(
    "The ID of the storage account to save the packet capture session. Required if no localPath or filePath is provided.",
  ).nullish(),
  "storagePath": z.string().describe(
    "The URI of the storage path to save the packet capture. Must be a well-formed URI describing the location to save the packet capture.",
  ).nullish(),
  "filePath": z.string().describe(
    "This path is invalid if 'Continuous Capture' is provided with 'true' or 'false'. A valid local path on the targeting VM. Must include the name of the capture file (*.cap). For linux virtual machine it must start with /var/captures. Required if no storage ID is provided, otherwise optional.",
  ).nullish(),
  "localPath": z.string().describe(
    "This path is valid if 'Continuous Capture' is provided with 'true' or 'false' and required if no storage ID is provided, otherwise optional. Must include the name of the capture file (*.cap). For linux virtual machine it must start with /var/captures.",
  ).nullish(),
});

const PacketCaptureFilterInput = z.object({
  "protocol": z.string().describe(
    "Protocol to be filtered on. Known values: TCP, UDP, Any.",
  ).nullish(),
  "localIPAddress": z.string().describe(
    'Local IP Address to be filtered on. Notation: "127.0.0.1" for single address entry. "127.0.0.1-127.0.0.255" for range. "127.0.0.1;127.0.0.5"? for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.',
  ).nullish(),
  "remoteIPAddress": z.string().describe(
    'Local IP Address to be filtered on. Notation: "127.0.0.1" for single address entry. "127.0.0.1-127.0.0.255" for range. "127.0.0.1;127.0.0.5;" for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.',
  ).nullish(),
  "localPort": z.string().describe(
    'Local port to be filtered on. Notation: "80" for single port entry."80-85" for range. "80;443;" for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.',
  ).nullish(),
  "remotePort": z.string().describe(
    'Remote port to be filtered on. Notation: "80" for single port entry."80-85" for range. "80;443;" for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.',
  ).nullish(),
});

const PacketCaptureSettingsInput = z.object({
  "fileCount": z.number().int().describe(
    "Number of file count. Default value of count is 10 and maximum number is 10000.",
  ).nullish(),
  "fileSizeInBytes": z.number().int().describe(
    "Number of bytes captured per packet. Default value in bytes 104857600 (100MB) and maximum in bytes 4294967295 (4GB).",
  ).nullish(),
  "sessionTimeLimitInSeconds": z.number().int().describe(
    "Maximum duration of the capture session in seconds is 604800s (7 days) for a file. Default value in second 86400s (1 day).",
  ).nullish(),
});

const PacketCaptureParametersInput = z.object({
  "target": z.string().describe(
    "The ID of the targeted resource, only AzureVM and AzureVMSS as target type are currently supported.",
  ),
  "scope": PacketCaptureMachineScopeInput.describe(
    "A list of AzureVMSS instances which can be included or excluded to run packet capture. If both included and excluded are empty, then the packet capture will run on all instances of AzureVMSS.",
  ).nullish(),
  "targetType": z.enum(["AzureVM", "AzureVMSS"]).describe(
    "Target type of the resource provided.",
  ).nullish(),
  "bytesToCapturePerPacket": z.number().int().describe(
    "Number of bytes captured per packet, the remaining bytes are truncated.",
  ).nullish(),
  "totalBytesPerSession": z.number().int().describe(
    "Maximum size of the capture output.",
  ).nullish(),
  "timeLimitInSeconds": z.number().int().describe(
    "Maximum duration of the capture session in seconds.",
  ).nullish(),
  "storageLocation": PacketCaptureStorageLocationInput.describe(
    "The storage location for a packet capture session.",
  ),
  "filters": z.array(PacketCaptureFilterInput).describe(
    "A list of packet capture filters.",
  ).nullish(),
  "continuousCapture": z.boolean().describe(
    "This continuous capture is a nullable boolean, which can hold 'null', 'true' or 'false' value. If we do not pass this parameter, it would be consider as 'null', default value is 'null'.",
  ).nullish(),
  "captureSettings": PacketCaptureSettingsInput.describe(
    "The capture setting holds the 'FileCount', 'FileSizeInBytes', 'SessionTimeLimitInSeconds' values.",
  ).nullish(),
});

const PacketCaptureMachineScopeCreate: z.ZodType = z.object({
  "include": z.array(z.string()).nullish(),
  "exclude": z.array(z.string()).nullish(),
});

const PacketCaptureStorageLocationCreate: z.ZodType = z.object({
  "storageId": z.string().nullish(),
  "storagePath": z.string().nullish(),
  "filePath": z.string().nullish(),
  "localPath": z.string().nullish(),
});

const PacketCaptureFilterCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "localIPAddress": z.string().nullish(),
  "remoteIPAddress": z.string().nullish(),
  "localPort": z.string().nullish(),
  "remotePort": z.string().nullish(),
});

const PacketCaptureSettingsCreate: z.ZodType = z.object({
  "fileCount": z.number().int().nullish(),
  "fileSizeInBytes": z.number().int().nullish(),
  "sessionTimeLimitInSeconds": z.number().int().nullish(),
});

const PacketCaptureParametersCreate: z.ZodType = z.object({
  "target": z.string().nullish(),
  "scope": PacketCaptureMachineScopeCreate.nullish(),
  "targetType": z.string().nullish(),
  "bytesToCapturePerPacket": z.number().int().nullish(),
  "totalBytesPerSession": z.number().int().nullish(),
  "timeLimitInSeconds": z.number().int().nullish(),
  "storageLocation": PacketCaptureStorageLocationCreate.nullish(),
  "filters": z.array(PacketCaptureFilterCreate).nullish(),
  "continuousCapture": z.boolean().nullish(),
  "captureSettings": PacketCaptureSettingsCreate.nullish(),
});

const PacketCaptureMachineScope = z.looseObject({
  "include": z.array(z.string()).describe(
    "List of AzureVMSS instances to run packet capture on.",
  ).nullish(),
  "exclude": z.array(z.string()).describe(
    "List of AzureVMSS instances which has to be excluded from the AzureVMSS from running packet capture.",
  ).nullish(),
});

const PacketCaptureStorageLocation = z.looseObject({
  "storageId": z.string().describe(
    "The ID of the storage account to save the packet capture session. Required if no localPath or filePath is provided.",
  ).nullish(),
  "storagePath": z.string().describe(
    "The URI of the storage path to save the packet capture. Must be a well-formed URI describing the location to save the packet capture.",
  ).nullish(),
  "filePath": z.string().describe(
    "This path is invalid if 'Continuous Capture' is provided with 'true' or 'false'. A valid local path on the targeting VM. Must include the name of the capture file (*.cap). For linux virtual machine it must start with /var/captures. Required if no storage ID is provided, otherwise optional.",
  ).nullish(),
  "localPath": z.string().describe(
    "This path is valid if 'Continuous Capture' is provided with 'true' or 'false' and required if no storage ID is provided, otherwise optional. Must include the name of the capture file (*.cap). For linux virtual machine it must start with /var/captures.",
  ).nullish(),
});

const PacketCaptureFilter = z.looseObject({
  "protocol": z.string().describe("Protocol to be filtered on.").nullish(),
  "localIPAddress": z.string().describe(
    'Local IP Address to be filtered on. Notation: "127.0.0.1" for single address entry. "127.0.0.1-127.0.0.255" for range. "127.0.0.1;127.0.0.5"? for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.',
  ).nullish(),
  "remoteIPAddress": z.string().describe(
    'Local IP Address to be filtered on. Notation: "127.0.0.1" for single address entry. "127.0.0.1-127.0.0.255" for range. "127.0.0.1;127.0.0.5;" for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.',
  ).nullish(),
  "localPort": z.string().describe(
    'Local port to be filtered on. Notation: "80" for single port entry."80-85" for range. "80;443;" for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.',
  ).nullish(),
  "remotePort": z.string().describe(
    'Remote port to be filtered on. Notation: "80" for single port entry."80-85" for range. "80;443;" for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.',
  ).nullish(),
});

const PacketCaptureSettings = z.looseObject({
  "fileCount": z.number().int().describe(
    "Number of file count. Default value of count is 10 and maximum number is 10000.",
  ).nullish(),
  "fileSizeInBytes": z.number().int().describe(
    "Number of bytes captured per packet. Default value in bytes 104857600 (100MB) and maximum in bytes 4294967295 (4GB).",
  ).nullish(),
  "sessionTimeLimitInSeconds": z.number().int().describe(
    "Maximum duration of the capture session in seconds is 604800s (7 days) for a file. Default value in second 86400s (1 day).",
  ).nullish(),
});

const PacketCaptureResultProperties = z.looseObject({
  "target": z.string().describe(
    "The ID of the targeted resource, only AzureVM and AzureVMSS as target type are currently supported.",
  ).nullish(),
  "scope": PacketCaptureMachineScope.describe(
    "A list of AzureVMSS instances which can be included or excluded to run packet capture. If both included and excluded are empty, then the packet capture will run on all instances of AzureVMSS.",
  ).nullish(),
  "targetType": z.string().describe("Target type of the resource provided.")
    .nullish(),
  "bytesToCapturePerPacket": z.number().int().describe(
    "Number of bytes captured per packet, the remaining bytes are truncated.",
  ).nullish(),
  "totalBytesPerSession": z.number().int().describe(
    "Maximum size of the capture output.",
  ).nullish(),
  "timeLimitInSeconds": z.number().int().describe(
    "Maximum duration of the capture session in seconds.",
  ).nullish(),
  "storageLocation": PacketCaptureStorageLocation.describe(
    "The storage location for a packet capture session.",
  ).nullish(),
  "filters": z.array(PacketCaptureFilter).describe(
    "A list of packet capture filters.",
  ).nullish(),
  "continuousCapture": z.boolean().describe(
    "This continuous capture is a nullable boolean, which can hold 'null', 'true' or 'false' value. If we do not pass this parameter, it would be consider as 'null', default value is 'null'.",
  ).nullish(),
  "captureSettings": PacketCaptureSettings.describe(
    "The capture setting holds the 'FileCount', 'FileSizeInBytes', 'SessionTimeLimitInSeconds' values.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the packet capture session.",
  ).nullish(),
});

const PacketCaptureResult = z.looseObject({
  "name": z.string().describe("Name of the packet capture session.").nullish(),
  "id": z.string().describe("ID of the packet capture operation.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "properties": PacketCaptureResultProperties.describe(
    "Properties of the packet capture result.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PacketCaptureParametersCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "networkWatcherName": z.string().describe(
    "Path parameter networkWatcherName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the network-watcher-packet-capture (path parameter packetCaptureName).",
  ).optional(),
  "properties": PacketCaptureParametersInput.describe(
    "Properties of the packet capture.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkWatchers/packetCaptures. Registered at `@swamp/azure/network/network-watcher-packet-capture`. */
export const model = {
  type: "@swamp/azure/network/network-watcher-packet-capture",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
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
      toVersion: "2026.12.23.1",
      description: "API versions added: 2026-07-01",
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
        "Microsoft.Network/networkWatchers/packetCaptures as last read from Azure",
      schema: PacketCaptureResult,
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
        "A network-watcher-packet-capture found by list, named from its ARM ID",
      schema: PacketCaptureResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-watcher-packet-capture, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a packet capture session by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-watcher-packet-capture is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the specified packet capture session.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-watcher-packet-capture resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "getStatus": {
      description: "Query the status of a running packet capture session.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getStatus"],
          "getStatus",
          args,
          false,
        ),
    },
    "stop": {
      description: "Stops a specified packet capture session.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
