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

// Auto-generated extension model for @swamp/azure/containerregistry/registry-pipeline-run
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerRegistry/registries/pipelineRuns.
 *
 * An object that represents a pipeline run for a container registry.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/pipelineRuns/{pipelineRunName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/pipelineRuns/{pipelineRunName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/pipelineRuns/{pipelineRunName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/pipelineRuns",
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
    "resourceType": "registries/pipelineRuns",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/pipelineRuns/{pipelineRunName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "registryName": "registryName",
      "pipelineRunName": "name",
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
        "properties.request",
        "2025-11-01",
        null,
      ],
      [
        "properties.request.pipelineResourceId",
        "2025-11-01",
        null,
      ],
      [
        "properties.request.artifacts",
        "2025-11-01",
        null,
      ],
      [
        "properties.request.source",
        "2025-11-01",
        null,
      ],
      [
        "properties.request.source.type",
        "2025-11-01",
        null,
      ],
      [
        "properties.request.source.name",
        "2025-11-01",
        null,
      ],
      [
        "properties.request.target",
        "2025-11-01",
        null,
      ],
      [
        "properties.request.target.type",
        "2025-11-01",
        null,
      ],
      [
        "properties.request.target.name",
        "2025-11-01",
        null,
      ],
      [
        "properties.request.catalogDigest",
        "2025-11-01",
        null,
      ],
      [
        "properties.forceUpdateTag",
        "2025-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PipelineRunSourcePropertiesInput = z.object({
  "type": z.string().describe(
    "The type of the source. Known values: AzureStorageBlob.",
  ).nullish(),
  "name": z.string().describe("The name of the source.").nullish(),
});

const PipelineRunTargetPropertiesInput = z.object({
  "type": z.string().describe(
    "The type of the target. Known values: AzureStorageBlob.",
  ).nullish(),
  "name": z.string().describe("The name of the target.").nullish(),
});

const PipelineRunRequestInput = z.object({
  "pipelineResourceId": z.string().describe(
    "The resource ID of the pipeline to run.",
  ).nullish(),
  "artifacts": z.array(z.string()).describe(
    "List of source artifacts to be transferred by the pipeline. \nSpecify an image by repository ('hello-world'). This will use the 'latest' tag.\nSpecify an image by tag ('hello-world:latest').\nSpecify an image by sha256-based manifest digest ('hello-world@sha256:abc123').",
  ).nullish(),
  "source": PipelineRunSourcePropertiesInput.describe(
    "The source properties of the pipeline run.",
  ).nullish(),
  "target": PipelineRunTargetPropertiesInput.describe(
    "The target properties of the pipeline run.",
  ).nullish(),
  "catalogDigest": z.string().describe(
    "The digest of the tar used to transfer the artifacts.",
  ).nullish(),
});

const PipelineRunPropertiesInput = z.object({
  "request": PipelineRunRequestInput.describe(
    "The request parameters for a pipeline run.",
  ).nullish(),
  "forceUpdateTag": z.string().describe(
    "How the pipeline run should be forced to recreate even if the pipeline run configuration has not changed.",
  ).nullish(),
});

const PipelineRunSourcePropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const PipelineRunTargetPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const PipelineRunRequestCreate: z.ZodType = z.object({
  "pipelineResourceId": z.string().nullish(),
  "artifacts": z.array(z.string()).nullish(),
  "source": PipelineRunSourcePropertiesCreate.nullish(),
  "target": PipelineRunTargetPropertiesCreate.nullish(),
  "catalogDigest": z.string().nullish(),
});

const PipelineRunPropertiesCreate: z.ZodType = z.object({
  "request": PipelineRunRequestCreate.nullish(),
  "forceUpdateTag": z.string().nullish(),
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

const PipelineRunSourceProperties = z.looseObject({
  "type": z.string().describe("The type of the source.").nullish(),
  "name": z.string().describe("The name of the source.").nullish(),
});

const PipelineRunTargetProperties = z.looseObject({
  "type": z.string().describe("The type of the target.").nullish(),
  "name": z.string().describe("The name of the target.").nullish(),
});

const PipelineRunRequest = z.looseObject({
  "pipelineResourceId": z.string().describe(
    "The resource ID of the pipeline to run.",
  ).nullish(),
  "artifacts": z.array(z.string()).describe(
    "List of source artifacts to be transferred by the pipeline. \nSpecify an image by repository ('hello-world'). This will use the 'latest' tag.\nSpecify an image by tag ('hello-world:latest').\nSpecify an image by sha256-based manifest digest ('hello-world@sha256:abc123').",
  ).nullish(),
  "source": PipelineRunSourceProperties.describe(
    "The source properties of the pipeline run.",
  ).nullish(),
  "target": PipelineRunTargetProperties.describe(
    "The target properties of the pipeline run.",
  ).nullish(),
  "catalogDigest": z.string().describe(
    "The digest of the tar used to transfer the artifacts.",
  ).nullish(),
});

const ProgressProperties = z.looseObject({
  "percentage": z.string().describe(
    "The percentage complete of the copy operation.",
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

const ExportPipelineTargetProperties = z.looseObject({
  "type": z.string().describe("The type of target for the export pipeline.")
    .nullish(),
  "uri": z.string().describe(
    "The target uri of the export pipeline.\nWhen 'AzureStorageBlob': \"https://accountName.blob.core.windows.net/containerName/blobName\"\nWhen 'AzureStorageBlobContainer':  \"https://accountName.blob.core.windows.net/containerName\"",
  ).nullish(),
  "keyVaultUri": z.string().describe(
    "They key vault secret uri to obtain the target storage SAS token.",
  ).nullish(),
  "storageAccessMode": z.string().describe(
    "The storage access mode used for the customer storage account.",
  ).nullish(),
});

const PipelineSourceTriggerDescriptor = z.looseObject({
  "timestamp": z.string().describe(
    "The timestamp when the source update happened.",
  ).nullish(),
});

const PipelineTriggerDescriptor = z.looseObject({
  "sourceTrigger": PipelineSourceTriggerDescriptor.describe(
    "The source trigger that caused the pipeline run.",
  ).nullish(),
});

const PipelineRunResponse = z.looseObject({
  "status": z.string().describe("The current status of the pipeline run.")
    .nullish(),
  "importedArtifacts": z.array(z.string()).describe(
    "The artifacts imported in the pipeline run.",
  ).nullish(),
  "progress": ProgressProperties.describe(
    "The current progress of the copy operation.",
  ).nullish(),
  "startTime": z.string().describe("The time the pipeline run started.")
    .nullish(),
  "finishTime": z.string().describe("The time the pipeline run finished.")
    .nullish(),
  "source": ImportPipelineSourceProperties.describe(
    "The source of the pipeline run.",
  ).nullish(),
  "target": ExportPipelineTargetProperties.describe(
    "The target of the pipeline run.",
  ).nullish(),
  "catalogDigest": z.string().describe(
    "The digest of the tar used to transfer the artifacts.",
  ).nullish(),
  "trigger": PipelineTriggerDescriptor.describe(
    "The trigger that caused the pipeline run.",
  ).nullish(),
  "pipelineRunErrorMessage": z.string().describe(
    "The detailed error message for the pipeline run in the case of failure.",
  ).nullish(),
});

const PipelineRunProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of a pipeline run.",
  ).nullish(),
  "request": PipelineRunRequest.describe(
    "The request parameters for a pipeline run.",
  ).nullish(),
  "response": PipelineRunResponse.describe("The response of a pipeline run.")
    .nullish(),
  "forceUpdateTag": z.string().describe(
    "How the pipeline run should be forced to recreate even if the pipeline run configuration has not changed.",
  ).nullish(),
});

const PipelineRun = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the pipeline run.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PipelineRunProperties.describe(
    "The properties of a pipeline run.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PipelineRunPropertiesCreate.nullish(),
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
    "Name of the registry-pipeline-run (path parameter pipelineRunName).",
  ).optional(),
  "properties": PipelineRunPropertiesInput.describe(
    "The properties of a pipeline run.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerRegistry/registries/pipelineRuns. Registered at `@swamp/azure/containerregistry/registry-pipeline-run`. */
export const model = {
  type: "@swamp/azure/containerregistry/registry-pipeline-run",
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
        "Microsoft.ContainerRegistry/registries/pipelineRuns as last read from Azure",
      schema: PipelineRun,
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
        "A registry-pipeline-run found by list, named from its ARM ID",
      schema: PipelineRun,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the registry-pipeline-run, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the detailed information for a given pipeline run.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registry-pipeline-run is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a pipeline run from a container registry.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List registry-pipeline-run resources; each is stored as an item named from its ARM ID. Operations: list.",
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
