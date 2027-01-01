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

// Auto-generated extension model for @swamp/azure/insights/component
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/components.
 *
 * Returns an Application Insights component.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-23-preview",
      "2020-02-02-preview",
      "2020-02-02",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-23-preview",
      "2020-02-02-preview",
      "2020-02-02",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-23-preview",
      "2020-02-02-preview",
      "2020-02-02",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-23-preview",
      "2020-02-02-preview",
      "2020-02-02",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "list:listByResourceGroup": {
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
      "2020-02-02-preview",
      "2020-02-02",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "list:list": {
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
      "2020-02-02-preview",
      "2020-02-02",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "aPIKeysCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ApiKeys",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "linkedReadProperties",
        "wire": "linkedReadProperties",
      },
      {
        "arg": "linkedWriteProperties",
        "wire": "linkedWriteProperties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "componentCurrentBillingFeaturesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/currentbillingfeatures",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "getDefault": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/DefaultWorkItemConfig",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "exportConfigurationsCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "RecordTypes",
        "wire": "RecordTypes",
      },
      {
        "arg": "DestinationType",
        "wire": "DestinationType",
      },
      {
        "arg": "DestinationAddress",
        "wire": "DestinationAddress",
      },
      {
        "arg": "IsEnabled",
        "wire": "IsEnabled",
      },
      {
        "arg": "NotificationQueueEnabled",
        "wire": "NotificationQueueEnabled",
      },
      {
        "arg": "NotificationQueueUri",
        "wire": "NotificationQueueUri",
      },
      {
        "arg": "DestinationStorageSubscriptionId",
        "wire": "DestinationStorageSubscriptionId",
      },
      {
        "arg": "DestinationStorageLocationId",
        "wire": "DestinationStorageLocationId",
      },
      {
        "arg": "DestinationAccountId",
        "wire": "DestinationAccountId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "componentFeatureCapabilitiesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/featurecapabilities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "componentAvailableFeaturesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/getavailablebillingfeatures",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "purge": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/purge",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "table",
        "wire": "table",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-23-preview",
      "2020-02-02-preview",
      "2020-02-02",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "componentQuotaStatusGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/quotastatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "webTestLocationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/syntheticmonitorlocations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "listByComponent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{componentName}/webtests",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-15",
      "2020-10-05-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
    "pathArgs": {
      "componentName": "name",
    },
  },
  "workItemConfigurationsCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "ConnectorId",
        "wire": "ConnectorId",
      },
      {
        "arg": "ConnectorDataConfiguration",
        "wire": "ConnectorDataConfiguration",
      },
      {
        "arg": "ValidateOnly",
        "wire": "ValidateOnly",
      },
      {
        "arg": "WorkItemProperties",
        "wire": "WorkItemProperties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "annotationsCreate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "AnnotationName",
        "wire": "AnnotationName",
      },
      {
        "arg": "Category",
        "wire": "Category",
      },
      {
        "arg": "EventTime",
        "wire": "EventTime",
      },
      {
        "arg": "Id",
        "wire": "Id",
      },
      {
        "arg": "Properties",
        "wire": "Properties",
      },
      {
        "arg": "RelatedAnnotation",
        "wire": "RelatedAnnotation",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-03-01-preview",
      "2015-05-01",
    ],
  },
  "exportConfigurationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-03-01-preview",
      "2015-05-01",
    ],
  },
  "componentCurrentBillingFeaturesUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/currentbillingfeatures",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "DataVolumeCap",
        "wire": "DataVolumeCap",
      },
      {
        "arg": "CurrentBillingFeatures",
        "wire": "CurrentBillingFeatures",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-03-01-preview",
      "2015-05-01",
    ],
  },
  "proactiveDetectionConfigurationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-03-01-preview",
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "favoritesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites",
    "lro": false,
    "query": [
      {
        "arg": "favoriteType",
        "wire": "favoriteType",
      },
      {
        "arg": "sourceType",
        "wire": "sourceType",
      },
      {
        "arg": "canFetchContent",
        "wire": "canFetchContent",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-03-01-preview",
      "2015-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "components",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2025-01-23-preview",
      "2020-02-02-preview",
      "2020-02-02",
      "2018-05-01-preview",
      "2015-05-01",
    ],
    "fieldVersions": [
      [
        "etag",
        "2020-02-02",
        null,
      ],
      [
        "properties.WorkspaceResourceId",
        "2020-02-02",
        null,
      ],
      [
        "properties.publicNetworkAccessForIngestion",
        "2020-02-02",
        null,
      ],
      [
        "properties.publicNetworkAccessForQuery",
        "2020-02-02",
        null,
      ],
      [
        "properties.DisableLocalAuth",
        "2020-02-02",
        null,
      ],
      [
        "properties.ForceCustomerStorageForProfiler",
        "2020-02-02",
        null,
      ],
      [
        "properties.AzureMonitorWorkspaceResourceId",
        "2025-01-23-preview",
        null,
      ],
      [
        "properties.AzureMonitorWorkspaceIngestionMode",
        "2025-01-23-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ApplicationInsightsComponentPropertiesInput = z.object({
  "Application_Type": z.string().describe(
    "Type of application being monitored. Known values: web, other. Set at create; cannot change.",
  ),
  "Flow_Type": z.string().describe(
    "Used by the Application Insights system to determine what kind of flow this component was created by. This is to be set to 'Bluefield' when creating/updating a component via the REST API. Known values: Bluefield.",
  ).nullish(),
  "Request_Source": z.string().describe(
    "Describes what tool created this Application Insights component. Customers using this API should set this to the default 'rest'. Known values: rest.",
  ).nullish(),
  "HockeyAppId": z.string().describe(
    "The unique application ID created when a new application is added to HockeyApp, used for communications with HockeyApp.",
  ).nullish(),
  "SamplingPercentage": z.number().describe(
    "Percentage of the data produced by the application being monitored that is being sampled for Application Insights telemetry.",
  ).nullish(),
  "RetentionInDays": z.number().int().describe("Retention period in days.")
    .nullish(),
  "DisableIpMasking": z.boolean().describe("Disable IP masking.").nullish(),
  "ImmediatePurgeDataOn30Days": z.boolean().describe(
    "Purge data immediately after 30 days.",
  ).nullish(),
  "WorkspaceResourceId": z.string().describe(
    "Resource Id of the log analytics workspace which the data will be ingested to. This property is required to create an application with this API version. Applications from older versions will not have this property.",
  ).nullish(),
  "publicNetworkAccessForIngestion": z.string().describe(
    "The network access type for accessing Application Insights ingestion. Known values: Enabled, Disabled.",
  ).nullish(),
  "publicNetworkAccessForQuery": z.string().describe(
    "The network access type for accessing Application Insights query. Known values: Enabled, Disabled.",
  ).nullish(),
  "IngestionMode": z.string().describe(
    "Indicates the flow of the ingestion. Known values: ApplicationInsights, ApplicationInsightsWithDiagnosticSettings, LogAnalytics.",
  ).nullish(),
  "DisableLocalAuth": z.boolean().describe("Disable Non-AAD based Auth.")
    .nullish(),
  "ForceCustomerStorageForProfiler": z.boolean().describe(
    "Force users to create their own storage account for profiler and debugger.",
  ).nullish(),
  "AzureMonitorWorkspaceResourceId": z.string().describe(
    "Resource Id of the Azure Monitor workspace which the OpenTelemetry data will be ingested to.",
  ).nullish(),
  "AzureMonitorWorkspaceIngestionMode": z.string().describe(
    "Indicates the state of the OpenTelemetry ingestion into the linked Azure Monitor workspace. Clients may set this to `NotOptedIn` or `Enabled`; `Disabled` is set only by the service when the link to the Azure Monitor workspace is broken. Known values: NotOptedIn, Enabled, Disabled.",
  ).nullish(),
});

const ApplicationInsightsComponentPropertiesCreate: z.ZodType = z.object({
  "Application_Type": z.string().nullish(),
  "Flow_Type": z.string().nullish(),
  "Request_Source": z.string().nullish(),
  "HockeyAppId": z.string().nullish(),
  "SamplingPercentage": z.number().nullish(),
  "RetentionInDays": z.number().int().nullish(),
  "DisableIpMasking": z.boolean().nullish(),
  "ImmediatePurgeDataOn30Days": z.boolean().nullish(),
  "WorkspaceResourceId": z.string().nullish(),
  "publicNetworkAccessForIngestion": z.string().nullish(),
  "publicNetworkAccessForQuery": z.string().nullish(),
  "IngestionMode": z.string().nullish(),
  "DisableLocalAuth": z.boolean().nullish(),
  "ForceCustomerStorageForProfiler": z.boolean().nullish(),
  "AzureMonitorWorkspaceResourceId": z.string().nullish(),
  "AzureMonitorWorkspaceIngestionMode": z.string().nullish(),
});

const ComponentPurgeBodyFiltersInput = z.object({
  "column": z.string().describe(
    "The column of the table over which the given query should run",
  ).nullish(),
  "operator": z.string().describe(
    "A query operator to evaluate over the provided column and value(s). Supported operators are ==, =~, in, in~, >, >=, <, <=, between, and have the same behavior as they would in a KQL query.",
  ).nullish(),
  "value": z.unknown().describe(
    "the value for the operator to function over. This can be a number (e.g., > 100), a string (timestamp >= '2017-09-01') or array of values.",
  ).nullish(),
  "key": z.string().describe(
    "When filtering over custom dimensions, this key will be used as the name of the custom dimension.",
  ).nullish(),
});

const ApplicationInsightsComponentDataVolumeCapInput = z.object({
  "Cap": z.number().describe("Daily data volume cap in GB.").nullish(),
  "WarningThreshold": z.number().int().describe("Reserved, not used for now.")
    .nullish(),
  "StopSendNotificationWhenHitThreshold": z.boolean().describe(
    "Reserved, not used for now.",
  ).nullish(),
  "StopSendNotificationWhenHitCap": z.boolean().describe(
    "Do not send a notification email when the daily data volume cap is met.",
  ).nullish(),
});

const PrivateLinkScopedResource = z.looseObject({
  "ResourceId": z.string().describe(
    "The full resource Id of the private link scope resource.",
  ).nullish(),
  "ScopeId": z.string().describe("The private link scope unique Identifier.")
    .nullish(),
});

const ApplicationInsightsComponentProperties = z.looseObject({
  "ApplicationId": z.string().describe(
    "The unique ID of your application. This field mirrors the 'Name' field and cannot be changed.",
  ).nullish(),
  "AppId": z.string().describe(
    "Application Insights Unique ID for your Application.",
  ).nullish(),
  "Name": z.string().describe("Application name.").nullish(),
  "Application_Type": z.string().describe(
    "Type of application being monitored.",
  ).nullish(),
  "Flow_Type": z.string().describe(
    "Used by the Application Insights system to determine what kind of flow this component was created by. This is to be set to 'Bluefield' when creating/updating a component via the REST API.",
  ).nullish(),
  "Request_Source": z.string().describe(
    "Describes what tool created this Application Insights component. Customers using this API should set this to the default 'rest'.",
  ).nullish(),
  "InstrumentationKey": z.string().describe(
    "Application Insights Instrumentation key. A read-only value that applications can use to identify the destination for all telemetry sent to Azure Application Insights. This value will be supplied upon construction of each new Application Insights component.",
  ).nullish(),
  "CreationDate": z.string().describe(
    "Creation Date for the Application Insights component, in ISO 8601 format.",
  ).nullish(),
  "TenantId": z.string().describe("Azure Tenant Id.").nullish(),
  "HockeyAppId": z.string().describe(
    "The unique application ID created when a new application is added to HockeyApp, used for communications with HockeyApp.",
  ).nullish(),
  "HockeyAppToken": z.string().describe(
    "Token used to authenticate communications with between Application Insights and HockeyApp.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Current state of this component: whether or not is has been provisioned within the resource group it is defined. Users cannot change this value but are able to read from it. Values will include Succeeded, Deploying, Canceled, and Failed.",
  ).nullish(),
  "SamplingPercentage": z.number().describe(
    "Percentage of the data produced by the application being monitored that is being sampled for Application Insights telemetry.",
  ).nullish(),
  "ConnectionString": z.string().meta({ sensitive: true }).describe(
    "Application Insights component connection string.",
  ).nullish(),
  "RetentionInDays": z.number().int().describe("Retention period in days.")
    .nullish(),
  "DisableIpMasking": z.boolean().describe("Disable IP masking.").nullish(),
  "ImmediatePurgeDataOn30Days": z.boolean().describe(
    "Purge data immediately after 30 days.",
  ).nullish(),
  "WorkspaceResourceId": z.string().describe(
    "Resource Id of the log analytics workspace which the data will be ingested to. This property is required to create an application with this API version. Applications from older versions will not have this property.",
  ).nullish(),
  "LaMigrationDate": z.string().describe(
    "The date which the component got migrated to LA, in ISO 8601 format.",
  ).nullish(),
  "PrivateLinkScopedResources": z.array(PrivateLinkScopedResource).describe(
    "List of linked private link scope resources.",
  ).nullish(),
  "publicNetworkAccessForIngestion": z.string().describe(
    "The network access type for accessing Application Insights ingestion.",
  ).nullish(),
  "publicNetworkAccessForQuery": z.string().describe(
    "The network access type for accessing Application Insights query.",
  ).nullish(),
  "IngestionMode": z.string().describe("Indicates the flow of the ingestion.")
    .nullish(),
  "DisableLocalAuth": z.boolean().describe("Disable Non-AAD based Auth.")
    .nullish(),
  "ForceCustomerStorageForProfiler": z.boolean().describe(
    "Force users to create their own storage account for profiler and debugger.",
  ).nullish(),
  "AzureMonitorWorkspaceResourceId": z.string().describe(
    "Resource Id of the Azure Monitor workspace which the OpenTelemetry data will be ingested to.",
  ).nullish(),
  "AzureMonitorWorkspaceIngestionMode": z.string().describe(
    "Indicates the state of the OpenTelemetry ingestion into the linked Azure Monitor workspace. Clients may set this to `NotOptedIn` or `Enabled`; `Disabled` is set only by the service when the link to the Azure Monitor workspace is broken.",
  ).nullish(),
  "DataCollectionRuleResourceId": z.string().describe(
    "Resource Id of the data collection rule that routes the OpenTelemetry data ingested through the OTLP endpoints of this component.",
  ).nullish(),
  "OTLPMetricsEndpoint": z.string().describe(
    "The OTLP endpoint to which OpenTelemetry metrics for this component are sent.",
  ).nullish(),
  "OTLPLogsEndpoint": z.string().describe(
    "The OTLP endpoint to which OpenTelemetry logs for this component are sent.",
  ).nullish(),
  "OTLPTracesEndpoint": z.string().describe(
    "The OTLP endpoint to which OpenTelemetry traces for this component are sent.",
  ).nullish(),
});

const ApplicationInsightsComponent = z.looseObject({
  "id": z.string().describe("Azure resource Id").nullish(),
  "name": z.string().describe("Azure resource name").nullish(),
  "type": z.string().describe("Azure resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "kind": z.string().describe(
    "The kind of application that this component refers to, used to customize UI. This value is a freeform string, values should typically be one of the following: web, ios, other, store, java, phone.",
  ).nullish(),
  "etag": z.string().describe("Resource etag").nullish(),
  "properties": ApplicationInsightsComponentProperties.describe(
    "Properties that define an Application Insights component resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
  "properties": ApplicationInsightsComponentPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "kind"];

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
    "Name of the component (path parameter resourceName).",
  ).optional(),
  "location": z.string().describe(
    "Resource location Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "kind": z.string().describe(
    "The kind of application that this component refers to, used to customize UI. This value is a freeform string, values should typically be one of the following: web, ios, other, store, java, phone.",
  ).nullish(),
  "etag": z.string().describe("Resource etag").nullish(),
  "properties": ApplicationInsightsComponentPropertiesInput.describe(
    "Properties that define an Application Insights component resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Insights/components. Registered at `@swamp/azure/insights/component`. */
export const model = {
  type: "@swamp/azure/insights/component",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: annotationsCreate, exportConfigurationsList, componentCurrentBillingFeaturesUpdate, proactiveDetectionConfigurationsList, favoritesList",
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
    state: {
      description: "Microsoft.Insights/components as last read from Azure",
      schema: ApplicationInsightsComponent,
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
      description: "A component found by list, named from its ARM ID",
      schema: ApplicationInsightsComponent,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the component, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns an Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the component is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing component's tags. To update other fields use the CreateOrUpdate method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List component resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
    "aPIKeysCreate": {
      description: "Create an API Key of an Application Insights component.",
      arguments: z.object({
        "nameArg": z.string().describe("The name of the API Key.").nullish(),
        "linkedReadProperties": z.array(z.string()).describe(
          "The read access rights of this API Key.",
        ).nullish(),
        "linkedWriteProperties": z.array(z.string()).describe(
          "The write access rights of this API Key.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["aPIKeysCreate"],
          "aPIKeysCreate",
          args,
          true,
        ),
    },
    "componentCurrentBillingFeaturesGet": {
      description:
        "Returns current billing features for an Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["componentCurrentBillingFeaturesGet"],
          "componentCurrentBillingFeaturesGet",
          args,
          false,
        ),
    },
    "getDefault": {
      description:
        "Gets default work item configurations that exist for the application",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDefault"],
          "getDefault",
          args,
          false,
        ),
    },
    "exportConfigurationsCreate": {
      description:
        "Create a Continuous Export configuration of an Application Insights component.",
      arguments: z.object({
        "RecordTypes": z.string().describe(
          "The document types to be exported, as comma separated values. Allowed values include 'Requests', 'Event', 'Exceptions', 'Metrics', 'PageViews', 'PageViewPerformance', 'Rdd', 'PerformanceCounters', 'Availability', 'Messages'.",
        ).nullish(),
        "DestinationType": z.string().describe(
          "The Continuous Export destination type. This has to be 'Blob'.",
        ).nullish(),
        "DestinationAddress": z.string().describe(
          "The SAS URL for the destination storage container. It must grant write permission.",
        ).nullish(),
        "IsEnabled": z.string().describe(
          "Set to 'true' to create a Continuous Export configuration as enabled, otherwise set it to 'false'.",
        ).nullish(),
        "NotificationQueueEnabled": z.string().describe("Deprecated").nullish(),
        "NotificationQueueUri": z.string().describe("Deprecated").nullish(),
        "DestinationStorageSubscriptionId": z.string().describe(
          "The subscription ID of the destination storage container.",
        ).nullish(),
        "DestinationStorageLocationId": z.string().describe(
          "The location ID of the destination storage container.",
        ).nullish(),
        "DestinationAccountId": z.string().describe(
          "The name of destination storage account.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportConfigurationsCreate"],
          "exportConfigurationsCreate",
          args,
          true,
        ),
    },
    "componentFeatureCapabilitiesGet": {
      description:
        "Returns feature capabilities of the application insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["componentFeatureCapabilitiesGet"],
          "componentFeatureCapabilitiesGet",
          args,
          false,
        ),
    },
    "componentAvailableFeaturesGet": {
      description:
        "Returns all available features of the application insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["componentAvailableFeaturesGet"],
          "componentAvailableFeaturesGet",
          args,
          false,
        ),
    },
    "purge": {
      description:
        "Purges data in an Application Insights component by a set of user-defined filters.",
      arguments: z.object({
        "table": z.string().describe("Table from which to purge data.")
          .nullish(),
        "filters": z.array(ComponentPurgeBodyFiltersInput).describe(
          "The set of columns and filters (queries) to run over them to purge the resulting data.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["purge"], "purge", args, true),
    },
    "componentQuotaStatusGet": {
      description:
        "Returns daily data volume cap (quota) status for an Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["componentQuotaStatusGet"],
          "componentQuotaStatusGet",
          args,
          false,
        ),
    },
    "webTestLocationsList": {
      description:
        "Gets a list of web test locations available to this Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["webTestLocationsList"],
          "webTestLocationsList",
          args,
          false,
        ),
    },
    "listByComponent": {
      description:
        "Get all Application Insights web tests defined for the specified component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByComponent"],
          "listByComponent",
          args,
          false,
        ),
    },
    "workItemConfigurationsCreate": {
      description:
        "Create a work item configuration for an Application Insights component.",
      arguments: z.object({
        "ConnectorId": z.string().describe("Unique connector id").nullish(),
        "ConnectorDataConfiguration": z.string().describe(
          "Serialized JSON object for detailed properties",
        ).nullish(),
        "ValidateOnly": z.boolean().describe("Boolean indicating validate only")
          .nullish(),
        "WorkItemProperties": z.record(z.string(), z.string().nullable())
          .describe("Custom work item properties").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["workItemConfigurationsCreate"],
          "workItemConfigurationsCreate",
          args,
          true,
        ),
    },
    "annotationsCreate": {
      description: "Create an Annotation of an Application Insights component.",
      arguments: z.object({
        "AnnotationName": z.string().describe("Name of annotation").nullish(),
        "Category": z.string().describe("Category of annotation, free form")
          .nullish(),
        "EventTime": z.string().describe("Time when event occurred").nullish(),
        "Id": z.string().describe("Unique Id for annotation").nullish(),
        "Properties": z.string().describe(
          "Serialized JSON object for detailed properties",
        ).nullish(),
        "RelatedAnnotation": z.string().describe(
          "Related parent annotation if any",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["annotationsCreate"],
          "annotationsCreate",
          args,
          true,
        ),
    },
    "exportConfigurationsList": {
      description:
        "Gets a list of Continuous Export configuration of an Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportConfigurationsList"],
          "exportConfigurationsList",
          args,
          false,
        ),
    },
    "componentCurrentBillingFeaturesUpdate": {
      description:
        "Update current billing features for an Application Insights component.",
      arguments: z.object({
        "DataVolumeCap": ApplicationInsightsComponentDataVolumeCapInput
          .describe("An Application Insights component daily data volume cap")
          .nullish(),
        "CurrentBillingFeatures": z.array(z.string()).describe(
          "Current enabled pricing plan. When the component is in the Enterprise plan, this will list both 'Basic' and 'Application Insights Enterprise'.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["componentCurrentBillingFeaturesUpdate"],
          "componentCurrentBillingFeaturesUpdate",
          args,
          true,
        ),
    },
    "proactiveDetectionConfigurationsList": {
      description:
        "Gets a list of ProactiveDetection configurations of an Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["proactiveDetectionConfigurationsList"],
          "proactiveDetectionConfigurationsList",
          args,
          false,
        ),
    },
    "favoritesList": {
      description:
        "Gets a list of favorites defined within an Application Insights component.",
      arguments: z.object({
        "favoriteType": z.enum(["shared", "user"]).describe(
          "The type of favorite. Value can be either shared or user.",
        ).optional(),
        "sourceType": z.string().describe(
          "Source type of favorite to return. When left out, the source type defaults to 'other' (not present in this enum). Known values: retention, notebook, sessions, events, userflows, funnel, impact, segmentation.",
        ).optional(),
        "canFetchContent": z.boolean().describe(
          "Flag indicating whether or not to return the full content for each applicable favorite. If false, only return summary content for favorites.",
        ).optional(),
        "tagsArg": z.array(z.string()).describe(
          "Tags that must be present on each favorite returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["favoritesList"],
          "favoritesList",
          args,
          false,
        ),
    },
  },
};
