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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-batch-endpoint-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/batchEndpoints/deployments.
 *
 * Concrete tracked resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/batchEndpoints/{endpointName}/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/batchEndpoints/{endpointName}/deployments/{deploymentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/batchEndpoints/{endpointName}/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/batchEndpoints/{endpointName}/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/batchEndpoints/{endpointName}/deployments",
    "lro": false,
    "query": [
      {
        "arg": "$orderBy",
        "wire": "$orderBy",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/batchEndpoints/deployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/batchEndpoints/{endpointName}/deployments/{deploymentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "endpointName": "endpointName",
      "deploymentName": "name",
    },
    "knownApiVersions": [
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
        "tags",
        "2022-05-01",
        null,
      ],
      [
        "location",
        "2022-05-01",
        null,
      ],
      [
        "properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.codeConfiguration",
        "2022-05-01",
        null,
      ],
      [
        "properties.description",
        "2022-05-01",
        null,
      ],
      [
        "properties.environmentId",
        "2022-05-01",
        null,
      ],
      [
        "properties.environmentVariables",
        "2022-05-01",
        null,
      ],
      [
        "properties.properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.compute",
        "2022-05-01",
        null,
      ],
      [
        "properties.deploymentConfiguration",
        "2024-04-01",
        null,
      ],
      [
        "properties.errorThreshold",
        "2022-05-01",
        null,
      ],
      [
        "properties.loggingLevel",
        "2022-05-01",
        null,
      ],
      [
        "properties.maxConcurrencyPerInstance",
        "2022-05-01",
        null,
      ],
      [
        "properties.miniBatchSize",
        "2022-05-01",
        null,
      ],
      [
        "properties.model",
        "2022-05-01",
        null,
      ],
      [
        "properties.outputAction",
        "2022-05-01",
        null,
      ],
      [
        "properties.outputFileName",
        "2022-05-01",
        null,
      ],
      [
        "properties.resources",
        "2022-05-01",
        null,
      ],
      [
        "properties.retrySettings",
        "2022-05-01",
        null,
      ],
      [
        "identity",
        "2022-05-01",
        null,
      ],
      [
        "identity.type",
        "2022-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-05-01",
        null,
      ],
      [
        "kind",
        "2022-05-01",
        null,
      ],
      [
        "sku",
        "2022-05-01",
        null,
      ],
      [
        "sku.name",
        "2022-05-01",
        null,
      ],
      [
        "sku.tier",
        "2022-05-01",
        null,
      ],
      [
        "sku.size",
        "2022-05-01",
        null,
      ],
      [
        "sku.family",
        "2022-05-01",
        null,
      ],
      [
        "sku.capacity",
        "2022-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CodeConfigurationInput = z.object({
  "codeId": z.string().nullable().describe(
    "ARM resource ID of the code asset. Set at create; cannot change.",
  ).nullish(),
  "scoringScript": z.string().describe(
    '[Required] The script to execute on startup. eg. "score.py" Set at create; cannot change.',
  ),
});

const BatchDeploymentConfigurationInput = z.looseObject({
  "deploymentConfigurationType": z.string().describe(
    "[Required] The type of the deployment Known values: Model, PipelineComponent.",
  ),
});

const AssetReferenceBaseInput = z.looseObject({
  "referenceType": z.string().describe(
    "[Required] Specifies the type of asset reference. Known values: Id, DataPath, OutputPath.",
  ),
});

const DeploymentResourceConfigurationInput = z.object({
  "instanceCount": z.number().int().describe(
    "Optional number of instances or nodes used by the compute target. Set at create; cannot change.",
  ).nullish(),
  "instanceType": z.string().nullable().describe(
    "Optional type of VM used as supported by the compute target. Set at create; cannot change.",
  ).nullish(),
  "properties": z.record(z.string(), z.unknown().nullable().nullable())
    .nullable().describe(
      "Additional properties bag. Set at create; cannot change.",
    ).nullish(),
});

const BatchRetrySettingsInput = z.object({
  "maxRetries": z.number().int().describe(
    "Maximum retry count for a mini-batch",
  ).nullish(),
  "timeout": z.string().describe(
    "Invocation timeout for a mini-batch, in ISO 8601 format.",
  ).nullish(),
});

const BatchDeploymentPropertiesInput = z.object({
  "codeConfiguration": CodeConfigurationInput.nullable().describe(
    "Code configuration for the endpoint deployment.",
  ).nullish(),
  "description": z.string().nullable().describe(
    "Description of the endpoint deployment.",
  ).nullish(),
  "environmentId": z.string().nullable().describe(
    "ARM resource ID or AssetId of the environment specification for the endpoint deployment.",
  ).nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe(
      "Environment variables configuration for the deployment.",
    ).nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe(
      "Property dictionary. Properties can be added, but not removed or altered.",
    ).nullish(),
  "compute": z.string().nullable().describe(
    "Compute target for batch inference operation.",
  ).nullish(),
  "deploymentConfiguration": BatchDeploymentConfigurationInput.nullable()
    .describe("Properties relevant to different deployment types.").nullish(),
  "errorThreshold": z.number().int().describe(
    "Error threshold, if the error count for the entire input goes above this value,\nthe batch inference will be aborted. Range is [-1, int.MaxValue].\nFor FileDataset, this value is the count of file failures.\nFor TabularDataset, this value is the count of record failures.\nIf set to -1 (the lower bound), all failures during batch inference will be ignored.",
  ).nullish(),
  "loggingLevel": z.string().describe(
    "Log verbosity for batch inferencing.\nIncreasing verbosity order for logging is : Warning, Info and Debug.\nThe default value is Info. Known values: Info, Warning, Debug.",
  ).nullish(),
  "maxConcurrencyPerInstance": z.number().int().describe(
    "Indicates maximum number of parallelism per instance.",
  ).nullish(),
  "miniBatchSize": z.number().int().describe(
    "Size of the mini-batch passed to each batch invocation.\nFor FileDataset, this is the number of files per mini-batch.\nFor TabularDataset, this is the size of the records in bytes, per mini-batch.",
  ).nullish(),
  "model": AssetReferenceBaseInput.nullable().describe(
    "Reference to the model asset for the endpoint deployment.",
  ).nullish(),
  "outputAction": z.string().describe(
    "Enum to determine how batch inferencing will handle output Known values: SummaryOnly, AppendRow.",
  ).nullish(),
  "outputFileName": z.string().describe(
    "Customized output file name for append_row output action.",
  ).nullish(),
  "resources": DeploymentResourceConfigurationInput.nullable().describe(
    "Indicates compute configuration for the job.\nIf not provided, will default to the defaults defined in ResourceConfiguration.",
  ).nullish(),
  "retrySettings": BatchRetrySettingsInput.nullable().describe(
    "Retry Settings for the batch inference operation.\nIf not provided, will default to the defaults defined in BatchRetrySettings.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const CodeConfigurationCreate: z.ZodType = z.object({
  "codeId": z.string().nullable().nullish(),
  "scoringScript": z.string().nullish(),
});

const IdAssetReferenceCreate: z.ZodType = z.object({
  "referenceType": z.literal("Id").nullish(),
  "assetId": z.string().nullish(),
});

const BatchPipelineComponentDeploymentConfigurationCreate: z.ZodType = z.object(
  {
    "deploymentConfigurationType": z.literal("PipelineComponent"),
    "componentId": IdAssetReferenceCreate.nullable().nullish(),
    "description": z.string().nullable().nullish(),
    "settings": z.record(z.string(), z.string().nullable().nullable())
      .nullable().nullish(),
    "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
      .nullish(),
  },
);

const BatchDeploymentConfigurationCreate: z.ZodType = z.union([
  BatchPipelineComponentDeploymentConfigurationCreate,
  z.object({
    "deploymentConfigurationType": z.string().nullish(),
  }),
]);

const IdAssetReferenceCreate2: z.ZodType = z.object({
  "referenceType": z.literal("Id"),
  "assetId": z.string().nullish(),
});

const DataPathAssetReferenceCreate: z.ZodType = z.object({
  "referenceType": z.literal("DataPath"),
  "datastoreId": z.string().nullable().nullish(),
  "path": z.string().nullable().nullish(),
});

const OutputPathAssetReferenceCreate: z.ZodType = z.object({
  "referenceType": z.literal("OutputPath"),
  "jobId": z.string().nullable().nullish(),
  "path": z.string().nullable().nullish(),
});

const AssetReferenceBaseCreate: z.ZodType = z.union([
  IdAssetReferenceCreate2,
  DataPathAssetReferenceCreate,
  OutputPathAssetReferenceCreate,
  z.object({
    "referenceType": z.string().nullish(),
  }),
]);

const DeploymentResourceConfigurationCreate: z.ZodType = z.object({
  "instanceCount": z.number().int().nullish(),
  "instanceType": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.unknown().nullable().nullable())
    .nullable().nullish(),
});

const BatchRetrySettingsCreate: z.ZodType = z.object({
  "maxRetries": z.number().int().nullish(),
  "timeout": z.string().nullish(),
});

const BatchDeploymentPropertiesCreate: z.ZodType = z.object({
  "codeConfiguration": CodeConfigurationCreate.nullable().nullish(),
  "description": z.string().nullable().nullish(),
  "environmentId": z.string().nullable().nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "compute": z.string().nullable().nullish(),
  "deploymentConfiguration": BatchDeploymentConfigurationCreate.nullable()
    .nullish(),
  "errorThreshold": z.number().int().nullish(),
  "loggingLevel": z.string().nullish(),
  "maxConcurrencyPerInstance": z.number().int().nullish(),
  "miniBatchSize": z.number().int().nullish(),
  "model": AssetReferenceBaseCreate.nullable().nullish(),
  "outputAction": z.string().nullish(),
  "outputFileName": z.string().nullish(),
  "resources": DeploymentResourceConfigurationCreate.nullable().nullish(),
  "retrySettings": BatchRetrySettingsCreate.nullable().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const PartialBatchDeploymentUpdate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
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

const CodeConfiguration = z.looseObject({
  "codeId": z.string().nullable().describe("ARM resource ID of the code asset.")
    .nullish(),
  "scoringScript": z.string().describe(
    '[Required] The script to execute on startup. eg. "score.py"',
  ).nullish(),
});

const BatchDeploymentConfiguration = z.looseObject({
  "deploymentConfigurationType": z.string().describe(
    "[Required] The type of the deployment",
  ).nullish(),
});

const AssetReferenceBase = z.looseObject({
  "referenceType": z.string().describe(
    "[Required] Specifies the type of asset reference.",
  ).nullish(),
});

const DeploymentResourceConfiguration = z.looseObject({
  "instanceCount": z.number().int().describe(
    "Optional number of instances or nodes used by the compute target.",
  ).nullish(),
  "instanceType": z.string().nullable().describe(
    "Optional type of VM used as supported by the compute target.",
  ).nullish(),
  "properties": z.record(z.string(), z.unknown().nullable().nullable())
    .nullable().describe("Additional properties bag.").nullish(),
});

const BatchRetrySettings = z.looseObject({
  "maxRetries": z.number().int().describe(
    "Maximum retry count for a mini-batch",
  ).nullish(),
  "timeout": z.string().describe(
    "Invocation timeout for a mini-batch, in ISO 8601 format.",
  ).nullish(),
});

const BatchDeploymentProperties = z.looseObject({
  "codeConfiguration": CodeConfiguration.nullable().describe(
    "Code configuration for the endpoint deployment.",
  ).nullish(),
  "description": z.string().nullable().describe(
    "Description of the endpoint deployment.",
  ).nullish(),
  "environmentId": z.string().nullable().describe(
    "ARM resource ID or AssetId of the environment specification for the endpoint deployment.",
  ).nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe(
      "Environment variables configuration for the deployment.",
    ).nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe(
      "Property dictionary. Properties can be added, but not removed or altered.",
    ).nullish(),
  "compute": z.string().nullable().describe(
    "Compute target for batch inference operation.",
  ).nullish(),
  "deploymentConfiguration": BatchDeploymentConfiguration.nullable().describe(
    "Properties relevant to different deployment types.",
  ).nullish(),
  "errorThreshold": z.number().int().describe(
    "Error threshold, if the error count for the entire input goes above this value,\nthe batch inference will be aborted. Range is [-1, int.MaxValue].\nFor FileDataset, this value is the count of file failures.\nFor TabularDataset, this value is the count of record failures.\nIf set to -1 (the lower bound), all failures during batch inference will be ignored.",
  ).nullish(),
  "loggingLevel": z.string().describe(
    "Log verbosity for batch inferencing.\nIncreasing verbosity order for logging is : Warning, Info and Debug.\nThe default value is Info.",
  ).nullish(),
  "maxConcurrencyPerInstance": z.number().int().describe(
    "Indicates maximum number of parallelism per instance.",
  ).nullish(),
  "miniBatchSize": z.number().int().describe(
    "Size of the mini-batch passed to each batch invocation.\nFor FileDataset, this is the number of files per mini-batch.\nFor TabularDataset, this is the size of the records in bytes, per mini-batch.",
  ).nullish(),
  "model": AssetReferenceBase.nullable().describe(
    "Reference to the model asset for the endpoint deployment.",
  ).nullish(),
  "outputAction": z.string().describe(
    "Enum to determine how batch inferencing will handle output",
  ).nullish(),
  "outputFileName": z.string().describe(
    "Customized output file name for append_row output action.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state for the endpoint deployment.",
  ).nullish(),
  "resources": DeploymentResourceConfiguration.nullable().describe(
    "Indicates compute configuration for the job.\nIf not provided, will default to the defaults defined in ResourceConfiguration.",
  ).nullish(),
  "retrySettings": BatchRetrySettings.nullable().describe(
    "Retry Settings for the batch inference operation.\nIf not provided, will default to the defaults defined in BatchRetrySettings.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const BatchDeployment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The identifier for the Batch deployments.")
    .nullish(),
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
  "properties": BatchDeploymentProperties.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type.",
  ).nullish(),
  "sku": Sku.describe("Sku details required for ARM contract for Autoscaling.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BatchDeploymentPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PartialBatchDeploymentUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "endpointName": z.string().describe("Path parameter endpointName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-batch-endpoint-deployment (path parameter deploymentName).",
  ).optional(),
  "tags": z.union([
    z.record(z.string(), z.string().nullable()),
    z.record(z.string(), z.string().nullable().nullable()),
  ]).describe("Resource tags.").nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "codeConfiguration": CodeConfigurationInput.nullable().describe(
      "Code configuration for the endpoint deployment.",
    ).nullish(),
    "description": z.string().nullable().describe(
      "Description of the endpoint deployment.",
    ).nullish(),
    "environmentId": z.string().nullable().describe(
      "ARM resource ID or AssetId of the environment specification for the endpoint deployment.",
    ).nullish(),
    "environmentVariables": z.record(
      z.string(),
      z.string().nullable().nullable(),
    ).nullable().describe(
      "Environment variables configuration for the deployment.",
    ).nullish(),
    "properties": z.record(z.string(), z.string().nullable().nullable())
      .nullable().describe(
        "Property dictionary. Properties can be added, but not removed or altered.",
      ).nullish(),
    "compute": z.string().nullable().describe(
      "Compute target for batch inference operation.",
    ).nullish(),
    "deploymentConfiguration": BatchDeploymentConfigurationInput.nullable()
      .describe("Properties relevant to different deployment types.").nullish(),
    "errorThreshold": z.number().int().describe(
      "Error threshold, if the error count for the entire input goes above this value,\nthe batch inference will be aborted. Range is [-1, int.MaxValue].\nFor FileDataset, this value is the count of file failures.\nFor TabularDataset, this value is the count of record failures.\nIf set to -1 (the lower bound), all failures during batch inference will be ignored.",
    ).nullish(),
    "loggingLevel": z.string().describe(
      "Log verbosity for batch inferencing.\nIncreasing verbosity order for logging is : Warning, Info and Debug.\nThe default value is Info. Known values: Info, Warning, Debug.",
    ).nullish(),
    "maxConcurrencyPerInstance": z.number().int().describe(
      "Indicates maximum number of parallelism per instance.",
    ).nullish(),
    "miniBatchSize": z.number().int().describe(
      "Size of the mini-batch passed to each batch invocation.\nFor FileDataset, this is the number of files per mini-batch.\nFor TabularDataset, this is the size of the records in bytes, per mini-batch.",
    ).nullish(),
    "model": AssetReferenceBaseInput.nullable().describe(
      "Reference to the model asset for the endpoint deployment.",
    ).nullish(),
    "outputAction": z.string().describe(
      "Enum to determine how batch inferencing will handle output Known values: SummaryOnly, AppendRow.",
    ).nullish(),
    "outputFileName": z.string().describe(
      "Customized output file name for append_row output action.",
    ).nullish(),
    "resources": DeploymentResourceConfigurationInput.nullable().describe(
      "Indicates compute configuration for the job.\nIf not provided, will default to the defaults defined in ResourceConfiguration.",
    ).nullish(),
    "retrySettings": BatchRetrySettingsInput.nullable().describe(
      "Retry Settings for the batch inference operation.\nIf not provided, will default to the defaults defined in BatchRetrySettings.",
    ).nullish(),
  }).describe("[Required] Additional attributes of the entity.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type.",
  ).nullish(),
  "sku": SkuInput.describe(
    "Sku details required for ARM contract for Autoscaling.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/batchEndpoints/deployments. Registered at `@swamp/azure/machinelearningservices/workspace-batch-endpoint-deployment`. */
export const model = {
  type:
    "@swamp/azure/machinelearningservices/workspace-batch-endpoint-deployment",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.MachineLearningServices/workspaces/batchEndpoints/deployments as last read from Azure",
      schema: BatchDeployment,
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
        "A workspace-batch-endpoint-deployment found by list, named from its ARM ID",
      schema: BatchDeployment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-batch-endpoint-deployment, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a batch inference deployment by id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-batch-endpoint-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a batch inference deployment (asynchronous).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete Batch Inference deployment (asynchronous).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-batch-endpoint-deployment resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$orderBy": z.string().describe("Ordering of list.").optional(),
        "$top": z.number().int().describe("Top of list.").optional(),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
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
