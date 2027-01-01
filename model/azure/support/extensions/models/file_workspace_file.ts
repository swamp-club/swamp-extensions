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

// Auto-generated extension model for @swamp/azure/support/file-workspace-file
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Support/fileWorkspaces/files.
 *
 * Object that represents File Details resource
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/fileWorkspaces/{fileWorkspaceName}/files/{fileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/fileWorkspaces/{fileWorkspaceName}/files/{fileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/fileWorkspaces/{fileWorkspaceName}/files",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
    ],
  },
  "upload": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/fileWorkspaces/{fileWorkspaceName}/files/{fileName}/upload",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "content",
        "wire": "content",
      },
      {
        "arg": "chunkIndex",
        "wire": "chunkIndex",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Support",
    "resourceType": "fileWorkspaces/files",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Support/fileWorkspaces/{fileWorkspaceName}/files/{fileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "fileWorkspaceName": "fileWorkspaceName",
      "fileName": "name",
    },
    "knownApiVersions": [
      "2025-06-01-preview",
      "2024-04-01",
      "2023-06-01-preview",
      "2022-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-04-01",
        null,
      ],
      [
        "properties",
        "2024-04-01",
        null,
      ],
      [
        "properties.chunkSize",
        "2024-04-01",
        null,
      ],
      [
        "properties.fileSize",
        "2024-04-01",
        null,
      ],
      [
        "properties.numberOfChunks",
        "2024-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FileDetailsPropertiesInput = z.object({
  "chunkSize": z.number().int().describe(
    "Size of each chunk. The size of each chunk should be provided in bytes and must not exceed 2.5 megabytes (MB).",
  ).nullish(),
  "fileSize": z.number().int().describe(
    "Size of the file to be uploaded. The file size must not exceed 5 MB and should be provided in bytes.",
  ).nullish(),
  "numberOfChunks": z.number().int().describe(
    "Number of chunks to be uploaded. The maximum number of allowed chunks is 2.",
  ).nullish(),
});

const FileDetailsPropertiesCreate: z.ZodType = z.object({
  "chunkSize": z.number().int().nullish(),
  "fileSize": z.number().int().nullish(),
  "numberOfChunks": z.number().int().nullish(),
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

const FileDetailsProperties = z.looseObject({
  "createdOn": z.string().describe(
    "Time in UTC (ISO 8601 format) when file workspace was created.",
  ).nullish(),
  "chunkSize": z.number().int().describe(
    "Size of each chunk. The size of each chunk should be provided in bytes and must not exceed 2.5 megabytes (MB).",
  ).nullish(),
  "fileSize": z.number().int().describe(
    "Size of the file to be uploaded. The file size must not exceed 5 MB and should be provided in bytes.",
  ).nullish(),
  "numberOfChunks": z.number().int().describe(
    "Number of chunks to be uploaded. The maximum number of allowed chunks is 2.",
  ).nullish(),
});

const FileDetails = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("File Name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FileDetailsProperties.describe("Properties of the resource")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FileDetailsPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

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
  "fileWorkspaceName": z.string().describe("Path parameter fileWorkspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the file-workspace-file (path parameter fileName).",
  ).optional(),
  "properties": FileDetailsPropertiesInput.describe(
    "Properties of the resource",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Support/fileWorkspaces/files. Registered at `@swamp/azure/support/file-workspace-file`. */
export const model = {
  type: "@swamp/azure/support/file-workspace-file",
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
        "Microsoft.Support/fileWorkspaces/files as last read from Azure",
      schema: FileDetails,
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
      description: "A file-workspace-file found by list, named from its ARM ID",
      schema: FileDetails,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the file-workspace-file, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns details of a specific file in a work space.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the file-workspace-file is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List file-workspace-file resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "upload": {
      description: "This API allows you to upload content to a file",
      arguments: z.object({
        "content": z.string().describe("File Content in base64 encoded format")
          .nullish(),
        "chunkIndex": z.number().int().describe(
          "Index of the uploaded chunk (Index starts at 0)",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upload"], "upload", args, true),
    },
  },
};
