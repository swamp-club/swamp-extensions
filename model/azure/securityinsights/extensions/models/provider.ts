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

// Auto-generated extension model for @swamp/azure/securityinsights/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights operations with no resource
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
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{operationalInsightsResourceProvider}/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectorsCheckRequirements",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "operationalInsightsResourceProvider":
        "operationalInsightsResourceProvider",
      "workspaceName": "workspaceName",
    },
  },
  "sentinelOnboardingStatesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{operationalInsightsResourceProvider}/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/onboardingStates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "operationalInsightsResourceProvider":
        "operationalInsightsResourceProvider",
      "workspaceName": "workspaceName",
    },
  },
  "productSettingsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{operationalInsightsResourceProvider}/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/settings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-01-preview",
      "2019-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "operationalInsightsResourceProvider":
        "operationalInsightsResourceProvider",
      "workspaceName": "workspaceName",
    },
  },
  "createIndicator": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{operationalInsightsResourceProvider}/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/createIndicator",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "etag",
        "wire": "etag",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-04-01",
      "2019-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "operationalInsightsResourceProvider":
        "operationalInsightsResourceProvider",
      "workspaceName": "workspaceName",
    },
  },
  "threatIntelligenceIndicatorMetricsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{operationalInsightsResourceProvider}/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/metrics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-04-01",
      "2019-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "operationalInsightsResourceProvider":
        "operationalInsightsResourceProvider",
      "workspaceName": "workspaceName",
    },
  },
  "queryIndicators": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{operationalInsightsResourceProvider}/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/queryIndicators",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "minConfidence",
        "wire": "minConfidence",
      },
      {
        "arg": "maxConfidence",
        "wire": "maxConfidence",
      },
      {
        "arg": "minValidUntil",
        "wire": "minValidUntil",
      },
      {
        "arg": "maxValidUntil",
        "wire": "maxValidUntil",
      },
      {
        "arg": "includeDisabled",
        "wire": "includeDisabled",
      },
      {
        "arg": "sortBy",
        "wire": "sortBy",
      },
      {
        "arg": "sources",
        "wire": "sources",
      },
      {
        "arg": "patternTypes",
        "wire": "patternTypes",
      },
      {
        "arg": "threatTypes",
        "wire": "threatTypes",
      },
      {
        "arg": "ids",
        "wire": "ids",
      },
      {
        "arg": "keywords",
        "wire": "keywords",
      },
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-04-01",
      "2019-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "operationalInsightsResourceProvider":
        "operationalInsightsResourceProvider",
      "workspaceName": "workspaceName",
    },
  },
  "dataConnectorsCheckRequirementsPost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectorsCheckRequirements",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
    },
  },
  "listGeodataByIp": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/enrichment/{enrichmentType}/listGeodataByIp",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "ipAddress",
        "wire": "ipAddress",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "enrichmentType": "enrichmentType",
    },
  },
  "listWhoisByDomain": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/enrichment/{enrichmentType}/listWhoisByDomain",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "domain",
        "wire": "domain",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "enrichmentType": "enrichmentType",
    },
  },
  "listRepositories": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/listRepositories",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
    },
  },
  "count": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/{tiType}/count",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "tiType": "tiType",
    },
  },
  "query": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/{tiType}/query",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "condition",
        "wire": "condition",
      },
      {
        "arg": "sortBy",
        "wire": "sortBy",
      },
      {
        "arg": "maxPageSize",
        "wire": "maxPageSize",
      },
      {
        "arg": "minPageSize",
        "wire": "minPageSize",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "tiType": "tiType",
    },
  },
  "threatIntelligenceIndicatorCreateIndicator": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/createIndicator",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "etag",
        "wire": "etag",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
    },
  },
  "threatIntelligenceIndicatorMetricsList2": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/metrics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
    },
  },
  "threatIntelligenceIndicatorQueryIndicators": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/queryIndicators",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "minConfidence",
        "wire": "minConfidence",
      },
      {
        "arg": "maxConfidence",
        "wire": "maxConfidence",
      },
      {
        "arg": "minValidUntil",
        "wire": "minValidUntil",
      },
      {
        "arg": "maxValidUntil",
        "wire": "maxValidUntil",
      },
      {
        "arg": "includeDisabled",
        "wire": "includeDisabled",
      },
      {
        "arg": "sortBy",
        "wire": "sortBy",
      },
      {
        "arg": "sources",
        "wire": "sources",
      },
      {
        "arg": "patternTypes",
        "wire": "patternTypes",
      },
      {
        "arg": "threatTypes",
        "wire": "threatTypes",
      },
      {
        "arg": "ids",
        "wire": "ids",
      },
      {
        "arg": "keywords",
        "wire": "keywords",
      },
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
    },
  },
  "domainWhoisGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SecurityInsights/enrichment/domain/whois/",
    "lro": false,
    "query": [
      {
        "arg": "domain",
        "wire": "domain",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2019-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "iPGeodataGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SecurityInsights/enrichment/ip/geodata/",
    "lro": false,
    "query": [
      {
        "arg": "ipAddress",
        "wire": "ipAddress",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2019-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "post": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "dataConnectorsCheckRequirements",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "sentinelOnboardingStatesList": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "onboardingStates",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "productSettingsList": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "settings",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-03-01-preview",
      "2019-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "createIndicator": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "threatIntelligence/main/createIndicator",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-04-01",
      "2019-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "threatIntelligenceIndicatorMetricsList": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "threatIntelligence/main/metrics",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-04-01",
      "2019-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "queryIndicators": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "threatIntelligence/main/queryIndicators",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-04-01",
      "2019-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "dataConnectorsCheckRequirementsPost": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "dataConnectorsCheckRequirements",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "listGeodataByIp": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "enrichment/listGeodataByIp",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "listWhoisByDomain": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "enrichment/listWhoisByDomain",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "listRepositories": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "listRepositories",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
    ],
    "fieldVersions": [],
  },
  "count": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "threatIntelligence/count",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "query": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "threatIntelligence/query",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "threatIntelligenceIndicatorCreateIndicator": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "threatIntelligence/main/createIndicator",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "threatIntelligenceIndicatorMetricsList2": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "threatIntelligence/main/metrics",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "threatIntelligenceIndicatorQueryIndicators": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "threatIntelligence/main/queryIndicators",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2023-02-01",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-08-01",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-10-01",
      "2021-09-01-preview",
    ],
    "fieldVersions": [],
  },
  "domainWhoisGet": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "enrichment/domain/whois",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2019-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "iPGeodataGet": {
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "enrichment/ip/geodata",
    "instancePath": "/providers/Microsoft.SecurityInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-06-01-preview",
      "2022-05-01-preview",
      "2022-04-01-preview",
      "2022-01-01-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2019-01-01-preview",
    ],
    "fieldVersions": [],
  },
};

const DataConnectorKindInput = z.object({
  "kind": z.string().describe(
    "The kind of the data connector Known values: AzureActiveDirectory, AzureSecurityCenter, MicrosoftCloudAppSecurity, ThreatIntelligence, ThreatIntelligenceTaxii, Office365, OfficeATP, AmazonWebServicesCloudTrail, AzureAdvancedThreatProtection, MicrosoftDefenderAdvancedThreatProtection, Dynamics365, MicrosoftThreatProtection, MicrosoftThreatIntelligence.",
  ),
});

const ThreatIntelligenceKillChainPhaseInput = z.object({
  "killChainName": z.string().describe("Kill chainName name").nullish(),
  "phaseName": z.string().describe("Phase name").nullish(),
});

const ThreatIntelligenceParsedPatternTypeValueInput = z.object({
  "valueType": z.string().describe("Type of the value").nullish(),
  "value": z.string().describe("Value of parsed pattern").nullish(),
});

const ThreatIntelligenceParsedPatternInput = z.object({
  "patternTypeKey": z.string().describe("Pattern type key").nullish(),
  "patternTypeValues": z.array(ThreatIntelligenceParsedPatternTypeValueInput)
    .describe("Pattern type keys").nullish(),
});

const ThreatIntelligenceExternalReferenceInput = z.object({
  "description": z.string().describe("External reference description")
    .nullish(),
  "externalId": z.string().describe("External reference ID").nullish(),
  "sourceName": z.string().describe("External reference source name").nullish(),
  "url": z.string().describe("External reference URL").nullish(),
  "hashes": z.record(z.string(), z.string().nullable()).describe(
    "External reference hashes",
  ).nullish(),
});

const ThreatIntelligenceGranularMarkingModelInput = z.object({
  "language": z.string().describe("Language granular marking model").nullish(),
  "markingRef": z.number().int().describe(
    "marking reference granular marking model",
  ).nullish(),
  "selectors": z.array(z.string()).describe("granular marking model selectors")
    .nullish(),
});

const ThreatIntelligenceIndicatorPropertiesInput = z.object({
  "threatIntelligenceTags": z.array(z.string()).describe("List of tags")
    .nullish(),
  "lastUpdatedTimeUtc": z.string().describe("Last updated time in UTC")
    .nullish(),
  "source": z.string().describe("Source of a threat intelligence entity")
    .nullish(),
  "displayName": z.string().describe(
    "Display name of a threat intelligence entity",
  ).nullish(),
  "description": z.string().describe(
    "Description of a threat intelligence entity",
  ).nullish(),
  "indicatorTypes": z.array(z.string()).describe(
    "Indicator types of threat intelligence entities",
  ).nullish(),
  "pattern": z.string().describe("Pattern of a threat intelligence entity")
    .nullish(),
  "patternType": z.string().describe(
    "Pattern type of a threat intelligence entity",
  ).nullish(),
  "patternVersion": z.string().describe(
    "Pattern version of a threat intelligence entity",
  ).nullish(),
  "killChainPhases": z.array(ThreatIntelligenceKillChainPhaseInput).describe(
    "Kill chain phases",
  ).nullish(),
  "parsedPattern": z.array(ThreatIntelligenceParsedPatternInput).describe(
    "Parsed patterns",
  ).nullish(),
  "externalId": z.string().describe("External ID of threat intelligence entity")
    .nullish(),
  "createdByRef": z.string().describe(
    "Created by reference of threat intelligence entity",
  ).nullish(),
  "defanged": z.boolean().describe("Is threat intelligence entity defanged")
    .nullish(),
  "externalLastUpdatedTimeUtc": z.string().describe(
    "External last updated time in UTC",
  ).nullish(),
  "externalReferences": z.array(ThreatIntelligenceExternalReferenceInput)
    .describe("External References").nullish(),
  "granularMarkings": z.array(ThreatIntelligenceGranularMarkingModelInput)
    .describe("Granular Markings").nullish(),
  "labels": z.array(z.string()).describe(
    "Labels  of threat intelligence entity",
  ).nullish(),
  "revoked": z.boolean().describe("Is threat intelligence entity revoked")
    .nullish(),
  "confidence": z.number().int().describe(
    "Confidence of threat intelligence entity",
  ).nullish(),
  "objectMarkingRefs": z.array(z.string()).describe(
    "Threat intelligence entity object marking references",
  ).nullish(),
  "language": z.string().describe("Language of threat intelligence entity")
    .nullish(),
  "threatTypes": z.array(z.string()).describe("Threat types").nullish(),
  "validFrom": z.string().describe("Valid from").nullish(),
  "validUntil": z.string().describe("Valid until").nullish(),
  "created": z.string().describe("Created by").nullish(),
  "modified": z.string().describe("Modified by").nullish(),
  "extensions": z.record(z.string(), z.unknown().nullable()).describe(
    "Extensions map",
  ).nullish(),
});

const ThreatIntelligenceSortingCriteriaInput = z.object({
  "itemKey": z.string().describe("Column name").nullish(),
  "sortOrder": z.string().describe(
    "Sorting order (ascending/descending/unsorted). Known values: unsorted, ascending, descending.",
  ).nullish(),
});

const RepositoryAccessInput = z.object({
  "kind": z.string().describe(
    "The kind of repository access credentials Known values: OAuth, PAT, App.",
  ),
  "code": z.string().meta({ sensitive: true }).describe(
    "OAuth Code. Required when `kind` is `OAuth`",
  ).nullish(),
  "state": z.string().meta({ sensitive: true }).describe(
    "OAuth State. Required when `kind` is `OAuth`",
  ).nullish(),
  "clientId": z.string().describe(
    "OAuth ClientId. Required when `kind` is `OAuth`",
  ).nullish(),
  "token": z.string().meta({ sensitive: true }).describe(
    "Personal Access Token. Required when `kind` is `PAT`",
  ).nullish(),
  "installationId": z.string().describe(
    "Application installation ID. Required when `kind` is `App`. Supported by `GitHub` only.",
  ).nullish(),
});

const RepositoryAccessObjectInput = z.object({
  "repositoryAccess": RepositoryAccessInput.describe(
    "RepositoryAccess properties",
  ),
});

const ConditionClauseInput = z.object({
  "field": z.string().describe("The name of the field that is evaluated."),
  "operator": z.string().describe(
    "Represents an operator in a ConditionClause. Known values: Equals, NotEquals, LessThan, LessThanEqual, GreaterThan, GreaterThanEqual, StringContains, StringNotContains, StringStartsWith, StringNotStartsWith, StringEndsWith, StringNotEndsWith, StringIsEmpty, IsNull, IsTrue, IsFalse, ArrayContains, ArrayNotContains, OnOrAfterRelative, AfterRelative, OnOrBeforeRelative, BeforeRelative, OnOrAfterAbsolute, AfterAbsolute, OnOrBeforeAbsolute, BeforeAbsolute.",
  ),
  "values": z.array(z.string()).describe(
    "The top level connective operator for this condition.",
  ),
});

const ConditionPropertiesInput = z.object({
  "clauses": z.array(ConditionClauseInput).describe(
    "The list of clauses to be evaluated in disjunction or conjunction base on the specified top level connective operator.",
  ),
});

const QueryPropertiesInput = z.object({
  "condition": ConditionPropertiesInput.describe(
    "Represents a condition used to query for TI objects.",
  ).nullish(),
});

const QueryConditionInput = z.object({
  "stixObjectType": z.string().describe(
    "The STIX type for the objects returned by this query.",
  ).nullish(),
  "clauses": z.array(ConditionClauseInput).describe(
    "The list of clauses to be evaluated in disjunction or conjunction base on the specified top level connective operator.",
  ),
  "conditionConnective": z.string().describe(
    "The top level connective operator for this condition. Known values: And, Or.",
  ).nullish(),
});

const QuerySortByInput = z.object({
  "direction": z.string().describe(
    "The direction to sort the results by. Known values: ASC, DESC.",
  ).nullish(),
  "field": z.string().describe("Represents the field to sort the results by.")
    .nullish(),
});

const ThreatIntelligenceKillChainPhaseInput2 = z.object({
  "killChainName": z.string().describe("Kill chainName name").nullish(),
  "phaseName": z.string().describe("Phase name").nullish(),
});

const ThreatIntelligenceParsedPatternTypeValueInput2 = z.object({
  "valueType": z.string().describe("Type of the value").nullish(),
  "value": z.string().describe("Value of parsed pattern").nullish(),
});

const ThreatIntelligenceParsedPatternInput2 = z.object({
  "patternTypeKey": z.string().describe("Pattern type key").nullish(),
  "patternTypeValues": z.array(ThreatIntelligenceParsedPatternTypeValueInput2)
    .describe("Pattern type keys").nullish(),
});

const ThreatIntelligenceExternalReferenceInput2 = z.object({
  "description": z.string().describe("External reference description")
    .nullish(),
  "externalId": z.string().describe("External reference ID").nullish(),
  "sourceName": z.string().describe("External reference source name").nullish(),
  "url": z.string().describe("External reference URL").nullish(),
  "hashes": z.record(z.string(), z.string().nullable()).describe(
    "External reference hashes",
  ).nullish(),
});

const ThreatIntelligenceGranularMarkingModelInput2 = z.object({
  "language": z.string().describe("Language granular marking model").nullish(),
  "markingRef": z.number().int().describe(
    "marking reference granular marking model",
  ).nullish(),
  "selectors": z.array(z.string()).describe("granular marking model selectors")
    .nullish(),
});

const ThreatIntelligenceIndicatorPropertiesInput2 = z.object({
  "threatIntelligenceTags": z.array(z.string()).describe("List of tags")
    .nullish(),
  "lastUpdatedTimeUtc": z.string().describe("Last updated time in UTC")
    .nullish(),
  "source": z.string().describe("Source of a threat intelligence entity")
    .nullish(),
  "displayName": z.string().describe(
    "Display name of a threat intelligence entity",
  ).nullish(),
  "description": z.string().describe(
    "Description of a threat intelligence entity",
  ).nullish(),
  "indicatorTypes": z.array(z.string()).describe(
    "Indicator types of threat intelligence entities",
  ).nullish(),
  "pattern": z.string().describe("Pattern of a threat intelligence entity")
    .nullish(),
  "patternType": z.string().describe(
    "Pattern type of a threat intelligence entity",
  ).nullish(),
  "patternVersion": z.string().describe(
    "Pattern version of a threat intelligence entity",
  ).nullish(),
  "killChainPhases": z.array(ThreatIntelligenceKillChainPhaseInput2).describe(
    "Kill chain phases",
  ).nullish(),
  "parsedPattern": z.array(ThreatIntelligenceParsedPatternInput2).describe(
    "Parsed patterns",
  ).nullish(),
  "externalId": z.string().describe("External ID of threat intelligence entity")
    .nullish(),
  "createdByRef": z.string().describe(
    "Created by reference of threat intelligence entity",
  ).nullish(),
  "defanged": z.boolean().describe("Is threat intelligence entity defanged")
    .nullish(),
  "externalLastUpdatedTimeUtc": z.string().describe(
    "External last updated time in UTC",
  ).nullish(),
  "externalReferences": z.array(ThreatIntelligenceExternalReferenceInput2)
    .describe("External References").nullish(),
  "granularMarkings": z.array(ThreatIntelligenceGranularMarkingModelInput2)
    .describe("Granular Markings").nullish(),
  "labels": z.array(z.string()).describe(
    "Labels  of threat intelligence entity",
  ).nullish(),
  "revoked": z.boolean().describe("Is threat intelligence entity revoked")
    .nullish(),
  "confidence": z.number().int().describe(
    "Confidence of threat intelligence entity",
  ).nullish(),
  "objectMarkingRefs": z.array(z.string()).describe(
    "Threat intelligence entity object marking references",
  ).nullish(),
  "language": z.string().describe("Language of threat intelligence entity")
    .nullish(),
  "threatTypes": z.array(z.string()).describe("Threat types").nullish(),
  "validFrom": z.string().describe("Valid from").nullish(),
  "validUntil": z.string().describe("Valid until").nullish(),
  "created": z.string().describe("Created by").nullish(),
  "modified": z.string().describe("Modified by").nullish(),
  "extensions": z.record(z.string(), z.unknown().nullable()).describe(
    "Extensions map",
  ).nullish(),
});

const ThreatIntelligenceSortingCriteriaInput2 = z.object({
  "itemKey": z.string().describe("Column name").nullish(),
  "sortOrder": z.string().describe(
    "Sorting order (ascending/descending/unsorted). Known values: unsorted, ascending, descending.",
  ).nullish(),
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

/** Swamp extension model for Microsoft.SecurityInsights operations. Registered at `@swamp/azure/securityinsights/provider`. */
export const model = {
  type: "@swamp/azure/securityinsights/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: post, sentinelOnboardingStatesList, productSettingsList, createIndicator, threatIntelligenceIndicatorMetricsList, queryIndicators, dataConnectorsCheckRequirementsPost, listGeodataByIp, listWhoisByDomain, listRepositories, count, query, threatIntelligenceIndicatorCreateIndicator, threatIntelligenceIndicatorMetricsList2, threatIntelligenceIndicatorQueryIndicators",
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
    "post": {
      description: "Get requirements state for a data connector type.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "operationalInsightsResourceProvider": z.string().describe(
          "Path parameter operationalInsightsResourceProvider.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
        "kind": DataConnectorKindInput.describe(
          "Describes the kind of connector to be checked.",
        ).nullish(),
        "properties": z.object({
          "tenantId": z.string().describe(
            "The tenant id to connect to, and get the data from.",
          ).nullish(),
          "subscriptionId": z.string().describe(
            "The subscription id to connect to, and get the data from.",
          ).nullish(),
        }).describe(
          "AAD (Azure Active Directory) requirements check properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["post"], OPS["post"], "post", args, false),
    },
    "sentinelOnboardingStatesList": {
      description: "Gets all Sentinel onboarding states",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "operationalInsightsResourceProvider": z.string().describe(
          "Path parameter operationalInsightsResourceProvider.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["sentinelOnboardingStatesList"],
          OPS["sentinelOnboardingStatesList"],
          "sentinelOnboardingStatesList",
          args,
          false,
        ),
    },
    "productSettingsList": {
      description: "List of all the settings",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "operationalInsightsResourceProvider": z.string().describe(
          "Path parameter operationalInsightsResourceProvider.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["productSettingsList"],
          OPS["productSettingsList"],
          "productSettingsList",
          args,
          false,
        ),
    },
    "createIndicator": {
      description: "Create a new threat intelligence indicator.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "operationalInsightsResourceProvider": z.string().describe(
          "Path parameter operationalInsightsResourceProvider.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
        "kind": z.string().describe(
          "The kind of the entity. Known values: indicator.",
        ).nullish(),
        "etag": z.string().describe("Etag of the azure resource").nullish(),
        "properties": ThreatIntelligenceIndicatorPropertiesInput.describe(
          "Threat Intelligence Entity properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createIndicator"],
          OPS["createIndicator"],
          "createIndicator",
          args,
          false,
        ),
    },
    "threatIntelligenceIndicatorMetricsList": {
      description:
        "Get threat intelligence indicators metrics (Indicators counts by Type, Threat Type, Source).",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "operationalInsightsResourceProvider": z.string().describe(
          "Path parameter operationalInsightsResourceProvider.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["threatIntelligenceIndicatorMetricsList"],
          OPS["threatIntelligenceIndicatorMetricsList"],
          "threatIntelligenceIndicatorMetricsList",
          args,
          false,
        ),
    },
    "queryIndicators": {
      description:
        "Query threat intelligence indicators as per filtering criteria.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "operationalInsightsResourceProvider": z.string().describe(
          "Path parameter operationalInsightsResourceProvider.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
        "pageSize": z.number().int().describe("Page size").nullish(),
        "minConfidence": z.number().int().describe("Minimum confidence.")
          .nullish(),
        "maxConfidence": z.number().int().describe("Maximum confidence.")
          .nullish(),
        "minValidUntil": z.string().describe(
          "Start time for ValidUntil filter.",
        ).nullish(),
        "maxValidUntil": z.string().describe("End time for ValidUntil filter.")
          .nullish(),
        "includeDisabled": z.boolean().describe(
          "Parameter to include/exclude disabled indicators.",
        ).nullish(),
        "sortBy": z.array(ThreatIntelligenceSortingCriteriaInput).describe(
          "Columns to sort by and sorting order",
        ).nullish(),
        "sources": z.array(z.string()).describe(
          "Sources of threat intelligence indicators",
        ).nullish(),
        "patternTypes": z.array(z.string()).describe("Pattern types").nullish(),
        "threatTypes": z.array(z.string()).describe(
          "Threat types of threat intelligence indicators",
        ).nullish(),
        "ids": z.array(z.string()).describe(
          "Ids of threat intelligence indicators",
        ).nullish(),
        "keywords": z.array(z.string()).describe(
          "Keywords for searching threat intelligence indicators",
        ).nullish(),
        "skipToken": z.string().describe("Skip token.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["queryIndicators"],
          OPS["queryIndicators"],
          "queryIndicators",
          args,
          false,
        ),
    },
    "dataConnectorsCheckRequirementsPost": {
      description: "Get requirements state for a data connector type.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
        "kind": z.union([
          z.string(),
          z.literal("AzureActiveDirectory"),
          z.literal("AzureAdvancedThreatProtection"),
          z.literal("AzureSecurityCenter"),
          z.literal("AmazonWebServicesCloudTrail"),
          z.literal("AmazonWebServicesS3"),
          z.literal("Dynamics365"),
          z.literal("MicrosoftCloudAppSecurity"),
          z.literal("MicrosoftDefenderAdvancedThreatProtection"),
          z.literal("MicrosoftThreatIntelligence"),
          z.literal("MicrosoftThreatProtection"),
          z.literal("OfficeATP"),
          z.literal("OfficeIRM"),
          z.literal("MicrosoftPurviewInformationProtection"),
          z.literal("Office365Project"),
          z.literal("OfficePowerBI"),
          z.literal("PurviewAudit"),
          z.literal("ThreatIntelligence"),
          z.literal("ThreatIntelligenceTaxii"),
          z.literal("IOT"),
        ]).describe(
          "Describes the kind of connector to be checked. Known values: AzureActiveDirectory, AzureSecurityCenter, MicrosoftCloudAppSecurity, ThreatIntelligence, ThreatIntelligenceTaxii, Office365, OfficeATP, OfficeIRM, Office365Project, MicrosoftPurviewInformationProtection, OfficePowerBI, AmazonWebServicesCloudTrail, AmazonWebServicesS3, AzureAdvancedThreatProtection, MicrosoftDefenderAdvancedThreatProtection, Dynamics365, MicrosoftThreatProtection, MicrosoftThreatIntelligence, PremiumMicrosoftDefenderForThreatIntelligence, GenericUI, APIPolling, IOT, GCP, RestApiPoller, PurviewAudit.",
        ).nullish(),
        "properties": z.object({
          "tenantId": z.string().describe(
            "The tenant id to connect to, and get the data from.",
          ).nullish(),
          "subscriptionId": z.string().describe(
            "The subscription id to connect to, and get the data from.",
          ).nullish(),
        }).describe(
          "AADIP (Azure Active Directory Identity Protection) requirements check properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["dataConnectorsCheckRequirementsPost"],
          OPS["dataConnectorsCheckRequirementsPost"],
          "dataConnectorsCheckRequirementsPost",
          args,
          false,
        ),
    },
    "listGeodataByIp": {
      description: "Get geodata for a single IP address",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
        "enrichmentType": z.string().describe("Path parameter enrichmentType."),
        "ipAddress": z.string().describe(
          "The dotted-decimal or colon-separated string representation of the IP address",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listGeodataByIp"],
          OPS["listGeodataByIp"],
          "listGeodataByIp",
          args,
          false,
        ),
    },
    "listWhoisByDomain": {
      description: "Get whois information for a single domain name",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
        "enrichmentType": z.string().describe("Path parameter enrichmentType."),
        "domain": z.string().describe("The domain name").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listWhoisByDomain"],
          OPS["listWhoisByDomain"],
          "listWhoisByDomain",
          args,
          false,
        ),
    },
    "listRepositories": {
      description: "Gets a list of repositories metadata.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
        "properties": RepositoryAccessObjectInput.describe(
          "RepositoryAccess properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listRepositories"],
          OPS["listRepositories"],
          "listRepositories",
          args,
          false,
        ),
    },
    "count": {
      description: "Gets the count of all TI objects for the workspace.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
        "tiType": z.string().describe("Path parameter tiType."),
        "properties": QueryPropertiesInput.describe("Query properties")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["count"], OPS["count"], "count", args, false),
    },
    "query": {
      description: "Gets all TI objects for the workspace.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
        "tiType": z.string().describe("Path parameter tiType."),
        "condition": QueryConditionInput.describe(
          "Represents a condition used to query for TI objects.",
        ).nullish(),
        "sortBy": QuerySortByInput.describe(
          "Specifies how to sort the query results.",
        ).nullish(),
        "maxPageSize": z.number().int().describe(
          "Represents the maximum size of the page that will be returned from the query API.",
        ).nullish(),
        "minPageSize": z.number().int().describe(
          "Represents the minimum size of the page that will be returned from the query API.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["query"], OPS["query"], "query", args, false),
    },
    "threatIntelligenceIndicatorCreateIndicator": {
      description: "Create a new threat intelligence indicator.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
        "name": z.string().describe("Threat intelligence indicator name field.")
          .nullish(),
        "kind": z.literal("indicator").nullish(),
        "etag": z.string().describe("Etag of the azure resource").nullish(),
        "properties": ThreatIntelligenceIndicatorPropertiesInput2.describe(
          "Threat Intelligence Entity properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["threatIntelligenceIndicatorCreateIndicator"],
          OPS["threatIntelligenceIndicatorCreateIndicator"],
          "threatIntelligenceIndicatorCreateIndicator",
          args,
          false,
        ),
    },
    "threatIntelligenceIndicatorMetricsList2": {
      description:
        "Get threat intelligence indicators metrics (Indicators counts by Type, Threat Type, Source).",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["threatIntelligenceIndicatorMetricsList2"],
          OPS["threatIntelligenceIndicatorMetricsList2"],
          "threatIntelligenceIndicatorMetricsList2",
          args,
          false,
        ),
    },
    "threatIntelligenceIndicatorQueryIndicators": {
      description:
        "Query threat intelligence indicators as per filtering criteria.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
        "pageSize": z.number().int().describe("Page size").nullish(),
        "minConfidence": z.number().int().describe("Minimum confidence.")
          .nullish(),
        "maxConfidence": z.number().int().describe("Maximum confidence.")
          .nullish(),
        "minValidUntil": z.string().describe(
          "Start time for ValidUntil filter.",
        ).nullish(),
        "maxValidUntil": z.string().describe("End time for ValidUntil filter.")
          .nullish(),
        "includeDisabled": z.boolean().describe(
          "Parameter to include/exclude disabled indicators.",
        ).nullish(),
        "sortBy": z.array(ThreatIntelligenceSortingCriteriaInput2).describe(
          "Columns to sort by and sorting order",
        ).nullish(),
        "sources": z.array(z.string()).describe(
          "Sources of threat intelligence indicators",
        ).nullish(),
        "patternTypes": z.array(z.string()).describe("Pattern types").nullish(),
        "threatTypes": z.array(z.string()).describe(
          "Threat types of threat intelligence indicators",
        ).nullish(),
        "ids": z.array(z.string()).describe(
          "Ids of threat intelligence indicators",
        ).nullish(),
        "keywords": z.array(z.string()).describe(
          "Keywords for searching threat intelligence indicators",
        ).nullish(),
        "skipToken": z.string().describe("Skip token.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["threatIntelligenceIndicatorQueryIndicators"],
          OPS["threatIntelligenceIndicatorQueryIndicators"],
          "threatIntelligenceIndicatorQueryIndicators",
          args,
          false,
        ),
    },
    "domainWhoisGet": {
      description: "Get whois information for a single domain name",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "domain": z.string().describe("Domain name to be enriched"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["domainWhoisGet"],
          OPS["domainWhoisGet"],
          "domainWhoisGet",
          args,
          false,
        ),
    },
    "iPGeodataGet": {
      description: "Get geodata for a single IP address",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "ipAddress": z.string().describe(
          "IP address (v4 or v6) to be enriched",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["iPGeodataGet"],
          OPS["iPGeodataGet"],
          "iPGeodataGet",
          args,
          false,
        ),
    },
  },
};
