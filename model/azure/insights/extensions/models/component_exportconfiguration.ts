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

// Auto-generated extension model for @swamp/azure/insights/component-exportconfiguration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/components/exportconfiguration.
 *
 * Get the Continuous Export configuration for this export id.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "components/exportconfiguration",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "exportId": "name",
    },
    "knownApiVersions": [
      "2015-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ApplicationInsightsComponentExportConfiguration = z.looseObject({
  "ExportId": z.string().describe(
    "The unique ID of the export configuration inside an Application Insights component. It is auto generated when the Continuous Export configuration is created.",
  ).nullish(),
  "InstrumentationKey": z.string().describe(
    "The instrumentation key of the Application Insights component.",
  ).nullish(),
  "RecordTypes": z.string().describe(
    "This comma separated list of document types that will be exported. The possible values include 'Requests', 'Event', 'Exceptions', 'Metrics', 'PageViews', 'PageViewPerformance', 'Rdd', 'PerformanceCounters', 'Availability', 'Messages'.",
  ).nullish(),
  "ApplicationName": z.string().describe(
    "The name of the Application Insights component.",
  ).nullish(),
  "SubscriptionId": z.string().describe(
    "The subscription of the Application Insights component.",
  ).nullish(),
  "ResourceGroup": z.string().describe(
    "The resource group of the Application Insights component.",
  ).nullish(),
  "DestinationStorageSubscriptionId": z.string().describe(
    "The destination storage account subscription ID.",
  ).nullish(),
  "DestinationStorageLocationId": z.string().describe(
    "The destination account location ID.",
  ).nullish(),
  "DestinationAccountId": z.string().describe(
    "The name of destination account.",
  ).nullish(),
  "DestinationType": z.string().describe("The destination type.").nullish(),
  "IsUserEnabled": z.string().describe(
    "This will be 'true' if the Continuous Export configuration is enabled, otherwise it will be 'false'.",
  ).nullish(),
  "LastUserUpdate": z.string().describe(
    "Last time the Continuous Export configuration was updated.",
  ).nullish(),
  "NotificationQueueEnabled": z.string().describe("Deprecated").nullish(),
  "ExportStatus": z.string().describe(
    "This indicates current Continuous Export configuration status. The possible values are 'Preparing', 'Success', 'Failure'.",
  ).nullish(),
  "LastSuccessTime": z.string().describe(
    "The last time data was successfully delivered to the destination storage container for this Continuous Export configuration.",
  ).nullish(),
  "LastGapTime": z.string().describe(
    "The last time the Continuous Export configuration started failing.",
  ).nullish(),
  "PermanentErrorReason": z.string().describe(
    "This is the reason the Continuous Export configuration started failing. It can be 'AzureStorageNotFound' or 'AzureStorageAccessDenied'.",
  ).nullish(),
  "StorageName": z.string().describe(
    "The name of the destination storage account.",
  ).nullish(),
  "ContainerName": z.string().describe(
    "The name of the destination storage container.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "RecordTypes": z.string().nullish(),
  "DestinationType": z.string().nullish(),
  "DestinationAddress": z.string().nullish(),
  "IsEnabled": z.string().nullish(),
  "NotificationQueueEnabled": z.string().nullish(),
  "NotificationQueueUri": z.string().nullish(),
  "DestinationStorageSubscriptionId": z.string().nullish(),
  "DestinationStorageLocationId": z.string().nullish(),
  "DestinationAccountId": z.string().nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the component-exportconfiguration (path parameter exportId).",
  ).optional(),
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
});

/** Swamp extension model for Microsoft.Insights/components/exportconfiguration. Registered at `@swamp/azure/insights/component-exportconfiguration`. */
export const model = {
  type: "@swamp/azure/insights/component-exportconfiguration",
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
        "Microsoft.Insights/components/exportconfiguration as last read from Azure",
      schema: ApplicationInsightsComponentExportConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the component-exportconfiguration, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Get the Continuous Export configuration for this export id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the component-exportconfiguration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete a Continuous Export configuration of an Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
