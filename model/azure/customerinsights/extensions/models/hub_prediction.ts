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

// Auto-generated extension model for @swamp/azure/customerinsights/hub-prediction
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CustomerInsights/hubs/predictions.
 *
 * Gets a Prediction in the hub.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/predictions/{predictionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/predictions/{predictionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/predictions/{predictionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-04-26",
    ],
  },
  "list:listByHub": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/predictions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
    ],
  },
  "getModelStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/predictions/{predictionName}/getModelStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
    ],
  },
  "getTrainingResults": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/predictions/{predictionName}/getTrainingResults",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
    ],
  },
  "modelStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/predictions/{predictionName}/modelStatus",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "status",
        "wire": "status",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-04-26",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CustomerInsights",
    "resourceType": "hubs/predictions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/predictions/{predictionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hubName": "hubName",
      "predictionName": "name",
    },
    "knownApiVersions": [
      "2017-04-26",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PredictionInput = z.object({
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Description of the prediction.",
  ).nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Display name of the prediction.",
  ).nullish(),
  "involvedInteractionTypes": z.array(z.string()).describe(
    "Interaction types involved in the prediction.",
  ).nullish(),
  "involvedKpiTypes": z.array(z.string()).describe(
    "KPI types involved in the prediction.",
  ).nullish(),
  "involvedRelationships": z.array(z.string()).describe(
    "Relationships involved in the prediction.",
  ).nullish(),
  "negativeOutcomeExpression": z.string().describe(
    "Negative outcome expression.",
  ),
  "positiveOutcomeExpression": z.string().describe(
    "Positive outcome expression.",
  ),
  "primaryProfileType": z.string().describe("Primary profile type."),
  "predictionName": z.string().describe("Name of the prediction.").nullish(),
  "scopeExpression": z.string().describe("Scope expression."),
  "autoAnalyze": z.boolean().describe("Whether do auto analyze."),
  "mappings": z.object({
    "score": z.string().describe("The score of the link mapping."),
    "grade": z.string().describe("The grade of the link mapping."),
    "reason": z.string().describe("The reason of the link mapping."),
  }).describe("Definition of the link mapping of prediction."),
  "scoreLabel": z.string().describe("Score label."),
  "grades": z.array(z.object({
    "gradeName": z.string().describe("Name of the grade.").nullish(),
    "minScoreThreshold": z.number().int().describe("Minimum score threshold.")
      .nullish(),
    "maxScoreThreshold": z.number().int().describe("Maximum score threshold.")
      .nullish(),
  })).describe("The prediction grades.").nullish(),
});

const PredictionCreate: z.ZodType = z.object({
  "description": z.record(z.string(), z.string().nullable()).nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).nullish(),
  "involvedInteractionTypes": z.array(z.string()).nullish(),
  "involvedKpiTypes": z.array(z.string()).nullish(),
  "involvedRelationships": z.array(z.string()).nullish(),
  "negativeOutcomeExpression": z.string().nullish(),
  "positiveOutcomeExpression": z.string().nullish(),
  "primaryProfileType": z.string().nullish(),
  "predictionName": z.string().nullish(),
  "scopeExpression": z.string().nullish(),
  "autoAnalyze": z.boolean().nullish(),
  "mappings": z.object({
    "score": z.string().nullish(),
    "grade": z.string().nullish(),
    "reason": z.string().nullish(),
  }).nullish(),
  "scoreLabel": z.string().nullish(),
  "grades": z.array(z.object({
    "gradeName": z.string().nullish(),
    "minScoreThreshold": z.number().int().nullish(),
    "maxScoreThreshold": z.number().int().nullish(),
  })).nullish(),
});

const Prediction = z.looseObject({
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Description of the prediction.",
  ).nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Display name of the prediction.",
  ).nullish(),
  "involvedInteractionTypes": z.array(z.string()).describe(
    "Interaction types involved in the prediction.",
  ).nullish(),
  "involvedKpiTypes": z.array(z.string()).describe(
    "KPI types involved in the prediction.",
  ).nullish(),
  "involvedRelationships": z.array(z.string()).describe(
    "Relationships involved in the prediction.",
  ).nullish(),
  "negativeOutcomeExpression": z.string().describe(
    "Negative outcome expression.",
  ).nullish(),
  "positiveOutcomeExpression": z.string().describe(
    "Positive outcome expression.",
  ).nullish(),
  "primaryProfileType": z.string().describe("Primary profile type.").nullish(),
  "provisioningState": z.string().describe("Provisioning state.").nullish(),
  "predictionName": z.string().describe("Name of the prediction.").nullish(),
  "scopeExpression": z.string().describe("Scope expression.").nullish(),
  "tenantId": z.string().describe("The hub name.").nullish(),
  "autoAnalyze": z.boolean().describe("Whether do auto analyze.").nullish(),
  "mappings": z.looseObject({
    "score": z.string().describe("The score of the link mapping.").nullish(),
    "grade": z.string().describe("The grade of the link mapping.").nullish(),
    "reason": z.string().describe("The reason of the link mapping.").nullish(),
  }).describe("Definition of the link mapping of prediction.").nullish(),
  "scoreLabel": z.string().describe("Score label.").nullish(),
  "grades": z.array(z.looseObject({
    "gradeName": z.string().describe("Name of the grade.").nullish(),
    "minScoreThreshold": z.number().int().describe("Minimum score threshold.")
      .nullish(),
    "maxScoreThreshold": z.number().int().describe("Maximum score threshold.")
      .nullish(),
  })).describe("The prediction grades.").nullish(),
  "systemGeneratedEntities": z.looseObject({
    "generatedInteractionTypes": z.array(z.string()).describe(
      "Generated interaction types.",
    ).nullish(),
    "generatedLinks": z.array(z.string()).describe("Generated links.")
      .nullish(),
    "generatedKpis": z.record(z.string(), z.string().nullable()).describe(
      "Generated KPIs.",
    ).nullish(),
  }).describe("System generated entities.").nullish(),
});

const PredictionResourceFormat = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": Prediction.describe("The prediction definition.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PredictionCreate.nullish(),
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
  "hubName": z.string().describe("Path parameter hubName.").optional(),
  "name": z.string().describe(
    "Name of the hub-prediction (path parameter predictionName).",
  ).optional(),
  "properties": PredictionInput.describe("The prediction definition.")
    .nullish(),
});

/** Swamp extension model for Microsoft.CustomerInsights/hubs/predictions. Registered at `@swamp/azure/customerinsights/hub-prediction`. */
export const model = {
  type: "@swamp/azure/customerinsights/hub-prediction",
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
        "Microsoft.CustomerInsights/hubs/predictions as last read from Azure",
      schema: PredictionResourceFormat,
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
      description: "A hub-prediction found by list, named from its ARM ID",
      schema: PredictionResourceFormat,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hub-prediction, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Prediction in the hub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hub-prediction is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a Prediction in the hub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hub-prediction resources; each is stored as an item named from its ARM ID. Operations: listByHub.",
      arguments: z.object({
        listOperation: z.enum(["listByHub"]).default("listByHub")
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
    "getModelStatus": {
      description: "Gets model status of the prediction.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getModelStatus"],
          "getModelStatus",
          args,
          false,
        ),
    },
    "getTrainingResults": {
      description: "Gets training results.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getTrainingResults"],
          "getTrainingResults",
          args,
          false,
        ),
    },
    "modelStatus": {
      description: "Creates or updates the model status of prediction.",
      arguments: z.object({
        "status": z.string().describe(
          "Prediction model life cycle.  When prediction is in PendingModelConfirmation status, it is allowed to update the status to PendingFeaturing or Active through API. Known values: New, Provisioning, ProvisioningFailed, PendingDiscovering, Discovering, PendingFeaturing, Featuring, FeaturingFailed, PendingTraining, Training, TrainingFailed, Evaluating, EvaluatingFailed, PendingModelConfirmation, Active, Deleted, HumanIntervention, Failed.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["modelStatus"],
          "modelStatus",
          args,
          true,
        ),
    },
  },
};
