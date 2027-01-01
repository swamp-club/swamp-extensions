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

// Auto-generated extension model for @swamp/azure/costmanagement/reportconfig
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/reportconfigs.
 *
 * Gets the report config for a resource group under a subscription by report config name.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/reportconfigs/{reportConfigName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-05-31",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/reportconfigs/{reportConfigName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-05-31",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/reportconfigs/{reportConfigName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-05-31",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "reportconfigs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/reportconfigs/{reportConfigName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "reportConfigName": "name",
    },
    "knownApiVersions": [
      "2018-05-31",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ReportConfigRecurrencePeriodInput: z.ZodType = z.object({
  "from": z.string().describe("The start date of recurrence."),
  "to": z.string().describe(
    "The end date of recurrence. If not provided, we default this to 10 years from the start date.",
  ).nullish(),
});

const ReportConfigScheduleInput: z.ZodType = z.object({
  "status": z.string().describe(
    "The status of the schedule. Whether active or not. If inactive, the report's scheduled execution is paused. Known values: Active, Inactive.",
  ).nullish(),
  "recurrence": z.string().describe(
    "The schedule recurrence. Known values: Daily, Weekly, Monthly, Annually.",
  ),
  "recurrencePeriod": ReportConfigRecurrencePeriodInput.describe(
    "Has start and end date of the recurrence. The start date must be in future. If present, the end date must be greater than start date.",
  ),
});

const ReportConfigDeliveryDestinationInput: z.ZodType = z.object({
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

const ReportConfigDeliveryInfoInput: z.ZodType = z.object({
  "destination": ReportConfigDeliveryDestinationInput.describe(
    "Has destination for the report being delivered.",
  ),
});

const ReportConfigTimePeriodInput: z.ZodType = z.object({
  "from": z.string().describe("The start date to pull data from."),
  "to": z.string().describe("The end date to pull data to."),
});

const ReportConfigDatasetConfigurationInput: z.ZodType = z.object({
  "columns": z.array(z.string()).describe(
    "Array of column names to be included in the report. Any valid report column name is allowed. If not provided, then report includes all columns.",
  ).nullish(),
});

const ReportConfigAggregationInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the column to aggregate."),
  "function": z.string().describe(
    "The name of the aggregation function to use. Known values: Sum.",
  ),
});

const ReportConfigGroupingInput: z.ZodType = z.object({
  "columnType": z.string().describe(
    "Has type of the column to group. Known values: Tag, Dimension.",
  ),
  "name": z.string().describe("The name of the column to group."),
});

const ReportConfigComparisonExpressionInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the column to use in comparison."),
  "operator": z.string().describe(
    "The operator to use for comparison. Known values: In.",
  ),
  "values": z.array(z.string()).describe(
    "Array of values to use for comparison",
  ),
});

const ReportConfigFilterInput: z.ZodType = z.object({
  "and": z.array(z.lazy(() => ReportConfigFilterInput)).describe(
    'The logical "AND" expression. Must have at least 2 items.',
  ).nullish(),
  "or": z.array(z.lazy(() => ReportConfigFilterInput)).describe(
    'The logical "OR" expression. Must have at least 2 items.',
  ).nullish(),
  "not": z.lazy(() => ReportConfigFilterInput).describe(
    'The logical "NOT" expression.',
  ).nullish(),
  "dimension": ReportConfigComparisonExpressionInput.describe(
    "Has comparison expression for a dimension",
  ).nullish(),
  "tag": ReportConfigComparisonExpressionInput.describe(
    "Has comparison expression for a tag",
  ).nullish(),
});

const ReportConfigDatasetInput: z.ZodType = z.object({
  "granularity": z.string().describe(
    "The granularity of rows in the report. Known values: Daily.",
  ).nullish(),
  "configuration": ReportConfigDatasetConfigurationInput.describe(
    "Has configuration information for the data in the report. The configuration will be ignored if aggregation and grouping are provided.",
  ).nullish(),
  "aggregation": z.record(z.string(), ReportConfigAggregationInput.nullable())
    .describe(
      "Dictionary of aggregation expression to use in the report. The key of each item in the dictionary is the alias for the aggregated column. Report can have up to 2 aggregation clauses.",
    ).nullish(),
  "grouping": z.array(ReportConfigGroupingInput).describe(
    "Array of group by expression to use in the report. Report can have up to 2 group by clauses.",
  ).nullish(),
  "filter": ReportConfigFilterInput.describe(
    "Has filter expression to use in the report.",
  ).nullish(),
});

const ReportConfigDefinitionInput: z.ZodType = z.object({
  "type": z.string().describe("The type of the report. Known values: Usage."),
  "timeframe": z.string().describe(
    "The time frame for pulling data for the report. If custom, then a specific time period must be provided. Known values: WeekToDate, MonthToDate, YearToDate, Custom.",
  ),
  "timePeriod": ReportConfigTimePeriodInput.describe(
    "Has time period for pulling data for the report.",
  ).nullish(),
  "dataset": ReportConfigDatasetInput.describe(
    "Has definition for data in this report config.",
  ).nullish(),
});

const ReportConfigPropertiesInput: z.ZodType = z.object({
  "schedule": ReportConfigScheduleInput.describe(
    "Has schedule information for the report config.",
  ).nullish(),
  "format": z.string().describe(
    "The format of the report being delivered. Known values: Csv.",
  ).nullish(),
  "deliveryInfo": ReportConfigDeliveryInfoInput.describe(
    "Has delivery information for the report config.",
  ),
  "definition": ReportConfigDefinitionInput.describe(
    "Has definition for the report config.",
  ),
});

const ReportConfigRecurrencePeriodCreate: z.ZodType = z.object({
  "from": z.string().nullish(),
  "to": z.string().nullish(),
});

const ReportConfigScheduleCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "recurrence": z.string().nullish(),
  "recurrencePeriod": ReportConfigRecurrencePeriodCreate.nullish(),
});

const ReportConfigDeliveryDestinationCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "container": z.string().nullish(),
  "rootFolderPath": z.string().nullish(),
});

const ReportConfigDeliveryInfoCreate: z.ZodType = z.object({
  "destination": ReportConfigDeliveryDestinationCreate.nullish(),
});

const ReportConfigTimePeriodCreate: z.ZodType = z.object({
  "from": z.string().nullish(),
  "to": z.string().nullish(),
});

const ReportConfigDatasetConfigurationCreate: z.ZodType = z.object({
  "columns": z.array(z.string()).nullish(),
});

const ReportConfigAggregationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "function": z.string().nullish(),
});

const ReportConfigGroupingCreate: z.ZodType = z.object({
  "columnType": z.string().nullish(),
  "name": z.string().nullish(),
});

const ReportConfigComparisonExpressionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const ReportConfigFilterCreate: z.ZodType = z.object({
  "and": z.array(z.lazy(() => ReportConfigFilterCreate)).nullish(),
  "or": z.array(z.lazy(() => ReportConfigFilterCreate)).nullish(),
  "not": z.lazy(() => ReportConfigFilterCreate).nullish(),
  "dimension": ReportConfigComparisonExpressionCreate.nullish(),
  "tag": ReportConfigComparisonExpressionCreate.nullish(),
});

const ReportConfigDatasetCreate: z.ZodType = z.object({
  "granularity": z.string().nullish(),
  "configuration": ReportConfigDatasetConfigurationCreate.nullish(),
  "aggregation": z.record(z.string(), ReportConfigAggregationCreate.nullable())
    .nullish(),
  "grouping": z.array(ReportConfigGroupingCreate).nullish(),
  "filter": ReportConfigFilterCreate.nullish(),
});

const ReportConfigDefinitionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "timeframe": z.string().nullish(),
  "timePeriod": ReportConfigTimePeriodCreate.nullish(),
  "dataset": ReportConfigDatasetCreate.nullish(),
});

const ReportConfigPropertiesCreate: z.ZodType = z.object({
  "schedule": ReportConfigScheduleCreate.nullish(),
  "format": z.string().nullish(),
  "deliveryInfo": ReportConfigDeliveryInfoCreate.nullish(),
  "definition": ReportConfigDefinitionCreate.nullish(),
});

const ReportConfigRecurrencePeriod: z.ZodType = z.looseObject({
  "from": z.string().describe("The start date of recurrence.").nullish(),
  "to": z.string().describe(
    "The end date of recurrence. If not provided, we default this to 10 years from the start date.",
  ).nullish(),
});

const ReportConfigSchedule: z.ZodType = z.looseObject({
  "status": z.string().describe(
    "The status of the schedule. Whether active or not. If inactive, the report's scheduled execution is paused.",
  ).nullish(),
  "recurrence": z.string().describe("The schedule recurrence.").nullish(),
  "recurrencePeriod": ReportConfigRecurrencePeriod.describe(
    "Has start and end date of the recurrence. The start date must be in future. If present, the end date must be greater than start date.",
  ).nullish(),
});

const ReportConfigDeliveryDestination: z.ZodType = z.looseObject({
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

const ReportConfigDeliveryInfo: z.ZodType = z.looseObject({
  "destination": ReportConfigDeliveryDestination.describe(
    "Has destination for the report being delivered.",
  ).nullish(),
});

const ReportConfigTimePeriod: z.ZodType = z.looseObject({
  "from": z.string().describe("The start date to pull data from.").nullish(),
  "to": z.string().describe("The end date to pull data to.").nullish(),
});

const ReportConfigDatasetConfiguration: z.ZodType = z.looseObject({
  "columns": z.array(z.string()).describe(
    "Array of column names to be included in the report. Any valid report column name is allowed. If not provided, then report includes all columns.",
  ).nullish(),
});

const ReportConfigAggregation: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the column to aggregate.").nullish(),
  "function": z.string().describe(
    "The name of the aggregation function to use.",
  ).nullish(),
});

const ReportConfigGrouping: z.ZodType = z.looseObject({
  "columnType": z.string().describe("Has type of the column to group.")
    .nullish(),
  "name": z.string().describe("The name of the column to group.").nullish(),
});

const ReportConfigComparisonExpression: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the column to use in comparison.")
    .nullish(),
  "operator": z.string().describe("The operator to use for comparison.")
    .nullish(),
  "values": z.array(z.string()).describe(
    "Array of values to use for comparison",
  ).nullish(),
});

const ReportConfigFilter: z.ZodType = z.looseObject({
  "and": z.array(z.lazy(() => ReportConfigFilter)).describe(
    'The logical "AND" expression. Must have at least 2 items.',
  ).nullish(),
  "or": z.array(z.lazy(() => ReportConfigFilter)).describe(
    'The logical "OR" expression. Must have at least 2 items.',
  ).nullish(),
  "not": z.lazy(() => ReportConfigFilter).describe(
    'The logical "NOT" expression.',
  ).nullish(),
  "dimension": ReportConfigComparisonExpression.describe(
    "Has comparison expression for a dimension",
  ).nullish(),
  "tag": ReportConfigComparisonExpression.describe(
    "Has comparison expression for a tag",
  ).nullish(),
});

const ReportConfigDataset: z.ZodType = z.looseObject({
  "granularity": z.string().describe("The granularity of rows in the report.")
    .nullish(),
  "configuration": ReportConfigDatasetConfiguration.describe(
    "Has configuration information for the data in the report. The configuration will be ignored if aggregation and grouping are provided.",
  ).nullish(),
  "aggregation": z.record(z.string(), ReportConfigAggregation.nullable())
    .describe(
      "Dictionary of aggregation expression to use in the report. The key of each item in the dictionary is the alias for the aggregated column. Report can have up to 2 aggregation clauses.",
    ).nullish(),
  "grouping": z.array(ReportConfigGrouping).describe(
    "Array of group by expression to use in the report. Report can have up to 2 group by clauses.",
  ).nullish(),
  "filter": ReportConfigFilter.describe(
    "Has filter expression to use in the report.",
  ).nullish(),
});

const ReportConfigDefinition: z.ZodType = z.looseObject({
  "type": z.string().describe("The type of the report.").nullish(),
  "timeframe": z.string().describe(
    "The time frame for pulling data for the report. If custom, then a specific time period must be provided.",
  ).nullish(),
  "timePeriod": ReportConfigTimePeriod.describe(
    "Has time period for pulling data for the report.",
  ).nullish(),
  "dataset": ReportConfigDataset.describe(
    "Has definition for data in this report config.",
  ).nullish(),
});

const ReportConfigProperties: z.ZodType = z.looseObject({
  "schedule": ReportConfigSchedule.describe(
    "Has schedule information for the report config.",
  ).nullish(),
  "format": z.string().describe("The format of the report being delivered.")
    .nullish(),
  "deliveryInfo": ReportConfigDeliveryInfo.describe(
    "Has delivery information for the report config.",
  ).nullish(),
  "definition": ReportConfigDefinition.describe(
    "Has definition for the report config.",
  ).nullish(),
});

const ReportConfig: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ReportConfigProperties.describe(
    "The properties of the report config.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ReportConfigPropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the reportconfig (path parameter reportConfigName).",
  ).optional(),
  "properties": ReportConfigPropertiesInput.describe(
    "The properties of the report config.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CostManagement/reportconfigs. Registered at `@swamp/azure/costmanagement/reportconfig`. */
export const model = {
  type: "@swamp/azure/costmanagement/reportconfig",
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
        "Microsoft.CostManagement/reportconfigs as last read from Azure",
      schema: ReportConfig,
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
        "Create the reportconfig, or converge it to the definition (PUT is idempotent).",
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
        "Gets the report config for a resource group under a subscription by report config name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the reportconfig is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "The operation to delete a report config.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
