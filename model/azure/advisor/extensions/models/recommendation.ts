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

// Auto-generated extension model for @swamp/azure/advisor/recommendation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Advisor/recommendations.
 *
 * Advisor Recommendation.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.Advisor/recommendations/{recommendationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{resourceUri}/providers/Microsoft.Advisor/recommendations/{recommendationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01-preview",
      "2024-11-18-preview",
      "2023-09-01-preview",
    ],
  },
  "list:listByTenant": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.Advisor/recommendations",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Advisor",
    "resourceType": "recommendations",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.Advisor/recommendations/{recommendationId}",
    "pathParams": {
      "resourceUri": "resourceUri",
      "recommendationId": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-08-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2025-05-01-preview",
      "2025-01-01",
      "2024-11-18-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-10-01",
      "2022-09-01",
      "2020-01-01",
      "2017-04-19",
      "2017-03-31",
      "2016-07-12-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const TrackedRecommendationPropertiesInput = z.object({
  "state": z.string().describe(
    "The state of the Recommendation Known values: Approved, Rejected, Pending, InProgress, Postponed, Dismissed, Completed.",
  ).nullish(),
  "postponedTime": z.string().describe(
    "The time the Recommendation was postponed until.",
  ).nullish(),
  "reason": z.string().describe(
    "The reason the state of the Recommendation was changed. Known values: ExcessiveInvestment, TooComplex, AlternativeSolution, Incompatible, Unclear, RiskAccepted.",
  ).nullish(),
  "priority": z.string().describe(
    "The Priority of the Recommendation. Known values: Critical, High, Medium, Low, Informational.",
  ).nullish(),
});

const TrackedRecommendationPropertiesPayloadPropertiesInput = z.object({
  "trackedProperties": TrackedRecommendationPropertiesInput.describe(
    "The tracked properties of a Recommendation",
  ).nullish(),
});

const TrackedRecommendationPropertiesUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "postponedTime": z.string().nullish(),
  "reason": z.string().nullish(),
  "priority": z.string().nullish(),
});

const TrackedRecommendationPropertiesPayloadPropertiesUpdate: z.ZodType = z
  .object({
    "trackedProperties": TrackedRecommendationPropertiesUpdate.nullish(),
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

const ResourceRecommendationSavingsDetails = z.looseObject({
  "potentialSavings": z.number().describe(
    "The potential savings in the provider currency.",
  ).nullish(),
  "potentialSavingsInBillingCurrency": z.number().describe(
    "The potential savings in the billing currency.",
  ).nullish(),
  "wastedTillDate": z.number().describe(
    "The amount wasted to date in the provider currency.",
  ).nullish(),
  "wastedTillDateInBillingCurrency": z.number().describe(
    "The amount wasted to date in the billing currency.",
  ).nullish(),
  "realizedSavings": z.number().describe(
    "The realized savings in the provider currency.",
  ).nullish(),
  "realizedSavingsInBillingCurrency": z.number().describe(
    "The realized savings in the billing currency.",
  ).nullish(),
});

const ResourceRecommendationSavings = z.looseObject({
  "providerCurrency": z.string().describe(
    "The currency used by the recommendation provider.",
  ).nullish(),
  "billingCurrency": z.string().describe("The currency used for billing.")
    .nullish(),
  "isDirectChannel": z.boolean().describe(
    "Indicates whether the recommendation is for a direct billing channel.",
  ).nullish(),
  "resourceDeletedOn": z.string().describe(
    "The time when the recommended resource was deleted.",
  ).nullish(),
  "retail": ResourceRecommendationSavingsDetails.describe(
    "The savings calculated using retail pricing.",
  ).nullish(),
  "contracted": ResourceRecommendationSavingsDetails.describe(
    "The savings calculated using contracted pricing.",
  ).nullish(),
});

const ShortDescription = z.looseObject({
  "problem": z.string().describe(
    "The issue or opportunity identified by the recommendation and proposed solution.",
  ).nullish(),
  "solution": z.string().describe(
    "The issue or opportunity identified by the recommendation and proposed solution.",
  ).nullish(),
});

const ResourceMetadata = z.looseObject({
  "resourceId": z.string().describe(
    "Azure resource Id of the assessed resource",
  ).nullish(),
  "source": z.string().describe("Source from which recommendation is generated")
    .nullish(),
  "action": z.record(z.string(), z.unknown().nullable()).describe(
    "The action to view resource.",
  ).nullish(),
  "singular": z.string().describe(
    "The singular user friendly name of resource type. eg: virtual machine",
  ).nullish(),
  "plural": z.string().describe(
    "The plural user friendly name of resource type. eg: virtual machines",
  ).nullish(),
});

const TrackedRecommendationProperties = z.looseObject({
  "state": z.string().describe("The state of the Recommendation").nullish(),
  "postponedTime": z.string().describe(
    "The time the Recommendation was postponed until.",
  ).nullish(),
  "reason": z.string().describe(
    "The reason the state of the Recommendation was changed.",
  ).nullish(),
  "priority": z.string().describe("The Priority of the Recommendation.")
    .nullish(),
});

const RecommendationPropertiesReview = z.looseObject({
  "id": z.string().describe("The ARM Resource Id of the Review").nullish(),
  "name": z.string().describe("The Name of the Review").nullish(),
});

const RecommendationPropertiesResourceWorkload = z.looseObject({
  "id": z.string().describe("The Id of the Workload").nullish(),
  "name": z.string().describe("The Name of the Workload").nullish(),
});

const RecommendationProperties = z.looseObject({
  "category": z.string().describe("The category of the recommendation.")
    .nullish(),
  "control": z.string().describe("The sub-category of the recommendation.")
    .nullish(),
  "impact": z.string().describe("The business impact of the recommendation.")
    .nullish(),
  "impactedField": z.string().describe(
    "The resource type identified by Advisor.",
  ).nullish(),
  "impactedValue": z.string().describe("The resource identified by Advisor.")
    .nullish(),
  "criticalityScore": z.string().describe(
    "The criticality score assigned to the recommendation.",
  ).nullish(),
  "criticality": z.string().describe(
    "The criticality assigned to the recommendation.",
  ).nullish(),
  "scoreChangedAt": z.string().describe(
    "The time when the recommendation's criticality score last changed.",
  ).nullish(),
  "serviceGroupId": z.string().describe(
    "The service group ID associated with the recommendation.",
  ).nullish(),
  "savings": ResourceRecommendationSavings.describe(
    "The estimated savings associated with the recommendation.",
  ).nullish(),
  "recommendationStatus": z.string().describe("The state of the Recommendation")
    .nullish(),
  "completionType": z.string().describe(
    "The type of recommendation completion, which is either MarkedByUser or SystemVerified",
  ).nullish(),
  "recommendationDismissReason": z.string().describe(
    "The reason the Recommendation was dismissed.",
  ).nullish(),
  "postponedUntilDateTime": z.string().describe(
    "The time the Recommendation was postponed until.",
  ).nullish(),
  "lastRefreshed": z.string().describe(
    "The most recent time Advisor evaluated the recommendation for validity (re-ingested).",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "The most recent time the recommendation state changed (manual or automated).",
  ).nullish(),
  "createdTime": z.string().describe("The created time of the recommendation.")
    .nullish(),
  "metadata": z.record(z.string(), z.unknown().nullable()).describe(
    "The recommendation metadata.",
  ).nullish(),
  "recommendationTypeId": z.string().describe("The recommendation-type GUID.")
    .nullish(),
  "risk": z.string().describe(
    "The potential risk of not implementing the recommendation.",
  ).nullish(),
  "shortDescription": ShortDescription.describe(
    "A summary of the recommendation.",
  ).nullish(),
  "suppressionIds": z.array(z.string()).describe(
    "The list of snoozed and dismissed rules for the recommendation.",
  ).nullish(),
  "suppressionId": z.string().describe(
    "The single snoozed or dismissed rule for the recommendation.",
  ).nullish(),
  "extendedProperties": z.record(z.string(), z.string().nullable()).describe(
    "Extended properties",
  ).nullish(),
  "resourceMetadata": ResourceMetadata.describe(
    "Metadata of resource that was assessed",
  ).nullish(),
  "description": z.string().describe(
    "The detailed description of recommendation.",
  ).nullish(),
  "label": z.string().describe("The label of recommendation.").nullish(),
  "learnMoreLink": z.string().describe(
    "The link to learn more about recommendation and generation logic.",
  ).nullish(),
  "potentialBenefits": z.string().describe(
    "The potential benefit of implementing recommendation.",
  ).nullish(),
  "actions": z.array(z.record(z.string(), z.unknown().nullable())).describe(
    "The list of recommended actions to implement recommendation.",
  ).nullish(),
  "remediation": z.record(z.string(), z.unknown().nullable()).describe(
    "The automated way to apply recommendation.",
  ).nullish(),
  "exposedMetadataProperties": z.record(z.string(), z.unknown().nullable())
    .describe(
      "The recommendation metadata properties exposed to customer to provide additional information.",
    ).nullish(),
  "tracked": z.boolean().describe("If the Recommendation has Tracking enabled.")
    .nullish(),
  "trackedProperties": TrackedRecommendationProperties.describe(
    "The properties of a tracked recommendation.",
  ).nullish(),
  "review": RecommendationPropertiesReview.describe(
    "The Review that this Recommendation belongs to.",
  ).nullish(),
  "resourceWorkload": RecommendationPropertiesResourceWorkload.describe(
    "The Workload that this Resource belongs to.",
  ).nullish(),
  "sourceSystem": z.string().describe(
    "The Source System that this Recommendation originated from.",
  ).nullish(),
  "notes": z.string().describe("Additional notes for the Recommendation")
    .nullish(),
});

const ResourceRecommendationBase = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The recommendation ID.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RecommendationProperties.describe(
    "The properties of the recommendation.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": TrackedRecommendationPropertiesPayloadPropertiesUpdate
    .nullish(),
});

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "resourceUri": z.string().describe(
    "Resource ID this recommendation applies to (path parameter resourceUri).",
  ).optional(),
  "name": z.string().describe(
    "Name of the recommendation (path parameter recommendationId).",
  ).optional(),
  "properties": TrackedRecommendationPropertiesPayloadPropertiesInput.nullish(),
});

/** Swamp extension model for Microsoft.Advisor/recommendations. Registered at `@swamp/azure/advisor/recommendation`. */
export const model = {
  type: "@swamp/azure/advisor/recommendation",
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
      description: "Microsoft.Advisor/recommendations as last read from Azure",
      schema: ResourceRecommendationBase,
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
      description: "A recommendation found by list, named from its ARM ID",
      schema: ResourceRecommendationBase,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Obtains details of a cached recommendation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the recommendation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the tracked properties of a Recommendation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List recommendation resources; each is stored as an item named from its ARM ID. Operations: listByTenant.",
      arguments: z.object({
        listOperation: z.enum(["listByTenant"]).default("listByTenant")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply to the recommendations.<br>Filter can be applied to properties ['ResourceId', 'ResourceGroup', 'RecommendationTypeGuid', '[Category](#category)'] with operators ['eq', 'and', 'or'].<br>Example:<br>- $filter=Category eq 'Cost' and ResourceGroup eq 'MyResourceGroup'",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of recommendations per page if a paged version of this API is being used.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The page-continuation token to use with a paged version of this API.",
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
