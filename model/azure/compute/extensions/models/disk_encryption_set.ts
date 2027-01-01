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

// Auto-generated extension model for @swamp/azure/compute/disk-encryption-set
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/diskEncryptionSets.
 *
 * disk encryption set resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/diskEncryptionSets/{diskEncryptionSetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/diskEncryptionSets/{diskEncryptionSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/diskEncryptionSets/{diskEncryptionSetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/diskEncryptionSets/{diskEncryptionSetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/diskEncryptionSets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/diskEncryptionSets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
    ],
  },
  "listAssociatedResources": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/diskEncryptionSets/{diskEncryptionSetName}/associatedResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "diskEncryptionSets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/diskEncryptionSets/{diskEncryptionSetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "diskEncryptionSetName": "name",
    },
    "knownApiVersions": [
      "2026-03-02",
      "2025-01-02",
      "2024-03-02",
      "2023-10-02",
      "2023-04-02",
      "2023-01-02",
      "2022-07-02",
      "2022-03-02",
      "2021-12-01",
      "2021-08-01",
      "2021-04-01",
      "2020-12-01",
      "2020-09-30",
      "2020-06-30",
      "2020-05-01",
      "2019-11-01",
      "2019-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties.encryptionType",
        "2020-05-01",
        null,
      ],
      [
        "properties.rotationToLatestKeyVersionEnabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.federatedClientId",
        "2022-03-02",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-03-02",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SourceVaultInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
});

const KeyForDiskEncryptionSetInput = z.object({
  "sourceVault": SourceVaultInput.describe(
    "Resource id of the KeyVault containing the key or secret. This property is optional and cannot be used if the KeyVault subscription is not the same as the Disk Encryption Set subscription.",
  ).nullish(),
  "keyUrl": z.string().describe(
    "Fully versioned Key Url pointing to a key in KeyVault. Version segment of the Url is required regardless of rotationToLatestKeyVersionEnabled value.",
  ),
});

const UserAssignedIdentitiesValueInput = z.object({});

const EncryptionSetIdentityInput = z.object({
  "type": z.string().describe(
    "The type of Managed Identity used by the DiskEncryptionSet. Only SystemAssigned is supported for new creations. Disk Encryption Sets can be updated with Identity type None during migration of subscription to a new Azure Active Directory tenant; it will cause the encrypted resources to lose access to the keys. Known values: SystemAssigned, UserAssigned, SystemAssigned, UserAssigned, None.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueInput.nullable(),
  ).describe(
    "The list of user identities associated with the disk encryption set. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const SourceVaultCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyForDiskEncryptionSetCreate: z.ZodType = z.object({
  "sourceVault": SourceVaultCreate.nullish(),
  "keyUrl": z.string().nullish(),
});

const EncryptionSetPropertiesCreate: z.ZodType = z.object({
  "encryptionType": z.string().nullish(),
  "activeKey": KeyForDiskEncryptionSetCreate.nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().nullish(),
  "federatedClientId": z.string().nullish(),
});

const UserAssignedIdentitiesValueCreate: z.ZodType = z.object({});

const EncryptionSetIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueCreate.nullable(),
  ).nullish(),
});

const SourceVaultUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyForDiskEncryptionSetUpdate: z.ZodType = z.object({
  "sourceVault": SourceVaultUpdate.nullish(),
  "keyUrl": z.string().nullish(),
});

const DiskEncryptionSetUpdatePropertiesUpdate: z.ZodType = z.object({
  "encryptionType": z.string().nullish(),
  "activeKey": KeyForDiskEncryptionSetUpdate.nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().nullish(),
  "federatedClientId": z.string().nullish(),
});

const UserAssignedIdentitiesValueUpdate: z.ZodType = z.object({});

const EncryptionSetIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueUpdate.nullable(),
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

const SourceVault = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const KeyForDiskEncryptionSet = z.looseObject({
  "sourceVault": SourceVault.describe(
    "Resource id of the KeyVault containing the key or secret. This property is optional and cannot be used if the KeyVault subscription is not the same as the Disk Encryption Set subscription.",
  ).nullish(),
  "keyUrl": z.string().describe(
    "Fully versioned Key Url pointing to a key in KeyVault. Version segment of the Url is required regardless of rotationToLatestKeyVersionEnabled value.",
  ).nullish(),
});

const ApiErrorBase = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "target": z.string().describe("The target of the particular error.")
    .nullish(),
  "message": z.string().describe("The error message.").nullish(),
});

const InnerError = z.looseObject({
  "exceptiontype": z.string().describe("The exception type.").nullish(),
  "errordetail": z.string().describe(
    "The internal error message or exception dump.",
  ).nullish(),
});

const ApiError = z.looseObject({
  "details": z.array(ApiErrorBase).describe("The Api error details").nullish(),
  "innererror": InnerError.describe("The Api inner error").nullish(),
  "code": z.string().describe("The error code.").nullish(),
  "target": z.string().describe("The target of the particular error.")
    .nullish(),
  "message": z.string().describe("The error message.").nullish(),
});

const EncryptionSetProperties = z.looseObject({
  "encryptionType": z.string().describe(
    "The type of key used to encrypt the data of the disk.",
  ).nullish(),
  "activeKey": KeyForDiskEncryptionSet.describe(
    "The key vault key which is currently used by this disk encryption set.",
  ).nullish(),
  "previousKeys": z.array(KeyForDiskEncryptionSet).describe(
    "A readonly collection of key vault keys previously used by this disk encryption set while a key rotation is in progress. It will be empty if there is no ongoing key rotation.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The disk encryption set provisioning state.",
  ).nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().describe(
    "Set this flag to true to enable auto-updating of this disk encryption set to the latest key version.",
  ).nullish(),
  "lastKeyRotationTimestamp": z.string().describe(
    "The time when the active key of this disk encryption set was updated.",
  ).nullish(),
  "autoKeyRotationError": ApiError.describe(
    "The error that was encountered during auto-key rotation. If an error is present, then auto-key rotation will not be attempted until the error on this disk encryption set is fixed.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "Multi-tenant application client id to access key vault in a different tenant. Setting the value to 'None' will clear the property.",
  ).nullish(),
});

const UserAssignedIdentitiesValue = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const EncryptionSetIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of Managed Identity used by the DiskEncryptionSet. Only SystemAssigned is supported for new creations. Disk Encryption Sets can be updated with Identity type None during migration of subscription to a new Azure Active Directory tenant; it will cause the encrypted resources to lose access to the keys.",
  ).nullish(),
  "principalId": z.string().describe(
    "The object id of the Managed Identity Resource. This will be sent to the RP from ARM via the x-ms-identity-principal-id header in the PUT request if the resource has a systemAssigned(implicit) identity",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the Managed Identity Resource. This will be sent to the RP from ARM via the x-ms-client-tenant-id header in the PUT request if the resource has a systemAssigned(implicit) identity",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValue.nullable(),
  ).describe(
    "The list of user identities associated with the disk encryption set. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const DiskEncryptionSet = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the disk encryption set that is being created. The name can't be changed after the disk encryption set is created. Supported characters for the name are a-z, A-Z, 0-9, _ and -. The maximum name length is 80 characters.",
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
  "properties": EncryptionSetProperties.nullish(),
  "identity": EncryptionSetIdentity.describe(
    "The managed identity for the disk encryption set. It should be given permission on the key vault before it can be used to encrypt disks.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": EncryptionSetPropertiesCreate.nullish(),
  "identity": EncryptionSetIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DiskEncryptionSetUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": EncryptionSetIdentityUpdate.nullish(),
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
    "Name of the disk-encryption-set (path parameter diskEncryptionSetName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "encryptionType": z.string().describe(
      "The type of key used to encrypt the data of the disk. Known values: EncryptionAtRestWithCustomerKey, EncryptionAtRestWithPlatformAndCustomerKeys, ConfidentialVmEncryptedWithCustomerKey.",
    ).nullish(),
    "activeKey": KeyForDiskEncryptionSetInput.describe(
      "The key vault key which is currently used by this disk encryption set.",
    ).nullish(),
    "rotationToLatestKeyVersionEnabled": z.boolean().describe(
      "Set this flag to true to enable auto-updating of this disk encryption set to the latest key version.",
    ).nullish(),
    "federatedClientId": z.string().describe(
      "Multi-tenant application client id to access key vault in a different tenant. Setting the value to 'None' will clear the property.",
    ).nullish(),
  }).nullish(),
  "identity": EncryptionSetIdentityInput.describe(
    "The managed identity for the disk encryption set. It should be given permission on the key vault before it can be used to encrypt disks.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/diskEncryptionSets. Registered at `@swamp/azure/compute/disk-encryption-set`. */
export const model = {
  type: "@swamp/azure/compute/disk-encryption-set",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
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
        "Microsoft.Compute/diskEncryptionSets as last read from Azure",
      schema: DiskEncryptionSet,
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
      description: "A disk-encryption-set found by list, named from its ARM ID",
      schema: DiskEncryptionSet,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the disk-encryption-set, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about a disk encryption set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the disk-encryption-set is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates (patches) a disk encryption set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a disk encryption set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List disk-encryption-set resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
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
    "listAssociatedResources": {
      description:
        "Lists all resources that are encrypted with this disk encryption set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAssociatedResources"],
          "listAssociatedResources",
          args,
          false,
        ),
    },
  },
};
