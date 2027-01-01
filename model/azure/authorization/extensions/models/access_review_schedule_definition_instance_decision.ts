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

// Auto-generated extension model for @swamp/azure/authorization/access-review-schedule-definition-instance-decision
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/accessReviewScheduleDefinitions/instances/decisions.
 *
 * Access Review.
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
      "/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/decisions/{decisionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
      "2021-11-16-preview",
      "2021-07-01-preview",
      "2021-03-01-preview",
      "2018-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/decisions/{decisionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
      "2021-11-16-preview",
      "2021-07-01-preview",
      "2021-03-01-preview",
      "2018-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/decisions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
      "2021-11-16-preview",
      "2021-07-01-preview",
      "2021-03-01-preview",
      "2018-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "accessReviewScheduleDefinitions/instances/decisions",
    "instancePath":
      "/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/decisions/{decisionId}",
    "pathParams": {
      "scheduleDefinitionId": "scheduleDefinitionId",
      "id": "id",
      "decisionId": "name",
    },
    "knownApiVersions": [
      "2021-12-01-preview",
      "2021-11-16-preview",
      "2021-07-01-preview",
      "2021-03-01-preview",
      "2018-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AccessReviewDecisionInsightPropertiesInput = z.looseObject({
  "type": z.string().describe(
    "The type of insight Known values: userSignInInsight.",
  ),
});

const AccessReviewDecisionInsightInput = z.object({
  "properties": AccessReviewDecisionInsightPropertiesInput.describe(
    "Access Review Decision Insight properties.",
  ).nullish(),
});

const AccessReviewDecisionUserSignInInsightPropertiesUpdate: z.ZodType = z
  .object({
    "type": z.literal("userSignInInsight"),
  });

const AccessReviewDecisionInsightPropertiesUpdate: z.ZodType = z.union([
  AccessReviewDecisionUserSignInInsightPropertiesUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const AccessReviewDecisionInsightUpdate: z.ZodType = z.object({
  "properties": AccessReviewDecisionInsightPropertiesUpdate.nullish(),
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

const AccessReviewDecisionIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of decision target : User/ServicePrincipal",
  ).nullish(),
  "id": z.string().describe("The id of principal whose access was reviewed.")
    .nullish(),
  "displayName": z.string().describe(
    "The display name of the user whose access was reviewed.",
  ).nullish(),
});

const AccessReviewDecisionResource = z.looseObject({
  "type": z.string().describe("The type of resource").nullish(),
  "id": z.string().describe(
    "The id of resource associated with a decision record.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of resource associated with a decision record.",
  ).nullish(),
});

const AccessReviewActorIdentity = z.looseObject({
  "principalId": z.string().describe("The identity id").nullish(),
  "principalType": z.string().describe(
    "The identity type : user/servicePrincipal",
  ).nullish(),
  "principalName": z.string().describe("The identity display name").nullish(),
  "userPrincipalName": z.string().describe("The user principal name(if valid)")
    .nullish(),
});

const AccessReviewDecisionInsightProperties = z.looseObject({
  "type": z.string().describe("The type of insight").nullish(),
  "insightCreatedDateTime": z.string().nullable().describe(
    "Date Time when the insight was created.",
  ).nullish(),
});

const AccessReviewDecisionInsight = z.looseObject({
  "id": z.string().describe("The access review insight id.").nullish(),
  "name": z.string().describe("The access review insight name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": AccessReviewDecisionInsightProperties.describe(
    "Access Review Decision Insight properties.",
  ).nullish(),
});

const AccessReviewDecisionPrincipalResourceMembership = z.looseObject({
  "membershipTypes": z.array(z.string()).describe(
    "Every decision item in an access review represents a principal's membership to a resource. This property represents details of the membership. Examples of this detail might be whether the principal has direct access or indirect access",
  ).nullish(),
});

const AccessReviewDecisionProperties = z.looseObject({
  "principal": AccessReviewDecisionIdentity.nullable().describe(
    "Principal associated with the decision record. Can be AccessReviewDecisionUserIdentity or AccessReviewDecisionServicePrincipalIdentity",
  ).nullish(),
  "resource": AccessReviewDecisionResource.nullable().describe(
    "Resource associated with this decision record.",
  ).nullish(),
  "recommendation": z.string().describe(
    "The feature- generated recommendation shown to the reviewer.",
  ).nullish(),
  "decision": z.string().describe(
    "The decision on the approval step. This value is initially set to NotReviewed. Approvers can take action of Approve/Deny",
  ).nullish(),
  "justification": z.string().describe(
    "Justification provided by approvers for their action",
  ).nullish(),
  "reviewedDateTime": z.string().nullable().describe(
    "Date Time when a decision was taken.",
  ).nullish(),
  "reviewedBy": AccessReviewActorIdentity.nullable().describe(
    "Details of the approver.",
  ).nullish(),
  "applyResult": z.string().describe("The outcome of applying the decision.")
    .nullish(),
  "appliedDateTime": z.string().nullable().describe(
    "The date and time when the review decision was applied.",
  ).nullish(),
  "appliedBy": AccessReviewActorIdentity.nullable().describe(
    "Details of the approver.",
  ).nullish(),
  "insights": z.array(AccessReviewDecisionInsight).describe(
    "This is the collection of insights for this decision item.",
  ).nullish(),
  "principalResourceMembership": AccessReviewDecisionPrincipalResourceMembership
    .nullable().describe("Details of the membership type.").nullish(),
});

const AccessReviewDecision = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The id of the decision record.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AccessReviewDecisionProperties.describe(
    "Access Review Decision properties.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "decision": z.string().nullish(),
  "justification": z.string().nullish(),
  "insights": z.array(AccessReviewDecisionInsightUpdate).nullish(),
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
  "scheduleDefinitionId": z.string().describe(
    "Path parameter scheduleDefinitionId.",
  ).optional(),
  "id": z.string().describe("Path parameter id.").optional(),
  "name": z.string().describe(
    "Name of the access-review-schedule-definition-instance-decision (path parameter decisionId).",
  ).optional(),
  "decision": z.string().describe(
    "The decision on the approval step. This value is initially set to NotReviewed. Approvers can take action of Approve/Deny Known values: Approve, Deny, NotReviewed, DontKnow, NotNotified.",
  ).nullish(),
  "justification": z.string().describe(
    "Justification provided by approvers for their action",
  ).nullish(),
  "insights": z.array(AccessReviewDecisionInsightInput).describe(
    "This is the collection of insights for this decision item.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/accessReviewScheduleDefinitions/instances/decisions. Registered at `@swamp/azure/authorization/access-review-schedule-definition-instance-decision`. */
export const model = {
  type:
    "@swamp/azure/authorization/access-review-schedule-definition-instance-decision",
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
        "Microsoft.Authorization/accessReviewScheduleDefinitions/instances/decisions as last read from Azure",
      schema: AccessReviewDecision,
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
        "A access-review-schedule-definition-instance-decision found by list, named from its ARM ID",
      schema: AccessReviewDecision,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get my single access review instance decision.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the access-review-schedule-definition-instance-decision is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Record a decision.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List access-review-schedule-definition-instance-decision resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Other than standard filters, one custom filter option is supported : 'assignedToMeToReview()'. When one specified $filter=assignedToMeToReview(), only items that are assigned to the calling user to review are returned",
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
