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

// Auto-generated extension model for @swamp/azure/netapp/net-app-account-capacity-pool-volume-backup
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/netAppAccounts/capacityPools/volumes/backups.
 *
 * Gets the specified backup of the volume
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/backups/{backupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01-preview",
      "2021-04-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/backups/{backupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01-preview",
      "2021-04-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/backups/{backupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01-preview",
      "2021-04-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/backups/{backupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01-preview",
      "2021-04-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/backups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01-preview",
      "2021-04-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
    ],
  },
  "restoreFiles": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/backups/{backupName}/restoreFiles",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "fileList",
        "wire": "fileList",
      },
      {
        "arg": "restoreFilePath",
        "wire": "restoreFilePath",
      },
      {
        "arg": "destinationVolumeId",
        "wire": "destinationVolumeId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-11-01",
      "2022-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "netAppAccounts/capacityPools/volumes/backups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/backups/{backupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "poolName": "poolName",
      "volumeName": "volumeName",
      "backupName": "name",
    },
    "knownApiVersions": [
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01-preview",
      "2021-04-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
    ],
    "fieldVersions": [
      [
        "properties.useExistingSnapshot",
        "2021-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BackupPropertiesInput = z.object({
  "label": z.string().describe("Label for backup").nullish(),
  "useExistingSnapshot": z.boolean().describe(
    "Manual backup an already existing snapshot. This will always be false for scheduled backups and true/false for manual backups",
  ).nullish(),
});

const BackupPropertiesCreate: z.ZodType = z.object({
  "label": z.string().nullish(),
  "useExistingSnapshot": z.boolean().nullish(),
});

const BackupPropertiesUpdate: z.ZodType = z.object({
  "label": z.string().nullish(),
  "useExistingSnapshot": z.boolean().nullish(),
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

const BackupProperties = z.looseObject({
  "backupId": z.string().describe("UUID v4 used to identify the Backup")
    .nullish(),
  "creationDate": z.string().describe("The creation date of the backup")
    .nullish(),
  "provisioningState": z.string().describe("Azure lifecycle management")
    .nullish(),
  "size": z.number().int().describe("Size of backup").nullish(),
  "label": z.string().describe("Label for backup").nullish(),
  "backupType": z.string().describe("Type of backup Manual or Scheduled")
    .nullish(),
  "failureReason": z.string().describe("Failure reason").nullish(),
  "volumeName": z.string().describe("Volume name").nullish(),
  "useExistingSnapshot": z.boolean().describe(
    "Manual backup an already existing snapshot. This will always be false for scheduled backups and true/false for manual backups",
  ).nullish(),
});

const Backup = z.looseObject({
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
  "location": z.string().describe("Resource location").nullish(),
  "properties": BackupProperties.describe("Backup Properties").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "properties": BackupPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": BackupPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "volumeName": z.string().describe("Path parameter volumeName.").optional(),
  "name": z.string().describe(
    "Name of the net-app-account-capacity-pool-volume-backup (path parameter backupName).",
  ).optional(),
  "location": z.string().describe(
    "Resource location Set at create; cannot change.",
  ).nullish(),
  "properties": BackupPropertiesInput.describe("Backup Properties").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
});

/** Swamp extension model for Microsoft.NetApp/netAppAccounts/capacityPools/volumes/backups. Registered at `@swamp/azure/netapp/net-app-account-capacity-pool-volume-backup`. */
export const model = {
  type: "@swamp/azure/netapp/net-app-account-capacity-pool-volume-backup",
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
        "Microsoft.NetApp/netAppAccounts/capacityPools/volumes/backups as last read from Azure",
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
        "A net-app-account-capacity-pool-volume-backup found by list, named from its ARM ID",
      schema: Backup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the net-app-account-capacity-pool-volume-backup, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified backup of the volume",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the net-app-account-capacity-pool-volume-backup is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch a backup for the volume",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a backup of the volume",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List net-app-account-capacity-pool-volume-backup resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "restoreFiles": {
      description:
        "Restore the specified files from the specified backup to the active filesystem",
      arguments: z.object({
        "fileList": z.array(z.string()).describe("List of files to be restored")
          .nullish(),
        "restoreFilePath": z.string().describe(
          "Destination folder where the files will be restored. The path name should start with a forward slash. If it is omitted from request then restore is done at the root folder of the destination volume by default",
        ).nullish(),
        "destinationVolumeId": z.string().describe(
          "Resource Id of the destination volume on which the files need to be restored",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreFiles"],
          "restoreFiles",
          args,
          true,
        ),
    },
  },
};
