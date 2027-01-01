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

// Auto-generated extension model for @swamp/azure/backup-admin/backup-location
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Backup.Admin/backupLocations.
 *
 * Returns a specific backup location based on name.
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
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Backup.Admin/backupLocations/{location}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Backup.Admin/backupLocations/{location}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Backup.Admin/backupLocations",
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
  "createBackup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Backup.Admin/backupLocations/{location}/createBackup",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-01",
    ],
  },
  "pruneExternalStore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Backup.Admin/backupLocations/{location}/pruneExternalStore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "operationType",
        "wire": "operationType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Backup.Admin",
    "resourceType": "backupLocations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Backup.Admin/backupLocations/{location}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "location": "name",
    },
    "knownApiVersions": [
      "2018-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ExternalStoreInput = z.object({
  "path": z.string().describe("Path to the update location").nullish(),
  "userName": z.string().describe("Username to access the location.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password to access the location.",
  ).nullish(),
  "encryptionCertBase64": z.string().describe(
    "The base64 raw data for the backup encryption certificate.",
  ).nullish(),
  "backupFrequencyInHours": z.number().int().describe(
    "The interval, in hours, for the frequency that the scheduler takes a backup.",
  ).nullish(),
  "isBackupSchedulerEnabled": z.boolean().describe(
    "True if the backup scheduler is enabled.",
  ).nullish(),
  "backupRetentionPeriodInDays": z.number().int().describe(
    "The retention period, in days, for backs in the storage location.",
  ).nullish(),
});

const BackupLocationModelInput = z.object({
  "externalStoreDefault": ExternalStoreInput.describe(
    "Information about an external storage location.",
  ).nullish(),
});

const ExternalStoreCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "encryptionCertBase64": z.string().nullish(),
  "backupFrequencyInHours": z.number().int().nullish(),
  "isBackupSchedulerEnabled": z.boolean().nullish(),
  "backupRetentionPeriodInDays": z.number().int().nullish(),
});

const BackupLocationModelCreate: z.ZodType = z.object({
  "externalStoreDefault": ExternalStoreCreate.nullish(),
});

const ExternalStore = z.looseObject({
  "path": z.string().describe("Path to the update location").nullish(),
  "userName": z.string().describe("Username to access the location.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password to access the location.",
  ).nullish(),
  "encryptionCertBase64": z.string().describe(
    "The base64 raw data for the backup encryption certificate.",
  ).nullish(),
  "encryptionCertThumbprint": z.string().describe(
    "The thumbprint of the encryption certificate.",
  ).nullish(),
  "backupFrequencyInHours": z.number().int().describe(
    "The interval, in hours, for the frequency that the scheduler takes a backup.",
  ).nullish(),
  "availableCapacity": z.string().describe("Free space at the backup location.")
    .nullish(),
  "isBackupSchedulerEnabled": z.boolean().describe(
    "True if the backup scheduler is enabled.",
  ).nullish(),
  "nextBackupTime": z.string().describe(
    "The scheduled time of the next backup.",
  ).nullish(),
  "lastBackupTime": z.string().describe("Time of backup.").nullish(),
  "backupRetentionPeriodInDays": z.number().int().describe(
    "The retention period, in days, for backs in the storage location.",
  ).nullish(),
});

const BackupLocationModel = z.looseObject({
  "externalStoreDefault": ExternalStore.describe(
    "Information about an external storage location.",
  ).nullish(),
});

const BackupLocation = z.looseObject({
  "id": z.string().describe("URI of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key value pairs.",
  ).nullish(),
  "properties": BackupLocationModel.describe("Properties of a backup location.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": BackupLocationModelCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the backup-location (path parameter location).",
  ).optional(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key value pairs.",
  ).nullish(),
  "properties": BackupLocationModelInput.describe(
    "Properties of a backup location.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Backup.Admin/backupLocations. Registered at `@swamp/azure/backup-admin/backup-location`. */
export const model = {
  type: "@swamp/azure/backup-admin/backup-location",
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
        "Microsoft.Backup.Admin/backupLocations as last read from Azure",
      schema: BackupLocation,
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
      description: "A backup-location found by list, named from its ARM ID",
      schema: BackupLocation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the backup-location, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns a specific backup location based on name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the backup-location is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List backup-location resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "createBackup": {
      description: "Back up a specific location.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createBackup"],
          "createBackup",
          args,
          true,
        ),
    },
    "pruneExternalStore": {
      description: "Prune the external backup store.",
      arguments: z.object({
        "operationType": z.enum(["Default", "DryRun"]).describe(
          "Operation type.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["pruneExternalStore"],
          "pruneExternalStore",
          args,
          true,
        ),
    },
  },
};
