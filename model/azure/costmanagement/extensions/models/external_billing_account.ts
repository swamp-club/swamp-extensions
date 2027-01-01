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

// Auto-generated extension model for @swamp/azure/costmanagement/external-billing-account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/externalBillingAccounts.
 *
 * Get a ExternalBillingAccount definition
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.CostManagement/externalBillingAccounts/{externalBillingAccountName}",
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
      "2019-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.CostManagement/externalBillingAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
    ],
  },
  "listByExternalBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.CostManagement/externalBillingAccounts/{externalBillingAccountName}/externalSubscriptions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
    ],
  },
  "usageByExternalBillingAccount": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.CostManagement/externalBillingAccounts/{externalBillingAccountName}/Forecast",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "timeframe",
        "wire": "timeframe",
      },
      {
        "arg": "timePeriod",
        "wire": "timePeriod",
      },
      {
        "arg": "dataset",
        "wire": "dataset",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "externalBillingAccounts",
    "instancePath":
      "/providers/Microsoft.CostManagement/externalBillingAccounts/{externalBillingAccountName}",
    "pathParams": {
      "externalBillingAccountName": "name",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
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
    "Has type of the column to group. Known values: Tag, Dimension.",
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

const ConnectorCollectionErrorInfo: z.ZodType = z.looseObject({
  "errorMessage": z.string().describe("Detailed error message").nullish(),
  "errorInnerMessage": z.string().describe("External Provider error message")
    .nullish(),
  "errorCode": z.string().describe("Short error code").nullish(),
  "errorStartTime": z.string().describe(
    "Time the error started occurring (Last time error occurred in lastChecked)",
  ).nullish(),
});

const ConnectorCollectionInfo: z.ZodType = z.looseObject({
  "lastChecked": z.string().describe(
    "Last time the data acquisition process initiated connecting to the external provider",
  ).nullish(),
  "sourceLastUpdated": z.string().describe(
    "Source timestamp of external data currently available in Azure (eg AWS last processed CUR file timestamp)",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "Last time the external data was updated into Azure",
  ).nullish(),
  "error": ConnectorCollectionErrorInfo.describe(
    "Error information of last collection",
  ).nullish(),
});

const ExternalBillingAccountProperties: z.ZodType = z.looseObject({
  "displayName": z.string().describe("ExternalBillingAccount DisplayName")
    .nullish(),
  "providerBillingAccountId": z.string().describe(
    "Provider BillingAccountId (eg AWS Consolidated Account number)",
  ).nullish(),
  "connectorId": z.string().describe("Underlying ConnectorId").nullish(),
  "collectionInfo": ConnectorCollectionInfo.describe("Collection information")
    .nullish(),
});

const ExternalBillingAccountDefinition: z.ZodType = z.looseObject({
  "id": z.string().describe("ExternalBillingAccount id").nullish(),
  "name": z.string().describe("ExternalBillingAccount name").nullish(),
  "type": z.string().describe("ExternalBillingAccount type").nullish(),
  "kind": z.string().describe("ExternalBillingAccount kind (eg aws)").nullish(),
  "properties": ExternalBillingAccountProperties.describe(
    "ExternalBillingAccount properties",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the external-billing-account (path parameter externalBillingAccountName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.CostManagement/externalBillingAccounts. Registered at `@swamp/azure/costmanagement/external-billing-account`. */
export const model = {
  type: "@swamp/azure/costmanagement/external-billing-account",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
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
        "Microsoft.CostManagement/externalBillingAccounts as last read from Azure",
      schema: ExternalBillingAccountDefinition,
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
        "A external-billing-account found by list, named from its ARM ID",
      schema: ExternalBillingAccountDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a ExternalBillingAccount definition",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the collectionInfo property. By default, collectionInfo is not included.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the external-billing-account is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the collectionInfo property. By default, collectionInfo is not included.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List external-billing-account resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "listByExternalBillingAccount": {
      description:
        "List all ExternalSubscriptions by ExternalBillingAccount definitions",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByExternalBillingAccount"],
          "listByExternalBillingAccount",
          args,
          false,
        ),
    },
    "usageByExternalBillingAccount": {
      description: "Forecast the usage data for external billing account.",
      arguments: z.object({
        "type": z.string().describe(
          "The type of the report. Usage represents actual usage, forecast represents forecasted data and UsageAndForecast represents both usage and forecasted data. Actual usage and forecasted data can be differentiated based on dates. Known values: Usage.",
        ).nullish(),
        "timeframe": z.string().describe(
          "The time frame for pulling data for the report. If custom, then a specific time period must be provided. Known values: WeekToDate, MonthToDate, YearToDate, Custom.",
        ).nullish(),
        "timePeriod": ReportConfigTimePeriodInput.describe(
          "Has time period for pulling data for the report.",
        ).nullish(),
        "dataset": ReportConfigDatasetInput.describe(
          "Has definition for data in this report config.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["usageByExternalBillingAccount"],
          "usageByExternalBillingAccount",
          args,
          true,
        ),
    },
  },
};
