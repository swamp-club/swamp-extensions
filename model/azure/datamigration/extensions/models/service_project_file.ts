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

// Auto-generated extension model for @swamp/azure/datamigration/service-project-file
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataMigration/services/projects/files.
 *
 * A file resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/files/{fileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/files/{fileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/files/{fileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/files/{fileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/files",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
    ],
  },
  "read": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/files/{fileName}/read",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
    ],
  },
  "readWrite": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/files/{fileName}/readwrite",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataMigration",
    "resourceType": "services/projects/files",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.DataMigration/services/{serviceName}/projects/{projectName}/files/{fileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "groupName": "groupName",
      "serviceName": "serviceName",
      "projectName": "projectName",
      "fileName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-06-30",
      "2025-03-15-preview",
      "2023-07-15-preview",
      "2022-03-30-preview",
      "2022-01-30-preview",
      "2021-10-30-preview",
      "2021-06-30",
      "2018-07-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties",
        "2021-06-30",
        null,
      ],
      [
        "properties.extension",
        "2021-06-30",
        null,
      ],
      [
        "properties.filePath",
        "2021-06-30",
        null,
      ],
      [
        "properties.mediaType",
        "2021-06-30",
        null,
      ],
      [
        "etag",
        "2021-06-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ProjectFilePropertiesInput = z.object({
  "extension": z.string().describe(
    "Optional File extension. If submitted it should not have a leading period and must match the extension from filePath.",
  ).nullish(),
  "filePath": z.string().describe(
    "Relative path of this file resource. This property can be set when creating or updating the file resource.",
  ).nullish(),
  "mediaType": z.string().describe(
    "File content type. This property can be modified to reflect the file content type.",
  ).nullish(),
});

const ProjectFilePropertiesCreate: z.ZodType = z.object({
  "extension": z.string().nullish(),
  "filePath": z.string().nullish(),
  "mediaType": z.string().nullish(),
});

const ProjectFilePropertiesUpdate: z.ZodType = z.object({
  "extension": z.string().nullish(),
  "filePath": z.string().nullish(),
  "mediaType": z.string().nullish(),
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

const ProjectFileProperties = z.looseObject({
  "extension": z.string().describe(
    "Optional File extension. If submitted it should not have a leading period and must match the extension from filePath.",
  ).nullish(),
  "filePath": z.string().describe(
    "Relative path of this file resource. This property can be set when creating or updating the file resource.",
  ).nullish(),
  "lastModified": z.string().describe("Modification DateTime.").nullish(),
  "mediaType": z.string().describe(
    "File content type. This property can be modified to reflect the file content type.",
  ).nullish(),
  "size": z.number().int().describe("File size.").nullish(),
});

const ProjectFile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the File").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProjectFileProperties.describe("Custom file properties")
    .nullish(),
  "etag": z.string().describe(
    "HTTP strong entity tag value. This is ignored if submitted.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProjectFilePropertiesCreate.nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ProjectFilePropertiesUpdate.nullish(),
  "etag": z.string().nullish(),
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
  "groupName": z.string().describe("Path parameter groupName.").optional(),
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the service-project-file (path parameter fileName).",
  ).optional(),
  "properties": ProjectFilePropertiesInput.describe("Custom file properties")
    .nullish(),
  "etag": z.string().describe(
    "HTTP strong entity tag value. This is ignored if submitted.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataMigration/services/projects/files. Registered at `@swamp/azure/datamigration/service-project-file`. */
export const model = {
  type: "@swamp/azure/datamigration/service-project-file",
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
        "Microsoft.DataMigration/services/projects/files as last read from Azure",
      schema: ProjectFile,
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
        "A service-project-file found by list, named from its ARM ID",
      schema: ProjectFile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-project-file, or converge it to the definition (PUT is idempotent).",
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
      description:
        "The files resource is a nested, proxy-only resource representing a file stored under the project resource. This method retrieves information about a file.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-project-file is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "This method updates an existing file.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "This method deletes a file.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-project-file resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "read": {
      description:
        "This method is used for requesting storage information using which contents of the file can be downloaded.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["read"], "read", args, true),
    },
    "readWrite": {
      description:
        "This method is used for requesting information for reading and writing the file content.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["readWrite"], "readWrite", args, true),
    },
  },
};
