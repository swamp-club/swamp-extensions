// Copyright (C) 2026 Elder Swamp Club, Inc.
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
  version: "2026.12.21.1",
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
