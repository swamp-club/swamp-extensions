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

// Auto-generated extension model for @swamp/azure/datadog/monitor-tag-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Datadog/monitors/tagRules.
 *
 * Capture logs and metrics of Azure resources based on ARM tags.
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
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/tagRules/{ruleSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/tagRules/{ruleSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/tagRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Datadog",
    "resourceType": "monitors/tagRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/tagRules/{ruleSetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "monitorName",
      "ruleSetName": "name",
    },
    "knownApiVersions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-11",
        null,
      ],
      [
        "properties",
        "2021-03-01",
        null,
      ],
      [
        "properties.logRules",
        "2021-03-01",
        null,
      ],
      [
        "properties.logRules.sendAadLogs",
        "2021-03-01",
        null,
      ],
      [
        "properties.logRules.sendSubscriptionLogs",
        "2021-03-01",
        null,
      ],
      [
        "properties.logRules.sendResourceLogs",
        "2021-03-01",
        null,
      ],
      [
        "properties.logRules.filteringTags",
        "2021-03-01",
        null,
      ],
      [
        "properties.logRules.filteringTags[].name",
        "2021-03-01",
        null,
      ],
      [
        "properties.logRules.filteringTags[].value",
        "2021-03-01",
        null,
      ],
      [
        "properties.logRules.filteringTags[].action",
        "2021-03-01",
        null,
      ],
      [
        "properties.metricRules",
        "2021-03-01",
        null,
      ],
      [
        "properties.metricRules.filteringTags",
        "2021-03-01",
        null,
      ],
      [
        "properties.metricRules.filteringTags[].name",
        "2021-03-01",
        null,
      ],
      [
        "properties.metricRules.filteringTags[].value",
        "2021-03-01",
        null,
      ],
      [
        "properties.metricRules.filteringTags[].action",
        "2021-03-01",
        null,
      ],
      [
        "properties.agentRules",
        "2024-03-01",
        null,
      ],
      [
        "properties.agentRules.enableAgentMonitoring",
        "2024-03-01",
        null,
      ],
      [
        "properties.agentRules.filteringTags",
        "2024-03-01",
        null,
      ],
      [
        "properties.agentRules.filteringTags[].name",
        "2024-03-01",
        null,
      ],
      [
        "properties.agentRules.filteringTags[].value",
        "2024-03-01",
        null,
      ],
      [
        "properties.agentRules.filteringTags[].action",
        "2024-03-01",
        null,
      ],
      [
        "properties.automuting",
        "2022-08-01",
        null,
      ],
      [
        "properties.customMetrics",
        "2023-07-07",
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
  "sendAadLogs": z.boolean().describe(
    "Flag specifying if AAD logs should be sent for the Monitor resource.",
  ).nullish(),
  "sendSubscriptionLogs": z.boolean().describe(
    "Flag specifying if Azure subscription logs should be sent for the Monitor resource.",
  ).nullish(),
  "sendResourceLogs": z.boolean().describe(
    "Flag specifying if Azure resource logs should be sent for the Monitor resource.",
  ).nullish(),
  "filteringTags": z.array(FilteringTagInput).describe(
    "List of filtering tags to be used for capturing logs. This only takes effect if SendResourceLogs flag is enabled. If empty, all resources will be captured. If only Exclude action is specified, the rules will apply to the list of all available resources. If Include actions are specified, the rules will only include resources with the associated tags.",
  ).nullish(),
});

const MetricRulesInput = z.object({
  "filteringTags": z.array(FilteringTagInput).describe(
    "List of filtering tags to be used for capturing metrics. If empty, all resources will be captured. If only Exclude action is specified, the rules will apply to the list of all available resources. If Include actions are specified, the rules will only include resources with the associated tags.",
  ).nullish(),
});

const AgentRulesInput = z.object({
  "enableAgentMonitoring": z.boolean().describe(
    "Flag specifying if agent monitoring should be enabled for the Monitor resource.",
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
  "agentRules": AgentRulesInput.describe(
    "Set of rules for managing agents for the Monitor resource.",
  ).nullish(),
  "automuting": z.boolean().describe(
    "Configuration to enable/disable auto-muting flag",
  ).nullish(),
  "customMetrics": z.boolean().describe(
    "Configuration to enable/disable custom metrics. If enabled, custom metrics from app insights will be sent.",
  ).nullish(),
});

const FilteringTagCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "action": z.string().nullish(),
});

const LogRulesCreate: z.ZodType = z.object({
  "sendAadLogs": z.boolean().nullish(),
  "sendSubscriptionLogs": z.boolean().nullish(),
  "sendResourceLogs": z.boolean().nullish(),
  "filteringTags": z.array(FilteringTagCreate).nullish(),
});

const MetricRulesCreate: z.ZodType = z.object({
  "filteringTags": z.array(FilteringTagCreate).nullish(),
});

const AgentRulesCreate: z.ZodType = z.object({
  "enableAgentMonitoring": z.boolean().nullish(),
  "filteringTags": z.array(FilteringTagCreate).nullish(),
});

const MonitoringTagRulesPropertiesCreate: z.ZodType = z.object({
  "logRules": LogRulesCreate.nullish(),
  "metricRules": MetricRulesCreate.nullish(),
  "agentRules": AgentRulesCreate.nullish(),
  "automuting": z.boolean().nullish(),
  "customMetrics": z.boolean().nullish(),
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
  "sendAadLogs": z.boolean().describe(
    "Flag specifying if AAD logs should be sent for the Monitor resource.",
  ).nullish(),
  "sendSubscriptionLogs": z.boolean().describe(
    "Flag specifying if Azure subscription logs should be sent for the Monitor resource.",
  ).nullish(),
  "sendResourceLogs": z.boolean().describe(
    "Flag specifying if Azure resource logs should be sent for the Monitor resource.",
  ).nullish(),
  "filteringTags": z.array(FilteringTag).describe(
    "List of filtering tags to be used for capturing logs. This only takes effect if SendResourceLogs flag is enabled. If empty, all resources will be captured. If only Exclude action is specified, the rules will apply to the list of all available resources. If Include actions are specified, the rules will only include resources with the associated tags.",
  ).nullish(),
});

const MetricRules = z.looseObject({
  "filteringTags": z.array(FilteringTag).describe(
    "List of filtering tags to be used for capturing metrics. If empty, all resources will be captured. If only Exclude action is specified, the rules will apply to the list of all available resources. If Include actions are specified, the rules will only include resources with the associated tags.",
  ).nullish(),
});

const AgentRules = z.looseObject({
  "enableAgentMonitoring": z.boolean().describe(
    "Flag specifying if agent monitoring should be enabled for the Monitor resource.",
  ).nullish(),
  "filteringTags": z.array(FilteringTag).describe(
    "List of filtering tags to be used for capturing metrics. If empty, all resources will be captured. If only Exclude action is specified, the rules will apply to the list of all available resources. If Include actions are specified, the rules will only include resources with the associated tags.",
  ).nullish(),
});

const MonitoringTagRulesProperties = z.looseObject({
  "provisioningState": z.string().nullish(),
  "logRules": LogRules.describe(
    "Set of rules for sending logs for the Monitor resource.",
  ).nullish(),
  "metricRules": MetricRules.describe(
    "Set of rules for sending metrics for the Monitor resource.",
  ).nullish(),
  "agentRules": AgentRules.describe(
    "Set of rules for managing agents for the Monitor resource.",
  ).nullish(),
  "automuting": z.boolean().describe(
    "Configuration to enable/disable auto-muting flag",
  ).nullish(),
  "customMetrics": z.boolean().describe(
    "Configuration to enable/disable custom metrics. If enabled, custom metrics from app insights will be sent.",
  ).nullish(),
});

const MonitoringTagRules = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Rule set name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MonitoringTagRulesProperties.describe(
    "Definition of the properties for a TagRules resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MonitoringTagRulesPropertiesCreate.nullish(),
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
  "monitorName": z.string().describe("Path parameter monitorName.").optional(),
  "name": z.string().describe(
    "Name of the monitor-tag-rule (path parameter ruleSetName).",
  ).optional(),
  "properties": MonitoringTagRulesPropertiesInput.describe(
    "Definition of the properties for a TagRules resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Datadog/monitors/tagRules. Registered at `@swamp/azure/datadog/monitor-tag-rule`. */
export const model = {
  type: "@swamp/azure/datadog/monitor-tag-rule",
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
        "Microsoft.Datadog/monitors/tagRules as last read from Azure",
      schema: MonitoringTagRules,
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
      description: "A monitor-tag-rule found by list, named from its ARM ID",
      schema: MonitoringTagRules,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the monitor-tag-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a tag rule set for a given monitor resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the monitor-tag-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List monitor-tag-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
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
