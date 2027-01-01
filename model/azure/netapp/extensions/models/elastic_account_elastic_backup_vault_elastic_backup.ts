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

// Auto-generated extension model for @swamp/azure/netapp/elastic-account-elastic-backup-vault-elastic-backup
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/elasticAccounts/elasticBackupVaults/elasticBackups.
 *
 * NetApp Elastic Backup under an elastic Backup Vault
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticBackupVaults/{backupVaultName}/elasticBackups/{backupName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticBackupVaults/{backupVaultName}/elasticBackups/{backupName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticBackupVaults/{backupVaultName}/elasticBackups/{backupName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticBackupVaults/{backupVaultName}/elasticBackups/{backupName}",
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
  "list:listByVault": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticBackupVaults/{backupVaultName}/elasticBackups",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "elasticAccounts/elasticBackupVaults/elasticBackups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticBackupVaults/{backupVaultName}/elasticBackups/{backupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "backupVaultName": "backupVaultName",
      "backupName": "name",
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
        "properties",
        "2025-06-01",
        null,
      ],
      [
        "properties.label",
        "2025-06-01",
        null,
      ],
      [
        "properties.elasticVolumeResourceId",
        "2025-06-01",
        null,
      ],
      [
        "properties.snapshotUsage",
        "2025-06-01",
        null,
      ],
      [
        "properties.elasticSnapshotResourceId",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ElasticBackupPropertiesInput = z.object({
  "label": z.string().describe("Label for backup").nullish(),
  "elasticVolumeResourceId": z.string().describe(
    "ResourceId used to identify the Elastic Volume Set at create; cannot change.",
  ),
  "snapshotUsage": z.string().describe(
    "Manual backup using an already existing snapshot. This will always be CreateNewSnapshot for scheduled backups and UseExistingSnapshot/CreateNewSnapshot for manual backups Known values: UseExistingSnapshot, CreateNewSnapshot. Set at create; cannot change.",
  ).nullish(),
  "elasticSnapshotResourceId": z.string().describe(
    "ResourceId used to identify the elastic snapshot resource. This is required when an existing snapshot needs to be used for creating a manual backup Set at create; cannot change.",
  ).nullish(),
});

const ElasticBackupPropertiesCreate: z.ZodType = z.object({
  "label": z.string().nullish(),
  "elasticVolumeResourceId": z.string().nullish(),
  "snapshotUsage": z.string().nullish(),
  "elasticSnapshotResourceId": z.string().nullish(),
});

const ElasticBackupPropertiesUpdate: z.ZodType = z.object({
  "label": z.string().nullish(),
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

const ElasticBackupProperties = z.looseObject({
  "creationDate": z.string().describe("The creation date of the backup")
    .nullish(),
  "snapshotCreationDate": z.string().describe(
    "The snapshot creation date of the backup",
  ).nullish(),
  "completionDate": z.string().describe("The completion date of the backup")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Patching"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Moving"),
  ]).describe("Azure lifecycle management.").nullish(),
  "size": z.number().int().describe("Size of backup in bytes").nullish(),
  "label": z.string().describe("Label for backup").nullish(),
  "backupType": z.string().describe("Type of backup Manual or Scheduled")
    .nullish(),
  "failureReason": z.string().describe("Failure reason").nullish(),
  "elasticVolumeResourceId": z.string().describe(
    "ResourceId used to identify the Elastic Volume",
  ).nullish(),
  "snapshotUsage": z.string().describe(
    "Manual backup using an already existing snapshot. This will always be CreateNewSnapshot for scheduled backups and UseExistingSnapshot/CreateNewSnapshot for manual backups",
  ).nullish(),
  "elasticSnapshotResourceId": z.string().describe(
    "ResourceId used to identify the elastic snapshot resource. This is required when an existing snapshot needs to be used for creating a manual backup",
  ).nullish(),
  "elasticBackupPolicyResourceId": z.string().describe(
    "ResourceId used to identify the elastic backup policy",
  ).nullish(),
  "volumeSize": z.string().describe(
    "Specifies if the backup is for a large volume.",
  ).nullish(),
});

const ElasticBackup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ElasticBackup").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ElasticBackupProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ElasticBackupPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ElasticBackupPropertiesUpdate.nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "backupVaultName": z.string().describe("Path parameter backupVaultName.")
    .optional(),
  "name": z.string().describe(
    "Name of the elastic-account-elastic-backup-vault-elastic-backup (path parameter backupName).",
  ).optional(),
  "properties": ElasticBackupPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetApp/elasticAccounts/elasticBackupVaults/elasticBackups. Registered at `@swamp/azure/netapp/elastic-account-elastic-backup-vault-elastic-backup`. */
export const model = {
  type:
    "@swamp/azure/netapp/elastic-account-elastic-backup-vault-elastic-backup",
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
        "Microsoft.NetApp/elasticAccounts/elasticBackupVaults/elasticBackups as last read from Azure",
      schema: ElasticBackup,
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
        "A elastic-account-elastic-backup-vault-elastic-backup found by list, named from its ARM ID",
      schema: ElasticBackup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the elastic-account-elastic-backup-vault-elastic-backup, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Get the specified Elastic Backup under Elastic Backup Vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the elastic-account-elastic-backup-vault-elastic-backup is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch an elastic Backup under the Elastic Backup Vault",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ElasticBackup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List elastic-account-elastic-backup-vault-elastic-backup resources; each is stored as an item named from its ARM ID. Operations: listByVault.",
      arguments: z.object({
        listOperation: z.enum(["listByVault"]).default("listByVault")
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
