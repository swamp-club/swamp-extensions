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

// Auto-generated extension model for @swamp/azure/storagemover/storage-mover-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageMover/storageMovers/endpoints.
 *
 * The Endpoint resource, which contains information about file sources and targets.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/endpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/endpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/endpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/endpoints/{endpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/endpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageMover",
    "resourceType": "storageMovers/endpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/endpoints/{endpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storageMoverName": "storageMoverName",
      "endpointName": "name",
    },
    "knownApiVersions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-07-01",
        null,
      ],
      [
        "properties",
        "2023-03-01",
        null,
      ],
      [
        "properties.endpointType",
        "2023-03-01",
        null,
      ],
      [
        "properties.description",
        "2023-03-01",
        null,
      ],
      [
        "properties.endpointKind",
        "2025-12-01",
        null,
      ],
      [
        "identity",
        "2025-07-01",
        null,
      ],
      [
        "identity.type",
        "2024-07-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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

const AzureStorageBlobContainerEndpointPropertiesCreate: z.ZodType = z.object({
  "endpointType": z.literal("AzureStorageBlobContainer"),
  "description": z.string().nullish(),
  "endpointKind": z.string().nullish(),
  "storageAccountResourceId": z.string().nullish(),
  "blobContainerName": z.string().nullish(),
  "enableCrossTenantTransfer": z.boolean().nullish(),
  "allowedStorageAccounts": z.array(z.string()).nullish(),
});

const NfsMountEndpointPropertiesCreate: z.ZodType = z.object({
  "endpointType": z.literal("NfsMount"),
  "description": z.string().nullish(),
  "endpointKind": z.string().nullish(),
  "host": z.string().nullish(),
  "nfsVersion": z.string().nullish(),
  "export": z.string().nullish(),
  "sourceType": z.string().nullish(),
});

const AzureKeyVaultS3WithHmacCredentialsCreate: z.ZodType = z.object({
  "type": z.literal("AzureKeyVaultS3WithHMAC").nullish(),
  "accessKeyUri": z.string().nullish(),
  "secretKeyUri": z.string().nullish(),
});

const S3WithHmacEndpointPropertiesCreate: z.ZodType = z.object({
  "endpointType": z.literal("S3WithHMAC"),
  "description": z.string().nullish(),
  "endpointKind": z.string().nullish(),
  "credentials": AzureKeyVaultS3WithHmacCredentialsCreate.nullish(),
  "sourceUri": z.string().nullish(),
  "sourceType": z.string().nullish(),
  "otherSourceTypeDescription": z.string().nullish(),
});

const AzureStorageSmbFileShareEndpointPropertiesCreate: z.ZodType = z.object({
  "endpointType": z.literal("AzureStorageSmbFileShare"),
  "description": z.string().nullish(),
  "endpointKind": z.string().nullish(),
  "storageAccountResourceId": z.string().nullish(),
  "fileShareName": z.string().nullish(),
  "enableCrossTenantTransfer": z.boolean().nullish(),
  "allowedStorageAccounts": z.array(z.string()).nullish(),
});

const AzureKeyVaultSmbCredentialsCreate: z.ZodType = z.object({
  "type": z.literal("AzureKeyVaultSmb").nullish(),
  "usernameUri": z.string().nullish(),
  "passwordUri": z.string().nullish(),
});

const SmbMountEndpointPropertiesCreate: z.ZodType = z.object({
  "endpointType": z.literal("SmbMount"),
  "description": z.string().nullish(),
  "endpointKind": z.string().nullish(),
  "host": z.string().nullish(),
  "shareName": z.string().nullish(),
  "credentials": AzureKeyVaultSmbCredentialsCreate.nullish(),
  "sourceType": z.string().nullish(),
});

const AzureStorageNfsFileShareEndpointPropertiesCreate: z.ZodType = z.object({
  "endpointType": z.literal("AzureStorageNfsFileShare"),
  "description": z.string().nullish(),
  "endpointKind": z.string().nullish(),
  "storageAccountResourceId": z.string().nullish(),
  "fileShareName": z.string().nullish(),
});

const AzureMultiCloudConnectorEndpointPropertiesCreate: z.ZodType = z.object({
  "endpointType": z.literal("AzureMultiCloudConnector"),
  "description": z.string().nullish(),
  "endpointKind": z.string().nullish(),
  "multiCloudConnectorId": z.string().nullish(),
  "awsS3BucketId": z.string().nullish(),
});

const EndpointBasePropertiesCreate: z.ZodType = z.union([
  AzureStorageBlobContainerEndpointPropertiesCreate,
  NfsMountEndpointPropertiesCreate,
  S3WithHmacEndpointPropertiesCreate,
  AzureStorageSmbFileShareEndpointPropertiesCreate,
  SmbMountEndpointPropertiesCreate,
  AzureStorageNfsFileShareEndpointPropertiesCreate,
  AzureMultiCloudConnectorEndpointPropertiesCreate,
  z.object({
    "endpointType": z.string().nullish(),
    "description": z.string().nullish(),
    "endpointKind": z.string().nullish(),
  }),
]);

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const AzureStorageBlobContainerEndpointUpdatePropertiesUpdate: z.ZodType = z
  .object({
    "endpointType": z.literal("AzureStorageBlobContainer"),
    "description": z.string().nullish(),
    "enableCrossTenantTransfer": z.boolean().nullish(),
    "allowedStorageAccounts": z.array(z.string()).nullish(),
  });

const AzureKeyVaultS3WithHmacCredentialsUpdate: z.ZodType = z.object({
  "type": z.literal("AzureKeyVaultS3WithHMAC").nullish(),
  "accessKeyUri": z.string().nullish(),
  "secretKeyUri": z.string().nullish(),
});

const S3WithHmacEndpointUpdatePropertiesUpdate: z.ZodType = z.object({
  "endpointType": z.literal("S3WithHMAC"),
  "description": z.string().nullish(),
  "credentials": AzureKeyVaultS3WithHmacCredentialsUpdate.nullish(),
});

const NfsMountEndpointUpdatePropertiesUpdate: z.ZodType = z.object({
  "endpointType": z.literal("NfsMount"),
  "description": z.string().nullish(),
});

const AzureStorageSmbFileShareEndpointUpdatePropertiesUpdate: z.ZodType = z
  .object({
    "endpointType": z.literal("AzureStorageSmbFileShare"),
    "description": z.string().nullish(),
    "enableCrossTenantTransfer": z.boolean().nullish(),
    "allowedStorageAccounts": z.array(z.string()).nullish(),
  });

const AzureStorageNfsFileShareEndpointUpdatePropertiesUpdate: z.ZodType = z
  .object({
    "endpointType": z.literal("AzureStorageNfsFileShare"),
    "description": z.string().nullish(),
  });

const AzureMultiCloudConnectorEndpointUpdatePropertiesUpdate: z.ZodType = z
  .object({
    "endpointType": z.literal("AzureMultiCloudConnector"),
    "description": z.string().nullish(),
  });

const AzureKeyVaultSmbCredentialsUpdate: z.ZodType = z.object({
  "type": z.literal("AzureKeyVaultSmb").nullish(),
  "usernameUri": z.string().nullish(),
  "passwordUri": z.string().nullish(),
});

const SmbMountEndpointUpdatePropertiesUpdate: z.ZodType = z.object({
  "endpointType": z.literal("SmbMount"),
  "description": z.string().nullish(),
  "credentials": AzureKeyVaultSmbCredentialsUpdate.nullish(),
});

const EndpointBaseUpdatePropertiesUpdate: z.ZodType = z.union([
  AzureStorageBlobContainerEndpointUpdatePropertiesUpdate,
  S3WithHmacEndpointUpdatePropertiesUpdate,
  NfsMountEndpointUpdatePropertiesUpdate,
  AzureStorageSmbFileShareEndpointUpdatePropertiesUpdate,
  AzureStorageNfsFileShareEndpointUpdatePropertiesUpdate,
  AzureMultiCloudConnectorEndpointUpdatePropertiesUpdate,
  SmbMountEndpointUpdatePropertiesUpdate,
  z.object({
    "description": z.string().nullish(),
  }),
]);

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

const EndpointBaseProperties = z.looseObject({
  "endpointType": z.string().describe("The Endpoint resource type.").nullish(),
  "description": z.string().describe("A description for the Endpoint.")
    .nullish(),
  "endpointKind": z.string().describe(
    "The Endpoint resource kind source or target.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of this resource.",
  ).nullish(),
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

const Endpoint = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Endpoint resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EndpointBaseProperties.describe(
    "The resource specific properties for the Storage Mover resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identity of the resource. This property is only available on the latest version.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EndpointBasePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": EndpointBaseUpdatePropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "storageMoverName": z.string().describe("Path parameter storageMoverName.")
    .optional(),
  "name": z.string().describe(
    "Name of the storage-mover-endpoint (path parameter endpointName).",
  ).optional(),
  "properties": z.looseObject({
    "endpointType": z.union([
      z.string(),
      z.literal("AzureStorageBlobContainer"),
      z.literal("NfsMount"),
      z.literal("S3WithHMAC"),
      z.literal("AzureStorageSmbFileShare"),
      z.literal("SmbMount"),
      z.literal("AzureStorageNfsFileShare"),
      z.literal("AzureMultiCloudConnector"),
    ]).describe(
      "The Endpoint resource type. Known values: AzureStorageBlobContainer, NfsMount, AzureStorageSmbFileShare, SmbMount, AzureMultiCloudConnector, AzureStorageNfsFileShare, S3WithHMAC. Set at create; cannot change.",
    ).nullish(),
    "description": z.string().describe("A description for the Endpoint.")
      .nullish(),
    "endpointKind": z.string().describe(
      "The Endpoint resource kind source or target. Known values: Source, Target. Set at create; cannot change.",
    ).nullish(),
    "storageAccountResourceId": z.string().describe(
      "The Azure Resource ID of the storage account that is the target destination. Set at create; cannot change.",
    ).nullish(),
    "blobContainerName": z.string().describe(
      "The name of the Storage blob container that is the target destination. Set at create; cannot change.",
    ).nullish(),
    "enableCrossTenantTransfer": z.boolean().describe(
      "Opt-in flag enabling this endpoint to be used as one side of a cross-tenant\ndata transfer pair. When set to true, RBAC for the endpoint's managed\nidentity is granted on the customer's storage account so that authorization\ncan be performed entirely in the tenant where this endpoint lives. Defaults\nto false. Can be updated via PATCH.",
    ).nullish(),
    "allowedStorageAccounts": z.array(z.string()).describe(
      "Full ARM resource IDs of partner-tenant storage accounts that are allowed\nto be the other side of a cross-tenant data transfer pair with this\nendpoint. For a source endpoint this lists allowed target storage accounts;\nfor a target endpoint this lists allowed source storage accounts.\nThe full list is replaced on PATCH (omit an entry to remove it; include\nan entry to add it). Mutual presence in both endpoints' allow lists is\nre-validated at every job run start, so removing an entry blocks future\nruns that reference the removed storage account.",
    ).nullish(),
    "host": z.string().describe(
      "The host name or IP address of the server exporting the file system. Set at create; cannot change.",
    ).nullish(),
    "nfsVersion": z.string().describe(
      "The NFS protocol version. Known values: NFSauto, NFSv3, NFSv4, NFSv4_1. Set at create; cannot change.",
    ).nullish(),
    "export": z.string().describe(
      "The directory being exported from the server. Set at create; cannot change.",
    ).nullish(),
    "sourceType": z.string().describe(
      "Source type to differentiate NFSMount and FSX-SMB endpoints. Default is NFSMount. Known values: NfsMount, FSX-EFS.",
    ).nullish(),
    "credentials": z.object({
      "type": z.union([
        z.literal("AzureKeyVaultS3WithHMAC"),
        z.literal("AzureKeyVaultSmb"),
      ]).describe("The Credentials type.").nullish(),
      "accessKeyUri": z.string().describe(
        "The Azure Key Vault secret URI which stores the username. Use empty string to clean-up existing value.",
      ).nullish(),
      "secretKeyUri": z.string().describe(
        "The Azure Key Vault secret URI which stores the password. Use empty string to clean-up existing value.",
      ).nullish(),
      "usernameUri": z.string().describe(
        "The Azure Key Vault secret URI which stores the username. Use empty string to clean-up existing value.",
      ).nullish(),
      "passwordUri": z.string().describe(
        "The Azure Key Vault secret URI which stores the password. Use empty string to clean-up existing value.",
      ).nullish(),
    }).describe(
      "The Azure Key Vault credentials which stores the access key and secret key. Use empty string to clean-up existing value. Set at create; cannot change.",
    ).nullish(),
    "sourceUri": z.string().describe(
      "The  URI which points to the source. Set at create; cannot change.",
    ).nullish(),
    "otherSourceTypeDescription": z.string().describe(
      "The description for other source type of S3WithHmac endpoint. Set at create; cannot change.",
    ).nullish(),
    "fileShareName": z.string().describe(
      "The name of the Azure Storage file share. Set at create; cannot change.",
    ).nullish(),
    "shareName": z.string().describe(
      "The name of the SMB share being exported from the server. Set at create; cannot change.",
    ).nullish(),
    "multiCloudConnectorId": z.string().describe(
      "The Azure Resource ID of the MultiCloud Connector resource. Set at create; cannot change.",
    ).nullish(),
    "awsS3BucketId": z.string().describe("The AWS S3 bucket ARM resource Id.")
      .nullish(),
  }).describe(
    "The resource specific properties for the Storage Mover resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identity of the resource. This property is only available on the latest version.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.StorageMover/storageMovers/endpoints. Registered at `@swamp/azure/storagemover/storage-mover-endpoint`. */
export const model = {
  type: "@swamp/azure/storagemover/storage-mover-endpoint",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, storageMoverName, name, properties, identity",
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
        "Microsoft.StorageMover/storageMovers/endpoints as last read from Azure",
      schema: Endpoint,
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
        "A storage-mover-endpoint found by list, named from its ARM ID",
      schema: Endpoint,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-mover-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an Endpoint resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-mover-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates properties for an Endpoint resource. Properties not specified in the request body will be unchanged.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an Endpoint resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-mover-endpoint resources; each is stored as an item named from its ARM ID. Operations: list.",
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
