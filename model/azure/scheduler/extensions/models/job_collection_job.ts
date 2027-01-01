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

// Auto-generated extension model for @swamp/azure/scheduler/job-collection-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Scheduler/jobCollections/jobs.
 *
 * Gets a job.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}/jobs",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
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
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "listJobHistory": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}/jobs/{jobName}/history",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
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
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "run": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}/jobs/{jobName}/run",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Scheduler",
    "resourceType": "jobCollections/jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}/jobs/{jobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "jobCollectionName": "jobCollectionName",
      "jobName": "name",
    },
    "knownApiVersions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2016-01-01",
        null,
      ],
      [
        "properties.startTime",
        "2016-01-01",
        null,
      ],
      [
        "properties.action",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.type",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.request",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.request.authentication",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.request.authentication.type",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.request.uri",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.request.method",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.request.body",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.request.headers",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.queueMessage",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.queueMessage.storageAccount",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.queueMessage.queueName",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.queueMessage.sasToken",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.queueMessage.message",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.authentication",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.authentication.sasKey",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.authentication.sasKeyName",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.authentication.type",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.contentType",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.correlationId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.forcePersistence",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.label",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.messageId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.partitionKey",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.replyTo",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.replyToSessionId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.scheduledEnqueueTimeUtc",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.sessionId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.timeToLive",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.to",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.brokeredMessageProperties.viaPartitionKey",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.customMessageProperties",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.message",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.namespace",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.transportType",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusQueueMessage.queueName",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.authentication",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.authentication.sasKey",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.authentication.sasKeyName",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.authentication.type",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.contentType",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.correlationId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.forcePersistence",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.label",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.messageId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.partitionKey",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.replyTo",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.replyToSessionId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.scheduledEnqueueTimeUtc",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.sessionId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.timeToLive",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.to",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.brokeredMessageProperties.viaPartitionKey",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.customMessageProperties",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.message",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.namespace",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.transportType",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.serviceBusTopicMessage.topicPath",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.retryPolicy",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.retryPolicy.retryType",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.retryPolicy.retryInterval",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.retryPolicy.retryCount",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.type",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.request",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.request.authentication",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.request.authentication.type",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.request.uri",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.request.method",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.request.body",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.request.headers",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.queueMessage",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.queueMessage.storageAccount",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.queueMessage.queueName",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.queueMessage.sasToken",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.queueMessage.message",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.authentication",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.authentication.sasKey",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.authentication.sasKeyName",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.authentication.type",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.contentType",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.correlationId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.forcePersistence",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.label",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.messageId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.partitionKey",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.replyTo",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.replyToSessionId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.scheduledEnqueueTimeUtc",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.sessionId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.timeToLive",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.to",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.brokeredMessageProperties.viaPartitionKey",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.customMessageProperties",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.message",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.namespace",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.transportType",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusQueueMessage.queueName",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.authentication",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.authentication.sasKey",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.authentication.sasKeyName",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.authentication.type",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.contentType",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.correlationId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.forcePersistence",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.label",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.messageId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.partitionKey",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.replyTo",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.replyToSessionId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.scheduledEnqueueTimeUtc",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.sessionId",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.timeToLive",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.to",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.brokeredMessageProperties.viaPartitionKey",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.customMessageProperties",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.message",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.namespace",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.transportType",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.serviceBusTopicMessage.topicPath",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.retryPolicy",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.retryPolicy.retryType",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.retryPolicy.retryInterval",
        "2016-01-01",
        null,
      ],
      [
        "properties.action.errorAction.retryPolicy.retryCount",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence.frequency",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence.interval",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence.count",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence.endTime",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence.schedule",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence.schedule.weekDays",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence.schedule.hours",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence.schedule.minutes",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence.schedule.monthDays",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence.schedule.monthlyOccurrences",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence.schedule.monthlyOccurrences[].day",
        "2016-01-01",
        null,
      ],
      [
        "properties.recurrence.schedule.monthlyOccurrences[].Occurrence",
        "2016-01-01",
        null,
      ],
      [
        "properties.state",
        "2016-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const HttpAuthenticationInput = z.looseObject({
  "type": z.enum([
    "NotSpecified",
    "ClientCertificate",
    "ActiveDirectoryOAuth",
    "Basic",
  ]).describe("Gets or sets the HTTP authentication type."),
});

const HttpRequestInput = z.object({
  "authentication": HttpAuthenticationInput.describe(
    "Gets or sets the authentication method of the request.",
  ).nullish(),
  "uri": z.string().describe("Gets or sets the URI of the request.").nullish(),
  "method": z.string().describe("Gets or sets the method of the request.")
    .nullish(),
  "body": z.string().describe("Gets or sets the request body.").nullish(),
  "headers": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the headers.",
  ).nullish(),
});

const StorageQueueMessageInput = z.object({
  "storageAccount": z.string().describe(
    "Gets or sets the storage account name.",
  ).nullish(),
  "queueName": z.string().describe("Gets or sets the queue name.").nullish(),
  "sasToken": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the SAS key.",
  ).nullish(),
  "message": z.string().describe("Gets or sets the message.").nullish(),
});

const ServiceBusAuthenticationInput = z.object({
  "sasKey": z.string().describe("Gets or sets the SAS key.").nullish(),
  "sasKeyName": z.string().describe("Gets or sets the SAS key name.").nullish(),
  "type": z.enum(["NotSpecified", "SharedAccessKey"]).describe(
    "Gets or sets the authentication type.",
  ).nullish(),
});

const ServiceBusBrokeredMessagePropertiesInput = z.object({
  "contentType": z.string().describe("Gets or sets the content type.")
    .nullish(),
  "correlationId": z.string().describe("Gets or sets the correlation ID.")
    .nullish(),
  "forcePersistence": z.boolean().describe(
    "Gets or sets the force persistence.",
  ).nullish(),
  "label": z.string().describe("Gets or sets the label.").nullish(),
  "messageId": z.string().describe("Gets or sets the message ID.").nullish(),
  "partitionKey": z.string().describe("Gets or sets the partition key.")
    .nullish(),
  "replyTo": z.string().describe("Gets or sets the reply to.").nullish(),
  "replyToSessionId": z.string().describe(
    "Gets or sets the reply to session ID.",
  ).nullish(),
  "scheduledEnqueueTimeUtc": z.string().describe(
    "Gets or sets the scheduled enqueue time UTC.",
  ).nullish(),
  "sessionId": z.string().describe("Gets or sets the session ID.").nullish(),
  "timeToLive": z.string().describe("Gets or sets the time to live.").nullish(),
  "to": z.string().describe("Gets or sets the to.").nullish(),
  "viaPartitionKey": z.string().describe("Gets or sets the via partition key.")
    .nullish(),
});

const ServiceBusQueueMessageInput = z.object({
  "authentication": ServiceBusAuthenticationInput.describe(
    "Gets or sets the Service Bus authentication.",
  ).nullish(),
  "brokeredMessageProperties": ServiceBusBrokeredMessagePropertiesInput
    .describe("Gets or sets the brokered message properties.").nullish(),
  "customMessageProperties": z.record(z.string(), z.string().nullable())
    .describe("Gets or sets the custom message properties.").nullish(),
  "message": z.string().describe("Gets or sets the message.").nullish(),
  "namespace": z.string().describe("Gets or sets the namespace.").nullish(),
  "transportType": z.enum(["NotSpecified", "NetMessaging", "AMQP"]).describe(
    "Gets or sets the transport type.",
  ).nullish(),
  "queueName": z.string().describe("Gets or sets the queue name.").nullish(),
});

const ServiceBusTopicMessageInput = z.object({
  "authentication": ServiceBusAuthenticationInput.describe(
    "Gets or sets the Service Bus authentication.",
  ).nullish(),
  "brokeredMessageProperties": ServiceBusBrokeredMessagePropertiesInput
    .describe("Gets or sets the brokered message properties.").nullish(),
  "customMessageProperties": z.record(z.string(), z.string().nullable())
    .describe("Gets or sets the custom message properties.").nullish(),
  "message": z.string().describe("Gets or sets the message.").nullish(),
  "namespace": z.string().describe("Gets or sets the namespace.").nullish(),
  "transportType": z.enum(["NotSpecified", "NetMessaging", "AMQP"]).describe(
    "Gets or sets the transport type.",
  ).nullish(),
  "topicPath": z.string().describe("Gets or sets the topic path.").nullish(),
});

const RetryPolicyInput = z.object({
  "retryType": z.enum(["None", "Fixed"]).describe(
    "Gets or sets the retry strategy to be used.",
  ).nullish(),
  "retryInterval": z.string().describe(
    "Gets or sets the retry interval between retries, specify duration in ISO 8601 format.",
  ).nullish(),
  "retryCount": z.number().int().describe(
    "Gets or sets the number of times a retry should be attempted.",
  ).nullish(),
});

const JobErrorActionInput = z.object({
  "type": z.enum([
    "Http",
    "Https",
    "StorageQueue",
    "ServiceBusQueue",
    "ServiceBusTopic",
  ]).describe("Gets or sets the job error action type.").nullish(),
  "request": HttpRequestInput.describe("Gets or sets the http requests.")
    .nullish(),
  "queueMessage": StorageQueueMessageInput.describe(
    "Gets or sets the storage queue message.",
  ).nullish(),
  "serviceBusQueueMessage": ServiceBusQueueMessageInput.describe(
    "Gets or sets the service bus queue message.",
  ).nullish(),
  "serviceBusTopicMessage": ServiceBusTopicMessageInput.describe(
    "Gets or sets the service bus topic message.",
  ).nullish(),
  "retryPolicy": RetryPolicyInput.describe("Gets or sets the retry policy.")
    .nullish(),
});

const JobActionInput = z.object({
  "type": z.enum([
    "Http",
    "Https",
    "StorageQueue",
    "ServiceBusQueue",
    "ServiceBusTopic",
  ]).describe("Gets or sets the job action type.").nullish(),
  "request": HttpRequestInput.describe("Gets or sets the http requests.")
    .nullish(),
  "queueMessage": StorageQueueMessageInput.describe(
    "Gets or sets the storage queue message.",
  ).nullish(),
  "serviceBusQueueMessage": ServiceBusQueueMessageInput.describe(
    "Gets or sets the service bus queue message.",
  ).nullish(),
  "serviceBusTopicMessage": ServiceBusTopicMessageInput.describe(
    "Gets or sets the service bus topic message.",
  ).nullish(),
  "retryPolicy": RetryPolicyInput.describe("Gets or sets the retry policy.")
    .nullish(),
  "errorAction": JobErrorActionInput.describe("Gets or sets the error action.")
    .nullish(),
});

const JobRecurrenceScheduleMonthlyOccurrenceInput = z.object({
  "day": z.enum([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]).describe(
    "Gets or sets the day. Must be one of monday, tuesday, wednesday, thursday, friday, saturday, sunday.",
  ).nullish(),
  "Occurrence": z.number().int().describe(
    "Gets or sets the occurrence. Must be between -5 and 5.",
  ).nullish(),
});

const JobRecurrenceScheduleInput = z.object({
  "weekDays": z.array(
    z.enum([
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ]),
  ).describe(
    "Gets or sets the days of the week that the job should execute on.",
  ).nullish(),
  "hours": z.array(z.number().int()).describe(
    "Gets or sets the hours of the day that the job should execute at.",
  ).nullish(),
  "minutes": z.array(z.number().int()).describe(
    "Gets or sets the minutes of the hour that the job should execute at.",
  ).nullish(),
  "monthDays": z.array(z.number().int()).describe(
    "Gets or sets the days of the month that the job should execute on. Must be between 1 and 31.",
  ).nullish(),
  "monthlyOccurrences": z.array(JobRecurrenceScheduleMonthlyOccurrenceInput)
    .describe("Gets or sets the occurrences of days within a month.").nullish(),
});

const JobRecurrenceInput = z.object({
  "frequency": z.enum(["Minute", "Hour", "Day", "Week", "Month"]).describe(
    "Gets or sets the frequency of recurrence (second, minute, hour, day, week, month).",
  ).nullish(),
  "interval": z.number().int().describe(
    "Gets or sets the interval between retries.",
  ).nullish(),
  "count": z.number().int().describe(
    "Gets or sets the maximum number of times that the job should run.",
  ).nullish(),
  "endTime": z.string().describe(
    "Gets or sets the time at which the job will complete.",
  ).nullish(),
  "schedule": JobRecurrenceScheduleInput.nullish(),
});

const JobPropertiesInput = z.object({
  "startTime": z.string().describe("Gets or sets the job start time.")
    .nullish(),
  "action": JobActionInput.describe("Gets or sets the job action.").nullish(),
  "recurrence": JobRecurrenceInput.describe("Gets or sets the job recurrence.")
    .nullish(),
  "state": z.enum(["Enabled", "Disabled", "Faulted", "Completed"]).describe(
    "Gets or set the job state.",
  ).nullish(),
});

const ClientCertAuthenticationCreate: z.ZodType = z.looseObject({
  "type": z.literal("ClientCertificate"),
  "password": z.string().nullish(),
  "pfx": z.string().nullish(),
  "certificateThumbprint": z.string().nullish(),
  "certificateExpirationDate": z.string().nullish(),
  "certificateSubjectName": z.string().nullish(),
});

const BasicAuthenticationCreate: z.ZodType = z.looseObject({
  "type": z.literal("Basic"),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const OAuthAuthenticationCreate: z.ZodType = z.looseObject({
  "type": z.literal("ActiveDirectoryOAuth"),
  "secret": z.string().nullish(),
  "tenant": z.string().nullish(),
  "audience": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const HttpAuthenticationCreate: z.ZodType = z.union([
  ClientCertAuthenticationCreate,
  BasicAuthenticationCreate,
  OAuthAuthenticationCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const HttpRequestCreate: z.ZodType = z.object({
  "authentication": HttpAuthenticationCreate.nullish(),
  "uri": z.string().nullish(),
  "method": z.string().nullish(),
  "body": z.string().nullish(),
  "headers": z.record(z.string(), z.string().nullable()).nullish(),
});

const StorageQueueMessageCreate: z.ZodType = z.object({
  "storageAccount": z.string().nullish(),
  "queueName": z.string().nullish(),
  "sasToken": z.string().nullish(),
  "message": z.string().nullish(),
});

const ServiceBusAuthenticationCreate: z.ZodType = z.object({
  "sasKey": z.string().nullish(),
  "sasKeyName": z.string().nullish(),
  "type": z.string().nullish(),
});

const ServiceBusBrokeredMessagePropertiesCreate: z.ZodType = z.object({
  "contentType": z.string().nullish(),
  "correlationId": z.string().nullish(),
  "forcePersistence": z.boolean().nullish(),
  "label": z.string().nullish(),
  "messageId": z.string().nullish(),
  "partitionKey": z.string().nullish(),
  "replyTo": z.string().nullish(),
  "replyToSessionId": z.string().nullish(),
  "scheduledEnqueueTimeUtc": z.string().nullish(),
  "sessionId": z.string().nullish(),
  "timeToLive": z.string().nullish(),
  "to": z.string().nullish(),
  "viaPartitionKey": z.string().nullish(),
});

const ServiceBusQueueMessageCreate: z.ZodType = z.object({
  "authentication": ServiceBusAuthenticationCreate.nullish(),
  "brokeredMessageProperties": ServiceBusBrokeredMessagePropertiesCreate
    .nullish(),
  "customMessageProperties": z.record(z.string(), z.string().nullable())
    .nullish(),
  "message": z.string().nullish(),
  "namespace": z.string().nullish(),
  "transportType": z.string().nullish(),
  "queueName": z.string().nullish(),
});

const ServiceBusTopicMessageCreate: z.ZodType = z.object({
  "authentication": ServiceBusAuthenticationCreate.nullish(),
  "brokeredMessageProperties": ServiceBusBrokeredMessagePropertiesCreate
    .nullish(),
  "customMessageProperties": z.record(z.string(), z.string().nullable())
    .nullish(),
  "message": z.string().nullish(),
  "namespace": z.string().nullish(),
  "transportType": z.string().nullish(),
  "topicPath": z.string().nullish(),
});

const RetryPolicyCreate: z.ZodType = z.object({
  "retryType": z.string().nullish(),
  "retryInterval": z.string().nullish(),
  "retryCount": z.number().int().nullish(),
});

const JobErrorActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "request": HttpRequestCreate.nullish(),
  "queueMessage": StorageQueueMessageCreate.nullish(),
  "serviceBusQueueMessage": ServiceBusQueueMessageCreate.nullish(),
  "serviceBusTopicMessage": ServiceBusTopicMessageCreate.nullish(),
  "retryPolicy": RetryPolicyCreate.nullish(),
});

const JobActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "request": HttpRequestCreate.nullish(),
  "queueMessage": StorageQueueMessageCreate.nullish(),
  "serviceBusQueueMessage": ServiceBusQueueMessageCreate.nullish(),
  "serviceBusTopicMessage": ServiceBusTopicMessageCreate.nullish(),
  "retryPolicy": RetryPolicyCreate.nullish(),
  "errorAction": JobErrorActionCreate.nullish(),
});

const JobRecurrenceScheduleMonthlyOccurrenceCreate: z.ZodType = z.object({
  "day": z.string().nullish(),
  "Occurrence": z.number().int().nullish(),
});

const JobRecurrenceScheduleCreate: z.ZodType = z.object({
  "weekDays": z.array(z.string()).nullish(),
  "hours": z.array(z.number().int()).nullish(),
  "minutes": z.array(z.number().int()).nullish(),
  "monthDays": z.array(z.number().int()).nullish(),
  "monthlyOccurrences": z.array(JobRecurrenceScheduleMonthlyOccurrenceCreate)
    .nullish(),
});

const JobRecurrenceCreate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "interval": z.number().int().nullish(),
  "count": z.number().int().nullish(),
  "endTime": z.string().nullish(),
  "schedule": JobRecurrenceScheduleCreate.nullish(),
});

const JobPropertiesCreate: z.ZodType = z.object({
  "startTime": z.string().nullish(),
  "action": JobActionCreate.nullish(),
  "recurrence": JobRecurrenceCreate.nullish(),
  "state": z.string().nullish(),
});

const ClientCertAuthenticationUpdate: z.ZodType = z.looseObject({
  "type": z.literal("ClientCertificate"),
  "password": z.string().nullish(),
  "pfx": z.string().nullish(),
  "certificateThumbprint": z.string().nullish(),
  "certificateExpirationDate": z.string().nullish(),
  "certificateSubjectName": z.string().nullish(),
});

const BasicAuthenticationUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Basic"),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const OAuthAuthenticationUpdate: z.ZodType = z.looseObject({
  "type": z.literal("ActiveDirectoryOAuth"),
  "secret": z.string().nullish(),
  "tenant": z.string().nullish(),
  "audience": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const HttpAuthenticationUpdate: z.ZodType = z.union([
  ClientCertAuthenticationUpdate,
  BasicAuthenticationUpdate,
  OAuthAuthenticationUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const HttpRequestUpdate: z.ZodType = z.object({
  "authentication": HttpAuthenticationUpdate.nullish(),
  "uri": z.string().nullish(),
  "method": z.string().nullish(),
  "body": z.string().nullish(),
  "headers": z.record(z.string(), z.string().nullable()).nullish(),
});

const StorageQueueMessageUpdate: z.ZodType = z.object({
  "storageAccount": z.string().nullish(),
  "queueName": z.string().nullish(),
  "sasToken": z.string().nullish(),
  "message": z.string().nullish(),
});

const ServiceBusAuthenticationUpdate: z.ZodType = z.object({
  "sasKey": z.string().nullish(),
  "sasKeyName": z.string().nullish(),
  "type": z.string().nullish(),
});

const ServiceBusBrokeredMessagePropertiesUpdate: z.ZodType = z.object({
  "contentType": z.string().nullish(),
  "correlationId": z.string().nullish(),
  "forcePersistence": z.boolean().nullish(),
  "label": z.string().nullish(),
  "messageId": z.string().nullish(),
  "partitionKey": z.string().nullish(),
  "replyTo": z.string().nullish(),
  "replyToSessionId": z.string().nullish(),
  "scheduledEnqueueTimeUtc": z.string().nullish(),
  "sessionId": z.string().nullish(),
  "timeToLive": z.string().nullish(),
  "to": z.string().nullish(),
  "viaPartitionKey": z.string().nullish(),
});

const ServiceBusQueueMessageUpdate: z.ZodType = z.object({
  "authentication": ServiceBusAuthenticationUpdate.nullish(),
  "brokeredMessageProperties": ServiceBusBrokeredMessagePropertiesUpdate
    .nullish(),
  "customMessageProperties": z.record(z.string(), z.string().nullable())
    .nullish(),
  "message": z.string().nullish(),
  "namespace": z.string().nullish(),
  "transportType": z.string().nullish(),
  "queueName": z.string().nullish(),
});

const ServiceBusTopicMessageUpdate: z.ZodType = z.object({
  "authentication": ServiceBusAuthenticationUpdate.nullish(),
  "brokeredMessageProperties": ServiceBusBrokeredMessagePropertiesUpdate
    .nullish(),
  "customMessageProperties": z.record(z.string(), z.string().nullable())
    .nullish(),
  "message": z.string().nullish(),
  "namespace": z.string().nullish(),
  "transportType": z.string().nullish(),
  "topicPath": z.string().nullish(),
});

const RetryPolicyUpdate: z.ZodType = z.object({
  "retryType": z.string().nullish(),
  "retryInterval": z.string().nullish(),
  "retryCount": z.number().int().nullish(),
});

const JobErrorActionUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "request": HttpRequestUpdate.nullish(),
  "queueMessage": StorageQueueMessageUpdate.nullish(),
  "serviceBusQueueMessage": ServiceBusQueueMessageUpdate.nullish(),
  "serviceBusTopicMessage": ServiceBusTopicMessageUpdate.nullish(),
  "retryPolicy": RetryPolicyUpdate.nullish(),
});

const JobActionUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "request": HttpRequestUpdate.nullish(),
  "queueMessage": StorageQueueMessageUpdate.nullish(),
  "serviceBusQueueMessage": ServiceBusQueueMessageUpdate.nullish(),
  "serviceBusTopicMessage": ServiceBusTopicMessageUpdate.nullish(),
  "retryPolicy": RetryPolicyUpdate.nullish(),
  "errorAction": JobErrorActionUpdate.nullish(),
});

const JobRecurrenceScheduleMonthlyOccurrenceUpdate: z.ZodType = z.object({
  "day": z.string().nullish(),
  "Occurrence": z.number().int().nullish(),
});

const JobRecurrenceScheduleUpdate: z.ZodType = z.object({
  "weekDays": z.array(z.string()).nullish(),
  "hours": z.array(z.number().int()).nullish(),
  "minutes": z.array(z.number().int()).nullish(),
  "monthDays": z.array(z.number().int()).nullish(),
  "monthlyOccurrences": z.array(JobRecurrenceScheduleMonthlyOccurrenceUpdate)
    .nullish(),
});

const JobRecurrenceUpdate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "interval": z.number().int().nullish(),
  "count": z.number().int().nullish(),
  "endTime": z.string().nullish(),
  "schedule": JobRecurrenceScheduleUpdate.nullish(),
});

const JobPropertiesUpdate: z.ZodType = z.object({
  "startTime": z.string().nullish(),
  "action": JobActionUpdate.nullish(),
  "recurrence": JobRecurrenceUpdate.nullish(),
  "state": z.string().nullish(),
});

const HttpAuthentication = z.looseObject({
  "type": z.string().describe("Gets or sets the HTTP authentication type.")
    .nullish(),
});

const HttpRequest = z.looseObject({
  "authentication": HttpAuthentication.describe(
    "Gets or sets the authentication method of the request.",
  ).nullish(),
  "uri": z.string().describe("Gets or sets the URI of the request.").nullish(),
  "method": z.string().describe("Gets or sets the method of the request.")
    .nullish(),
  "body": z.string().describe("Gets or sets the request body.").nullish(),
  "headers": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the headers.",
  ).nullish(),
});

const StorageQueueMessage = z.looseObject({
  "storageAccount": z.string().describe(
    "Gets or sets the storage account name.",
  ).nullish(),
  "queueName": z.string().describe("Gets or sets the queue name.").nullish(),
  "sasToken": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the SAS key.",
  ).nullish(),
  "message": z.string().describe("Gets or sets the message.").nullish(),
});

const ServiceBusAuthentication = z.looseObject({
  "sasKey": z.string().describe("Gets or sets the SAS key.").nullish(),
  "sasKeyName": z.string().describe("Gets or sets the SAS key name.").nullish(),
  "type": z.string().describe("Gets or sets the authentication type.")
    .nullish(),
});

const ServiceBusBrokeredMessageProperties = z.looseObject({
  "contentType": z.string().describe("Gets or sets the content type.")
    .nullish(),
  "correlationId": z.string().describe("Gets or sets the correlation ID.")
    .nullish(),
  "forcePersistence": z.boolean().describe(
    "Gets or sets the force persistence.",
  ).nullish(),
  "label": z.string().describe("Gets or sets the label.").nullish(),
  "messageId": z.string().describe("Gets or sets the message ID.").nullish(),
  "partitionKey": z.string().describe("Gets or sets the partition key.")
    .nullish(),
  "replyTo": z.string().describe("Gets or sets the reply to.").nullish(),
  "replyToSessionId": z.string().describe(
    "Gets or sets the reply to session ID.",
  ).nullish(),
  "scheduledEnqueueTimeUtc": z.string().describe(
    "Gets or sets the scheduled enqueue time UTC.",
  ).nullish(),
  "sessionId": z.string().describe("Gets or sets the session ID.").nullish(),
  "timeToLive": z.string().describe("Gets or sets the time to live.").nullish(),
  "to": z.string().describe("Gets or sets the to.").nullish(),
  "viaPartitionKey": z.string().describe("Gets or sets the via partition key.")
    .nullish(),
});

const ServiceBusQueueMessage = z.looseObject({
  "authentication": ServiceBusAuthentication.describe(
    "Gets or sets the Service Bus authentication.",
  ).nullish(),
  "brokeredMessageProperties": ServiceBusBrokeredMessageProperties.describe(
    "Gets or sets the brokered message properties.",
  ).nullish(),
  "customMessageProperties": z.record(z.string(), z.string().nullable())
    .describe("Gets or sets the custom message properties.").nullish(),
  "message": z.string().describe("Gets or sets the message.").nullish(),
  "namespace": z.string().describe("Gets or sets the namespace.").nullish(),
  "transportType": z.string().describe("Gets or sets the transport type.")
    .nullish(),
  "queueName": z.string().describe("Gets or sets the queue name.").nullish(),
});

const ServiceBusTopicMessage = z.looseObject({
  "authentication": ServiceBusAuthentication.describe(
    "Gets or sets the Service Bus authentication.",
  ).nullish(),
  "brokeredMessageProperties": ServiceBusBrokeredMessageProperties.describe(
    "Gets or sets the brokered message properties.",
  ).nullish(),
  "customMessageProperties": z.record(z.string(), z.string().nullable())
    .describe("Gets or sets the custom message properties.").nullish(),
  "message": z.string().describe("Gets or sets the message.").nullish(),
  "namespace": z.string().describe("Gets or sets the namespace.").nullish(),
  "transportType": z.string().describe("Gets or sets the transport type.")
    .nullish(),
  "topicPath": z.string().describe("Gets or sets the topic path.").nullish(),
});

const RetryPolicy = z.looseObject({
  "retryType": z.string().describe(
    "Gets or sets the retry strategy to be used.",
  ).nullish(),
  "retryInterval": z.string().describe(
    "Gets or sets the retry interval between retries, specify duration in ISO 8601 format.",
  ).nullish(),
  "retryCount": z.number().int().describe(
    "Gets or sets the number of times a retry should be attempted.",
  ).nullish(),
});

const JobErrorAction = z.looseObject({
  "type": z.string().describe("Gets or sets the job error action type.")
    .nullish(),
  "request": HttpRequest.describe("Gets or sets the http requests.").nullish(),
  "queueMessage": StorageQueueMessage.describe(
    "Gets or sets the storage queue message.",
  ).nullish(),
  "serviceBusQueueMessage": ServiceBusQueueMessage.describe(
    "Gets or sets the service bus queue message.",
  ).nullish(),
  "serviceBusTopicMessage": ServiceBusTopicMessage.describe(
    "Gets or sets the service bus topic message.",
  ).nullish(),
  "retryPolicy": RetryPolicy.describe("Gets or sets the retry policy.")
    .nullish(),
});

const JobAction = z.looseObject({
  "type": z.string().describe("Gets or sets the job action type.").nullish(),
  "request": HttpRequest.describe("Gets or sets the http requests.").nullish(),
  "queueMessage": StorageQueueMessage.describe(
    "Gets or sets the storage queue message.",
  ).nullish(),
  "serviceBusQueueMessage": ServiceBusQueueMessage.describe(
    "Gets or sets the service bus queue message.",
  ).nullish(),
  "serviceBusTopicMessage": ServiceBusTopicMessage.describe(
    "Gets or sets the service bus topic message.",
  ).nullish(),
  "retryPolicy": RetryPolicy.describe("Gets or sets the retry policy.")
    .nullish(),
  "errorAction": JobErrorAction.describe("Gets or sets the error action.")
    .nullish(),
});

const JobRecurrenceScheduleMonthlyOccurrence = z.looseObject({
  "day": z.string().describe(
    "Gets or sets the day. Must be one of monday, tuesday, wednesday, thursday, friday, saturday, sunday.",
  ).nullish(),
  "Occurrence": z.number().int().describe(
    "Gets or sets the occurrence. Must be between -5 and 5.",
  ).nullish(),
});

const JobRecurrenceSchedule = z.looseObject({
  "weekDays": z.array(z.string()).describe(
    "Gets or sets the days of the week that the job should execute on.",
  ).nullish(),
  "hours": z.array(z.number().int()).describe(
    "Gets or sets the hours of the day that the job should execute at.",
  ).nullish(),
  "minutes": z.array(z.number().int()).describe(
    "Gets or sets the minutes of the hour that the job should execute at.",
  ).nullish(),
  "monthDays": z.array(z.number().int()).describe(
    "Gets or sets the days of the month that the job should execute on. Must be between 1 and 31.",
  ).nullish(),
  "monthlyOccurrences": z.array(JobRecurrenceScheduleMonthlyOccurrence)
    .describe("Gets or sets the occurrences of days within a month.").nullish(),
});

const JobRecurrence = z.looseObject({
  "frequency": z.string().describe(
    "Gets or sets the frequency of recurrence (second, minute, hour, day, week, month).",
  ).nullish(),
  "interval": z.number().int().describe(
    "Gets or sets the interval between retries.",
  ).nullish(),
  "count": z.number().int().describe(
    "Gets or sets the maximum number of times that the job should run.",
  ).nullish(),
  "endTime": z.string().describe(
    "Gets or sets the time at which the job will complete.",
  ).nullish(),
  "schedule": JobRecurrenceSchedule.nullish(),
});

const JobStatus = z.looseObject({
  "executionCount": z.number().int().describe(
    "Gets the number of times this job has executed.",
  ).nullish(),
  "failureCount": z.number().int().describe(
    "Gets the number of times this job has failed.",
  ).nullish(),
  "faultedCount": z.number().int().describe(
    "Gets the number of faulted occurrences (occurrences that were retried and failed as many times as the retry policy states).",
  ).nullish(),
  "lastExecutionTime": z.string().describe(
    "Gets the time the last occurrence executed in ISO-8601 format.  Could be empty if job has not run yet.",
  ).nullish(),
  "nextExecutionTime": z.string().describe(
    "Gets the time of the next occurrence in ISO-8601 format. Could be empty if the job is completed.",
  ).nullish(),
});

const JobProperties = z.looseObject({
  "startTime": z.string().describe("Gets or sets the job start time.")
    .nullish(),
  "action": JobAction.describe("Gets or sets the job action.").nullish(),
  "recurrence": JobRecurrence.describe("Gets or sets the job recurrence.")
    .nullish(),
  "state": z.string().describe("Gets or set the job state.").nullish(),
  "status": JobStatus.describe("Gets the job status.").nullish(),
});

const JobDefinition = z.looseObject({
  "id": z.string().describe("Gets the job resource identifier.").nullish(),
  "type": z.string().describe("Gets the job resource type.").nullish(),
  "name": z.string().describe("Gets the job resource name.").nullish(),
  "properties": JobProperties.describe("Gets or sets the job properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": JobPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": JobPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "jobCollectionName": z.string().describe("Path parameter jobCollectionName.")
    .optional(),
  "name": z.string().describe(
    "Name of the job-collection-job (path parameter jobName).",
  ).optional(),
  "properties": JobPropertiesInput.describe("Gets or sets the job properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Scheduler/jobCollections/jobs. Registered at `@swamp/azure/scheduler/job-collection-job`. */
export const model = {
  type: "@swamp/azure/scheduler/job-collection-job",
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
        "Microsoft.Scheduler/jobCollections/jobs as last read from Azure",
      schema: JobDefinition,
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
      description: "A job-collection-job found by list, named from its ARM ID",
      schema: JobDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the job-collection-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the job-collection-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patches an existing job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List job-collection-job resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of jobs to request, in the of range of [1..100].",
        ).optional(),
        "$skip": z.number().int().describe(
          "The (0-based) index of the job history list from which to begin requesting entries.",
        ).optional(),
        "$filter": z.string().describe("The filter to apply on the job state.")
          .optional(),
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
    "listJobHistory": {
      description: "Lists job history.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "the number of job history to request, in the of range of [1..100].",
        ).optional(),
        "$skip": z.number().int().describe(
          "The (0-based) index of the job history list from which to begin requesting entries.",
        ).optional(),
        "$filter": z.string().describe("The filter to apply on the job state.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listJobHistory"],
          "listJobHistory",
          args,
          false,
        ),
    },
    "run": {
      description: "Runs a job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["run"], "run", args, true),
    },
  },
};
