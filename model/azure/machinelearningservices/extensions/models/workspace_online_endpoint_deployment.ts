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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-online-endpoint-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/onlineEndpoints/deployments.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}/deployments/{deploymentName}",
    "lro": true,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}/deployments/{deploymentName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}/deployments/{deploymentName}",
    "lro": true,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}/deployments/{deploymentName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}/deployments",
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
  "getLogs": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}/deployments/{deploymentName}/getLogs",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "containerType",
        "wire": "containerType",
      },
      {
        "arg": "tail",
        "wire": "tail",
      },
    ],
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
  "listSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}/deployments/{deploymentName}/skus",
    "lro": false,
    "query": [
      {
        "arg": "count",
        "wire": "count",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/onlineEndpoints/deployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/onlineEndpoints/{endpointName}/deployments/{deploymentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "endpointName": "endpointName",
      "deploymentName": "name",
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
        "properties.appInsightsEnabled",
        "2022-05-01",
        null,
      ],
      [
        "properties.dataCollector",
        "2024-04-01",
        null,
      ],
      [
        "properties.egressPublicNetworkAccess",
        "2022-10-01",
        null,
      ],
      [
        "properties.endpointComputeType",
        "2022-05-01",
        null,
      ],
      [
        "properties.instanceType",
        "2022-05-01",
        null,
      ],
      [
        "properties.livenessProbe",
        "2022-05-01",
        null,
      ],
      [
        "properties.model",
        "2022-05-01",
        null,
      ],
      [
        "properties.modelMountPath",
        "2022-05-01",
        null,
      ],
      [
        "properties.readinessProbe",
        "2022-05-01",
        null,
      ],
      [
        "properties.requestSettings",
        "2022-05-01",
        null,
      ],
      [
        "properties.scaleSettings",
        "2022-05-01",
        null,
      ],
      [
        "properties.startupProbe",
        "2024-10-01",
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

const CollectionInput = z.object({
  "clientId": z.string().nullable().describe(
    "The msi client id used to collect logging to blob storage. If it's null,backend will pick a registered endpoint identity to auth.",
  ).nullish(),
  "dataCollectionMode": z.string().describe(
    "Enable or disable data collection. Known values: Enabled, Disabled.",
  ).nullish(),
  "dataId": z.string().nullable().describe(
    "The data asset arm resource id. Client side will ensure data asset is pointing to the blob storage, and backend will collect data to the blob storage.",
  ).nullish(),
  "samplingRate": z.number().describe(
    "The sampling rate for collection. Sampling rate 1.0 means we collect 100% of data by default.",
  ).nullish(),
});

const RequestLoggingInput = z.object({
  "captureHeaders": z.array(z.string()).nullable().describe(
    "For payload logging, we only collect payload by default. If customers also want to collect the specified headers, they can set them in captureHeaders so that backend will collect those headers along with payload.",
  ).nullish(),
});

const DataCollectorInput = z.object({
  "collections": z.record(z.string(), CollectionInput.nullable().nullable())
    .describe(
      "[Required] The collection configuration. Each collection has it own configuration to collect model data and the name of collection can be arbitrary string.\nModel data collector can be used for either payload logging or custom logging or both of them. Collection request and response are reserved for payload logging, others are for custom logging.",
    ),
  "requestLogging": RequestLoggingInput.nullable().describe(
    "The request logging configuration for mdc, it includes advanced logging settings for all collections. It's optional.",
  ).nullish(),
  "rollingRate": z.string().describe(
    "When model data is collected to blob storage, we need to roll the data to different path to avoid logging all of them in a single blob file.\nIf the rolling rate is hour, all data will be collected in the blob path /yyyy/MM/dd/HH/.\nIf it's day, all data will be collected in blob path /yyyy/MM/dd/.\nThe other benefit of rolling path is that model monitoring ui is able to select a time range of data very quickly. Known values: Year, Month, Day, Hour, Minute.",
  ).nullish(),
});

const ProbeSettingsInput = z.object({
  "failureThreshold": z.number().int().describe(
    "The number of failures to allow before returning an unhealthy status.",
  ).nullish(),
  "initialDelay": z.string().nullable().describe(
    "The delay before the first probe in ISO 8601 format.",
  ).nullish(),
  "period": z.string().describe(
    "The length of time between probes in ISO 8601 format.",
  ).nullish(),
  "successThreshold": z.number().int().describe(
    "The number of successful probes before returning a healthy status.",
  ).nullish(),
  "timeout": z.string().describe("The probe timeout in ISO 8601 format.")
    .nullish(),
});

const OnlineRequestSettingsInput = z.object({
  "maxConcurrentRequestsPerInstance": z.number().int().describe(
    "The number of maximum concurrent requests per node allowed per deployment. Defaults to 1.",
  ).nullish(),
  "maxQueueWait": z.string().describe(
    "(Deprecated for Managed Online Endpoints) The maximum amount of time a request will stay in the queue in ISO 8601 format.\nDefaults to 500ms.\n(Now increase `request_timeout_ms` to account for any networking/queue delays)",
  ).nullish(),
  "requestTimeout": z.string().describe(
    "The scoring timeout in ISO 8601 format.\nDefaults to 5000ms.",
  ).nullish(),
});

const OnlineScaleSettingsInput = z.looseObject({
  "scaleType": z.string().describe(
    "[Required] Type of deployment scaling algorithm Known values: Default, TargetUtilization.",
  ),
});

const OnlineDeploymentPropertiesInput = z.looseObject({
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
  "appInsightsEnabled": z.boolean().describe(
    "If true, enables Application Insights logging.",
  ).nullish(),
  "dataCollector": DataCollectorInput.nullable().describe(
    "The mdc configuration, we disable mdc when it's null.",
  ).nullish(),
  "egressPublicNetworkAccess": z.string().describe(
    "Enum to determine whether PublicNetworkAccess is Enabled or Disabled for egress of a deployment. Known values: Enabled, Disabled.",
  ).nullish(),
  "endpointComputeType": z.string().describe(
    "[Required] The compute type of the endpoint. Known values: Managed, Kubernetes, AzureMLCompute.",
  ),
  "instanceType": z.string().nullable().describe(
    "Compute instance type. Default: Standard_F4s_v2. Set at create; cannot change.",
  ).nullish(),
  "livenessProbe": ProbeSettingsInput.nullable().describe(
    "Liveness probe monitors the health of the container regularly.",
  ).nullish(),
  "model": z.string().nullable().describe("The URI path to the model.")
    .nullish(),
  "modelMountPath": z.string().nullable().describe(
    "The path to mount the model in custom container.",
  ).nullish(),
  "readinessProbe": ProbeSettingsInput.nullable().describe(
    "Readiness probe validates if the container is ready to serve traffic. The properties and defaults are the same as liveness probe.",
  ).nullish(),
  "requestSettings": OnlineRequestSettingsInput.nullable().describe(
    "Request settings for the deployment.",
  ).nullish(),
  "scaleSettings": OnlineScaleSettingsInput.nullable().describe(
    "Scale settings for the deployment.\nIf it is null or not provided,\nit defaults to TargetUtilizationScaleSettings for KubernetesOnlineDeployment\nand to DefaultScaleSettings for ManagedOnlineDeployment.",
  ).nullish(),
  "startupProbe": ProbeSettingsInput.nullable().describe(
    "Startup probe verify whether an application within a container has started successfully.",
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

const CodeConfigurationCreate: z.ZodType = z.object({
  "codeId": z.string().nullable().nullish(),
  "scoringScript": z.string().nullish(),
});

const CollectionCreate: z.ZodType = z.object({
  "clientId": z.string().nullable().nullish(),
  "dataCollectionMode": z.string().nullish(),
  "dataId": z.string().nullable().nullish(),
  "samplingRate": z.number().nullish(),
});

const RequestLoggingCreate: z.ZodType = z.object({
  "captureHeaders": z.array(z.string()).nullable().nullish(),
});

const DataCollectorCreate: z.ZodType = z.object({
  "collections": z.record(z.string(), CollectionCreate.nullable().nullable())
    .nullish(),
  "requestLogging": RequestLoggingCreate.nullable().nullish(),
  "rollingRate": z.string().nullish(),
});

const ProbeSettingsCreate: z.ZodType = z.object({
  "failureThreshold": z.number().int().nullish(),
  "initialDelay": z.string().nullable().nullish(),
  "period": z.string().nullish(),
  "successThreshold": z.number().int().nullish(),
  "timeout": z.string().nullish(),
});

const OnlineRequestSettingsCreate: z.ZodType = z.object({
  "maxConcurrentRequestsPerInstance": z.number().int().nullish(),
  "maxQueueWait": z.string().nullish(),
  "requestTimeout": z.string().nullish(),
});

const DefaultScaleSettingsCreate: z.ZodType = z.object({
  "scaleType": z.literal("Default"),
});

const TargetUtilizationScaleSettingsCreate: z.ZodType = z.object({
  "scaleType": z.literal("TargetUtilization"),
  "maxInstances": z.number().int().nullish(),
  "minInstances": z.number().int().nullish(),
  "pollingInterval": z.string().nullish(),
  "targetUtilizationPercentage": z.number().int().nullish(),
});

const OnlineScaleSettingsCreate: z.ZodType = z.union([
  DefaultScaleSettingsCreate,
  TargetUtilizationScaleSettingsCreate,
  z.object({
    "scaleType": z.string().nullish(),
  }),
]);

const ContainerResourceSettingsCreate: z.ZodType = z.object({
  "cpu": z.string().nullable().nullish(),
  "gpu": z.string().nullable().nullish(),
  "memory": z.string().nullable().nullish(),
});

const ContainerResourceRequirementsCreate: z.ZodType = z.object({
  "containerResourceLimits": ContainerResourceSettingsCreate.nullable()
    .nullish(),
  "containerResourceRequests": ContainerResourceSettingsCreate.nullable()
    .nullish(),
});

const KubernetesOnlineDeploymentCreate: z.ZodType = z.object({
  "codeConfiguration": CodeConfigurationCreate.nullable().nullish(),
  "description": z.string().nullable().nullish(),
  "environmentId": z.string().nullable().nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "appInsightsEnabled": z.boolean().nullish(),
  "dataCollector": DataCollectorCreate.nullable().nullish(),
  "egressPublicNetworkAccess": z.string().nullish(),
  "endpointComputeType": z.literal("Kubernetes"),
  "instanceType": z.string().nullable().nullish(),
  "livenessProbe": ProbeSettingsCreate.nullable().nullish(),
  "model": z.string().nullable().nullish(),
  "modelMountPath": z.string().nullable().nullish(),
  "readinessProbe": ProbeSettingsCreate.nullable().nullish(),
  "requestSettings": OnlineRequestSettingsCreate.nullable().nullish(),
  "scaleSettings": OnlineScaleSettingsCreate.nullable().nullish(),
  "startupProbe": ProbeSettingsCreate.nullable().nullish(),
  "containerResourceRequirements": ContainerResourceRequirementsCreate
    .nullable().nullish(),
});

const ManagedOnlineDeploymentCreate: z.ZodType = z.object({
  "codeConfiguration": CodeConfigurationCreate.nullable().nullish(),
  "description": z.string().nullable().nullish(),
  "environmentId": z.string().nullable().nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "appInsightsEnabled": z.boolean().nullish(),
  "dataCollector": DataCollectorCreate.nullable().nullish(),
  "egressPublicNetworkAccess": z.string().nullish(),
  "endpointComputeType": z.literal("Managed"),
  "instanceType": z.string().nullable().nullish(),
  "livenessProbe": ProbeSettingsCreate.nullable().nullish(),
  "model": z.string().nullable().nullish(),
  "modelMountPath": z.string().nullable().nullish(),
  "readinessProbe": ProbeSettingsCreate.nullable().nullish(),
  "requestSettings": OnlineRequestSettingsCreate.nullable().nullish(),
  "scaleSettings": OnlineScaleSettingsCreate.nullable().nullish(),
  "startupProbe": ProbeSettingsCreate.nullable().nullish(),
});

const OnlineDeploymentPropertiesCreate: z.ZodType = z.union([
  KubernetesOnlineDeploymentCreate,
  ManagedOnlineDeploymentCreate,
  z.object({
    "codeConfiguration": CodeConfigurationCreate.nullable().nullish(),
    "description": z.string().nullable().nullish(),
    "environmentId": z.string().nullable().nullish(),
    "environmentVariables": z.record(
      z.string(),
      z.string().nullable().nullable(),
    ).nullable().nullish(),
    "properties": z.record(z.string(), z.string().nullable().nullable())
      .nullable().nullish(),
    "appInsightsEnabled": z.boolean().nullish(),
    "dataCollector": DataCollectorCreate.nullable().nullish(),
    "egressPublicNetworkAccess": z.string().nullish(),
    "endpointComputeType": z.string().nullish(),
    "instanceType": z.string().nullable().nullish(),
    "livenessProbe": ProbeSettingsCreate.nullable().nullish(),
    "model": z.string().nullable().nullish(),
    "modelMountPath": z.string().nullable().nullish(),
    "readinessProbe": ProbeSettingsCreate.nullable().nullish(),
    "requestSettings": OnlineRequestSettingsCreate.nullable().nullish(),
    "scaleSettings": OnlineScaleSettingsCreate.nullable().nullish(),
    "startupProbe": ProbeSettingsCreate.nullable().nullish(),
  }),
]);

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

const PartialSkuUpdate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "family": z.string().nullish(),
  "name": z.string().nullish(),
  "size": z.string().nullish(),
  "tier": z.string().nullish(),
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

const Collection = z.looseObject({
  "clientId": z.string().nullable().describe(
    "The msi client id used to collect logging to blob storage. If it's null,backend will pick a registered endpoint identity to auth.",
  ).nullish(),
  "dataCollectionMode": z.string().describe(
    "Enable or disable data collection.",
  ).nullish(),
  "dataId": z.string().nullable().describe(
    "The data asset arm resource id. Client side will ensure data asset is pointing to the blob storage, and backend will collect data to the blob storage.",
  ).nullish(),
  "samplingRate": z.number().describe(
    "The sampling rate for collection. Sampling rate 1.0 means we collect 100% of data by default.",
  ).nullish(),
});

const RequestLogging = z.looseObject({
  "captureHeaders": z.array(z.string()).nullable().describe(
    "For payload logging, we only collect payload by default. If customers also want to collect the specified headers, they can set them in captureHeaders so that backend will collect those headers along with payload.",
  ).nullish(),
});

const DataCollector = z.looseObject({
  "collections": z.record(z.string(), Collection.nullable().nullable())
    .describe(
      "[Required] The collection configuration. Each collection has it own configuration to collect model data and the name of collection can be arbitrary string.\nModel data collector can be used for either payload logging or custom logging or both of them. Collection request and response are reserved for payload logging, others are for custom logging.",
    ).nullish(),
  "requestLogging": RequestLogging.nullable().describe(
    "The request logging configuration for mdc, it includes advanced logging settings for all collections. It's optional.",
  ).nullish(),
  "rollingRate": z.string().describe(
    "When model data is collected to blob storage, we need to roll the data to different path to avoid logging all of them in a single blob file.\nIf the rolling rate is hour, all data will be collected in the blob path /yyyy/MM/dd/HH/.\nIf it's day, all data will be collected in blob path /yyyy/MM/dd/.\nThe other benefit of rolling path is that model monitoring ui is able to select a time range of data very quickly.",
  ).nullish(),
});

const ProbeSettings = z.looseObject({
  "failureThreshold": z.number().int().describe(
    "The number of failures to allow before returning an unhealthy status.",
  ).nullish(),
  "initialDelay": z.string().nullable().describe(
    "The delay before the first probe in ISO 8601 format.",
  ).nullish(),
  "period": z.string().describe(
    "The length of time between probes in ISO 8601 format.",
  ).nullish(),
  "successThreshold": z.number().int().describe(
    "The number of successful probes before returning a healthy status.",
  ).nullish(),
  "timeout": z.string().describe("The probe timeout in ISO 8601 format.")
    .nullish(),
});

const OnlineRequestSettings = z.looseObject({
  "maxConcurrentRequestsPerInstance": z.number().int().describe(
    "The number of maximum concurrent requests per node allowed per deployment. Defaults to 1.",
  ).nullish(),
  "maxQueueWait": z.string().describe(
    "(Deprecated for Managed Online Endpoints) The maximum amount of time a request will stay in the queue in ISO 8601 format.\nDefaults to 500ms.\n(Now increase `request_timeout_ms` to account for any networking/queue delays)",
  ).nullish(),
  "requestTimeout": z.string().describe(
    "The scoring timeout in ISO 8601 format.\nDefaults to 5000ms.",
  ).nullish(),
});

const OnlineScaleSettings = z.looseObject({
  "scaleType": z.string().describe(
    "[Required] Type of deployment scaling algorithm",
  ).nullish(),
});

const OnlineDeploymentProperties = z.looseObject({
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
  "appInsightsEnabled": z.boolean().describe(
    "If true, enables Application Insights logging.",
  ).nullish(),
  "dataCollector": DataCollector.nullable().describe(
    "The mdc configuration, we disable mdc when it's null.",
  ).nullish(),
  "egressPublicNetworkAccess": z.string().describe(
    "Enum to determine whether PublicNetworkAccess is Enabled or Disabled for egress of a deployment.",
  ).nullish(),
  "endpointComputeType": z.string().describe(
    "[Required] The compute type of the endpoint.",
  ).nullish(),
  "instanceType": z.string().nullable().describe(
    "Compute instance type. Default: Standard_F4s_v2.",
  ).nullish(),
  "livenessProbe": ProbeSettings.nullable().describe(
    "Liveness probe monitors the health of the container regularly.",
  ).nullish(),
  "model": z.string().nullable().describe("The URI path to the model.")
    .nullish(),
  "modelMountPath": z.string().nullable().describe(
    "The path to mount the model in custom container.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state for the endpoint deployment.",
  ).nullish(),
  "readinessProbe": ProbeSettings.nullable().describe(
    "Readiness probe validates if the container is ready to serve traffic. The properties and defaults are the same as liveness probe.",
  ).nullish(),
  "requestSettings": OnlineRequestSettings.nullable().describe(
    "Request settings for the deployment.",
  ).nullish(),
  "scaleSettings": OnlineScaleSettings.nullable().describe(
    "Scale settings for the deployment.\nIf it is null or not provided,\nit defaults to TargetUtilizationScaleSettings for KubernetesOnlineDeployment\nand to DefaultScaleSettings for ManagedOnlineDeployment.",
  ).nullish(),
  "startupProbe": ProbeSettings.nullable().describe(
    "Startup probe verify whether an application within a container has started successfully.",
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

const OnlineDeployment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Inference Endpoint Deployment name.").nullish(),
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
  "properties": OnlineDeploymentProperties.describe(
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
  "properties": OnlineDeploymentPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullish(),
  "sku": PartialSkuUpdate.nullish(),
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
    "Name of the workspace-online-endpoint-deployment (path parameter deploymentName).",
  ).optional(),
  "tags": z.union([
    z.record(z.string(), z.string().nullable()),
    z.record(z.string(), z.string().nullable().nullable()),
  ]).describe("Resource tags.").nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": OnlineDeploymentPropertiesInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type.",
  ).nullish(),
  "sku": z.object({
    "name": z.string().describe(
      "The name of the SKU. Ex - P3. It is typically a letter+number code",
    ).nullish(),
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
  }).describe("Sku details required for ARM contract for Autoscaling.")
    .nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/onlineEndpoints/deployments. Registered at `@swamp/azure/machinelearningservices/workspace-online-endpoint-deployment`. */
export const model = {
  type:
    "@swamp/azure/machinelearningservices/workspace-online-endpoint-deployment",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workspaceName, endpointName, name, tags, location, properties, identity, kind, sku",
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
        "Microsoft.MachineLearningServices/workspaces/onlineEndpoints/deployments as last read from Azure",
      schema: OnlineDeployment,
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
        "A workspace-online-endpoint-deployment found by list, named from its ARM ID",
      schema: OnlineDeployment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-online-endpoint-deployment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get Inference Deployment Deployment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-online-endpoint-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update Online Deployment (asynchronous).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete Inference Endpoint Deployment (asynchronous).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-online-endpoint-deployment resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "getLogs": {
      description: "Polls an Endpoint operation.",
      arguments: z.object({
        "containerType": z.string().describe(
          "The type of container to retrieve logs from. Known values: StorageInitializer, InferenceServer.",
        ).nullish(),
        "tail": z.number().int().nullable().describe(
          "The maximum number of lines to tail.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["getLogs"], "getLogs", args, false),
    },
    "listSkus": {
      description: "List Inference Endpoint Deployment Skus.",
      arguments: z.object({
        "count": z.number().int().describe(
          "Number of Skus to be retrieved in a page of results.",
        ).optional(),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["listSkus"], "listSkus", args, false),
    },
  },
};
