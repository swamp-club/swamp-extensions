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

// Auto-generated extension model for @swamp/azure/cognitiveservices/account-managed-compute-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CognitiveServices/accounts/managedComputeDeployments.
 *
 * Cognitive Services account managed compute deployment, backed by managed compute (GPU) resources.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/managedComputeDeployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/managedComputeDeployments/{deploymentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/managedComputeDeployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/managedComputeDeployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/managedComputeDeployments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CognitiveServices",
    "resourceType": "accounts/managedComputeDeployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/managedComputeDeployments/{deploymentName}",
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
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
    "fieldVersions": [
      [
        "properties.gatedModelAccess",
        "2026-09-15-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GatedModelAccessPropertiesInput = z.object({
  "connectionId": z.string().describe(
    "The fully qualified Azure resource ID of the project connection used to authorize access to a gated model during deployment creation.",
  ),
});

const ManagedComputeDeploymentPropertiesInput = z.object({
  "model": z.string().describe(
    "AzureML Registry model asset URI. Required on creation; immutable after creation.\nExample: azureml://registries/{registry}/models/{model}/versions/{version} Set at create; cannot change.",
  ),
  "deploymentTemplate": z.string().describe(
    "Deployment template identifier. Optional on creation.\nAccepts an AzureML Registry deployment template URI or a project-scoped deployment template path for VmManagedCompute.\nExamples: azureml://registries/{registry}/deploymenttemplates/{template}/versions/{version}, projects/{project}/deploymentTemplates/{template}/versions/{version} Set at create; cannot change.",
  ).nullish(),
  "acceleratorType": z.string().describe(
    "Accelerator type (e.g., H100_80GB). Optional on creation; immutable after creation. Set at create; cannot change.",
  ).nullish(),
  "versionUpgradeOption": z.string().describe(
    "Template auto-upgrade policy. Defaults to OnceNewDefaultVersionAvailable. Known values: OnceNewDefaultVersionAvailable, OnceCurrentVersionExpired, NoAutoUpgrade. Set at create; cannot change.",
  ).nullish(),
  "gatedModelAccess": GatedModelAccessPropertiesInput.describe(
    "Configuration used to authorize access to a gated model during deployment creation. Set at create; cannot change.",
  ).nullish(),
  "computeId": z.string().describe(
    "Foundry compute ARM resource ID for VM-backed managed compute deployments. Required when sku.name is VmManagedCompute; immutable after creation. Set at create; cannot change.",
  ).nullish(),
  "priority": z.string().describe(
    "Scheduling priority for VM-backed managed compute deployments. Immutable after creation. Set at create; cannot change.",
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

const GatedModelAccessPropertiesCreate: z.ZodType = z.object({
  "connectionId": z.string().nullish(),
});

const ManagedComputeDeploymentPropertiesCreate: z.ZodType = z.object({
  "model": z.string().nullish(),
  "deploymentTemplate": z.string().nullish(),
  "acceleratorType": z.string().nullish(),
  "versionUpgradeOption": z.string().nullish(),
  "gatedModelAccess": GatedModelAccessPropertiesCreate.nullish(),
  "computeId": z.string().nullish(),
  "priority": z.string().nullish(),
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

const GatedModelAccessProperties = z.looseObject({
  "connectionId": z.string().describe(
    "The fully qualified Azure resource ID of the project connection used to authorize access to a gated model during deployment creation.",
  ).nullish(),
});

const ManagedComputeDeploymentProvisioningDetails = z.looseObject({
  "message": z.string().describe(
    "A human-readable status message from the last provisioning operation.",
  ).nullish(),
  "lastOperationTimestamp": z.string().describe(
    "Timestamp of the last provisioning operation.",
  ).nullish(),
});

const ManagedComputeDeploymentRoutes = z.looseObject({
  "chatCompletionsScoringPath": z.string().describe(
    "Relative path to the chat completions scoring endpoint.",
  ).nullish(),
  "swagger": z.string().describe(
    "Relative path to the Swagger/OpenAPI endpoint.",
  ).nullish(),
  "messagesApiScoringPath": z.string().describe(
    "Relative path to the messages API scoring endpoint.",
  ).nullish(),
});

const ManagedComputeDeploymentProperties = z.looseObject({
  "model": z.string().describe(
    "AzureML Registry model asset URI. Required on creation; immutable after creation.\nExample: azureml://registries/{registry}/models/{model}/versions/{version}",
  ).nullish(),
  "deploymentTemplate": z.string().describe(
    "Deployment template identifier. Optional on creation.\nAccepts an AzureML Registry deployment template URI or a project-scoped deployment template path for VmManagedCompute.\nExamples: azureml://registries/{registry}/deploymenttemplates/{template}/versions/{version}, projects/{project}/deploymentTemplates/{template}/versions/{version}",
  ).nullish(),
  "acceleratorType": z.string().describe(
    "Accelerator type (e.g., H100_80GB). Optional on creation; immutable after creation.",
  ).nullish(),
  "versionUpgradeOption": z.string().describe(
    "Template auto-upgrade policy. Defaults to OnceNewDefaultVersionAvailable.",
  ).nullish(),
  "gatedModelAccess": GatedModelAccessProperties.describe(
    "Configuration used to authorize access to a gated model during deployment creation.",
  ).nullish(),
  "capabilities": z.record(z.string(), z.string().nullable()).describe(
    'Deployment capabilities represented as key-value pairs.\nExample: { assetsV2: "true" }.',
  ).nullish(),
  "computeId": z.string().describe(
    "Foundry compute ARM resource ID for VM-backed managed compute deployments. Required when sku.name is VmManagedCompute; immutable after creation.",
  ).nullish(),
  "priority": z.string().describe(
    "Scheduling priority for VM-backed managed compute deployments. Immutable after creation.",
  ).nullish(),
  "acceleratorsPerInstance": z.number().int().describe(
    "Read-only. Number of accelerators (GPUs) consumed by each model instance, sourced from the deployment template.",
  ).nullish(),
  "totalAccelerators": z.number().int().describe(
    "Read-only. Total accelerators allocated: sku.capacity (instances) x acceleratorsPerInstance.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Read-only. Current provisioning state.",
  ).nullish(),
  "provisioningDetails": ManagedComputeDeploymentProvisioningDetails.describe(
    "Read-only. Status message and timestamp from the last provisioning operation.",
  ).nullish(),
  "routes": ManagedComputeDeploymentRoutes.describe(
    "Read-only. Inference route paths relative to the account endpoint. Populated when provisioningState is Succeeded.",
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

const ManagedComputeDeployment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the managed compute deployment associated with the Cognitive Services Account",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagedComputeDeploymentProperties.describe(
    "Properties of the Cognitive Services managed compute deployment.",
  ).nullish(),
  "sku": Sku.describe("The resource model definition representing SKU")
    .nullish(),
  "etag": z.string().describe("Resource Etag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ManagedComputeDeploymentPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
    "Name of the account-managed-compute-deployment (path parameter deploymentName).",
  ).optional(),
  "properties": ManagedComputeDeploymentPropertiesInput.describe(
    "Properties of the Cognitive Services managed compute deployment.",
  ).nullish(),
  "sku": SkuInput.describe("The resource model definition representing SKU")
    .nullish(),
});

/** Swamp extension model for Microsoft.CognitiveServices/accounts/managedComputeDeployments. Registered at `@swamp/azure/cognitiveservices/account-managed-compute-deployment`. */
export const model = {
  type: "@swamp/azure/cognitiveservices/account-managed-compute-deployment",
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
        "Microsoft.CognitiveServices/accounts/managedComputeDeployments as last read from Azure",
      schema: ManagedComputeDeployment,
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
        "A account-managed-compute-deployment found by list, named from its ARM ID",
      schema: ManagedComputeDeployment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-managed-compute-deployment, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified managed compute deployment associated with the Cognitive Services account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-managed-compute-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the specified managed compute deployment associated with the Cognitive Services account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the specified managed compute deployment associated with the Cognitive Services account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-managed-compute-deployment resources; each is stored as an item named from its ARM ID. Operations: list.",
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
