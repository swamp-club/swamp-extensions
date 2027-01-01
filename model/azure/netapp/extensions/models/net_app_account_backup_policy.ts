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

// Auto-generated extension model for @swamp/azure/netapp/net-app-account-backup-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/netAppAccounts/backupPolicies.
 *
 * Backup policy information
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/backupPolicies/{backupPolicyName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/backupPolicies/{backupPolicyName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/backupPolicies/{backupPolicyName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/backupPolicies/{backupPolicyName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/backupPolicies",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "netAppAccounts/backupPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/backupPolicies/{backupPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "backupPolicyName": "name",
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
        "name",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BackupPolicyPropertiesInput = z.object({
  "dailyBackupsToKeep": z.number().int().describe("Daily backups count to keep")
    .nullish(),
  "weeklyBackupsToKeep": z.number().int().describe(
    "Weekly backups count to keep",
  ).nullish(),
  "monthlyBackupsToKeep": z.number().int().describe(
    "Monthly backups count to keep",
  ).nullish(),
  "enabled": z.boolean().describe(
    "The property to decide policy is enabled or not",
  ).nullish(),
});

const BackupPolicyPropertiesCreate: z.ZodType = z.object({
  "dailyBackupsToKeep": z.number().int().nullish(),
  "weeklyBackupsToKeep": z.number().int().nullish(),
  "monthlyBackupsToKeep": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
});

const BackupPolicyPropertiesUpdate: z.ZodType = z.object({
  "dailyBackupsToKeep": z.number().int().nullish(),
  "weeklyBackupsToKeep": z.number().int().nullish(),
  "monthlyBackupsToKeep": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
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

const VolumeBackups = z.looseObject({
  "volumeName": z.string().describe("Volume name").nullish(),
  "volumeResourceId": z.string().describe(
    "ResourceId used to identify the Volume",
  ).nullish(),
  "backupsCount": z.number().int().describe("Total count of backups for volume")
    .nullish(),
  "policyEnabled": z.boolean().describe("Policy enabled").nullish(),
});

const BackupPolicyProperties = z.looseObject({
  "backupPolicyId": z.string().describe("Backup Policy GUID ID").nullish(),
  "provisioningState": z.string().describe("Azure lifecycle management")
    .nullish(),
  "dailyBackupsToKeep": z.number().int().describe("Daily backups count to keep")
    .nullish(),
  "weeklyBackupsToKeep": z.number().int().describe(
    "Weekly backups count to keep",
  ).nullish(),
  "monthlyBackupsToKeep": z.number().int().describe(
    "Monthly backups count to keep",
  ).nullish(),
  "volumesAssigned": z.number().int().describe(
    "Volumes using current backup policy",
  ).nullish(),
  "enabled": z.boolean().describe(
    "The property to decide policy is enabled or not",
  ).nullish(),
  "volumeBackups": z.array(VolumeBackups).describe(
    "A list of volumes assigned to this policy",
  ).nullish(),
});

const BackupPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Backup policy Name which uniquely identify backup policy.",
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
  "properties": BackupPolicyProperties.describe("Backup policy Properties")
    .nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BackupPolicyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": BackupPolicyPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the net-app-account-backup-policy (path parameter backupPolicyName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": BackupPolicyPropertiesInput.describe("Backup policy Properties")
    .nullish(),
});

/** Swamp extension model for Microsoft.NetApp/netAppAccounts/backupPolicies. Registered at `@swamp/azure/netapp/net-app-account-backup-policy`. */
export const model = {
  type: "@swamp/azure/netapp/net-app-account-backup-policy",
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
        "Microsoft.NetApp/netAppAccounts/backupPolicies as last read from Azure",
      schema: BackupPolicy,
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
        "A net-app-account-backup-policy found by list, named from its ARM ID",
      schema: BackupPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the net-app-account-backup-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a particular backup Policy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the net-app-account-backup-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch a backup policy for Netapp Account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete backup policy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List net-app-account-backup-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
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
