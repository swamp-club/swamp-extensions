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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-featureset-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/featuresets/versions.
 *
 * Azure Resource Manager resource envelope.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/featuresets/{name}/versions/{version}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/featuresets/{name}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/featuresets/{name}/versions/{version}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/featuresets/{name}/versions",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "listViewType",
        "wire": "listViewType",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "versionName",
        "wire": "versionName",
      },
      {
        "arg": "version",
        "wire": "version",
      },
      {
        "arg": "description",
        "wire": "description",
      },
      {
        "arg": "createdBy",
        "wire": "createdBy",
      },
      {
        "arg": "stage",
        "wire": "stage",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
    ],
  },
  "backfill": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/featuresets/{name}/versions/{version}/backfill",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "dataAvailabilityStatus",
        "wire": "dataAvailabilityStatus",
      },
      {
        "arg": "description",
        "wire": "description",
      },
      {
        "arg": "displayName",
        "wire": "displayName",
      },
      {
        "arg": "featureWindow",
        "wire": "featureWindow",
      },
      {
        "arg": "jobId",
        "wire": "jobId",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "resource",
        "wire": "resource",
      },
      {
        "arg": "sparkConfiguration",
        "wire": "sparkConfiguration",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
    ],
  },
  "getFeature": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/featuresets/{name}/versions/{version}/getFeature",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "featureName",
        "wire": "featureName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-02-01-preview",
    ],
  },
  "listFeatures": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/featuresets/{name}/versions/{version}/listFeatures",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$tags",
        "wire": "$tags",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-02-01-preview",
    ],
  },
  "listMaterializationJobs": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/featuresets/{name}/versions/{version}/listMaterializationJobs",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
      {
        "arg": "featureWindowStart",
        "wire": "featureWindowStart",
      },
      {
        "arg": "featureWindowEnd",
        "wire": "featureWindowEnd",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/featuresets/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/featuresets/{name}/versions/{version}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "name": "featuresetName",
      "version": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2023-10-01",
        null,
      ],
      [
        "properties.description",
        "2023-10-01",
        null,
      ],
      [
        "properties.properties",
        "2023-10-01",
        null,
      ],
      [
        "properties.tags",
        "2023-10-01",
        null,
      ],
      [
        "properties.isAnonymous",
        "2023-10-01",
        null,
      ],
      [
        "properties.isArchived",
        "2023-10-01",
        null,
      ],
      [
        "properties.entities",
        "2023-10-01",
        null,
      ],
      [
        "properties.materializationSettings",
        "2023-10-01",
        null,
      ],
      [
        "properties.specification",
        "2023-10-01",
        null,
      ],
      [
        "properties.stage",
        "2023-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WebhookInput = z.looseObject({
  "eventType": z.string().nullable().describe(
    "Send callback on a specified notification event Set at create; cannot change.",
  ).nullish(),
  "webhookType": z.string().describe(
    "[Required] Specifies the type of service to send a callback Known values: AzureDevOps. Set at create; cannot change.",
  ),
});

const NotificationSettingInput = z.object({
  "emailOn": z.array(z.string()).nullable().describe(
    "Send email notification to user on specified notification type Set at create; cannot change.",
  ).nullish(),
  "emails": z.array(z.string()).nullable().describe(
    "This is the email recipient list which has a limitation of 499 characters in total concat with comma separator Set at create; cannot change.",
  ).nullish(),
  "webhooks": z.record(z.string(), WebhookInput.nullable().nullable())
    .nullable().describe(
      "Send webhook callback to a service. Key is a user-provided name for the webhook.",
    ).nullish(),
});

const MaterializationComputeResourceInput = z.object({
  "instanceType": z.string().nullable().describe("Specifies the instance type")
    .nullish(),
});

const RecurrenceScheduleInput = z.object({
  "hours": z.array(z.number().int()).describe(
    "[Required] List of hours for the schedule.",
  ),
  "minutes": z.array(z.number().int()).describe(
    "[Required] List of minutes for the schedule.",
  ),
  "monthDays": z.array(z.number().int()).nullable().describe(
    "List of month days for the schedule",
  ).nullish(),
  "weekDays": z.array(z.string()).nullable().describe(
    "List of days for the schedule.",
  ).nullish(),
});

const RecurrenceTriggerInput = z.object({
  "endTime": z.string().nullable().describe(
    'Specifies end time of schedule in ISO 8601, but without a UTC offset. Refer https://en.wikipedia.org/wiki/ISO_8601.\nRecommented format would be "2022-06-01T00:00:01"\nIf not present, the schedule will run indefinitely',
  ).nullish(),
  "startTime": z.string().nullable().describe(
    "Specifies start time of schedule in ISO 8601 format, but without a UTC offset.",
  ).nullish(),
  "timeZone": z.string().describe(
    "Specifies time zone in which the schedule runs.\nTimeZone should follow Windows time zone format. Refer: https://docs.microsoft.com/en-us/windows-hardware/manufacture/desktop/default-time-zones?view=windows-11",
  ).nullish(),
  "triggerType": z.literal("Recurrence").describe("[Required]"),
  "frequency": z.string().describe(
    "[Required] The frequency to trigger schedule. Known values: Minute, Hour, Day, Week, Month.",
  ),
  "interval": z.number().int().describe(
    "[Required] Specifies schedule interval in conjunction with frequency",
  ),
  "schedule": RecurrenceScheduleInput.nullable().describe(
    "The recurrence schedule.",
  ).nullish(),
});

const MaterializationSettingsInput = z.object({
  "notification": NotificationSettingInput.nullable().describe(
    "Specifies the notification details",
  ).nullish(),
  "resource": MaterializationComputeResourceInput.nullable().describe(
    "Specifies the compute resource settings",
  ).nullish(),
  "schedule": RecurrenceTriggerInput.nullable().describe(
    "Specifies the schedule details",
  ).nullish(),
  "sparkConfiguration": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("Specifies the spark compute settings").nullish(),
  "storeType": z.string().describe(
    "Specifies the stores to which materialization should happen Known values: None, Online, Offline, OnlineAndOffline.",
  ).nullish(),
});

const FeaturesetSpecificationInput = z.object({
  "path": z.string().nullable().describe("Specifies the spec path").nullish(),
});

const FeaturesetVersionPropertiesInput = z.object({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("The asset property dictionary.").nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Tag dictionary. Tags can be added, removed, and updated.")
    .nullish(),
  "isAnonymous": z.boolean().describe(
    "If the name version are system generated (anonymous registration). Set at create; cannot change.",
  ).nullish(),
  "isArchived": z.boolean().describe("Is the asset archived?").nullish(),
  "entities": z.array(z.string()).nullable().describe(
    "Specifies list of entities",
  ).nullish(),
  "materializationSettings": MaterializationSettingsInput.nullable().describe(
    "Specifies the materialization settings",
  ).nullish(),
  "specification": FeaturesetSpecificationInput.nullable().describe(
    "Specifies the feature spec details",
  ).nullish(),
  "stage": z.string().nullable().describe("Specifies the asset stage")
    .nullish(),
});

const AzureDevOpsWebhookCreate: z.ZodType = z.object({
  "eventType": z.string().nullable().nullish(),
  "webhookType": z.literal("AzureDevOps"),
});

const WebhookCreate: z.ZodType = z.union([
  AzureDevOpsWebhookCreate,
  z.object({
    "eventType": z.string().nullable().nullish(),
    "webhookType": z.string().nullish(),
  }),
]);

const NotificationSettingCreate: z.ZodType = z.object({
  "emailOn": z.array(z.string()).nullable().nullish(),
  "emails": z.array(z.string()).nullable().nullish(),
  "webhooks": z.record(z.string(), WebhookCreate.nullable().nullable())
    .nullable().nullish(),
});

const MaterializationComputeResourceCreate: z.ZodType = z.object({
  "instanceType": z.string().nullable().nullish(),
});

const RecurrenceScheduleCreate: z.ZodType = z.object({
  "hours": z.array(z.number().int()).nullish(),
  "minutes": z.array(z.number().int()).nullish(),
  "monthDays": z.array(z.number().int()).nullable().nullish(),
  "weekDays": z.array(z.string()).nullable().nullish(),
});

const RecurrenceTriggerCreate: z.ZodType = z.object({
  "endTime": z.string().nullable().nullish(),
  "startTime": z.string().nullable().nullish(),
  "timeZone": z.string().nullish(),
  "triggerType": z.literal("Recurrence").nullish(),
  "frequency": z.string().nullish(),
  "interval": z.number().int().nullish(),
  "schedule": RecurrenceScheduleCreate.nullable().nullish(),
});

const MaterializationSettingsCreate: z.ZodType = z.object({
  "notification": NotificationSettingCreate.nullable().nullish(),
  "resource": MaterializationComputeResourceCreate.nullable().nullish(),
  "schedule": RecurrenceTriggerCreate.nullable().nullish(),
  "sparkConfiguration": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "storeType": z.string().nullish(),
});

const FeaturesetSpecificationCreate: z.ZodType = z.object({
  "path": z.string().nullable().nullish(),
});

const FeaturesetVersionPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .nullish(),
  "isAnonymous": z.boolean().nullish(),
  "isArchived": z.boolean().nullish(),
  "entities": z.array(z.string()).nullable().nullish(),
  "materializationSettings": MaterializationSettingsCreate.nullable().nullish(),
  "specification": FeaturesetSpecificationCreate.nullable().nullish(),
  "stage": z.string().nullable().nullish(),
});

const FeatureWindowInput = z.object({
  "featureWindowEnd": z.string().nullable().describe(
    "Specifies the feature window end time",
  ).nullish(),
  "featureWindowStart": z.string().nullable().describe(
    "Specifies the feature window start time",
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

const Webhook = z.looseObject({
  "eventType": z.string().nullable().describe(
    "Send callback on a specified notification event",
  ).nullish(),
  "webhookType": z.string().describe(
    "[Required] Specifies the type of service to send a callback",
  ).nullish(),
});

const NotificationSetting = z.looseObject({
  "emailOn": z.array(z.string()).nullable().describe(
    "Send email notification to user on specified notification type",
  ).nullish(),
  "emails": z.array(z.string()).nullable().describe(
    "This is the email recipient list which has a limitation of 499 characters in total concat with comma separator",
  ).nullish(),
  "webhooks": z.record(z.string(), Webhook.nullable().nullable()).nullable()
    .describe(
      "Send webhook callback to a service. Key is a user-provided name for the webhook.",
    ).nullish(),
});

const MaterializationComputeResource = z.looseObject({
  "instanceType": z.string().nullable().describe("Specifies the instance type")
    .nullish(),
});

const RecurrenceSchedule = z.looseObject({
  "hours": z.array(z.number().int()).describe(
    "[Required] List of hours for the schedule.",
  ).nullish(),
  "minutes": z.array(z.number().int()).describe(
    "[Required] List of minutes for the schedule.",
  ).nullish(),
  "monthDays": z.array(z.number().int()).nullable().describe(
    "List of month days for the schedule",
  ).nullish(),
  "weekDays": z.array(z.string()).nullable().describe(
    "List of days for the schedule.",
  ).nullish(),
});

const RecurrenceTrigger = z.looseObject({
  "endTime": z.string().nullable().describe(
    'Specifies end time of schedule in ISO 8601, but without a UTC offset. Refer https://en.wikipedia.org/wiki/ISO_8601.\nRecommented format would be "2022-06-01T00:00:01"\nIf not present, the schedule will run indefinitely',
  ).nullish(),
  "startTime": z.string().nullable().describe(
    "Specifies start time of schedule in ISO 8601 format, but without a UTC offset.",
  ).nullish(),
  "timeZone": z.string().describe(
    "Specifies time zone in which the schedule runs.\nTimeZone should follow Windows time zone format. Refer: https://docs.microsoft.com/en-us/windows-hardware/manufacture/desktop/default-time-zones?view=windows-11",
  ).nullish(),
  "triggerType": z.literal("Recurrence").describe("[Required]").nullish(),
  "frequency": z.string().describe(
    "[Required] The frequency to trigger schedule.",
  ).nullish(),
  "interval": z.number().int().describe(
    "[Required] Specifies schedule interval in conjunction with frequency",
  ).nullish(),
  "schedule": RecurrenceSchedule.nullable().describe("The recurrence schedule.")
    .nullish(),
});

const MaterializationSettings = z.looseObject({
  "notification": NotificationSetting.nullable().describe(
    "Specifies the notification details",
  ).nullish(),
  "resource": MaterializationComputeResource.nullable().describe(
    "Specifies the compute resource settings",
  ).nullish(),
  "schedule": RecurrenceTrigger.nullable().describe(
    "Specifies the schedule details",
  ).nullish(),
  "sparkConfiguration": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("Specifies the spark compute settings").nullish(),
  "storeType": z.string().describe(
    "Specifies the stores to which materialization should happen",
  ).nullish(),
});

const FeaturesetSpecification = z.looseObject({
  "path": z.string().nullable().describe("Specifies the spec path").nullish(),
});

const FeaturesetVersionProperties = z.looseObject({
  "description": z.string().nullable().describe("The asset description text.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("The asset property dictionary.").nullish(),
  "tags": z.record(z.string(), z.string().nullable().nullable()).nullable()
    .describe("Tag dictionary. Tags can be added, removed, and updated.")
    .nullish(),
  "isAnonymous": z.boolean().describe(
    "If the name version are system generated (anonymous registration).",
  ).nullish(),
  "isArchived": z.boolean().describe("Is the asset archived?").nullish(),
  "entities": z.array(z.string()).nullable().describe(
    "Specifies list of entities",
  ).nullish(),
  "materializationSettings": MaterializationSettings.nullable().describe(
    "Specifies the materialization settings",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state for the featureset version container.",
  ).nullish(),
  "specification": FeaturesetSpecification.nullable().describe(
    "Specifies the feature spec details",
  ).nullish(),
  "stage": z.string().nullable().describe("Specifies the asset stage")
    .nullish(),
});

const FeaturesetVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Version identifier. This is case-sensitive.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FeaturesetVersionProperties.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FeaturesetVersionPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "featuresetName": z.string().describe("Path parameter name.").optional(),
  "name": z.string().describe(
    "Name of the workspace-featureset-version (path parameter version).",
  ).optional(),
  "properties": FeaturesetVersionPropertiesInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/featuresets/versions. Registered at `@swamp/azure/machinelearningservices/workspace-featureset-version`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-featureset-version",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: getFeature, listFeatures, listMaterializationJobs",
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
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-11-01",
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
        "Microsoft.MachineLearningServices/workspaces/featuresets/versions as last read from Azure",
      schema: FeaturesetVersion,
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
        "A workspace-featureset-version found by list, named from its ARM ID",
      schema: FeaturesetVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-featureset-version, or converge it to the definition (PUT is idempotent).",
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
      description: "Get version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-featureset-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-featureset-version resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "tags": z.string().describe(
          "Comma-separated list of tag names (and optionally values). Example: tag1,tag2=value2",
        ).optional(),
        "listViewType": z.string().describe(
          "[ListViewType.ActiveOnly, ListViewType.ArchivedOnly, ListViewType.All]View type for including/excluding (for example) archived entities. Known values: ActiveOnly, ArchivedOnly, All.",
        ).optional(),
        "pageSize": z.number().int().describe("page size").optional(),
        "versionName": z.string().describe("name for the featureset version")
          .optional(),
        "version": z.string().describe("featureset version").optional(),
        "description": z.string().describe(
          "description for the feature set version",
        ).optional(),
        "createdBy": z.string().describe("createdBy user name").optional(),
        "stage": z.string().describe("Specifies the featurestore stage")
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
    "backfill": {
      description: "Backfill.",
      arguments: z.object({
        "dataAvailabilityStatus": z.array(z.string()).describe(
          "Specified the data availability status that you want to backfill",
        ).nullish(),
        "description": z.string().describe("Specifies description").nullish(),
        "displayName": z.string().describe("Specifies description").nullish(),
        "featureWindow": FeatureWindowInput.nullable().describe(
          "Specifies the backfill feature window to be materialized",
        ).nullish(),
        "jobId": z.string().describe(
          "Specify the jobId to retry the failed materialization",
        ).nullish(),
        "propertiesArg": z.record(z.string(), z.string().nullable().nullable())
          .describe("Specifies the properties").nullish(),
        "resource": MaterializationComputeResourceInput.describe(
          "Specifies the compute resource settings",
        ).nullish(),
        "sparkConfiguration": z.record(
          z.string(),
          z.string().nullable().nullable(),
        ).describe("Specifies the spark compute settings").nullish(),
        "tags": z.record(z.string(), z.string().nullable().nullable()).describe(
          "Specifies the tags",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["backfill"], "backfill", args, true),
    },
    "getFeature": {
      description: "Get feature.",
      arguments: z.object({
        "featureName": z.string().describe("Specifies name of the feature.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getFeature"],
          "getFeature",
          args,
          false,
        ),
    },
    "listFeatures": {
      description: "List Features.",
      arguments: z.object({
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "$tags": z.string().describe(
          "Comma-separated list of tag names (and optionally values). Example: tag1,tag2=value2",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listFeatures"],
          "listFeatures",
          args,
          false,
        ),
    },
    "listMaterializationJobs": {
      description: "List materialization Jobs.",
      arguments: z.object({
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "filters": z.string().describe(
          "Comma-separated list of tag names (and optionally values). Example: tag1,tag2=value2",
        ).optional(),
        "featureWindowStart": z.string().describe(
          "Start time of the feature window to filter materialization jobs.",
        ).optional(),
        "featureWindowEnd": z.string().describe(
          "End time of the feature window to filter materialization jobs.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMaterializationJobs"],
          "listMaterializationJobs",
          args,
          false,
        ),
    },
  },
};
