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

// Auto-generated extension model for @swamp/azure/foundrylocal/models-service-model-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.FoundryLocal/modelsServices/modelDeployments.
 *
 * A model deployment in a ModelsService. Its location and Custom Location must match the parent ModelsService.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FoundryLocal/modelsServices/{modelsServiceName}/modelDeployments/{modelDeploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FoundryLocal/modelsServices/{modelsServiceName}/modelDeployments/{modelDeploymentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FoundryLocal/modelsServices/{modelsServiceName}/modelDeployments/{modelDeploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FoundryLocal/modelsServices/{modelsServiceName}/modelDeployments/{modelDeploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
    ],
  },
  "list:listByModelsService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FoundryLocal/modelsServices/{modelsServiceName}/modelDeployments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.FoundryLocal",
    "resourceType": "modelsServices/modelDeployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FoundryLocal/modelsServices/{modelsServiceName}/modelDeployments/{modelDeploymentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "modelsServiceName": "modelsServiceName",
      "modelDeploymentName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MaasSkuInput = z.object({
  "name": z.string().describe(
    "SKU name, for example 'ProvisionedManaged'. Cannot be changed after creation. Set at create; cannot change.",
  ),
  "capacity": z.number().int().describe("Capacity units."),
});

const EppConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether inference-aware load balancing is enabled. If omitted, the cluster default applies.",
  ).nullish(),
});

const VllmConfigInput = z.object({
  "modelCacheStorageGi": z.number().int().describe(
    "Model cache size per replica, in GiB. The cache is not persisted. If omitted, the cluster default applies.",
  ).nullish(),
  "epp": EppConfigInput.describe("Inference-aware load balancing settings.")
    .nullish(),
});

const ResourceRequestsInput = z.object({
  "cpu": z.string().describe(
    "CPU request, for example '500m' or '2'. If omitted, the cluster default applies.",
  ).nullish(),
  "memory": z.string().describe(
    "Memory request, for example '512Mi' or '4Gi'. If omitted, the cluster default applies.",
  ).nullish(),
});

const ResourceLimitsInput = z.object({
  "cpu": z.string().describe(
    "CPU limit. If omitted, the cluster default applies.",
  ).nullish(),
  "memory": z.string().describe(
    "Memory limit. If omitted, the cluster default applies.",
  ).nullish(),
  "gpu": z.number().int().describe(
    "Number of GPUs. Required when `compute` is `Gpu`.",
  ).nullish(),
});

const ResourceRequirementsInput = z.object({
  "requests": ResourceRequestsInput.describe("Resource requests.").nullish(),
  "limits": ResourceLimitsInput.describe("Resource limits.").nullish(),
});

const TolerationInput = z.object({
  "key": z.string().describe("Taint key to tolerate."),
  "operator": z.string().describe(
    "`Equal` matches key and value; `Exists` matches the key only. Known values: Equal, Exists.",
  ),
  "value": z.string().describe(
    "Taint value. Required when `operator` is `Equal`.",
  ).nullish(),
  "effect": z.string().describe(
    "Taint effect to tolerate. Known values: NoSchedule, PreferNoSchedule, NoExecute.",
  ),
  "tolerationSeconds": z.number().int().describe(
    "Seconds to tolerate the taint. Valid only for `NoExecute`.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const CatalogModelCreate: z.ZodType = z.object({
  "kind": z.literal("Catalog"),
  "assetId": z.string().nullish(),
});

const AzureMlCustomModelSourceCreate: z.ZodType = z.object({
  "kind": z.literal("AzureML"),
  "assetId": z.string().nullish(),
  "registry": z.string().nullish(),
  "model": z.string().nullish(),
  "tag": z.string().nullish(),
});

const CustomModelSourceCreate: z.ZodType = z.union([
  AzureMlCustomModelSourceCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const CustomModelCreate: z.ZodType = z.object({
  "kind": z.literal("Custom"),
  "task": z.string().nullish(),
  "source": CustomModelSourceCreate.nullish(),
});

const MaasSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const MaasModelCreate: z.ZodType = z.object({
  "kind": z.literal("Maas"),
  "format": z.string().nullish(),
  "modelName": z.string().nullish(),
  "modelVersion": z.string().nullish(),
  "backendRef": z.string().nullish(),
  "maasDeploymentName": z.string().nullish(),
  "sku": MaasSkuCreate.nullish(),
});

const DeploymentModelCreate: z.ZodType = z.union([
  CatalogModelCreate,
  CustomModelCreate,
  MaasModelCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const EppConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const VllmConfigCreate: z.ZodType = z.object({
  "modelCacheStorageGi": z.number().int().nullish(),
  "epp": EppConfigCreate.nullish(),
});

const ResourceRequestsCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
});

const ResourceLimitsCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
  "gpu": z.number().int().nullish(),
});

const ResourceRequirementsCreate: z.ZodType = z.object({
  "requests": ResourceRequestsCreate.nullish(),
  "limits": ResourceLimitsCreate.nullish(),
});

const TolerationCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
  "effect": z.string().nullish(),
  "tolerationSeconds": z.number().int().nullish(),
});

const EndpointConfigCreate: z.ZodType = z.object({
  "exposure": z.string().nullish(),
  "host": z.string().nullish(),
  "path": z.string().nullish(),
  "rewritePath": z.string().nullish(),
});

const ModelDeploymentPropertiesCreate: z.ZodType = z.object({
  "model": DeploymentModelCreate.nullish(),
  "compute": z.string().nullish(),
  "workloadType": z.string().nullish(),
  "runtime": z.string().nullish(),
  "displayName": z.string().nullish(),
  "replicas": z.number().int().nullish(),
  "vllmConfig": VllmConfigCreate.nullish(),
  "resources": ResourceRequirementsCreate.nullish(),
  "tolerations": z.array(TolerationCreate).nullish(),
  "nodeSelector": z.record(z.string(), z.string().nullable()).nullish(),
  "endpoint": EndpointConfigCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const EppConfigUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const VllmConfigUpdate: z.ZodType = z.object({
  "modelCacheStorageGi": z.number().int().nullish(),
  "epp": EppConfigUpdate.nullish(),
});

const ResourceRequestsUpdate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
});

const ResourceLimitsUpdate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
  "gpu": z.number().int().nullish(),
});

const ResourceRequirementsUpdate: z.ZodType = z.object({
  "requests": ResourceRequestsUpdate.nullish(),
  "limits": ResourceLimitsUpdate.nullish(),
});

const TolerationUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
  "effect": z.string().nullish(),
  "tolerationSeconds": z.number().int().nullish(),
});

const EndpointConfigUpdateUpdate: z.ZodType = z.object({
  "exposure": z.string().nullish(),
  "host": z.string().nullish(),
  "path": z.string().nullish(),
  "rewritePath": z.string().nullish(),
});

const ModelDeploymentUpdatePropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "replicas": z.number().int().nullish(),
  "vllmConfig": VllmConfigUpdate.nullish(),
  "resources": ResourceRequirementsUpdate.nullish(),
  "tolerations": z.array(TolerationUpdate).nullish(),
  "nodeSelector": z.record(z.string(), z.string().nullable()).nullish(),
  "endpoint": EndpointConfigUpdateUpdate.nullish(),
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

const DeploymentModel = z.looseObject({
  "kind": z.string().describe("The model type.").nullish(),
});

const EppConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether inference-aware load balancing is enabled. If omitted, the cluster default applies.",
  ).nullish(),
});

const VllmConfig = z.looseObject({
  "modelCacheStorageGi": z.number().int().describe(
    "Model cache size per replica, in GiB. The cache is not persisted. If omitted, the cluster default applies.",
  ).nullish(),
  "epp": EppConfig.describe("Inference-aware load balancing settings.")
    .nullish(),
});

const ResourceRequests = z.looseObject({
  "cpu": z.string().describe(
    "CPU request, for example '500m' or '2'. If omitted, the cluster default applies.",
  ).nullish(),
  "memory": z.string().describe(
    "Memory request, for example '512Mi' or '4Gi'. If omitted, the cluster default applies.",
  ).nullish(),
});

const ResourceLimits = z.looseObject({
  "cpu": z.string().describe(
    "CPU limit. If omitted, the cluster default applies.",
  ).nullish(),
  "memory": z.string().describe(
    "Memory limit. If omitted, the cluster default applies.",
  ).nullish(),
  "gpu": z.number().int().describe(
    "Number of GPUs. Required when `compute` is `Gpu`.",
  ).nullish(),
});

const ResourceRequirements = z.looseObject({
  "requests": ResourceRequests.describe("Resource requests.").nullish(),
  "limits": ResourceLimits.describe("Resource limits.").nullish(),
});

const Toleration = z.looseObject({
  "key": z.string().describe("Taint key to tolerate.").nullish(),
  "operator": z.string().describe(
    "`Equal` matches key and value; `Exists` matches the key only.",
  ).nullish(),
  "value": z.string().describe(
    "Taint value. Required when `operator` is `Equal`.",
  ).nullish(),
  "effect": z.string().describe("Taint effect to tolerate.").nullish(),
  "tolerationSeconds": z.number().int().describe(
    "Seconds to tolerate the taint. Valid only for `NoExecute`.",
  ).nullish(),
});

const EndpointConfig = z.looseObject({
  "exposure": z.string().describe("Where the endpoint is reachable from.")
    .nullish(),
  "host": z.string().describe("Hostname the endpoint is served on.").nullish(),
  "path": z.string().describe(
    "URL path override for the endpoint. If omitted, the endpoint is served under the deployment name and this property stays unset.",
  ).nullish(),
  "rewritePath": z.string().describe(
    "Path that incoming requests are rewritten to.",
  ).nullish(),
});

const ModelDeploymentCondition = z.looseObject({
  "type": z.string().describe("Condition type.").nullish(),
  "status": z.string().describe("Condition status.").nullish(),
  "reason": z.string().describe(
    "Machine-readable reason for the last transition.",
  ).nullish(),
  "message": z.string().describe(
    "Human-readable message describing the condition.",
  ).nullish(),
  "lastTransitionTime": z.string().describe("Time of the last transition.")
    .nullish(),
});

const ResolvedModel = z.looseObject({
  "name": z.string().describe("Model name.").nullish(),
  "variant": z.string().describe("Model variant.").nullish(),
  "assetId": z.string().describe("Model asset ID.").nullish(),
});

const ModelDeploymentStatus = z.looseObject({
  "phase": z.string().describe("Current lifecycle phase.").nullish(),
  "message": z.string().describe(
    "Latest status message. Explains why the latest create or update failed, and whether the previous configuration is still serving.",
  ).nullish(),
  "endpointUrl": z.string().describe("Inference endpoint URL, once ready.")
    .nullish(),
  "readyReplicas": z.number().int().describe(
    "Number of replicas ready to serve.",
  ).nullish(),
  "conditions": z.array(ModelDeploymentCondition).describe("Latest conditions.")
    .nullish(),
  "resolvedModel": ResolvedModel.describe(
    "The model currently serving. Can differ from `properties.model` after a failed update.",
  ).nullish(),
  "effectiveCompute": z.string().describe("Compute type in use.").nullish(),
  "effectiveRuntime": z.string().describe("Inference runtime in use.")
    .nullish(),
  "lastObservedAt": z.string().describe("Time the status was last updated.")
    .nullish(),
});

const ModelDeploymentProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Provisioning"),
    z.literal("Deleting"),
    z.string(),
  ]).describe(
    "Provisioning state. `Failed` means the latest create or update was not applied; after a failed update the previous configuration can keep serving.",
  ).nullish(),
  "model": DeploymentModel.describe(
    "The model to serve. Can be changed with PUT after creation, but not to or from a `Maas` model.",
  ).nullish(),
  "compute": z.string().describe(
    "Compute type. Required when it cannot be derived from the model; if set, it must match the model. Returned only when set; the compute type in use is in `status.effectiveCompute`.",
  ).nullish(),
  "workloadType": z.string().describe(
    "Inference workload type. Defaults to `Generative`. Cannot be changed after creation.",
  ).nullish(),
  "runtime": z.string().describe(
    "Inference runtime. Required when it cannot be derived from the model; if set, it must match the model. Returned only when set; the runtime in use is in `status.effectiveRuntime`.",
  ).nullish(),
  "displayName": z.string().describe("Human-readable deployment name.")
    .nullish(),
  "replicas": z.number().int().describe("Number of replicas. Defaults to 1.")
    .nullish(),
  "vllmConfig": VllmConfig.describe(
    "vLLM settings. Used only when `runtime` is `Vllm`.",
  ).nullish(),
  "resources": ResourceRequirements.describe(
    "Resource requests and limits for each replica.",
  ).nullish(),
  "tolerations": z.array(Toleration).describe(
    "Tolerations that allow replicas to run on tainted nodes.",
  ).nullish(),
  "nodeSelector": z.record(z.string(), z.string().nullable()).describe(
    "Node labels that replicas must be scheduled on.",
  ).nullish(),
  "endpoint": EndpointConfig.describe("Inference endpoint configuration.")
    .nullish(),
  "status": ModelDeploymentStatus.describe("Observed status of the deployment.")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const ModelDeployment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ModelDeployment").nullish(),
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
  "properties": ModelDeploymentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Custom Location of the Arc-enabled Kubernetes cluster. Cannot be changed after creation.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ModelDeploymentPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ModelDeploymentUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties", "extendedLocation"];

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
  "modelsServiceName": z.string().describe("Path parameter modelsServiceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the models-service-model-deployment (path parameter modelDeploymentName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "model": z.looseObject({
      "kind": z.union([
        z.string(),
        z.literal("Catalog"),
        z.literal("Custom"),
        z.literal("Maas"),
      ]).describe("The model type. Known values: Catalog, Maas, Custom.")
        .nullish(),
      "assetId": z.string().describe(
        "Asset ID of a Foundry Local catalog model, including an exact version. 'latest' is not supported.",
      ).nullish(),
      "task": z.string().describe(
        "Inference task, such as chat-completion or automatic-speech-recognition.",
      ).nullish(),
      "source": z.looseObject({
        "kind": z.union([z.string(), z.literal("AzureML")]).describe(
          "The custom source type. Known values: AzureML.",
        ).nullish(),
        "assetId": z.string().describe(
          "Asset ID of a private model registered on the cluster, including an exact version. `compute` and `runtime` are inferred if omitted and must match the model if set. Omit `task`.",
        ).nullish(),
        "registry": z.string().describe(
          "Registry name, not a URL or resource ID. Case-insensitive.",
        ).nullish(),
        "model": z.string().describe(
          "Model name in the registry. Case-sensitive.",
        ).nullish(),
        "tag": z.string().describe(
          "Model version, or 'latest' for the newest version when deployed.",
        ).nullish(),
      }).describe("Where the model comes from.").nullish(),
      "format": z.string().describe("API format. Known values: OpenAI.")
        .nullish(),
      "modelName": z.string().describe("MaaS model name, for example 'gpt-4o'.")
        .nullish(),
      "modelVersion": z.string().describe(
        "MaaS model version, for example '2024-08-06'.",
      ).nullish(),
      "backendRef": z.string().describe(
        "Name of a MaaS backend configured on the cluster. Cannot be changed after creation. Set at create; cannot change.",
      ).nullish(),
      "maasDeploymentName": z.string().describe(
        "Name of the MaaS deployment. Cannot be changed after creation. Set at create; cannot change.",
      ).nullish(),
      "sku": MaasSkuInput.describe("SKU for the MaaS deployment.").nullish(),
    }).describe(
      "The model to serve. Can be changed with PUT after creation, but not to or from a `Maas` model.",
    ).nullish(),
    "compute": z.string().describe(
      "Compute type. Required when it cannot be derived from the model; if set, it must match the model. Returned only when set; the compute type in use is in `status.effectiveCompute`. Known values: Cpu, Gpu.",
    ).nullish(),
    "workloadType": z.string().describe(
      "Inference workload type. Defaults to `Generative`. Cannot be changed after creation. Known values: Generative, Predictive. Set at create; cannot change.",
    ).nullish(),
    "runtime": z.string().describe(
      "Inference runtime. Required when it cannot be derived from the model; if set, it must match the model. Returned only when set; the runtime in use is in `status.effectiveRuntime`. Known values: OnnxGenai, Vllm, Maas.",
    ).nullish(),
    "displayName": z.string().describe("Human-readable deployment name.")
      .nullish(),
    "replicas": z.number().int().describe("Number of replicas. Defaults to 1.")
      .nullish(),
    "vllmConfig": VllmConfigInput.describe(
      "vLLM settings. Used only when `runtime` is `Vllm`.",
    ).nullish(),
    "resources": ResourceRequirementsInput.describe(
      "Resource requests and limits for each replica.",
    ).nullish(),
    "tolerations": z.array(TolerationInput).describe(
      "Tolerations that allow replicas to run on tainted nodes.",
    ).nullish(),
    "nodeSelector": z.record(z.string(), z.string().nullable()).describe(
      "Node labels that replicas must be scheduled on.",
    ).nullish(),
    "endpoint": z.object({
      "exposure": z.string().describe(
        "Where the endpoint is reachable from. Known values: Internal, External, None.",
      ).nullish(),
      "host": z.string().describe("Hostname the endpoint is served on.")
        .nullish(),
      "path": z.string().describe(
        "URL path override for the endpoint. If omitted, the endpoint is served under the deployment name and this property stays unset.",
      ).nullish(),
      "rewritePath": z.string().describe(
        "Path that incoming requests are rewritten to.",
      ).nullish(),
    }).describe("Inference endpoint configuration.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Custom Location of the Arc-enabled Kubernetes cluster. Cannot be changed after creation. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.FoundryLocal/modelsServices/modelDeployments. Registered at `@swamp/azure/foundrylocal/models-service-model-deployment`. */
export const model = {
  type: "@swamp/azure/foundrylocal/models-service-model-deployment",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.FoundryLocal/modelsServices/modelDeployments as last read from Azure",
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
        "A models-service-model-deployment found by list, named from its ARM ID",
      schema: ModelDeployment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the models-service-model-deployment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ModelDeployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the models-service-model-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ModelDeployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ModelDeployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List models-service-model-deployment resources; each is stored as an item named from its ARM ID. Operations: listByModelsService.",
      arguments: z.object({
        listOperation: z.enum(["listByModelsService"]).default(
          "listByModelsService",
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
