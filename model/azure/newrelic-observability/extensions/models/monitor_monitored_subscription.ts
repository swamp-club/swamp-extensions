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

// Auto-generated extension model for @swamp/azure/newrelic-observability/monitor-monitored-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for NewRelic.Observability/monitors/monitoredSubscriptions.
 *
 * The request to update subscriptions needed to be monitored by the NewRelic monitor resource.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/monitoredSubscriptions/{configurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/monitoredSubscriptions/{configurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/monitoredSubscriptions/{configurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/monitoredSubscriptions/{configurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/monitoredSubscriptions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "NewRelic.Observability",
    "resourceType": "monitors/monitoredSubscriptions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/monitoredSubscriptions/{configurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "monitorName",
      "configurationName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-06-01",
        null,
      ],
      [
        "properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.patchOperation",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].subscriptionId",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].status",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].error",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.logRules",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.logRules.sendAadLogs",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.logRules.sendSubscriptionLogs",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.logRules.sendActivityLogs",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.logRules.filteringTags",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.logRules.filteringTags[].name",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.logRules.filteringTags[].value",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.logRules.filteringTags[].action",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.metricRules",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.metricRules.sendMetrics",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.metricRules.filteringTags",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.metricRules.filteringTags[].name",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.metricRules.filteringTags[].value",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.metricRules.filteringTags[].action",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoredSubscriptionList[].tagRules.metricRules.userEmail",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FilteringTagInput = z.object({
  "name": z.string().describe("The name (also known as the key) of the tag.")
    .nullish(),
  "value": z.string().describe("The value of the tag.").nullish(),
  "action": z.string().describe(
    "Valid actions for a filtering tag. Exclusion takes priority over inclusion. Known values: Include, Exclude.",
  ).nullish(),
});

const LogRulesInput = z.object({
  "sendAadLogs": z.string().describe(
    "Flag specifying if AAD logs should be sent for the Monitor resource. Known values: Enabled, Disabled.",
  ).nullish(),
  "sendSubscriptionLogs": z.string().describe(
    "Flag specifying if subscription logs should be sent for the Monitor resource. Known values: Enabled, Disabled.",
  ).nullish(),
  "sendActivityLogs": z.string().describe(
    "Flag specifying if activity logs from Azure resources should be sent for the Monitor resource. Known values: Enabled, Disabled.",
  ).nullish(),
  "filteringTags": z.array(FilteringTagInput).describe(
    "List of filtering tags to be used for capturing logs. This only takes effect if SendActivityLogs flag is enabled. If empty, all resources will be captured.\nIf only Exclude action is specified, the rules will apply to the list of all available resources. If Include actions are specified, the rules will only include resources with the associated tags.",
  ).nullish(),
});

const MetricRulesInput = z.object({
  "sendMetrics": z.string().describe(
    "Flag specifying if metrics should be sent for the Monitor resource. Known values: Enabled, Disabled.",
  ).nullish(),
  "filteringTags": z.array(FilteringTagInput).describe(
    "List of filtering tags to be used for capturing metrics.",
  ).nullish(),
  "userEmail": z.string().describe(
    "Reusable representation of an email address",
  ).nullish(),
});

const MonitoringTagRulesPropertiesInput = z.object({
  "logRules": LogRulesInput.describe(
    "Set of rules for sending logs for the Monitor resource.",
  ).nullish(),
  "metricRules": MetricRulesInput.describe(
    "Set of rules for sending metrics for the Monitor resource.",
  ).nullish(),
});

const MonitoredSubscriptionInput = z.object({
  "subscriptionId": z.string().describe("The subscriptionId to be monitored.")
    .nullish(),
  "status": z.string().describe(
    "The state of monitoring. Known values: InProgress, Active, Failed, Deleting.",
  ).nullish(),
  "error": z.string().describe("The reason of not monitoring the subscription.")
    .nullish(),
  "tagRules": MonitoringTagRulesPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const SubscriptionListInput = z.object({
  "patchOperation": z.string().describe(
    "The operation for the patch on the resource. Known values: AddBegin, AddComplete, DeleteBegin, DeleteComplete, Active.",
  ).nullish(),
  "monitoredSubscriptionList": z.array(MonitoredSubscriptionInput).describe(
    "List of subscriptions and the state of the monitoring.",
  ).nullish(),
});

const FilteringTagCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "action": z.string().nullish(),
});

const LogRulesCreate: z.ZodType = z.object({
  "sendAadLogs": z.string().nullish(),
  "sendSubscriptionLogs": z.string().nullish(),
  "sendActivityLogs": z.string().nullish(),
  "filteringTags": z.array(FilteringTagCreate).nullish(),
});

const MetricRulesCreate: z.ZodType = z.object({
  "sendMetrics": z.string().nullish(),
  "filteringTags": z.array(FilteringTagCreate).nullish(),
  "userEmail": z.string().nullish(),
});

const MonitoringTagRulesPropertiesCreate: z.ZodType = z.object({
  "logRules": LogRulesCreate.nullish(),
  "metricRules": MetricRulesCreate.nullish(),
});

const MonitoredSubscriptionCreate: z.ZodType = z.object({
  "subscriptionId": z.string().nullish(),
  "status": z.string().nullish(),
  "error": z.string().nullish(),
  "tagRules": MonitoringTagRulesPropertiesCreate.nullish(),
});

const SubscriptionListCreate: z.ZodType = z.object({
  "patchOperation": z.string().nullish(),
  "monitoredSubscriptionList": z.array(MonitoredSubscriptionCreate).nullish(),
});

const FilteringTagUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "action": z.string().nullish(),
});

const LogRulesUpdate: z.ZodType = z.object({
  "sendAadLogs": z.string().nullish(),
  "sendSubscriptionLogs": z.string().nullish(),
  "sendActivityLogs": z.string().nullish(),
  "filteringTags": z.array(FilteringTagUpdate).nullish(),
});

const MetricRulesUpdate: z.ZodType = z.object({
  "sendMetrics": z.string().nullish(),
  "filteringTags": z.array(FilteringTagUpdate).nullish(),
  "userEmail": z.string().nullish(),
});

const MonitoringTagRulesPropertiesUpdate: z.ZodType = z.object({
  "logRules": LogRulesUpdate.nullish(),
  "metricRules": MetricRulesUpdate.nullish(),
});

const MonitoredSubscriptionUpdate: z.ZodType = z.object({
  "subscriptionId": z.string().nullish(),
  "status": z.string().nullish(),
  "error": z.string().nullish(),
  "tagRules": MonitoringTagRulesPropertiesUpdate.nullish(),
});

const SubscriptionListUpdate: z.ZodType = z.object({
  "patchOperation": z.string().nullish(),
  "monitoredSubscriptionList": z.array(MonitoredSubscriptionUpdate).nullish(),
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

const FilteringTag = z.looseObject({
  "name": z.string().describe("The name (also known as the key) of the tag.")
    .nullish(),
  "value": z.string().describe("The value of the tag.").nullish(),
  "action": z.string().describe(
    "Valid actions for a filtering tag. Exclusion takes priority over inclusion.",
  ).nullish(),
});

const LogRules = z.looseObject({
  "sendAadLogs": z.string().describe(
    "Flag specifying if AAD logs should be sent for the Monitor resource.",
  ).nullish(),
  "sendSubscriptionLogs": z.string().describe(
    "Flag specifying if subscription logs should be sent for the Monitor resource.",
  ).nullish(),
  "sendActivityLogs": z.string().describe(
    "Flag specifying if activity logs from Azure resources should be sent for the Monitor resource.",
  ).nullish(),
  "filteringTags": z.array(FilteringTag).describe(
    "List of filtering tags to be used for capturing logs. This only takes effect if SendActivityLogs flag is enabled. If empty, all resources will be captured.\nIf only Exclude action is specified, the rules will apply to the list of all available resources. If Include actions are specified, the rules will only include resources with the associated tags.",
  ).nullish(),
});

const MetricRules = z.looseObject({
  "sendMetrics": z.string().describe(
    "Flag specifying if metrics should be sent for the Monitor resource.",
  ).nullish(),
  "filteringTags": z.array(FilteringTag).describe(
    "List of filtering tags to be used for capturing metrics.",
  ).nullish(),
  "userEmail": z.string().describe(
    "Reusable representation of an email address",
  ).nullish(),
});

const MonitoringTagRulesProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning State of the resource")
    .nullish(),
  "logRules": LogRules.describe(
    "Set of rules for sending logs for the Monitor resource.",
  ).nullish(),
  "metricRules": MetricRules.describe(
    "Set of rules for sending metrics for the Monitor resource.",
  ).nullish(),
});

const MonitoredSubscription = z.looseObject({
  "subscriptionId": z.string().describe("The subscriptionId to be monitored.")
    .nullish(),
  "status": z.string().describe("The state of monitoring.").nullish(),
  "error": z.string().describe("The reason of not monitoring the subscription.")
    .nullish(),
  "tagRules": MonitoringTagRulesProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const SubscriptionList = z.looseObject({
  "patchOperation": z.string().describe(
    "The operation for the patch on the resource.",
  ).nullish(),
  "monitoredSubscriptionList": z.array(MonitoredSubscription).describe(
    "List of subscriptions and the state of the monitoring.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning State of the resource")
    .nullish(),
});

const MonitoredSubscriptionProperties = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The configuration name. Only 'default' value is supported.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SubscriptionList.describe(
    "The request to update subscriptions needed to be monitored by the NewRelic monitor resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SubscriptionListCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SubscriptionListUpdate.nullish(),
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
  "monitorName": z.string().describe("Path parameter monitorName.").optional(),
  "name": z.string().describe(
    "Name of the monitor-monitored-subscription (path parameter configurationName).",
  ).optional(),
  "properties": SubscriptionListInput.describe(
    "The request to update subscriptions needed to be monitored by the NewRelic monitor resource.",
  ).nullish(),
});

/** Swamp extension model for NewRelic.Observability/monitors/monitoredSubscriptions. Registered at `@swamp/azure/newrelic-observability/monitor-monitored-subscription`. */
export const model = {
  type: "@swamp/azure/newrelic-observability/monitor-monitored-subscription",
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
        "NewRelic.Observability/monitors/monitoredSubscriptions as last read from Azure",
      schema: MonitoredSubscriptionProperties,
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
        "A monitor-monitored-subscription found by list, named from its ARM ID",
      schema: MonitoredSubscriptionProperties,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the monitor-monitored-subscription, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a MonitoredSubscriptionProperties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the monitor-monitored-subscription is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a MonitoredSubscriptionProperties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a MonitoredSubscriptionProperties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List monitor-monitored-subscription resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
  },
};
