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

// Auto-generated extension model for @swamp/azure/storage-admin/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage.Admin operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "acquisitionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage.Admin/locations/{location}/acquisitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-08",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "storageQuotasList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage.Admin/locations/{location}/quotas",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-08",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "reclaimStorageCapacity": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage.Admin/locations/{location}/reclaimStorageCapacity",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-08-08",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "storageSettingsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage.Admin/locations/{location}/settings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-08",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "storageSettingsUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage.Admin/locations/{location}/settings",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-08",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listSub": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage.Admin/storageServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-08",
    ],
  },
  "listRG": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Storage.Admin/storageServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-08",
    ],
    "pathArgs": {
      "resourceGroup": "resourceGroup",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "acquisitionsList": {
    "provider": "Microsoft.Storage.Admin",
    "resourceType": "locations/acquisitions",
    "instancePath": "/providers/Microsoft.Storage.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-08-08",
    ],
    "fieldVersions": [],
  },
  "storageQuotasList": {
    "provider": "Microsoft.Storage.Admin",
    "resourceType": "locations/quotas",
    "instancePath": "/providers/Microsoft.Storage.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-08-08",
    ],
    "fieldVersions": [],
  },
  "reclaimStorageCapacity": {
    "provider": "Microsoft.Storage.Admin",
    "resourceType": "locations/reclaimStorageCapacity",
    "instancePath": "/providers/Microsoft.Storage.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-08-08",
    ],
    "fieldVersions": [],
  },
  "storageSettingsGet": {
    "provider": "Microsoft.Storage.Admin",
    "resourceType": "locations/settings",
    "instancePath": "/providers/Microsoft.Storage.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-08-08",
    ],
    "fieldVersions": [],
  },
  "storageSettingsUpdate": {
    "provider": "Microsoft.Storage.Admin",
    "resourceType": "locations/settings",
    "instancePath": "/providers/Microsoft.Storage.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-08-08",
    ],
    "fieldVersions": [],
  },
  "listSub": {
    "provider": "Microsoft.Storage.Admin",
    "resourceType": "storageServices",
    "instancePath": "/providers/Microsoft.Storage.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-08-08",
    ],
    "fieldVersions": [],
  },
  "listRG": {
    "provider": "Microsoft.Storage.Admin",
    "resourceType": "storageServices",
    "instancePath": "/providers/Microsoft.Storage.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-08-08",
    ],
    "fieldVersions": [],
  },
};

const SettingPropertiesInput = z.object({
  "retentionPeriodForDeletedStorageAccountsInDays": z.number().int().describe(
    "The number of days a deleted storage account is kept before being permanently deleted.",
  ).nullish(),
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
});

/** Swamp extension model for Microsoft.Storage.Admin operations. Registered at `@swamp/azure/storage-admin/provider`. */
export const model = {
  type: "@swamp/azure/storage-admin/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "acquisitionsList": {
      description: "Returns a list of BLOB acquisitions.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["acquisitionsList"],
          OPS["acquisitionsList"],
          "acquisitionsList",
          args,
          false,
        ),
    },
    "storageQuotasList": {
      description: "Returns a list of storage quotas at the given location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["storageQuotasList"],
          OPS["storageQuotasList"],
          "storageQuotasList",
          args,
          false,
        ),
    },
    "reclaimStorageCapacity": {
      description: "Start reclaim storage capacity on deleted storage objects.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reclaimStorageCapacity"],
          OPS["reclaimStorageCapacity"],
          "reclaimStorageCapacity",
          args,
          false,
        ),
    },
    "storageSettingsGet": {
      description: "Returns the storage resource provider settings.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["storageSettingsGet"],
          OPS["storageSettingsGet"],
          "storageSettingsGet",
          args,
          false,
        ),
    },
    "storageSettingsUpdate": {
      description: "Update storage resource provider settings.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "properties": SettingPropertiesInput.describe(
          "Properties of the storage account.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["storageSettingsUpdate"],
          OPS["storageSettingsUpdate"],
          "storageSettingsUpdate",
          args,
          false,
        ),
    },
    "listSub": {
      description:
        "Returns the storage services list under the specified subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listSub"],
          OPS["listSub"],
          "listSub",
          args,
          false,
        ),
    },
    "listRG": {
      description:
        "Returns the storage services list under the specified resource group and subscription.",
      arguments: z.object({
        "resourceGroup": z.string().describe("Path parameter resourceGroup."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["listRG"], OPS["listRG"], "listRG", args, false),
    },
  },
};
