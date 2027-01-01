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

// Auto-generated extension model for @swamp/azure/advisor/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Advisor operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "advisorScoresList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/advisorScore",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2020-07-01-preview",
    ],
  },
  "assessmentTypesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/assessmentTypes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2024-11-18-preview",
      "2023-09-01-preview",
    ],
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/configurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
    ],
  },
  "createInSubscription": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/configurations/{configurationName}",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
    ],
    "pathArgs": {
      "configurationName": "configurationName",
    },
  },
  "generate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/generateRecommendations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
  },
  "getGenerateStatus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/generateRecommendations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
    "pathArgs": {
      "operationId": "operationId",
    },
  },
  "predict": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/predict",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01-preview",
    ],
  },
  "resourceRecommendationBasesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/recommendations",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
  },
  "resourceRecommendationBasesUpdate": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/recommendations/{recommendationId}",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
    ],
    "pathArgs": {
      "recommendationId": "recommendationId",
    },
  },
  "suppressionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/suppressions",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
  },
  "workloadsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/workloads",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2024-11-18-preview",
      "2023-09-01-preview",
    ],
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
    ],
    "pathArgs": {
      "resourceGroup": "resourceGroup",
    },
  },
  "createInResourceGroup": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations/{configurationName}",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
    ],
    "pathArgs": {
      "resourceGroup": "resourceGroup",
      "configurationName": "configurationName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "advisorScoresList": {
    "provider": "Microsoft.Advisor",
    "resourceType": "advisorScore",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2020-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "assessmentTypesList": {
    "provider": "Microsoft.Advisor",
    "resourceType": "assessmentTypes",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2024-11-18-preview",
      "2023-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.Advisor",
    "resourceType": "configurations",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
    ],
    "fieldVersions": [],
  },
  "createInSubscription": {
    "provider": "Microsoft.Advisor",
    "resourceType": "configurations",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
    ],
    "fieldVersions": [],
  },
  "generate": {
    "provider": "Microsoft.Advisor",
    "resourceType": "generateRecommendations",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
    "fieldVersions": [],
  },
  "getGenerateStatus": {
    "provider": "Microsoft.Advisor",
    "resourceType": "generateRecommendations",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
    "fieldVersions": [],
  },
  "predict": {
    "provider": "Microsoft.Advisor",
    "resourceType": "predict",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "resourceRecommendationBasesList": {
    "provider": "Microsoft.Advisor",
    "resourceType": "recommendations",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
    "fieldVersions": [],
  },
  "resourceRecommendationBasesUpdate": {
    "provider": "Microsoft.Advisor",
    "resourceType": "recommendations",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "suppressionsList": {
    "provider": "Microsoft.Advisor",
    "resourceType": "suppressions",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
    "fieldVersions": [],
  },
  "workloadsList": {
    "provider": "Microsoft.Advisor",
    "resourceType": "workloads",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2024-11-18-preview",
      "2023-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.Advisor",
    "resourceType": "configurations",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
    ],
    "fieldVersions": [],
  },
  "createInResourceGroup": {
    "provider": "Microsoft.Advisor",
    "resourceType": "configurations",
    "instancePath": "/providers/Microsoft.Advisor/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
    ],
    "fieldVersions": [],
  },
};

const DigestConfigInput = z.object({
  "name": z.string().describe(
    "Name of digest configuration. Value is case-insensitive and must be unique within a subscription.",
  ).nullish(),
  "actionGroupResourceId": z.string().describe(
    "Action group resource id used by digest.",
  ).nullish(),
  "frequency": z.number().int().describe(
    "Frequency that digest will be triggered, in days. Value must be between 7 and 30 days inclusive.",
  ).nullish(),
  "categories": z.array(z.string()).describe(
    "Categories to send digest for. If categories are not provided, then digest will be sent for all categories.",
  ).nullish(),
  "language": z.string().describe(
    "Language for digest content body. Value must be ISO 639-1 code for one of Azure portal supported languages. Otherwise, it will be converted into one. Default value is English (en).",
  ).nullish(),
  "state": z.string().describe(
    "State of digest configuration. Known values: Active, Disabled.",
  ).nullish(),
});

const ConfigDataPropertiesInput = z.object({
  "exclude": z.boolean().describe(
    "Exclude the resource from Advisor evaluations. Valid values: False (default) or True.",
  ).nullish(),
  "lowCpuThreshold": z.string().describe(
    "Minimum percentage threshold for Advisor low CPU utilization evaluation. Valid only for subscriptions. Valid values: 5 (default), 10, 15 or 20. Known values: 5, 10, 15, 20.",
  ).nullish(),
  "duration": z.string().describe(
    "Minimum duration for Advisor low CPU utilization evaluation. Valid only for subscriptions. Valid values: 7 (default), 14, 21, 30, 60 or 90. Known values: 7, 14, 21, 30, 60, 90.",
  ).nullish(),
  "digests": z.array(DigestConfigInput).describe(
    "Advisor digest configuration. Valid only for subscriptions",
  ).nullish(),
});

const PredictionRequestPropertiesInput = z.object({
  "predictionType": z.string().describe(
    "Type of the prediction. Known values: PredictiveRightsizing.",
  ).nullish(),
  "extendedProperties": z.unknown().describe(
    "Extended properties are arguments specific for each prediction type.",
  ).nullish(),
});

const RecommendationStatePropertiesPayloadInput = z.object({
  "recommendationStatus": z.string().describe(
    "The state of the recommendation. Known values: New, Postponed, Dismissed, Completed.",
  ).nullish(),
  "recommendationDismissReason": z.string().describe(
    "The reason the state of the Recommendation was changed. Known values: ExcessiveCostInvestmentRequired, TooComplexOrImpracticalToImplement, AnAlternativeSolutionIsAlreadyInPlace, IncompatibleWithTheCurrentConfiguration, ImplementationStepsAreUnclear, RiskIsAcceptable, Other.",
  ).nullish(),
  "postponedUntilDateTime": z.string().describe(
    "The time the Recommendation was postponed until.",
  ).nullish(),
});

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
});

/** Swamp extension model for Microsoft.Advisor operations. Registered at `@swamp/azure/advisor/provider`. */
export const model = {
  type: "@swamp/azure/advisor/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: createInSubscription, getGenerateStatus, resourceRecommendationBasesUpdate, createInResourceGroup",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "advisorScoresList": {
      description: "Gets the list of advisor scores.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["advisorScoresList"],
          OPS["advisorScoresList"],
          "advisorScoresList",
          args,
          false,
        ),
    },
    "assessmentTypesList": {
      description: "Get list of Azure Advisor assessment types.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["assessmentTypesList"],
          OPS["assessmentTypesList"],
          "assessmentTypesList",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description:
        "Retrieve Azure Advisor configurations and also retrieve configurations of contained resource groups.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySubscription"],
          OPS["listBySubscription"],
          "listBySubscription",
          args,
          false,
        ),
    },
    "createInSubscription": {
      description:
        "Create/Overwrite Azure Advisor configuration and also delete all configurations of contained resource groups.",
      arguments: z.object({
        "configurationName": z.string().describe(
          "Path parameter configurationName.",
        ),
        "properties": ConfigDataPropertiesInput.describe(
          "The Advisor configuration data structure.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createInSubscription"],
          OPS["createInSubscription"],
          "createInSubscription",
          args,
          false,
        ),
    },
    "generate": {
      description:
        "Initiates the recommendation generation or computation process for a subscription. This operation is asynchronous. The generated recommendations are stored in a cache in the Advisor service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["generate"],
          OPS["generate"],
          "generate",
          args,
          false,
        ),
    },
    "getGenerateStatus": {
      description:
        "Retrieves the status of the recommendation computation or generation process. Invoke this API after calling the generation recommendation. The URI of this API is returned in the Location field of the response header.",
      arguments: z.object({
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getGenerateStatus"],
          OPS["getGenerateStatus"],
          "getGenerateStatus",
          args,
          false,
        ),
    },
    "predict": {
      description: "Predicts a recommendation.",
      arguments: z.object({
        "properties": PredictionRequestPropertiesInput.describe(
          "Request properties for prediction recommendation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["predict"],
          OPS["predict"],
          "predict",
          args,
          false,
        ),
    },
    "resourceRecommendationBasesList": {
      description:
        "Obtains cached recommendations for a subscription. The recommendations are generated or computed by invoking generateRecommendations.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply to the recommendations.<br>Filter can be applied to properties ['ResourceId', 'ResourceGroup', 'RecommendationTypeGuid', '[Category](#category)', 'SubCategory', 'RetirementDate', '[RecommendationStatus](#recommendationStatus)'] with operators ['eq', 'and', 'or', 'lt', 'gt', 'le', 'ge']<br>.\n<br>The filter can also be applied to property ['trackingIds'], which uses the collection syntax `trackingIds/any(t: t eq '<trackingId>')`.<br>\n<br>**Note:** `Control` is a legacy filter property and will be deprecated in the future. Please use `SubCategory` for filtering recommendation subcategory.<br>\n<br>**Note:** `RecommendationStatus` filter is available from API Version 2026-02-01-preview and onwards.<br>\n<br>**Note:** Each `trackingIds/any(...)` predicate matches a single tracking ID; supplying multiple values inside one predicate is not supported. To match several tracking IDs, combine predicates with `or`. `trackingIds` can also be combined with the other supported filter properties using `and`.<br>\n<br>**Note:** A tracking ID is an Azure Service Health tracking ID, for example 'VN1S-1V8'. It is not a GUID and is not the same value as `RecommendationTypeGuid`. A single tracking ID can map to more than one recommendation type, so a result set filtered by `trackingIds` is not guaranteed to contain a single `RecommendationTypeGuid`. `trackingIds` is a filter-only property and is not returned on the recommendation resource; use the recommendation metadata API to resolve a tracking ID to the recommendation types that carry it.<br>\n<br>Valid options for SubCategory:<br>['BusinessContinuity', 'DisasterRecovery', 'HighAvailability', 'MonitoringAndAlerting', 'Other', 'Personalized', 'PrioritizedRecommendations', 'Scalability', 'ServiceUpgradeAndRetirement', 'Validation']<br>\n<br>Example:<br>- $filter=Category eq 'Cost' and ResourceGroup eq 'MyResourceGroup'<br>-$filter=SubCategory eq 'ServiceUpgradeAndRetirement' and RetirementDate ge '2024-01-01' and RetirementDate le '2028-01-01'. Filter can be applied on trackingIds as well.<br>- $filter=trackingIds/any(t: t eq 'VN1S-1V8')<br>- $filter=ResourceId eq '/subscriptions/{subscriptionId}/resourceGroups/MyResourceGroup/providers/Microsoft.Storage/storageAccounts/mystorage' and trackingIds/any(t: t eq 'VN1S-1V8')<br>- $filter=trackingIds/any(t: t eq 'VN1S-1V8') or trackingIds/any(t: t eq '6TH2-BV8')",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of recommendations per page if a paged version of this API is being used.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The page-continuation token to use with a paged version of this API.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resourceRecommendationBasesList"],
          OPS["resourceRecommendationBasesList"],
          "resourceRecommendationBasesList",
          args,
          false,
        ),
    },
    "resourceRecommendationBasesUpdate": {
      description: "Update the state of a Recommendation",
      arguments: z.object({
        "recommendationId": z.string().describe(
          "Path parameter recommendationId.",
        ),
        "properties": RecommendationStatePropertiesPayloadInput.describe(
          "The properties for recommendation patch payload.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resourceRecommendationBasesUpdate"],
          OPS["resourceRecommendationBasesUpdate"],
          "resourceRecommendationBasesUpdate",
          args,
          false,
        ),
    },
    "suppressionsList": {
      description:
        "Retrieves the list of snoozed or dismissed suppressions for a subscription. The snoozed or dismissed attribute of a recommendation is referred to as a suppression.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "The number of suppressions per page if a paged version of this API is being used.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The page-continuation token to use with a paged version of this API.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["suppressionsList"],
          OPS["suppressionsList"],
          "suppressionsList",
          args,
          false,
        ),
    },
    "workloadsList": {
      description: "Get list of Workloads.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["workloadsList"],
          OPS["workloadsList"],
          "workloadsList",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description: "Retrieve Azure Advisor configurations.",
      arguments: z.object({
        "resourceGroup": z.string().describe("Path parameter resourceGroup."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResourceGroup"],
          OPS["listByResourceGroup"],
          "listByResourceGroup",
          args,
          false,
        ),
    },
    "createInResourceGroup": {
      description: "Create/Overwrite Azure Advisor configuration.",
      arguments: z.object({
        "resourceGroup": z.string().describe("Path parameter resourceGroup."),
        "configurationName": z.string().describe(
          "Path parameter configurationName.",
        ),
        "properties": ConfigDataPropertiesInput.describe(
          "The Advisor configuration data structure.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createInResourceGroup"],
          OPS["createInResourceGroup"],
          "createInResourceGroup",
          args,
          false,
        ),
    },
  },
};
