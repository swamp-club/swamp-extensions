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

// Auto-generated extension model for @swamp/azure/carbon/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Carbon operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "queryCarbonEmissionReportsByBillingAccount": {
    "verb": "POST",
    "path": "/{scope}/providers/Microsoft.Carbon/carbonEmissionReports",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "reportType",
        "wire": "reportType",
      },
      {
        "arg": "dateRange",
        "wire": "dateRange",
      },
      {
        "arg": "subscriptionList",
        "wire": "subscriptionList",
      },
      {
        "arg": "resourceTypeList",
        "wire": "resourceTypeList",
      },
      {
        "arg": "locationList",
        "wire": "locationList",
      },
      {
        "arg": "carbonScopeList",
        "wire": "carbonScopeList",
      },
      {
        "arg": "categoryType",
        "wire": "categoryType",
      },
      {
        "arg": "topItems",
        "wire": "topItems",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
      {
        "arg": "sortDirection",
        "wire": "sortDirection",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "queryCarbonEmissionReports": {
    "verb": "POST",
    "path": "/providers/Microsoft.Carbon/carbonEmissionReports",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "reportType",
        "wire": "reportType",
      },
      {
        "arg": "dateRange",
        "wire": "dateRange",
      },
      {
        "arg": "subscriptionList",
        "wire": "subscriptionList",
      },
      {
        "arg": "resourceGroupUrlList",
        "wire": "resourceGroupUrlList",
      },
      {
        "arg": "resourceTypeList",
        "wire": "resourceTypeList",
      },
      {
        "arg": "locationList",
        "wire": "locationList",
      },
      {
        "arg": "carbonScopeList",
        "wire": "carbonScopeList",
      },
      {
        "arg": "categoryType",
        "wire": "categoryType",
      },
      {
        "arg": "topItems",
        "wire": "topItems",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
      {
        "arg": "sortDirection",
        "wire": "sortDirection",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2025-04-01",
    ],
  },
  "queryCarbonEmissionDataAvailableDateRange": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Carbon/queryCarbonEmissionDataAvailableDateRange",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2025-04-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "queryCarbonEmissionReportsByBillingAccount": {
    "provider": "Microsoft.Carbon",
    "resourceType": "carbonEmissionReports",
    "instancePath": "/providers/Microsoft.Carbon/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "queryCarbonEmissionReports": {
    "provider": "Microsoft.Carbon",
    "resourceType": "carbonEmissionReports",
    "instancePath": "/providers/Microsoft.Carbon/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-05-01-preview",
      "2025-04-01",
    ],
    "fieldVersions": [],
  },
  "queryCarbonEmissionDataAvailableDateRange": {
    "provider": "Microsoft.Carbon",
    "resourceType": "queryCarbonEmissionDataAvailableDateRange",
    "instancePath": "/providers/Microsoft.Carbon/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-05-01-preview",
      "2025-04-01",
    ],
    "fieldVersions": [],
  },
};

const DateRangeInput = z.object({
  "start": z.string().describe(
    "Start date parameter in yyyy-MM-01 format. Only the first day of each month is accepted.",
  ),
  "end": z.string().describe(
    "End date parameter in yyyy-MM-01 format. Only the first day of each month is accepted.",
  ),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
});

/** Swamp extension model for Microsoft.Carbon operations. Registered at `@swamp/azure/carbon/provider`. */
export const model = {
  type: "@swamp/azure/carbon/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.24.1",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "queryCarbonEmissionReportsByBillingAccount": {
      description:
        "API for Carbon Emissions Reports scoped to a billing account.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "reportType": z.union([
          z.string(),
          z.literal("OverallSummaryReport"),
          z.literal("MonthlySummaryReport"),
          z.literal("TopItemsSummaryReport"),
          z.literal("TopItemsMonthlySummaryReport"),
          z.literal("ItemDetailsReport"),
        ]).describe(
          "The ReportType requested for carbon emissions data. Required. Specifies how data is aggregated and displayed in the output, as explained in the ReportTypeEnum. Known values: OverallSummaryReport, MonthlySummaryReport, TopItemsSummaryReport, TopItemsMonthlySummaryReport, ItemDetailsReport.",
        ).nullish(),
        "dateRange": DateRangeInput.describe(
          "The start and end dates for carbon emissions data. Required. For ItemDetailsReport and TopItemsSummaryReport, only one month of data is supported at a time, so start and end dates should be equal within DateRange (e.g., start: 2024-06-01 and end: 2024-06-01).",
        ).nullish(),
        "subscriptionList": z.array(z.string()).describe(
          "List of subscription IDs for which carbon emissions data is requested. Optional. Each subscription ID should be in lowercase format. If not provided, data for all subscriptions under the billing account will be returned.",
        ).nullish(),
        "resourceTypeList": z.array(z.string()).describe(
          "List of resource types for carbon emissions data. Optional. Each resource type should be specified in lowercase, following the format 'microsoft.{service}/{resourceType}', e.g., 'microsoft.storage/storageaccounts'.",
        ).nullish(),
        "locationList": z.array(z.string()).describe(
          "List of Azure regions for carbon emissions data, such as 'eastus'. Lowercase display names such as 'east us' are also accepted. Optional.",
        ).nullish(),
        "carbonScopeList": z.array(z.string()).describe(
          "List of carbon emission scopes. Required. Accepts one or more values from EmissionScopeEnum (e.g., Scope1, Scope2, Scope3) in list form. The output will include the total emissions for the specified scopes.",
        ).nullish(),
        "categoryType": z.string().describe(
          "Specifies the category type for which to retrieve top-emitting items. Known values: Subscription, Location, ResourceType.",
        ).nullish(),
        "topItems": z.number().int().describe(
          "The number of top items to return, based on emissions. This value must be between 1 and 10.",
        ).nullish(),
        "pageSize": z.number().int().describe(
          "Number of items to return in one request, max value is 5000.",
        ).nullish(),
        "skipToken": z.string().describe(
          "Pagination token for fetching the next page of data. Optional.",
        ).nullish(),
        "orderBy": z.string().describe(
          "The column name to order the results by. Select a supported billing account column. Known values: ItemName, LatestMonthEmissions, PreviousMonthEmissions, MonthOverMonthEmissionsChangeRatio, MonthlyEmissionsChangeValue.",
        ).nullish(),
        "sortDirection": z.string().describe(
          "Sort direction. Known values: Desc, Asc.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["queryCarbonEmissionReportsByBillingAccount"],
          OPS["queryCarbonEmissionReportsByBillingAccount"],
          "queryCarbonEmissionReportsByBillingAccount",
          args,
          false,
        ),
    },
    "queryCarbonEmissionReports": {
      description: "API for Carbon Emissions Reports",
      arguments: z.object({
        "reportType": z.union([
          z.string(),
          z.literal("OverallSummaryReport"),
          z.literal("MonthlySummaryReport"),
          z.literal("TopItemsSummaryReport"),
          z.literal("TopItemsMonthlySummaryReport"),
          z.literal("ItemDetailsReport"),
        ]).describe(
          "The ReportType requested for carbon emissions data. Required. Specifies how data is aggregated and displayed in the output, as explained in the ReportTypeEnum. Known values: OverallSummaryReport, MonthlySummaryReport, TopItemsSummaryReport, TopItemsMonthlySummaryReport, ItemDetailsReport.",
        ).nullish(),
        "dateRange": DateRangeInput.describe(
          "The start and end dates for carbon emissions data. Required. For ItemDetailsReport and TopItemsSummaryReport, only one month of data is supported at a time, so start and end dates should be equal within DateRange (e.g., start: 2024-06-01 and end: 2024-06-01).",
        ).nullish(),
        "subscriptionList": z.array(z.string()).describe(
          "List of subscription IDs for which carbon emissions data is requested. Required. Each subscription ID should be in lowercase format. The max length of list is 100.",
        ).nullish(),
        "resourceGroupUrlList": z.array(z.string()).describe(
          "List of resource group URLs for carbon emissions data. Optional. Each URL must follow the format '/subscriptions/{subscriptionId}/resourcegroups/{resourceGroup}', and should be in all lowercase.",
        ).nullish(),
        "resourceTypeList": z.array(z.string()).describe(
          "List of resource types for carbon emissions data. Optional. Each resource type should be specified in lowercase, following the format 'microsoft.{service}/{resourceType}', e.g., 'microsoft.storage/storageaccounts'.",
        ).nullish(),
        "locationList": z.array(z.string()).describe(
          "List of Azure regions for carbon emissions data, such as 'eastus'. Lowercase display names such as 'east us' are also accepted. Optional.",
        ).nullish(),
        "carbonScopeList": z.array(z.string()).describe(
          "List of carbon emission scopes. Required. Accepts one or more values from EmissionScopeEnum (e.g., Scope1, Scope2, Scope3) in list form. The output will include the total emissions for the specified scopes.",
        ).nullish(),
        "categoryType": z.string().describe(
          "Specifies the category type for which to retrieve top-emitting items. See supported values defined in CategoryTypeEnum. Known values: Subscription, ResourceGroup, Location, Resource, ResourceType.",
        ).nullish(),
        "topItems": z.number().int().describe(
          "The number of top items to return, based on emissions. This value must be between 1 and 10.",
        ).nullish(),
        "orderBy": z.string().describe(
          "The column name to order the results by. See supported values in OrderByColumnEnum. Known values: ItemName, LatestMonthEmissions, PreviousMonthEmissions, MonthOverMonthEmissionsChangeRatio, MonthlyEmissionsChangeValue, ResourceGroup.",
        ).nullish(),
        "sortDirection": z.string().describe(
          "Direction for sorting results. See supported values in SortDirectionEnum. Known values: Desc, Asc.",
        ).nullish(),
        "pageSize": z.number().int().describe(
          "Number of items to return in one request, max value is 5000.",
        ).nullish(),
        "skipToken": z.string().describe(
          "Pagination token for fetching the next page of data. This token is nullable and will be returned in the previous response if additional data pages are available.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["queryCarbonEmissionReports"],
          OPS["queryCarbonEmissionReports"],
          "queryCarbonEmissionReports",
          args,
          false,
        ),
    },
    "queryCarbonEmissionDataAvailableDateRange": {
      description: "API for query carbon emission data available date range",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["queryCarbonEmissionDataAvailableDateRange"],
          OPS["queryCarbonEmissionDataAvailableDateRange"],
          "queryCarbonEmissionDataAvailableDateRange",
          args,
          false,
        ),
    },
  },
};
