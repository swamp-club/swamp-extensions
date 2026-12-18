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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/jobs.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/jobs/{id}",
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/jobs/{id}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/jobs/{id}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/jobs",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "jobType",
        "wire": "jobType",
      },
      {
        "arg": "tag",
        "wire": "tag",
      },
      {
        "arg": "listViewType",
        "wire": "listViewType",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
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
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/jobs/{id}/cancel",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/jobs/{id}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "id": "name",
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
        "properties.componentId",
        "2022-10-01",
        null,
      ],
      [
        "properties.computeId",
        "2022-05-01",
        null,
      ],
      [
        "properties.displayName",
        "2022-05-01",
        null,
      ],
      [
        "properties.experimentName",
        "2022-05-01",
        null,
      ],
      [
        "properties.identity",
        "2022-05-01",
        null,
      ],
      [
        "properties.isArchived",
        "2022-05-01",
        null,
      ],
      [
        "properties.jobType",
        "2022-05-01",
        null,
      ],
      [
        "properties.notificationSetting",
        "2024-04-01",
        null,
      ],
      [
        "properties.parentJobName",
        "2026-03-01",
        null,
      ],
      [
        "properties.services",
        "2022-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentityConfigurationInput = z.looseObject({
  "identityType": z.string().describe(
    "[Required] Specifies the type of identity framework. Known values: Managed, AMLToken, UserIdentity. Set at create; cannot change.",
  ),
});

const WebhookInput = z.looseObject({
  "eventType": z.string().nullable().describe(
    "Send callback on a specified notification event Set at create; cannot change.",
  ).nullish(),
  "webhookType": z.string().describe(
    "[Required] Specifies the type of service to send a callback Known values: AzureDevOps. Set at create; cannot change.",
  ),
});

const NotificationSettingInput = z.object({
  "emailOn": z.array(z.string()).nullable().describe(
    "Send email notification to user on specified notification type Set at create; cannot change.",
  ).nullish(),
  "emails": z.array(z.string()).nullable().describe(
    "This is the email recipient list which has a limitation of 499 characters in total concat with comma separator Set at create; cannot change.",
  ).nullish(),
  "webhooks": z.record(z.string(), WebhookInput.nullable().nullable())
    .nullable().describe(
      "Send webhook callback to a service. Key is a user-provided name for the webhook.",
    ).nullish(),
});

const NodesInput = z.looseObject({
  "nodesValueType": z.string().describe(
    "[Required] Type of the Nodes value Known values: All. Set at create; cannot change.",
  ),
});

const JobServiceInput = z.object({
  "endpoint": z.string().nullable().describe(
    "Url for endpoint. Set at create; cannot change.",
  ).nullish(),
  "jobServiceType": z.string().nullable().describe(
    "Endpoint type. Set at create; cannot change.",
  ).nullish(),
  "nodes": NodesInput.nullable().describe(
    "Nodes that user would like to start the service on.\nIf Nodes is not set or set to null, the service will only be started on leader node.",
  ).nullish(),
  "port": z.number().int().nullable().describe(
    "Port for endpoint. Set at create; cannot change.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("Additional properties to set on the endpoint.")
    .nullish(),
});

const JobBasePropertiesInput = z.looseObject({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("The asset property dictionary.").nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Tag dictionary. Tags can be added, removed, and updated.")
    .nullish(),
  "componentId": z.string().nullable().describe(
    "ARM resource ID of the component resource. Set at create; cannot change.",
  ).nullish(),
  "computeId": z.string().nullable().describe(
    "ARM resource ID of the compute resource. Set at create; cannot change.",
  ).nullish(),
  "displayName": z.string().nullable().describe(
    "Display name of job. Set at create; cannot change.",
  ).nullish(),
  "experimentName": z.string().describe(
    'The name of the experiment the job belongs to. If not set, the job is placed in the "Default" experiment. Set at create; cannot change.',
  ).nullish(),
  "identity": IdentityConfigurationInput.nullable().describe(
    "Identity configuration. If set, this should be one of AmlToken, ManagedIdentity, UserIdentity or null.\nDefaults to AmlToken if null. Set at create; cannot change.",
  ).nullish(),
  "isArchived": z.boolean().describe("Is the asset archived?").nullish(),
  "jobType": z.string().describe(
    "[Required] Specifies the type of job. Known values: AutoML, Command, Sweep, Pipeline, Spark, FineTuning, Distillation. Set at create; cannot change.",
  ),
  "notificationSetting": NotificationSettingInput.nullable().describe(
    "Notification setting for the job",
  ).nullish(),
  "parentJobName": z.string().nullable().describe("Parent job name.").nullish(),
  "services": z.record(z.string(), JobServiceInput.nullable().nullable())
    .nullable().describe(
      "List of JobEndpoints.\nFor local jobs, a job endpoint will have an endpoint value of FileStreamObject.",
    ).nullish(),
});

const AmlTokenCreate: z.ZodType = z.object({
  "identityType": z.literal("AMLToken"),
});

const ManagedIdentityCreate: z.ZodType = z.object({
  "identityType": z.literal("Managed"),
  "clientId": z.string().nullable().nullish(),
  "objectId": z.string().nullable().nullish(),
  "resourceId": z.string().nullable().nullish(),
});

const UserIdentityCreate: z.ZodType = z.object({
  "identityType": z.literal("UserIdentity"),
});

const IdentityConfigurationCreate: z.ZodType = z.union([
  AmlTokenCreate,
  ManagedIdentityCreate,
  UserIdentityCreate,
  z.object({
    "identityType": z.string().nullish(),
  }),
]);

const AzureDevOpsWebhookCreate: z.ZodType = z.object({
  "eventType": z.string().nullable().nullish(),
  "webhookType": z.literal("AzureDevOps"),
});

const WebhookCreate: z.ZodType = z.union([
  AzureDevOpsWebhookCreate,
  z.object({
    "eventType": z.string().nullable().nullish(),
    "webhookType": z.string().nullish(),
  }),
]);

const NotificationSettingCreate: z.ZodType = z.object({
  "emailOn": z.array(z.string()).nullable().nullish(),
  "emails": z.array(z.string()).nullable().nullish(),
  "webhooks": z.record(z.string(), WebhookCreate.nullable().nullable())
    .nullable().nullish(),
});

const AllNodesCreate: z.ZodType = z.object({
  "nodesValueType": z.literal("All"),
});

const NodesCreate: z.ZodType = z.union([
  AllNodesCreate,
  z.object({
    "nodesValueType": z.string().nullish(),
  }),
]);

const JobServiceCreate: z.ZodType = z.object({
  "endpoint": z.string().nullable().nullish(),
  "jobServiceType": z.string().nullable().nullish(),
  "nodes": NodesCreate.nullable().nullish(),
  "port": z.number().int().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
});

const CustomModelJobOutputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobOutputType": z.literal("custom_model"),
  "assetName": z.string().nullable().nullish(),
  "assetVersion": z.string().nullable().nullish(),
  "mode": z.string().nullish(),
  "pathOnCompute": z.string().nullable().nullish(),
  "uri": z.string().nullable().nullish(),
});

const MLFlowModelJobOutputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobOutputType": z.literal("mlflow_model"),
  "assetName": z.string().nullable().nullish(),
  "assetVersion": z.string().nullable().nullish(),
  "mode": z.string().nullish(),
  "pathOnCompute": z.string().nullable().nullish(),
  "uri": z.string().nullable().nullish(),
});

const MLTableJobOutputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobOutputType": z.literal("mltable"),
  "assetName": z.string().nullable().nullish(),
  "assetVersion": z.string().nullable().nullish(),
  "mode": z.string().nullish(),
  "pathOnCompute": z.string().nullable().nullish(),
  "uri": z.string().nullable().nullish(),
});

const TritonModelJobOutputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobOutputType": z.literal("triton_model"),
  "assetName": z.string().nullable().nullish(),
  "assetVersion": z.string().nullable().nullish(),
  "mode": z.string().nullish(),
  "pathOnCompute": z.string().nullable().nullish(),
  "uri": z.string().nullable().nullish(),
});

const UriFileJobOutputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobOutputType": z.literal("uri_file"),
  "assetName": z.string().nullable().nullish(),
  "assetVersion": z.string().nullable().nullish(),
  "mode": z.string().nullish(),
  "pathOnCompute": z.string().nullable().nullish(),
  "uri": z.string().nullable().nullish(),
});

const UriFolderJobOutputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobOutputType": z.literal("uri_folder"),
  "assetName": z.string().nullable().nullish(),
  "assetVersion": z.string().nullable().nullish(),
  "mode": z.string().nullish(),
  "pathOnCompute": z.string().nullable().nullish(),
  "uri": z.string().nullable().nullish(),
});

const JobOutputCreate: z.ZodType = z.union([
  CustomModelJobOutputCreate,
  MLFlowModelJobOutputCreate,
  MLTableJobOutputCreate,
  TritonModelJobOutputCreate,
  UriFileJobOutputCreate,
  UriFolderJobOutputCreate,
  z.object({
    "description": z.string().nullable().nullish(),
    "jobOutputType": z.string().nullish(),
  }),
]);

const QueueSettingsCreate: z.ZodType = z.object({
  "jobTier": z.string().nullish(),
});

const JobResourceConfigurationCreate: z.ZodType = z.object({
  "instanceCount": z.number().int().nullish(),
  "instanceType": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.unknown().nullable().nullable())
    .nullable().nullish(),
  "dockerArgs": z.string().nullable().nullish(),
  "dockerArgsList": z.array(z.string()).nullable().nullish(),
  "shmSize": z.string().nullish(),
});

const MLTableJobInputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobInputType": z.literal("mltable").nullish(),
  "mode": z.string().nullish(),
  "uri": z.string().nullish(),
});

const ColumnTransformerCreate: z.ZodType = z.object({
  "fields": z.array(z.string()).nullable().nullish(),
  "parameters": z.unknown().nullable().nullish(),
});

const TableVerticalFeaturizationSettingsCreate: z.ZodType = z.object({
  "datasetLanguage": z.string().nullable().nullish(),
  "blockedTransformers": z.array(z.string()).nullable().nullish(),
  "columnNameAndTypes": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "enableDnnFeaturization": z.boolean().nullish(),
  "mode": z.string().nullish(),
  "transformerParams": z.record(
    z.string(),
    z.array(ColumnTransformerCreate).nullable().nullable(),
  ).nullable().nullish(),
});

const TableVerticalLimitSettingsCreate: z.ZodType = z.object({
  "enableEarlyTermination": z.boolean().nullish(),
  "exitScore": z.number().nullable().nullish(),
  "maxConcurrentTrials": z.number().int().nullish(),
  "maxCoresPerTrial": z.number().int().nullish(),
  "maxTrials": z.number().int().nullish(),
  "timeout": z.string().nullish(),
  "trialTimeout": z.string().nullish(),
});

const AutoNCrossValidationsCreate: z.ZodType = z.object({
  "mode": z.literal("Auto"),
});

const CustomNCrossValidationsCreate: z.ZodType = z.object({
  "mode": z.literal("Custom"),
  "value": z.number().int().nullish(),
});

const NCrossValidationsCreate: z.ZodType = z.union([
  AutoNCrossValidationsCreate,
  CustomNCrossValidationsCreate,
  z.object({
    "mode": z.string().nullish(),
  }),
]);

const StackEnsembleSettingsCreate: z.ZodType = z.object({
  "stackMetaLearnerKWargs": z.unknown().nullable().nullish(),
  "stackMetaLearnerTrainPercentage": z.number().nullish(),
  "stackMetaLearnerType": z.string().nullish(),
});

const ClassificationTrainingSettingsCreate: z.ZodType = z.object({
  "enableDnnTraining": z.boolean().nullish(),
  "enableModelExplainability": z.boolean().nullish(),
  "enableOnnxCompatibleModels": z.boolean().nullish(),
  "enableStackEnsemble": z.boolean().nullish(),
  "enableVoteEnsemble": z.boolean().nullish(),
  "ensembleModelDownloadTimeout": z.string().nullish(),
  "stackEnsembleSettings": StackEnsembleSettingsCreate.nullable().nullish(),
  "allowedTrainingAlgorithms": z.array(z.string()).nullable().nullish(),
  "blockedTrainingAlgorithms": z.array(z.string()).nullable().nullish(),
});

const ClassificationCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("Classification"),
  "trainingData": MLTableJobInputCreate.nullish(),
  "cvSplitColumnNames": z.array(z.string()).nullable().nullish(),
  "featurizationSettings": TableVerticalFeaturizationSettingsCreate.nullable()
    .nullish(),
  "limitSettings": TableVerticalLimitSettingsCreate.nullable().nullish(),
  "nCrossValidations": NCrossValidationsCreate.nullable().nullish(),
  "testData": MLTableJobInputCreate.nullable().nullish(),
  "testDataSize": z.number().nullable().nullish(),
  "validationData": MLTableJobInputCreate.nullable().nullish(),
  "validationDataSize": z.number().nullable().nullish(),
  "weightColumnName": z.string().nullable().nullish(),
  "positiveLabel": z.string().nullable().nullish(),
  "primaryMetric": z.string().nullish(),
  "trainingSettings": ClassificationTrainingSettingsCreate.nullable().nullish(),
});

const AutoForecastHorizonCreate: z.ZodType = z.object({
  "mode": z.literal("Auto"),
});

const CustomForecastHorizonCreate: z.ZodType = z.object({
  "mode": z.literal("Custom"),
  "value": z.number().int().nullish(),
});

const ForecastHorizonCreate: z.ZodType = z.union([
  AutoForecastHorizonCreate,
  CustomForecastHorizonCreate,
  z.object({
    "mode": z.string().nullish(),
  }),
]);

const AutoSeasonalityCreate: z.ZodType = z.object({
  "mode": z.literal("Auto"),
});

const CustomSeasonalityCreate: z.ZodType = z.object({
  "mode": z.literal("Custom"),
  "value": z.number().int().nullish(),
});

const SeasonalityCreate: z.ZodType = z.union([
  AutoSeasonalityCreate,
  CustomSeasonalityCreate,
  z.object({
    "mode": z.string().nullish(),
  }),
]);

const AutoTargetLagsCreate: z.ZodType = z.object({
  "mode": z.literal("Auto"),
});

const CustomTargetLagsCreate: z.ZodType = z.object({
  "mode": z.literal("Custom"),
  "values": z.array(z.number().int()).nullish(),
});

const TargetLagsCreate: z.ZodType = z.union([
  AutoTargetLagsCreate,
  CustomTargetLagsCreate,
  z.object({
    "mode": z.string().nullish(),
  }),
]);

const AutoTargetRollingWindowSizeCreate: z.ZodType = z.object({
  "mode": z.literal("Auto"),
});

const CustomTargetRollingWindowSizeCreate: z.ZodType = z.object({
  "mode": z.literal("Custom"),
  "value": z.number().int().nullish(),
});

const TargetRollingWindowSizeCreate: z.ZodType = z.union([
  AutoTargetRollingWindowSizeCreate,
  CustomTargetRollingWindowSizeCreate,
  z.object({
    "mode": z.string().nullish(),
  }),
]);

const ForecastingSettingsCreate: z.ZodType = z.object({
  "countryOrRegionForHolidays": z.string().nullable().nullish(),
  "cvStepSize": z.number().int().nullable().nullish(),
  "featureLags": z.string().nullish(),
  "forecastHorizon": ForecastHorizonCreate.nullish(),
  "frequency": z.string().nullable().nullish(),
  "seasonality": SeasonalityCreate.nullish(),
  "shortSeriesHandlingConfig": z.string().nullish(),
  "targetAggregateFunction": z.string().nullish(),
  "targetLags": TargetLagsCreate.nullable().nullish(),
  "targetRollingWindowSize": TargetRollingWindowSizeCreate.nullable().nullish(),
  "timeColumnName": z.string().nullable().nullish(),
  "timeSeriesIdColumnNames": z.array(z.string()).nullable().nullish(),
  "useStl": z.string().nullish(),
});

const ForecastingTrainingSettingsCreate: z.ZodType = z.object({
  "enableDnnTraining": z.boolean().nullish(),
  "enableModelExplainability": z.boolean().nullish(),
  "enableOnnxCompatibleModels": z.boolean().nullish(),
  "enableStackEnsemble": z.boolean().nullish(),
  "enableVoteEnsemble": z.boolean().nullish(),
  "ensembleModelDownloadTimeout": z.string().nullish(),
  "stackEnsembleSettings": StackEnsembleSettingsCreate.nullable().nullish(),
  "allowedTrainingAlgorithms": z.array(z.string()).nullable().nullish(),
  "blockedTrainingAlgorithms": z.array(z.string()).nullable().nullish(),
});

const ForecastingCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("Forecasting"),
  "trainingData": MLTableJobInputCreate.nullish(),
  "cvSplitColumnNames": z.array(z.string()).nullable().nullish(),
  "featurizationSettings": TableVerticalFeaturizationSettingsCreate.nullable()
    .nullish(),
  "limitSettings": TableVerticalLimitSettingsCreate.nullable().nullish(),
  "nCrossValidations": NCrossValidationsCreate.nullable().nullish(),
  "testData": MLTableJobInputCreate.nullable().nullish(),
  "testDataSize": z.number().nullable().nullish(),
  "validationData": MLTableJobInputCreate.nullable().nullish(),
  "validationDataSize": z.number().nullable().nullish(),
  "weightColumnName": z.string().nullable().nullish(),
  "forecastingSettings": ForecastingSettingsCreate.nullable().nullish(),
  "primaryMetric": z.string().nullish(),
  "trainingSettings": ForecastingTrainingSettingsCreate.nullable().nullish(),
});

const MLFlowModelJobInputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobInputType": z.literal("mlflow_model").nullish(),
  "mode": z.string().nullish(),
  "uri": z.string().nullish(),
});

const ImageModelSettingsClassificationCreate: z.ZodType = z.object({
  "advancedSettings": z.string().nullable().nullish(),
  "amsGradient": z.boolean().nullable().nullish(),
  "augmentations": z.string().nullable().nullish(),
  "beta1": z.number().nullable().nullish(),
  "beta2": z.number().nullable().nullish(),
  "checkpointFrequency": z.number().int().nullable().nullish(),
  "checkpointModel": MLFlowModelJobInputCreate.nullable().nullish(),
  "checkpointRunId": z.string().nullable().nullish(),
  "distributed": z.boolean().nullable().nullish(),
  "earlyStopping": z.boolean().nullable().nullish(),
  "earlyStoppingDelay": z.number().int().nullable().nullish(),
  "earlyStoppingPatience": z.number().int().nullable().nullish(),
  "enableOnnxNormalization": z.boolean().nullable().nullish(),
  "evaluationFrequency": z.number().int().nullable().nullish(),
  "gradientAccumulationStep": z.number().int().nullable().nullish(),
  "layersToFreeze": z.number().int().nullable().nullish(),
  "learningRate": z.number().nullable().nullish(),
  "learningRateScheduler": z.string().nullish(),
  "modelName": z.string().nullable().nullish(),
  "momentum": z.number().nullable().nullish(),
  "nesterov": z.boolean().nullable().nullish(),
  "numberOfEpochs": z.number().int().nullable().nullish(),
  "numberOfWorkers": z.number().int().nullable().nullish(),
  "optimizer": z.string().nullish(),
  "randomSeed": z.number().int().nullable().nullish(),
  "stepLRGamma": z.number().nullable().nullish(),
  "stepLRStepSize": z.number().int().nullable().nullish(),
  "trainingBatchSize": z.number().int().nullable().nullish(),
  "validationBatchSize": z.number().int().nullable().nullish(),
  "warmupCosineLRCycles": z.number().nullable().nullish(),
  "warmupCosineLRWarmupEpochs": z.number().int().nullable().nullish(),
  "weightDecay": z.number().nullable().nullish(),
  "trainingCropSize": z.number().int().nullable().nullish(),
  "validationCropSize": z.number().int().nullable().nullish(),
  "validationResizeSize": z.number().int().nullable().nullish(),
  "weightedLoss": z.number().int().nullable().nullish(),
});

const ImageModelDistributionSettingsClassificationCreate: z.ZodType = z.object({
  "amsGradient": z.string().nullable().nullish(),
  "augmentations": z.string().nullable().nullish(),
  "beta1": z.string().nullable().nullish(),
  "beta2": z.string().nullable().nullish(),
  "distributed": z.string().nullable().nullish(),
  "earlyStopping": z.string().nullable().nullish(),
  "earlyStoppingDelay": z.string().nullable().nullish(),
  "earlyStoppingPatience": z.string().nullable().nullish(),
  "enableOnnxNormalization": z.string().nullable().nullish(),
  "evaluationFrequency": z.string().nullable().nullish(),
  "gradientAccumulationStep": z.string().nullable().nullish(),
  "layersToFreeze": z.string().nullable().nullish(),
  "learningRate": z.string().nullable().nullish(),
  "learningRateScheduler": z.string().nullable().nullish(),
  "modelName": z.string().nullable().nullish(),
  "momentum": z.string().nullable().nullish(),
  "nesterov": z.string().nullable().nullish(),
  "numberOfEpochs": z.string().nullable().nullish(),
  "numberOfWorkers": z.string().nullable().nullish(),
  "optimizer": z.string().nullable().nullish(),
  "randomSeed": z.string().nullable().nullish(),
  "stepLRGamma": z.string().nullable().nullish(),
  "stepLRStepSize": z.string().nullable().nullish(),
  "trainingBatchSize": z.string().nullable().nullish(),
  "validationBatchSize": z.string().nullable().nullish(),
  "warmupCosineLRCycles": z.string().nullable().nullish(),
  "warmupCosineLRWarmupEpochs": z.string().nullable().nullish(),
  "weightDecay": z.string().nullable().nullish(),
  "trainingCropSize": z.string().nullable().nullish(),
  "validationCropSize": z.string().nullable().nullish(),
  "validationResizeSize": z.string().nullable().nullish(),
  "weightedLoss": z.string().nullable().nullish(),
});

const ImageLimitSettingsCreate: z.ZodType = z.object({
  "maxConcurrentTrials": z.number().int().nullish(),
  "maxTrials": z.number().int().nullish(),
  "timeout": z.string().nullish(),
});

const BanditPolicyCreate: z.ZodType = z.object({
  "delayEvaluation": z.number().int().nullish(),
  "evaluationInterval": z.number().int().nullish(),
  "policyType": z.literal("Bandit"),
  "slackAmount": z.number().nullish(),
  "slackFactor": z.number().nullish(),
});

const MedianStoppingPolicyCreate: z.ZodType = z.object({
  "delayEvaluation": z.number().int().nullish(),
  "evaluationInterval": z.number().int().nullish(),
  "policyType": z.literal("MedianStopping"),
});

const TruncationSelectionPolicyCreate: z.ZodType = z.object({
  "delayEvaluation": z.number().int().nullish(),
  "evaluationInterval": z.number().int().nullish(),
  "policyType": z.literal("TruncationSelection"),
  "truncationPercentage": z.number().int().nullish(),
});

const EarlyTerminationPolicyCreate: z.ZodType = z.union([
  BanditPolicyCreate,
  MedianStoppingPolicyCreate,
  TruncationSelectionPolicyCreate,
  z.object({
    "delayEvaluation": z.number().int().nullish(),
    "evaluationInterval": z.number().int().nullish(),
    "policyType": z.string().nullish(),
  }),
]);

const ImageSweepSettingsCreate: z.ZodType = z.object({
  "earlyTermination": EarlyTerminationPolicyCreate.nullable().nullish(),
  "samplingAlgorithm": z.string().nullish(),
});

const ImageClassificationCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("ImageClassification"),
  "trainingData": MLTableJobInputCreate.nullish(),
  "modelSettings": ImageModelSettingsClassificationCreate.nullable().nullish(),
  "searchSpace": z.array(ImageModelDistributionSettingsClassificationCreate)
    .nullable().nullish(),
  "limitSettings": ImageLimitSettingsCreate.nullish(),
  "sweepSettings": ImageSweepSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate.nullable().nullish(),
  "validationDataSize": z.number().nullable().nullish(),
  "primaryMetric": z.string().nullish(),
});

const ImageClassificationMultilabelCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("ImageClassificationMultilabel"),
  "trainingData": MLTableJobInputCreate.nullish(),
  "modelSettings": ImageModelSettingsClassificationCreate.nullable().nullish(),
  "searchSpace": z.array(ImageModelDistributionSettingsClassificationCreate)
    .nullable().nullish(),
  "limitSettings": ImageLimitSettingsCreate.nullish(),
  "sweepSettings": ImageSweepSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate.nullable().nullish(),
  "validationDataSize": z.number().nullable().nullish(),
  "primaryMetric": z.string().nullish(),
});

const ImageModelSettingsObjectDetectionCreate: z.ZodType = z.object({
  "advancedSettings": z.string().nullable().nullish(),
  "amsGradient": z.boolean().nullable().nullish(),
  "augmentations": z.string().nullable().nullish(),
  "beta1": z.number().nullable().nullish(),
  "beta2": z.number().nullable().nullish(),
  "checkpointFrequency": z.number().int().nullable().nullish(),
  "checkpointModel": MLFlowModelJobInputCreate.nullable().nullish(),
  "checkpointRunId": z.string().nullable().nullish(),
  "distributed": z.boolean().nullable().nullish(),
  "earlyStopping": z.boolean().nullable().nullish(),
  "earlyStoppingDelay": z.number().int().nullable().nullish(),
  "earlyStoppingPatience": z.number().int().nullable().nullish(),
  "enableOnnxNormalization": z.boolean().nullable().nullish(),
  "evaluationFrequency": z.number().int().nullable().nullish(),
  "gradientAccumulationStep": z.number().int().nullable().nullish(),
  "layersToFreeze": z.number().int().nullable().nullish(),
  "learningRate": z.number().nullable().nullish(),
  "learningRateScheduler": z.string().nullish(),
  "modelName": z.string().nullable().nullish(),
  "momentum": z.number().nullable().nullish(),
  "nesterov": z.boolean().nullable().nullish(),
  "numberOfEpochs": z.number().int().nullable().nullish(),
  "numberOfWorkers": z.number().int().nullable().nullish(),
  "optimizer": z.string().nullish(),
  "randomSeed": z.number().int().nullable().nullish(),
  "stepLRGamma": z.number().nullable().nullish(),
  "stepLRStepSize": z.number().int().nullable().nullish(),
  "trainingBatchSize": z.number().int().nullable().nullish(),
  "validationBatchSize": z.number().int().nullable().nullish(),
  "warmupCosineLRCycles": z.number().nullable().nullish(),
  "warmupCosineLRWarmupEpochs": z.number().int().nullable().nullish(),
  "weightDecay": z.number().nullable().nullish(),
  "boxDetectionsPerImage": z.number().int().nullable().nullish(),
  "boxScoreThreshold": z.number().nullable().nullish(),
  "imageSize": z.number().int().nullable().nullish(),
  "maxSize": z.number().int().nullable().nullish(),
  "minSize": z.number().int().nullable().nullish(),
  "modelSize": z.string().nullish(),
  "multiScale": z.boolean().nullable().nullish(),
  "nmsIouThreshold": z.number().nullable().nullish(),
  "tileGridSize": z.string().nullable().nullish(),
  "tileOverlapRatio": z.number().nullable().nullish(),
  "tilePredictionsNmsThreshold": z.number().nullable().nullish(),
  "validationIouThreshold": z.number().nullable().nullish(),
  "validationMetricType": z.string().nullish(),
});

const ImageModelDistributionSettingsObjectDetectionCreate: z.ZodType = z.object(
  {
    "amsGradient": z.string().nullable().nullish(),
    "augmentations": z.string().nullable().nullish(),
    "beta1": z.string().nullable().nullish(),
    "beta2": z.string().nullable().nullish(),
    "distributed": z.string().nullable().nullish(),
    "earlyStopping": z.string().nullable().nullish(),
    "earlyStoppingDelay": z.string().nullable().nullish(),
    "earlyStoppingPatience": z.string().nullable().nullish(),
    "enableOnnxNormalization": z.string().nullable().nullish(),
    "evaluationFrequency": z.string().nullable().nullish(),
    "gradientAccumulationStep": z.string().nullable().nullish(),
    "layersToFreeze": z.string().nullable().nullish(),
    "learningRate": z.string().nullable().nullish(),
    "learningRateScheduler": z.string().nullable().nullish(),
    "modelName": z.string().nullable().nullish(),
    "momentum": z.string().nullable().nullish(),
    "nesterov": z.string().nullable().nullish(),
    "numberOfEpochs": z.string().nullable().nullish(),
    "numberOfWorkers": z.string().nullable().nullish(),
    "optimizer": z.string().nullable().nullish(),
    "randomSeed": z.string().nullable().nullish(),
    "stepLRGamma": z.string().nullable().nullish(),
    "stepLRStepSize": z.string().nullable().nullish(),
    "trainingBatchSize": z.string().nullable().nullish(),
    "validationBatchSize": z.string().nullable().nullish(),
    "warmupCosineLRCycles": z.string().nullable().nullish(),
    "warmupCosineLRWarmupEpochs": z.string().nullable().nullish(),
    "weightDecay": z.string().nullable().nullish(),
    "boxDetectionsPerImage": z.string().nullable().nullish(),
    "boxScoreThreshold": z.string().nullable().nullish(),
    "imageSize": z.string().nullable().nullish(),
    "maxSize": z.string().nullable().nullish(),
    "minSize": z.string().nullable().nullish(),
    "modelSize": z.string().nullable().nullish(),
    "multiScale": z.string().nullable().nullish(),
    "nmsIouThreshold": z.string().nullable().nullish(),
    "tileGridSize": z.string().nullable().nullish(),
    "tileOverlapRatio": z.string().nullable().nullish(),
    "tilePredictionsNmsThreshold": z.string().nullable().nullish(),
    "validationIouThreshold": z.string().nullable().nullish(),
    "validationMetricType": z.string().nullable().nullish(),
  },
);

const ImageInstanceSegmentationCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("ImageInstanceSegmentation"),
  "trainingData": MLTableJobInputCreate.nullish(),
  "modelSettings": ImageModelSettingsObjectDetectionCreate.nullable().nullish(),
  "searchSpace": z.array(ImageModelDistributionSettingsObjectDetectionCreate)
    .nullable().nullish(),
  "limitSettings": ImageLimitSettingsCreate.nullish(),
  "sweepSettings": ImageSweepSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate.nullable().nullish(),
  "validationDataSize": z.number().nullable().nullish(),
  "primaryMetric": z.string().nullish(),
});

const ImageObjectDetectionCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("ImageObjectDetection"),
  "trainingData": MLTableJobInputCreate.nullish(),
  "modelSettings": ImageModelSettingsObjectDetectionCreate.nullable().nullish(),
  "searchSpace": z.array(ImageModelDistributionSettingsObjectDetectionCreate)
    .nullable().nullish(),
  "limitSettings": ImageLimitSettingsCreate.nullish(),
  "sweepSettings": ImageSweepSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate.nullable().nullish(),
  "validationDataSize": z.number().nullable().nullish(),
  "primaryMetric": z.string().nullish(),
});

const RegressionTrainingSettingsCreate: z.ZodType = z.object({
  "enableDnnTraining": z.boolean().nullish(),
  "enableModelExplainability": z.boolean().nullish(),
  "enableOnnxCompatibleModels": z.boolean().nullish(),
  "enableStackEnsemble": z.boolean().nullish(),
  "enableVoteEnsemble": z.boolean().nullish(),
  "ensembleModelDownloadTimeout": z.string().nullish(),
  "stackEnsembleSettings": StackEnsembleSettingsCreate.nullable().nullish(),
  "allowedTrainingAlgorithms": z.array(z.string()).nullable().nullish(),
  "blockedTrainingAlgorithms": z.array(z.string()).nullable().nullish(),
});

const RegressionCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("Regression"),
  "trainingData": MLTableJobInputCreate.nullish(),
  "cvSplitColumnNames": z.array(z.string()).nullable().nullish(),
  "featurizationSettings": TableVerticalFeaturizationSettingsCreate.nullable()
    .nullish(),
  "limitSettings": TableVerticalLimitSettingsCreate.nullable().nullish(),
  "nCrossValidations": NCrossValidationsCreate.nullable().nullish(),
  "testData": MLTableJobInputCreate.nullable().nullish(),
  "testDataSize": z.number().nullable().nullish(),
  "validationData": MLTableJobInputCreate.nullable().nullish(),
  "validationDataSize": z.number().nullable().nullish(),
  "weightColumnName": z.string().nullable().nullish(),
  "primaryMetric": z.string().nullish(),
  "trainingSettings": RegressionTrainingSettingsCreate.nullable().nullish(),
});

const NlpVerticalFeaturizationSettingsCreate: z.ZodType = z.object({
  "datasetLanguage": z.string().nullable().nullish(),
});

const NlpVerticalLimitSettingsCreate: z.ZodType = z.object({
  "maxConcurrentTrials": z.number().int().nullish(),
  "maxTrials": z.number().int().nullish(),
  "timeout": z.string().nullish(),
});

const TextClassificationCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("TextClassification"),
  "trainingData": MLTableJobInputCreate.nullish(),
  "featurizationSettings": NlpVerticalFeaturizationSettingsCreate.nullable()
    .nullish(),
  "limitSettings": NlpVerticalLimitSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate.nullable().nullish(),
  "primaryMetric": z.string().nullish(),
});

const TextClassificationMultilabelCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("TextClassificationMultilabel"),
  "trainingData": MLTableJobInputCreate.nullish(),
  "featurizationSettings": NlpVerticalFeaturizationSettingsCreate.nullable()
    .nullish(),
  "limitSettings": NlpVerticalLimitSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate.nullable().nullish(),
});

const TextNerCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("TextNER"),
  "trainingData": MLTableJobInputCreate.nullish(),
  "featurizationSettings": NlpVerticalFeaturizationSettingsCreate.nullable()
    .nullish(),
  "limitSettings": NlpVerticalLimitSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate.nullable().nullish(),
});

const AutoMLVerticalCreate: z.ZodType = z.union([
  ClassificationCreate,
  ForecastingCreate,
  ImageClassificationCreate,
  ImageClassificationMultilabelCreate,
  ImageInstanceSegmentationCreate,
  ImageObjectDetectionCreate,
  RegressionCreate,
  TextClassificationCreate,
  TextClassificationMultilabelCreate,
  TextNerCreate,
  z.object({
    "logVerbosity": z.string().nullish(),
    "targetColumnName": z.string().nullable().nullish(),
    "taskType": z.string().nullish(),
    "trainingData": MLTableJobInputCreate.nullish(),
  }),
]);

const AutoMLJobCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "componentId": z.string().nullable().nullish(),
  "computeId": z.string().nullable().nullish(),
  "displayName": z.string().nullable().nullish(),
  "experimentName": z.string().nullish(),
  "identity": IdentityConfigurationCreate.nullable().nullish(),
  "isArchived": z.boolean().nullish(),
  "jobType": z.literal("AutoML"),
  "notificationSetting": NotificationSettingCreate.nullable().nullish(),
  "parentJobName": z.string().nullable().nullish(),
  "services": z.record(z.string(), JobServiceCreate.nullable().nullable())
    .nullable().nullish(),
  "environmentId": z.string().nullable().nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "outputs": z.record(z.string(), JobOutputCreate.nullable().nullable())
    .nullable().nullish(),
  "queueSettings": QueueSettingsCreate.nullable().nullish(),
  "resources": JobResourceConfigurationCreate.nullish(),
  "taskDetails": AutoMLVerticalCreate.nullish(),
});

const MpiCreate: z.ZodType = z.object({
  "distributionType": z.literal("Mpi"),
  "processCountPerInstance": z.number().int().nullable().nullish(),
});

const PyTorchCreate: z.ZodType = z.object({
  "distributionType": z.literal("PyTorch"),
  "processCountPerInstance": z.number().int().nullable().nullish(),
});

const RayCreate: z.ZodType = z.object({
  "distributionType": z.literal("Ray"),
  "port": z.number().int().nullish(),
  "address": z.string().nullable().nullish(),
  "includeDashboard": z.boolean().nullish(),
  "dashboardPort": z.number().int().nullish(),
  "headNodeAdditionalArgs": z.string().nullable().nullish(),
  "workerNodeAdditionalArgs": z.string().nullable().nullish(),
  "enableRemoteAccessClientServer": z.boolean().nullish(),
});

const TensorFlowCreate: z.ZodType = z.object({
  "distributionType": z.literal("TensorFlow"),
  "parameterServerCount": z.number().int().nullish(),
  "workerCount": z.number().int().nullable().nullish(),
});

const DistributionConfigurationCreate: z.ZodType = z.union([
  MpiCreate,
  PyTorchCreate,
  RayCreate,
  TensorFlowCreate,
  z.object({
    "distributionType": z.string().nullish(),
  }),
]);

const MLTableJobInputCreate2: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobInputType": z.literal("mltable"),
  "mode": z.string().nullish(),
  "uri": z.string().nullish(),
});

const CustomModelJobInputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobInputType": z.literal("custom_model"),
  "mode": z.string().nullish(),
  "uri": z.string().nullish(),
});

const MLFlowModelJobInputCreate2: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobInputType": z.literal("mlflow_model"),
  "mode": z.string().nullish(),
  "uri": z.string().nullish(),
});

const LiteralJobInputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobInputType": z.literal("literal"),
  "value": z.string().nullish(),
});

const TritonModelJobInputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobInputType": z.literal("triton_model"),
  "mode": z.string().nullish(),
  "uri": z.string().nullish(),
});

const UriFileJobInputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobInputType": z.literal("uri_file"),
  "mode": z.string().nullish(),
  "uri": z.string().nullish(),
});

const UriFolderJobInputCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "jobInputType": z.literal("uri_folder"),
  "mode": z.string().nullish(),
  "uri": z.string().nullish(),
});

const JobInputCreate: z.ZodType = z.union([
  MLTableJobInputCreate2,
  CustomModelJobInputCreate,
  MLFlowModelJobInputCreate2,
  LiteralJobInputCreate,
  TritonModelJobInputCreate,
  UriFileJobInputCreate,
  UriFolderJobInputCreate,
  z.object({
    "description": z.string().nullable().nullish(),
    "jobInputType": z.string().nullish(),
  }),
]);

const CommandJobLimitsCreate: z.ZodType = z.object({
  "jobLimitsType": z.literal("Command").nullish(),
  "timeout": z.string().nullable().nullish(),
});

const CommandJobCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "componentId": z.string().nullable().nullish(),
  "computeId": z.string().nullable().nullish(),
  "displayName": z.string().nullable().nullish(),
  "experimentName": z.string().nullish(),
  "identity": IdentityConfigurationCreate.nullable().nullish(),
  "isArchived": z.boolean().nullish(),
  "jobType": z.literal("Command"),
  "notificationSetting": NotificationSettingCreate.nullable().nullish(),
  "parentJobName": z.string().nullable().nullish(),
  "services": z.record(z.string(), JobServiceCreate.nullable().nullable())
    .nullable().nullish(),
  "codeId": z.string().nullable().nullish(),
  "command": z.string().nullish(),
  "distribution": DistributionConfigurationCreate.nullable().nullish(),
  "environmentId": z.string().nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "inputs": z.record(z.string(), JobInputCreate.nullable().nullable())
    .nullable().nullish(),
  "limits": CommandJobLimitsCreate.nullable().nullish(),
  "outputs": z.record(z.string(), JobOutputCreate.nullable().nullable())
    .nullable().nullish(),
  "queueSettings": QueueSettingsCreate.nullable().nullish(),
  "resources": JobResourceConfigurationCreate.nullish(),
});

const PromptSettingsCreate: z.ZodType = z.object({
  "enableChainOfDensity": z.boolean().nullish(),
  "enableChainOfThought": z.boolean().nullish(),
  "maxLenSummary": z.number().int().nullish(),
});

const TeacherModelEndpointCreate: z.ZodType = z.object({
  "endpointName": z.string().nullable().nullish(),
});

const TeacherModelEndpointRequestSettingsCreate: z.ZodType = z.object({
  "minEndpointSuccessRatio": z.number().nullish(),
  "requestBatchSize": z.number().int().nullish(),
});

const TeacherModelSettingsCreate: z.ZodType = z.object({
  "teacherModelEndpointRequestSettings":
    TeacherModelEndpointRequestSettingsCreate.nullable().nullish(),
  "teacherModelInferenceParameters": z.record(
    z.string(),
    z.string().nullable().nullable(),
  ).nullable().nullish(),
});

const LabelGenerationCreate: z.ZodType = z.object({
  "dataGenerationTaskType": z.string().nullish(),
  "dataGenerationType": z.literal("LabelGeneration"),
  "promptSettings": PromptSettingsCreate.nullable().nullish(),
  "teacherModelEndpoint": TeacherModelEndpointCreate.nullish(),
  "teacherModelSettings": TeacherModelSettingsCreate.nullable().nullish(),
  "trainingData": JobInputCreate.nullable().nullish(),
  "validationData": JobInputCreate.nullable().nullish(),
});

const DataGenerationVerticalCreate: z.ZodType = z.union([
  LabelGenerationCreate,
  z.object({
    "dataGenerationTaskType": z.string().nullish(),
    "dataGenerationType": z.string().nullish(),
    "promptSettings": PromptSettingsCreate.nullable().nullish(),
    "teacherModelEndpoint": TeacherModelEndpointCreate.nullish(),
    "teacherModelSettings": TeacherModelSettingsCreate.nullable().nullish(),
  }),
]);

const FinetuningDetailsCreate: z.ZodType = z.object({
  "hyperParameters": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "studentModel": JobInputCreate.nullish(),
});

const JobResourcesCreate: z.ZodType = z.object({
  "instanceTypes": z.array(z.string()).nullish(),
});

const DistillationJobCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "componentId": z.string().nullable().nullish(),
  "computeId": z.string().nullable().nullish(),
  "displayName": z.string().nullable().nullish(),
  "experimentName": z.string().nullish(),
  "identity": IdentityConfigurationCreate.nullable().nullish(),
  "isArchived": z.boolean().nullish(),
  "jobType": z.literal("Distillation"),
  "notificationSetting": NotificationSettingCreate.nullable().nullish(),
  "parentJobName": z.string().nullable().nullish(),
  "services": z.record(z.string(), JobServiceCreate.nullable().nullable())
    .nullable().nullish(),
  "dataGenerationDetails": DataGenerationVerticalCreate.nullish(),
  "finetuningDetails": FinetuningDetailsCreate.nullish(),
  "outputs": z.record(z.string(), JobOutputCreate.nullable().nullable())
    .nullish(),
  "queueSettings": QueueSettingsCreate.nullable().nullish(),
  "resources": JobResourcesCreate.nullish(),
});

const AzureOpenAiHyperParametersCreate: z.ZodType = z.object({
  "batchSize": z.number().int().nullable().nullish(),
  "learningRateMultiplier": z.number().nullable().nullish(),
  "nEpochs": z.number().int().nullable().nullish(),
});

const AzureOpenAiFineTuningCreate: z.ZodType = z.object({
  "model": JobInputCreate.nullish(),
  "modelProvider": z.literal("AzureOpenAI"),
  "taskType": z.string().nullish(),
  "trainingData": JobInputCreate.nullish(),
  "validationData": JobInputCreate.nullable().nullish(),
  "hyperParameters": AzureOpenAiHyperParametersCreate.nullable().nullish(),
});

const CustomModelFineTuningCreate: z.ZodType = z.object({
  "model": JobInputCreate.nullish(),
  "modelProvider": z.literal("Custom"),
  "taskType": z.string().nullish(),
  "trainingData": JobInputCreate.nullish(),
  "validationData": JobInputCreate.nullable().nullish(),
  "hyperParameters": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
});

const FineTuningVerticalCreate: z.ZodType = z.union([
  AzureOpenAiFineTuningCreate,
  CustomModelFineTuningCreate,
  z.object({
    "model": JobInputCreate.nullish(),
    "modelProvider": z.string().nullish(),
    "taskType": z.string().nullish(),
    "trainingData": JobInputCreate.nullish(),
    "validationData": JobInputCreate.nullable().nullish(),
  }),
]);

const FineTuningJobCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "componentId": z.string().nullable().nullish(),
  "computeId": z.string().nullable().nullish(),
  "displayName": z.string().nullable().nullish(),
  "experimentName": z.string().nullish(),
  "identity": IdentityConfigurationCreate.nullable().nullish(),
  "isArchived": z.boolean().nullish(),
  "jobType": z.literal("FineTuning"),
  "notificationSetting": NotificationSettingCreate.nullable().nullish(),
  "parentJobName": z.string().nullable().nullish(),
  "services": z.record(z.string(), JobServiceCreate.nullable().nullable())
    .nullable().nullish(),
  "fineTuningDetails": FineTuningVerticalCreate.nullish(),
  "outputs": z.record(z.string(), JobOutputCreate.nullable().nullable())
    .nullish(),
  "queueSettings": QueueSettingsCreate.nullable().nullish(),
  "resources": JobResourcesCreate.nullish(),
});

const PipelineJobCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "componentId": z.string().nullable().nullish(),
  "computeId": z.string().nullable().nullish(),
  "displayName": z.string().nullable().nullish(),
  "experimentName": z.string().nullish(),
  "identity": IdentityConfigurationCreate.nullable().nullish(),
  "isArchived": z.boolean().nullish(),
  "jobType": z.literal("Pipeline"),
  "notificationSetting": NotificationSettingCreate.nullable().nullish(),
  "parentJobName": z.string().nullable().nullish(),
  "services": z.record(z.string(), JobServiceCreate.nullable().nullable())
    .nullable().nullish(),
  "inputs": z.record(z.string(), JobInputCreate.nullable().nullable())
    .nullable().nullish(),
  "jobs": z.record(z.string(), z.unknown().nullable().nullable()).nullable()
    .nullish(),
  "outputs": z.record(z.string(), JobOutputCreate.nullable().nullable())
    .nullable().nullish(),
  "settings": z.unknown().nullable().nullish(),
  "sourceJobId": z.string().nullable().nullish(),
});

const SparkJobPythonEntryCreate: z.ZodType = z.object({
  "sparkJobEntryType": z.literal("SparkJobPythonEntry"),
  "file": z.string().nullish(),
});

const SparkJobScalaEntryCreate: z.ZodType = z.object({
  "sparkJobEntryType": z.literal("SparkJobScalaEntry"),
  "className": z.string().nullish(),
});

const SparkJobEntryCreate: z.ZodType = z.union([
  SparkJobPythonEntryCreate,
  SparkJobScalaEntryCreate,
  z.object({
    "sparkJobEntryType": z.string().nullish(),
  }),
]);

const SparkResourceConfigurationCreate: z.ZodType = z.object({
  "instanceType": z.string().nullable().nullish(),
  "runtimeVersion": z.string().nullish(),
});

const SparkJobCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "componentId": z.string().nullable().nullish(),
  "computeId": z.string().nullable().nullish(),
  "displayName": z.string().nullable().nullish(),
  "experimentName": z.string().nullish(),
  "identity": IdentityConfigurationCreate.nullable().nullish(),
  "isArchived": z.boolean().nullish(),
  "jobType": z.literal("Spark"),
  "notificationSetting": NotificationSettingCreate.nullable().nullish(),
  "parentJobName": z.string().nullable().nullish(),
  "services": z.record(z.string(), JobServiceCreate.nullable().nullable())
    .nullable().nullish(),
  "archives": z.array(z.string()).nullable().nullish(),
  "args": z.string().nullable().nullish(),
  "codeId": z.string().nullish(),
  "conf": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "entry": SparkJobEntryCreate.nullish(),
  "environmentId": z.string().nullable().nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "files": z.array(z.string()).nullable().nullish(),
  "inputs": z.record(z.string(), JobInputCreate.nullable().nullable())
    .nullable().nullish(),
  "jars": z.array(z.string()).nullable().nullish(),
  "outputs": z.record(z.string(), JobOutputCreate.nullable().nullable())
    .nullable().nullish(),
  "pyFiles": z.array(z.string()).nullable().nullish(),
  "queueSettings": QueueSettingsCreate.nullable().nullish(),
  "resources": SparkResourceConfigurationCreate.nullable().nullish(),
});

const SweepJobLimitsCreate: z.ZodType = z.object({
  "jobLimitsType": z.literal("Sweep").nullish(),
  "timeout": z.string().nullable().nullish(),
  "maxConcurrentTrials": z.number().int().nullable().nullish(),
  "maxTotalTrials": z.number().int().nullable().nullish(),
  "trialTimeout": z.string().nullable().nullish(),
});

const ObjectiveCreate: z.ZodType = z.object({
  "goal": z.string().nullish(),
  "primaryMetric": z.string().nullish(),
});

const BayesianSamplingAlgorithmCreate: z.ZodType = z.object({
  "samplingAlgorithmType": z.literal("Bayesian"),
});

const GridSamplingAlgorithmCreate: z.ZodType = z.object({
  "samplingAlgorithmType": z.literal("Grid"),
});

const RandomSamplingAlgorithmCreate: z.ZodType = z.object({
  "samplingAlgorithmType": z.literal("Random"),
  "rule": z.string().nullish(),
  "seed": z.number().int().nullable().nullish(),
});

const SamplingAlgorithmCreate: z.ZodType = z.union([
  BayesianSamplingAlgorithmCreate,
  GridSamplingAlgorithmCreate,
  RandomSamplingAlgorithmCreate,
  z.object({
    "samplingAlgorithmType": z.string().nullish(),
  }),
]);

const TrialComponentCreate: z.ZodType = z.object({
  "codeId": z.string().nullable().nullish(),
  "command": z.string().nullish(),
  "distribution": DistributionConfigurationCreate.nullable().nullish(),
  "environmentId": z.string().nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "resources": JobResourceConfigurationCreate.nullish(),
});

const SweepJobCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "componentId": z.string().nullable().nullish(),
  "computeId": z.string().nullable().nullish(),
  "displayName": z.string().nullable().nullish(),
  "experimentName": z.string().nullish(),
  "identity": IdentityConfigurationCreate.nullable().nullish(),
  "isArchived": z.boolean().nullish(),
  "jobType": z.literal("Sweep"),
  "notificationSetting": NotificationSettingCreate.nullable().nullish(),
  "parentJobName": z.string().nullable().nullish(),
  "services": z.record(z.string(), JobServiceCreate.nullable().nullable())
    .nullable().nullish(),
  "earlyTermination": EarlyTerminationPolicyCreate.nullable().nullish(),
  "inputs": z.record(z.string(), JobInputCreate.nullable().nullable())
    .nullable().nullish(),
  "limits": SweepJobLimitsCreate.nullish(),
  "objective": ObjectiveCreate.nullish(),
  "outputs": z.record(z.string(), JobOutputCreate.nullable().nullable())
    .nullable().nullish(),
  "queueSettings": QueueSettingsCreate.nullable().nullish(),
  "samplingAlgorithm": SamplingAlgorithmCreate.nullish(),
  "searchSpace": z.unknown().nullish(),
  "trial": TrialComponentCreate.nullish(),
});

const JobBasePropertiesCreate: z.ZodType = z.union([
  AutoMLJobCreate,
  CommandJobCreate,
  DistillationJobCreate,
  FineTuningJobCreate,
  PipelineJobCreate,
  SparkJobCreate,
  SweepJobCreate,
  z.object({
    "description": z.string().nullable().nullish(),
    "properties": z.record(z.string(), z.string().nullable().nullable())
      .nullable().nullish(),
    "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
      .nullish(),
    "componentId": z.string().nullable().nullish(),
    "computeId": z.string().nullable().nullish(),
    "displayName": z.string().nullable().nullish(),
    "experimentName": z.string().nullish(),
    "identity": IdentityConfigurationCreate.nullable().nullish(),
    "isArchived": z.boolean().nullish(),
    "jobType": z.string().nullish(),
    "notificationSetting": NotificationSettingCreate.nullable().nullish(),
    "parentJobName": z.string().nullable().nullish(),
    "services": z.record(z.string(), JobServiceCreate.nullable().nullable())
      .nullable().nullish(),
  }),
]);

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

const IdentityConfiguration = z.looseObject({
  "identityType": z.string().describe(
    "[Required] Specifies the type of identity framework.",
  ).nullish(),
});

const Webhook = z.looseObject({
  "eventType": z.string().nullable().describe(
    "Send callback on a specified notification event",
  ).nullish(),
  "webhookType": z.string().describe(
    "[Required] Specifies the type of service to send a callback",
  ).nullish(),
});

const NotificationSetting = z.looseObject({
  "emailOn": z.array(z.string()).nullable().describe(
    "Send email notification to user on specified notification type",
  ).nullish(),
  "emails": z.array(z.string()).nullable().describe(
    "This is the email recipient list which has a limitation of 499 characters in total concat with comma separator",
  ).nullish(),
  "webhooks": z.record(z.string(), Webhook.nullable().nullable()).nullable()
    .describe(
      "Send webhook callback to a service. Key is a user-provided name for the webhook.",
    ).nullish(),
});

const Nodes = z.looseObject({
  "nodesValueType": z.string().describe("[Required] Type of the Nodes value")
    .nullish(),
});

const JobService = z.looseObject({
  "endpoint": z.string().nullable().describe("Url for endpoint.").nullish(),
  "errorMessage": z.string().nullable().describe("Any error in the service.")
    .nullish(),
  "jobServiceType": z.string().nullable().describe("Endpoint type.").nullish(),
  "nodes": Nodes.nullable().describe(
    "Nodes that user would like to start the service on.\nIf Nodes is not set or set to null, the service will only be started on leader node.",
  ).nullish(),
  "port": z.number().int().nullable().describe("Port for endpoint.").nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("Additional properties to set on the endpoint.")
    .nullish(),
  "status": z.string().nullable().describe("Status of endpoint.").nullish(),
});

const JobBaseProperties = z.looseObject({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("The asset property dictionary.").nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Tag dictionary. Tags can be added, removed, and updated.")
    .nullish(),
  "componentId": z.string().nullable().describe(
    "ARM resource ID of the component resource.",
  ).nullish(),
  "computeId": z.string().nullable().describe(
    "ARM resource ID of the compute resource.",
  ).nullish(),
  "displayName": z.string().nullable().describe("Display name of job.")
    .nullish(),
  "experimentName": z.string().describe(
    'The name of the experiment the job belongs to. If not set, the job is placed in the "Default" experiment.',
  ).nullish(),
  "identity": IdentityConfiguration.nullable().describe(
    "Identity configuration. If set, this should be one of AmlToken, ManagedIdentity, UserIdentity or null.\nDefaults to AmlToken if null.",
  ).nullish(),
  "isArchived": z.boolean().describe("Is the asset archived?").nullish(),
  "jobType": z.string().describe("[Required] Specifies the type of job.")
    .nullish(),
  "notificationSetting": NotificationSetting.nullable().describe(
    "Notification setting for the job",
  ).nullish(),
  "parentJobName": z.string().nullable().describe("Parent job name.").nullish(),
  "services": z.record(z.string(), JobService.nullable().nullable()).nullable()
    .describe(
      "List of JobEndpoints.\nFor local jobs, a job endpoint will have an endpoint value of FileStreamObject.",
    ).nullish(),
  "status": z.string().describe("Status of the job.").nullish(),
});

const JobBase = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name and identifier for the Job. This is case-sensitive.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": JobBaseProperties.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": JobBasePropertiesCreate.nullish(),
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
  "name": z.string().describe("Name of the workspace-job (path parameter id).")
    .optional(),
  "properties": JobBasePropertiesInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/jobs. Registered at `@swamp/azure/machinelearningservices/workspace-job`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-job",
  version: "2026.12.18.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.MachineLearningServices/workspaces/jobs as last read from Azure",
      schema: JobBase,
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
      description: "A workspace-job found by list, named from its ARM ID",
      schema: JobBase,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Job by name/id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a Job (asynchronous).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-job resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "jobType": z.string().describe("Type of job to be returned.")
          .optional(),
        "tag": z.string().describe("Jobs returned will have this tag key.")
          .optional(),
        "listViewType": z.string().describe(
          "View type for including/excluding (for example) archived entities. Known values: ActiveOnly, ArchivedOnly, All.",
        ).optional(),
        "propertiesArg": z.string().describe(
          "Comma-separated list of user property names (and optionally values). Example: prop1,prop2=value2",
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
    "cancel": {
      description: "Cancels a Job (asynchronous).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
  },
};
