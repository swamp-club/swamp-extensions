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

// Auto-generated extension model for @swamp/azure/backup-admin/backup-location-backup
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Backup.Admin/backupLocations/backups.
 *
 * Returns a backup from a location based on name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Backup.Admin/backupLocations/{location}/backups/{backup}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Backup.Admin/backupLocations/{location}/backups",
    "lro": false,
    "query": [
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
      "2018-09-01",
    ],
  },
  "restore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Backup.Admin/backupLocations/{location}/backups/{backup}/restore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "roleName",
        "wire": "roleName",
      },
      {
        "arg": "decryptionCertBase64",
        "wire": "decryptionCertBase64",
      },
      {
        "arg": "decryptionCertPassword",
        "wire": "decryptionCertPassword",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Backup.Admin",
    "resourceType": "backupLocations/backups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Backup.Admin/backupLocations/{location}/backups/{backup}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "location": "location",
      "backup": "name",
    },
    "knownApiVersions": [
      "2018-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RoleOperationStatus = z.looseObject({
  "roleName": z.string().describe("Name of the role.").nullish(),
  "status": z.string().describe("Status of the role.").nullish(),
});

const BackupInfo = z.looseObject({
  "backupDataVersion": z.string().describe("Version of the backup data.")
    .nullish(),
  "roleStatus": z.array(RoleOperationStatus).describe(
    "Backup status for each role.",
  ).nullish(),
  "status": z.string().describe("Current status of the backup.").nullish(),
  "createdDateTime": z.string().describe("Creation time of the backup.")
    .nullish(),
  "timeTakenToCreate": z.string().describe("Duration to create the backup.")
    .nullish(),
  "deploymentID": z.string().describe("Deployment Id of the stamp.").nullish(),
  "stampVersion": z.string().describe(
    "Azure Stack stamp version of the backup.",
  ).nullish(),
  "oemVersion": z.string().describe("OEM version.").nullish(),
  "isCloudRecoveryReady": z.boolean().describe(
    "True if the backup can be used for cloud recovery scenario.",
  ).nullish(),
  "encryptionCertThumbprint": z.string().describe(
    "The thumbprint of the certificate used to encrypt the backup encryption key.",
  ).nullish(),
});

const BackupModel = z.looseObject({
  "backupInfo": BackupInfo.describe("Holds information for a backup.")
    .nullish(),
});

const Backup = z.looseObject({
  "id": z.string().describe("URI of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key value pairs.",
  ).nullish(),
  "properties": BackupModel.describe("Properties for a backup.").nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the backup-location-backup (path parameter backup).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Backup.Admin/backupLocations/backups. Registered at `@swamp/azure/backup-admin/backup-location-backup`. */
export const model = {
  type: "@swamp/azure/backup-admin/backup-location-backup",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, location, name",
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
        "Microsoft.Backup.Admin/backupLocations/backups as last read from Azure",
      schema: Backup,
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
        "A backup-location-backup found by list, named from its ARM ID",
      schema: Backup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns a backup from a location based on name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the backup-location-backup is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List backup-location-backup resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.string().describe("OData top parameter.").optional(),
        "$skip": z.string().describe("OData skip parameter.").optional(),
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
    "restore": {
      description: "Restore a backup.",
      arguments: z.object({
        "roleName": z.string().describe(
          "The Azure Stack role name for restore, set it to empty for all infrastructure role",
        ).nullish(),
        "decryptionCertBase64": z.string().describe(
          "The certificate file raw data in Base64 string. This should be the .pfx file with the private key.",
        ).nullish(),
        "decryptionCertPassword": z.string().meta({ sensitive: true }).describe(
          "The password for the decryption certificate.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restore"], "restore", args, true),
    },
  },
};
