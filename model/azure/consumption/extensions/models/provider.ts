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

// Auto-generated extension model for @swamp/azure/consumption/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Consumption operations with no resource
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
  "reservationsDetailsList": {
    "verb": "GET",
    "path":
      "/{resourceScope}/providers/Microsoft.Consumption/reservationDetails",
    "lro": false,
    "query": [
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "reservationId",
        "wire": "reservationId",
      },
      {
        "arg": "reservationOrderId",
        "wire": "reservationOrderId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2017-11-30",
    ],
    "pathArgs": {
      "resourceScope": "resourceScope",
    },
  },
  "reservationRecommendationDetailsGet": {
    "verb": "GET",
    "path":
      "/{resourceScope}/providers/Microsoft.Consumption/reservationRecommendationDetails",
    "lro": false,
    "query": [
      {
        "arg": "scope",
        "wire": "scope",
      },
      {
        "arg": "region",
        "wire": "region",
      },
      {
        "arg": "term",
        "wire": "term",
      },
      {
        "arg": "lookBackPeriod",
        "wire": "lookBackPeriod",
      },
      {
        "arg": "product",
        "wire": "product",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "managementGroupId",
        "wire": "managementGroupId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
    ],
    "pathArgs": {
      "resourceScope": "resourceScope",
    },
  },
  "reservationRecommendationsList": {
    "verb": "GET",
    "path":
      "/{resourceScope}/providers/Microsoft.Consumption/reservationRecommendations",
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
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
    ],
    "pathArgs": {
      "resourceScope": "resourceScope",
    },
  },
  "reservationsSummariesList": {
    "verb": "GET",
    "path":
      "/{resourceScope}/providers/Microsoft.Consumption/reservationSummaries",
    "lro": false,
    "query": [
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
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "reservationId",
        "wire": "reservationId",
      },
      {
        "arg": "reservationOrderId",
        "wire": "reservationOrderId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2017-11-30",
    ],
    "pathArgs": {
      "resourceScope": "resourceScope",
    },
  },
  "chargesList": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Consumption/charges",
    "lro": false,
    "query": [
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "creditsGet": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Consumption/credits/balanceSummary",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "eventsList": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Consumption/events",
    "lro": false,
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
      "2019-10-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "lotsList": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Consumption/lots",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "marketplacesList": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Consumption/marketplaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "tagsGet": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Consumption/tags",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "usageDetailsList": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Consumption/usageDetails",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "metric",
        "wire": "metric",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2017-11-30",
      "2017-04-24-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "download": {
    "verb": "POST",
    "path": "/{scope}/providers/Microsoft.Consumption/usageDetails/download",
    "lro": true,
    "query": [
      {
        "arg": "metric",
        "wire": "metric",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01-preview",
      "2019-04-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "getForBillingPeriodByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/balances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2019-10-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "downloadByBillingAccountPeriod": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/pricesheets/download",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "chargesByBillingProfileList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/charges",
    "lro": false,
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
      "2018-11-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingProfileId": "billingProfileId",
    },
  },
  "listByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/events",
    "lro": false,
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
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingProfileId": "billingProfileId",
    },
  },
  "lotsListByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/lots",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingProfileId": "billingProfileId",
    },
  },
  "reservationTransactionsListByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/reservationTransactions",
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
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingProfileId": "billingProfileId",
    },
  },
  "tenantsGet": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/tenants",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingProfileId": "billingProfileId",
    },
  },
  "listByCustomer": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/customers/{customerId}/providers/Microsoft.Consumption/lots",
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
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "customerId": "customerId",
    },
  },
  "listForBillingPeriodByDepartment": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/departments/{departmentId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/charges",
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
      "2018-10-01",
      "2018-08-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "departmentId": "departmentId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "listByDepartment": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/departments/{departmentId}/providers/Microsoft.Consumption/charges",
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
      "2018-10-01",
      "2018-08-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "departmentId": "departmentId",
    },
  },
  "listForBillingPeriodByEnrollmentAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/enrollmentAccounts/{enrollmentAccountId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/charges",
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
      "2018-10-01",
      "2018-08-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "enrollmentAccountId": "enrollmentAccountId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "listByEnrollmentAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/enrollmentAccounts/{enrollmentAccountId}/providers/Microsoft.Consumption/charges",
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
      "2018-10-01",
      "2018-08-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "enrollmentAccountId": "enrollmentAccountId",
    },
  },
  "chargesByInvoiceSectionList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/invoiceSections/{invoiceSectionId}/providers/Microsoft.Consumption/charges",
    "lro": false,
    "query": [
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "invoiceSectionId": "invoiceSectionId",
    },
  },
  "balancesGetForBillingPeriodByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/balances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-05-01",
      "2019-11-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "listForBillingPeriodByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/marketplaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "usageDetailsListForBillingPeriodByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/usageDetails",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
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
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "getByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/balances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "chargesByBillingAccountList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/charges",
    "lro": false,
    "query": [
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "costTagsGet": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/costTags",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-30",
      "2018-03-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "createOrUpdate": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/costTags",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "eTag",
        "wire": "eTag",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-30",
      "2018-03-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "listByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/events",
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
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "lotsListByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/lots",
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
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "marketplacesListByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/marketplaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "listByBillingAccountId": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/reservationDetails",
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
      "2019-06-01",
      "2019-05-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "reservationRecommendationsListByBillingAccountId": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/microsoft.consumption/ReservationRecommendations",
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
      "2019-06-01",
      "2019-05-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "reservationsSummariesListByBillingAccountId": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/reservationSummaries",
    "lro": false,
    "query": [
      {
        "arg": "grain",
        "wire": "grain",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-06-01",
      "2019-05-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "reservationTransactionsList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/reservationTransactions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "useMarkupIfPartner",
        "wire": "useMarkupIfPartner",
      },
      {
        "arg": "previewMarkupPercentage",
        "wire": "previewMarkupPercentage",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "usageDetailsListByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/usageDetails",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "marketplacesListForBillingPeriodByDepartment": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/departments/{departmentId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/marketplaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "pathArgs": {
      "departmentId": "departmentId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "usageDetailsListForBillingPeriodByDepartment": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/departments/{departmentId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/usageDetails",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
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
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
    ],
    "pathArgs": {
      "departmentId": "departmentId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "marketplacesListByDepartment": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/departments/{departmentId}/providers/Microsoft.Consumption/marketplaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "pathArgs": {
      "departmentId": "departmentId",
    },
  },
  "usageDetailsListByDepartment": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/departments/{departmentId}/providers/Microsoft.Consumption/usageDetails",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
    ],
    "pathArgs": {
      "departmentId": "departmentId",
    },
  },
  "marketplacesListForBillingPeriodByEnrollmentAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/enrollmentAccounts/{enrollmentAccountId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/marketplaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "pathArgs": {
      "enrollmentAccountId": "enrollmentAccountId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "usageDetailsListForBillingPeriodByEnrollmentAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/enrollmentAccounts/{enrollmentAccountId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/usageDetails",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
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
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
    ],
    "pathArgs": {
      "enrollmentAccountId": "enrollmentAccountId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "marketplacesListByEnrollmentAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/enrollmentAccounts/{enrollmentAccountId}/providers/Microsoft.Consumption/marketplaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "pathArgs": {
      "enrollmentAccountId": "enrollmentAccountId",
    },
  },
  "usageDetailsListByEnrollmentAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/enrollmentAccounts/{enrollmentAccountId}/providers/Microsoft.Consumption/usageDetails",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
    ],
    "pathArgs": {
      "enrollmentAccountId": "enrollmentAccountId",
    },
  },
  "listByReservationOrder": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/providers/Microsoft.Consumption/reservationDetails",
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
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
      "2018-01-31",
    ],
    "pathArgs": {
      "reservationOrderId": "reservationOrderId",
    },
  },
  "reservationsSummariesListByReservationOrder": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/providers/Microsoft.Consumption/reservationSummaries",
    "lro": false,
    "query": [
      {
        "arg": "grain",
        "wire": "grain",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
      "2018-01-31",
    ],
    "pathArgs": {
      "reservationOrderId": "reservationOrderId",
    },
  },
  "listByReservationOrderAndReservation": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/reservations/{reservationId}/providers/Microsoft.Consumption/reservationDetails",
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
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
      "2018-01-31",
    ],
    "pathArgs": {
      "reservationOrderId": "reservationOrderId",
      "reservationId": "reservationId",
    },
  },
  "reservationsSummariesListByReservationOrderAndReservation": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/reservations/{reservationId}/providers/Microsoft.Consumption/reservationSummaries",
    "lro": false,
    "query": [
      {
        "arg": "grain",
        "wire": "grain",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
      "2018-01-31",
    ],
    "pathArgs": {
      "reservationOrderId": "reservationOrderId",
      "reservationId": "reservationId",
    },
  },
  "billingProfilePricesheetDownload": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Consumption/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/pricesheet/default/download",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingProfileId": "billingProfileId",
    },
  },
  "invoicePricesheetDownload": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Consumption/billingAccounts/{billingAccountId}/invoices/{invoiceName}/pricesheet/default/download",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "invoiceName": "invoiceName",
    },
  },
  "tagsGet2": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.CostManagement/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/tags",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "getForBillingPeriodByManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/aggregatedCost",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "listForBillingPeriodByManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/marketplaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "usageDetailsListForBillingPeriodByManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/usageDetails",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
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
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "getByManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Consumption/aggregatedcost",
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
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
    },
  },
  "listByManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Consumption/marketplaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
    },
  },
  "usageDetailsListByManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Consumption/usageDetails",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
    },
  },
  "listByBillingPeriod": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/marketplaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
      "2018-01-31",
    ],
    "pathArgs": {
      "billingPeriodName": "billingPeriodName",
    },
  },
  "usageDetailsListByBillingPeriod": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/usageDetails",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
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
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
      "2018-01-31",
    ],
    "pathArgs": {
      "billingPeriodName": "billingPeriodName",
    },
  },
  "forecastsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Consumption/forecasts",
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
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
    ],
  },
  "marketplacesList2": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Consumption/marketplaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
      "2018-01-31",
    ],
  },
  "priceSheetGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Consumption/pricesheets/default",
    "lro": false,
    "query": [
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
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
      "2018-01-31",
    ],
  },
  "reservationRecommendationsList2": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Consumption/reservationRecommendations",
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
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
  },
  "usageDetailsList2": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Consumption/usageDetails",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
      "2018-01-31",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "reservationsDetailsList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2017-11-30",
    ],
    "fieldVersions": [],
  },
  "reservationRecommendationDetailsGet": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationRecommendationDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  "reservationRecommendationsList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationRecommendations",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  "reservationsSummariesList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationSummaries",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2017-11-30",
    ],
    "fieldVersions": [],
  },
  "chargesList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "charges",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
    ],
    "fieldVersions": [],
  },
  "creditsGet": {
    "provider": "Microsoft.Consumption",
    "resourceType": "credits/balanceSummary",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  "eventsList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "events",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  "lotsList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "lots",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  "marketplacesList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "marketplaces",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
    ],
    "fieldVersions": [],
  },
  "tagsGet": {
    "provider": "Microsoft.Consumption",
    "resourceType": "tags",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
    ],
    "fieldVersions": [],
  },
  "usageDetailsList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "usageDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2017-11-30",
      "2017-04-24-preview",
    ],
    "fieldVersions": [],
  },
  "download": {
    "provider": "Microsoft.Consumption",
    "resourceType": "usageDetails/download",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-05-01-preview",
      "2019-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "getForBillingPeriodByBillingAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "balances",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  "downloadByBillingAccountPeriod": {
    "provider": "Microsoft.Consumption",
    "resourceType": "pricesheets/download",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
    ],
    "fieldVersions": [],
  },
  "chargesByBillingProfileList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "charges",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByBillingProfile": {
    "provider": "Microsoft.Consumption",
    "resourceType": "events",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "lotsListByBillingProfile": {
    "provider": "Microsoft.Consumption",
    "resourceType": "lots",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "reservationTransactionsListByBillingProfile": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationTransactions",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  "tenantsGet": {
    "provider": "Microsoft.Consumption",
    "resourceType": "tenants",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
    ],
    "fieldVersions": [],
  },
  "listByCustomer": {
    "provider": "Microsoft.Consumption",
    "resourceType": "lots",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
    ],
    "fieldVersions": [],
  },
  "listForBillingPeriodByDepartment": {
    "provider": "Microsoft.Consumption",
    "resourceType": "charges",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
    ],
    "fieldVersions": [],
  },
  "listByDepartment": {
    "provider": "Microsoft.Consumption",
    "resourceType": "charges",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
    ],
    "fieldVersions": [],
  },
  "listForBillingPeriodByEnrollmentAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "charges",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
    ],
    "fieldVersions": [],
  },
  "listByEnrollmentAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "charges",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
    ],
    "fieldVersions": [],
  },
  "chargesByInvoiceSectionList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "charges",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "balancesGetForBillingPeriodByBillingAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "balances",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-05-01",
      "2019-11-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "listForBillingPeriodByBillingAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "marketplaces",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "usageDetailsListForBillingPeriodByBillingAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "usageDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "getByBillingAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "balances",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "chargesByBillingAccountList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "charges",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "costTagsGet": {
    "provider": "Microsoft.Consumption",
    "resourceType": "costTags",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-06-30",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "createOrUpdate": {
    "provider": "Microsoft.Consumption",
    "resourceType": "costTags",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-06-30",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "listByBillingAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "events",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
    ],
    "fieldVersions": [],
  },
  "lotsListByBillingAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "lots",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
    ],
    "fieldVersions": [],
  },
  "marketplacesListByBillingAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "marketplaces",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "listByBillingAccountId": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-06-01",
      "2019-05-01",
    ],
    "fieldVersions": [],
  },
  "reservationRecommendationsListByBillingAccountId": {
    "provider": "microsoft.consumption",
    "resourceType": "ReservationRecommendations",
    "instancePath": "/providers/microsoft.consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-06-01",
      "2019-05-01",
    ],
    "fieldVersions": [],
  },
  "reservationsSummariesListByBillingAccountId": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationSummaries",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-06-01",
      "2019-05-01",
    ],
    "fieldVersions": [],
  },
  "reservationTransactionsList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationTransactions",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
    ],
    "fieldVersions": [],
  },
  "usageDetailsListByBillingAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "usageDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "marketplacesListForBillingPeriodByDepartment": {
    "provider": "Microsoft.Consumption",
    "resourceType": "marketplaces",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "usageDetailsListForBillingPeriodByDepartment": {
    "provider": "Microsoft.Consumption",
    "resourceType": "usageDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "marketplacesListByDepartment": {
    "provider": "Microsoft.Consumption",
    "resourceType": "marketplaces",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "usageDetailsListByDepartment": {
    "provider": "Microsoft.Consumption",
    "resourceType": "usageDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "marketplacesListForBillingPeriodByEnrollmentAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "marketplaces",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "usageDetailsListForBillingPeriodByEnrollmentAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "usageDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "marketplacesListByEnrollmentAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "marketplaces",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "usageDetailsListByEnrollmentAccount": {
    "provider": "Microsoft.Consumption",
    "resourceType": "usageDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "listByReservationOrder": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
      "2018-01-31",
    ],
    "fieldVersions": [],
  },
  "reservationsSummariesListByReservationOrder": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationSummaries",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
      "2018-01-31",
    ],
    "fieldVersions": [],
  },
  "listByReservationOrderAndReservation": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
      "2018-01-31",
    ],
    "fieldVersions": [],
  },
  "reservationsSummariesListByReservationOrderAndReservation": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationSummaries",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
      "2018-01-31",
    ],
    "fieldVersions": [],
  },
  "billingProfilePricesheetDownload": {
    "provider": "Microsoft.Consumption",
    "resourceType":
      "billingAccounts/billingProfiles/pricesheet/default/download",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "invoicePricesheetDownload": {
    "provider": "Microsoft.Consumption",
    "resourceType": "billingAccounts/invoices/pricesheet/default/download",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "tagsGet2": {
    "provider": "Microsoft.Consumption",
    "resourceType": "tags",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "getForBillingPeriodByManagementGroup": {
    "provider": "Microsoft.Consumption",
    "resourceType": "aggregatedCost",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
    ],
    "fieldVersions": [],
  },
  "listForBillingPeriodByManagementGroup": {
    "provider": "Microsoft.Consumption",
    "resourceType": "marketplaces",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
    ],
    "fieldVersions": [],
  },
  "usageDetailsListForBillingPeriodByManagementGroup": {
    "provider": "Microsoft.Consumption",
    "resourceType": "usageDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
    ],
    "fieldVersions": [],
  },
  "getByManagementGroup": {
    "provider": "Microsoft.Consumption",
    "resourceType": "aggregatedcost",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
    ],
    "fieldVersions": [],
  },
  "listByManagementGroup": {
    "provider": "Microsoft.Consumption",
    "resourceType": "marketplaces",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
    ],
    "fieldVersions": [],
  },
  "usageDetailsListByManagementGroup": {
    "provider": "Microsoft.Consumption",
    "resourceType": "usageDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
    ],
    "fieldVersions": [],
  },
  "listByBillingPeriod": {
    "provider": "Microsoft.Consumption",
    "resourceType": "marketplaces",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
      "2018-01-31",
    ],
    "fieldVersions": [],
  },
  "usageDetailsListByBillingPeriod": {
    "provider": "Microsoft.Consumption",
    "resourceType": "usageDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
      "2018-01-31",
    ],
    "fieldVersions": [],
  },
  "forecastsList": {
    "provider": "Microsoft.Consumption",
    "resourceType": "forecasts",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
    ],
    "fieldVersions": [],
  },
  "marketplacesList2": {
    "provider": "Microsoft.Consumption",
    "resourceType": "marketplaces",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
      "2018-01-31",
    ],
    "fieldVersions": [],
  },
  "priceSheetGet": {
    "provider": "Microsoft.Consumption",
    "resourceType": "pricesheets/default",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
      "2018-01-31",
    ],
    "fieldVersions": [],
  },
  "reservationRecommendationsList2": {
    "provider": "Microsoft.Consumption",
    "resourceType": "reservationRecommendations",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-03-31",
    ],
    "fieldVersions": [],
  },
  "usageDetailsList2": {
    "provider": "Microsoft.Consumption",
    "resourceType": "usageDetails",
    "instancePath": "/providers/Microsoft.Consumption/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
      "2018-01-31",
    ],
    "fieldVersions": [],
  },
};

const CostTagPropertiesInput = z.object({
  "key": z.string().describe("Cost tag key.").nullish(),
});

const CostTagsModelInput = z.object({
  "costTags": z.array(CostTagPropertiesInput).describe("Cost tags.").nullish(),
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

/** Swamp extension model for Microsoft.Consumption operations. Registered at `@swamp/azure/consumption/provider`. */
export const model = {
  type: "@swamp/azure/consumption/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: getForBillingPeriodByBillingAccount, downloadByBillingAccountPeriod, chargesByBillingProfileList, listByBillingProfile, lotsListByBillingProfile, reservationTransactionsListByBillingProfile, tenantsGet, listByCustomer, listForBillingPeriodByDepartment, listByDepartment, listForBillingPeriodByEnrollmentAccount, listByEnrollmentAccount, chargesByInvoiceSectionList, balancesGetForBillingPeriodByBillingAccount, listForBillingPeriodByBillingAccount, usageDetailsListForBillingPeriodByBillingAccount, getByBillingAccount, chargesByBillingAccountList, costTagsGet, createOrUpdate, listByBillingAccount, lotsListByBillingAccount, marketplacesListByBillingAccount, listByBillingAccountId, reservationRecommendationsListByBillingAccountId, reservationsSummariesListByBillingAccountId, reservationTransactionsList, usageDetailsListByBillingAccount, marketplacesListForBillingPeriodByDepartment, usageDetailsListForBillingPeriodByDepartment, marketplacesListByDepartment, usageDetailsListByDepartment, marketplacesListForBillingPeriodByEnrollmentAccount, usageDetailsListForBillingPeriodByEnrollmentAccount, marketplacesListByEnrollmentAccount, usageDetailsListByEnrollmentAccount, listByReservationOrder, reservationsSummariesListByReservationOrder, listByReservationOrderAndReservation, reservationsSummariesListByReservationOrderAndReservation, billingProfilePricesheetDownload, invoicePricesheetDownload, tagsGet2, getForBillingPeriodByManagementGroup, listForBillingPeriodByManagementGroup, usageDetailsListForBillingPeriodByManagementGroup, listByBillingPeriod, usageDetailsListByBillingPeriod",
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
  },
  methods: {
    "reservationsDetailsList": {
      description:
        "Lists the reservations details for provided date range. Note: ARM has a payload size limit of 12MB, so currently callers get 400 when the response size exceeds the ARM limit. If the data size is too large, customers may also get 504 as the API timed out preparing the data. In such cases, API call should be made with smaller date ranges or a call to Generate Reservation Details Report API should be made as it is asynchronous and will not run into response size time outs.",
      arguments: z.object({
        "resourceScope": z.string().describe("Path parameter resourceScope."),
        "startDate": z.string().describe(
          "Start date. Only applicable when querying with billing profile",
        ).optional(),
        "endDate": z.string().describe(
          "End date. Only applicable when querying with billing profile",
        ).optional(),
        "$filter": z.string().describe(
          "Filter reservation details by date range. The properties/UsageDate for start date and end date. The filter supports 'le' and  'ge'. Not applicable when querying with billing profile",
        ).optional(),
        "reservationId": z.string().describe(
          "Reservation Id GUID. Only valid if reservationOrderId is also provided. Filter to a specific reservation",
        ).optional(),
        "reservationOrderId": z.string().describe(
          "Reservation Order Id GUID. Required if reservationId is provided. Filter to a specific reservation order",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reservationsDetailsList"],
          OPS["reservationsDetailsList"],
          "reservationsDetailsList",
          args,
          false,
        ),
    },
    "reservationRecommendationDetailsGet": {
      description:
        "Details of a reservation recommendation for what-if analysis of reserved instances.",
      arguments: z.object({
        "resourceScope": z.string().describe("Path parameter resourceScope."),
        "scope": z.string().describe(
          "Scope of the reservation. Known values: Single, Shared, ManagementGroup.",
        ),
        "region": z.string().describe(
          "Used to select the region the recommendation should be generated for.",
        ),
        "term": z.string().describe(
          "Specify length of reservation recommendation term. Known values: P1M, P1Y, P3Y.",
        ),
        "lookBackPeriod": z.string().describe(
          "Filter the time period on which reservation recommendation results are based. Known values: Last7Days, Last30Days, Last60Days.",
        ),
        "product": z.string().describe(
          "Filter the products for which reservation recommendation results are generated. Examples: Standard_DS1_v2 (for VM), Premium_SSD_Managed_Disks_P30 (for Managed Disks)",
        ),
        "$filter": z.string().describe(
          "Used to filter reservation recommendation details by: properties/subscriptionId can be specified for billing account and billing profile paths.",
        ).optional(),
        "managementGroupId": z.string().describe(
          "Specify the management group ID. Required when recommendation scope is 'ManagementGroup'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reservationRecommendationDetailsGet"],
          OPS["reservationRecommendationDetailsGet"],
          "reservationRecommendationDetailsGet",
          args,
          false,
        ),
    },
    "reservationRecommendationsList": {
      description: "List of recommendations for purchasing reserved instances.",
      arguments: z.object({
        "resourceScope": z.string().describe("Path parameter resourceScope."),
        "$filter": z.string().describe(
          "May be used to filter reservationRecommendations by: properties/scope with allowed values ['Single', 'Shared'] and default value 'Single'; properties/resourceType with allowed values ['VirtualMachines', 'SQLDatabases', 'PostgreSQL', 'ManagedDisk', 'MySQL', 'RedHat', 'MariaDB', 'RedisCache', 'CosmosDB', 'SqlDataWarehouse', 'SUSELinux', 'AppService', 'BlockBlob', 'AzureDataExplorer', 'VMwareCloudSimple'] and default value 'VirtualMachines'; and properties/lookBackPeriod with allowed values ['Last7Days', 'Last30Days', 'Last60Days'] and default value 'Last7Days'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reservationRecommendationsList"],
          OPS["reservationRecommendationsList"],
          "reservationRecommendationsList",
          args,
          false,
        ),
    },
    "reservationsSummariesList": {
      description:
        "Lists the reservations summaries for the defined scope daily or monthly grain. Note: ARM has a payload size limit of 12MB, so currently callers get 400 when the response size exceeds the ARM limit. In such cases, API call should be made with smaller date ranges.",
      arguments: z.object({
        "resourceScope": z.string().describe("Path parameter resourceScope."),
        "grain": z.string().describe(
          "Can be daily or monthly Known values: daily, monthly.",
        ),
        "startDate": z.string().describe(
          "Start date. Only applicable when querying with billing profile",
        ).optional(),
        "endDate": z.string().describe(
          "End date. Only applicable when querying with billing profile",
        ).optional(),
        "$filter": z.string().describe(
          "Required only for daily grain. The properties/UsageDate for start date and end date. The filter supports 'le' and  'ge'. Not applicable when querying with billing profile",
        ).optional(),
        "reservationId": z.string().describe(
          "Reservation Id GUID. Only valid if reservationOrderId is also provided. Filter to a specific reservation",
        ).optional(),
        "reservationOrderId": z.string().describe(
          "Reservation Order Id GUID. Required if reservationId is provided. Filter to a specific reservation order",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reservationsSummariesList"],
          OPS["reservationsSummariesList"],
          "reservationsSummariesList",
          args,
          false,
        ),
    },
    "chargesList": {
      description: "Lists the charges based for the defined scope.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "startDate": z.string().describe("Start date").optional(),
        "endDate": z.string().describe("End date").optional(),
        "$filter": z.string().describe(
          "May be used to filter charges by properties/usageEnd (Utc time), properties/usageStart (Utc time). The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
        "$apply": z.string().describe(
          "May be used to group charges for billingAccount scope by properties/billingProfileId, properties/invoiceSectionId, properties/customerId (specific for Partner Led), or for billingProfile scope by properties/invoiceSectionId.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["chargesList"],
          OPS["chargesList"],
          "chargesList",
          args,
          false,
        ),
    },
    "creditsGet": {
      description:
        "The credit summary by billingAccountId and billingProfileId.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["creditsGet"],
          OPS["creditsGet"],
          "creditsGet",
          args,
          false,
        ),
    },
    "eventsList": {
      description:
        "Lists the events by billingAccountId and billingProfileId for given start and end date.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "startDate": z.string().describe("Start date"),
        "endDate": z.string().describe("End date"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["eventsList"],
          OPS["eventsList"],
          "eventsList",
          args,
          false,
        ),
    },
    "lotsList": {
      description: "Lists the lots by billingAccountId and billingProfileId.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["lotsList"],
          OPS["lotsList"],
          "lotsList",
          args,
          false,
        ),
    },
    "marketplacesList": {
      description:
        "Lists the marketplaces for a scope at the defined scope. Marketplaces are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "$filter": z.string().describe(
          "May be used to filter marketplaces by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N marketplaces.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["marketplacesList"],
          OPS["marketplacesList"],
          "marketplacesList",
          args,
          false,
        ),
    },
    "tagsGet": {
      description: "Get all available tag keys for the defined scope",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["tagsGet"],
          OPS["tagsGet"],
          "tagsGet",
          args,
          false,
        ),
    },
    "usageDetailsList": {
      description:
        "Lists the usage details for the defined scope. Usage details are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "$expand": z.string().describe(
          "May be used to expand the properties/additionalInfo or properties/meterDetails within a list of usage details. By default, these fields are not included when listing usage details.",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter usageDetails by properties/resourceGroup, properties/resourceName, properties/resourceId, properties/chargeType, properties/reservationId, properties/publisherType or tags. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:). PublisherType Filter accepts two values azure and marketplace and it is currently supported for Web Direct Offer Type",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
        ).optional(),
        "metric": z.string().describe(
          "Allows to select different type of cost/usage records. Known values: actualcost, amortizedcost, usage.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageDetailsList"],
          OPS["usageDetailsList"],
          "usageDetailsList",
          args,
          false,
        ),
    },
    "download": {
      description: "Download usage details data.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "metric": z.string().describe(
          "Allows to select different type of cost/usage records. Known values: actualcost, amortizedcost, usage.",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter usageDetails by properties/resourceGroup, properties/resourceName, properties/resourceId, properties/chargeType, properties/reservationId, properties/publisherType or tags. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:). PublisherType Filter accepts two values azure and marketplace and it is currently supported for Web Direct Offer Type",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["download"],
          OPS["download"],
          "download",
          args,
          false,
        ),
    },
    "getForBillingPeriodByBillingAccount": {
      description:
        "Gets the balances for a scope by billing period and billingAccountId. Balances are available via this API only for May 1, 2014 or later.",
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
          RES["getForBillingPeriodByBillingAccount"],
          OPS["getForBillingPeriodByBillingAccount"],
          "getForBillingPeriodByBillingAccount",
          args,
          false,
        ),
    },
    "downloadByBillingAccountPeriod": {
      description:
        "Generates the pricesheet for the provided billing period asynchronously based on the enrollment id",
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
          RES["downloadByBillingAccountPeriod"],
          OPS["downloadByBillingAccountPeriod"],
          "downloadByBillingAccountPeriod",
          args,
          false,
        ),
    },
    "chargesByBillingProfileList": {
      description:
        "Lists the charges by billing profile id for given start and end date. Start and end date are used to determine the billing period. For current month, the data will be provided from month to date. If there are no charges for a month then that month will show all zeroes.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingProfileId": z.string().describe(
          "Path parameter billingProfileId.",
        ),
        "startDate": z.string().describe("Start date"),
        "endDate": z.string().describe("End date"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["chargesByBillingProfileList"],
          OPS["chargesByBillingProfileList"],
          "chargesByBillingProfileList",
          args,
          false,
        ),
    },
    "listByBillingProfile": {
      description:
        "Lists the events that decrements Azure credits or Microsoft Azure consumption commitment for a billing account or a billing profile for a given start and end date.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingProfileId": z.string().describe(
          "Path parameter billingProfileId.",
        ),
        "startDate": z.string().describe("Start date"),
        "endDate": z.string().describe("End date"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByBillingProfile"],
          OPS["listByBillingProfile"],
          "listByBillingProfile",
          args,
          false,
        ),
    },
    "lotsListByBillingProfile": {
      description:
        "Lists all Azure credits for a billing account or a billing profile. The API is only supported for Microsoft Customer Agreements (MCA) billing accounts.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingProfileId": z.string().describe(
          "Path parameter billingProfileId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["lotsListByBillingProfile"],
          OPS["lotsListByBillingProfile"],
          "lotsListByBillingProfile",
          args,
          false,
        ),
    },
    "reservationTransactionsListByBillingProfile": {
      description:
        "List of transactions for reserved instances on billing profile scope. The refund transactions are posted along with its purchase transaction (i.e. in the purchase billing month). For example, The refund is requested in May 2021. This refund transaction will have event date as May 2021 but the billing month as April 2020 when the reservation purchase was made. Note: ARM has a payload size limit of 12MB, so currently callers get 400 when the response size exceeds the ARM limit. In such cases, API call should be made with smaller date ranges.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingProfileId": z.string().describe(
          "Path parameter billingProfileId.",
        ),
        "$filter": z.string().describe(
          "Filter reservation transactions by date range. The properties/EventDate for start date and end date. The filter supports 'le' and  'ge'. Note: API returns data for the entire start date's and end date's billing month. For example, filter properties/eventDate+ge+2020-01-01+AND+properties/eventDate+le+2020-12-29 will include data for entire December 2020 month (i.e. will contain records for dates December 30 and 31)",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reservationTransactionsListByBillingProfile"],
          OPS["reservationTransactionsListByBillingProfile"],
          "reservationTransactionsListByBillingProfile",
          args,
          false,
        ),
    },
    "tenantsGet": {
      description: "Gets a Tenant Properties.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingProfileId": z.string().describe(
          "Path parameter billingProfileId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["tenantsGet"],
          OPS["tenantsGet"],
          "tenantsGet",
          args,
          false,
        ),
    },
    "listByCustomer": {
      description:
        "Lists all Azure credits for a customer. The API is only supported for Microsoft Partner  Agreements (MPA) billing accounts.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "customerId": z.string().describe("Path parameter customerId."),
        "$filter": z.string().describe(
          "May be used to filter the lots by Status, Source etc. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByCustomer"],
          OPS["listByCustomer"],
          "listByCustomer",
          args,
          false,
        ),
    },
    "listForBillingPeriodByDepartment": {
      description: "Lists the charges based on departmentId by billing period.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "departmentId": z.string().describe("Path parameter departmentId."),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
        "$filter": z.string().describe(
          "May be used to filter charges by properties/usageEnd (Utc time), properties/usageStart (Utc time). The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listForBillingPeriodByDepartment"],
          OPS["listForBillingPeriodByDepartment"],
          "listForBillingPeriodByDepartment",
          args,
          false,
        ),
    },
    "listByDepartment": {
      description: "Lists the charges by departmentId.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "departmentId": z.string().describe("Path parameter departmentId."),
        "$filter": z.string().describe(
          "May be used to filter charges by properties/usageEnd (Utc time), properties/usageStart (Utc time). The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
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
    "listForBillingPeriodByEnrollmentAccount": {
      description:
        "Lists the charges based on enrollmentAccountId by billing period.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "enrollmentAccountId": z.string().describe(
          "Path parameter enrollmentAccountId.",
        ),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
        "$filter": z.string().describe(
          "May be used to filter charges by properties/usageEnd (Utc time), properties/usageStart (Utc time). The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listForBillingPeriodByEnrollmentAccount"],
          OPS["listForBillingPeriodByEnrollmentAccount"],
          "listForBillingPeriodByEnrollmentAccount",
          args,
          false,
        ),
    },
    "listByEnrollmentAccount": {
      description: "Lists the charges by enrollmentAccountId.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "enrollmentAccountId": z.string().describe(
          "Path parameter enrollmentAccountId.",
        ),
        "$filter": z.string().describe(
          "May be used to filter charges by properties/usageEnd (Utc time), properties/usageStart (Utc time). The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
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
    "chargesByInvoiceSectionList": {
      description:
        "Lists the charges by invoice section id for given start and end date. Start and end date are used to determine the billing period. For current month, the data will be provided from month to date. If there are no charges for a month then that month will show all zeroes.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "invoiceSectionId": z.string().describe(
          "Path parameter invoiceSectionId.",
        ),
        "startDate": z.string().describe("Start date"),
        "endDate": z.string().describe("End date"),
        "$apply": z.string().describe(
          "May be used to group charges by properties/productName.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["chargesByInvoiceSectionList"],
          OPS["chargesByInvoiceSectionList"],
          "chargesByInvoiceSectionList",
          args,
          false,
        ),
    },
    "balancesGetForBillingPeriodByBillingAccount": {
      description:
        "Gets the balances for a scope by billing period and billingAccountId. Balances are available via this API only for May 1, 2014 or later.",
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
          RES["balancesGetForBillingPeriodByBillingAccount"],
          OPS["balancesGetForBillingPeriodByBillingAccount"],
          "balancesGetForBillingPeriodByBillingAccount",
          args,
          false,
        ),
    },
    "listForBillingPeriodByBillingAccount": {
      description:
        "Lists the marketplaces for a scope by billing period and billingAccountId. Marketplaces are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
        "$filter": z.string().describe(
          "May be used to filter marketplaces by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N marketplaces.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listForBillingPeriodByBillingAccount"],
          OPS["listForBillingPeriodByBillingAccount"],
          "listForBillingPeriodByBillingAccount",
          args,
          false,
        ),
    },
    "usageDetailsListForBillingPeriodByBillingAccount": {
      description:
        "Lists the usage details based on billingAccountId for a scope by billing period. Usage details are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
        "$expand": z.string().describe(
          "May be used to expand the properties/additionalProperties or properties/meterDetails within a list of usage details. By default, these fields are not included when listing usage details.",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter usageDetails by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
        "$apply": z.string().describe(
          "OData apply expression to aggregate usageDetails by tags or (tags and properties/usageStart) for specified billing period",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageDetailsListForBillingPeriodByBillingAccount"],
          OPS["usageDetailsListForBillingPeriodByBillingAccount"],
          "usageDetailsListForBillingPeriodByBillingAccount",
          args,
          false,
        ),
    },
    "getByBillingAccount": {
      description:
        "Gets the balances for a scope by billingAccountId. Balances are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getByBillingAccount"],
          OPS["getByBillingAccount"],
          "getByBillingAccount",
          args,
          false,
        ),
    },
    "chargesByBillingAccountList": {
      description:
        "Lists the charges by billingAccountId for given start and end date. Start and end date are used to determine the billing period. For current month, the data will be provided from month to date. If there are no charges for a month then that month will show all zeroes.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "startDate": z.string().describe("Start date"),
        "endDate": z.string().describe("End date"),
        "$apply": z.string().describe(
          "May be used to group charges by properties/billingProfileId, or properties/invoiceSectionId.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["chargesByBillingAccountList"],
          OPS["chargesByBillingAccountList"],
          "chargesByBillingAccountList",
          args,
          false,
        ),
    },
    "costTagsGet": {
      description: "Get cost tags for a billing account.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["costTagsGet"],
          OPS["costTagsGet"],
          "costTagsGet",
          args,
          false,
        ),
    },
    "createOrUpdate": {
      description:
        "The operation to create or update cost tags associated with a billing account. Update operation requires latest eTag to be set in the request mandatorily. You may obtain the latest eTag by performing a get operation. Create operation does not require eTag.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "eTag": z.string().describe(
          "eTag of the resource. To handle concurrent update scenario, this field will be used to determine whether the user is updating the latest version or not.",
        ).nullish(),
        "properties": CostTagsModelInput.describe("The cost tag.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createOrUpdate"],
          OPS["createOrUpdate"],
          "createOrUpdate",
          args,
          false,
        ),
    },
    "listByBillingAccount": {
      description:
        "Lists the events that decrements Azure credits or Microsoft Azure consumption commitment for a billing account or a billing profile for a given start and end date.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "$filter": z.string().describe(
          "May be used to filter the events by lotId, lotSource etc. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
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
    "lotsListByBillingAccount": {
      description:
        "Lists all Microsoft Azure consumption commitments for a billing account. The API is only supported for Microsoft Customer Agreements (MCA) and Direct Enterprise Agreement (EA)  billing accounts.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "$filter": z.string().describe(
          "May be used to filter the lots by Status, Source etc. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["lotsListByBillingAccount"],
          OPS["lotsListByBillingAccount"],
          "lotsListByBillingAccount",
          args,
          false,
        ),
    },
    "marketplacesListByBillingAccount": {
      description:
        "Lists the marketplaces for a scope by billingAccountId and current billing period. Marketplaces are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "$filter": z.string().describe(
          "May be used to filter marketplaces by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N marketplaces.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["marketplacesListByBillingAccount"],
          OPS["marketplacesListByBillingAccount"],
          "marketplacesListByBillingAccount",
          args,
          false,
        ),
    },
    "listByBillingAccountId": {
      description: "Lists the reservations details for provided date range.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "$filter": z.string().describe(
          "Filter reservation details by date range. The properties/UsageDate for start date and end date. The filter supports 'le' and  'ge' ",
        ),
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
    "reservationRecommendationsListByBillingAccountId": {
      description:
        "List of recommendations for purchasing reserved instances on billing account scope",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "$filter": z.string().describe(
          "May be used to filter reservationRecommendations by properties/scope and properties/lookBackPeriod.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reservationRecommendationsListByBillingAccountId"],
          OPS["reservationRecommendationsListByBillingAccountId"],
          "reservationRecommendationsListByBillingAccountId",
          args,
          false,
        ),
    },
    "reservationsSummariesListByBillingAccountId": {
      description:
        "Lists the reservations summaries for daily or monthly grain.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "grain": z.string().describe(
          "Can be daily or monthly Known values: daily, monthly.",
        ),
        "$filter": z.string().describe(
          "Required only for daily grain. The properties/UsageDate for start date and end date. The filter supports 'le' and  'ge'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reservationsSummariesListByBillingAccountId"],
          OPS["reservationsSummariesListByBillingAccountId"],
          "reservationsSummariesListByBillingAccountId",
          args,
          false,
        ),
    },
    "reservationTransactionsList": {
      description:
        "List of transactions for reserved instances on billing account scope. Note: The refund transactions are posted along with its purchase transaction (i.e. in the purchase billing month). For example, The refund is requested in May 2021. This refund transaction will have event date as May 2021 but the billing month as April 2020 when the reservation purchase was made. Note: ARM has a payload size limit of 12MB, so currently callers get 400 when the response size exceeds the ARM limit. In such cases, API call should be made with smaller date ranges.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "$filter": z.string().describe(
          "Filter reservation transactions by date range. The properties/EventDate for start date and end date. The filter supports 'le' and  'ge'. Note: API returns data for the entire start date's and end date's billing month. For example, filter properties/eventDate+ge+2020-01-01+AND+properties/eventDate+le+2020-12-29 will include data for the entire December 2020 month (i.e. will contain records for dates December 30 and 31)",
        ).optional(),
        "useMarkupIfPartner": z.boolean().describe(
          "Applies mark up to the transactions if the caller is a partner.",
        ).optional(),
        "previewMarkupPercentage": z.number().describe(
          "Preview markup percentage to be applied.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reservationTransactionsList"],
          OPS["reservationTransactionsList"],
          "reservationTransactionsList",
          args,
          false,
        ),
    },
    "usageDetailsListByBillingAccount": {
      description:
        "Lists the usage details by billingAccountId for a scope by current billing period. Usage details are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "$expand": z.string().describe(
          "May be used to expand the properties/additionalProperties or properties/meterDetails within a list of usage details. By default, these fields are not included when listing usage details.",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter usageDetails by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName, properties/instanceId or tags. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
        ).optional(),
        "$apply": z.string().describe(
          "OData apply expression to aggregate usageDetails by tags or (tags and properties/usageStart)",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageDetailsListByBillingAccount"],
          OPS["usageDetailsListByBillingAccount"],
          "usageDetailsListByBillingAccount",
          args,
          false,
        ),
    },
    "marketplacesListForBillingPeriodByDepartment": {
      description:
        "Lists the marketplaces for a scope by billing period and departmentId. Marketplaces are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "departmentId": z.string().describe("Path parameter departmentId."),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
        "$filter": z.string().describe(
          "May be used to filter marketplaces by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N marketplaces.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["marketplacesListForBillingPeriodByDepartment"],
          OPS["marketplacesListForBillingPeriodByDepartment"],
          "marketplacesListForBillingPeriodByDepartment",
          args,
          false,
        ),
    },
    "usageDetailsListForBillingPeriodByDepartment": {
      description:
        "Lists the usage details based on departmentId for a scope by billing period. Usage details are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "departmentId": z.string().describe("Path parameter departmentId."),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
        "$expand": z.string().describe(
          "May be used to expand the properties/additionalProperties or properties/meterDetails within a list of usage details. By default, these fields are not included when listing usage details.",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter usageDetails by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
        "$apply": z.string().describe(
          "OData apply expression to aggregate usageDetails by tags or (tags and properties/usageStart) for specified billing period",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageDetailsListForBillingPeriodByDepartment"],
          OPS["usageDetailsListForBillingPeriodByDepartment"],
          "usageDetailsListForBillingPeriodByDepartment",
          args,
          false,
        ),
    },
    "marketplacesListByDepartment": {
      description:
        "Lists the marketplaces for a scope by departmentId and current billing period. Marketplaces are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "departmentId": z.string().describe("Path parameter departmentId."),
        "$filter": z.string().describe(
          "May be used to filter marketplaces by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N marketplaces.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["marketplacesListByDepartment"],
          OPS["marketplacesListByDepartment"],
          "marketplacesListByDepartment",
          args,
          false,
        ),
    },
    "usageDetailsListByDepartment": {
      description:
        "Lists the usage details by departmentId for a scope by current billing period. Usage details are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "departmentId": z.string().describe("Path parameter departmentId."),
        "$expand": z.string().describe(
          "May be used to expand the properties/additionalProperties or properties/meterDetails within a list of usage details. By default, these fields are not included when listing usage details.",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter usageDetails by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName, properties/instanceId or tags. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
        ).optional(),
        "$apply": z.string().describe(
          "OData apply expression to aggregate usageDetails by tags or (tags and properties/usageStart)",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageDetailsListByDepartment"],
          OPS["usageDetailsListByDepartment"],
          "usageDetailsListByDepartment",
          args,
          false,
        ),
    },
    "marketplacesListForBillingPeriodByEnrollmentAccount": {
      description:
        "Lists the marketplaces for a scope by billing period and enrollmentAccountId. Marketplaces are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "enrollmentAccountId": z.string().describe(
          "Path parameter enrollmentAccountId.",
        ),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
        "$filter": z.string().describe(
          "May be used to filter marketplaces by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N marketplaces.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["marketplacesListForBillingPeriodByEnrollmentAccount"],
          OPS["marketplacesListForBillingPeriodByEnrollmentAccount"],
          "marketplacesListForBillingPeriodByEnrollmentAccount",
          args,
          false,
        ),
    },
    "usageDetailsListForBillingPeriodByEnrollmentAccount": {
      description:
        "Lists the usage details based on enrollmentAccountId for a scope by billing period. Usage details are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "enrollmentAccountId": z.string().describe(
          "Path parameter enrollmentAccountId.",
        ),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
        "$expand": z.string().describe(
          "May be used to expand the properties/additionalProperties or properties/meterDetails within a list of usage details. By default, these fields are not included when listing usage details.",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter usageDetails by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
        "$apply": z.string().describe(
          "OData apply expression to aggregate usageDetails by tags or (tags and properties/usageStart) for specified billing period",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageDetailsListForBillingPeriodByEnrollmentAccount"],
          OPS["usageDetailsListForBillingPeriodByEnrollmentAccount"],
          "usageDetailsListForBillingPeriodByEnrollmentAccount",
          args,
          false,
        ),
    },
    "marketplacesListByEnrollmentAccount": {
      description:
        "Lists the marketplaces for a scope by enrollmentAccountId and current billing period. Marketplaces are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "enrollmentAccountId": z.string().describe(
          "Path parameter enrollmentAccountId.",
        ),
        "$filter": z.string().describe(
          "May be used to filter marketplaces by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N marketplaces.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["marketplacesListByEnrollmentAccount"],
          OPS["marketplacesListByEnrollmentAccount"],
          "marketplacesListByEnrollmentAccount",
          args,
          false,
        ),
    },
    "usageDetailsListByEnrollmentAccount": {
      description:
        "Lists the usage details by enrollmentAccountId for a scope by current billing period. Usage details are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "enrollmentAccountId": z.string().describe(
          "Path parameter enrollmentAccountId.",
        ),
        "$expand": z.string().describe(
          "May be used to expand the properties/additionalProperties or properties/meterDetails within a list of usage details. By default, these fields are not included when listing usage details.",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter usageDetails by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName, properties/instanceId or tags. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
        ).optional(),
        "$apply": z.string().describe(
          "OData apply expression to aggregate usageDetails by tags or (tags and properties/usageStart)",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageDetailsListByEnrollmentAccount"],
          OPS["usageDetailsListByEnrollmentAccount"],
          "usageDetailsListByEnrollmentAccount",
          args,
          false,
        ),
    },
    "listByReservationOrder": {
      description:
        "Lists the reservations details for provided date range. Note: ARM has a payload size limit of 12MB, so currently callers get 400 when the response size exceeds the ARM limit. If the data size is too large, customers may also get 504 as the API timed out preparing the data. In such cases, API call should be made with smaller date ranges or a call to Generate Reservation Details Report API should be made as it is asynchronous and will not run into response size time outs.",
      arguments: z.object({
        "reservationOrderId": z.string().describe(
          "Path parameter reservationOrderId.",
        ),
        "$filter": z.string().describe(
          "Filter reservation details by date range. The properties/UsageDate for start date and end date. The filter supports 'le' and  'ge'",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByReservationOrder"],
          OPS["listByReservationOrder"],
          "listByReservationOrder",
          args,
          false,
        ),
    },
    "reservationsSummariesListByReservationOrder": {
      description:
        "Lists the reservations summaries for daily or monthly grain. Note: ARM has a payload size limit of 12MB, so currently callers get 400 when the response size exceeds the ARM limit. In such cases, API call should be made with smaller date ranges.",
      arguments: z.object({
        "reservationOrderId": z.string().describe(
          "Path parameter reservationOrderId.",
        ),
        "grain": z.string().describe(
          "Can be daily or monthly Known values: daily, monthly.",
        ),
        "$filter": z.string().describe(
          "Required only for daily grain. The properties/UsageDate for start date and end date. The filter supports 'le' and  'ge'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reservationsSummariesListByReservationOrder"],
          OPS["reservationsSummariesListByReservationOrder"],
          "reservationsSummariesListByReservationOrder",
          args,
          false,
        ),
    },
    "listByReservationOrderAndReservation": {
      description:
        "Lists the reservations details for provided date range. Note: ARM has a payload size limit of 12MB, so currently callers get 400 when the response size exceeds the ARM limit. If the data size is too large, customers may also get 504 as the API timed out preparing the data. In such cases, API call should be made with smaller date ranges or a call to Generate Reservation Details Report API should be made as it is asynchronous and will not run into response size time outs.",
      arguments: z.object({
        "reservationOrderId": z.string().describe(
          "Path parameter reservationOrderId.",
        ),
        "reservationId": z.string().describe("Path parameter reservationId."),
        "$filter": z.string().describe(
          "Filter reservation details by date range. The properties/UsageDate for start date and end date. The filter supports 'le' and  'ge'",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByReservationOrderAndReservation"],
          OPS["listByReservationOrderAndReservation"],
          "listByReservationOrderAndReservation",
          args,
          false,
        ),
    },
    "reservationsSummariesListByReservationOrderAndReservation": {
      description:
        "Lists the reservations summaries for daily or monthly grain. Note: ARM has a payload size limit of 12MB, so currently callers get 400 when the response size exceeds the ARM limit. In such cases, API call should be made with smaller date ranges.",
      arguments: z.object({
        "reservationOrderId": z.string().describe(
          "Path parameter reservationOrderId.",
        ),
        "reservationId": z.string().describe("Path parameter reservationId."),
        "grain": z.string().describe(
          "Can be daily or monthly Known values: daily, monthly.",
        ),
        "$filter": z.string().describe(
          "Required only for daily grain. The properties/UsageDate for start date and end date. The filter supports 'le' and  'ge'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reservationsSummariesListByReservationOrderAndReservation"],
          OPS["reservationsSummariesListByReservationOrderAndReservation"],
          "reservationsSummariesListByReservationOrderAndReservation",
          args,
          false,
        ),
    },
    "billingProfilePricesheetDownload": {
      description: "Get pricesheet data for invoice id (invoiceName).",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingProfileId": z.string().describe(
          "Path parameter billingProfileId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["billingProfilePricesheetDownload"],
          OPS["billingProfilePricesheetDownload"],
          "billingProfilePricesheetDownload",
          args,
          false,
        ),
    },
    "invoicePricesheetDownload": {
      description: "Get pricesheet data for invoice id (invoiceName).",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "invoiceName": z.string().describe("Path parameter invoiceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["invoicePricesheetDownload"],
          OPS["invoicePricesheetDownload"],
          "invoicePricesheetDownload",
          args,
          false,
        ),
    },
    "tagsGet2": {
      description: "Get all available tag keys for a billing account.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["tagsGet2"],
          OPS["tagsGet2"],
          "tagsGet2",
          args,
          false,
        ),
    },
    "getForBillingPeriodByManagementGroup": {
      description:
        "Provides the aggregate cost of a management group and all child management groups by specified billing period",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getForBillingPeriodByManagementGroup"],
          OPS["getForBillingPeriodByManagementGroup"],
          "getForBillingPeriodByManagementGroup",
          args,
          false,
        ),
    },
    "listForBillingPeriodByManagementGroup": {
      description:
        "Lists the marketplace records for all subscriptions belonging to a management group scope by specified billing period. Marketplaces are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
        "$filter": z.string().describe(
          "May be used to filter marketplaces by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N marketplaces.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listForBillingPeriodByManagementGroup"],
          OPS["listForBillingPeriodByManagementGroup"],
          "listForBillingPeriodByManagementGroup",
          args,
          false,
        ),
    },
    "usageDetailsListForBillingPeriodByManagementGroup": {
      description:
        "Lists the usage detail records for all subscriptions belonging to a management group scope by specified billing period. Usage details are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
        "$expand": z.string().describe(
          "May be used to expand the properties/additionalProperties or properties/meterDetails within a list of usage details. By default, these fields are not included when listing usage details.",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter usageDetails by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
        "$apply": z.string().describe(
          "OData apply expression to aggregate usageDetails by tags or (tags and properties/usageStart) for specified billing period",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageDetailsListForBillingPeriodByManagementGroup"],
          OPS["usageDetailsListForBillingPeriodByManagementGroup"],
          "usageDetailsListForBillingPeriodByManagementGroup",
          args,
          false,
        ),
    },
    "getByManagementGroup": {
      description:
        "Provides the aggregate cost of a management group and all child management groups by current billing period.",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "$filter": z.string().describe(
          "Required only for daily grain. The properties/UsageDate for start date and end date. The filter supports 'le' and  'ge'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getByManagementGroup"],
          OPS["getByManagementGroup"],
          "getByManagementGroup",
          args,
          false,
        ),
    },
    "listByManagementGroup": {
      description:
        "Lists the marketplace records for all subscriptions belonging to a management group scope by current billing period. Marketplaces are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "$filter": z.string().describe(
          "May be used to filter marketplaces by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N marketplaces.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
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
    "usageDetailsListByManagementGroup": {
      description:
        "Lists the usage detail records for all subscriptions belonging to a management group scope by current billing period. Usage details are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "$expand": z.string().describe(
          "May be used to expand the properties/additionalProperties or properties/meterDetails within a list of usage details. By default, these fields are not included when listing usage details.",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter usageDetails by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName, properties/instanceId or tags. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
        ).optional(),
        "$apply": z.string().describe(
          "OData apply expression to aggregate usageDetails by tags or (tags and properties/usageStart)",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageDetailsListByManagementGroup"],
          OPS["usageDetailsListByManagementGroup"],
          "usageDetailsListByManagementGroup",
          args,
          false,
        ),
    },
    "listByBillingPeriod": {
      description:
        "Lists the marketplaces for a scope by billing period and subscriptionId. Marketplaces are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
        "$filter": z.string().describe(
          "May be used to filter marketplaces by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N marketplaces.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByBillingPeriod"],
          OPS["listByBillingPeriod"],
          "listByBillingPeriod",
          args,
          false,
        ),
    },
    "usageDetailsListByBillingPeriod": {
      description:
        "Lists the usage details for a scope by billing period. Usage details are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
        "$expand": z.string().describe(
          "May be used to expand the properties/additionalProperties or properties/meterDetails within a list of usage details. By default, these fields are not included when listing usage details.",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter usageDetails by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
        "$apply": z.string().describe(
          "OData apply expression to aggregate usageDetails by tags or (tags and properties/usageStart) for specified billing period",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageDetailsListByBillingPeriod"],
          OPS["usageDetailsListByBillingPeriod"],
          "usageDetailsListByBillingPeriod",
          args,
          false,
        ),
    },
    "forecastsList": {
      description:
        "Lists the forecast charges for scope defined. Please note that this API is no longer actively under development. We recommend using our new Forecast API moving forward: https://docs.microsoft.com/en-us/rest/api/cost-management/forecast/usage.",
      arguments: z.object({
        "$filter": z.string().describe(
          "May be used to filter forecasts by properties/usageDate (Utc time), properties/chargeType or properties/grain. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["forecastsList"],
          OPS["forecastsList"],
          "forecastsList",
          args,
          false,
        ),
    },
    "marketplacesList2": {
      description:
        "Lists the marketplaces for a scope by subscriptionId and current billing period. Marketplaces are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "$filter": z.string().describe(
          "May be used to filter marketplaces by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName or properties/instanceId. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N marketplaces.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["marketplacesList2"],
          OPS["marketplacesList2"],
          "marketplacesList2",
          args,
          false,
        ),
    },
    "priceSheetGet": {
      description:
        "Gets the price sheet for a subscription. Price sheet is available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the properties/meterDetails within a price sheet. By default, these fields are not included when returning price sheet.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the top N results.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["priceSheetGet"],
          OPS["priceSheetGet"],
          "priceSheetGet",
          args,
          false,
        ),
    },
    "reservationRecommendationsList2": {
      description: "List of recommendations for purchasing reserved instances.",
      arguments: z.object({
        "$filter": z.string().describe(
          "May be used to filter reservationRecommendations by properties/scope and properties/lookBackPeriod.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["reservationRecommendationsList2"],
          OPS["reservationRecommendationsList2"],
          "reservationRecommendationsList2",
          args,
          false,
        ),
    },
    "usageDetailsList2": {
      description:
        "Lists the usage details for a scope by current billing period. Usage details are available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the properties/additionalProperties or properties/meterDetails within a list of usage details. By default, these fields are not included when listing usage details.",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter usageDetails by properties/usageEnd (Utc time), properties/usageStart (Utc time), properties/resourceGroup, properties/instanceName, properties/instanceId or tags. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
        ).optional(),
        "$apply": z.string().describe(
          "OData apply expression to aggregate usageDetails by tags or (tags and properties/usageStart)",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageDetailsList2"],
          OPS["usageDetailsList2"],
          "usageDetailsList2",
          args,
          false,
        ),
    },
  },
};
