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

// Auto-generated extension model for @swamp/azure/storage/storage-account-blob-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/blobServices.
 *
 * Gets the properties of a storage account’s Blob service, including properties for Storage Analytics and CORS (Cross-Origin Resource Sharing) rules.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/{BlobServicesName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/{BlobServicesName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices",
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
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts/blobServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/{BlobServicesName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "BlobServicesName": "name",
    },
    "knownApiVersions": [
      "2025-01-01",
      "2024-01-01",
      "2023-05-01",
      "2023-04-01",
      "2023-01-01",
      "2022-09-01",
      "2022-05-01",
      "2021-09-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-01",
      "2021-01-01",
      "2020-08-01-preview",
      "2019-06-01",
      "2019-04-01",
      "2018-11-01",
      "2018-07-01",
    ],
    "fieldVersions": [
      [
        "properties.deleteRetentionPolicy.allowPermanentDelete",
        "2021-09-01",
        null,
      ],
      [
        "properties.isVersioningEnabled",
        "2019-06-01",
        null,
      ],
      [
        "properties.automaticSnapshotPolicyEnabled",
        "2019-04-01",
        null,
      ],
      [
        "properties.changeFeed",
        "2019-04-01",
        null,
      ],
      [
        "properties.changeFeed.enabled",
        "2019-04-01",
        null,
      ],
      [
        "properties.changeFeed.retentionInDays",
        "2019-06-01",
        null,
      ],
      [
        "properties.restorePolicy",
        "2019-06-01",
        null,
      ],
      [
        "properties.restorePolicy.enabled",
        "2019-06-01",
        null,
      ],
      [
        "properties.restorePolicy.days",
        "2019-06-01",
        null,
      ],
      [
        "properties.containerDeleteRetentionPolicy",
        "2019-06-01",
        null,
      ],
      [
        "properties.containerDeleteRetentionPolicy.enabled",
        "2019-06-01",
        null,
      ],
      [
        "properties.containerDeleteRetentionPolicy.days",
        "2019-06-01",
        null,
      ],
      [
        "properties.containerDeleteRetentionPolicy.allowPermanentDelete",
        "2021-09-01",
        null,
      ],
      [
        "properties.lastAccessTimeTrackingPolicy",
        "2019-06-01",
        null,
      ],
      [
        "properties.lastAccessTimeTrackingPolicy.enable",
        "2019-06-01",
        null,
      ],
      [
        "properties.lastAccessTimeTrackingPolicy.name",
        "2019-06-01",
        null,
      ],
      [
        "properties.lastAccessTimeTrackingPolicy.trackingGranularityInDays",
        "2019-06-01",
        null,
      ],
      [
        "properties.lastAccessTimeTrackingPolicy.blobType",
        "2019-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CorsRuleInput = z.object({
  "allowedOrigins": z.array(z.string()).describe(
    'Required if CorsRule element is present. A list of origin domains that will be allowed via CORS, or "*" to allow all domains',
  ),
  "allowedMethods": z.array(z.string()).describe(
    "Required if CorsRule element is present. A list of HTTP methods that are allowed to be executed by the origin.",
  ),
  "maxAgeInSeconds": z.number().int().describe(
    "Required if CorsRule element is present. The number of seconds that the client/browser should cache a preflight response.",
  ),
  "exposedHeaders": z.array(z.string()).describe(
    "Required if CorsRule element is present. A list of response headers to expose to CORS clients.",
  ),
  "allowedHeaders": z.array(z.string()).describe(
    "Required if CorsRule element is present. A list of headers allowed to be part of the cross-origin request.",
  ),
});

const CorsRulesInput = z.object({
  "corsRules": z.array(CorsRuleInput).describe(
    "The List of CORS rules. You can include up to five CorsRule elements in the request. ",
  ).nullish(),
});

const DeleteRetentionPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether DeleteRetentionPolicy is enabled.",
  ).nullish(),
  "days": z.number().int().describe(
    "Indicates the number of days that the deleted item should be retained. The minimum specified value can be 1 and the maximum value can be 365.",
  ).nullish(),
  "allowPermanentDelete": z.boolean().describe(
    "This property when set to true allows deletion of the soft deleted blob versions and snapshots. This property cannot be used blob restore policy. This property only applies to blob service and does not apply to containers or file share.",
  ).nullish(),
});

const ChangeFeedInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether change feed event logging is enabled for the Blob service.",
  ).nullish(),
  "retentionInDays": z.number().int().describe(
    "Indicates the duration of changeFeed retention in days. Minimum value is 1 day and maximum value is 146000 days (400 years). A null value indicates an infinite retention of the change feed.",
  ).nullish(),
});

const RestorePolicyPropertiesInput = z.object({
  "enabled": z.boolean().describe("Blob restore is enabled if set to true."),
  "days": z.number().int().describe(
    "how long this blob can be restored. It should be great than zero and less than DeleteRetentionPolicy.days.",
  ).nullish(),
});

const LastAccessTimeTrackingPolicyInput = z.object({
  "enable": z.boolean().describe(
    "When set to true last access time based tracking is enabled.",
  ),
  "name": z.string().describe(
    "Name of the policy. The valid value is AccessTimeTracking. This field is currently read only Known values: AccessTimeTracking.",
  ).nullish(),
  "trackingGranularityInDays": z.number().int().describe(
    "The field specifies blob object tracking granularity in days, typically how often the blob object should be tracked.This field is currently read only with value as 1",
  ).nullish(),
  "blobType": z.array(z.string()).describe(
    "An array of predefined supported blob types. Only blockBlob is the supported value. This field is currently read only",
  ).nullish(),
});

const CorsRuleCreate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
  "allowedMethods": z.array(z.string()).nullish(),
  "maxAgeInSeconds": z.number().int().nullish(),
  "exposedHeaders": z.array(z.string()).nullish(),
  "allowedHeaders": z.array(z.string()).nullish(),
});

const CorsRulesCreate: z.ZodType = z.object({
  "corsRules": z.array(CorsRuleCreate).nullish(),
});

const DeleteRetentionPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "days": z.number().int().nullish(),
  "allowPermanentDelete": z.boolean().nullish(),
});

const ChangeFeedCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "retentionInDays": z.number().int().nullish(),
});

const RestorePolicyPropertiesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "days": z.number().int().nullish(),
});

const LastAccessTimeTrackingPolicyCreate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
  "name": z.string().nullish(),
  "trackingGranularityInDays": z.number().int().nullish(),
  "blobType": z.array(z.string()).nullish(),
});

const CorsRule = z.looseObject({
  "allowedOrigins": z.array(z.string()).describe(
    'Required if CorsRule element is present. A list of origin domains that will be allowed via CORS, or "*" to allow all domains',
  ).nullish(),
  "allowedMethods": z.array(z.string()).describe(
    "Required if CorsRule element is present. A list of HTTP methods that are allowed to be executed by the origin.",
  ).nullish(),
  "maxAgeInSeconds": z.number().int().describe(
    "Required if CorsRule element is present. The number of seconds that the client/browser should cache a preflight response.",
  ).nullish(),
  "exposedHeaders": z.array(z.string()).describe(
    "Required if CorsRule element is present. A list of response headers to expose to CORS clients.",
  ).nullish(),
  "allowedHeaders": z.array(z.string()).describe(
    "Required if CorsRule element is present. A list of headers allowed to be part of the cross-origin request.",
  ).nullish(),
});

const CorsRules = z.looseObject({
  "corsRules": z.array(CorsRule).describe(
    "The List of CORS rules. You can include up to five CorsRule elements in the request. ",
  ).nullish(),
});

const DeleteRetentionPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether DeleteRetentionPolicy is enabled.",
  ).nullish(),
  "days": z.number().int().describe(
    "Indicates the number of days that the deleted item should be retained. The minimum specified value can be 1 and the maximum value can be 365.",
  ).nullish(),
  "allowPermanentDelete": z.boolean().describe(
    "This property when set to true allows deletion of the soft deleted blob versions and snapshots. This property cannot be used blob restore policy. This property only applies to blob service and does not apply to containers or file share.",
  ).nullish(),
});

const ChangeFeed = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether change feed event logging is enabled for the Blob service.",
  ).nullish(),
  "retentionInDays": z.number().int().describe(
    "Indicates the duration of changeFeed retention in days. Minimum value is 1 day and maximum value is 146000 days (400 years). A null value indicates an infinite retention of the change feed.",
  ).nullish(),
});

const RestorePolicyProperties = z.looseObject({
  "enabled": z.boolean().describe("Blob restore is enabled if set to true.")
    .nullish(),
  "days": z.number().int().describe(
    "how long this blob can be restored. It should be great than zero and less than DeleteRetentionPolicy.days.",
  ).nullish(),
  "lastEnabledTime": z.string().describe(
    "Deprecated in favor of minRestoreTime property.",
  ).nullish(),
  "minRestoreTime": z.string().describe(
    "Returns the minimum date and time that the restore can be started.",
  ).nullish(),
});

const LastAccessTimeTrackingPolicy = z.looseObject({
  "enable": z.boolean().describe(
    "When set to true last access time based tracking is enabled.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the policy. The valid value is AccessTimeTracking. This field is currently read only",
  ).nullish(),
  "trackingGranularityInDays": z.number().int().describe(
    "The field specifies blob object tracking granularity in days, typically how often the blob object should be tracked.This field is currently read only with value as 1",
  ).nullish(),
  "blobType": z.array(z.string()).describe(
    "An array of predefined supported blob types. Only blockBlob is the supported value. This field is currently read only",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The SKU name. Required for account creation; optional for update. Note that in older versions, SKU name was called accountType.",
  ).nullish(),
  "tier": z.string().describe("The SKU tier. This is based on the SKU name.")
    .nullish(),
});

const BlobServiceProperties = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "properties": z.looseObject({
    "cors": CorsRules.describe(
      "Specifies CORS rules for the Blob service. You can include up to five CorsRule elements in the request. If no CorsRule elements are included in the request body, all CORS rules will be deleted, and CORS will be disabled for the Blob service.",
    ).nullish(),
    "defaultServiceVersion": z.string().describe(
      "DefaultServiceVersion indicates the default version to use for requests to the Blob service if an incoming request’s version is not specified. Possible values include version 2008-10-27 and all more recent versions.",
    ).nullish(),
    "deleteRetentionPolicy": DeleteRetentionPolicy.describe(
      "The blob service properties for blob soft delete.",
    ).nullish(),
    "isVersioningEnabled": z.boolean().describe(
      "Versioning is enabled if set to true.",
    ).nullish(),
    "automaticSnapshotPolicyEnabled": z.boolean().describe(
      "Deprecated in favor of isVersioningEnabled property.",
    ).nullish(),
    "changeFeed": ChangeFeed.describe(
      "The blob service properties for change feed events.",
    ).nullish(),
    "restorePolicy": RestorePolicyProperties.describe(
      "The blob service properties for blob restore policy.",
    ).nullish(),
    "containerDeleteRetentionPolicy": DeleteRetentionPolicy.describe(
      "The blob service properties for container soft delete.",
    ).nullish(),
    "lastAccessTimeTrackingPolicy": LastAccessTimeTrackingPolicy.describe(
      "The blob service property to configure last access time based tracking policy.",
    ).nullish(),
  }).describe("The properties of a storage account’s Blob service.").nullish(),
  "sku": Sku.describe("Sku name and tier.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": z.object({
    "cors": CorsRulesCreate.nullish(),
    "defaultServiceVersion": z.string().nullish(),
    "deleteRetentionPolicy": DeleteRetentionPolicyCreate.nullish(),
    "isVersioningEnabled": z.boolean().nullish(),
    "automaticSnapshotPolicyEnabled": z.boolean().nullish(),
    "changeFeed": ChangeFeedCreate.nullish(),
    "restorePolicy": RestorePolicyPropertiesCreate.nullish(),
    "containerDeleteRetentionPolicy": DeleteRetentionPolicyCreate.nullish(),
    "lastAccessTimeTrackingPolicy": LastAccessTimeTrackingPolicyCreate
      .nullish(),
  }).nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the storage-account-blob-service (path parameter BlobServicesName).",
  ).optional(),
  "properties": z.object({
    "cors": CorsRulesInput.describe(
      "Specifies CORS rules for the Blob service. You can include up to five CorsRule elements in the request. If no CorsRule elements are included in the request body, all CORS rules will be deleted, and CORS will be disabled for the Blob service.",
    ).nullish(),
    "defaultServiceVersion": z.string().describe(
      "DefaultServiceVersion indicates the default version to use for requests to the Blob service if an incoming request’s version is not specified. Possible values include version 2008-10-27 and all more recent versions.",
    ).nullish(),
    "deleteRetentionPolicy": DeleteRetentionPolicyInput.describe(
      "The blob service properties for blob soft delete.",
    ).nullish(),
    "isVersioningEnabled": z.boolean().describe(
      "Versioning is enabled if set to true.",
    ).nullish(),
    "automaticSnapshotPolicyEnabled": z.boolean().describe(
      "Deprecated in favor of isVersioningEnabled property.",
    ).nullish(),
    "changeFeed": ChangeFeedInput.describe(
      "The blob service properties for change feed events.",
    ).nullish(),
    "restorePolicy": RestorePolicyPropertiesInput.describe(
      "The blob service properties for blob restore policy.",
    ).nullish(),
    "containerDeleteRetentionPolicy": DeleteRetentionPolicyInput.describe(
      "The blob service properties for container soft delete.",
    ).nullish(),
    "lastAccessTimeTrackingPolicy": LastAccessTimeTrackingPolicyInput.describe(
      "The blob service property to configure last access time based tracking policy.",
    ).nullish(),
  }).describe("The properties of a storage account’s Blob service.").nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/blobServices. Registered at `@swamp/azure/storage/storage-account-blob-service`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-blob-service",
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
        "Microsoft.Storage/storageAccounts/blobServices as last read from Azure",
      schema: BlobServiceProperties,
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
        "A storage-account-blob-service found by list, named from its ARM ID",
      schema: BlobServiceProperties,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-account-blob-service, or converge it to the definition (PUT is idempotent).",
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
        "Gets the properties of a storage account’s Blob service, including properties for Storage Analytics and CORS (Cross-Origin Resource Sharing) rules.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-blob-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List storage-account-blob-service resources; each is stored as an item named from its ARM ID. Operations: list.",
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
