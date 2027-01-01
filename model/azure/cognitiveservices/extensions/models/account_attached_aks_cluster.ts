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

// Auto-generated extension model for @swamp/azure/cognitiveservices/account-attached-aks-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CognitiveServices/accounts/attachedAksClusters.
 *
 * An existing Azure Kubernetes Service cluster attached to a Cognitive Services account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/attachedAksClusters/{attachedAksClusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/attachedAksClusters/{attachedAksClusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/attachedAksClusters/{attachedAksClusterName}",
    "lro": false,
    "query": [
      {
        "arg": "clusterDisposition",
        "wire": "clusterDisposition",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/attachedAksClusters",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CognitiveServices",
    "resourceType": "accounts/attachedAksClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/attachedAksClusters/{attachedAksClusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "attachedAksClusterName": "name",
    },
    "knownApiVersions": [
      "2026-11-15-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AttachedAksClusterExtensionConfigurationInput = z.object({
  "rayVersion": z.string().describe(
    "Ray version used by the training extension.",
  ).nullish(),
});

const AttachedAksClusterExtensionProfileInput = z.object({
  "installationMode": z.string().describe(
    "Extension installation mode. Defaults to Managed.\nManual installation requires service enablement and an exact chart version. Known values: Managed, Manual.",
  ).nullish(),
  "version": z.string().describe(
    "Extension package version, or the exact chart version for Manual installation.",
  ).nullish(),
  "releaseTrain": z.string().describe("Extension package release train.")
    .nullish(),
  "useExistingKubeRayOperator": z.boolean().describe(
    "Whether to use an existing KubeRay operator instead of installing one.",
  ).nullish(),
  "configuration": AttachedAksClusterExtensionConfigurationInput.describe(
    "Supported extension configuration. Other Helm settings are service-managed.",
  ).nullish(),
});

const AttachedAksClusterPropertiesInput = z.object({
  "clusterResourceId": z.string().describe(
    "ARM resource ID of the existing AKS cluster. This value is immutable. Set at create; cannot change.",
  ),
  "capabilities": z.array(z.string()).describe(
    "The complete set of capabilities for this attachment, without duplicates.\nPUT replaces the set. foundryNative is added automatically unless aiManager\nis the only capability. After attach, the only supported change is adding\nkuberay; other changes return 409 Conflict and require detaching first.",
  ),
  "extensionProfile": AttachedAksClusterExtensionProfileInput.describe(
    "Configuration of the training extension on the attached cluster.",
  ).nullish(),
});

const AttachedAksClusterExtensionConfigurationCreate: z.ZodType = z.object({
  "rayVersion": z.string().nullish(),
});

const AttachedAksClusterExtensionProfileCreate: z.ZodType = z.object({
  "installationMode": z.string().nullish(),
  "version": z.string().nullish(),
  "releaseTrain": z.string().nullish(),
  "useExistingKubeRayOperator": z.boolean().nullish(),
  "configuration": AttachedAksClusterExtensionConfigurationCreate.nullish(),
});

const AttachedAksClusterPropertiesCreate: z.ZodType = z.object({
  "clusterResourceId": z.string().nullish(),
  "capabilities": z.array(z.string()).nullish(),
  "extensionProfile": AttachedAksClusterExtensionProfileCreate.nullish(),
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

const AttachedAksClusterExtensionConfiguration = z.looseObject({
  "rayVersion": z.string().describe(
    "Ray version used by the training extension.",
  ).nullish(),
});

const AttachedAksClusterExtensionProfile = z.looseObject({
  "installationMode": z.string().describe(
    "Extension installation mode. Defaults to Managed.\nManual installation requires service enablement and an exact chart version.",
  ).nullish(),
  "version": z.string().describe(
    "Extension package version, or the exact chart version for Manual installation.",
  ).nullish(),
  "releaseTrain": z.string().describe("Extension package release train.")
    .nullish(),
  "useExistingKubeRayOperator": z.boolean().describe(
    "Whether to use an existing KubeRay operator instead of installing one.",
  ).nullish(),
  "configuration": AttachedAksClusterExtensionConfiguration.describe(
    "Supported extension configuration. Other Helm settings are service-managed.",
  ).nullish(),
});

const AttachedAksClusterProjectBinding = z.looseObject({
  "projectId": z.string().describe("Identifier of the bound Foundry project.")
    .nullish(),
  "projectName": z.string().describe("Name of the bound Foundry project.")
    .nullish(),
  "namespace": z.string().describe(
    "Kubernetes namespace assigned to the project.",
  ).nullish(),
  "serviceAccountName": z.string().describe(
    "Kubernetes service account used by the project.",
  ).nullish(),
  "workloadIdentityClientId": z.string().describe(
    "Client ID of the project's workload identity.",
  ).nullish(),
  "allowedCapabilities": z.array(z.string()).describe(
    "Capabilities available to the project binding.",
  ).nullish(),
  "stage": z.string().describe("Current project binding stage.").nullish(),
  "message": z.string().describe("Details of the current binding state.")
    .nullish(),
  "kubeRayReady": z.boolean().describe(
    "Whether the binding is ready for KubeRay workloads.",
  ).nullish(),
  "foundryNativeReady": z.boolean().describe(
    "Whether the binding is ready for Foundry-native workloads.",
  ).nullish(),
});

const AttachedAksClusterIdentityStatus = z.looseObject({
  "resourceId": z.string().describe("ARM resource ID of the identity.")
    .nullish(),
  "clientId": z.string().describe("Identity client ID.").nullish(),
  "principalId": z.string().describe("Identity principal ID.").nullish(),
  "tenantId": z.string().describe("Identity tenant ID.").nullish(),
  "federatedIdentityCredentialResourceId": z.string().describe(
    "ARM resource ID of the federated identity credential.",
  ).nullish(),
  "kubernetesServiceAccountName": z.string().describe(
    "Kubernetes service account associated with the identity.",
  ).nullish(),
});

const AttachedAksClusterConnectorRegistration = z.looseObject({
  "registrationId": z.string().describe("Connector registration identifier.")
    .nullish(),
  "projectId": z.string().describe(
    "Project identifier associated with the registration.",
  ).nullish(),
  "attachmentName": z.string().describe("Name of the attachment.").nullish(),
  "projectLocation": z.string().describe(
    "Region associated with the connector registration.",
  ).nullish(),
  "endpoint": z.string().describe("Connector service endpoint.").nullish(),
  "tokenAudience": z.string().describe(
    "Authentication audience for the connector service.",
  ).nullish(),
  "connectorIdentityResourceId": z.string().describe(
    "ARM resource ID of the connector identity.",
  ).nullish(),
  "connectorClientId": z.string().describe("Connector identity client ID.")
    .nullish(),
  "connectorTenantId": z.string().describe("Connector identity tenant ID.")
    .nullish(),
});

const AttachedAksClusterCapabilityStatus = z.looseObject({
  "name": z.string().describe("Capability name.").nullish(),
  "ready": z.boolean().describe("Whether the capability is ready.").nullish(),
  "message": z.string().describe("Details of the capability's readiness.")
    .nullish(),
});

const AttachedAksClusterReadinessStatus = z.looseObject({
  "connectorReady": z.boolean().describe("Whether the connector is ready.")
    .nullish(),
  "capabilities": z.array(AttachedAksClusterCapabilityStatus).describe(
    "Readiness of individual capabilities.",
  ).nullish(),
  "blockers": z.array(z.string()).describe("Conditions preventing readiness.")
    .nullish(),
});

const AttachedAksClusterAccountIdentityStatus = z.looseObject({
  "resourceId": z.string().describe("ARM resource ID of the account identity.")
    .nullish(),
  "principalId": z.string().describe("Identity principal ID.").nullish(),
  "tenantId": z.string().describe("Identity tenant ID.").nullish(),
  "revision": z.number().int().describe("Identity revision.").nullish(),
});

const AttachedAksClusterRoleAssignmentStatus = z.looseObject({
  "contributorId": z.string().describe(
    "ARM resource ID of the contributor role assignment.",
  ).nullish(),
  "inferenceOperatorId": z.string().describe(
    "ARM resource ID of the inference operator role assignment.",
  ).nullish(),
  "status": z.string().describe("Current role assignment status.").nullish(),
});

const AttachedAksClusterAiManagerStatus = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the AI Manager integration.",
  ).nullish(),
  "message": z.string().describe("Details of the integration state.").nullish(),
  "attachmentIncarnation": z.string().describe(
    "Attachment incarnation associated with this integration.",
  ).nullish(),
  "resourceId": z.string().describe(
    "ARM resource ID of the AI Manager resource.",
  ).nullish(),
  "clusterResourceId": z.string().describe(
    "ARM resource ID of the AKS cluster.",
  ).nullish(),
  "ownerAccountId": z.string().describe(
    "ARM resource ID of the owning Cognitive Services account.",
  ).nullish(),
  "deletePolicy": z.string().describe(
    "Deletion policy for the underlying integration resource.",
  ).nullish(),
  "effectiveAccountIdentity": AttachedAksClusterAccountIdentityStatus.describe(
    "Account identity used by the integration.",
  ).nullish(),
  "roleAssignments": AttachedAksClusterRoleAssignmentStatus.describe(
    "Role assignment status for the integration.",
  ).nullish(),
  "dependencyEpoch": z.number().int().describe("Dependency tracking epoch.")
    .nullish(),
  "consumerState": z.string().describe(
    "Current integration consumer state, such as Invalid, Degraded, or Ready.",
  ).nullish(),
  "referenceAdmission": z.string().describe(
    "Whether new dependency references are admitted, such as Open or Closed.",
  ).nullish(),
  "dependentDeploymentCount": z.number().int().describe(
    "Number of deployments that depend on the integration.",
  ).nullish(),
});

const AttachedAksClusterIntegrationResourceStatus = z.looseObject({
  "resourceId": z.string().describe(
    "ARM resource ID of the integration resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the integration resource.",
  ).nullish(),
  "message": z.string().describe("Details of the integration state.").nullish(),
});

const AttachedAksClusterHealthComponent = z.looseObject({
  "name": z.string().describe("Component name.").nullish(),
  "state": z.string().describe("Evaluated component health.").nullish(),
  "message": z.string().describe("Details of the component's health.")
    .nullish(),
  "lastObservedAtUtc": z.string().describe(
    "Time at which component health was last observed.",
  ).nullish(),
});

const AttachedAksClusterHealthReason = z.looseObject({
  "code": z.string().describe("Machine-readable health reason code.").nullish(),
  "component": z.string().describe("Component associated with the reason.")
    .nullish(),
  "message": z.string().describe("Description of the health condition.")
    .nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action for the health condition.",
  ).nullish(),
});

const AttachedAksClusterHealthStatus = z.looseObject({
  "state": z.string().describe("Overall attachment health.").nullish(),
  "summary": z.string().describe("Summary of the evaluated health.").nullish(),
  "lastObservedAtUtc": z.string().describe(
    "Time at which health was last observed.",
  ).nullish(),
  "newWorkAdmissionAllowed": z.boolean().describe(
    "Whether the attachment can admit new workloads.",
  ).nullish(),
  "components": z.array(AttachedAksClusterHealthComponent).describe(
    "Health of individual attachment components.",
  ).nullish(),
  "reasons": z.array(AttachedAksClusterHealthReason).describe(
    "Reasons contributing to the evaluated health.",
  ).nullish(),
});

const AttachedAksClusterStatus = z.looseObject({
  "stage": z.string().describe("Current attachment provisioning stage.")
    .nullish(),
  "clusterResourceId": z.string().describe(
    "ARM resource ID of the attached AKS cluster.",
  ).nullish(),
  "providerOperationId": z.string().describe(
    "Identifier of an underlying provider operation, when present.",
  ).nullish(),
  "message": z.string().describe("Details of the current attachment state.")
    .nullish(),
  "identity": AttachedAksClusterIdentityStatus.describe(
    "Identity provisioned for training on the attached cluster.",
  ).nullish(),
  "connectorRegistration": AttachedAksClusterConnectorRegistration.describe(
    "Connector registration associated with the attachment.",
  ).nullish(),
  "observedGeneration": z.number().int().describe(
    "Attachment generation observed by the connector.",
  ).nullish(),
  "connectorObservedAtUtc": z.string().describe(
    "Time at which the connector was last observed.",
  ).nullish(),
  "readiness": AttachedAksClusterReadinessStatus.describe(
    "Connector and capability readiness.",
  ).nullish(),
  "aiManager": AttachedAksClusterAiManagerStatus.describe(
    "Status of the AI Manager integration.",
  ).nullish(),
  "extension": AttachedAksClusterIntegrationResourceStatus.describe(
    "Status of the training extension resource.",
  ).nullish(),
  "health": AttachedAksClusterHealthStatus.describe(
    "Evaluated attachment health and workload admission status.",
  ).nullish(),
  "lastUpdatedTimeUtc": z.string().describe(
    "Last update time of the attachment status.",
  ).nullish(),
});

const AttachedAksClusterProperties = z.looseObject({
  "clusterResourceId": z.string().describe(
    "ARM resource ID of the existing AKS cluster. This value is immutable.",
  ).nullish(),
  "capabilities": z.array(z.string()).describe(
    "The complete set of capabilities for this attachment, without duplicates.\nPUT replaces the set. foundryNative is added automatically unless aiManager\nis the only capability. After attach, the only supported change is adding\nkuberay; other changes return 409 Conflict and require detaching first.",
  ).nullish(),
  "extensionProfile": AttachedAksClusterExtensionProfile.describe(
    "Configuration of the training extension on the attached cluster.",
  ).nullish(),
  "projectBindings": z.array(AttachedAksClusterProjectBinding).describe(
    "Server-managed project bindings on the attached cluster.",
  ).nullish(),
  "status": AttachedAksClusterStatus.describe(
    "Server-reported attachment provisioning, integration, and health status.",
  ).nullish(),
});

const AttachedAksCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the account-level AKS attachment. It must contain 1-63 letters, digits, periods, underscores, or hyphens, and start and end with a letter or digit.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AttachedAksClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AttachedAksClusterPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the account-attached-aks-cluster (path parameter attachedAksClusterName).",
  ).optional(),
  "properties": AttachedAksClusterPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CognitiveServices/accounts/attachedAksClusters. Registered at `@swamp/azure/cognitiveservices/account-attached-aks-cluster`. */
export const model = {
  type: "@swamp/azure/cognitiveservices/account-attached-aks-cluster",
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
        "Microsoft.CognitiveServices/accounts/attachedAksClusters as last read from Azure",
      schema: AttachedAksCluster,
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
        "A account-attached-aks-cluster found by list, named from its ARM ID",
      schema: AttachedAksCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-attached-aks-cluster, or converge it to the definition (PUT is idempotent).",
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
        "Gets an AKS attachment and its current provisioning and health status.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-attached-aks-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Detaches an AKS cluster while retaining the physical AKS and AI Manager",
      arguments: z.object({
        "clusterDisposition": z.literal("Keep").describe(
          "Retains the physical AKS and AI Manager resources. Only Keep is supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-attached-aks-cluster resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "OData filter expression for attachment summaries.",
        ).optional(),
        "$orderby": z.string().describe(
          "OData ordering expression for attachment summaries.",
        ).optional(),
        "$top": z.number().int().describe(
          "Maximum number of attachments per page, from 1 to 100. Defaults to 50.",
        ).optional(),
        "$skip": z.number().int().describe(
          "Number of attachments to skip. Defaults to zero.",
        ).optional(),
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
