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

// Auto-generated extension model for @swamp/azure/iotfirmwaredefense/workspace-firmware
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTFirmwareDefense/workspaces/firmwares.
 *
 * Firmware definition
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces/{workspaceName}/firmwares/{firmwareId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces/{workspaceName}/firmwares/{firmwareId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces/{workspaceName}/firmwares/{firmwareId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces/{workspaceName}/firmwares/{firmwareId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces/{workspaceName}/firmwares",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTFirmwareDefense",
    "resourceType": "workspaces/firmwares",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces/{workspaceName}/firmwares/{firmwareId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "firmwareId": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-08-02",
        null,
      ],
      [
        "properties",
        "2024-01-10",
        null,
      ],
      [
        "properties.fileName",
        "2024-01-10",
        null,
      ],
      [
        "properties.vendor",
        "2024-01-10",
        null,
      ],
      [
        "properties.model",
        "2024-01-10",
        null,
      ],
      [
        "properties.version",
        "2024-01-10",
        null,
      ],
      [
        "properties.description",
        "2024-01-10",
        null,
      ],
      [
        "properties.fileSize",
        "2024-01-10",
        null,
      ],
      [
        "properties.status",
        "2024-01-10",
        null,
      ],
      [
        "properties.statusMessages",
        "2024-01-10",
        null,
      ],
      [
        "properties.statusMessages[].errorCode",
        "2024-01-10",
        null,
      ],
      [
        "properties.statusMessages[].message",
        "2024-01-10",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const StatusMessageInput = z.object({
  "errorCode": z.number().int().describe("The error code").nullish(),
  "message": z.string().describe("The error or status message").nullish(),
});

const FirmwarePropertiesInput = z.object({
  "fileName": z.string().describe(
    "File name for a firmware that user uploaded.",
  ).nullish(),
  "vendor": z.string().describe("Firmware vendor.").nullish(),
  "model": z.string().describe("Firmware model.").nullish(),
  "version": z.string().describe("Firmware version.").nullish(),
  "description": z.string().describe(
    "User-specified description of the firmware.",
  ).nullish(),
  "fileSize": z.number().int().describe(
    "File size of the uploaded firmware image.",
  ).nullish(),
  "status": z.string().describe(
    "The status of firmware scan. Known values: Pending, Extracting, Analyzing, Ready, Error.",
  ).nullish(),
  "statusMessages": z.array(StatusMessageInput).describe(
    "A list of errors or other messages generated during firmware analysis",
  ).nullish(),
});

const StatusMessageCreate: z.ZodType = z.object({
  "errorCode": z.number().int().nullish(),
  "message": z.string().nullish(),
});

const FirmwarePropertiesCreate: z.ZodType = z.object({
  "fileName": z.string().nullish(),
  "vendor": z.string().nullish(),
  "model": z.string().nullish(),
  "version": z.string().nullish(),
  "description": z.string().nullish(),
  "fileSize": z.number().int().nullish(),
  "status": z.string().nullish(),
  "statusMessages": z.array(StatusMessageCreate).nullish(),
});

const StatusMessageUpdate: z.ZodType = z.object({
  "errorCode": z.number().int().nullish(),
  "message": z.string().nullish(),
});

const FirmwarePropertiesUpdate: z.ZodType = z.object({
  "fileName": z.string().nullish(),
  "vendor": z.string().nullish(),
  "model": z.string().nullish(),
  "version": z.string().nullish(),
  "description": z.string().nullish(),
  "fileSize": z.number().int().nullish(),
  "status": z.string().nullish(),
  "statusMessages": z.array(StatusMessageUpdate).nullish(),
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

const StatusMessage = z.looseObject({
  "errorCode": z.number().int().describe("The error code").nullish(),
  "message": z.string().describe("The error or status message").nullish(),
});

const FirmwareProperties = z.looseObject({
  "fileName": z.string().describe(
    "File name for a firmware that user uploaded.",
  ).nullish(),
  "vendor": z.string().describe("Firmware vendor.").nullish(),
  "model": z.string().describe("Firmware model.").nullish(),
  "version": z.string().describe("Firmware version.").nullish(),
  "description": z.string().describe(
    "User-specified description of the firmware.",
  ).nullish(),
  "fileSize": z.number().int().describe(
    "File size of the uploaded firmware image.",
  ).nullish(),
  "status": z.string().describe("The status of firmware scan.").nullish(),
  "statusMessages": z.array(StatusMessage).describe(
    "A list of errors or other messages generated during firmware analysis",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const Firmware = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The id of the firmware.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FirmwareProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FirmwarePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": FirmwarePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-firmware (path parameter firmwareId).",
  ).optional(),
  "properties": FirmwarePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTFirmwareDefense/workspaces/firmwares. Registered at `@swamp/azure/iotfirmwaredefense/workspace-firmware`. */
export const model = {
  type: "@swamp/azure/iotfirmwaredefense/workspace-firmware",
  version: "2026.12.18.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.IoTFirmwareDefense/workspaces/firmwares as last read from Azure",
      schema: Firmware,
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
      description: "A workspace-firmware found by list, named from its ARM ID",
      schema: Firmware,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-firmware, or converge it to the definition (PUT is idempotent).",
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
      description: "Get firmware.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-firmware is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update firmware.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a firmware.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-firmware resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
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
