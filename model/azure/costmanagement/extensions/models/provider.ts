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

// Auto-generated extension model for @swamp/azure/costmanagement/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement operations with no resource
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
  "benefitRecommendationsList": {
    "verb": "GET",
    "path":
      "/{billingScope}/providers/Microsoft.CostManagement/benefitRecommendations",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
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
      "2022-10-01",
    ],
    "pathArgs": {
      "billingScope": "billingScope",
    },
  },
  "alertsList": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.CostManagement/alerts",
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
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "checkNameAvailabilityByScope": {
    "verb": "POST",
    "path": "/{scope}/providers/Microsoft.CostManagement/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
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
      "2022-10-01",
      "2022-06-01-preview",
      "2022-04-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "dimensionsList": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.CostManagement/dimensions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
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
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "exportsList": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.CostManagement/exports",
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
      "2022-10-01",
      "2021-10-01",
      "2021-01-01",
      "2020-12-01-preview",
      "2020-06-01",
      "2019-11-01",
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "usage": {
    "verb": "POST",
    "path": "/{scope}/providers/Microsoft.CostManagement/forecast",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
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
      {
        "arg": "includeActualCost",
        "wire": "includeActualCost",
      },
      {
        "arg": "includeFreshPartialCost",
        "wire": "includeFreshPartialCost",
      },
    ],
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
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "createOperation": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.CostManagement/generateCostDetailsReport",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "metric",
        "wire": "metric",
      },
      {
        "arg": "timePeriod",
        "wire": "timePeriod",
      },
      {
        "arg": "billingPeriod",
        "wire": "billingPeriod",
      },
      {
        "arg": "invoiceId",
        "wire": "invoiceId",
      },
    ],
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
      "2022-10-01",
      "2022-05-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "generateDetailedCostReportCreateOperation": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.CostManagement/generateDetailedCostReport",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "metric",
        "wire": "metric",
      },
      {
        "arg": "timePeriod",
        "wire": "timePeriod",
      },
      {
        "arg": "billingPeriod",
        "wire": "billingPeriod",
      },
      {
        "arg": "invoiceId",
        "wire": "invoiceId",
      },
      {
        "arg": "customerId",
        "wire": "customerId",
      },
    ],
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
      "2022-10-01",
      "2021-10-01",
      "2021-01-01",
      "2020-12-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "insightsGet": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.CostManagement/insights",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-08-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "queryUsage": {
    "verb": "POST",
    "path": "/{scope}/providers/Microsoft.CostManagement/query",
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
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "settingsList": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.CostManagement/settings",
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
      "2022-10-05-preview",
      "2022-10-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "downloadByBillingAccount": {
    "verb": "POST",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/billingPeriods/{billingPeriodName}/providers/Microsoft.CostManagement/pricesheets/default/download",
    "lro": true,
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
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "listByBillingProfileId": {
    "verb": "GET",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.CostManagement/benefitUtilizationSummaries",
    "lro": false,
    "query": [
      {
        "arg": "grainParameter",
        "wire": "grainParameter",
      },
      {
        "arg": "filter",
        "wire": "filter",
      },
    ],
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
      "2022-10-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingProfileId": "billingProfileId",
    },
  },
  "generateByBillingProfile": {
    "verb": "POST",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.CostManagement/generateBenefitUtilizationSummariesReport",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "billingAccountIdArg",
        "wire": "billingAccountId",
      },
      {
        "arg": "billingProfileIdArg",
        "wire": "billingProfileId",
      },
      {
        "arg": "benefitOrderId",
        "wire": "benefitOrderId",
      },
      {
        "arg": "benefitId",
        "wire": "benefitId",
      },
      {
        "arg": "grain",
        "wire": "grain",
      },
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
    ],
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
      "2023-03-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingProfileId": "billingProfileId",
    },
  },
  "byBillingProfileId": {
    "verb": "POST",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.CostManagement/generateReservationDetailsReport",
    "lro": true,
    "query": [
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
      },
    ],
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
      "2019-11-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingProfileId": "billingProfileId",
    },
  },
  "listByDepartment": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/departments/{departmentId}/providers/Microsoft.CostManagement/dimensions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "departmentId": "departmentId",
    },
  },
  "usageByDepartment": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/departments/{departmentId}/providers/Microsoft.CostManagement/Forecast",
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
      "2018-12-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "departmentId": "departmentId",
    },
  },
  "queryUsageByDepartment": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/departments/{departmentId}/providers/Microsoft.CostManagement/Query",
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
      "2018-12-01-preview",
      "2018-08-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "departmentId": "departmentId",
    },
  },
  "listByEnrollmentAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/enrollmentAccounts/{enrollmentAccountId}/providers/Microsoft.CostManagement/dimensions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "enrollmentAccountId": "enrollmentAccountId",
    },
  },
  "usageByEnrollmentAccount": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/enrollmentAccounts/{enrollmentAccountId}/providers/Microsoft.CostManagement/Forecast",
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
      "2018-12-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "enrollmentAccountId": "enrollmentAccountId",
    },
  },
  "queryUsageByEnrollmentAccount": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/enrollmentAccounts/{enrollmentAccountId}/providers/Microsoft.CostManagement/Query",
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
      "2018-12-01-preview",
      "2018-08-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "enrollmentAccountId": "enrollmentAccountId",
    },
  },
  "listByBillingAccountId": {
    "verb": "GET",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/benefitUtilizationSummaries",
    "lro": false,
    "query": [
      {
        "arg": "grainParameter",
        "wire": "grainParameter",
      },
      {
        "arg": "filter",
        "wire": "filter",
      },
    ],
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
      "2022-10-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "costAllocationRulesCheckNameAvailability": {
    "verb": "POST",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/costAllocationRules/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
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
      "2020-03-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "listByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/dimensions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
      "2018-08-01-preview",
      "2018-05-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "usageByBillingAccount": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/Forecast",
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
      "2018-12-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "generateByBillingAccount": {
    "verb": "POST",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/generateBenefitUtilizationSummariesReport",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "billingAccountIdArg",
        "wire": "billingAccountId",
      },
      {
        "arg": "billingProfileId",
        "wire": "billingProfileId",
      },
      {
        "arg": "benefitOrderId",
        "wire": "benefitOrderId",
      },
      {
        "arg": "benefitId",
        "wire": "benefitId",
      },
      {
        "arg": "grain",
        "wire": "grain",
      },
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
    ],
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
      "2023-03-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "byBillingAccountId": {
    "verb": "POST",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/generateReservationDetailsReport",
    "lro": true,
    "query": [
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
      },
    ],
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
      "2019-11-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "queryUsageByBillingAccount": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/Query",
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
      "2018-12-01-preview",
      "2018-08-31",
      "2018-08-01-preview",
      "2018-05-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "reportsListByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/reports",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-08-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "showbackRulesList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/showbackRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "downloadByInvoice": {
    "verb": "POST",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoices/{invoiceName}/providers/Microsoft.CostManagement/pricesheets/default/download",
    "lro": true,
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
      "2022-10-01",
      "2022-02-01-preview",
    ],
    "pathArgs": {
      "billingAccountName": "billingAccountName",
      "billingProfileName": "billingProfileName",
      "invoiceName": "invoiceName",
    },
  },
  "downloadByBillingProfile": {
    "verb": "POST",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/providers/Microsoft.CostManagement/pricesheets/default/download",
    "lro": true,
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
      "2022-10-01",
      "2022-02-01-preview",
    ],
    "pathArgs": {
      "billingAccountName": "billingAccountName",
      "billingProfileName": "billingProfileName",
    },
  },
  "reportsListByDepartment": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/departments/{departmentId}/providers/Microsoft.CostManagement/reports",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-08-01-preview",
    ],
    "pathArgs": {
      "departmentId": "departmentId",
    },
  },
  "listBySavingsPlanOrder": {
    "verb": "GET",
    "path":
      "/providers/microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/providers/Microsoft.CostManagement/benefitUtilizationSummaries",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "grainParameter",
        "wire": "grainParameter",
      },
    ],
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
      "2022-10-01",
    ],
    "pathArgs": {
      "savingsPlanOrderId": "savingsPlanOrderId",
    },
  },
  "generateBySavingsPlanOrderId": {
    "verb": "POST",
    "path":
      "/providers/microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/providers/Microsoft.CostManagement/generateBenefitUtilizationSummariesReport",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "billingAccountId",
        "wire": "billingAccountId",
      },
      {
        "arg": "billingProfileId",
        "wire": "billingProfileId",
      },
      {
        "arg": "benefitOrderId",
        "wire": "benefitOrderId",
      },
      {
        "arg": "benefitId",
        "wire": "benefitId",
      },
      {
        "arg": "grain",
        "wire": "grain",
      },
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
    ],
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
      "2023-03-01",
    ],
    "pathArgs": {
      "savingsPlanOrderId": "savingsPlanOrderId",
    },
  },
  "listBySavingsPlanId": {
    "verb": "GET",
    "path":
      "/providers/microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans/{savingsPlanId}/providers/Microsoft.CostManagement/benefitUtilizationSummaries",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "grainParameter",
        "wire": "grainParameter",
      },
    ],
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
      "2022-10-01",
    ],
    "pathArgs": {
      "savingsPlanOrderId": "savingsPlanOrderId",
      "savingsPlanId": "savingsPlanId",
    },
  },
  "generateBySavingsPlanId": {
    "verb": "POST",
    "path":
      "/providers/microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans/{savingsPlanId}/providers/Microsoft.CostManagement/generateBenefitUtilizationSummariesReport",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "billingAccountId",
        "wire": "billingAccountId",
      },
      {
        "arg": "billingProfileId",
        "wire": "billingProfileId",
      },
      {
        "arg": "benefitOrderId",
        "wire": "benefitOrderId",
      },
      {
        "arg": "benefitId",
        "wire": "benefitId",
      },
      {
        "arg": "grain",
        "wire": "grain",
      },
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
    ],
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
      "2023-03-01",
    ],
    "pathArgs": {
      "savingsPlanOrderId": "savingsPlanOrderId",
      "savingsPlanId": "savingsPlanId",
    },
  },
  "generateByReservationOrderId": {
    "verb": "POST",
    "path":
      "/providers/microsoft.Capacity/reservationorders/{reservationOrderId}/providers/Microsoft.CostManagement/generateBenefitUtilizationSummariesReport",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "billingAccountId",
        "wire": "billingAccountId",
      },
      {
        "arg": "billingProfileId",
        "wire": "billingProfileId",
      },
      {
        "arg": "benefitOrderId",
        "wire": "benefitOrderId",
      },
      {
        "arg": "benefitId",
        "wire": "benefitId",
      },
      {
        "arg": "grain",
        "wire": "grain",
      },
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
    ],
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
      "2023-03-01",
    ],
    "pathArgs": {
      "reservationOrderId": "reservationOrderId",
    },
  },
  "generateByReservationId": {
    "verb": "POST",
    "path":
      "/providers/microsoft.Capacity/reservationorders/{reservationOrderId}/reservations/{reservationId}/providers/Microsoft.CostManagement/generateBenefitUtilizationSummariesReport",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "billingAccountId",
        "wire": "billingAccountId",
      },
      {
        "arg": "billingProfileId",
        "wire": "billingProfileId",
      },
      {
        "arg": "benefitOrderId",
        "wire": "benefitOrderId",
      },
      {
        "arg": "benefitId",
        "wire": "benefitId",
      },
      {
        "arg": "grain",
        "wire": "grain",
      },
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
    ],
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
      "2023-03-01",
    ],
    "pathArgs": {
      "reservationOrderId": "reservationOrderId",
      "reservationId": "reservationId",
    },
  },
  "listExternal": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.CostManagement/{externalCloudProviderType}/{externalCloudProviderId}/alerts",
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
    ],
    "pathArgs": {
      "externalCloudProviderType": "externalCloudProviderType",
      "externalCloudProviderId": "externalCloudProviderId",
    },
  },
  "byExternalCloudProviderType": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.CostManagement/{externalCloudProviderType}/{externalCloudProviderId}/dimensions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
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
    ],
    "pathArgs": {
      "externalCloudProviderType": "externalCloudProviderType",
      "externalCloudProviderId": "externalCloudProviderId",
    },
  },
  "externalCloudProviderUsage": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.CostManagement/{externalCloudProviderType}/{externalCloudProviderId}/forecast",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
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
      {
        "arg": "includeActualCost",
        "wire": "includeActualCost",
      },
      {
        "arg": "includeFreshPartialCost",
        "wire": "includeFreshPartialCost",
      },
    ],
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
    ],
    "pathArgs": {
      "externalCloudProviderType": "externalCloudProviderType",
      "externalCloudProviderId": "externalCloudProviderId",
    },
  },
  "usageByExternalCloudProviderType": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.CostManagement/{externalCloudProviderType}/{externalCloudProviderId}/query",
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
    ],
    "pathArgs": {
      "externalCloudProviderType": "externalCloudProviderType",
      "externalCloudProviderId": "externalCloudProviderId",
    },
  },
  "checkEligibility": {
    "verb": "POST",
    "path": "/providers/Microsoft.CostManagement/checkConnectorEligibility",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "credentialsKey",
        "wire": "credentialsKey",
      },
      {
        "arg": "credentialsSecret",
        "wire": "credentialsSecret",
      },
      {
        "arg": "reportId",
        "wire": "reportId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path": "/providers/Microsoft.CostManagement/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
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
      "2022-10-01",
      "2022-06-01-preview",
      "2022-04-01-preview",
    ],
  },
  "listByManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.CostManagement/dimensions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
    },
  },
  "externalSubscriptionListByManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.CostManagement/externalSubscriptions",
    "lro": false,
    "query": [
      {
        "arg": "$recurse",
        "wire": "$recurse",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
    },
  },
  "updateManagementGroup": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.CostManagement/externalSubscriptions/{externalSubscriptionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-03-01-preview",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
      "externalSubscriptionName": "externalSubscriptionName",
    },
  },
  "usageByManagementGroup": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.CostManagement/Forecast",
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
      "2018-12-01-preview",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
    },
  },
  "queryUsageByManagementGroup": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.CostManagement/Query",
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
      "2018-12-01-preview",
      "2018-08-31",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
    },
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CostManagement/dimensions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
      "2018-08-01-preview",
      "2018-05-31",
    ],
  },
  "estimatePrices": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CostManagement/estimatePrices",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resources",
        "wire": "resources",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "usageBySubscription": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CostManagement/Forecast",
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
      "2018-12-01-preview",
    ],
  },
  "queryUsageBySubscription": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CostManagement/Query",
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
      "2018-12-01-preview",
      "2018-08-31",
      "2018-08-01-preview",
      "2018-05-31",
    ],
  },
  "reportConfigList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CostManagement/reportconfigs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-05-31",
    ],
  },
  "reportsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CostManagement/reports",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-08-01-preview",
    ],
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/dimensions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
      "2018-08-01-preview",
      "2018-05-31",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "usageByResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.CostManagement/Forecast",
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
      "2018-12-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "queryUsageByResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.CostManagement/Query",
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
      "2018-12-01-preview",
      "2018-08-31",
      "2018-08-01-preview",
      "2018-05-31",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "listByResourceGroupName": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/reportconfigs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-05-31",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "reportsListByResourceGroupName": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CostManagement/reports",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-08-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "benefitRecommendationsList": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "benefitRecommendations",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2022-10-01",
    ],
    "fieldVersions": [],
  },
  "alertsList": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "alerts",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    ],
    "fieldVersions": [],
  },
  "checkNameAvailabilityByScope": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2022-10-01",
      "2022-06-01-preview",
      "2022-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "dimensionsList": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "dimensions",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
    "fieldVersions": [],
  },
  "exportsList": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "exports",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2022-10-01",
      "2021-10-01",
      "2021-01-01",
      "2020-12-01-preview",
      "2020-06-01",
      "2019-11-01",
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
    "fieldVersions": [],
  },
  "usage": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "forecast",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    ],
    "fieldVersions": [],
  },
  "createOperation": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "generateCostDetailsReport",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2022-10-01",
      "2022-05-01",
    ],
    "fieldVersions": [],
  },
  "generateDetailedCostReportCreateOperation": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "generateDetailedCostReport",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2022-10-01",
      "2021-10-01",
      "2021-01-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "insightsGet": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "insights",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "queryUsage": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "query",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2019-10-01",
      "2019-09-01",
      "2019-01-01",
    ],
    "fieldVersions": [],
  },
  "settingsList": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "settings",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2022-10-05-preview",
      "2022-10-01-preview",
    ],
    "fieldVersions": [],
  },
  "downloadByBillingAccount": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "pricesheets/default/download",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
    ],
    "fieldVersions": [],
  },
  "listByBillingProfileId": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "benefitUtilizationSummaries",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2022-10-01",
    ],
    "fieldVersions": [],
  },
  "generateByBillingProfile": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "generateBenefitUtilizationSummariesReport",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2023-03-01",
    ],
    "fieldVersions": [],
  },
  "byBillingProfileId": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "generateReservationDetailsReport",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2019-11-01",
    ],
    "fieldVersions": [],
  },
  "listByDepartment": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "dimensions",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
    ],
    "fieldVersions": [],
  },
  "usageByDepartment": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "Forecast",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "queryUsageByDepartment": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "Query",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
    ],
    "fieldVersions": [],
  },
  "listByEnrollmentAccount": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "dimensions",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
    ],
    "fieldVersions": [],
  },
  "usageByEnrollmentAccount": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "Forecast",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "queryUsageByEnrollmentAccount": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "Query",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
    ],
    "fieldVersions": [],
  },
  "listByBillingAccountId": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "benefitUtilizationSummaries",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2022-10-01",
    ],
    "fieldVersions": [],
  },
  "costAllocationRulesCheckNameAvailability": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "costAllocationRules/checkNameAvailability",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2020-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByBillingAccount": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "dimensions",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
      "2018-08-01-preview",
      "2018-05-31",
    ],
    "fieldVersions": [],
  },
  "usageByBillingAccount": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "Forecast",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "generateByBillingAccount": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "generateBenefitUtilizationSummariesReport",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2023-03-01",
    ],
    "fieldVersions": [],
  },
  "byBillingAccountId": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "generateReservationDetailsReport",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2019-11-01",
    ],
    "fieldVersions": [],
  },
  "queryUsageByBillingAccount": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "Query",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
      "2018-08-01-preview",
      "2018-05-31",
    ],
    "fieldVersions": [],
  },
  "reportsListByBillingAccount": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "reports",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "showbackRulesList": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "showbackRules",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "downloadByInvoice": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "pricesheets/default/download",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2022-10-01",
      "2022-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "downloadByBillingProfile": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "pricesheets/default/download",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2022-10-01",
      "2022-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "reportsListByDepartment": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "reports",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "listBySavingsPlanOrder": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "benefitUtilizationSummaries",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2022-10-01",
    ],
    "fieldVersions": [],
  },
  "generateBySavingsPlanOrderId": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "generateBenefitUtilizationSummariesReport",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2023-03-01",
    ],
    "fieldVersions": [],
  },
  "listBySavingsPlanId": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "benefitUtilizationSummaries",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2022-10-01",
    ],
    "fieldVersions": [],
  },
  "generateBySavingsPlanId": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "generateBenefitUtilizationSummariesReport",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2023-03-01",
    ],
    "fieldVersions": [],
  },
  "generateByReservationOrderId": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "generateBenefitUtilizationSummariesReport",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2023-03-01",
    ],
    "fieldVersions": [],
  },
  "generateByReservationId": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "generateBenefitUtilizationSummariesReport",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2023-03-01",
    ],
    "fieldVersions": [],
  },
  "listExternal": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "alerts",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    ],
    "fieldVersions": [],
  },
  "byExternalCloudProviderType": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "dimensions",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    ],
    "fieldVersions": [],
  },
  "externalCloudProviderUsage": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "forecast",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    ],
    "fieldVersions": [],
  },
  "usageByExternalCloudProviderType": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "query",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    ],
    "fieldVersions": [],
  },
  "checkEligibility": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "checkConnectorEligibility",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "checkNameAvailability": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
      "2022-10-01",
      "2022-06-01-preview",
      "2022-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByManagementGroup": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "dimensions",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
    ],
    "fieldVersions": [],
  },
  "externalSubscriptionListByManagementGroup": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "externalSubscriptions",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "updateManagementGroup": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "externalSubscriptions",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "usageByManagementGroup": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "Forecast",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "queryUsageByManagementGroup": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "Query",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "dimensions",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
      "2018-08-01-preview",
      "2018-05-31",
    ],
    "fieldVersions": [],
  },
  "estimatePrices": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "estimatePrices",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
    ],
    "fieldVersions": [],
  },
  "usageBySubscription": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "Forecast",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "queryUsageBySubscription": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "Query",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
      "2018-08-01-preview",
      "2018-05-31",
    ],
    "fieldVersions": [],
  },
  "reportConfigList": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "reportconfigs",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-05-31",
    ],
    "fieldVersions": [],
  },
  "reportsList": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "reports",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "dimensions",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
      "2018-08-01-preview",
      "2018-05-31",
    ],
    "fieldVersions": [],
  },
  "usageByResourceGroup": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "Forecast",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "queryUsageByResourceGroup": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "Query",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-03-01-preview",
      "2018-12-01-preview",
      "2018-08-31",
      "2018-08-01-preview",
      "2018-05-31",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroupName": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "reportconfigs",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-05-31",
    ],
    "fieldVersions": [],
  },
  "reportsListByResourceGroupName": {
    "provider": "Microsoft.CostManagement",
    "resourceType": "reports",
    "instancePath": "/providers/Microsoft.CostManagement/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-08-01-preview",
    ],
    "fieldVersions": [],
  },
};

const ForecastTimePeriodInput: z.ZodType = z.object({
  "from": z.string().describe("The start date to pull data from."),
  "to": z.string().describe("The end date to pull data to."),
});

const ForecastDatasetConfigurationInput: z.ZodType = z.object({
  "columns": z.array(z.string()).describe(
    "Array of column names to be included in the forecast. Any valid forecast column name is allowed. If not provided, then forecast includes all columns.",
  ).nullish(),
});

const ForecastAggregationInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The name of the column to aggregate. Known values: PreTaxCostUSD, Cost, CostUSD, PreTaxCost.",
  ),
  "function": z.string().describe(
    "The name of the aggregation function to use. Known values: Sum.",
  ),
});

const ForecastComparisonExpressionInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the column to use in comparison."),
  "operator": z.string().describe(
    "The operator to use for comparison. Known values: In.",
  ),
  "values": z.array(z.string()).describe(
    "Array of values to use for comparison",
  ),
});

const ForecastFilterInput: z.ZodType = z.object({
  "and": z.array(z.lazy(() => ForecastFilterInput)).describe(
    'The logical "AND" expression. Must have at least 2 items.',
  ).nullish(),
  "or": z.array(z.lazy(() => ForecastFilterInput)).describe(
    'The logical "OR" expression. Must have at least 2 items.',
  ).nullish(),
  "dimensions": ForecastComparisonExpressionInput.describe(
    "Has comparison expression for a dimension",
  ).nullish(),
  "tags": ForecastComparisonExpressionInput.describe(
    "Has comparison expression for a tag",
  ).nullish(),
});

const ForecastDatasetInput: z.ZodType = z.object({
  "granularity": z.string().describe(
    "The granularity of rows in the forecast. Known values: Daily, Monthly.",
  ).nullish(),
  "configuration": ForecastDatasetConfigurationInput.describe(
    "Has configuration information for the data in the export. The configuration will be ignored if aggregation and grouping are provided.",
  ).nullish(),
  "aggregation": z.record(z.string(), ForecastAggregationInput.nullable())
    .describe(
      "Dictionary of aggregation expression to use in the forecast. The key of each item in the dictionary is the alias for the aggregated column. forecast can have up to 2 aggregation clauses.",
    ),
  "filter": ForecastFilterInput.describe(
    "Has filter expression to use in the forecast.",
  ).nullish(),
});

const CostDetailsTimePeriodInput: z.ZodType = z.object({
  "start": z.string().describe(
    "The start date to pull data from. example format 2020-03-15",
  ),
  "end": z.string().describe(
    "The end date to pull data to. example format 2020-03-15",
  ),
});

const GenerateDetailedCostReportTimePeriodInput: z.ZodType = z.object({
  "start": z.string().describe(
    "The start date to pull data from. example format 2020-03-15",
  ),
  "end": z.string().describe(
    "The end date to pull data to. example format 2020-03-15",
  ),
});

const QueryTimePeriodInput: z.ZodType = z.object({
  "from": z.string().describe("The start date to pull data from."),
  "to": z.string().describe("The end date to pull data to."),
});

const QueryDatasetConfigurationInput: z.ZodType = z.object({
  "columns": z.array(z.string()).describe(
    "Array of column names to be included in the query. Any valid query column name is allowed. If not provided, then query includes all columns.",
  ).nullish(),
});

const QueryAggregationInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the column to aggregate."),
  "function": z.string().describe(
    "The name of the aggregation function to use. Known values: Sum.",
  ),
});

const QueryGroupingInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Has type of the column to group. Known values: TagKey, Dimension.",
  ),
  "name": z.string().describe("The name of the column to group."),
});

const QueryComparisonExpressionInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the column to use in comparison."),
  "operator": z.string().describe(
    "The operator to use for comparison. Known values: In.",
  ),
  "values": z.array(z.string()).describe(
    "Array of values to use for comparison",
  ),
});

const QueryFilterInput: z.ZodType = z.object({
  "and": z.array(z.lazy(() => QueryFilterInput)).describe(
    'The logical "AND" expression. Must have at least 2 items.',
  ).nullish(),
  "or": z.array(z.lazy(() => QueryFilterInput)).describe(
    'The logical "OR" expression. Must have at least 2 items.',
  ).nullish(),
  "dimensions": QueryComparisonExpressionInput.describe(
    "Has comparison expression for a dimension",
  ).nullish(),
  "tags": QueryComparisonExpressionInput.describe(
    "Has comparison expression for a tag",
  ).nullish(),
});

const QueryDatasetInput: z.ZodType = z.object({
  "granularity": z.string().describe(
    "The granularity of rows in the query. Known values: Daily, Monthly.",
  ).nullish(),
  "configuration": QueryDatasetConfigurationInput.describe(
    "Has configuration information for the data in the export. The configuration will be ignored if aggregation and grouping are provided.",
  ).nullish(),
  "aggregation": z.record(z.string(), QueryAggregationInput.nullable())
    .describe(
      "Dictionary of aggregation expression to use in the query. The key of each item in the dictionary is the alias for the aggregated column. Query can have up to 2 aggregation clauses.",
    ).nullish(),
  "grouping": z.array(QueryGroupingInput).describe(
    "Array of group by expression to use in the query. Query can have up to 2 group by clauses.",
  ).nullish(),
  "filter": QueryFilterInput.describe(
    "The filter expression to use in the query. Please reference our Query API REST documentation for how to properly format the filter.",
  ).nullish(),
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

const EstimateValueInput: z.ZodType = z.looseObject({
  "kind": z.string().describe(
    "Exact discriminator selecting a supported typed variant. Known values: string, number, boolean, object, array.",
  ),
});

const EstimateNamedValueInput: z.ZodType = z.object({
  "name": z.string().describe(
    "Unique sibling business name, not a customer resource name or a path expression.",
  ),
  "value": EstimateValueInput.describe(
    "Typed value. Null and coercion from another JSON kind are not accepted.",
  ),
});

const EstimateResourceInputInput: z.ZodType = z.object({
  "resourceType": z.string().describe(
    "Supported resource type, matched case-insensitively.",
  ),
  "resourceApiVersion": z.string().describe(
    "Supported source resource API version; the service never evaluates that resource or deploys it.",
  ),
  "inputs": z.array(EstimateNamedValueInput).describe(
    "Two named object inputs: resource (an allowlisted subset of the native ARM resource) and usage (consumption and purchase assumptions). Omitted values are completed only by applicable advertised defaults.",
  ),
});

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
});

/** Swamp extension model for Microsoft.CostManagement operations. Registered at `@swamp/azure/costmanagement/provider`. */
export const model = {
  type: "@swamp/azure/costmanagement/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: downloadByBillingAccount, listByBillingProfileId, generateByBillingProfile, byBillingProfileId, listByDepartment, usageByDepartment, queryUsageByDepartment, listByEnrollmentAccount, usageByEnrollmentAccount, queryUsageByEnrollmentAccount, listByBillingAccountId, costAllocationRulesCheckNameAvailability, listByBillingAccount, usageByBillingAccount, generateByBillingAccount, byBillingAccountId, queryUsageByBillingAccount, reportsListByBillingAccount, showbackRulesList, downloadByInvoice, downloadByBillingProfile, reportsListByDepartment, listBySavingsPlanOrder, generateBySavingsPlanOrderId, listBySavingsPlanId, generateBySavingsPlanId, generateByReservationOrderId, generateByReservationId, listExternal, byExternalCloudProviderType, externalCloudProviderUsage, usageByExternalCloudProviderType, updateManagementGroup",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of a method that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "benefitRecommendationsList": {
      description: "List of recommendations for purchasing savings plan.",
      arguments: z.object({
        "billingScope": z.string().describe("Path parameter billingScope."),
        "$filter": z.string().describe(
          "Can be used to filter benefitRecommendations by: properties/scope with allowed values ['Single', 'Shared'] and default value 'Shared'; and properties/lookBackPeriod with allowed values ['Last7Days', 'Last30Days', 'Last60Days'] and default value 'Last60Days'; properties/term with allowed values ['P1Y', 'P3Y'] and default value 'P3Y'; properties/subscriptionId; properties/resourceGroup",
        ).optional(),
        "$orderby": z.string().describe(
          "May be used to order the recommendations by: properties/armSkuName. For the savings plan, the results are in order by default. There is no need to use this clause.",
        ).optional(),
        "$expand": z.string().describe(
          "May be used to expand the properties by: properties/usage, properties/allRecommendationDetails",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["benefitRecommendationsList"],
          OPS["benefitRecommendationsList"],
          "benefitRecommendationsList",
          args,
          false,
        ),
    },
    "alertsList": {
      description: "Lists the alerts for scope defined.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["alertsList"],
          OPS["alertsList"],
          "alertsList",
          args,
          false,
        ),
    },
    "checkNameAvailabilityByScope": {
      description:
        "Checks availability and correctness of the name for a scheduled action within the given scope.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "name": z.string().describe(
          "The name of the resource for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkNameAvailabilityByScope"],
          OPS["checkNameAvailabilityByScope"],
          "checkNameAvailabilityByScope",
          args,
          false,
        ),
    },
    "dimensionsList": {
      description: "Lists the dimensions by the defined scope.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "$filter": z.string().describe(
          "May be used to filter dimensions by properties/category, properties/usageStart, properties/usageEnd. Supported operators are 'eq','lt', 'gt', 'le', 'ge'.",
        ).optional(),
        "$expand": z.string().describe(
          "May be used to expand the properties/data within a dimension category. By default, data is not included when listing dimensions.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N dimension data.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["dimensionsList"],
          OPS["dimensionsList"],
          "dimensionsList",
          args,
          false,
        ),
    },
    "exportsList": {
      description: "The operation to list all exports at the given scope.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "$expand": z.string().describe(
          "May be used to expand the properties within an export. Currently only 'runHistory' is supported and will return information for the last run of each export.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["exportsList"],
          OPS["exportsList"],
          "exportsList",
          args,
          false,
          "secretResult",
        ),
    },
    "usage": {
      description: "Lists the forecast charges for scope defined.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "$filter": z.string().describe(
          "May be used to filter forecasts by properties/usageDate (Utc time), properties/chargeType or properties/grain. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "type": z.string().describe(
          "The type of the forecast. Known values: Usage, ActualCost, AmortizedCost.",
        ).nullish(),
        "timeframe": z.string().describe(
          "The time frame for pulling data for the forecast. If custom, then a specific time period must be provided. Known values: Custom.",
        ).nullish(),
        "timePeriod": ForecastTimePeriodInput.describe(
          "Has time period for pulling data for the forecast.",
        ).nullish(),
        "dataset": ForecastDatasetInput.describe(
          "Has definition for data in this forecast.",
        ).nullish(),
        "includeActualCost": z.boolean().describe(
          "A boolean determining if actualCost will be included.",
        ).nullish(),
        "includeFreshPartialCost": z.boolean().describe(
          "A boolean determining if FreshPartialCost will be included.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["usage"], OPS["usage"], "usage", args, false),
    },
    "createOperation": {
      description:
        "This API is the replacement for all previously release Usage Details APIs. Request to generate a cost details report for the provided date range, billing period (Only enterprise customers) or Invoice Id asynchronously at a certain scope. The initial call to request a report will return a 202 with a 'Location' and 'Retry-After' header. The 'Location' header will provide the endpoint to poll to get the result of the report generation. The 'Retry-After' provides the duration to wait before polling for the generated report. A call to poll the report operation will provide a 202 response with a 'Location' header if the operation is still in progress. Once the report generation operation completes, the polling endpoint will provide a 200 response along with details on the report blob(s) that are available for download. The details on the file(s) available for download will be available in the polling response body. To Understand cost details (formerly known as usage details) fields found in files ,see https://learn.microsoft.com/en-us/azure/cost-management-billing/automate/understand-usage-details-fields",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "metric": z.string().describe(
          "The type of the detailed report. By default ActualCost is provided Known values: ActualCost, AmortizedCost.",
        ).nullish(),
        "timePeriod": CostDetailsTimePeriodInput.describe(
          "The specific date range of cost details requested for the report. This parameter cannot be used alongside either the invoiceId or billingPeriod parameters. If a timePeriod, invoiceId or billingPeriod parameter is not provided in the request body the API will return the current month's cost. API only allows data to be pulled for 1 month or less and no older than 13 months. If no timePeriod or billingPeriod or invoiceId is provided the API defaults to the open month time period",
        ).nullish(),
        "billingPeriod": z.string().describe(
          "This parameter can be used only by Enterprise Agreement customers. Use the YearMonth(e.g. 202008) format. This parameter cannot be used alongside either the invoiceId or timePeriod parameters. If a timePeriod, invoiceId or billingPeriod parameter is not provided in the request body the API will return the current month's cost.",
        ).nullish(),
        "invoiceId": z.string().describe(
          "This parameter can only be used by Microsoft Customer Agreement customers. Additionally, it can only be used at the Billing Profile or Customer scope. This parameter cannot be used alongside either the billingPeriod or timePeriod parameters. If a timePeriod, invoiceId or billingPeriod parameter is not provided in the request body the API will return the current month's cost.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createOperation"],
          OPS["createOperation"],
          "createOperation",
          args,
          false,
        ),
    },
    "generateDetailedCostReportCreateOperation": {
      description:
        "Generates the detailed cost report for provided date range, billing period(only enterprise customers) or Invoice ID asynchronously at a certain scope. Call returns a 202 with header Azure-Consumption-AsyncOperation providing a link to the operation created. A call on the operation will provide the status and if the operation is completed the blob file where generated detailed cost report is being stored.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "metric": z.string().describe(
          "The type of the detailed report. By default ActualCost is provided Known values: ActualCost, AmortizedCost.",
        ).nullish(),
        "timePeriod": GenerateDetailedCostReportTimePeriodInput.describe(
          "Has time period for pulling data for the cost detailed report. Can only have one of either timePeriod or invoiceId or billingPeriod parameters. If none provided current month cost is provided.",
        ).nullish(),
        "billingPeriod": z.string().describe(
          "Billing period in YearMonth(e.g. 202008) format. Only for legacy enterprise customers can use this. Can only have one of either timePeriod or invoiceId or billingPeriod parameters. If none provided current month cost is provided.",
        ).nullish(),
        "invoiceId": z.string().describe(
          "Invoice ID for Pay-as-you-go and Microsoft Customer Agreement scopes. Can only have one of either timePeriod or invoiceId or billingPeriod parameters. If none provided current month cost is provided.",
        ).nullish(),
        "customerId": z.string().describe(
          "Customer ID for Microsoft Customer Agreement scopes (Invoice Id is also required for this).",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["generateDetailedCostReportCreateOperation"],
          OPS["generateDetailedCostReportCreateOperation"],
          "generateDetailedCostReportCreateOperation",
          args,
          false,
        ),
    },
    "insightsGet": {
      description: "Get cost-related insights for the given scope",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["insightsGet"],
          OPS["insightsGet"],
          "insightsGet",
          args,
          false,
        ),
    },
    "queryUsage": {
      description: "Query the usage data for scope defined.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "type": z.string().describe(
          "The type of the query. Known values: Usage, ActualCost, AmortizedCost, FocusCost, PriceSheet, ReservationTransactions, ReservationRecommendations, ReservationDetails.",
        ).nullish(),
        "timeframe": z.string().describe(
          "The time frame for pulling data for the query. If custom, then a specific time period must be provided. Known values: MonthToDate, BillingMonthToDate, TheLastMonth, TheLastBillingMonth, WeekToDate, Custom, TheCurrentMonth.",
        ).nullish(),
        "timePeriod": QueryTimePeriodInput.describe(
          "Has time period for pulling data for the query.",
        ).nullish(),
        "dataset": QueryDatasetInput.describe(
          "Has definition for data in this query.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["queryUsage"],
          OPS["queryUsage"],
          "queryUsage",
          args,
          false,
        ),
    },
    "settingsList": {
      description: "List all cost management settings in the requested scope.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["settingsList"],
          OPS["settingsList"],
          "settingsList",
          args,
          false,
        ),
    },
    "downloadByBillingAccount": {
      description:
        "Generates the pricesheet for the provided billing period asynchronously based on the Enrollment ID. This is for Enterprise Agreement customers.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["downloadByBillingAccount"],
          OPS["downloadByBillingAccount"],
          "downloadByBillingAccount",
          args,
          false,
        ),
    },
    "listByBillingProfileId": {
      description:
        "Lists savings plan utilization summaries for billing profile. Supported at grain values: 'Daily' and 'Monthly'.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingProfileId": z.string().describe(
          "Path parameter billingProfileId.",
        ),
        "grainParameter": z.string().describe(
          "Grain. Known values: Hourly, Daily, Monthly.",
        ).optional(),
        "filter": z.string().describe(
          "Supports filtering by properties/benefitId, properties/benefitOrderId and properties/usageDate.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByBillingProfileId"],
          OPS["listByBillingProfileId"],
          "listByBillingProfileId",
          args,
          false,
        ),
    },
    "generateByBillingProfile": {
      description:
        "Triggers generation of a benefit utilization summaries report for the provided billing account and billing profile.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingProfileId": z.string().describe(
          "Path parameter billingProfileId.",
        ),
        "billingAccountIdArg": z.string().describe(
          "Billing account the benefit utilization summaries report is for. Required for billing account and billing profile scopes. Not supported for any benefit scopes.",
        ).nullish(),
        "billingProfileIdArg": z.string().describe(
          "Billing profile id the benefit utilization summaries report is for. Required for billing profile scope. Not supported for billing account or any benefit scopes.",
        ).nullish(),
        "benefitOrderId": z.string().describe(
          "Benefit order id the benefit utilization summaries report is for. Required for benefit order and benefit id scopes. Not supported for any billing scopes.",
        ).nullish(),
        "benefitId": z.string().describe(
          "Benefit id the benefit utilization summaries report is for. Required for benefit id scope. Not supported for benefit order or any billing scopes.",
        ).nullish(),
        "grain": z.string().describe(
          "The grain the summaries data is served at in the report. Accepted values are 'Daily' or 'Monthly'. Known values: Hourly, Daily, Monthly.",
        ).nullish(),
        "startDate": z.string().describe(
          "The start date of the summaries data that will be served in the report.",
        ).nullish(),
        "endDate": z.string().describe(
          "The end date of the summaries data that will be served in the report.",
        ).nullish(),
        "kind": z.string().describe(
          "The type of benefit data requested. Required for billing account and billing profile scopes. Implied and not to be passed at benefit scopes. Supported values are Reservation and SavingsPlan Known values: IncludedQuantity, Reservation, SavingsPlan.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["generateByBillingProfile"],
          OPS["generateByBillingProfile"],
          "generateByBillingProfile",
          args,
          false,
          "secretResult",
        ),
    },
    "byBillingProfileId": {
      description:
        "Generates the reservations details report for provided date range asynchronously by billing profile. The Reservation usage details can be viewed by only certain enterprise roles by default. For more details on the roles see, https://docs.microsoft.com/en-us/azure/cost-management-billing/reservations/reservation-utilization#view-utilization-in-the-azure-portal-with-azure-rbac-access",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingProfileId": z.string().describe(
          "Path parameter billingProfileId.",
        ),
        "startDate": z.string().describe("Start Date"),
        "endDate": z.string().describe("End Date"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["byBillingProfileId"],
          OPS["byBillingProfileId"],
          "byBillingProfileId",
          args,
          false,
        ),
    },
    "listByDepartment": {
      description: "Lists the dimensions by Department Id.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "departmentId": z.string().describe("Path parameter departmentId."),
        "$filter": z.string().describe(
          "May be used to filter dimensions by properties/category, properties/usageStart, properties/usageEnd. Supported operators are 'eq','lt', 'gt', 'le', 'ge'.",
        ).optional(),
        "$expand": z.string().describe(
          "May be used to expand the properties/data within a dimension category. By default, data is not included when listing dimensions.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N dimension data.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByDepartment"],
          OPS["listByDepartment"],
          "listByDepartment",
          args,
          false,
        ),
    },
    "usageByDepartment": {
      description: "Forecast the usage data for department.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "departmentId": z.string().describe("Path parameter departmentId."),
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
          RES["usageByDepartment"],
          OPS["usageByDepartment"],
          "usageByDepartment",
          args,
          false,
        ),
    },
    "queryUsageByDepartment": {
      description: "Query the usage data for department.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "departmentId": z.string().describe("Path parameter departmentId."),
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
          RES["queryUsageByDepartment"],
          OPS["queryUsageByDepartment"],
          "queryUsageByDepartment",
          args,
          false,
        ),
    },
    "listByEnrollmentAccount": {
      description: "Lists the dimensions by Enrollment Account Id.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "enrollmentAccountId": z.string().describe(
          "Path parameter enrollmentAccountId.",
        ),
        "$filter": z.string().describe(
          "May be used to filter dimensions by properties/category, properties/usageStart, properties/usageEnd. Supported operators are 'eq','lt', 'gt', 'le', 'ge'.",
        ).optional(),
        "$expand": z.string().describe(
          "May be used to expand the properties/data within a dimension category. By default, data is not included when listing dimensions.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N dimension data.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByEnrollmentAccount"],
          OPS["listByEnrollmentAccount"],
          "listByEnrollmentAccount",
          args,
          false,
        ),
    },
    "usageByEnrollmentAccount": {
      description: "Forecast the usage data for an enrollment account.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "enrollmentAccountId": z.string().describe(
          "Path parameter enrollmentAccountId.",
        ),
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
          RES["usageByEnrollmentAccount"],
          OPS["usageByEnrollmentAccount"],
          "usageByEnrollmentAccount",
          args,
          false,
        ),
    },
    "queryUsageByEnrollmentAccount": {
      description: "Query the usage data for an enrollment account.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "enrollmentAccountId": z.string().describe(
          "Path parameter enrollmentAccountId.",
        ),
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
          RES["queryUsageByEnrollmentAccount"],
          OPS["queryUsageByEnrollmentAccount"],
          "queryUsageByEnrollmentAccount",
          args,
          false,
        ),
    },
    "listByBillingAccountId": {
      description:
        "Lists savings plan utilization summaries for the enterprise agreement scope. Supported at grain values: 'Daily' and 'Monthly'.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "grainParameter": z.string().describe(
          "Grain. Known values: Hourly, Daily, Monthly.",
        ).optional(),
        "filter": z.string().describe(
          "Supports filtering by properties/benefitId, properties/benefitOrderId and properties/usageDate.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByBillingAccountId"],
          OPS["listByBillingAccountId"],
          "listByBillingAccountId",
          args,
          false,
        ),
    },
    "costAllocationRulesCheckNameAvailability": {
      description:
        "Checks availability and correctness of a name for a cost allocation rule",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "name": z.string().describe("Rule name").nullish(),
        "type": z.string().describe(
          "Resource type. This is expected to be Microsoft.CostManagement/costAllocationRules",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["costAllocationRulesCheckNameAvailability"],
          OPS["costAllocationRulesCheckNameAvailability"],
          "costAllocationRulesCheckNameAvailability",
          args,
          false,
        ),
    },
    "listByBillingAccount": {
      description: "Lists the dimensions by billingAccount Id.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "$filter": z.string().describe(
          "May be used to filter dimensions by properties/category, properties/usageStart, properties/usageEnd. Supported operators are 'eq','lt', 'gt', 'le', 'ge'.",
        ).optional(),
        "$expand": z.string().describe(
          "May be used to expand the properties/data within a dimension category. By default, data is not included when listing dimensions.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N dimension data.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByBillingAccount"],
          OPS["listByBillingAccount"],
          "listByBillingAccount",
          args,
          false,
        ),
    },
    "usageByBillingAccount": {
      description: "Forecast the usage data for billing account.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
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
          RES["usageByBillingAccount"],
          OPS["usageByBillingAccount"],
          "usageByBillingAccount",
          args,
          false,
        ),
    },
    "generateByBillingAccount": {
      description:
        "Triggers generation of a benefit utilization summaries report for the provided billing account. This API supports only enrollment accounts.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingAccountIdArg": z.string().describe(
          "Billing account the benefit utilization summaries report is for. Required for billing account and billing profile scopes. Not supported for any benefit scopes.",
        ).nullish(),
        "billingProfileId": z.string().describe(
          "Billing profile id the benefit utilization summaries report is for. Required for billing profile scope. Not supported for billing account or any benefit scopes.",
        ).nullish(),
        "benefitOrderId": z.string().describe(
          "Benefit order id the benefit utilization summaries report is for. Required for benefit order and benefit id scopes. Not supported for any billing scopes.",
        ).nullish(),
        "benefitId": z.string().describe(
          "Benefit id the benefit utilization summaries report is for. Required for benefit id scope. Not supported for benefit order or any billing scopes.",
        ).nullish(),
        "grain": z.string().describe(
          "The grain the summaries data is served at in the report. Accepted values are 'Daily' or 'Monthly'. Known values: Hourly, Daily, Monthly.",
        ).nullish(),
        "startDate": z.string().describe(
          "The start date of the summaries data that will be served in the report.",
        ).nullish(),
        "endDate": z.string().describe(
          "The end date of the summaries data that will be served in the report.",
        ).nullish(),
        "kind": z.string().describe(
          "The type of benefit data requested. Required for billing account and billing profile scopes. Implied and not to be passed at benefit scopes. Supported values are Reservation and SavingsPlan Known values: IncludedQuantity, Reservation, SavingsPlan.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["generateByBillingAccount"],
          OPS["generateByBillingAccount"],
          "generateByBillingAccount",
          args,
          false,
          "secretResult",
        ),
    },
    "byBillingAccountId": {
      description:
        "Generates the reservations details report for provided date range asynchronously based on enrollment id. The Reservation usage details can be viewed only by certain enterprise roles. For more details on the roles see, https://docs.microsoft.com/en-us/azure/cost-management-billing/manage/understand-ea-roles#usage-and-costs-access-by-role",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "startDate": z.string().describe("Start Date"),
        "endDate": z.string().describe("End Date"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["byBillingAccountId"],
          OPS["byBillingAccountId"],
          "byBillingAccountId",
          args,
          false,
        ),
    },
    "queryUsageByBillingAccount": {
      description: "Query the usage data for billing account.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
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
          RES["queryUsageByBillingAccount"],
          OPS["queryUsageByBillingAccount"],
          "queryUsageByBillingAccount",
          args,
          false,
        ),
    },
    "reportsListByBillingAccount": {
      description: "Lists all reports for a billing account.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reportsListByBillingAccount"],
          OPS["reportsListByBillingAccount"],
          "reportsListByBillingAccount",
          args,
          false,
        ),
    },
    "showbackRulesList": {
      description: "Get list all Showback Rules.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["showbackRulesList"],
          OPS["showbackRulesList"],
          "showbackRulesList",
          args,
          false,
        ),
    },
    "downloadByInvoice": {
      description:
        "Gets a URL to download the pricesheet for an invoice. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.",
      arguments: z.object({
        "billingAccountName": z.string().describe(
          "Path parameter billingAccountName.",
        ),
        "billingProfileName": z.string().describe(
          "Path parameter billingProfileName.",
        ),
        "invoiceName": z.string().describe("Path parameter invoiceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["downloadByInvoice"],
          OPS["downloadByInvoice"],
          "downloadByInvoice",
          args,
          false,
        ),
    },
    "downloadByBillingProfile": {
      description:
        "Gets a URL to download the current month's pricesheet for a billing profile. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.",
      arguments: z.object({
        "billingAccountName": z.string().describe(
          "Path parameter billingAccountName.",
        ),
        "billingProfileName": z.string().describe(
          "Path parameter billingProfileName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["downloadByBillingProfile"],
          OPS["downloadByBillingProfile"],
          "downloadByBillingProfile",
          args,
          false,
        ),
    },
    "reportsListByDepartment": {
      description: "Lists all reports for a department.",
      arguments: z.object({
        "departmentId": z.string().describe("Path parameter departmentId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reportsListByDepartment"],
          OPS["reportsListByDepartment"],
          "reportsListByDepartment",
          args,
          false,
        ),
    },
    "listBySavingsPlanOrder": {
      description:
        "Lists the savings plan utilization summaries for daily or monthly grain.",
      arguments: z.object({
        "savingsPlanOrderId": z.string().describe(
          "Path parameter savingsPlanOrderId.",
        ),
        "$filter": z.string().describe(
          "Supports filtering by properties/usageDate.",
        ).optional(),
        "grainParameter": z.string().describe(
          "Grain. Known values: Hourly, Daily, Monthly.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySavingsPlanOrder"],
          OPS["listBySavingsPlanOrder"],
          "listBySavingsPlanOrder",
          args,
          false,
        ),
    },
    "generateBySavingsPlanOrderId": {
      description:
        "Triggers generation of a benefit utilization summaries report for the provided savings plan order.",
      arguments: z.object({
        "savingsPlanOrderId": z.string().describe(
          "Path parameter savingsPlanOrderId.",
        ),
        "billingAccountId": z.string().describe(
          "Billing account the benefit utilization summaries report is for. Required for billing account and billing profile scopes. Not supported for any benefit scopes.",
        ).nullish(),
        "billingProfileId": z.string().describe(
          "Billing profile id the benefit utilization summaries report is for. Required for billing profile scope. Not supported for billing account or any benefit scopes.",
        ).nullish(),
        "benefitOrderId": z.string().describe(
          "Benefit order id the benefit utilization summaries report is for. Required for benefit order and benefit id scopes. Not supported for any billing scopes.",
        ).nullish(),
        "benefitId": z.string().describe(
          "Benefit id the benefit utilization summaries report is for. Required for benefit id scope. Not supported for benefit order or any billing scopes.",
        ).nullish(),
        "grain": z.string().describe(
          "The grain the summaries data is served at in the report. Accepted values are 'Daily' or 'Monthly'. Known values: Hourly, Daily, Monthly.",
        ).nullish(),
        "startDate": z.string().describe(
          "The start date of the summaries data that will be served in the report.",
        ).nullish(),
        "endDate": z.string().describe(
          "The end date of the summaries data that will be served in the report.",
        ).nullish(),
        "kind": z.string().describe(
          "The type of benefit data requested. Required for billing account and billing profile scopes. Implied and not to be passed at benefit scopes. Supported values are Reservation and SavingsPlan Known values: IncludedQuantity, Reservation, SavingsPlan.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["generateBySavingsPlanOrderId"],
          OPS["generateBySavingsPlanOrderId"],
          "generateBySavingsPlanOrderId",
          args,
          false,
          "secretResult",
        ),
    },
    "listBySavingsPlanId": {
      description:
        "Lists the savings plan utilization summaries for daily or monthly grain.",
      arguments: z.object({
        "savingsPlanOrderId": z.string().describe(
          "Path parameter savingsPlanOrderId.",
        ),
        "savingsPlanId": z.string().describe("Path parameter savingsPlanId."),
        "$filter": z.string().describe(
          "Supports filtering by properties/usageDate.",
        ).optional(),
        "grainParameter": z.string().describe(
          "Grain. Known values: Hourly, Daily, Monthly.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySavingsPlanId"],
          OPS["listBySavingsPlanId"],
          "listBySavingsPlanId",
          args,
          false,
        ),
    },
    "generateBySavingsPlanId": {
      description:
        "Triggers generation of a benefit utilization summaries report for the provided savings plan.",
      arguments: z.object({
        "savingsPlanOrderId": z.string().describe(
          "Path parameter savingsPlanOrderId.",
        ),
        "savingsPlanId": z.string().describe("Path parameter savingsPlanId."),
        "billingAccountId": z.string().describe(
          "Billing account the benefit utilization summaries report is for. Required for billing account and billing profile scopes. Not supported for any benefit scopes.",
        ).nullish(),
        "billingProfileId": z.string().describe(
          "Billing profile id the benefit utilization summaries report is for. Required for billing profile scope. Not supported for billing account or any benefit scopes.",
        ).nullish(),
        "benefitOrderId": z.string().describe(
          "Benefit order id the benefit utilization summaries report is for. Required for benefit order and benefit id scopes. Not supported for any billing scopes.",
        ).nullish(),
        "benefitId": z.string().describe(
          "Benefit id the benefit utilization summaries report is for. Required for benefit id scope. Not supported for benefit order or any billing scopes.",
        ).nullish(),
        "grain": z.string().describe(
          "The grain the summaries data is served at in the report. Accepted values are 'Daily' or 'Monthly'. Known values: Hourly, Daily, Monthly.",
        ).nullish(),
        "startDate": z.string().describe(
          "The start date of the summaries data that will be served in the report.",
        ).nullish(),
        "endDate": z.string().describe(
          "The end date of the summaries data that will be served in the report.",
        ).nullish(),
        "kind": z.string().describe(
          "The type of benefit data requested. Required for billing account and billing profile scopes. Implied and not to be passed at benefit scopes. Supported values are Reservation and SavingsPlan Known values: IncludedQuantity, Reservation, SavingsPlan.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["generateBySavingsPlanId"],
          OPS["generateBySavingsPlanId"],
          "generateBySavingsPlanId",
          args,
          false,
          "secretResult",
        ),
    },
    "generateByReservationOrderId": {
      description:
        "Triggers generation of a benefit utilization summaries report for the provided reservation order.",
      arguments: z.object({
        "reservationOrderId": z.string().describe(
          "Path parameter reservationOrderId.",
        ),
        "billingAccountId": z.string().describe(
          "Billing account the benefit utilization summaries report is for. Required for billing account and billing profile scopes. Not supported for any benefit scopes.",
        ).nullish(),
        "billingProfileId": z.string().describe(
          "Billing profile id the benefit utilization summaries report is for. Required for billing profile scope. Not supported for billing account or any benefit scopes.",
        ).nullish(),
        "benefitOrderId": z.string().describe(
          "Benefit order id the benefit utilization summaries report is for. Required for benefit order and benefit id scopes. Not supported for any billing scopes.",
        ).nullish(),
        "benefitId": z.string().describe(
          "Benefit id the benefit utilization summaries report is for. Required for benefit id scope. Not supported for benefit order or any billing scopes.",
        ).nullish(),
        "grain": z.string().describe(
          "The grain the summaries data is served at in the report. Accepted values are 'Daily' or 'Monthly'. Known values: Hourly, Daily, Monthly.",
        ).nullish(),
        "startDate": z.string().describe(
          "The start date of the summaries data that will be served in the report.",
        ).nullish(),
        "endDate": z.string().describe(
          "The end date of the summaries data that will be served in the report.",
        ).nullish(),
        "kind": z.string().describe(
          "The type of benefit data requested. Required for billing account and billing profile scopes. Implied and not to be passed at benefit scopes. Supported values are Reservation and SavingsPlan Known values: IncludedQuantity, Reservation, SavingsPlan.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["generateByReservationOrderId"],
          OPS["generateByReservationOrderId"],
          "generateByReservationOrderId",
          args,
          false,
          "secretResult",
        ),
    },
    "generateByReservationId": {
      description:
        "Triggers generation of a benefit utilization summaries report for the provided reservation.",
      arguments: z.object({
        "reservationOrderId": z.string().describe(
          "Path parameter reservationOrderId.",
        ),
        "reservationId": z.string().describe("Path parameter reservationId."),
        "billingAccountId": z.string().describe(
          "Billing account the benefit utilization summaries report is for. Required for billing account and billing profile scopes. Not supported for any benefit scopes.",
        ).nullish(),
        "billingProfileId": z.string().describe(
          "Billing profile id the benefit utilization summaries report is for. Required for billing profile scope. Not supported for billing account or any benefit scopes.",
        ).nullish(),
        "benefitOrderId": z.string().describe(
          "Benefit order id the benefit utilization summaries report is for. Required for benefit order and benefit id scopes. Not supported for any billing scopes.",
        ).nullish(),
        "benefitId": z.string().describe(
          "Benefit id the benefit utilization summaries report is for. Required for benefit id scope. Not supported for benefit order or any billing scopes.",
        ).nullish(),
        "grain": z.string().describe(
          "The grain the summaries data is served at in the report. Accepted values are 'Daily' or 'Monthly'. Known values: Hourly, Daily, Monthly.",
        ).nullish(),
        "startDate": z.string().describe(
          "The start date of the summaries data that will be served in the report.",
        ).nullish(),
        "endDate": z.string().describe(
          "The end date of the summaries data that will be served in the report.",
        ).nullish(),
        "kind": z.string().describe(
          "The type of benefit data requested. Required for billing account and billing profile scopes. Implied and not to be passed at benefit scopes. Supported values are Reservation and SavingsPlan Known values: IncludedQuantity, Reservation, SavingsPlan.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["generateByReservationId"],
          OPS["generateByReservationId"],
          "generateByReservationId",
          args,
          false,
          "secretResult",
        ),
    },
    "listExternal": {
      description: "Lists the Alerts for external cloud provider type defined.",
      arguments: z.object({
        "externalCloudProviderType": z.string().describe(
          "Path parameter externalCloudProviderType.",
        ),
        "externalCloudProviderId": z.string().describe(
          "Path parameter externalCloudProviderId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listExternal"],
          OPS["listExternal"],
          "listExternal",
          args,
          false,
        ),
    },
    "byExternalCloudProviderType": {
      description: "Lists the dimensions by the external cloud provider type.",
      arguments: z.object({
        "externalCloudProviderType": z.string().describe(
          "Path parameter externalCloudProviderType.",
        ),
        "externalCloudProviderId": z.string().describe(
          "Path parameter externalCloudProviderId.",
        ),
        "$filter": z.string().describe(
          "May be used to filter dimensions by properties/category, properties/usageStart, properties/usageEnd. Supported operators are 'eq','lt', 'gt', 'le', 'ge'.",
        ).optional(),
        "$expand": z.string().describe(
          "May be used to expand the properties/data within a dimension category. By default, data is not included when listing dimensions.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N dimension data.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["byExternalCloudProviderType"],
          OPS["byExternalCloudProviderType"],
          "byExternalCloudProviderType",
          args,
          false,
        ),
    },
    "externalCloudProviderUsage": {
      description:
        "Lists the forecast charges for external cloud provider type defined.",
      arguments: z.object({
        "externalCloudProviderType": z.string().describe(
          "Path parameter externalCloudProviderType.",
        ),
        "externalCloudProviderId": z.string().describe(
          "Path parameter externalCloudProviderId.",
        ),
        "$filter": z.string().describe(
          "May be used to filter forecasts by properties/usageDate (Utc time), properties/chargeType or properties/grain. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "type": z.string().describe(
          "The type of the forecast. Known values: Usage, ActualCost, AmortizedCost.",
        ).nullish(),
        "timeframe": z.string().describe(
          "The time frame for pulling data for the forecast. If custom, then a specific time period must be provided. Known values: Custom.",
        ).nullish(),
        "timePeriod": ForecastTimePeriodInput.describe(
          "Has time period for pulling data for the forecast.",
        ).nullish(),
        "dataset": ForecastDatasetInput.describe(
          "Has definition for data in this forecast.",
        ).nullish(),
        "includeActualCost": z.boolean().describe(
          "A boolean determining if actualCost will be included.",
        ).nullish(),
        "includeFreshPartialCost": z.boolean().describe(
          "A boolean determining if FreshPartialCost will be included.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["externalCloudProviderUsage"],
          OPS["externalCloudProviderUsage"],
          "externalCloudProviderUsage",
          args,
          false,
        ),
    },
    "usageByExternalCloudProviderType": {
      description:
        "Query the usage data for external cloud provider type defined.",
      arguments: z.object({
        "externalCloudProviderType": z.string().describe(
          "Path parameter externalCloudProviderType.",
        ),
        "externalCloudProviderId": z.string().describe(
          "Path parameter externalCloudProviderId.",
        ),
        "type": z.string().describe(
          "The type of the query. Known values: Usage, ActualCost, AmortizedCost, FocusCost, PriceSheet, ReservationTransactions, ReservationRecommendations, ReservationDetails.",
        ).nullish(),
        "timeframe": z.string().describe(
          "The time frame for pulling data for the query. If custom, then a specific time period must be provided. Known values: MonthToDate, BillingMonthToDate, TheLastMonth, TheLastBillingMonth, WeekToDate, Custom, TheCurrentMonth.",
        ).nullish(),
        "timePeriod": QueryTimePeriodInput.describe(
          "Has time period for pulling data for the query.",
        ).nullish(),
        "dataset": QueryDatasetInput.describe(
          "Has definition for data in this query.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageByExternalCloudProviderType"],
          OPS["usageByExternalCloudProviderType"],
          "usageByExternalCloudProviderType",
          args,
          false,
        ),
    },
    "checkEligibility": {
      description:
        "Check if a connector already exists and return it's definition",
      arguments: z.object({
        "kind": z.string().describe("Connector kind (eg aws)").nullish(),
        "credentialsKey": z.string().describe(
          "Credentials authentication key (eg AWS ARN)",
        ).nullish(),
        "credentialsSecret": z.string().meta({ sensitive: true }).describe(
          "Credentials secret (eg AWS ExternalId)",
        ).nullish(),
        "reportId": z.string().describe(
          "Identifying source report. (For AWS this is a CUR report name, defined with Daily and with Resources)",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkEligibility"],
          OPS["checkEligibility"],
          "checkEligibility",
          args,
          false,
          "secretResult",
        ),
    },
    "checkNameAvailability": {
      description:
        "Checks availability and correctness of the name for a scheduled action.",
      arguments: z.object({
        "name": z.string().describe(
          "The name of the resource for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkNameAvailability"],
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          false,
        ),
    },
    "listByManagementGroup": {
      description: "Lists the dimensions by managementGroup Id.",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "$filter": z.string().describe(
          "May be used to filter dimensions by properties/category, properties/usageStart, properties/usageEnd. Supported operators are 'eq','lt', 'gt', 'le', 'ge'.",
        ).optional(),
        "$expand": z.string().describe(
          "May be used to expand the properties/data within a dimension category. By default, data is not included when listing dimensions.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N dimension data.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByManagementGroup"],
          OPS["listByManagementGroup"],
          "listByManagementGroup",
          args,
          false,
        ),
    },
    "externalSubscriptionListByManagementGroup": {
      description:
        "List all ExternalSubscription definitions for Management Group",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "$recurse": z.boolean().describe(
          "The $recurse=true query string parameter allows returning externalSubscriptions associated with the specified managementGroup, or any of its descendants.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["externalSubscriptionListByManagementGroup"],
          OPS["externalSubscriptionListByManagementGroup"],
          "externalSubscriptionListByManagementGroup",
          args,
          false,
        ),
    },
    "updateManagementGroup": {
      description: "Updates the management group of an ExternalSubscription",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "externalSubscriptionName": z.string().describe(
          "Path parameter externalSubscriptionName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["updateManagementGroup"],
          OPS["updateManagementGroup"],
          "updateManagementGroup",
          args,
          false,
        ),
    },
    "usageByManagementGroup": {
      description: "Lists the usage data for management group.",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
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
          RES["usageByManagementGroup"],
          OPS["usageByManagementGroup"],
          "usageByManagementGroup",
          args,
          false,
        ),
    },
    "queryUsageByManagementGroup": {
      description: "Lists the usage data for management group.",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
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
          RES["queryUsageByManagementGroup"],
          OPS["queryUsageByManagementGroup"],
          "queryUsageByManagementGroup",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description: "Lists the dimensions by subscription Id.",
      arguments: z.object({
        "$filter": z.string().describe(
          "May be used to filter dimensions by properties/category, properties/usageStart, properties/usageEnd. Supported operators are 'eq','lt', 'gt', 'le', 'ge'.",
        ).optional(),
        "$expand": z.string().describe(
          "May be used to expand the properties/data within a dimension category. By default, data is not included when listing dimensions.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N dimension data.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySubscription"],
          OPS["listBySubscription"],
          "listBySubscription",
          args,
          false,
        ),
    },
    "estimatePrices": {
      description:
        "Estimates recurring monthly prices and separate upfront charges using prices",
      arguments: z.object({
        "resources": z.array(EstimateResourceInputInput).describe(
          "Charge-once entries. Position correlates results; no customer identifiers are accepted.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["estimatePrices"],
          OPS["estimatePrices"],
          "estimatePrices",
          args,
          false,
        ),
    },
    "usageBySubscription": {
      description: "Forecast the usage data for subscriptionId.",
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
          RES["usageBySubscription"],
          OPS["usageBySubscription"],
          "usageBySubscription",
          args,
          false,
        ),
    },
    "queryUsageBySubscription": {
      description: "Query the usage data for subscriptionId.",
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
          RES["queryUsageBySubscription"],
          OPS["queryUsageBySubscription"],
          "queryUsageBySubscription",
          args,
          false,
        ),
    },
    "reportConfigList": {
      description: "Lists all report configs for a subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reportConfigList"],
          OPS["reportConfigList"],
          "reportConfigList",
          args,
          false,
        ),
    },
    "reportsList": {
      description: "Lists all reports for a subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reportsList"],
          OPS["reportsList"],
          "reportsList",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description: "Lists the dimensions by resource group Id.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "$filter": z.string().describe(
          "May be used to filter dimensions by properties/category, properties/usageStart, properties/usageEnd. Supported operators are 'eq','lt', 'gt', 'le', 'ge'.",
        ).optional(),
        "$expand": z.string().describe(
          "May be used to expand the properties/data within a dimension category. By default, data is not included when listing dimensions.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N dimension data.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResourceGroup"],
          OPS["listByResourceGroup"],
          "listByResourceGroup",
          args,
          false,
        ),
    },
    "usageByResourceGroup": {
      description:
        "Forecast the usage data for subscriptionId and resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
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
          RES["usageByResourceGroup"],
          OPS["usageByResourceGroup"],
          "usageByResourceGroup",
          args,
          false,
        ),
    },
    "queryUsageByResourceGroup": {
      description:
        "Query the usage data for subscriptionId and resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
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
          RES["queryUsageByResourceGroup"],
          OPS["queryUsageByResourceGroup"],
          "queryUsageByResourceGroup",
          args,
          false,
        ),
    },
    "listByResourceGroupName": {
      description:
        "Lists all report configs for a resource group under a subscription.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResourceGroupName"],
          OPS["listByResourceGroupName"],
          "listByResourceGroupName",
          args,
          false,
        ),
    },
    "reportsListByResourceGroupName": {
      description:
        "Lists all reports for a resource group under a subscription.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reportsListByResourceGroupName"],
          OPS["reportsListByResourceGroupName"],
          "reportsListByResourceGroupName",
          args,
          false,
        ),
    },
  },
};
