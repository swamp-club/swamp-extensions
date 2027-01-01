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

// Auto-generated extension model for @swamp/azure/devcenter/project-catalog-image-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevCenter/projects/catalogs/imageDefinitions.
 *
 * Represents a definition for an Image.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/catalogs/{catalogName}/imageDefinitions/{imageDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
    ],
  },
  "list:listByProjectCatalog": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/catalogs/{catalogName}/imageDefinitions",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
    ],
  },
  "getErrorDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/catalogs/{catalogName}/imageDefinitions/{imageDefinitionName}/getErrorDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
    ],
  },
  "buildImage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/catalogs/{catalogName}/imageDefinitions/{imageDefinitionName}/buildImage",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevCenter",
    "resourceType": "projects/catalogs/imageDefinitions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/catalogs/{catalogName}/imageDefinitions/{imageDefinitionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "catalogName": "catalogName",
      "imageDefinitionName": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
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

const ImageReference = z.looseObject({
  "id": z.string().describe(
    "Image ID, or Image version ID. When Image ID is provided, its latest version will be used.",
  ).nullish(),
  "exactVersion": z.string().describe(
    "The actual version of the image after use. When id references a gallery image latest version, this will indicate the actual version in use.",
  ).nullish(),
});

const LatestImageBuild = z.looseObject({
  "name": z.string().describe("Identifier of a build.").nullish(),
  "startTime": z.string().describe("Start time of the task group.").nullish(),
  "endTime": z.string().describe("End time of the task group.").nullish(),
  "status": z.string().describe("The state of an Image Definition Build.")
    .nullish(),
});

const ImageValidationErrorDetails = z.looseObject({
  "code": z.string().describe("An identifier for the error.").nullish(),
  "message": z.string().describe("A message describing the error.").nullish(),
});

const DefinitionParametersItem = z.looseObject({
  "name": z.string().describe("Name of the parameter.").nullish(),
  "value": z.string().describe("value of the parameter.").nullish(),
});

const CustomizationTaskInstance = z.looseObject({
  "name": z.string().describe("Name of the task.").nullish(),
  "parameters": z.array(DefinitionParametersItem).describe(
    "Parameters for the task.",
  ).nullish(),
  "displayName": z.string().describe(
    "Display name to help differentiate multiple instances of the same task.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().describe(
    "Timeout, in seconds. Overrides any timeout provided on the task definition.",
  ).nullish(),
  "condition": z.string().describe(
    "An expression that must evaluate to true in order for the task to run.",
  ).nullish(),
});

const ImageDefinitionReference = z.looseObject({
  "imageDefinition": z.string().describe(
    "Name of the referenced Image Definition.",
  ).nullish(),
  "parameters": z.array(DefinitionParametersItem).describe(
    "Parameters for the referenced Image Definition.",
  ).nullish(),
});

const ImageDefinitionProperties = z.looseObject({
  "imageReference": ImageReference.describe("Image reference information.")
    .nullish(),
  "fileUrl": z.string().describe(
    "The URL to the repository file containing the image definition.",
  ).nullish(),
  "latestBuild": LatestImageBuild.describe("Details about the latest build.")
    .nullish(),
  "imageValidationStatus": z.string().describe(
    "Validation status of the configured image.",
  ).nullish(),
  "imageValidationErrorDetails": ImageValidationErrorDetails.describe(
    "Details for image validator error. Populated when the image validation is not successful.",
  ).nullish(),
  "validationStatus": z.string().describe(
    "Validation status for the Image Definition.",
  ).nullish(),
  "activeImageReference": ImageReference.describe(
    "Image reference information for the currently active image (only populated during updates).",
  ).nullish(),
  "autoImageBuild": z.string().describe(
    "Indicates if automatic image builds will be triggered for image definition updates",
  ).nullish(),
  "tasks": z.array(CustomizationTaskInstance).describe(
    "Tasks to run at Dev Box provisioning time.",
  ).nullish(),
  "userTasks": z.array(CustomizationTaskInstance).describe(
    "Tasks to run when a user first logs into a Dev Box.",
  ).nullish(),
  "extends": ImageDefinitionReference.describe(
    "Another Image Definition that this one extends.",
  ).nullish(),
});

const ImageDefinition = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Image Definition.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ImageDefinitionProperties.describe(
    "Image Definition properties",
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
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "catalogName": z.string().describe("Path parameter catalogName.").optional(),
  "name": z.string().describe(
    "Name of the project-catalog-image-definition (path parameter imageDefinitionName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DevCenter/projects/catalogs/imageDefinitions. Registered at `@swamp/azure/devcenter/project-catalog-image-definition`. */
export const model = {
  type: "@swamp/azure/devcenter/project-catalog-image-definition",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, projectName, catalogName, name",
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
        "Microsoft.DevCenter/projects/catalogs/imageDefinitions as last read from Azure",
      schema: ImageDefinition,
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
        "A project-catalog-image-definition found by list, named from its ARM ID",
      schema: ImageDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets an Image Definition from the catalog.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the project-catalog-image-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List project-catalog-image-definition resources; each is stored as an item named from its ARM ID. Operations: listByProjectCatalog.",
      arguments: z.object({
        listOperation: z.enum(["listByProjectCatalog"]).default(
          "listByProjectCatalog",
        )
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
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
    "getErrorDetails": {
      description: "Gets Image Definition error details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getErrorDetails"],
          "getErrorDetails",
          args,
          false,
        ),
    },
    "buildImage": {
      description: "Builds an image for the specified Image Definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["buildImage"],
          "buildImage",
          args,
          true,
        ),
    },
  },
};
