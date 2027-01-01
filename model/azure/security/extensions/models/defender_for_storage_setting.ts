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

// Auto-generated extension model for @swamp/azure/security/defender-for-storage-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/defenderForStorageSettings.
 *
 * The Defender for Storage resource.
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
      "/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2022-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2022-12-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-09-01-preview",
    ],
  },
  "cancelMalwareScan": {
    "verb": "POST",
    "path":
      "/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}/malwareScans/{scanId}/cancelMalwareScan",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-10-01-preview",
    ],
    "pathArgs": {
      "scanId": "scanId",
    },
  },
  "startMalwareScan": {
    "verb": "POST",
    "path":
      "/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}/startMalwareScan",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "defenderForStorageSettings",
    "instancePath":
      "/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}",
    "pathParams": {
      "resourceId": "resourceId",
      "settingName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2022-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2025-01-01",
        null,
      ],
      [
        "properties.isEnabled",
        "2025-01-01",
        null,
      ],
      [
        "properties.malwareScanning",
        "2025-01-01",
        null,
      ],
      [
        "properties.malwareScanning.onUpload",
        "2025-01-01",
        null,
      ],
      [
        "properties.malwareScanning.onUpload.isEnabled",
        "2025-01-01",
        null,
      ],
      [
        "properties.malwareScanning.onUpload.capGBPerMonth",
        "2025-01-01",
        null,
      ],
      [
        "properties.malwareScanning.onUpload.filters",
        "2025-06-01",
        null,
      ],
      [
        "properties.malwareScanning.scanResultsEventGridTopicResourceId",
        "2025-01-01",
        null,
      ],
      [
        "properties.malwareScanning.blobScanResultsOptions",
        "2025-06-01",
        null,
      ],
      [
        "properties.malwareScanning.automatedResponse",
        "2026-09-01",
        null,
      ],
      [
        "properties.malwareScanning.scannerResourceId",
        "2026-09-01",
        null,
      ],
      [
        "properties.sensitiveDataDiscovery",
        "2025-01-01",
        null,
      ],
      [
        "properties.sensitiveDataDiscovery.isEnabled",
        "2025-01-01",
        null,
      ],
      [
        "properties.sensitiveDataDiscovery.scannerResourceId",
        "2026-09-01",
        null,
      ],
      [
        "properties.overrideSubscriptionLevelSettings",
        "2025-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const OnUploadFiltersInput = z.object({
  "excludeBlobsWithPrefix": z.array(z.string()).nullable().describe(
    "Optional. A list of prefixes to exclude from on-upload malware scanning.\nFormat: `container-name/blob-name` (start with the container name; do not include the storage account name).\nExclude entire containers: Use prefix of container names you want to exclude without a trailing `/`.\nExclude a single container: Add a trailing slash `/` after the container name to avoid excluding other containers with similar prefixes.",
  ).nullish(),
  "excludeBlobsWithSuffix": z.array(z.string()).nullable().describe(
    "Optional. A list of suffixes to exclude from on-upload malware scanning. Suffixes match only the end of blob names, and should be used for file extensions or blob name endings only.",
  ).nullish(),
  "excludeBlobsLargerThan": z.number().int().nullable().describe(
    "Optional. Specifies the maximum size in bytes for blobs to be scanned. This parameter accepts a single positive integer value. Blobs larger than this value will be excluded from scanning.",
  ).nullish(),
});

const OnUploadPropertiesInput = z.object({
  "isEnabled": z.boolean().describe(
    "Indicates whether On Upload malware scanning should be enabled.",
  ).nullish(),
  "capGBPerMonth": z.number().int().describe(
    "Defines the max GB to be scanned per Month. Set to -1 if no capping is needed. If not specified, the default value is -1.",
  ).nullish(),
  "filters": OnUploadFiltersInput.nullable().describe(
    "Optional. Determine which blobs get scanned by On Upload malware scanning. An Or operation is performed between each filter type.",
  ).nullish(),
});

const MalwareScanningPropertiesInput = z.object({
  "onUpload": OnUploadPropertiesInput.describe(
    "Properties of On Upload malware scanning.",
  ).nullish(),
  "scanResultsEventGridTopicResourceId": z.string().describe(
    "Optional. Resource id of an Event Grid Topic to send scan results to.",
  ).nullish(),
  "blobScanResultsOptions": z.string().describe(
    "Optional. Write scan result on BlobIndexTags by default. Known values: BlobIndexTags, None.",
  ).nullish(),
  "automatedResponse": z.string().describe(
    "Optional. Specifies the automated response action to take when malware is detected. Known values: None, BlobSoftDelete.",
  ).nullish(),
  "scannerResourceId": z.string().nullable().describe(
    "Optional. Resource id of the scanner resource (e.g., securityOperator or dataScanner) whose identity will be used for malware scanning.",
  ).nullish(),
});

const SensitiveDataDiscoveryPropertiesInput = z.object({
  "isEnabled": z.boolean().describe(
    "Indicates whether Sensitive Data Discovery should be enabled.",
  ).nullish(),
  "scannerResourceId": z.string().nullable().describe(
    "Optional. Resource id of the scanner resource (e.g., securityOperator or dataScanner) whose identity will be used for sensitive data discovery.",
  ).nullish(),
});

const DefenderForStorageSettingPropertiesInput = z.object({
  "isEnabled": z.boolean().describe(
    "Indicates whether Defender for Storage is enabled on this storage account.",
  ).nullish(),
  "malwareScanning": MalwareScanningPropertiesInput.describe(
    "Properties of Malware Scanning.",
  ).nullish(),
  "sensitiveDataDiscovery": SensitiveDataDiscoveryPropertiesInput.describe(
    "Properties of Sensitive Data Discovery.",
  ).nullish(),
  "overrideSubscriptionLevelSettings": z.boolean().describe(
    "Indicates whether the settings defined for this storage account should override the settings defined for the subscription.",
  ).nullish(),
});

const OnUploadFiltersCreate: z.ZodType = z.object({
  "excludeBlobsWithPrefix": z.array(z.string()).nullable().nullish(),
  "excludeBlobsWithSuffix": z.array(z.string()).nullable().nullish(),
  "excludeBlobsLargerThan": z.number().int().nullable().nullish(),
});

const OnUploadPropertiesCreate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
  "capGBPerMonth": z.number().int().nullish(),
  "filters": OnUploadFiltersCreate.nullable().nullish(),
});

const MalwareScanningPropertiesCreate: z.ZodType = z.object({
  "onUpload": OnUploadPropertiesCreate.nullish(),
  "scanResultsEventGridTopicResourceId": z.string().nullish(),
  "blobScanResultsOptions": z.string().nullish(),
  "automatedResponse": z.string().nullish(),
  "scannerResourceId": z.string().nullable().nullish(),
});

const SensitiveDataDiscoveryPropertiesCreate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
  "scannerResourceId": z.string().nullable().nullish(),
});

const DefenderForStorageSettingPropertiesCreate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
  "malwareScanning": MalwareScanningPropertiesCreate.nullish(),
  "sensitiveDataDiscovery": SensitiveDataDiscoveryPropertiesCreate.nullish(),
  "overrideSubscriptionLevelSettings": z.boolean().nullish(),
});

const MatchFilterInput = z.object({
  "value": z.string().describe("The value to match against."),
  "match": z.string().describe(
    "The matching strategy for the filter. Known values: Prefix, Exact.",
  ),
});

const BlobScanFilterInput = z.object({
  "container": MatchFilterInput.describe(
    "Optional filter for the blob container to scan. If not provided, the blob filter will apply across all containers.",
  ).nullish(),
  "blob": MatchFilterInput.describe(
    "Optional filter for specific blob(s). If container is specified, this filters blobs within that container. If container is not specified, this filters blobs across all containers.",
  ).nullish(),
});

const FileScanFilterInput = z.object({
  "share": MatchFilterInput.describe(
    "Optional filter for the file share to scan. If not provided, the file filter will apply across all shares.",
  ).nullish(),
  "file": MatchFilterInput.describe(
    "Optional filter for specific file(s). If share is specified, this filters files within that share. If share is not specified, this filters files across all shares.",
  ).nullish(),
});

const MalwareScanFiltersInput = z.object({
  "blobs": BlobScanFilterInput.describe(
    "Optional filter for blob scanning. Specifies which blobs to scan.",
  ).nullish(),
  "files": FileScanFilterInput.describe(
    "Optional filter for file scanning. Specifies which files to scan.",
  ).nullish(),
});

const StartMalwareScanRequestPropertiesInput = z.object({
  "filters": MalwareScanFiltersInput.describe(
    "Optional filters to scope the malware scan to specific blobs or files.",
  ).nullish(),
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

const OnUploadFilters = z.looseObject({
  "excludeBlobsWithPrefix": z.array(z.string()).nullable().describe(
    "Optional. A list of prefixes to exclude from on-upload malware scanning.\nFormat: `container-name/blob-name` (start with the container name; do not include the storage account name).\nExclude entire containers: Use prefix of container names you want to exclude without a trailing `/`.\nExclude a single container: Add a trailing slash `/` after the container name to avoid excluding other containers with similar prefixes.",
  ).nullish(),
  "excludeBlobsWithSuffix": z.array(z.string()).nullable().describe(
    "Optional. A list of suffixes to exclude from on-upload malware scanning. Suffixes match only the end of blob names, and should be used for file extensions or blob name endings only.",
  ).nullish(),
  "excludeBlobsLargerThan": z.number().int().nullable().describe(
    "Optional. Specifies the maximum size in bytes for blobs to be scanned. This parameter accepts a single positive integer value. Blobs larger than this value will be excluded from scanning.",
  ).nullish(),
});

const OnUploadProperties = z.looseObject({
  "isEnabled": z.boolean().describe(
    "Indicates whether On Upload malware scanning should be enabled.",
  ).nullish(),
  "capGBPerMonth": z.number().int().describe(
    "Defines the max GB to be scanned per Month. Set to -1 if no capping is needed. If not specified, the default value is -1.",
  ).nullish(),
  "filters": OnUploadFilters.nullable().describe(
    "Optional. Determine which blobs get scanned by On Upload malware scanning. An Or operation is performed between each filter type.",
  ).nullish(),
});

const OperationStatus = z.looseObject({
  "code": z.string().describe("The operation status code.").nullish(),
  "message": z.string().describe(
    "Additional information regarding the success/failure of the operation.",
  ).nullish(),
});

const MalwareScanningProperties = z.looseObject({
  "onUpload": OnUploadProperties.describe(
    "Properties of On Upload malware scanning.",
  ).nullish(),
  "scanResultsEventGridTopicResourceId": z.string().describe(
    "Optional. Resource id of an Event Grid Topic to send scan results to.",
  ).nullish(),
  "blobScanResultsOptions": z.string().describe(
    "Optional. Write scan result on BlobIndexTags by default.",
  ).nullish(),
  "automatedResponse": z.string().describe(
    "Optional. Specifies the automated response action to take when malware is detected.",
  ).nullish(),
  "scannerResourceId": z.string().nullable().describe(
    "Optional. Resource id of the scanner resource (e.g., securityOperator or dataScanner) whose identity will be used for malware scanning.",
  ).nullish(),
  "operationStatus": OperationStatus.describe(
    "Upon failure or partial success. Additional data describing Malware Scanning enable/disable operation.",
  ).nullish(),
});

const SensitiveDataDiscoveryProperties = z.looseObject({
  "isEnabled": z.boolean().describe(
    "Indicates whether Sensitive Data Discovery should be enabled.",
  ).nullish(),
  "scannerResourceId": z.string().nullable().describe(
    "Optional. Resource id of the scanner resource (e.g., securityOperator or dataScanner) whose identity will be used for sensitive data discovery.",
  ).nullish(),
  "operationStatus": OperationStatus.describe(
    "Upon failure or partial success. Additional data describing Sensitive Data Discovery enable/disable operation.",
  ).nullish(),
});

const DefenderForStorageSettingProperties = z.looseObject({
  "isEnabled": z.boolean().describe(
    "Indicates whether Defender for Storage is enabled on this storage account.",
  ).nullish(),
  "malwareScanning": MalwareScanningProperties.describe(
    "Properties of Malware Scanning.",
  ).nullish(),
  "sensitiveDataDiscovery": SensitiveDataDiscoveryProperties.describe(
    "Properties of Sensitive Data Discovery.",
  ).nullish(),
  "overrideSubscriptionLevelSettings": z.boolean().describe(
    "Indicates whether the settings defined for this storage account should override the settings defined for the subscription.",
  ).nullish(),
  "managedBy": z.string().describe(
    "Indicates whether this resource's Defender for Storage settings are managed by a higher MDC enforcement scope and which component is managing them. When set to a value other than 'None', the resource-level settings become read-only and can only be modified by the managing component. Possible values: 'None' (not managed), 'MicrosoftDefenderXDR' (managed by Microsoft Defender XDR), 'SubscriptionSettingsEnforcer' (managed by subscription-level settings enforcer).",
  ).nullish(),
});

const DefenderForStorageSetting = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The Defender for Storage setting name. Only 'current' is supported.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DefenderForStorageSettingProperties.describe(
    "Defender for Storage resource properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DefenderForStorageSettingPropertiesCreate.nullish(),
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
  "resourceId": z.string().describe(
    "Resource ID this defender-for-storage-setting applies to (path parameter resourceId).",
  ).optional(),
  "name": z.string().describe(
    "Name of the defender-for-storage-setting (path parameter settingName).",
  ).optional(),
  "properties": DefenderForStorageSettingPropertiesInput.describe(
    "Defender for Storage resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/defenderForStorageSettings. Registered at `@swamp/azure/security/defender-for-storage-setting`. */
export const model = {
  type: "@swamp/azure/security/defender-for-storage-setting",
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
        "Microsoft.Security/defenderForStorageSettings as last read from Azure",
      schema: DefenderForStorageSetting,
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
        "A defender-for-storage-setting found by list, named from its ARM ID",
      schema: DefenderForStorageSetting,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the defender-for-storage-setting, or converge it to the definition (PUT is idempotent).",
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
        "Gets the Defender for Storage settings for the specified storage account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the defender-for-storage-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List defender-for-storage-setting resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "cancelMalwareScan": {
      description:
        "Cancels a Defender for Storage malware scan for the specified storage account.",
      arguments: z.object({
        "scanId": z.string().describe("Path parameter scanId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelMalwareScan"],
          "cancelMalwareScan",
          args,
          true,
        ),
    },
    "startMalwareScan": {
      description:
        "Initiate a Defender for Storage malware scan for the specified storage account. Blobs and Files will be scanned for malware.",
      arguments: z.object({
        "propertiesArg": StartMalwareScanRequestPropertiesInput.describe(
          "Properties for the malware scan request.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startMalwareScan"],
          "startMalwareScan",
          args,
          true,
        ),
    },
  },
};
