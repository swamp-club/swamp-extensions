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

// Auto-generated extension model for @swamp/azure/monitor/account-healthmodel-signaldefinition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Monitor/accounts/healthmodels/signaldefinitions.
 *
 * A signal definition in a health model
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/healthmodels/{healthModelName}/signaldefinitions/{signalDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-03-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/healthmodels/{healthModelName}/signaldefinitions/{signalDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-03-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/healthmodels/{healthModelName}/signaldefinitions/{signalDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-05-03-preview",
    ],
  },
  "list:listByHealthModel": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/healthmodels/{healthModelName}/signaldefinitions",
    "lro": false,
    "query": [
      {
        "arg": "timestamp",
        "wire": "timestamp",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-03-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Monitor",
    "resourceType": "accounts/healthmodels/signaldefinitions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/healthmodels/{healthModelName}/signaldefinitions/{signalDefinitionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "azureMonitorWorkspaceName": "azureMonitorWorkspaceName",
      "healthModelName": "healthModelName",
      "signalDefinitionName": "name",
    },
    "knownApiVersions": [
      "2025-05-03-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DynamicDetectionRuleInput = z.object({
  "dynamicThresholdModel": z.string().describe(
    "ML model to use for dynamic thresholds Known values: AnomalyDetection.",
  ),
  "modelSensitivity": z.number().describe(
    "ML model sensitivity. Lowest value = high sensitivity. Supported step size = 0.5",
  ),
  "dynamicThresholdDirection": z.string().describe(
    "Threshold direction Known values: LowerThan, GreaterThan, GreaterOrLowerThan.",
  ),
  "trainingStartTime": z.string().describe("Start time of the training in UTC.")
    .nullish(),
});

const ThresholdRuleInput = z.object({
  "operator": z.string().describe(
    "Operator how to compare the signal value with the threshold Known values: LessThan, LessThanOrEqual, GreaterThan, GreaterThanOrEqual, Equal.",
  ),
  "threshold": z.string().describe("Threshold value"),
});

const EvaluationRuleInput = z.object({
  "dynamicDetectionRule": DynamicDetectionRuleInput.describe(
    "Configure to use ML-based dynamic thresholds. When used, degradedRule and unhealthyRule must not be set.",
  ).nullish(),
  "degradedRule": ThresholdRuleInput.describe(
    "Degraded rule with static threshold. When used, dynamicDetectionRule must not be set.",
  ).nullish(),
  "unhealthyRule": ThresholdRuleInput.describe(
    "Unhealthy rule with static threshold. When used, dynamicDetectionRule must not be set.",
  ).nullish(),
});

const SignalDefinitionPropertiesInput = z.looseObject({
  "displayName": z.string().describe("Display name").nullish(),
  "signalKind": z.string().describe(
    "Kind of the signal definition Known values: AzureResourceMetric, LogAnalyticsQuery, PrometheusMetricsQuery.",
  ),
  "refreshInterval": z.string().describe(
    "Interval in which the signal is being evaluated. Defaults to PT1M (1 minute). Known values: PT1M, PT5M, PT10M, PT30M, PT1H, PT2H.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Optional set of labels (key-value pairs)",
  ).nullish(),
  "dataUnit": z.string().describe(
    "Unit of the signal result (e.g. Bytes, MilliSeconds, Percent, Count))",
  ).nullish(),
  "evaluationRules": EvaluationRuleInput.describe(
    "Evaluation rules for the signal definition",
  ),
});

const DynamicDetectionRuleCreate: z.ZodType = z.object({
  "dynamicThresholdModel": z.string().nullish(),
  "modelSensitivity": z.number().nullish(),
  "dynamicThresholdDirection": z.string().nullish(),
  "trainingStartTime": z.string().nullish(),
});

const ThresholdRuleCreate: z.ZodType = z.object({
  "operator": z.string().nullish(),
  "threshold": z.string().nullish(),
});

const EvaluationRuleCreate: z.ZodType = z.object({
  "dynamicDetectionRule": DynamicDetectionRuleCreate.nullish(),
  "degradedRule": ThresholdRuleCreate.nullish(),
  "unhealthyRule": ThresholdRuleCreate.nullish(),
});

const ResourceMetricSignalDefinitionPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "signalKind": z.literal("AzureResourceMetric"),
  "refreshInterval": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "dataUnit": z.string().nullish(),
  "evaluationRules": EvaluationRuleCreate.nullish(),
  "metricNamespace": z.string().nullish(),
  "metricName": z.string().nullish(),
  "timeGrain": z.string().nullish(),
  "aggregationType": z.string().nullish(),
  "dimension": z.string().nullish(),
  "dimensionFilter": z.string().nullish(),
});

const LogAnalyticsQuerySignalDefinitionPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "signalKind": z.literal("LogAnalyticsQuery"),
  "refreshInterval": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "dataUnit": z.string().nullish(),
  "evaluationRules": EvaluationRuleCreate.nullish(),
  "queryText": z.string().nullish(),
  "timeGrain": z.string().nullish(),
  "valueColumnName": z.string().nullish(),
});

const PrometheusMetricsSignalDefinitionPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "signalKind": z.literal("PrometheusMetricsQuery"),
  "refreshInterval": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "dataUnit": z.string().nullish(),
  "evaluationRules": EvaluationRuleCreate.nullish(),
  "queryText": z.string().nullish(),
  "timeGrain": z.string().nullish(),
});

const SignalDefinitionPropertiesCreate: z.ZodType = z.union([
  ResourceMetricSignalDefinitionPropertiesCreate,
  LogAnalyticsQuerySignalDefinitionPropertiesCreate,
  PrometheusMetricsSignalDefinitionPropertiesCreate,
  z.object({
    "displayName": z.string().nullish(),
    "signalKind": z.string().nullish(),
    "refreshInterval": z.string().nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "dataUnit": z.string().nullish(),
    "evaluationRules": EvaluationRuleCreate.nullish(),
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

const DynamicDetectionRule = z.looseObject({
  "dynamicThresholdModel": z.string().describe(
    "ML model to use for dynamic thresholds",
  ).nullish(),
  "modelSensitivity": z.number().describe(
    "ML model sensitivity. Lowest value = high sensitivity. Supported step size = 0.5",
  ).nullish(),
  "dynamicThresholdDirection": z.string().describe("Threshold direction")
    .nullish(),
  "trainingStartTime": z.string().describe("Start time of the training in UTC.")
    .nullish(),
});

const ThresholdRule = z.looseObject({
  "operator": z.string().describe(
    "Operator how to compare the signal value with the threshold",
  ).nullish(),
  "threshold": z.string().describe("Threshold value").nullish(),
});

const EvaluationRule = z.looseObject({
  "dynamicDetectionRule": DynamicDetectionRule.describe(
    "Configure to use ML-based dynamic thresholds. When used, degradedRule and unhealthyRule must not be set.",
  ).nullish(),
  "degradedRule": ThresholdRule.describe(
    "Degraded rule with static threshold. When used, dynamicDetectionRule must not be set.",
  ).nullish(),
  "unhealthyRule": ThresholdRule.describe(
    "Unhealthy rule with static threshold. When used, dynamicDetectionRule must not be set.",
  ).nullish(),
});

const SignalDefinitionProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Deleting"),
  ]).describe("The status of the last operation.").nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "signalKind": z.string().describe("Kind of the signal definition").nullish(),
  "refreshInterval": z.string().describe(
    "Interval in which the signal is being evaluated. Defaults to PT1M (1 minute).",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Optional set of labels (key-value pairs)",
  ).nullish(),
  "dataUnit": z.string().describe(
    "Unit of the signal result (e.g. Bytes, MilliSeconds, Percent, Count))",
  ).nullish(),
  "evaluationRules": EvaluationRule.describe(
    "Evaluation rules for the signal definition",
  ).nullish(),
  "deletionDate": z.string().describe(
    "Date when the signal definition was (soft-)deleted",
  ).nullish(),
});

const SignalDefinition = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the signal definition. Must be unique within a health model.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SignalDefinitionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SignalDefinitionPropertiesCreate.nullish(),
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
  "azureMonitorWorkspaceName": z.string().describe(
    "Path parameter azureMonitorWorkspaceName.",
  ).optional(),
  "healthModelName": z.string().describe("Path parameter healthModelName.")
    .optional(),
  "name": z.string().describe(
    "Name of the account-healthmodel-signaldefinition (path parameter signalDefinitionName).",
  ).optional(),
  "properties": SignalDefinitionPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Monitor/accounts/healthmodels/signaldefinitions. Registered at `@swamp/azure/monitor/account-healthmodel-signaldefinition`. */
export const model = {
  type: "@swamp/azure/monitor/account-healthmodel-signaldefinition",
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
        "Microsoft.Monitor/accounts/healthmodels/signaldefinitions as last read from Azure",
      schema: SignalDefinition,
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
        "A account-healthmodel-signaldefinition found by list, named from its ARM ID",
      schema: SignalDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-healthmodel-signaldefinition, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a SignalDefinition",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-healthmodel-signaldefinition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a SignalDefinition",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-healthmodel-signaldefinition resources; each is stored as an item named from its ARM ID. Operations: listByHealthModel.",
      arguments: z.object({
        listOperation: z.enum(["listByHealthModel"]).default(
          "listByHealthModel",
        )
          .describe("Which list operation to call"),
        "timestamp": z.string().describe(
          "Timestamp to use for the operation. When specified, the version of the resource at this point in time is retrieved. If not specified, the latest version is used.",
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
  },
};
