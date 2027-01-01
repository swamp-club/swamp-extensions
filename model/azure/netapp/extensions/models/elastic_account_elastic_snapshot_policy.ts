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

// Auto-generated extension model for @swamp/azure/netapp/elastic-account-elastic-snapshot-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/elasticAccounts/elasticSnapshotPolicies.
 *
 * NetApp Elastic Snapshot Policy under an Elastic Account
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticSnapshotPolicies/{snapshotPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticSnapshotPolicies/{snapshotPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticSnapshotPolicies/{snapshotPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticSnapshotPolicies/{snapshotPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "list:listByElasticAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticSnapshotPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "listElasticVolumes": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticSnapshotPolicies/{snapshotPolicyName}/elasticvolumes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "elasticAccounts/elasticSnapshotPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/elasticAccounts/{accountName}/elasticSnapshotPolicies/{snapshotPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "snapshotPolicyName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "tags",
        "2025-06-01",
        null,
      ],
      [
        "location",
        "2025-06-01",
        null,
      ],
      [
        "properties",
        "2025-06-01",
        null,
      ],
      [
        "properties.hourlySchedule",
        "2025-06-01",
        null,
      ],
      [
        "properties.hourlySchedule.snapshotsToKeep",
        "2025-06-01",
        null,
      ],
      [
        "properties.hourlySchedule.minute",
        "2025-06-01",
        null,
      ],
      [
        "properties.dailySchedule",
        "2025-06-01",
        null,
      ],
      [
        "properties.dailySchedule.snapshotsToKeep",
        "2025-06-01",
        null,
      ],
      [
        "properties.dailySchedule.hour",
        "2025-06-01",
        null,
      ],
      [
        "properties.dailySchedule.minute",
        "2025-06-01",
        null,
      ],
      [
        "properties.weeklySchedule",
        "2025-06-01",
        null,
      ],
      [
        "properties.weeklySchedule.snapshotsToKeep",
        "2025-06-01",
        null,
      ],
      [
        "properties.weeklySchedule.days",
        "2025-06-01",
        null,
      ],
      [
        "properties.weeklySchedule.hour",
        "2025-06-01",
        null,
      ],
      [
        "properties.weeklySchedule.minute",
        "2025-06-01",
        null,
      ],
      [
        "properties.monthlySchedule",
        "2025-06-01",
        null,
      ],
      [
        "properties.monthlySchedule.snapshotsToKeep",
        "2025-06-01",
        null,
      ],
      [
        "properties.monthlySchedule.daysOfMonth",
        "2025-06-01",
        null,
      ],
      [
        "properties.monthlySchedule.hour",
        "2025-06-01",
        null,
      ],
      [
        "properties.monthlySchedule.minute",
        "2025-06-01",
        null,
      ],
      [
        "properties.policyStatus",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ElasticSnapshotPolicyHourlyScheduleInput = z.object({
  "snapshotsToKeep": z.number().int().describe("Hourly snapshot count to keep")
    .nullish(),
  "minute": z.number().int().describe(
    "Indicates which minute snapshot should be taken",
  ).nullish(),
});

const ElasticSnapshotPolicyDailyScheduleInput = z.object({
  "snapshotsToKeep": z.number().int().describe("Daily snapshot count to keep")
    .nullish(),
  "hour": z.number().int().describe(
    "Indicates which hour in UTC timezone a snapshot should be taken",
  ).nullish(),
  "minute": z.number().int().describe(
    "Indicates which minute snapshot should be taken",
  ).nullish(),
});

const ElasticSnapshotPolicyWeeklyScheduleInput = z.object({
  "snapshotsToKeep": z.number().int().describe("Weekly snapshot count to keep")
    .nullish(),
  "days": z.array(z.string()).describe(
    "Indicates which weekday(s) snapshot(s) should be taken, accepts a list of week day names in english",
  ).nullish(),
  "hour": z.number().int().describe(
    "Indicates which hour in UTC timezone a snapshot should be taken",
  ).nullish(),
  "minute": z.number().int().describe(
    "Indicates which minute snapshot should be taken",
  ).nullish(),
});

const ElasticSnapshotPolicyMonthlyScheduleInput = z.object({
  "snapshotsToKeep": z.number().int().describe("Monthly snapshot count to keep")
    .nullish(),
  "daysOfMonth": z.array(z.number().int()).describe(
    "Indicates which days of the month snapshot (1-31) should be taken, accepts a list of integers",
  ).nullish(),
  "hour": z.number().int().describe(
    "Indicates which hour in UTC timezone a snapshot should be taken",
  ).nullish(),
  "minute": z.number().int().describe(
    "Indicates which minute snapshot should be taken",
  ).nullish(),
});

const ElasticSnapshotPolicyHourlyScheduleCreate: z.ZodType = z.object({
  "snapshotsToKeep": z.number().int().nullish(),
  "minute": z.number().int().nullish(),
});

const ElasticSnapshotPolicyDailyScheduleCreate: z.ZodType = z.object({
  "snapshotsToKeep": z.number().int().nullish(),
  "hour": z.number().int().nullish(),
  "minute": z.number().int().nullish(),
});

const ElasticSnapshotPolicyWeeklyScheduleCreate: z.ZodType = z.object({
  "snapshotsToKeep": z.number().int().nullish(),
  "days": z.array(z.string()).nullish(),
  "hour": z.number().int().nullish(),
  "minute": z.number().int().nullish(),
});

const ElasticSnapshotPolicyMonthlyScheduleCreate: z.ZodType = z.object({
  "snapshotsToKeep": z.number().int().nullish(),
  "daysOfMonth": z.array(z.number().int()).nullish(),
  "hour": z.number().int().nullish(),
  "minute": z.number().int().nullish(),
});

const ElasticSnapshotPolicyPropertiesCreate: z.ZodType = z.object({
  "hourlySchedule": ElasticSnapshotPolicyHourlyScheduleCreate.nullish(),
  "dailySchedule": ElasticSnapshotPolicyDailyScheduleCreate.nullish(),
  "weeklySchedule": ElasticSnapshotPolicyWeeklyScheduleCreate.nullish(),
  "monthlySchedule": ElasticSnapshotPolicyMonthlyScheduleCreate.nullish(),
  "policyStatus": z.string().nullish(),
});

const ElasticSnapshotPolicyHourlyScheduleUpdate: z.ZodType = z.object({
  "snapshotsToKeep": z.number().int().nullish(),
  "minute": z.number().int().nullish(),
});

const ElasticSnapshotPolicyDailyScheduleUpdate: z.ZodType = z.object({
  "snapshotsToKeep": z.number().int().nullish(),
  "hour": z.number().int().nullish(),
  "minute": z.number().int().nullish(),
});

const ElasticSnapshotPolicyWeeklyScheduleUpdate: z.ZodType = z.object({
  "snapshotsToKeep": z.number().int().nullish(),
  "days": z.array(z.string()).nullish(),
  "hour": z.number().int().nullish(),
  "minute": z.number().int().nullish(),
});

const ElasticSnapshotPolicyMonthlyScheduleUpdate: z.ZodType = z.object({
  "snapshotsToKeep": z.number().int().nullish(),
  "daysOfMonth": z.array(z.number().int()).nullish(),
  "hour": z.number().int().nullish(),
  "minute": z.number().int().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "hourlySchedule": ElasticSnapshotPolicyHourlyScheduleUpdate.nullish(),
  "dailySchedule": ElasticSnapshotPolicyDailyScheduleUpdate.nullish(),
  "weeklySchedule": ElasticSnapshotPolicyWeeklyScheduleUpdate.nullish(),
  "monthlySchedule": ElasticSnapshotPolicyMonthlyScheduleUpdate.nullish(),
  "policyStatus": z.string().nullish(),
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

const ElasticSnapshotPolicyHourlySchedule = z.looseObject({
  "snapshotsToKeep": z.number().int().describe("Hourly snapshot count to keep")
    .nullish(),
  "minute": z.number().int().describe(
    "Indicates which minute snapshot should be taken",
  ).nullish(),
});

const ElasticSnapshotPolicyDailySchedule = z.looseObject({
  "snapshotsToKeep": z.number().int().describe("Daily snapshot count to keep")
    .nullish(),
  "hour": z.number().int().describe(
    "Indicates which hour in UTC timezone a snapshot should be taken",
  ).nullish(),
  "minute": z.number().int().describe(
    "Indicates which minute snapshot should be taken",
  ).nullish(),
});

const ElasticSnapshotPolicyWeeklySchedule = z.looseObject({
  "snapshotsToKeep": z.number().int().describe("Weekly snapshot count to keep")
    .nullish(),
  "days": z.array(z.string()).describe(
    "Indicates which weekday(s) snapshot(s) should be taken, accepts a list of week day names in english",
  ).nullish(),
  "hour": z.number().int().describe(
    "Indicates which hour in UTC timezone a snapshot should be taken",
  ).nullish(),
  "minute": z.number().int().describe(
    "Indicates which minute snapshot should be taken",
  ).nullish(),
});

const ElasticSnapshotPolicyMonthlySchedule = z.looseObject({
  "snapshotsToKeep": z.number().int().describe("Monthly snapshot count to keep")
    .nullish(),
  "daysOfMonth": z.array(z.number().int()).describe(
    "Indicates which days of the month snapshot (1-31) should be taken, accepts a list of integers",
  ).nullish(),
  "hour": z.number().int().describe(
    "Indicates which hour in UTC timezone a snapshot should be taken",
  ).nullish(),
  "minute": z.number().int().describe(
    "Indicates which minute snapshot should be taken",
  ).nullish(),
});

const ElasticSnapshotPolicyProperties = z.looseObject({
  "hourlySchedule": ElasticSnapshotPolicyHourlySchedule.describe(
    "Schedule for hourly snapshots",
  ).nullish(),
  "dailySchedule": ElasticSnapshotPolicyDailySchedule.describe(
    "Schedule for daily snapshots",
  ).nullish(),
  "weeklySchedule": ElasticSnapshotPolicyWeeklySchedule.describe(
    "Schedule for weekly snapshots",
  ).nullish(),
  "monthlySchedule": ElasticSnapshotPolicyMonthlySchedule.describe(
    "Schedule for monthly snapshots",
  ).nullish(),
  "policyStatus": z.string().describe(
    "Configures if the snapshot policy is enabled on the volumes connected to the policy.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Patching"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Moving"),
  ]).describe("Azure lifecycle management.").nullish(),
});

const ElasticSnapshotPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ElasticSnapshotPolicy")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ElasticSnapshotPolicyProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ElasticSnapshotPolicyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
    "Name of the elastic-account-elastic-snapshot-policy (path parameter snapshotPolicyName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "hourlySchedule": ElasticSnapshotPolicyHourlyScheduleInput.describe(
      "Schedule for hourly snapshots",
    ).nullish(),
    "dailySchedule": ElasticSnapshotPolicyDailyScheduleInput.describe(
      "Schedule for daily snapshots",
    ).nullish(),
    "weeklySchedule": ElasticSnapshotPolicyWeeklyScheduleInput.describe(
      "Schedule for weekly snapshots",
    ).nullish(),
    "monthlySchedule": ElasticSnapshotPolicyMonthlyScheduleInput.describe(
      "Schedule for monthly snapshots",
    ).nullish(),
    "policyStatus": z.string().describe(
      "Configures if the snapshot policy is enabled on the volumes connected to the policy. Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.NetApp/elasticAccounts/elasticSnapshotPolicies. Registered at `@swamp/azure/netapp/elastic-account-elastic-snapshot-policy`. */
export const model = {
  type: "@swamp/azure/netapp/elastic-account-elastic-snapshot-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, accountName, name, tags, location, properties",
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
        "Microsoft.NetApp/elasticAccounts/elasticSnapshotPolicies as last read from Azure",
      schema: ElasticSnapshotPolicy,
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
        "A elastic-account-elastic-snapshot-policy found by list, named from its ARM ID",
      schema: ElasticSnapshotPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the elastic-account-elastic-snapshot-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ElasticSnapshotPolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the elastic-account-elastic-snapshot-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ElasticSnapshotPolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ElasticSnapshotPolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List elastic-account-elastic-snapshot-policy resources; each is stored as an item named from its ARM ID. Operations: listByElasticAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByElasticAccount"]).default(
          "listByElasticAccount",
        )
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
    "listElasticVolumes": {
      description:
        "Get elastic volumes associated with Elastic Snapshot Policy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listElasticVolumes"],
          "listElasticVolumes",
          args,
          false,
        ),
    },
  },
};
