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

// Auto-generated extension model for @swamp/azure/storage/storage-account-file-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/fileServices.
 *
 * Gets the properties of file services in storage accounts, including CORS (Cross-Origin Resource Sharing) rules.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/{FileServicesName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/{FileServicesName}",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts/fileServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/{FileServicesName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "FileServicesName": "name",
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
    ],
    "fieldVersions": [
      [
        "properties.shareDeleteRetentionPolicy",
        "2019-06-01",
        null,
      ],
      [
        "properties.shareDeleteRetentionPolicy.enabled",
        "2019-06-01",
        null,
      ],
      [
        "properties.shareDeleteRetentionPolicy.days",
        "2019-06-01",
        null,
      ],
      [
        "properties.shareDeleteRetentionPolicy.allowPermanentDelete",
        "2021-09-01",
        null,
      ],
      [
        "properties.protocolSettings",
        "2021-01-01",
        null,
      ],
      [
        "properties.protocolSettings.smb",
        "2021-01-01",
        null,
      ],
      [
        "properties.protocolSettings.smb.multichannel",
        "2021-01-01",
        null,
      ],
      [
        "properties.protocolSettings.smb.multichannel.enabled",
        "2021-01-01",
        null,
      ],
      [
        "properties.protocolSettings.smb.versions",
        "2021-01-01",
        null,
      ],
      [
        "properties.protocolSettings.smb.authenticationMethods",
        "2021-01-01",
        null,
      ],
      [
        "properties.protocolSettings.smb.kerberosTicketEncryption",
        "2021-01-01",
        null,
      ],
      [
        "properties.protocolSettings.smb.channelEncryption",
        "2021-01-01",
        null,
      ],
      [
        "properties.protocolSettings.smb.encryptionInTransit",
        "2025-01-01",
        null,
      ],
      [
        "properties.protocolSettings.smb.encryptionInTransit.required",
        "2025-01-01",
        null,
      ],
      [
        "properties.protocolSettings.nfs",
        "2025-01-01",
        null,
      ],
      [
        "properties.protocolSettings.nfs.encryptionInTransit",
        "2025-01-01",
        null,
      ],
      [
        "properties.protocolSettings.nfs.encryptionInTransit.required",
        "2025-01-01",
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

const MultichannelInput = z.object({
  "enabled": z.boolean().describe("Indicates whether multichannel is enabled")
    .nullish(),
});

const EncryptionInTransitInput = z.object({
  "required": z.boolean().describe(
    "Indicates whether encryption in transit is required",
  ).nullish(),
});

const SmbSettingInput = z.object({
  "multichannel": MultichannelInput.describe(
    "Multichannel setting. Applies to Premium FileStorage only.",
  ).nullish(),
  "versions": z.string().describe(
    "SMB protocol versions supported by server. Valid values are SMB2.1, SMB3.0, SMB3.1.1. Should be passed as a string with delimiter ';'.",
  ).nullish(),
  "authenticationMethods": z.string().describe(
    "SMB authentication methods supported by server. Valid values are NTLMv2, Kerberos. Should be passed as a string with delimiter ';'.",
  ).nullish(),
  "kerberosTicketEncryption": z.string().describe(
    "Kerberos ticket encryption supported by server. Valid values are RC4-HMAC, AES-256. Should be passed as a string with delimiter ';'",
  ).nullish(),
  "channelEncryption": z.string().describe(
    "SMB channel encryption supported by server. Valid values are AES-128-CCM, AES-128-GCM, AES-256-GCM. Should be passed as a string with delimiter ';'.",
  ).nullish(),
  "encryptionInTransit": EncryptionInTransitInput.describe(
    "Encryption in transit setting.",
  ).nullish(),
});

const NfsSettingInput = z.object({
  "encryptionInTransit": EncryptionInTransitInput.describe(
    "Encryption in transit setting.",
  ).nullish(),
});

const ProtocolSettingsInput = z.object({
  "smb": SmbSettingInput.describe("Setting for SMB protocol").nullish(),
  "nfs": NfsSettingInput.describe("Setting for NFS protocol").nullish(),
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

const MultichannelCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const EncryptionInTransitCreate: z.ZodType = z.object({
  "required": z.boolean().nullish(),
});

const SmbSettingCreate: z.ZodType = z.object({
  "multichannel": MultichannelCreate.nullish(),
  "versions": z.string().nullish(),
  "authenticationMethods": z.string().nullish(),
  "kerberosTicketEncryption": z.string().nullish(),
  "channelEncryption": z.string().nullish(),
  "encryptionInTransit": EncryptionInTransitCreate.nullish(),
});

const NfsSettingCreate: z.ZodType = z.object({
  "encryptionInTransit": EncryptionInTransitCreate.nullish(),
});

const ProtocolSettingsCreate: z.ZodType = z.object({
  "smb": SmbSettingCreate.nullish(),
  "nfs": NfsSettingCreate.nullish(),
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

const Multichannel = z.looseObject({
  "enabled": z.boolean().describe("Indicates whether multichannel is enabled")
    .nullish(),
});

const EncryptionInTransit = z.looseObject({
  "required": z.boolean().describe(
    "Indicates whether encryption in transit is required",
  ).nullish(),
});

const SmbSetting = z.looseObject({
  "multichannel": Multichannel.describe(
    "Multichannel setting. Applies to Premium FileStorage only.",
  ).nullish(),
  "versions": z.string().describe(
    "SMB protocol versions supported by server. Valid values are SMB2.1, SMB3.0, SMB3.1.1. Should be passed as a string with delimiter ';'.",
  ).nullish(),
  "authenticationMethods": z.string().describe(
    "SMB authentication methods supported by server. Valid values are NTLMv2, Kerberos. Should be passed as a string with delimiter ';'.",
  ).nullish(),
  "kerberosTicketEncryption": z.string().describe(
    "Kerberos ticket encryption supported by server. Valid values are RC4-HMAC, AES-256. Should be passed as a string with delimiter ';'",
  ).nullish(),
  "channelEncryption": z.string().describe(
    "SMB channel encryption supported by server. Valid values are AES-128-CCM, AES-128-GCM, AES-256-GCM. Should be passed as a string with delimiter ';'.",
  ).nullish(),
  "encryptionInTransit": EncryptionInTransit.describe(
    "Encryption in transit setting.",
  ).nullish(),
});

const NfsSetting = z.looseObject({
  "encryptionInTransit": EncryptionInTransit.describe(
    "Encryption in transit setting.",
  ).nullish(),
});

const ProtocolSettings = z.looseObject({
  "smb": SmbSetting.describe("Setting for SMB protocol").nullish(),
  "nfs": NfsSetting.describe("Setting for NFS protocol").nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The SKU name. Required for account creation; optional for update. Note that in older versions, SKU name was called accountType.",
  ).nullish(),
  "tier": z.string().describe("The SKU tier. This is based on the SKU name.")
    .nullish(),
});

const FileServiceProperties = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "properties": z.looseObject({
    "cors": CorsRules.describe(
      "Specifies CORS rules for the File service. You can include up to five CorsRule elements in the request. If no CorsRule elements are included in the request body, all CORS rules will be deleted, and CORS will be disabled for the File service.",
    ).nullish(),
    "shareDeleteRetentionPolicy": DeleteRetentionPolicy.describe(
      "The file service properties for share soft delete.",
    ).nullish(),
    "protocolSettings": ProtocolSettings.describe(
      "Protocol settings for file service",
    ).nullish(),
  }).describe("The properties of File services in storage account.").nullish(),
  "sku": Sku.describe("Sku name and tier.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": z.object({
    "cors": CorsRulesCreate.nullish(),
    "shareDeleteRetentionPolicy": DeleteRetentionPolicyCreate.nullish(),
    "protocolSettings": ProtocolSettingsCreate.nullish(),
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
    "Name of the storage-account-file-service (path parameter FileServicesName).",
  ).optional(),
  "properties": z.object({
    "cors": CorsRulesInput.describe(
      "Specifies CORS rules for the File service. You can include up to five CorsRule elements in the request. If no CorsRule elements are included in the request body, all CORS rules will be deleted, and CORS will be disabled for the File service.",
    ).nullish(),
    "shareDeleteRetentionPolicy": DeleteRetentionPolicyInput.describe(
      "The file service properties for share soft delete.",
    ).nullish(),
    "protocolSettings": ProtocolSettingsInput.describe(
      "Protocol settings for file service",
    ).nullish(),
  }).describe("The properties of File services in storage account.").nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/fileServices. Registered at `@swamp/azure/storage/storage-account-file-service`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-file-service",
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
        "Microsoft.Storage/storageAccounts/fileServices as last read from Azure",
      schema: FileServiceProperties,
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
        "Create the storage-account-file-service, or converge it to the definition (PUT is idempotent).",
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
        "Gets the properties of file services in storage accounts, including CORS (Cross-Origin Resource Sharing) rules.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-file-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
