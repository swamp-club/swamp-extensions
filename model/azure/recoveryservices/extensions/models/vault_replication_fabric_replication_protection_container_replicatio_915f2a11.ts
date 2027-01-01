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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-replication-fabric-replication-protection-container-replication-migration-item
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationMigrationItems.
 *
 * Migration item.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationMigrationItems/{migrationItemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationMigrationItems/{migrationItemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationMigrationItems/{migrationItemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationMigrationItems/{migrationItemName}",
    "lro": true,
    "query": [
      {
        "arg": "deleteOption",
        "wire": "deleteOption",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
    ],
  },
  "list:listByReplicationProtectionContainers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationMigrationItems",
    "lro": false,
    "query": [
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
      {
        "arg": "takeToken",
        "wire": "takeToken",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
    ],
  },
  "migrate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationMigrationItems/{migrationItemName}/migrate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
    ],
  },
  "pauseReplication": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationMigrationItems/{migrationItemName}/pauseReplication",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
    ],
  },
  "resumeReplication": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationMigrationItems/{migrationItemName}/resumeReplication",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
    ],
  },
  "resync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationMigrationItems/{migrationItemName}/resync",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-10",
      "2018-01-10",
    ],
  },
  "testMigrate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationMigrationItems/{migrationItemName}/testMigrate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
    ],
  },
  "testMigrateCleanup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationMigrationItems/{migrationItemName}/testMigrateCleanup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType":
      "vaults/replicationFabrics/replicationProtectionContainers/replicationMigrationItems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationMigrationItems/{migrationItemName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "fabricName": "fabricName",
      "protectionContainerName": "protectionContainerName",
      "migrationItemName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const VMwareCbtDiskInputInput = z.object({
  "diskId": z.string().describe("The disk Id."),
  "diskType": z.string().describe(
    "The disk type. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, PremiumV2_LRS, UltraSSD_LRS, StandardSSD_ZRS, Premium_ZRS.",
  ).nullish(),
  "isOSDisk": z.string().describe(
    "A value indicating whether the disk is the OS disk.",
  ),
  "logStorageAccountId": z.string().describe("The log storage account ARM Id."),
  "logStorageAccountSasSecretName": z.string().describe(
    "The key vault secret name of the log storage account.",
  ),
  "diskEncryptionSetId": z.string().describe("The DiskEncryptionSet ARM Id.")
    .nullish(),
  "confidentialDiskEncryptionSetId": z.string().describe(
    "The ConfidentialDiskEncryptionSet ARM Id.",
  ).nullish(),
  "sectorSizeInBytes": z.number().int().describe(
    "The logical sector size (in bytes), 512 by default.",
  ).nullish(),
  "iops": z.number().int().describe(
    "The number of IOPS allowed for Premium V2 and Ultra disks.",
  ).nullish(),
  "throughputInMbps": z.number().int().describe(
    "The total throughput in Mbps for Premium V2 and Ultra disks.",
  ).nullish(),
  "diskSizeInGB": z.number().int().describe("The target disk size in GB.")
    .nullish(),
});

const VMwareCbtSecurityProfilePropertiesInput = z.object({
  "targetVmSecurityType": z.string().describe(
    "The target VM security type. Known values: None, TrustedLaunch, ConfidentialVM.",
  ).nullish(),
  "isTargetVmSecureBootEnabled": z.string().describe(
    "A value indicating whether secure boot to be enabled.",
  ).nullish(),
  "isTargetVmTpmEnabled": z.string().describe(
    "A value indicating whether trusted platform module to be enabled.",
  ).nullish(),
  "isTargetVmIntegrityMonitoringEnabled": z.string().describe(
    "A value indicating whether integrity monitoring to be enabled.",
  ).nullish(),
  "isTargetVmConfidentialEncryptionEnabled": z.string().describe(
    "A value indicating whether confidential compute encryption to be enabled.",
  ).nullish(),
});

const VMwareCbtNicInputInput = z.object({
  "nicId": z.string().describe("The NIC Id."),
  "isPrimaryNic": z.string().describe(
    "A value indicating whether this is the primary NIC.",
  ),
  "targetSubnetName": z.string().describe("Target subnet name.").nullish(),
  "targetStaticIPAddress": z.string().describe("The static IP address.")
    .nullish(),
  "isSelectedForMigration": z.string().describe(
    "A value indicating whether this NIC is selected for migration.",
  ).nullish(),
  "targetNicName": z.string().describe("Target NIC name.").nullish(),
  "testSubnetName": z.string().describe("The test subnet name.").nullish(),
  "testStaticIPAddress": z.string().describe("The test static IP address.")
    .nullish(),
});

const VMwareCbtUpdateDiskInputInput = z.object({
  "diskId": z.string().describe("The disk Id."),
  "targetDiskName": z.string().describe("The target disk name.").nullish(),
  "isOSDisk": z.string().describe(
    "A value indicating whether the disk is the OS disk.",
  ).nullish(),
  "iops": z.number().int().describe(
    "The number of IOPS allowed for Premium V2 and Ultra disks.",
  ).nullish(),
  "throughputInMbps": z.number().int().describe(
    "The total throughput in Mbps for Premium V2 and Ultra disks.",
  ).nullish(),
  "diskSizeInGB": z.number().int().describe("The target disk size in GB.")
    .nullish(),
});

const VMwareCbtDiskInputCreate: z.ZodType = z.object({
  "diskId": z.string().nullish(),
  "diskType": z.string().nullish(),
  "isOSDisk": z.string().nullish(),
  "logStorageAccountId": z.string().nullish(),
  "logStorageAccountSasSecretName": z.string().nullish(),
  "diskEncryptionSetId": z.string().nullish(),
  "confidentialDiskEncryptionSetId": z.string().nullish(),
  "sectorSizeInBytes": z.number().int().nullish(),
  "iops": z.number().int().nullish(),
  "throughputInMbps": z.number().int().nullish(),
  "diskSizeInGB": z.number().int().nullish(),
});

const VMwareCbtSecurityProfilePropertiesCreate: z.ZodType = z.object({
  "targetVmSecurityType": z.string().nullish(),
  "isTargetVmSecureBootEnabled": z.string().nullish(),
  "isTargetVmTpmEnabled": z.string().nullish(),
  "isTargetVmIntegrityMonitoringEnabled": z.string().nullish(),
  "isTargetVmConfidentialEncryptionEnabled": z.string().nullish(),
});

const VMwareCbtEnableMigrationInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("VMwareCbt"),
  "vmwareMachineId": z.string().nullish(),
  "disksToInclude": z.array(VMwareCbtDiskInputCreate).nullish(),
  "licenseType": z.string().nullish(),
  "sqlServerLicenseType": z.string().nullish(),
  "linuxLicenseType": z.string().nullish(),
  "performSqlBulkRegistration": z.string().nullish(),
  "dataMoverRunAsAccountId": z.string().nullish(),
  "snapshotRunAsAccountId": z.string().nullish(),
  "targetVmName": z.string().nullish(),
  "targetVmSize": z.string().nullish(),
  "targetResourceGroupId": z.string().nullish(),
  "targetNetworkId": z.string().nullish(),
  "testNetworkId": z.string().nullish(),
  "targetSubnetName": z.string().nullish(),
  "testSubnetName": z.string().nullish(),
  "targetAvailabilitySetId": z.string().nullish(),
  "targetAvailabilityZone": z.string().nullish(),
  "targetProximityPlacementGroupId": z.string().nullish(),
  "confidentialVmKeyVaultId": z.string().nullish(),
  "targetVmSecurityProfile": VMwareCbtSecurityProfilePropertiesCreate.nullish(),
  "targetBootDiagnosticsStorageAccountId": z.string().nullish(),
  "performAutoResync": z.string().nullish(),
  "targetVmTags": z.record(z.string(), z.string().nullable()).nullish(),
  "seedDiskTags": z.record(z.string(), z.string().nullable()).nullish(),
  "targetDiskTags": z.record(z.string(), z.string().nullable()).nullish(),
  "targetNicTags": z.record(z.string(), z.string().nullable()).nullish(),
  "userSelectedOSName": z.string().nullish(),
  "targetCapacityReservationGroupId": z.string().nullish(),
});

const EnableMigrationProviderSpecificInputCreate: z.ZodType = z.union([
  VMwareCbtEnableMigrationInputCreate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const EnableMigrationInputPropertiesCreate: z.ZodType = z.object({
  "policyId": z.string().nullish(),
  "providerSpecificDetails": EnableMigrationProviderSpecificInputCreate
    .nullish(),
});

const VMwareCbtNicInputUpdate: z.ZodType = z.object({
  "nicId": z.string().nullish(),
  "isPrimaryNic": z.string().nullish(),
  "targetSubnetName": z.string().nullish(),
  "targetStaticIPAddress": z.string().nullish(),
  "isSelectedForMigration": z.string().nullish(),
  "targetNicName": z.string().nullish(),
  "testSubnetName": z.string().nullish(),
  "testStaticIPAddress": z.string().nullish(),
});

const VMwareCbtUpdateDiskInputUpdate: z.ZodType = z.object({
  "diskId": z.string().nullish(),
  "targetDiskName": z.string().nullish(),
  "isOSDisk": z.string().nullish(),
  "iops": z.number().int().nullish(),
  "throughputInMbps": z.number().int().nullish(),
  "diskSizeInGB": z.number().int().nullish(),
});

const VMwareCbtUpdateMigrationItemInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("VMwareCbt"),
  "targetVmName": z.string().nullish(),
  "targetVmSize": z.string().nullish(),
  "targetResourceGroupId": z.string().nullish(),
  "targetAvailabilitySetId": z.string().nullish(),
  "targetAvailabilityZone": z.string().nullish(),
  "targetProximityPlacementGroupId": z.string().nullish(),
  "targetBootDiagnosticsStorageAccountId": z.string().nullish(),
  "targetNetworkId": z.string().nullish(),
  "testNetworkId": z.string().nullish(),
  "vmNics": z.array(VMwareCbtNicInputUpdate).nullish(),
  "vmDisks": z.array(VMwareCbtUpdateDiskInputUpdate).nullish(),
  "licenseType": z.string().nullish(),
  "sqlServerLicenseType": z.string().nullish(),
  "linuxLicenseType": z.string().nullish(),
  "userSelectedOSName": z.string().nullish(),
  "performAutoResync": z.string().nullish(),
  "targetVmTags": z.record(z.string(), z.string().nullable()).nullish(),
  "targetDiskTags": z.record(z.string(), z.string().nullable()).nullish(),
  "targetNicTags": z.record(z.string(), z.string().nullable()).nullish(),
  "targetCapacityReservationGroupId": z.string().nullish(),
});

const UpdateMigrationItemProviderSpecificInputUpdate: z.ZodType = z.union([
  VMwareCbtUpdateMigrationItemInputUpdate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const UpdateMigrationItemInputPropertiesUpdate: z.ZodType = z.object({
  "providerSpecificDetails": UpdateMigrationItemProviderSpecificInputUpdate
    .nullish(),
});

const MigrateProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const MigrateInputPropertiesInput = z.object({
  "providerSpecificDetails": MigrateProviderSpecificInputInput.describe(
    "The provider specific details.",
  ),
});

const PauseReplicationInputPropertiesInput = z.object({
  "instanceType": z.string().describe("The class type."),
});

const ResumeReplicationProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const ResumeReplicationInputPropertiesInput = z.object({
  "providerSpecificDetails": ResumeReplicationProviderSpecificInputInput
    .describe("The provider specific input for resume replication."),
});

const ResyncProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const ResyncInputPropertiesInput = z.object({
  "providerSpecificDetails": ResyncProviderSpecificInputInput.describe(
    "The provider specific details.",
  ),
});

const TestMigrateProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const TestMigrateInputPropertiesInput = z.object({
  "providerSpecificDetails": TestMigrateProviderSpecificInputInput.describe(
    "The provider specific details.",
  ),
});

const TestMigrateCleanupInputPropertiesInput = z.object({
  "comments": z.string().describe("Test migrate cleanup comments.").nullish(),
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

const InnerHealthError = z.looseObject({
  "errorSource": z.string().describe("Source of error.").nullish(),
  "errorType": z.string().describe("Type of error.").nullish(),
  "errorLevel": z.string().describe("Level of error.").nullish(),
  "errorCategory": z.string().describe("Category of error.").nullish(),
  "errorCode": z.string().describe("Error code.").nullish(),
  "summaryMessage": z.string().describe("Summary message of the entity.")
    .nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "possibleCauses": z.string().describe("Possible causes of error.").nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action to resolve error.",
  ).nullish(),
  "creationTimeUtc": z.string().describe("Error creation time (UTC).")
    .nullish(),
  "recoveryProviderErrorMessage": z.string().describe("DRA error message.")
    .nullish(),
  "entityId": z.string().describe("ID of the entity.").nullish(),
  "errorId": z.string().describe("The health error unique id.").nullish(),
  "customerResolvability": z.string().describe(
    "Value indicating whether the health error is customer resolvable.",
  ).nullish(),
});

const HealthError = z.looseObject({
  "innerHealthErrors": z.array(InnerHealthError).describe(
    "The inner health errors. HealthError having a list of HealthError as child errors is problematic. InnerHealthError is used because this will prevent an infinite loop of structures when Hydra tries to auto-generate the contract. We are exposing the related health errors as inner health errors and all API consumers can utilize this in the same fashion as Exception -&gt; InnerException.",
  ).nullish(),
  "errorSource": z.string().describe("Source of error.").nullish(),
  "errorType": z.string().describe("Type of error.").nullish(),
  "errorLevel": z.string().describe("Level of error.").nullish(),
  "errorCategory": z.string().describe("Category of error.").nullish(),
  "errorCode": z.string().describe("Error code.").nullish(),
  "summaryMessage": z.string().describe("Summary message of the entity.")
    .nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "possibleCauses": z.string().describe("Possible causes of error.").nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action to resolve error.",
  ).nullish(),
  "creationTimeUtc": z.string().describe("Error creation time (UTC).")
    .nullish(),
  "recoveryProviderErrorMessage": z.string().describe("DRA error message.")
    .nullish(),
  "entityId": z.string().describe("ID of the entity.").nullish(),
  "errorId": z.string().describe("The health error unique id.").nullish(),
  "customerResolvability": z.string().describe(
    "Value indicating whether the health error is customer resolvable.",
  ).nullish(),
});

const CurrentJobDetails = z.looseObject({
  "jobName": z.string().describe("The job name.").nullish(),
  "jobId": z.string().describe("The ARM Id of the job being executed.")
    .nullish(),
  "startTime": z.string().describe("The start time of the job.").nullish(),
});

const CriticalJobHistoryDetails = z.looseObject({
  "jobName": z.string().describe("The job name.").nullish(),
  "jobId": z.string().describe("The ARM Id of the job being executed.")
    .nullish(),
  "startTime": z.string().describe("The start time of the job.").nullish(),
  "jobStatus": z.string().describe("The job state.").nullish(),
});

const MigrationProviderSpecificSettings = z.looseObject({
  "instanceType": z.string().describe("Gets the instance type.").nullish(),
});

const MigrationItemProperties = z.looseObject({
  "machineName": z.string().describe("The on-premise virtual machine name.")
    .nullish(),
  "policyId": z.string().describe("The ARM Id of policy governing this item.")
    .nullish(),
  "policyFriendlyName": z.string().describe(
    "The name of policy governing this item.",
  ).nullish(),
  "recoveryServicesProviderId": z.string().describe(
    "The recovery services provider ARM Id.",
  ).nullish(),
  "replicationStatus": z.string().describe("The replication status.").nullish(),
  "migrationState": z.string().describe("The migration status.").nullish(),
  "migrationStateDescription": z.string().describe(
    "The migration state description.",
  ).nullish(),
  "lastTestMigrationTime": z.string().describe("The last test migration time.")
    .nullish(),
  "lastTestMigrationStatus": z.string().describe(
    "The status of the last test migration.",
  ).nullish(),
  "lastMigrationTime": z.string().describe("The last migration time.")
    .nullish(),
  "lastMigrationStatus": z.string().describe(
    "The status of the last migration.",
  ).nullish(),
  "testMigrateState": z.string().describe("The test migrate state.").nullish(),
  "testMigrateStateDescription": z.string().describe(
    "The test migrate state description.",
  ).nullish(),
  "health": z.string().describe("The consolidated health.").nullish(),
  "healthErrors": z.array(HealthError).describe("The list of health errors.")
    .nullish(),
  "allowedOperations": z.array(z.string()).describe(
    "The allowed operations on the migration item based on the current migration state of the item.",
  ).nullish(),
  "currentJob": CurrentJobDetails.describe("The current job details.")
    .nullish(),
  "criticalJobHistory": z.array(CriticalJobHistoryDetails).describe(
    "The critical past job details.",
  ).nullish(),
  "eventCorrelationId": z.string().describe(
    "The correlation Id for events associated with this migration item.",
  ).nullish(),
  "providerSpecificDetails": MigrationProviderSpecificSettings.describe(
    "The migration provider custom settings.",
  ).nullish(),
});

const MigrationItem = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Migration item name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MigrationItemProperties.describe(
    "The migration item properties.",
  ).nullish(),
  "location": z.string().describe("Resource Location").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EnableMigrationInputPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": UpdateMigrationItemInputPropertiesUpdate.nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "fabricName": z.string().describe("Path parameter fabricName.").optional(),
  "protectionContainerName": z.string().describe(
    "Path parameter protectionContainerName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the vault-replication-fabric-replication-protection-container-replication-migration-item (path parameter migrationItemName).",
  ).optional(),
  "properties": z.object({
    "policyId": z.string().describe("The policy Id.").nullish(),
    "providerSpecificDetails": z.looseObject({
      "instanceType": z.union([z.string(), z.literal("VMwareCbt")]).describe(
        "The class type.",
      ).nullish(),
      "vmwareMachineId": z.string().describe(
        "The ARM Id of the VM discovered in VMware.",
      ).nullish(),
      "disksToInclude": z.array(VMwareCbtDiskInputInput).describe(
        "The disks to include list.",
      ).nullish(),
      "licenseType": z.string().describe(
        "License type. Known values: NotSpecified, NoLicenseType, WindowsServer.",
      ).nullish(),
      "sqlServerLicenseType": z.string().describe(
        "The SQL Server license type. Known values: NotSpecified, NoLicenseType, PAYG, AHUB.",
      ).nullish(),
      "linuxLicenseType": z.string().describe(
        "The license type for Linux VM's. Known values: NotSpecified, NoLicenseType, LinuxServer.",
      ).nullish(),
      "performSqlBulkRegistration": z.string().describe(
        "A value indicating whether bulk SQL RP registration to be done.",
      ).nullish(),
      "dataMoverRunAsAccountId": z.string().describe(
        "The data mover run as account Id.",
      ).nullish(),
      "snapshotRunAsAccountId": z.string().describe(
        "The snapshot run as account Id.",
      ).nullish(),
      "targetVmName": z.string().describe("The target VM name.").nullish(),
      "targetVmSize": z.string().describe("The target VM size.").nullish(),
      "targetResourceGroupId": z.string().describe(
        "The target resource group ARM Id.",
      ).nullish(),
      "targetNetworkId": z.string().describe("The target network ARM Id.")
        .nullish(),
      "testNetworkId": z.string().describe("The selected test network ARM Id.")
        .nullish(),
      "targetSubnetName": z.string().describe("The target subnet name.")
        .nullish(),
      "testSubnetName": z.string().describe("The selected test subnet name.")
        .nullish(),
      "targetAvailabilitySetId": z.string().describe(
        "The target availability set ARM Id.",
      ).nullish(),
      "targetAvailabilityZone": z.string().describe(
        "The target availability zone.",
      ).nullish(),
      "targetProximityPlacementGroupId": z.string().describe(
        "The target proximity placement group ARM Id.",
      ).nullish(),
      "confidentialVmKeyVaultId": z.string().describe(
        "The confidential VM key vault Id for ADE installation.",
      ).nullish(),
      "targetVmSecurityProfile": VMwareCbtSecurityProfilePropertiesInput
        .describe("The target VM security profile.").nullish(),
      "targetBootDiagnosticsStorageAccountId": z.string().describe(
        "The target boot diagnostics storage account ARM Id.",
      ).nullish(),
      "performAutoResync": z.string().describe(
        "A value indicating whether auto resync is to be done.",
      ).nullish(),
      "targetVmTags": z.record(z.string(), z.string().nullable()).describe(
        "The target VM tags.",
      ).nullish(),
      "seedDiskTags": z.record(z.string(), z.string().nullable()).describe(
        "The tags for the seed disks.",
      ).nullish(),
      "targetDiskTags": z.record(z.string(), z.string().nullable()).describe(
        "The tags for the target disks.",
      ).nullish(),
      "targetNicTags": z.record(z.string(), z.string().nullable()).describe(
        "The tags for the target NICs.",
      ).nullish(),
      "userSelectedOSName": z.string().describe("The OS name selected by user.")
        .nullish(),
      "targetCapacityReservationGroupId": z.string().describe(
        "The target capacity reservation group ARM Id.",
      ).nullish(),
      "vmNics": z.array(VMwareCbtNicInputInput).describe(
        "The list of NIC details.",
      ).nullish(),
      "vmDisks": z.array(VMwareCbtUpdateDiskInputInput).describe(
        "The list of disk update properties.",
      ).nullish(),
    }).describe("The provider specific details.").nullish(),
  }).describe("Enable migration input properties.").nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationMigrationItems. Registered at `@swamp/azure/recoveryservices/vault-replication-fabric-replication-protection-container-replication-migration-item`. */
export const model = {
  type:
    "@swamp/azure/recoveryservices/vault-replication-fabric-replication-protection-container-replication-migration-item",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationMigrationItems as last read from Azure",
      schema: MigrationItem,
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
        "A vault-replication-fabric-replication-protection-container-replication-migration-item found by list, named from its ARM ID",
      schema: MigrationItem,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-replication-fabric-replication-protection-container-replication-migration-item, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of a migration item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-replication-fabric-replication-protection-container-replication-migration-item is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "The operation to update the recovery settings of an ASR migration item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete an ASR migration item.",
      arguments: z.object({
        "deleteOption": z.string().describe("The delete option.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vault-replication-fabric-replication-protection-container-replication-migration-item resources; each is stored as an item named from its ARM ID. Operations: listByReplicationProtectionContainers.",
      arguments: z.object({
        listOperation: z.enum(["listByReplicationProtectionContainers"])
          .default("listByReplicationProtectionContainers")
          .describe("Which list operation to call"),
        "skipToken": z.string().describe("The pagination token.").optional(),
        "takeToken": z.string().describe("The page size.").optional(),
        "$filter": z.string().describe("OData filter options.").optional(),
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
    "migrate": {
      description: "The operation to initiate migration of the item.",
      arguments: z.object({
        "propertiesArg": MigrateInputPropertiesInput.describe(
          "Migrate input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["migrate"], "migrate", args, true),
    },
    "pauseReplication": {
      description: "The operation to initiate pause replication of the item.",
      arguments: z.object({
        "propertiesArg": PauseReplicationInputPropertiesInput.describe(
          "Pause replication input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["pauseReplication"],
          "pauseReplication",
          args,
          true,
        ),
    },
    "resumeReplication": {
      description: "The operation to initiate resume replication of the item.",
      arguments: z.object({
        "propertiesArg": ResumeReplicationInputPropertiesInput.describe(
          "Resume replication input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resumeReplication"],
          "resumeReplication",
          args,
          true,
        ),
    },
    "resync": {
      description:
        "The operation to resynchronize replication of an ASR migration item.",
      arguments: z.object({
        "propertiesArg": ResyncInputPropertiesInput.describe(
          "Resync input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resync"], "resync", args, true),
    },
    "testMigrate": {
      description: "The operation to initiate test migration of the item.",
      arguments: z.object({
        "propertiesArg": TestMigrateInputPropertiesInput.describe(
          "Test migrate input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testMigrate"],
          "testMigrate",
          args,
          true,
        ),
    },
    "testMigrateCleanup": {
      description: "The operation to initiate test migrate cleanup.",
      arguments: z.object({
        "propertiesArg": TestMigrateCleanupInputPropertiesInput.describe(
          "Test migrate cleanup input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testMigrateCleanup"],
          "testMigrateCleanup",
          args,
          true,
        ),
    },
  },
};
