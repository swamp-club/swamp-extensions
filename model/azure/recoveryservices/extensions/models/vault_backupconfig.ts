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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-backupconfig
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/backupconfig.
 *
 * Backup resource vault config details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupconfig/vaultconfig",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupconfig/vaultconfig",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupconfig/vaultconfig",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "vaults/backupconfig",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupconfig/vaultconfig",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-02-01",
        null,
      ],
      [
        "properties",
        "2019-06-15",
        null,
      ],
      [
        "properties.storageModelType",
        "2019-06-15",
        null,
      ],
      [
        "properties.storageType",
        "2019-06-15",
        null,
      ],
      [
        "properties.storageTypeState",
        "2019-06-15",
        null,
      ],
      [
        "properties.enhancedSecurityState",
        "2019-06-15",
        null,
      ],
      [
        "properties.softDeleteFeatureState",
        "2019-06-15",
        null,
      ],
      [
        "properties.softDeleteRetentionPeriodInDays",
        "2023-02-01",
        null,
      ],
      [
        "properties.resourceGuardOperationRequests",
        "2021-07-01",
        null,
      ],
      [
        "properties.isSoftDeleteFeatureStateEditable",
        "2021-10-01",
        null,
      ],
      [
        "tags",
        "2019-06-15",
        null,
      ],
      [
        "location",
        "2019-06-15",
        null,
      ],
      [
        "eTag",
        "2019-06-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BackupResourceVaultConfigInput = z.object({
  "storageModelType": z.string().describe(
    "Storage type. Known values: Invalid, GeoRedundant, LocallyRedundant, ZoneRedundant, ReadAccessGeoZoneRedundant.",
  ).nullish(),
  "storageType": z.string().describe(
    "Storage type. Known values: Invalid, GeoRedundant, LocallyRedundant, ZoneRedundant, ReadAccessGeoZoneRedundant.",
  ).nullish(),
  "storageTypeState": z.string().describe(
    "Locked or Unlocked. Once a machine is registered against a resource, the storageTypeState is always Locked. Known values: Invalid, Locked, Unlocked.",
  ).nullish(),
  "enhancedSecurityState": z.string().describe(
    "Enabled or Disabled. Known values: Invalid, Enabled, Disabled.",
  ).nullish(),
  "softDeleteFeatureState": z.string().describe(
    "Soft Delete feature state Known values: Invalid, Enabled, Disabled, AlwaysON.",
  ).nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().describe(
    "Soft delete retention period in days",
  ).nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuard Operation Requests",
  ).nullish(),
  "isSoftDeleteFeatureStateEditable": z.boolean().describe(
    "This flag is no longer in use. Please use 'softDeleteFeatureState' to set the soft delete state for the vault",
  ).nullish(),
});

const BackupResourceVaultConfigCreate: z.ZodType = z.object({
  "storageModelType": z.string().nullish(),
  "storageType": z.string().nullish(),
  "storageTypeState": z.string().nullish(),
  "enhancedSecurityState": z.string().nullish(),
  "softDeleteFeatureState": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isSoftDeleteFeatureStateEditable": z.boolean().nullish(),
});

const BackupResourceVaultConfigUpdate: z.ZodType = z.object({
  "storageModelType": z.string().nullish(),
  "storageType": z.string().nullish(),
  "storageTypeState": z.string().nullish(),
  "enhancedSecurityState": z.string().nullish(),
  "softDeleteFeatureState": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "isSoftDeleteFeatureStateEditable": z.boolean().nullish(),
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

const BackupResourceVaultConfig = z.looseObject({
  "storageModelType": z.string().describe("Storage type.").nullish(),
  "storageType": z.string().describe("Storage type.").nullish(),
  "storageTypeState": z.string().describe(
    "Locked or Unlocked. Once a machine is registered against a resource, the storageTypeState is always Locked.",
  ).nullish(),
  "enhancedSecurityState": z.string().describe("Enabled or Disabled.")
    .nullish(),
  "softDeleteFeatureState": z.string().describe("Soft Delete feature state")
    .nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().describe(
    "Soft delete retention period in days",
  ).nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuard Operation Requests",
  ).nullish(),
  "isSoftDeleteFeatureStateEditable": z.boolean().describe(
    "This flag is no longer in use. Please use 'softDeleteFeatureState' to set the soft delete state for the vault",
  ).nullish(),
});

const BackupResourceVaultConfigResource = z.looseObject({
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
  "properties": BackupResourceVaultConfig.describe(
    "BackupResourceVaultConfigResource properties",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BackupResourceVaultConfigCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "eTag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": BackupResourceVaultConfigUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "eTag": z.string().nullish(),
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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "properties": BackupResourceVaultConfigInput.describe(
    "BackupResourceVaultConfigResource properties",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/backupconfig. Registered at `@swamp/azure/recoveryservices/vault-backupconfig`. */
export const model = {
  type: "@swamp/azure/recoveryservices/vault-backupconfig",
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
        "Microsoft.RecoveryServices/vaults/backupconfig as last read from Azure",
      schema: BackupResourceVaultConfigResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-backupconfig, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
      }),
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
      description: "Fetches resource vault config.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-backupconfig is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates vault security config.",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
  },
};
