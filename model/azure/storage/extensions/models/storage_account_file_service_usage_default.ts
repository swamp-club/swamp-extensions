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

// Auto-generated extension model for @swamp/azure/storage/storage-account-file-service-usage-default
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/fileServices/usages.
 *
 * The usage of file service in storage account.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/usages/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
    ],
  },
  "list:listServiceUsages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/usages",
    "lro": false,
    "query": [
      {
        "arg": "$maxpagesize",
        "wire": "$maxpagesize",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts/fileServices/usages",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/usages/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-06-01",
      "2026-04-01",
      "2025-08-01",
      "2025-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const AccountLimits = z.looseObject({
  "maxFileShares": z.number().int().describe(
    "The maximum number of file shares limit for the storage account.",
  ).nullish(),
  "maxProvisionedStorageGiB": z.number().int().describe(
    "The maximum provisioned storage quota limit in gibibytes for the storage account.",
  ).nullish(),
  "maxProvisionedIOPS": z.number().int().describe(
    "The maximum provisioned IOPS limit for the storage account.",
  ).nullish(),
  "maxProvisionedBandwidthMiBPerSec": z.number().int().describe(
    "The maximum provisioned bandwidth limit in mebibytes per second for the storage account.",
  ).nullish(),
});

const FileShareLimits = z.looseObject({
  "minProvisionedStorageGiB": z.number().int().describe(
    "The minimum provisioned storage quota limit in gibibytes for a file share in the storage account.",
  ).nullish(),
  "maxProvisionedStorageGiB": z.number().int().describe(
    "The maximum provisioned storage quota limit in gibibytes for a file share in the storage account.",
  ).nullish(),
  "minProvisionedIOPS": z.number().int().describe(
    "The minimum provisioned IOPS limit for a file share in the storage account.",
  ).nullish(),
  "maxProvisionedIOPS": z.number().int().describe(
    "The maximum provisioned IOPS limit for a file share in the storage account.",
  ).nullish(),
  "minProvisionedBandwidthMiBPerSec": z.number().int().describe(
    "The minimum provisioned bandwidth limit in mebibytes per second for a file share in the storage account.",
  ).nullish(),
  "maxProvisionedBandwidthMiBPerSec": z.number().int().describe(
    "The maximum provisioned bandwidth limit in mebibytes per second for a file share in the storage account.",
  ).nullish(),
  "guardrailIOScalar": z.number().describe(
    "The IO scalar used for guardrail calculations for a file share in the storage account.",
  ).nullish(),
  "guardrailBandwidthScalar": z.number().describe(
    "The bandwidth scalar used for guardrail calculations for a file share in the storage account.",
  ).nullish(),
});

const FileShareRecommendations = z.looseObject({
  "baseIOPS": z.number().int().describe(
    "The base IOPS in the file share provisioned IOPS recommendation formula.",
  ).nullish(),
  "ioScalar": z.number().describe(
    "The scalar for IO in the file share provisioned IOPS recommendation formula.",
  ).nullish(),
  "baseBandwidthMiBPerSec": z.number().int().describe(
    "The base bandwidth in the file share provisioned bandwidth recommendation formula.",
  ).nullish(),
  "bandwidthScalar": z.number().describe(
    "The scalar for bandwidth in the file share provisioned bandwidth recommendation formula.",
  ).nullish(),
});

const BurstingConstants = z.looseObject({
  "burstFloorIOPS": z.number().int().describe(
    "The guaranteed floor of burst IOPS for small file shares.",
  ).nullish(),
  "burstIOScalar": z.number().describe(
    "The scalar against provisioned IOPS in the file share included burst IOPS formula.",
  ).nullish(),
  "burstTimeframeSeconds": z.number().int().describe(
    "The time frame for bursting in seconds in the file share maximum burst credits for IOPS formula.",
  ).nullish(),
});

const AccountUsageElements = z.looseObject({
  "fileShareCount": z.number().int().describe(
    "The total number of file shares.",
  ).nullish(),
  "provisionedStorageGiB": z.number().int().describe(
    "The total provisioned storage quota in gibibytes.",
  ).nullish(),
  "provisionedIOPS": z.number().int().describe("The total provisioned IOPS.")
    .nullish(),
  "provisionedBandwidthMiBPerSec": z.number().int().describe(
    "The total provisioned bandwidth in mebibytes per second.",
  ).nullish(),
});

const AccountUsage = z.looseObject({
  "liveShares": AccountUsageElements.describe(
    "Usage of provisioned storage, IOPS, bandwidth and number of file shares across all live shares or soft-deleted shares in the account.",
  ).nullish(),
  "softDeletedShares": AccountUsageElements.describe(
    "Usage of provisioned storage, IOPS, bandwidth and number of file shares across all live shares or soft-deleted shares in the account.",
  ).nullish(),
});

const FileServiceUsageProperties = z.looseObject({
  "storageAccountLimits": AccountLimits.describe(
    "Maximum provisioned storage, IOPS, bandwidth and number of file shares limits for the storage account.",
  ).nullish(),
  "fileShareLimits": FileShareLimits.describe(
    "Minimum and maximum provisioned storage, IOPS and bandwidth limits for a file share in the storage account.",
  ).nullish(),
  "fileShareRecommendations": FileShareRecommendations.describe(
    "Constants used for calculating recommended provisioned IOPS and bandwidth for a file share in the storage account.",
  ).nullish(),
  "burstingConstants": BurstingConstants.describe(
    "Constants used for calculating included burst IOPS and maximum burst credits for IOPS for a file share in the storage account.",
  ).nullish(),
  "storageAccountUsage": AccountUsage.describe(
    "Usage of provisioned storage, IOPS, bandwidth and number of file shares across all live shares and soft-deleted shares in the account.",
  ).nullish(),
});

const FileServiceUsage = z.looseObject({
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
  "properties": FileServiceUsageProperties.describe(
    "File service usage in storage account including account limits, file share limits and constants used in recommendations and bursting formula.",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "accountName": z.string().describe("Path parameter accountName.").optional(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/fileServices/usages. Registered at `@swamp/azure/storage/storage-account-file-service-usage-default`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-file-service-usage-default",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, accountName",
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
        "Microsoft.Storage/storageAccounts/fileServices/usages as last read from Azure",
      schema: FileServiceUsage,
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
        "A storage-account-file-service-usage-default found by list, named from its ARM ID",
      schema: FileServiceUsage,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the usage of file service in storage account including account limits, file share limits and constants used in recommendations and bursting formula.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-file-service-usage-default is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List storage-account-file-service-usage-default resources; each is stored as an item named from its ARM ID. Operations: listServiceUsages.",
      arguments: z.object({
        listOperation: z.enum(["listServiceUsages"]).default(
          "listServiceUsages",
        )
          .describe("Which list operation to call"),
        "$maxpagesize": z.number().int().describe(
          "Optional, specifies the maximum number of file service usages to be included in the list response.",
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
  },
};
