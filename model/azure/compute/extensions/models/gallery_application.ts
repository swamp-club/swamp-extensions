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

// Auto-generated extension model for @swamp/azure/compute/gallery-application
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/galleries/applications.
 *
 * Specifies information about the gallery Application Definition that you want to create or update.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{galleryApplicationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{galleryApplicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{galleryApplicationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{galleryApplicationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "list:listByGallery": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "galleries/applications",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{galleryApplicationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "galleryName": "galleryName",
      "galleryApplicationName": "name",
    },
    "knownApiVersions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-10-01",
      "2021-07-01",
      "2020-09-30",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties.customActions",
        "2022-03-03",
        null,
      ],
      [
        "properties.customActions[].name",
        "2022-03-03",
        null,
      ],
      [
        "properties.customActions[].script",
        "2022-03-03",
        null,
      ],
      [
        "properties.customActions[].description",
        "2022-03-03",
        null,
      ],
      [
        "properties.customActions[].parameters",
        "2022-03-03",
        null,
      ],
      [
        "properties.customActions[].parameters[].name",
        "2022-03-03",
        null,
      ],
      [
        "properties.customActions[].parameters[].required",
        "2022-03-03",
        null,
      ],
      [
        "properties.customActions[].parameters[].type",
        "2022-03-03",
        null,
      ],
      [
        "properties.customActions[].parameters[].defaultValue",
        "2022-03-03",
        null,
      ],
      [
        "properties.customActions[].parameters[].description",
        "2022-03-03",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GalleryApplicationCustomActionParameterInput = z.object({
  "name": z.string().describe(
    "The name of the custom action.  Must be unique within the Gallery Application Version.",
  ),
  "required": z.boolean().describe(
    "Indicates whether this parameter must be passed when running the custom action.",
  ).nullish(),
  "type": z.enum(["String", "ConfigurationDataBlob", "LogOutputBlob"]).describe(
    "Specifies the type of the custom action parameter. Possible values are: String, ConfigurationDataBlob or LogOutputBlob",
  ).nullish(),
  "defaultValue": z.string().describe(
    "The default value of the parameter.  Only applies to string types",
  ).nullish(),
  "description": z.string().describe(
    "A description to help users understand what this parameter means",
  ).nullish(),
});

const GalleryApplicationCustomActionInput = z.object({
  "name": z.string().describe(
    "The name of the custom action.  Must be unique within the Gallery Application Version.",
  ),
  "script": z.string().describe(
    "The script to run when executing this custom action.",
  ),
  "description": z.string().describe(
    "Description to help the users understand what this custom action does.",
  ).nullish(),
  "parameters": z.array(GalleryApplicationCustomActionParameterInput).describe(
    "The parameters that this custom action uses",
  ).nullish(),
});

const GalleryApplicationPropertiesInput = z.object({
  "description": z.string().describe(
    "The description of this gallery Application Definition resource. This property is updatable.",
  ).nullish(),
  "eula": z.string().describe(
    "The Eula agreement for the gallery Application Definition.",
  ).nullish(),
  "privacyStatementUri": z.string().describe("The privacy statement uri.")
    .nullish(),
  "releaseNoteUri": z.string().describe("The release note uri.").nullish(),
  "endOfLifeDate": z.string().describe(
    "The end of life date of the gallery Application Definition. This property can be used for decommissioning purposes. This property is updatable.",
  ).nullish(),
  "supportedOSType": z.enum(["Windows", "Linux"]).describe(
    "This property allows you to specify the supported type of the OS that application is built for. Possible values are: **Windows,** **Linux.**",
  ),
  "customActions": z.array(GalleryApplicationCustomActionInput).describe(
    "A list of custom actions that can be performed with all of the Gallery Application Versions within this Gallery Application.",
  ).nullish(),
});

const GalleryApplicationCustomActionParameterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "required": z.boolean().nullish(),
  "type": z.string().nullish(),
  "defaultValue": z.string().nullish(),
  "description": z.string().nullish(),
});

const GalleryApplicationCustomActionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "script": z.string().nullish(),
  "description": z.string().nullish(),
  "parameters": z.array(GalleryApplicationCustomActionParameterCreate)
    .nullish(),
});

const GalleryApplicationPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "eula": z.string().nullish(),
  "privacyStatementUri": z.string().nullish(),
  "releaseNoteUri": z.string().nullish(),
  "endOfLifeDate": z.string().nullish(),
  "supportedOSType": z.string().nullish(),
  "customActions": z.array(GalleryApplicationCustomActionCreate).nullish(),
});

const GalleryApplicationCustomActionParameterUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "required": z.boolean().nullish(),
  "type": z.string().nullish(),
  "defaultValue": z.string().nullish(),
  "description": z.string().nullish(),
});

const GalleryApplicationCustomActionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "script": z.string().nullish(),
  "description": z.string().nullish(),
  "parameters": z.array(GalleryApplicationCustomActionParameterUpdate)
    .nullish(),
});

const GalleryApplicationPropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "eula": z.string().nullish(),
  "privacyStatementUri": z.string().nullish(),
  "releaseNoteUri": z.string().nullish(),
  "endOfLifeDate": z.string().nullish(),
  "supportedOSType": z.string().nullish(),
  "customActions": z.array(GalleryApplicationCustomActionUpdate).nullish(),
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

const GalleryApplicationCustomActionParameter = z.looseObject({
  "name": z.string().describe(
    "The name of the custom action.  Must be unique within the Gallery Application Version.",
  ).nullish(),
  "required": z.boolean().describe(
    "Indicates whether this parameter must be passed when running the custom action.",
  ).nullish(),
  "type": z.string().describe(
    "Specifies the type of the custom action parameter. Possible values are: String, ConfigurationDataBlob or LogOutputBlob",
  ).nullish(),
  "defaultValue": z.string().describe(
    "The default value of the parameter.  Only applies to string types",
  ).nullish(),
  "description": z.string().describe(
    "A description to help users understand what this parameter means",
  ).nullish(),
});

const GalleryApplicationCustomAction = z.looseObject({
  "name": z.string().describe(
    "The name of the custom action.  Must be unique within the Gallery Application Version.",
  ).nullish(),
  "script": z.string().describe(
    "The script to run when executing this custom action.",
  ).nullish(),
  "description": z.string().describe(
    "Description to help the users understand what this custom action does.",
  ).nullish(),
  "parameters": z.array(GalleryApplicationCustomActionParameter).describe(
    "The parameters that this custom action uses",
  ).nullish(),
});

const GalleryApplicationProperties = z.looseObject({
  "description": z.string().describe(
    "The description of this gallery Application Definition resource. This property is updatable.",
  ).nullish(),
  "eula": z.string().describe(
    "The Eula agreement for the gallery Application Definition.",
  ).nullish(),
  "privacyStatementUri": z.string().describe("The privacy statement uri.")
    .nullish(),
  "releaseNoteUri": z.string().describe("The release note uri.").nullish(),
  "endOfLifeDate": z.string().describe(
    "The end of life date of the gallery Application Definition. This property can be used for decommissioning purposes. This property is updatable.",
  ).nullish(),
  "supportedOSType": z.string().describe(
    "This property allows you to specify the supported type of the OS that application is built for. Possible values are: **Windows,** **Linux.**",
  ).nullish(),
  "customActions": z.array(GalleryApplicationCustomAction).describe(
    "A list of custom actions that can be performed with all of the Gallery Application Versions within this Gallery Application.",
  ).nullish(),
});

const GalleryApplication = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the gallery Application Definition to be retrieved.",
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
  "properties": GalleryApplicationProperties.describe(
    "Describes the properties of a gallery Application Definition.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": GalleryApplicationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": GalleryApplicationPropertiesUpdate.nullish(),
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
  "galleryName": z.string().describe("Path parameter galleryName.").optional(),
  "name": z.string().describe(
    "Name of the gallery-application (path parameter galleryApplicationName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": GalleryApplicationPropertiesInput.describe(
    "Describes the properties of a gallery Application Definition.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/galleries/applications. Registered at `@swamp/azure/compute/gallery-application`. */
export const model = {
  type: "@swamp/azure/compute/gallery-application",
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
        "Microsoft.Compute/galleries/applications as last read from Azure",
      schema: GalleryApplication,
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
      description: "A gallery-application found by list, named from its ARM ID",
      schema: GalleryApplication,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the gallery-application, or converge it to the definition (PUT is idempotent).",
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
        "Retrieves information about a gallery Application Definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the gallery-application is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a gallery Application Definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a gallery Application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gallery-application resources; each is stored as an item named from its ARM ID. Operations: listByGallery.",
      arguments: z.object({
        listOperation: z.enum(["listByGallery"]).default("listByGallery")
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
