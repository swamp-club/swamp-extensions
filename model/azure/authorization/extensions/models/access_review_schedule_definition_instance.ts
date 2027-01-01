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

// Auto-generated extension model for @swamp/azure/authorization/access-review-schedule-definition-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/accessReviewScheduleDefinitions/instances.
 *
 * Access Review Instance.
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
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances",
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
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/stop",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "recordAllDecisions": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/recordAllDecisions",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "decision",
        "wire": "decision",
      },
      {
        "arg": "justification",
        "wire": "justification",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "resetDecisions": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/resetDecisions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "applyDecisions": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/applyDecisions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "sendReminders": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/sendReminders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "scopeAccessReviewInstanceDecisionsList": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/decisions",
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
    ],
  },
  "scopeAccessReviewInstanceContactedReviewersList": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/contactedReviewers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "accessReviewScheduleDefinitions/instances",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}",
    "pathParams": {
      "scope": "scope",
      "scheduleDefinitionId": "scheduleDefinitionId",
      "id": "name",
    },
    "knownApiVersions": [
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AccessReviewReviewerInput = z.object({
  "principalId": z.string().describe(
    "The id of the reviewer(user/servicePrincipal)",
  ).nullish(),
});

const AccessReviewReviewerCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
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

const AccessReviewReviewer = z.looseObject({
  "principalId": z.string().describe(
    "The id of the reviewer(user/servicePrincipal)",
  ).nullish(),
  "principalType": z.string().describe(
    "The identity type : user/servicePrincipal",
  ).nullish(),
});

const AccessReviewInstanceProperties = z.looseObject({
  "status": z.string().describe(
    "This read-only field specifies the status of an access review instance.",
  ).nullish(),
  "startDateTime": z.string().describe(
    "The DateTime when the review instance is scheduled to be start.",
  ).nullish(),
  "endDateTime": z.string().describe(
    "The DateTime when the review instance is scheduled to end.",
  ).nullish(),
  "reviewers": z.array(AccessReviewReviewer).describe(
    "This is the collection of reviewers.",
  ).nullish(),
  "backupReviewers": z.array(AccessReviewReviewer).describe(
    "This is the collection of backup reviewers.",
  ).nullish(),
  "reviewersType": z.string().describe(
    "This field specifies the type of reviewers for a review. Usually for a review, reviewers are explicitly assigned. However, in some cases, the reviewers may not be assigned and instead be chosen dynamically. For example managers review or self review.",
  ).nullish(),
});

const AccessReviewInstance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The id of the access review instance.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AccessReviewInstanceProperties.describe(
    "Access Review properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "startDateTime": z.string().nullish(),
  "endDateTime": z.string().nullish(),
  "reviewers": z.array(AccessReviewReviewerCreate).nullish(),
  "backupReviewers": z.array(AccessReviewReviewerCreate).nullish(),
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
  "scope": z.string().describe(
    "Resource ID this access-review-schedule-definition-instance applies to (path parameter scope).",
  ).optional(),
  "scheduleDefinitionId": z.string().describe(
    "Path parameter scheduleDefinitionId.",
  ).optional(),
  "name": z.string().describe(
    "Name of the access-review-schedule-definition-instance (path parameter id).",
  ).optional(),
  "startDateTime": z.string().describe(
    "The DateTime when the review instance is scheduled to be start.",
  ).nullish(),
  "endDateTime": z.string().describe(
    "The DateTime when the review instance is scheduled to end.",
  ).nullish(),
  "reviewers": z.array(AccessReviewReviewerInput).describe(
    "This is the collection of reviewers.",
  ).nullish(),
  "backupReviewers": z.array(AccessReviewReviewerInput).describe(
    "This is the collection of backup reviewers.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/accessReviewScheduleDefinitions/instances. Registered at `@swamp/azure/authorization/access-review-schedule-definition-instance`. */
export const model = {
  type: "@swamp/azure/authorization/access-review-schedule-definition-instance",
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
        "Microsoft.Authorization/accessReviewScheduleDefinitions/instances as last read from Azure",
      schema: AccessReviewInstance,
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
        "A access-review-schedule-definition-instance found by list, named from its ARM ID",
      schema: AccessReviewInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the access-review-schedule-definition-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Get access review instances",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the access-review-schedule-definition-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List access-review-schedule-definition-instance resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "stop": {
      description: "An action to stop an access review instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "recordAllDecisions": {
      description:
        "An action to approve/deny all decisions for a review with certain filters.",
      arguments: z.object({
        "decision": z.string().describe(
          "The decision to make. Approvers can take action of Approve/Deny Known values: Approve, Deny.",
        ).nullish(),
        "justification": z.string().describe(
          "Justification provided by approvers for their action",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recordAllDecisions"],
          "recordAllDecisions",
          args,
          true,
        ),
    },
    "resetDecisions": {
      description:
        "An action to reset all decisions for an access review instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetDecisions"],
          "resetDecisions",
          args,
          true,
        ),
    },
    "applyDecisions": {
      description:
        "An action to apply all decisions for an access review instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["applyDecisions"],
          "applyDecisions",
          args,
          true,
        ),
    },
    "sendReminders": {
      description: "An action to send reminders for an access review instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sendReminders"],
          "sendReminders",
          args,
          true,
        ),
    },
    "scopeAccessReviewInstanceDecisionsList": {
      description: "Get access review instance decisions",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. Other than standard filters, one custom filter option is supported : 'assignedToMeToReview()'. When one specified $filter=assignedToMeToReview(), only items that are assigned to the calling user to review are returned",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["scopeAccessReviewInstanceDecisionsList"],
          "scopeAccessReviewInstanceDecisionsList",
          args,
          false,
        ),
    },
    "scopeAccessReviewInstanceContactedReviewersList": {
      description: "Get access review instance contacted reviewers",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["scopeAccessReviewInstanceContactedReviewersList"],
          "scopeAccessReviewInstanceContactedReviewersList",
          args,
          false,
        ),
    },
  },
};
