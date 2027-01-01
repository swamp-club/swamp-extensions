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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-schedule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/schedules.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/schedules/{name}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/schedules/{name}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/schedules/{name}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/schedules",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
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
    ],
  },
  "trigger": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/schedules/{name}/trigger",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "scheduleTime",
        "wire": "scheduleTime",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2024-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/schedules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/schedules/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "name": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2022-10-01",
        null,
      ],
      [
        "properties.description",
        "2022-10-01",
        null,
      ],
      [
        "properties.properties",
        "2022-10-01",
        null,
      ],
      [
        "properties.tags",
        "2022-10-01",
        null,
      ],
      [
        "properties.action",
        "2022-10-01",
        null,
      ],
      [
        "properties.action.actionType",
        "2022-10-01",
        null,
      ],
      [
        "properties.displayName",
        "2022-10-01",
        null,
      ],
      [
        "properties.isEnabled",
        "2022-10-01",
        null,
      ],
      [
        "properties.trigger",
        "2022-10-01",
        null,
      ],
      [
        "properties.trigger.endTime",
        "2022-10-01",
        null,
      ],
      [
        "properties.trigger.startTime",
        "2022-10-01",
        null,
      ],
      [
        "properties.trigger.timeZone",
        "2022-10-01",
        null,
      ],
      [
        "properties.trigger.triggerType",
        "2022-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ScheduleActionBaseInput = z.looseObject({
  "actionType": z.string().describe(
    "[Required] Specifies the action type of the schedule Known values: CreateJob, InvokeBatchEndpoint, CreateMonitor.",
  ),
});

const TriggerBaseInput = z.looseObject({
  "endTime": z.string().nullable().describe(
    'Specifies end time of schedule in ISO 8601, but without a UTC offset. Refer https://en.wikipedia.org/wiki/ISO_8601.\nRecommented format would be "2022-06-01T00:00:01"\nIf not present, the schedule will run indefinitely',
  ).nullish(),
  "startTime": z.string().nullable().describe(
    "Specifies start time of schedule in ISO 8601 format, but without a UTC offset.",
  ).nullish(),
  "timeZone": z.string().describe(
    "Specifies time zone in which the schedule runs.\nTimeZone should follow Windows time zone format. Refer: https://docs.microsoft.com/en-us/windows-hardware/manufacture/desktop/default-time-zones?view=windows-11",
  ).nullish(),
  "triggerType": z.string().describe(
    "[Required] Known values: Recurrence, Cron.",
  ),
});

const SchedulePropertiesInput = z.object({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("The asset property dictionary.").nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Tag dictionary. Tags can be added, removed, and updated.")
    .nullish(),
  "action": ScheduleActionBaseInput.describe(
    "[Required] Specifies the action of the schedule",
  ),
  "displayName": z.string().nullable().describe(
    "Display name of schedule. Set at create; cannot change.",
  ).nullish(),
  "isEnabled": z.boolean().describe("Is the schedule enabled?").nullish(),
  "trigger": TriggerBaseInput.describe(
    "[Required] Specifies the trigger details",
  ),
});

const MonitorEmailNotificationSettingsCreate: z.ZodType = z.object({
  "emails": z.array(z.string()).nullable().nullish(),
});

const MonitorNotificationSettingsCreate: z.ZodType = z.object({
  "emailNotificationSettings": MonitorEmailNotificationSettingsCreate.nullable()
    .nullish(),
});

const AmlTokenComputeIdentityCreate: z.ZodType = z.object({
  "computeIdentityType": z.literal("AmlToken"),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const ManagedComputeIdentityCreate: z.ZodType = z.object({
  "computeIdentityType": z.literal("ManagedIdentity"),
  "identity": ManagedServiceIdentityCreate.nullable().nullish(),
});

const MonitorComputeIdentityBaseCreate: z.ZodType = z.union([
  AmlTokenComputeIdentityCreate,
  ManagedComputeIdentityCreate,
  z.object({
    "computeIdentityType": z.string().nullish(),
  }),
]);

const MonitorServerlessSparkComputeCreate: z.ZodType = z.object({
  "computeType": z.literal("ServerlessSpark"),
  "computeIdentity": MonitorComputeIdentityBaseCreate.nullish(),
  "instanceType": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
});

const MonitorComputeConfigurationBaseCreate: z.ZodType = z.union([
  MonitorServerlessSparkComputeCreate,
  z.object({
    "computeType": z.string().nullish(),
  }),
]);

const MonitoringTargetCreate: z.ZodType = z.object({
  "deploymentId": z.string().nullable().nullish(),
  "modelId": z.string().nullable().nullish(),
  "taskType": z.string().nullish(),
});

const FixedInputDataCreate: z.ZodType = z.object({
  "columns": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "dataContext": z.string().nullable().nullish(),
  "inputDataType": z.literal("Fixed"),
  "jobInputType": z.string().nullish(),
  "uri": z.string().nullish(),
});

const RollingInputDataCreate: z.ZodType = z.object({
  "columns": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "dataContext": z.string().nullable().nullish(),
  "inputDataType": z.literal("Rolling"),
  "jobInputType": z.string().nullish(),
  "uri": z.string().nullish(),
  "preprocessingComponentId": z.string().nullable().nullish(),
  "windowOffset": z.string().nullish(),
  "windowSize": z.string().nullish(),
});

const StaticInputDataCreate: z.ZodType = z.object({
  "columns": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "dataContext": z.string().nullable().nullish(),
  "inputDataType": z.literal("Static"),
  "jobInputType": z.string().nullish(),
  "uri": z.string().nullish(),
  "preprocessingComponentId": z.string().nullable().nullish(),
  "windowEnd": z.string().nullish(),
  "windowStart": z.string().nullish(),
});

const MonitoringInputDataBaseCreate: z.ZodType = z.union([
  FixedInputDataCreate,
  RollingInputDataCreate,
  StaticInputDataCreate,
  z.object({
    "columns": z.record(z.string(), z.string().nullable().nullable()).nullable()
      .nullish(),
    "dataContext": z.string().nullable().nullish(),
    "inputDataType": z.string().nullish(),
    "jobInputType": z.string().nullish(),
    "uri": z.string().nullish(),
  }),
]);

const MLTableJobInputCreate: z.ZodType = z.object({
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

const MLFlowModelJobInputCreate: z.ZodType = z.object({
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
  MLTableJobInputCreate,
  CustomModelJobInputCreate,
  MLFlowModelJobInputCreate,
  LiteralJobInputCreate,
  TritonModelJobInputCreate,
  UriFileJobInputCreate,
  UriFolderJobInputCreate,
  z.object({
    "description": z.string().nullable().nullish(),
    "jobInputType": z.string().nullish(),
  }),
]);

const MonitoringThresholdCreate: z.ZodType = z.object({
  "value": z.number().nullable().nullish(),
});

const CustomMetricThresholdCreate: z.ZodType = z.object({
  "metric": z.string().nullish(),
  "threshold": MonitoringThresholdCreate.nullable().nullish(),
});

const CustomMonitoringSignalCreate: z.ZodType = z.object({
  "notificationTypes": z.array(z.string()).nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "signalType": z.literal("Custom"),
  "componentId": z.string().nullish(),
  "inputAssets": z.record(
    z.string(),
    MonitoringInputDataBaseCreate.nullable().nullable(),
  ).nullable().nullish(),
  "inputs": z.record(z.string(), JobInputCreate.nullable().nullable())
    .nullable().nullish(),
  "metricThresholds": z.array(CustomMetricThresholdCreate).nullish(),
});

const FeatureImportanceSettingsCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "targetColumn": z.string().nullable().nullish(),
});

const AllFeaturesCreate: z.ZodType = z.object({
  "filterType": z.literal("AllFeatures"),
});

const FeatureSubsetCreate: z.ZodType = z.object({
  "filterType": z.literal("FeatureSubset"),
  "features": z.array(z.string()).nullish(),
});

const TopNFeaturesByAttributionCreate: z.ZodType = z.object({
  "filterType": z.literal("TopNByAttribution"),
  "top": z.number().int().nullish(),
});

const MonitoringFeatureFilterBaseCreate: z.ZodType = z.union([
  AllFeaturesCreate,
  FeatureSubsetCreate,
  TopNFeaturesByAttributionCreate,
  z.object({
    "filterType": z.string().nullish(),
  }),
]);

const CategoricalDataDriftMetricThresholdCreate: z.ZodType = z.object({
  "dataType": z.literal("Categorical"),
  "threshold": MonitoringThresholdCreate.nullable().nullish(),
  "metric": z.string().nullish(),
});

const NumericalDataDriftMetricThresholdCreate: z.ZodType = z.object({
  "dataType": z.literal("Numerical"),
  "threshold": MonitoringThresholdCreate.nullable().nullish(),
  "metric": z.string().nullish(),
});

const DataDriftMetricThresholdBaseCreate: z.ZodType = z.union([
  CategoricalDataDriftMetricThresholdCreate,
  NumericalDataDriftMetricThresholdCreate,
  z.object({
    "dataType": z.string().nullish(),
    "threshold": MonitoringThresholdCreate.nullable().nullish(),
  }),
]);

const DataDriftMonitoringSignalCreate: z.ZodType = z.object({
  "notificationTypes": z.array(z.string()).nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "signalType": z.literal("DataDrift"),
  "featureDataTypeOverride": z.record(z.string(), z.string().nullable())
    .nullable().nullish(),
  "featureImportanceSettings": FeatureImportanceSettingsCreate.nullable()
    .nullish(),
  "features": MonitoringFeatureFilterBaseCreate.nullable().nullish(),
  "metricThresholds": z.array(DataDriftMetricThresholdBaseCreate).nullish(),
  "productionData": MonitoringInputDataBaseCreate.nullish(),
  "referenceData": MonitoringInputDataBaseCreate.nullish(),
});

const CategoricalDataQualityMetricThresholdCreate: z.ZodType = z.object({
  "dataType": z.literal("Categorical"),
  "threshold": MonitoringThresholdCreate.nullable().nullish(),
  "metric": z.string().nullish(),
});

const NumericalDataQualityMetricThresholdCreate: z.ZodType = z.object({
  "dataType": z.literal("Numerical"),
  "threshold": MonitoringThresholdCreate.nullable().nullish(),
  "metric": z.string().nullish(),
});

const DataQualityMetricThresholdBaseCreate: z.ZodType = z.union([
  CategoricalDataQualityMetricThresholdCreate,
  NumericalDataQualityMetricThresholdCreate,
  z.object({
    "dataType": z.string().nullish(),
    "threshold": MonitoringThresholdCreate.nullable().nullish(),
  }),
]);

const DataQualityMonitoringSignalCreate: z.ZodType = z.object({
  "notificationTypes": z.array(z.string()).nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "signalType": z.literal("DataQuality"),
  "featureDataTypeOverride": z.record(z.string(), z.string().nullable())
    .nullable().nullish(),
  "featureImportanceSettings": FeatureImportanceSettingsCreate.nullable()
    .nullish(),
  "features": MonitoringFeatureFilterBaseCreate.nullable().nullish(),
  "metricThresholds": z.array(DataQualityMetricThresholdBaseCreate).nullish(),
  "productionData": MonitoringInputDataBaseCreate.nullish(),
  "referenceData": MonitoringInputDataBaseCreate.nullish(),
});

const FeatureAttributionMetricThresholdCreate: z.ZodType = z.object({
  "metric": z.string().nullish(),
  "threshold": MonitoringThresholdCreate.nullable().nullish(),
});

const FeatureAttributionDriftMonitoringSignalCreate: z.ZodType = z.object({
  "notificationTypes": z.array(z.string()).nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "signalType": z.literal("FeatureAttributionDrift"),
  "featureDataTypeOverride": z.record(z.string(), z.string().nullable())
    .nullable().nullish(),
  "featureImportanceSettings": FeatureImportanceSettingsCreate.nullish(),
  "metricThreshold": FeatureAttributionMetricThresholdCreate.nullish(),
  "productionData": z.array(MonitoringInputDataBaseCreate).nullish(),
  "referenceData": MonitoringInputDataBaseCreate.nullish(),
});

const CategoricalPredictionDriftMetricThresholdCreate: z.ZodType = z.object({
  "dataType": z.literal("Categorical"),
  "threshold": MonitoringThresholdCreate.nullable().nullish(),
  "metric": z.string().nullish(),
});

const NumericalPredictionDriftMetricThresholdCreate: z.ZodType = z.object({
  "dataType": z.literal("Numerical"),
  "threshold": MonitoringThresholdCreate.nullable().nullish(),
  "metric": z.string().nullish(),
});

const PredictionDriftMetricThresholdBaseCreate: z.ZodType = z.union([
  CategoricalPredictionDriftMetricThresholdCreate,
  NumericalPredictionDriftMetricThresholdCreate,
  z.object({
    "dataType": z.string().nullish(),
    "threshold": MonitoringThresholdCreate.nullable().nullish(),
  }),
]);

const PredictionDriftMonitoringSignalCreate: z.ZodType = z.object({
  "notificationTypes": z.array(z.string()).nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "signalType": z.literal("PredictionDrift"),
  "featureDataTypeOverride": z.record(z.string(), z.string().nullable())
    .nullable().nullish(),
  "metricThresholds": z.array(PredictionDriftMetricThresholdBaseCreate)
    .nullish(),
  "productionData": MonitoringInputDataBaseCreate.nullish(),
  "referenceData": MonitoringInputDataBaseCreate.nullish(),
});

const MonitoringSignalBaseCreate: z.ZodType = z.union([
  CustomMonitoringSignalCreate,
  DataDriftMonitoringSignalCreate,
  DataQualityMonitoringSignalCreate,
  FeatureAttributionDriftMonitoringSignalCreate,
  PredictionDriftMonitoringSignalCreate,
  z.object({
    "notificationTypes": z.array(z.string()).nullable().nullish(),
    "properties": z.record(z.string(), z.string().nullable().nullable())
      .nullable().nullish(),
    "signalType": z.string().nullish(),
  }),
]);

const MonitorDefinitionCreate: z.ZodType = z.object({
  "alertNotificationSettings": MonitorNotificationSettingsCreate.nullable()
    .nullish(),
  "computeConfiguration": MonitorComputeConfigurationBaseCreate.nullish(),
  "monitoringTarget": MonitoringTargetCreate.nullable().nullish(),
  "signals": z.record(
    z.string(),
    MonitoringSignalBaseCreate.nullable().nullable(),
  ).nullish(),
});

const CreateMonitorActionCreate: z.ZodType = z.object({
  "actionType": z.literal("CreateMonitor"),
  "monitorDefinition": MonitorDefinitionCreate.nullish(),
});

const EndpointScheduleActionCreate: z.ZodType = z.object({
  "actionType": z.literal("InvokeBatchEndpoint"),
  "endpointInvocationDefinition": z.record(z.string(), z.unknown().nullable())
    .nullish(),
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

const MLTableJobInputCreate2: z.ZodType = z.object({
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
  "trainingData": MLTableJobInputCreate2.nullish(),
  "cvSplitColumnNames": z.array(z.string()).nullable().nullish(),
  "featurizationSettings": TableVerticalFeaturizationSettingsCreate.nullable()
    .nullish(),
  "limitSettings": TableVerticalLimitSettingsCreate.nullable().nullish(),
  "nCrossValidations": NCrossValidationsCreate.nullable().nullish(),
  "testData": MLTableJobInputCreate2.nullable().nullish(),
  "testDataSize": z.number().nullable().nullish(),
  "validationData": MLTableJobInputCreate2.nullable().nullish(),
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
  "trainingData": MLTableJobInputCreate2.nullish(),
  "cvSplitColumnNames": z.array(z.string()).nullable().nullish(),
  "featurizationSettings": TableVerticalFeaturizationSettingsCreate.nullable()
    .nullish(),
  "limitSettings": TableVerticalLimitSettingsCreate.nullable().nullish(),
  "nCrossValidations": NCrossValidationsCreate.nullable().nullish(),
  "testData": MLTableJobInputCreate2.nullable().nullish(),
  "testDataSize": z.number().nullable().nullish(),
  "validationData": MLTableJobInputCreate2.nullable().nullish(),
  "validationDataSize": z.number().nullable().nullish(),
  "weightColumnName": z.string().nullable().nullish(),
  "forecastingSettings": ForecastingSettingsCreate.nullable().nullish(),
  "primaryMetric": z.string().nullish(),
  "trainingSettings": ForecastingTrainingSettingsCreate.nullable().nullish(),
});

const MLFlowModelJobInputCreate2: z.ZodType = z.object({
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
  "checkpointModel": MLFlowModelJobInputCreate2.nullable().nullish(),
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
  "trainingData": MLTableJobInputCreate2.nullish(),
  "modelSettings": ImageModelSettingsClassificationCreate.nullable().nullish(),
  "searchSpace": z.array(ImageModelDistributionSettingsClassificationCreate)
    .nullable().nullish(),
  "limitSettings": ImageLimitSettingsCreate.nullish(),
  "sweepSettings": ImageSweepSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate2.nullable().nullish(),
  "validationDataSize": z.number().nullable().nullish(),
  "primaryMetric": z.string().nullish(),
});

const ImageClassificationMultilabelCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("ImageClassificationMultilabel"),
  "trainingData": MLTableJobInputCreate2.nullish(),
  "modelSettings": ImageModelSettingsClassificationCreate.nullable().nullish(),
  "searchSpace": z.array(ImageModelDistributionSettingsClassificationCreate)
    .nullable().nullish(),
  "limitSettings": ImageLimitSettingsCreate.nullish(),
  "sweepSettings": ImageSweepSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate2.nullable().nullish(),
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
  "checkpointModel": MLFlowModelJobInputCreate2.nullable().nullish(),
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
  "trainingData": MLTableJobInputCreate2.nullish(),
  "modelSettings": ImageModelSettingsObjectDetectionCreate.nullable().nullish(),
  "searchSpace": z.array(ImageModelDistributionSettingsObjectDetectionCreate)
    .nullable().nullish(),
  "limitSettings": ImageLimitSettingsCreate.nullish(),
  "sweepSettings": ImageSweepSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate2.nullable().nullish(),
  "validationDataSize": z.number().nullable().nullish(),
  "primaryMetric": z.string().nullish(),
});

const ImageObjectDetectionCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("ImageObjectDetection"),
  "trainingData": MLTableJobInputCreate2.nullish(),
  "modelSettings": ImageModelSettingsObjectDetectionCreate.nullable().nullish(),
  "searchSpace": z.array(ImageModelDistributionSettingsObjectDetectionCreate)
    .nullable().nullish(),
  "limitSettings": ImageLimitSettingsCreate.nullish(),
  "sweepSettings": ImageSweepSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate2.nullable().nullish(),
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
  "trainingData": MLTableJobInputCreate2.nullish(),
  "cvSplitColumnNames": z.array(z.string()).nullable().nullish(),
  "featurizationSettings": TableVerticalFeaturizationSettingsCreate.nullable()
    .nullish(),
  "limitSettings": TableVerticalLimitSettingsCreate.nullable().nullish(),
  "nCrossValidations": NCrossValidationsCreate.nullable().nullish(),
  "testData": MLTableJobInputCreate2.nullable().nullish(),
  "testDataSize": z.number().nullable().nullish(),
  "validationData": MLTableJobInputCreate2.nullable().nullish(),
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
  "trainingData": MLTableJobInputCreate2.nullish(),
  "featurizationSettings": NlpVerticalFeaturizationSettingsCreate.nullable()
    .nullish(),
  "limitSettings": NlpVerticalLimitSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate2.nullable().nullish(),
  "primaryMetric": z.string().nullish(),
});

const TextClassificationMultilabelCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("TextClassificationMultilabel"),
  "trainingData": MLTableJobInputCreate2.nullish(),
  "featurizationSettings": NlpVerticalFeaturizationSettingsCreate.nullable()
    .nullish(),
  "limitSettings": NlpVerticalLimitSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate2.nullable().nullish(),
});

const TextNerCreate: z.ZodType = z.object({
  "logVerbosity": z.string().nullish(),
  "targetColumnName": z.string().nullable().nullish(),
  "taskType": z.literal("TextNER"),
  "trainingData": MLTableJobInputCreate2.nullish(),
  "featurizationSettings": NlpVerticalFeaturizationSettingsCreate.nullable()
    .nullish(),
  "limitSettings": NlpVerticalLimitSettingsCreate.nullable().nullish(),
  "validationData": MLTableJobInputCreate2.nullable().nullish(),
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
    "trainingData": MLTableJobInputCreate2.nullish(),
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

const JobScheduleActionCreate: z.ZodType = z.object({
  "actionType": z.literal("CreateJob"),
  "jobDefinition": JobBasePropertiesCreate.nullish(),
});

const ScheduleActionBaseCreate: z.ZodType = z.union([
  CreateMonitorActionCreate,
  EndpointScheduleActionCreate,
  JobScheduleActionCreate,
  z.object({
    "actionType": z.string().nullish(),
  }),
]);

const RecurrenceScheduleCreate: z.ZodType = z.object({
  "hours": z.array(z.number().int()).nullish(),
  "minutes": z.array(z.number().int()).nullish(),
  "monthDays": z.array(z.number().int()).nullable().nullish(),
  "weekDays": z.array(z.string()).nullable().nullish(),
});

const RecurrenceTriggerCreate: z.ZodType = z.object({
  "endTime": z.string().nullable().nullish(),
  "startTime": z.string().nullable().nullish(),
  "timeZone": z.string().nullish(),
  "triggerType": z.literal("Recurrence"),
  "frequency": z.string().nullish(),
  "interval": z.number().int().nullish(),
  "schedule": RecurrenceScheduleCreate.nullable().nullish(),
});

const CronTriggerCreate: z.ZodType = z.object({
  "endTime": z.string().nullable().nullish(),
  "startTime": z.string().nullable().nullish(),
  "timeZone": z.string().nullish(),
  "triggerType": z.literal("Cron"),
  "expression": z.string().nullish(),
});

const TriggerBaseCreate: z.ZodType = z.union([
  RecurrenceTriggerCreate,
  CronTriggerCreate,
  z.object({
    "endTime": z.string().nullable().nullish(),
    "startTime": z.string().nullable().nullish(),
    "timeZone": z.string().nullish(),
    "triggerType": z.string().nullish(),
  }),
]);

const SchedulePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "action": ScheduleActionBaseCreate.nullish(),
  "displayName": z.string().nullable().nullish(),
  "isEnabled": z.boolean().nullish(),
  "trigger": TriggerBaseCreate.nullish(),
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

const ScheduleActionBase = z.looseObject({
  "actionType": z.string().describe(
    "[Required] Specifies the action type of the schedule",
  ).nullish(),
});

const TriggerBase = z.looseObject({
  "endTime": z.string().nullable().describe(
    'Specifies end time of schedule in ISO 8601, but without a UTC offset. Refer https://en.wikipedia.org/wiki/ISO_8601.\nRecommented format would be "2022-06-01T00:00:01"\nIf not present, the schedule will run indefinitely',
  ).nullish(),
  "startTime": z.string().nullable().describe(
    "Specifies start time of schedule in ISO 8601 format, but without a UTC offset.",
  ).nullish(),
  "timeZone": z.string().describe(
    "Specifies time zone in which the schedule runs.\nTimeZone should follow Windows time zone format. Refer: https://docs.microsoft.com/en-us/windows-hardware/manufacture/desktop/default-time-zones?view=windows-11",
  ).nullish(),
  "triggerType": z.string().describe("[Required]").nullish(),
});

const ScheduleProperties = z.looseObject({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("The asset property dictionary.").nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Tag dictionary. Tags can be added, removed, and updated.")
    .nullish(),
  "action": ScheduleActionBase.describe(
    "[Required] Specifies the action of the schedule",
  ).nullish(),
  "displayName": z.string().nullable().describe("Display name of schedule.")
    .nullish(),
  "isEnabled": z.boolean().describe("Is the schedule enabled?").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state for the schedule.",
  ).nullish(),
  "trigger": TriggerBase.describe("[Required] Specifies the trigger details")
    .nullish(),
});

const Schedule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Schedule name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScheduleProperties.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SchedulePropertiesCreate.nullish(),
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
    "Name of the workspace-schedule (path parameter name).",
  ).optional(),
  "properties": SchedulePropertiesInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/schedules. Registered at `@swamp/azure/machinelearningservices/workspace-schedule`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-schedule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: trigger",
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
        "Microsoft.MachineLearningServices/workspaces/schedules as last read from Azure",
      schema: Schedule,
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
      description: "A workspace-schedule found by list, named from its ARM ID",
      schema: Schedule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-schedule, or converge it to the definition (PUT is idempotent).",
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
      description: "Get schedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-schedule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete schedule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-schedule resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "listViewType": z.string().describe(
          "Status filter for schedule. Known values: EnabledOnly, DisabledOnly, All.",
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
    "trigger": {
      description: "Trigger run.",
      arguments: z.object({
        "scheduleTime": z.string().describe(
          "[Required] Specify the schedule time for trigger once",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["trigger"], "trigger", args, true),
    },
  },
};
