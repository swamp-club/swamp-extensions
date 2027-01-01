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

// Auto-generated extension model for @swamp/azure/web-site/site-slot-backup
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/slots/backups.
 *
 * Backup description.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/backups/{backupId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/backups/{backupId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "list:listBackupsSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/backups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "listBackupStatusSecretsSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/backups/{backupId}/list",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "restoreSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/backups/{backupId}/restore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/slots/backups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/backups/{backupId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "slot": "slot",
      "backupId": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const BackupScheduleInput = z.object({
  "frequencyInterval": z.number().int().describe(
    "How often the backup should be executed (e.g. for weekly backup, this should be set to 7 and FrequencyUnit should be set to Day)",
  ),
  "frequencyUnit": z.enum(["Day", "Hour"]).describe(
    "The unit of time for how often the backup should be executed (e.g. for weekly backup, this should be set to Day and FrequencyInterval should be set to 7)",
  ),
  "keepAtLeastOneBackup": z.boolean().describe(
    "True if the retention policy should always keep at least one backup in the storage account, regardless how old it is; false otherwise.",
  ),
  "retentionPeriodInDays": z.number().int().describe(
    "After how many days backups should be deleted.",
  ),
  "startTime": z.string().describe("When the schedule should start working.")
    .nullish(),
});

const DatabaseBackupSettingInput = z.object({
  "databaseType": z.string().describe(
    "Database type (e.g. SqlAzure / MySql). Known values: SqlAzure, MySql, LocalMySql, PostgreSql.",
  ),
  "name": z.string().nullish(),
  "connectionStringName": z.string().describe(
    "Contains a connection string name that is linked to the SiteConfig.ConnectionStrings.\nThis is used during restore with overwrite connection strings options.",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Contains a connection string to a database which is being backed up or restored. If the restore should happen to a new database, the database name inside is the new one.",
  ).nullish(),
});

const BackupRequestPropertiesInput = z.object({
  "backupName": z.string().describe("Name of the backup.").nullish(),
  "enabled": z.boolean().describe(
    "True if the backup schedule is enabled (must be included in that case), false if the backup schedule should be disabled.",
  ).nullish(),
  "storageAccountUrl": z.string().describe("SAS URL to the container."),
  "backupSchedule": BackupScheduleInput.describe(
    "Schedule for the backup if it is executed periodically.",
  ).nullish(),
  "databases": z.array(DatabaseBackupSettingInput).describe(
    "Databases included in the backup.",
  ).nullish(),
});

const RestoreRequestPropertiesInput = z.object({
  "storageAccountUrl": z.string().describe("SAS URL to the container."),
  "blobName": z.string().describe("Name of a blob which contains the backup.")
    .nullish(),
  "overwrite": z.boolean().describe(
    "<code>true</code> if the restore operation can overwrite target app; otherwise, <code>false</code>. <code>true</code> is needed if trying to restore over an existing app.",
  ),
  "siteName": z.string().describe("Name of an app.").nullish(),
  "databases": z.array(DatabaseBackupSettingInput).describe(
    "Collection of databases which should be restored. This list has to match the list of databases included in the backup.",
  ).nullish(),
  "ignoreConflictingHostNames": z.boolean().describe(
    "Changes a logic when restoring an app with custom domains. <code>true</code> to remove custom domains automatically. If <code>false</code>, custom domains are added to \\nthe app's object when it is being restored, but that might fail due to conflicts during the operation.",
  ).nullish(),
  "ignoreDatabases": z.boolean().describe(
    "Ignore the databases and only restore the site content",
  ).nullish(),
  "appServicePlan": z.string().describe(
    "Specify app service plan that will own restored site.",
  ).nullish(),
  "operationType": z.enum([
    "Default",
    "Clone",
    "Relocation",
    "Snapshot",
    "CloudFS",
  ]).describe("Operation type.").nullish(),
  "adjustConnectionStrings": z.boolean().describe(
    "<code>true</code> if SiteConfig.ConnectionStrings should be set in new app; otherwise, <code>false</code>.",
  ).nullish(),
  "hostingEnvironment": z.string().describe(
    "App Service Environment name, if needed (only when restoring an app to an App Service Environment).",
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

const DatabaseBackupSetting = z.looseObject({
  "databaseType": z.string().describe("Database type (e.g. SqlAzure / MySql).")
    .nullish(),
  "name": z.string().nullish(),
  "connectionStringName": z.string().describe(
    "Contains a connection string name that is linked to the SiteConfig.ConnectionStrings.\nThis is used during restore with overwrite connection strings options.",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Contains a connection string to a database which is being backed up or restored. If the restore should happen to a new database, the database name inside is the new one.",
  ).nullish(),
});

const BackupItemProperties = z.looseObject({
  "id": z.number().int().describe("Id of the backup.").nullish(),
  "storageAccountUrl": z.string().describe(
    "SAS URL for the storage account container which contains this backup.",
  ).nullish(),
  "blobName": z.string().describe(
    "Name of the blob which contains data for this backup.",
  ).nullish(),
  "name": z.string().describe("Name of this backup.").nullish(),
  "status": z.string().describe("Backup status.").nullish(),
  "sizeInBytes": z.number().int().describe("Size of the backup in bytes.")
    .nullish(),
  "created": z.string().describe("Timestamp of the backup creation.").nullish(),
  "log": z.string().describe(
    "Details regarding this backup. Might contain an error message.",
  ).nullish(),
  "databases": z.array(DatabaseBackupSetting).describe(
    "List of databases included in the backup.",
  ).nullish(),
  "scheduled": z.boolean().describe(
    "True if this backup has been created due to a schedule being triggered.",
  ).nullish(),
  "lastRestoreTimeStamp": z.string().describe(
    "Timestamp of a last restore operation which used this backup.",
  ).nullish(),
  "finishedTimeStamp": z.string().describe(
    "Timestamp when this backup finished.",
  ).nullish(),
  "correlationId": z.string().describe(
    "Unique correlation identifier. Please use this along with the timestamp while communicating with Azure support.",
  ).nullish(),
  "websiteSizeInBytes": z.number().int().describe(
    "Size of the original web app which has been backed up.",
  ).nullish(),
});

const BackupItem = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("ID of the backup.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BackupItemProperties.describe(
    "BackupItem resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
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
  "siteName": z.string().describe("Path parameter name.").optional(),
  "slot": z.string().describe("Path parameter slot.").optional(),
  "name": z.string().describe(
    "Name of the site-slot-backup (path parameter backupId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Web/sites/slots/backups. Registered at `@swamp/azure/web-site/site-slot-backup`. */
export const model = {
  type: "@swamp/azure/web-site/site-slot-backup",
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
      description: "Microsoft.Web/sites/slots/backups as last read from Azure",
      schema: BackupItem,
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
      description: "A site-slot-backup found by list, named from its ARM ID",
      schema: BackupItem,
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
      description: "Description for Gets a backup of an app by its ID.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-slot-backup is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Description for Deletes a backup of an app by its ID.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List site-slot-backup resources; each is stored as an item named from its ARM ID. Operations: listBackupsSlot.",
      arguments: z.object({
        listOperation: z.enum(["listBackupsSlot"]).default("listBackupsSlot")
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
    "listBackupStatusSecretsSlot": {
      description:
        "Description for Gets status of a web app backup that may be in progress, including secrets associated with the backup, such as the Azure Storage SAS URL. Also can be used to update the SAS URL for the backup if a new URL is passed in the request body.",
      arguments: z.object({
        "kind": z.string().describe("Kind of resource.").nullish(),
        "properties": BackupRequestPropertiesInput.describe(
          "BackupRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listBackupStatusSecretsSlot"],
          "listBackupStatusSecretsSlot",
          args,
          false,
          "secretResult",
        ),
    },
    "restoreSlot": {
      description:
        "Description for Restores a specific backup to another app (or deployment slot, if specified).",
      arguments: z.object({
        "kind": z.string().describe("Kind of resource.").nullish(),
        "properties": RestoreRequestPropertiesInput.describe(
          "RestoreRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreSlot"],
          "restoreSlot",
          args,
          true,
        ),
    },
  },
};
