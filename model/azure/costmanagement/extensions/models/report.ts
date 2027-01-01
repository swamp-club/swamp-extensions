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

// Auto-generated extension model for @swamp/azure/costmanagement/report
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/reports.
 *
 * Gets the report for a resource group under a subscription by report name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/reports/{reportName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/reports/{reportName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/reports/{reportName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-08-01-preview",
    ],
  },
  "executeByResourceGroupName": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/reports/{reportName}/run",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-08-01-preview",
    ],
  },
  "getExecutionHistoryByResourceGroupName": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/reports/{reportName}/runHistory",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "reports",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/reports/{reportName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "reportName": "name",
    },
    "knownApiVersions": [
      "2018-08-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ReportDeliveryDestinationInput: z.ZodType = z.object({
  "resourceId": z.string().describe(
    "The resource id of the storage account where reports will be delivered.",
  ),
  "container": z.string().describe(
    "The name of the container where reports will be uploaded.",
  ),
  "rootFolderPath": z.string().describe(
    "The name of the directory where reports will be uploaded.",
  ).nullish(),
});

const ReportDeliveryInfoInput: z.ZodType = z.object({
  "destination": ReportDeliveryDestinationInput.describe(
    "Has destination for the report being delivered.",
  ),
});

const ReportTimePeriodInput: z.ZodType = z.object({
  "from": z.string().describe("The start date to pull data from."),
  "to": z.string().describe("The end date to pull data to."),
});

const ReportDatasetConfigurationInput: z.ZodType = z.object({
  "columns": z.array(z.string()).describe(
    "Array of column names to be included in the report. Any valid report column name is allowed. If not provided, then report includes all columns.",
  ).nullish(),
});

const ReportAggregationInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the column to aggregate."),
  "function": z.string().describe(
    "The name of the aggregation function to use. Known values: Sum.",
  ),
});

const ReportGroupingInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Has type of the column to group. Known values: Tag, Dimension.",
  ),
  "name": z.string().describe("The name of the column to group."),
});

const ReportComparisonExpressionInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the column to use in comparison."),
  "operator": z.string().describe(
    "The operator to use for comparison. Known values: In.",
  ),
  "values": z.array(z.string()).describe(
    "Array of values to use for comparison",
  ),
});

const ReportFilterInput: z.ZodType = z.object({
  "and": z.array(z.lazy(() => ReportFilterInput)).describe(
    'The logical "AND" expression. Must have at least 2 items.',
  ).nullish(),
  "or": z.array(z.lazy(() => ReportFilterInput)).describe(
    'The logical "OR" expression. Must have at least 2 items.',
  ).nullish(),
  "not": z.lazy(() => ReportFilterInput).describe(
    'The logical "NOT" expression.',
  ).nullish(),
  "dimension": ReportComparisonExpressionInput.describe(
    "Has comparison expression for a dimension",
  ).nullish(),
  "tag": ReportComparisonExpressionInput.describe(
    "Has comparison expression for a tag",
  ).nullish(),
});

const ReportDatasetInput: z.ZodType = z.object({
  "granularity": z.string().describe(
    "The granularity of rows in the report. Known values: Daily, Hourly.",
  ).nullish(),
  "configuration": ReportDatasetConfigurationInput.describe(
    "Has configuration information for the data in the report. The configuration will be ignored if aggregation and grouping are provided.",
  ).nullish(),
  "aggregation": z.record(z.string(), ReportAggregationInput.nullable())
    .describe(
      "Dictionary of aggregation expression to use in the report. The key of each item in the dictionary is the alias for the aggregated column. Report can have up to 2 aggregation clauses.",
    ).nullish(),
  "grouping": z.array(ReportGroupingInput).describe(
    "Array of group by expression to use in the report. Report can have up to 2 group by clauses.",
  ).nullish(),
  "filter": ReportFilterInput.describe(
    "Has filter expression to use in the report.",
  ).nullish(),
});

const ReportDefinitionInput: z.ZodType = z.object({
  "type": z.string().describe("The type of the report. Known values: Usage."),
  "timeframe": z.string().describe(
    "The time frame for pulling data for the report. If custom, then a specific time period must be provided. Known values: WeekToDate, MonthToDate, Custom.",
  ),
  "timePeriod": ReportTimePeriodInput.describe(
    "Has time period for pulling data for the report.",
  ).nullish(),
  "dataset": ReportDatasetInput.describe(
    "Has definition for data in this report.",
  ).nullish(),
});

const ReportRecurrencePeriodInput: z.ZodType = z.object({
  "from": z.string().describe("The start date of recurrence."),
  "to": z.string().describe("The end date of recurrence.").nullish(),
});

const ReportScheduleInput: z.ZodType = z.object({
  "status": z.string().describe(
    "The status of the schedule. Whether active or not. If inactive, the report's scheduled execution is paused. Known values: Active, Inactive.",
  ).nullish(),
  "recurrence": z.string().describe(
    "The schedule recurrence. Known values: Daily, Weekly, Monthly, Annually.",
  ),
  "recurrencePeriod": ReportRecurrencePeriodInput.describe(
    "Has start and end date of the recurrence. The start date must be in future. If present, the end date must be greater than start date.",
  ).nullish(),
});

const ReportPropertiesInput: z.ZodType = z.object({
  "format": z.string().describe(
    "The format of the report being delivered. Known values: Csv.",
  ).nullish(),
  "deliveryInfo": ReportDeliveryInfoInput.describe(
    "Has delivery information for the report.",
  ),
  "definition": ReportDefinitionInput.describe(
    "Has definition for the report.",
  ),
  "schedule": ReportScheduleInput.describe(
    "Has schedule information for the report.",
  ).nullish(),
});

const ReportDeliveryDestinationCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "container": z.string().nullish(),
  "rootFolderPath": z.string().nullish(),
});

const ReportDeliveryInfoCreate: z.ZodType = z.object({
  "destination": ReportDeliveryDestinationCreate.nullish(),
});

const ReportTimePeriodCreate: z.ZodType = z.object({
  "from": z.string().nullish(),
  "to": z.string().nullish(),
});

const ReportDatasetConfigurationCreate: z.ZodType = z.object({
  "columns": z.array(z.string()).nullish(),
});

const ReportAggregationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "function": z.string().nullish(),
});

const ReportGroupingCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const ReportComparisonExpressionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const ReportFilterCreate: z.ZodType = z.object({
  "and": z.array(z.lazy(() => ReportFilterCreate)).nullish(),
  "or": z.array(z.lazy(() => ReportFilterCreate)).nullish(),
  "not": z.lazy(() => ReportFilterCreate).nullish(),
  "dimension": ReportComparisonExpressionCreate.nullish(),
  "tag": ReportComparisonExpressionCreate.nullish(),
});

const ReportDatasetCreate: z.ZodType = z.object({
  "granularity": z.string().nullish(),
  "configuration": ReportDatasetConfigurationCreate.nullish(),
  "aggregation": z.record(z.string(), ReportAggregationCreate.nullable())
    .nullish(),
  "grouping": z.array(ReportGroupingCreate).nullish(),
  "filter": ReportFilterCreate.nullish(),
});

const ReportDefinitionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "timeframe": z.string().nullish(),
  "timePeriod": ReportTimePeriodCreate.nullish(),
  "dataset": ReportDatasetCreate.nullish(),
});

const ReportRecurrencePeriodCreate: z.ZodType = z.object({
  "from": z.string().nullish(),
  "to": z.string().nullish(),
});

const ReportScheduleCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "recurrence": z.string().nullish(),
  "recurrencePeriod": ReportRecurrencePeriodCreate.nullish(),
});

const ReportPropertiesCreate: z.ZodType = z.object({
  "format": z.string().nullish(),
  "deliveryInfo": ReportDeliveryInfoCreate.nullish(),
  "definition": ReportDefinitionCreate.nullish(),
  "schedule": ReportScheduleCreate.nullish(),
});

const ReportDeliveryDestination: z.ZodType = z.looseObject({
  "resourceId": z.string().describe(
    "The resource id of the storage account where reports will be delivered.",
  ).nullish(),
  "container": z.string().describe(
    "The name of the container where reports will be uploaded.",
  ).nullish(),
  "rootFolderPath": z.string().describe(
    "The name of the directory where reports will be uploaded.",
  ).nullish(),
});

const ReportDeliveryInfo: z.ZodType = z.looseObject({
  "destination": ReportDeliveryDestination.describe(
    "Has destination for the report being delivered.",
  ).nullish(),
});

const ReportTimePeriod: z.ZodType = z.looseObject({
  "from": z.string().describe("The start date to pull data from.").nullish(),
  "to": z.string().describe("The end date to pull data to.").nullish(),
});

const ReportDatasetConfiguration: z.ZodType = z.looseObject({
  "columns": z.array(z.string()).describe(
    "Array of column names to be included in the report. Any valid report column name is allowed. If not provided, then report includes all columns.",
  ).nullish(),
});

const ReportAggregation: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the column to aggregate.").nullish(),
  "function": z.string().describe(
    "The name of the aggregation function to use.",
  ).nullish(),
});

const ReportGrouping: z.ZodType = z.looseObject({
  "type": z.string().describe("Has type of the column to group.").nullish(),
  "name": z.string().describe("The name of the column to group.").nullish(),
});

const ReportComparisonExpression: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the column to use in comparison.")
    .nullish(),
  "operator": z.string().describe("The operator to use for comparison.")
    .nullish(),
  "values": z.array(z.string()).describe(
    "Array of values to use for comparison",
  ).nullish(),
});

const ReportFilter: z.ZodType = z.looseObject({
  "and": z.array(z.lazy(() => ReportFilter)).describe(
    'The logical "AND" expression. Must have at least 2 items.',
  ).nullish(),
  "or": z.array(z.lazy(() => ReportFilter)).describe(
    'The logical "OR" expression. Must have at least 2 items.',
  ).nullish(),
  "not": z.lazy(() => ReportFilter).describe('The logical "NOT" expression.')
    .nullish(),
  "dimension": ReportComparisonExpression.describe(
    "Has comparison expression for a dimension",
  ).nullish(),
  "tag": ReportComparisonExpression.describe(
    "Has comparison expression for a tag",
  ).nullish(),
});

const ReportDataset: z.ZodType = z.looseObject({
  "granularity": z.string().describe("The granularity of rows in the report.")
    .nullish(),
  "configuration": ReportDatasetConfiguration.describe(
    "Has configuration information for the data in the report. The configuration will be ignored if aggregation and grouping are provided.",
  ).nullish(),
  "aggregation": z.record(z.string(), ReportAggregation.nullable()).describe(
    "Dictionary of aggregation expression to use in the report. The key of each item in the dictionary is the alias for the aggregated column. Report can have up to 2 aggregation clauses.",
  ).nullish(),
  "grouping": z.array(ReportGrouping).describe(
    "Array of group by expression to use in the report. Report can have up to 2 group by clauses.",
  ).nullish(),
  "filter": ReportFilter.describe("Has filter expression to use in the report.")
    .nullish(),
});

const ReportDefinition: z.ZodType = z.looseObject({
  "type": z.string().describe("The type of the report.").nullish(),
  "timeframe": z.string().describe(
    "The time frame for pulling data for the report. If custom, then a specific time period must be provided.",
  ).nullish(),
  "timePeriod": ReportTimePeriod.describe(
    "Has time period for pulling data for the report.",
  ).nullish(),
  "dataset": ReportDataset.describe("Has definition for data in this report.")
    .nullish(),
});

const ReportRecurrencePeriod: z.ZodType = z.looseObject({
  "from": z.string().describe("The start date of recurrence.").nullish(),
  "to": z.string().describe("The end date of recurrence.").nullish(),
});

const ReportSchedule: z.ZodType = z.looseObject({
  "status": z.string().describe(
    "The status of the schedule. Whether active or not. If inactive, the report's scheduled execution is paused.",
  ).nullish(),
  "recurrence": z.string().describe("The schedule recurrence.").nullish(),
  "recurrencePeriod": ReportRecurrencePeriod.describe(
    "Has start and end date of the recurrence. The start date must be in future. If present, the end date must be greater than start date.",
  ).nullish(),
});

const ReportProperties: z.ZodType = z.looseObject({
  "format": z.string().describe("The format of the report being delivered.")
    .nullish(),
  "deliveryInfo": ReportDeliveryInfo.describe(
    "Has delivery information for the report.",
  ).nullish(),
  "definition": ReportDefinition.describe("Has definition for the report.")
    .nullish(),
  "schedule": ReportSchedule.describe(
    "Has schedule information for the report.",
  ).nullish(),
});

const Report: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ReportProperties.describe("The properties of the report.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ReportPropertiesCreate.nullish(),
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
  "name": z.string().describe("Name of the report (path parameter reportName).")
    .optional(),
  "properties": ReportPropertiesInput.describe("The properties of the report.")
    .nullish(),
});

/** Swamp extension model for Microsoft.CostManagement/reports. Registered at `@swamp/azure/costmanagement/report`. */
export const model = {
  type: "@swamp/azure/costmanagement/report",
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
      description: "Microsoft.CostManagement/reports as last read from Azure",
      schema: Report,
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
        "Create the report, or converge it to the definition (PUT is idempotent).",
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
        "Gets the report for a resource group under a subscription by report name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the report is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "The operation to delete a report.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "executeByResourceGroupName": {
      description: "The operation to execute a report.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["executeByResourceGroupName"],
          "executeByResourceGroupName",
          args,
          true,
        ),
    },
    "getExecutionHistoryByResourceGroupName": {
      description:
        "Gets the execution history of a report for a resource group by report name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getExecutionHistoryByResourceGroupName"],
          "getExecutionHistoryByResourceGroupName",
          args,
          false,
        ),
    },
  },
};
