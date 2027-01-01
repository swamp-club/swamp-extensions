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

// Auto-generated extension model for @swamp/azure/storage/storage-account-inventory-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/inventoryPolicies.
 *
 * The storage account blob inventory policy.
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
  deleteResource,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/inventoryPolicies/{blobInventoryPolicyName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/inventoryPolicies/{blobInventoryPolicyName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/inventoryPolicies/{blobInventoryPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/inventoryPolicies",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts/inventoryPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/inventoryPolicies/{blobInventoryPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "blobInventoryPolicyName": "blobInventoryPolicyName",
    },
    "knownApiVersions": [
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.policy.rules[].destination",
        "2021-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.filters.excludePrefix",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.filters.includeDeleted",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.filters.creationTime",
        "2023-01-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.filters.creationTime.lastNDays",
        "2023-01-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.format",
        "2021-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.schedule",
        "2021-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.objectType",
        "2021-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.schemaFields",
        "2021-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BlobInventoryCreationTimeInput = z.object({
  "lastNDays": z.number().int().describe(
    "When set the policy filters the objects that are created in the last N days. Where N is an integer value between 1 to 36500.",
  ).nullish(),
});

const BlobInventoryPolicyFilterInput = z.object({
  "prefixMatch": z.array(z.string()).describe(
    "An array of strings with maximum 10 blob prefixes to be included in the inventory.",
  ).nullish(),
  "excludePrefix": z.array(z.string()).describe(
    "An array of strings with maximum 10 blob prefixes to be excluded from the inventory.",
  ).nullish(),
  "blobTypes": z.array(z.string()).describe(
    "An array of predefined enum values. Valid values include blockBlob, appendBlob, pageBlob. Hns accounts does not support pageBlobs. This field is required when definition.objectType property is set to 'Blob'.",
  ).nullish(),
  "includeBlobVersions": z.boolean().describe(
    "Includes blob versions in blob inventory when value is set to true. The definition.schemaFields values 'VersionId and IsCurrentVersion' are required if this property is set to true, else they must be excluded.",
  ).nullish(),
  "includeSnapshots": z.boolean().describe(
    "Includes blob snapshots in blob inventory when value is set to true. The definition.schemaFields value 'Snapshot' is required if this property is set to true, else it must be excluded.",
  ).nullish(),
  "includeDeleted": z.boolean().describe(
    "For 'Container' definition.objectType the definition.schemaFields must include 'Deleted, Version, DeletedTime and RemainingRetentionDays'. For 'Blob' definition.objectType and HNS enabled storage accounts the definition.schemaFields must include 'DeletionId, Deleted, DeletedTime and RemainingRetentionDays' and for Hns disabled accounts the definition.schemaFields must include 'Deleted and RemainingRetentionDays', else it must be excluded.",
  ).nullish(),
  "creationTime": BlobInventoryCreationTimeInput.describe(
    "This property is used to filter objects based on the object creation time",
  ).nullish(),
});

const BlobInventoryPolicyDefinitionInput = z.object({
  "filters": BlobInventoryPolicyFilterInput.describe(
    "An object that defines the filter set.",
  ).nullish(),
  "format": z.string().describe(
    "This is a required field, it specifies the format for the inventory files. Known values: Csv, Parquet.",
  ),
  "schedule": z.string().describe(
    "This is a required field. This field is used to schedule an inventory formation. Known values: Daily, Weekly.",
  ),
  "objectType": z.string().describe(
    "This is a required field. This field specifies the scope of the inventory created either at the blob or container level. Known values: Blob, Container.",
  ),
  "schemaFields": z.array(z.string()).describe(
    "This is a required field. This field specifies the fields and properties of the object to be included in the inventory. The Schema field value 'Name' is always required. The valid values for this field for the 'Blob' definition.objectType include 'Name, Creation-Time, Last-Modified, Content-Length, Content-MD5, BlobType, AccessTier, AccessTierChangeTime, AccessTierInferred, Tags, Expiry-Time, hdi_isfolder, Owner, Group, Permissions, Acl, Snapshot, VersionId, IsCurrentVersion, Metadata, LastAccessTime, Tags, Etag, ContentType, ContentEncoding, ContentLanguage, ContentCRC64, CacheControl, ContentDisposition, LeaseStatus, LeaseState, LeaseDuration, ServerEncrypted, Deleted, DeletionId, DeletedTime, RemainingRetentionDays, ImmutabilityPolicyUntilDate, ImmutabilityPolicyMode, LegalHold, CopyId, CopyStatus, CopySource, CopyProgress, CopyCompletionTime, CopyStatusDescription, CustomerProvidedKeySha256, RehydratePriority, ArchiveStatus, XmsBlobSequenceNumber, EncryptionScope, IncrementalCopy, TagCount'. For Blob object type schema field value 'DeletedTime' is applicable only for Hns enabled accounts. The valid values for 'Container' definition.objectType include 'Name, Last-Modified, Metadata, LeaseStatus, LeaseState, LeaseDuration, PublicAccess, HasImmutabilityPolicy, HasLegalHold, Etag, DefaultEncryptionScope, DenyEncryptionScopeOverride, ImmutableStorageWithVersioningEnabled, Deleted, Version, DeletedTime, RemainingRetentionDays'. Schema field values 'Expiry-Time, hdi_isfolder, Owner, Group, Permissions, Acl, DeletionId' are valid only for Hns enabled accounts.Schema field values 'Tags, TagCount' are only valid for Non-Hns accounts.",
  ),
});

const BlobInventoryPolicyRuleInput = z.object({
  "enabled": z.boolean().describe("Rule is enabled when set to true."),
  "name": z.string().describe(
    "A rule name can contain any combination of alpha numeric characters. Rule name is case-sensitive. It must be unique within a policy.",
  ),
  "destination": z.string().describe(
    "Container name where blob inventory files are stored. Must be pre-created.",
  ),
  "definition": BlobInventoryPolicyDefinitionInput.describe(
    "An object that defines the blob inventory policy rule.",
  ),
});

const BlobInventoryPolicySchemaInput = z.object({
  "enabled": z.boolean().describe("Policy is enabled if set to true."),
  "type": z.string().describe(
    "The valid value is Inventory Known values: Inventory.",
  ),
  "rules": z.array(BlobInventoryPolicyRuleInput).describe(
    "The storage account blob inventory policy rules. The rule is applied when it is enabled.",
  ),
});

const BlobInventoryPolicyPropertiesInput = z.object({
  "policy": BlobInventoryPolicySchemaInput.describe(
    "The storage account blob inventory policy object. It is composed of policy rules.",
  ),
});

const BlobInventoryCreationTimeCreate: z.ZodType = z.object({
  "lastNDays": z.number().int().nullish(),
});

const BlobInventoryPolicyFilterCreate: z.ZodType = z.object({
  "prefixMatch": z.array(z.string()).nullish(),
  "excludePrefix": z.array(z.string()).nullish(),
  "blobTypes": z.array(z.string()).nullish(),
  "includeBlobVersions": z.boolean().nullish(),
  "includeSnapshots": z.boolean().nullish(),
  "includeDeleted": z.boolean().nullish(),
  "creationTime": BlobInventoryCreationTimeCreate.nullish(),
});

const BlobInventoryPolicyDefinitionCreate: z.ZodType = z.object({
  "filters": BlobInventoryPolicyFilterCreate.nullish(),
  "format": z.string().nullish(),
  "schedule": z.string().nullish(),
  "objectType": z.string().nullish(),
  "schemaFields": z.array(z.string()).nullish(),
});

const BlobInventoryPolicyRuleCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "name": z.string().nullish(),
  "destination": z.string().nullish(),
  "definition": BlobInventoryPolicyDefinitionCreate.nullish(),
});

const BlobInventoryPolicySchemaCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "type": z.string().nullish(),
  "rules": z.array(BlobInventoryPolicyRuleCreate).nullish(),
});

const BlobInventoryPolicyPropertiesCreate: z.ZodType = z.object({
  "policy": BlobInventoryPolicySchemaCreate.nullish(),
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

const BlobInventoryCreationTime = z.looseObject({
  "lastNDays": z.number().int().describe(
    "When set the policy filters the objects that are created in the last N days. Where N is an integer value between 1 to 36500.",
  ).nullish(),
});

const BlobInventoryPolicyFilter = z.looseObject({
  "prefixMatch": z.array(z.string()).describe(
    "An array of strings with maximum 10 blob prefixes to be included in the inventory.",
  ).nullish(),
  "excludePrefix": z.array(z.string()).describe(
    "An array of strings with maximum 10 blob prefixes to be excluded from the inventory.",
  ).nullish(),
  "blobTypes": z.array(z.string()).describe(
    "An array of predefined enum values. Valid values include blockBlob, appendBlob, pageBlob. Hns accounts does not support pageBlobs. This field is required when definition.objectType property is set to 'Blob'.",
  ).nullish(),
  "includeBlobVersions": z.boolean().describe(
    "Includes blob versions in blob inventory when value is set to true. The definition.schemaFields values 'VersionId and IsCurrentVersion' are required if this property is set to true, else they must be excluded.",
  ).nullish(),
  "includeSnapshots": z.boolean().describe(
    "Includes blob snapshots in blob inventory when value is set to true. The definition.schemaFields value 'Snapshot' is required if this property is set to true, else it must be excluded.",
  ).nullish(),
  "includeDeleted": z.boolean().describe(
    "For 'Container' definition.objectType the definition.schemaFields must include 'Deleted, Version, DeletedTime and RemainingRetentionDays'. For 'Blob' definition.objectType and HNS enabled storage accounts the definition.schemaFields must include 'DeletionId, Deleted, DeletedTime and RemainingRetentionDays' and for Hns disabled accounts the definition.schemaFields must include 'Deleted and RemainingRetentionDays', else it must be excluded.",
  ).nullish(),
  "creationTime": BlobInventoryCreationTime.describe(
    "This property is used to filter objects based on the object creation time",
  ).nullish(),
});

const BlobInventoryPolicyDefinition = z.looseObject({
  "filters": BlobInventoryPolicyFilter.describe(
    "An object that defines the filter set.",
  ).nullish(),
  "format": z.string().describe(
    "This is a required field, it specifies the format for the inventory files.",
  ).nullish(),
  "schedule": z.string().describe(
    "This is a required field. This field is used to schedule an inventory formation.",
  ).nullish(),
  "objectType": z.string().describe(
    "This is a required field. This field specifies the scope of the inventory created either at the blob or container level.",
  ).nullish(),
  "schemaFields": z.array(z.string()).describe(
    "This is a required field. This field specifies the fields and properties of the object to be included in the inventory. The Schema field value 'Name' is always required. The valid values for this field for the 'Blob' definition.objectType include 'Name, Creation-Time, Last-Modified, Content-Length, Content-MD5, BlobType, AccessTier, AccessTierChangeTime, AccessTierInferred, Tags, Expiry-Time, hdi_isfolder, Owner, Group, Permissions, Acl, Snapshot, VersionId, IsCurrentVersion, Metadata, LastAccessTime, Tags, Etag, ContentType, ContentEncoding, ContentLanguage, ContentCRC64, CacheControl, ContentDisposition, LeaseStatus, LeaseState, LeaseDuration, ServerEncrypted, Deleted, DeletionId, DeletedTime, RemainingRetentionDays, ImmutabilityPolicyUntilDate, ImmutabilityPolicyMode, LegalHold, CopyId, CopyStatus, CopySource, CopyProgress, CopyCompletionTime, CopyStatusDescription, CustomerProvidedKeySha256, RehydratePriority, ArchiveStatus, XmsBlobSequenceNumber, EncryptionScope, IncrementalCopy, TagCount'. For Blob object type schema field value 'DeletedTime' is applicable only for Hns enabled accounts. The valid values for 'Container' definition.objectType include 'Name, Last-Modified, Metadata, LeaseStatus, LeaseState, LeaseDuration, PublicAccess, HasImmutabilityPolicy, HasLegalHold, Etag, DefaultEncryptionScope, DenyEncryptionScopeOverride, ImmutableStorageWithVersioningEnabled, Deleted, Version, DeletedTime, RemainingRetentionDays'. Schema field values 'Expiry-Time, hdi_isfolder, Owner, Group, Permissions, Acl, DeletionId' are valid only for Hns enabled accounts.Schema field values 'Tags, TagCount' are only valid for Non-Hns accounts.",
  ).nullish(),
});

const BlobInventoryPolicyRule = z.looseObject({
  "enabled": z.boolean().describe("Rule is enabled when set to true.")
    .nullish(),
  "name": z.string().describe(
    "A rule name can contain any combination of alpha numeric characters. Rule name is case-sensitive. It must be unique within a policy.",
  ).nullish(),
  "destination": z.string().describe(
    "Container name where blob inventory files are stored. Must be pre-created.",
  ).nullish(),
  "definition": BlobInventoryPolicyDefinition.describe(
    "An object that defines the blob inventory policy rule.",
  ).nullish(),
});

const BlobInventoryPolicySchema = z.looseObject({
  "enabled": z.boolean().describe("Policy is enabled if set to true.")
    .nullish(),
  "destination": z.string().describe(
    "Deprecated Property from API version 2021-04-01 onwards, the required destination container name must be specified at the rule level 'policy.rule.destination'",
  ).nullish(),
  "type": z.string().describe("The valid value is Inventory").nullish(),
  "rules": z.array(BlobInventoryPolicyRule).describe(
    "The storage account blob inventory policy rules. The rule is applied when it is enabled.",
  ).nullish(),
});

const BlobInventoryPolicyProperties = z.looseObject({
  "lastModifiedTime": z.string().describe(
    "Returns the last modified date and time of the blob inventory policy.",
  ).nullish(),
  "policy": BlobInventoryPolicySchema.describe(
    "The storage account blob inventory policy object. It is composed of policy rules.",
  ).nullish(),
});

const BlobInventoryPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the storage account blob inventory policy. It should always be 'default'",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BlobInventoryPolicyProperties.describe(
    "Returns the storage account blob inventory policy rules.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BlobInventoryPolicyPropertiesCreate.nullish(),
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
  "blobInventoryPolicyName": z.string().describe(
    "Path parameter blobInventoryPolicyName.",
  ).optional(),
  "properties": BlobInventoryPolicyPropertiesInput.describe(
    "Returns the storage account blob inventory policy rules.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/inventoryPolicies. Registered at `@swamp/azure/storage/storage-account-inventory-policy`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-inventory-policy",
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
        "Microsoft.Storage/storageAccounts/inventoryPolicies as last read from Azure",
      schema: BlobInventoryPolicy,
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
        "A storage-account-inventory-policy found by list, named from its ARM ID",
      schema: BlobInventoryPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-account-inventory-policy, or converge it to the definition (PUT is idempotent).",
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
        "Gets the blob inventory policy associated with the specified storage account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-inventory-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the blob inventory policy associated with the specified storage account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-account-inventory-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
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
