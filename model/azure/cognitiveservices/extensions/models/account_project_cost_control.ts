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

// Auto-generated extension model for @swamp/azure/cognitiveservices/account-project-cost-control
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CognitiveServices/accounts/projects/costControls.
 *
 * A budget that measures consumption and optionally alerts or blocks requests within its owning Foundry project.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/costControls/{costControlName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/costControls/{costControlName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/costControls/{costControlName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/costControls/{costControlName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/costControls",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CognitiveServices",
    "resourceType": "accounts/projects/costControls",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/costControls/{costControlName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "projectName": "projectName",
      "costControlName": "name",
    },
    "knownApiVersions": [
      "2026-11-15-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CostControlGroupingInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The built-in attribute to group by. project is available only for account-owned controls. Known values: project, agent, sessionId.",
  ).nullish(),
  "type": z.literal("AdditionalInfoKey").describe(
    "The grouping kind. Only `AdditionalInfoKey` is supported.",
  ),
});

const CostControlTimePeriodInput: z.ZodType = z.object({
  "startDate": z.string().describe(
    "The inclusive UTC start, encoded as an ISO 8601 timestamp ending in Z with up to seven fractional digits.",
  ),
  "endDate": z.string().describe(
    "The exclusive UTC end, later than startDate, encoded as an ISO 8601 timestamp ending in Z with up to seven fractional digits.",
  ),
});

const CostControlAdditionalInfoFilterInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The built-in attribute: agent, sessionId, project, deployment, or tokenType.\nResource selectors use owner-scoped short names, not Azure resource IDs. Agent selections require an explicit project filter selecting exactly one project; multiple agents in that project are supported.\nA project-owned control can select only its owning project. Project, agent, and deployment values must be plain names of 1-64 characters without leading or trailing whitespace, control characters, path/query/fragment separators, percent signs, or . and .. path segments.\ntokenType accepts input, output, or both for a Tokens budget; omission measures overall tokens. Known values: agent, sessionId, project, deployment, tokenType.",
  ),
  "operator": z.literal("In").describe(
    "The comparison operator.`In` is supported.",
  ),
  "values": z.array(z.string()).describe(
    "One or more nonempty, non-whitespace strings to match. There is no per-condition value-count limit; the serialized cost-control definition must not exceed 32 KiB.",
  ),
});

const CostControlFilterInput: z.ZodType = z.object({
  "additionalInfo": CostControlAdditionalInfoFilterInput.describe(
    "A single additional-info condition. Must not be combined with `and` on the same filter object.",
  ).nullish(),
  "and": z.array(z.lazy(() => CostControlFilterInput)).describe(
    "A conjunction of at least two conditions. Must not be combined with `additionalInfo` on the same filter object.",
  ).nullish(),
});

const CostControlNotificationInput: z.ZodType = z.object({
  "eventGridConnectionId": z.string().describe(
    "The full resource ID of the Cognitive Services Event Grid connection used to publish this notification.",
  ),
  "thresholdType": z.string().describe(
    "Whether threshold is a percentage of amount or an absolute value in the budget's unit. Known values: Percentage, Absolute.",
  ),
  "threshold": z.number().describe(
    "The positive threshold. Percentages cannot exceed 100; absolute thresholds cannot exceed amount and must be whole numbers for Tokens budgets.",
  ),
  "enabled": z.boolean().describe(
    "Whether this notification is enabled. Disabled notifications remain configured but do not publish alerts.",
  ),
  "operator": z.literal("GreaterThanOrEqualTo").describe(
    "The threshold comparison. Only `GreaterThanOrEqualTo` is supported.",
  ),
});

const CostControlActionInput: z.ZodType = z.object({
  "type": z.literal("Block").describe(
    "The enforcement action. Only `Block` is supported.",
  ),
  "thresholdType": z.string().describe(
    "Whether threshold is a percentage of amount or an absolute value in the budget's unit. Known values: Percentage, Absolute.",
  ),
  "threshold": z.number().describe(
    "The positive threshold. Percentages cannot exceed 100; absolute thresholds cannot exceed amount and must be whole numbers for Tokens budgets.",
  ),
  "operator": z.literal("GreaterThanOrEqualTo").describe(
    "The threshold comparison. Only `GreaterThanOrEqualTo` is supported.",
  ),
});

const CostControlProviderPropertiesInput: z.ZodType = z.object({
  "actions": z.record(z.string(), CostControlActionInput.nullable()).describe(
    "Blocking actions keyed by nonempty, case-insensitively unique names.\nPUT and the complete merged PATCH result may contain at most one Block action, independently of the notification limit.\nOmission on creation creates no blocking actions.",
  ).nullish(),
});

const CostControlPropertiesInput: z.ZodType = z.object({
  "provider": z.literal("Microsoft.CognitiveServices").describe(
    "The resource provider for this budget. Omission selects Microsoft.CognitiveServices; responses return that value.",
  ).nullish(),
  "grouping": z.array(CostControlGroupingInput).describe(
    "Optional additional partitioning of consumption. Omission or an empty array uses one counter for the owning account or Foundry project.\nResponses omit owner-default grouping. A project-owned control cannot explicitly group by project.",
  ).nullish(),
  "category": z.string().describe(
    "Whether the budget measures estimated cost in United States dollars or token consumption. This category cannot be changed after creation. Known values: Cost, Tokens.",
  ),
  "amount": z.number().describe(
    "The positive budget amount, measured in United States dollars for the Cost category or in tokens for the Tokens category.\nToken amounts must be whole numbers.",
  ),
  "timeGrain": z.string().describe(
    "The calendar-aligned UTC interval at which consumption counters renew within the validity window. Known values: Daily, Weekly, Monthly.",
  ),
  "timePeriod": CostControlTimePeriodInput.describe(
    "The finite UTC validity window during which the control applies.",
  ),
  "filter": CostControlFilterInput.describe(
    "Optional traffic selection. Omission selects all eligible traffic within the owner's scope.",
  ).nullish(),
  "notifications": z.record(z.string(), CostControlNotificationInput.nullable())
    .describe(
      "Alert notifications keyed by nonempty, case-insensitively unique names. Each notification supplies its own Event Grid connection.\nPUT and the complete merged PATCH result may contain at most one notification, including disabled notifications.\nOmission on creation creates no notifications.",
    ).nullish(),
  "providerProperties": CostControlProviderPropertiesInput.describe(
    "Optional provider-specific enforcement settings. Omission creates no blocking actions.",
  ).nullish(),
});

const CostControlTimePeriodPatchInput: z.ZodType = z.object({
  "startDate": z.string().describe(
    "The inclusive UTC start, encoded as an ISO 8601 timestamp ending in Z with up to seven fractional digits.",
  ).nullish(),
  "endDate": z.string().describe(
    "The exclusive UTC end, later than startDate, encoded as an ISO 8601 timestamp ending in Z with up to seven fractional digits.",
  ).nullish(),
});

const CostControlNotificationPatchInput: z.ZodType = z.object({
  "eventGridConnectionId": z.string().describe(
    "The full resource ID of the Cognitive Services Event Grid connection used to publish this notification.",
  ).nullish(),
  "thresholdType": z.string().describe(
    "Whether threshold is a percentage of amount or an absolute value in the budget's unit. Known values: Percentage, Absolute.",
  ).nullish(),
  "threshold": z.number().describe(
    "The positive threshold. Percentages cannot exceed 100; absolute thresholds cannot exceed amount and must be whole numbers for Tokens budgets.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Whether this notification is enabled. Disabled notifications remain configured but do not publish alerts.",
  ).nullish(),
  "operator": z.literal("GreaterThanOrEqualTo").describe(
    "The threshold comparison. Only `GreaterThanOrEqualTo` is supported.",
  ).nullish(),
});

const CostControlActionPatchInput: z.ZodType = z.object({
  "type": z.literal("Block").describe(
    "The enforcement action. Only `Block` is supported.",
  ).nullish(),
  "thresholdType": z.string().describe(
    "Whether threshold is a percentage of amount or an absolute value in the budget's unit. Known values: Percentage, Absolute.",
  ).nullish(),
  "threshold": z.number().describe(
    "The positive threshold. Percentages cannot exceed 100; absolute thresholds cannot exceed amount and must be whole numbers for Tokens budgets.",
  ).nullish(),
  "operator": z.literal("GreaterThanOrEqualTo").describe(
    "The threshold comparison. Only `GreaterThanOrEqualTo` is supported.",
  ).nullish(),
});

const CostControlProviderPropertiesPatchInput: z.ZodType = z.object({
  "actions": z.record(
    z.string(),
    CostControlActionPatchInput.nullable().nullable(),
  ).nullable().describe(
    "Merges actions by case-insensitive name, preserving existing name casing. Null entries delete actions; null clears the collection.\nOmission or an empty object preserves existing actions. New entries must supply all required action fields after merging.\nThe complete merged result may contain at most one Block action; otherwise the request returns HTTP 400.",
  ).nullish(),
});

const CostControlPatchPropertiesInput: z.ZodType = z.object({
  "provider": z.literal("Microsoft.CognitiveServices").describe(
    "The resource provider. If supplied, it must be Microsoft.CognitiveServices and cannot be null.",
  ).nullish(),
  "grouping": z.array(CostControlGroupingInput).describe(
    "Replaces additional grouping. Omission preserves grouping; an empty array restores the owner's default counter. Null is not accepted.",
  ).nullish(),
  "category": z.string().describe(
    "The existing measurement category. Changing it after creation is not supported. Known values: Cost, Tokens.",
  ).nullish(),
  "amount": z.number().describe(
    "Replaces the positive budget amount, measured in United States dollars for the Cost category or in whole tokens for the Tokens category.",
  ).nullish(),
  "timeGrain": z.string().describe(
    "Replaces the calendar-aligned UTC renewal interval. Known values: Daily, Weekly, Monthly.",
  ).nullish(),
  "timePeriod": CostControlTimePeriodPatchInput.describe(
    "Merges supplied dates into the existing validity window; omitted dates remain unchanged.",
  ).nullish(),
  "filter": CostControlFilterInput.nullable().describe(
    "Replaces the complete traffic filter. Set to null to select all eligible traffic within the owner's scope.",
  ).nullish(),
  "notifications": z.record(
    z.string(),
    CostControlNotificationPatchInput.nullable().nullable(),
  ).nullable().describe(
    "Merges notifications by case-insensitive name, preserving existing name casing. Null entries delete notifications; null clears the collection.\nOmission or an empty object preserves existing notifications. New entries must supply all required notification fields after merging.\nThe complete merged result may contain at most one notification, including disabled notifications; otherwise the request returns HTTP 400.",
  ).nullish(),
  "providerProperties": CostControlProviderPropertiesPatchInput.nullable()
    .describe(
      "Merges provider-specific settings. Set to null to remove all blocking actions; omission preserves them.",
    ).nullish(),
});

const CostControlGroupingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.literal("AdditionalInfoKey").nullish(),
});

const CostControlTimePeriodCreate: z.ZodType = z.object({
  "startDate": z.string().nullish(),
  "endDate": z.string().nullish(),
});

const CostControlAdditionalInfoFilterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "operator": z.literal("In").nullish(),
  "values": z.array(z.string()).nullish(),
});

const CostControlFilterCreate: z.ZodType = z.object({
  "additionalInfo": CostControlAdditionalInfoFilterCreate.nullish(),
  "and": z.array(z.lazy(() => CostControlFilterCreate)).nullish(),
});

const CostControlNotificationCreate: z.ZodType = z.object({
  "eventGridConnectionId": z.string().nullish(),
  "thresholdType": z.string().nullish(),
  "threshold": z.number().nullish(),
  "enabled": z.boolean().nullish(),
  "operator": z.literal("GreaterThanOrEqualTo").nullish(),
});

const CostControlActionCreate: z.ZodType = z.object({
  "type": z.literal("Block").nullish(),
  "thresholdType": z.string().nullish(),
  "threshold": z.number().nullish(),
  "operator": z.literal("GreaterThanOrEqualTo").nullish(),
});

const CostControlProviderPropertiesCreate: z.ZodType = z.object({
  "actions": z.record(z.string(), CostControlActionCreate.nullable()).nullish(),
});

const CostControlPropertiesCreate: z.ZodType = z.object({
  "provider": z.literal("Microsoft.CognitiveServices").nullish(),
  "grouping": z.array(CostControlGroupingCreate).nullish(),
  "category": z.string().nullish(),
  "amount": z.number().nullish(),
  "timeGrain": z.string().nullish(),
  "timePeriod": CostControlTimePeriodCreate.nullish(),
  "filter": CostControlFilterCreate.nullish(),
  "notifications": z.record(
    z.string(),
    CostControlNotificationCreate.nullable(),
  ).nullish(),
  "providerProperties": CostControlProviderPropertiesCreate.nullish(),
});

const CostControlGroupingUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.literal("AdditionalInfoKey").nullish(),
});

const CostControlTimePeriodPatchUpdate: z.ZodType = z.object({
  "startDate": z.string().nullish(),
  "endDate": z.string().nullish(),
});

const CostControlAdditionalInfoFilterUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "operator": z.literal("In").nullish(),
  "values": z.array(z.string()).nullish(),
});

const CostControlFilterUpdate: z.ZodType = z.object({
  "additionalInfo": CostControlAdditionalInfoFilterUpdate.nullish(),
  "and": z.array(z.lazy(() => CostControlFilterUpdate)).nullish(),
});

const CostControlNotificationPatchUpdate: z.ZodType = z.object({
  "eventGridConnectionId": z.string().nullish(),
  "thresholdType": z.string().nullish(),
  "threshold": z.number().nullish(),
  "enabled": z.boolean().nullish(),
  "operator": z.literal("GreaterThanOrEqualTo").nullish(),
});

const CostControlActionPatchUpdate: z.ZodType = z.object({
  "type": z.literal("Block").nullish(),
  "thresholdType": z.string().nullish(),
  "threshold": z.number().nullish(),
  "operator": z.literal("GreaterThanOrEqualTo").nullish(),
});

const CostControlProviderPropertiesPatchUpdate: z.ZodType = z.object({
  "actions": z.record(
    z.string(),
    CostControlActionPatchUpdate.nullable().nullable(),
  ).nullable().nullish(),
});

const CostControlPatchPropertiesUpdate: z.ZodType = z.object({
  "provider": z.literal("Microsoft.CognitiveServices").nullish(),
  "grouping": z.array(CostControlGroupingUpdate).nullish(),
  "category": z.string().nullish(),
  "amount": z.number().nullish(),
  "timeGrain": z.string().nullish(),
  "timePeriod": CostControlTimePeriodPatchUpdate.nullish(),
  "filter": CostControlFilterUpdate.nullable().nullish(),
  "notifications": z.record(
    z.string(),
    CostControlNotificationPatchUpdate.nullable().nullable(),
  ).nullable().nullish(),
  "providerProperties": CostControlProviderPropertiesPatchUpdate.nullable()
    .nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const CostControlGrouping: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The built-in attribute to group by. project is available only for account-owned controls.",
  ).nullish(),
  "type": z.literal("AdditionalInfoKey").describe(
    "The grouping kind. Only `AdditionalInfoKey` is supported.",
  ).nullish(),
});

const CostControlTimePeriod: z.ZodType = z.looseObject({
  "startDate": z.string().describe(
    "The inclusive UTC start, encoded as an ISO 8601 timestamp ending in Z with up to seven fractional digits.",
  ).nullish(),
  "endDate": z.string().describe(
    "The exclusive UTC end, later than startDate, encoded as an ISO 8601 timestamp ending in Z with up to seven fractional digits.",
  ).nullish(),
});

const CostControlAdditionalInfoFilter: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The built-in attribute: agent, sessionId, project, deployment, or tokenType.\nResource selectors use owner-scoped short names, not Azure resource IDs. Agent selections require an explicit project filter selecting exactly one project; multiple agents in that project are supported.\nA project-owned control can select only its owning project. Project, agent, and deployment values must be plain names of 1-64 characters without leading or trailing whitespace, control characters, path/query/fragment separators, percent signs, or . and .. path segments.\ntokenType accepts input, output, or both for a Tokens budget; omission measures overall tokens.",
  ).nullish(),
  "operator": z.literal("In").describe(
    "The comparison operator.`In` is supported.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "One or more nonempty, non-whitespace strings to match. There is no per-condition value-count limit; the serialized cost-control definition must not exceed 32 KiB.",
  ).nullish(),
});

const CostControlFilter: z.ZodType = z.looseObject({
  "additionalInfo": CostControlAdditionalInfoFilter.describe(
    "A single additional-info condition. Must not be combined with `and` on the same filter object.",
  ).nullish(),
  "and": z.array(z.lazy(() => CostControlFilter)).describe(
    "A conjunction of at least two conditions. Must not be combined with `additionalInfo` on the same filter object.",
  ).nullish(),
});

const CostControlNotification: z.ZodType = z.looseObject({
  "eventGridConnectionId": z.string().describe(
    "The full resource ID of the Cognitive Services Event Grid connection used to publish this notification.",
  ).nullish(),
  "thresholdType": z.string().describe(
    "Whether threshold is a percentage of amount or an absolute value in the budget's unit.",
  ).nullish(),
  "threshold": z.number().describe(
    "The positive threshold. Percentages cannot exceed 100; absolute thresholds cannot exceed amount and must be whole numbers for Tokens budgets.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Whether this notification is enabled. Disabled notifications remain configured but do not publish alerts.",
  ).nullish(),
  "operator": z.literal("GreaterThanOrEqualTo").describe(
    "The threshold comparison. Only `GreaterThanOrEqualTo` is supported.",
  ).nullish(),
});

const CostControlAction: z.ZodType = z.looseObject({
  "type": z.literal("Block").describe(
    "The enforcement action. Only `Block` is supported.",
  ).nullish(),
  "thresholdType": z.string().describe(
    "Whether threshold is a percentage of amount or an absolute value in the budget's unit.",
  ).nullish(),
  "threshold": z.number().describe(
    "The positive threshold. Percentages cannot exceed 100; absolute thresholds cannot exceed amount and must be whole numbers for Tokens budgets.",
  ).nullish(),
  "operator": z.literal("GreaterThanOrEqualTo").describe(
    "The threshold comparison. Only `GreaterThanOrEqualTo` is supported.",
  ).nullish(),
});

const CostControlProviderProperties: z.ZodType = z.looseObject({
  "actions": z.record(z.string(), CostControlAction.nullable()).describe(
    "Blocking actions keyed by nonempty, case-insensitively unique names.\nPUT and the complete merged PATCH result may contain at most one Block action, independently of the notification limit.\nOmission on creation creates no blocking actions.",
  ).nullish(),
});

const CostControlProperties: z.ZodType = z.looseObject({
  "provider": z.literal("Microsoft.CognitiveServices").describe(
    "The resource provider for this budget. Omission selects Microsoft.CognitiveServices; responses return that value.",
  ).nullish(),
  "grouping": z.array(CostControlGrouping).describe(
    "Optional additional partitioning of consumption. Omission or an empty array uses one counter for the owning account or Foundry project.\nResponses omit owner-default grouping. A project-owned control cannot explicitly group by project.",
  ).nullish(),
  "category": z.string().describe(
    "Whether the budget measures estimated cost in United States dollars or token consumption. This category cannot be changed after creation.",
  ).nullish(),
  "amount": z.number().describe(
    "The positive budget amount, measured in United States dollars for the Cost category or in tokens for the Tokens category.\nToken amounts must be whole numbers.",
  ).nullish(),
  "timeGrain": z.string().describe(
    "The calendar-aligned UTC interval at which consumption counters renew within the validity window.",
  ).nullish(),
  "timePeriod": CostControlTimePeriod.describe(
    "The finite UTC validity window during which the control applies.",
  ).nullish(),
  "filter": CostControlFilter.describe(
    "Optional traffic selection. Omission selects all eligible traffic within the owner's scope.",
  ).nullish(),
  "notifications": z.record(z.string(), CostControlNotification.nullable())
    .describe(
      "Alert notifications keyed by nonempty, case-insensitively unique names. Each notification supplies its own Event Grid connection.\nPUT and the complete merged PATCH result may contain at most one notification, including disabled notifications.\nOmission on creation creates no notifications.",
    ).nullish(),
  "providerProperties": CostControlProviderProperties.describe(
    "Optional provider-specific enforcement settings. Omission creates no blocking actions.",
  ).nullish(),
});

const ProjectCostControl: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The cost-control name. Names contain 1-63 ASCII letters, numbers, underscores, or hyphens, including a leading underscore or hyphen.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CostControlProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "etag": z.string().describe(
    "The opaque entity tag used for optimistic concurrency.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CostControlPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": CostControlPatchPropertiesUpdate.nullable().nullish(),
});

const REQUIRED: string[] = [];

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
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the account-project-cost-control (path parameter costControlName).",
  ).optional(),
  "properties": z.union([
    CostControlPropertiesInput,
    CostControlPatchPropertiesInput.nullable(),
  ]).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.CognitiveServices/accounts/projects/costControls. Registered at `@swamp/azure/cognitiveservices/account-project-cost-control`. */
export const model = {
  type: "@swamp/azure/cognitiveservices/account-project-cost-control",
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
        "Microsoft.CognitiveServices/accounts/projects/costControls as last read from Azure",
      schema: ProjectCostControl,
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
        "A account-project-cost-control found by list, named from its ARM ID",
      schema: ProjectCostControl,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-project-cost-control, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "Proceeds only if the current entity tag matches this value.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Proceeds only if the current entity tag does not match this value. Use * to create only if absent.",
        ).optional(),
      }),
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
        "Gets a project-owned cost control and its representation entity tag.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-project-cost-control is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a Foundry project cost control. Omitting properties returns HTTP 400; setting properties to null or an empty object ({}) resets optional settings while preserving required budget properties.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "Proceeds only if the current entity tag matches this value.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a project-owned cost control.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "Proceeds only if the current entity tag matches this value.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-project-cost-control resources; each is stored as an item named from its ARM ID. Operations: list.",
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
