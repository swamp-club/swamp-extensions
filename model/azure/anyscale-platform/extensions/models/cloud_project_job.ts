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

// Auto-generated extension model for @swamp/azure/anyscale-platform/cloud-project-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Anyscale.Platform/clouds/projects/jobs.
 *
 * A job that runs a workload in an Anyscale project.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/projects/{projectName}/jobs/{jobName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/projects/{projectName}/jobs/{jobName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/projects/{projectName}/jobs/{jobName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/projects/{projectName}/jobs/{jobName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/projects/{projectName}/jobs",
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
    "resourceType": "clouds/projects/jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/projects/{projectName}/jobs/{jobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudName": "cloudName",
      "projectName": "projectName",
      "jobName": "name",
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

const JobConfigInput = z.object({
  "imageUri": z.string().describe(
    "The Ray container image reference to use for the job, such as registry/repository:tag or registry/repository@sha256:digest.",
  ).nullish(),
  "computeConfig": ComputeConfigSpecOrReferenceInput.describe(
    "The compute configuration for the job, either the name of predefined compute config or an inline compute configs object.",
  ).nullish(),
  "entrypoint": z.string().describe(
    "Command that will be run to execute the job, e.g. 'python main.py'.",
  ).nullish(),
  "workingDir": z.string().describe(
    "The remote archive location where your code will run, such as an abfss://, s3://, gs://, or https:// path.",
  ).nullish(),
  "pyModules": z.array(z.string()).describe(
    "Remote locations of Python modules to install along with the runtime environment.",
  ).nullish(),
  "pipRequirements": z.array(z.string()).describe(
    "Pip package requirements to install on top of the image, such as package names, version specifiers, or requirements-file arguments.",
  ).nullish(),
  "envVars": z.unknown().describe("Environment variables to set.").nullish(),
  "maxRetries": z.number().int().describe(
    "Maximum number of times the job will be retried before being marked failed.",
  ).nullish(),
  "timeout": z.string().describe("The timeout in seconds for each job run.")
    .nullish(),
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

const JobConfigCreate: z.ZodType = z.object({
  "imageUri": z.string().nullish(),
  "computeConfig": ComputeConfigSpecOrReferenceCreate.nullish(),
  "entrypoint": z.string().nullish(),
  "workingDir": z.string().nullish(),
  "pyModules": z.array(z.string()).nullish(),
  "pipRequirements": z.array(z.string()).nullish(),
  "envVars": z.unknown().nullish(),
  "maxRetries": z.number().int().nullish(),
  "timeout": z.string().nullish(),
});

const JobPropertiesCreate: z.ZodType = z.object({
  "config": JobConfigCreate.nullish(),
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

const JobConfigUpdate: z.ZodType = z.object({
  "imageUri": z.string().nullish(),
  "computeConfig": ComputeConfigSpecOrReferenceUpdate.nullish(),
  "entrypoint": z.string().nullish(),
  "workingDir": z.string().nullish(),
  "pyModules": z.array(z.string()).nullish(),
  "pipRequirements": z.array(z.string()).nullish(),
  "envVars": z.unknown().nullish(),
  "maxRetries": z.number().int().nullish(),
  "timeout": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "config": JobConfigUpdate.nullish(),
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

const JobConfig = z.looseObject({
  "imageUri": z.string().describe(
    "The Ray container image reference to use for the job, such as registry/repository:tag or registry/repository@sha256:digest.",
  ).nullish(),
  "computeConfig": ComputeConfigSpecOrReference.describe(
    "The compute configuration for the job, either the name of predefined compute config or an inline compute configs object.",
  ).nullish(),
  "entrypoint": z.string().describe(
    "Command that will be run to execute the job, e.g. 'python main.py'.",
  ).nullish(),
  "workingDir": z.string().describe(
    "The remote archive location where your code will run, such as an abfss://, s3://, gs://, or https:// path.",
  ).nullish(),
  "pyModules": z.array(z.string()).describe(
    "Remote locations of Python modules to install along with the runtime environment.",
  ).nullish(),
  "pipRequirements": z.array(z.string()).describe(
    "Pip package requirements to install on top of the image, such as package names, version specifiers, or requirements-file arguments.",
  ).nullish(),
  "envVars": z.unknown().describe("Environment variables to set.").nullish(),
  "maxRetries": z.number().int().describe(
    "Maximum number of times the job will be retried before being marked failed.",
  ).nullish(),
  "timeout": z.string().describe("The timeout in seconds for each job run.")
    .nullish(),
});

const JobProperties = z.looseObject({
  "config": JobConfig.describe("The configuration for the job.").nullish(),
  "state": z.string().describe("The current state of the job.").nullish(),
  "url": z.string().describe(
    "The URL to the job overview page in the Anyscale console.",
  ).nullish(),
  "provisioningState": z.union([z.string(), z.string()]).describe(
    "The provisioning state of the job.",
  ).nullish(),
});

const Job = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the job.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": JobProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": JobPropertiesCreate.nullish(),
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
    "Name of the cloud-project-job (path parameter jobName).",
  ).optional(),
  "properties": z.object({
    "config": JobConfigInput.describe("The configuration for the job.")
      .nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Anyscale.Platform/clouds/projects/jobs. Registered at `@swamp/azure/anyscale-platform/cloud-project-job`. */
export const model = {
  type: "@swamp/azure/anyscale-platform/cloud-project-job",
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
        "Anyscale.Platform/clouds/projects/jobs as last read from Azure",
      schema: Job,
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
      description: "A cloud-project-job found by list, named from its ARM ID",
      schema: Job,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-project-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-project-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-project-job resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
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
