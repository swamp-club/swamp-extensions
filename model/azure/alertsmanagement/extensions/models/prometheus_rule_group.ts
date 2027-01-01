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

// Auto-generated extension model for @swamp/azure/alertsmanagement/prometheus-rule-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AlertsManagement/prometheusRuleGroups.
 *
 * The Prometheus rule group resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AlertsManagement/prometheusRuleGroups/{ruleGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01",
      "2021-07-22-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AlertsManagement/prometheusRuleGroups/{ruleGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01",
      "2021-07-22-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AlertsManagement/prometheusRuleGroups/{ruleGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01",
      "2021-07-22-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AlertsManagement/prometheusRuleGroups/{ruleGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-01",
      "2021-07-22-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AlertsManagement/prometheusRuleGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01",
      "2021-07-22-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AlertsManagement/prometheusRuleGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01",
      "2021-07-22-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AlertsManagement",
    "resourceType": "prometheusRuleGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AlertsManagement/prometheusRuleGroups/{ruleGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "ruleGroupName": "name",
    },
    "knownApiVersions": [
      "2023-03-01",
      "2021-07-22-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-03-01",
        null,
      ],
      [
        "tags",
        "2023-03-01",
        null,
      ],
      [
        "location",
        "2023-03-01",
        null,
      ],
      [
        "properties",
        "2023-03-01",
        null,
      ],
      [
        "properties.description",
        "2023-03-01",
        null,
      ],
      [
        "properties.enabled",
        "2023-03-01",
        null,
      ],
      [
        "properties.clusterName",
        "2023-03-01",
        null,
      ],
      [
        "properties.scopes",
        "2023-03-01",
        null,
      ],
      [
        "properties.interval",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].record",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].alert",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].enabled",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].expression",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].labels",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].severity",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].for",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].annotations",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].actions",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].actions[].actionGroupId",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].actions[].actionProperties",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].resolveConfiguration",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].resolveConfiguration.autoResolved",
        "2023-03-01",
        null,
      ],
      [
        "properties.rules[].resolveConfiguration.timeToResolve",
        "2023-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PrometheusRuleGroupActionInput = z.object({
  "actionGroupId": z.string().describe(
    "The resource id of the action group to use.",
  ).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).describe(
    "The properties of an action group object.",
  ).nullish(),
});

const PrometheusRuleResolveConfigurationInput = z.object({
  "autoResolved": z.boolean().describe("Enable alert auto-resolution.")
    .nullish(),
  "timeToResolve": z.string().describe("Alert auto-resolution timeout.")
    .nullish(),
});

const PrometheusRuleInput = z.object({
  "record": z.string().describe("Recorded metrics name.").nullish(),
  "alert": z.string().describe("Alert rule name.").nullish(),
  "enabled": z.boolean().describe("Enable/disable rule.").nullish(),
  "expression": z.string().describe(
    "The PromQL expression to evaluate. https://prometheus.io/docs/prometheus/latest/querying/basics/. Evaluated periodically as given by 'interval', and the result recorded as a new set of time series with the metric name as given by 'record'.",
  ),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Labels to add or overwrite before storing the result.",
  ).nullish(),
  "severity": z.number().int().describe(
    "The severity of the alerts fired by the rule. Must be between 0 and 4.",
  ).nullish(),
  "for": z.string().describe(
    "The amount of time alert must be active before firing.",
  ).nullish(),
  "annotations": z.record(z.string(), z.string().nullable()).describe(
    "The annotations clause specifies a set of informational labels that can be used to store longer additional information such as alert descriptions or runbook links. The annotation values can be templated.",
  ).nullish(),
  "actions": z.array(PrometheusRuleGroupActionInput).describe(
    "Actions that are performed when the alert rule becomes active, and when an alert condition is resolved.",
  ).nullish(),
  "resolveConfiguration": PrometheusRuleResolveConfigurationInput.describe(
    "Defines the configuration for resolving fired alerts. Only relevant for alerts.",
  ).nullish(),
});

const PrometheusRuleGroupActionCreate: z.ZodType = z.object({
  "actionGroupId": z.string().nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).nullish(),
});

const PrometheusRuleResolveConfigurationCreate: z.ZodType = z.object({
  "autoResolved": z.boolean().nullish(),
  "timeToResolve": z.string().nullish(),
});

const PrometheusRuleCreate: z.ZodType = z.object({
  "record": z.string().nullish(),
  "alert": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "expression": z.string().nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
  "severity": z.number().int().nullish(),
  "for": z.string().nullish(),
  "annotations": z.record(z.string(), z.string().nullable()).nullish(),
  "actions": z.array(PrometheusRuleGroupActionCreate).nullish(),
  "resolveConfiguration": PrometheusRuleResolveConfigurationCreate.nullish(),
});

const PrometheusRuleGroupPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "clusterName": z.string().nullish(),
  "scopes": z.array(z.string()).nullish(),
  "interval": z.string().nullish(),
  "rules": z.array(PrometheusRuleCreate).nullish(),
});

const PrometheusRuleGroupResourcePatchParametersPropertiesUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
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

const PrometheusRuleGroupAction = z.looseObject({
  "actionGroupId": z.string().describe(
    "The resource id of the action group to use.",
  ).nullish(),
  "actionProperties": z.record(z.string(), z.string().nullable()).describe(
    "The properties of an action group object.",
  ).nullish(),
});

const PrometheusRuleResolveConfiguration = z.looseObject({
  "autoResolved": z.boolean().describe("Enable alert auto-resolution.")
    .nullish(),
  "timeToResolve": z.string().describe("Alert auto-resolution timeout.")
    .nullish(),
});

const PrometheusRule = z.looseObject({
  "record": z.string().describe("Recorded metrics name.").nullish(),
  "alert": z.string().describe("Alert rule name.").nullish(),
  "enabled": z.boolean().describe("Enable/disable rule.").nullish(),
  "expression": z.string().describe(
    "The PromQL expression to evaluate. https://prometheus.io/docs/prometheus/latest/querying/basics/. Evaluated periodically as given by 'interval', and the result recorded as a new set of time series with the metric name as given by 'record'.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Labels to add or overwrite before storing the result.",
  ).nullish(),
  "severity": z.number().int().describe(
    "The severity of the alerts fired by the rule. Must be between 0 and 4.",
  ).nullish(),
  "for": z.string().describe(
    "The amount of time alert must be active before firing.",
  ).nullish(),
  "annotations": z.record(z.string(), z.string().nullable()).describe(
    "The annotations clause specifies a set of informational labels that can be used to store longer additional information such as alert descriptions or runbook links. The annotation values can be templated.",
  ).nullish(),
  "actions": z.array(PrometheusRuleGroupAction).describe(
    "Actions that are performed when the alert rule becomes active, and when an alert condition is resolved.",
  ).nullish(),
  "resolveConfiguration": PrometheusRuleResolveConfiguration.describe(
    "Defines the configuration for resolving fired alerts. Only relevant for alerts.",
  ).nullish(),
});

const PrometheusRuleGroupProperties = z.looseObject({
  "description": z.string().describe("Rule group description.").nullish(),
  "enabled": z.boolean().describe("Enable/disable rule group.").nullish(),
  "clusterName": z.string().describe(
    "Apply rule to data from a specific cluster.",
  ).nullish(),
  "scopes": z.array(z.string()).describe(
    "Target Azure Monitor workspaces resource ids. This api-version is currently limited to creating with one scope. This may change in future.",
  ).nullish(),
  "interval": z.string().describe(
    "The interval in which to run the Prometheus rule group represented in ISO 8601 duration format. Should be between 1 and 15 minutes",
  ).nullish(),
  "rules": z.array(PrometheusRule).describe(
    "Defines the rules in the Prometheus rule group.",
  ).nullish(),
});

const PrometheusRuleGroupResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the rule group.").nullish(),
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
  "properties": PrometheusRuleGroupProperties.describe(
    "The Prometheus rule group properties of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PrometheusRuleGroupPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": PrometheusRuleGroupResourcePatchParametersPropertiesUpdate
    .nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the prometheus-rule-group (path parameter ruleGroupName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "description": z.string().describe("Rule group description.").nullish(),
    "enabled": z.boolean().describe("Enable/disable rule group.").nullish(),
    "clusterName": z.string().describe(
      "Apply rule to data from a specific cluster.",
    ).nullish(),
    "scopes": z.array(z.string()).describe(
      "Target Azure Monitor workspaces resource ids. This api-version is currently limited to creating with one scope. This may change in future.",
    ).nullish(),
    "interval": z.string().describe(
      "The interval in which to run the Prometheus rule group represented in ISO 8601 duration format. Should be between 1 and 15 minutes",
    ).nullish(),
    "rules": z.array(PrometheusRuleInput).describe(
      "Defines the rules in the Prometheus rule group.",
    ).nullish(),
  }).describe("The Prometheus rule group properties of the resource.")
    .nullish(),
});

/** Swamp extension model for Microsoft.AlertsManagement/prometheusRuleGroups. Registered at `@swamp/azure/alertsmanagement/prometheus-rule-group`. */
export const model = {
  type: "@swamp/azure/alertsmanagement/prometheus-rule-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties",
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
        "Microsoft.AlertsManagement/prometheusRuleGroups as last read from Azure",
      schema: PrometheusRuleGroupResource,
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
        "A prometheus-rule-group found by list, named from its ARM ID",
      schema: PrometheusRuleGroupResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the prometheus-rule-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieve a Prometheus rule group definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the prometheus-rule-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an Prometheus rule group definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Prometheus rule group definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List prometheus-rule-group resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
