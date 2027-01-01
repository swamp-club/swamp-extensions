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

// Auto-generated extension model for @swamp/azure/insights/data-collection-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/dataCollectionRules.
 *
 * Definition of ARM tracked top level resource.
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules/{dataCollectionRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules/{dataCollectionRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules/{dataCollectionRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules/{dataCollectionRuleName}",
    "lro": false,
    "query": [
      {
        "arg": "deleteAssociations",
        "wire": "deleteAssociations",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/dataCollectionRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
  },
  "listByRule": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules/{dataCollectionRuleName}/associations",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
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
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "dataCollectionRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules/{dataCollectionRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "dataCollectionRuleName": "name",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-11",
        null,
      ],
      [
        "tags",
        "2021-04-01",
        null,
      ],
      [
        "location",
        "2021-04-01",
        null,
      ],
      [
        "properties",
        "2021-04-01",
        null,
      ],
      [
        "properties.description",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataCollectionEndpointId",
        "2022-06-01",
        null,
      ],
      [
        "properties.references",
        "2023-03-11",
        null,
      ],
      [
        "properties.references.enrichmentData",
        "2023-03-11",
        null,
      ],
      [
        "properties.references.enrichmentData.storageBlobs",
        "2023-03-11",
        null,
      ],
      [
        "properties.references.enrichmentData.storageBlobs[].resourceId",
        "2023-03-11",
        null,
      ],
      [
        "properties.references.enrichmentData.storageBlobs[].blobUrl",
        "2023-03-11",
        null,
      ],
      [
        "properties.references.enrichmentData.storageBlobs[].lookupType",
        "2023-03-11",
        null,
      ],
      [
        "properties.references.enrichmentData.storageBlobs[].name",
        "2023-03-11",
        null,
      ],
      [
        "properties.references.applicationInsights",
        "2024-03-11",
        null,
      ],
      [
        "properties.references.applicationInsights[].resourceId",
        "2024-03-11",
        null,
      ],
      [
        "properties.references.applicationInsights[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.agentSettings",
        "2023-03-11",
        null,
      ],
      [
        "properties.agentSettings.logs",
        "2023-03-11",
        null,
      ],
      [
        "properties.agentSettings.logs[].name",
        "2023-03-11",
        null,
      ],
      [
        "properties.agentSettings.logs[].value",
        "2023-03-11",
        null,
      ],
      [
        "properties.streamDeclarations",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.performanceCounters",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.performanceCounters[].streams",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.performanceCounters[].samplingFrequencyInSeconds",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.performanceCounters[].counterSpecifiers",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.performanceCounters[].transformKql",
        "2023-03-11",
        null,
      ],
      [
        "properties.dataSources.performanceCounters[].name",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.performanceCountersOTel",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.performanceCountersOTel[].streams",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.performanceCountersOTel[].samplingFrequencyInSeconds",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.performanceCountersOTel[].counterSpecifiers",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.performanceCountersOTel[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.windowsEventLogs",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.windowsEventLogs[].streams",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.windowsEventLogs[].xPathQueries",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.windowsEventLogs[].transformKql",
        "2023-03-11",
        null,
      ],
      [
        "properties.dataSources.windowsEventLogs[].name",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.syslog",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.syslog[].streams",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.syslog[].facilityNames",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.syslog[].logLevels",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.syslog[].transformKql",
        "2023-03-11",
        null,
      ],
      [
        "properties.dataSources.syslog[].name",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.extensions",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.extensions[].streams",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.extensions[].extensionName",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.extensions[].extensionSettings",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.extensions[].inputDataSources",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.extensions[].name",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataSources.logFiles",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.logFiles[].streams",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.logFiles[].filePatterns",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.logFiles[].format",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.logFiles[].settings",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.logFiles[].settings.text",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.logFiles[].settings.text.recordStartTimestampFormat",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.logFiles[].transformKql",
        "2023-03-11",
        null,
      ],
      [
        "properties.dataSources.logFiles[].name",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.iisLogs",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.iisLogs[].streams",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.iisLogs[].logDirectories",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.iisLogs[].transformKql",
        "2023-03-11",
        null,
      ],
      [
        "properties.dataSources.iisLogs[].name",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.windowsFirewallLogs",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.windowsFirewallLogs[].streams",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.windowsFirewallLogs[].profileFilter",
        "2023-03-11",
        null,
      ],
      [
        "properties.dataSources.windowsFirewallLogs[].name",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.prometheusForwarder",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.prometheusForwarder[].streams",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.prometheusForwarder[].labelIncludeFilter",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.prometheusForwarder[].customVMScrapeConfig",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.prometheusForwarder[].name",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.platformTelemetry",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.platformTelemetry[].streams",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.platformTelemetry[].name",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.dataImports",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.dataImports.eventHub",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.dataImports.eventHub.name",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.dataImports.eventHub.consumerGroup",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.dataImports.eventHub.stream",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataSources.otelLogs",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelLogs[].streams",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelLogs[].resourceAttributeRouting",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelLogs[].resourceAttributeRouting.attributeName",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelLogs[].resourceAttributeRouting.attributeValue",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelLogs[].enrichWithResourceAttributes",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelLogs[].enrichWithReference",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelLogs[].replaceResourceIdWithReference",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelLogs[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelTraces",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelTraces[].streams",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelTraces[].resourceAttributeRouting",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelTraces[].resourceAttributeRouting.attributeName",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelTraces[].resourceAttributeRouting.attributeValue",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelTraces[].enrichWithResourceAttributes",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelTraces[].enrichWithReference",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelTraces[].replaceResourceIdWithReference",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelTraces[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelMetrics",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelMetrics[].streams",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelMetrics[].resourceAttributeRouting",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelMetrics[].resourceAttributeRouting.attributeName",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelMetrics[].resourceAttributeRouting.attributeValue",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelMetrics[].enrichWithResourceAttributes",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelMetrics[].enrichWithReference",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.otelMetrics[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.etwProviders",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.etwProviders[].streams",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.etwProviders[].provider",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.etwProviders[].providerType",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.etwProviders[].logLevel",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.etwProviders[].eventIds",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.etwProviders[].keyword",
        "2024-03-11",
        null,
      ],
      [
        "properties.dataSources.etwProviders[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelMetrics",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelMetrics[].streams",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelMetrics[].enrichWithResourceAttributes",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelMetrics[].enrichWithReference",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelMetrics[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelLogs",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelLogs[].streams",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelLogs[].enrichWithResourceAttributes",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelLogs[].enrichWithReference",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelLogs[].replaceResourceIdWithReference",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelLogs[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelTraces",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelTraces[].streams",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelTraces[].enrichWithResourceAttributes",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelTraces[].enrichWithReference",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelTraces[].replaceResourceIdWithReference",
        "2024-03-11",
        null,
      ],
      [
        "properties.directDataSources.otelTraces[].name",
        "2024-03-11",
        null,
      ],
      [
        "properties.destinations",
        "2021-04-01",
        null,
      ],
      [
        "properties.destinations.logAnalytics",
        "2021-04-01",
        null,
      ],
      [
        "properties.destinations.logAnalytics[].workspaceResourceId",
        "2021-04-01",
        null,
      ],
      [
        "properties.destinations.logAnalytics[].name",
        "2021-04-01",
        null,
      ],
      [
        "properties.destinations.monitoringAccounts",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.monitoringAccounts[].accountResourceId",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.monitoringAccounts[].name",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.azureMonitorMetrics",
        "2021-04-01",
        null,
      ],
      [
        "properties.destinations.azureMonitorMetrics.name",
        "2021-04-01",
        null,
      ],
      [
        "properties.destinations.eventHubs",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.eventHubs[].eventHubResourceId",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.eventHubs[].name",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.eventHubsDirect",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.eventHubsDirect[].eventHubResourceId",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.eventHubsDirect[].name",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.storageBlobsDirect",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.storageBlobsDirect[].containerName",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.storageBlobsDirect[].storageAccountResourceId",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.storageBlobsDirect[].name",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.storageTablesDirect",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.storageTablesDirect[].tableName",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.storageTablesDirect[].storageAccountResourceId",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.storageTablesDirect[].name",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.storageAccounts",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.storageAccounts[].containerName",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.storageAccounts[].storageAccountResourceId",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.storageAccounts[].name",
        "2022-06-01",
        null,
      ],
      [
        "properties.destinations.microsoftFabric",
        "2023-03-11",
        null,
      ],
      [
        "properties.destinations.microsoftFabric[].tenantId",
        "2023-03-11",
        null,
      ],
      [
        "properties.destinations.microsoftFabric[].artifactId",
        "2023-03-11",
        null,
      ],
      [
        "properties.destinations.microsoftFabric[].databaseName",
        "2023-03-11",
        null,
      ],
      [
        "properties.destinations.microsoftFabric[].ingestionUri",
        "2023-03-11",
        null,
      ],
      [
        "properties.destinations.microsoftFabric[].name",
        "2023-03-11",
        null,
      ],
      [
        "properties.destinations.azureDataExplorer",
        "2023-03-11",
        null,
      ],
      [
        "properties.destinations.azureDataExplorer[].resourceId",
        "2023-03-11",
        null,
      ],
      [
        "properties.destinations.azureDataExplorer[].databaseName",
        "2023-03-11",
        null,
      ],
      [
        "properties.destinations.azureDataExplorer[].name",
        "2023-03-11",
        null,
      ],
      [
        "properties.dataFlows",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataFlows[].streams",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataFlows[].destinations",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataFlows[].transformKql",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataFlows[].outputStream",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataFlows[].builtInTransform",
        "2022-06-01",
        null,
      ],
      [
        "properties.dataFlows[].captureOverflow",
        "2023-03-11",
        null,
      ],
      [
        "kind",
        "2021-04-01",
        null,
      ],
      [
        "sku",
        "2024-03-11",
        null,
      ],
      [
        "sku.name",
        "2024-03-11",
        null,
      ],
      [
        "sku.tier",
        "2024-03-11",
        null,
      ],
      [
        "sku.size",
        "2024-03-11",
        null,
      ],
      [
        "sku.family",
        "2024-03-11",
        null,
      ],
      [
        "sku.capacity",
        "2024-03-11",
        null,
      ],
      [
        "identity",
        "2022-06-01",
        null,
      ],
      [
        "identity.type",
        "2022-06-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const StorageBlobInput = z.object({
  "resourceId": z.string().describe(
    "Resource Id of the storage account that hosts the blob",
  ).nullish(),
  "blobUrl": z.string().describe("Url of the storage blob").nullish(),
  "lookupType": z.string().describe(
    "The type of lookup to perform on the blob Known values: String, Cidr.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the enrichment data source used as an alias when referencing this data source in data flows",
  ).nullish(),
});

const ReferencesSpecEnrichmentDataInput = z.object({
  "storageBlobs": z.array(StorageBlobInput).describe(
    "All the storage blobs used as enrichment data sources",
  ).nullish(),
});

const ApplicationInsightsInput = z.object({
  "resourceId": z.string().describe("Id of the application insights resource"),
  "name": z.string().describe(
    "The name of the reference used as an alias when referencing this application insights in Otel data sources",
  ),
});

const DataCollectionRuleReferencesInput = z.object({
  "enrichmentData": ReferencesSpecEnrichmentDataInput.describe(
    "All the enrichment data sources referenced in data flows",
  ).nullish(),
  "applicationInsights": z.array(ApplicationInsightsInput).describe(
    "Application Insights references to be used on OTel metrics/logs enrichment",
  ).nullish(),
});

const AgentSettingInput = z.object({
  "name": z.string().describe(
    "The name of the setting.\nMust be part of the list of supported settings Known values: MaxDiskQuotaInMB, UseTimeReceivedForForwardedEvents, Tags.",
  ).nullish(),
  "value": z.string().describe("The value of the setting").nullish(),
});

const DataCollectionRuleAgentSettingsInput = z.object({
  "logs": z.array(AgentSettingInput).describe(
    "All the settings that are applicable to the logs agent (AMA)",
  ).nullish(),
});

const ColumnDefinitionInput = z.object({
  "name": z.string().describe("The name of the column.").nullish(),
  "type": z.string().describe(
    "The type of the column data. Known values: string, int, long, real, boolean, datetime, dynamic.",
  ).nullish(),
});

const StreamDeclarationInput = z.object({
  "columns": z.array(ColumnDefinitionInput).describe(
    "List of columns used by data in this stream.",
  ).nullish(),
});

const PerfCounterDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ).nullish(),
  "samplingFrequencyInSeconds": z.number().int().describe(
    "The number of seconds between consecutive counter measurements (samples).",
  ).nullish(),
  "counterSpecifiers": z.array(z.string()).describe(
    "A list of specifier names of the performance counters you want to collect.\nUse a wildcard (*) to collect a counter for all instances.\nTo get a list of performance counters on Windows, run the command 'typeperf'.",
  ).nullish(),
  "transformKql": z.string().describe(
    "The KQL query to transform the data source. This is a deprecated property and will be removed in future versions.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const PerformanceCountersOTelDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ).nullish(),
  "samplingFrequencyInSeconds": z.number().int().describe(
    "The number of seconds between consecutive counter measurements (samples).",
  ).nullish(),
  "counterSpecifiers": z.array(z.string()).describe(
    "A list of specifier names of the performance counters you want to collect.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const WindowsEventLogDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ).nullish(),
  "xPathQueries": z.array(z.string()).describe(
    "A list of Windows Event Log queries in XPATH format.",
  ).nullish(),
  "transformKql": z.string().describe(
    "The KQL query to transform the data source. This is a deprecated property and will be removed in future versions.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const SyslogDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ).nullish(),
  "facilityNames": z.array(z.string()).describe("The list of facility names.")
    .nullish(),
  "logLevels": z.array(z.string()).describe("The log levels to collect.")
    .nullish(),
  "transformKql": z.string().describe(
    "The KQL query to transform the data source. This is a deprecated property and will be removed in future versions.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const ExtensionDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ).nullish(),
  "extensionName": z.string().describe("The name of the VM extension."),
  "extensionSettings": z.unknown().describe(
    "The extension settings. The format is specific for particular extension.",
  ).nullish(),
  "inputDataSources": z.array(z.string()).describe(
    "The list of data sources this extension needs data from.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const LogFileSettingsTextInput = z.object({
  "recordStartTimestampFormat": z.string().describe(
    "One of the supported timestamp formats Known values: ISO 8601, YYYY-MM-DD HH:MM:SS, M/D/YYYY HH:MM:SS AM/PM, Mon DD, YYYY HH:MM:SS, yyMMdd HH:mm:ss, ddMMyy HH:mm:ss, MMM d hh:mm:ss, dd/MMM/yyyy:HH:mm:ss zzz, yyyy-MM-ddTHH:mm:ssK.",
  ),
});

const LogFilesDataSourceSettingsInput = z.object({
  "text": LogFileSettingsTextInput.describe("Text settings").nullish(),
});

const LogFilesDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data source",
  ),
  "filePatterns": z.array(z.string()).describe(
    "File Patterns where the log files are located",
  ),
  "format": z.string().describe(
    "The data format of the log files Known values: json, text.",
  ),
  "settings": LogFilesDataSourceSettingsInput.describe(
    "The log files specific settings.",
  ).nullish(),
  "transformKql": z.string().describe(
    "The KQL query to transform the data source. This is a deprecated property and will be removed in future versions.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const IisLogsDataSourceInput = z.object({
  "streams": z.array(z.string()).describe("IIS streams"),
  "logDirectories": z.array(z.string()).describe("Absolute paths file location")
    .nullish(),
  "transformKql": z.string().describe(
    "The KQL query to transform the data source. This is a deprecated property and will be removed in future versions.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const WindowsFirewallLogsDataSourceInput = z.object({
  "streams": z.array(z.string()).describe("Firewall logs streams"),
  "profileFilter": z.array(z.string()).describe("Firewall logs profile filter")
    .nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const PrometheusForwarderDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.",
  ).nullish(),
  "labelIncludeFilter": z.record(z.string(), z.string().nullable()).describe(
    "The list of label inclusion filters in the form of label \"name-value\" pairs.\nCurrently only one label is supported: 'microsoft_metrics_include_label'.\nLabel values are matched case-insensitively.",
  ).nullish(),
  "customVMScrapeConfig": z.array(z.unknown()).describe(
    "Custom VM Scrape Config that defines scrape jobs",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const PlatformTelemetryDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of platform telemetry streams to collect",
  ),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const DataImportSourcesEventHubInput = z.object({
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
  "consumerGroup": z.string().describe("Event Hub consumer group name")
    .nullish(),
  "stream": z.string().describe("The stream to collect from EventHub")
    .nullish(),
});

const DataSourcesSpecDataImportsInput = z.object({
  "eventHub": DataImportSourcesEventHubInput.describe(
    "Definition of Event Hub configuration.",
  ).nullish(),
});

const OtelLogsDataSourceResourceAttributeRoutingInput = z.object({
  "attributeName": z.string().describe(
    "The name of the resource attribute to match.",
  ).nullish(),
  "attributeValue": z.string().describe(
    "The value of the resource attribute to match.",
  ).nullish(),
});

const OtelLogsDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.",
  ),
  "resourceAttributeRouting": OtelLogsDataSourceResourceAttributeRoutingInput
    .describe(
      "Specifies the routing policy based on OTLP payload resource attributes to route subset of the payload according to matching resource attribute.",
    ).nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).describe(
    "Specifies the list of resource attributes that need to be added as labels/dimensions to the telemetry data for further enrichment.",
  ).nullish(),
  "enrichWithReference": z.string().describe(
    "Specifies the reference alias to enrich the telemetry signal with.",
  ).nullish(),
  "replaceResourceIdWithReference": z.boolean().describe(
    "Specifies whether to replace the default resourceId in the log record with the resourceId of the referenced resource being used for enrichment.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const OtelTracesDataSourceResourceAttributeRoutingInput = z.object({
  "attributeName": z.string().describe(
    "The name of the resource attribute to match.",
  ).nullish(),
  "attributeValue": z.string().describe(
    "The value of the resource attribute to match.",
  ).nullish(),
});

const OtelTracesDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ),
  "resourceAttributeRouting": OtelTracesDataSourceResourceAttributeRoutingInput
    .describe(
      "Specifies the routing policy based on OTLP payload resource attributes to route subset of the payload according to matching resource attribute.",
    ).nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).describe(
    "Specifies the list of resource attributes that need to be added as labels/dimensions to the telemetry data for further enrichment.",
  ).nullish(),
  "enrichWithReference": z.string().describe(
    "Specifies the reference to enrich the telemetry signal with.",
  ).nullish(),
  "replaceResourceIdWithReference": z.boolean().describe(
    "Specifies whether to replace the default resourceId in the log record with the resourceId of the referenced resource being used for enrichment.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const OtelMetricsDataSourceResourceAttributeRoutingInput = z.object({
  "attributeName": z.string().describe(
    "The name of the resource attribute to match.",
  ).nullish(),
  "attributeValue": z.string().describe(
    "The value of the resource attribute to match.",
  ).nullish(),
});

const OtelMetricsDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.",
  ),
  "resourceAttributeRouting": OtelMetricsDataSourceResourceAttributeRoutingInput
    .describe(
      "Specifies the routing policy based on OTLP payload resource attributes to route subset of the payload according to matching resource attribute.",
    ).nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).describe(
    "Specifies the list of resource attributes that need to be added as labels/dimensions to the telemetry data for further enrichment.",
  ).nullish(),
  "enrichWithReference": z.string().describe(
    "Specifies the reference to enrich the telemetry signal with.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const EtwProviderDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to",
  ),
  "provider": z.string().describe(
    "The provider GUID or class name for event source",
  ),
  "providerType": z.string().describe(
    "Provider type specification: By Manifest GUID or by Event Source name Known values: EventSource, Manifest.",
  ),
  "logLevel": z.string().describe(
    "Minimal level of detail to be logged Known values: Critical, Error, Warning, Informational, Verbose.",
  ).nullish(),
  "eventIds": z.array(z.string()).describe("Events Ids to collect").nullish(),
  "keyword": z.string().describe(
    "Event's membership in a set of event categories",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const DataCollectionRuleDataSourcesInput = z.object({
  "performanceCounters": z.array(PerfCounterDataSourceInput).describe(
    "The list of performance counter data source configurations.",
  ).nullish(),
  "performanceCountersOTel": z.array(PerformanceCountersOTelDataSourceInput)
    .describe(
      "The list of Open Telemetry performance counter data source configurations.",
    ).nullish(),
  "windowsEventLogs": z.array(WindowsEventLogDataSourceInput).describe(
    "The list of Windows Event Log data source configurations.",
  ).nullish(),
  "syslog": z.array(SyslogDataSourceInput).describe(
    "The list of Syslog data source configurations.",
  ).nullish(),
  "extensions": z.array(ExtensionDataSourceInput).describe(
    "The list of Azure VM extension data source configurations.",
  ).nullish(),
  "logFiles": z.array(LogFilesDataSourceInput).describe(
    "The list of Log files source configurations.",
  ).nullish(),
  "iisLogs": z.array(IisLogsDataSourceInput).describe(
    "The list of IIS logs source configurations.",
  ).nullish(),
  "windowsFirewallLogs": z.array(WindowsFirewallLogsDataSourceInput).describe(
    "The list of Windows Firewall logs source configurations.",
  ).nullish(),
  "prometheusForwarder": z.array(PrometheusForwarderDataSourceInput).describe(
    "The list of Prometheus forwarder data source configurations.",
  ).nullish(),
  "platformTelemetry": z.array(PlatformTelemetryDataSourceInput).describe(
    "The list of platform telemetry configurations",
  ).nullish(),
  "dataImports": DataSourcesSpecDataImportsInput.describe(
    "Specifications of pull based data sources",
  ).nullish(),
  "otelLogs": z.array(OtelLogsDataSourceInput).describe(
    "The list of Otel Logs data source configurations.",
  ).nullish(),
  "otelTraces": z.array(OtelTracesDataSourceInput).describe(
    "The list of Otel traces data source configurations.",
  ).nullish(),
  "otelMetrics": z.array(OtelMetricsDataSourceInput).describe(
    "The list of OTel metrics data source configurations.",
  ).nullish(),
  "etwProviders": z.array(EtwProviderDataSourceInput).describe(
    "The list of ETW providers data source configurations.",
  ).nullish(),
});

const OtelMetricsDirectDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.",
  ),
  "enrichWithResourceAttributes": z.array(z.string()).describe(
    "Specifies the list of resource attributes that need to be added as labels/dimensions to the telemetry data for further enrichment.",
  ).nullish(),
  "enrichWithReference": z.string().describe(
    "Specifies the reference to enrich the telemetry signal with.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const OtelLogsDirectDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.",
  ),
  "enrichWithResourceAttributes": z.array(z.string()).describe(
    "Specifies the list of resource attributes that need to be added as labels/dimensions to the telemetry data for further enrichment.",
  ).nullish(),
  "enrichWithReference": z.string().describe(
    "Specifies the reference to enrich the telemetry signal with.",
  ).nullish(),
  "replaceResourceIdWithReference": z.boolean().describe(
    "Specifies whether to replace the default resourceId in the log record with the resourceId of the referenced resource being used for enrichment.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const OtelTracesDirectDataSourceInput = z.object({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ),
  "enrichWithResourceAttributes": z.array(z.string()).describe(
    "Specifies the list of resource attributes that need to be added as labels/dimensions to the telemetry data for further enrichment.",
  ).nullish(),
  "enrichWithReference": z.string().describe(
    "Specifies the reference to enrich the telemetry signal with.",
  ).nullish(),
  "replaceResourceIdWithReference": z.boolean().describe(
    "Specifies whether to replace the default resourceId in the log record with the resourceId of the referenced resource being used for enrichment.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const DataCollectionRuleDirectDataSourcesInput = z.object({
  "otelMetrics": z.array(OtelMetricsDirectDataSourceInput).describe(
    "The list of OTel metrics data source configurations.",
  ).nullish(),
  "otelLogs": z.array(OtelLogsDirectDataSourceInput).describe(
    "The list of OTel logs data source configurations.",
  ).nullish(),
  "otelTraces": z.array(OtelTracesDirectDataSourceInput).describe(
    "The list of OTel traces data source configurations.",
  ).nullish(),
});

const LogAnalyticsDestinationInput = z.object({
  "workspaceResourceId": z.string().describe(
    "The resource ID of the Log Analytics workspace.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const MonitoringAccountDestinationInput = z.object({
  "accountResourceId": z.string().describe(
    "The resource ID of the monitoring account.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const DestinationsSpecAzureMonitorMetricsInput = z.object({
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const EventHubDestinationInput = z.object({
  "eventHubResourceId": z.string().describe("The resource ID of the event hub.")
    .nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const EventHubDirectDestinationInput = z.object({
  "eventHubResourceId": z.string().describe("The resource ID of the event hub.")
    .nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const StorageBlobDestinationInput = z.object({
  "containerName": z.string().describe(
    "The container name of the Storage Blob.",
  ).nullish(),
  "storageAccountResourceId": z.string().describe(
    "The resource ID of the storage account.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const StorageTableDestinationInput = z.object({
  "tableName": z.string().describe("The name of the Storage Table.").nullish(),
  "storageAccountResourceId": z.string().describe(
    "The resource ID of the storage account.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const MicrosoftFabricDestinationInput = z.object({
  "tenantId": z.string().describe(
    "The tenant id of the Microsoft Fabric resource.",
  ).nullish(),
  "artifactId": z.string().describe(
    "The artifact id of the Microsoft Fabric resource.",
  ).nullish(),
  "databaseName": z.string().describe(
    "The name of the database to which data will be ingested.",
  ).nullish(),
  "ingestionUri": z.string().describe(
    "The ingestion uri of the Microsoft Fabric resource.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const AdxDestinationInput = z.object({
  "resourceId": z.string().describe("The ARM resource id of the Adx resource.")
    .nullish(),
  "databaseName": z.string().describe(
    "The name of the database to which data will be ingested.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const DataCollectionRuleDestinationsInput = z.object({
  "logAnalytics": z.array(LogAnalyticsDestinationInput).describe(
    "List of Log Analytics destinations.",
  ).nullish(),
  "monitoringAccounts": z.array(MonitoringAccountDestinationInput).describe(
    "List of monitoring account destinations.",
  ).nullish(),
  "azureMonitorMetrics": DestinationsSpecAzureMonitorMetricsInput.describe(
    "Azure Monitor Metrics destination.",
  ).nullish(),
  "eventHubs": z.array(EventHubDestinationInput).describe(
    "List of Event Hubs destinations.",
  ).nullish(),
  "eventHubsDirect": z.array(EventHubDirectDestinationInput).describe(
    "List of Event Hubs Direct destinations.",
  ).nullish(),
  "storageBlobsDirect": z.array(StorageBlobDestinationInput).describe(
    "List of Storage Blob Direct destinations. To be used only for sending data directly to store from the agent.",
  ).nullish(),
  "storageTablesDirect": z.array(StorageTableDestinationInput).describe(
    "List of Storage Table Direct destinations.",
  ).nullish(),
  "storageAccounts": z.array(StorageBlobDestinationInput).describe(
    "List of storage accounts destinations.",
  ).nullish(),
  "microsoftFabric": z.array(MicrosoftFabricDestinationInput).describe(
    "List of Microsoft Fabric destinations.",
  ).nullish(),
  "azureDataExplorer": z.array(AdxDestinationInput).describe(
    "List of Azure Data Explorer destinations.",
  ).nullish(),
});

const DataFlowInput = z.object({
  "streams": z.array(z.string()).describe("List of streams for this data flow.")
    .nullish(),
  "destinations": z.array(z.string()).describe(
    "List of destinations for this data flow.",
  ).nullish(),
  "transformKql": z.string().describe("The KQL query to transform stream data.")
    .nullish(),
  "outputStream": z.string().describe(
    "The output stream of the transform. Only required if the transform changes data to a different stream.",
  ).nullish(),
  "builtInTransform": z.string().describe(
    "The builtIn transform to transform stream data",
  ).nullish(),
  "captureOverflow": z.boolean().describe(
    "Flag to enable overflow column in LA destinations",
  ).nullish(),
});

const DataCollectionRuleResourcePropertiesInput = z.object({
  "description": z.string().describe("Description of the data collection rule.")
    .nullish(),
  "dataCollectionEndpointId": z.string().describe(
    "The resource ID of the data collection endpoint that this rule can be used with.",
  ).nullish(),
  "references": DataCollectionRuleReferencesInput.describe(
    "Defines all the references that may be used in other sections of the DCR",
  ).nullish(),
  "agentSettings": DataCollectionRuleAgentSettingsInput.describe(
    "Agent settings used to modify agent behavior on a given host",
  ).nullish(),
  "streamDeclarations": z.record(z.string(), StreamDeclarationInput.nullable())
    .describe("Declaration of custom streams used in this rule.").nullish(),
  "dataSources": DataCollectionRuleDataSourcesInput.describe(
    "The specification of data sources.\nThis property is optional and can be omitted if the rule is meant to be used via direct calls to the provisioned endpoint.",
  ).nullish(),
  "directDataSources": DataCollectionRuleDirectDataSourcesInput.describe(
    "The specification of direct data sources.\nThis property is optional and can be omitted.",
  ).nullish(),
  "destinations": DataCollectionRuleDestinationsInput.describe(
    "The specification of destinations.",
  ).nullish(),
  "dataFlows": z.array(DataFlowInput).describe(
    "The specification of data flows.",
  ).nullish(),
});

const DataCollectionRuleResourceSkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const StorageBlobCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "blobUrl": z.string().nullish(),
  "lookupType": z.string().nullish(),
  "name": z.string().nullish(),
});

const ReferencesSpecEnrichmentDataCreate: z.ZodType = z.object({
  "storageBlobs": z.array(StorageBlobCreate).nullish(),
});

const ApplicationInsightsCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "name": z.string().nullish(),
});

const DataCollectionRuleReferencesCreate: z.ZodType = z.object({
  "enrichmentData": ReferencesSpecEnrichmentDataCreate.nullish(),
  "applicationInsights": z.array(ApplicationInsightsCreate).nullish(),
});

const AgentSettingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const DataCollectionRuleAgentSettingsCreate: z.ZodType = z.object({
  "logs": z.array(AgentSettingCreate).nullish(),
});

const ColumnDefinitionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const StreamDeclarationCreate: z.ZodType = z.object({
  "columns": z.array(ColumnDefinitionCreate).nullish(),
});

const PerfCounterDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "samplingFrequencyInSeconds": z.number().int().nullish(),
  "counterSpecifiers": z.array(z.string()).nullish(),
  "transformKql": z.string().nullish(),
  "name": z.string().nullish(),
});

const PerformanceCountersOTelDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "samplingFrequencyInSeconds": z.number().int().nullish(),
  "counterSpecifiers": z.array(z.string()).nullish(),
  "name": z.string().nullish(),
});

const WindowsEventLogDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "xPathQueries": z.array(z.string()).nullish(),
  "transformKql": z.string().nullish(),
  "name": z.string().nullish(),
});

const SyslogDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "facilityNames": z.array(z.string()).nullish(),
  "logLevels": z.array(z.string()).nullish(),
  "transformKql": z.string().nullish(),
  "name": z.string().nullish(),
});

const ExtensionDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "extensionName": z.string().nullish(),
  "extensionSettings": z.unknown().nullish(),
  "inputDataSources": z.array(z.string()).nullish(),
  "name": z.string().nullish(),
});

const LogFileSettingsTextCreate: z.ZodType = z.object({
  "recordStartTimestampFormat": z.string().nullish(),
});

const LogFilesDataSourceSettingsCreate: z.ZodType = z.object({
  "text": LogFileSettingsTextCreate.nullish(),
});

const LogFilesDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "filePatterns": z.array(z.string()).nullish(),
  "format": z.string().nullish(),
  "settings": LogFilesDataSourceSettingsCreate.nullish(),
  "transformKql": z.string().nullish(),
  "name": z.string().nullish(),
});

const IisLogsDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "logDirectories": z.array(z.string()).nullish(),
  "transformKql": z.string().nullish(),
  "name": z.string().nullish(),
});

const WindowsFirewallLogsDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "profileFilter": z.array(z.string()).nullish(),
  "name": z.string().nullish(),
});

const PrometheusForwarderDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "labelIncludeFilter": z.record(z.string(), z.string().nullable()).nullish(),
  "customVMScrapeConfig": z.array(z.unknown()).nullish(),
  "name": z.string().nullish(),
});

const PlatformTelemetryDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "name": z.string().nullish(),
});

const DataImportSourcesEventHubCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "consumerGroup": z.string().nullish(),
  "stream": z.string().nullish(),
});

const DataSourcesSpecDataImportsCreate: z.ZodType = z.object({
  "eventHub": DataImportSourcesEventHubCreate.nullish(),
});

const OtelLogsDataSourceResourceAttributeRoutingCreate: z.ZodType = z.object({
  "attributeName": z.string().nullish(),
  "attributeValue": z.string().nullish(),
});

const OtelLogsDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "resourceAttributeRouting": OtelLogsDataSourceResourceAttributeRoutingCreate
    .nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).nullish(),
  "enrichWithReference": z.string().nullish(),
  "replaceResourceIdWithReference": z.boolean().nullish(),
  "name": z.string().nullish(),
});

const OtelTracesDataSourceResourceAttributeRoutingCreate: z.ZodType = z.object({
  "attributeName": z.string().nullish(),
  "attributeValue": z.string().nullish(),
});

const OtelTracesDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "resourceAttributeRouting": OtelTracesDataSourceResourceAttributeRoutingCreate
    .nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).nullish(),
  "enrichWithReference": z.string().nullish(),
  "replaceResourceIdWithReference": z.boolean().nullish(),
  "name": z.string().nullish(),
});

const OtelMetricsDataSourceResourceAttributeRoutingCreate: z.ZodType = z.object(
  {
    "attributeName": z.string().nullish(),
    "attributeValue": z.string().nullish(),
  },
);

const OtelMetricsDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "resourceAttributeRouting":
    OtelMetricsDataSourceResourceAttributeRoutingCreate.nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).nullish(),
  "enrichWithReference": z.string().nullish(),
  "name": z.string().nullish(),
});

const EtwProviderDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "provider": z.string().nullish(),
  "providerType": z.string().nullish(),
  "logLevel": z.string().nullish(),
  "eventIds": z.array(z.string()).nullish(),
  "keyword": z.string().nullish(),
  "name": z.string().nullish(),
});

const DataCollectionRuleDataSourcesCreate: z.ZodType = z.object({
  "performanceCounters": z.array(PerfCounterDataSourceCreate).nullish(),
  "performanceCountersOTel": z.array(PerformanceCountersOTelDataSourceCreate)
    .nullish(),
  "windowsEventLogs": z.array(WindowsEventLogDataSourceCreate).nullish(),
  "syslog": z.array(SyslogDataSourceCreate).nullish(),
  "extensions": z.array(ExtensionDataSourceCreate).nullish(),
  "logFiles": z.array(LogFilesDataSourceCreate).nullish(),
  "iisLogs": z.array(IisLogsDataSourceCreate).nullish(),
  "windowsFirewallLogs": z.array(WindowsFirewallLogsDataSourceCreate).nullish(),
  "prometheusForwarder": z.array(PrometheusForwarderDataSourceCreate).nullish(),
  "platformTelemetry": z.array(PlatformTelemetryDataSourceCreate).nullish(),
  "dataImports": DataSourcesSpecDataImportsCreate.nullish(),
  "otelLogs": z.array(OtelLogsDataSourceCreate).nullish(),
  "otelTraces": z.array(OtelTracesDataSourceCreate).nullish(),
  "otelMetrics": z.array(OtelMetricsDataSourceCreate).nullish(),
  "etwProviders": z.array(EtwProviderDataSourceCreate).nullish(),
});

const OtelMetricsDirectDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).nullish(),
  "enrichWithReference": z.string().nullish(),
  "name": z.string().nullish(),
});

const OtelLogsDirectDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).nullish(),
  "enrichWithReference": z.string().nullish(),
  "replaceResourceIdWithReference": z.boolean().nullish(),
  "name": z.string().nullish(),
});

const OtelTracesDirectDataSourceCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).nullish(),
  "enrichWithReference": z.string().nullish(),
  "replaceResourceIdWithReference": z.boolean().nullish(),
  "name": z.string().nullish(),
});

const DataCollectionRuleDirectDataSourcesCreate: z.ZodType = z.object({
  "otelMetrics": z.array(OtelMetricsDirectDataSourceCreate).nullish(),
  "otelLogs": z.array(OtelLogsDirectDataSourceCreate).nullish(),
  "otelTraces": z.array(OtelTracesDirectDataSourceCreate).nullish(),
});

const LogAnalyticsDestinationCreate: z.ZodType = z.object({
  "workspaceResourceId": z.string().nullish(),
  "name": z.string().nullish(),
});

const MonitoringAccountDestinationCreate: z.ZodType = z.object({
  "accountResourceId": z.string().nullish(),
  "name": z.string().nullish(),
});

const DestinationsSpecAzureMonitorMetricsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const EventHubDestinationCreate: z.ZodType = z.object({
  "eventHubResourceId": z.string().nullish(),
  "name": z.string().nullish(),
});

const EventHubDirectDestinationCreate: z.ZodType = z.object({
  "eventHubResourceId": z.string().nullish(),
  "name": z.string().nullish(),
});

const StorageBlobDestinationCreate: z.ZodType = z.object({
  "containerName": z.string().nullish(),
  "storageAccountResourceId": z.string().nullish(),
  "name": z.string().nullish(),
});

const StorageTableDestinationCreate: z.ZodType = z.object({
  "tableName": z.string().nullish(),
  "storageAccountResourceId": z.string().nullish(),
  "name": z.string().nullish(),
});

const MicrosoftFabricDestinationCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "artifactId": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "ingestionUri": z.string().nullish(),
  "name": z.string().nullish(),
});

const AdxDestinationCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "name": z.string().nullish(),
});

const DataCollectionRuleDestinationsCreate: z.ZodType = z.object({
  "logAnalytics": z.array(LogAnalyticsDestinationCreate).nullish(),
  "monitoringAccounts": z.array(MonitoringAccountDestinationCreate).nullish(),
  "azureMonitorMetrics": DestinationsSpecAzureMonitorMetricsCreate.nullish(),
  "eventHubs": z.array(EventHubDestinationCreate).nullish(),
  "eventHubsDirect": z.array(EventHubDirectDestinationCreate).nullish(),
  "storageBlobsDirect": z.array(StorageBlobDestinationCreate).nullish(),
  "storageTablesDirect": z.array(StorageTableDestinationCreate).nullish(),
  "storageAccounts": z.array(StorageBlobDestinationCreate).nullish(),
  "microsoftFabric": z.array(MicrosoftFabricDestinationCreate).nullish(),
  "azureDataExplorer": z.array(AdxDestinationCreate).nullish(),
});

const DataFlowCreate: z.ZodType = z.object({
  "streams": z.array(z.string()).nullish(),
  "destinations": z.array(z.string()).nullish(),
  "transformKql": z.string().nullish(),
  "outputStream": z.string().nullish(),
  "builtInTransform": z.string().nullish(),
  "captureOverflow": z.boolean().nullish(),
});

const DataCollectionRuleResourcePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "dataCollectionEndpointId": z.string().nullish(),
  "references": DataCollectionRuleReferencesCreate.nullish(),
  "agentSettings": DataCollectionRuleAgentSettingsCreate.nullish(),
  "streamDeclarations": z.record(z.string(), StreamDeclarationCreate.nullable())
    .nullish(),
  "dataSources": DataCollectionRuleDataSourcesCreate.nullish(),
  "directDataSources": DataCollectionRuleDirectDataSourcesCreate.nullish(),
  "destinations": DataCollectionRuleDestinationsCreate.nullish(),
  "dataFlows": z.array(DataFlowCreate).nullish(),
});

const DataCollectionRuleResourceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const DataCollectionRuleResourceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ResourceForUpdateIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const SystemData = z.looseObject({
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

const DataCollectionRuleMetadata = z.looseObject({
  "provisionedBy": z.string().describe(
    "Azure offering managing this resource on-behalf-of customer.",
  ).nullish(),
  "provisionedByResourceId": z.string().describe(
    "Resource Id of azure offering managing this resource on-behalf-of customer.",
  ).nullish(),
  "provisionedByImmutableId": z.string().describe(
    "Immutable Id of azure offering managing this resource on-behalf-of customer.",
  ).nullish(),
});

const DataCollectionRuleEndpoints = z.looseObject({
  "logsIngestion": z.string().describe("The ingestion endpoint for logs")
    .nullish(),
  "metricsIngestion": z.string().describe("The ingestion endpoint for metrics")
    .nullish(),
});

const StorageBlob = z.looseObject({
  "resourceId": z.string().describe(
    "Resource Id of the storage account that hosts the blob",
  ).nullish(),
  "blobUrl": z.string().describe("Url of the storage blob").nullish(),
  "lookupType": z.string().describe("The type of lookup to perform on the blob")
    .nullish(),
  "name": z.string().describe(
    "The name of the enrichment data source used as an alias when referencing this data source in data flows",
  ).nullish(),
});

const ReferencesSpecEnrichmentData = z.looseObject({
  "storageBlobs": z.array(StorageBlob).describe(
    "All the storage blobs used as enrichment data sources",
  ).nullish(),
});

const ApplicationInsights = z.looseObject({
  "resourceId": z.string().describe("Id of the application insights resource")
    .nullish(),
  "name": z.string().describe(
    "The name of the reference used as an alias when referencing this application insights in Otel data sources",
  ).nullish(),
});

const DataCollectionRuleReferences = z.looseObject({
  "enrichmentData": ReferencesSpecEnrichmentData.describe(
    "All the enrichment data sources referenced in data flows",
  ).nullish(),
  "applicationInsights": z.array(ApplicationInsights).describe(
    "Application Insights references to be used on OTel metrics/logs enrichment",
  ).nullish(),
});

const AgentSetting = z.looseObject({
  "name": z.string().describe(
    "The name of the setting.\nMust be part of the list of supported settings",
  ).nullish(),
  "value": z.string().describe("The value of the setting").nullish(),
});

const DataCollectionRuleAgentSettings = z.looseObject({
  "logs": z.array(AgentSetting).describe(
    "All the settings that are applicable to the logs agent (AMA)",
  ).nullish(),
});

const ColumnDefinition = z.looseObject({
  "name": z.string().describe("The name of the column.").nullish(),
  "type": z.string().describe("The type of the column data.").nullish(),
});

const StreamDeclaration = z.looseObject({
  "columns": z.array(ColumnDefinition).describe(
    "List of columns used by data in this stream.",
  ).nullish(),
});

const PerfCounterDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ).nullish(),
  "samplingFrequencyInSeconds": z.number().int().describe(
    "The number of seconds between consecutive counter measurements (samples).",
  ).nullish(),
  "counterSpecifiers": z.array(z.string()).describe(
    "A list of specifier names of the performance counters you want to collect.\nUse a wildcard (*) to collect a counter for all instances.\nTo get a list of performance counters on Windows, run the command 'typeperf'.",
  ).nullish(),
  "transformKql": z.string().describe(
    "The KQL query to transform the data source. This is a deprecated property and will be removed in future versions.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const PerformanceCountersOTelDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ).nullish(),
  "samplingFrequencyInSeconds": z.number().int().describe(
    "The number of seconds between consecutive counter measurements (samples).",
  ).nullish(),
  "counterSpecifiers": z.array(z.string()).describe(
    "A list of specifier names of the performance counters you want to collect.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const WindowsEventLogDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ).nullish(),
  "xPathQueries": z.array(z.string()).describe(
    "A list of Windows Event Log queries in XPATH format.",
  ).nullish(),
  "transformKql": z.string().describe(
    "The KQL query to transform the data source. This is a deprecated property and will be removed in future versions.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const SyslogDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ).nullish(),
  "facilityNames": z.array(z.string()).describe("The list of facility names.")
    .nullish(),
  "logLevels": z.array(z.string()).describe("The log levels to collect.")
    .nullish(),
  "transformKql": z.string().describe(
    "The KQL query to transform the data source. This is a deprecated property and will be removed in future versions.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const ExtensionDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ).nullish(),
  "extensionName": z.string().describe("The name of the VM extension.")
    .nullish(),
  "extensionSettings": z.unknown().describe(
    "The extension settings. The format is specific for particular extension.",
  ).nullish(),
  "inputDataSources": z.array(z.string()).describe(
    "The list of data sources this extension needs data from.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const LogFileSettingsText = z.looseObject({
  "recordStartTimestampFormat": z.string().describe(
    "One of the supported timestamp formats",
  ).nullish(),
});

const LogFilesDataSourceSettings = z.looseObject({
  "text": LogFileSettingsText.describe("Text settings").nullish(),
});

const LogFilesDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data source",
  ).nullish(),
  "filePatterns": z.array(z.string()).describe(
    "File Patterns where the log files are located",
  ).nullish(),
  "format": z.string().describe("The data format of the log files").nullish(),
  "settings": LogFilesDataSourceSettings.describe(
    "The log files specific settings.",
  ).nullish(),
  "transformKql": z.string().describe(
    "The KQL query to transform the data source. This is a deprecated property and will be removed in future versions.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const IisLogsDataSource = z.looseObject({
  "streams": z.array(z.string()).describe("IIS streams").nullish(),
  "logDirectories": z.array(z.string()).describe("Absolute paths file location")
    .nullish(),
  "transformKql": z.string().describe(
    "The KQL query to transform the data source. This is a deprecated property and will be removed in future versions.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const WindowsFirewallLogsDataSource = z.looseObject({
  "streams": z.array(z.string()).describe("Firewall logs streams").nullish(),
  "profileFilter": z.array(z.string()).describe("Firewall logs profile filter")
    .nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const PrometheusForwarderDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.",
  ).nullish(),
  "labelIncludeFilter": z.record(z.string(), z.string().nullable()).describe(
    "The list of label inclusion filters in the form of label \"name-value\" pairs.\nCurrently only one label is supported: 'microsoft_metrics_include_label'.\nLabel values are matched case-insensitively.",
  ).nullish(),
  "customVMScrapeConfig": z.array(z.unknown()).describe(
    "Custom VM Scrape Config that defines scrape jobs",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const PlatformTelemetryDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of platform telemetry streams to collect",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const DataImportSourcesEventHub = z.looseObject({
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
  "consumerGroup": z.string().describe("Event Hub consumer group name")
    .nullish(),
  "stream": z.string().describe("The stream to collect from EventHub")
    .nullish(),
});

const DataSourcesSpecDataImports = z.looseObject({
  "eventHub": DataImportSourcesEventHub.describe(
    "Definition of Event Hub configuration.",
  ).nullish(),
});

const OtelLogsDataSourceResourceAttributeRouting = z.looseObject({
  "attributeName": z.string().describe(
    "The name of the resource attribute to match.",
  ).nullish(),
  "attributeValue": z.string().describe(
    "The value of the resource attribute to match.",
  ).nullish(),
});

const OtelLogsDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.",
  ).nullish(),
  "resourceAttributeRouting": OtelLogsDataSourceResourceAttributeRouting
    .describe(
      "Specifies the routing policy based on OTLP payload resource attributes to route subset of the payload according to matching resource attribute.",
    ).nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).describe(
    "Specifies the list of resource attributes that need to be added as labels/dimensions to the telemetry data for further enrichment.",
  ).nullish(),
  "enrichWithReference": z.string().describe(
    "Specifies the reference alias to enrich the telemetry signal with.",
  ).nullish(),
  "replaceResourceIdWithReference": z.boolean().describe(
    "Specifies whether to replace the default resourceId in the log record with the resourceId of the referenced resource being used for enrichment.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const OtelTracesDataSourceResourceAttributeRouting = z.looseObject({
  "attributeName": z.string().describe(
    "The name of the resource attribute to match.",
  ).nullish(),
  "attributeValue": z.string().describe(
    "The value of the resource attribute to match.",
  ).nullish(),
});

const OtelTracesDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ).nullish(),
  "resourceAttributeRouting": OtelTracesDataSourceResourceAttributeRouting
    .describe(
      "Specifies the routing policy based on OTLP payload resource attributes to route subset of the payload according to matching resource attribute.",
    ).nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).describe(
    "Specifies the list of resource attributes that need to be added as labels/dimensions to the telemetry data for further enrichment.",
  ).nullish(),
  "enrichWithReference": z.string().describe(
    "Specifies the reference to enrich the telemetry signal with.",
  ).nullish(),
  "replaceResourceIdWithReference": z.boolean().describe(
    "Specifies whether to replace the default resourceId in the log record with the resourceId of the referenced resource being used for enrichment.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const OtelMetricsDataSourceResourceAttributeRouting = z.looseObject({
  "attributeName": z.string().describe(
    "The name of the resource attribute to match.",
  ).nullish(),
  "attributeValue": z.string().describe(
    "The value of the resource attribute to match.",
  ).nullish(),
});

const OtelMetricsDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.",
  ).nullish(),
  "resourceAttributeRouting": OtelMetricsDataSourceResourceAttributeRouting
    .describe(
      "Specifies the routing policy based on OTLP payload resource attributes to route subset of the payload according to matching resource attribute.",
    ).nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).describe(
    "Specifies the list of resource attributes that need to be added as labels/dimensions to the telemetry data for further enrichment.",
  ).nullish(),
  "enrichWithReference": z.string().describe(
    "Specifies the reference to enrich the telemetry signal with.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const EtwProviderDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to",
  ).nullish(),
  "provider": z.string().describe(
    "The provider GUID or class name for event source",
  ).nullish(),
  "providerType": z.string().describe(
    "Provider type specification: By Manifest GUID or by Event Source name",
  ).nullish(),
  "logLevel": z.string().describe("Minimal level of detail to be logged")
    .nullish(),
  "eventIds": z.array(z.string()).describe("Events Ids to collect").nullish(),
  "keyword": z.string().describe(
    "Event's membership in a set of event categories",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const DataCollectionRuleDataSources = z.looseObject({
  "performanceCounters": z.array(PerfCounterDataSource).describe(
    "The list of performance counter data source configurations.",
  ).nullish(),
  "performanceCountersOTel": z.array(PerformanceCountersOTelDataSource)
    .describe(
      "The list of Open Telemetry performance counter data source configurations.",
    ).nullish(),
  "windowsEventLogs": z.array(WindowsEventLogDataSource).describe(
    "The list of Windows Event Log data source configurations.",
  ).nullish(),
  "syslog": z.array(SyslogDataSource).describe(
    "The list of Syslog data source configurations.",
  ).nullish(),
  "extensions": z.array(ExtensionDataSource).describe(
    "The list of Azure VM extension data source configurations.",
  ).nullish(),
  "logFiles": z.array(LogFilesDataSource).describe(
    "The list of Log files source configurations.",
  ).nullish(),
  "iisLogs": z.array(IisLogsDataSource).describe(
    "The list of IIS logs source configurations.",
  ).nullish(),
  "windowsFirewallLogs": z.array(WindowsFirewallLogsDataSource).describe(
    "The list of Windows Firewall logs source configurations.",
  ).nullish(),
  "prometheusForwarder": z.array(PrometheusForwarderDataSource).describe(
    "The list of Prometheus forwarder data source configurations.",
  ).nullish(),
  "platformTelemetry": z.array(PlatformTelemetryDataSource).describe(
    "The list of platform telemetry configurations",
  ).nullish(),
  "dataImports": DataSourcesSpecDataImports.describe(
    "Specifications of pull based data sources",
  ).nullish(),
  "otelLogs": z.array(OtelLogsDataSource).describe(
    "The list of Otel Logs data source configurations.",
  ).nullish(),
  "otelTraces": z.array(OtelTracesDataSource).describe(
    "The list of Otel traces data source configurations.",
  ).nullish(),
  "otelMetrics": z.array(OtelMetricsDataSource).describe(
    "The list of OTel metrics data source configurations.",
  ).nullish(),
  "etwProviders": z.array(EtwProviderDataSource).describe(
    "The list of ETW providers data source configurations.",
  ).nullish(),
});

const OtelMetricsDirectDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.",
  ).nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).describe(
    "Specifies the list of resource attributes that need to be added as labels/dimensions to the telemetry data for further enrichment.",
  ).nullish(),
  "enrichWithReference": z.string().describe(
    "Specifies the reference to enrich the telemetry signal with.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const OtelLogsDirectDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.",
  ).nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).describe(
    "Specifies the list of resource attributes that need to be added as labels/dimensions to the telemetry data for further enrichment.",
  ).nullish(),
  "enrichWithReference": z.string().describe(
    "Specifies the reference to enrich the telemetry signal with.",
  ).nullish(),
  "replaceResourceIdWithReference": z.boolean().describe(
    "Specifies whether to replace the default resourceId in the log record with the resourceId of the referenced resource being used for enrichment.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const OtelTracesDirectDataSource = z.looseObject({
  "streams": z.array(z.string()).describe(
    "List of streams that this data source will be sent to.\nA stream indicates what schema will be used for this data and usually what table in Log Analytics the data will be sent to.",
  ).nullish(),
  "enrichWithResourceAttributes": z.array(z.string()).describe(
    "Specifies the list of resource attributes that need to be added as labels/dimensions to the telemetry data for further enrichment.",
  ).nullish(),
  "enrichWithReference": z.string().describe(
    "Specifies the reference to enrich the telemetry signal with.",
  ).nullish(),
  "replaceResourceIdWithReference": z.boolean().describe(
    "Specifies whether to replace the default resourceId in the log record with the resourceId of the referenced resource being used for enrichment.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the data source.\nThis name should be unique across all data sources (regardless of type) within the data collection rule.",
  ).nullish(),
});

const DataCollectionRuleDirectDataSources = z.looseObject({
  "otelMetrics": z.array(OtelMetricsDirectDataSource).describe(
    "The list of OTel metrics data source configurations.",
  ).nullish(),
  "otelLogs": z.array(OtelLogsDirectDataSource).describe(
    "The list of OTel logs data source configurations.",
  ).nullish(),
  "otelTraces": z.array(OtelTracesDirectDataSource).describe(
    "The list of OTel traces data source configurations.",
  ).nullish(),
});

const LogAnalyticsDestination = z.looseObject({
  "workspaceResourceId": z.string().describe(
    "The resource ID of the Log Analytics workspace.",
  ).nullish(),
  "workspaceId": z.string().describe(
    "The Customer ID of the Log Analytics workspace.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const MonitoringAccountDestination = z.looseObject({
  "accountResourceId": z.string().describe(
    "The resource ID of the monitoring account.",
  ).nullish(),
  "accountId": z.string().describe("The immutable ID of the account.")
    .nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const DestinationsSpecAzureMonitorMetrics = z.looseObject({
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const EventHubDestination = z.looseObject({
  "eventHubResourceId": z.string().describe("The resource ID of the event hub.")
    .nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const EventHubDirectDestination = z.looseObject({
  "eventHubResourceId": z.string().describe("The resource ID of the event hub.")
    .nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const StorageBlobDestination = z.looseObject({
  "containerName": z.string().describe(
    "The container name of the Storage Blob.",
  ).nullish(),
  "storageAccountResourceId": z.string().describe(
    "The resource ID of the storage account.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const StorageTableDestination = z.looseObject({
  "tableName": z.string().describe("The name of the Storage Table.").nullish(),
  "storageAccountResourceId": z.string().describe(
    "The resource ID of the storage account.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const MicrosoftFabricDestination = z.looseObject({
  "tenantId": z.string().describe(
    "The tenant id of the Microsoft Fabric resource.",
  ).nullish(),
  "artifactId": z.string().describe(
    "The artifact id of the Microsoft Fabric resource.",
  ).nullish(),
  "databaseName": z.string().describe(
    "The name of the database to which data will be ingested.",
  ).nullish(),
  "ingestionUri": z.string().describe(
    "The ingestion uri of the Microsoft Fabric resource.",
  ).nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const AdxDestination = z.looseObject({
  "resourceId": z.string().describe("The ARM resource id of the Adx resource.")
    .nullish(),
  "databaseName": z.string().describe(
    "The name of the database to which data will be ingested.",
  ).nullish(),
  "ingestionUri": z.string().describe("The ingestion uri of the Adx resource.")
    .nullish(),
  "name": z.string().describe(
    "A friendly name for the destination.\nThis name should be unique across all destinations (regardless of type) within the data collection rule.",
  ).nullish(),
});

const DataCollectionRuleDestinations = z.looseObject({
  "logAnalytics": z.array(LogAnalyticsDestination).describe(
    "List of Log Analytics destinations.",
  ).nullish(),
  "monitoringAccounts": z.array(MonitoringAccountDestination).describe(
    "List of monitoring account destinations.",
  ).nullish(),
  "azureMonitorMetrics": DestinationsSpecAzureMonitorMetrics.describe(
    "Azure Monitor Metrics destination.",
  ).nullish(),
  "eventHubs": z.array(EventHubDestination).describe(
    "List of Event Hubs destinations.",
  ).nullish(),
  "eventHubsDirect": z.array(EventHubDirectDestination).describe(
    "List of Event Hubs Direct destinations.",
  ).nullish(),
  "storageBlobsDirect": z.array(StorageBlobDestination).describe(
    "List of Storage Blob Direct destinations. To be used only for sending data directly to store from the agent.",
  ).nullish(),
  "storageTablesDirect": z.array(StorageTableDestination).describe(
    "List of Storage Table Direct destinations.",
  ).nullish(),
  "storageAccounts": z.array(StorageBlobDestination).describe(
    "List of storage accounts destinations.",
  ).nullish(),
  "microsoftFabric": z.array(MicrosoftFabricDestination).describe(
    "List of Microsoft Fabric destinations.",
  ).nullish(),
  "azureDataExplorer": z.array(AdxDestination).describe(
    "List of Azure Data Explorer destinations.",
  ).nullish(),
});

const DataFlow = z.looseObject({
  "streams": z.array(z.string()).describe("List of streams for this data flow.")
    .nullish(),
  "destinations": z.array(z.string()).describe(
    "List of destinations for this data flow.",
  ).nullish(),
  "transformKql": z.string().describe("The KQL query to transform stream data.")
    .nullish(),
  "outputStream": z.string().describe(
    "The output stream of the transform. Only required if the transform changes data to a different stream.",
  ).nullish(),
  "builtInTransform": z.string().describe(
    "The builtIn transform to transform stream data",
  ).nullish(),
  "captureOverflow": z.boolean().describe(
    "Flag to enable overflow column in LA destinations",
  ).nullish(),
});

const IngestionQuotasLogs = z.looseObject({
  "maxSizePerMinuteInGB": z.string().nullish(),
  "maxRequestsPerMinute": z.string().nullish(),
});

const DataCollectionRuleIngestionQuotas = z.looseObject({
  "logs": IngestionQuotasLogs.nullish(),
});

const DataCollectionRuleResourceProperties = z.looseObject({
  "description": z.string().describe("Description of the data collection rule.")
    .nullish(),
  "immutableId": z.string().describe(
    "The immutable ID of this data collection rule. This property is READ-ONLY.",
  ).nullish(),
  "dataCollectionEndpointId": z.string().describe(
    "The resource ID of the data collection endpoint that this rule can be used with.",
  ).nullish(),
  "metadata": DataCollectionRuleMetadata.describe("Metadata about the resource")
    .nullish(),
  "endpoints": DataCollectionRuleEndpoints.describe(
    "Defines the ingestion endpoints to send data to via this rule.",
  ).nullish(),
  "references": DataCollectionRuleReferences.describe(
    "Defines all the references that may be used in other sections of the DCR",
  ).nullish(),
  "agentSettings": DataCollectionRuleAgentSettings.describe(
    "Agent settings used to modify agent behavior on a given host",
  ).nullish(),
  "streamDeclarations": z.record(z.string(), StreamDeclaration.nullable())
    .describe("Declaration of custom streams used in this rule.").nullish(),
  "dataSources": DataCollectionRuleDataSources.describe(
    "The specification of data sources.\nThis property is optional and can be omitted if the rule is meant to be used via direct calls to the provisioned endpoint.",
  ).nullish(),
  "directDataSources": DataCollectionRuleDirectDataSources.describe(
    "The specification of direct data sources.\nThis property is optional and can be omitted.",
  ).nullish(),
  "destinations": DataCollectionRuleDestinations.describe(
    "The specification of destinations.",
  ).nullish(),
  "dataFlows": z.array(DataFlow).describe("The specification of data flows.")
    .nullish(),
  "ingestionQuotas": DataCollectionRuleIngestionQuotas.describe(
    "The specification for ingestion limits",
  ).nullish(),
  "provisioningState": z.string().describe("The resource provisioning state.")
    .nullish(),
});

const DataCollectionRuleResourceSku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const DataCollectionRuleResourceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const DataCollectionRuleResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the data collection rule. The name is case insensitive.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": DataCollectionRuleResourceProperties.nullish(),
  "kind": z.string().describe("The kind of the resource.").nullish(),
  "sku": DataCollectionRuleResourceSku.describe("The SKU of the resource.")
    .nullish(),
  "identity": DataCollectionRuleResourceIdentity.describe(
    "Managed service identity of the resource.",
  ).nullish(),
  "etag": z.string().describe("Resource entity tag (ETag).").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DataCollectionRuleResourcePropertiesCreate.nullish(),
  "kind": z.string().nullish(),
  "sku": DataCollectionRuleResourceSkuCreate.nullish(),
  "identity": DataCollectionRuleResourceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ResourceForUpdateIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the data-collection-rule (path parameter dataCollectionRuleName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": DataCollectionRuleResourcePropertiesInput.nullish(),
  "kind": z.string().describe(
    "The kind of the resource. Known values: Linux, Windows.",
  ).nullish(),
  "sku": DataCollectionRuleResourceSkuInput.describe("The SKU of the resource.")
    .nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable().nullable(),
    ).describe("The identities assigned to this resource by the user.")
      .nullish(),
  }).describe("Managed service identity of the resource.").nullish(),
});

/** Swamp extension model for Microsoft.Insights/dataCollectionRules. Registered at `@swamp/azure/insights/data-collection-rule`. */
export const model = {
  type: "@swamp/azure/insights/data-collection-rule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, kind, sku, identity",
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
        "Microsoft.Insights/dataCollectionRules as last read from Azure",
      schema: DataCollectionRuleResource,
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
        "A data-collection-rule found by list, named from its ARM ID",
      schema: DataCollectionRuleResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the data-collection-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns the specified data collection rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-collection-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates part of a data collection rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a data collection rule.",
      arguments: z.object({
        "deleteAssociations": z.boolean().describe(
          "If set to 'true' then all associations of this data collection rule will also be deleted",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-collection-rule resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "listByRule": {
      description: "Lists associations for the specified data collection rule.",
      arguments: z.object({
        "$skipToken": z.string().describe(
          "(Optional) The continuation token for paginated responses",
        ).optional(),
        "$top": z.number().int().describe(
          "(Optional) The max number of items to return per page",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByRule"],
          "listByRule",
          args,
          false,
        ),
    },
  },
};
