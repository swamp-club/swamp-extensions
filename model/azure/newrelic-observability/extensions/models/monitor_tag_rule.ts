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

// Auto-generated extension model for @swamp/azure/newrelic-observability/monitor-tag-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for NewRelic.Observability/monitors/tagRules.
 *
 * A tag rule belonging to NewRelic account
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/tagRules/{ruleSetName}",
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
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/tagRules/{ruleSetName}",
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
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/tagRules/{ruleSetName}",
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
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/tagRules/{ruleSetName}",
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
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "list:listByNewRelicMonitorResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/tagRules",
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
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "NewRelic.Observability",
    "resourceType": "monitors/tagRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/NewRelic.Observability/monitors/{monitorName}/tagRules/{ruleSetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "monitorName",
      "ruleSetName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-06-01",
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

const TagRuleUpdatePropertiesUpdate: z.ZodType = z.object({
  "logRules": LogRulesUpdate.nullish(),
  "metricRules": MetricRulesUpdate.nullish(),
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

const TagRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the TagRule").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MonitoringTagRulesProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MonitoringTagRulesPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": TagRuleUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
    "Name of the monitor-tag-rule (path parameter ruleSetName).",
  ).optional(),
  "properties": z.object({
    "logRules": LogRulesInput.describe(
      "Set of rules for sending logs for the Monitor resource.",
    ).nullish(),
    "metricRules": MetricRulesInput.describe(
      "Set of rules for sending metrics for the Monitor resource.",
    ).nullish(),
  }).describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for NewRelic.Observability/monitors/tagRules. Registered at `@swamp/azure/newrelic-observability/monitor-tag-rule`. */
export const model = {
  type: "@swamp/azure/newrelic-observability/monitor-tag-rule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, monitorName, name, properties",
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
        "NewRelic.Observability/monitors/tagRules as last read from Azure",
      schema: TagRule,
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
      schema: TagRule,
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
      description:
        "Retrieves the details of the tag rules for a specific New Relic monitor resource, providing insight into its setup and status",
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
    update: {
      description:
        "Updates the tag rules for a specific New Relic monitor resource, allowing you to modify the rules that control which Azure resources are monitored",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a tag rule set for a given New Relic monitor resource, removing fine-grained control over observability based on resource tags",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List monitor-tag-rule resources; each is stored as an item named from its ARM ID. Operations: listByNewRelicMonitorResource.",
      arguments: z.object({
        listOperation: z.enum(["listByNewRelicMonitorResource"]).default(
          "listByNewRelicMonitorResource",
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
  },
};
