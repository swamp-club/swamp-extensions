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

// Auto-generated extension model for @swamp/azure/anyscale-platform/cloud-project-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Anyscale.Platform/clouds/projects/services.
 *
 * An Anyscale service that serves Ray Serve applications.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/projects/{projectName}/services/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/projects/{projectName}/services/{serviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/projects/{projectName}/services/{serviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/projects/{projectName}/services/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/projects/{projectName}/services",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Anyscale.Platform",
    "resourceType": "clouds/projects/services",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/projects/{projectName}/services/{serviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudName": "cloudName",
      "projectName": "projectName",
      "serviceName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const LogicalResourcesInput = z.object({
  "cpu": z.number().int().describe("Number of CPUs in this node type.")
    .nullish(),
  "gpu": z.number().int().describe("Number of GPUs in this node type.")
    .nullish(),
  "memory": z.number().int().describe(
    "Amount of memory to allocate to the Python worker.",
  ).nullish(),
  "objectStoreMemory": z.number().int().describe(
    "The amount of memory in bytes allocated for the Ray object store on this node.",
  ).nullish(),
  "customResources": z.unknown().describe(
    "Custom resources for this node to be used by Ray autoscaler.",
  ).nullish(),
});

const PhysicalResourcesInput = z.object({
  "cpu": z.number().int().describe("Number of CPUs to allocate.").nullish(),
  "gpu": z.number().int().describe("Number of GPUs to allocate.").nullish(),
  "memory": z.number().int().describe("Amount of memory in bytes to allocate.")
    .nullish(),
  "tpu": z.number().int().describe("Number of TPUs to allocate.").nullish(),
  "accelerator": z.string().describe(
    "Type of accelerator (e.g., 'T4', 'L4', 'H100').",
  ).nullish(),
  "cpuArchitecture": z.string().describe(
    "CPU architecture type. Known values: x86_64, arm64.",
  ).nullish(),
});

const NodeTypeInput = z.object({
  "name": z.string().describe("Unique name of this node group."),
  "instanceType": z.string().describe(
    "The cloud provider instance type to use for this node. Optional when using requiredResources.",
  ).nullish(),
  "resources": LogicalResourcesInput.describe(
    "Declaration of logical node resources for Ray.",
  ).nullish(),
  "requiredResources": PhysicalResourcesInput.describe(
    "Required resources for compute node type which specifies the actual CPU, memory, and GPU resources that should be allocated for this node type.",
  ).nullish(),
  "labels": z.unknown().describe(
    "Labels to associate the node with for Ray scheduling purposes.",
  ).nullish(),
  "requiredLabels": z.unknown().describe(
    "Required labels that must be present on the node for node (pod) scheduling purposes.",
  ).nullish(),
  "advancedInstanceConfig": z.string().describe(
    "Advanced configurations for this compute node type to pass to the cloud provider when launching this instance.",
  ).nullish(),
  "flags": z.unknown().describe(
    "A set of advanced node-level flags that can be used to configure a particular workload.",
  ).nullish(),
});

const WorkerNodeInput = z.object({
  "name": z.string().describe("Unique name of this node group."),
  "instanceType": z.string().describe(
    "The cloud provider instance type to use for this node. Optional when using requiredResources.",
  ).nullish(),
  "resources": LogicalResourcesInput.describe(
    "Declaration of logical node resources for Ray.",
  ).nullish(),
  "requiredResources": PhysicalResourcesInput.describe(
    "Required resources for compute node type which specifies the actual CPU, memory, and GPU resources that should be allocated for this node type.",
  ).nullish(),
  "labels": z.unknown().describe(
    "Labels to associate the node with for Ray scheduling purposes.",
  ).nullish(),
  "requiredLabels": z.unknown().describe(
    "Required labels that must be present on the node for node (pod) scheduling purposes.",
  ).nullish(),
  "advancedInstanceConfig": z.string().describe(
    "Advanced configurations for this compute node type to pass to the cloud provider when launching this instance.",
  ).nullish(),
  "flags": z.unknown().describe(
    "A set of advanced node-level flags that can be used to configure a particular workload.",
  ).nullish(),
  "minNodes": z.number().int().describe(
    "Minimum number of nodes of this type that will be kept running in the cluster.",
  ).nullish(),
  "maxNodes": z.number().int().describe(
    "Maximum number of nodes of this type that can be running in the cluster.",
  ).nullish(),
  "marketType": z.string().describe(
    "Market type of the instances. Known values: ON_DEMAND, SPOT, PREFER_SPOT.",
  ).nullish(),
});

const ComputeConfigSpecOptionInput = z.object({
  "cloudResourceNames": z.array(z.string()).describe(
    "The resource IDs of the cloud resources to use for this compute config under the Anyscale cloud to launch the cluster. If not specified, all cloud resources will be used.",
  ).nullish(),
  "headNode": NodeTypeInput.describe("The node type to use for the head node."),
  "workerNodes": z.array(WorkerNodeInput).describe(
    "The node types to use for the worker nodes.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    'The availability zones that sessions are allowed to be launched in, e.g. "eastus-1". If not specified or "any" is provided as the option, any AZ may be used. If "any" is provided, it must be the only item in the list.',
  ).nullish(),
  "advancedInstanceConfig": z.string().describe(
    "Advanced configurations for this deployment compute config to pass to the cloud provider when launching this instance.",
  ).nullish(),
  "flags": z.unknown().describe(
    "A set of advanced cluster-level flags that can be used to configure a particular workload.",
  ).nullish(),
});

const ComputeConfigSpecInput = z.object({
  "options": z.array(ComputeConfigSpecOptionInput).describe(
    "A list of the compute config options.",
  ).nullish(),
});

const ComputeConfigSpecOrReferenceInput = z.object({
  "spec": ComputeConfigSpecInput.describe("The inlined compute config spec.")
    .nullish(),
  "computeConfigName": z.string().describe(
    "The resource ID of an existing predefined compute config.",
  ).nullish(),
});

const TracingConfigInput = z.object({
  "enabled": z.boolean().describe(
    "Whether tracing is enabled. If enabled and no exporterImportPath is defined, the default tracing exporter will be used. Defaults to true.",
  ).nullish(),
  "exporterImportPath": z.string().describe(
    "Custom tracing exporter import path. Should be of the form 'module.submodule.export_tracing'.",
  ).nullish(),
  "samplingRatio": z.number().describe(
    "The sampling ratio for tracing (0.0 to 1.0). Reducing the ratio minimizes serving latency and storage overhead. Defaults to 1.0.",
  ).nullish(),
});

const RayGcsExternalStorageConfigInput = z.object({
  "address": z.string().describe(
    "Address of the external storage (e.g., Redis). Must be accessible from instances in the cloud.",
  ).nullish(),
  "certificatePath": z.string().describe(
    "Path to the TLS certificate file to use for authentication when using secure connections. Defaults to the cloud-wide configuration.",
  ).nullish(),
});

const ServiceDeploymentConfigInput = z.object({
  "description": z.string().describe("Optional description of the service.")
    .nullish(),
  "computeConfig": ComputeConfigSpecOrReferenceInput.describe(
    "The compute config to use for the service.",
  ).nullish(),
  "imageUri": z.string().describe(
    "The container image reference to use for the service, such as registry/repository:tag or registry/repository@sha256:digest.",
  ).nullish(),
  "applications": z.array(z.unknown()).describe(
    "List of Ray Serve applications to run. At least one application must be specified. Each application must include an 'importPath'. See https://docs.ray.io/en/latest/serve/production-guide/config.html for the Ray Serve config format.",
  ).nullish(),
  "rolloutStrategy": z.string().describe(
    "The deployment rollout strategy. Defaults to Rollout. Known values: Rollout, InPlace, MultiVersion.",
  ).nullish(),
  "version": z.string().describe(
    "The version identifier for this deployment. Auto-generated if not provided.",
  ).nullish(),
  "canaryPercent": z.number().int().describe(
    "The percentage of traffic to route to the canary version during rollout (0-100). If not set, the service will automatically roll out.",
  ).nullish(),
  "maxSurgePercent": z.number().int().describe(
    "The maximum percentage of excess capacity allowed during rollout (0-100).",
  ).nullish(),
  "autoCompleteRollout": z.boolean().describe(
    "Whether to automatically complete the rollout when the canary version reaches 100% traffic. Defaults to true.",
  ).nullish(),
  "trafficPercent": z.number().int().describe(
    "The traffic percentage for this version in a multi-version deployment (0-100). All version weights must sum to 100.",
  ).nullish(),
  "httpConfig": z.unknown().describe("HTTP protocol configuration.").nullish(),
  "grpcConfig": z.unknown().describe("gRPC protocol configuration.").nullish(),
  "maxUptimeTimeoutSec": z.number().int().describe(
    "Auto-termination timeout in seconds. The service will be unconditionally terminated after this period. Setting to 0 disables auto-termination (default).",
  ).nullish(),
  "envVars": z.unknown().describe(
    "Environment variables to set on the service cluster.",
  ).nullish(),
  "tracingConfig": TracingConfigInput.describe(
    "Tracing configuration for distributed tracing.",
  ).nullish(),
  "rayGcsExternalStorageConfig": RayGcsExternalStorageConfigInput.describe(
    "External storage configuration for Ray GCS head node fault tolerance. If populated, head node fault tolerance will be enabled.",
  ).nullish(),
  "connectionIds": z.array(z.string()).describe(
    "List of connection IDs to associate with the service for third-party integrations.",
  ).nullish(),
});

const LogicalResourcesCreate: z.ZodType = z.object({
  "cpu": z.number().int().nullish(),
  "gpu": z.number().int().nullish(),
  "memory": z.number().int().nullish(),
  "objectStoreMemory": z.number().int().nullish(),
  "customResources": z.unknown().nullish(),
});

const PhysicalResourcesCreate: z.ZodType = z.object({
  "cpu": z.number().int().nullish(),
  "gpu": z.number().int().nullish(),
  "memory": z.number().int().nullish(),
  "tpu": z.number().int().nullish(),
  "accelerator": z.string().nullish(),
  "cpuArchitecture": z.string().nullish(),
});

const NodeTypeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "instanceType": z.string().nullish(),
  "resources": LogicalResourcesCreate.nullish(),
  "requiredResources": PhysicalResourcesCreate.nullish(),
  "labels": z.unknown().nullish(),
  "requiredLabels": z.unknown().nullish(),
  "advancedInstanceConfig": z.string().nullish(),
  "flags": z.unknown().nullish(),
});

const WorkerNodeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "instanceType": z.string().nullish(),
  "resources": LogicalResourcesCreate.nullish(),
  "requiredResources": PhysicalResourcesCreate.nullish(),
  "labels": z.unknown().nullish(),
  "requiredLabels": z.unknown().nullish(),
  "advancedInstanceConfig": z.string().nullish(),
  "flags": z.unknown().nullish(),
  "minNodes": z.number().int().nullish(),
  "maxNodes": z.number().int().nullish(),
  "marketType": z.string().nullish(),
});

const ComputeConfigSpecOptionCreate: z.ZodType = z.object({
  "cloudResourceNames": z.array(z.string()).nullish(),
  "headNode": NodeTypeCreate.nullish(),
  "workerNodes": z.array(WorkerNodeCreate).nullish(),
  "zones": z.array(z.string()).nullish(),
  "advancedInstanceConfig": z.string().nullish(),
  "flags": z.unknown().nullish(),
});

const ComputeConfigSpecCreate: z.ZodType = z.object({
  "options": z.array(ComputeConfigSpecOptionCreate).nullish(),
});

const ComputeConfigSpecOrReferenceCreate: z.ZodType = z.object({
  "spec": ComputeConfigSpecCreate.nullish(),
  "computeConfigName": z.string().nullish(),
});

const TracingConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "exporterImportPath": z.string().nullish(),
  "samplingRatio": z.number().nullish(),
});

const RayGcsExternalStorageConfigCreate: z.ZodType = z.object({
  "address": z.string().nullish(),
  "certificatePath": z.string().nullish(),
});

const ServiceDeploymentConfigCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "computeConfig": ComputeConfigSpecOrReferenceCreate.nullish(),
  "imageUri": z.string().nullish(),
  "applications": z.array(z.unknown()).nullish(),
  "rolloutStrategy": z.string().nullish(),
  "version": z.string().nullish(),
  "canaryPercent": z.number().int().nullish(),
  "maxSurgePercent": z.number().int().nullish(),
  "autoCompleteRollout": z.boolean().nullish(),
  "trafficPercent": z.number().int().nullish(),
  "httpConfig": z.unknown().nullish(),
  "grpcConfig": z.unknown().nullish(),
  "maxUptimeTimeoutSec": z.number().int().nullish(),
  "envVars": z.unknown().nullish(),
  "tracingConfig": TracingConfigCreate.nullish(),
  "rayGcsExternalStorageConfig": RayGcsExternalStorageConfigCreate.nullish(),
  "connectionIds": z.array(z.string()).nullish(),
});

const ServicePropertiesCreate: z.ZodType = z.object({
  "deploymentConfig": ServiceDeploymentConfigCreate.nullish(),
});

const LogicalResourcesUpdate: z.ZodType = z.object({
  "cpu": z.number().int().nullish(),
  "gpu": z.number().int().nullish(),
  "memory": z.number().int().nullish(),
  "objectStoreMemory": z.number().int().nullish(),
  "customResources": z.unknown().nullish(),
});

const PhysicalResourcesUpdate: z.ZodType = z.object({
  "cpu": z.number().int().nullish(),
  "gpu": z.number().int().nullish(),
  "memory": z.number().int().nullish(),
  "tpu": z.number().int().nullish(),
  "accelerator": z.string().nullish(),
  "cpuArchitecture": z.string().nullish(),
});

const NodeTypeUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "instanceType": z.string().nullish(),
  "resources": LogicalResourcesUpdate.nullish(),
  "requiredResources": PhysicalResourcesUpdate.nullish(),
  "labels": z.unknown().nullish(),
  "requiredLabels": z.unknown().nullish(),
  "advancedInstanceConfig": z.string().nullish(),
  "flags": z.unknown().nullish(),
});

const WorkerNodeUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "instanceType": z.string().nullish(),
  "resources": LogicalResourcesUpdate.nullish(),
  "requiredResources": PhysicalResourcesUpdate.nullish(),
  "labels": z.unknown().nullish(),
  "requiredLabels": z.unknown().nullish(),
  "advancedInstanceConfig": z.string().nullish(),
  "flags": z.unknown().nullish(),
  "minNodes": z.number().int().nullish(),
  "maxNodes": z.number().int().nullish(),
  "marketType": z.string().nullish(),
});

const ComputeConfigSpecOptionUpdate: z.ZodType = z.object({
  "cloudResourceNames": z.array(z.string()).nullish(),
  "headNode": NodeTypeUpdate.nullish(),
  "workerNodes": z.array(WorkerNodeUpdate).nullish(),
  "zones": z.array(z.string()).nullish(),
  "advancedInstanceConfig": z.string().nullish(),
  "flags": z.unknown().nullish(),
});

const ComputeConfigSpecUpdate: z.ZodType = z.object({
  "options": z.array(ComputeConfigSpecOptionUpdate).nullish(),
});

const ComputeConfigSpecOrReferenceUpdate: z.ZodType = z.object({
  "spec": ComputeConfigSpecUpdate.nullish(),
  "computeConfigName": z.string().nullish(),
});

const TracingConfigUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "exporterImportPath": z.string().nullish(),
  "samplingRatio": z.number().nullish(),
});

const RayGcsExternalStorageConfigUpdate: z.ZodType = z.object({
  "address": z.string().nullish(),
  "certificatePath": z.string().nullish(),
});

const ServiceDeploymentConfigUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "computeConfig": ComputeConfigSpecOrReferenceUpdate.nullish(),
  "imageUri": z.string().nullish(),
  "applications": z.array(z.unknown()).nullish(),
  "rolloutStrategy": z.string().nullish(),
  "version": z.string().nullish(),
  "canaryPercent": z.number().int().nullish(),
  "maxSurgePercent": z.number().int().nullish(),
  "autoCompleteRollout": z.boolean().nullish(),
  "trafficPercent": z.number().int().nullish(),
  "httpConfig": z.unknown().nullish(),
  "grpcConfig": z.unknown().nullish(),
  "maxUptimeTimeoutSec": z.number().int().nullish(),
  "envVars": z.unknown().nullish(),
  "tracingConfig": TracingConfigUpdate.nullish(),
  "rayGcsExternalStorageConfig": RayGcsExternalStorageConfigUpdate.nullish(),
  "connectionIds": z.array(z.string()).nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "deploymentConfig": ServiceDeploymentConfigUpdate.nullish(),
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

const LogicalResources = z.looseObject({
  "cpu": z.number().int().describe("Number of CPUs in this node type.")
    .nullish(),
  "gpu": z.number().int().describe("Number of GPUs in this node type.")
    .nullish(),
  "memory": z.number().int().describe(
    "Amount of memory to allocate to the Python worker.",
  ).nullish(),
  "objectStoreMemory": z.number().int().describe(
    "The amount of memory in bytes allocated for the Ray object store on this node.",
  ).nullish(),
  "customResources": z.unknown().describe(
    "Custom resources for this node to be used by Ray autoscaler.",
  ).nullish(),
});

const PhysicalResources = z.looseObject({
  "cpu": z.number().int().describe("Number of CPUs to allocate.").nullish(),
  "gpu": z.number().int().describe("Number of GPUs to allocate.").nullish(),
  "memory": z.number().int().describe("Amount of memory in bytes to allocate.")
    .nullish(),
  "tpu": z.number().int().describe("Number of TPUs to allocate.").nullish(),
  "accelerator": z.string().describe(
    "Type of accelerator (e.g., 'T4', 'L4', 'H100').",
  ).nullish(),
  "cpuArchitecture": z.string().describe("CPU architecture type.").nullish(),
});

const NodeType = z.looseObject({
  "name": z.string().describe("Unique name of this node group.").nullish(),
  "instanceType": z.string().describe(
    "The cloud provider instance type to use for this node. Optional when using requiredResources.",
  ).nullish(),
  "resources": LogicalResources.describe(
    "Declaration of logical node resources for Ray.",
  ).nullish(),
  "requiredResources": PhysicalResources.describe(
    "Required resources for compute node type which specifies the actual CPU, memory, and GPU resources that should be allocated for this node type.",
  ).nullish(),
  "labels": z.unknown().describe(
    "Labels to associate the node with for Ray scheduling purposes.",
  ).nullish(),
  "requiredLabels": z.unknown().describe(
    "Required labels that must be present on the node for node (pod) scheduling purposes.",
  ).nullish(),
  "advancedInstanceConfig": z.string().describe(
    "Advanced configurations for this compute node type to pass to the cloud provider when launching this instance.",
  ).nullish(),
  "flags": z.unknown().describe(
    "A set of advanced node-level flags that can be used to configure a particular workload.",
  ).nullish(),
});

const WorkerNode = z.looseObject({
  "name": z.string().describe("Unique name of this node group.").nullish(),
  "instanceType": z.string().describe(
    "The cloud provider instance type to use for this node. Optional when using requiredResources.",
  ).nullish(),
  "resources": LogicalResources.describe(
    "Declaration of logical node resources for Ray.",
  ).nullish(),
  "requiredResources": PhysicalResources.describe(
    "Required resources for compute node type which specifies the actual CPU, memory, and GPU resources that should be allocated for this node type.",
  ).nullish(),
  "labels": z.unknown().describe(
    "Labels to associate the node with for Ray scheduling purposes.",
  ).nullish(),
  "requiredLabels": z.unknown().describe(
    "Required labels that must be present on the node for node (pod) scheduling purposes.",
  ).nullish(),
  "advancedInstanceConfig": z.string().describe(
    "Advanced configurations for this compute node type to pass to the cloud provider when launching this instance.",
  ).nullish(),
  "flags": z.unknown().describe(
    "A set of advanced node-level flags that can be used to configure a particular workload.",
  ).nullish(),
  "minNodes": z.number().int().describe(
    "Minimum number of nodes of this type that will be kept running in the cluster.",
  ).nullish(),
  "maxNodes": z.number().int().describe(
    "Maximum number of nodes of this type that can be running in the cluster.",
  ).nullish(),
  "marketType": z.string().describe("Market type of the instances.").nullish(),
});

const ComputeConfigSpecOption = z.looseObject({
  "cloudResourceNames": z.array(z.string()).describe(
    "The resource IDs of the cloud resources to use for this compute config under the Anyscale cloud to launch the cluster. If not specified, all cloud resources will be used.",
  ).nullish(),
  "headNode": NodeType.describe("The node type to use for the head node.")
    .nullish(),
  "workerNodes": z.array(WorkerNode).describe(
    "The node types to use for the worker nodes.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    'The availability zones that sessions are allowed to be launched in, e.g. "eastus-1". If not specified or "any" is provided as the option, any AZ may be used. If "any" is provided, it must be the only item in the list.',
  ).nullish(),
  "advancedInstanceConfig": z.string().describe(
    "Advanced configurations for this deployment compute config to pass to the cloud provider when launching this instance.",
  ).nullish(),
  "flags": z.unknown().describe(
    "A set of advanced cluster-level flags that can be used to configure a particular workload.",
  ).nullish(),
});

const ComputeConfigSpec = z.looseObject({
  "options": z.array(ComputeConfigSpecOption).describe(
    "A list of the compute config options.",
  ).nullish(),
});

const ComputeConfigSpecOrReference = z.looseObject({
  "spec": ComputeConfigSpec.describe("The inlined compute config spec.")
    .nullish(),
  "computeConfigName": z.string().describe(
    "The resource ID of an existing predefined compute config.",
  ).nullish(),
});

const TracingConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether tracing is enabled. If enabled and no exporterImportPath is defined, the default tracing exporter will be used. Defaults to true.",
  ).nullish(),
  "exporterImportPath": z.string().describe(
    "Custom tracing exporter import path. Should be of the form 'module.submodule.export_tracing'.",
  ).nullish(),
  "samplingRatio": z.number().describe(
    "The sampling ratio for tracing (0.0 to 1.0). Reducing the ratio minimizes serving latency and storage overhead. Defaults to 1.0.",
  ).nullish(),
});

const RayGcsExternalStorageConfig = z.looseObject({
  "address": z.string().describe(
    "Address of the external storage (e.g., Redis). Must be accessible from instances in the cloud.",
  ).nullish(),
  "certificatePath": z.string().describe(
    "Path to the TLS certificate file to use for authentication when using secure connections. Defaults to the cloud-wide configuration.",
  ).nullish(),
});

const ServiceDeploymentConfig = z.looseObject({
  "description": z.string().describe("Optional description of the service.")
    .nullish(),
  "computeConfig": ComputeConfigSpecOrReference.describe(
    "The compute config to use for the service.",
  ).nullish(),
  "imageUri": z.string().describe(
    "The container image reference to use for the service, such as registry/repository:tag or registry/repository@sha256:digest.",
  ).nullish(),
  "applications": z.array(z.unknown()).describe(
    "List of Ray Serve applications to run. At least one application must be specified. Each application must include an 'importPath'. See https://docs.ray.io/en/latest/serve/production-guide/config.html for the Ray Serve config format.",
  ).nullish(),
  "rolloutStrategy": z.string().describe(
    "The deployment rollout strategy. Defaults to Rollout.",
  ).nullish(),
  "version": z.string().describe(
    "The version identifier for this deployment. Auto-generated if not provided.",
  ).nullish(),
  "canaryPercent": z.number().int().describe(
    "The percentage of traffic to route to the canary version during rollout (0-100). If not set, the service will automatically roll out.",
  ).nullish(),
  "maxSurgePercent": z.number().int().describe(
    "The maximum percentage of excess capacity allowed during rollout (0-100).",
  ).nullish(),
  "autoCompleteRollout": z.boolean().describe(
    "Whether to automatically complete the rollout when the canary version reaches 100% traffic. Defaults to true.",
  ).nullish(),
  "trafficPercent": z.number().int().describe(
    "The traffic percentage for this version in a multi-version deployment (0-100). All version weights must sum to 100.",
  ).nullish(),
  "httpConfig": z.unknown().describe("HTTP protocol configuration.").nullish(),
  "grpcConfig": z.unknown().describe("gRPC protocol configuration.").nullish(),
  "maxUptimeTimeoutSec": z.number().int().describe(
    "Auto-termination timeout in seconds. The service will be unconditionally terminated after this period. Setting to 0 disables auto-termination (default).",
  ).nullish(),
  "envVars": z.unknown().describe(
    "Environment variables to set on the service cluster.",
  ).nullish(),
  "tracingConfig": TracingConfig.describe(
    "Tracing configuration for distributed tracing.",
  ).nullish(),
  "rayGcsExternalStorageConfig": RayGcsExternalStorageConfig.describe(
    "External storage configuration for Ray GCS head node fault tolerance. If populated, head node fault tolerance will be enabled.",
  ).nullish(),
  "connectionIds": z.array(z.string()).describe(
    "List of connection IDs to associate with the service for third-party integrations.",
  ).nullish(),
});

const ServiceVersionDetail = z.looseObject({
  "version": z.string().describe("The version string identifier.").nullish(),
  "weight": z.number().int().describe(
    "The target percentage of traffic sent to this version (0-100).",
  ).nullish(),
  "currentWeight": z.number().int().describe(
    "The current percentage of traffic sent to this version (0-100).",
  ).nullish(),
  "currentState": z.string().describe("The current state of this version.")
    .nullish(),
  "imageUri": z.string().describe(
    "The container image reference used by this version, such as registry/repository:tag or registry/repository@sha256:digest.",
  ).nullish(),
  "computeConfig": ComputeConfigSpecOrReference.describe(
    "The ID of the compute configuration used by this version.",
  ).nullish(),
  "applications": z.array(z.unknown()).describe(
    "List of Ray Serve applications for this version.",
  ).nullish(),
  "rayGcsExternalStorageConfig": RayGcsExternalStorageConfig.describe(
    "External storage configuration for Ray GCS head node fault tolerance. If populated, head node fault tolerance will be enabled.",
  ).nullish(),
  "tracingConfig": TracingConfig.describe(
    "Tracing configuration for distributed tracing.",
  ).nullish(),
  "createdAt": z.string().describe("The time this version was created.")
    .nullish(),
});

const ServiceProperties = z.looseObject({
  "deploymentConfig": ServiceDeploymentConfig.describe(
    "Deployment config of the Anyscale service.",
  ).nullish(),
  "currentState": z.string().describe(
    "The current running state of the service.",
  ).nullish(),
  "hostname": z.string().describe("The hostname of the service endpoint.")
    .nullish(),
  "baseUrl": z.string().describe("The base URL of the service endpoint.")
    .nullish(),
  "autoRolloutEnabled": z.boolean().describe(
    "Whether the service has auto-rollout enabled.",
  ).nullish(),
  "primaryVersion": ServiceVersionDetail.describe(
    "The primary (stable) version of the service. If the service is terminated, this refers to the most recently active version.",
  ).nullish(),
  "canaryVersion": ServiceVersionDetail.describe(
    "The canary version of the service. Present only during a rolling out state.",
  ).nullish(),
  "url": z.string().describe(
    "The URL link to the service in the Anyscale console.",
  ).nullish(),
  "provisioningState": z.union([z.string(), z.string()]).describe(
    "The provisioning state of the Anyscale service.",
  ).nullish(),
});

const Service = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Anyscale service.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ServiceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ServicePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "cloudName": z.string().describe("Path parameter cloudName.").optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the cloud-project-service (path parameter serviceName).",
  ).optional(),
  "properties": z.object({
    "deploymentConfig": ServiceDeploymentConfigInput.describe(
      "Deployment config of the Anyscale service.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Anyscale.Platform/clouds/projects/services. Registered at `@swamp/azure/anyscale-platform/cloud-project-service`. */
export const model = {
  type: "@swamp/azure/anyscale-platform/cloud-project-service",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, cloudName, projectName, name, properties",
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
        "Anyscale.Platform/clouds/projects/services as last read from Azure",
      schema: Service,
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
        "A cloud-project-service found by list, named from its ARM ID",
      schema: Service,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-project-service, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-project-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-project-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
          "listByResourceGroup",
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
