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

// Auto-generated extension model for @swamp/azure/dataprotection/backup-vault-backup-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataProtection/backupVaults/backupPolicies.
 *
 * BaseBackupPolicy resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupPolicies/{backupPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupPolicies/{backupPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupPolicies/{backupPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataProtection",
    "resourceType": "backupVaults/backupPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupPolicies/{backupPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "backupPolicyName": "name",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BaseBackupPolicyInput = z.looseObject({
  "datasourceTypes": z.array(z.string()).describe(
    "Type of datasource for the backup management",
  ),
  "objectType": z.string(),
});

const AzureBackupParamsCreate: z.ZodType = z.object({
  "objectType": z.literal("AzureBackupParams"),
  "backupType": z.string().nullish(),
});

const BackupParametersCreate: z.ZodType = z.union([
  AzureBackupParamsCreate,
  z.object({
    "objectType": z.string().nullish(),
  }),
]);

const DataStoreInfoBaseCreate: z.ZodType = z.object({
  "dataStoreType": z.string().nullish(),
  "objectType": z.string().nullish(),
});

const RetentionTagCreate: z.ZodType = z.object({
  "tagName": z.string().nullish(),
});

const AdhocBasedTaggingCriteriaCreate: z.ZodType = z.object({
  "tagInfo": RetentionTagCreate.nullish(),
});

const AdhocBasedTriggerContextCreate: z.ZodType = z.object({
  "objectType": z.literal("AdhocBasedTriggerContext"),
  "taggingCriteria": AdhocBasedTaggingCriteriaCreate.nullish(),
});

const BackupScheduleCreate: z.ZodType = z.object({
  "repeatingTimeIntervals": z.array(z.string()).nullish(),
  "timeZone": z.string().nullish(),
});

const DayCreate: z.ZodType = z.object({
  "date": z.number().int().nullish(),
  "isLast": z.boolean().nullish(),
});

const ScheduleBasedBackupCriteriaCreate: z.ZodType = z.object({
  "objectType": z.literal("ScheduleBasedBackupCriteria"),
  "absoluteCriteria": z.array(z.string()).nullish(),
  "daysOfMonth": z.array(DayCreate).nullish(),
  "daysOfTheWeek": z.array(z.string()).nullish(),
  "monthsOfYear": z.array(z.string()).nullish(),
  "scheduleTimes": z.array(z.string()).nullish(),
  "weeksOfTheMonth": z.array(z.string()).nullish(),
});

const BackupCriteriaCreate: z.ZodType = z.union([
  ScheduleBasedBackupCriteriaCreate,
  z.object({
    "objectType": z.string().nullish(),
  }),
]);

const TaggingCriteriaCreate: z.ZodType = z.object({
  "criteria": z.array(BackupCriteriaCreate).nullish(),
  "isDefault": z.boolean().nullish(),
  "taggingPriority": z.number().int().nullish(),
  "tagInfo": RetentionTagCreate.nullish(),
});

const ScheduleBasedTriggerContextCreate: z.ZodType = z.object({
  "objectType": z.literal("ScheduleBasedTriggerContext"),
  "schedule": BackupScheduleCreate.nullish(),
  "taggingCriteria": z.array(TaggingCriteriaCreate).nullish(),
});

const TriggerContextCreate: z.ZodType = z.union([
  AdhocBasedTriggerContextCreate,
  ScheduleBasedTriggerContextCreate,
  z.object({
    "objectType": z.string().nullish(),
  }),
]);

const AzureBackupRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "objectType": z.literal("AzureBackupRule"),
  "backupParameters": BackupParametersCreate.nullish(),
  "dataStore": DataStoreInfoBaseCreate.nullish(),
  "trigger": TriggerContextCreate.nullish(),
});

const AbsoluteDeleteOptionCreate: z.ZodType = z.object({
  "duration": z.string().nullish(),
  "objectType": z.literal("AbsoluteDeleteOption"),
});

const DeleteOptionCreate: z.ZodType = z.union([
  AbsoluteDeleteOptionCreate,
  z.object({
    "duration": z.string().nullish(),
    "objectType": z.string().nullish(),
  }),
]);

const CopyOnExpiryOptionCreate: z.ZodType = z.object({
  "objectType": z.literal("CopyOnExpiryOption"),
});

const CustomCopyOptionCreate: z.ZodType = z.object({
  "objectType": z.literal("CustomCopyOption"),
  "duration": z.string().nullish(),
});

const ImmediateCopyOptionCreate: z.ZodType = z.object({
  "objectType": z.literal("ImmediateCopyOption"),
});

const CopyOptionCreate: z.ZodType = z.union([
  CopyOnExpiryOptionCreate,
  CustomCopyOptionCreate,
  ImmediateCopyOptionCreate,
  z.object({
    "objectType": z.string().nullish(),
  }),
]);

const TargetCopySettingCreate: z.ZodType = z.object({
  "copyAfter": CopyOptionCreate.nullish(),
  "dataStore": DataStoreInfoBaseCreate.nullish(),
});

const SourceLifeCycleCreate: z.ZodType = z.object({
  "deleteAfter": DeleteOptionCreate.nullish(),
  "sourceDataStore": DataStoreInfoBaseCreate.nullish(),
  "targetDataStoreCopySettings": z.array(TargetCopySettingCreate).nullish(),
});

const AzureRetentionRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "objectType": z.literal("AzureRetentionRule"),
  "isDefault": z.boolean().nullish(),
  "lifecycles": z.array(SourceLifeCycleCreate).nullish(),
});

const BasePolicyRuleCreate: z.ZodType = z.union([
  AzureBackupRuleCreate,
  AzureRetentionRuleCreate,
  z.object({
    "name": z.string().nullish(),
    "objectType": z.string().nullish(),
  }),
]);

const BackupPolicyCreate: z.ZodType = z.object({
  "datasourceTypes": z.array(z.string()).nullish(),
  "objectType": z.literal("BackupPolicy"),
  "policyRules": z.array(BasePolicyRuleCreate).nullish(),
});

const BaseBackupPolicyCreate: z.ZodType = z.union([
  BackupPolicyCreate,
  z.object({
    "datasourceTypes": z.array(z.string()).nullish(),
    "objectType": z.string().nullish(),
  }),
]);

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

const BaseBackupPolicy = z.looseObject({
  "datasourceTypes": z.array(z.string()).describe(
    "Type of datasource for the backup management",
  ).nullish(),
  "objectType": z.string().nullish(),
});

const BaseBackupPolicyResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BaseBackupPolicy.describe("BaseBackupPolicyResource properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BaseBackupPolicyCreate.nullish(),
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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "name": z.string().describe(
    "Name of the backup-vault-backup-policy (path parameter backupPolicyName).",
  ).optional(),
  "properties": BaseBackupPolicyInput.describe(
    "BaseBackupPolicyResource properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataProtection/backupVaults/backupPolicies. Registered at `@swamp/azure/dataprotection/backup-vault-backup-policy`. */
export const model = {
  type: "@swamp/azure/dataprotection/backup-vault-backup-policy",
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
        "Microsoft.DataProtection/backupVaults/backupPolicies as last read from Azure",
      schema: BaseBackupPolicyResource,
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
        "A backup-vault-backup-policy found by list, named from its ARM ID",
      schema: BaseBackupPolicyResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the backup-vault-backup-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a backup policy belonging to a backup vault",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the backup-vault-backup-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a backup policy belonging to a backup vault",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List backup-vault-backup-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
