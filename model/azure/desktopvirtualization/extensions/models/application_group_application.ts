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

// Auto-generated extension model for @swamp/azure/desktopvirtualization/application-group-application
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DesktopVirtualization/applicationGroups/applications.
 *
 * Schema for Application properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/applicationGroups/{applicationGroupName}/applications/{applicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/applicationGroups/{applicationGroupName}/applications/{applicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/applicationGroups/{applicationGroupName}/applications/{applicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/applicationGroups/{applicationGroupName}/applications/{applicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/applicationGroups/{applicationGroupName}/applications",
    "lro": false,
    "query": [
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "isDescending",
        "wire": "isDescending",
      },
      {
        "arg": "initialSkip",
        "wire": "initialSkip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DesktopVirtualization",
    "resourceType": "applicationGroups/applications",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/applicationGroups/{applicationGroupName}/applications/{applicationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "applicationGroupName": "applicationGroupName",
      "applicationName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-16",
        null,
      ],
      [
        "properties",
        "2021-07-12",
        null,
      ],
      [
        "properties.description",
        "2021-07-12",
        null,
      ],
      [
        "properties.friendlyName",
        "2021-07-12",
        null,
      ],
      [
        "properties.filePath",
        "2021-07-12",
        null,
      ],
      [
        "properties.msixPackageFamilyName",
        "2021-07-12",
        null,
      ],
      [
        "properties.msixPackageApplicationId",
        "2021-07-12",
        null,
      ],
      [
        "properties.applicationType",
        "2021-07-12",
        null,
      ],
      [
        "properties.shortcutsExtension",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.shortcutsExtension.putShortcutOnDesktop",
        "2026-04-16",
        null,
      ],
      [
        "properties.commandLineSetting",
        "2021-07-12",
        null,
      ],
      [
        "properties.commandLineArguments",
        "2021-07-12",
        null,
      ],
      [
        "properties.showInPortal",
        "2021-07-12",
        null,
      ],
      [
        "properties.iconPath",
        "2021-07-12",
        null,
      ],
      [
        "properties.iconIndex",
        "2021-07-12",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ShortcutsExtensionInput = z.object({
  "putShortcutOnDesktop": z.boolean().describe(
    "Indicates whether to create a desktop shortcut for the remote application.",
  ).nullish(),
});

const ApplicationPropertiesInput = z.object({
  "description": z.string().describe("Description of Application.").nullish(),
  "friendlyName": z.string().describe("Friendly name of Application.")
    .nullish(),
  "filePath": z.string().describe(
    "Specifies a path for the executable file for the application.",
  ).nullish(),
  "msixPackageFamilyName": z.string().describe(
    "Specifies the package family name for MSIX applications Set at create; cannot change.",
  ).nullish(),
  "msixPackageApplicationId": z.string().describe(
    "Specifies the package application Id for MSIX applications Set at create; cannot change.",
  ).nullish(),
  "applicationType": z.string().describe(
    "Resource Type of Application. Known values: InBuilt, MsixApplication. Set at create; cannot change.",
  ).nullish(),
  "shortcutsExtension": ShortcutsExtensionInput.describe(
    "Additional shortcut settings for the remote application.",
  ).nullish(),
  "commandLineSetting": z.string().describe(
    "Specifies whether this published application can be launched with command line arguments provided by the client, command line arguments specified at publish time, or no command line arguments at all. Known values: DoNotAllow, Allow, Require.",
  ),
  "commandLineArguments": z.string().describe(
    "Command Line Arguments for Application.",
  ).nullish(),
  "showInPortal": z.boolean().describe(
    "Specifies whether to show the RemoteApp program in the RD Web Access server.",
  ).nullish(),
  "iconPath": z.string().describe("Path to icon.").nullish(),
  "iconIndex": z.number().int().describe("Index of the icon.").nullish(),
});

const ShortcutsExtensionCreate: z.ZodType = z.object({
  "putShortcutOnDesktop": z.boolean().nullish(),
});

const ApplicationPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "friendlyName": z.string().nullish(),
  "filePath": z.string().nullish(),
  "msixPackageFamilyName": z.string().nullish(),
  "msixPackageApplicationId": z.string().nullish(),
  "applicationType": z.string().nullish(),
  "shortcutsExtension": ShortcutsExtensionCreate.nullish(),
  "commandLineSetting": z.string().nullish(),
  "commandLineArguments": z.string().nullish(),
  "showInPortal": z.boolean().nullish(),
  "iconPath": z.string().nullish(),
  "iconIndex": z.number().int().nullish(),
});

const ShortcutsExtensionUpdate: z.ZodType = z.object({
  "putShortcutOnDesktop": z.boolean().nullish(),
});

const ApplicationPatchPropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "friendlyName": z.string().nullish(),
  "filePath": z.string().nullish(),
  "commandLineSetting": z.string().nullish(),
  "commandLineArguments": z.string().nullish(),
  "showInPortal": z.boolean().nullish(),
  "iconPath": z.string().nullish(),
  "iconIndex": z.number().int().nullish(),
  "msixPackageFamilyName": z.string().nullish(),
  "msixPackageApplicationId": z.string().nullish(),
  "applicationType": z.string().nullish(),
  "shortcutsExtension": ShortcutsExtensionUpdate.nullish(),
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

const ShortcutsExtension = z.looseObject({
  "putShortcutOnDesktop": z.boolean().describe(
    "Indicates whether to create a desktop shortcut for the remote application.",
  ).nullish(),
});

const ApplicationProperties = z.looseObject({
  "objectId": z.string().describe("ObjectId of Application. (internal use)")
    .nullish(),
  "description": z.string().describe("Description of Application.").nullish(),
  "friendlyName": z.string().describe("Friendly name of Application.")
    .nullish(),
  "filePath": z.string().describe(
    "Specifies a path for the executable file for the application.",
  ).nullish(),
  "msixPackageFamilyName": z.string().describe(
    "Specifies the package family name for MSIX applications",
  ).nullish(),
  "msixPackageApplicationId": z.string().describe(
    "Specifies the package application Id for MSIX applications",
  ).nullish(),
  "applicationType": z.string().describe("Resource Type of Application.")
    .nullish(),
  "shortcutsExtension": ShortcutsExtension.describe(
    "Additional shortcut settings for the remote application.",
  ).nullish(),
  "commandLineSetting": z.string().describe(
    "Specifies whether this published application can be launched with command line arguments provided by the client, command line arguments specified at publish time, or no command line arguments at all.",
  ).nullish(),
  "commandLineArguments": z.string().describe(
    "Command Line Arguments for Application.",
  ).nullish(),
  "showInPortal": z.boolean().describe(
    "Specifies whether to show the RemoteApp program in the RD Web Access server.",
  ).nullish(),
  "iconPath": z.string().describe("Path to icon.").nullish(),
  "iconIndex": z.number().int().describe("Index of the icon.").nullish(),
  "iconHash": z.string().describe("Hash of the icon.").nullish(),
  "iconContent": z.string().describe(
    "the icon a 64 bit string as a byte array.",
  ).nullish(),
});

const Application = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the application within the specified application group",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ApplicationProperties.describe(
    "Detailed properties for Application",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ApplicationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ApplicationPatchPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "applicationGroupName": z.string().describe(
    "Path parameter applicationGroupName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the application-group-application (path parameter applicationName).",
  ).optional(),
  "properties": z.object({
    "description": z.string().describe("Description of Application.").nullish(),
    "friendlyName": z.string().describe("Friendly name of Application.")
      .nullish(),
    "filePath": z.string().describe(
      "Specifies a path for the executable file for the application.",
    ).nullish(),
    "msixPackageFamilyName": z.string().describe(
      "Specifies the package family name for MSIX applications Set at create; cannot change.",
    ).nullish(),
    "msixPackageApplicationId": z.string().describe(
      "Specifies the package application Id for MSIX applications Set at create; cannot change.",
    ).nullish(),
    "applicationType": z.string().describe(
      "Resource Type of Application. Known values: InBuilt, MsixApplication. Set at create; cannot change.",
    ).nullish(),
    "shortcutsExtension": ShortcutsExtensionInput.describe(
      "Additional shortcut settings for the remote application.",
    ).nullish(),
    "commandLineSetting": z.string().describe(
      "Specifies whether this published application can be launched with command line arguments provided by the client, command line arguments specified at publish time, or no command line arguments at all. Known values: DoNotAllow, Allow, Require.",
    ).nullish(),
    "commandLineArguments": z.string().describe(
      "Command Line Arguments for Application.",
    ).nullish(),
    "showInPortal": z.boolean().describe(
      "Specifies whether to show the RemoteApp program in the RD Web Access server.",
    ).nullish(),
    "iconPath": z.string().describe("Path to icon.").nullish(),
    "iconIndex": z.number().int().describe("Index of the icon.").nullish(),
  }).describe("Detailed properties for Application").nullish(),
});

/** Swamp extension model for Microsoft.DesktopVirtualization/applicationGroups/applications. Registered at `@swamp/azure/desktopvirtualization/application-group-application`. */
export const model = {
  type: "@swamp/azure/desktopvirtualization/application-group-application",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DesktopVirtualization/applicationGroups/applications as last read from Azure",
      schema: Application,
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
        "A application-group-application found by list, named from its ARM ID",
      schema: Application,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the application-group-application, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the application-group-application is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Remove an application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List application-group-application resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "pageSize": z.number().int().describe("Number of items per page.")
          .optional(),
        "isDescending": z.boolean().describe(
          "Indicates whether the collection is descending.",
        ).optional(),
        "initialSkip": z.number().int().describe(
          "Initial number of items to skip.",
        ).optional(),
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
