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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-labeling-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/labelingJobs.
 *
 * Gets a labeling job by name/id.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/labelingJobs/{id}",
    "lro": true,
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
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-06-01-preview",
      "2021-03-01-preview",
      "2020-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/labelingJobs/{id}",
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
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-06-01-preview",
      "2021-03-01-preview",
      "2020-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/labelingJobs/{id}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-06-01-preview",
      "2021-03-01-preview",
      "2020-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/labelingJobs",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-06-01-preview",
      "2021-03-01-preview",
      "2020-09-01-preview",
    ],
  },
  "exportLabels": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/labelingJobs/{id}/exportLabels",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "format",
        "wire": "format",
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
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-06-01-preview",
      "2021-03-01-preview",
    ],
  },
  "pause": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/labelingJobs/{id}/pause",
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
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-06-01-preview",
      "2021-03-01-preview",
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/labelingJobs/{id}/resume",
    "lro": true,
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
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-06-01-preview",
      "2021-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/labelingJobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/labelingJobs/{id}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "id": "name",
    },
    "knownApiVersions": [
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-06-01-preview",
      "2021-03-01-preview",
      "2020-09-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.description",
        "2021-03-01-preview",
        null,
      ],
      [
        "properties.componentId",
        "2022-06-01-preview",
        null,
      ],
      [
        "properties.computeId",
        "2022-06-01-preview",
        null,
      ],
      [
        "properties.displayName",
        "2022-06-01-preview",
        null,
      ],
      [
        "properties.experimentName",
        "2022-06-01-preview",
        null,
      ],
      [
        "properties.identity",
        "2022-06-01-preview",
        null,
      ],
      [
        "properties.identity.identityType",
        "2022-06-01-preview",
        null,
      ],
      [
        "properties.isArchived",
        "2022-06-01-preview",
        null,
      ],
      [
        "properties.jobType",
        "2021-03-01-preview",
        null,
      ],
      [
        "properties.notificationSetting",
        "2023-02-01-preview",
        null,
      ],
      [
        "properties.notificationSetting.emailOn",
        "2023-02-01-preview",
        null,
      ],
      [
        "properties.notificationSetting.emails",
        "2023-02-01-preview",
        null,
      ],
      [
        "properties.notificationSetting.webhooks",
        "2023-04-01-preview",
        null,
      ],
      [
        "properties.secretsConfiguration",
        "2023-04-01-preview",
        null,
      ],
      [
        "properties.services",
        "2022-06-01-preview",
        null,
      ],
      [
        "properties.dataConfiguration",
        "2022-06-01-preview",
        null,
      ],
      [
        "properties.dataConfiguration.dataId",
        "2022-06-01-preview",
        null,
      ],
      [
        "properties.dataConfiguration.incrementalDataRefresh",
        "2022-12-01-preview",
        null,
      ],
      [
        "properties.mlAssistConfiguration.mlAssist",
        "2022-06-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentityConfigurationInput: z.ZodType = z.looseObject({
  "identityType": z.string().describe(
    "[Required] Specifies the type of identity framework. Known values: Managed, AMLToken, UserIdentity. Set at create; cannot change.",
  ),
});

const WebhookInput: z.ZodType = z.looseObject({
  "eventType": z.string().describe(
    "Send callback on a specified notification event Set at create; cannot change.",
  ).nullish(),
  "webhookType": z.string().describe(
    "[Required] Specifies the type of service to send a callback Known values: AzureDevOps. Set at create; cannot change.",
  ),
});

const NotificationSettingInput: z.ZodType = z.object({
  "emailOn": z.array(z.string()).describe(
    "Send email notification to user on specified notification type Set at create; cannot change.",
  ).nullish(),
  "emails": z.array(z.string()).describe(
    "This is the email recipient list which has a limitation of 499 characters in total concat with comma separator Set at create; cannot change.",
  ).nullish(),
  "webhooks": z.record(z.string(), WebhookInput.nullable()).describe(
    "Send webhook callback to a service. Key is a user-provided name for the webhook.",
  ).nullish(),
});

const SecretConfigurationInput: z.ZodType = z.object({
  "uri": z.string().describe(
    "Secret Uri.\r\nSample Uri : https://myvault.vault.azure.net/secrets/mysecretname/secretversion Set at create; cannot change.",
  ).nullish(),
  "workspaceSecretName": z.string().describe(
    "Name of secret in workspace key vault. Set at create; cannot change.",
  ).nullish(),
});

const NodesInput: z.ZodType = z.looseObject({
  "nodesValueType": z.string().describe(
    "[Required] Type of the Nodes value Known values: All, Custom. Set at create; cannot change.",
  ),
});

const JobServiceInput: z.ZodType = z.object({
  "endpoint": z.string().describe(
    "Url for endpoint. Set at create; cannot change.",
  ).nullish(),
  "jobServiceType": z.string().describe(
    "Endpoint type. Set at create; cannot change.",
  ).nullish(),
  "nodes": NodesInput.describe(
    "Nodes that user would like to start the service on.\r\nIf Nodes is not set or set to null, the service will only be started on leader node.",
  ).nullish(),
  "port": z.number().int().describe(
    "Port for endpoint set by user. Set at create; cannot change.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "Additional properties to set on the endpoint.",
  ).nullish(),
});

const LabelingDataConfigurationInput: z.ZodType = z.object({
  "dataId": z.string().describe(
    "Resource Id of the data asset to perform labeling. Set at create; cannot change.",
  ).nullish(),
  "incrementalDataRefresh": z.string().describe(
    "Indicates whether to enable incremental data refresh. Known values: Enabled, Disabled.",
  ).nullish(),
});

const LabelingJobInstructionsInput: z.ZodType = z.object({
  "uri": z.string().describe(
    "The link to a page with detailed labeling instructions for labelers.",
  ).nullish(),
});

const LabelClassInput: z.ZodType = z.object({
  "displayName": z.string().describe(
    "Display name of the label class. Set at create; cannot change.",
  ).nullish(),
  "subclasses": z.record(z.string(), z.lazy(() => LabelClassInput).nullable())
    .describe("Dictionary of subclasses of the label class.").nullish(),
});

const LabelCategoryInput: z.ZodType = z.object({
  "classes": z.record(z.string(), LabelClassInput.nullable()).describe(
    "Dictionary of label classes in this category.",
  ).nullish(),
  "displayName": z.string().describe(
    "Display name of the label category. Set at create; cannot change.",
  ).nullish(),
  "multiSelect": z.string().describe(
    "Indicates whether it is allowed to select multiple classes in this category. Known values: Enabled, Disabled.",
  ).nullish(),
});

const LabelingJobMediaPropertiesInput: z.ZodType = z.looseObject({
  "mediaType": z.string().describe(
    "[Required] Media type of the job. Known values: Image, Text. Set at create; cannot change.",
  ),
});

const MLAssistConfigurationInput: z.ZodType = z.looseObject({
  "mlAssist": z.string().describe(
    "[Required] Indicates whether MLAssist feature is enabled. Known values: Enabled, Disabled.",
  ),
});

const LabelingJobInput: z.ZodType = z.looseObject({
  "description": z.string().describe("The asset description text.").nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "The asset property dictionary.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tag dictionary. Tags can be added, removed, and updated.",
  ).nullish(),
  "componentId": z.string().describe(
    "ARM resource ID of the component resource. Set at create; cannot change.",
  ).nullish(),
  "computeId": z.string().describe(
    "ARM resource ID of the compute resource. Set at create; cannot change.",
  ).nullish(),
  "displayName": z.string().describe(
    "Display name of job. Set at create; cannot change.",
  ).nullish(),
  "experimentName": z.string().describe(
    'The name of the experiment the job belongs to. If not set, the job is placed in the "Default" experiment. Set at create; cannot change.',
  ).nullish(),
  "identity": IdentityConfigurationInput.describe(
    "Identity configuration. If set, this should be one of AmlToken, ManagedIdentity, UserIdentity or null.\r\nDefaults to AmlToken if null. Set at create; cannot change.",
  ).nullish(),
  "isArchived": z.boolean().describe("Is the asset archived?").nullish(),
  "jobType": z.string().describe(
    "[Required] Specifies the type of job. Known values: AutoML, Command, Labeling, Sweep, Pipeline, Spark, FineTuning. Set at create; cannot change.",
  ),
  "notificationSetting": NotificationSettingInput.describe(
    "Notification setting for the job",
  ).nullish(),
  "secretsConfiguration": z.record(
    z.string(),
    SecretConfigurationInput.nullable(),
  ).describe(
    "Configuration for secrets to be made available during runtime. Set at create; cannot change.",
  ).nullish(),
  "services": z.record(z.string(), JobServiceInput.nullable()).describe(
    "List of JobEndpoints.\r\nFor local jobs, a job endpoint will have an endpoint value of FileStreamObject.",
  ).nullish(),
  "dataConfiguration": LabelingDataConfigurationInput.describe(
    "Configuration of data used in the job. Set at create; cannot change.",
  ).nullish(),
  "jobInstructions": LabelingJobInstructionsInput.describe(
    "Labeling instructions of the job.",
  ).nullish(),
  "labelCategories": z.record(z.string(), LabelCategoryInput.nullable())
    .describe("Label categories of the job.").nullish(),
  "labelingJobMediaProperties": LabelingJobMediaPropertiesInput.describe(
    "Media type specific properties in the job. Set at create; cannot change.",
  ).nullish(),
  "mlAssistConfiguration": MLAssistConfigurationInput.describe(
    "Configuration of MLAssist feature in the job. Set at create; cannot change.",
  ).nullish(),
});

const AmlTokenCreate: z.ZodType = z.looseObject({
  "identityType": z.literal("AMLToken"),
});

const ManagedIdentityCreate: z.ZodType = z.looseObject({
  "identityType": z.literal("Managed"),
  "clientId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const UserIdentityCreate: z.ZodType = z.looseObject({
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

const AzureDevOpsWebhookCreate: z.ZodType = z.looseObject({
  "eventType": z.string().nullish(),
  "webhookType": z.literal("AzureDevOps"),
});

const WebhookCreate: z.ZodType = z.union([
  AzureDevOpsWebhookCreate,
  z.object({
    "eventType": z.string().nullish(),
    "webhookType": z.string().nullish(),
  }),
]);

const NotificationSettingCreate: z.ZodType = z.object({
  "emailOn": z.array(z.string()).nullish(),
  "emails": z.array(z.string()).nullish(),
  "webhooks": z.record(z.string(), WebhookCreate.nullable()).nullish(),
});

const SecretConfigurationCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "workspaceSecretName": z.string().nullish(),
});

const AllNodesCreate: z.ZodType = z.looseObject({
  "nodesValueType": z.literal("All"),
});

const NodesCreate: z.ZodType = z.union([
  AllNodesCreate,
  z.object({
    "nodesValueType": z.string().nullish(),
  }),
]);

const JobServiceCreate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
  "jobServiceType": z.string().nullish(),
  "nodes": NodesCreate.nullish(),
  "port": z.number().int().nullish(),
  "properties": z.record(z.string(), z.string().nullable()).nullish(),
});

const LabelingDataConfigurationCreate: z.ZodType = z.object({
  "dataId": z.string().nullish(),
  "incrementalDataRefresh": z.string().nullish(),
});

const LabelingJobInstructionsCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
});

const LabelClassCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "subclasses": z.record(z.string(), z.lazy(() => LabelClassCreate).nullable())
    .nullish(),
});

const LabelCategoryCreate: z.ZodType = z.object({
  "classes": z.record(z.string(), LabelClassCreate.nullable()).nullish(),
  "displayName": z.string().nullish(),
  "multiSelect": z.string().nullish(),
});

const LabelingJobImagePropertiesCreate: z.ZodType = z.looseObject({
  "mediaType": z.literal("Image"),
  "annotationType": z.string().nullish(),
});

const LabelingJobTextPropertiesCreate: z.ZodType = z.looseObject({
  "mediaType": z.literal("Text"),
  "annotationType": z.string().nullish(),
});

const LabelingJobMediaPropertiesCreate: z.ZodType = z.union([
  LabelingJobImagePropertiesCreate,
  LabelingJobTextPropertiesCreate,
  z.object({
    "mediaType": z.string().nullish(),
  }),
]);

const MLAssistConfigurationDisabledCreate: z.ZodType = z.looseObject({
  "mlAssist": z.literal("Disabled"),
});

const MLAssistConfigurationEnabledCreate: z.ZodType = z.looseObject({
  "mlAssist": z.literal("Enabled"),
  "inferencingComputeBinding": z.string().nullish(),
  "trainingComputeBinding": z.string().nullish(),
});

const MLAssistConfigurationCreate: z.ZodType = z.union([
  MLAssistConfigurationDisabledCreate,
  MLAssistConfigurationEnabledCreate,
  z.object({
    "mlAssist": z.string().nullish(),
  }),
]);

const LabelingJobCreate: z.ZodType = z.preprocess(
  dropKeys([
    "status",
    "createdDateTime",
    "progressMetrics",
    "projectId",
    "provisioningState",
    "statusMessages",
  ]),
  z.looseObject({
    "description": z.string().nullish(),
    "properties": z.record(z.string(), z.string().nullable()).nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "componentId": z.string().nullish(),
    "computeId": z.string().nullish(),
    "displayName": z.string().nullish(),
    "experimentName": z.string().nullish(),
    "identity": IdentityConfigurationCreate.nullish(),
    "isArchived": z.boolean().nullish(),
    "jobType": z.string().nullish(),
    "notificationSetting": NotificationSettingCreate.nullish(),
    "secretsConfiguration": z.record(
      z.string(),
      SecretConfigurationCreate.nullable(),
    ).nullish(),
    "services": z.record(z.string(), JobServiceCreate.nullable()).nullish(),
    "dataConfiguration": LabelingDataConfigurationCreate.nullish(),
    "jobInstructions": LabelingJobInstructionsCreate.nullish(),
    "labelCategories": z.record(z.string(), LabelCategoryCreate.nullable())
      .nullish(),
    "labelingJobMediaProperties": LabelingJobMediaPropertiesCreate.nullish(),
    "mlAssistConfiguration": MLAssistConfigurationCreate.nullish(),
  }),
);

const SystemData: z.ZodType = z.looseObject({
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

const IdentityConfiguration: z.ZodType = z.looseObject({
  "identityType": z.string().describe(
    "[Required] Specifies the type of identity framework.",
  ).nullish(),
});

const Webhook: z.ZodType = z.looseObject({
  "eventType": z.string().describe(
    "Send callback on a specified notification event",
  ).nullish(),
  "webhookType": z.string().describe(
    "[Required] Specifies the type of service to send a callback",
  ).nullish(),
});

const NotificationSetting: z.ZodType = z.looseObject({
  "emailOn": z.array(z.string()).describe(
    "Send email notification to user on specified notification type",
  ).nullish(),
  "emails": z.array(z.string()).describe(
    "This is the email recipient list which has a limitation of 499 characters in total concat with comma separator",
  ).nullish(),
  "webhooks": z.record(z.string(), Webhook.nullable()).describe(
    "Send webhook callback to a service. Key is a user-provided name for the webhook.",
  ).nullish(),
});

const SecretConfiguration: z.ZodType = z.looseObject({
  "uri": z.string().describe(
    "Secret Uri.\r\nSample Uri : https://myvault.vault.azure.net/secrets/mysecretname/secretversion",
  ).nullish(),
  "workspaceSecretName": z.string().describe(
    "Name of secret in workspace key vault.",
  ).nullish(),
});

const Nodes: z.ZodType = z.looseObject({
  "nodesValueType": z.string().describe("[Required] Type of the Nodes value")
    .nullish(),
});

const JobService: z.ZodType = z.looseObject({
  "endpoint": z.string().describe("Url for endpoint.").nullish(),
  "errorMessage": z.string().describe("Any error in the service.").nullish(),
  "jobServiceType": z.string().describe("Endpoint type.").nullish(),
  "nodes": Nodes.describe(
    "Nodes that user would like to start the service on.\r\nIf Nodes is not set or set to null, the service will only be started on leader node.",
  ).nullish(),
  "port": z.number().int().describe("Port for endpoint set by user.").nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "Additional properties to set on the endpoint.",
  ).nullish(),
  "status": z.string().describe("Status of endpoint.").nullish(),
});

const LabelingDataConfiguration: z.ZodType = z.looseObject({
  "dataId": z.string().describe(
    "Resource Id of the data asset to perform labeling.",
  ).nullish(),
  "incrementalDataRefresh": z.string().describe(
    "Indicates whether to enable incremental data refresh.",
  ).nullish(),
});

const LabelingJobInstructions: z.ZodType = z.looseObject({
  "uri": z.string().describe(
    "The link to a page with detailed labeling instructions for labelers.",
  ).nullish(),
});

const LabelClass: z.ZodType = z.looseObject({
  "displayName": z.string().describe("Display name of the label class.")
    .nullish(),
  "subclasses": z.record(z.string(), z.lazy(() => LabelClass).nullable())
    .describe("Dictionary of subclasses of the label class.").nullish(),
});

const LabelCategory: z.ZodType = z.looseObject({
  "classes": z.record(z.string(), LabelClass.nullable()).describe(
    "Dictionary of label classes in this category.",
  ).nullish(),
  "displayName": z.string().describe("Display name of the label category.")
    .nullish(),
  "multiSelect": z.string().describe(
    "Indicates whether it is allowed to select multiple classes in this category.",
  ).nullish(),
});

const LabelingJobMediaProperties: z.ZodType = z.looseObject({
  "mediaType": z.string().describe("[Required] Media type of the job.")
    .nullish(),
});

const MLAssistConfiguration: z.ZodType = z.looseObject({
  "mlAssist": z.string().describe(
    "[Required] Indicates whether MLAssist feature is enabled.",
  ).nullish(),
});

const ProgressMetrics: z.ZodType = z.looseObject({
  "completedDatapointCount": z.number().int().describe(
    "The completed datapoint count.",
  ).nullish(),
  "incrementalDataLastRefreshDateTime": z.string().describe(
    "The time of last successful incremental data refresh in UTC.",
  ).nullish(),
  "skippedDatapointCount": z.number().int().describe(
    "The skipped datapoint count.",
  ).nullish(),
  "totalDatapointCount": z.number().int().describe("The total datapoint count.")
    .nullish(),
});

const StatusMessage: z.ZodType = z.looseObject({
  "code": z.string().describe("Service-defined message code.").nullish(),
  "createdDateTime": z.string().describe(
    "Time in UTC at which the message was created.",
  ).nullish(),
  "level": z.string().describe("Severity level of message.").nullish(),
  "message": z.string().describe(
    "A human-readable representation of the message code.",
  ).nullish(),
});

const LabelingJob: z.ZodType = z.looseObject({
  "description": z.string().describe("The asset description text.").nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "The asset property dictionary.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tag dictionary. Tags can be added, removed, and updated.",
  ).nullish(),
  "componentId": z.string().describe(
    "ARM resource ID of the component resource.",
  ).nullish(),
  "computeId": z.string().describe("ARM resource ID of the compute resource.")
    .nullish(),
  "displayName": z.string().describe("Display name of job.").nullish(),
  "experimentName": z.string().describe(
    'The name of the experiment the job belongs to. If not set, the job is placed in the "Default" experiment.',
  ).nullish(),
  "identity": IdentityConfiguration.describe(
    "Identity configuration. If set, this should be one of AmlToken, ManagedIdentity, UserIdentity or null.\r\nDefaults to AmlToken if null.",
  ).nullish(),
  "isArchived": z.boolean().describe("Is the asset archived?").nullish(),
  "jobType": z.string().describe("[Required] Specifies the type of job.")
    .nullish(),
  "notificationSetting": NotificationSetting.describe(
    "Notification setting for the job",
  ).nullish(),
  "secretsConfiguration": z.record(z.string(), SecretConfiguration.nullable())
    .describe("Configuration for secrets to be made available during runtime.")
    .nullish(),
  "services": z.record(z.string(), JobService.nullable()).describe(
    "List of JobEndpoints.\r\nFor local jobs, a job endpoint will have an endpoint value of FileStreamObject.",
  ).nullish(),
  "status": z.string().describe("Status of the job.").nullish(),
  "createdDateTime": z.string().describe(
    "Created time of the job in UTC timezone.",
  ).nullish(),
  "dataConfiguration": LabelingDataConfiguration.describe(
    "Configuration of data used in the job.",
  ).nullish(),
  "jobInstructions": LabelingJobInstructions.describe(
    "Labeling instructions of the job.",
  ).nullish(),
  "labelCategories": z.record(z.string(), LabelCategory.nullable()).describe(
    "Label categories of the job.",
  ).nullish(),
  "labelingJobMediaProperties": LabelingJobMediaProperties.describe(
    "Media type specific properties in the job.",
  ).nullish(),
  "mlAssistConfiguration": MLAssistConfiguration.describe(
    "Configuration of MLAssist feature in the job.",
  ).nullish(),
  "progressMetrics": ProgressMetrics.describe("Progress metrics of the job.")
    .nullish(),
  "projectId": z.string().describe(
    "Internal id of the job(Previously called project).",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Specifies the labeling job provisioning state.",
  ).nullish(),
  "statusMessages": z.array(StatusMessage).describe(
    "Status messages of the job.",
  ).nullish(),
});

const LabelingJobResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": LabelingJob.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": LabelingJobCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the workspace-labeling-job (path parameter id).",
  ).optional(),
  "properties": LabelingJobInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/labelingJobs. Registered at `@swamp/azure/machinelearningservices/workspace-labeling-job`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-labeling-job",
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
        "Microsoft.MachineLearningServices/workspaces/labelingJobs as last read from Azure",
      schema: LabelingJobResource,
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
        "A workspace-labeling-job found by list, named from its ARM ID",
      schema: LabelingJobResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-labeling-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a labeling job by name/id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-labeling-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a labeling job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-labeling-job resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "$top": z.number().int().describe("Number of labeling jobs to return.")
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
    "exportLabels": {
      description:
        "Export labels from a labeling job (asynchronous). Using the URL in the Location header, the status of the job export operation can be tracked.",
      arguments: z.object({
        "format": z.string().describe(
          "[Required] The format of exported labels, also as the discriminator. Known values: Dataset, Coco, CSV. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportLabels"],
          "exportLabels",
          args,
          true,
        ),
    },
    "pause": {
      description: "Pause a labeling job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["pause"], "pause", args, true),
    },
    "resume": {
      description: "Resume a labeling job (asynchronous).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
  },
};
