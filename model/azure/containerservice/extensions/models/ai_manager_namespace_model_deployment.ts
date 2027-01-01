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

// Auto-generated extension model for @swamp/azure/containerservice/ai-manager-namespace-model-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/aiManagers/namespaces/modelDeployments.
 *
 * A running deployment of a model in an AI Manager namespace.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/aiManagers/{aiManagerName}/namespaces/{namespaceName}/modelDeployments/{modelDeploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-05-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/aiManagers/{aiManagerName}/namespaces/{namespaceName}/modelDeployments/{modelDeploymentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-05-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/aiManagers/{aiManagerName}/namespaces/{namespaceName}/modelDeployments/{modelDeploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-05-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByAIManagerNamespace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/aiManagers/{aiManagerName}/namespaces/{namespaceName}/modelDeployments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-05-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "aiManagers/namespaces/modelDeployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/aiManagers/{aiManagerName}/namespaces/{namespaceName}/modelDeployments/{modelDeploymentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "aiManagerName": "aiManagerName",
      "namespaceName": "namespaceName",
      "modelDeploymentName": "name",
    },
    "knownApiVersions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-05-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-09-02-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManualScalingProfileInput = z.object({
  "replicas": z.number().int().describe(
    "Fixed number of replicas. May be `0` to stop serving traffic while keeping the deployment configuration (see `ScalingProfile`).",
  ),
});

const AutoscaleProfileInput = z.object({
  "minReplicas": z.number().int().describe(
    "The minimum number of replicas. Must be at least `1`; scale-to-zero is not supported in autoscale mode (see `ScalingProfile`).",
  ),
  "maxReplicas": z.number().int().describe(
    "The maximum number of replicas. If not specified, the service derives a default from the subscription GPU quota.",
  ).nullish(),
});

const ScalingProfileInput = z.object({
  "manual": ManualScalingProfileInput.describe(
    "Manual scaling configuration with a fixed replica count. Mutually exclusive with `autoscale`.",
  ).nullish(),
  "autoscale": AutoscaleProfileInput.describe(
    "Autoscaling configuration. Mutually exclusive with `manual`.",
  ).nullish(),
});

const ModelDeploymentOverridesInput = z.object({
  "values": z.record(z.string(), z.string().nullable()).describe(
    "Experimental free-form override key/value pairs. Subject to change without notice; not part of the stable contract. Recognized keys are documented per release and may be added, renamed, or removed at any time.",
  ).nullish(),
});

const ModelDeploymentPropertiesInput = z.object({
  "modelResourceId": z.string().describe(
    "Full Azure resource ID of the model to deploy. Immutable after creation. Set at create; cannot change.",
  ),
  "modelSourceResourceId": z.string().describe(
    "Full Azure resource ID of a `ModelSource` to use when pulling artifacts for this deployment. Immutable after creation. Set at create; cannot change.",
  ).nullish(),
  "performanceMode": z.string().describe(
    "Runtime performance mode. Known values: Balanced, Latency, Throughput.",
  ).nullish(),
  "vmSize": z.string().describe(
    'Azure VM SKU used to host the deployment, e.g. "Standard_NC96ads_A100_v4". Immutable after creation. Set at create; cannot change.',
  ),
  "scale": ScalingProfileInput.describe(
    "Scaling configuration for the deployment. Provide either `manual` (fixed replica count) or `autoscale` (autoscaling between min/max replicas), but not both.",
  ).nullish(),
  "overrides": ModelDeploymentOverridesInput.describe(
    "User overrides layered on top of profile resolution.",
  ).nullish(),
});

const ManualScalingProfileCreate: z.ZodType = z.object({
  "replicas": z.number().int().nullish(),
});

const AutoscaleProfileCreate: z.ZodType = z.object({
  "minReplicas": z.number().int().nullish(),
  "maxReplicas": z.number().int().nullish(),
});

const ScalingProfileCreate: z.ZodType = z.object({
  "manual": ManualScalingProfileCreate.nullish(),
  "autoscale": AutoscaleProfileCreate.nullish(),
});

const ModelDeploymentOverridesCreate: z.ZodType = z.object({
  "values": z.record(z.string(), z.string().nullable()).nullish(),
});

const ModelDeploymentPropertiesCreate: z.ZodType = z.object({
  "modelResourceId": z.string().nullish(),
  "modelSourceResourceId": z.string().nullish(),
  "performanceMode": z.string().nullish(),
  "vmSize": z.string().nullish(),
  "scale": ScalingProfileCreate.nullish(),
  "overrides": ModelDeploymentOverridesCreate.nullish(),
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

const ManualScalingProfile = z.looseObject({
  "replicas": z.number().int().describe(
    "Fixed number of replicas. May be `0` to stop serving traffic while keeping the deployment configuration (see `ScalingProfile`).",
  ).nullish(),
});

const AutoscaleProfile = z.looseObject({
  "minReplicas": z.number().int().describe(
    "The minimum number of replicas. Must be at least `1`; scale-to-zero is not supported in autoscale mode (see `ScalingProfile`).",
  ).nullish(),
  "maxReplicas": z.number().int().describe(
    "The maximum number of replicas. If not specified, the service derives a default from the subscription GPU quota.",
  ).nullish(),
});

const ScalingProfile = z.looseObject({
  "manual": ManualScalingProfile.describe(
    "Manual scaling configuration with a fixed replica count. Mutually exclusive with `autoscale`.",
  ).nullish(),
  "autoscale": AutoscaleProfile.describe(
    "Autoscaling configuration. Mutually exclusive with `manual`.",
  ).nullish(),
});

const ModelDeploymentOverrides = z.looseObject({
  "values": z.record(z.string(), z.string().nullable()).describe(
    "Experimental free-form override key/value pairs. Subject to change without notice; not part of the stable contract. Recognized keys are documented per release and may be added, renamed, or removed at any time.",
  ).nullish(),
});

const ModelDeploymentStatus = z.looseObject({
  "endpoint": z.string().describe(
    "The inference endpoint URL exposed by the deployment, once ready.",
  ).nullish(),
  "engine": z.string().describe(
    'The inference engine used to serve the model, e.g. "vllm".',
  ).nullish(),
  "engineVersion": z.string().describe(
    'The version of the inference engine, e.g. "0.17".',
  ).nullish(),
  "maxModelLen": z.number().int().describe(
    "The maximum model context length, in tokens, configured for this deployment.",
  ).nullish(),
  "quantization": z.string().describe(
    'The quantization level applied to the model weights, e.g. "fp16", "awq-int4".',
  ).nullish(),
  "desiredReplicas": z.number().int().describe(
    "The desired replica count reported by the controller. Equals `properties.scale.manual.replicas` when manual scaling is used; current target replica count derived from autoscaler otherwise.",
  ).nullish(),
  "currentReplicas": z.number().int().describe(
    "The current number of ready replicas serving traffic.",
  ).nullish(),
  "peakTokensPerMinute": z.number().int().describe(
    "The peak tokens per minute measured by live stress test.",
  ).nullish(),
  "estimatedProvisionTimeSeconds": z.number().int().describe(
    "Estimated total time, in seconds, for the deployment to become ready end-to-end (GPU vm provisioning, image/weight pull, engine warm-up).",
  ).nullish(),
});

const ModelDeploymentProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Updating"),
    z.literal("Deleting"),
  ]).describe("The status of the last reconciliation.").nullish(),
  "modelResourceId": z.string().describe(
    "Full Azure resource ID of the model to deploy. Immutable after creation.",
  ).nullish(),
  "modelSourceResourceId": z.string().describe(
    "Full Azure resource ID of a `ModelSource` to use when pulling artifacts for this deployment. Immutable after creation.",
  ).nullish(),
  "performanceMode": z.string().describe("Runtime performance mode.").nullish(),
  "vmSize": z.string().describe(
    'Azure VM SKU used to host the deployment, e.g. "Standard_NC96ads_A100_v4". Immutable after creation.',
  ).nullish(),
  "scale": ScalingProfile.describe(
    "Scaling configuration for the deployment. Provide either `manual` (fixed replica count) or `autoscale` (autoscaling between min/max replicas), but not both.",
  ).nullish(),
  "overrides": ModelDeploymentOverrides.describe(
    "User overrides layered on top of profile resolution.",
  ).nullish(),
  "status": ModelDeploymentStatus.describe(
    "Runtime status, populated once reconciliation begins.",
  ).nullish(),
});

const ModelDeployment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the model deployment resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ModelDeploymentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ModelDeploymentPropertiesCreate.nullish(),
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
  "aiManagerName": z.string().describe("Path parameter aiManagerName.")
    .optional(),
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the ai-manager-namespace-model-deployment (path parameter modelDeploymentName).",
  ).optional(),
  "properties": ModelDeploymentPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/aiManagers/namespaces/modelDeployments. Registered at `@swamp/azure/containerservice/ai-manager-namespace-model-deployment`. */
export const model = {
  type: "@swamp/azure/containerservice/ai-manager-namespace-model-deployment",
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
        "Microsoft.ContainerService/aiManagers/namespaces/modelDeployments as last read from Azure",
      schema: ModelDeployment,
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
        "A ai-manager-namespace-model-deployment found by list, named from its ARM ID",
      schema: ModelDeployment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ai-manager-namespace-model-deployment, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "The request should only proceed if no entity matches this string.",
        ).optional(),
      }),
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
      description: "Get a ModelDeployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ai-manager-namespace-model-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a ModelDeployment",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ai-manager-namespace-model-deployment resources; each is stored as an item named from its ARM ID. Operations: listByAIManagerNamespace.",
      arguments: z.object({
        listOperation: z.enum(["listByAIManagerNamespace"]).default(
          "listByAIManagerNamespace",
        )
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
  },
};
