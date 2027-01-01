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

// Auto-generated extension model for @swamp/azure/costmanagement/view
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/views.
 *
 * States and configurations of Cost Analysis.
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
    "path": "/{scope}/providers/Microsoft.CostManagement/views/{viewName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-05-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2020-06-01",
      "2019-11-01",
      "2019-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.CostManagement/views/{viewName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-05-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2020-06-01",
      "2019-11-01",
      "2019-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/{scope}/providers/Microsoft.CostManagement/views/{viewName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-05-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2020-06-01",
      "2019-11-01",
      "2019-04-01-preview",
    ],
  },
  "list:listByScope": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.CostManagement/views",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-05-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2020-06-01",
      "2019-11-01",
      "2019-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "views",
    "instancePath":
      "/{scope}/providers/Microsoft.CostManagement/views/{viewName}",
    "pathParams": {
      "scope": "scope",
      "viewName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-05-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2020-06-01",
      "2019-11-01",
      "2019-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01",
        null,
      ],
      [
        "properties",
        "2019-11-01",
        null,
      ],
      [
        "properties.displayName",
        "2019-11-01",
        null,
      ],
      [
        "properties.scope",
        "2019-11-01",
        null,
      ],
      [
        "properties.modifiedOn",
        "2023-03-01",
        null,
      ],
      [
        "properties.dateRange",
        "2022-10-01",
        null,
      ],
      [
        "properties.query",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.type",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.timeframe",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.timePeriod",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.timePeriod.from",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.timePeriod.to",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.granularity",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.configuration",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.configuration.columns",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.aggregation",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.grouping",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.grouping[].type",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.grouping[].name",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.sorting",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.sorting[].direction",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.sorting[].name",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.filter",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.filter.and",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.filter.or",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.filter.dimensions",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.filter.dimensions.name",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.filter.dimensions.operator",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.filter.dimensions.values",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.filter.tags",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.filter.tags.name",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.filter.tags.operator",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.dataSet.filter.tags.values",
        "2019-11-01",
        null,
      ],
      [
        "properties.query.includeMonetaryCommitment",
        "2021-10-01",
        null,
      ],
      [
        "properties.chart",
        "2019-11-01",
        null,
      ],
      [
        "properties.accumulated",
        "2019-11-01",
        null,
      ],
      [
        "properties.metric",
        "2019-11-01",
        null,
      ],
      [
        "properties.kpis",
        "2019-11-01",
        null,
      ],
      [
        "properties.kpis[].type",
        "2019-11-01",
        null,
      ],
      [
        "properties.kpis[].id",
        "2019-11-01",
        null,
      ],
      [
        "properties.kpis[].enabled",
        "2019-11-01",
        null,
      ],
      [
        "properties.pivots",
        "2019-11-01",
        null,
      ],
      [
        "properties.pivots[].type",
        "2019-11-01",
        null,
      ],
      [
        "properties.pivots[].name",
        "2019-11-01",
        null,
      ],
      [
        "eTag",
        "2019-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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
  "type": z.string().describe(
    "Has type of the column to group. Known values: TagKey, Dimension.",
  ),
  "name": z.string().describe(
    "The name of the column to group. This version supports subscription lowest possible grain.",
  ),
});

const ReportConfigSortingInput: z.ZodType = z.object({
  "direction": z.string().describe(
    "Direction of sort. Known values: Ascending, Descending.",
  ).nullish(),
  "name": z.string().describe("The name of the column to sort."),
});

const ReportConfigComparisonExpressionInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the column to use in comparison."),
  "operator": z.string().describe(
    "The operator to use for comparison. Known values: In, Contains.",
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
  "dimensions": ReportConfigComparisonExpressionInput.describe(
    "Has comparison expression for a dimension",
  ).nullish(),
  "tags": ReportConfigComparisonExpressionInput.describe(
    "Has comparison expression for a tag",
  ).nullish(),
});

const ReportConfigDatasetInput: z.ZodType = z.object({
  "granularity": z.string().describe(
    "The granularity of rows in the report. Known values: Daily, Monthly.",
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
  "sorting": z.array(ReportConfigSortingInput).describe(
    "Array of order by expression to use in the report.",
  ).nullish(),
  "filter": ReportConfigFilterInput.describe(
    "Has filter expression to use in the report.",
  ).nullish(),
});

const ReportConfigDefinitionInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of the report. Usage represents actual usage, forecast represents forecasted data and UsageAndForecast represents both usage and forecasted data. Actual usage and forecasted data can be differentiated based on dates. Known values: Usage.",
  ),
  "timeframe": z.string().describe(
    "The time frame for pulling data for the report. If custom, then a specific time period must be provided. Known values: WeekToDate, MonthToDate, YearToDate, Custom.",
  ),
  "timePeriod": ReportConfigTimePeriodInput.describe(
    "Has time period for pulling data for the report.",
  ).nullish(),
  "dataSet": ReportConfigDatasetInput.describe(
    "Has definition for data in this report config.",
  ).nullish(),
  "includeMonetaryCommitment": z.boolean().describe(
    "If true, report includes monetary commitment.",
  ).nullish(),
});

const KpiPropertiesInput: z.ZodType = z.object({
  "type": z.string().describe(
    "KPI type (Forecast, Budget). Known values: Forecast, Budget.",
  ).nullish(),
  "id": z.string().describe("ID of resource related to metric (budget).")
    .nullish(),
  "enabled": z.boolean().describe("show the KPI in the UI?").nullish(),
});

const PivotPropertiesInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Data type to show in view. Known values: Dimension, TagKey.",
  ).nullish(),
  "name": z.string().describe("Data field to show in view.").nullish(),
});

const ViewPropertiesInput: z.ZodType = z.object({
  "displayName": z.string().describe("User input name of the view. Required.")
    .nullish(),
  "scope": z.string().describe(
    "Cost Management scope to save the view on. This includes 'subscriptions/{subscriptionId}' for subscription scope, 'subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}' for resourceGroup scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}' for Billing Account scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/departments/{departmentId}' for Department scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/enrollmentAccounts/{enrollmentAccountId}' for EnrollmentAccount scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}' for BillingProfile scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/invoiceSections/{invoiceSectionId}' for InvoiceSection scope, 'providers/Microsoft.Management/managementGroups/{managementGroupId}' for Management Group scope, '/providers/Microsoft.CostManagement/externalBillingAccounts/{externalBillingAccountName}' for ExternalBillingAccount scope, and '/providers/Microsoft.CostManagement/externalSubscriptions/{externalSubscriptionName}' for ExternalSubscription scope.",
  ).nullish(),
  "modifiedOn": z.string().describe(
    "Date when the user last modified this view.",
  ).nullish(),
  "dateRange": z.string().describe("Date range of the current view.").nullish(),
  "query": ReportConfigDefinitionInput.describe(
    "Query body configuration. Required.",
  ).nullish(),
  "chart": z.string().describe(
    "Chart type of the main view in Cost Analysis. Required. Known values: Area, Line, StackedColumn, GroupedColumn, Table.",
  ).nullish(),
  "accumulated": z.string().describe(
    "Show costs accumulated over time. Known values: true, false.",
  ).nullish(),
  "metric": z.string().describe(
    "Metric to use when displaying costs. Known values: ActualCost, AmortizedCost, AHUB.",
  ).nullish(),
  "kpis": z.array(KpiPropertiesInput).describe(
    "List of KPIs to show in Cost Analysis UI.",
  ).nullish(),
  "pivots": z.array(PivotPropertiesInput).describe(
    "Configuration of 3 sub-views in the Cost Analysis UI.",
  ).nullish(),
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
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const ReportConfigSortingCreate: z.ZodType = z.object({
  "direction": z.string().nullish(),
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
  "dimensions": ReportConfigComparisonExpressionCreate.nullish(),
  "tags": ReportConfigComparisonExpressionCreate.nullish(),
});

const ReportConfigDatasetCreate: z.ZodType = z.object({
  "granularity": z.string().nullish(),
  "configuration": ReportConfigDatasetConfigurationCreate.nullish(),
  "aggregation": z.record(z.string(), ReportConfigAggregationCreate.nullable())
    .nullish(),
  "grouping": z.array(ReportConfigGroupingCreate).nullish(),
  "sorting": z.array(ReportConfigSortingCreate).nullish(),
  "filter": ReportConfigFilterCreate.nullish(),
});

const ReportConfigDefinitionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "timeframe": z.string().nullish(),
  "timePeriod": ReportConfigTimePeriodCreate.nullish(),
  "dataSet": ReportConfigDatasetCreate.nullish(),
  "includeMonetaryCommitment": z.boolean().nullish(),
});

const KpiPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "id": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const PivotPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const ViewPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "scope": z.string().nullish(),
  "modifiedOn": z.string().nullish(),
  "dateRange": z.string().nullish(),
  "query": ReportConfigDefinitionCreate.nullish(),
  "chart": z.string().nullish(),
  "accumulated": z.string().nullish(),
  "metric": z.string().nullish(),
  "kpis": z.array(KpiPropertiesCreate).nullish(),
  "pivots": z.array(PivotPropertiesCreate).nullish(),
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
  "type": z.string().describe("Has type of the column to group.").nullish(),
  "name": z.string().describe(
    "The name of the column to group. This version supports subscription lowest possible grain.",
  ).nullish(),
});

const ReportConfigSorting: z.ZodType = z.looseObject({
  "direction": z.string().describe("Direction of sort.").nullish(),
  "name": z.string().describe("The name of the column to sort.").nullish(),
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
  "dimensions": ReportConfigComparisonExpression.describe(
    "Has comparison expression for a dimension",
  ).nullish(),
  "tags": ReportConfigComparisonExpression.describe(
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
  "sorting": z.array(ReportConfigSorting).describe(
    "Array of order by expression to use in the report.",
  ).nullish(),
  "filter": ReportConfigFilter.describe(
    "Has filter expression to use in the report.",
  ).nullish(),
});

const ReportConfigDefinition: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "The type of the report. Usage represents actual usage, forecast represents forecasted data and UsageAndForecast represents both usage and forecasted data. Actual usage and forecasted data can be differentiated based on dates.",
  ).nullish(),
  "timeframe": z.string().describe(
    "The time frame for pulling data for the report. If custom, then a specific time period must be provided.",
  ).nullish(),
  "timePeriod": ReportConfigTimePeriod.describe(
    "Has time period for pulling data for the report.",
  ).nullish(),
  "dataSet": ReportConfigDataset.describe(
    "Has definition for data in this report config.",
  ).nullish(),
  "includeMonetaryCommitment": z.boolean().describe(
    "If true, report includes monetary commitment.",
  ).nullish(),
});

const KpiProperties: z.ZodType = z.looseObject({
  "type": z.string().describe("KPI type (Forecast, Budget).").nullish(),
  "id": z.string().describe("ID of resource related to metric (budget).")
    .nullish(),
  "enabled": z.boolean().describe("show the KPI in the UI?").nullish(),
});

const PivotProperties: z.ZodType = z.looseObject({
  "type": z.string().describe("Data type to show in view.").nullish(),
  "name": z.string().describe("Data field to show in view.").nullish(),
});

const ViewProperties: z.ZodType = z.looseObject({
  "displayName": z.string().describe("User input name of the view. Required.")
    .nullish(),
  "scope": z.string().describe(
    "Cost Management scope to save the view on. This includes 'subscriptions/{subscriptionId}' for subscription scope, 'subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}' for resourceGroup scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}' for Billing Account scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/departments/{departmentId}' for Department scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/enrollmentAccounts/{enrollmentAccountId}' for EnrollmentAccount scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}' for BillingProfile scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/invoiceSections/{invoiceSectionId}' for InvoiceSection scope, 'providers/Microsoft.Management/managementGroups/{managementGroupId}' for Management Group scope, '/providers/Microsoft.CostManagement/externalBillingAccounts/{externalBillingAccountName}' for ExternalBillingAccount scope, and '/providers/Microsoft.CostManagement/externalSubscriptions/{externalSubscriptionName}' for ExternalSubscription scope.",
  ).nullish(),
  "createdOn": z.string().describe("Date the user created this view.")
    .nullish(),
  "modifiedOn": z.string().describe(
    "Date when the user last modified this view.",
  ).nullish(),
  "dateRange": z.string().describe("Date range of the current view.").nullish(),
  "currency": z.string().describe("Currency of the current view.").nullish(),
  "query": ReportConfigDefinition.describe(
    "Query body configuration. Required.",
  ).nullish(),
  "chart": z.string().describe(
    "Chart type of the main view in Cost Analysis. Required.",
  ).nullish(),
  "accumulated": z.string().describe("Show costs accumulated over time.")
    .nullish(),
  "metric": z.string().describe("Metric to use when displaying costs.")
    .nullish(),
  "kpis": z.array(KpiProperties).describe(
    "List of KPIs to show in Cost Analysis UI.",
  ).nullish(),
  "pivots": z.array(PivotProperties).describe(
    "Configuration of 3 sub-views in the Cost Analysis UI.",
  ).nullish(),
});

const View: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("View name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ViewProperties.describe("The properties of the view.")
    .nullish(),
  "eTag": z.string().describe(
    "eTag of the resource. To handle concurrent update scenario, this field will be used to determine whether the user is updating the latest version or not.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ViewPropertiesCreate.nullish(),
  "eTag": z.string().nullish(),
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
    "Resource ID this view applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe("Name of the view (path parameter viewName).")
    .optional(),
  "properties": ViewPropertiesInput.describe("The properties of the view.")
    .nullish(),
  "eTag": z.string().describe(
    "eTag of the resource. To handle concurrent update scenario, this field will be used to determine whether the user is updating the latest version or not.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CostManagement/views. Registered at `@swamp/azure/costmanagement/view`. */
export const model = {
  type: "@swamp/azure/costmanagement/view",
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
      description: "Microsoft.CostManagement/views as last read from Azure",
      schema: View,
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
      description: "A view found by list, named from its ARM ID",
      schema: View,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the view, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the view for the defined scope by view name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the view is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "The operation to delete a view.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List view resources; each is stored as an item named from its ARM ID. Operations: listByScope.",
      arguments: z.object({
        listOperation: z.enum(["listByScope"]).default("listByScope")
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
