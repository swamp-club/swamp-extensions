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

// Auto-generated extension model for @swamp/azure/aiinfraoptimization/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AIInfraOptimization operations with no resource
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
  "recommendVmSku": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AIInfraOptimization/locations/{location}/recommendVmSku",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "model",
        "wire": "model",
      },
      {
        "arg": "workload",
        "wire": "workload",
      },
      {
        "arg": "deployment",
        "wire": "deployment",
      },
      {
        "arg": "optimization",
        "wire": "optimization",
      },
      {
        "arg": "targetVmSizes",
        "wire": "targetVmSizes",
      },
      {
        "arg": "subscriptionOptions",
        "wire": "subscriptionOptions",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "recommendVmSku": {
    "provider": "Microsoft.AIInfraOptimization",
    "resourceType": "locations/recommendVmSku",
    "instancePath": "/providers/Microsoft.AIInfraOptimization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01-preview",
    ],
    "fieldVersions": [],
  },
};

const RecommendVmSkuModelInput = z.object({
  "huggingFaceModelId": z.string().describe(
    "The Hugging Face model identifier, for example `meta-llama/Llama-3.1-70B-Instruct`.",
  ).nullish(),
  "parameterCount": z.number().int().describe(
    "The logical total model parameter count, including all mixture-of-experts experts. May be supplied with or without a model identifier.",
  ).nullish(),
  "weightPrecision": z.string().describe(
    "The precision the model weights are served at. Matched case-insensitively. Known values: FP32, FP16, BF16, FP8, INT8, INT4, FP4.",
  ).nullish(),
  "numLayers": z.number().int().describe(
    "The model layer count, used for architecture-aware key-value cache sizing. Supply all architecture fields together with a parameter count.",
  ).nullish(),
  "numKeyValueHeads": z.number().int().describe(
    "The model key-value head count, used for architecture-aware key-value cache sizing. Supply all architecture fields together with a parameter count.",
  ).nullish(),
  "headDim": z.number().int().describe(
    "The attention head dimension, used for architecture-aware key-value cache sizing. Supply all architecture fields together with a parameter count.",
  ).nullish(),
  "maxContextLength": z.number().int().describe(
    "The maximum context length the model supports, in tokens. Used only as an upper bound for the sizing context length when Hugging Face metadata provides no usable maximum.",
  ).nullish(),
});

const RecommendVmSkuTokenBudgetInput = z.object({
  "promptTokens": z.number().int().describe(
    "The number of prompt, or input, tokens per inference request. Must be supplied together with `maxOutputTokens`, and the two must total from 1 through 2147483647 without exceeding the model's maximum context length.",
  ).nullish(),
  "maxOutputTokens": z.number().int().describe(
    "The maximum number of generated output tokens per inference request. Must be supplied together with `promptTokens`, and the two must total from 1 through 2147483647 without exceeding the model's maximum context length.",
  ).nullish(),
});

const RecommendVmSkuWorkloadInput = z.object({
  "maxConcurrentRequestsPerReplica": z.number().int().describe(
    "The maximum number of simultaneous inference requests handled by each deployment replica.",
  ).nullish(),
  "tokenBudget": RecommendVmSkuTokenBudgetInput.describe(
    "The prompt and output token budget used for key-value cache sizing.",
  ).nullish(),
});

const RecommendVmSkuDeploymentInput = z.object({
  "replicaCount": z.number().int().describe(
    "The number of deployment replicas used for cost, quota, and placement calculations.",
  ).nullish(),
  "procurementOption": z.string().describe(
    "The Azure virtual machine procurement option. Known values: OnDemand, Spot.",
  ).nullish(),
});

const RecommendVmSkuHourlyCostInput = z.object({
  "amount": z.number().describe(
    "The maximum cost per hour for the whole deployment. Must be greater than zero when supplied.",
  ).nullish(),
  "currencyCode": z.string().describe(
    "The ISO 4217 currency code the amount is expressed in. The recommendation service currently supports `USD`.",
  ).nullish(),
});

const RecommendVmSkuOptimizationInput = z.object({
  "rankingPreference": z.string().describe(
    "The preference used to rank the recommended options. Known values: Cost, Latency.",
  ).nullish(),
  "maxDeploymentCostPerHour": RecommendVmSkuHourlyCostInput.describe(
    "The deployment-wide hourly cost ceiling.",
  ).nullish(),
});

const RecommendVmSkuSubscriptionOptionsInput = z.object({
  "includeQuota": z.boolean().describe(
    "Whether to evaluate subscription quota for candidate virtual machine sizes.",
  ).nullish(),
  "includePlacement": z.boolean().describe(
    "Whether to query placement scores for candidate virtual machine sizes with available quota.",
  ).nullish(),
  "includePricing": z.boolean().describe(
    "Whether to fetch subscription-scoped virtual machine pricing.",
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

/** Swamp extension model for Microsoft.AIInfraOptimization operations. Registered at `@swamp/azure/aiinfraoptimization/provider`. */
export const model = {
  type: "@swamp/azure/aiinfraoptimization/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "recommendVmSku": {
      description:
        "Recommends Azure virtual machine sizes for an AI workload in the specified subscription and azure location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "model": RecommendVmSkuModelInput.describe(
          "Model identity, sizing inputs, and optional maximum model context length.",
        ).nullish(),
        "workload": RecommendVmSkuWorkloadInput.describe(
          "Inference request concurrency and token shape assumptions.",
        ).nullish(),
        "deployment": RecommendVmSkuDeploymentInput.describe(
          "Deployment scale and Azure virtual machine procurement option.",
        ).nullish(),
        "optimization": RecommendVmSkuOptimizationInput.describe(
          "Ranking preference and optional deployment-wide hourly cost limit.",
        ).nullish(),
        "targetVmSizes": z.array(z.string()).describe(
          "The Azure virtual machine candidate set. When supplied, only these virtual machine sizes are ranked. Entries must be non-blank and unique, compared case-insensitively.",
        ).nullish(),
        "subscriptionOptions": RecommendVmSkuSubscriptionOptionsInput.describe(
          "The subscription-scoped lookups to include in the recommendation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["recommendVmSku"],
          OPS["recommendVmSku"],
          "recommendVmSku",
          args,
          false,
        ),
    },
  },
};
