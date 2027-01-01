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

// Auto-generated extension model for @swamp/azure/web-site/site-slot-config-logs
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/slots/config.
 *
 * Configuration of App Service site logs.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/logs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/logs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/slots/config",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/logs",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "slot": "slot",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const FileSystemApplicationLogsConfigInput = z.object({
  "level": z.enum(["Off", "Verbose", "Information", "Warning", "Error"])
    .describe("Log level.").nullish(),
});

const AzureTableStorageApplicationLogsConfigInput = z.object({
  "level": z.enum(["Off", "Verbose", "Information", "Warning", "Error"])
    .describe("Log level.").nullish(),
  "sasUrl": z.string().meta({ sensitive: true }).describe(
    "SAS URL to an Azure table with add/query/delete permissions.",
  ),
});

const AzureBlobStorageApplicationLogsConfigInput = z.object({
  "level": z.enum(["Off", "Verbose", "Information", "Warning", "Error"])
    .describe("Log level.").nullish(),
  "sasUrl": z.string().meta({ sensitive: true }).describe(
    "SAS url to a azure blob container with read/write/list/delete permissions.",
  ).nullish(),
  "retentionInDays": z.number().int().describe(
    "Retention in days.\nRemove blobs older than X days.\n0 or lower means no retention.",
  ).nullish(),
});

const ApplicationLogsConfigInput = z.object({
  "fileSystem": FileSystemApplicationLogsConfigInput.describe(
    "Application logs to file system configuration.",
  ).nullish(),
  "azureTableStorage": AzureTableStorageApplicationLogsConfigInput.describe(
    "Application logs to azure table storage configuration.",
  ).nullish(),
  "azureBlobStorage": AzureBlobStorageApplicationLogsConfigInput.describe(
    "Application logs to blob storage configuration.",
  ).nullish(),
});

const FileSystemHttpLogsConfigInput = z.object({
  "retentionInMb": z.number().int().describe(
    "Maximum size in megabytes that http log files can use.\nWhen reached old log files will be removed to make space for new ones.\nValue can range between 25 and 100.",
  ).nullish(),
  "retentionInDays": z.number().int().describe(
    "Retention in days.\nRemove files older than X days.\n0 or lower means no retention.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "True if configuration is enabled, false if it is disabled and null if configuration is not set.",
  ).nullish(),
});

const AzureBlobStorageHttpLogsConfigInput = z.object({
  "sasUrl": z.string().meta({ sensitive: true }).describe(
    "SAS url to a azure blob container with read/write/list/delete permissions.",
  ).nullish(),
  "retentionInDays": z.number().int().describe(
    "Retention in days.\nRemove blobs older than X days.\n0 or lower means no retention.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "True if configuration is enabled, false if it is disabled and null if configuration is not set.",
  ).nullish(),
});

const HttpLogsConfigInput = z.object({
  "fileSystem": FileSystemHttpLogsConfigInput.describe(
    "Http logs to file system configuration.",
  ).nullish(),
  "azureBlobStorage": AzureBlobStorageHttpLogsConfigInput.describe(
    "Http logs to azure blob storage configuration.",
  ).nullish(),
});

const EnabledConfigInput = z.object({
  "enabled": z.boolean().describe(
    "True if configuration is enabled, false if it is disabled and null if configuration is not set.",
  ).nullish(),
});

const SiteLogsConfigPropertiesInput = z.object({
  "applicationLogs": ApplicationLogsConfigInput.describe(
    "Application logs configuration.",
  ).nullish(),
  "httpLogs": HttpLogsConfigInput.describe("HTTP logs configuration.")
    .nullish(),
  "failedRequestsTracing": EnabledConfigInput.describe(
    "Failed requests tracing configuration.",
  ).nullish(),
  "detailedErrorMessages": EnabledConfigInput.describe(
    "Detailed error messages configuration.",
  ).nullish(),
});

const FileSystemApplicationLogsConfigCreate: z.ZodType = z.object({
  "level": z.string().nullish(),
});

const AzureTableStorageApplicationLogsConfigCreate: z.ZodType = z.object({
  "level": z.string().nullish(),
  "sasUrl": z.string().nullish(),
});

const AzureBlobStorageApplicationLogsConfigCreate: z.ZodType = z.object({
  "level": z.string().nullish(),
  "sasUrl": z.string().nullish(),
  "retentionInDays": z.number().int().nullish(),
});

const ApplicationLogsConfigCreate: z.ZodType = z.object({
  "fileSystem": FileSystemApplicationLogsConfigCreate.nullish(),
  "azureTableStorage": AzureTableStorageApplicationLogsConfigCreate.nullish(),
  "azureBlobStorage": AzureBlobStorageApplicationLogsConfigCreate.nullish(),
});

const FileSystemHttpLogsConfigCreate: z.ZodType = z.object({
  "retentionInMb": z.number().int().nullish(),
  "retentionInDays": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
});

const AzureBlobStorageHttpLogsConfigCreate: z.ZodType = z.object({
  "sasUrl": z.string().nullish(),
  "retentionInDays": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
});

const HttpLogsConfigCreate: z.ZodType = z.object({
  "fileSystem": FileSystemHttpLogsConfigCreate.nullish(),
  "azureBlobStorage": AzureBlobStorageHttpLogsConfigCreate.nullish(),
});

const EnabledConfigCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const SiteLogsConfigPropertiesCreate: z.ZodType = z.object({
  "applicationLogs": ApplicationLogsConfigCreate.nullish(),
  "httpLogs": HttpLogsConfigCreate.nullish(),
  "failedRequestsTracing": EnabledConfigCreate.nullish(),
  "detailedErrorMessages": EnabledConfigCreate.nullish(),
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

const FileSystemApplicationLogsConfig = z.looseObject({
  "level": z.string().describe("Log level.").nullish(),
});

const AzureTableStorageApplicationLogsConfig = z.looseObject({
  "level": z.string().describe("Log level.").nullish(),
  "sasUrl": z.string().meta({ sensitive: true }).describe(
    "SAS URL to an Azure table with add/query/delete permissions.",
  ).nullish(),
});

const AzureBlobStorageApplicationLogsConfig = z.looseObject({
  "level": z.string().describe("Log level.").nullish(),
  "sasUrl": z.string().meta({ sensitive: true }).describe(
    "SAS url to a azure blob container with read/write/list/delete permissions.",
  ).nullish(),
  "retentionInDays": z.number().int().describe(
    "Retention in days.\nRemove blobs older than X days.\n0 or lower means no retention.",
  ).nullish(),
});

const ApplicationLogsConfig = z.looseObject({
  "fileSystem": FileSystemApplicationLogsConfig.describe(
    "Application logs to file system configuration.",
  ).nullish(),
  "azureTableStorage": AzureTableStorageApplicationLogsConfig.describe(
    "Application logs to azure table storage configuration.",
  ).nullish(),
  "azureBlobStorage": AzureBlobStorageApplicationLogsConfig.describe(
    "Application logs to blob storage configuration.",
  ).nullish(),
});

const FileSystemHttpLogsConfig = z.looseObject({
  "retentionInMb": z.number().int().describe(
    "Maximum size in megabytes that http log files can use.\nWhen reached old log files will be removed to make space for new ones.\nValue can range between 25 and 100.",
  ).nullish(),
  "retentionInDays": z.number().int().describe(
    "Retention in days.\nRemove files older than X days.\n0 or lower means no retention.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "True if configuration is enabled, false if it is disabled and null if configuration is not set.",
  ).nullish(),
});

const AzureBlobStorageHttpLogsConfig = z.looseObject({
  "sasUrl": z.string().meta({ sensitive: true }).describe(
    "SAS url to a azure blob container with read/write/list/delete permissions.",
  ).nullish(),
  "retentionInDays": z.number().int().describe(
    "Retention in days.\nRemove blobs older than X days.\n0 or lower means no retention.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "True if configuration is enabled, false if it is disabled and null if configuration is not set.",
  ).nullish(),
});

const HttpLogsConfig = z.looseObject({
  "fileSystem": FileSystemHttpLogsConfig.describe(
    "Http logs to file system configuration.",
  ).nullish(),
  "azureBlobStorage": AzureBlobStorageHttpLogsConfig.describe(
    "Http logs to azure blob storage configuration.",
  ).nullish(),
});

const EnabledConfig = z.looseObject({
  "enabled": z.boolean().describe(
    "True if configuration is enabled, false if it is disabled and null if configuration is not set.",
  ).nullish(),
});

const SiteLogsConfigProperties = z.looseObject({
  "applicationLogs": ApplicationLogsConfig.describe(
    "Application logs configuration.",
  ).nullish(),
  "httpLogs": HttpLogsConfig.describe("HTTP logs configuration.").nullish(),
  "failedRequestsTracing": EnabledConfig.describe(
    "Failed requests tracing configuration.",
  ).nullish(),
  "detailedErrorMessages": EnabledConfig.describe(
    "Detailed error messages configuration.",
  ).nullish(),
});

const SiteLogsConfig = z.looseObject({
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
  "properties": SiteLogsConfigProperties.describe(
    "SiteLogsConfig resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SiteLogsConfigPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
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
  "siteName": z.string().describe("Path parameter name.").optional(),
  "slot": z.string().describe("Path parameter slot.").optional(),
  "properties": SiteLogsConfigPropertiesInput.describe(
    "SiteLogsConfig resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

/** Swamp extension model for Microsoft.Web/sites/slots/config. Registered at `@swamp/azure/web-site/site-slot-config-logs`. */
export const model = {
  type: "@swamp/azure/web-site/site-slot-config-logs",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "Microsoft.Web/sites/slots/config as last read from Azure",
      schema: SiteLogsConfig,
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
        "Create the site-slot-config-logs, or converge it to the definition (PUT is idempotent).",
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
      description: "Description for Gets the logging configuration of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-slot-config-logs is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
