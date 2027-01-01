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

// Auto-generated extension model for @swamp/azure/storage/storage-account-object-replication-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/objectReplicationPolicies.
 *
 * The replication policy between two storage accounts. Multiple rules can be defined in one policy.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/objectReplicationPolicies/{objectReplicationPolicyId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/objectReplicationPolicies/{objectReplicationPolicyId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/objectReplicationPolicies/{objectReplicationPolicyId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/objectReplicationPolicies",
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
    "resourceType": "storageAccounts/objectReplicationPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/objectReplicationPolicies/{objectReplicationPolicyId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "objectReplicationPolicyId": "name",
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
        "properties.metrics",
        "2024-01-01",
        null,
      ],
      [
        "properties.metrics.enabled",
        "2024-01-01",
        null,
      ],
      [
        "properties.priorityReplication",
        "2025-06-01",
        null,
      ],
      [
        "properties.priorityReplication.enabled",
        "2025-06-01",
        null,
      ],
      [
        "properties.tagsReplication",
        "2025-08-01",
        null,
      ],
      [
        "properties.tagsReplication.enabled",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ObjectReplicationPolicyFilterInput = z.object({
  "prefixMatch": z.array(z.string()).describe(
    "Optional. Filters the results to replicate only blobs whose names begin with the specified prefix.",
  ).nullish(),
  "minCreationTime": z.string().describe(
    "Blobs created after the time will be replicated to the destination. It must be in datetime format 'yyyy-MM-ddTHH:mm:ssZ'. Example: 2020-02-19T16:05:00Z",
  ).nullish(),
});

const ObjectReplicationPolicyRuleInput = z.object({
  "ruleId": z.string().describe(
    "Rule Id is auto-generated for each new rule on destination account. It is required for put policy on source account.",
  ).nullish(),
  "sourceContainer": z.string().describe("Required. Source container name."),
  "destinationContainer": z.string().describe(
    "Required. Destination container name.",
  ),
  "filters": ObjectReplicationPolicyFilterInput.describe(
    "Optional. An object that defines the filter set.",
  ).nullish(),
});

const ObjectReplicationPolicyPropertiesMetricsInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether object replication metrics feature is enabled for the policy.",
  ).nullish(),
});

const ObjectReplicationPolicyPropertiesPriorityReplicationInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether object replication priority replication feature is enabled for the policy.",
  ).nullish(),
});

const ObjectReplicationPolicyPropertiesTagsReplicationInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether object replication tags replication feature is enabled for the policy.",
  ).nullish(),
});

const ObjectReplicationPolicyPropertiesInput = z.object({
  "sourceAccount": z.string().describe(
    "Required. Source account name. It should be full resource id if allowCrossTenantReplication set to false.",
  ),
  "destinationAccount": z.string().describe(
    "Required. Destination account name. It should be full resource id if allowCrossTenantReplication set to false.",
  ),
  "rules": z.array(ObjectReplicationPolicyRuleInput).describe(
    "The storage account object replication rules.",
  ).nullish(),
  "metrics": ObjectReplicationPolicyPropertiesMetricsInput.describe(
    "Optional. The object replication policy metrics feature options.",
  ).nullish(),
  "priorityReplication":
    ObjectReplicationPolicyPropertiesPriorityReplicationInput.describe(
      "Optional. The object replication policy priority replication feature options.",
    ).nullish(),
  "tagsReplication": ObjectReplicationPolicyPropertiesTagsReplicationInput
    .describe(
      "Optional. The object replication policy tags replication feature options.",
    ).nullish(),
});

const ObjectReplicationPolicyFilterCreate: z.ZodType = z.object({
  "prefixMatch": z.array(z.string()).nullish(),
  "minCreationTime": z.string().nullish(),
});

const ObjectReplicationPolicyRuleCreate: z.ZodType = z.object({
  "ruleId": z.string().nullish(),
  "sourceContainer": z.string().nullish(),
  "destinationContainer": z.string().nullish(),
  "filters": ObjectReplicationPolicyFilterCreate.nullish(),
});

const ObjectReplicationPolicyPropertiesMetricsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ObjectReplicationPolicyPropertiesPriorityReplicationCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
  });

const ObjectReplicationPolicyPropertiesTagsReplicationCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
  });

const ObjectReplicationPolicyPropertiesCreate: z.ZodType = z.object({
  "sourceAccount": z.string().nullish(),
  "destinationAccount": z.string().nullish(),
  "rules": z.array(ObjectReplicationPolicyRuleCreate).nullish(),
  "metrics": ObjectReplicationPolicyPropertiesMetricsCreate.nullish(),
  "priorityReplication":
    ObjectReplicationPolicyPropertiesPriorityReplicationCreate.nullish(),
  "tagsReplication": ObjectReplicationPolicyPropertiesTagsReplicationCreate
    .nullish(),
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

const ObjectReplicationPolicyFilter = z.looseObject({
  "prefixMatch": z.array(z.string()).describe(
    "Optional. Filters the results to replicate only blobs whose names begin with the specified prefix.",
  ).nullish(),
  "minCreationTime": z.string().describe(
    "Blobs created after the time will be replicated to the destination. It must be in datetime format 'yyyy-MM-ddTHH:mm:ssZ'. Example: 2020-02-19T16:05:00Z",
  ).nullish(),
});

const ObjectReplicationPolicyRule = z.looseObject({
  "ruleId": z.string().describe(
    "Rule Id is auto-generated for each new rule on destination account. It is required for put policy on source account.",
  ).nullish(),
  "sourceContainer": z.string().describe("Required. Source container name.")
    .nullish(),
  "destinationContainer": z.string().describe(
    "Required. Destination container name.",
  ).nullish(),
  "filters": ObjectReplicationPolicyFilter.describe(
    "Optional. An object that defines the filter set.",
  ).nullish(),
});

const ObjectReplicationPolicyPropertiesMetrics = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether object replication metrics feature is enabled for the policy.",
  ).nullish(),
});

const ObjectReplicationPolicyPropertiesPriorityReplication = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether object replication priority replication feature is enabled for the policy.",
  ).nullish(),
});

const ObjectReplicationPolicyPropertiesTagsReplication = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether object replication tags replication feature is enabled for the policy.",
  ).nullish(),
});

const ObjectReplicationPolicyProperties = z.looseObject({
  "policyId": z.string().describe("A unique id for object replication policy.")
    .nullish(),
  "enabledTime": z.string().describe(
    "Indicates when the policy is enabled on the source account.",
  ).nullish(),
  "sourceAccount": z.string().describe(
    "Required. Source account name. It should be full resource id if allowCrossTenantReplication set to false.",
  ).nullish(),
  "destinationAccount": z.string().describe(
    "Required. Destination account name. It should be full resource id if allowCrossTenantReplication set to false.",
  ).nullish(),
  "rules": z.array(ObjectReplicationPolicyRule).describe(
    "The storage account object replication rules.",
  ).nullish(),
  "metrics": ObjectReplicationPolicyPropertiesMetrics.describe(
    "Optional. The object replication policy metrics feature options.",
  ).nullish(),
  "priorityReplication": ObjectReplicationPolicyPropertiesPriorityReplication
    .describe(
      "Optional. The object replication policy priority replication feature options.",
    ).nullish(),
  "tagsReplication": ObjectReplicationPolicyPropertiesTagsReplication.describe(
    "Optional. The object replication policy tags replication feature options.",
  ).nullish(),
});

const ObjectReplicationPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "For the destination account, provide the value 'default'. Configure the policy on the destination account first. For the source account, provide the value of the policy ID that is returned when you download the policy that was defined on the destination account. The policy is downloaded as a JSON file.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ObjectReplicationPolicyProperties.describe(
    "Returns the Storage Account Object Replication Policy.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ObjectReplicationPolicyPropertiesCreate.nullish(),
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
    "Name of the storage-account-object-replication-policy (path parameter objectReplicationPolicyId).",
  ).optional(),
  "properties": ObjectReplicationPolicyPropertiesInput.describe(
    "Returns the Storage Account Object Replication Policy.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/objectReplicationPolicies. Registered at `@swamp/azure/storage/storage-account-object-replication-policy`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-object-replication-policy",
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
        "Microsoft.Storage/storageAccounts/objectReplicationPolicies as last read from Azure",
      schema: ObjectReplicationPolicy,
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
        "A storage-account-object-replication-policy found by list, named from its ARM ID",
      schema: ObjectReplicationPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-account-object-replication-policy, or converge it to the definition (PUT is idempotent).",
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
        "Get the object replication policy of the storage account by policy ID.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-object-replication-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the object replication policy associated with the specified storage account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-account-object-replication-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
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
