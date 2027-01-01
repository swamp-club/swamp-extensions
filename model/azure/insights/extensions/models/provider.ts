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

// Auto-generated extension model for @swamp/azure/insights/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights operations with no resource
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
  "getReadOnly": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.Insights/generateDiagnosticServiceReadOnlyToken",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-03-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "getReadWrite": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.Insights/generateDiagnosticServiceReadWriteToken",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-03-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "liveTokenGet": {
    "verb": "POST",
    "path": "/{resourceUri}/providers/Microsoft.Insights/generatelivetoken",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-14",
      "2020-06-02-preview",
      "2020-03-01-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "baselinesList": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.Insights/metricBaselines",
    "lro": false,
    "query": [
      {
        "arg": "metricnames",
        "wire": "metricnames",
      },
      {
        "arg": "metricnamespace",
        "wire": "metricnamespace",
      },
      {
        "arg": "timespan",
        "wire": "timespan",
      },
      {
        "arg": "interval",
        "wire": "interval",
      },
      {
        "arg": "aggregation",
        "wire": "aggregation",
      },
      {
        "arg": "sensitivities",
        "wire": "sensitivities",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "resultType",
        "wire": "resultType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2019-03-01",
      "2018-09-01",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "metricDefinitionsList": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.Insights/metricDefinitions",
    "lro": false,
    "query": [
      {
        "arg": "metricnamespace",
        "wire": "metricnamespace",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2024-02-01",
      "2023-10-01",
      "2021-05-01",
      "2018-01-01",
      "2017-09-01-preview",
      "2017-05-01-preview",
      "2016-03-01",
      "2015-07-01",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "metricNamespacesList": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/microsoft.insights/metricNamespaces",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2024-02-01",
      "2017-12-01-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "metricsList": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.Insights/metrics",
    "lro": false,
    "query": [
      {
        "arg": "timespan",
        "wire": "timespan",
      },
      {
        "arg": "interval",
        "wire": "interval",
      },
      {
        "arg": "metricnames",
        "wire": "metricnames",
      },
      {
        "arg": "aggregation",
        "wire": "aggregation",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "orderby",
        "wire": "orderby",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "resultType",
        "wire": "resultType",
      },
      {
        "arg": "metricnamespace",
        "wire": "metricnamespace",
      },
      {
        "arg": "AutoAdjustTimegrain",
        "wire": "AutoAdjustTimegrain",
      },
      {
        "arg": "ValidateDimensions",
        "wire": "ValidateDimensions",
      },
      {
        "arg": "rollupby",
        "wire": "rollupby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2024-02-01",
      "2023-10-01",
      "2021-05-01",
      "2019-07-01",
      "2018-01-01",
      "2017-09-01-preview",
      "2017-05-01-preview",
      "2016-09-01",
      "2016-06-01",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "getOnboardingStatus": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.Insights/vmInsightsOnboardingStatuses/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-27-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "eventCategoriesList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Insights/eventcategories",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2015-04-01",
    ],
  },
  "tenantActivityLogsList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Insights/eventtypes/management/values",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2015-04-01",
    ],
  },
  "applicationInsightsComponentsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/components",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-23-preview",
      "2020-03-01-preview",
      "2020-02-02-preview",
      "2020-02-02",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "postTestNotifications": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/createNotifications",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "alertType",
        "wire": "alertType",
      },
      {
        "arg": "emailReceivers",
        "wire": "emailReceivers",
      },
      {
        "arg": "smsReceivers",
        "wire": "smsReceivers",
      },
      {
        "arg": "webhookReceivers",
        "wire": "webhookReceivers",
      },
      {
        "arg": "itsmReceivers",
        "wire": "itsmReceivers",
      },
      {
        "arg": "azureAppPushReceivers",
        "wire": "azureAppPushReceivers",
      },
      {
        "arg": "automationRunbookReceivers",
        "wire": "automationRunbookReceivers",
      },
      {
        "arg": "voiceReceivers",
        "wire": "voiceReceivers",
      },
      {
        "arg": "logicAppReceivers",
        "wire": "logicAppReceivers",
      },
      {
        "arg": "azureFunctionReceivers",
        "wire": "azureFunctionReceivers",
      },
      {
        "arg": "armRoleReceivers",
        "wire": "armRoleReceivers",
      },
      {
        "arg": "eventHubReceivers",
        "wire": "eventHubReceivers",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2022-04-01",
      "2021-09-01",
    ],
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/deletedWorkbooks",
    "lro": false,
    "query": [
      {
        "arg": "category",
        "wire": "category",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2020-03-01-preview",
    ],
  },
  "activityLogsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/eventtypes/management/values",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2015-04-01",
    ],
  },
  "guestDiagnosticsSettingsAssociationList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/microsoft.insights/guestDiagnosticSettingsAssociations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-preview",
    ],
  },
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/microsoft.insights/listMigrationdate",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-10-01",
    ],
  },
  "fetch": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/locations/{location}/fetchDataCollectionRuleConfigurationMetadata",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "dcrKind",
        "wire": "dcrKind",
      },
      {
        "arg": "resourceType",
        "wire": "resourceType",
      },
      {
        "arg": "withStreamMetadata",
        "wire": "withStreamMetadata",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listAtSubscriptionScope": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/metricDefinitions",
    "lro": false,
    "query": [
      {
        "arg": "region",
        "wire": "region",
      },
      {
        "arg": "metricnamespace",
        "wire": "metricnamespace",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2024-02-01",
      "2023-10-01",
      "2021-05-01",
    ],
  },
  "metricsListAtSubscriptionScope": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/metrics",
    "lro": false,
    "query": [
      {
        "arg": "region",
        "wire": "region",
      },
      {
        "arg": "timespan",
        "wire": "timespan",
      },
      {
        "arg": "interval",
        "wire": "interval",
      },
      {
        "arg": "metricnames",
        "wire": "metricnames",
      },
      {
        "arg": "aggregation",
        "wire": "aggregation",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "orderby",
        "wire": "orderby",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "resultType",
        "wire": "resultType",
      },
      {
        "arg": "metricnamespace",
        "wire": "metricnamespace",
      },
      {
        "arg": "AutoAdjustTimegrain",
        "wire": "AutoAdjustTimegrain",
      },
      {
        "arg": "ValidateDimensions",
        "wire": "ValidateDimensions",
      },
      {
        "arg": "rollupby",
        "wire": "rollupby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2024-02-01",
      "2023-10-01",
      "2021-05-01",
    ],
  },
  "listAtSubscriptionScopePost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/metrics",
    "lro": false,
    "query": [
      {
        "arg": "region",
        "wire": "region",
      },
      {
        "arg": "timespan",
        "wire": "timespan",
      },
      {
        "arg": "interval",
        "wire": "interval",
      },
      {
        "arg": "metricnames",
        "wire": "metricnames",
      },
      {
        "arg": "aggregation",
        "wire": "aggregation",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "orderby",
        "wire": "orderby",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "resultType",
        "wire": "resultType",
      },
      {
        "arg": "metricnamespace",
        "wire": "metricnamespace",
      },
      {
        "arg": "AutoAdjustTimegrain",
        "wire": "AutoAdjustTimegrain",
      },
      {
        "arg": "ValidateDimensions",
        "wire": "ValidateDimensions",
      },
      {
        "arg": "rollupby",
        "wire": "rollupby",
      },
    ],
    "bodyFields": [
      {
        "arg": "metricNames",
        "wire": "metricNames",
      },
      {
        "arg": "filter",
        "wire": "filter",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
      {
        "arg": "rollUpBy",
        "wire": "rollUpBy",
      },
      {
        "arg": "metricNamespace",
        "wire": "metricNamespace",
      },
      {
        "arg": "autoAdjustTimegrain",
        "wire": "autoAdjustTimegrain",
      },
      {
        "arg": "validateDimensions",
        "wire": "validateDimensions",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2024-02-01",
      "2023-10-01",
      "2021-05-01",
    ],
  },
  "eASubscriptionMigrateToNewPricingModelPost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/microsoft.insights/migrateToNewPricingModel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-10-01",
    ],
  },
  "eASubscriptionRollbackToLegacyPricingModelPost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/microsoft.insights/rollbackToLegacyPricingModel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-10-01",
    ],
  },
  "webTestsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/webtests",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-15",
      "2020-10-05-preview",
      "2020-03-01-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-23-preview",
      "2020-03-01-preview",
      "2020-02-02-preview",
      "2020-02-02",
      "2018-05-01-preview",
      "2015-05-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "createNotificationsAtResourceGroupLevel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/createNotifications",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "alertType",
        "wire": "alertType",
      },
      {
        "arg": "emailReceivers",
        "wire": "emailReceivers",
      },
      {
        "arg": "smsReceivers",
        "wire": "smsReceivers",
      },
      {
        "arg": "webhookReceivers",
        "wire": "webhookReceivers",
      },
      {
        "arg": "itsmReceivers",
        "wire": "itsmReceivers",
      },
      {
        "arg": "azureAppPushReceivers",
        "wire": "azureAppPushReceivers",
      },
      {
        "arg": "automationRunbookReceivers",
        "wire": "automationRunbookReceivers",
      },
      {
        "arg": "voiceReceivers",
        "wire": "voiceReceivers",
      },
      {
        "arg": "logicAppReceivers",
        "wire": "logicAppReceivers",
      },
      {
        "arg": "azureFunctionReceivers",
        "wire": "azureFunctionReceivers",
      },
      {
        "arg": "armRoleReceivers",
        "wire": "armRoleReceivers",
      },
      {
        "arg": "eventHubReceivers",
        "wire": "eventHubReceivers",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2022-04-01",
      "2021-09-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "guestDiagnosticsSettingsAssociationListByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/guestDiagnosticSettingsAssociations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "webTestsListByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/webtests",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-15",
      "2020-10-05-preview",
      "2020-03-01-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "getReadOnly": {
    "provider": "Microsoft.Insights",
    "resourceType": "generateDiagnosticServiceReadOnlyToken",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-03-03-preview",
    ],
    "fieldVersions": [],
  },
  "getReadWrite": {
    "provider": "Microsoft.Insights",
    "resourceType": "generateDiagnosticServiceReadWriteToken",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-03-03-preview",
    ],
    "fieldVersions": [],
  },
  "liveTokenGet": {
    "provider": "Microsoft.Insights",
    "resourceType": "generatelivetoken",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-10-14",
      "2020-06-02-preview",
      "2020-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "baselinesList": {
    "provider": "Microsoft.Insights",
    "resourceType": "metricBaselines",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2019-03-01",
      "2018-09-01",
    ],
    "fieldVersions": [],
  },
  "metricDefinitionsList": {
    "provider": "Microsoft.Insights",
    "resourceType": "metricDefinitions",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2024-02-01",
      "2023-10-01",
      "2021-05-01",
      "2018-01-01",
      "2017-09-01-preview",
      "2017-05-01-preview",
      "2016-03-01",
      "2015-07-01",
    ],
    "fieldVersions": [],
  },
  "metricNamespacesList": {
    "provider": "microsoft.insights",
    "resourceType": "metricNamespaces",
    "instancePath": "/providers/microsoft.insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2024-02-01",
      "2017-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "metricsList": {
    "provider": "Microsoft.Insights",
    "resourceType": "metrics",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2024-02-01",
      "2023-10-01",
      "2021-05-01",
      "2019-07-01",
      "2018-01-01",
      "2017-09-01-preview",
      "2017-05-01-preview",
      "2016-09-01",
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  "getOnboardingStatus": {
    "provider": "Microsoft.Insights",
    "resourceType": "vmInsightsOnboardingStatuses/default",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-11-27-preview",
    ],
    "fieldVersions": [],
  },
  "eventCategoriesList": {
    "provider": "Microsoft.Insights",
    "resourceType": "eventcategories",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2015-04-01",
    ],
    "fieldVersions": [],
  },
  "tenantActivityLogsList": {
    "provider": "Microsoft.Insights",
    "resourceType": "eventtypes/management/values",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2015-04-01",
    ],
    "fieldVersions": [],
  },
  "applicationInsightsComponentsList": {
    "provider": "Microsoft.Insights",
    "resourceType": "components",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-01-23-preview",
      "2020-03-01-preview",
      "2020-02-02-preview",
      "2020-02-02",
      "2018-05-01-preview",
      "2015-05-01",
    ],
    "fieldVersions": [],
  },
  "postTestNotifications": {
    "provider": "Microsoft.Insights",
    "resourceType": "createNotifications",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-06-01",
      "2022-04-01",
      "2021-09-01",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.Insights",
    "resourceType": "deletedWorkbooks",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-02-01-preview",
      "2020-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "activityLogsList": {
    "provider": "Microsoft.Insights",
    "resourceType": "eventtypes/management/values",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2015-04-01",
    ],
    "fieldVersions": [],
  },
  "guestDiagnosticsSettingsAssociationList": {
    "provider": "microsoft.insights",
    "resourceType": "guestDiagnosticSettingsAssociations",
    "instancePath": "/providers/microsoft.insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "post": {
    "provider": "microsoft.insights",
    "resourceType": "listMigrationdate",
    "instancePath": "/providers/microsoft.insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2017-10-01",
    ],
    "fieldVersions": [],
  },
  "fetch": {
    "provider": "Microsoft.Insights",
    "resourceType": "locations/fetchDataCollectionRuleConfigurationMetadata",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-01-01",
    ],
    "fieldVersions": [],
  },
  "listAtSubscriptionScope": {
    "provider": "Microsoft.Insights",
    "resourceType": "metricDefinitions",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2024-02-01",
      "2023-10-01",
      "2021-05-01",
    ],
    "fieldVersions": [],
  },
  "metricsListAtSubscriptionScope": {
    "provider": "Microsoft.Insights",
    "resourceType": "metrics",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2024-02-01",
      "2023-10-01",
      "2021-05-01",
    ],
    "fieldVersions": [],
  },
  "listAtSubscriptionScopePost": {
    "provider": "Microsoft.Insights",
    "resourceType": "metrics",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2024-02-01",
      "2023-10-01",
      "2021-05-01",
    ],
    "fieldVersions": [],
  },
  "eASubscriptionMigrateToNewPricingModelPost": {
    "provider": "microsoft.insights",
    "resourceType": "migrateToNewPricingModel",
    "instancePath": "/providers/microsoft.insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2017-10-01",
    ],
    "fieldVersions": [],
  },
  "eASubscriptionRollbackToLegacyPricingModelPost": {
    "provider": "microsoft.insights",
    "resourceType": "rollbackToLegacyPricingModel",
    "instancePath": "/providers/microsoft.insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2017-10-01",
    ],
    "fieldVersions": [],
  },
  "webTestsList": {
    "provider": "Microsoft.Insights",
    "resourceType": "webtests",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-06-15",
      "2020-10-05-preview",
      "2020-03-01-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.Insights",
    "resourceType": "components",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-01-23-preview",
      "2020-03-01-preview",
      "2020-02-02-preview",
      "2020-02-02",
      "2018-05-01-preview",
      "2015-05-01",
    ],
    "fieldVersions": [],
  },
  "createNotificationsAtResourceGroupLevel": {
    "provider": "Microsoft.Insights",
    "resourceType": "createNotifications",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-06-01",
      "2022-04-01",
      "2021-09-01",
    ],
    "fieldVersions": [],
  },
  "guestDiagnosticsSettingsAssociationListByResourceGroup": {
    "provider": "microsoft.insights",
    "resourceType": "guestDiagnosticSettingsAssociations",
    "instancePath": "/providers/microsoft.insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "webTestsListByResourceGroup": {
    "provider": "Microsoft.Insights",
    "resourceType": "webtests",
    "instancePath": "/providers/Microsoft.Insights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-06-15",
      "2020-10-05-preview",
      "2020-03-01-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
    "fieldVersions": [],
  },
};

const EmailReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the email receiver. Names must be unique across all receivers within an action group.",
  ),
  "emailAddress": z.string().describe("The email address of this receiver."),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
});

const SmsReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the SMS receiver. Names must be unique across all receivers within an action group.",
  ),
  "countryCode": z.string().describe("The country code of the SMS receiver."),
  "phoneNumber": z.string().describe("The phone number of the SMS receiver."),
});

const WebhookReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the webhook receiver. Names must be unique across all receivers within an action group.",
  ),
  "serviceUri": z.string().describe("The URI where webhooks should be sent."),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "useAadAuth": z.boolean().describe(
    "Indicates whether or not use AAD authentication.",
  ).nullish(),
  "objectId": z.string().describe(
    "Indicates the webhook app object Id for aad auth.",
  ).nullish(),
  "identifierUri": z.string().describe(
    "Indicates the identifier uri for aad auth.",
  ).nullish(),
  "tenantId": z.string().describe("Indicates the tenant id for aad auth.")
    .nullish(),
});

const ItsmReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the Itsm receiver. Names must be unique across all receivers within an action group.",
  ),
  "workspaceId": z.string().describe("OMS LA instance identifier."),
  "connectionId": z.string().describe(
    "Unique identification of ITSM connection among multiple defined in above workspace.",
  ),
  "ticketConfiguration": z.string().describe(
    "JSON blob for the configurations of the ITSM action. CreateMultipleWorkItems option will be part of this blob as well.",
  ),
  "region": z.string().describe(
    "Region in which workspace resides. Supported values:'centralindia','japaneast','southeastasia','australiasoutheast','uksouth','westcentralus','canadacentral','eastus','westeurope'",
  ),
});

const AzureAppPushReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the Azure mobile app push receiver. Names must be unique across all receivers within an action group.",
  ),
  "emailAddress": z.string().describe(
    "The email address registered for the Azure mobile app.",
  ),
});

const AutomationRunbookReceiverInput = z.object({
  "automationAccountId": z.string().describe(
    "The Azure automation account Id which holds this runbook and authenticate to Azure resource.",
  ),
  "runbookName": z.string().describe("The name for this runbook."),
  "webhookResourceId": z.string().describe(
    "The resource id for webhook linked to this runbook.",
  ),
  "isGlobalRunbook": z.boolean().describe(
    "Indicates whether this instance is global runbook.",
  ),
  "name": z.string().describe("Indicates name of the webhook.").nullish(),
  "serviceUri": z.string().describe("The URI where webhooks should be sent.")
    .nullish(),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
});

const VoiceReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the voice receiver. Names must be unique across all receivers within an action group.",
  ),
  "countryCode": z.string().describe("The country code of the voice receiver."),
  "phoneNumber": z.string().describe("The phone number of the voice receiver."),
});

const LogicAppReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the logic app receiver. Names must be unique across all receivers within an action group.",
  ),
  "resourceId": z.string().describe(
    "The azure resource id of the logic app receiver.",
  ),
  "callbackUrl": z.string().describe(
    "The callback url where http request sent to.",
  ),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
});

const AzureFunctionReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the azure function receiver. Names must be unique across all receivers within an action group.",
  ),
  "functionAppResourceId": z.string().describe(
    "The azure resource id of the function app.",
  ),
  "functionName": z.string().describe("The function name in the function app."),
  "httpTriggerUrl": z.string().describe(
    "The http trigger url where http request sent to.",
  ),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
});

const ArmRoleReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the arm role receiver. Names must be unique across all receivers within an action group.",
  ),
  "roleId": z.string().describe("The arm role id."),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
});

const EventHubReceiverInput = z.object({
  "name": z.string().describe(
    "The name of the Event hub receiver. Names must be unique across all receivers within an action group.",
  ),
  "eventHubNameSpace": z.string().describe("The Event Hub namespace"),
  "eventHubName": z.string().describe(
    "The name of the specific Event Hub queue",
  ),
  "useCommonAlertSchema": z.boolean().describe(
    "Indicates whether to use common alert schema.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant Id for the subscription containing this event hub",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "The Id for the subscription containing this event hub",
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

/** Swamp extension model for Microsoft.Insights operations. Registered at `@swamp/azure/insights/provider`. */
export const model = {
  type: "@swamp/azure/insights/provider",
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
    "getReadOnly": {
      description:
        "Gets an read-only access token for application insights diagnostic service data.",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getReadOnly"],
          OPS["getReadOnly"],
          "getReadOnly",
          args,
          false,
          "secretResult",
        ),
    },
    "getReadWrite": {
      description:
        "Gets an read-write access token for application insights diagnostic service data.",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getReadWrite"],
          OPS["getReadWrite"],
          "getReadWrite",
          args,
          false,
          "secretResult",
        ),
    },
    "liveTokenGet": {
      description: "**Gets an access token for live metrics stream data.**",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["liveTokenGet"],
          OPS["liveTokenGet"],
          "liveTokenGet",
          args,
          false,
        ),
    },
    "baselinesList": {
      description: "**Lists the metric baseline values for a resource**.",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
        "metricnames": z.string().describe(
          "The names of the metrics (comma separated) to retrieve. Special case: If a metricname itself has a comma in it then use %2 to indicate it. Eg: 'Metric,Name1' should be **'Metric%2Name1'**",
        ).optional(),
        "metricnamespace": z.string().describe(
          "Metric namespace that contains the requested metric names.",
        ).optional(),
        "timespan": z.string().describe(
          "The timespan of the query. It is a string with the following format 'startDateTime_ISO/endDateTime_ISO'.",
        ).optional(),
        "interval": z.string().describe(
          "The interval (i.e. timegrain) of the query.",
        ).optional(),
        "aggregation": z.string().describe(
          "The list of aggregation types (comma separated) to retrieve.",
        ).optional(),
        "sensitivities": z.string().describe(
          "The list of sensitivities (comma separated) to retrieve.",
        ).optional(),
        "$filter": z.string().describe(
          "The **$filter** is used to reduce the set of metric data returned. Example: Metric contains metadata A, B and C. - Return all time series of C where A = a1 and B = b1 or b2 **$filter=A eq 'a1' and B eq 'b1' or B eq 'b2' and C eq '*'** - Invalid variant: **$filter=A eq 'a1' and B eq 'b1' and C eq '*' or B = 'b2'** This is invalid because the logical or operator cannot separate two different metadata names. - Return all time series where A = a1, B = b1 and C = c1: **$filter=A eq 'a1' and B eq 'b1' and C eq 'c1'** - Return all time series where A = a1 **$filter=A eq 'a1' and B eq '*' and C eq '*'**. Special case: When dimension name or dimension value uses round brackets. Eg: When dimension name is **dim (test) 1** Instead of using $filter= \"dim (test) 1 eq '*' \" use **$filter= \"dim %2528test%2529 1 eq '*' \"** When dimension name is **dim (test) 3** and dimension value is **dim3 (test) val** Instead of using $filter= \"dim (test) 3 eq 'dim3 (test) val' \" use **$filter= \"dim %2528test%2529 3 eq 'dim3 %2528test%2529 val' \"**",
        ).optional(),
        "resultType": z.enum(["Data", "Metadata"]).describe(
          "Allows retrieving only metadata of the baseline. On data request all information is retrieved.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["baselinesList"],
          OPS["baselinesList"],
          "baselinesList",
          args,
          false,
        ),
    },
    "metricDefinitionsList": {
      description: "Lists the metric definitions for the resource.",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
        "metricnamespace": z.string().describe(
          "Metric namespace where the metrics you want reside.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["metricDefinitionsList"],
          OPS["metricDefinitionsList"],
          "metricDefinitionsList",
          args,
          false,
        ),
    },
    "metricNamespacesList": {
      description: "Lists the metric namespaces for the resource.",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
        "startTime": z.string().describe(
          "The ISO 8601 conform Date start time from which to query for metric namespaces.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["metricNamespacesList"],
          OPS["metricNamespacesList"],
          "metricNamespacesList",
          args,
          false,
        ),
    },
    "metricsList": {
      description:
        "**Lists the metric values for a resource**. This API used the [default ARM throttling limits](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/request-limits-and-throttling).",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
        "timespan": z.string().describe(
          "The timespan of the query. It is a string with the following format 'startDateTime_ISO/endDateTime_ISO'.",
        ).optional(),
        "interval": z.string().describe(
          "The interval (i.e. timegrain) of the query in ISO 8601 duration format. Defaults to PT1M. Special case for 'FULL' value that returns single datapoint for entire time span requested.\n*Examples: PT15M, PT1H, P1D, FULL*",
        ).optional(),
        "metricnames": z.string().describe(
          "The names of the metrics (comma separated) to retrieve. Limit 20 metrics.",
        ).optional(),
        "aggregation": z.string().describe(
          "The list of aggregation types (comma separated) to retrieve.\n*Examples: average, minimum, maximum*",
        ).optional(),
        "top": z.number().int().describe(
          "The maximum number of records to retrieve per resource ID in the request.\nValid only if filter is specified.\nDefaults to 10.",
        ).optional(),
        "orderby": z.string().describe(
          "The aggregation to use for sorting results and the direction of the sort.\nOnly one order can be specified.\n*Examples: sum asc*",
        ).optional(),
        "$filter": z.string().describe(
          "The **$filter** is used to reduce the set of metric data returned.<br>Example:<br>Metric contains metadata A, B and C.<br>- Return all time series of C where A = a1 and B = b1 or b2<br>**$filter=A eq ‘a1’ and B eq ‘b1’ or B eq ‘b2’ and C eq ‘*’**<br>- Invalid variant:<br>**$filter=A eq ‘a1’ and B eq ‘b1’ and C eq ‘*’ or B = ‘b2’**<br>This is invalid because the logical or operator cannot separate two different metadata names.<br>- Return all time series where A = a1, B = b1 and C = c1:<br>**$filter=A eq ‘a1’ and B eq ‘b1’ and C eq ‘c1’**<br>- Return all time series where A = a1<br>**$filter=A eq ‘a1’ and B eq ‘*’ and C eq ‘*’**.",
        ).optional(),
        "resultType": z.enum(["Data", "Metadata"]).describe(
          "Reduces the set of data collected. The syntax allowed depends on the operation. See the operation's description for details.",
        ).optional(),
        "metricnamespace": z.string().describe(
          "Metric namespace where the metrics you want reside.",
        ).optional(),
        "AutoAdjustTimegrain": z.boolean().describe(
          "When set to true, if the timespan passed in is not supported by this metric, the API will return the result using the closest supported timespan. When set to false, an error is returned for invalid timespan parameters. Defaults to false.",
        ).optional(),
        "ValidateDimensions": z.boolean().describe(
          "When set to false, invalid filter parameter values will be ignored. When set to true, an error is returned for invalid filter parameters. Defaults to true.",
        ).optional(),
        "rollupby": z.string().describe(
          "Dimension name(s) to rollup results by. For example if you only want to see metric values with a filter like 'City eq Seattle or City eq Tacoma' but don't want to see separate values for each city, you can specify 'RollUpBy=City' to see the results for Seattle and Tacoma rolled up into one timeseries.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["metricsList"],
          OPS["metricsList"],
          "metricsList",
          args,
          false,
        ),
    },
    "getOnboardingStatus": {
      description:
        "Retrieves the VM Insights onboarding status for the specified resource or resource scope.",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getOnboardingStatus"],
          OPS["getOnboardingStatus"],
          "getOnboardingStatus",
          args,
          false,
        ),
    },
    "eventCategoriesList": {
      description:
        "Get the list of available event categories supported in the Activity Logs Service.<br>The current list includes the following: Administrative, Security, ServiceHealth, Alert, Recommendation, Policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["eventCategoriesList"],
          OPS["eventCategoriesList"],
          "eventCategoriesList",
          args,
          false,
        ),
    },
    "tenantActivityLogsList": {
      description:
        "Gets the Activity Logs for the Tenant.<br>Everything that is applicable to the API to get the Activity Logs for the subscription is applicable to this API (the parameters, $filter, etc.).<br>One thing to point out here is that this API does *not* retrieve the logs at the individual subscription of the tenant but only surfaces the logs that were generated at the tenant level.",
      arguments: z.object({
        "$filter": z.string().describe(
          "Reduces the set of data collected. <br>The **$filter** is very restricted and allows only the following patterns.<br>- List events for a resource group: $filter=eventTimestamp ge '<Start Time>' and eventTimestamp le '<End Time>' and eventChannels eq 'Admin, Operation' and resourceGroupName eq '<ResourceGroupName>'.<br>- List events for resource: $filter=eventTimestamp ge '<Start Time>' and eventTimestamp le '<End Time>' and eventChannels eq 'Admin, Operation' and resourceUri eq '<ResourceURI>'.<br>- List events for a subscription: $filter=eventTimestamp ge '<Start Time>' and eventTimestamp le '<End Time>' and eventChannels eq 'Admin, Operation'.<br>- List events for a resource provider: $filter=eventTimestamp ge '<Start Time>' and eventTimestamp le '<End Time>' and eventChannels eq 'Admin, Operation' and resourceProvider eq '<ResourceProviderName>'.<br>- List events for a correlation Id: api-version=2014-04-01&$filter=eventTimestamp ge '2014-07-16T04:36:37.6407898Z' and eventTimestamp le '2014-07-20T04:36:37.6407898Z' and eventChannels eq 'Admin, Operation' and correlationId eq '<CorrelationID>'.<br>**NOTE**: No other syntax is allowed.",
        ).optional(),
        "$select": z.string().describe(
          "Used to fetch events with only the given properties.<br>The **$select** argument is a comma separated list of property names to be returned. Possible values are: *authorization*, *claims*, *correlationId*, *description*, *eventDataId*, *eventName*, *eventTimestamp*, *httpRequest*, *level*, *operationId*, *operationName*, *properties*, *resourceGroupName*, *resourceProviderName*, *resourceId*, *status*, *submissionTimestamp*, *subStatus*, *subscriptionId*",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["tenantActivityLogsList"],
          OPS["tenantActivityLogsList"],
          "tenantActivityLogsList",
          args,
          false,
        ),
    },
    "applicationInsightsComponentsList": {
      description:
        "Gets a list of all Application Insights components within a subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["applicationInsightsComponentsList"],
          OPS["applicationInsightsComponentsList"],
          "applicationInsightsComponentsList",
          args,
          false,
          "secretResult",
        ),
    },
    "postTestNotifications": {
      description: "Send test notifications to a set of provided receivers",
      arguments: z.object({
        "alertType": z.string().describe(
          "The value of the supported alert type. Supported alert type values are: servicehealth, metricstaticthreshold, metricsdynamicthreshold, logalertv2, smartalert, webtestalert, logalertv1numresult, logalertv1metricmeasurement, resourcehealth, activitylog, actualcostbudget, forecastedbudget",
        ).nullish(),
        "emailReceivers": z.array(EmailReceiverInput).describe(
          "The list of email receivers that are part of this action group.",
        ).nullish(),
        "smsReceivers": z.array(SmsReceiverInput).describe(
          "The list of SMS receivers that are part of this action group.",
        ).nullish(),
        "webhookReceivers": z.array(WebhookReceiverInput).describe(
          "The list of webhook receivers that are part of this action group.",
        ).nullish(),
        "itsmReceivers": z.array(ItsmReceiverInput).describe(
          "The list of ITSM receivers that are part of this action group.",
        ).nullish(),
        "azureAppPushReceivers": z.array(AzureAppPushReceiverInput).describe(
          "The list of AzureAppPush receivers that are part of this action group.",
        ).nullish(),
        "automationRunbookReceivers": z.array(AutomationRunbookReceiverInput)
          .describe(
            "The list of AutomationRunbook receivers that are part of this action group.",
          ).nullish(),
        "voiceReceivers": z.array(VoiceReceiverInput).describe(
          "The list of voice receivers that are part of this action group.",
        ).nullish(),
        "logicAppReceivers": z.array(LogicAppReceiverInput).describe(
          "The list of logic app receivers that are part of this action group.",
        ).nullish(),
        "azureFunctionReceivers": z.array(AzureFunctionReceiverInput).describe(
          "The list of azure function receivers that are part of this action group.",
        ).nullish(),
        "armRoleReceivers": z.array(ArmRoleReceiverInput).describe(
          "The list of ARM role receivers that are part of this action group. Roles are Azure RBAC roles and only built-in roles are supported.",
        ).nullish(),
        "eventHubReceivers": z.array(EventHubReceiverInput).describe(
          "The list of event hub receivers that are part of this action group.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["postTestNotifications"],
          OPS["postTestNotifications"],
          "postTestNotifications",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description:
        "Get all recently deleted Workbooks in a specified subscription.",
      arguments: z.object({
        "category": z.string().describe(
          "Category of workbook to return. Known values: workbook, TSG, performance, retention.",
        ).optional(),
        "tags": z.array(z.string()).describe(
          "Tags presents on each workbook returned.",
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
    "activityLogsList": {
      description: "Provides the list of records from the activity logs.",
      arguments: z.object({
        "$filter": z.string().describe(
          "Reduces the set of data collected.<br>This argument is required and it also requires at least the start date/time.<br>The **$filter** argument is very restricted and allows only the following patterns.<br>- *List events for a resource group*: $filter=eventTimestamp ge '2014-07-16T04:36:37.6407898Z' and eventTimestamp le '2014-07-20T04:36:37.6407898Z' and resourceGroupName eq 'resourceGroupName'.<br>- *List events for resource*: $filter=eventTimestamp ge '2014-07-16T04:36:37.6407898Z' and eventTimestamp le '2014-07-20T04:36:37.6407898Z' and resourceUri eq 'resourceURI'.<br>- *List events for a subscription in a time range*: $filter=eventTimestamp ge '2014-07-16T04:36:37.6407898Z' and eventTimestamp le '2014-07-20T04:36:37.6407898Z'.<br>- *List events for a resource provider*: $filter=eventTimestamp ge '2014-07-16T04:36:37.6407898Z' and eventTimestamp le '2014-07-20T04:36:37.6407898Z' and resourceProvider eq 'resourceProviderName'.<br>- *List events for a correlation Id*: $filter=eventTimestamp ge '2014-07-16T04:36:37.6407898Z' and eventTimestamp le '2014-07-20T04:36:37.6407898Z' and correlationId eq 'correlationID'.<br><br>**NOTE**: No other syntax is allowed.",
        ),
        "$select": z.string().describe(
          "Used to fetch events with only the given properties.<br>The **$select** argument is a comma separated list of property names to be returned. Possible values are: *authorization*, *claims*, *correlationId*, *description*, *eventDataId*, *eventName*, *eventTimestamp*, *httpRequest*, *level*, *operationId*, *operationName*, *properties*, *resourceGroupName*, *resourceProviderName*, *resourceId*, *status*, *submissionTimestamp*, *subStatus*, *subscriptionId*",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["activityLogsList"],
          OPS["activityLogsList"],
          "activityLogsList",
          args,
          false,
        ),
    },
    "guestDiagnosticsSettingsAssociationList": {
      description:
        "Get a list of all guest diagnostic settings association in a subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["guestDiagnosticsSettingsAssociationList"],
          OPS["guestDiagnosticsSettingsAssociationList"],
          "guestDiagnosticsSettingsAssociationList",
          args,
          false,
        ),
    },
    "post": {
      description: "list date to migrate to new pricing model.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["post"], OPS["post"], "post", args, false),
    },
    "fetch": {
      description:
        "Fetches configuration metadata for data collection rules. When withStreamMetadata is true, returns detailed stream information.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "dcrKind": z.string().describe(
          "DCR Kind for which metadata is being requested (e.g., PlatformTelemetry).",
        ).nullish(),
        "resourceType": z.string().describe(
          "Optional resource type filter (e.g., Microsoft.Compute/virtualMachines). If specified, returns configuration metadata for that resource type.",
        ).nullish(),
        "withStreamMetadata": z.boolean().describe(
          "When true, returns detailed stream metadata in the response. Defaults to false.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["fetch"], OPS["fetch"], "fetch", args, false),
    },
    "listAtSubscriptionScope": {
      description: "Lists the metric definitions for the subscription.",
      arguments: z.object({
        "region": z.string().describe(
          "The region where the metrics you want reside.",
        ),
        "metricnamespace": z.string().describe(
          "Metric namespace where the metrics you want reside.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAtSubscriptionScope"],
          OPS["listAtSubscriptionScope"],
          "listAtSubscriptionScope",
          args,
          false,
        ),
    },
    "metricsListAtSubscriptionScope": {
      description:
        "**Lists the metric data for a subscription**. This API used the [default ARM throttling limits](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/request-limits-and-throttling).",
      arguments: z.object({
        "region": z.string().describe(
          "The region where the metrics you want reside.",
        ),
        "timespan": z.string().describe(
          "The timespan of the query. It is a string with the following format 'startDateTime_ISO/endDateTime_ISO'.",
        ).optional(),
        "interval": z.string().describe(
          "The interval (i.e. timegrain) of the query in ISO 8601 duration format. Defaults to PT1M. Special case for 'FULL' value that returns single datapoint for entire time span requested.\n*Examples: PT15M, PT1H, P1D, FULL*",
        ).optional(),
        "metricnames": z.string().describe(
          "The names of the metrics (comma separated) to retrieve. Limit 20 metrics.",
        ).optional(),
        "aggregation": z.string().describe(
          "The list of aggregation types (comma separated) to retrieve.\n*Examples: average, minimum, maximum*",
        ).optional(),
        "top": z.number().int().describe(
          "The maximum number of records to retrieve per resource ID in the request.\nValid only if filter is specified.\nDefaults to 10.",
        ).optional(),
        "orderby": z.string().describe(
          "The aggregation to use for sorting results and the direction of the sort.\nOnly one order can be specified.\n*Examples: sum asc*",
        ).optional(),
        "$filter": z.string().describe(
          "The **$filter** is used to reduce the set of metric data returned.<br>Example:<br>Metric contains metadata A, B and C.<br>- Return all time series of C where A = a1 and B = b1 or b2<br>**$filter=A eq ‘a1’ and B eq ‘b1’ or B eq ‘b2’ and C eq ‘*’**<br>- Invalid variant:<br>**$filter=A eq ‘a1’ and B eq ‘b1’ and C eq ‘*’ or B = ‘b2’**<br>This is invalid because the logical or operator cannot separate two different metadata names.<br>- Return all time series where A = a1, B = b1 and C = c1:<br>**$filter=A eq ‘a1’ and B eq ‘b1’ and C eq ‘c1’**<br>- Return all time series where A = a1<br>**$filter=A eq ‘a1’ and B eq ‘*’ and C eq ‘*’**.",
        ).optional(),
        "resultType": z.string().describe(
          "Reduces the set of data collected. The syntax allowed depends on the operation. See the operation's description for details. Known values: Data, Metadata.",
        ).optional(),
        "metricnamespace": z.string().describe(
          "Metric namespace where the metrics you want reside.",
        ).optional(),
        "AutoAdjustTimegrain": z.boolean().describe(
          "When set to true, if the timespan passed in is not supported by this metric, the API will return the result using the closest supported timespan. When set to false, an error is returned for invalid timespan parameters. Defaults to false.",
        ).optional(),
        "ValidateDimensions": z.boolean().describe(
          "When set to false, invalid filter parameter values will be ignored. When set to true, an error is returned for invalid filter parameters. Defaults to true.",
        ).optional(),
        "rollupby": z.string().describe(
          "Dimension name(s) to rollup results by. For example if you only want to see metric values with a filter like 'City eq Seattle or City eq Tacoma' but don't want to see separate values for each city, you can specify 'RollUpBy=City' to see the results for Seattle and Tacoma rolled up into one timeseries.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["metricsListAtSubscriptionScope"],
          OPS["metricsListAtSubscriptionScope"],
          "metricsListAtSubscriptionScope",
          args,
          false,
        ),
    },
    "listAtSubscriptionScopePost": {
      description:
        "**Lists the metric data for a subscription**. Parameters can be specified on either query params or the body. This API used the [default ARM throttling limits](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/request-limits-and-throttling).",
      arguments: z.object({
        "region": z.string().describe(
          "The region where the metrics you want reside.",
        ),
        "timespan": z.string().describe(
          "The timespan of the query. It is a string with the following format 'startDateTime_ISO/endDateTime_ISO'.",
        ).optional(),
        "interval": z.string().describe(
          "The interval (i.e. timegrain) of the query in ISO 8601 duration format. Defaults to PT1M. Special case for 'FULL' value that returns single datapoint for entire time span requested.\n*Examples: PT15M, PT1H, P1D, FULL*",
        ).optional(),
        "metricnames": z.string().describe(
          "The names of the metrics (comma separated) to retrieve. Limit 20 metrics.",
        ).optional(),
        "aggregation": z.string().describe(
          "The list of aggregation types (comma separated) to retrieve.\n*Examples: average, minimum, maximum*",
        ).optional(),
        "top": z.number().int().describe(
          "The maximum number of records to retrieve per resource ID in the request.\nValid only if filter is specified.\nDefaults to 10.",
        ).optional(),
        "orderby": z.string().describe(
          "The aggregation to use for sorting results and the direction of the sort.\nOnly one order can be specified.\n*Examples: sum asc*",
        ).optional(),
        "$filter": z.string().describe(
          "The **$filter** is used to reduce the set of metric data returned.<br>Example:<br>Metric contains metadata A, B and C.<br>- Return all time series of C where A = a1 and B = b1 or b2<br>**$filter=A eq ‘a1’ and B eq ‘b1’ or B eq ‘b2’ and C eq ‘*’**<br>- Invalid variant:<br>**$filter=A eq ‘a1’ and B eq ‘b1’ and C eq ‘*’ or B = ‘b2’**<br>This is invalid because the logical or operator cannot separate two different metadata names.<br>- Return all time series where A = a1, B = b1 and C = c1:<br>**$filter=A eq ‘a1’ and B eq ‘b1’ and C eq ‘c1’**<br>- Return all time series where A = a1<br>**$filter=A eq ‘a1’ and B eq ‘*’ and C eq ‘*’**.",
        ).optional(),
        "resultType": z.string().describe(
          "Reduces the set of data collected. The syntax allowed depends on the operation. See the operation's description for details. Known values: Data, Metadata.",
        ).optional(),
        "metricnamespace": z.string().describe(
          "Metric namespace where the metrics you want reside.",
        ).optional(),
        "AutoAdjustTimegrain": z.boolean().describe(
          "When set to true, if the timespan passed in is not supported by this metric, the API will return the result using the closest supported timespan. When set to false, an error is returned for invalid timespan parameters. Defaults to false.",
        ).optional(),
        "ValidateDimensions": z.boolean().describe(
          "When set to false, invalid filter parameter values will be ignored. When set to true, an error is returned for invalid filter parameters. Defaults to true.",
        ).optional(),
        "rollupby": z.string().describe(
          "Dimension name(s) to rollup results by. For example if you only want to see metric values with a filter like 'City eq Seattle or City eq Tacoma' but don't want to see separate values for each city, you can specify 'RollUpBy=City' to see the results for Seattle and Tacoma rolled up into one timeseries.",
        ).optional(),
        "metricNames": z.string().describe(
          "The names of the metrics (comma separated) to retrieve.",
        ).nullish(),
        "filter": z.string().describe(
          "The **$filter** is used to reduce the set of metric data returned.<br>Example:<br>Metric contains metadata A, B and C.<br>- Return all time series of C where A = a1 and B = b1 or b2<br>**$filter=A eq ‘a1’ and B eq ‘b1’ or B eq ‘b2’ and C eq ‘*’**<br>- Invalid variant:<br>**$filter=A eq ‘a1’ and B eq ‘b1’ and C eq ‘*’ or B = ‘b2’**<br>This is invalid because the logical or operator cannot separate two different metadata names.<br>- Return all time series where A = a1, B = b1 and C = c1:<br>**$filter=A eq ‘a1’ and B eq ‘b1’ and C eq ‘c1’**<br>- Return all time series where A = a1<br>**$filter=A eq ‘a1’ and B eq ‘*’ and C eq ‘*’**.",
        ).nullish(),
        "orderBy": z.string().describe(
          "The aggregation to use for sorting results and the direction of the sort.\nOnly one order can be specified.\nExamples: sum asc.",
        ).nullish(),
        "rollUpBy": z.string().describe(
          "Dimension name(s) to rollup results by. For example if you only want to see metric values with a filter like 'City eq Seattle or City eq Tacoma' but don't want to see separate values for each city, you can specify 'RollUpBy=City' to see the results for Seattle and Tacoma rolled up into one timeseries.",
        ).nullish(),
        "metricNamespace": z.string().describe(
          "Metric namespace where the metrics you want reside.",
        ).nullish(),
        "autoAdjustTimegrain": z.boolean().describe(
          "When set to true, if the timespan passed in is not supported by this metric, the API will return the result using the closest supported timespan. When set to false, an error is returned for invalid timespan parameters. Defaults to false.",
        ).nullish(),
        "validateDimensions": z.boolean().describe(
          "When set to false, invalid filter parameter values will be ignored. When set to true, an error is returned for invalid filter parameters. Defaults to true.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAtSubscriptionScopePost"],
          OPS["listAtSubscriptionScopePost"],
          "listAtSubscriptionScopePost",
          args,
          false,
        ),
    },
    "eASubscriptionMigrateToNewPricingModelPost": {
      description:
        "Enterprise Agreement Customer opted to use new pricing model.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["eASubscriptionMigrateToNewPricingModelPost"],
          OPS["eASubscriptionMigrateToNewPricingModelPost"],
          "eASubscriptionMigrateToNewPricingModelPost",
          args,
          false,
        ),
    },
    "eASubscriptionRollbackToLegacyPricingModelPost": {
      description:
        "Enterprise Agreement Customer roll back to use legacy pricing model.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["eASubscriptionRollbackToLegacyPricingModelPost"],
          OPS["eASubscriptionRollbackToLegacyPricingModelPost"],
          "eASubscriptionRollbackToLegacyPricingModelPost",
          args,
          false,
        ),
    },
    "webTestsList": {
      description:
        "Get all Application Insights web test definitions for the specified subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["webTestsList"],
          OPS["webTestsList"],
          "webTestsList",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description:
        "Gets a list of Application Insights components within a resource group.",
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
          "secretResult",
        ),
    },
    "createNotificationsAtResourceGroupLevel": {
      description: "Send test notifications to a set of provided receivers",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "alertType": z.string().describe(
          "The value of the supported alert type. Supported alert type values are: servicehealth, metricstaticthreshold, metricsdynamicthreshold, logalertv2, smartalert, webtestalert, logalertv1numresult, logalertv1metricmeasurement, resourcehealth, activitylog, actualcostbudget, forecastedbudget",
        ).nullish(),
        "emailReceivers": z.array(EmailReceiverInput).describe(
          "The list of email receivers that are part of this action group.",
        ).nullish(),
        "smsReceivers": z.array(SmsReceiverInput).describe(
          "The list of SMS receivers that are part of this action group.",
        ).nullish(),
        "webhookReceivers": z.array(WebhookReceiverInput).describe(
          "The list of webhook receivers that are part of this action group.",
        ).nullish(),
        "itsmReceivers": z.array(ItsmReceiverInput).describe(
          "The list of ITSM receivers that are part of this action group.",
        ).nullish(),
        "azureAppPushReceivers": z.array(AzureAppPushReceiverInput).describe(
          "The list of AzureAppPush receivers that are part of this action group.",
        ).nullish(),
        "automationRunbookReceivers": z.array(AutomationRunbookReceiverInput)
          .describe(
            "The list of AutomationRunbook receivers that are part of this action group.",
          ).nullish(),
        "voiceReceivers": z.array(VoiceReceiverInput).describe(
          "The list of voice receivers that are part of this action group.",
        ).nullish(),
        "logicAppReceivers": z.array(LogicAppReceiverInput).describe(
          "The list of logic app receivers that are part of this action group.",
        ).nullish(),
        "azureFunctionReceivers": z.array(AzureFunctionReceiverInput).describe(
          "The list of azure function receivers that are part of this action group.",
        ).nullish(),
        "armRoleReceivers": z.array(ArmRoleReceiverInput).describe(
          "The list of ARM role receivers that are part of this action group. Roles are Azure RBAC roles and only built-in roles are supported.",
        ).nullish(),
        "eventHubReceivers": z.array(EventHubReceiverInput).describe(
          "The list of event hub receivers that are part of this action group.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createNotificationsAtResourceGroupLevel"],
          OPS["createNotificationsAtResourceGroupLevel"],
          "createNotificationsAtResourceGroupLevel",
          args,
          false,
        ),
    },
    "guestDiagnosticsSettingsAssociationListByResourceGroup": {
      description:
        "Get a list of all guest diagnostic settings association in a resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["guestDiagnosticsSettingsAssociationListByResourceGroup"],
          OPS["guestDiagnosticsSettingsAssociationListByResourceGroup"],
          "guestDiagnosticsSettingsAssociationListByResourceGroup",
          args,
          false,
        ),
    },
    "webTestsListByResourceGroup": {
      description:
        "Get all Application Insights web tests defined for the specified resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["webTestsListByResourceGroup"],
          OPS["webTestsListByResourceGroup"],
          "webTestsListByResourceGroup",
          args,
          false,
        ),
    },
  },
};
