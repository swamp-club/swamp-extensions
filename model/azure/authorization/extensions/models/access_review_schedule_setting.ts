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

// Auto-generated extension model for @swamp/azure/authorization/access-review-schedule-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/accessReviewScheduleSettings.
 *
 * Access Review Default Settings.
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
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleSettings/default",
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
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleSettings/default",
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
    "resourceType": "accessReviewScheduleSettings",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/accessReviewScheduleSettings/default",
    "pathParams": {
      "scope": "scope",
    },
    "knownApiVersions": [
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const AccessReviewRecurrenceSettingsInput = z.object({
  "pattern": AccessReviewRecurrencePatternInput.describe(
    "Access Review schedule definition recurrence pattern.",
  ).nullish(),
  "range": AccessReviewRecurrenceRangeInput.describe(
    "Access Review schedule definition recurrence range.",
  ).nullish(),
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

const AccessReviewRecurrenceSettingsCreate: z.ZodType = z.object({
  "pattern": AccessReviewRecurrencePatternCreate.nullish(),
  "range": AccessReviewRecurrenceRangeCreate.nullish(),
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

const AccessReviewRecurrenceSettings = z.looseObject({
  "pattern": AccessReviewRecurrencePattern.describe(
    "Access Review schedule definition recurrence pattern.",
  ).nullish(),
  "range": AccessReviewRecurrenceRange.describe(
    "Access Review schedule definition recurrence range.",
  ).nullish(),
});

const AccessReviewScheduleSettings = z.looseObject({
  "mailNotificationsEnabled": z.boolean().describe(
    "Flag to indicate whether sending mails to reviewers and the review creator is enabled.",
  ).nullish(),
  "reminderNotificationsEnabled": z.boolean().describe(
    "Flag to indicate whether sending reminder emails to reviewers are enabled.",
  ).nullish(),
  "defaultDecisionEnabled": z.boolean().describe(
    "Flag to indicate whether reviewers are required to provide a justification when reviewing access.",
  ).nullish(),
  "justificationRequiredOnApproval": z.boolean().describe(
    "Flag to indicate whether the reviewer is required to pass justification when recording a decision.",
  ).nullish(),
  "defaultDecision": z.string().describe(
    "This specifies the behavior for the autoReview feature when an access review completes.",
  ).nullish(),
  "autoApplyDecisionsEnabled": z.boolean().describe(
    "Flag to indicate whether auto-apply capability, to automatically change the target object access resource, is enabled. If not enabled, a user must, after the review completes, apply the access review.",
  ).nullish(),
  "recommendationsEnabled": z.boolean().describe(
    "Flag to indicate whether showing recommendations to reviewers is enabled.",
  ).nullish(),
  "recommendationLookBackDuration": z.string().describe(
    "Recommendations for access reviews are calculated by looking back at 30 days of data(w.r.t the start date of the review) by default. However, in some scenarios, customers want to change how far back to look at and want to configure 60 days, 90 days, etc. instead. This setting allows customers to configure this duration. The value should be in ISO  8601 format (http://en.wikipedia.org/wiki/ISO_8601#Durations).This code can be used to convert TimeSpan to a valid interval string: XmlConvert.ToString(new TimeSpan(hours, minutes, seconds))",
  ).nullish(),
  "instanceDurationInDays": z.number().int().describe(
    "The duration in days for an instance.",
  ).nullish(),
  "recurrence": AccessReviewRecurrenceSettings.describe(
    "Access Review Settings.",
  ).nullish(),
});

const AccessReviewDefaultSettings = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AccessReviewScheduleSettings.describe(
    "Access Review properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "mailNotificationsEnabled": z.boolean().nullish(),
  "reminderNotificationsEnabled": z.boolean().nullish(),
  "defaultDecisionEnabled": z.boolean().nullish(),
  "justificationRequiredOnApproval": z.boolean().nullish(),
  "defaultDecision": z.string().nullish(),
  "autoApplyDecisionsEnabled": z.boolean().nullish(),
  "recommendationsEnabled": z.boolean().nullish(),
  "recommendationLookBackDuration": z.string().nullish(),
  "instanceDurationInDays": z.number().int().nullish(),
  "recurrence": AccessReviewRecurrenceSettingsCreate.nullish(),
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
    "Resource ID this access-review-schedule-setting applies to (path parameter scope).",
  ).optional(),
  "mailNotificationsEnabled": z.boolean().describe(
    "Flag to indicate whether sending mails to reviewers and the review creator is enabled.",
  ).nullish(),
  "reminderNotificationsEnabled": z.boolean().describe(
    "Flag to indicate whether sending reminder emails to reviewers are enabled.",
  ).nullish(),
  "defaultDecisionEnabled": z.boolean().describe(
    "Flag to indicate whether reviewers are required to provide a justification when reviewing access.",
  ).nullish(),
  "justificationRequiredOnApproval": z.boolean().describe(
    "Flag to indicate whether the reviewer is required to pass justification when recording a decision.",
  ).nullish(),
  "defaultDecision": z.string().describe(
    "This specifies the behavior for the autoReview feature when an access review completes. Known values: Approve, Deny, Recommendation.",
  ).nullish(),
  "autoApplyDecisionsEnabled": z.boolean().describe(
    "Flag to indicate whether auto-apply capability, to automatically change the target object access resource, is enabled. If not enabled, a user must, after the review completes, apply the access review.",
  ).nullish(),
  "recommendationsEnabled": z.boolean().describe(
    "Flag to indicate whether showing recommendations to reviewers is enabled.",
  ).nullish(),
  "recommendationLookBackDuration": z.string().describe(
    "Recommendations for access reviews are calculated by looking back at 30 days of data(w.r.t the start date of the review) by default. However, in some scenarios, customers want to change how far back to look at and want to configure 60 days, 90 days, etc. instead. This setting allows customers to configure this duration. The value should be in ISO  8601 format (http://en.wikipedia.org/wiki/ISO_8601#Durations).This code can be used to convert TimeSpan to a valid interval string: XmlConvert.ToString(new TimeSpan(hours, minutes, seconds))",
  ).nullish(),
  "instanceDurationInDays": z.number().int().describe(
    "The duration in days for an instance.",
  ).nullish(),
  "recurrence": AccessReviewRecurrenceSettingsInput.describe(
    "Access Review Settings.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/accessReviewScheduleSettings. Registered at `@swamp/azure/authorization/access-review-schedule-setting`. */
export const model = {
  type: "@swamp/azure/authorization/access-review-schedule-setting",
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
        "Microsoft.Authorization/accessReviewScheduleSettings as last read from Azure",
      schema: AccessReviewDefaultSettings,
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
        "Create the access-review-schedule-setting, or converge it to the definition (PUT is idempotent).",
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
      description: "Get access review default settings for the subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the access-review-schedule-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
