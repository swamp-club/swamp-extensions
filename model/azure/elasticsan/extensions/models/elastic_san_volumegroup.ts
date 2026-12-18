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

// Auto-generated extension model for @swamp/azure/elasticsan/elastic-san-volumegroup
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ElasticSan/elasticSans/volumegroups.
 *
 * Response for Volume Group request.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "list:listByElasticSan": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-access-soft-deleted-resources",
        "wire": "x-ms-access-soft-deleted-resources",
      },
    ],
  },
  "preBackup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/preBackup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "volumeNames",
        "wire": "volumeNames",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
    ],
  },
  "preRestore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/preRestore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "diskSnapshotIds",
        "wire": "diskSnapshotIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ElasticSan",
    "resourceType": "elasticSans/volumegroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "elasticSanName": "elasticSanName",
      "volumeGroupName": "name",
    },
    "knownApiVersions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "identity",
        "2023-01-01",
        null,
      ],
      [
        "identity.type",
        "2023-01-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-01-01",
        null,
      ],
      [
        "properties",
        "2023-01-01",
        null,
      ],
      [
        "properties.protocolType",
        "2023-01-01",
        null,
      ],
      [
        "properties.encryption",
        "2023-01-01",
        null,
      ],
      [
        "properties.encryptionProperties",
        "2023-01-01",
        null,
      ],
      [
        "properties.encryptionProperties.keyVaultProperties",
        "2023-01-01",
        null,
      ],
      [
        "properties.encryptionProperties.keyVaultProperties.keyName",
        "2023-01-01",
        null,
      ],
      [
        "properties.encryptionProperties.keyVaultProperties.keyVersion",
        "2023-01-01",
        null,
      ],
      [
        "properties.encryptionProperties.keyVaultProperties.keyVaultUri",
        "2023-01-01",
        null,
      ],
      [
        "properties.encryptionProperties.identity",
        "2023-01-01",
        null,
      ],
      [
        "properties.encryptionProperties.identity.userAssignedIdentity",
        "2023-01-01",
        null,
      ],
      [
        "properties.networkAcls",
        "2023-01-01",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules",
        "2023-01-01",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules[].id",
        "2023-01-01",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules[].action",
        "2023-01-01",
        null,
      ],
      [
        "properties.enforceDataIntegrityCheckForIscsi",
        "2024-05-01",
        null,
      ],
      [
        "properties.encryptionInTransit",
        "2026-05-01-preview",
        null,
      ],
      [
        "properties.reservedIops",
        "2026-05-01-preview",
        null,
      ],
      [
        "properties.reservedMBps",
        "2026-05-01-preview",
        null,
      ],
      [
        "properties.qualityOfService",
        "2026-05-01-preview",
        null,
      ],
      [
        "properties.deleteRetentionPolicy",
        "2026-05-01-preview",
        null,
      ],
      [
        "properties.deleteRetentionPolicy.policyState",
        "2025-09-01",
        null,
      ],
      [
        "properties.deleteRetentionPolicy.retentionPeriodDays",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UserAssignedIdentityInput = z.object({});

const IdentityInput = z.object({
  "type": z.string().describe(
    "The identity type. Known values: None, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "Gets or sets a list of key value pairs that describe the set of User Assigned identities that will be used with this volume group. The key is the ARM resource identifier of the identity.",
  ).nullish(),
});

const KeyVaultPropertiesInput = z.object({
  "keyName": z.string().describe("The name of KeyVault key.").nullish(),
  "keyVersion": z.string().describe("The version of KeyVault key.").nullish(),
  "keyVaultUri": z.string().describe("The Uri of KeyVault.").nullish(),
});

const EncryptionIdentityInput = z.object({
  "userAssignedIdentity": z.string().describe(
    "Resource identifier of the UserAssigned identity to be associated with server-side encryption on the volume group.",
  ).nullish(),
});

const EncryptionPropertiesInput = z.object({
  "keyVaultProperties": KeyVaultPropertiesInput.describe(
    "Properties provided by key vault.",
  ).nullish(),
  "identity": EncryptionIdentityInput.describe(
    "The identity to be used with service-side encryption at rest.",
  ).nullish(),
});

const VirtualNetworkRuleInput = z.object({
  "id": z.string().describe(
    "Resource ID of a subnet, for example: /subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.Network/virtualNetworks/{vnetName}/subnets/{subnetName}.",
  ),
  "action": z.string().describe(
    "The action of virtual network rule. Known values: Allow.",
  ).nullish(),
});

const NetworkRuleSetInput = z.object({
  "virtualNetworkRules": z.array(VirtualNetworkRuleInput).describe(
    "The list of virtual network rules.",
  ).nullish(),
});

const DeleteRetentionPolicyInput = z.object({
  "policyState": z.string().describe("Known values: Enabled, Disabled.")
    .nullish(),
  "retentionPeriodDays": z.number().int().describe(
    "The number of days to retain the resources after deletion.",
  ).nullish(),
});

const VolumeGroupPropertiesInput = z.object({
  "protocolType": z.string().describe(
    "Type of storage target Known values: Iscsi, DirectAttach, None.",
  ).nullish(),
  "encryption": z.string().describe(
    "Type of encryption Known values: EncryptionAtRestWithPlatformKey, EncryptionAtRestWithCustomerManagedKey.",
  ).nullish(),
  "encryptionProperties": EncryptionPropertiesInput.describe(
    "Encryption Properties describing Key Vault and Identity information",
  ).nullish(),
  "networkAcls": NetworkRuleSetInput.describe(
    "A collection of rules governing the accessibility from specific network locations. Set at create; cannot change.",
  ).nullish(),
  "enforceDataIntegrityCheckForIscsi": z.boolean().describe(
    "A boolean indicating whether or not Data Integrity Check is enabled",
  ).nullish(),
  "encryptionInTransit": z.boolean().describe(
    "A boolean indicating whether or not Encryption in Transit is enabled, supported only for ISCSI protocol.",
  ).nullish(),
  "reservedIops": z.number().int().describe(
    "Reserved IOPS allocated for this volume group, applicable for QualityOfService PerformanceCritical only. Set at create; cannot change.",
  ).nullish(),
  "reservedMBps": z.number().int().describe(
    "Reserved MBps allocated for this volume group, applicable for QualityOfService PerformanceCritical only. Set at create; cannot change.",
  ).nullish(),
  "qualityOfService": z.string().describe(
    "Quality of Service tier for the volume group, applicable for ElasticSanVersion V2 only. Known values: GeneralPurpose, PerformanceCritical. Set at create; cannot change.",
  ).nullish(),
  "deleteRetentionPolicy": DeleteRetentionPolicyInput.describe(
    "The retention policy for the soft deleted volume group and its associated resources.",
  ).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
});

const EncryptionIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
});

const EncryptionPropertiesCreate: z.ZodType = z.object({
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
  "identity": EncryptionIdentityCreate.nullish(),
});

const VirtualNetworkRuleCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "action": z.string().nullish(),
});

const NetworkRuleSetCreate: z.ZodType = z.object({
  "virtualNetworkRules": z.array(VirtualNetworkRuleCreate).nullish(),
});

const DeleteRetentionPolicyCreate: z.ZodType = z.object({
  "policyState": z.string().nullish(),
  "retentionPeriodDays": z.number().int().nullish(),
});

const VolumeGroupPropertiesCreate: z.ZodType = z.object({
  "protocolType": z.string().nullish(),
  "encryption": z.string().nullish(),
  "encryptionProperties": EncryptionPropertiesCreate.nullish(),
  "networkAcls": NetworkRuleSetCreate.nullish(),
  "enforceDataIntegrityCheckForIscsi": z.boolean().nullish(),
  "encryptionInTransit": z.boolean().nullish(),
  "reservedIops": z.number().int().nullish(),
  "reservedMBps": z.number().int().nullish(),
  "qualityOfService": z.string().nullish(),
  "deleteRetentionPolicy": DeleteRetentionPolicyCreate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
});

const EncryptionIdentityUpdate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
});

const EncryptionPropertiesUpdate: z.ZodType = z.object({
  "keyVaultProperties": KeyVaultPropertiesUpdate.nullish(),
  "identity": EncryptionIdentityUpdate.nullish(),
});

const VirtualNetworkRuleUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "action": z.string().nullish(),
});

const NetworkRuleSetUpdate: z.ZodType = z.object({
  "virtualNetworkRules": z.array(VirtualNetworkRuleUpdate).nullish(),
});

const DeleteRetentionPolicyUpdate: z.ZodType = z.object({
  "policyState": z.string().nullish(),
  "retentionPeriodDays": z.number().int().nullish(),
});

const VolumeGroupUpdatePropertiesUpdate: z.ZodType = z.object({
  "protocolType": z.string().nullish(),
  "encryption": z.string().nullish(),
  "encryptionProperties": EncryptionPropertiesUpdate.nullish(),
  "networkAcls": NetworkRuleSetUpdate.nullish(),
  "enforceDataIntegrityCheckForIscsi": z.boolean().nullish(),
  "reservedIops": z.number().int().nullish(),
  "reservedMBps": z.number().int().nullish(),
  "deleteRetentionPolicy": DeleteRetentionPolicyUpdate.nullish(),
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

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe("The principal ID of the identity.")
    .nullish(),
  "clientId": z.string().describe("The client ID of the identity.").nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "Gets or sets a list of key value pairs that describe the set of User Assigned identities that will be used with this volume group. The key is the ARM resource identifier of the identity.",
  ).nullish(),
});

const KeyVaultProperties = z.looseObject({
  "keyName": z.string().describe("The name of KeyVault key.").nullish(),
  "keyVersion": z.string().describe("The version of KeyVault key.").nullish(),
  "keyVaultUri": z.string().describe("The Uri of KeyVault.").nullish(),
  "currentVersionedKeyIdentifier": z.string().describe(
    "The object identifier of the current versioned Key Vault Key in use.",
  ).nullish(),
  "lastKeyRotationTimestamp": z.string().describe(
    "Timestamp of last rotation of the Key Vault Key.",
  ).nullish(),
  "currentVersionedKeyExpirationTimestamp": z.string().describe(
    "This is a read only property that represents the expiration time of the current version of the customer managed key used for encryption.",
  ).nullish(),
});

const EncryptionIdentity = z.looseObject({
  "userAssignedIdentity": z.string().describe(
    "Resource identifier of the UserAssigned identity to be associated with server-side encryption on the volume group.",
  ).nullish(),
});

const EncryptionProperties = z.looseObject({
  "keyVaultProperties": KeyVaultProperties.describe(
    "Properties provided by key vault.",
  ).nullish(),
  "identity": EncryptionIdentity.describe(
    "The identity to be used with service-side encryption at rest.",
  ).nullish(),
});

const VirtualNetworkRule = z.looseObject({
  "id": z.string().describe(
    "Resource ID of a subnet, for example: /subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/Microsoft.Network/virtualNetworks/{vnetName}/subnets/{subnetName}.",
  ).nullish(),
  "action": z.string().describe("The action of virtual network rule.")
    .nullish(),
});

const NetworkRuleSet = z.looseObject({
  "virtualNetworkRules": z.array(VirtualNetworkRule).describe(
    "The list of virtual network rules.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for Private Endpoint")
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
  "provisioningState": z.string().describe(
    "Provisioning State of Private Endpoint connection resource",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("Private Endpoint resource")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("Private Link Service Connection State.").nullish(),
  "groupIds": z.array(z.string()).describe(
    "List of resources private endpoint is mapped",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Private Endpoint connection.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Private Endpoint Connection Properties.",
  ).nullish(),
});

const DeleteRetentionPolicy = z.looseObject({
  "policyState": z.string().nullish(),
  "retentionPeriodDays": z.number().int().describe(
    "The number of days to retain the resources after deletion.",
  ).nullish(),
});

const VolumeGroupProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "State of the operation on the resource.",
  ).nullish(),
  "protocolType": z.string().describe("Type of storage target").nullish(),
  "encryption": z.string().describe("Type of encryption").nullish(),
  "encryptionProperties": EncryptionProperties.describe(
    "Encryption Properties describing Key Vault and Identity information",
  ).nullish(),
  "networkAcls": NetworkRuleSet.describe(
    "A collection of rules governing the accessibility from specific network locations.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The list of Private Endpoint Connections.",
  ).nullish(),
  "enforceDataIntegrityCheckForIscsi": z.boolean().describe(
    "A boolean indicating whether or not Data Integrity Check is enabled",
  ).nullish(),
  "encryptionInTransit": z.boolean().describe(
    "A boolean indicating whether or not Encryption in Transit is enabled, supported only for ISCSI protocol.",
  ).nullish(),
  "reservedIops": z.number().int().describe(
    "Reserved IOPS allocated for this volume group, applicable for QualityOfService PerformanceCritical only.",
  ).nullish(),
  "reservedMBps": z.number().int().describe(
    "Reserved MBps allocated for this volume group, applicable for QualityOfService PerformanceCritical only.",
  ).nullish(),
  "qualityOfService": z.string().describe(
    "Quality of Service tier for the volume group, applicable for ElasticSanVersion V2 only.",
  ).nullish(),
  "deleteRetentionPolicy": DeleteRetentionPolicy.describe(
    "The retention policy for the soft deleted volume group and its associated resources.",
  ).nullish(),
});

const VolumeGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the VolumeGroup.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "identity": Identity.describe("The identity of the resource.").nullish(),
  "properties": VolumeGroupProperties.describe("Properties of VolumeGroup.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "identity": IdentityCreate.nullish(),
  "properties": VolumeGroupPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": IdentityUpdate.nullish(),
  "properties": VolumeGroupUpdatePropertiesUpdate.nullish(),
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
  "elasticSanName": z.string().describe("Path parameter elasticSanName.")
    .optional(),
  "name": z.string().describe(
    "Name of the elastic-san-volumegroup (path parameter volumeGroupName).",
  ).optional(),
  "identity": IdentityInput.describe("The identity of the resource.").nullish(),
  "properties": z.object({
    "protocolType": z.string().describe(
      "Type of storage target Known values: Iscsi, DirectAttach, None.",
    ).nullish(),
    "encryption": z.string().describe(
      "Type of encryption Known values: EncryptionAtRestWithPlatformKey, EncryptionAtRestWithCustomerManagedKey.",
    ).nullish(),
    "encryptionProperties": EncryptionPropertiesInput.describe(
      "Encryption Properties describing Key Vault and Identity information",
    ).nullish(),
    "networkAcls": NetworkRuleSetInput.describe(
      "A collection of rules governing the accessibility from specific network locations. Set at create; cannot change.",
    ).nullish(),
    "enforceDataIntegrityCheckForIscsi": z.boolean().describe(
      "A boolean indicating whether or not Data Integrity Check is enabled",
    ).nullish(),
    "encryptionInTransit": z.boolean().describe(
      "A boolean indicating whether or not Encryption in Transit is enabled, supported only for ISCSI protocol.",
    ).nullish(),
    "reservedIops": z.number().int().describe(
      "Reserved IOPS allocated for this volume group, applicable for QualityOfService PerformanceCritical only. Set at create; cannot change.",
    ).nullish(),
    "reservedMBps": z.number().int().describe(
      "Reserved MBps allocated for this volume group, applicable for QualityOfService PerformanceCritical only. Set at create; cannot change.",
    ).nullish(),
    "qualityOfService": z.string().describe(
      "Quality of Service tier for the volume group, applicable for ElasticSanVersion V2 only. Known values: GeneralPurpose, PerformanceCritical. Set at create; cannot change.",
    ).nullish(),
    "deleteRetentionPolicy": DeleteRetentionPolicyInput.describe(
      "The retention policy for the soft deleted volume group and its associated resources.",
    ).nullish(),
  }).describe("Properties of VolumeGroup.").nullish(),
});

/** Swamp extension model for Microsoft.ElasticSan/elasticSans/volumegroups. Registered at `@swamp/azure/elasticsan/elastic-san-volumegroup`. */
export const model = {
  type: "@swamp/azure/elasticsan/elastic-san-volumegroup",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ElasticSan/elasticSans/volumegroups as last read from Azure",
      schema: VolumeGroup,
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
        "A elastic-san-volumegroup found by list, named from its ARM ID",
      schema: VolumeGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the elastic-san-volumegroup, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an VolumeGroups.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the elastic-san-volumegroup is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an VolumeGroup.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an VolumeGroup.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List elastic-san-volumegroup resources; each is stored as an item named from its ARM ID. Operations: listByElasticSan.",
      arguments: z.object({
        listOperation: z.enum(["listByElasticSan"]).default("listByElasticSan")
          .describe("Which list operation to call"),
        "x-ms-access-soft-deleted-resources": z.string().describe(
          "Optional, returns only soft deleted volume groups if set to true. If set to false or if not specified, returns only active volume groups. Known values: true, false.",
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
    "preBackup": {
      description:
        "Validate whether a disk snapshot backup can be taken for list of volumes.",
      arguments: z.object({
        "volumeNames": z.array(z.string()).describe("array of volume names")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["preBackup"], "preBackup", args, true),
    },
    "preRestore": {
      description:
        "Validate whether a list of backed up disk snapshots can be restored into ElasticSan volumes.",
      arguments: z.object({
        "diskSnapshotIds": z.array(z.string()).describe(
          "array of DiskSnapshot ARM IDs",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["preRestore"],
          "preRestore",
          args,
          true,
        ),
    },
  },
};
