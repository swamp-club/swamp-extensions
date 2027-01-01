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

// Auto-generated extension model for @swamp/azure/web/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web operations with no resource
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
  "getAvailableStacks": {
    "verb": "GET",
    "path": "/providers/Microsoft.Web/availableStacks",
    "lro": false,
    "query": [
      {
        "arg": "osTypeSelected",
        "wire": "osTypeSelected",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
  },
  "getFunctionAppStacks": {
    "verb": "GET",
    "path": "/providers/Microsoft.Web/functionAppStacks",
    "lro": false,
    "query": [
      {
        "arg": "stackOsType",
        "wire": "stackOsType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
    ],
  },
  "getFunctionAppStacksForLocation": {
    "verb": "GET",
    "path": "/providers/Microsoft.Web/locations/{location}/functionAppStacks",
    "lro": false,
    "query": [
      {
        "arg": "stackOsType",
        "wire": "stackOsType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "getWebAppStacksForLocation": {
    "verb": "GET",
    "path": "/providers/Microsoft.Web/locations/{location}/webAppStacks",
    "lro": false,
    "query": [
      {
        "arg": "stackOsType",
        "wire": "stackOsType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "getWebAppStacks": {
    "verb": "GET",
    "path": "/providers/Microsoft.Web/webAppStacks",
    "lro": false,
    "query": [
      {
        "arg": "stackOsType",
        "wire": "stackOsType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
    ],
  },
  "listAseRegions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/aseRegions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
    ],
  },
  "getAvailableStacksOnPrem": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/availableStacks",
    "lro": false,
    "query": [
      {
        "arg": "osTypeSelected",
        "wire": "osTypeSelected",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
  },
  "listBillingMeters": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/billingMeters",
    "lro": false,
    "query": [
      {
        "arg": "billingLocation",
        "wire": "billingLocation",
      },
      {
        "arg": "osType",
        "wire": "osType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/checknameavailability",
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
      {
        "arg": "isFqdn",
        "wire": "isFqdn",
      },
      {
        "arg": "environmentId",
        "wire": "environmentId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
      "2015-08-01",
    ],
  },
  "connectionGatewaysList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/connectionGateways",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
  },
  "listSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/containerApps/{name}/listSecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
    ],
    "pathArgs": {
      "name": "name",
    },
  },
  "customApisList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/customApis",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "skiptoken",
        "wire": "skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
  },
  "listCustomHostNameSites": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/customhostnameSites",
    "lro": false,
    "query": [
      {
        "arg": "hostname",
        "wire": "hostname",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
    ],
  },
  "getSubscriptionDeploymentLocations": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/deploymentLocations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
  },
  "listGeoRegions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/geoRegions",
    "lro": false,
    "query": [
      {
        "arg": "sku",
        "wire": "sku",
      },
      {
        "arg": "linuxWorkersEnabled",
        "wire": "linuxWorkersEnabled",
      },
      {
        "arg": "xenonWorkersEnabled",
        "wire": "xenonWorkersEnabled",
      },
      {
        "arg": "linuxDynamicWorkersEnabled",
        "wire": "linuxDynamicWorkersEnabled",
      },
      {
        "arg": "customModeWorkersEnabled",
        "wire": "customModeWorkersEnabled",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
      "2015-08-01",
    ],
  },
  "isHostingEnvironmentNameAvailable": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/ishostingenvironmentnameavailable",
    "lro": false,
    "query": [
      {
        "arg": "name",
        "wire": "name",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "listSiteIdentifiersAssignedToHostName": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/listSitesAssignedToHostName",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
  },
  "regionalCheckNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/checknameavailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceGroupName",
        "wire": "resourceGroupName",
      },
      {
        "arg": "autoGeneratedDomainNameLabelScope",
        "wire": "autoGeneratedDomainNameLabelScope",
      },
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
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "connectionGatewayInstallationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/connectionGatewayInstallations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "extractApiDefinitionFromWsdl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/extractApiDefinitionFromWsdl",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "url",
        "wire": "url",
      },
      {
        "arg": "content",
        "wire": "content",
      },
      {
        "arg": "service",
        "wire": "service",
      },
      {
        "arg": "importMethod",
        "wire": "importMethod",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listWsdlInterfaces": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/listWsdlInterfaces",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "url",
        "wire": "url",
      },
      {
        "arg": "content",
        "wire": "content",
      },
      {
        "arg": "service",
        "wire": "service",
      },
      {
        "arg": "importMethod",
        "wire": "importMethod",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "managedApisList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/managedApis",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
      "2015-08-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "previewWorkflow": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/previewStaticSiteWorkflowFile",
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
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "getUsagesInLocationList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listPremierAddOnOffers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/premieraddonoffers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
      "2015-08-01",
    ],
  },
  "getSubscriptionPublishingCredentials": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/publishingCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "updateSubscriptionPublishingCredentials": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/publishingCredentials",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
  "recommendationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/recommendations",
    "lro": false,
    "query": [
      {
        "arg": "featured",
        "wire": "featured",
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
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
      "2015-08-01",
    ],
  },
  "disableRecommendationForSubscription": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/recommendations/{name}/disable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "pathArgs": {
      "name": "name",
    },
  },
  "resetAllFilters": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/recommendations/reset",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
  },
  "resourceHealthMetadataNonResourceList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/resourceHealthMetadata",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
  },
  "listSkus": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.Web/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
  },
  "verifyHostingEnvironmentVnet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/verifyHostingEnvironmentVnet",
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
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connectionGateways",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "connectionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connections",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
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
      "2016-06-01",
      "2015-08-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "getCsrs": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/csrs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "customApisListByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/customApis",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "skiptoken",
        "wire": "skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "getDeletedSites": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/deletedSites",
    "lro": false,
    "query": [
      {
        "arg": "propertiesToInclude",
        "wire": "propertiesToInclude",
      },
      {
        "arg": "includeSiteTypes",
        "wire": "includeSiteTypes",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "resourceHealthMetadataNonResourceListByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/resourceHealthMetadata",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/validate",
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
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "validateContainerSettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/validateContainerSettings",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "baseUrl",
        "wire": "baseUrl",
      },
      {
        "arg": "username",
        "wire": "username",
      },
      {
        "arg": "password",
        "wire": "password",
      },
      {
        "arg": "repository",
        "wire": "repository",
      },
      {
        "arg": "tag",
        "wire": "tag",
      },
      {
        "arg": "platform",
        "wire": "platform",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "getAvailableStacks": {
    "provider": "Microsoft.Web",
    "resourceType": "availableStacks",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "getFunctionAppStacks": {
    "provider": "Microsoft.Web",
    "resourceType": "functionAppStacks",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
    ],
    "fieldVersions": [],
  },
  "getFunctionAppStacksForLocation": {
    "provider": "Microsoft.Web",
    "resourceType": "locations/functionAppStacks",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
    ],
    "fieldVersions": [],
  },
  "getWebAppStacksForLocation": {
    "provider": "Microsoft.Web",
    "resourceType": "locations/webAppStacks",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
    ],
    "fieldVersions": [],
  },
  "getWebAppStacks": {
    "provider": "Microsoft.Web",
    "resourceType": "webAppStacks",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
    ],
    "fieldVersions": [],
  },
  "listAseRegions": {
    "provider": "Microsoft.Web",
    "resourceType": "aseRegions",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
    ],
    "fieldVersions": [],
  },
  "getAvailableStacksOnPrem": {
    "provider": "Microsoft.Web",
    "resourceType": "availableStacks",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "listBillingMeters": {
    "provider": "Microsoft.Web",
    "resourceType": "billingMeters",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "checkNameAvailability": {
    "provider": "Microsoft.Web",
    "resourceType": "checknameavailability",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  "connectionGatewaysList": {
    "provider": "Microsoft.Web",
    "resourceType": "connectionGateways",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  "listSecrets": {
    "provider": "Microsoft.Web",
    "resourceType": "containerApps/listSecrets",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
    ],
    "fieldVersions": [],
  },
  "customApisList": {
    "provider": "Microsoft.Web",
    "resourceType": "customApis",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  "listCustomHostNameSites": {
    "provider": "Microsoft.Web",
    "resourceType": "customhostnameSites",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
    ],
    "fieldVersions": [],
  },
  "getSubscriptionDeploymentLocations": {
    "provider": "Microsoft.Web",
    "resourceType": "deploymentLocations",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "listGeoRegions": {
    "provider": "Microsoft.Web",
    "resourceType": "geoRegions",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  "isHostingEnvironmentNameAvailable": {
    "provider": "Microsoft.Web",
    "resourceType": "ishostingenvironmentnameavailable",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  "listSiteIdentifiersAssignedToHostName": {
    "provider": "Microsoft.Web",
    "resourceType": "listSitesAssignedToHostName",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "regionalCheckNameAvailability": {
    "provider": "Microsoft.Web",
    "resourceType": "locations/checknameavailability",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
    ],
    "fieldVersions": [],
  },
  "connectionGatewayInstallationsList": {
    "provider": "Microsoft.Web",
    "resourceType": "locations/connectionGatewayInstallations",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  "extractApiDefinitionFromWsdl": {
    "provider": "Microsoft.Web",
    "resourceType": "locations/extractApiDefinitionFromWsdl",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  "listWsdlInterfaces": {
    "provider": "Microsoft.Web",
    "resourceType": "locations/listWsdlInterfaces",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  "managedApisList": {
    "provider": "Microsoft.Web",
    "resourceType": "locations/managedApis",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2016-06-01",
      "2015-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "previewWorkflow": {
    "provider": "Microsoft.Web",
    "resourceType": "locations/previewStaticSiteWorkflowFile",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
    ],
    "fieldVersions": [],
  },
  "getUsagesInLocationList": {
    "provider": "Microsoft.Web",
    "resourceType": "locations/usages",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
    ],
    "fieldVersions": [],
  },
  "listPremierAddOnOffers": {
    "provider": "Microsoft.Web",
    "resourceType": "premieraddonoffers",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  "getSubscriptionPublishingCredentials": {
    "provider": "Microsoft.Web",
    "resourceType": "publishingCredentials",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  "updateSubscriptionPublishingCredentials": {
    "provider": "Microsoft.Web",
    "resourceType": "publishingCredentials",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  "recommendationsList": {
    "provider": "Microsoft.Web",
    "resourceType": "recommendations",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  "disableRecommendationForSubscription": {
    "provider": "Microsoft.Web",
    "resourceType": "recommendations/disable",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "resetAllFilters": {
    "provider": "Microsoft.Web",
    "resourceType": "recommendations/reset",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "resourceHealthMetadataNonResourceList": {
    "provider": "Microsoft.Web",
    "resourceType": "resourceHealthMetadata",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "listSkus": {
    "provider": "Microsoft.Web",
    "resourceType": "skus",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "verifyHostingEnvironmentVnet": {
    "provider": "Microsoft.Web",
    "resourceType": "verifyHostingEnvironmentVnet",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.Web",
    "resourceType": "connectionGateways",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  "connectionsList": {
    "provider": "Microsoft.Web",
    "resourceType": "connections",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2016-06-01",
      "2015-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "getCsrs": {
    "provider": "Microsoft.Web",
    "resourceType": "csrs",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  "customApisListByResourceGroup": {
    "provider": "Microsoft.Web",
    "resourceType": "customApis",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  "getDeletedSites": {
    "provider": "Microsoft.Web",
    "resourceType": "deletedSites",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  "resourceHealthMetadataNonResourceListByResourceGroup": {
    "provider": "Microsoft.Web",
    "resourceType": "resourceHealthMetadata",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "validate": {
    "provider": "Microsoft.Web",
    "resourceType": "validate",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-03-01",
    ],
    "fieldVersions": [],
  },
  "validateContainerSettings": {
    "provider": "Microsoft.Web",
    "resourceType": "validateContainerSettings",
    "instancePath": "/providers/Microsoft.Web/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-02-01",
    ],
    "fieldVersions": [],
  },
};

const WsdlServiceInput = z.object({
  "qualifiedName": z.string().describe("The service's qualified name"),
  "endpointQualifiedNames": z.array(z.string()).describe(
    "List of the endpoints' qualified names",
  ).nullish(),
});

const StaticSiteBuildPropertiesInput = z.object({
  "appLocation": z.string().describe(
    "The path to the app code within the repository.",
  ).nullish(),
  "apiLocation": z.string().describe(
    "The path to the api code within the repository.",
  ).nullish(),
  "appArtifactLocation": z.string().describe(
    "Deprecated: The path of the app artifacts after building (deprecated in favor of OutputLocation)",
  ).nullish(),
  "outputLocation": z.string().describe(
    "The output path of the app after building.",
  ).nullish(),
  "appBuildCommand": z.string().describe(
    "A custom command to run during deployment of the static content application.",
  ).nullish(),
  "apiBuildCommand": z.string().describe(
    "A custom command to run during deployment of the Azure Functions API application.",
  ).nullish(),
  "skipGithubActionWorkflowGeneration": z.boolean().describe(
    "Skip Github Action workflow generation.",
  ).nullish(),
  "githubActionSecretNameOverride": z.string().describe(
    "Github Action secret name override.",
  ).nullish(),
});

const StaticSitesWorkflowPreviewRequestPropertiesInput = z.object({
  "repositoryUrl": z.string().describe(
    "URL for the repository of the static site.",
  ).nullish(),
  "branch": z.string().describe("The target branch in the repository.")
    .nullish(),
  "buildProperties": StaticSiteBuildPropertiesInput.describe(
    "Build properties to configure on the repository.",
  ).nullish(),
});

const VnetParametersPropertiesInput = z.object({
  "vnetResourceGroup": z.string().describe(
    "The Resource Group of the VNET to be validated",
  ).nullish(),
  "vnetName": z.string().describe("The name of the VNET to be validated")
    .nullish(),
  "vnetSubnetName": z.string().describe("The subnet name to be validated")
    .nullish(),
  "subnetResourceId": z.string().describe(
    "The ARM Resource ID of the subnet to validate",
  ).nullish(),
});

const VirtualNetworkProfileInput = z.object({
  "id": z.string().describe("Resource id of the Virtual Network."),
  "subnet": z.string().describe("Subnet within the Virtual Network.").nullish(),
});

const NameValuePairInput = z.object({
  "name": z.string().describe("Pair name.").nullish(),
  "value": z.string().describe("Pair value.").nullish(),
});

const CustomDnsSuffixConfigurationPropertiesInput = z.object({
  "dnsSuffix": z.string().describe(
    "The default custom domain suffix to use for all sites deployed on the ASE.",
  ).nullish(),
  "certificateUrl": z.string().describe(
    "The URL referencing the Azure Key Vault certificate secret that should be used as the default SSL/TLS certificate for sites with the custom domain suffix.",
  ).nullish(),
  "keyVaultReferenceIdentity": z.string().describe(
    "The user-assigned identity to use for resolving the key vault certificate reference. If not specified, the system-assigned ASE identity will be used if available.",
  ).nullish(),
});

const CustomDnsSuffixConfigurationInput = z.object({
  "name": z.string().nullish(),
  "properties": CustomDnsSuffixConfigurationPropertiesInput.describe(
    "CustomDnsSuffixConfiguration resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const AseV3NetworkingConfigurationPropertiesInput = z.object({
  "allowNewPrivateEndpointConnections": z.boolean().describe(
    "Property to enable and disable new private endpoint connection creation on ASE",
  ).nullish(),
  "ftpEnabled": z.boolean().describe(
    "Property to enable and disable FTP on ASEV3",
  ).nullish(),
  "remoteDebugEnabled": z.boolean().describe(
    "Property to enable and disable Remote Debug on ASEV3",
  ).nullish(),
  "inboundIpAddressOverride": z.string().describe(
    "Customer provided Inbound IP Address. Only able to be set on Ase create.",
  ).nullish(),
});

const AseV3NetworkingConfigurationInput = z.object({
  "name": z.string().nullish(),
  "properties": AseV3NetworkingConfigurationPropertiesInput.describe(
    "AseV3NetworkingConfiguration resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const AppServiceEnvironmentInput = z.object({
  "virtualNetwork": VirtualNetworkProfileInput.describe(
    "Description of the Virtual Network.",
  ),
  "internalLoadBalancingMode": z.string().describe(
    "Specifies which endpoints to serve internally in the Virtual Network for the App Service Environment. Known values: None, Web, Publishing, Web, Publishing.",
  ).nullish(),
  "multiSize": z.string().describe('Front-end VM size, e.g. "Medium", "Large".')
    .nullish(),
  "ipsslAddressCount": z.number().int().describe(
    "Number of IP SSL addresses reserved for the App Service Environment.",
  ).nullish(),
  "dnsSuffix": z.string().describe("DNS suffix of the App Service Environment.")
    .nullish(),
  "frontEndScaleFactor": z.number().int().describe(
    "Scale factor for front-ends.",
  ).nullish(),
  "clusterSettings": z.array(NameValuePairInput).describe(
    "Custom settings for changing the behavior of the App Service Environment.",
  ).nullish(),
  "userWhitelistedIpRanges": z.array(z.string()).describe(
    "User added ip ranges to whitelist on ASE db",
  ).nullish(),
  "upgradePreference": z.string().describe(
    "Upgrade Preference Known values: None, Early, Late, Manual.",
  ).nullish(),
  "dedicatedHostCount": z.number().int().describe("Dedicated Host Count")
    .nullish(),
  "zoneRedundant": z.boolean().describe(
    "Whether or not this App Service Environment is zone-redundant.",
  ).nullish(),
  "customDnsSuffixConfiguration": CustomDnsSuffixConfigurationInput.describe(
    "Full view of the custom domain suffix configuration for ASEv3.",
  ).nullish(),
  "networkingConfiguration": AseV3NetworkingConfigurationInput.describe(
    "Full view of networking configuration for an ASE.",
  ).nullish(),
});

const ValidatePropertiesInput = z.object({
  "serverFarmId": z.string().describe(
    "ARM resource ID of an App Service plan that would host the app.",
  ).nullish(),
  "skuName": z.string().describe(
    "Name of the target SKU for the App Service plan.",
  ).nullish(),
  "needLinuxWorkers": z.boolean().describe(
    "<code>true</code> if App Service plan is for Linux workers; otherwise, <code>false</code>.",
  ).nullish(),
  "isSpot": z.boolean().describe(
    "<code>true</code> if App Service plan is for Spot instances; otherwise, <code>false</code>.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "Target capacity of the App Service plan (number of VMs).",
  ).nullish(),
  "hostingEnvironment": z.string().describe(
    "Name of App Service Environment where app or App Service plan should be created.",
  ).nullish(),
  "isXenon": z.boolean().describe(
    "<code>true</code> if App Service plan is running as a windows container",
  ).nullish(),
  "containerRegistryBaseUrl": z.string().describe(
    "Base URL of the container registry",
  ).nullish(),
  "containerRegistryUsername": z.string().describe(
    "Username for to access the container registry",
  ).nullish(),
  "containerRegistryPassword": z.string().meta({ sensitive: true }).describe(
    "Password for to access the container registry",
  ).nullish(),
  "containerImageRepository": z.string().describe(
    "Repository name (image name)",
  ).nullish(),
  "containerImageTag": z.string().describe("Image tag").nullish(),
  "containerImagePlatform": z.string().describe("Platform (windows or linux)")
    .nullish(),
  "appServiceEnvironment": AppServiceEnvironmentInput.describe(
    "App Service Environment Properties",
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

/** Swamp extension model for Microsoft.Web operations. Registered at `@swamp/azure/web/provider`. */
export const model = {
  type: "@swamp/azure/web/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: listSecrets, disableRecommendationForSubscription",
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
    "getAvailableStacks": {
      description:
        "Description for Get available application frameworks and their versions",
      arguments: z.object({
        "osTypeSelected": z.string().describe(
          "Known values: Windows, Linux, WindowsFunctions, LinuxFunctions, All.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getAvailableStacks"],
          OPS["getAvailableStacks"],
          "getAvailableStacks",
          args,
          false,
        ),
    },
    "getFunctionAppStacks": {
      description:
        "Description for Get available Function app frameworks and their versions",
      arguments: z.object({
        "stackOsType": z.string().describe(
          "Stack OS Type Known values: Windows, Linux, All.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getFunctionAppStacks"],
          OPS["getFunctionAppStacks"],
          "getFunctionAppStacks",
          args,
          false,
        ),
    },
    "getFunctionAppStacksForLocation": {
      description:
        "Description for Get available Function app frameworks and their versions for location",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "stackOsType": z.string().describe(
          "Stack OS Type Known values: Windows, Linux, All.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getFunctionAppStacksForLocation"],
          OPS["getFunctionAppStacksForLocation"],
          "getFunctionAppStacksForLocation",
          args,
          false,
        ),
    },
    "getWebAppStacksForLocation": {
      description:
        "Description for Get available Web app frameworks and their versions for location",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "stackOsType": z.string().describe(
          "Stack OS Type Known values: Windows, Linux, All.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getWebAppStacksForLocation"],
          OPS["getWebAppStacksForLocation"],
          "getWebAppStacksForLocation",
          args,
          false,
        ),
    },
    "getWebAppStacks": {
      description:
        "Description for Get available Web app frameworks and their versions",
      arguments: z.object({
        "stackOsType": z.string().describe(
          "Stack OS Type Known values: Windows, Linux, All.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getWebAppStacks"],
          OPS["getWebAppStacks"],
          "getWebAppStacks",
          args,
          false,
        ),
    },
    "listAseRegions": {
      description:
        "Description for get a list of available ASE regions and its supported Skus.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAseRegions"],
          OPS["listAseRegions"],
          "listAseRegions",
          args,
          false,
        ),
    },
    "getAvailableStacksOnPrem": {
      description:
        "Description for Get available application frameworks and their versions",
      arguments: z.object({
        "osTypeSelected": z.string().describe(
          "Known values: Windows, Linux, WindowsFunctions, LinuxFunctions, All.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getAvailableStacksOnPrem"],
          OPS["getAvailableStacksOnPrem"],
          "getAvailableStacksOnPrem",
          args,
          false,
        ),
    },
    "listBillingMeters": {
      description:
        "Description for Gets a list of meters for a given location.",
      arguments: z.object({
        "billingLocation": z.string().describe(
          "Azure Location of billable resource",
        ).optional(),
        "osType": z.string().describe("App Service OS type meters used for")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBillingMeters"],
          OPS["listBillingMeters"],
          "listBillingMeters",
          args,
          false,
        ),
    },
    "checkNameAvailability": {
      description: "Description for Check if a resource name is available.",
      arguments: z.object({
        "name": z.string().describe("Resource name to verify.").nullish(),
        "type": z.string().describe(
          "Resource type used for verification. Known values: Site, Slot, HostingEnvironment, PublishingUser, Microsoft.Web/sites, Microsoft.Web/sites/slots, Microsoft.Web/hostingEnvironments, Microsoft.Web/publishingUsers.",
        ).nullish(),
        "isFqdn": z.boolean().describe("Is fully qualified domain name.")
          .nullish(),
        "environmentId": z.string().describe(
          "Azure Resource Manager ID of the customer's selected Container Apps Environment on which to host the Function app. This must be of the form /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.App/managedEnvironments/{managedEnvironmentName}",
        ).nullish(),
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
    "connectionGatewaysList": {
      description: "Gets a list of gateways under a subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["connectionGatewaysList"],
          OPS["connectionGatewaysList"],
          "connectionGatewaysList",
          args,
          false,
        ),
    },
    "listSecrets": {
      description: "List secrets for a container app",
      arguments: z.object({
        "name": z.string().describe("Path parameter name."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listSecrets"],
          OPS["listSecrets"],
          "listSecrets",
          args,
          false,
          "secretResult",
        ),
    },
    "customApisList": {
      description: "Gets a list of all custom APIs for a subscription id",
      arguments: z.object({
        "$top": z.number().int().describe(
          "The number of items to be included in the result",
        ).optional(),
        "skiptoken": z.string().describe("Skip Token").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["customApisList"],
          OPS["customApisList"],
          "customApisList",
          args,
          false,
          "secretResult",
        ),
    },
    "listCustomHostNameSites": {
      description: "Get custom hostnames under this subscription",
      arguments: z.object({
        "hostname": z.string().describe("Specific hostname").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listCustomHostNameSites"],
          OPS["listCustomHostNameSites"],
          "listCustomHostNameSites",
          args,
          false,
        ),
    },
    "getSubscriptionDeploymentLocations": {
      description:
        "Description for Gets list of available geo regions plus ministamps",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getSubscriptionDeploymentLocations"],
          OPS["getSubscriptionDeploymentLocations"],
          "getSubscriptionDeploymentLocations",
          args,
          false,
        ),
    },
    "listGeoRegions": {
      description:
        "Description for Get a list of available geographical regions.",
      arguments: z.object({
        "sku": z.string().describe(
          "Name of SKU used to filter the regions. Known values: Free, Shared, Basic, Standard, Premium, Dynamic, Isolated, IsolatedV2, PremiumV2, PremiumV3, PremiumContainer, ElasticPremium, ElasticIsolated, FlexConsumption.",
        ).optional(),
        "linuxWorkersEnabled": z.boolean().describe(
          "Specify <code>true</code> if you want to filter to only regions that support Linux workers.",
        ).optional(),
        "xenonWorkersEnabled": z.boolean().describe(
          "Specify <code>true</code> if you want to filter to only regions that support Xenon workers.",
        ).optional(),
        "linuxDynamicWorkersEnabled": z.boolean().describe(
          "Specify <code>true</code> if you want to filter to only regions that support Linux Consumption Workers.",
        ).optional(),
        "customModeWorkersEnabled": z.boolean().describe(
          "Specify <code>true</code> if you want to filter to only regions that support App Service Plans with <code>IsCustomMode</code> set to <code>true</code>.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listGeoRegions"],
          OPS["listGeoRegions"],
          "listGeoRegions",
          args,
          false,
        ),
    },
    "isHostingEnvironmentNameAvailable": {
      description: "Whether hosting environment name is available",
      arguments: z.object({
        "name": z.string().describe("Hosting environment name"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["isHostingEnvironmentNameAvailable"],
          OPS["isHostingEnvironmentNameAvailable"],
          "isHostingEnvironmentNameAvailable",
          args,
          false,
        ),
    },
    "listSiteIdentifiersAssignedToHostName": {
      description:
        "Description for List all apps that are assigned to a hostname.",
      arguments: z.object({
        "name": z.string().describe("Name of the object.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listSiteIdentifiersAssignedToHostName"],
          OPS["listSiteIdentifiersAssignedToHostName"],
          "listSiteIdentifiersAssignedToHostName",
          args,
          false,
        ),
    },
    "regionalCheckNameAvailability": {
      description: "Check if a resource name is available for DNL sites.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "resourceGroupName": z.string().describe("Resource group name")
          .nullish(),
        "autoGeneratedDomainNameLabelScope": z.string().describe(
          "Indicates the endpoint name reuse scope.The default value is TenantReuse.\nSupported values are TenantReuse, SubscriptionReuse, ResourceGroupReuse, NoReuse",
        ).nullish(),
        "name": z.string().describe("Resource name to verify.").nullish(),
        "type": z.string().describe(
          "Resource type used for verification. Known values: Site, Slot, HostingEnvironment, PublishingUser, Microsoft.Web/sites, Microsoft.Web/sites/slots, Microsoft.Web/hostingEnvironments, Microsoft.Web/publishingUsers.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["regionalCheckNameAvailability"],
          OPS["regionalCheckNameAvailability"],
          "regionalCheckNameAvailability",
          args,
          false,
        ),
    },
    "connectionGatewayInstallationsList": {
      description:
        "Gets a list of installed gateways that the user is an admin of, in a specific subscription and at a certain location",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["connectionGatewayInstallationsList"],
          OPS["connectionGatewayInstallationsList"],
          "connectionGatewayInstallationsList",
          args,
          false,
        ),
    },
    "extractApiDefinitionFromWsdl": {
      description: "Parses the specified WSDL and extracts the API definition",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "url": z.string().describe("The WSDL URL").nullish(),
        "content": z.string().describe("The WSDL content").nullish(),
        "service": WsdlServiceInput.describe(
          "The service with name and endpoint names",
        ).nullish(),
        "importMethod": z.string().describe(
          "The WSDL import method Known values: NotSpecified, SoapToRest, SoapPassThrough.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["extractApiDefinitionFromWsdl"],
          OPS["extractApiDefinitionFromWsdl"],
          "extractApiDefinitionFromWsdl",
          args,
          false,
        ),
    },
    "listWsdlInterfaces": {
      description: "This returns the list of interfaces in the WSDL",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "url": z.string().describe("The WSDL URL").nullish(),
        "content": z.string().describe("The WSDL content").nullish(),
        "service": WsdlServiceInput.describe(
          "The service with name and endpoint names",
        ).nullish(),
        "importMethod": z.string().describe(
          "The WSDL import method Known values: NotSpecified, SoapToRest, SoapPassThrough.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listWsdlInterfaces"],
          OPS["listWsdlInterfaces"],
          "listWsdlInterfaces",
          args,
          false,
        ),
    },
    "managedApisList": {
      description: "Gets a list of managed APIs",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["managedApisList"],
          OPS["managedApisList"],
          "managedApisList",
          args,
          false,
          "secretResult",
        ),
    },
    "previewWorkflow": {
      description:
        "Description for Generates a preview workflow file for the static site",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "kind": z.string().describe("Kind of resource.").nullish(),
        "properties": StaticSitesWorkflowPreviewRequestPropertiesInput.describe(
          "StaticSitesWorkflowPreviewRequest resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["previewWorkflow"],
          OPS["previewWorkflow"],
          "previewWorkflow",
          args,
          false,
        ),
    },
    "getUsagesInLocationList": {
      description:
        "List usages in cores for all skus used by a subscription in a given location, for a specific quota type.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getUsagesInLocationList"],
          OPS["getUsagesInLocationList"],
          "getUsagesInLocationList",
          args,
          false,
        ),
    },
    "listPremierAddOnOffers": {
      description: "Description for List all premier add-on offers.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listPremierAddOnOffers"],
          OPS["listPremierAddOnOffers"],
          "listPremierAddOnOffers",
          args,
          false,
        ),
    },
    "getSubscriptionPublishingCredentials": {
      description: "Gets publishing credentials for the subscription owner",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getSubscriptionPublishingCredentials"],
          OPS["getSubscriptionPublishingCredentials"],
          "getSubscriptionPublishingCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "updateSubscriptionPublishingCredentials": {
      description: "Updates publishing credentials for the subscription owner",
      arguments: z.object({
        "id": z.string().describe("Resource Id").nullish(),
        "name": z.string().describe("Resource Name").nullish(),
        "kind": z.string().describe("Kind of resource").nullish(),
        "location": z.string().describe("Resource Location").nullish(),
        "type": z.string().describe("Resource type").nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags",
        ).nullish(),
        "properties": z.object({
          "name": z.string().describe("Username (internal)").nullish(),
          "publishingUserName": z.string().describe(
            "Username used for publishing",
          ).nullish(),
          "publishingPassword": z.string().meta({ sensitive: true }).describe(
            "Password used for publishing",
          ).nullish(),
          "scmUri": z.string().describe(
            "Service Control Manager URI, including username and password",
          ).nullish(),
        }).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["updateSubscriptionPublishingCredentials"],
          OPS["updateSubscriptionPublishingCredentials"],
          "updateSubscriptionPublishingCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "recommendationsList": {
      description:
        "Description for List all recommendations for a subscription.",
      arguments: z.object({
        "featured": z.boolean().describe(
          "Specify <code>true</code> to return only the most critical recommendations. The default is <code>false</code>, which returns all recommendations.",
        ).optional(),
        "$filter": z.string().describe(
          "Filter is specified by using OData syntax. Example: $filter=channel eq 'Api' or channel eq 'Notification' and startTime eq 2014-01-01T00:00:00Z and endTime eq 2014-12-31T23:59:59Z and timeGrain eq duration'[PT1H|PT1M|P1D]",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["recommendationsList"],
          OPS["recommendationsList"],
          "recommendationsList",
          args,
          false,
        ),
    },
    "disableRecommendationForSubscription": {
      description:
        "Description for Disables the specified rule so it will not apply to a subscription in the future.",
      arguments: z.object({
        "name": z.string().describe("Path parameter name."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["disableRecommendationForSubscription"],
          OPS["disableRecommendationForSubscription"],
          "disableRecommendationForSubscription",
          args,
          false,
        ),
    },
    "resetAllFilters": {
      description:
        "Description for Reset all recommendation opt-out settings for a subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resetAllFilters"],
          OPS["resetAllFilters"],
          "resetAllFilters",
          args,
          false,
        ),
    },
    "resourceHealthMetadataNonResourceList": {
      description:
        "Description for List all ResourceHealthMetadata for all sites in the subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resourceHealthMetadataNonResourceList"],
          OPS["resourceHealthMetadataNonResourceList"],
          "resourceHealthMetadataNonResourceList",
          args,
          false,
        ),
    },
    "listSkus": {
      description: "Description for List all SKUs.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listSkus"],
          OPS["listSkus"],
          "listSkus",
          args,
          false,
        ),
    },
    "verifyHostingEnvironmentVnet": {
      description:
        "Description for Verifies if this VNET is compatible with an App Service Environment by analyzing the Network Security Group rules.",
      arguments: z.object({
        "kind": z.string().describe("Kind of resource.").nullish(),
        "properties": VnetParametersPropertiesInput.describe(
          "VnetParameters resource specific properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["verifyHostingEnvironmentVnet"],
          OPS["verifyHostingEnvironmentVnet"],
          "verifyHostingEnvironmentVnet",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description:
        "Gets a list of gateways under a subscription and in a specific resource group",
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
    "connectionsList": {
      description: "Gets a list of connections",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "$top": z.number().int().describe(
          "The number of items to be included in the result",
        ).optional(),
        "$filter": z.string().describe("The filter to apply on the operation")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["connectionsList"],
          OPS["connectionsList"],
          "connectionsList",
          args,
          false,
        ),
    },
    "getCsrs": {
      description:
        "Gets the certificate signing requests for a subscription in the specified resource group",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getCsrs"],
          OPS["getCsrs"],
          "getCsrs",
          args,
          false,
          "secretResult",
        ),
    },
    "customApisListByResourceGroup": {
      description:
        "Gets a list of all custom APIs in a subscription for a specific resource group",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "$top": z.number().int().describe(
          "The number of items to be included in the result",
        ).optional(),
        "skiptoken": z.string().describe("Skip Token").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["customApisListByResourceGroup"],
          OPS["customApisListByResourceGroup"],
          "customApisListByResourceGroup",
          args,
          false,
          "secretResult",
        ),
    },
    "getDeletedSites": {
      description: "Gets deleted web apps in subscription",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "propertiesToInclude": z.string().describe(
          "Additional web app properties included in the response",
        ).optional(),
        "includeSiteTypes": z.string().describe(
          "Types of apps included in the response",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getDeletedSites"],
          OPS["getDeletedSites"],
          "getDeletedSites",
          args,
          false,
          "secretResult",
        ),
    },
    "resourceHealthMetadataNonResourceListByResourceGroup": {
      description:
        "Description for List all ResourceHealthMetadata for all sites in the resource group in the subscription.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resourceHealthMetadataNonResourceListByResourceGroup"],
          OPS["resourceHealthMetadataNonResourceListByResourceGroup"],
          "resourceHealthMetadataNonResourceListByResourceGroup",
          args,
          false,
        ),
    },
    "validate": {
      description: "Description for Validate if a resource can be created.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "name": z.string().describe("Resource name to verify.").nullish(),
        "type": z.string().describe(
          "Resource type used for verification. Known values: ServerFarm, Site, Microsoft.Web/hostingEnvironments.",
        ).nullish(),
        "location": z.string().describe("Expected location of the resource.")
          .nullish(),
        "properties": ValidatePropertiesInput.describe(
          "Properties of the resource to validate.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validate"],
          OPS["validate"],
          "validate",
          args,
          false,
        ),
    },
    "validateContainerSettings": {
      description: "Validate if the container settings are correct.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "baseUrl": z.string().describe("Base URL of the container registry")
          .nullish(),
        "username": z.string().describe(
          "Username for to access the container registry",
        ).nullish(),
        "password": z.string().meta({ sensitive: true }).describe(
          "Password for to access the container registry",
        ).nullish(),
        "repository": z.string().describe("Repository name (image name)")
          .nullish(),
        "tag": z.string().describe("Image tag").nullish(),
        "platform": z.string().describe("Platform (windows or linux)")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateContainerSettings"],
          OPS["validateContainerSettings"],
          "validateContainerSettings",
          args,
          false,
        ),
    },
  },
};
