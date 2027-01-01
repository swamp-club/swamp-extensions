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

// Auto-generated extension model for @swamp/azure/containerregistry/registry-import-pipeline
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerRegistry/registries/importPipelines.
 *
 * An object that represents an import pipeline for a container registry.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/importPipelines/{importPipelineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/importPipelines/{importPipelineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/importPipelines/{importPipelineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/importPipelines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerRegistry",
    "resourceType": "registries/importPipelines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/importPipelines/{importPipelineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "registryName": "registryName",
      "importPipelineName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-01",
        null,
      ],
      [
        "properties",
        "2025-11-01",
        null,
      ],
      [
        "properties.source",
        "2025-11-01",
        null,
      ],
      [
        "properties.source.type",
        "2025-11-01",
        null,
      ],
      [
        "properties.source.uri",
        "2025-11-01",
        null,
      ],
      [
        "properties.source.keyVaultUri",
        "2025-11-01",
        null,
      ],
      [
        "properties.source.storageAccessMode",
        "2025-11-01",
        null,
      ],
      [
        "properties.trigger",
        "2025-11-01",
        null,
      ],
      [
        "properties.trigger.sourceTrigger",
        "2025-11-01",
        null,
      ],
      [
        "properties.trigger.sourceTrigger.status",
        "2025-11-01",
        null,
      ],
      [
        "properties.options",
        "2025-11-01",
        null,
      ],
      [
        "location",
        "2025-11-01",
        null,
      ],
      [
        "identity",
        "2025-11-01",
        null,
      ],
      [
        "identity.type",
        "2025-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ImportPipelineSourcePropertiesInput = z.object({
  "type": z.string().describe(
    "The type of source for the import pipeline. Known values: AzureStorageBlobContainer.",
  ).nullish(),
  "uri": z.string().describe(
    "The source uri of the import pipeline.\nWhen 'AzureStorageBlob': \"https://accountName.blob.core.windows.net/containerName/blobName\"\nWhen 'AzureStorageBlobContainer': \"https://accountName.blob.core.windows.net/containerName\"",
  ).nullish(),
  "keyVaultUri": z.string().describe(
    "They key vault secret uri to obtain the source storage SAS token.",
  ).nullish(),
  "storageAccessMode": z.string().describe(
    "The storage access mode used for the customer storage account. Known values: ManagedIdentity, SasToken.",
  ).nullish(),
});

const PipelineSourceTriggerPropertiesInput = z.object({
  "status": z.string().describe(
    "The current status of the source trigger. Known values: Enabled, Disabled.",
  ),
});

const PipelineTriggerPropertiesInput = z.object({
  "sourceTrigger": PipelineSourceTriggerPropertiesInput.describe(
    "The source trigger properties of the pipeline.",
  ).nullish(),
});

const ImportPipelinePropertiesInput = z.object({
  "source": ImportPipelineSourcePropertiesInput.describe(
    "The source properties of the import pipeline.",
  ),
  "trigger": PipelineTriggerPropertiesInput.describe(
    "The properties that describe the trigger of the import pipeline.",
  ).nullish(),
  "options": z.array(z.string()).describe(
    "The list of all options configured for the pipeline.",
  ).nullish(),
});

const UserIdentityPropertiesInput = z.object({});

const IdentityPropertiesInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity\ndictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\nproviders/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ImportPipelineSourcePropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "uri": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "storageAccessMode": z.string().nullish(),
});

const PipelineSourceTriggerPropertiesCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const PipelineTriggerPropertiesCreate: z.ZodType = z.object({
  "sourceTrigger": PipelineSourceTriggerPropertiesCreate.nullish(),
});

const ImportPipelinePropertiesCreate: z.ZodType = z.object({
  "source": ImportPipelineSourcePropertiesCreate.nullish(),
  "trigger": PipelineTriggerPropertiesCreate.nullish(),
  "options": z.array(z.string()).nullish(),
});

const UserIdentityPropertiesCreate: z.ZodType = z.object({});

const IdentityPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesCreate.nullable(),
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

const ImportPipelineSourceProperties = z.looseObject({
  "type": z.string().describe("The type of source for the import pipeline.")
    .nullish(),
  "uri": z.string().describe(
    "The source uri of the import pipeline.\nWhen 'AzureStorageBlob': \"https://accountName.blob.core.windows.net/containerName/blobName\"\nWhen 'AzureStorageBlobContainer': \"https://accountName.blob.core.windows.net/containerName\"",
  ).nullish(),
  "keyVaultUri": z.string().describe(
    "They key vault secret uri to obtain the source storage SAS token.",
  ).nullish(),
  "storageAccessMode": z.string().describe(
    "The storage access mode used for the customer storage account.",
  ).nullish(),
});

const PipelineSourceTriggerProperties = z.looseObject({
  "status": z.string().describe("The current status of the source trigger.")
    .nullish(),
});

const PipelineTriggerProperties = z.looseObject({
  "sourceTrigger": PipelineSourceTriggerProperties.describe(
    "The source trigger properties of the pipeline.",
  ).nullish(),
});

const ImportPipelineProperties = z.looseObject({
  "source": ImportPipelineSourceProperties.describe(
    "The source properties of the import pipeline.",
  ).nullish(),
  "trigger": PipelineTriggerProperties.describe(
    "The properties that describe the trigger of the import pipeline.",
  ).nullish(),
  "options": z.array(z.string()).describe(
    "The list of all options configured for the pipeline.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the pipeline at the time the operation was called.",
  ).nullish(),
});

const UserIdentityProperties = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const IdentityProperties = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityProperties.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity\ndictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\nproviders/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ImportPipeline = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the import pipeline.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ImportPipelineProperties.describe(
    "The properties of the import pipeline.",
  ).nullish(),
  "location": z.string().describe("The location of the import pipeline.")
    .nullish(),
  "identity": IdentityProperties.describe(
    "The identity of the import pipeline.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ImportPipelinePropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "identity": IdentityPropertiesCreate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "registryName": z.string().describe("Path parameter registryName.")
    .optional(),
  "name": z.string().describe(
    "Name of the registry-import-pipeline (path parameter importPipelineName).",
  ).optional(),
  "properties": ImportPipelinePropertiesInput.describe(
    "The properties of the import pipeline.",
  ).nullish(),
  "location": z.string().describe("The location of the import pipeline.")
    .nullish(),
  "identity": IdentityPropertiesInput.describe(
    "The identity of the import pipeline.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerRegistry/registries/importPipelines. Registered at `@swamp/azure/containerregistry/registry-import-pipeline`. */
export const model = {
  type: "@swamp/azure/containerregistry/registry-import-pipeline",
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
        "Microsoft.ContainerRegistry/registries/importPipelines as last read from Azure",
      schema: ImportPipeline,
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
        "A registry-import-pipeline found by list, named from its ARM ID",
      schema: ImportPipeline,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the registry-import-pipeline, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the properties of the import pipeline.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registry-import-pipeline is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an import pipeline from a container registry.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List registry-import-pipeline resources; each is stored as an item named from its ARM ID. Operations: list.",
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
