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

// Auto-generated extension model for @swamp/azure/fileshares/file-share
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.FileShares/fileShares.
 *
 * File share resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FileShares/fileShares/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FileShares/fileShares/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FileShares/fileShares/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FileShares/fileShares/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.FileShares/fileShares",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FileShares/fileShares",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
  },
  "startRedundancyConversion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FileShares/fileShares/{resourceName}/startRedundancyConversion",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
    ],
  },
  "getRedundancyConversionStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FileShares/fileShares/{resourceName}/getRedundancyConversionStatus",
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
    "provider": "Microsoft.FileShares",
    "resourceType": "fileShares",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.FileShares/fileShares/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.scaleMode",
        "2026-09-01",
        null,
      ],
      [
        "properties.nfsProtocolProperties.encryptionInTransitRequired",
        "2026-06-01",
        null,
      ],
      [
        "properties.encryption",
        "2026-09-01",
        null,
      ],
      [
        "identity",
        "2026-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NfsProtocolPropertiesInput: z.ZodType = z.object({
  "rootSquash": z.string().describe(
    "Root squash defines how root users on clients are mapped to the NFS share. Known values: NoRootSquash, RootSquash, AllSquash.",
  ).nullish(),
  "encryptionInTransitRequired": z.string().describe(
    "Encryption in transit defines whether data is encrypted for NFS shares. Known values: Enabled, Disabled.",
  ).nullish(),
});

const PublicAccessPropertiesInput: z.ZodType = z.object({
  "allowedSubnets": z.array(z.string()).describe(
    "The allowed set of subnets when access is restricted.",
  ).nullish(),
});

const KeyEncryptionKeyIdentityInput: z.ZodType = z.object({
  "identityType": z.string().describe(
    "The type of identity to use. Values can be systemAssignedIdentity, userAssignedIdentity, or delegatedResourceIdentity. Known values: systemAssignedIdentity, userAssignedIdentity, delegatedResourceIdentity.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "User assigned identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "application client identity to use for accessing key encryption key Url in a different tenant. Ex: f83c6b1b-4d34-47e4-bb34-9d83df58b540",
  ).nullish(),
  "delegatedIdentityClientId": z.string().describe(
    "delegated identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity and userAssignedIdentity - internal use only.",
  ).nullish(),
});

const CustomerManagedKeyEncryptionInput: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityInput.describe(
    "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault.",
  ).nullish(),
  "keyEncryptionKeyUrl": z.string().describe(
    "key encryption key Url, versioned or non-versioned. Ex: https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78 or https://contosovault.vault.azure.net/keys/contosokek.",
  ).nullish(),
});

const FileShareEncryptionInput: z.ZodType = z.object({
  "infrastructureEncryption": z.string().describe(
    "Values are enabled and disabled. Known values: enabled, disabled.",
  ).nullish(),
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionInput.describe(
    "All Customer-managed key encryption properties for the resource.",
  ).nullish(),
});

const FileSharePropertiesInput: z.ZodType = z.object({
  "mountName": z.string().describe(
    "The name of the file share as seen by the end user when mounting the share, such as in a URI or UNC format in their operating system. Set at create; cannot change.",
  ).nullish(),
  "mediaTier": z.string().describe(
    "The storage media tier of the file share. Known values: SSD, HDD. Set at create; cannot change.",
  ).nullish(),
  "redundancy": z.string().describe(
    "The chosen redundancy level of the file share. Known values: Local, Zone. Set at create; cannot change.",
  ).nullish(),
  "protocol": z.string().describe(
    "The file sharing protocol for this file share. Known values: NFS. Set at create; cannot change.",
  ).nullish(),
  "scaleMode": z.string().describe(
    "The scale mode selected when the file share is created. Known values: Compatibility, Scale. Set at create; cannot change.",
  ).nullish(),
  "provisionedStorageGiB": z.number().int().describe(
    "The provisioned storage size of the share in GiB (1 GiB is 1024^3 bytes or 1073741824 bytes). A component of the file share's bill is the provisioned storage, regardless of the amount of used storage.",
  ).nullish(),
  "provisionedIOPerSec": z.number().int().describe(
    "The provisioned IO / sec of the share.",
  ).nullish(),
  "provisionedThroughputMiBPerSec": z.number().int().describe(
    "The provisioned throughput / sec of the share.",
  ).nullish(),
  "nfsProtocolProperties": NfsProtocolPropertiesInput.describe(
    "Protocol settings specific NFS.",
  ).nullish(),
  "publicAccessProperties": PublicAccessPropertiesInput.describe(
    "The set of properties for control public access.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Gets or sets allow or disallow public network access to azure managed file share Known values: Enabled, Disabled.",
  ).nullish(),
  "encryption": FileShareEncryptionInput.describe(
    "Encryption settings for the file share.",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const ManagedServiceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const NfsProtocolPropertiesCreate: z.ZodType = z.object({
  "rootSquash": z.string().nullish(),
  "encryptionInTransitRequired": z.string().nullish(),
});

const PublicAccessPropertiesCreate: z.ZodType = z.object({
  "allowedSubnets": z.array(z.string()).nullish(),
});

const KeyEncryptionKeyIdentityCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
  "federatedClientId": z.string().nullish(),
  "delegatedIdentityClientId": z.string().nullish(),
});

const CustomerManagedKeyEncryptionCreate: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityCreate.nullish(),
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const FileShareEncryptionCreate: z.ZodType = z.object({
  "infrastructureEncryption": z.string().nullish(),
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionCreate.nullish(),
});

const FileSharePropertiesCreate: z.ZodType = z.object({
  "mountName": z.string().nullish(),
  "mediaTier": z.string().nullish(),
  "redundancy": z.string().nullish(),
  "protocol": z.string().nullish(),
  "scaleMode": z.string().nullish(),
  "provisionedStorageGiB": z.number().int().nullish(),
  "provisionedIOPerSec": z.number().int().nullish(),
  "provisionedThroughputMiBPerSec": z.number().int().nullish(),
  "nfsProtocolProperties": NfsProtocolPropertiesCreate.nullish(),
  "publicAccessProperties": PublicAccessPropertiesCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "encryption": FileShareEncryptionCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const NfsProtocolPropertiesUpdate: z.ZodType = z.object({
  "rootSquash": z.string().nullish(),
  "encryptionInTransitRequired": z.string().nullish(),
});

const PublicAccessPropertiesUpdate: z.ZodType = z.object({
  "allowedSubnets": z.array(z.string()).nullish(),
});

const KeyEncryptionKeyIdentityUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
  "federatedClientId": z.string().nullish(),
  "delegatedIdentityClientId": z.string().nullish(),
});

const CustomerManagedKeyEncryptionUpdate: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityUpdate.nullish(),
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const FileShareEncryptionUpdate: z.ZodType = z.object({
  "infrastructureEncryption": z.string().nullish(),
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionUpdate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "provisionedStorageGiB": z.number().int().nullish(),
  "provisionedIOPerSec": z.number().int().nullish(),
  "provisionedThroughputMiBPerSec": z.number().int().nullish(),
  "nfsProtocolProperties": NfsProtocolPropertiesUpdate.nullish(),
  "publicAccessProperties": PublicAccessPropertiesUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "encryption": FileShareEncryptionUpdate.nullish(),
});

const StartRedundancyConversionInputInput: z.ZodType = z.object({
  "targetRedundancy": z.string().describe(
    "The requested target redundancy for the conversion. Known values: Local, Zone.",
  ),
});

const SystemData: z.ZodType = z.looseObject({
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

const NfsProtocolProperties: z.ZodType = z.looseObject({
  "rootSquash": z.string().describe(
    "Root squash defines how root users on clients are mapped to the NFS share.",
  ).nullish(),
  "encryptionInTransitRequired": z.string().describe(
    "Encryption in transit defines whether data is encrypted for NFS shares.",
  ).nullish(),
});

const PublicAccessProperties: z.ZodType = z.looseObject({
  "allowedSubnets": z.array(z.string()).describe(
    "The allowed set of subnets when access is restricted.",
  ).nullish(),
});

const PrivateEndpoint: z.ZodType = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState: z.ZodType = z.looseObject({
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

const PrivateEndpointConnectionProperties: z.ZodType = z.looseObject({
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const MigrationState: z.ZodType = z.looseObject({
  "redundancyConversionInProgress": z.boolean().describe(
    "Indicates whether a redundancy conversion is in progress for the file share.",
  ).nullish(),
});

const KeyEncryptionKeyIdentity: z.ZodType = z.looseObject({
  "identityType": z.string().describe(
    "The type of identity to use. Values can be systemAssignedIdentity, userAssignedIdentity, or delegatedResourceIdentity.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "User assigned identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "application client identity to use for accessing key encryption key Url in a different tenant. Ex: f83c6b1b-4d34-47e4-bb34-9d83df58b540",
  ).nullish(),
  "delegatedIdentityClientId": z.string().describe(
    "delegated identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity and userAssignedIdentity - internal use only.",
  ).nullish(),
});

const CustomerManagedKeyEncryption: z.ZodType = z.looseObject({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentity.describe(
    "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault.",
  ).nullish(),
  "keyEncryptionKeyUrl": z.string().describe(
    "key encryption key Url, versioned or non-versioned. Ex: https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78 or https://contosovault.vault.azure.net/keys/contosokek.",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const FileShareEncryption: z.ZodType = z.looseObject({
  "infrastructureEncryption": z.string().describe(
    "Values are enabled and disabled.",
  ).nullish(),
  "customerManagedKeyEncryption": CustomerManagedKeyEncryption.describe(
    "All Customer-managed key encryption properties for the resource.",
  ).nullish(),
  "currentKeyEncryptionKeyUrl": z.string().describe(
    "The versioned key encryption key URL currently applied to the file share by the service. When an unversioned keyEncryptionKeyUrl is supplied, this reflects the resolved latest key version currently in use.",
  ).nullish(),
  "lastKeyRotationTimestamp": z.string().describe(
    "The UTC timestamp when the service last successfully rotated the active customer-managed key version.",
  ).nullish(),
  "autoKeyRotationError": ErrorDetail.describe(
    "The last customer-actionable error encountered while automatically rotating to the latest key version.",
  ).nullish(),
});

const FileShareProperties: z.ZodType = z.looseObject({
  "mountName": z.string().describe(
    "The name of the file share as seen by the end user when mounting the share, such as in a URI or UNC format in their operating system.",
  ).nullish(),
  "hostName": z.string().describe("The host name of the file share.").nullish(),
  "mediaTier": z.string().describe("The storage media tier of the file share.")
    .nullish(),
  "redundancy": z.string().describe(
    "The chosen redundancy level of the file share.",
  ).nullish(),
  "protocol": z.string().describe(
    "The file sharing protocol for this file share.",
  ).nullish(),
  "scaleMode": z.string().describe(
    "The scale mode selected when the file share is created.",
  ).nullish(),
  "provisionedStorageGiB": z.number().int().describe(
    "The provisioned storage size of the share in GiB (1 GiB is 1024^3 bytes or 1073741824 bytes). A component of the file share's bill is the provisioned storage, regardless of the amount of used storage.",
  ).nullish(),
  "provisionedStorageNextAllowedDowngrade": z.string().describe(
    "A date/time value that specifies when the provisioned storage for the file share is permitted to be reduced.",
  ).nullish(),
  "provisionedIOPerSec": z.number().int().describe(
    "The provisioned IO / sec of the share.",
  ).nullish(),
  "provisionedIOPerSecNextAllowedDowngrade": z.string().describe(
    "A date/time value that specifies when the provisioned IOPS for the file share is permitted to be reduced.",
  ).nullish(),
  "provisionedThroughputMiBPerSec": z.number().int().describe(
    "The provisioned throughput / sec of the share.",
  ).nullish(),
  "provisionedThroughputNextAllowedDowngrade": z.string().describe(
    "A date/time value that specifies when the provisioned throughput for the file share is permitted to be reduced.",
  ).nullish(),
  "includedBurstIOPerSec": z.number().int().describe(
    "Burst IOPS are extra buffer IOPS enabling you to consume more than your provisioned IOPS for a short period of time, depending on the burst credits available for your share.",
  ).nullish(),
  "maxBurstIOPerSecCredits": z.number().int().describe(
    "Max burst IOPS credits shows the maximum number of burst credits the share can have at the current IOPS provisioning level.",
  ).nullish(),
  "nfsProtocolProperties": NfsProtocolProperties.describe(
    "Protocol settings specific NFS.",
  ).nullish(),
  "publicAccessProperties": PublicAccessProperties.describe(
    "The set of properties for control public access.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("Created"),
    z.literal("TransientFailure"),
    z.literal("Creating"),
    z.literal("Patching"),
    z.literal("Posting"),
  ]).describe("The status of the last operation.").nullish(),
  "publicNetworkAccess": z.string().describe(
    "Gets or sets allow or disallow public network access to azure managed file share",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The list of associated private endpoint connections.",
  ).nullish(),
  "migrationState": MigrationState.describe(
    "The current migration state of the file share.",
  ).nullish(),
  "encryption": FileShareEncryption.describe(
    "Encryption settings for the file share.",
  ).nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity: z.ZodType = z.looseObject({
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

const FileShare: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The resource name of the file share, as seen by the administrator through Azure Resource Manager.",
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
  "properties": FileShareProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FileSharePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
    "Name of the file-share (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "mountName": z.string().describe(
      "The name of the file share as seen by the end user when mounting the share, such as in a URI or UNC format in their operating system. Set at create; cannot change.",
    ).nullish(),
    "mediaTier": z.string().describe(
      "The storage media tier of the file share. Known values: SSD, HDD. Set at create; cannot change.",
    ).nullish(),
    "redundancy": z.string().describe(
      "The chosen redundancy level of the file share. Known values: Local, Zone. Set at create; cannot change.",
    ).nullish(),
    "protocol": z.string().describe(
      "The file sharing protocol for this file share. Known values: NFS. Set at create; cannot change.",
    ).nullish(),
    "scaleMode": z.string().describe(
      "The scale mode selected when the file share is created. Known values: Compatibility, Scale. Set at create; cannot change.",
    ).nullish(),
    "provisionedStorageGiB": z.number().int().describe(
      "The provisioned storage size of the share in GiB (1 GiB is 1024^3 bytes or 1073741824 bytes). A component of the file share's bill is the provisioned storage, regardless of the amount of used storage.",
    ).nullish(),
    "provisionedIOPerSec": z.number().int().describe(
      "The provisioned IO / sec of the share.",
    ).nullish(),
    "provisionedThroughputMiBPerSec": z.number().int().describe(
      "The provisioned throughput / sec of the share.",
    ).nullish(),
    "nfsProtocolProperties": NfsProtocolPropertiesInput.describe(
      "Protocol settings specific NFS.",
    ).nullish(),
    "publicAccessProperties": PublicAccessPropertiesInput.describe(
      "The set of properties for control public access.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Gets or sets allow or disallow public network access to azure managed file share Known values: Enabled, Disabled.",
    ).nullish(),
    "encryption": FileShareEncryptionInput.describe(
      "Encryption settings for the file share.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.FileShares/fileShares. Registered at `@swamp/azure/fileshares/file-share`. */
export const model = {
  type: "@swamp/azure/fileshares/file-share",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.FileShares/fileShares as last read from Azure",
      schema: FileShare,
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
      description: "A file-share found by list, named from its ARM ID",
      schema: FileShare,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the file-share, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a FileShare",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the file-share is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a FileShare",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a FileShare",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List file-share resources; each is stored as an item named from its ARM ID. Operations: listBySubscription, listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription", "listByParent"]).default(
          "listBySubscription",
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
    "startRedundancyConversion": {
      description: "Starts a redundancy conversion for the file share.",
      arguments: z.object({
        "propertiesArg": StartRedundancyConversionInputInput.describe(
          "Properties containing the redundancy conversion input.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startRedundancyConversion"],
          "startRedundancyConversion",
          args,
          true,
        ),
    },
    "getRedundancyConversionStatus": {
      description:
        "Gets the status and details of the current or most recent redundancy conversion for the file share.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getRedundancyConversionStatus"],
          "getRedundancyConversionStatus",
          args,
          false,
        ),
    },
  },
};
