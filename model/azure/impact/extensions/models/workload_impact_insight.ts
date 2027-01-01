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

// Auto-generated extension model for @swamp/azure/impact/workload-impact-insight
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Impact/workloadImpacts/insights.
 *
 * Insight resource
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/workloadImpacts/{workloadImpactName}/insights/{insightName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/workloadImpacts/{workloadImpactName}/insights/{insightName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/workloadImpacts/{workloadImpactName}/insights/{insightName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/workloadImpacts/{workloadImpactName}/insights",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Impact",
    "resourceType": "workloadImpacts/insights",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/workloadImpacts/{workloadImpactName}/insights/{insightName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "workloadImpactName": "workloadImpactName",
      "insightName": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ContentInput = z.object({
  "title": z.string().describe("Title of the insight"),
  "description": z.string().describe("Description of the insight"),
});

const ImpactDetailsInput = z.object({
  "impactedResourceId": z.string().describe(
    "List of impacted Azure resources.",
  ),
  "startTime": z.string().describe(
    "Time at which impact was started according to reported impact.",
  ),
  "endTime": z.string().describe(
    "Time at which impact was ended according to reported impact.",
  ).nullish(),
  "impactId": z.string().describe("Azure Id of the impact."),
});

const InsightPropertiesInput = z.object({
  "category": z.string().describe("category of the insight."),
  "status": z.string().describe(
    "status of the insight. example resolved, repaired, other.",
  ).nullish(),
  "eventId": z.string().describe(
    "Identifier of the event that has been correlated with this insight. This can be used to aggregate insights for the same event.",
  ).nullish(),
  "groupId": z.string().describe(
    "Identifier that can be used to group similar insights.",
  ).nullish(),
  "content": ContentInput.describe(
    "Contains title & description for the insight",
  ),
  "eventTime": z.string().describe(
    "Time of the event, which has been correlated the impact.",
  ).nullish(),
  "insightUniqueId": z.string().describe("unique id of the insight."),
  "impact": ImpactDetailsInput.describe(
    "details of of the impact for which insight has been generated.",
  ),
  "additionalDetails": z.unknown().describe(
    "additional details of the insight.",
  ).nullish(),
});

const ContentCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
});

const ImpactDetailsCreate: z.ZodType = z.object({
  "impactedResourceId": z.string().nullish(),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "impactId": z.string().nullish(),
});

const InsightPropertiesCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "eventId": z.string().nullish(),
  "groupId": z.string().nullish(),
  "content": ContentCreate.nullish(),
  "eventTime": z.string().nullish(),
  "insightUniqueId": z.string().nullish(),
  "impact": ImpactDetailsCreate.nullish(),
  "additionalDetails": z.unknown().nullish(),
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

const Content = z.looseObject({
  "title": z.string().describe("Title of the insight").nullish(),
  "description": z.string().describe("Description of the insight").nullish(),
});

const ImpactDetails = z.looseObject({
  "impactedResourceId": z.string().describe("List of impacted Azure resources.")
    .nullish(),
  "startTime": z.string().describe(
    "Time at which impact was started according to reported impact.",
  ).nullish(),
  "endTime": z.string().describe(
    "Time at which impact was ended according to reported impact.",
  ).nullish(),
  "impactId": z.string().describe("Azure Id of the impact.").nullish(),
});

const InsightProperties = z.looseObject({
  "provisioningState": z.string().describe("Resource provisioning state.")
    .nullish(),
  "category": z.string().describe("category of the insight.").nullish(),
  "status": z.string().describe(
    "status of the insight. example resolved, repaired, other.",
  ).nullish(),
  "eventId": z.string().describe(
    "Identifier of the event that has been correlated with this insight. This can be used to aggregate insights for the same event.",
  ).nullish(),
  "groupId": z.string().describe(
    "Identifier that can be used to group similar insights.",
  ).nullish(),
  "content": Content.describe("Contains title & description for the insight")
    .nullish(),
  "eventTime": z.string().describe(
    "Time of the event, which has been correlated the impact.",
  ).nullish(),
  "insightUniqueId": z.string().describe("unique id of the insight.").nullish(),
  "impact": ImpactDetails.describe(
    "details of of the impact for which insight has been generated.",
  ).nullish(),
  "additionalDetails": z.unknown().describe(
    "additional details of the insight.",
  ).nullish(),
});

const Insight = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the insight").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": InsightProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": InsightPropertiesCreate.nullish(),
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
  "workloadImpactName": z.string().describe(
    "Path parameter workloadImpactName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the workload-impact-insight (path parameter insightName).",
  ).optional(),
  "properties": InsightPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Impact/workloadImpacts/insights. Registered at `@swamp/azure/impact/workload-impact-insight`. */
export const model = {
  type: "@swamp/azure/impact/workload-impact-insight",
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
        "Microsoft.Impact/workloadImpacts/insights as last read from Azure",
      schema: Insight,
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
        "A workload-impact-insight found by list, named from its ARM ID",
      schema: Insight,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workload-impact-insight, or converge it to the definition (PUT is idempotent).",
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
        "Get Insight resources by workloadImpactName and insightName",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workload-impact-insight is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete Insight resource, This is Admin only operation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workload-impact-insight resources; each is stored as an item named from its ARM ID. Operations: listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription"]).default(
          "listBySubscription",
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
  },
};
