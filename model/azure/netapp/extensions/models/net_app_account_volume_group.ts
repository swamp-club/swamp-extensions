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

// Auto-generated extension model for @swamp/azure/netapp/net-app-account-volume-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/netAppAccounts/volumeGroups.
 *
 * Volume group resource for create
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups/{volumeGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups/{volumeGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups/{volumeGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
    ],
  },
  "list:listByNetAppAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "netAppAccounts/volumeGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups/{volumeGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "volumeGroupName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.volumes[].zones",
        "2023-05-01",
        null,
      ],
      [
        "properties.volumes[].properties.usageThresholdOld",
        "2026-01-01",
        "2026-10-15-preview",
      ],
      [
        "properties.volumes[].properties.usageThreshold",
        "2026-01-01",
        null,
      ],
      [
        "properties.volumes[].properties.deleteBaseSnapshot",
        "2022-05-01",
        null,
      ],
      [
        "properties.volumes[].properties.dataProtection.backup.backupVaultId",
        "2023-11-01",
        null,
      ],
      [
        "properties.volumes[].properties.dataProtection.replication.remotePath",
        "2024-05-01",
        null,
      ],
      [
        "properties.volumes[].properties.dataProtection.replication.remotePath.externalHostName",
        "2024-05-01",
        null,
      ],
      [
        "properties.volumes[].properties.dataProtection.replication.remotePath.serverName",
        "2024-05-01",
        null,
      ],
      [
        "properties.volumes[].properties.dataProtection.replication.remotePath.volumeName",
        "2024-05-01",
        null,
      ],
      [
        "properties.volumes[].properties.dataProtection.volumeRelocation",
        "2022-09-01",
        null,
      ],
      [
        "properties.volumes[].properties.dataProtection.volumeRelocation.relocationRequested",
        "2022-09-01",
        null,
      ],
      [
        "properties.volumes[].properties.dataProtection.ransomwareProtection",
        "2025-12-01",
        null,
      ],
      [
        "properties.volumes[].properties.dataProtection.ransomwareProtection.desiredRansomwareProtectionState",
        "2025-06-01",
        null,
      ],
      [
        "properties.volumes[].properties.acceptGrowCapacityPoolForShortTermCloneSplit",
        "2025-06-01",
        null,
      ],
      [
        "properties.volumes[].properties.smbAccessBasedEnumeration",
        "2022-05-01",
        null,
      ],
      [
        "properties.volumes[].properties.smbNonBrowsable",
        "2022-05-01",
        null,
      ],
      [
        "properties.volumes[].properties.smbOplocks",
        "2026-08-01",
        null,
      ],
      [
        "properties.volumes[].properties.keyVaultPrivateEndpointResourceId",
        "2022-03-01",
        null,
      ],
      [
        "properties.volumes[].properties.ldapServerType",
        "2026-01-01",
        null,
      ],
      [
        "properties.volumes[].properties.coolAccessRetrievalPolicy",
        "2023-05-01",
        null,
      ],
      [
        "properties.volumes[].properties.coolAccessTieringPolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.volumes[].properties.asyncDirectoryDelete",
        "2026-09-01",
        null,
      ],
      [
        "properties.volumes[].properties.asyncDirectoryDelete.status",
        "2025-06-01",
        null,
      ],
      [
        "properties.volumes[].properties.asyncDirectoryDelete.trashBinName",
        "2025-06-01",
        null,
      ],
      [
        "properties.volumes[].properties.enableSubvolumes",
        "2021-10-01",
        "2026-09-01",
      ],
      [
        "properties.volumes[].properties.isLargeVolume",
        "2022-09-01",
        null,
      ],
      [
        "properties.volumes[].properties.largeVolumeType",
        "2026-01-01",
        null,
      ],
      [
        "properties.volumes[].properties.language",
        "2026-01-01",
        null,
      ],
      [
        "properties.volumes[].properties.breakthroughModeOld",
        "2026-01-01",
        "2026-06-01",
      ],
      [
        "properties.volumes[].properties.breakthroughMode",
        "2026-01-01",
        null,
      ],
      [
        "properties.volumes[].properties.geoNamespaceProperties",
        "2026-09-01",
        null,
      ],
      [
        "properties.volumes[].properties.geoNamespaceProperties.originVolume",
        "2025-06-01",
        null,
      ],
      [
        "properties.volumes[].properties.workloadApplicationType",
        "2026-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PlacementKeyValuePairsInput = z.object({
  "key": z.string().describe(
    "Key for an application specific parameter for the placement of volumes in the volume group",
  ),
  "value": z.string().describe(
    "Value for an application specific parameter for the placement of volumes in the volume group",
  ),
});

const VolumeGroupMetaDataInput = z.object({
  "groupDescription": z.string().describe("Group Description").nullish(),
  "applicationType": z.string().describe(
    "Application Type Known values: SAP-HANA, ORACLE, CUSTOM.",
  ).nullish(),
  "applicationIdentifier": z.string().describe(
    "Application specific identifier",
  ).nullish(),
  "globalPlacementRules": z.array(PlacementKeyValuePairsInput).describe(
    "Application specific placement rules for the volume group",
  ).nullish(),
});

const ExportPolicyRuleInput = z.object({
  "ruleIndex": z.number().int().describe("Order index").nullish(),
  "unixReadOnly": z.boolean().describe("Read only access").nullish(),
  "unixReadWrite": z.boolean().describe("Read and write access").nullish(),
  "kerberos5ReadOnly": z.boolean().describe(
    "Kerberos5 Read only access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5ReadWrite": z.boolean().describe(
    "Kerberos5 Read and write access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5iReadOnly": z.boolean().describe(
    "Kerberos5i Read only access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5iReadWrite": z.boolean().describe(
    "Kerberos5i Read and write access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5pReadOnly": z.boolean().describe(
    "Kerberos5p Read only access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5pReadWrite": z.boolean().describe(
    "Kerberos5p Read and write access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "cifs": z.boolean().describe("Allows CIFS protocol").nullish(),
  "nfsv3": z.boolean().describe(
    "Allows NFSv3 protocol. Enable only for NFSv3 type volumes",
  ).nullish(),
  "nfsv41": z.boolean().describe(
    "Allows NFSv4.1 protocol. Enable only for NFSv4.1 type volumes",
  ).nullish(),
  "allowedClients": z.string().describe(
    "Client ingress specification as comma separated string with IPv4 CIDRs, IPv4 host addresses and host names",
  ).nullish(),
  "hasRootAccess": z.boolean().describe("Has root access to volume").nullish(),
  "chownMode": z.string().describe(
    "This parameter specifies who is authorized to change the ownership of a file. restricted - Only root user can change the ownership of the file. unrestricted - Non-root users can change ownership of files that they own. Known values: Restricted, Unrestricted.",
  ).nullish(),
});

const VolumePropertiesExportPolicyInput = z.object({
  "rules": z.array(ExportPolicyRuleInput).describe("Export policy rule")
    .nullish(),
});

const VolumeBackupPropertiesInput = z.object({
  "backupPolicyId": z.string().describe("Backup Policy Resource ID").nullish(),
  "policyEnforced": z.boolean().describe("Policy Enforced").nullish(),
  "backupVaultId": z.string().describe("Backup Vault Resource ID").nullish(),
});

const RemotePathInput = z.object({
  "externalHostName": z.string().describe("The Path to a ONTAP Host"),
  "serverName": z.string().describe("The name of a server on the ONTAP Host"),
  "volumeName": z.string().describe("The name of a volume on the server"),
});

const ReplicationObjectInput = z.object({
  "replicationSchedule": z.string().describe(
    "Schedule Known values: _10minutely, hourly, daily.",
  ).nullish(),
  "remoteVolumeResourceId": z.string().describe(
    "The resource ID of the remote volume. Required for cross region and cross zone replication Set at create; cannot change.",
  ).nullish(),
  "remotePath": RemotePathInput.describe(
    "The full path to a volume that is to be migrated into ANF. Required for Migration volumes Set at create; cannot change.",
  ).nullish(),
  "remoteVolumeRegion": z.string().describe(
    "The remote region for the other end of the Volume Replication.",
  ).nullish(),
});

const VolumeSnapshotPropertiesInput = z.object({
  "snapshotPolicyId": z.string().describe("Snapshot Policy ResourceId")
    .nullish(),
});

const VolumeRelocationPropertiesInput = z.object({
  "relocationRequested": z.boolean().describe(
    "Has relocation been requested for this volume",
  ).nullish(),
});

const RansomwareProtectionSettingsInput = z.object({
  "desiredRansomwareProtectionState": z.string().describe(
    "The desired value of the Advanced Ransomware Protection feature state available to the volume Known values: Disabled, Enabled.",
  ).nullish(),
});

const VolumePropertiesDataProtectionInput = z.object({
  "backup": VolumeBackupPropertiesInput.describe("Backup Properties").nullish(),
  "replication": ReplicationObjectInput.describe("Replication properties")
    .nullish(),
  "snapshot": VolumeSnapshotPropertiesInput.describe("Snapshot properties.")
    .nullish(),
  "volumeRelocation": VolumeRelocationPropertiesInput.describe(
    "VolumeRelocation properties",
  ).nullish(),
  "ransomwareProtection": RansomwareProtectionSettingsInput.describe(
    "Advanced Ransomware Protection settings",
  ).nullish(),
});

const AsyncDirectoryDeleteInput = z.object({
  "status": z.string().describe(
    "Specifies whether Async Directory Delete is enabled for the volume. Known values: Enabled, Disabled.",
  ).nullish(),
  "trashBinName": z.string().describe(
    "The name of the Trash bin folder for deleted files. Max length of 255. Must contain at least one alphanumeric character (A-Z, a-z, 0-9) and may include dots (.), underscores (_), and hyphens (-).",
  ).nullish(),
});

const VolumeNamespacePropertiesInput = z.object({
  "originVolume": z.string().describe(
    "Indicates whether this volume is designated as an origin for cache volumes. Known values: Disabled, Enabled.",
  ).nullish(),
});

const VolumePropertiesInput = z.object({
  "creationToken": z.string().describe(
    "A unique file path for the volume. Used when creating mount targets Set at create; cannot change.",
  ),
  "serviceLevel": z.string().describe(
    "The service level of the file system Known values: Standard, Premium, Ultra, StandardZRS, Flexible.",
  ).nullish(),
  "usageThresholdOld": z.number().int().describe(
    "Maximum storage quota allowed for a file system in bytes. This is a soft quota used for alerting only. For regular volumes, valid values are in the range 50GiB to 100TiB. For large volumes, valid values are in the range 100TiB to 500TiB, and on an exceptional basis, from to 2400GiB to 2400TiB. Values expressed in bytes as multiples of 1 GiB.",
  ),
  "usageThreshold": z.number().int().describe(
    "Maximum storage quota allowed for a file system in bytes. This is a soft quota used for alerting only. For regular volumes, valid values are in the range 50GiB to 100TiB.\nFor large volumes, valid values are in the range 100TiB to 500TiB, and on an exceptional basis, from to 2400GiB to 2400TiB.\nFor extra large volumes, valid values are in the range 2400GiB to 7200TiB. Values expressed in bytes as multiples of 1 GiB.",
  ),
  "exportPolicy": VolumePropertiesExportPolicyInput.describe(
    "Set of export policy rules",
  ).nullish(),
  "protocolTypes": z.array(z.string()).describe(
    "Specify the protocol types for the volume. Supported values are NFSv3, NFSv4.1, and CIFS. For SMB volumes, specify CIFS.\nThe value SMB isn't supported in the protocolTypes property. Default: NFSv3",
  ).nullish(),
  "snapshotId": z.string().nullable().describe(
    "Resource identifier used to identify the Snapshot. Set at create; cannot change.",
  ).nullish(),
  "deleteBaseSnapshot": z.boolean().describe(
    "If enabled (true) the snapshot the volume was created from will be automatically deleted after the volume create operation has finished.  Defaults to false",
  ).nullish(),
  "backupId": z.string().nullable().describe(
    "Resource identifier used to identify the Backup. Set at create; cannot change.",
  ).nullish(),
  "subnetId": z.string().describe(
    "The Azure Resource URI for a delegated subnet. Must have the delegation Microsoft.NetApp/volumes",
  ),
  "networkFeatures": z.string().describe(
    "The original value of the network features type available to the volume at the time it was created. Known values: Basic, Standard, Basic_Standard, Standard_Basic. Set at create; cannot change.",
  ).nullish(),
  "volumeType": z.string().describe(
    "What type of volume is this. For destination volumes in Cross Region Replication, set type to DataProtection. For creating clone volume, set type to ShortTermClone Set at create; cannot change.",
  ).nullish(),
  "dataProtection": VolumePropertiesDataProtectionInput.describe(
    "DataProtection type volumes include an object containing details of the replication",
  ).nullish(),
  "acceptGrowCapacityPoolForShortTermCloneSplit": z.string().describe(
    "While auto splitting the short term clone volume, if the parent pool does not have enough space to accommodate the volume after split, it will be automatically resized, which will lead to increased billing. To accept capacity pool size auto grow and create a short term clone volume, set the property as accepted. Known values: Accepted, Declined. Set at create; cannot change.",
  ).nullish(),
  "snapshotDirectoryVisible": z.boolean().describe(
    "If enabled (true) the volume will contain a read-only snapshot directory which provides access to each of the volume's snapshots (defaults to true).",
  ).nullish(),
  "kerberosEnabled": z.boolean().describe(
    "Describe if a volume is KerberosEnabled. To be use with swagger version 2020-05-01 or later Set at create; cannot change.",
  ).nullish(),
  "securityStyle": z.string().describe(
    "The security style of volume, default unix, defaults to ntfs for dual protocol or CIFS protocol Known values: ntfs, unix. Set at create; cannot change.",
  ).nullish(),
  "smbEncryption": z.boolean().describe(
    "Enables encryption for in-flight smb3 data. Only applicable for SMB/DualProtocol volume. To be used with swagger version 2020-08-01 or later",
  ).nullish(),
  "smbAccessBasedEnumeration": z.string().nullable().describe(
    "Enables access-based enumeration share property for SMB Shares. Only applicable for SMB/DualProtocol volume",
  ).nullish(),
  "smbNonBrowsable": z.string().describe(
    "Enables non-browsable property for SMB Shares. Only applicable for SMB/DualProtocol volume Known values: Disabled, Enabled.",
  ).nullish(),
  "smbContinuouslyAvailable": z.boolean().describe(
    "Enables continuously available share property for smb volume. Only applicable for SMB volume",
  ).nullish(),
  "smbOplocks": z.string().describe(
    "Enables or disables SMB opportunistic lock property for SMB Shares. Only applicable for SMB/DualProtocol volume Known values: Disabled, Enabled.",
  ).nullish(),
  "throughputMibps": z.number().nullable().describe(
    "Maximum throughput in MiB/s that can be achieved by this volume and this will be accepted as input only for manual qosType volume",
  ).nullish(),
  "encryptionKeySource": z.string().describe(
    "Source of key used to encrypt data in volume. Applicable if NetApp account has encryption.keySource = 'Microsoft.KeyVault'. Possible values (case-insensitive) are: 'Microsoft.NetApp, Microsoft.KeyVault' Known values: Microsoft.NetApp, Microsoft.KeyVault.",
  ).nullish(),
  "keyVaultPrivateEndpointResourceId": z.string().describe(
    "The resource ID of private endpoint for KeyVault. It must reside in the same VNET as the volume. Only applicable if encryptionKeySource = 'Microsoft.KeyVault'.",
  ).nullish(),
  "ldapEnabled": z.boolean().describe(
    "Specifies whether LDAP is enabled or not for a given NFS volume. Set at create; cannot change.",
  ).nullish(),
  "ldapServerType": z.string().describe(
    "Specifies the type of LDAP server for a given NFS volume. Known values: ActiveDirectory, OpenLDAP, OpenLdap. Set at create; cannot change.",
  ).nullish(),
  "coolAccess": z.boolean().describe(
    "Specifies whether Cool Access(tiering) is enabled for the volume.",
  ).nullish(),
  "coolnessPeriod": z.number().int().describe(
    "Specifies the number of days after which data that is not accessed by clients will be tiered.",
  ).nullish(),
  "coolAccessRetrievalPolicy": z.string().describe(
    "coolAccessRetrievalPolicy determines the data retrieval behavior from the cool tier to standard storage based on the read pattern for cool access enabled volumes. The possible values for this field are:\nDefault - Data will be pulled from cool tier to standard storage on random reads. This policy is the default.\nOnRead - All client-driven data read is pulled from cool tier to standard storage on both sequential and random reads.\nNever - No client-driven data is pulled from cool tier to standard storage. Known values: Default, OnRead, Never.",
  ).nullish(),
  "coolAccessTieringPolicy": z.string().describe(
    "coolAccessTieringPolicy determines which cold data blocks are moved to cool tier. The possible values for this field are: Auto - Moves cold user data blocks in both the Snapshot copies and the active file system to the cool tier tier. This policy is the default. SnapshotOnly - Moves user data blocks of the Volume Snapshot copies that are not associated with the active file system to the cool tier. Known values: Auto, SnapshotOnly.",
  ).nullish(),
  "unixPermissions": z.string().nullable().describe(
    "UNIX permissions for NFS volume accepted in octal 4 digit format. First digit selects the set user ID(4), set group ID (2) and sticky (1) attributes. Second digit selects permission for the owner of the file: read (4), write (2) and execute (1). Third selects permissions for other users in the same group. the fourth for other users not in the group. 0755 - gives read/write/execute permissions to owner and read/execute to group and other users.",
  ).nullish(),
  "avsDataStore": z.string().describe(
    "Specifies whether the volume is enabled for Azure VMware Solution (AVS) datastore purpose Known values: Enabled, Disabled. Set at create; cannot change.",
  ).nullish(),
  "isDefaultQuotaEnabled": z.boolean().describe(
    "Specifies if default quota is enabled for the volume.",
  ).nullish(),
  "asyncDirectoryDelete": AsyncDirectoryDeleteInput.describe(
    "Async Directory Delete configuration for the volume.",
  ).nullish(),
  "defaultUserQuotaInKiBs": z.number().int().describe(
    "Default user quota for volume in KiBs. If isDefaultQuotaEnabled is set, the minimum value of 4 KiBs applies .",
  ).nullish(),
  "defaultGroupQuotaInKiBs": z.number().int().describe(
    "Default group quota for volume in KiBs. If isDefaultQuotaEnabled is set, the minimum value of 4 KiBs applies.",
  ).nullish(),
  "capacityPoolResourceId": z.string().describe(
    "Pool Resource Id used in case of creating a volume through volume group",
  ).nullish(),
  "proximityPlacementGroup": z.string().describe(
    "Proximity placement group associated with the volume",
  ).nullish(),
  "volumeSpecName": z.string().describe(
    "Volume spec name is the application specific designation or identifier for the particular volume in a volume group for e.g. data, log",
  ).nullish(),
  "placementRules": z.array(PlacementKeyValuePairsInput).describe(
    "Application specific placement rules for the particular volume",
  ).nullish(),
  "enableSubvolumes": z.string().describe(
    "Flag indicating whether subvolume operations are enabled on the volume\nDeprecated. Subvolume operations and this flag will be removed in a future API version. Known values: Enabled, Disabled.",
  ).nullish(),
  "isLargeVolume": z.boolean().describe(
    "Specifies whether volume is a Large Volume or Regular Volume. Set at create; cannot change.",
  ).nullish(),
  "largeVolumeType": z.string().describe(
    "Specifies the type of the Large Volume. When set to 'LargeVolume', the large volume is created with standard configuration.\nIf it is set to 'ExtraLargeVolume7Dot2PiB', the extra large volume is created with higher capacity limit 7.2PiB with cool access enabled,\ndelivering higher capacity limit with lower costs. Known values: LargeVolume, PremExtraLargeVolume7Dot2PiB. Set at create; cannot change.",
  ).nullish(),
  "language": z.string().describe(
    "Language supported for volume. Known values: c.utf-8, utf8mb4, ar, ar.utf-8, hr, hr.utf-8, cs, cs.utf-8, da, da.utf-8, nl, nl.utf-8, en, en.utf-8, fi, fi.utf-8, fr, fr.utf-8, de, de.utf-8, he, he.utf-8, hu, hu.utf-8, it, it.utf-8, ja, ja.utf-8, ja-v1, ja-v1.utf-8, ja-jp.pck, ja-jp.pck.utf-8, ja-jp.932, ja-jp.932.utf-8, ja-jp.pck-v2, ja-jp.pck-v2.utf-8, ko, ko.utf-8, no, no.utf-8, pl, pl.utf-8, pt, pt.utf-8, c, ro, ro.utf-8, ru, ru.utf-8, zh, zh.utf-8, zh.gbk, zh.gbk.utf-8, zh-tw.big5, zh-tw.big5.utf-8, zh-tw, zh-tw.utf-8, sk, sk.utf-8, sl, sl.utf-8, es, es.utf-8, sv, sv.utf-8, tr, tr.utf-8, en-us, en-us.utf-8.",
  ).nullish(),
  "breakthroughModeOld": z.string().describe(
    "Specifies whether the volume operates in Breakthrough Mode. Known values: Enabled, Disabled.",
  ).nullish(),
  "breakthroughMode": z.string().describe(
    "Specifies whether the volume operates in Breakthrough Mode. Known values: Enabled, Disabled. Set at create; cannot change.",
  ).nullish(),
  "geoNamespaceProperties": VolumeNamespacePropertiesInput.describe(
    "Geographic namespace properties for this volume.",
  ).nullish(),
  "workloadApplicationType": z.string().describe(
    "Specifies the workload application type. Known values: DatabaseSAPHANA, DatabaseDB2, DatabaseOracle, DatabaseOther, AVDFSLogix, AVDOther, CitrixFSLogix, CitrixOther, AzureVMwareSolutionDatastore, AzureVMwareSolutionGuestMount, AzureRedHatOpenShift, AzureKubernetesService, Other. Set at create; cannot change.",
  ).nullish(),
});

const VolumeGroupVolumePropertiesInput = z.object({
  "name": z.string().describe("Resource name").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "zones": z.array(z.string()).describe(
    "Availability Zone Set at create; cannot change.",
  ).nullish(),
  "properties": VolumePropertiesInput.describe("Volume properties"),
});

const VolumeGroupPropertiesInput = z.object({
  "groupMetaData": VolumeGroupMetaDataInput.describe("Volume group details")
    .nullish(),
  "volumes": z.array(VolumeGroupVolumePropertiesInput).describe(
    "List of volumes from group",
  ).nullish(),
});

const PlacementKeyValuePairsCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const VolumeGroupMetaDataCreate: z.ZodType = z.object({
  "groupDescription": z.string().nullish(),
  "applicationType": z.string().nullish(),
  "applicationIdentifier": z.string().nullish(),
  "globalPlacementRules": z.array(PlacementKeyValuePairsCreate).nullish(),
});

const ExportPolicyRuleCreate: z.ZodType = z.object({
  "ruleIndex": z.number().int().nullish(),
  "unixReadOnly": z.boolean().nullish(),
  "unixReadWrite": z.boolean().nullish(),
  "kerberos5ReadOnly": z.boolean().nullish(),
  "kerberos5ReadWrite": z.boolean().nullish(),
  "kerberos5iReadOnly": z.boolean().nullish(),
  "kerberos5iReadWrite": z.boolean().nullish(),
  "kerberos5pReadOnly": z.boolean().nullish(),
  "kerberos5pReadWrite": z.boolean().nullish(),
  "cifs": z.boolean().nullish(),
  "nfsv3": z.boolean().nullish(),
  "nfsv41": z.boolean().nullish(),
  "allowedClients": z.string().nullish(),
  "hasRootAccess": z.boolean().nullish(),
  "chownMode": z.string().nullish(),
});

const VolumePropertiesExportPolicyCreate: z.ZodType = z.object({
  "rules": z.array(ExportPolicyRuleCreate).nullish(),
});

const VolumeBackupPropertiesCreate: z.ZodType = z.object({
  "backupPolicyId": z.string().nullish(),
  "policyEnforced": z.boolean().nullish(),
  "backupVaultId": z.string().nullish(),
});

const RemotePathCreate: z.ZodType = z.object({
  "externalHostName": z.string().nullish(),
  "serverName": z.string().nullish(),
  "volumeName": z.string().nullish(),
});

const ReplicationObjectCreate: z.ZodType = z.object({
  "replicationSchedule": z.string().nullish(),
  "remoteVolumeResourceId": z.string().nullish(),
  "remotePath": RemotePathCreate.nullish(),
  "remoteVolumeRegion": z.string().nullish(),
});

const VolumeSnapshotPropertiesCreate: z.ZodType = z.object({
  "snapshotPolicyId": z.string().nullish(),
});

const VolumeRelocationPropertiesCreate: z.ZodType = z.object({
  "relocationRequested": z.boolean().nullish(),
});

const RansomwareProtectionSettingsCreate: z.ZodType = z.object({
  "desiredRansomwareProtectionState": z.string().nullish(),
});

const VolumePropertiesDataProtectionCreate: z.ZodType = z.object({
  "backup": VolumeBackupPropertiesCreate.nullish(),
  "replication": ReplicationObjectCreate.nullish(),
  "snapshot": VolumeSnapshotPropertiesCreate.nullish(),
  "volumeRelocation": VolumeRelocationPropertiesCreate.nullish(),
  "ransomwareProtection": RansomwareProtectionSettingsCreate.nullish(),
});

const AsyncDirectoryDeleteCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "trashBinName": z.string().nullish(),
});

const VolumeNamespacePropertiesCreate: z.ZodType = z.object({
  "originVolume": z.string().nullish(),
});

const VolumePropertiesCreate: z.ZodType = z.object({
  "creationToken": z.string().nullish(),
  "serviceLevel": z.string().nullish(),
  "usageThresholdOld": z.number().int().nullish(),
  "usageThreshold": z.number().int().nullish(),
  "exportPolicy": VolumePropertiesExportPolicyCreate.nullish(),
  "protocolTypes": z.array(z.string()).nullish(),
  "snapshotId": z.string().nullable().nullish(),
  "deleteBaseSnapshot": z.boolean().nullish(),
  "backupId": z.string().nullable().nullish(),
  "subnetId": z.string().nullish(),
  "networkFeatures": z.string().nullish(),
  "volumeType": z.string().nullish(),
  "dataProtection": VolumePropertiesDataProtectionCreate.nullish(),
  "acceptGrowCapacityPoolForShortTermCloneSplit": z.string().nullish(),
  "snapshotDirectoryVisible": z.boolean().nullish(),
  "kerberosEnabled": z.boolean().nullish(),
  "securityStyle": z.string().nullish(),
  "smbEncryption": z.boolean().nullish(),
  "smbAccessBasedEnumeration": z.string().nullable().nullish(),
  "smbNonBrowsable": z.string().nullish(),
  "smbContinuouslyAvailable": z.boolean().nullish(),
  "smbOplocks": z.string().nullish(),
  "throughputMibps": z.number().nullable().nullish(),
  "encryptionKeySource": z.string().nullish(),
  "keyVaultPrivateEndpointResourceId": z.string().nullish(),
  "ldapEnabled": z.boolean().nullish(),
  "ldapServerType": z.string().nullish(),
  "coolAccess": z.boolean().nullish(),
  "coolnessPeriod": z.number().int().nullish(),
  "coolAccessRetrievalPolicy": z.string().nullish(),
  "coolAccessTieringPolicy": z.string().nullish(),
  "unixPermissions": z.string().nullable().nullish(),
  "avsDataStore": z.string().nullish(),
  "isDefaultQuotaEnabled": z.boolean().nullish(),
  "asyncDirectoryDelete": AsyncDirectoryDeleteCreate.nullish(),
  "defaultUserQuotaInKiBs": z.number().int().nullish(),
  "defaultGroupQuotaInKiBs": z.number().int().nullish(),
  "capacityPoolResourceId": z.string().nullish(),
  "proximityPlacementGroup": z.string().nullish(),
  "volumeSpecName": z.string().nullish(),
  "placementRules": z.array(PlacementKeyValuePairsCreate).nullish(),
  "enableSubvolumes": z.string().nullish(),
  "isLargeVolume": z.boolean().nullish(),
  "largeVolumeType": z.string().nullish(),
  "language": z.string().nullish(),
  "breakthroughModeOld": z.string().nullish(),
  "breakthroughMode": z.string().nullish(),
  "geoNamespaceProperties": VolumeNamespacePropertiesCreate.nullish(),
  "workloadApplicationType": z.string().nullish(),
});

const VolumeGroupVolumePropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "zones": z.array(z.string()).nullish(),
  "properties": VolumePropertiesCreate.nullish(),
});

const VolumeGroupPropertiesCreate: z.ZodType = z.object({
  "groupMetaData": VolumeGroupMetaDataCreate.nullish(),
  "volumes": z.array(VolumeGroupVolumePropertiesCreate).nullish(),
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

const PlacementKeyValuePairs = z.looseObject({
  "key": z.string().describe(
    "Key for an application specific parameter for the placement of volumes in the volume group",
  ).nullish(),
  "value": z.string().describe(
    "Value for an application specific parameter for the placement of volumes in the volume group",
  ).nullish(),
});

const VolumeGroupMetaData = z.looseObject({
  "groupDescription": z.string().describe("Group Description").nullish(),
  "applicationType": z.string().describe("Application Type").nullish(),
  "applicationIdentifier": z.string().describe(
    "Application specific identifier",
  ).nullish(),
  "globalPlacementRules": z.array(PlacementKeyValuePairs).describe(
    "Application specific placement rules for the volume group",
  ).nullish(),
  "volumesCount": z.number().int().describe("Number of volumes in volume group")
    .nullish(),
});

const ExportPolicyRule = z.looseObject({
  "ruleIndex": z.number().int().describe("Order index").nullish(),
  "unixReadOnly": z.boolean().describe("Read only access").nullish(),
  "unixReadWrite": z.boolean().describe("Read and write access").nullish(),
  "kerberos5ReadOnly": z.boolean().describe(
    "Kerberos5 Read only access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5ReadWrite": z.boolean().describe(
    "Kerberos5 Read and write access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5iReadOnly": z.boolean().describe(
    "Kerberos5i Read only access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5iReadWrite": z.boolean().describe(
    "Kerberos5i Read and write access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5pReadOnly": z.boolean().describe(
    "Kerberos5p Read only access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5pReadWrite": z.boolean().describe(
    "Kerberos5p Read and write access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "cifs": z.boolean().describe("Allows CIFS protocol").nullish(),
  "nfsv3": z.boolean().describe(
    "Allows NFSv3 protocol. Enable only for NFSv3 type volumes",
  ).nullish(),
  "nfsv41": z.boolean().describe(
    "Allows NFSv4.1 protocol. Enable only for NFSv4.1 type volumes",
  ).nullish(),
  "allowedClients": z.string().describe(
    "Client ingress specification as comma separated string with IPv4 CIDRs, IPv4 host addresses and host names",
  ).nullish(),
  "hasRootAccess": z.boolean().describe("Has root access to volume").nullish(),
  "chownMode": z.string().describe(
    "This parameter specifies who is authorized to change the ownership of a file. restricted - Only root user can change the ownership of the file. unrestricted - Non-root users can change ownership of files that they own.",
  ).nullish(),
});

const VolumePropertiesExportPolicy = z.looseObject({
  "rules": z.array(ExportPolicyRule).describe("Export policy rule").nullish(),
});

const MountTargetProperties = z.looseObject({
  "mountTargetId": z.string().describe(
    "UUID v4 used to identify the MountTarget",
  ).nullish(),
  "fileSystemId": z.string().describe(
    "UUID v4 used to identify the MountTarget",
  ).nullish(),
  "ipAddress": z.string().describe("The mount target's IPv4 address").nullish(),
  "smbServerFqdn": z.string().describe(
    "The SMB server's Fully Qualified Domain Name, FQDN",
  ).nullish(),
});

const VolumeBackupProperties = z.looseObject({
  "backupPolicyId": z.string().describe("Backup Policy Resource ID").nullish(),
  "policyEnforced": z.boolean().describe("Policy Enforced").nullish(),
  "backupVaultId": z.string().describe("Backup Vault Resource ID").nullish(),
});

const RemotePath = z.looseObject({
  "externalHostName": z.string().describe("The Path to a ONTAP Host").nullish(),
  "serverName": z.string().describe("The name of a server on the ONTAP Host")
    .nullish(),
  "volumeName": z.string().describe("The name of a volume on the server")
    .nullish(),
});

const DestinationReplication = z.looseObject({
  "resourceId": z.string().describe("The resource ID of the remote volume")
    .nullish(),
  "replicationType": z.string().describe(
    "Indicates whether the replication is cross zone or cross region.",
  ).nullish(),
  "region": z.string().describe("The remote region for the destination volume.")
    .nullish(),
  "zone": z.string().describe("The remote zone for the destination volume.")
    .nullish(),
});

const ReplicationObject = z.looseObject({
  "replicationId": z.string().describe("Id").nullish(),
  "endpointType": z.string().describe(
    "Indicates whether the local volume is the source or destination for the Volume Replication",
  ).nullish(),
  "replicationSchedule": z.string().describe("Schedule").nullish(),
  "remoteVolumeResourceId": z.string().describe(
    "The resource ID of the remote volume. Required for cross region and cross zone replication",
  ).nullish(),
  "remotePath": RemotePath.describe(
    "The full path to a volume that is to be migrated into ANF. Required for Migration volumes",
  ).nullish(),
  "remoteVolumeRegion": z.string().describe(
    "The remote region for the other end of the Volume Replication.",
  ).nullish(),
  "destinationReplications": z.array(DestinationReplication).describe(
    "A list of destination replications",
  ).nullish(),
  "externalReplicationSetupStatus": z.string().describe(
    "Property that only applies to external replications. Provides a machine-readable value for the status of the external replication setup.",
  ).nullish(),
  "externalReplicationSetupInfo": z.string().describe(
    "Contains human-readable instructions on what the next step is to finish the external replication setup.",
  ).nullish(),
  "mirrorState": z.string().describe(
    "The mirror state property describes the current status of data replication for a replication. It provides insight into whether the data is actively being mirrored, if the replication process has been paused, or if it has yet to be initialized.",
  ).nullish(),
  "relationshipStatus": z.string().describe(
    "The status of the Volume Replication",
  ).nullish(),
});

const VolumeSnapshotProperties = z.looseObject({
  "snapshotPolicyId": z.string().describe("Snapshot Policy ResourceId")
    .nullish(),
});

const VolumeRelocationProperties = z.looseObject({
  "relocationRequested": z.boolean().describe(
    "Has relocation been requested for this volume",
  ).nullish(),
  "readyToBeFinalized": z.boolean().describe(
    "Has relocation finished and is ready to be cleaned up",
  ).nullish(),
});

const RansomwareProtectionSettings = z.looseObject({
  "desiredRansomwareProtectionState": z.string().describe(
    "The desired value of the Advanced Ransomware Protection feature state available to the volume",
  ).nullish(),
  "actualRansomwareProtectionState": z.string().describe(
    "The actual state of the Advanced Ransomware Protection feature currently active on the volume",
  ).nullish(),
});

const VolumePropertiesDataProtection = z.looseObject({
  "backup": VolumeBackupProperties.describe("Backup Properties").nullish(),
  "replication": ReplicationObject.describe("Replication properties").nullish(),
  "snapshot": VolumeSnapshotProperties.describe("Snapshot properties.")
    .nullish(),
  "volumeRelocation": VolumeRelocationProperties.describe(
    "VolumeRelocation properties",
  ).nullish(),
  "ransomwareProtection": RansomwareProtectionSettings.describe(
    "Advanced Ransomware Protection settings",
  ).nullish(),
});

const AsyncDirectoryDelete = z.looseObject({
  "status": z.string().describe(
    "Specifies whether Async Directory Delete is enabled for the volume.",
  ).nullish(),
  "trashBinName": z.string().describe(
    "The name of the Trash bin folder for deleted files. Max length of 255. Must contain at least one alphanumeric character (A-Z, a-z, 0-9) and may include dots (.), underscores (_), and hyphens (-).",
  ).nullish(),
});

const VolumeNamespaceProperties = z.looseObject({
  "originVolume": z.string().describe(
    "Indicates whether this volume is designated as an origin for cache volumes.",
  ).nullish(),
});

const VolumeProperties = z.looseObject({
  "fileSystemId": z.string().describe("Unique FileSystem Identifier.")
    .nullish(),
  "creationToken": z.string().describe(
    "A unique file path for the volume. Used when creating mount targets",
  ).nullish(),
  "serviceLevel": z.string().describe("The service level of the file system")
    .nullish(),
  "usageThresholdOld": z.number().int().describe(
    "Maximum storage quota allowed for a file system in bytes. This is a soft quota used for alerting only. For regular volumes, valid values are in the range 50GiB to 100TiB. For large volumes, valid values are in the range 100TiB to 500TiB, and on an exceptional basis, from to 2400GiB to 2400TiB. Values expressed in bytes as multiples of 1 GiB.",
  ).nullish(),
  "usageThreshold": z.number().int().describe(
    "Maximum storage quota allowed for a file system in bytes. This is a soft quota used for alerting only. For regular volumes, valid values are in the range 50GiB to 100TiB.\nFor large volumes, valid values are in the range 100TiB to 500TiB, and on an exceptional basis, from to 2400GiB to 2400TiB.\nFor extra large volumes, valid values are in the range 2400GiB to 7200TiB. Values expressed in bytes as multiples of 1 GiB.",
  ).nullish(),
  "exportPolicy": VolumePropertiesExportPolicy.describe(
    "Set of export policy rules",
  ).nullish(),
  "protocolTypes": z.array(z.string()).describe(
    "Specify the protocol types for the volume. Supported values are NFSv3, NFSv4.1, and CIFS. For SMB volumes, specify CIFS.\nThe value SMB isn't supported in the protocolTypes property. Default: NFSv3",
  ).nullish(),
  "provisioningState": z.string().describe("Azure lifecycle management")
    .nullish(),
  "snapshotId": z.string().nullable().describe(
    "Resource identifier used to identify the Snapshot.",
  ).nullish(),
  "deleteBaseSnapshot": z.boolean().describe(
    "If enabled (true) the snapshot the volume was created from will be automatically deleted after the volume create operation has finished.  Defaults to false",
  ).nullish(),
  "backupId": z.string().nullable().describe(
    "Resource identifier used to identify the Backup.",
  ).nullish(),
  "baremetalTenantId": z.string().describe(
    "Unique Baremetal Tenant Identifier.",
  ).nullish(),
  "subnetId": z.string().describe(
    "The Azure Resource URI for a delegated subnet. Must have the delegation Microsoft.NetApp/volumes",
  ).nullish(),
  "networkFeatures": z.string().describe(
    "The original value of the network features type available to the volume at the time it was created.",
  ).nullish(),
  "effectiveNetworkFeatures": z.string().describe(
    "The effective value of the network features type available to the volume, or current effective state of update.",
  ).nullish(),
  "networkSiblingSetId": z.string().describe(
    "Network Sibling Set ID for the the group of volumes sharing networking resources.",
  ).nullish(),
  "storageToNetworkProximity": z.string().describe(
    "Provides storage to network proximity information for the volume.",
  ).nullish(),
  "mountTargets": z.array(MountTargetProperties).describe(
    "List of mount targets",
  ).nullish(),
  "volumeType": z.string().describe(
    "What type of volume is this. For destination volumes in Cross Region Replication, set type to DataProtection. For creating clone volume, set type to ShortTermClone",
  ).nullish(),
  "dataProtection": VolumePropertiesDataProtection.describe(
    "DataProtection type volumes include an object containing details of the replication",
  ).nullish(),
  "acceptGrowCapacityPoolForShortTermCloneSplit": z.string().describe(
    "While auto splitting the short term clone volume, if the parent pool does not have enough space to accommodate the volume after split, it will be automatically resized, which will lead to increased billing. To accept capacity pool size auto grow and create a short term clone volume, set the property as accepted.",
  ).nullish(),
  "isRestoring": z.boolean().describe("Restoring").nullish(),
  "snapshotDirectoryVisible": z.boolean().describe(
    "If enabled (true) the volume will contain a read-only snapshot directory which provides access to each of the volume's snapshots (defaults to true).",
  ).nullish(),
  "kerberosEnabled": z.boolean().describe(
    "Describe if a volume is KerberosEnabled. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "securityStyle": z.string().describe(
    "The security style of volume, default unix, defaults to ntfs for dual protocol or CIFS protocol",
  ).nullish(),
  "smbEncryption": z.boolean().describe(
    "Enables encryption for in-flight smb3 data. Only applicable for SMB/DualProtocol volume. To be used with swagger version 2020-08-01 or later",
  ).nullish(),
  "smbAccessBasedEnumeration": z.string().nullable().describe(
    "Enables access-based enumeration share property for SMB Shares. Only applicable for SMB/DualProtocol volume",
  ).nullish(),
  "smbNonBrowsable": z.string().describe(
    "Enables non-browsable property for SMB Shares. Only applicable for SMB/DualProtocol volume",
  ).nullish(),
  "smbContinuouslyAvailable": z.boolean().describe(
    "Enables continuously available share property for smb volume. Only applicable for SMB volume",
  ).nullish(),
  "smbOplocks": z.string().describe(
    "Enables or disables SMB opportunistic lock property for SMB Shares. Only applicable for SMB/DualProtocol volume",
  ).nullish(),
  "throughputMibps": z.number().nullable().describe(
    "Maximum throughput in MiB/s that can be achieved by this volume and this will be accepted as input only for manual qosType volume",
  ).nullish(),
  "actualThroughputMibps": z.number().describe(
    "Actual throughput in MiB/s for auto qosType volumes calculated based on size and serviceLevel",
  ).nullish(),
  "encryptionKeySource": z.string().describe(
    "Source of key used to encrypt data in volume. Applicable if NetApp account has encryption.keySource = 'Microsoft.KeyVault'. Possible values (case-insensitive) are: 'Microsoft.NetApp, Microsoft.KeyVault'",
  ).nullish(),
  "keyVaultPrivateEndpointResourceId": z.string().describe(
    "The resource ID of private endpoint for KeyVault. It must reside in the same VNET as the volume. Only applicable if encryptionKeySource = 'Microsoft.KeyVault'.",
  ).nullish(),
  "ldapEnabled": z.boolean().describe(
    "Specifies whether LDAP is enabled or not for a given NFS volume.",
  ).nullish(),
  "ldapServerType": z.string().describe(
    "Specifies the type of LDAP server for a given NFS volume.",
  ).nullish(),
  "coolAccess": z.boolean().describe(
    "Specifies whether Cool Access(tiering) is enabled for the volume.",
  ).nullish(),
  "coolnessPeriod": z.number().int().describe(
    "Specifies the number of days after which data that is not accessed by clients will be tiered.",
  ).nullish(),
  "coolAccessRetrievalPolicy": z.string().describe(
    "coolAccessRetrievalPolicy determines the data retrieval behavior from the cool tier to standard storage based on the read pattern for cool access enabled volumes. The possible values for this field are:\nDefault - Data will be pulled from cool tier to standard storage on random reads. This policy is the default.\nOnRead - All client-driven data read is pulled from cool tier to standard storage on both sequential and random reads.\nNever - No client-driven data is pulled from cool tier to standard storage.",
  ).nullish(),
  "coolAccessTieringPolicy": z.string().describe(
    "coolAccessTieringPolicy determines which cold data blocks are moved to cool tier. The possible values for this field are: Auto - Moves cold user data blocks in both the Snapshot copies and the active file system to the cool tier tier. This policy is the default. SnapshotOnly - Moves user data blocks of the Volume Snapshot copies that are not associated with the active file system to the cool tier.",
  ).nullish(),
  "unixPermissions": z.string().nullable().describe(
    "UNIX permissions for NFS volume accepted in octal 4 digit format. First digit selects the set user ID(4), set group ID (2) and sticky (1) attributes. Second digit selects permission for the owner of the file: read (4), write (2) and execute (1). Third selects permissions for other users in the same group. the fourth for other users not in the group. 0755 - gives read/write/execute permissions to owner and read/execute to group and other users.",
  ).nullish(),
  "cloneProgress": z.number().int().nullable().describe(
    "When a volume is being restored from another volume's snapshot, will show the percentage completion of this cloning process. When this value is empty/null there is no cloning process currently happening on this volume. This value will update every 5 minutes during cloning.",
  ).nullish(),
  "fileAccessLogs": z.string().describe(
    "Flag indicating whether file access logs are enabled for the volume, based on active diagnostic settings present on the volume.",
  ).nullish(),
  "avsDataStore": z.string().describe(
    "Specifies whether the volume is enabled for Azure VMware Solution (AVS) datastore purpose",
  ).nullish(),
  "dataStoreResourceId": z.array(z.string()).describe(
    "Data store resource unique identifier",
  ).nullish(),
  "isDefaultQuotaEnabled": z.boolean().describe(
    "Specifies if default quota is enabled for the volume.",
  ).nullish(),
  "asyncDirectoryDelete": AsyncDirectoryDelete.describe(
    "Async Directory Delete configuration for the volume.",
  ).nullish(),
  "defaultUserQuotaInKiBs": z.number().int().describe(
    "Default user quota for volume in KiBs. If isDefaultQuotaEnabled is set, the minimum value of 4 KiBs applies .",
  ).nullish(),
  "defaultGroupQuotaInKiBs": z.number().int().describe(
    "Default group quota for volume in KiBs. If isDefaultQuotaEnabled is set, the minimum value of 4 KiBs applies.",
  ).nullish(),
  "maximumNumberOfFiles": z.number().int().describe(
    "Maximum number of files allowed. Needs a service request in order to be changed. Only allowed to be changed if volume quota is more than 4TiB.",
  ).nullish(),
  "volumeGroupName": z.string().describe("Volume Group Name").nullish(),
  "capacityPoolResourceId": z.string().describe(
    "Pool Resource Id used in case of creating a volume through volume group",
  ).nullish(),
  "proximityPlacementGroup": z.string().describe(
    "Proximity placement group associated with the volume",
  ).nullish(),
  "t2Network": z.string().describe("T2 network information").nullish(),
  "volumeSpecName": z.string().describe(
    "Volume spec name is the application specific designation or identifier for the particular volume in a volume group for e.g. data, log",
  ).nullish(),
  "encrypted": z.boolean().describe(
    "Specifies if the volume is encrypted or not. Only available on volumes created or updated after 2022-01-01.",
  ).nullish(),
  "placementRules": z.array(PlacementKeyValuePairs).describe(
    "Application specific placement rules for the particular volume",
  ).nullish(),
  "enableSubvolumes": z.string().describe(
    "Flag indicating whether subvolume operations are enabled on the volume\nDeprecated. Subvolume operations and this flag will be removed in a future API version.",
  ).nullish(),
  "provisionedAvailabilityZone": z.string().nullable().describe(
    "The availability zone where the volume is provisioned. This refers to the logical availability zone where the volume resides.",
  ).nullish(),
  "isLargeVolume": z.boolean().describe(
    "Specifies whether volume is a Large Volume or Regular Volume.",
  ).nullish(),
  "largeVolumeType": z.string().describe(
    "Specifies the type of the Large Volume. When set to 'LargeVolume', the large volume is created with standard configuration.\nIf it is set to 'ExtraLargeVolume7Dot2PiB', the extra large volume is created with higher capacity limit 7.2PiB with cool access enabled,\ndelivering higher capacity limit with lower costs.",
  ).nullish(),
  "originatingResourceId": z.string().nullable().describe(
    "Id of the snapshot or backup that the volume is restored from.",
  ).nullish(),
  "inheritedSizeInBytes": z.number().int().nullable().describe(
    "Space shared by short term clone volume with parent volume in bytes.",
  ).nullish(),
  "language": z.string().describe("Language supported for volume.").nullish(),
  "breakthroughModeOld": z.string().describe(
    "Specifies whether the volume operates in Breakthrough Mode.",
  ).nullish(),
  "breakthroughMode": z.string().describe(
    "Specifies whether the volume operates in Breakthrough Mode.",
  ).nullish(),
  "geoNamespaceProperties": VolumeNamespaceProperties.describe(
    "Geographic namespace properties for this volume.",
  ).nullish(),
  "workloadApplicationType": z.string().describe(
    "Specifies the workload application type.",
  ).nullish(),
});

const VolumeGroupVolumeProperties = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "zones": z.array(z.string()).describe("Availability Zone").nullish(),
  "properties": VolumeProperties.describe("Volume properties").nullish(),
});

const VolumeGroupProperties = z.looseObject({
  "provisioningState": z.string().describe("Azure lifecycle management")
    .nullish(),
  "groupMetaData": VolumeGroupMetaData.describe("Volume group details")
    .nullish(),
  "volumes": z.array(VolumeGroupVolumeProperties).describe(
    "List of volumes from group",
  ).nullish(),
});

const VolumeGroupDetails = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the volumeGroup").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": VolumeGroupProperties.describe("Volume group properties")
    .nullish(),
  "location": z.string().describe("Resource location").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VolumeGroupPropertiesCreate.nullish(),
  "location": z.string().nullish(),
});

const REQUIRED: string[] = [];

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
    "Name of the net-app-account-volume-group (path parameter volumeGroupName).",
  ).optional(),
  "properties": VolumeGroupPropertiesInput.describe("Volume group properties")
    .nullish(),
  "location": z.string().describe(
    "Resource location Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetApp/netAppAccounts/volumeGroups. Registered at `@swamp/azure/netapp/net-app-account-volume-group`. */
export const model = {
  type: "@swamp/azure/netapp/net-app-account-volume-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: list",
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
        "Microsoft.NetApp/netAppAccounts/volumeGroups as last read from Azure",
      schema: VolumeGroupDetails,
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
        "A net-app-account-volume-group found by list, named from its ARM ID",
      schema: VolumeGroupDetails,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the net-app-account-volume-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Get details of the specified volume group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the net-app-account-volume-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete the specified volume group only if there are no volumes under volume group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List net-app-account-volume-group resources; each is stored as an item named from its ARM ID. Operations: listByNetAppAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByNetAppAccount"]).default(
          "listByNetAppAccount",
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
