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

// Auto-generated extension model for @swamp/azure/authorization/access-review-history-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/accessReviewHistoryDefinitions.
 *
 * Access Review History Definition.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}",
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
      "/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-12-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions",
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
  "generateDownloadUri": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
    "pathArgs": {
      "instanceId": "instanceId",
    },
  },
  "scopeAccessReviewHistoryDefinitionInstancesList": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances",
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
    "resourceType": "accessReviewHistoryDefinitions",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}",
    "pathParams": {
      "scope": "scope",
      "historyDefinitionId": "name",
    },
    "knownApiVersions": [
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AccessReviewScopeInput = z.object({
  "inactiveDuration": z.string().describe(
    "Duration users are inactive for. The value should be in ISO  8601 format (http://en.wikipedia.org/wiki/ISO_8601#Durations).This code can be used to convert TimeSpan to a valid interval string: XmlConvert.ToString(new TimeSpan(hours, minutes, seconds))",
  ).nullish(),
  "expandNestedMemberships": z.boolean().describe(
    "Flag to indicate whether to expand nested memberships or not.",
  ).nullish(),
  "includeInheritedAccess": z.boolean().describe(
    "Flag to indicate whether to expand nested memberships or not.",
  ).nullish(),
  "includeAccessBelowResource": z.boolean().describe(
    "Flag to indicate whether to expand nested memberships or not.",
  ).nullish(),
  "excludeResourceId": z.string().describe(
    "This is used to indicate the resource id(s) to exclude",
  ).nullish(),
  "excludeRoleDefinitionId": z.string().describe(
    "This is used to indicate the role definition id(s) to exclude",
  ).nullish(),
});

const AccessReviewRecurrencePatternInput = z.object({
  "type": z.string().describe(
    "The recurrence type : weekly, monthly, etc. Known values: weekly, absoluteMonthly.",
  ).nullish(),
  "interval": z.number().int().describe(
    "The interval for recurrence. For a quarterly review, the interval is 3 for type : absoluteMonthly.",
  ).nullish(),
});

const AccessReviewRecurrenceRangeInput = z.object({
  "type": z.string().describe(
    "The recurrence range type. The possible values are: endDate, noEnd, numbered. Known values: endDate, noEnd, numbered.",
  ).nullish(),
  "numberOfOccurrences": z.number().int().describe(
    "The number of times to repeat the access review. Required and must be positive if type is numbered.",
  ).nullish(),
  "startDate": z.string().nullable().describe(
    "The DateTime when the review is scheduled to be start. This could be a date in the future. Required on create.",
  ).nullish(),
  "endDate": z.string().nullable().describe(
    "The DateTime when the review is scheduled to end. Required if type is endDate",
  ).nullish(),
});

const AccessReviewHistoryScheduleSettingsInput = z.object({
  "pattern": AccessReviewRecurrencePatternInput.describe(
    "Access Review History Definition recurrence settings.",
  ).nullish(),
  "range": AccessReviewRecurrenceRangeInput.describe(
    "Access Review History Definition recurrence settings.",
  ).nullish(),
});

const AccessReviewHistoryInstancePropertiesInput = z.object({
  "reviewHistoryPeriodStartDateTime": z.string().describe(
    "Date time used when selecting review data, all reviews included in data start on or after this date. For use only with one-time/non-recurring reports.",
  ).nullish(),
  "reviewHistoryPeriodEndDateTime": z.string().describe(
    "Date time used when selecting review data, all reviews included in data end on or before this date. For use only with one-time/non-recurring reports.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name for the parent history definition.",
  ).nullish(),
  "runDateTime": z.string().nullable().describe(
    "Date time when the history data report is scheduled to be generated.",
  ).nullish(),
  "fulfilledDateTime": z.string().nullable().describe(
    "Date time when the history data report is scheduled to be generated.",
  ).nullish(),
  "expiration": z.string().nullable().describe(
    "Date time when history data report expires and the associated data is deleted.",
  ).nullish(),
});

const AccessReviewHistoryInstanceInput = z.object({
  "properties": AccessReviewHistoryInstancePropertiesInput.describe(
    "Access Review History Definition Instance properties.",
  ).nullish(),
});

const AccessReviewScopeCreate: z.ZodType = z.object({
  "inactiveDuration": z.string().nullish(),
  "expandNestedMemberships": z.boolean().nullish(),
  "includeInheritedAccess": z.boolean().nullish(),
  "includeAccessBelowResource": z.boolean().nullish(),
  "excludeResourceId": z.string().nullish(),
  "excludeRoleDefinitionId": z.string().nullish(),
});

const AccessReviewRecurrencePatternCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "interval": z.number().int().nullish(),
});

const AccessReviewRecurrenceRangeCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "numberOfOccurrences": z.number().int().nullish(),
  "startDate": z.string().nullable().nullish(),
  "endDate": z.string().nullable().nullish(),
});

const AccessReviewHistoryScheduleSettingsCreate: z.ZodType = z.object({
  "pattern": AccessReviewRecurrencePatternCreate.nullish(),
  "range": AccessReviewRecurrenceRangeCreate.nullish(),
});

const AccessReviewHistoryInstancePropertiesCreate: z.ZodType = z.object({
  "reviewHistoryPeriodStartDateTime": z.string().nullish(),
  "reviewHistoryPeriodEndDateTime": z.string().nullish(),
  "displayName": z.string().nullish(),
  "runDateTime": z.string().nullable().nullish(),
  "fulfilledDateTime": z.string().nullable().nullish(),
  "expiration": z.string().nullable().nullish(),
});

const AccessReviewHistoryInstanceCreate: z.ZodType = z.object({
  "properties": AccessReviewHistoryInstancePropertiesCreate.nullish(),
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

const AccessReviewActorIdentity = z.looseObject({
  "principalId": z.string().describe("The identity id").nullish(),
  "principalType": z.string().describe(
    "The identity type : user/servicePrincipal",
  ).nullish(),
  "principalName": z.string().describe("The identity display name").nullish(),
  "userPrincipalName": z.string().describe("The user principal name(if valid)")
    .nullish(),
});

const AccessReviewScope = z.looseObject({
  "resourceId": z.string().describe(
    "ResourceId in which this review is getting created",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "This is used to indicate the role being reviewed",
  ).nullish(),
  "principalType": z.string().describe(
    "The identity type user/servicePrincipal to review",
  ).nullish(),
  "assignmentState": z.string().describe(
    "The role assignment state eligible/active to review",
  ).nullish(),
  "inactiveDuration": z.string().describe(
    "Duration users are inactive for. The value should be in ISO  8601 format (http://en.wikipedia.org/wiki/ISO_8601#Durations).This code can be used to convert TimeSpan to a valid interval string: XmlConvert.ToString(new TimeSpan(hours, minutes, seconds))",
  ).nullish(),
  "expandNestedMemberships": z.boolean().describe(
    "Flag to indicate whether to expand nested memberships or not.",
  ).nullish(),
  "includeInheritedAccess": z.boolean().describe(
    "Flag to indicate whether to expand nested memberships or not.",
  ).nullish(),
  "includeAccessBelowResource": z.boolean().describe(
    "Flag to indicate whether to expand nested memberships or not.",
  ).nullish(),
  "excludeResourceId": z.string().describe(
    "This is used to indicate the resource id(s) to exclude",
  ).nullish(),
  "excludeRoleDefinitionId": z.string().describe(
    "This is used to indicate the role definition id(s) to exclude",
  ).nullish(),
});

const AccessReviewRecurrencePattern = z.looseObject({
  "type": z.string().describe("The recurrence type : weekly, monthly, etc.")
    .nullish(),
  "interval": z.number().int().describe(
    "The interval for recurrence. For a quarterly review, the interval is 3 for type : absoluteMonthly.",
  ).nullish(),
});

const AccessReviewRecurrenceRange = z.looseObject({
  "type": z.string().describe(
    "The recurrence range type. The possible values are: endDate, noEnd, numbered.",
  ).nullish(),
  "numberOfOccurrences": z.number().int().describe(
    "The number of times to repeat the access review. Required and must be positive if type is numbered.",
  ).nullish(),
  "startDate": z.string().nullable().describe(
    "The DateTime when the review is scheduled to be start. This could be a date in the future. Required on create.",
  ).nullish(),
  "endDate": z.string().nullable().describe(
    "The DateTime when the review is scheduled to end. Required if type is endDate",
  ).nullish(),
});

const AccessReviewHistoryScheduleSettings = z.looseObject({
  "pattern": AccessReviewRecurrencePattern.describe(
    "Access Review History Definition recurrence settings.",
  ).nullish(),
  "range": AccessReviewRecurrenceRange.describe(
    "Access Review History Definition recurrence settings.",
  ).nullish(),
});

const AccessReviewHistoryInstanceProperties = z.looseObject({
  "reviewHistoryPeriodStartDateTime": z.string().describe(
    "Date time used when selecting review data, all reviews included in data start on or after this date. For use only with one-time/non-recurring reports.",
  ).nullish(),
  "reviewHistoryPeriodEndDateTime": z.string().describe(
    "Date time used when selecting review data, all reviews included in data end on or before this date. For use only with one-time/non-recurring reports.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name for the parent history definition.",
  ).nullish(),
  "status": z.string().describe(
    "Status of the requested review history instance data. This is either requested, in-progress, done or error. The state transitions are as follows - Requested -> InProgress -> Done -> Expired",
  ).nullish(),
  "runDateTime": z.string().nullable().describe(
    "Date time when the history data report is scheduled to be generated.",
  ).nullish(),
  "fulfilledDateTime": z.string().nullable().describe(
    "Date time when the history data report is scheduled to be generated.",
  ).nullish(),
  "downloadUri": z.string().describe(
    "Uri which can be used to retrieve review history data. To generate this Uri, generateDownloadUri() must be called for a specific accessReviewHistoryDefinitionInstance. The link expires after a 24 hour period. Callers can see the expiration date time by looking at the 'se' parameter in the generated uri.",
  ).nullish(),
  "expiration": z.string().nullable().describe(
    "Date time when history data report expires and the associated data is deleted.",
  ).nullish(),
});

const AccessReviewHistoryInstance = z.looseObject({
  "id": z.string().describe("The access review history definition instance id.")
    .nullish(),
  "name": z.string().describe(
    "The access review history definition instance unique id.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": AccessReviewHistoryInstanceProperties.describe(
    "Access Review History Definition Instance properties.",
  ).nullish(),
});

const AccessReviewHistoryDefinitionProperties = z.looseObject({
  "displayName": z.string().describe(
    "The display name for the history definition.",
  ).nullish(),
  "reviewHistoryPeriodStartDateTime": z.string().nullable().describe(
    "Date time used when selecting review data, all reviews included in data start on or after this date. For use only with one-time/non-recurring reports.",
  ).nullish(),
  "reviewHistoryPeriodEndDateTime": z.string().nullable().describe(
    "Date time used when selecting review data, all reviews included in data end on or before this date. For use only with one-time/non-recurring reports.",
  ).nullish(),
  "decisions": z.array(z.string()).nullable().describe(
    "Collection of review decisions which the history data should be filtered on. For example if Approve and Deny are supplied the data will only contain review results in which the decision maker approved or denied a review request.",
  ).nullish(),
  "status": z.string().describe(
    "This read-only field specifies the of the requested review history data. This is either requested, in-progress, done or error.",
  ).nullish(),
  "createdDateTime": z.string().nullable().describe(
    "Date time when history definition was created",
  ).nullish(),
  "createdBy": AccessReviewActorIdentity.nullable().describe(
    "The user or other identity who created this history definition.",
  ).nullish(),
  "scopes": z.array(AccessReviewScope).describe(
    "A collection of scopes used when selecting review history data",
  ).nullish(),
  "settings": AccessReviewHistoryScheduleSettings.nullable().describe(
    "Recurrence settings for recurring history reports, skip for one-time reports.",
  ).nullish(),
  "instances": z.array(AccessReviewHistoryInstance).describe(
    "Set of access review history instances for this history definition.",
  ).nullish(),
});

const AccessReviewHistoryDefinition = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The id of the access review history definition.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AccessReviewHistoryDefinitionProperties.describe(
    "Access Review History Definition properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "decisions": z.array(z.string()).nullable().nullish(),
  "scopes": z.array(AccessReviewScopeCreate).nullish(),
  "settings": AccessReviewHistoryScheduleSettingsCreate.nullable().nullish(),
  "instances": z.array(AccessReviewHistoryInstanceCreate).nullish(),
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
    "Resource ID this access-review-history-definition applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the access-review-history-definition (path parameter historyDefinitionId).",
  ).optional(),
  "displayName": z.string().describe(
    "The display name for the history definition.",
  ).nullish(),
  "decisions": z.array(z.string()).nullable().describe(
    "Collection of review decisions which the history data should be filtered on. For example if Approve and Deny are supplied the data will only contain review results in which the decision maker approved or denied a review request.",
  ).nullish(),
  "scopes": z.array(AccessReviewScopeInput).describe(
    "A collection of scopes used when selecting review history data",
  ).nullish(),
  "settings": AccessReviewHistoryScheduleSettingsInput.nullable().describe(
    "Recurrence settings for recurring history reports, skip for one-time reports.",
  ).nullish(),
  "instances": z.array(AccessReviewHistoryInstanceInput).describe(
    "Set of access review history instances for this history definition.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/accessReviewHistoryDefinitions. Registered at `@swamp/azure/authorization/access-review-history-definition`. */
export const model = {
  type: "@swamp/azure/authorization/access-review-history-definition",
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
        "Microsoft.Authorization/accessReviewHistoryDefinitions as last read from Azure",
      schema: AccessReviewHistoryDefinition,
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
        "A access-review-history-definition found by list, named from its ARM ID",
      schema: AccessReviewHistoryDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the access-review-history-definition, or converge it to the definition (PUT is idempotent).",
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
      description: "Get access review history definition by definition Id",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the access-review-history-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete an access review history definition",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List access-review-history-definition resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Only standard filters on definition name and created date are supported",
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
    "generateDownloadUri": {
      description:
        "Generates a uri which can be used to retrieve review history data. This URI has a TTL of 1 day and can be retrieved by fetching the accessReviewHistoryDefinition object.",
      arguments: z.object({
        "instanceId": z.string().describe("Path parameter instanceId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateDownloadUri"],
          "generateDownloadUri",
          args,
          true,
        ),
    },
    "scopeAccessReviewHistoryDefinitionInstancesList": {
      description:
        "Get access review history definition instances by definition Id",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["scopeAccessReviewHistoryDefinitionInstancesList"],
          "scopeAccessReviewHistoryDefinitionInstancesList",
          args,
          false,
        ),
    },
  },
};
