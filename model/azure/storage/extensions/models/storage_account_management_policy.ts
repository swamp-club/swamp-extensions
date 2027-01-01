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

// Auto-generated extension model for @swamp/azure/storage/storage-account-management-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/managementPolicies.
 *
 * The Get Storage Account ManagementPolicies operation response.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/managementPolicies/{managementPolicyName}",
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
      "2018-11-01",
      "2018-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/managementPolicies/{managementPolicyName}",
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
      "2018-11-01",
      "2018-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/managementPolicies/{managementPolicyName}",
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
      "2019-04-01",
      "2018-11-01",
      "2018-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts/managementPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/managementPolicies/{managementPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "managementPolicyName": "managementPolicyName",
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
      "2019-04-01",
      "2018-11-01",
      "2018-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].enabled",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].name",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].type",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToCool",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToCool.daysAfterModificationGreaterThan",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToCool.daysAfterLastAccessTimeGreaterThan",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToCool.daysAfterLastTierChangeGreaterThan",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToCool.daysAfterCreationGreaterThan",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToArchive",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToArchive.daysAfterModificationGreaterThan",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToArchive.daysAfterLastAccessTimeGreaterThan",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToArchive.daysAfterLastTierChangeGreaterThan",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToArchive.daysAfterCreationGreaterThan",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToCold",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToCold.daysAfterModificationGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToCold.daysAfterLastAccessTimeGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToCold.daysAfterLastTierChangeGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToCold.daysAfterCreationGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToHot",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToHot.daysAfterModificationGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToHot.daysAfterLastAccessTimeGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToHot.daysAfterLastTierChangeGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.tierToHot.daysAfterCreationGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.delete",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.delete.daysAfterModificationGreaterThan",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.delete.daysAfterLastAccessTimeGreaterThan",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.delete.daysAfterLastTierChangeGreaterThan",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.delete.daysAfterCreationGreaterThan",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.baseBlob.enableAutoTierToHotFromCool",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.tierToCool",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.tierToCool.daysAfterCreationGreaterThan",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.tierToCool.daysAfterLastTierChangeGreaterThan",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.tierToArchive",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.tierToArchive.daysAfterCreationGreaterThan",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.tierToArchive.daysAfterLastTierChangeGreaterThan",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.tierToCold",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.tierToCold.daysAfterCreationGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.tierToCold.daysAfterLastTierChangeGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.tierToHot",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.tierToHot.daysAfterCreationGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.tierToHot.daysAfterLastTierChangeGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.delete",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.delete.daysAfterCreationGreaterThan",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.snapshot.delete.daysAfterLastTierChangeGreaterThan",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.tierToCool",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.tierToCool.daysAfterCreationGreaterThan",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.tierToCool.daysAfterLastTierChangeGreaterThan",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.tierToArchive",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.tierToArchive.daysAfterCreationGreaterThan",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.tierToArchive.daysAfterLastTierChangeGreaterThan",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.tierToCold",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.tierToCold.daysAfterCreationGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.tierToCold.daysAfterLastTierChangeGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.tierToHot",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.tierToHot.daysAfterCreationGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.tierToHot.daysAfterLastTierChangeGreaterThan",
        "2022-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.delete",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.delete.daysAfterCreationGreaterThan",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.actions.version.delete.daysAfterLastTierChangeGreaterThan",
        "2021-09-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.filters",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.filters.prefixMatch",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.filters.blobTypes",
        "2019-04-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.filters.blobIndexMatch",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.filters.blobIndexMatch[].name",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.filters.blobIndexMatch[].op",
        "2019-06-01",
        null,
      ],
      [
        "properties.policy.rules[].definition.filters.blobIndexMatch[].value",
        "2019-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DateAfterModificationInput = z.object({
  "daysAfterModificationGreaterThan": z.number().describe(
    "Value indicating the age in days after last modification",
  ).nullish(),
  "daysAfterLastAccessTimeGreaterThan": z.number().describe(
    "Value indicating the age in days after last blob access. This property can only be used in conjunction with last access time tracking policy",
  ).nullish(),
  "daysAfterLastTierChangeGreaterThan": z.number().describe(
    "Value indicating the age in days after last blob tier change time. This property is only applicable for tierToArchive actions and requires daysAfterModificationGreaterThan to be set for baseBlobs based actions. The blob will be archived if both the conditions are satisfied.",
  ).nullish(),
  "daysAfterCreationGreaterThan": z.number().describe(
    "Value indicating the age in days after blob creation.",
  ).nullish(),
});

const ManagementPolicyBaseBlobInput = z.object({
  "tierToCool": DateAfterModificationInput.describe(
    "The function to tier blobs to cool storage.",
  ).nullish(),
  "tierToArchive": DateAfterModificationInput.describe(
    "The function to tier blobs to archive storage.",
  ).nullish(),
  "tierToCold": DateAfterModificationInput.describe(
    "The function to tier blobs to cold storage.",
  ).nullish(),
  "tierToHot": DateAfterModificationInput.describe(
    "The function to tier blobs to hot storage. This action can only be used with Premium Block Blob Storage Accounts",
  ).nullish(),
  "delete": DateAfterModificationInput.describe(
    "The function to delete the blob",
  ).nullish(),
  "enableAutoTierToHotFromCool": z.boolean().describe(
    "This property enables auto tiering of a blob from cool to hot on a blob access. This property requires tierToCool.daysAfterLastAccessTimeGreaterThan.",
  ).nullish(),
});

const DateAfterCreationInput = z.object({
  "daysAfterCreationGreaterThan": z.number().describe(
    "Value indicating the age in days after creation",
  ),
  "daysAfterLastTierChangeGreaterThan": z.number().describe(
    "Value indicating the age in days after last blob tier change time. This property is only applicable for tierToArchive actions and requires daysAfterCreationGreaterThan to be set for snapshots and blob version based actions. The blob will be archived if both the conditions are satisfied.",
  ).nullish(),
});

const ManagementPolicySnapShotInput = z.object({
  "tierToCool": DateAfterCreationInput.describe(
    "The function to tier blob snapshot to cool storage.",
  ).nullish(),
  "tierToArchive": DateAfterCreationInput.describe(
    "The function to tier blob snapshot to archive storage.",
  ).nullish(),
  "tierToCold": DateAfterCreationInput.describe(
    "The function to tier blobs to cold storage.",
  ).nullish(),
  "tierToHot": DateAfterCreationInput.describe(
    "The function to tier blobs to hot storage. This action can only be used with Premium Block Blob Storage Accounts",
  ).nullish(),
  "delete": DateAfterCreationInput.describe(
    "The function to delete the blob snapshot",
  ).nullish(),
});

const ManagementPolicyVersionInput = z.object({
  "tierToCool": DateAfterCreationInput.describe(
    "The function to tier blob version to cool storage.",
  ).nullish(),
  "tierToArchive": DateAfterCreationInput.describe(
    "The function to tier blob version to archive storage.",
  ).nullish(),
  "tierToCold": DateAfterCreationInput.describe(
    "The function to tier blobs to cold storage.",
  ).nullish(),
  "tierToHot": DateAfterCreationInput.describe(
    "The function to tier blobs to hot storage. This action can only be used with Premium Block Blob Storage Accounts",
  ).nullish(),
  "delete": DateAfterCreationInput.describe(
    "The function to delete the blob version",
  ).nullish(),
});

const ManagementPolicyActionInput = z.object({
  "baseBlob": ManagementPolicyBaseBlobInput.describe(
    "The management policy action for base blob",
  ).nullish(),
  "snapshot": ManagementPolicySnapShotInput.describe(
    "The management policy action for snapshot",
  ).nullish(),
  "version": ManagementPolicyVersionInput.describe(
    "The management policy action for version",
  ).nullish(),
});

const TagFilterInput = z.object({
  "name": z.string().describe(
    "This is the filter tag name, it can have 1 - 128 characters",
  ),
  "op": z.string().describe(
    "This is the comparison operator which is used for object comparison and filtering. Only == (equality operator) is currently supported",
  ),
  "value": z.string().describe(
    "This is the filter tag value field used for tag based filtering, it can have 0 - 256 characters",
  ),
});

const ManagementPolicyFilterInput = z.object({
  "prefixMatch": z.array(z.string()).describe(
    "An array of strings for prefixes to be match.",
  ).nullish(),
  "blobTypes": z.array(z.string()).describe(
    "An array of predefined enum values. Currently blockBlob supports all tiering and delete actions. Only delete actions are supported for appendBlob.",
  ),
  "blobIndexMatch": z.array(TagFilterInput).describe(
    "An array of blob index tag based filters, there can be at most 10 tag filters",
  ).nullish(),
});

const ManagementPolicyDefinitionInput = z.object({
  "actions": ManagementPolicyActionInput.describe(
    "An object that defines the action set.",
  ),
  "filters": ManagementPolicyFilterInput.describe(
    "An object that defines the filter set.",
  ).nullish(),
});

const ManagementPolicyRuleInput = z.object({
  "enabled": z.boolean().describe("Rule is enabled if set to true.").nullish(),
  "name": z.string().describe(
    "A rule name can contain any combination of alpha numeric characters. Rule name is case-sensitive. It must be unique within a policy.",
  ),
  "type": z.string().describe(
    "The valid value is Lifecycle Known values: Lifecycle.",
  ),
  "definition": ManagementPolicyDefinitionInput.describe(
    "An object that defines the Lifecycle rule.",
  ),
});

const ManagementPolicySchemaInput = z.object({
  "rules": z.array(ManagementPolicyRuleInput).describe(
    "The Storage Account ManagementPolicies Rules. See more details in: https://learn.microsoft.com/azure/storage/blobs/lifecycle-management-overview.",
  ),
});

const ManagementPolicyPropertiesInput = z.object({
  "policy": ManagementPolicySchemaInput.describe(
    "The Storage Account ManagementPolicy, in JSON format. See more details in: https://learn.microsoft.com/azure/storage/blobs/lifecycle-management-overview.",
  ),
});

const DateAfterModificationCreate: z.ZodType = z.object({
  "daysAfterModificationGreaterThan": z.number().nullish(),
  "daysAfterLastAccessTimeGreaterThan": z.number().nullish(),
  "daysAfterLastTierChangeGreaterThan": z.number().nullish(),
  "daysAfterCreationGreaterThan": z.number().nullish(),
});

const ManagementPolicyBaseBlobCreate: z.ZodType = z.object({
  "tierToCool": DateAfterModificationCreate.nullish(),
  "tierToArchive": DateAfterModificationCreate.nullish(),
  "tierToCold": DateAfterModificationCreate.nullish(),
  "tierToHot": DateAfterModificationCreate.nullish(),
  "delete": DateAfterModificationCreate.nullish(),
  "enableAutoTierToHotFromCool": z.boolean().nullish(),
});

const DateAfterCreationCreate: z.ZodType = z.object({
  "daysAfterCreationGreaterThan": z.number().nullish(),
  "daysAfterLastTierChangeGreaterThan": z.number().nullish(),
});

const ManagementPolicySnapShotCreate: z.ZodType = z.object({
  "tierToCool": DateAfterCreationCreate.nullish(),
  "tierToArchive": DateAfterCreationCreate.nullish(),
  "tierToCold": DateAfterCreationCreate.nullish(),
  "tierToHot": DateAfterCreationCreate.nullish(),
  "delete": DateAfterCreationCreate.nullish(),
});

const ManagementPolicyVersionCreate: z.ZodType = z.object({
  "tierToCool": DateAfterCreationCreate.nullish(),
  "tierToArchive": DateAfterCreationCreate.nullish(),
  "tierToCold": DateAfterCreationCreate.nullish(),
  "tierToHot": DateAfterCreationCreate.nullish(),
  "delete": DateAfterCreationCreate.nullish(),
});

const ManagementPolicyActionCreate: z.ZodType = z.object({
  "baseBlob": ManagementPolicyBaseBlobCreate.nullish(),
  "snapshot": ManagementPolicySnapShotCreate.nullish(),
  "version": ManagementPolicyVersionCreate.nullish(),
});

const TagFilterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "op": z.string().nullish(),
  "value": z.string().nullish(),
});

const ManagementPolicyFilterCreate: z.ZodType = z.object({
  "prefixMatch": z.array(z.string()).nullish(),
  "blobTypes": z.array(z.string()).nullish(),
  "blobIndexMatch": z.array(TagFilterCreate).nullish(),
});

const ManagementPolicyDefinitionCreate: z.ZodType = z.object({
  "actions": ManagementPolicyActionCreate.nullish(),
  "filters": ManagementPolicyFilterCreate.nullish(),
});

const ManagementPolicyRuleCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "definition": ManagementPolicyDefinitionCreate.nullish(),
});

const ManagementPolicySchemaCreate: z.ZodType = z.object({
  "rules": z.array(ManagementPolicyRuleCreate).nullish(),
});

const ManagementPolicyPropertiesCreate: z.ZodType = z.object({
  "policy": ManagementPolicySchemaCreate.nullish(),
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

const DateAfterModification = z.looseObject({
  "daysAfterModificationGreaterThan": z.number().describe(
    "Value indicating the age in days after last modification",
  ).nullish(),
  "daysAfterLastAccessTimeGreaterThan": z.number().describe(
    "Value indicating the age in days after last blob access. This property can only be used in conjunction with last access time tracking policy",
  ).nullish(),
  "daysAfterLastTierChangeGreaterThan": z.number().describe(
    "Value indicating the age in days after last blob tier change time. This property is only applicable for tierToArchive actions and requires daysAfterModificationGreaterThan to be set for baseBlobs based actions. The blob will be archived if both the conditions are satisfied.",
  ).nullish(),
  "daysAfterCreationGreaterThan": z.number().describe(
    "Value indicating the age in days after blob creation.",
  ).nullish(),
});

const ManagementPolicyBaseBlob = z.looseObject({
  "tierToCool": DateAfterModification.describe(
    "The function to tier blobs to cool storage.",
  ).nullish(),
  "tierToArchive": DateAfterModification.describe(
    "The function to tier blobs to archive storage.",
  ).nullish(),
  "tierToCold": DateAfterModification.describe(
    "The function to tier blobs to cold storage.",
  ).nullish(),
  "tierToHot": DateAfterModification.describe(
    "The function to tier blobs to hot storage. This action can only be used with Premium Block Blob Storage Accounts",
  ).nullish(),
  "delete": DateAfterModification.describe("The function to delete the blob")
    .nullish(),
  "enableAutoTierToHotFromCool": z.boolean().describe(
    "This property enables auto tiering of a blob from cool to hot on a blob access. This property requires tierToCool.daysAfterLastAccessTimeGreaterThan.",
  ).nullish(),
});

const DateAfterCreation = z.looseObject({
  "daysAfterCreationGreaterThan": z.number().describe(
    "Value indicating the age in days after creation",
  ).nullish(),
  "daysAfterLastTierChangeGreaterThan": z.number().describe(
    "Value indicating the age in days after last blob tier change time. This property is only applicable for tierToArchive actions and requires daysAfterCreationGreaterThan to be set for snapshots and blob version based actions. The blob will be archived if both the conditions are satisfied.",
  ).nullish(),
});

const ManagementPolicySnapShot = z.looseObject({
  "tierToCool": DateAfterCreation.describe(
    "The function to tier blob snapshot to cool storage.",
  ).nullish(),
  "tierToArchive": DateAfterCreation.describe(
    "The function to tier blob snapshot to archive storage.",
  ).nullish(),
  "tierToCold": DateAfterCreation.describe(
    "The function to tier blobs to cold storage.",
  ).nullish(),
  "tierToHot": DateAfterCreation.describe(
    "The function to tier blobs to hot storage. This action can only be used with Premium Block Blob Storage Accounts",
  ).nullish(),
  "delete": DateAfterCreation.describe(
    "The function to delete the blob snapshot",
  ).nullish(),
});

const ManagementPolicyVersion = z.looseObject({
  "tierToCool": DateAfterCreation.describe(
    "The function to tier blob version to cool storage.",
  ).nullish(),
  "tierToArchive": DateAfterCreation.describe(
    "The function to tier blob version to archive storage.",
  ).nullish(),
  "tierToCold": DateAfterCreation.describe(
    "The function to tier blobs to cold storage.",
  ).nullish(),
  "tierToHot": DateAfterCreation.describe(
    "The function to tier blobs to hot storage. This action can only be used with Premium Block Blob Storage Accounts",
  ).nullish(),
  "delete": DateAfterCreation.describe(
    "The function to delete the blob version",
  ).nullish(),
});

const ManagementPolicyAction = z.looseObject({
  "baseBlob": ManagementPolicyBaseBlob.describe(
    "The management policy action for base blob",
  ).nullish(),
  "snapshot": ManagementPolicySnapShot.describe(
    "The management policy action for snapshot",
  ).nullish(),
  "version": ManagementPolicyVersion.describe(
    "The management policy action for version",
  ).nullish(),
});

const TagFilter = z.looseObject({
  "name": z.string().describe(
    "This is the filter tag name, it can have 1 - 128 characters",
  ).nullish(),
  "op": z.string().describe(
    "This is the comparison operator which is used for object comparison and filtering. Only == (equality operator) is currently supported",
  ).nullish(),
  "value": z.string().describe(
    "This is the filter tag value field used for tag based filtering, it can have 0 - 256 characters",
  ).nullish(),
});

const ManagementPolicyFilter = z.looseObject({
  "prefixMatch": z.array(z.string()).describe(
    "An array of strings for prefixes to be match.",
  ).nullish(),
  "blobTypes": z.array(z.string()).describe(
    "An array of predefined enum values. Currently blockBlob supports all tiering and delete actions. Only delete actions are supported for appendBlob.",
  ).nullish(),
  "blobIndexMatch": z.array(TagFilter).describe(
    "An array of blob index tag based filters, there can be at most 10 tag filters",
  ).nullish(),
});

const ManagementPolicyDefinition = z.looseObject({
  "actions": ManagementPolicyAction.describe(
    "An object that defines the action set.",
  ).nullish(),
  "filters": ManagementPolicyFilter.describe(
    "An object that defines the filter set.",
  ).nullish(),
});

const ManagementPolicyRule = z.looseObject({
  "enabled": z.boolean().describe("Rule is enabled if set to true.").nullish(),
  "name": z.string().describe(
    "A rule name can contain any combination of alpha numeric characters. Rule name is case-sensitive. It must be unique within a policy.",
  ).nullish(),
  "type": z.string().describe("The valid value is Lifecycle").nullish(),
  "definition": ManagementPolicyDefinition.describe(
    "An object that defines the Lifecycle rule.",
  ).nullish(),
});

const ManagementPolicySchema = z.looseObject({
  "rules": z.array(ManagementPolicyRule).describe(
    "The Storage Account ManagementPolicies Rules. See more details in: https://learn.microsoft.com/azure/storage/blobs/lifecycle-management-overview.",
  ).nullish(),
});

const ManagementPolicyProperties = z.looseObject({
  "lastModifiedTime": z.string().describe(
    "Returns the date and time the ManagementPolicies was last modified.",
  ).nullish(),
  "policy": ManagementPolicySchema.describe(
    "The Storage Account ManagementPolicy, in JSON format. See more details in: https://learn.microsoft.com/azure/storage/blobs/lifecycle-management-overview.",
  ).nullish(),
});

const ManagementPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Storage Account Management Policy. It should always be 'default'",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagementPolicyProperties.describe(
    "Returns the Storage Account Data Policies Rules.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ManagementPolicyPropertiesCreate.nullish(),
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
  "managementPolicyName": z.string().describe(
    "Path parameter managementPolicyName.",
  ).optional(),
  "properties": ManagementPolicyPropertiesInput.describe(
    "Returns the Storage Account Data Policies Rules.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/managementPolicies. Registered at `@swamp/azure/storage/storage-account-management-policy`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-management-policy",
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
        "Microsoft.Storage/storageAccounts/managementPolicies as last read from Azure",
      schema: ManagementPolicy,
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
        "Create the storage-account-management-policy, or converge it to the definition (PUT is idempotent).",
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
        "Gets the managementpolicy associated with the specified storage account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-management-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the managementpolicy associated with the specified storage account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
