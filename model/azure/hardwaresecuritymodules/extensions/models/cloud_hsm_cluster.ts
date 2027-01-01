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

// Auto-generated extension model for @swamp/azure/hardwaresecuritymodules/cloud-hsm-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HardwareSecurityModules/cloudHsmClusters.
 *
 * Resource information with extended details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
  },
  "validateBackupProperties": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/validateBackupProperties",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "azureStorageBlobContainerUri",
        "wire": "azureStorageBlobContainerUri",
      },
      {
        "arg": "token",
        "wire": "token",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
    ],
  },
  "backup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/backup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "azureStorageBlobContainerUri",
        "wire": "azureStorageBlobContainerUri",
      },
      {
        "arg": "token",
        "wire": "token",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
    ],
  },
  "validateRestoreProperties": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/validateRestoreProperties",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "azureStorageBlobContainerUri",
        "wire": "azureStorageBlobContainerUri",
      },
      {
        "arg": "token",
        "wire": "token",
      },
      {
        "arg": "backupId",
        "wire": "backupId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
    ],
  },
  "restore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/restore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "azureStorageBlobContainerUri",
        "wire": "azureStorageBlobContainerUri",
      },
      {
        "arg": "token",
        "wire": "token",
      },
      {
        "arg": "backupId",
        "wire": "backupId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
    ],
  },
  "listByCloudHsmCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
  },
  "cloudHsmClusterBackupStatusGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/backupOperationStatus/{jobId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
    ],
    "pathArgs": {
      "jobId": "jobId",
    },
  },
  "cloudHsmClusterRestoreStatusGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}/restoreOperationStatus/{jobId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
    ],
    "pathArgs": {
      "jobId": "jobId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HardwareSecurityModules",
    "resourceType": "cloudHsmClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HardwareSecurityModules/cloudHsmClusters/{cloudHsmClusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudHsmClusterName": "name",
    },
    "knownApiVersions": [
      "2025-12-01-preview",
      "2025-03-31",
      "2024-06-30-preview",
      "2023-12-10-preview",
      "2022-08-31-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-31",
        null,
      ],
      [
        "tags",
        "2025-03-31",
        null,
      ],
      [
        "location",
        "2025-03-31",
        null,
      ],
      [
        "properties",
        "2025-03-31",
        null,
      ],
      [
        "properties.autoGeneratedDomainNameLabelScope",
        "2025-03-31",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2025-03-31",
        null,
      ],
      [
        "identity",
        "2025-03-31",
        null,
      ],
      [
        "identity.type",
        "2025-03-31",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-03-31",
        null,
      ],
      [
        "sku",
        "2025-03-31",
        null,
      ],
      [
        "sku.family",
        "2025-03-31",
        null,
      ],
      [
        "sku.name",
        "2025-03-31",
        null,
      ],
      [
        "sku.capacity",
        "2025-03-31",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CloudHsmClusterPropertiesInput = z.object({
  "autoGeneratedDomainNameLabelScope": z.string().describe(
    "The Cloud HSM Cluster's auto-generated Domain Name Label Scope Known values: TenantReuse, SubscriptionReuse, ResourceGroupReuse, NoReuse.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "The Cloud HSM Cluster public network access Known values: Disabled.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const CloudHsmClusterSkuInput = z.object({
  "family": z.string().describe(
    "Sku family of the Cloud HSM Cluster Known values: B.",
  ),
  "name": z.string().describe(
    "Sku name of the Cloud HSM Cluster Known values: Standard_B1, Standard B10, Standard_B1v2, Standard_B5v2, Standard_B10v2, Standard_B15v2, Standard_B20v2.",
  ),
  "capacity": z.number().int().describe("Sku capacity").nullish(),
});

const CloudHsmClusterPropertiesCreate: z.ZodType = z.object({
  "autoGeneratedDomainNameLabelScope": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const CloudHsmClusterSkuCreate: z.ZodType = z.object({
  "family": z.string().nullish(),
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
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

const CloudHsmProperties = z.looseObject({
  "fqdn": z.string().describe("FQDN of the Cloud HSM").nullish(),
  "state": z.string().describe(
    "The Cloud HSM State. Values are: Deploying, ConfiguringSlb, Starting, Starting, Failed, Failed, Deleting, DeletingSlbEntry, InitialProvisioning, Updating",
  ).nullish(),
  "stateMessage": z.string().describe("The Cloud HSM State message").nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the private endpoint connection associated with the Cloud HSM Cluster.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
  "etag": z.string().describe(
    "Modified whenever there is a change in the state of private endpoint connection.",
  ).nullish(),
});

const CloudHsmClusterProperties = z.looseObject({
  "activationState": z.string().describe("State of security domain activation")
    .nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().describe(
    "The Cloud HSM Cluster's auto-generated Domain Name Label Scope",
  ).nullish(),
  "hsms": z.array(CloudHsmProperties).describe(
    "An array of Cloud HSM Cluster's HSMs",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connection resources",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The Cloud HSM Cluster's provisioningState",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "The Cloud HSM Cluster public network access",
  ).nullish(),
  "statusMessage": z.string().describe("Cloud HSM Cluster status message")
    .nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const CloudHsmClusterSku = z.looseObject({
  "family": z.string().describe("Sku family of the Cloud HSM Cluster")
    .nullish(),
  "name": z.string().describe("Sku name of the Cloud HSM Cluster").nullish(),
  "capacity": z.number().int().describe("Sku capacity").nullish(),
});

const CloudHsmCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Cloud HSM Cluster within the specified resource group. Cloud HSM Cluster names must be between 3 and 23 characters in length.",
  ).nullish(),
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
  "properties": CloudHsmClusterProperties.describe(
    "Properties of the Cloud HSM Cluster",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "sku": CloudHsmClusterSku.describe("SKU details").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CloudHsmClusterPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "sku": CloudHsmClusterSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe(
    "Name of the cloud-hsm-cluster (path parameter cloudHsmClusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": CloudHsmClusterPropertiesInput.describe(
    "Properties of the Cloud HSM Cluster",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "sku": CloudHsmClusterSkuInput.describe(
    "SKU details Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HardwareSecurityModules/cloudHsmClusters. Registered at `@swamp/azure/hardwaresecuritymodules/cloud-hsm-cluster`. */
export const model = {
  type: "@swamp/azure/hardwaresecuritymodules/cloud-hsm-cluster",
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
        "Microsoft.HardwareSecurityModules/cloudHsmClusters as last read from Azure",
      schema: CloudHsmCluster,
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
      description: "A cloud-hsm-cluster found by list, named from its ARM ID",
      schema: CloudHsmCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-hsm-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified Cloud HSM Cluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-hsm-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Cloud HSM Cluster in the specified subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Cloud HSM Cluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-hsm-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$skiptoken": z.string().describe(
          "The page-continuation token to use with a paged version of this API",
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
    "validateBackupProperties": {
      description:
        "Pre Backup operation to validate whether the customer can perform a backup on the Cloud HSM Cluster resource in the specified subscription.",
      arguments: z.object({
        "azureStorageBlobContainerUri": z.string().describe(
          "The Azure blob storage container Uri which contains the backup",
        ).nullish(),
        "token": z.string().meta({ sensitive: true }).describe(
          "The SAS token pointing to an Azure blob storage container. This property is reserved for Azure Backup Service.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateBackupProperties"],
          "validateBackupProperties",
          args,
          true,
        ),
    },
    "backup": {
      description:
        "Create a backup of the Cloud HSM Cluster in the specified subscription",
      arguments: z.object({
        "azureStorageBlobContainerUri": z.string().describe(
          "The Azure blob storage container Uri which contains the backup",
        ).nullish(),
        "token": z.string().meta({ sensitive: true }).describe(
          "The SAS token pointing to an Azure blob storage container. This property is reserved for Azure Backup Service.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["backup"], "backup", args, true),
    },
    "validateRestoreProperties": {
      description: "Queued validating pre restore operation",
      arguments: z.object({
        "azureStorageBlobContainerUri": z.string().describe(
          "The Azure blob storage container Uri which contains the backup",
        ).nullish(),
        "token": z.string().meta({ sensitive: true }).describe(
          "The SAS token pointing to an Azure blob storage container. This property is reserved for Azure Backup Service.",
        ).nullish(),
        "backupId": z.string().describe(
          "An autogenerated unique string ID for labeling the backup. It contains both a UUID and a date timestamp.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateRestoreProperties"],
          "validateRestoreProperties",
          args,
          true,
        ),
    },
    "restore": {
      description:
        "Restores all key materials of a specified Cloud HSM Cluster",
      arguments: z.object({
        "azureStorageBlobContainerUri": z.string().describe(
          "The Azure blob storage container Uri which contains the backup",
        ).nullish(),
        "token": z.string().meta({ sensitive: true }).describe(
          "The SAS token pointing to an Azure blob storage container. This property is reserved for Azure Backup Service.",
        ).nullish(),
        "backupId": z.string().describe(
          "An autogenerated unique string ID for labeling the backup. It contains both a UUID and a date timestamp.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restore"], "restore", args, true),
    },
    "listByCloudHsmCluster": {
      description:
        "Gets the private link resources supported for the Cloud Hsm Cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByCloudHsmCluster"],
          "listByCloudHsmCluster",
          args,
          false,
        ),
    },
    "cloudHsmClusterBackupStatusGet": {
      description:
        "Gets the backup operation status of the specified Cloud HSM Cluster",
      arguments: z.object({
        "jobId": z.string().describe("Path parameter jobId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cloudHsmClusterBackupStatusGet"],
          "cloudHsmClusterBackupStatusGet",
          args,
          false,
        ),
    },
    "cloudHsmClusterRestoreStatusGet": {
      description:
        "Gets the restore operation status of the specified Cloud HSM Cluster",
      arguments: z.object({
        "jobId": z.string().describe("Path parameter jobId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cloudHsmClusterRestoreStatusGet"],
          "cloudHsmClusterRestoreStatusGet",
          args,
          false,
        ),
    },
  },
};
