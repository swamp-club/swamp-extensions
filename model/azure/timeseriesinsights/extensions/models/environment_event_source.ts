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

// Auto-generated extension model for @swamp/azure/timeseriesinsights/environment-event-source
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.TimeSeriesInsights/environments/eventSources.
 *
 * Gets the event source with the specified name in the specified environment.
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/eventSources/{eventSourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/eventSources/{eventSourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/eventSources/{eventSourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/eventSources/{eventSourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.TimeSeriesInsights",
    "resourceType": "environments/eventSources",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/eventSources/{eventSourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "environmentName",
      "eventSourceName": "name",
    },
    "knownApiVersions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2017-11-15",
        null,
      ],
      [
        "tags",
        "2017-11-15",
        null,
      ],
      [
        "kind",
        "2017-11-15",
        null,
      ],
      [
        "localTimestamp",
        "2020-05-15",
        null,
      ],
      [
        "localTimestamp.format",
        "2020-05-15",
        null,
      ],
      [
        "localTimestamp.timeZoneOffset",
        "2020-05-15",
        null,
      ],
      [
        "localTimestamp.timeZoneOffset.propertyName",
        "2020-05-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LocalTimestampInput = z.object({
  "format": z.string().describe(
    "An enum that represents the format of the local timestamp property that needs to be set. Known values: Embedded.",
  ).nullish(),
  "timeZoneOffset": z.object({
    "propertyName": z.string().describe(
      "The event property that will be contain the offset information to calculate the local timestamp. When the LocalTimestampFormat is Iana, the property name will contain the name of the column which contains IANA Timezone Name (eg: Americas/Los Angeles). When LocalTimestampFormat is Timespan, it contains the name of property which contains values representing the offset (eg: P1D or 1.00:00:00)",
    ).nullish(),
  }).describe(
    "An object that represents the offset information for the local timestamp format specified. Should not be specified for LocalTimestampFormat - Embedded.",
  ).nullish(),
});

const IngressStartAtPropertiesInput = z.object({
  "type": z.string().describe(
    'The type of the ingressStartAt, It can be "EarliestAvailable", "EventSourceCreationTime", "CustomEnqueuedTime". Known values: EarliestAvailable, EventSourceCreationTime, CustomEnqueuedTime.',
  ).nullish(),
  "time": z.string().describe(
    "ISO8601 UTC datetime with seconds precision (milliseconds are optional), specifying the date and time that will be the starting point for Events to be consumed.",
  ).nullish(),
});

const EventHubEventSourceCreationPropertiesInput = z.object({
  "timestampPropertyName": z.string().describe(
    "The event property that will be used as the event source's timestamp. If a value isn't specified for timestampPropertyName, or if null or empty-string is specified, the event creation time will be used.",
  ).nullish(),
  "localTimestamp": LocalTimestampInput.describe(
    "An object that represents the local timestamp property. It contains the format of local timestamp that needs to be used and the corresponding timezone offset information. If a value isn't specified for localTimestamp, or if null, then the local timestamp will not be ingressed with the events.",
  ).nullish(),
  "ingressStartAt": IngressStartAtPropertiesInput.describe(
    "An object that contains the details about the starting point in time to ingest events.",
  ).nullish(),
  "eventSourceResourceId": z.string().describe(
    "The resource id of the event source in Azure Resource Manager.",
  ),
  "serviceBusNamespace": z.string().describe(
    "The name of the service bus that contains the event hub.",
  ),
  "eventHubName": z.string().describe("The name of the event hub."),
  "consumerGroupName": z.string().describe(
    "The name of the event hub's consumer group that holds the partitions from which events will be read.",
  ),
  "keyName": z.string().describe(
    "The name of the SAS key that grants the Time Series Insights service access to the event hub. The shared access policies for this key must grant 'Listen' permissions to the event hub.",
  ),
  "sharedAccessKey": z.string().meta({ sensitive: true }).describe(
    "The value of the shared access key that grants the Time Series Insights service read access to the event hub. This property is not shown in event source responses.",
  ),
});

const LocalTimestampCreate: z.ZodType = z.object({
  "format": z.string().nullish(),
  "timeZoneOffset": z.object({
    "propertyName": z.string().nullish(),
  }).nullish(),
});

const IngressStartAtPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "time": z.string().nullish(),
});

const EventHubEventSourceCreationPropertiesCreate: z.ZodType = z.object({
  "timestampPropertyName": z.string().nullish(),
  "localTimestamp": LocalTimestampCreate.nullish(),
  "ingressStartAt": IngressStartAtPropertiesCreate.nullish(),
  "eventSourceResourceId": z.string().nullish(),
  "serviceBusNamespace": z.string().nullish(),
  "eventHubName": z.string().nullish(),
  "consumerGroupName": z.string().nullish(),
  "keyName": z.string().nullish(),
  "sharedAccessKey": z.string().nullish(),
});

const IoTHubEventSourceCreationPropertiesCreate: z.ZodType = z.object({
  "timestampPropertyName": z.string().nullish(),
  "localTimestamp": LocalTimestampCreate.nullish(),
  "ingressStartAt": IngressStartAtPropertiesCreate.nullish(),
  "eventSourceResourceId": z.string().nullish(),
  "iotHubName": z.string().nullish(),
  "consumerGroupName": z.string().nullish(),
  "keyName": z.string().nullish(),
  "sharedAccessKey": z.string().nullish(),
});

const EventHubEventSourceMutablePropertiesUpdate: z.ZodType = z.object({
  "timestampPropertyName": z.string().nullish(),
  "sharedAccessKey": z.string().nullish(),
});

const IoTHubEventSourceMutablePropertiesUpdate: z.ZodType = z.object({
  "timestampPropertyName": z.string().nullish(),
  "sharedAccessKey": z.string().nullish(),
});

const EventSourceResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "kind": z.string().describe("The kind of the event source.").nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "location": z.string().nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "kind": z.literal("Microsoft.EventHub"),
    "localTimestamp": LocalTimestampCreate.nullish(),
    "properties": EventHubEventSourceCreationPropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "kind": z.literal("Microsoft.IoTHub"),
    "localTimestamp": LocalTimestampCreate.nullish(),
    "properties": IoTHubEventSourceCreationPropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "kind": z.string().nullish(),
    "localTimestamp": LocalTimestampCreate.nullish(),
  }),
]);

const UpdateBodySchema: z.ZodType = z.union([
  z.object({
    "kind": z.literal("Microsoft.EventHub"),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "properties": EventHubEventSourceMutablePropertiesUpdate.nullish(),
  }),
  z.object({
    "kind": z.literal("Microsoft.IoTHub"),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "properties": IoTHubEventSourceMutablePropertiesUpdate.nullish(),
  }),
  z.object({
    "kind": z.string().nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
  }),
]);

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
  "environmentName": z.string().describe("Path parameter environmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the environment-event-source (path parameter eventSourceName).",
  ).optional(),
  "location": z.string().describe(
    "The location of the resource. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Key-value pairs of additional properties for the resource.",
  ).nullish(),
  "kind": z.string().describe(
    "The kind of the event source. Known values: Microsoft.EventHub, Microsoft.IoTHub.",
  ).nullish(),
  "localTimestamp": LocalTimestampInput.describe(
    "An object that represents the local timestamp property. It contains the format of local timestamp that needs to be used and the corresponding timezone offset information. If a value isn't specified for localTimestamp, or if null, then the local timestamp will not be ingressed with the events.",
  ).nullish(),
  "properties": z.object({
    "timestampPropertyName": z.string().describe(
      "The event property that will be used as the event source's timestamp. If a value isn't specified for timestampPropertyName, or if null or empty-string is specified, the event creation time will be used.",
    ).nullish(),
    "localTimestamp": LocalTimestampInput.describe(
      "An object that represents the local timestamp property. It contains the format of local timestamp that needs to be used and the corresponding timezone offset information. If a value isn't specified for localTimestamp, or if null, then the local timestamp will not be ingressed with the events.",
    ).nullish(),
    "ingressStartAt": IngressStartAtPropertiesInput.describe(
      "An object that contains the details about the starting point in time to ingest events.",
    ).nullish(),
    "eventSourceResourceId": z.string().describe(
      "The resource id of the event source in Azure Resource Manager.",
    ).nullish(),
    "serviceBusNamespace": z.string().describe(
      "The name of the service bus that contains the event hub.",
    ).nullish(),
    "eventHubName": z.string().describe("The name of the event hub.").nullish(),
    "consumerGroupName": z.string().describe(
      "The name of the event hub's consumer group that holds the partitions from which events will be read.",
    ).nullish(),
    "keyName": z.string().describe(
      "The name of the SAS key that grants the Time Series Insights service access to the event hub. The shared access policies for this key must grant 'Listen' permissions to the event hub.",
    ).nullish(),
    "sharedAccessKey": z.string().meta({ sensitive: true }).describe(
      "The value of the shared access key that grants the Time Series Insights service read access to the event hub. This property is not shown in event source responses.",
    ).nullish(),
    "iotHubName": z.string().describe("The name of the iot hub.").nullish(),
  }).describe(
    "Properties of the EventHub event source that are required on create or update requests.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.TimeSeriesInsights/environments/eventSources. Registered at `@swamp/azure/timeseriesinsights/environment-event-source`. */
export const model = {
  type: "@swamp/azure/timeseriesinsights/environment-event-source",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.TimeSeriesInsights/environments/eventSources as last read from Azure",
      schema: EventSourceResource,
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
        "Create the environment-event-source, or converge it to the definition (PUT is idempotent).",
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
        "Gets the event source with the specified name in the specified environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the environment-event-source is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the event source with the specified name in the specified subscription, resource group, and environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the event source with the specified name in the specified subscription, resource group, and environment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
