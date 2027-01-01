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

// Auto-generated extension model for @swamp/azure/sql/server-database-advisor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/servers/databases/advisors.
 *
 * Database, Server or Elastic Pool Advisor.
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/advisors/{advisorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/advisors/{advisorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2015-05-01-preview",
      "2014-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/advisors/{advisorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2015-05-01-preview",
    ],
  },
  "list:listByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/advisors",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2015-05-01-preview",
      "2014-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "servers/databases/advisors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/advisors/{advisorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "databaseName": "databaseName",
      "advisorName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2015-05-01-preview",
      "2014-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AdvisorPropertiesCreate: z.ZodType = z.object({
  "autoExecuteValue": z.string().nullish(),
});

const AdvisorPropertiesUpdate: z.ZodType = z.object({
  "autoExecuteStatus": z.string().nullish(),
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

const RecommendedActionStateInfo = z.looseObject({
  "currentValue": z.string().describe(
    "Current state the recommended action is in. Some commonly used states are: Active      -> recommended action is active and no action has been taken yet. Pending     -> recommended action is approved for and is awaiting execution. Executing   -> recommended action is being applied on the user database. Verifying   -> recommended action was applied and is being verified of its usefulness by the system. Success     -> recommended action was applied and improvement found during verification. Pending Revert  -> verification found little or no improvement so recommended action is queued for revert or user has manually reverted. Reverting   -> changes made while applying recommended action are being reverted on the user database. Reverted    -> successfully reverted the changes made by recommended action on user database. Ignored     -> user explicitly ignored/discarded the recommended action.",
  ).nullish(),
  "actionInitiatedBy": z.string().describe(
    "Gets who initiated the execution of this recommended action. Possible Value are: User    -> When user explicity notified system to apply the recommended action. System  -> When auto-execute status of this advisor was set to 'Enabled', in which case the system applied it.",
  ).nullish(),
  "lastModified": z.string().describe(
    "Gets the time when the state was last modified",
  ).nullish(),
});

const RecommendedActionImplementationInfo = z.looseObject({
  "method": z.string().describe(
    "Gets the method in which this recommended action can be manually implemented. e.g., TSql, AzurePowerShell.",
  ).nullish(),
  "script": z.string().describe(
    "Gets the manual implementation script. e.g., T-SQL script that could be executed on the database.",
  ).nullish(),
});

const RecommendedActionErrorInfo = z.looseObject({
  "errorCode": z.string().describe(
    "Gets the reason why the recommended action was put to error state. e.g., DatabaseHasQdsOff, IndexAlreadyExists",
  ).nullish(),
  "isRetryable": z.string().describe(
    "Gets whether the error could be ignored and recommended action could be retried. Possible values are: Yes/No",
  ).nullish(),
});

const RecommendedActionImpactRecord = z.looseObject({
  "dimensionName": z.string().describe(
    "Gets the name of the impact dimension. e.g., CPUChange, DiskSpaceChange, NumberOfQueriesAffected.",
  ).nullish(),
  "unit": z.string().describe(
    "Gets the name of the impact dimension. e.g., CPUChange, DiskSpaceChange, NumberOfQueriesAffected.",
  ).nullish(),
  "absoluteValue": z.number().describe(
    "Gets the absolute value of this dimension if applicable. e.g., Number of Queries affected",
  ).nullish(),
  "changeValueAbsolute": z.number().describe(
    "Gets the absolute change in the value of this dimension. e.g., Absolute Disk space change in Megabytes",
  ).nullish(),
  "changeValueRelative": z.number().describe(
    "Gets the relative change in the value of this dimension. e.g., Relative Disk space change in Percentage",
  ).nullish(),
});

const RecommendedActionMetricInfo = z.looseObject({
  "metricName": z.string().describe(
    "Gets the name of the metric. e.g., CPU, Number of Queries.",
  ).nullish(),
  "unit": z.string().describe(
    "Gets the unit in which metric is measured. e.g., DTU, Frequency",
  ).nullish(),
  "timeGrain": z.string().describe(
    "Gets the duration of time interval for the value given by this MetricInfo. e.g., PT1H (1 hour)",
  ).nullish(),
  "startTime": z.string().describe(
    "Gets the start time of time interval given by this MetricInfo.",
  ).nullish(),
  "value": z.number().describe(
    "Gets the value of the metric in the time interval given by this MetricInfo.",
  ).nullish(),
});

const RecommendedActionProperties = z.looseObject({
  "recommendationReason": z.string().describe(
    "Gets the reason for recommending this action. e.g., DuplicateIndex",
  ).nullish(),
  "validSince": z.string().describe(
    "Gets the time since when this recommended action is valid.",
  ).nullish(),
  "lastRefresh": z.string().describe(
    "Gets time when this recommended action was last refreshed.",
  ).nullish(),
  "state": RecommendedActionStateInfo.describe(
    "Gets the info of the current state the recommended action is in.",
  ).nullish(),
  "isExecutableAction": z.boolean().describe(
    "Gets if this recommended action is actionable by user",
  ).nullish(),
  "isRevertableAction": z.boolean().describe(
    "Gets if changes applied by this recommended action can be reverted by user",
  ).nullish(),
  "isArchivedAction": z.boolean().describe(
    "Gets if this recommended action was suggested some time ago but user chose to ignore this and system added a new recommended action again.",
  ).nullish(),
  "executeActionStartTime": z.string().describe(
    "Gets the time when system started applying this recommended action on the user resource. e.g., index creation start time",
  ).nullish(),
  "executeActionDuration": z.string().describe(
    "Gets the time taken for applying this recommended action on user resource. e.g., time taken for index creation",
  ).nullish(),
  "revertActionStartTime": z.string().describe(
    "Gets the time when system started reverting changes of this recommended action on user resource. e.g., time when index drop is executed.",
  ).nullish(),
  "revertActionDuration": z.string().describe(
    "Gets the time taken for reverting changes of this recommended action on user resource. e.g., time taken for dropping the created index.",
  ).nullish(),
  "executeActionInitiatedBy": z.string().describe(
    "Gets if approval for applying this recommended action was given by user/system.",
  ).nullish(),
  "executeActionInitiatedTime": z.string().describe(
    "Gets the time when this recommended action was approved for execution.",
  ).nullish(),
  "revertActionInitiatedBy": z.string().describe(
    "Gets if approval for reverting this recommended action was given by user/system.",
  ).nullish(),
  "revertActionInitiatedTime": z.string().describe(
    "Gets the time when this recommended action was approved for revert.",
  ).nullish(),
  "score": z.number().int().describe(
    "Gets the impact of this recommended action. Possible values are 1 - Low impact, 2 - Medium Impact and 3 - High Impact",
  ).nullish(),
  "implementationDetails": RecommendedActionImplementationInfo.describe(
    "Gets the implementation details of this recommended action for user to apply it manually.",
  ).nullish(),
  "errorDetails": RecommendedActionErrorInfo.describe(
    "Gets the error details if and why this recommended action is put to error state.",
  ).nullish(),
  "estimatedImpact": z.array(RecommendedActionImpactRecord).describe(
    "Gets the estimated impact info for this recommended action e.g., Estimated CPU gain, Estimated Disk Space change",
  ).nullish(),
  "observedImpact": z.array(RecommendedActionImpactRecord).describe(
    "Gets the observed/actual impact info for this recommended action e.g., Actual CPU gain, Actual Disk Space change",
  ).nullish(),
  "timeSeries": z.array(RecommendedActionMetricInfo).describe(
    "Gets the time series info of metrics for this recommended action e.g., CPU consumption time series",
  ).nullish(),
  "linkedObjects": z.array(z.string()).describe(
    "Gets the linked objects, if any.",
  ).nullish(),
  "details": z.record(z.string(), z.string().nullable()).describe(
    "Gets additional details specific to this recommended action.",
  ).nullish(),
});

const RecommendedAction = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of Database Recommended Action.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RecommendedActionProperties.describe("Resource properties.")
    .nullish(),
  "kind": z.string().describe("Resource kind.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
});

const AdvisorProperties = z.looseObject({
  "advisorStatus": z.string().describe(
    "Gets the status of availability of this advisor to customers. Possible values are 'GA', 'PublicPreview', 'LimitedPublicPreview' and 'PrivatePreview'.",
  ).nullish(),
  "autoExecuteStatus": z.string().describe(
    "Gets the auto-execute status (whether to let the system execute the recommendations) of this advisor. Possible values are 'Enabled' and 'Disabled'",
  ).nullish(),
  "autoExecuteStatusInheritedFrom": z.string().describe(
    "Gets the resource from which current value of auto-execute status is inherited. Auto-execute status can be set on (and inherited from) different levels in the resource hierarchy. Possible values are 'Subscription', 'Server', 'ElasticPool', 'Database' and 'Default' (when status is not explicitly set on any level).",
  ).nullish(),
  "recommendationsStatus": z.string().describe(
    "Gets that status of recommendations for this advisor and reason for not having any recommendations. Possible values include, but are not limited to, 'Ok' (Recommendations available),LowActivity (not enough workload to analyze), 'DbSeemsTuned' (Database is doing well), etc.",
  ).nullish(),
  "lastChecked": z.string().describe(
    "Gets the time when the current resource was analyzed for recommendations by this advisor.",
  ).nullish(),
  "recommendedActions": z.array(RecommendedAction).describe(
    "Gets the recommended actions for this advisor.",
  ).nullish(),
});

const Advisor = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Database Advisor.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AdvisorProperties.describe("Resource properties.").nullish(),
  "kind": z.string().describe("Resource kind.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AdvisorPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AdvisorPropertiesUpdate.nullish(),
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
  "serverName": z.string().describe("Path parameter serverName.").optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the server-database-advisor (path parameter advisorName).",
  ).optional(),
  "properties": z.object({
    "autoExecuteValue": z.enum(["Enabled", "Disabled", "Default"]).describe(
      "Gets the auto-execute status (whether to let the system execute the recommendations) of this advisor. Possible values are 'Enabled' and 'Disabled'",
    ).nullish(),
    "autoExecuteStatus": z.enum(["Enabled", "Disabled", "Default"]).describe(
      "Gets the auto-execute status (whether to let the system execute the recommendations) of this advisor. Possible values are 'Enabled' and 'Disabled'",
    ).nullish(),
  }).describe("Resource properties.").nullish(),
});

/** Swamp extension model for Microsoft.Sql/servers/databases/advisors. Registered at `@swamp/azure/sql/server-database-advisor`. */
export const model = {
  type: "@swamp/azure/sql/server-database-advisor",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: create",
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
        "Microsoft.Sql/servers/databases/advisors as last read from Azure",
      schema: Advisor,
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
        "A server-database-advisor found by list, named from its ARM ID",
      schema: Advisor,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the server-database-advisor, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a database advisor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-database-advisor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a database advisor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List server-database-advisor resources; each is stored as an item named from its ARM ID. Operations: listByDatabase.",
      arguments: z.object({
        listOperation: z.enum(["listByDatabase"]).default("listByDatabase")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "The child resources to include in the response.",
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
