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

// Auto-generated extension model for @swamp/azure/security/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security operations with no resource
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
  "initiateScan": {
    "verb": "POST",
    "path":
      "/{resourceId}/providers/Microsoft.Security/sqlVulnerabilityAssessments/default/scans/initiateScan",
    "lro": true,
    "query": [
      {
        "arg": "databaseName",
        "wire": "databaseName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
    ],
    "pathArgs": {
      "resourceId": "resourceId",
    },
  },
  "listAll": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Security/subAssessments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2019-01-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "pricingsList": {
    "verb": "GET",
    "path": "/{scopeId}/providers/Microsoft.Security/pricings",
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
      "2026-07-01",
      "2025-10-01-preview",
      "2024-01-01",
    ],
    "pathArgs": {
      "scopeId": "scopeId",
    },
  },
  "batchUpdate": {
    "verb": "POST",
    "path": "/{scopeId}/providers/Microsoft.Security/pricings/default/batch",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "plansConfigurations",
        "wire": "plansConfigurations",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
    ],
    "pathArgs": {
      "scopeId": "scopeId",
    },
  },
  "secureScoreControlDefinitionsList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Security/secureScoreControlDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01-preview",
      "2020-01-01",
    ],
  },
  "sensitivitySettingsList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Security/sensitivitySettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-02-15-preview",
    ],
  },
  "alertsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/alerts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2022-01-01",
      "2021-11-01",
      "2021-01-01",
      "2020-01-01",
      "2019-01-01",
      "2015-06-01-preview",
    ],
  },
  "allowedConnectionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/allowedConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/apiCollections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2023-11-15",
    ],
  },
  "discoveredSecuritySolutionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/discoveredSecuritySolutions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
  },
  "externalSecuritySolutionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/externalSecuritySolutions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
  },
  "jitNetworkAccessPoliciesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/jitNetworkAccessPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
  },
  "ascLocationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2015-06-01-preview",
    ],
  },
  "simulate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/default/simulate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01",
      "2022-01-01",
      "2021-11-01",
      "2021-01-01",
    ],
    "pathArgs": {
      "ascLocation": "ascLocation",
    },
  },
  "listByHomeRegion": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/allowedConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "pathArgs": {
      "ascLocation": "ascLocation",
    },
  },
  "discoveredSecuritySolutionsListByHomeRegion": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/discoveredSecuritySolutions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "pathArgs": {
      "ascLocation": "ascLocation",
    },
  },
  "externalSecuritySolutionsListByHomeRegion": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "pathArgs": {
      "ascLocation": "ascLocation",
    },
  },
  "listByRegion": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "pathArgs": {
      "ascLocation": "ascLocation",
    },
  },
  "securitySolutionsReferenceDataListByHomeRegion": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/securitySolutionsReferenceData",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
    ],
    "pathArgs": {
      "ascLocation": "ascLocation",
    },
  },
  "topologyResourcesListByHomeRegion": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/topologies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "pathArgs": {
      "ascLocation": "ascLocation",
    },
  },
  "mdeOnboardingsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/mdeOnboardings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
    ],
  },
  "mdeOnboardingsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/mdeOnboardings/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01-preview",
    ],
  },
  "pricingsList2": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/pricings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
      "2022-03-01",
      "2018-06-01",
    ],
  },
  "secureScoreControlDefinitionsListBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/secureScoreControlDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01-preview",
      "2020-01-01",
    ],
  },
  "secureScoreControlsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/secureScoreControls",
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
      "2026-01-01",
      "2020-01-01-preview",
      "2020-01-01",
    ],
  },
  "securitySolutionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/securitySolutions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
    ],
  },
  "securitySolutionsReferenceDataList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/securitySolutionsReferenceData",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
    ],
  },
  "softwareInventoriesListBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/softwareInventories",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-05-01-preview",
    ],
  },
  "tasksList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/tasks",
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
      "2026-01-01",
      "2015-06-01-preview",
    ],
  },
  "topologyList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/topologies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/alerts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2022-01-01",
      "2021-11-01",
      "2021-01-01",
      "2020-01-01",
      "2019-01-01",
      "2015-06-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "apiCollectionsListByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/apiCollections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2023-11-15",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "jitNetworkAccessPoliciesListByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/jitNetworkAccessPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "initiateScan": {
    "provider": "Microsoft.Security",
    "resourceType": "sqlVulnerabilityAssessments/default/scans/initiateScan",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "listAll": {
    "provider": "Microsoft.Security",
    "resourceType": "subAssessments",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2019-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "pricingsList": {
    "provider": "Microsoft.Security",
    "resourceType": "pricings",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2025-10-01-preview",
      "2024-01-01",
    ],
    "fieldVersions": [],
  },
  "batchUpdate": {
    "provider": "Microsoft.Security",
    "resourceType": "pricings/default/batch",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
    ],
    "fieldVersions": [],
  },
  "secureScoreControlDefinitionsList": {
    "provider": "Microsoft.Security",
    "resourceType": "secureScoreControlDefinitions",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01-preview",
      "2020-01-01",
    ],
    "fieldVersions": [],
  },
  "sensitivitySettingsList": {
    "provider": "Microsoft.Security",
    "resourceType": "sensitivitySettings",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-02-15-preview",
    ],
    "fieldVersions": [],
  },
  "alertsList": {
    "provider": "Microsoft.Security",
    "resourceType": "alerts",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2022-01-01",
      "2021-11-01",
      "2021-01-01",
      "2020-01-01",
      "2019-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "allowedConnectionsList": {
    "provider": "Microsoft.Security",
    "resourceType": "allowedConnections",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.Security",
    "resourceType": "apiCollections",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2023-11-15",
    ],
    "fieldVersions": [],
  },
  "discoveredSecuritySolutionsList": {
    "provider": "Microsoft.Security",
    "resourceType": "discoveredSecuritySolutions",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "externalSecuritySolutionsList": {
    "provider": "Microsoft.Security",
    "resourceType": "externalSecuritySolutions",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "jitNetworkAccessPoliciesList": {
    "provider": "Microsoft.Security",
    "resourceType": "jitNetworkAccessPolicies",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "ascLocationsList": {
    "provider": "Microsoft.Security",
    "resourceType": "locations",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "simulate": {
    "provider": "Microsoft.Security",
    "resourceType": "locations/alerts/default/simulate",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2022-01-01",
      "2021-11-01",
      "2021-01-01",
    ],
    "fieldVersions": [],
  },
  "listByHomeRegion": {
    "provider": "Microsoft.Security",
    "resourceType": "locations/allowedConnections",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "discoveredSecuritySolutionsListByHomeRegion": {
    "provider": "Microsoft.Security",
    "resourceType": "locations/discoveredSecuritySolutions",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "externalSecuritySolutionsListByHomeRegion": {
    "provider": "Microsoft.Security",
    "resourceType": "locations/ExternalSecuritySolutions",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByRegion": {
    "provider": "Microsoft.Security",
    "resourceType": "locations/jitNetworkAccessPolicies",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "securitySolutionsReferenceDataListByHomeRegion": {
    "provider": "Microsoft.Security",
    "resourceType": "locations/securitySolutionsReferenceData",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
    ],
    "fieldVersions": [],
  },
  "topologyResourcesListByHomeRegion": {
    "provider": "Microsoft.Security",
    "resourceType": "locations/topologies",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "mdeOnboardingsList": {
    "provider": "Microsoft.Security",
    "resourceType": "mdeOnboardings",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-10-01-preview",
    ],
    "fieldVersions": [],
  },
  "mdeOnboardingsGet": {
    "provider": "Microsoft.Security",
    "resourceType": "mdeOnboardings/default",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-10-01-preview",
    ],
    "fieldVersions": [],
  },
  "pricingsList2": {
    "provider": "Microsoft.Security",
    "resourceType": "pricings",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-01-01",
      "2022-03-01",
      "2018-06-01",
    ],
    "fieldVersions": [],
  },
  "secureScoreControlDefinitionsListBySubscription": {
    "provider": "Microsoft.Security",
    "resourceType": "secureScoreControlDefinitions",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01-preview",
      "2020-01-01",
    ],
    "fieldVersions": [],
  },
  "secureScoreControlsList": {
    "provider": "Microsoft.Security",
    "resourceType": "secureScoreControls",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01-preview",
      "2020-01-01",
    ],
    "fieldVersions": [],
  },
  "securitySolutionsList": {
    "provider": "Microsoft.Security",
    "resourceType": "securitySolutions",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
    ],
    "fieldVersions": [],
  },
  "securitySolutionsReferenceDataList": {
    "provider": "Microsoft.Security",
    "resourceType": "securitySolutionsReferenceData",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
    ],
    "fieldVersions": [],
  },
  "softwareInventoriesListBySubscription": {
    "provider": "Microsoft.Security",
    "resourceType": "softwareInventories",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "tasksList": {
    "provider": "Microsoft.Security",
    "resourceType": "tasks",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "topologyList": {
    "provider": "Microsoft.Security",
    "resourceType": "topologies",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.Security",
    "resourceType": "alerts",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2022-01-01",
      "2021-11-01",
      "2021-01-01",
      "2020-01-01",
      "2019-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "apiCollectionsListByResourceGroup": {
    "provider": "Microsoft.Security",
    "resourceType": "apiCollections",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2023-11-15",
    ],
    "fieldVersions": [],
  },
  "jitNetworkAccessPoliciesListByResourceGroup": {
    "provider": "Microsoft.Security",
    "resourceType": "jitNetworkAccessPolicies",
    "instancePath": "/providers/Microsoft.Security/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
};

const ExtensionInput = z.object({
  "name": z.string().describe(
    "The extension name. Supported values are: <br><br>**AgentlessDiscoveryForKubernetes** - Provides zero footprint, API-based discovery of Kubernetes clusters, their configurations and deployments. The collected data is used to create a contextualized security graph for Kubernetes clusters, provide risk hunting capabilities, and visualize risks and threats to  Kubernetes environments and workloads.<br>Available for CloudPosture plan and Containers plan.<br><br>**OnUploadMalwareScanning** - Limits the GB to be scanned per month for each storage account within the subscription. Once this limit reached on a given storage account, Blobs won't be scanned during current calendar month.<br>Available for StorageAccounts plan (DefenderForStorageV2 sub plans).<br><br>**SensitiveDataDiscovery** - Sensitive data discovery identifies Blob storage container with sensitive data such as credentials, credit cards, and more, to help prioritize and investigate security events.<br>Available for StorageAccounts plan (DefenderForStorageV2 sub plan) and CloudPosture plan.<br><br>**ContainerRegistriesVulnerabilityAssessments** - Provides vulnerability management for images stored in your container registries.<br>Available for CloudPosture plan and Containers plan.<br><br>**MdeDesignatedSubscription** - Direct onboarding is a seamless integration between Defender for Endpoint and Defender for Cloud that doesn’t require extra software deployment on your servers. The onboarded resources will be presented under a designated Azure Subscription you configure<br>Available for VirtualMachines plan (P1 and P2 sub plans).<br><br>**AgentlessVmScanning** - Scans your machines for installed software, vulnerabilities, malware and secret scanning without relying on agents or impacting machine performance. Learn more here https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-agentless-data-collection.<br>Available for CloudPosture plan, VirtualMachines plan (P2 sub plan) and Containers plan.<br><br>**EntraPermissionsManagement** - Permissions Management provides Cloud Infrastructure Entitlement Management (CIEM) capabilities that helps organizations to manage and control user access and entitlements in their cloud infrastructure - important attack vector for cloud environments.<br>Permissions Management analyzes all permissions and active usage, and suggests recommendations to reduce permissions to enforce the principle of least privilege. Learn more here https://learn.microsoft.com/en-us/azure/defender-for-cloud/permissions-management.<br>Available for CloudPosture plan. <br><br>**FileIntegrityMonitoring** - File integrity monitoring (FIM), examines operating system files.<br>Windows registries, Linux system files, in real time, for changes that might indicate an attack.<br>Available for VirtualMachines plan (P2 sub plan). <br><br>**ContainerSensor** - The sensor is based on IG and provides a rich threat detection suite for Kubernetes clusters, nodes, and workloads, powered by Microsoft leading threat intelligence, provides mapping to MITRE ATT&CK framework.<br>Available for Containers plan. <br><br>**AIPromptEvidence** - Exposes the prompts passed between the user and the AI model as alert evidence. This helps classify and triage the alerts with relevant user context. The prompt snippets will include only segments of the user prompt or model response that were deemed suspicious and relevant for security classifications. The prompt evidence will be available through Defender portal as part of each alert.<br>Available for AI plan. <br><br>",
  ),
  "isEnabled": z.string().describe(
    "Indicates whether the extension is enabled. Known values: True, False.",
  ),
  "additionalExtensionProperties": z.record(z.string(), z.unknown().nullable())
    .describe("Property values associated with the extension.").nullish(),
  "securityOperatorResourceId": z.string().describe(
    "Resource Id of Microsoft.Security/SecurityOperator, as an extension resource of Subscription (format: /subscriptions/{subscriptionId}/providers/Microsoft.Security/securityOperators/{operatorName}) or Management Group (format: /providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Security/securityOperators/{operatorName}).<br><br>The Security Operator should be created with a System Managed Identity which is used by Microsoft Defender for Cloud to operate on scope according to Extension configuration.",
  ).nullish(),
});

const PricingPropertiesInput = z.object({
  "pricingTier": z.string().describe(
    "Indicates whether the Defender plan is enabled on the selected scope. Microsoft Defender for Cloud is provided in two pricing tiers: free and standard. The standard tier offers advanced security capabilities, while the free tier offers basic security features. Known values: Free, Standard.",
  ),
  "subPlan": z.string().describe(
    "The sub-plan selected for a Standard pricing configuration, when more than one sub-plan is available. Each sub-plan enables a set of security features. When not specified, full plan is applied. For VirtualMachines plan, available sub plans are 'P1' & 'P2', where for resource level only 'P1' sub plan is supported.",
  ).nullish(),
  "enforce": z.string().describe(
    'If set to "False", it allows the descendants of this scope to override the pricing configuration set on this scope (allows setting inherited="False"). If set to "True", it prevents overrides and forces this pricing configuration on all the descendants of this scope. This field is only available for subscription-level pricing. Known values: False, True.',
  ).nullish(),
  "extensions": z.array(ExtensionInput).describe(
    "Optional. List of extensions offered under a plan.",
  ).nullish(),
  "securityOperatorResourceId": z.string().describe(
    "Resource Id of Microsoft.Security/SecurityOperator, as an extension resource of Subscription (format: /subscriptions/{subscriptionId}/providers/Microsoft.Security/securityOperators/{operatorName}) or Management Group (format: /providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Security/securityOperators/{operatorName}).<br><br>The Security Operator should be created with a System Managed Identity which is used by Microsoft Defender for Cloud to operate on scope according to Plan configuration.",
  ).nullish(),
});

const BatchPlanItemInput = z.object({
  "planName": z.string().describe(
    "Name of the pricing plan (e.g., VirtualMachines, StorageAccounts, CloudPosture, Containers, etc.)",
  ),
  "properties": PricingPropertiesInput.describe(
    "Pricing configuration properties for this plan",
  ),
});

const AlertSimulatorRequestPropertiesInput = z.looseObject({
  "kind": z.string().describe(
    "The kind of alert simulation. Known values: Bundles.",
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

/** Swamp extension model for Microsoft.Security operations. Registered at `@swamp/azure/security/provider`. */
export const model = {
  type: "@swamp/azure/security/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "initiateScan": {
      description: "Initiates a vulnerability assessment scan.",
      arguments: z.object({
        "resourceId": z.string().describe("Path parameter resourceId."),
        "databaseName": z.string().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["initiateScan"],
          OPS["initiateScan"],
          "initiateScan",
          args,
          false,
        ),
    },
    "listAll": {
      description:
        "Get security sub-assessments on all your scanned resources inside a subscription scope",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAll"],
          OPS["listAll"],
          "listAll",
          args,
          false,
        ),
    },
    "pricingsList": {
      description:
        "Lists Microsoft Defender for Cloud pricing configurations of the scopeId, that match the optional given $filter. Valid scopes are: subscription id or a specific resource id (Supported resources are: 'VirtualMachines, VMSS and ARC Machines'). Valid $filter is: 'name in ({planName1},{planName2},...)'. If $filter is not provided, the unfiltered list will be returned. If '$filter=name in (planName1,planName2)' is provided, the returned list includes the pricings set for 'planName1' and 'planName2' only.",
      arguments: z.object({
        "scopeId": z.string().describe("Path parameter scopeId."),
        "$filter": z.string().describe("OData filter. Optional.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["pricingsList"],
          OPS["pricingsList"],
          "pricingsList",
          args,
          false,
        ),
    },
    "batchUpdate": {
      description:
        "Updates multiple Microsoft Defender for Cloud pricing configurations for the specified subscription scope. This operation uses a best-effort approach where valid plans are saved atomically, while invalid plans return detailed error information. Only subscription-level scopes are supported for batch operations. Maximum of 30 pricing plans can be updated in a single batch request.",
      arguments: z.object({
        "scopeId": z.string().describe("Path parameter scopeId."),
        "plansConfigurations": z.array(BatchPlanItemInput).describe(
          "Array of pricing plan configurations to update. Maximum of 30 plans allowed per batch request.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["batchUpdate"],
          OPS["batchUpdate"],
          "batchUpdate",
          args,
          false,
        ),
    },
    "secureScoreControlDefinitionsList": {
      description:
        "List the available security controls, their assessments, and the max score",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["secureScoreControlDefinitionsList"],
          OPS["secureScoreControlDefinitionsList"],
          "secureScoreControlDefinitionsList",
          args,
          false,
        ),
    },
    "sensitivitySettingsList": {
      description: "Gets a list with a single sensitivity settings resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["sensitivitySettingsList"],
          OPS["sensitivitySettingsList"],
          "sensitivitySettingsList",
          args,
          false,
        ),
    },
    "alertsList": {
      description:
        "List all the alerts that are associated with the subscription",
      arguments: z.object({}),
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
    "allowedConnectionsList": {
      description:
        "Gets the list of all possible traffic between resources for the subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["allowedConnectionsList"],
          OPS["allowedConnectionsList"],
          "allowedConnectionsList",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description:
        "Gets a list of API collections within a subscription that have been onboarded to Microsoft Defender for APIs.",
      arguments: z.object({}),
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
    "discoveredSecuritySolutionsList": {
      description:
        "Gets a list of discovered Security Solutions for the subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["discoveredSecuritySolutionsList"],
          OPS["discoveredSecuritySolutionsList"],
          "discoveredSecuritySolutionsList",
          args,
          false,
        ),
    },
    "externalSecuritySolutionsList": {
      description:
        "Gets a list of external security solutions for the subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["externalSecuritySolutionsList"],
          OPS["externalSecuritySolutionsList"],
          "externalSecuritySolutionsList",
          args,
          false,
        ),
    },
    "jitNetworkAccessPoliciesList": {
      description:
        "Policies for protecting resources using Just-in-Time access control.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["jitNetworkAccessPoliciesList"],
          OPS["jitNetworkAccessPoliciesList"],
          "jitNetworkAccessPoliciesList",
          args,
          false,
        ),
    },
    "ascLocationsList": {
      description:
        "The location of the responsible ASC of the specific subscription (home region). For each subscription there is only one responsible location. The location in the response should be used to read or write other resources in ASC according to their ID.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["ascLocationsList"],
          OPS["ascLocationsList"],
          "ascLocationsList",
          args,
          false,
        ),
    },
    "simulate": {
      description: "Simulate security alerts",
      arguments: z.object({
        "ascLocation": z.string().describe("Path parameter ascLocation."),
        "properties": AlertSimulatorRequestPropertiesInput.describe(
          "Alert Simulator request body data.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["simulate"],
          OPS["simulate"],
          "simulate",
          args,
          false,
        ),
    },
    "listByHomeRegion": {
      description:
        "Gets the list of all possible traffic between resources for the subscription and location.",
      arguments: z.object({
        "ascLocation": z.string().describe("Path parameter ascLocation."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByHomeRegion"],
          OPS["listByHomeRegion"],
          "listByHomeRegion",
          args,
          false,
        ),
    },
    "discoveredSecuritySolutionsListByHomeRegion": {
      description:
        "Gets a list of discovered Security Solutions for the subscription and location.",
      arguments: z.object({
        "ascLocation": z.string().describe("Path parameter ascLocation."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["discoveredSecuritySolutionsListByHomeRegion"],
          OPS["discoveredSecuritySolutionsListByHomeRegion"],
          "discoveredSecuritySolutionsListByHomeRegion",
          args,
          false,
        ),
    },
    "externalSecuritySolutionsListByHomeRegion": {
      description:
        "Gets a list of external Security Solutions for the subscription and location.",
      arguments: z.object({
        "ascLocation": z.string().describe("Path parameter ascLocation."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["externalSecuritySolutionsListByHomeRegion"],
          OPS["externalSecuritySolutionsListByHomeRegion"],
          "externalSecuritySolutionsListByHomeRegion",
          args,
          false,
        ),
    },
    "listByRegion": {
      description:
        "Policies for protecting resources using Just-in-Time access control for the subscription, location",
      arguments: z.object({
        "ascLocation": z.string().describe("Path parameter ascLocation."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByRegion"],
          OPS["listByRegion"],
          "listByRegion",
          args,
          false,
        ),
    },
    "securitySolutionsReferenceDataListByHomeRegion": {
      description:
        "Gets list of all supported Security Solutions for subscription and location.",
      arguments: z.object({
        "ascLocation": z.string().describe("Path parameter ascLocation."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["securitySolutionsReferenceDataListByHomeRegion"],
          OPS["securitySolutionsReferenceDataListByHomeRegion"],
          "securitySolutionsReferenceDataListByHomeRegion",
          args,
          false,
        ),
    },
    "topologyResourcesListByHomeRegion": {
      description:
        "Gets a list that allows to build a topology view of a subscription and location.",
      arguments: z.object({
        "ascLocation": z.string().describe("Path parameter ascLocation."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["topologyResourcesListByHomeRegion"],
          OPS["topologyResourcesListByHomeRegion"],
          "topologyResourcesListByHomeRegion",
          args,
          false,
        ),
    },
    "mdeOnboardingsList": {
      description:
        "The configuration or data needed to onboard the machine to MDE",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["mdeOnboardingsList"],
          OPS["mdeOnboardingsList"],
          "mdeOnboardingsList",
          args,
          false,
        ),
    },
    "mdeOnboardingsGet": {
      description:
        "The default configuration or data needed to onboard the machine to MDE",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["mdeOnboardingsGet"],
          OPS["mdeOnboardingsGet"],
          "mdeOnboardingsGet",
          args,
          false,
        ),
    },
    "pricingsList2": {
      description:
        "Lists Microsoft Defender for Cloud pricing configurations in the subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["pricingsList2"],
          OPS["pricingsList2"],
          "pricingsList2",
          args,
          false,
        ),
    },
    "secureScoreControlDefinitionsListBySubscription": {
      description:
        "For a specified subscription, list the available security controls, their assessments, and the max score",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["secureScoreControlDefinitionsListBySubscription"],
          OPS["secureScoreControlDefinitionsListBySubscription"],
          "secureScoreControlDefinitionsListBySubscription",
          args,
          false,
        ),
    },
    "secureScoreControlsList": {
      description: "Get all security controls within a scope",
      arguments: z.object({
        "$expand": z.string().describe(
          "OData expand. Optional. Known values: definition.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["secureScoreControlsList"],
          OPS["secureScoreControlsList"],
          "secureScoreControlsList",
          args,
          false,
        ),
    },
    "securitySolutionsList": {
      description: "Gets a list of Security Solutions for the subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["securitySolutionsList"],
          OPS["securitySolutionsList"],
          "securitySolutionsList",
          args,
          false,
        ),
    },
    "securitySolutionsReferenceDataList": {
      description:
        "Gets a list of all supported Security Solutions for the subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["securitySolutionsReferenceDataList"],
          OPS["securitySolutionsReferenceDataList"],
          "securitySolutionsReferenceDataList",
          args,
          false,
        ),
    },
    "softwareInventoriesListBySubscription": {
      description:
        "Gets the software inventory of all virtual machines in the subscriptions.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["softwareInventoriesListBySubscription"],
          OPS["softwareInventoriesListBySubscription"],
          "softwareInventoriesListBySubscription",
          args,
          false,
        ),
    },
    "tasksList": {
      description:
        "Recommended tasks that will help improve the security of the subscription proactively",
      arguments: z.object({
        "$filter": z.string().describe("OData filter. Optional.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["tasksList"],
          OPS["tasksList"],
          "tasksList",
          args,
          false,
        ),
    },
    "topologyList": {
      description:
        "Gets a list that allows to build a topology view of a subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["topologyList"],
          OPS["topologyList"],
          "topologyList",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description:
        "List all the alerts that are associated with the resource group",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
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
    "apiCollectionsListByResourceGroup": {
      description:
        "Gets a list of API collections within a resource group that have been onboarded to Microsoft Defender for APIs.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["apiCollectionsListByResourceGroup"],
          OPS["apiCollectionsListByResourceGroup"],
          "apiCollectionsListByResourceGroup",
          args,
          false,
        ),
    },
    "jitNetworkAccessPoliciesListByResourceGroup": {
      description:
        "Policies for protecting resources using Just-in-Time access control for the subscription, location",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["jitNetworkAccessPoliciesListByResourceGroup"],
          OPS["jitNetworkAccessPoliciesListByResourceGroup"],
          "jitNetworkAccessPoliciesListByResourceGroup",
          args,
          false,
        ),
    },
  },
};
