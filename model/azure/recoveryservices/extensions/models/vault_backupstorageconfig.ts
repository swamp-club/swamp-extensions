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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-backupstorageconfig
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/backupstorageconfig.
 *
 * The resource storage details.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupstorageconfig/vaultstorageconfig",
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
      "2023-01-15",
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
      "2021-11-15",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-04-01",
      "2018-12-20",
      "2016-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupstorageconfig/vaultstorageconfig",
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
      "2023-01-15",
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
      "2021-11-15",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-04-01",
      "2018-12-20",
      "2016-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupstorageconfig/vaultstorageconfig",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2023-01-15",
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
      "2021-11-15",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-04-01",
      "2018-12-20",
      "2016-12-01",
    ],
  },
  "bmsPrepareDataMove": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupstorageconfig/vaultstorageconfig/prepareDataMove",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetResourceId",
        "wire": "targetResourceId",
      },
      {
        "arg": "targetRegion",
        "wire": "targetRegion",
      },
      {
        "arg": "dataMoveLevel",
        "wire": "dataMoveLevel",
      },
      {
        "arg": "sourceContainerArmIds",
        "wire": "sourceContainerArmIds",
      },
      {
        "arg": "ignoreMoved",
        "wire": "ignoreMoved",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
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
      "2020-07-01",
    ],
  },
  "bmsTriggerDataMove": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupstorageconfig/vaultstorageconfig/triggerDataMove",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sourceResourceId",
        "wire": "sourceResourceId",
      },
      {
        "arg": "sourceRegion",
        "wire": "sourceRegion",
      },
      {
        "arg": "dataMoveLevel",
        "wire": "dataMoveLevel",
      },
      {
        "arg": "correlationId",
        "wire": "correlationId",
      },
      {
        "arg": "sourceContainerArmIds",
        "wire": "sourceContainerArmIds",
      },
      {
        "arg": "pauseGC",
        "wire": "pauseGC",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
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
      "2020-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "vaults/backupstorageconfig",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupstorageconfig/vaultstorageconfig",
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
      "2023-01-15",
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
      "2021-11-15",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-04-01",
      "2018-12-20",
      "2016-12-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-02-01",
        null,
      ],
      [
        "properties.crossRegionRestoreFlag",
        "2018-12-20",
        null,
      ],
      [
        "properties.dedupState",
        "2021-10-01",
        null,
      ],
      [
        "properties.xcoolState",
        "2021-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BackupResourceConfigInput = z.object({
  "storageModelType": z.string().describe(
    "Storage type Known values: Invalid, GeoRedundant, LocallyRedundant, ZoneRedundant, ReadAccessGeoZoneRedundant.",
  ).nullish(),
  "storageType": z.string().describe(
    "Storage type. Known values: Invalid, GeoRedundant, LocallyRedundant, ZoneRedundant, ReadAccessGeoZoneRedundant.",
  ).nullish(),
  "storageTypeState": z.string().describe(
    "Locked or Unlocked. Once a machine is registered against a resource, the storageTypeState is always Locked. Known values: Invalid, Locked, Unlocked.",
  ).nullish(),
  "crossRegionRestoreFlag": z.boolean().describe(
    "Opt in details of Cross Region Restore feature.",
  ).nullish(),
  "dedupState": z.string().describe(
    "Vault Dedup state Known values: Invalid, Enabled, Disabled.",
  ).nullish(),
  "xcoolState": z.string().describe(
    "Vault x-cool state Known values: Invalid, Enabled, Disabled.",
  ).nullish(),
});

const BackupResourceConfigCreate: z.ZodType = z.object({
  "storageModelType": z.string().nullish(),
  "storageType": z.string().nullish(),
  "storageTypeState": z.string().nullish(),
  "crossRegionRestoreFlag": z.boolean().nullish(),
  "dedupState": z.string().nullish(),
  "xcoolState": z.string().nullish(),
});

const BackupResourceConfigUpdate: z.ZodType = z.object({
  "storageModelType": z.string().nullish(),
  "storageType": z.string().nullish(),
  "storageTypeState": z.string().nullish(),
  "crossRegionRestoreFlag": z.boolean().nullish(),
  "dedupState": z.string().nullish(),
  "xcoolState": z.string().nullish(),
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

const BackupResourceConfig = z.looseObject({
  "storageModelType": z.string().describe("Storage type").nullish(),
  "storageType": z.string().describe("Storage type.").nullish(),
  "storageTypeState": z.string().describe(
    "Locked or Unlocked. Once a machine is registered against a resource, the storageTypeState is always Locked.",
  ).nullish(),
  "crossRegionRestoreFlag": z.boolean().describe(
    "Opt in details of Cross Region Restore feature.",
  ).nullish(),
  "dedupState": z.string().describe("Vault Dedup state").nullish(),
  "xcoolState": z.string().describe("Vault x-cool state").nullish(),
});

const BackupResourceConfigResource = z.looseObject({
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
  "properties": BackupResourceConfig.describe(
    "BackupResourceConfigResource properties",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BackupResourceConfigCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "eTag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": BackupResourceConfigUpdate.nullish(),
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
  "properties": BackupResourceConfigInput.describe(
    "BackupResourceConfigResource properties",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/backupstorageconfig. Registered at `@swamp/azure/recoveryservices/vault-backupstorageconfig`. */
export const model = {
  type: "@swamp/azure/recoveryservices/vault-backupstorageconfig",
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
        "Microsoft.RecoveryServices/vaults/backupstorageconfig as last read from Azure",
      schema: BackupResourceConfigResource,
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
        "Create the vault-backupstorageconfig, or converge it to the definition (PUT is idempotent).",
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
      description: "Fetches resource storage config.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-backupstorageconfig is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates vault storage model type.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    "bmsPrepareDataMove": {
      description: "Prepares source vault for Data Move operation",
      arguments: z.object({
        "targetResourceId": z.string().describe("ARM Id of target vault")
          .nullish(),
        "targetRegion": z.string().describe("Target Region").nullish(),
        "dataMoveLevel": z.string().describe(
          "DataMove Level Known values: Invalid, Vault, Container.",
        ).nullish(),
        "sourceContainerArmIds": z.array(z.string()).describe(
          "Source Container ArmIds\nThis needs to be populated only if DataMoveLevel is set to container",
        ).nullish(),
        "ignoreMoved": z.boolean().describe(
          "Ignore the artifacts which are already moved.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["bmsPrepareDataMove"],
          "bmsPrepareDataMove",
          args,
          true,
        ),
    },
    "bmsTriggerDataMove": {
      description: "Triggers Data Move Operation on target vault",
      arguments: z.object({
        "sourceResourceId": z.string().describe("ARM Id of source vault")
          .nullish(),
        "sourceRegion": z.string().describe("Source Region").nullish(),
        "dataMoveLevel": z.string().describe(
          "DataMove Level Known values: Invalid, Vault, Container.",
        ).nullish(),
        "correlationId": z.string().describe("Correlation Id").nullish(),
        "sourceContainerArmIds": z.array(z.string()).describe(
          "Source Container ArmIds",
        ).nullish(),
        "pauseGC": z.boolean().describe("Pause GC").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["bmsTriggerDataMove"],
          "bmsTriggerDataMove",
          args,
          true,
        ),
    },
  },
};
