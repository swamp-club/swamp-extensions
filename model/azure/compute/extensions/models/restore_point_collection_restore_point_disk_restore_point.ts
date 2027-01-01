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

// Auto-generated extension model for @swamp/azure/compute/restore-point-collection-restore-point-disk-restore-point
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/restorePointCollections/restorePoints/diskRestorePoints.
 *
 * Properties of disk restore point
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/restorePointCollections/{restorePointCollectionName}/restorePoints/{vmRestorePointName}/diskRestorePoints/{diskRestorePointName}",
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
    ],
  },
  "list:listByRestorePoint": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/restorePointCollections/{restorePointCollectionName}/restorePoints/{vmRestorePointName}/diskRestorePoints",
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
    ],
  },
  "grantAccess": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/restorePointCollections/{restorePointCollectionName}/restorePoints/{vmRestorePointName}/diskRestorePoints/{diskRestorePointName}/beginGetAccess",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "access",
        "wire": "access",
      },
      {
        "arg": "durationInSeconds",
        "wire": "durationInSeconds",
      },
      {
        "arg": "getSecureVMGuestStateSAS",
        "wire": "getSecureVMGuestStateSAS",
      },
      {
        "arg": "fileFormat",
        "wire": "fileFormat",
      },
    ],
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
    ],
  },
  "revokeAccess": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/restorePointCollections/{restorePointCollectionName}/restorePoints/{vmRestorePointName}/diskRestorePoints/{diskRestorePointName}/endGetAccess",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "restorePointCollections/restorePoints/diskRestorePoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/restorePointCollections/{restorePointCollectionName}/restorePoints/{vmRestorePointName}/diskRestorePoints/{diskRestorePointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "restorePointCollectionName": "restorePointCollectionName",
      "vmRestorePointName": "vmRestorePointName",
      "diskRestorePointName": "name",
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
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const DiskPurchasePlan = z.looseObject({
  "name": z.string().describe("The plan ID.").nullish(),
  "publisher": z.string().describe("The publisher ID.").nullish(),
  "product": z.string().describe(
    "Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.",
  ).nullish(),
  "promotionCode": z.string().describe("The Offer Promotion Code.").nullish(),
});

const SupportedCapabilities = z.looseObject({
  "diskControllerTypes": z.string().describe(
    "The disk controllers that an OS disk supports. If set it can be SCSI or SCSI, NVME or NVME, SCSI.",
  ).nullish(),
  "acceleratedNetwork": z.boolean().describe(
    "True if the image from which the OS disk is created supports accelerated networking.",
  ).nullish(),
  "architecture": z.string().describe(
    "CPU architecture supported by an OS disk.",
  ).nullish(),
  "supportedSecurityOption": z.string().describe(
    "Refers to the security capability of the disk supported to create a Trusted launch or Confidential VM",
  ).nullish(),
});

const Encryption = z.looseObject({
  "diskEncryptionSetId": z.string().describe(
    "ResourceId of the disk encryption set to use for enabling encryption at rest.",
  ).nullish(),
  "type": z.string().describe(
    "The type of key used to encrypt the data of the disk.",
  ).nullish(),
});

const DiskSecurityProfile = z.looseObject({
  "securityType": z.string().describe(
    "Specifies the SecurityType of the VM. Applicable for OS disks only.",
  ).nullish(),
  "secureVMDiskEncryptionSetId": z.string().describe(
    "ResourceId of the disk encryption set associated to Confidential VM supported disk encrypted with customer managed key",
  ).nullish(),
  "confidentialVMVersion": z.string().describe(
    "Indicates the version of Confidential VM for the resource.",
  ).nullish(),
});

const DiskRestorePointProperties = z.looseObject({
  "timeCreated": z.string().describe("The timestamp of restorePoint creation")
    .nullish(),
  "sourceResourceId": z.string().describe(
    "arm id of source disk or source disk restore point.",
  ).nullish(),
  "osType": z.string().describe("The Operating System type.").nullish(),
  "hyperVGeneration": z.string().describe(
    "The hypervisor generation of the Virtual Machine. Applicable to OS disks only.",
  ).nullish(),
  "purchasePlan": DiskPurchasePlan.describe(
    "Purchase plan information for the the image from which the OS disk was created.",
  ).nullish(),
  "supportedCapabilities": SupportedCapabilities.describe(
    "List of supported capabilities for the image from which the OS disk was created.",
  ).nullish(),
  "familyId": z.string().describe("id of the backing snapshot's MIS family")
    .nullish(),
  "sourceUniqueId": z.string().describe(
    "unique incarnation id of the source disk",
  ).nullish(),
  "encryption": Encryption.describe(
    "Encryption property can be used to encrypt data at rest with customer managed keys or platform managed keys.",
  ).nullish(),
  "supportsHibernation": z.boolean().describe(
    "Indicates the OS on a disk supports hibernation.",
  ).nullish(),
  "networkAccessPolicy": z.string().describe(
    "Policy for accessing the disk via network.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Policy for controlling export on the disk.",
  ).nullish(),
  "diskAccessId": z.string().describe(
    "ARM id of the DiskAccess resource for using private endpoints on disks.",
  ).nullish(),
  "completionPercent": z.number().describe(
    "Percentage complete for the background copy of disk restore point when source resource is from a different region.",
  ).nullish(),
  "replicationState": z.string().describe(
    "Replication state of disk restore point when source resource is from a different region.",
  ).nullish(),
  "sourceResourceLocation": z.string().describe(
    "Location of source disk or source disk restore point when source resource is from a different region.",
  ).nullish(),
  "securityProfile": DiskSecurityProfile.describe(
    "Contains the security related information for the resource.",
  ).nullish(),
  "logicalSectorSize": z.number().int().describe(
    "Logical sector size in bytes for disk restore points of UltraSSD_LRS and PremiumV2_LRS disks. Supported values are 512 and 4096. 4096 is the default.",
  ).nullish(),
  "snapshotAccessState": z.string().describe(
    "The state of snapshot which determines the access availability of the snapshot.",
  ).nullish(),
});

const DiskRestorePoint = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the disk restore point created.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DiskRestorePointProperties.describe(
    "Properties of an incremental disk restore point",
  ).nullish(),
});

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
  "restorePointCollectionName": z.string().describe(
    "Path parameter restorePointCollectionName.",
  ).optional(),
  "vmRestorePointName": z.string().describe(
    "Path parameter vmRestorePointName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the restore-point-collection-restore-point-disk-restore-point (path parameter diskRestorePointName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Compute/restorePointCollections/restorePoints/diskRestorePoints. Registered at `@swamp/azure/compute/restore-point-collection-restore-point-disk-restore-point`. */
export const model = {
  type:
    "@swamp/azure/compute/restore-point-collection-restore-point-disk-restore-point",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, restorePointCollectionName, vmRestorePointName, name",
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
        "Microsoft.Compute/restorePointCollections/restorePoints/diskRestorePoints as last read from Azure",
      schema: DiskRestorePoint,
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
        "A restore-point-collection-restore-point-disk-restore-point found by list, named from its ARM ID",
      schema: DiskRestorePoint,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get disk restorePoint resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the restore-point-collection-restore-point-disk-restore-point is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List restore-point-collection-restore-point-disk-restore-point resources; each is stored as an item named from its ARM ID. Operations: listByRestorePoint.",
      arguments: z.object({
        listOperation: z.enum(["listByRestorePoint"]).default(
          "listByRestorePoint",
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
    "grantAccess": {
      description: "Grants access to a diskRestorePoint.",
      arguments: z.object({
        "access": z.string().describe(
          "The Access Level, accepted values include None, Read, Write. Known values: None, Read, Write.",
        ).nullish(),
        "durationInSeconds": z.number().int().describe(
          "Time duration in seconds until the SAS access expires.",
        ).nullish(),
        "getSecureVMGuestStateSAS": z.boolean().describe(
          "Set this flag to true to get additional SAS for VM guest state",
        ).nullish(),
        "fileFormat": z.string().describe(
          "Used to specify the file format when making request for SAS on a VHDX file format snapshot Known values: VHD, VHDX.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["grantAccess"],
          "grantAccess",
          args,
          true,
          "secretResult",
        ),
    },
    "revokeAccess": {
      description: "Revokes access to a diskRestorePoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["revokeAccess"],
          "revokeAccess",
          args,
          true,
        ),
    },
  },
};
