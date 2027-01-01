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

// Auto-generated extension model for @swamp/azure/cognitiveservices/account-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CognitiveServices/accounts/deployments.
 *
 * Cognitive Services account deployment.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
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
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/deployments/{deploymentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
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
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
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
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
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
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/deployments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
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
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
    ],
  },
  "listSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/deployments/{deploymentName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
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
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
    ],
  },
  "pause": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/deployments/{deploymentName}/pause",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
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
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/deployments/{deploymentName}/resume",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CognitiveServices",
    "resourceType": "accounts/deployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/deployments/{deploymentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "deploymentName": "name",
    },
    "knownApiVersions": [
      "2026-11-15-preview",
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
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
      "2023-05-01",
      "2022-12-01",
      "2022-10-01",
      "2022-03-01",
      "2021-10-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties.model.publisher",
        "2024-10-01",
        null,
      ],
      [
        "properties.model.source",
        "2023-05-01",
        null,
      ],
      [
        "properties.model.sourceAccount",
        "2024-10-01",
        null,
      ],
      [
        "properties.contextCacheContainerId",
        "2026-09-01",
        null,
      ],
      [
        "properties.speculativeDecoding",
        "2026-07-01",
        null,
      ],
      [
        "properties.speculativeDecoding.draftModel",
        "2025-12-01",
        null,
      ],
      [
        "properties.speculativeDecoding.draftModel.publisher",
        "2025-12-01",
        null,
      ],
      [
        "properties.speculativeDecoding.draftModel.format",
        "2025-12-01",
        null,
      ],
      [
        "properties.speculativeDecoding.draftModel.name",
        "2025-12-01",
        null,
      ],
      [
        "properties.speculativeDecoding.draftModel.version",
        "2025-12-01",
        null,
      ],
      [
        "properties.speculativeDecoding.draftModel.source",
        "2025-12-01",
        null,
      ],
      [
        "properties.speculativeDecoding.draftModel.sourceAccount",
        "2025-12-01",
        null,
      ],
      [
        "properties.speculativeDecoding.draftTokenCount",
        "2025-12-01",
        null,
      ],
      [
        "properties.raiPolicyName",
        "2022-10-01",
        null,
      ],
      [
        "properties.versionUpgradeOption",
        "2023-05-01",
        null,
      ],
      [
        "properties.currentCapacity",
        "2024-10-01",
        null,
      ],
      [
        "properties.capacitySettings",
        "2024-10-01",
        null,
      ],
      [
        "properties.capacitySettings.designatedCapacity",
        "2024-10-01",
        null,
      ],
      [
        "properties.capacitySettings.priority",
        "2024-10-01",
        null,
      ],
      [
        "properties.parentDeploymentName",
        "2024-10-01",
        null,
      ],
      [
        "properties.spilloverDeploymentName",
        "2025-06-01",
        null,
      ],
      [
        "properties.serviceTier",
        "2025-12-01",
        null,
      ],
      [
        "properties.deploymentState",
        "2025-12-01",
        null,
      ],
      [
        "properties.routing",
        "2025-12-01",
        null,
      ],
      [
        "properties.routing.mode",
        "2025-12-01",
        null,
      ],
      [
        "properties.routing.models",
        "2025-12-01",
        null,
      ],
      [
        "properties.routing.models[].publisher",
        "2025-12-01",
        null,
      ],
      [
        "properties.routing.models[].format",
        "2025-12-01",
        null,
      ],
      [
        "properties.routing.models[].name",
        "2025-12-01",
        null,
      ],
      [
        "properties.routing.models[].version",
        "2025-12-01",
        null,
      ],
      [
        "properties.routing.models[].source",
        "2025-12-01",
        null,
      ],
      [
        "properties.routing.models[].sourceAccount",
        "2025-12-01",
        null,
      ],
      [
        "sku",
        "2023-05-01",
        null,
      ],
      [
        "sku.name",
        "2023-05-01",
        null,
      ],
      [
        "sku.tier",
        "2023-05-01",
        null,
      ],
      [
        "sku.size",
        "2023-05-01",
        null,
      ],
      [
        "sku.family",
        "2023-05-01",
        null,
      ],
      [
        "sku.capacity",
        "2023-05-01",
        null,
      ],
      [
        "tags",
        "2024-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DeploymentModelInput = z.object({
  "publisher": z.string().describe("Deployment model publisher.").nullish(),
  "format": z.string().describe("Deployment model format.").nullish(),
  "name": z.string().describe("Deployment model name.").nullish(),
  "version": z.string().describe(
    "Optional. Deployment model version. If version is not specified, a default version will be assigned. The default version is different for different models and might change when there is new version available for a model. Default version for a model could be found from list models API.",
  ).nullish(),
  "source": z.string().describe(
    "Optional. Deployment model source ARM resource ID.",
  ).nullish(),
  "sourceAccount": z.string().describe(
    "Optional. Source of the model, another Microsoft.CognitiveServices accounts ARM resource ID.",
  ).nullish(),
});

const DeploymentSpeculativeDecodingInput = z.object({
  "draftModel": DeploymentModelInput.describe(
    "Draft model used to generate speculative decoding tokens.",
  ),
  "draftTokenCount": z.number().int().describe(
    "The number of draft tokens attempted per speculation step.",
  ).nullish(),
});

const DeploymentScaleSettingsInput = z.object({
  "scaleType": z.string().describe(
    "Deployment scale type. Known values: Standard, Manual.",
  ).nullish(),
  "capacity": z.number().int().describe("Deployment capacity.").nullish(),
});

const DeploymentCapacitySettingsInput = z.object({
  "designatedCapacity": z.number().int().describe("The designated capacity.")
    .nullish(),
  "priority": z.number().int().describe(
    "The priority of this capacity setting.",
  ).nullish(),
});

const DeploymentRoutingInput = z.object({
  "mode": z.string().describe(
    "The model-router routing mode that determines how requests are distributed across models. Known values: cost, balanced, quality.",
  ).nullish(),
  "models": z.array(DeploymentModelInput).describe(
    "Optional. The list of model-router supported models that the model router can use to route requests across. If not specified, the model router will route to all available models specified in the model-router version.",
  ).nullish(),
});

const DeploymentPropertiesInput = z.object({
  "model": DeploymentModelInput.describe(
    "Properties of Cognitive Services account deployment model.",
  ).nullish(),
  "contextCacheContainerId": z.string().describe(
    "The resource ID of the context cache container associated with this deployment.",
  ).nullish(),
  "speculativeDecoding": DeploymentSpeculativeDecodingInput.describe(
    "Speculative decoding settings for the deployment. This configuration applies to Fireworks model formats.",
  ).nullish(),
  "scaleSettings": DeploymentScaleSettingsInput.describe(
    "Properties of Cognitive Services account deployment model. (Deprecated, please use Deployment.sku instead.)",
  ).nullish(),
  "raiPolicyName": z.string().describe("The name of RAI policy.").nullish(),
  "versionUpgradeOption": z.string().describe(
    "Deployment model version upgrade option. Known values: OnceNewDefaultVersionAvailable, OnceCurrentVersionExpired, NoAutoUpgrade.",
  ).nullish(),
  "currentCapacity": z.number().int().describe("The current capacity.")
    .nullish(),
  "capacitySettings": DeploymentCapacitySettingsInput.describe(
    "Internal use only.",
  ).nullish(),
  "parentDeploymentName": z.string().describe("The name of parent deployment.")
    .nullish(),
  "spilloverDeploymentName": z.string().describe(
    "Specifies the deployment name that should serve requests when the request would have otherwise been throttled due to reaching current deployment throughput limit.",
  ).nullish(),
  "serviceTier": z.string().nullable().describe(
    "The service tier for the deployment. Determines the pricing and performance level for request processing. Use 'Default' for standard pricing or 'Priority' for higher-priority processing with premium pricing. Note: Pause operations are only supported on Standard, DataZoneStandard, and GlobalStandard SKUs.",
  ).nullish(),
  "deploymentState": z.string().nullable().describe(
    "The state of the deployment. Controls whether the deployment is accepting inference requests. Use 'Running' for active deployments that process requests, or 'Paused' to temporarily stop inference while preserving the deployment configuration.",
  ).nullish(),
  "routing": DeploymentRoutingInput.describe(
    "Routing configuration for the model-router deployment. This property is only applicable when the deployed model is 'model-router' version 2025-11-18 or later. Allows you to select the models subset for routing and the routing mode (balanced, quality, cost) for routing across all supported models or the model subset.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT. Known values: Free, Basic, Standard, Premium, Enterprise.",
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

const DeploymentModelCreate: z.ZodType = z.object({
  "publisher": z.string().nullish(),
  "format": z.string().nullish(),
  "name": z.string().nullish(),
  "version": z.string().nullish(),
  "source": z.string().nullish(),
  "sourceAccount": z.string().nullish(),
});

const DeploymentSpeculativeDecodingCreate: z.ZodType = z.object({
  "draftModel": DeploymentModelCreate.nullish(),
  "draftTokenCount": z.number().int().nullish(),
});

const DeploymentScaleSettingsCreate: z.ZodType = z.object({
  "scaleType": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const DeploymentCapacitySettingsCreate: z.ZodType = z.object({
  "designatedCapacity": z.number().int().nullish(),
  "priority": z.number().int().nullish(),
});

const DeploymentRoutingCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "models": z.array(DeploymentModelCreate).nullish(),
});

const DeploymentPropertiesCreate: z.ZodType = z.object({
  "model": DeploymentModelCreate.nullish(),
  "contextCacheContainerId": z.string().nullish(),
  "speculativeDecoding": DeploymentSpeculativeDecodingCreate.nullish(),
  "scaleSettings": DeploymentScaleSettingsCreate.nullish(),
  "raiPolicyName": z.string().nullish(),
  "versionUpgradeOption": z.string().nullish(),
  "currentCapacity": z.number().int().nullish(),
  "capacitySettings": DeploymentCapacitySettingsCreate.nullish(),
  "parentDeploymentName": z.string().nullish(),
  "spilloverDeploymentName": z.string().nullish(),
  "serviceTier": z.string().nullable().nullish(),
  "deploymentState": z.string().nullable().nullish(),
  "routing": DeploymentRoutingCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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

const RequestMatchPattern = z.looseObject({
  "path": z.string().nullish(),
  "method": z.string().nullish(),
});

const ThrottlingRule = z.looseObject({
  "key": z.string().nullish(),
  "renewalPeriod": z.number().nullish(),
  "count": z.number().nullish(),
  "minCount": z.number().nullish(),
  "dynamicThrottlingEnabled": z.boolean().nullish(),
  "matchPatterns": z.array(RequestMatchPattern).nullish(),
});

const CallRateLimit = z.looseObject({
  "count": z.number().describe("The count value of Call Rate Limit.").nullish(),
  "renewalPeriod": z.number().describe(
    "The renewal period in seconds of Call Rate Limit.",
  ).nullish(),
  "rules": z.array(ThrottlingRule).nullish(),
});

const DeploymentModel = z.looseObject({
  "publisher": z.string().describe("Deployment model publisher.").nullish(),
  "format": z.string().describe("Deployment model format.").nullish(),
  "name": z.string().describe("Deployment model name.").nullish(),
  "version": z.string().describe(
    "Optional. Deployment model version. If version is not specified, a default version will be assigned. The default version is different for different models and might change when there is new version available for a model. Default version for a model could be found from list models API.",
  ).nullish(),
  "source": z.string().describe(
    "Optional. Deployment model source ARM resource ID.",
  ).nullish(),
  "sourceAccount": z.string().describe(
    "Optional. Source of the model, another Microsoft.CognitiveServices accounts ARM resource ID.",
  ).nullish(),
  "callRateLimit": CallRateLimit.describe(
    "The call rate limit Cognitive Services account.",
  ).nullish(),
});

const DeploymentSpeculativeDecoding = z.looseObject({
  "draftModel": DeploymentModel.describe(
    "Draft model used to generate speculative decoding tokens.",
  ).nullish(),
  "draftTokenCount": z.number().int().describe(
    "The number of draft tokens attempted per speculation step.",
  ).nullish(),
});

const DeploymentScaleSettings = z.looseObject({
  "scaleType": z.string().describe("Deployment scale type.").nullish(),
  "capacity": z.number().int().describe("Deployment capacity.").nullish(),
  "activeCapacity": z.number().int().describe(
    "Deployment active capacity. This value might be different from `capacity` if customer recently updated `capacity`.",
  ).nullish(),
});

const DeploymentCapacitySettings = z.looseObject({
  "designatedCapacity": z.number().int().describe("The designated capacity.")
    .nullish(),
  "priority": z.number().int().describe(
    "The priority of this capacity setting.",
  ).nullish(),
});

const DeploymentRouting = z.looseObject({
  "mode": z.string().describe(
    "The model-router routing mode that determines how requests are distributed across models.",
  ).nullish(),
  "models": z.array(DeploymentModel).describe(
    "Optional. The list of model-router supported models that the model router can use to route requests across. If not specified, the model router will route to all available models specified in the model-router version.",
  ).nullish(),
});

const DeploymentProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Gets the status of the resource at the time the operation was called.",
  ).nullish(),
  "model": DeploymentModel.describe(
    "Properties of Cognitive Services account deployment model.",
  ).nullish(),
  "contextCacheContainerId": z.string().describe(
    "The resource ID of the context cache container associated with this deployment.",
  ).nullish(),
  "speculativeDecoding": DeploymentSpeculativeDecoding.describe(
    "Speculative decoding settings for the deployment. This configuration applies to Fireworks model formats.",
  ).nullish(),
  "scaleSettings": DeploymentScaleSettings.describe(
    "Properties of Cognitive Services account deployment model. (Deprecated, please use Deployment.sku instead.)",
  ).nullish(),
  "capabilities": z.record(z.string(), z.string().nullable()).describe(
    "The capabilities.",
  ).nullish(),
  "raiPolicyName": z.string().describe("The name of RAI policy.").nullish(),
  "callRateLimit": CallRateLimit.describe(
    "The call rate limit Cognitive Services account.",
  ).nullish(),
  "rateLimits": z.array(ThrottlingRule).nullish(),
  "versionUpgradeOption": z.string().describe(
    "Deployment model version upgrade option.",
  ).nullish(),
  "dynamicThrottlingEnabled": z.boolean().describe(
    "If the dynamic throttling is enabled.",
  ).nullish(),
  "currentCapacity": z.number().int().describe("The current capacity.")
    .nullish(),
  "capacitySettings": DeploymentCapacitySettings.describe("Internal use only.")
    .nullish(),
  "parentDeploymentName": z.string().describe("The name of parent deployment.")
    .nullish(),
  "spilloverDeploymentName": z.string().describe(
    "Specifies the deployment name that should serve requests when the request would have otherwise been throttled due to reaching current deployment throughput limit.",
  ).nullish(),
  "serviceTier": z.string().nullable().describe(
    "The service tier for the deployment. Determines the pricing and performance level for request processing. Use 'Default' for standard pricing or 'Priority' for higher-priority processing with premium pricing. Note: Pause operations are only supported on Standard, DataZoneStandard, and GlobalStandard SKUs.",
  ).nullish(),
  "deploymentState": z.string().nullable().describe(
    "The state of the deployment. Controls whether the deployment is accepting inference requests. Use 'Running' for active deployments that process requests, or 'Paused' to temporarily stop inference while preserving the deployment configuration.",
  ).nullish(),
  "routing": DeploymentRouting.describe(
    "Routing configuration for the model-router deployment. This property is only applicable when the deployed model is 'model-router' version 2025-11-18 or later. Allows you to select the models subset for routing and the routing mode (balanced, quality, cost) for routing across all supported models or the model subset.",
  ).nullish(),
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

const Deployment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the deployment associated with the Cognitive Services Account",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DeploymentProperties.describe(
    "Properties of Cognitive Services account deployment.",
  ).nullish(),
  "sku": Sku.describe("The resource model definition representing SKU")
    .nullish(),
  "etag": z.string().describe("Resource Etag.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DeploymentPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the account-deployment (path parameter deploymentName).",
  ).optional(),
  "properties": DeploymentPropertiesInput.describe(
    "Properties of Cognitive Services account deployment.",
  ).nullish(),
  "sku": SkuInput.describe("The resource model definition representing SKU")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

/** Swamp extension model for Microsoft.CognitiveServices/accounts/deployments. Registered at `@swamp/azure/cognitiveservices/account-deployment`. */
export const model = {
  type: "@swamp/azure/cognitiveservices/account-deployment",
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
        "Microsoft.CognitiveServices/accounts/deployments as last read from Azure",
      schema: Deployment,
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
      description: "A account-deployment found by list, named from its ARM ID",
      schema: Deployment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-deployment, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the specified deployments associated with the Cognitive Services account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update specified deployments associated with the Cognitive Services account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the specified deployment associated with the Cognitive Services account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-deployment resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "listSkus": {
      description:
        "Lists the specified deployments skus associated with the Cognitive Services account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["listSkus"], "listSkus", args, false),
    },
    "pause": {
      description:
        "Pauses inferencing on a deployment by setting the deploymentState to 'Paused' (see #/definitions/DeploymentProperties/properties/deploymentState). Only Standard, DataZoneStandard, and GlobalStandard SKUs support this operation. Inference requests to the paused deployment endpoint will receive HTTP 423 (Locked). This operation is idempotent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["pause"], "pause", args, true),
    },
    "resume": {
      description:
        "Resumes inferencing on a previously paused deployment by setting the deploymentState to 'Running' (see #/definitions/DeploymentProperties/properties/deploymentState). This operation is idempotent and can be safely called on already running deployments.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
  },
};
