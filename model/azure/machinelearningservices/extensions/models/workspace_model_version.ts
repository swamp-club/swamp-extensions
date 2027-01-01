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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-model-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/models/versions.
 *
 * Azure Resource Manager resource envelope.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/models/{name}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/models/{name}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/models/{name}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/models/{name}/versions",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$orderBy",
        "wire": "$orderBy",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "version",
        "wire": "version",
      },
      {
        "arg": "description",
        "wire": "description",
      },
      {
        "arg": "offset",
        "wire": "offset",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "feed",
        "wire": "feed",
      },
      {
        "arg": "listViewType",
        "wire": "listViewType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
  },
  "publish": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/models/{name}/versions/{version}/publish",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "destinationName",
        "wire": "destinationName",
      },
      {
        "arg": "destinationVersion",
        "wire": "destinationVersion",
      },
      {
        "arg": "registryName",
        "wire": "registryName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
    ],
  },
  "package": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/models/{name}/versions/{version}/package",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "baseEnvironmentSource",
        "wire": "baseEnvironmentSource",
      },
      {
        "arg": "environmentVariables",
        "wire": "environmentVariables",
      },
      {
        "arg": "inferencingServer",
        "wire": "inferencingServer",
      },
      {
        "arg": "inputs",
        "wire": "inputs",
      },
      {
        "arg": "modelConfiguration",
        "wire": "modelConfiguration",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "targetEnvironmentId",
        "wire": "targetEnvironmentId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/models/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/models/{name}/versions/{version}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "name": "modelName",
      "version": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2021-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.description",
        "2022-05-01",
        null,
      ],
      [
        "properties.properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.tags",
        "2022-05-01",
        null,
      ],
      [
        "properties.isAnonymous",
        "2022-05-01",
        null,
      ],
      [
        "properties.isArchived",
        "2022-05-01",
        null,
      ],
      [
        "properties.flavors",
        "2022-05-01",
        null,
      ],
      [
        "properties.jobName",
        "2022-05-01",
        null,
      ],
      [
        "properties.modelType",
        "2022-05-01",
        null,
      ],
      [
        "properties.modelUri",
        "2022-05-01",
        null,
      ],
      [
        "properties.stage",
        "2023-04-01",
        null,
      ],
      [
        "properties.datasets",
        "2025-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FlavorDataInput = z.object({
  "data": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Model flavor-specific data.").nullish(),
});

const DatasetReferenceInput = z.object({
  "name": z.string().nullable().describe("The name of the dataset reference.")
    .nullish(),
  "id": z.string().nullable().describe(
    "The fully qualified ARM id of the dataset reference.",
  ).nullish(),
});

const ModelVersionPropertiesInput = z.object({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("The asset property dictionary.").nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Tag dictionary. Tags can be added, removed, and updated.")
    .nullish(),
  "isAnonymous": z.boolean().describe(
    "If the name version are system generated (anonymous registration). Set at create; cannot change.",
  ).nullish(),
  "isArchived": z.boolean().describe("Is the asset archived?").nullish(),
  "flavors": z.record(z.string(), FlavorDataInput.nullable().nullable())
    .nullable().describe("Mapping of model flavors to their properties.")
    .nullish(),
  "jobName": z.string().nullable().describe(
    "Name of the training job which produced this model",
  ).nullish(),
  "modelType": z.string().nullable().describe(
    "The storage format for this entity. Used for NCD.",
  ).nullish(),
  "modelUri": z.string().nullable().describe(
    "The URI path to the model contents.",
  ).nullish(),
  "stage": z.string().nullable().describe(
    "Stage in the model lifecycle assigned to this model",
  ).nullish(),
  "datasets": z.array(DatasetReferenceInput).nullable().describe(
    "Array of dataset references",
  ).nullish(),
});

const FlavorDataCreate: z.ZodType = z.object({
  "data": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
});

const DatasetReferenceCreate: z.ZodType = z.object({
  "name": z.string().nullable().nullish(),
  "id": z.string().nullable().nullish(),
});

const ModelVersionPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "isAnonymous": z.boolean().nullish(),
  "isArchived": z.boolean().nullish(),
  "flavors": z.record(z.string(), FlavorDataCreate.nullable().nullable())
    .nullable().nullish(),
  "jobName": z.string().nullable().nullish(),
  "modelType": z.string().nullable().nullish(),
  "modelUri": z.string().nullable().nullish(),
  "stage": z.string().nullable().nullish(),
  "datasets": z.array(DatasetReferenceCreate).nullable().nullish(),
});

const BaseEnvironmentSourceInput = z.looseObject({
  "baseEnvironmentSourceType": z.string().describe(
    "[Required] Base environment type. Known values: EnvironmentAsset.",
  ),
});

const InferencingServerInput = z.looseObject({
  "serverType": z.string().describe(
    "[Required] Inferencing server type for various targets. Known values: AzureMLOnline, AzureMLBatch, Triton, Custom.",
  ),
});

const PackageInputPathBaseInput = z.looseObject({
  "inputPathType": z.string().describe(
    "[Required] Input path type for package inputs. Known values: Url, PathId, PathVersion.",
  ),
});

const ModelPackageInputInput = z.object({
  "inputType": z.string().describe(
    "[Required] Type of the input included in the target image. Known values: UriFile, UriFolder.",
  ),
  "mode": z.string().describe(
    "Input delivery mode of the input. Known values: Copy, Download.",
  ).nullish(),
  "mountPath": z.string().describe(
    "Relative mount path of the input in the target image.",
  ).nullish(),
  "path": PackageInputPathBaseInput.describe(
    "[Required] Location of the input.",
  ),
});

const ModelConfigurationInput = z.object({
  "mode": z.string().describe(
    "Input delivery mode for the model. Known values: Copy, Download.",
  ).nullish(),
  "mountPath": z.string().describe(
    "Relative mounting path of the model in the target image.",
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

const FlavorData = z.looseObject({
  "data": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Model flavor-specific data.").nullish(),
});

const DatasetReference = z.looseObject({
  "name": z.string().nullable().describe("The name of the dataset reference.")
    .nullish(),
  "id": z.string().nullable().describe(
    "The fully qualified ARM id of the dataset reference.",
  ).nullish(),
});

const ModelVersionProperties = z.looseObject({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("The asset property dictionary.").nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Tag dictionary. Tags can be added, removed, and updated.")
    .nullish(),
  "isAnonymous": z.boolean().describe(
    "If the name version are system generated (anonymous registration).",
  ).nullish(),
  "isArchived": z.boolean().describe("Is the asset archived?").nullish(),
  "flavors": z.record(z.string(), FlavorData.nullable().nullable()).nullable()
    .describe("Mapping of model flavors to their properties.").nullish(),
  "jobName": z.string().nullable().describe(
    "Name of the training job which produced this model",
  ).nullish(),
  "modelType": z.string().nullable().describe(
    "The storage format for this entity. Used for NCD.",
  ).nullish(),
  "modelUri": z.string().nullable().describe(
    "The URI path to the model contents.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state for the model version.",
  ).nullish(),
  "stage": z.string().nullable().describe(
    "Stage in the model lifecycle assigned to this model",
  ).nullish(),
  "datasets": z.array(DatasetReference).nullable().describe(
    "Array of dataset references",
  ).nullish(),
});

const ModelVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Version identifier. This is case-sensitive.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ModelVersionProperties.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ModelVersionPropertiesCreate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "modelName": z.string().describe("Path parameter name.").optional(),
  "name": z.string().describe(
    "Name of the workspace-model-version (path parameter version).",
  ).optional(),
  "properties": ModelVersionPropertiesInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/models/versions. Registered at `@swamp/azure/machinelearningservices/workspace-model-version`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-model-version",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: package",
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
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-11-01",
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
        "Microsoft.MachineLearningServices/workspaces/models/versions as last read from Azure",
      schema: ModelVersion,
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
        "A workspace-model-version found by list, named from its ARM ID",
      schema: ModelVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-model-version, or converge it to the definition (PUT is idempotent).",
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
      description: "Get version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-model-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-model-version resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "$orderBy": z.string().describe("Ordering of list.").optional(),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "version": z.string().describe("Model version.").optional(),
        "description": z.string().describe("Model description.").optional(),
        "offset": z.number().int().describe(
          "Number of initial results to skip.",
        ).optional(),
        "tags": z.string().describe(
          "Comma-separated list of tag names (and optionally values). Example: tag1,tag2=value2",
        ).optional(),
        "propertiesArg": z.string().describe(
          "Comma-separated list of property names (and optionally values). Example: prop1,prop2=value2",
        ).optional(),
        "feed": z.string().describe("Name of the feed.").optional(),
        "listViewType": z.string().describe(
          "View type for including/excluding (for example) archived entities. Known values: ActiveOnly, ArchivedOnly, All.",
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
    "publish": {
      description: "Publish version asset into registry.",
      arguments: z.object({
        "destinationName": z.string().nullable().describe(
          "Destination asset name",
        ).nullish(),
        "destinationVersion": z.string().nullable().describe(
          "Destination asset version",
        ).nullish(),
        "registryName": z.string().nullable().describe(
          "Destination registry name",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["publish"], "publish", args, true),
    },
    "package": {
      description: "Model Version Package operation.",
      arguments: z.object({
        "baseEnvironmentSource": BaseEnvironmentSourceInput.describe(
          "Base environment to start with. Set at create; cannot change.",
        ).nullish(),
        "environmentVariables": z.record(z.string(), z.string().nullable())
          .describe(
            "Collection of environment variables. Set at create; cannot change.",
          ).nullish(),
        "inferencingServer": InferencingServerInput.describe(
          "[Required] Inferencing server configurations. Set at create; cannot change.",
        ).nullish(),
        "inputs": z.array(ModelPackageInputInput).describe(
          "Collection of inputs. Set at create; cannot change.",
        ).nullish(),
        "modelConfiguration": ModelConfigurationInput.describe(
          "Model configuration including the mount mode. Set at create; cannot change.",
        ).nullish(),
        "propertiesArg": z.record(z.string(), z.string().nullable()).describe(
          "Property dictionary. Properties can be added, removed, and updated. Set at create; cannot change.",
        ).nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Tag dictionary. Tags can be added, removed, and updated. Set at create; cannot change.",
        ).nullish(),
        "targetEnvironmentId": z.string().describe(
          "[Required] Arm ID of the target environment to be created by package operation. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["package"], "package", args, true),
    },
  },
};
