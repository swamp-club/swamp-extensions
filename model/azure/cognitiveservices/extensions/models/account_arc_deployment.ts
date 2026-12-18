// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/cognitiveservices/account-arc-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CognitiveServices/accounts/arcDeployments.
 *
 * Cognitive Services account Arc deployment, backed by customer-managed Arc-enabled Kubernetes resources.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/arcDeployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/arcDeployments/{deploymentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/arcDeployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/arcDeployments/{deploymentName}",
    "lro": true,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/arcDeployments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CognitiveServices",
    "resourceType": "accounts/arcDeployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/arcDeployments/{deploymentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "deploymentName": "name",
    },
    "knownApiVersions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
    ],
    "fieldVersions": [
      [
        "properties.model.legacyFormat",
        null,
        "2026-11-01",
      ],
      [
        "properties.model.legacyName",
        null,
        "2026-11-01",
      ],
      [
        "properties.model.assetId",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.legacyRuntime",
        null,
        "2026-11-01",
      ],
      [
        "properties.legacyCompute",
        null,
        "2026-11-01",
      ],
    ],
  },
  read: OPS.get,
};

const ArcDeploymentModelInput = z.object({
  "legacyFormat": z.string().describe("Deployment model format."),
  "legacyName": z.string().describe("Deployment model name."),
  "assetId": z.string().describe("AzureML Registry model asset URI."),
});

const ArcDeploymentCpuMemoryResourceRequirementsInput = z.object({
  "cpu": z.string().describe(
    "Kubernetes CPU quantity string, for example 500m, 2, 4, or 8.",
  ),
  "memory": z.string().describe(
    "Kubernetes memory quantity string, for example 512Mi, 2Gi, or 16Gi.",
  ),
});

const ArcDeploymentResourceRequirementsInput = z.object({
  "cpu": z.string().describe(
    "Kubernetes CPU quantity string, for example 500m, 2, 4, or 8.\nRequired with memory when specifying CPU and memory limits. Do not specify with gpu.",
  ).nullish(),
  "memory": z.string().describe(
    "Kubernetes memory quantity string, for example 512Mi, 2Gi, or 16Gi.\nRequired with cpu when specifying CPU and memory limits. Do not specify with gpu.",
  ).nullish(),
  "gpu": z.number().int().describe(
    "Kubernetes GPU quantity, for example 1, 2, or 5.\nRequired when specifying GPU limits. Do not specify with cpu or memory.",
  ).nullish(),
});

const ArcDeploymentKubernetesResourcesInput = z.object({
  "requests": ArcDeploymentCpuMemoryResourceRequirementsInput.describe(
    "Kubernetes CPU and memory resource requests for each deployment replica.",
  ).nullish(),
  "limits": ArcDeploymentResourceRequirementsInput.describe(
    "Kubernetes resource limits for each deployment replica.",
  ).nullish(),
});

const ArcDeploymentPropertiesInput = z.object({
  "model": ArcDeploymentModelInput.describe(
    "Model reference. Required on creation and immutable after creation. Set at create; cannot change.",
  ),
  "extensionId": z.string().describe(
    "Full Azure resource ID of the Foundry inference extension on the target Arc-enabled Kubernetes cluster. Required on creation and immutable after creation. Set at create; cannot change.",
  ),
  "legacyRuntime": z.string().describe(
    "Inference runtime. Required on creation and immutable after creation. Known values: vllm, onnx-genai. Set at create; cannot change.",
  ),
  "legacyCompute": z.string().describe(
    "Compute type for the deployment. Required on creation and immutable after creation. Known values: gpu, cpu. Set at create; cannot change.",
  ),
  "deploymentTemplate": z.string().describe(
    "Optional deployment template identifier for advanced vLLM tuning. Allowed only when runtime is vllm.\nExample: azureml://registries/{registry}/deploymenttemplates/{template}/versions/{version} Set at create; cannot change.",
  ).nullish(),
  "replicas": z.number().int().describe(
    "Physical replica count on the Arc cluster.",
  ),
  "resources": ArcDeploymentKubernetesResourcesInput.describe(
    "Per-replica Kubernetes resource requests and limits.",
  ),
  "nodeSelector": z.record(z.string(), z.string().nullable()).describe(
    "Kubernetes node selector key-value map used to schedule pods onto nodes with matching labels.",
  ).nullish(),
  "deploymentState": z.string().describe(
    "The deployment state. Known values: Running, Paused.",
  ).nullish(),
  "raiPolicyName": z.string().describe("The name of RAI policy.").nullish(),
});

const ArcDeploymentSkuInput = z.object({
  "name": z.string().describe(
    "The name of the Arc deployment SKU. Must be Arc. Known values: Arc.",
  ),
});

const ArcDeploymentModelCreate: z.ZodType = z.object({
  "legacyFormat": z.string().nullish(),
  "legacyName": z.string().nullish(),
  "assetId": z.string().nullish(),
});

const ArcDeploymentCpuMemoryResourceRequirementsCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
});

const ArcDeploymentResourceRequirementsCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
  "gpu": z.number().int().nullish(),
});

const ArcDeploymentKubernetesResourcesCreate: z.ZodType = z.object({
  "requests": ArcDeploymentCpuMemoryResourceRequirementsCreate.nullish(),
  "limits": ArcDeploymentResourceRequirementsCreate.nullish(),
});

const ArcDeploymentPropertiesCreate: z.ZodType = z.object({
  "model": ArcDeploymentModelCreate.nullish(),
  "extensionId": z.string().nullish(),
  "legacyRuntime": z.string().nullish(),
  "legacyCompute": z.string().nullish(),
  "deploymentTemplate": z.string().nullish(),
  "replicas": z.number().int().nullish(),
  "resources": ArcDeploymentKubernetesResourcesCreate.nullish(),
  "nodeSelector": z.record(z.string(), z.string().nullable()).nullish(),
  "deploymentState": z.string().nullish(),
  "raiPolicyName": z.string().nullish(),
});

const ArcDeploymentSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const ArcDeploymentPatchCpuMemoryResourceRequirementsUpdate: z.ZodType = z
  .object({
    "cpu": z.string().nullish(),
    "memory": z.string().nullish(),
  });

const ArcDeploymentResourceRequirementsUpdate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
  "gpu": z.number().int().nullish(),
});

const ArcDeploymentPatchKubernetesResourcesUpdate: z.ZodType = z.object({
  "requests": ArcDeploymentPatchCpuMemoryResourceRequirementsUpdate.nullish(),
  "limits": ArcDeploymentResourceRequirementsUpdate.nullish(),
});

const ArcDeploymentUpdatePropertiesUpdate: z.ZodType = z.object({
  "replicas": z.number().int().nullish(),
  "resources": ArcDeploymentPatchKubernetesResourcesUpdate.nullish(),
  "nodeSelector": z.record(z.string(), z.string().nullable()).nullish(),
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

const ArcDeploymentModel = z.looseObject({
  "legacyFormat": z.string().describe("Deployment model format.").nullish(),
  "format": z.string().describe(
    "Read-only. Deployment model format resolved from the model asset.",
  ).nullish(),
  "legacyName": z.string().describe("Deployment model name.").nullish(),
  "name": z.string().describe(
    "Read-only. Deployment model name resolved from the model asset.",
  ).nullish(),
  "version": z.string().describe(
    "Read-only. Deployment model version resolved from the model asset.",
  ).nullish(),
  "assetId": z.string().describe("AzureML Registry model asset URI.").nullish(),
});

const ArcDeploymentVllmParameters = z.looseObject({
  "tensorParallelSize": z.number().int().describe(
    "Number of GPUs used for tensor parallelism.",
  ).nullish(),
  "maxModelLen": z.number().int().describe("Maximum model context length.")
    .nullish(),
  "gpuMemoryUtilization": z.number().describe(
    "Fraction of GPU memory reserved for model execution.",
  ).nullish(),
  "enforceEager": z.boolean().describe(
    "Whether eager execution is enforced for the vLLM runtime.",
  ).nullish(),
});

const ArcDeploymentCpuMemoryResourceRequirements = z.looseObject({
  "cpu": z.string().describe(
    "Kubernetes CPU quantity string, for example 500m, 2, 4, or 8.",
  ).nullish(),
  "memory": z.string().describe(
    "Kubernetes memory quantity string, for example 512Mi, 2Gi, or 16Gi.",
  ).nullish(),
});

const ArcDeploymentResourceRequirements = z.looseObject({
  "cpu": z.string().describe(
    "Kubernetes CPU quantity string, for example 500m, 2, 4, or 8.\nRequired with memory when specifying CPU and memory limits. Do not specify with gpu.",
  ).nullish(),
  "memory": z.string().describe(
    "Kubernetes memory quantity string, for example 512Mi, 2Gi, or 16Gi.\nRequired with cpu when specifying CPU and memory limits. Do not specify with gpu.",
  ).nullish(),
  "gpu": z.number().int().describe(
    "Kubernetes GPU quantity, for example 1, 2, or 5.\nRequired when specifying GPU limits. Do not specify with cpu or memory.",
  ).nullish(),
});

const ArcDeploymentKubernetesResources = z.looseObject({
  "requests": ArcDeploymentCpuMemoryResourceRequirements.describe(
    "Kubernetes CPU and memory resource requests for each deployment replica.",
  ).nullish(),
  "limits": ArcDeploymentResourceRequirements.describe(
    "Kubernetes resource limits for each deployment replica.",
  ).nullish(),
});

const ArcDeploymentProvisioningDetails = z.looseObject({
  "message": z.string().describe(
    "A human-readable status message from the last provisioning operation.",
  ).nullish(),
  "lastOperationTimestamp": z.string().describe(
    "Timestamp of the last provisioning operation.",
  ).nullish(),
});

const ArcDeploymentProperties = z.looseObject({
  "model": ArcDeploymentModel.describe(
    "Model reference. Required on creation and immutable after creation.",
  ).nullish(),
  "extensionId": z.string().describe(
    "Full Azure resource ID of the Foundry inference extension on the target Arc-enabled Kubernetes cluster. Required on creation and immutable after creation.",
  ).nullish(),
  "legacyRuntime": z.string().describe(
    "Inference runtime. Required on creation and immutable after creation.",
  ).nullish(),
  "runtime": z.string().describe(
    "Read-only. Inference runtime resolved from the model asset.",
  ).nullish(),
  "legacyCompute": z.string().describe(
    "Compute type for the deployment. Required on creation and immutable after creation.",
  ).nullish(),
  "compute": z.string().describe(
    "Read-only. Compute type resolved from the model asset.",
  ).nullish(),
  "deploymentTemplate": z.string().describe(
    "Optional deployment template identifier for advanced vLLM tuning. Allowed only when runtime is vllm.\nExample: azureml://registries/{registry}/deploymenttemplates/{template}/versions/{version}",
  ).nullish(),
  "vllmParameters": ArcDeploymentVllmParameters.describe(
    "Read-only. Effective vLLM runtime parameters resolved for the deployed model. Returned only when runtime is vllm.",
  ).nullish(),
  "replicas": z.number().int().describe(
    "Physical replica count on the Arc cluster.",
  ).nullish(),
  "resources": ArcDeploymentKubernetesResources.describe(
    "Per-replica Kubernetes resource requests and limits.",
  ).nullish(),
  "nodeSelector": z.record(z.string(), z.string().nullable()).describe(
    "Kubernetes node selector key-value map used to schedule pods onto nodes with matching labels.",
  ).nullish(),
  "deploymentState": z.string().describe("The deployment state.").nullish(),
  "raiPolicyName": z.string().describe("The name of RAI policy.").nullish(),
  "provisioningState": z.string().describe(
    "Read-only. Current provisioning state.",
  ).nullish(),
  "provisioningDetails": ArcDeploymentProvisioningDetails.describe(
    "Read-only. Status message and timestamp from the last provisioning operation.",
  ).nullish(),
  "inferenceEndpoint": z.string().describe(
    "Read-only. Base URL for inference calls to this deployment on the Arc cluster. Populated when provisioningState is Succeeded.",
  ).nullish(),
  "capabilities": z.record(z.string(), z.string().nullable()).describe(
    "Read-only. Deployment capabilities represented as key-value pairs.",
  ).nullish(),
});

const ArcDeploymentSku = z.looseObject({
  "name": z.string().describe(
    "The name of the Arc deployment SKU. Must be Arc.",
  ).nullish(),
});

const ArcDeployment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Arc deployment associated with the Cognitive Services Account. The name must be unique within the account across deployments, managedComputeDeployments, and arcDeployments.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ArcDeploymentProperties.describe(
    "Properties of the Cognitive Services Arc deployment.",
  ).nullish(),
  "sku": ArcDeploymentSku.describe(
    "The Arc deployment SKU. Only the SKU name is required for Arc deployments.",
  ).nullish(),
  "etag": z.string().describe("Resource Etag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ArcDeploymentPropertiesCreate.nullish(),
  "sku": ArcDeploymentSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ArcDeploymentUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties", "sku"];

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
    "Name of the account-arc-deployment (path parameter deploymentName).",
  ).optional(),
  "properties": z.object({
    "model": ArcDeploymentModelInput.describe(
      "Model reference. Required on creation and immutable after creation. Set at create; cannot change.",
    ).nullish(),
    "extensionId": z.string().describe(
      "Full Azure resource ID of the Foundry inference extension on the target Arc-enabled Kubernetes cluster. Required on creation and immutable after creation. Set at create; cannot change.",
    ).nullish(),
    "legacyRuntime": z.string().describe(
      "Inference runtime. Required on creation and immutable after creation. Known values: vllm, onnx-genai. Set at create; cannot change.",
    ).nullish(),
    "legacyCompute": z.string().describe(
      "Compute type for the deployment. Required on creation and immutable after creation. Known values: gpu, cpu. Set at create; cannot change.",
    ).nullish(),
    "deploymentTemplate": z.string().describe(
      "Optional deployment template identifier for advanced vLLM tuning. Allowed only when runtime is vllm.\nExample: azureml://registries/{registry}/deploymenttemplates/{template}/versions/{version} Set at create; cannot change.",
    ).nullish(),
    "replicas": z.number().int().describe(
      "Physical replica count on the Arc cluster.",
    ).nullish(),
    "resources": z.object({
      "requests": z.object({
        "cpu": z.string().describe(
          "Kubernetes CPU quantity string, for example 500m, 2, 4, or 8.",
        ).nullish(),
        "memory": z.string().describe(
          "Kubernetes memory quantity string, for example 512Mi, 2Gi, or 16Gi.",
        ).nullish(),
      }).describe(
        "Kubernetes CPU and memory resource requests for each deployment replica.",
      ).nullish(),
      "limits": ArcDeploymentResourceRequirementsInput.describe(
        "Kubernetes resource limits for each deployment replica.",
      ).nullish(),
    }).describe("Per-replica Kubernetes resource requests and limits.")
      .nullish(),
    "nodeSelector": z.record(z.string(), z.string().nullable()).describe(
      "Kubernetes node selector key-value map used to schedule pods onto nodes with matching labels.",
    ).nullish(),
    "deploymentState": z.string().describe(
      "The deployment state. Known values: Running, Paused.",
    ).nullish(),
    "raiPolicyName": z.string().describe("The name of RAI policy.").nullish(),
  }).describe("Properties of the Cognitive Services Arc deployment.").nullish(),
  "sku": ArcDeploymentSkuInput.describe(
    "The Arc deployment SKU. Only the SKU name is required for Arc deployments.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CognitiveServices/accounts/arcDeployments. Registered at `@swamp/azure/cognitiveservices/account-arc-deployment`. */
export const model = {
  type: "@swamp/azure/cognitiveservices/account-arc-deployment",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.CognitiveServices/accounts/arcDeployments as last read from Azure",
      schema: ArcDeployment,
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
        "A account-arc-deployment found by list, named from its ARM ID",
      schema: ArcDeployment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-arc-deployment, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified Arc deployment associated with the Cognitive Services account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-arc-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the specified Arc deployment associated with the Cognitive Services account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the specified Arc deployment associated with the Cognitive Services account.",
      arguments: z.object({
        "force": z.boolean().describe(
          "Whether to delete the Arc deployment even when its associated extension is disconnected. Defaults to false.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-arc-deployment resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
