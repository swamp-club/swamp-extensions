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

// Auto-generated extension model for @swamp/azure/blueprint/blueprint-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Blueprint/blueprints/versions.
 *
 * Get a published version of a blueprint definition.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprints/{blueprintName}/versions/{versionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprints/{blueprintName}/versions/{versionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprints/{blueprintName}/versions/{versionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprints/{blueprintName}/versions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Blueprint",
    "resourceType": "blueprints/versions",
    "instancePath":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprints/{blueprintName}/versions/{versionId}",
    "pathParams": {
      "resourceScope": "resourceScope",
      "blueprintName": "blueprintName",
      "versionId": "name",
    },
    "knownApiVersions": [
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ParameterDefinitionMetadataInput = z.object({
  "displayName": z.string().describe(
    "DisplayName of this parameter/resourceGroup.",
  ).nullish(),
  "description": z.string().describe(
    "Description of this parameter/resourceGroup.",
  ).nullish(),
  "strongType": z.string().describe(
    "StrongType for UI to render rich experience during blueprint assignment. Supported strong types are resourceType, principalId and location.",
  ).nullish(),
});

const ParameterDefinitionInput = z.object({
  "type": z.string().describe(
    "Allowed data types for Resource Manager template parameters. Known values: string, array, bool, int, object, secureObject, secureString.",
  ),
  "metadata": ParameterDefinitionMetadataInput.describe(
    "User-friendly properties for this parameter.",
  ).nullish(),
  "defaultValue": z.unknown().describe("Default Value for this parameter.")
    .nullish(),
  "allowedValues": z.array(z.unknown()).describe(
    "Array of allowed values for this parameter.",
  ).nullish(),
});

const ResourceGroupDefinitionInput = z.object({
  "name": z.string().describe(
    "Name of this resourceGroup. Leave empty if the resource group name will be specified during the blueprint assignment.",
  ).nullish(),
  "location": z.string().describe(
    "Location of this resourceGroup. Leave empty if the resource group location will be specified during the blueprint assignment.",
  ).nullish(),
  "metadata": ParameterDefinitionMetadataInput.describe(
    "User-friendly properties for this resource group.",
  ).nullish(),
  "dependsOn": z.array(z.string()).describe(
    "Artifacts which need to be deployed before this resource group.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags to be assigned to this resource group.",
  ).nullish(),
});

const PublishedBlueprintPropertiesInput = z.object({
  "displayName": z.string().describe("One-liner string explain this resource.")
    .nullish(),
  "description": z.string().describe("Multi-line explain this resource.")
    .nullish(),
  "targetScope": z.string().describe(
    "The scope where this blueprint definition can be assigned. Known values: subscription, managementGroup.",
  ).nullish(),
  "parameters": z.record(z.string(), ParameterDefinitionInput.nullable())
    .describe("Parameters required by this blueprint definition.").nullish(),
  "resourceGroups": z.record(
    z.string(),
    ResourceGroupDefinitionInput.nullable(),
  ).describe(
    "Resource group placeholders defined by this blueprint definition.",
  ).nullish(),
  "blueprintName": z.string().describe(
    "Name of the published blueprint definition.",
  ).nullish(),
  "changeNotes": z.string().describe("Version-specific change notes.")
    .nullish(),
});

const ParameterDefinitionMetadataCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "strongType": z.string().nullish(),
});

const ParameterDefinitionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "metadata": ParameterDefinitionMetadataCreate.nullish(),
  "defaultValue": z.unknown().nullish(),
  "allowedValues": z.array(z.unknown()).nullish(),
});

const ResourceGroupDefinitionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "metadata": ParameterDefinitionMetadataCreate.nullish(),
  "dependsOn": z.array(z.string()).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const PublishedBlueprintPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "targetScope": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterDefinitionCreate.nullable())
    .nullish(),
  "resourceGroups": z.record(
    z.string(),
    ResourceGroupDefinitionCreate.nullable(),
  ).nullish(),
  "blueprintName": z.string().nullish(),
  "changeNotes": z.string().nullish(),
});

const BlueprintStatus = z.looseObject({
  "timeCreated": z.string().describe(
    "Creation time of this blueprint definition.",
  ).nullish(),
  "lastModified": z.string().describe(
    "Last modified time of this blueprint definition.",
  ).nullish(),
});

const ParameterDefinitionMetadata = z.looseObject({
  "displayName": z.string().describe(
    "DisplayName of this parameter/resourceGroup.",
  ).nullish(),
  "description": z.string().describe(
    "Description of this parameter/resourceGroup.",
  ).nullish(),
  "strongType": z.string().describe(
    "StrongType for UI to render rich experience during blueprint assignment. Supported strong types are resourceType, principalId and location.",
  ).nullish(),
});

const ParameterDefinition = z.looseObject({
  "type": z.string().describe(
    "Allowed data types for Resource Manager template parameters.",
  ).nullish(),
  "metadata": ParameterDefinitionMetadata.describe(
    "User-friendly properties for this parameter.",
  ).nullish(),
  "defaultValue": z.unknown().describe("Default Value for this parameter.")
    .nullish(),
  "allowedValues": z.array(z.unknown()).describe(
    "Array of allowed values for this parameter.",
  ).nullish(),
});

const ResourceGroupDefinition = z.looseObject({
  "name": z.string().describe(
    "Name of this resourceGroup. Leave empty if the resource group name will be specified during the blueprint assignment.",
  ).nullish(),
  "location": z.string().describe(
    "Location of this resourceGroup. Leave empty if the resource group location will be specified during the blueprint assignment.",
  ).nullish(),
  "metadata": ParameterDefinitionMetadata.describe(
    "User-friendly properties for this resource group.",
  ).nullish(),
  "dependsOn": z.array(z.string()).describe(
    "Artifacts which need to be deployed before this resource group.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags to be assigned to this resource group.",
  ).nullish(),
});

const PublishedBlueprintProperties = z.looseObject({
  "displayName": z.string().describe("One-liner string explain this resource.")
    .nullish(),
  "description": z.string().describe("Multi-line explain this resource.")
    .nullish(),
  "status": BlueprintStatus.describe(
    "Status of the blueprint. This field is readonly.",
  ).nullish(),
  "targetScope": z.string().describe(
    "The scope where this blueprint definition can be assigned.",
  ).nullish(),
  "parameters": z.record(z.string(), ParameterDefinition.nullable()).describe(
    "Parameters required by this blueprint definition.",
  ).nullish(),
  "resourceGroups": z.record(z.string(), ResourceGroupDefinition.nullable())
    .describe(
      "Resource group placeholders defined by this blueprint definition.",
    ).nullish(),
  "blueprintName": z.string().describe(
    "Name of the published blueprint definition.",
  ).nullish(),
  "changeNotes": z.string().describe("Version-specific change notes.")
    .nullish(),
});

const PublishedBlueprint = z.looseObject({
  "id": z.string().describe("String Id used to locate any resource on Azure.")
    .nullish(),
  "type": z.string().describe("Type of this resource.").nullish(),
  "name": z.string().describe("Name of this resource.").nullish(),
  "properties": PublishedBlueprintProperties.describe(
    "Detailed properties for published blueprint.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PublishedBlueprintPropertiesCreate.nullish(),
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
  "resourceScope": z.string().describe(
    "Resource ID this blueprint-version applies to (path parameter resourceScope).",
  ).optional(),
  "blueprintName": z.string().describe("Path parameter blueprintName.")
    .optional(),
  "name": z.string().describe(
    "Name of the blueprint-version (path parameter versionId).",
  ).optional(),
  "properties": PublishedBlueprintPropertiesInput.describe(
    "Detailed properties for published blueprint.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Blueprint/blueprints/versions. Registered at `@swamp/azure/blueprint/blueprint-version`. */
export const model = {
  type: "@swamp/azure/blueprint/blueprint-version",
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
        "Microsoft.Blueprint/blueprints/versions as last read from Azure",
      schema: PublishedBlueprint,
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
      description: "A blueprint-version found by list, named from its ARM ID",
      schema: PublishedBlueprint,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the blueprint-version, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a published version of a blueprint definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the blueprint-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a published version of a blueprint definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List blueprint-version resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
