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

// Auto-generated extension model for @swamp/azure/insights/workbooktemplate
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/workbooktemplates.
 *
 * An Application Insights workbook template definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooktemplates/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-11-20",
      "2019-10-17-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooktemplates/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-11-20",
      "2019-10-17-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooktemplates/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-11-20",
      "2019-10-17-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooktemplates/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-11-20",
      "2019-10-17-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooktemplates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-11-20",
      "2019-10-17-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "workbooktemplates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooktemplates/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2020-11-20",
      "2019-10-17-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2020-03-01-preview",
        null,
      ],
      [
        "tags",
        "2020-11-20",
        null,
      ],
      [
        "location",
        "2020-11-20",
        null,
      ],
      [
        "properties",
        "2020-11-20",
        null,
      ],
      [
        "properties.priority",
        "2020-11-20",
        null,
      ],
      [
        "properties.author",
        "2020-11-20",
        null,
      ],
      [
        "properties.templateData",
        "2020-11-20",
        null,
      ],
      [
        "properties.galleries",
        "2020-11-20",
        null,
      ],
      [
        "properties.galleries[].name",
        "2020-11-20",
        null,
      ],
      [
        "properties.galleries[].category",
        "2020-11-20",
        null,
      ],
      [
        "properties.galleries[].type",
        "2020-11-20",
        null,
      ],
      [
        "properties.galleries[].order",
        "2020-11-20",
        null,
      ],
      [
        "properties.galleries[].resourceType",
        "2020-11-20",
        null,
      ],
      [
        "properties.localized",
        "2020-11-20",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WorkbookTemplateGalleryInput = z.object({
  "name": z.string().describe("Name of the workbook template in the gallery.")
    .nullish(),
  "category": z.string().describe("Category for the gallery.").nullish(),
  "type": z.string().describe(
    "Type of workbook supported by the workbook template.",
  ).nullish(),
  "order": z.number().int().describe(
    "Order of the template within the gallery.",
  ).nullish(),
  "resourceType": z.string().describe(
    "Azure resource type supported by the gallery.",
  ).nullish(),
});

const WorkbookTemplateLocalizedGalleryInput = z.object({
  "templateData": z.unknown().describe(
    "Valid JSON object containing workbook template payload.",
  ).nullish(),
  "galleries": z.array(WorkbookTemplateGalleryInput).describe(
    "Workbook galleries supported by the template.",
  ).nullish(),
});

const WorkbookTemplatePropertiesInput = z.object({
  "priority": z.number().int().describe(
    "Priority of the template. Determines which template to open when a workbook gallery is opened in viewer mode.",
  ).nullish(),
  "author": z.string().describe(
    "Information about the author of the workbook template.",
  ).nullish(),
  "templateData": z.unknown().describe(
    "Valid JSON object containing workbook template payload.",
  ),
  "galleries": z.array(WorkbookTemplateGalleryInput).describe(
    "Workbook galleries supported by the template.",
  ),
  "localized": z.record(
    z.string(),
    z.array(WorkbookTemplateLocalizedGalleryInput).nullable(),
  ).describe(
    "Key value pair of localized gallery. Each key is the locale code of languages supported by the Azure portal.",
  ).nullish(),
});

const WorkbookTemplateGalleryCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "category": z.string().nullish(),
  "type": z.string().nullish(),
  "order": z.number().int().nullish(),
  "resourceType": z.string().nullish(),
});

const WorkbookTemplateLocalizedGalleryCreate: z.ZodType = z.object({
  "templateData": z.unknown().nullish(),
  "galleries": z.array(WorkbookTemplateGalleryCreate).nullish(),
});

const WorkbookTemplatePropertiesCreate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "author": z.string().nullish(),
  "templateData": z.unknown().nullish(),
  "galleries": z.array(WorkbookTemplateGalleryCreate).nullish(),
  "localized": z.record(
    z.string(),
    z.array(WorkbookTemplateLocalizedGalleryCreate).nullable(),
  ).nullish(),
});

const WorkbookTemplateGalleryUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "category": z.string().nullish(),
  "type": z.string().nullish(),
  "order": z.number().int().nullish(),
  "resourceType": z.string().nullish(),
});

const WorkbookTemplateLocalizedGalleryUpdate: z.ZodType = z.object({
  "templateData": z.unknown().nullish(),
  "galleries": z.array(WorkbookTemplateGalleryUpdate).nullish(),
});

const WorkbookTemplatePropertiesUpdate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "author": z.string().nullish(),
  "templateData": z.unknown().nullish(),
  "galleries": z.array(WorkbookTemplateGalleryUpdate).nullish(),
  "localized": z.record(
    z.string(),
    z.array(WorkbookTemplateLocalizedGalleryUpdate).nullable(),
  ).nullish(),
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

const WorkbookTemplateGallery = z.looseObject({
  "name": z.string().describe("Name of the workbook template in the gallery.")
    .nullish(),
  "category": z.string().describe("Category for the gallery.").nullish(),
  "type": z.string().describe(
    "Type of workbook supported by the workbook template.",
  ).nullish(),
  "order": z.number().int().describe(
    "Order of the template within the gallery.",
  ).nullish(),
  "resourceType": z.string().describe(
    "Azure resource type supported by the gallery.",
  ).nullish(),
});

const WorkbookTemplateLocalizedGallery = z.looseObject({
  "templateData": z.unknown().describe(
    "Valid JSON object containing workbook template payload.",
  ).nullish(),
  "galleries": z.array(WorkbookTemplateGallery).describe(
    "Workbook galleries supported by the template.",
  ).nullish(),
});

const WorkbookTemplateProperties = z.looseObject({
  "priority": z.number().int().describe(
    "Priority of the template. Determines which template to open when a workbook gallery is opened in viewer mode.",
  ).nullish(),
  "author": z.string().describe(
    "Information about the author of the workbook template.",
  ).nullish(),
  "templateData": z.unknown().describe(
    "Valid JSON object containing workbook template payload.",
  ).nullish(),
  "galleries": z.array(WorkbookTemplateGallery).describe(
    "Workbook galleries supported by the template.",
  ).nullish(),
  "localized": z.record(
    z.string(),
    z.array(WorkbookTemplateLocalizedGallery).nullable(),
  ).describe(
    "Key value pair of localized gallery. Each key is the locale code of languages supported by the Azure portal.",
  ).nullish(),
});

const WorkbookTemplate = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Application Insights component resource.",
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
  "properties": WorkbookTemplateProperties.describe(
    "Metadata describing a workbook template for an Azure resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": WorkbookTemplatePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": WorkbookTemplatePropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the workbooktemplate (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": WorkbookTemplatePropertiesInput.describe(
    "Metadata describing a workbook template for an Azure resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Insights/workbooktemplates. Registered at `@swamp/azure/insights/workbooktemplate`. */
export const model = {
  type: "@swamp/azure/insights/workbooktemplate",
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
        "Microsoft.Insights/workbooktemplates as last read from Azure",
      schema: WorkbookTemplate,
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
      description: "A workbooktemplate found by list, named from its ARM ID",
      schema: WorkbookTemplate,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workbooktemplate, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a single workbook template by its resourceName.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workbooktemplate is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a workbook template that has already been added.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a workbook template.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workbooktemplate resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
          "listByResourceGroup",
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
