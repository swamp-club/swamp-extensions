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

// Auto-generated extension model for @swamp/azure/dynatrace-observability/monitor-monitored-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Dynatrace.Observability/monitors/monitoredSubscriptions.
 *
 * The request to update subscriptions needed to be monitored by the Dynatrace monitor resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/monitoredSubscriptions/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/monitoredSubscriptions/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/monitoredSubscriptions/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/monitoredSubscriptions/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-24",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/monitoredSubscriptions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-24",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Dynatrace.Observability",
    "resourceType": "monitors/monitoredSubscriptions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dynatrace.Observability/monitors/{monitorName}/monitoredSubscriptions/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "monitorName",
    },
    "knownApiVersions": [
      "2024-04-24",
    ],
    "fieldVersions": [],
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
  "sendingMetrics": z.string().describe(
    "Flag specifying if metrics from Azure resources should be sent for the Monitor resource. Known values: Enabled, Disabled.",
  ).nullish(),
  "filteringTags": z.array(FilteringTagInput).describe(
    "List of filtering tags to be used for capturing metrics. If empty, all resources will be captured. If only Exclude action is specified, the rules will apply to the list of all available resources. If Include actions are specified, the rules will only include resources with the associated tags.",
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
  "subscriptionId": z.string().describe("The subscriptionId to be monitored."),
  "status": z.string().describe(
    "The state of monitoring. Known values: InProgress, Active, Failed, Deleting.",
  ).nullish(),
  "error": z.string().describe("The reason of not monitoring the subscription.")
    .nullish(),
  "tagRules": MonitoringTagRulesPropertiesInput.describe(
    "Properties for the Tag rules resource of a Monitor account.",
  ).nullish(),
});

const SubscriptionListInput = z.object({
  "operation": z.string().describe(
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
  "sendingMetrics": z.string().nullish(),
  "filteringTags": z.array(FilteringTagCreate).nullish(),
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
  "operation": z.string().nullish(),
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
  "sendingMetrics": z.string().nullish(),
  "filteringTags": z.array(FilteringTagUpdate).nullish(),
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
  "operation": z.string().nullish(),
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
  "sendingMetrics": z.string().describe(
    "Flag specifying if metrics from Azure resources should be sent for the Monitor resource.",
  ).nullish(),
  "filteringTags": z.array(FilteringTag).describe(
    "List of filtering tags to be used for capturing metrics. If empty, all resources will be captured. If only Exclude action is specified, the rules will apply to the list of all available resources. If Include actions are specified, the rules will only include resources with the associated tags.",
  ).nullish(),
});

const MonitoringTagRulesProperties = z.looseObject({
  "logRules": LogRules.describe(
    "Set of rules for sending logs for the Monitor resource.",
  ).nullish(),
  "metricRules": MetricRules.describe(
    "Set of rules for sending metrics for the Monitor resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const MonitoredSubscription = z.looseObject({
  "subscriptionId": z.string().describe("The subscriptionId to be monitored.")
    .nullish(),
  "status": z.string().describe("The state of monitoring.").nullish(),
  "error": z.string().describe("The reason of not monitoring the subscription.")
    .nullish(),
  "tagRules": MonitoringTagRulesProperties.describe(
    "Properties for the Tag rules resource of a Monitor account.",
  ).nullish(),
});

const SubscriptionList = z.looseObject({
  "operation": z.string().describe(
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
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SubscriptionList.describe(
    "The request to update subscriptions needed to be monitored by the Dynatrace monitor resource.",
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
  "properties": SubscriptionListInput.describe(
    "The request to update subscriptions needed to be monitored by the Dynatrace monitor resource.",
  ).nullish(),
});

/** Swamp extension model for Dynatrace.Observability/monitors/monitoredSubscriptions. Registered at `@swamp/azure/dynatrace-observability/monitor-monitored-subscription`. */
export const model = {
  type: "@swamp/azure/dynatrace-observability/monitor-monitored-subscription",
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
        "Dynatrace.Observability/monitors/monitoredSubscriptions as last read from Azure",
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
      description:
        "List the subscriptions currently being monitored by the Dynatrace monitor resource.",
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
      description:
        "Updates the subscriptions that are being monitored by the Dynatrace monitor resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Updates the subscriptions that are being monitored by the Dynatrace monitor resource",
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
