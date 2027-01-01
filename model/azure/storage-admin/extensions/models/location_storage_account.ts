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

// Auto-generated extension model for @swamp/azure/storage-admin/location-storage-account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage.Admin/locations/storageAccounts.
 *
 * Returns the requested storage account.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage.Admin/locations/{location}/storageAccounts/{accountId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-08",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage.Admin/locations/{location}/storageAccounts",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "summary",
        "wire": "summary",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-08",
    ],
  },
  "undelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage.Admin/locations/{location}/storageAccounts/{accountId}/undelete",
    "lro": true,
    "query": [
      {
        "arg": "newAccountName",
        "wire": "newAccountName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-08-08",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage.Admin",
    "resourceType": "locations/storageAccounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage.Admin/locations/{location}/storageAccounts/{accountId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "accountId": "name",
    },
    "knownApiVersions": [
      "2019-08-08",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const StorageEncryptionSetting = z.looseObject({
  "enabled": z.boolean().describe("Bool to indicate whether enabled or not.")
    .nullish(),
  "lastEnabledTime": z.string().describe(
    "A rough estimate of the date/time when the encryption was last enabled by the user.",
  ).nullish(),
});

const StorageEncryptionServices = z.looseObject({
  "blob": StorageEncryptionSetting.describe("Blob service.").nullish(),
  "table": StorageEncryptionSetting.describe("Table service.").nullish(),
  "queue": StorageEncryptionSetting.describe("Queue service").nullish(),
});

const StorageEncryption = z.looseObject({
  "services": StorageEncryptionServices.describe(
    "Services for which encryption setting is mentioned",
  ).nullish(),
  "keySource": z.string().describe("Encryption keySource").nullish(),
});

const StorageAccountProperties = z.looseObject({
  "tenantViewId": z.string().describe(
    "Resource URI of storage account from tenant view.",
  ).nullish(),
  "accountType": z.string().describe("Storage account type.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of storage account.",
  ).nullish(),
  "primaryEndpoints": z.record(z.string(), z.string().nullable()).describe(
    "The URLs that are used to perform a retrieval of a public BLOB, queue, or table object.",
  ).nullish(),
  "creationTime": z.string().describe(
    "The creation date and time of storage account in UTC.",
  ).nullish(),
  "primaryLocation": z.string().describe(
    "The primary location for the storage account.",
  ).nullish(),
  "faultDomain": z.string().describe(
    "The fault domain for the storage account.",
  ).nullish(),
  "statusOfPrimary": z.string().describe(
    "The status of primary location of storage account.",
  ).nullish(),
  "tenantSubscriptionId": z.string().describe(
    "Subscription ID of the subscription under which the storage account locates.",
  ).nullish(),
  "tenantStorageAccountName": z.string().describe(
    "Storage account name from tenant view.",
  ).nullish(),
  "tenantResourceGroupName": z.string().describe(
    "The name of resource group under which the storage account locates.",
  ).nullish(),
  "deletedTime": z.string().describe(
    "The date-time when the storage account was deleted.",
  ).nullish(),
  "accountStatus": z.string().describe("The status of storage account.")
    .nullish(),
  "accountId": z.string().describe(
    "Internal storage account ID, which is not visible to tenant.",
  ).nullish(),
  "encryption": StorageEncryption.describe("The storage encryption setting")
    .nullish(),
  "supportsHttpsTrafficOnly": z.boolean().describe(
    "Storage account supports https traffic only or not",
  ).nullish(),
  "accessTier": z.string().describe(
    "Required for storage accounts where kind = BlobStorage.",
  ).nullish(),
  "healthState": z.string().describe(
    "The internal health state for storage account.",
  ).nullish(),
});

const StorageAccount = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "type": z.string().describe("Resource Type.").nullish(),
  "location": z.string().describe("Resource Location.").nullish(),
  "properties": StorageAccountProperties.describe(
    "Properties of the storage account.",
  ).nullish(),
  "kind": z.string().describe("Indicates the type of storage account")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-storage-account (path parameter accountId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Storage.Admin/locations/storageAccounts. Registered at `@swamp/azure/storage-admin/location-storage-account`. */
export const model = {
  type: "@swamp/azure/storage-admin/location-storage-account",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, name",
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
        "Microsoft.Storage.Admin/locations/storageAccounts as last read from Azure",
      schema: StorageAccount,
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
        "A location-storage-account found by list, named from its ARM ID",
      schema: StorageAccount,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns the requested storage account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-storage-account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-storage-account resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("Filter string").optional(),
        "summary": z.boolean().describe(
          "Switch for whether summary or detailed information is returned.",
        ).optional(),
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
    "undelete": {
      description:
        "Undelete a deleted storage account with new account name if the a new name is provided.",
      arguments: z.object({
        "newAccountName": z.string().describe(
          "New storage account name when doing undelete storage account operation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["undelete"], "undelete", args, true),
    },
  },
};
