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

// Auto-generated extension model for @swamp/azure/netapp/elastic-account-elastic-capacity-pool-elastic-volume
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/elasticAccounts/elasticCapacityPools/elasticVolumes.
 *
 * NetApp Elastic Volume resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}/elasticVolumes/{volumeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}/elasticVolumes/{volumeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}/elasticVolumes/{volumeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}/elasticVolumes/{volumeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "list:listByElasticPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}/elasticVolumes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "revert": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}/elasticVolumes/{volumeName}/revert",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "snapshotResourceId",
        "wire": "snapshotResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "elasticAccounts/elasticCapacityPools/elasticVolumes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticCapacityPools/{poolName}/elasticVolumes/{volumeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "poolName": "poolName",
      "volumeName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "tags",
        "2025-06-01",
        null,
      ],
      [
        "location",
        "2025-06-01",
        null,
      ],
      [
        "properties",
        "2025-06-01",
        null,
      ],
      [
        "properties.filePath",
        "2025-06-01",
        null,
      ],
      [
        "properties.size",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].ruleIndex",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].unixAccessRule",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].nfsv3",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].nfsv4",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].allowedClients",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].rootAccess",
        "2025-06-01",
        null,
      ],
      [
        "properties.protocolTypes",
        "2025-06-01",
        null,
      ],
      [
        "properties.snapshotResourceId",
        "2025-06-01",
        null,
      ],
      [
        "properties.dataProtection",
        "2025-06-01",
        null,
      ],
      [
        "properties.dataProtection.snapshot",
        "2025-06-01",
        null,
      ],
      [
        "properties.dataProtection.snapshot.snapshotPolicyResourceId",
        "2025-06-01",
        null,
      ],
      [
        "properties.dataProtection.backup",
        "2025-06-01",
        null,
      ],
      [
        "properties.dataProtection.backup.elasticBackupPolicyResourceId",
        "2025-06-01",
        null,
      ],
      [
        "properties.dataProtection.backup.policyEnforcement",
        "2025-06-01",
        null,
      ],
      [
        "properties.dataProtection.backup.elasticBackupVaultResourceId",
        "2025-06-01",
        null,
      ],
      [
        "properties.snapshotDirectoryVisibility",
        "2025-06-01",
        null,
      ],
      [
        "properties.smbProperties",
        "2025-06-01",
        null,
      ],
      [
        "properties.smbProperties.smbEncryption",
        "2025-06-01",
        null,
      ],
      [
        "properties.backupResourceId",
        "2025-06-01",
        null,
      ],
      [
        "zones",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ElasticExportPolicyRuleInput = z.object({
  "ruleIndex": z.number().int().describe(
    "Controls the priority of the export policy rule. When connecting to the volume the rule with the lowest index that applies to the connecting client is used",
  ).nullish(),
  "unixAccessRule": z.string().describe(
    "Specifies the Unix file access level for the volume. It encompasses both read-only and read-write permissions. Additionally, NoAccess can be set to block all access to the volume Known values: ReadOnly, ReadWrite, NoAccess.",
  ).nullish(),
  "nfsv3": z.string().describe(
    "Allows clients to access the volume with the NFSv3 protocol. Enable only for NFSv3 type volumes Known values: Enabled, Disabled.",
  ).nullish(),
  "nfsv4": z.string().describe(
    "Allows clients to access the volume with at least NFSv4.1 protocol. Known values: Enabled, Disabled.",
  ).nullish(),
  "allowedClients": z.array(z.string()).describe(
    "Client ingress specification for the export policy as list of IPv4 CIDRs, IPv4 host addresses and host names.",
  ).nullish(),
  "rootAccess": z.string().describe(
    "Indicates whether root access to the volume is granted to clients affected by this rule Known values: Enabled, Disabled.",
  ).nullish(),
});

const ElasticExportPolicyInput = z.object({
  "rules": z.array(ElasticExportPolicyRuleInput).describe("Export policy rule")
    .nullish(),
});

const ElasticVolumeSnapshotPropertiesInput = z.object({
  "snapshotPolicyResourceId": z.string().describe("Snapshot Policy ResourceId")
    .nullish(),
});

const ElasticVolumeBackupPropertiesInput = z.object({
  "elasticBackupPolicyResourceId": z.string().describe(
    "ResourceId used to identify Elastic Backup Policy",
  ).nullish(),
  "policyEnforcement": z.string().describe(
    "The property to decide policy is enforced or not on the volume Known values: Enforced, NotEnforced.",
  ).nullish(),
  "elasticBackupVaultResourceId": z.string().describe(
    "ResourceId used to identify Elastic Backup Vault",
  ).nullish(),
});

const ElasticVolumeDataProtectionPropertiesInput = z.object({
  "snapshot": ElasticVolumeSnapshotPropertiesInput.describe(
    "Used to apply a snapshot policy to a volume.",
  ).nullish(),
  "backup": ElasticVolumeBackupPropertiesInput.describe(
    "Used to configure backups on an elastic volume.",
  ).nullish(),
});

const ElasticSmbPropertiesInput = z.object({
  "smbEncryption": z.string().describe(
    "Used to enable or disable encryption for in-flight SMB data volume. This flag can be modified during Elastic volume update operation as well. Only applicable for SMB protocol Elastic volumes. Known values: Enabled, Disabled.",
  ).nullish(),
});

const ElasticVolumePropertiesInput = z.object({
  "filePath": z.string().describe(
    "A unique file path for the volume. Used when creating mount targets. This needs to be unique within the elastic capacity pool. Set at create; cannot change.",
  ),
  "size": z.number().int().describe(
    "Maximum size allowed for a volume in bytes. Valid values are in the range 1GiB to 16TiB. Values expressed in bytes as multiples of 1 GiB.",
  ),
  "exportPolicy": ElasticExportPolicyInput.describe(
    "Set of export policy rules",
  ).nullish(),
  "protocolTypes": z.array(z.string()).describe(
    "Set of support protocol types for the elastic volume",
  ),
  "snapshotResourceId": z.string().describe(
    "Resource identifier used to identify the Elastic Snapshot. Set at create; cannot change.",
  ).nullish(),
  "dataProtection": ElasticVolumeDataProtectionPropertiesInput.describe(
    "Data protection configuration option for the volume, including snapshot policies and backup.",
  ).nullish(),
  "snapshotDirectoryVisibility": z.string().describe(
    "Controls the visibility of the volume's read-only snapshot directory, which provides access to each of the volume's snapshots. Known values: Hidden, Visible.",
  ).nullish(),
  "smbProperties": ElasticSmbPropertiesInput.describe("SMB Properties")
    .nullish(),
  "backupResourceId": z.string().describe(
    "Resource identifier used to identify the Elastic Backup. Set at create; cannot change.",
  ).nullish(),
});

const ElasticExportPolicyRuleCreate: z.ZodType = z.object({
  "ruleIndex": z.number().int().nullish(),
  "unixAccessRule": z.string().nullish(),
  "nfsv3": z.string().nullish(),
  "nfsv4": z.string().nullish(),
  "allowedClients": z.array(z.string()).nullish(),
  "rootAccess": z.string().nullish(),
});

const ElasticExportPolicyCreate: z.ZodType = z.object({
  "rules": z.array(ElasticExportPolicyRuleCreate).nullish(),
});

const ElasticVolumeSnapshotPropertiesCreate: z.ZodType = z.object({
  "snapshotPolicyResourceId": z.string().nullish(),
});

const ElasticVolumeBackupPropertiesCreate: z.ZodType = z.object({
  "elasticBackupPolicyResourceId": z.string().nullish(),
  "policyEnforcement": z.string().nullish(),
  "elasticBackupVaultResourceId": z.string().nullish(),
});

const ElasticVolumeDataProtectionPropertiesCreate: z.ZodType = z.object({
  "snapshot": ElasticVolumeSnapshotPropertiesCreate.nullish(),
  "backup": ElasticVolumeBackupPropertiesCreate.nullish(),
});

const ElasticSmbPropertiesCreate: z.ZodType = z.object({
  "smbEncryption": z.string().nullish(),
});

const ElasticVolumePropertiesCreate: z.ZodType = z.object({
  "filePath": z.string().nullish(),
  "size": z.number().int().nullish(),
  "exportPolicy": ElasticExportPolicyCreate.nullish(),
  "protocolTypes": z.array(z.string()).nullish(),
  "snapshotResourceId": z.string().nullish(),
  "dataProtection": ElasticVolumeDataProtectionPropertiesCreate.nullish(),
  "snapshotDirectoryVisibility": z.string().nullish(),
  "smbProperties": ElasticSmbPropertiesCreate.nullish(),
  "backupResourceId": z.string().nullish(),
});

const ElasticExportPolicyRuleUpdate: z.ZodType = z.object({
  "ruleIndex": z.number().int().nullish(),
  "unixAccessRule": z.string().nullish(),
  "nfsv3": z.string().nullish(),
  "nfsv4": z.string().nullish(),
  "allowedClients": z.array(z.string()).nullish(),
  "rootAccess": z.string().nullish(),
});

const ElasticExportPolicyUpdate: z.ZodType = z.object({
  "rules": z.array(ElasticExportPolicyRuleUpdate).nullish(),
});

const ElasticVolumeSnapshotPropertiesUpdate: z.ZodType = z.object({
  "snapshotPolicyResourceId": z.string().nullish(),
});

const ElasticVolumeBackupPropertiesUpdate: z.ZodType = z.object({
  "elasticBackupPolicyResourceId": z.string().nullish(),
  "policyEnforcement": z.string().nullish(),
  "elasticBackupVaultResourceId": z.string().nullish(),
});

const ElasticVolumeDataProtectionPatchPropertiesUpdate: z.ZodType = z.object({
  "snapshot": ElasticVolumeSnapshotPropertiesUpdate.nullish(),
  "backup": ElasticVolumeBackupPropertiesUpdate.nullish(),
});

const ElasticSmbPatchPropertiesUpdate: z.ZodType = z.object({
  "smbEncryption": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "size": z.number().int().nullish(),
  "exportPolicy": ElasticExportPolicyUpdate.nullish(),
  "dataProtection": ElasticVolumeDataProtectionPatchPropertiesUpdate.nullish(),
  "snapshotDirectoryVisibility": z.string().nullish(),
  "smbProperties": ElasticSmbPatchPropertiesUpdate.nullish(),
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

const ElasticExportPolicyRule = z.looseObject({
  "ruleIndex": z.number().int().describe(
    "Controls the priority of the export policy rule. When connecting to the volume the rule with the lowest index that applies to the connecting client is used",
  ).nullish(),
  "unixAccessRule": z.string().describe(
    "Specifies the Unix file access level for the volume. It encompasses both read-only and read-write permissions. Additionally, NoAccess can be set to block all access to the volume",
  ).nullish(),
  "nfsv3": z.string().describe(
    "Allows clients to access the volume with the NFSv3 protocol. Enable only for NFSv3 type volumes",
  ).nullish(),
  "nfsv4": z.string().describe(
    "Allows clients to access the volume with at least NFSv4.1 protocol.",
  ).nullish(),
  "allowedClients": z.array(z.string()).describe(
    "Client ingress specification for the export policy as list of IPv4 CIDRs, IPv4 host addresses and host names.",
  ).nullish(),
  "rootAccess": z.string().describe(
    "Indicates whether root access to the volume is granted to clients affected by this rule",
  ).nullish(),
});

const ElasticExportPolicy = z.looseObject({
  "rules": z.array(ElasticExportPolicyRule).describe("Export policy rule")
    .nullish(),
});

const ElasticMountTargetProperties = z.looseObject({
  "ipAddress": z.string().describe(
    "The mount target's IPv4 address, used to mount the volume",
  ).nullish(),
  "smbServerFqdn": z.string().describe(
    "The SMB server's Fully Qualified Domain Name, FQDN",
  ).nullish(),
});

const ElasticVolumeSnapshotProperties = z.looseObject({
  "snapshotPolicyResourceId": z.string().describe("Snapshot Policy ResourceId")
    .nullish(),
});

const ElasticVolumeBackupProperties = z.looseObject({
  "elasticBackupPolicyResourceId": z.string().describe(
    "ResourceId used to identify Elastic Backup Policy",
  ).nullish(),
  "policyEnforcement": z.string().describe(
    "The property to decide policy is enforced or not on the volume",
  ).nullish(),
  "elasticBackupVaultResourceId": z.string().describe(
    "ResourceId used to identify Elastic Backup Vault",
  ).nullish(),
});

const ElasticVolumeDataProtectionProperties = z.looseObject({
  "snapshot": ElasticVolumeSnapshotProperties.describe(
    "Used to apply a snapshot policy to a volume.",
  ).nullish(),
  "backup": ElasticVolumeBackupProperties.describe(
    "Used to configure backups on an elastic volume.",
  ).nullish(),
});

const ElasticSmbProperties = z.looseObject({
  "smbEncryption": z.string().describe(
    "Used to enable or disable encryption for in-flight SMB data volume. This flag can be modified during Elastic volume update operation as well. Only applicable for SMB protocol Elastic volumes.",
  ).nullish(),
});

const ElasticVolumeProperties = z.looseObject({
  "filePath": z.string().describe(
    "A unique file path for the volume. Used when creating mount targets. This needs to be unique within the elastic capacity pool.",
  ).nullish(),
  "size": z.number().int().describe(
    "Maximum size allowed for a volume in bytes. Valid values are in the range 1GiB to 16TiB. Values expressed in bytes as multiples of 1 GiB.",
  ).nullish(),
  "exportPolicy": ElasticExportPolicy.describe("Set of export policy rules")
    .nullish(),
  "protocolTypes": z.array(z.string()).describe(
    "Set of support protocol types for the elastic volume",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Patching"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Moving"),
  ]).describe("Azure lifecycle management.").nullish(),
  "availabilityStatus": z.string().describe(
    "Current availability status of the resource.",
  ).nullish(),
  "snapshotResourceId": z.string().describe(
    "Resource identifier used to identify the Elastic Snapshot.",
  ).nullish(),
  "mountTargets": z.array(ElasticMountTargetProperties).describe(
    "List of mount targets that can be used to mount this volume",
  ).nullish(),
  "dataProtection": ElasticVolumeDataProtectionProperties.describe(
    "Data protection configuration option for the volume, including snapshot policies and backup.",
  ).nullish(),
  "snapshotDirectoryVisibility": z.string().describe(
    "Controls the visibility of the volume's read-only snapshot directory, which provides access to each of the volume's snapshots.",
  ).nullish(),
  "smbProperties": ElasticSmbProperties.describe("SMB Properties").nullish(),
  "backupResourceId": z.string().describe(
    "Resource identifier used to identify the Elastic Backup.",
  ).nullish(),
  "restorationState": z.string().describe(
    "The current state of the restoration process.",
  ).nullish(),
});

const ElasticVolume = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ElasticVolume").nullish(),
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
  "properties": ElasticVolumeProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ElasticVolumePropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "poolName": z.string().describe("Path parameter poolName.").optional(),
  "name": z.string().describe(
    "Name of the elastic-account-elastic-capacity-pool-elastic-volume (path parameter volumeName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "filePath": z.string().describe(
      "A unique file path for the volume. Used when creating mount targets. This needs to be unique within the elastic capacity pool. Set at create; cannot change.",
    ).nullish(),
    "size": z.number().int().describe(
      "Maximum size allowed for a volume in bytes. Valid values are in the range 1GiB to 16TiB. Values expressed in bytes as multiples of 1 GiB.",
    ).nullish(),
    "exportPolicy": ElasticExportPolicyInput.describe(
      "Set of export policy rules",
    ).nullish(),
    "protocolTypes": z.array(z.string()).describe(
      "Set of support protocol types for the elastic volume",
    ).nullish(),
    "snapshotResourceId": z.string().describe(
      "Resource identifier used to identify the Elastic Snapshot. Set at create; cannot change.",
    ).nullish(),
    "dataProtection": z.object({
      "snapshot": ElasticVolumeSnapshotPropertiesInput.describe(
        "Used to apply a snapshot policy to a volume.",
      ).nullish(),
      "backup": ElasticVolumeBackupPropertiesInput.describe(
        "Used to configure backups on an elastic volume.",
      ).nullish(),
    }).describe(
      "Data protection configuration option for the volume, including snapshot policies and backup.",
    ).nullish(),
    "snapshotDirectoryVisibility": z.string().describe(
      "Controls the visibility of the volume's read-only snapshot directory, which provides access to each of the volume's snapshots. Known values: Hidden, Visible.",
    ).nullish(),
    "smbProperties": z.object({
      "smbEncryption": z.string().describe(
        "Used to enable or disable encryption for in-flight SMB data volume. This flag can be modified during Elastic volume update operation as well. Only applicable for SMB protocol Elastic volumes. Known values: Enabled, Disabled.",
      ).nullish(),
    }).describe("SMB Properties").nullish(),
    "backupResourceId": z.string().describe(
      "Resource identifier used to identify the Elastic Backup. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "zones": z.array(z.string()).describe(
    "The availability zones. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetApp/elasticAccounts/elasticCapacityPools/elasticVolumes. Registered at `@swamp/azure/netapp/elastic-account-elastic-capacity-pool-elastic-volume`. */
export const model = {
  type:
    "@swamp/azure/netapp/elastic-account-elastic-capacity-pool-elastic-volume",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetApp/elasticAccounts/elasticCapacityPools/elasticVolumes as last read from Azure",
      schema: ElasticVolume,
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
        "A elastic-account-elastic-capacity-pool-elastic-volume found by list, named from its ARM ID",
      schema: ElasticVolume,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the elastic-account-elastic-capacity-pool-elastic-volume, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the details of the specified volume",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the elastic-account-elastic-capacity-pool-elastic-volume is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch the specified elastic volume",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the specified Elastic Volume",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List elastic-account-elastic-capacity-pool-elastic-volume resources; each is stored as an item named from its ARM ID. Operations: listByElasticPool.",
      arguments: z.object({
        listOperation: z.enum(["listByElasticPool"]).default(
          "listByElasticPool",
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
    "revert": {
      description:
        "Revert an Elastic Volume to the snapshot specified in the body",
      arguments: z.object({
        "snapshotResourceId": z.string().describe(
          "Resource identifier used to identify the Elastic Snapshot. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["revert"], "revert", args, true),
    },
  },
};
