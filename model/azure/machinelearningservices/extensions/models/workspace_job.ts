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
  dropKeys,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/jobs/{id}",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/jobs/{id}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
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
        "2026-11-01",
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

const WebhookInput2 = z.looseObject({
  "eventType": z.string().describe(
    "Send callback on a specified notification event Set at create; cannot change.",
  ).nullish(),
  "webhookType": z.string().describe(
    "[Required] Specifies the type of service to send a callback Known values: AzureDevOps. Set at create; cannot change.",
  ),
});

const PartialNotificationSettingInput = z.object({
  "webhooks": z.record(z.string(), WebhookInput2.nullable()).describe(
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

const JobOutputInput = z.looseObject({
  "description": z.string().nullable().describe(
    "Description for the output. Set at create; cannot change.",
  ).nullish(),
  "jobOutputType": z.string().describe(
    "[Required] Specifies the type of job. Known values: uri_file, uri_folder, mltable, custom_model, mlflow_model, triton_model. Set at create; cannot change.",
  ),
});

const QueueSettingsInput = z.object({
  "jobTier": z.string().describe(
    "Enum to determine the job tier. Known values: Null, Spot, Basic, Standard, Premium. Set at create; cannot change.",
  ).nullish(),
});

const JobResourceConfigurationInput = z.object({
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
  "dockerArgs": z.string().nullable().describe(
    "Extra arguments to pass to the Docker run command. This would override any parameters that have already been set by the system, or in this section. This parameter is only supported for Azure ML compute types. Set at create; cannot change.",
  ).nullish(),
  "dockerArgsList": z.array(z.string()).nullable().describe(
    "Extra arguments to pass to the Docker run command, as a collection. This would override any parameters that have already been set by the system, or in this section. This parameter is only supported for Azure ML compute types. Set at create; cannot change.",
  ).nullish(),
  "shmSize": z.string().describe(
    "Size of the docker container's shared memory block. This should be in the format of (number)(unit) where number as to be greater than 0 and the unit can be one of b(bytes), k(kilobytes), m(megabytes), or g(gigabytes). Set at create; cannot change.",
  ).nullish(),
});

const JobResourcesInput = z.object({
  "instanceTypes": z.array(z.string()).describe(
    "List of instance types to choose from. Set at create; cannot change.",
  ).nullish(),
});

const SparkResourceConfigurationInput = z.object({
  "instanceType": z.string().nullable().describe(
    "Optional type of VM used as supported by the compute target. Set at create; cannot change.",
  ).nullish(),
  "runtimeVersion": z.string().describe(
    "Version of spark runtime used for the job. Set at create; cannot change.",
  ).nullish(),
});

const MLTableJobInputInput = z.object({
  "description": z.string().nullable().describe(
    "Description for the input. Set at create; cannot change.",
  ).nullish(),
  "jobInputType": z.literal("mltable").describe(
    "[Required] Specifies the type of job.",
  ),
  "mode": z.string().describe(
    "Enum to determine the input data delivery mode. Known values: ReadOnlyMount, ReadWriteMount, Download, Direct, EvalMount, EvalDownload. Set at create; cannot change.",
  ).nullish(),
  "uri": z.string().describe("[Required] Input Asset URI."),
});

const ColumnTransformerInput = z.object({
  "fields": z.array(z.string()).nullable().describe(
    "Fields to apply transformer logic on.",
  ).nullish(),
  "parameters": z.unknown().nullable().describe(
    "Different properties to be passed to transformer.\nInput expected is dictionary of key,value pairs in JSON format.",
  ).nullish(),
});

const TableVerticalFeaturizationSettingsInput = z.object({
  "datasetLanguage": z.string().nullable().describe(
    "Dataset language, useful for the text data.",
  ).nullish(),
  "blockedTransformers": z.array(z.string()).nullable().describe(
    "These transformers shall not be used in featurization.",
  ).nullish(),
  "columnNameAndTypes": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe(
      "Dictionary of column name and its type (int, float, string, datetime etc).",
    ).nullish(),
  "enableDnnFeaturization": z.boolean().describe(
    "Determines whether to use Dnn based featurizers for data featurization.",
  ).nullish(),
  "mode": z.string().describe(
    "Featurization mode - User can keep the default 'Auto' mode and AutoML will take care of necessary transformation of the data in featurization phase.\nIf 'Off' is selected then no featurization is done.\nIf 'Custom' is selected then user can specify additional inputs to customize how featurization is done. Known values: Auto, Custom, Off.",
  ).nullish(),
  "transformerParams": z.record(
    z.string(),
    z.array(ColumnTransformerInput).nullable().nullable(),
  ).nullable().describe(
    "User can specify additional transformers to be used along with the columns to which it would be applied and parameters for the transformer constructor.",
  ).nullish(),
});

const NlpVerticalFeaturizationSettingsInput = z.object({
  "datasetLanguage": z.string().nullable().describe(
    "Dataset language, useful for the text data.",
  ).nullish(),
});

const TableVerticalLimitSettingsInput = z.object({
  "enableEarlyTermination": z.boolean().describe(
    "Enable early termination, determines whether or not if AutoMLJob will terminate early if there is no score improvement in last 20 iterations.",
  ).nullish(),
  "exitScore": z.number().nullable().describe("Exit score for the AutoML job.")
    .nullish(),
  "maxConcurrentTrials": z.number().int().describe(
    "Maximum Concurrent iterations.",
  ).nullish(),
  "maxCoresPerTrial": z.number().int().describe("Max cores per iteration.")
    .nullish(),
  "maxTrials": z.number().int().describe("Number of iterations.").nullish(),
  "timeout": z.string().describe("AutoML job timeout.").nullish(),
  "trialTimeout": z.string().describe("Iteration timeout.").nullish(),
});

const ImageLimitSettingsInput = z.object({
  "maxConcurrentTrials": z.number().int().describe(
    "Maximum number of concurrent AutoML iterations.",
  ).nullish(),
  "maxTrials": z.number().int().describe("Maximum number of AutoML iterations.")
    .nullish(),
  "timeout": z.string().describe("AutoML job timeout.").nullish(),
});

const NlpVerticalLimitSettingsInput = z.object({
  "maxConcurrentTrials": z.number().int().describe(
    "Maximum Concurrent AutoML iterations.",
  ).nullish(),
  "maxTrials": z.number().int().describe("Number of AutoML iterations.")
    .nullish(),
  "timeout": z.string().describe("AutoML job timeout.").nullish(),
});

const NCrossValidationsInput = z.looseObject({
  "mode": z.string().describe(
    "[Required] Mode for determining N-Cross validations. Known values: Auto, Custom. Set at create; cannot change.",
  ),
});

const StackEnsembleSettingsInput = z.object({
  "stackMetaLearnerKWargs": z.unknown().nullable().describe(
    "Optional parameters to pass to the initializer of the meta-learner.",
  ).nullish(),
  "stackMetaLearnerTrainPercentage": z.number().describe(
    "Specifies the proportion of the training set (when choosing train and validation type of training) to be reserved for training the meta-learner. Default value is 0.2.",
  ).nullish(),
  "stackMetaLearnerType": z.string().describe(
    "The meta-learner is a model trained on the output of the individual heterogeneous models.\\r\\nDefault meta-learners are LogisticRegression for classification tasks (or LogisticRegressionCV if cross-validation is enabled) and ElasticNet for regression/forecasting tasks (or ElasticNetCV if cross-validation is enabled).\\r\\nThis parameter can be one of the following strings: LogisticRegression, LogisticRegressionCV, LightGBMClassifier, ElasticNet, ElasticNetCV, LightGBMRegressor, or LinearRegression Known values: None, LogisticRegression, LogisticRegressionCV, LightGBMClassifier, ElasticNet, ElasticNetCV, LightGBMRegressor, LinearRegression.",
  ).nullish(),
});

const ClassificationTrainingSettingsInput = z.object({
  "enableDnnTraining": z.boolean().describe(
    "Enable recommendation of DNN models.",
  ).nullish(),
  "enableModelExplainability": z.boolean().describe(
    "Flag to turn on explainability on best model.",
  ).nullish(),
  "enableOnnxCompatibleModels": z.boolean().describe(
    "Flag for enabling onnx compatible models.",
  ).nullish(),
  "enableStackEnsemble": z.boolean().describe("Enable stack ensemble run.")
    .nullish(),
  "enableVoteEnsemble": z.boolean().describe("Enable voting ensemble run.")
    .nullish(),
  "ensembleModelDownloadTimeout": z.string().describe(
    "During VotingEnsemble and StackEnsemble model generation, multiple fitted models from the previous child runs are downloaded.\nConfigure this parameter with a higher value than 300 secs, if more time is needed.",
  ).nullish(),
  "stackEnsembleSettings": StackEnsembleSettingsInput.nullable().describe(
    "Stack ensemble settings for stack ensemble run.",
  ).nullish(),
  "allowedTrainingAlgorithms": z.array(z.string()).nullable().describe(
    "Allowed models for classification task.",
  ).nullish(),
  "blockedTrainingAlgorithms": z.array(z.string()).nullable().describe(
    "Blocked models for classification task.",
  ).nullish(),
});

const ForecastingTrainingSettingsInput = z.object({
  "enableDnnTraining": z.boolean().describe(
    "Enable recommendation of DNN models.",
  ).nullish(),
  "enableModelExplainability": z.boolean().describe(
    "Flag to turn on explainability on best model.",
  ).nullish(),
  "enableOnnxCompatibleModels": z.boolean().describe(
    "Flag for enabling onnx compatible models.",
  ).nullish(),
  "enableStackEnsemble": z.boolean().describe("Enable stack ensemble run.")
    .nullish(),
  "enableVoteEnsemble": z.boolean().describe("Enable voting ensemble run.")
    .nullish(),
  "ensembleModelDownloadTimeout": z.string().describe(
    "During VotingEnsemble and StackEnsemble model generation, multiple fitted models from the previous child runs are downloaded.\nConfigure this parameter with a higher value than 300 secs, if more time is needed.",
  ).nullish(),
  "stackEnsembleSettings": StackEnsembleSettingsInput.nullable().describe(
    "Stack ensemble settings for stack ensemble run.",
  ).nullish(),
  "allowedTrainingAlgorithms": z.array(z.string()).nullable().describe(
    "Allowed models for forecasting task.",
  ).nullish(),
  "blockedTrainingAlgorithms": z.array(z.string()).nullable().describe(
    "Blocked models for forecasting task.",
  ).nullish(),
});

const RegressionTrainingSettingsInput = z.object({
  "enableDnnTraining": z.boolean().describe(
    "Enable recommendation of DNN models.",
  ).nullish(),
  "enableModelExplainability": z.boolean().describe(
    "Flag to turn on explainability on best model.",
  ).nullish(),
  "enableOnnxCompatibleModels": z.boolean().describe(
    "Flag for enabling onnx compatible models.",
  ).nullish(),
  "enableStackEnsemble": z.boolean().describe("Enable stack ensemble run.")
    .nullish(),
  "enableVoteEnsemble": z.boolean().describe("Enable voting ensemble run.")
    .nullish(),
  "ensembleModelDownloadTimeout": z.string().describe(
    "During VotingEnsemble and StackEnsemble model generation, multiple fitted models from the previous child runs are downloaded.\nConfigure this parameter with a higher value than 300 secs, if more time is needed.",
  ).nullish(),
  "stackEnsembleSettings": StackEnsembleSettingsInput.nullable().describe(
    "Stack ensemble settings for stack ensemble run.",
  ).nullish(),
  "allowedTrainingAlgorithms": z.array(z.string()).nullable().describe(
    "Allowed models for regression task.",
  ).nullish(),
  "blockedTrainingAlgorithms": z.array(z.string()).nullable().describe(
    "Blocked models for regression task.",
  ).nullish(),
});

const ForecastHorizonInput = z.looseObject({
  "mode": z.string().describe(
    "[Required] Set forecast horizon value selection mode. Known values: Auto, Custom. Set at create; cannot change.",
  ),
});

const SeasonalityInput = z.looseObject({
  "mode": z.string().describe(
    "[Required] Seasonality mode. Known values: Auto, Custom. Set at create; cannot change.",
  ),
});

const TargetLagsInput = z.looseObject({
  "mode": z.string().describe(
    "[Required] Set target lags mode - Auto/Custom Known values: Auto, Custom. Set at create; cannot change.",
  ),
});

const TargetRollingWindowSizeInput = z.looseObject({
  "mode": z.string().describe(
    "[Required] TargetRollingWindowSiz detection mode. Known values: Auto, Custom. Set at create; cannot change.",
  ),
});

const ForecastingSettingsInput = z.object({
  "countryOrRegionForHolidays": z.string().nullable().describe(
    "Country or region for holidays for forecasting tasks.\nThese should be ISO 3166 two-letter country/region codes, for example 'US' or 'GB'.",
  ).nullish(),
  "cvStepSize": z.number().int().nullable().describe(
    "Number of periods between the origin time of one CV fold and the next fold. For\nexample, if `CVStepSize` = 3 for daily data, the origin time for each fold will be\nthree days apart.",
  ).nullish(),
  "featureLags": z.string().describe(
    "Flag for generating lags for the numeric features. Known values: None, Auto.",
  ).nullish(),
  "forecastHorizon": ForecastHorizonInput.describe(
    "The desired maximum forecast horizon in units of time-series frequency.",
  ).nullish(),
  "frequency": z.string().nullable().describe(
    "When forecasting, this parameter represents the period with which the forecast is desired, for example daily, weekly, yearly, etc. The forecast frequency is dataset frequency by default.",
  ).nullish(),
  "seasonality": SeasonalityInput.describe(
    "Set time series seasonality as an integer multiple of the series frequency.\nIf seasonality is set to 'auto', it will be inferred.",
  ).nullish(),
  "shortSeriesHandlingConfig": z.string().describe(
    "The parameter defining how if AutoML should handle short time series. Known values: None, Auto, Pad, Drop.",
  ).nullish(),
  "targetAggregateFunction": z.string().describe(
    "Target aggregate function. Known values: None, Sum, Max, Min, Mean.",
  ).nullish(),
  "targetLags": TargetLagsInput.nullable().describe(
    "The number of past periods to lag from the target column.",
  ).nullish(),
  "targetRollingWindowSize": TargetRollingWindowSizeInput.nullable().describe(
    "The number of past periods used to create a rolling window average of the target column.",
  ).nullish(),
  "timeColumnName": z.string().nullable().describe(
    "The name of the time column. This parameter is required when forecasting to specify the datetime column in the input data used for building the time series and inferring its frequency.",
  ).nullish(),
  "timeSeriesIdColumnNames": z.array(z.string()).nullable().describe(
    "The names of columns used to group a timeseries. It can be used to create multiple series.\nIf grain is not defined, the data set is assumed to be one time-series. This parameter is used with task type forecasting.",
  ).nullish(),
  "useStl": z.string().describe(
    "Configure STL Decomposition of the time-series target column. Known values: None, Season, SeasonTrend.",
  ).nullish(),
});

const MLFlowModelJobInputInput = z.object({
  "description": z.string().nullable().describe(
    "Description for the input. Set at create; cannot change.",
  ).nullish(),
  "jobInputType": z.literal("mlflow_model").describe(
    "[Required] Specifies the type of job.",
  ),
  "mode": z.string().describe(
    "Enum to determine the input data delivery mode. Known values: ReadOnlyMount, ReadWriteMount, Download, Direct, EvalMount, EvalDownload. Set at create; cannot change.",
  ).nullish(),
  "uri": z.string().describe("[Required] Input Asset URI."),
});

const ImageModelSettingsClassificationInput = z.object({
  "advancedSettings": z.string().nullable().describe(
    "Settings for advanced scenarios.",
  ).nullish(),
  "amsGradient": z.boolean().nullable().describe(
    "Enable AMSGrad when optimizer is 'adam' or 'adamw'.",
  ).nullish(),
  "augmentations": z.string().nullable().describe(
    "Settings for using Augmentations.",
  ).nullish(),
  "beta1": z.number().nullable().describe(
    "Value of 'beta1' when optimizer is 'adam' or 'adamw'. Must be a float in the range [0, 1].",
  ).nullish(),
  "beta2": z.number().nullable().describe(
    "Value of 'beta2' when optimizer is 'adam' or 'adamw'. Must be a float in the range [0, 1].",
  ).nullish(),
  "checkpointFrequency": z.number().int().nullable().describe(
    "Frequency to store model checkpoints. Must be a positive integer.",
  ).nullish(),
  "checkpointModel": MLFlowModelJobInputInput.nullable().describe(
    "The pretrained checkpoint model for incremental training.",
  ).nullish(),
  "checkpointRunId": z.string().nullable().describe(
    "The id of a previous run that has a pretrained checkpoint for incremental training.",
  ).nullish(),
  "distributed": z.boolean().nullable().describe(
    "Whether to use distributed training.",
  ).nullish(),
  "earlyStopping": z.boolean().nullable().describe(
    "Enable early stopping logic during training.",
  ).nullish(),
  "earlyStoppingDelay": z.number().int().nullable().describe(
    "Minimum number of epochs or validation evaluations to wait before primary metric improvement\nis tracked for early stopping. Must be a positive integer.",
  ).nullish(),
  "earlyStoppingPatience": z.number().int().nullable().describe(
    "Minimum number of epochs or validation evaluations with no primary metric improvement before\nthe run is stopped. Must be a positive integer.",
  ).nullish(),
  "enableOnnxNormalization": z.boolean().nullable().describe(
    "Enable normalization when exporting ONNX model.",
  ).nullish(),
  "evaluationFrequency": z.number().int().nullable().describe(
    "Frequency to evaluate validation dataset to get metric scores. Must be a positive integer.",
  ).nullish(),
  "gradientAccumulationStep": z.number().int().nullable().describe(
    'Gradient accumulation means running a configured number of "GradAccumulationStep" steps without\nupdating the model weights while accumulating the gradients of those steps, and then using\nthe accumulated gradients to compute the weight updates. Must be a positive integer.',
  ).nullish(),
  "layersToFreeze": z.number().int().nullable().describe(
    "Number of layers to freeze for the model. Must be a positive integer.\nFor instance, passing 2 as value for 'seresnext' means\nfreezing layer0 and layer1. For a full list of models supported and details on layer freeze, please\nsee: https://docs.microsoft.com/en-us/azure/machine-learning/how-to-auto-train-image-models.",
  ).nullish(),
  "learningRate": z.number().nullable().describe(
    "Initial learning rate. Must be a float in the range [0, 1].",
  ).nullish(),
  "learningRateScheduler": z.string().describe(
    "Learning rate scheduler enum. Known values: None, WarmupCosine, Step.",
  ).nullish(),
  "modelName": z.string().nullable().describe(
    "Name of the model to use for training.\nFor more information on the available models please visit the official documentation:\nhttps://docs.microsoft.com/en-us/azure/machine-learning/how-to-auto-train-image-models.",
  ).nullish(),
  "momentum": z.number().nullable().describe(
    "Value of momentum when optimizer is 'sgd'. Must be a float in the range [0, 1].",
  ).nullish(),
  "nesterov": z.boolean().nullable().describe(
    "Enable nesterov when optimizer is 'sgd'.",
  ).nullish(),
  "numberOfEpochs": z.number().int().nullable().describe(
    "Number of training epochs. Must be a positive integer.",
  ).nullish(),
  "numberOfWorkers": z.number().int().nullable().describe(
    "Number of data loader workers. Must be a non-negative integer.",
  ).nullish(),
  "optimizer": z.string().describe(
    "Stochastic optimizer for image models. Known values: None, Sgd, Adam, Adamw.",
  ).nullish(),
  "randomSeed": z.number().int().nullable().describe(
    "Random seed to be used when using deterministic training.",
  ).nullish(),
  "stepLRGamma": z.number().nullable().describe(
    "Value of gamma when learning rate scheduler is 'step'. Must be a float in the range [0, 1].",
  ).nullish(),
  "stepLRStepSize": z.number().int().nullable().describe(
    "Value of step size when learning rate scheduler is 'step'. Must be a positive integer.",
  ).nullish(),
  "trainingBatchSize": z.number().int().nullable().describe(
    "Training batch size. Must be a positive integer.",
  ).nullish(),
  "validationBatchSize": z.number().int().nullable().describe(
    "Validation batch size. Must be a positive integer.",
  ).nullish(),
  "warmupCosineLRCycles": z.number().nullable().describe(
    "Value of cosine cycle when learning rate scheduler is 'warmup_cosine'. Must be a float in the range [0, 1].",
  ).nullish(),
  "warmupCosineLRWarmupEpochs": z.number().int().nullable().describe(
    "Value of warmup epochs when learning rate scheduler is 'warmup_cosine'. Must be a positive integer.",
  ).nullish(),
  "weightDecay": z.number().nullable().describe(
    "Value of weight decay when optimizer is 'sgd', 'adam', or 'adamw'. Must be a float in the range[0, 1].",
  ).nullish(),
  "trainingCropSize": z.number().int().nullable().describe(
    "Image crop size that is input to the neural network for the training dataset. Must be a positive integer.",
  ).nullish(),
  "validationCropSize": z.number().int().nullable().describe(
    "Image crop size that is input to the neural network for the validation dataset. Must be a positive integer.",
  ).nullish(),
  "validationResizeSize": z.number().int().nullable().describe(
    "Image size to which to resize before cropping for validation dataset. Must be a positive integer.",
  ).nullish(),
  "weightedLoss": z.number().int().nullable().describe(
    "Weighted loss. The accepted values are 0 for no weighted loss.\n1 for weighted loss with sqrt.(class_weights). 2 for weighted loss with class_weights. Must be 0 or 1 or 2.",
  ).nullish(),
});

const ImageModelSettingsObjectDetectionInput = z.object({
  "advancedSettings": z.string().nullable().describe(
    "Settings for advanced scenarios.",
  ).nullish(),
  "amsGradient": z.boolean().nullable().describe(
    "Enable AMSGrad when optimizer is 'adam' or 'adamw'.",
  ).nullish(),
  "augmentations": z.string().nullable().describe(
    "Settings for using Augmentations.",
  ).nullish(),
  "beta1": z.number().nullable().describe(
    "Value of 'beta1' when optimizer is 'adam' or 'adamw'. Must be a float in the range [0, 1].",
  ).nullish(),
  "beta2": z.number().nullable().describe(
    "Value of 'beta2' when optimizer is 'adam' or 'adamw'. Must be a float in the range [0, 1].",
  ).nullish(),
  "checkpointFrequency": z.number().int().nullable().describe(
    "Frequency to store model checkpoints. Must be a positive integer.",
  ).nullish(),
  "checkpointModel": MLFlowModelJobInputInput.nullable().describe(
    "The pretrained checkpoint model for incremental training.",
  ).nullish(),
  "checkpointRunId": z.string().nullable().describe(
    "The id of a previous run that has a pretrained checkpoint for incremental training.",
  ).nullish(),
  "distributed": z.boolean().nullable().describe(
    "Whether to use distributed training.",
  ).nullish(),
  "earlyStopping": z.boolean().nullable().describe(
    "Enable early stopping logic during training.",
  ).nullish(),
  "earlyStoppingDelay": z.number().int().nullable().describe(
    "Minimum number of epochs or validation evaluations to wait before primary metric improvement\nis tracked for early stopping. Must be a positive integer.",
  ).nullish(),
  "earlyStoppingPatience": z.number().int().nullable().describe(
    "Minimum number of epochs or validation evaluations with no primary metric improvement before\nthe run is stopped. Must be a positive integer.",
  ).nullish(),
  "enableOnnxNormalization": z.boolean().nullable().describe(
    "Enable normalization when exporting ONNX model.",
  ).nullish(),
  "evaluationFrequency": z.number().int().nullable().describe(
    "Frequency to evaluate validation dataset to get metric scores. Must be a positive integer.",
  ).nullish(),
  "gradientAccumulationStep": z.number().int().nullable().describe(
    'Gradient accumulation means running a configured number of "GradAccumulationStep" steps without\nupdating the model weights while accumulating the gradients of those steps, and then using\nthe accumulated gradients to compute the weight updates. Must be a positive integer.',
  ).nullish(),
  "layersToFreeze": z.number().int().nullable().describe(
    "Number of layers to freeze for the model. Must be a positive integer.\nFor instance, passing 2 as value for 'seresnext' means\nfreezing layer0 and layer1. For a full list of models supported and details on layer freeze, please\nsee: https://docs.microsoft.com/en-us/azure/machine-learning/how-to-auto-train-image-models.",
  ).nullish(),
  "learningRate": z.number().nullable().describe(
    "Initial learning rate. Must be a float in the range [0, 1].",
  ).nullish(),
  "learningRateScheduler": z.string().describe(
    "Learning rate scheduler enum. Known values: None, WarmupCosine, Step.",
  ).nullish(),
  "modelName": z.string().nullable().describe(
    "Name of the model to use for training.\nFor more information on the available models please visit the official documentation:\nhttps://docs.microsoft.com/en-us/azure/machine-learning/how-to-auto-train-image-models.",
  ).nullish(),
  "momentum": z.number().nullable().describe(
    "Value of momentum when optimizer is 'sgd'. Must be a float in the range [0, 1].",
  ).nullish(),
  "nesterov": z.boolean().nullable().describe(
    "Enable nesterov when optimizer is 'sgd'.",
  ).nullish(),
  "numberOfEpochs": z.number().int().nullable().describe(
    "Number of training epochs. Must be a positive integer.",
  ).nullish(),
  "numberOfWorkers": z.number().int().nullable().describe(
    "Number of data loader workers. Must be a non-negative integer.",
  ).nullish(),
  "optimizer": z.string().describe(
    "Stochastic optimizer for image models. Known values: None, Sgd, Adam, Adamw.",
  ).nullish(),
  "randomSeed": z.number().int().nullable().describe(
    "Random seed to be used when using deterministic training.",
  ).nullish(),
  "stepLRGamma": z.number().nullable().describe(
    "Value of gamma when learning rate scheduler is 'step'. Must be a float in the range [0, 1].",
  ).nullish(),
  "stepLRStepSize": z.number().int().nullable().describe(
    "Value of step size when learning rate scheduler is 'step'. Must be a positive integer.",
  ).nullish(),
  "trainingBatchSize": z.number().int().nullable().describe(
    "Training batch size. Must be a positive integer.",
  ).nullish(),
  "validationBatchSize": z.number().int().nullable().describe(
    "Validation batch size. Must be a positive integer.",
  ).nullish(),
  "warmupCosineLRCycles": z.number().nullable().describe(
    "Value of cosine cycle when learning rate scheduler is 'warmup_cosine'. Must be a float in the range [0, 1].",
  ).nullish(),
  "warmupCosineLRWarmupEpochs": z.number().int().nullable().describe(
    "Value of warmup epochs when learning rate scheduler is 'warmup_cosine'. Must be a positive integer.",
  ).nullish(),
  "weightDecay": z.number().nullable().describe(
    "Value of weight decay when optimizer is 'sgd', 'adam', or 'adamw'. Must be a float in the range[0, 1].",
  ).nullish(),
  "boxDetectionsPerImage": z.number().int().nullable().describe(
    "Maximum number of detections per image, for all classes. Must be a positive integer.\nNote: This settings is not supported for the 'yolov5' algorithm.",
  ).nullish(),
  "boxScoreThreshold": z.number().nullable().describe(
    "During inference, only return proposals with a classification score greater than\nBoxScoreThreshold. Must be a float in the range[0, 1].",
  ).nullish(),
  "imageSize": z.number().int().nullable().describe(
    "Image size for train and validation. Must be a positive integer.\nNote: The training run may get into CUDA OOM if the size is too big.\nNote: This settings is only supported for the 'yolov5' algorithm.",
  ).nullish(),
  "maxSize": z.number().int().nullable().describe(
    "Maximum size of the image to be rescaled before feeding it to the backbone.\nMust be a positive integer. Note: training run may get into CUDA OOM if the size is too big.\nNote: This settings is not supported for the 'yolov5' algorithm.",
  ).nullish(),
  "minSize": z.number().int().nullable().describe(
    "Minimum size of the image to be rescaled before feeding it to the backbone.\nMust be a positive integer. Note: training run may get into CUDA OOM if the size is too big.\nNote: This settings is not supported for the 'yolov5' algorithm.",
  ).nullish(),
  "modelSize": z.string().describe(
    "Image model size. Known values: None, Small, Medium, Large, ExtraLarge.",
  ).nullish(),
  "multiScale": z.boolean().nullable().describe(
    "Enable multi-scale image by varying image size by +/- 50%.\nNote: training run may get into CUDA OOM if no sufficient GPU memory.\nNote: This settings is only supported for the 'yolov5' algorithm.",
  ).nullish(),
  "nmsIouThreshold": z.number().nullable().describe(
    "IOU threshold used during inference in NMS post processing. Must be a float in the range [0, 1].",
  ).nullish(),
  "tileGridSize": z.string().nullable().describe(
    "The grid size to use for tiling each image. Note: TileGridSize must not be\nNone to enable small object detection logic. A string containing two integers in mxn format.\nNote: This settings is not supported for the 'yolov5' algorithm.",
  ).nullish(),
  "tileOverlapRatio": z.number().nullable().describe(
    "Overlap ratio between adjacent tiles in each dimension. Must be float in the range [0, 1).\nNote: This settings is not supported for the 'yolov5' algorithm.",
  ).nullish(),
  "tilePredictionsNmsThreshold": z.number().nullable().describe(
    "The IOU threshold to use to perform NMS while merging predictions from tiles and image.\nUsed in validation/ inference. Must be float in the range [0, 1].\nNote: This settings is not supported for the 'yolov5' algorithm.",
  ).nullish(),
  "validationIouThreshold": z.number().nullable().describe(
    "IOU threshold to use when computing validation metric. Must be float in the range [0, 1].",
  ).nullish(),
  "validationMetricType": z.string().describe(
    "Metric computation method to use for validation metrics in image tasks. Known values: None, Coco, Voc, CocoVoc.",
  ).nullish(),
});

const ImageModelDistributionSettingsClassificationInput = z.object({
  "amsGradient": z.string().nullable().describe(
    "Enable AMSGrad when optimizer is 'adam' or 'adamw'.",
  ).nullish(),
  "augmentations": z.string().nullable().describe(
    "Settings for using Augmentations.",
  ).nullish(),
  "beta1": z.string().nullable().describe(
    "Value of 'beta1' when optimizer is 'adam' or 'adamw'. Must be a float in the range [0, 1].",
  ).nullish(),
  "beta2": z.string().nullable().describe(
    "Value of 'beta2' when optimizer is 'adam' or 'adamw'. Must be a float in the range [0, 1].",
  ).nullish(),
  "distributed": z.string().nullable().describe(
    "Whether to use distributer training.",
  ).nullish(),
  "earlyStopping": z.string().nullable().describe(
    "Enable early stopping logic during training.",
  ).nullish(),
  "earlyStoppingDelay": z.string().nullable().describe(
    "Minimum number of epochs or validation evaluations to wait before primary metric improvement\nis tracked for early stopping. Must be a positive integer.",
  ).nullish(),
  "earlyStoppingPatience": z.string().nullable().describe(
    "Minimum number of epochs or validation evaluations with no primary metric improvement before\nthe run is stopped. Must be a positive integer.",
  ).nullish(),
  "enableOnnxNormalization": z.string().nullable().describe(
    "Enable normalization when exporting ONNX model.",
  ).nullish(),
  "evaluationFrequency": z.string().nullable().describe(
    "Frequency to evaluate validation dataset to get metric scores. Must be a positive integer.",
  ).nullish(),
  "gradientAccumulationStep": z.string().nullable().describe(
    'Gradient accumulation means running a configured number of "GradAccumulationStep" steps without\nupdating the model weights while accumulating the gradients of those steps, and then using\nthe accumulated gradients to compute the weight updates. Must be a positive integer.',
  ).nullish(),
  "layersToFreeze": z.string().nullable().describe(
    "Number of layers to freeze for the model. Must be a positive integer.\nFor instance, passing 2 as value for 'seresnext' means\nfreezing layer0 and layer1. For a full list of models supported and details on layer freeze, please\nsee: https://docs.microsoft.com/en-us/azure/machine-learning/how-to-auto-train-image-models.",
  ).nullish(),
  "learningRate": z.string().nullable().describe(
    "Initial learning rate. Must be a float in the range [0, 1].",
  ).nullish(),
  "learningRateScheduler": z.string().nullable().describe(
    "Type of learning rate scheduler. Must be 'warmup_cosine' or 'step'.",
  ).nullish(),
  "modelName": z.string().nullable().describe(
    "Name of the model to use for training.\nFor more information on the available models please visit the official documentation:\nhttps://docs.microsoft.com/en-us/azure/machine-learning/how-to-auto-train-image-models.",
  ).nullish(),
  "momentum": z.string().nullable().describe(
    "Value of momentum when optimizer is 'sgd'. Must be a float in the range [0, 1].",
  ).nullish(),
  "nesterov": z.string().nullable().describe(
    "Enable nesterov when optimizer is 'sgd'.",
  ).nullish(),
  "numberOfEpochs": z.string().nullable().describe(
    "Number of training epochs. Must be a positive integer.",
  ).nullish(),
  "numberOfWorkers": z.string().nullable().describe(
    "Number of data loader workers. Must be a non-negative integer.",
  ).nullish(),
  "optimizer": z.string().nullable().describe(
    "Type of optimizer. Must be either 'sgd', 'adam', or 'adamw'.",
  ).nullish(),
  "randomSeed": z.string().nullable().describe(
    "Random seed to be used when using deterministic training.",
  ).nullish(),
  "stepLRGamma": z.string().nullable().describe(
    "Value of gamma when learning rate scheduler is 'step'. Must be a float in the range [0, 1].",
  ).nullish(),
  "stepLRStepSize": z.string().nullable().describe(
    "Value of step size when learning rate scheduler is 'step'. Must be a positive integer.",
  ).nullish(),
  "trainingBatchSize": z.string().nullable().describe(
    "Training batch size. Must be a positive integer.",
  ).nullish(),
  "validationBatchSize": z.string().nullable().describe(
    "Validation batch size. Must be a positive integer.",
  ).nullish(),
  "warmupCosineLRCycles": z.string().nullable().describe(
    "Value of cosine cycle when learning rate scheduler is 'warmup_cosine'. Must be a float in the range [0, 1].",
  ).nullish(),
  "warmupCosineLRWarmupEpochs": z.string().nullable().describe(
    "Value of warmup epochs when learning rate scheduler is 'warmup_cosine'. Must be a positive integer.",
  ).nullish(),
  "weightDecay": z.string().nullable().describe(
    "Value of weight decay when optimizer is 'sgd', 'adam', or 'adamw'. Must be a float in the range[0, 1].",
  ).nullish(),
  "trainingCropSize": z.string().nullable().describe(
    "Image crop size that is input to the neural network for the training dataset. Must be a positive integer.",
  ).nullish(),
  "validationCropSize": z.string().nullable().describe(
    "Image crop size that is input to the neural network for the validation dataset. Must be a positive integer.",
  ).nullish(),
  "validationResizeSize": z.string().nullable().describe(
    "Image size to which to resize before cropping for validation dataset. Must be a positive integer.",
  ).nullish(),
  "weightedLoss": z.string().nullable().describe(
    "Weighted loss. The accepted values are 0 for no weighted loss.\n1 for weighted loss with sqrt.(class_weights). 2 for weighted loss with class_weights. Must be 0 or 1 or 2.",
  ).nullish(),
});

const ImageModelDistributionSettingsObjectDetectionInput = z.object({
  "amsGradient": z.string().nullable().describe(
    "Enable AMSGrad when optimizer is 'adam' or 'adamw'.",
  ).nullish(),
  "augmentations": z.string().nullable().describe(
    "Settings for using Augmentations.",
  ).nullish(),
  "beta1": z.string().nullable().describe(
    "Value of 'beta1' when optimizer is 'adam' or 'adamw'. Must be a float in the range [0, 1].",
  ).nullish(),
  "beta2": z.string().nullable().describe(
    "Value of 'beta2' when optimizer is 'adam' or 'adamw'. Must be a float in the range [0, 1].",
  ).nullish(),
  "distributed": z.string().nullable().describe(
    "Whether to use distributer training.",
  ).nullish(),
  "earlyStopping": z.string().nullable().describe(
    "Enable early stopping logic during training.",
  ).nullish(),
  "earlyStoppingDelay": z.string().nullable().describe(
    "Minimum number of epochs or validation evaluations to wait before primary metric improvement\nis tracked for early stopping. Must be a positive integer.",
  ).nullish(),
  "earlyStoppingPatience": z.string().nullable().describe(
    "Minimum number of epochs or validation evaluations with no primary metric improvement before\nthe run is stopped. Must be a positive integer.",
  ).nullish(),
  "enableOnnxNormalization": z.string().nullable().describe(
    "Enable normalization when exporting ONNX model.",
  ).nullish(),
  "evaluationFrequency": z.string().nullable().describe(
    "Frequency to evaluate validation dataset to get metric scores. Must be a positive integer.",
  ).nullish(),
  "gradientAccumulationStep": z.string().nullable().describe(
    'Gradient accumulation means running a configured number of "GradAccumulationStep" steps without\nupdating the model weights while accumulating the gradients of those steps, and then using\nthe accumulated gradients to compute the weight updates. Must be a positive integer.',
  ).nullish(),
  "layersToFreeze": z.string().nullable().describe(
    "Number of layers to freeze for the model. Must be a positive integer.\nFor instance, passing 2 as value for 'seresnext' means\nfreezing layer0 and layer1. For a full list of models supported and details on layer freeze, please\nsee: https://docs.microsoft.com/en-us/azure/machine-learning/how-to-auto-train-image-models.",
  ).nullish(),
  "learningRate": z.string().nullable().describe(
    "Initial learning rate. Must be a float in the range [0, 1].",
  ).nullish(),
  "learningRateScheduler": z.string().nullable().describe(
    "Type of learning rate scheduler. Must be 'warmup_cosine' or 'step'.",
  ).nullish(),
  "modelName": z.string().nullable().describe(
    "Name of the model to use for training.\nFor more information on the available models please visit the official documentation:\nhttps://docs.microsoft.com/en-us/azure/machine-learning/how-to-auto-train-image-models.",
  ).nullish(),
  "momentum": z.string().nullable().describe(
    "Value of momentum when optimizer is 'sgd'. Must be a float in the range [0, 1].",
  ).nullish(),
  "nesterov": z.string().nullable().describe(
    "Enable nesterov when optimizer is 'sgd'.",
  ).nullish(),
  "numberOfEpochs": z.string().nullable().describe(
    "Number of training epochs. Must be a positive integer.",
  ).nullish(),
  "numberOfWorkers": z.string().nullable().describe(
    "Number of data loader workers. Must be a non-negative integer.",
  ).nullish(),
  "optimizer": z.string().nullable().describe(
    "Type of optimizer. Must be either 'sgd', 'adam', or 'adamw'.",
  ).nullish(),
  "randomSeed": z.string().nullable().describe(
    "Random seed to be used when using deterministic training.",
  ).nullish(),
  "stepLRGamma": z.string().nullable().describe(
    "Value of gamma when learning rate scheduler is 'step'. Must be a float in the range [0, 1].",
  ).nullish(),
  "stepLRStepSize": z.string().nullable().describe(
    "Value of step size when learning rate scheduler is 'step'. Must be a positive integer.",
  ).nullish(),
  "trainingBatchSize": z.string().nullable().describe(
    "Training batch size. Must be a positive integer.",
  ).nullish(),
  "validationBatchSize": z.string().nullable().describe(
    "Validation batch size. Must be a positive integer.",
  ).nullish(),
  "warmupCosineLRCycles": z.string().nullable().describe(
    "Value of cosine cycle when learning rate scheduler is 'warmup_cosine'. Must be a float in the range [0, 1].",
  ).nullish(),
  "warmupCosineLRWarmupEpochs": z.string().nullable().describe(
    "Value of warmup epochs when learning rate scheduler is 'warmup_cosine'. Must be a positive integer.",
  ).nullish(),
  "weightDecay": z.string().nullable().describe(
    "Value of weight decay when optimizer is 'sgd', 'adam', or 'adamw'. Must be a float in the range[0, 1].",
  ).nullish(),
  "boxDetectionsPerImage": z.string().nullable().describe(
    "Maximum number of detections per image, for all classes. Must be a positive integer.\nNote: This settings is not supported for the 'yolov5' algorithm.",
  ).nullish(),
  "boxScoreThreshold": z.string().nullable().describe(
    "During inference, only return proposals with a classification score greater than\nBoxScoreThreshold. Must be a float in the range[0, 1].",
  ).nullish(),
  "imageSize": z.string().nullable().describe(
    "Image size for train and validation. Must be a positive integer.\nNote: The training run may get into CUDA OOM if the size is too big.\nNote: This settings is only supported for the 'yolov5' algorithm.",
  ).nullish(),
  "maxSize": z.string().nullable().describe(
    "Maximum size of the image to be rescaled before feeding it to the backbone.\nMust be a positive integer. Note: training run may get into CUDA OOM if the size is too big.\nNote: This settings is not supported for the 'yolov5' algorithm.",
  ).nullish(),
  "minSize": z.string().nullable().describe(
    "Minimum size of the image to be rescaled before feeding it to the backbone.\nMust be a positive integer. Note: training run may get into CUDA OOM if the size is too big.\nNote: This settings is not supported for the 'yolov5' algorithm.",
  ).nullish(),
  "modelSize": z.string().nullable().describe(
    "Model size. Must be 'small', 'medium', 'large', or 'xlarge'.\nNote: training run may get into CUDA OOM if the model size is too big.\nNote: This settings is only supported for the 'yolov5' algorithm.",
  ).nullish(),
  "multiScale": z.string().nullable().describe(
    "Enable multi-scale image by varying image size by +/- 50%.\nNote: training run may get into CUDA OOM if no sufficient GPU memory.\nNote: This settings is only supported for the 'yolov5' algorithm.",
  ).nullish(),
  "nmsIouThreshold": z.string().nullable().describe(
    "IOU threshold used during inference in NMS post processing. Must be float in the range [0, 1].",
  ).nullish(),
  "tileGridSize": z.string().nullable().describe(
    "The grid size to use for tiling each image. Note: TileGridSize must not be\nNone to enable small object detection logic. A string containing two integers in mxn format.\nNote: This settings is not supported for the 'yolov5' algorithm.",
  ).nullish(),
  "tileOverlapRatio": z.string().nullable().describe(
    "Overlap ratio between adjacent tiles in each dimension. Must be float in the range [0, 1).\nNote: This settings is not supported for the 'yolov5' algorithm.",
  ).nullish(),
  "tilePredictionsNmsThreshold": z.string().nullable().describe(
    "The IOU threshold to use to perform NMS while merging predictions from tiles and image.\nUsed in validation/ inference. Must be float in the range [0, 1].\nNote: This settings is not supported for the 'yolov5' algorithm.\nNMS: Non-maximum suppression",
  ).nullish(),
  "validationIouThreshold": z.string().nullable().describe(
    "IOU threshold to use when computing validation metric. Must be float in the range [0, 1].",
  ).nullish(),
  "validationMetricType": z.string().nullable().describe(
    "Metric computation method to use for validation metrics. Must be 'none', 'coco', 'voc', or 'coco_voc'.",
  ).nullish(),
});

const EarlyTerminationPolicyInput = z.looseObject({
  "delayEvaluation": z.number().int().describe(
    "Number of intervals by which to delay the first evaluation.",
  ).nullish(),
  "evaluationInterval": z.number().int().describe(
    "Interval (number of runs) between policy evaluations.",
  ).nullish(),
  "policyType": z.string().describe(
    "[Required] Name of policy configuration Known values: Bandit, MedianStopping, TruncationSelection.",
  ),
});

const ImageSweepSettingsInput = z.object({
  "earlyTermination": EarlyTerminationPolicyInput.nullable().describe(
    "Type of early termination policy.",
  ).nullish(),
  "samplingAlgorithm": z.string().describe(
    "[Required] Type of the hyperparameter sampling algorithms. Known values: Grid, Random, Bayesian.",
  ),
});

const DistributionConfigurationInput = z.looseObject({
  "distributionType": z.string().describe(
    "[Required] Specifies the type of distribution framework. Known values: PyTorch, TensorFlow, Mpi, Ray. Set at create; cannot change.",
  ),
});

const JobInputInput = z.looseObject({
  "description": z.string().nullable().describe(
    "Description for the input. Set at create; cannot change.",
  ).nullish(),
  "jobInputType": z.string().describe(
    "[Required] Specifies the type of job. Known values: literal, uri_file, uri_folder, mltable, custom_model, mlflow_model, triton_model. Set at create; cannot change.",
  ),
});

const CommandJobLimitsInput = z.object({
  "jobLimitsType": z.literal("Command").describe("[Required] JobLimit type."),
  "timeout": z.string().nullable().describe(
    "The max run duration in ISO 8601 format, after which the job will be cancelled. Only supports duration with precision as low as Seconds.",
  ).nullish(),
});

const SweepJobLimitsInput = z.object({
  "jobLimitsType": z.literal("Sweep").describe("[Required] JobLimit type."),
  "timeout": z.string().nullable().describe(
    "The max run duration in ISO 8601 format, after which the job will be cancelled. Only supports duration with precision as low as Seconds.",
  ).nullish(),
  "maxConcurrentTrials": z.number().int().nullable().describe(
    "Sweep Job max concurrent trials.",
  ).nullish(),
  "maxTotalTrials": z.number().int().nullable().describe(
    "Sweep Job max total trials.",
  ).nullish(),
  "trialTimeout": z.string().nullable().describe(
    "Sweep Job Trial timeout value.",
  ).nullish(),
});

const PromptSettingsInput = z.object({
  "enableChainOfDensity": z.boolean().nullish(),
  "enableChainOfThought": z.boolean().nullish(),
  "maxLenSummary": z.number().int().nullish(),
});

const TeacherModelEndpointInput = z.object({
  "endpointName": z.string().nullable().nullish(),
});

const TeacherModelEndpointRequestSettingsInput = z.object({
  "minEndpointSuccessRatio": z.number().nullish(),
  "requestBatchSize": z.number().int().nullish(),
});

const TeacherModelSettingsInput = z.object({
  "teacherModelEndpointRequestSettings":
    TeacherModelEndpointRequestSettingsInput.nullable().describe(
      "Teacher Model Request Settings.",
    ).nullish(),
  "teacherModelInferenceParameters": z.record(
    z.string(),
    z.string().nullable().nullable(),
  ).nullable().describe("Teacher Model Inference Settings.").nullish(),
});

const FinetuningDetailsInput = z.object({
  "hyperParameters": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("Finetuning Hyperparameters").nullish(),
  "studentModel": JobInputInput.describe(
    "[Required] Student model for fine tuning.",
  ),
});

const AzureOpenAiHyperParametersInput = z.object({
  "batchSize": z.number().int().nullable().describe(
    "Number of examples in each batch. A larger batch size means that model parameters are updated less frequently, but with lower variance.",
  ).nullish(),
  "learningRateMultiplier": z.number().nullable().describe(
    "Scaling factor for the learning rate. A smaller learning rate may be useful to avoid over fitting.",
  ).nullish(),
  "nEpochs": z.number().int().nullable().describe(
    "The number of epochs to train the model for. An epoch refers to one full cycle through the training dataset.",
  ).nullish(),
});

const ObjectiveInput = z.object({
  "goal": z.string().describe(
    "[Required] Defines supported metric goals for hyperparameter tuning Known values: Minimize, Maximize.",
  ),
  "primaryMetric": z.string().describe(
    "[Required] Name of the metric to optimize.",
  ),
});

const TrialComponentInput = z.object({
  "codeId": z.string().nullable().describe(
    "ARM resource ID of the code asset. Set at create; cannot change.",
  ).nullish(),
  "command": z.string().describe(
    '[Required] The command to execute on startup of the job. eg. "python train.py" Set at create; cannot change.',
  ),
  "distribution": DistributionConfigurationInput.nullable().describe(
    "Distribution configuration of the job. If set, this should be one of Mpi, Tensorflow, PyTorch, or null. Set at create; cannot change.",
  ).nullish(),
  "environmentId": z.string().describe(
    "[Required] The ARM resource ID of the Environment specification for the job.",
  ),
  "environmentVariables": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe(
      "Environment variables included in the job. Set at create; cannot change.",
    ).nullish(),
  "resources": JobResourceConfigurationInput.describe(
    "Compute Resource configuration for the job. Set at create; cannot change.",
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

const AzureDevOpsWebhookUpdate: z.ZodType = z.preprocess(
  dropKeys(["eventType"]),
  z.looseObject({
    "webhookType": z.literal("AzureDevOps"),
  }),
);

const WebhookUpdate: z.ZodType = z.union([
  AzureDevOpsWebhookUpdate,
  z.object({}),
]);

const PartialNotificationSettingUpdate: z.ZodType = z.object({
  "webhooks": z.record(z.string(), WebhookUpdate.nullable()).nullish(),
});

const PartialJobBaseUpdate: z.ZodType = z.object({
  "notificationSetting": PartialNotificationSettingUpdate.nullish(),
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

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PartialJobBaseUpdate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe("Name of the workspace-job (path parameter id).")
    .optional(),
  "properties": z.looseObject({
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
    "jobType": z.union([
      z.string(),
      z.literal("AutoML"),
      z.literal("Command"),
      z.literal("Distillation"),
      z.literal("FineTuning"),
      z.literal("Pipeline"),
      z.literal("Spark"),
      z.literal("Sweep"),
    ]).describe(
      "[Required] Specifies the type of job. Known values: AutoML, Command, Sweep, Pipeline, Spark, FineTuning, Distillation. Set at create; cannot change.",
    ).nullish(),
    "notificationSetting": z.union([
      NotificationSettingInput.nullable(),
      PartialNotificationSettingInput,
    ]).describe("Notification setting for the job").nullish(),
    "parentJobName": z.string().nullable().describe("Parent job name.")
      .nullish(),
    "services": z.record(z.string(), JobServiceInput.nullable().nullable())
      .nullable().describe(
        "List of JobEndpoints.\nFor local jobs, a job endpoint will have an endpoint value of FileStreamObject.",
      ).nullish(),
    "environmentId": z.union([z.string().nullable(), z.string()]).describe(
      "The ARM resource ID of the Environment specification for the job.\nThis is optional value to provide, if not provided, AutoML will default this to Production AutoML curated environment version when running the job. Set at create; cannot change.",
    ).nullish(),
    "environmentVariables": z.record(
      z.string(),
      z.string().nullable().nullable(),
    ).nullable().describe(
      "Environment variables included in the job. Set at create; cannot change.",
    ).nullish(),
    "outputs": z.union([
      z.record(z.string(), JobOutputInput.nullable().nullable()).nullable(),
      z.record(z.string(), JobOutputInput.nullable().nullable()),
    ]).describe(
      "Mapping of output data bindings used in the job. Set at create; cannot change.",
    ).nullish(),
    "queueSettings": QueueSettingsInput.nullable().describe(
      "Queue settings for the job Set at create; cannot change.",
    ).nullish(),
    "resources": z.union([
      JobResourceConfigurationInput,
      JobResourcesInput,
      SparkResourceConfigurationInput.nullable(),
    ]).describe(
      "Compute Resource configuration for the job. Set at create; cannot change.",
    ).nullish(),
    "taskDetails": z.looseObject({
      "logVerbosity": z.string().describe(
        "Enum for setting log verbosity. Known values: NotSet, Debug, Info, Warning, Error, Critical.",
      ).nullish(),
      "targetColumnName": z.string().nullable().describe(
        "Target column name: This is prediction values column.\nAlso known as label column name in context of classification tasks.",
      ).nullish(),
      "taskType": z.union([
        z.string(),
        z.literal("Classification"),
        z.literal("Forecasting"),
        z.literal("ImageClassification"),
        z.literal("ImageClassificationMultilabel"),
        z.literal("ImageInstanceSegmentation"),
        z.literal("ImageObjectDetection"),
        z.literal("Regression"),
        z.literal("TextClassification"),
        z.literal("TextClassificationMultilabel"),
        z.literal("TextNER"),
      ]).describe(
        "[Required] Task type for AutoMLJob. Known values: Classification, Regression, Forecasting, ImageClassification, ImageClassificationMultilabel, ImageObjectDetection, ImageInstanceSegmentation, TextClassification, TextClassificationMultilabel, TextNER. Set at create; cannot change.",
      ).nullish(),
      "trainingData": MLTableJobInputInput.describe(
        "[Required] Training data input.",
      ).nullish(),
      "cvSplitColumnNames": z.array(z.string()).nullable().describe(
        "Columns to use for CVSplit data.",
      ).nullish(),
      "featurizationSettings": z.union([
        TableVerticalFeaturizationSettingsInput.nullable(),
        NlpVerticalFeaturizationSettingsInput.nullable(),
      ]).describe("Featurization inputs needed for AutoML job.").nullish(),
      "limitSettings": z.union([
        TableVerticalLimitSettingsInput.nullable(),
        ImageLimitSettingsInput,
        NlpVerticalLimitSettingsInput.nullable(),
      ]).describe("Execution constraints for AutoMLJob.").nullish(),
      "nCrossValidations": NCrossValidationsInput.nullable().describe(
        "Number of cross validation folds to be applied on training dataset\nwhen validation dataset is not provided.",
      ).nullish(),
      "testData": MLTableJobInputInput.nullable().describe("Test data input.")
        .nullish(),
      "testDataSize": z.number().nullable().describe(
        "The fraction of test dataset that needs to be set aside for validation purpose.\nValues between (0.0 , 1.0)\nApplied when validation dataset is not provided.",
      ).nullish(),
      "validationData": MLTableJobInputInput.nullable().describe(
        "Validation data inputs.",
      ).nullish(),
      "validationDataSize": z.number().nullable().describe(
        "The fraction of training dataset that needs to be set aside for validation purpose.\nValues between (0.0 , 1.0)\nApplied when validation dataset is not provided.",
      ).nullish(),
      "weightColumnName": z.string().nullable().describe(
        "The name of the sample weight column. Automated ML supports a weighted column as an input, causing rows in the data to be weighted up or down.",
      ).nullish(),
      "positiveLabel": z.string().nullable().describe(
        "Positive label for binary metrics calculation.",
      ).nullish(),
      "primaryMetric": z.string().describe(
        "Primary metrics for classification tasks. Known values: AUCWeighted, Accuracy, NormMacroRecall, AveragePrecisionScoreWeighted, PrecisionScoreWeighted.",
      ).nullish(),
      "trainingSettings": z.union([
        ClassificationTrainingSettingsInput.nullable(),
        ForecastingTrainingSettingsInput.nullable(),
        RegressionTrainingSettingsInput.nullable(),
      ]).describe("Inputs for training phase for an AutoML Job.").nullish(),
      "forecastingSettings": ForecastingSettingsInput.nullable().describe(
        "Forecasting task specific inputs.",
      ).nullish(),
      "modelSettings": z.union([
        ImageModelSettingsClassificationInput.nullable(),
        ImageModelSettingsObjectDetectionInput.nullable(),
      ]).describe("Settings used for training the model.").nullish(),
      "searchSpace": z.union([
        z.array(ImageModelDistributionSettingsClassificationInput).nullable(),
        z.array(ImageModelDistributionSettingsObjectDetectionInput).nullable(),
      ]).describe(
        "Search space for sampling different combinations of models and their hyperparameters.",
      ).nullish(),
      "sweepSettings": ImageSweepSettingsInput.nullable().describe(
        "Model sweeping and hyperparameter sweeping related settings.",
      ).nullish(),
    }).describe(
      "[Required] This represents scenario which can be one of Tables/NLP/Image",
    ).nullish(),
    "codeId": z.union([z.string().nullable(), z.string()]).describe(
      "ARM resource ID of the code asset. Set at create; cannot change.",
    ).nullish(),
    "command": z.string().describe(
      '[Required] The command to execute on startup of the job. eg. "python train.py" Set at create; cannot change.',
    ).nullish(),
    "distribution": DistributionConfigurationInput.nullable().describe(
      "Distribution configuration of the job. If set, this should be one of Mpi, Tensorflow, PyTorch, or null. Set at create; cannot change.",
    ).nullish(),
    "inputs": z.record(z.string(), JobInputInput.nullable().nullable())
      .nullable().describe(
        "Mapping of input data bindings used in the job. Set at create; cannot change.",
      ).nullish(),
    "limits": z.union([CommandJobLimitsInput.nullable(), SweepJobLimitsInput])
      .describe("Command Job limit. Set at create; cannot change.").nullish(),
    "dataGenerationDetails": z.looseObject({
      "dataGenerationTaskType": z.string().describe(
        "[Required] DataGeneration Task type. Known values: Conversation, Math, Nli, NluQa, Summarization. Set at create; cannot change.",
      ).nullish(),
      "dataGenerationType": z.union([z.string(), z.literal("LabelGeneration")])
        .describe(
          "[Required] Enum to determine the type of Data Generation. Known values: LabelGeneration, DataGeneration. Set at create; cannot change.",
        ).nullish(),
      "promptSettings": PromptSettingsInput.nullable().describe(
        "Prompt Settings.",
      ).nullish(),
      "teacherModelEndpoint": TeacherModelEndpointInput.describe(
        "[Required] Teacher Model Endpoint Details. Set at create; cannot change.",
      ).nullish(),
      "teacherModelSettings": TeacherModelSettingsInput.nullable().nullish(),
      "trainingData": JobInputInput.nullable().describe(
        "Training data for fine tuning.",
      ).nullish(),
      "validationData": JobInputInput.nullable().describe(
        "Validation data for fine tuning.",
      ).nullish(),
    }).describe("[Required]").nullish(),
    "finetuningDetails": FinetuningDetailsInput.describe("[Required]")
      .nullish(),
    "fineTuningDetails": z.looseObject({
      "model": z.looseObject({
        "description": z.string().nullable().describe(
          "Description for the input. Set at create; cannot change.",
        ).nullish(),
        "jobInputType": z.union([
          z.string(),
          z.literal("mltable"),
          z.literal("custom_model"),
          z.literal("mlflow_model"),
          z.literal("literal"),
          z.literal("triton_model"),
          z.literal("uri_file"),
          z.literal("uri_folder"),
        ]).describe(
          "[Required] Specifies the type of job. Known values: literal, uri_file, uri_folder, mltable, custom_model, mlflow_model, triton_model. Set at create; cannot change.",
        ).nullish(),
        "mode": z.string().describe(
          "Enum to determine the input data delivery mode. Known values: ReadOnlyMount, ReadWriteMount, Download, Direct, EvalMount, EvalDownload. Set at create; cannot change.",
        ).nullish(),
        "uri": z.string().describe("[Required] Input Asset URI.").nullish(),
        "value": z.string().describe("[Required] Literal value for the input.")
          .nullish(),
      }).describe("[Required] Input model for fine tuning.").nullish(),
      "modelProvider": z.union([
        z.string(),
        z.literal("AzureOpenAI"),
        z.literal("Custom"),
      ]).describe(
        "[Required] Enum to determine the type of fine tuning. Known values: AzureOpenAI, Custom. Set at create; cannot change.",
      ).nullish(),
      "taskType": z.string().describe(
        "[Required] Fine tuning task type. Known values: ChatCompletion, TextCompletion, TextClassification, QuestionAnswering, TextSummarization, TokenClassification, TextTranslation, ImageClassification, ImageInstanceSegmentation, ImageObjectDetection, VideoMultiObjectTracking. Set at create; cannot change.",
      ).nullish(),
      "trainingData": z.looseObject({
        "description": z.string().nullable().describe(
          "Description for the input. Set at create; cannot change.",
        ).nullish(),
        "jobInputType": z.union([
          z.string(),
          z.literal("mltable"),
          z.literal("custom_model"),
          z.literal("mlflow_model"),
          z.literal("literal"),
          z.literal("triton_model"),
          z.literal("uri_file"),
          z.literal("uri_folder"),
        ]).describe(
          "[Required] Specifies the type of job. Known values: literal, uri_file, uri_folder, mltable, custom_model, mlflow_model, triton_model. Set at create; cannot change.",
        ).nullish(),
        "mode": z.string().describe(
          "Enum to determine the input data delivery mode. Known values: ReadOnlyMount, ReadWriteMount, Download, Direct, EvalMount, EvalDownload. Set at create; cannot change.",
        ).nullish(),
        "uri": z.string().describe("[Required] Input Asset URI.").nullish(),
        "value": z.string().describe("[Required] Literal value for the input.")
          .nullish(),
      }).describe("[Required] Training data for fine tuning.").nullish(),
      "validationData": JobInputInput.nullable().describe(
        "Validation data for fine tuning.",
      ).nullish(),
      "hyperParameters": z.union([
        AzureOpenAiHyperParametersInput.nullable(),
        z.record(z.string(), z.string().nullable().nullable()).nullable(),
      ]).describe("HyperParameters for fine tuning Azure Open AI model.")
        .nullish(),
    }).describe("[Required]").nullish(),
    "jobs": z.record(z.string(), z.unknown().nullable().nullable()).nullable()
      .describe(
        "Jobs construct the Pipeline Job. Set at create; cannot change.",
      ).nullish(),
    "settings": z.unknown().nullable().describe(
      "Pipeline settings, for things like ContinueRunOnStepFailure etc. Set at create; cannot change.",
    ).nullish(),
    "sourceJobId": z.string().nullable().describe(
      "ARM resource ID of source job. Set at create; cannot change.",
    ).nullish(),
    "archives": z.array(z.string()).nullable().describe(
      "Archive files used in the job. Set at create; cannot change.",
    ).nullish(),
    "args": z.string().nullable().describe(
      "Arguments for the job. Set at create; cannot change.",
    ).nullish(),
    "conf": z.record(z.string(), z.string().nullable().nullable()).nullable()
      .describe("Spark configured properties. Set at create; cannot change.")
      .nullish(),
    "entry": z.looseObject({
      "sparkJobEntryType": z.union([
        z.string(),
        z.literal("SparkJobPythonEntry"),
        z.literal("SparkJobScalaEntry"),
      ]).describe(
        "[Required] Type of the job's entry point. Known values: SparkJobPythonEntry, SparkJobScalaEntry. Set at create; cannot change.",
      ).nullish(),
      "file": z.string().describe(
        "[Required] Relative python file path for job entry point. Set at create; cannot change.",
      ).nullish(),
      "className": z.string().describe(
        "[Required] Scala class name used as entry point. Set at create; cannot change.",
      ).nullish(),
    }).describe(
      "[Required] The entry to execute on startup of the job. Set at create; cannot change.",
    ).nullish(),
    "files": z.array(z.string()).nullable().describe(
      "Files used in the job. Set at create; cannot change.",
    ).nullish(),
    "jars": z.array(z.string()).nullable().describe(
      "Jar files used in the job. Set at create; cannot change.",
    ).nullish(),
    "pyFiles": z.array(z.string()).nullable().describe(
      "Python files used in the job. Set at create; cannot change.",
    ).nullish(),
    "earlyTermination": EarlyTerminationPolicyInput.nullable().describe(
      "Early termination policies enable canceling poor-performing runs before they complete",
    ).nullish(),
    "objective": ObjectiveInput.describe("[Required] Optimization objective.")
      .nullish(),
    "samplingAlgorithm": z.looseObject({
      "samplingAlgorithmType": z.union([
        z.string(),
        z.literal("Bayesian"),
        z.literal("Grid"),
        z.literal("Random"),
      ]).describe(
        "[Required] The algorithm used for generating hyperparameter values, along with configuration properties Known values: Grid, Random, Bayesian.",
      ).nullish(),
      "rule": z.string().describe(
        "The specific type of random algorithm Known values: Random, Sobol.",
      ).nullish(),
      "seed": z.number().int().nullable().describe(
        "An optional integer to use as the seed for random number generation",
      ).nullish(),
    }).describe("[Required] The hyperparameter sampling algorithm").nullish(),
    "searchSpace": z.unknown().describe(
      "[Required] A dictionary containing each parameter and its distribution. The dictionary key is the name of the parameter",
    ).nullish(),
    "trial": TrialComponentInput.describe(
      "[Required] Trial component definition.",
    ).nullish(),
  }).describe("[Required] Additional attributes of the entity.").nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/jobs. Registered at `@swamp/azure/machinelearningservices/workspace-job`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-job",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: update",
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
      description:
        "API versions added: 2026-11-01. Nested fields removed in the new API versions: properties.parentJobName",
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
    update: {
      description: "Updates a Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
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
