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

// Auto-generated extension model for @swamp/azure/insights/diagnostic-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/diagnosticSettings.
 *
 * The diagnostic setting resource.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{resourceUri}/providers/Microsoft.Insights/diagnosticSettings/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-05-01-preview",
      "2017-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.Insights/diagnosticSettings/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-05-01-preview",
      "2017-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.Insights/diagnosticSettings/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-05-01-preview",
      "2017-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.Insights/diagnosticSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-05-01-preview",
      "2017-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "diagnosticSettings",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.Insights/diagnosticSettings/{name}",
    "pathParams": {
      "resourceUri": "resourceUri",
      "name": "name",
    },
    "knownApiVersions": [
      "2021-05-01-preview",
      "2017-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-11",
        null,
      ],
      [
        "properties",
        "2024-03-11",
        null,
      ],
      [
        "properties.storageAccountId",
        "2024-03-11",
        null,
      ],
      [
        "properties.serviceBusRuleId",
        "2024-03-11",
        null,
      ],
      [
        "properties.eventHubAuthorizationRuleId",
        "2024-03-11",
        null,
      ],
      [
        "properties.eventHubName",
        "2024-03-11",
        null,
      ],
      [
        "properties.metrics",
        "2024-03-11",
        null,
      ],
      [
        "properties.metrics[].timeGrain",
        "2024-03-11",
        null,
      ],
      [
        "properties.metrics[].category",
        "2024-03-11",
        null,
      ],
      [
        "properties.metrics[].enabled",
        "2024-03-11",
        null,
      ],
      [
        "properties.metrics[].retentionPolicy",
        "2024-03-11",
        null,
      ],
      [
        "properties.metrics[].retentionPolicy.enabled",
        "2024-03-11",
        null,
      ],
      [
        "properties.metrics[].retentionPolicy.days",
        "2024-03-11",
        null,
      ],
      [
        "properties.logs",
        "2024-03-11",
        null,
      ],
      [
        "properties.logs[].category",
        "2024-03-11",
        null,
      ],
      [
        "properties.logs[].categoryGroup",
        "2024-03-11",
        null,
      ],
      [
        "properties.logs[].enabled",
        "2024-03-11",
        null,
      ],
      [
        "properties.logs[].retentionPolicy",
        "2024-03-11",
        null,
      ],
      [
        "properties.logs[].retentionPolicy.enabled",
        "2024-03-11",
        null,
      ],
      [
        "properties.logs[].retentionPolicy.days",
        "2024-03-11",
        null,
      ],
      [
        "properties.workspaceId",
        "2024-03-11",
        null,
      ],
      [
        "properties.marketplacePartnerId",
        "2024-03-11",
        null,
      ],
      [
        "properties.logAnalyticsDestinationType",
        "2024-03-11",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RetentionPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "a value indicating whether the retention policy is enabled.",
  ),
  "days": z.number().int().describe(
    "the number of days for the retention in days. A value of 0 will retain the events indefinitely.",
  ),
});

const DiagnosticsMetricSettingsInput = z.object({
  "timeGrain": z.string().describe(
    "the timegrain of the metric in ISO8601 format.",
  ).nullish(),
  "category": z.string().describe(
    "Name of a Diagnostic Metric category for a resource type this setting is applied to. To obtain the list of Diagnostic metric categories for a resource, first perform a GET diagnostic settings operation.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "a value indicating whether this category is enabled.",
  ),
  "retentionPolicy": RetentionPolicyInput.describe(
    "the retention policy for this category.",
  ).nullish(),
});

const DiagnosticsLogSettingsInput = z.object({
  "category": z.string().describe(
    "Name of a Diagnostic Log category for a resource type this setting is applied to. To obtain the list of Diagnostic Log categories for a resource, first perform a GET diagnostic settings operation.",
  ).nullish(),
  "categoryGroup": z.string().describe(
    "Name of a Diagnostic Log category group for a resource type this setting is applied to. To obtain the list of Diagnostic Log categories for a resource, first perform a GET diagnostic settings operation.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "a value indicating whether this log is enabled.",
  ),
  "retentionPolicy": RetentionPolicyInput.describe(
    "the retention policy for this log.",
  ).nullish(),
});

const DiagnosticSettingsInput = z.object({
  "storageAccountId": z.string().describe(
    "The resource ID of the storage account to which you would like to send Diagnostic Logs.",
  ).nullish(),
  "serviceBusRuleId": z.string().describe(
    "The service bus rule Id of the diagnostic setting. This is here to maintain backwards compatibility.",
  ).nullish(),
  "eventHubAuthorizationRuleId": z.string().describe(
    "The resource Id for the event hub authorization rule.",
  ).nullish(),
  "eventHubName": z.string().describe(
    "The name of the event hub. If none is specified, the default event hub will be selected.",
  ).nullish(),
  "metrics": z.array(DiagnosticsMetricSettingsInput).describe(
    "The list of metric settings.",
  ).nullish(),
  "logs": z.array(DiagnosticsLogSettingsInput).describe(
    "The list of logs settings.",
  ).nullish(),
  "workspaceId": z.string().describe(
    "The full ARM resource ID of the Log Analytics workspace to which you would like to send Diagnostic Logs. Example: /subscriptions/4b9e8510-67ab-4e9a-95a9-e2f1e570ea9c/resourceGroups/insights-integration/providers/Microsoft.OperationalInsights/workspaces/viruela2",
  ).nullish(),
  "marketplacePartnerId": z.string().describe(
    "The full ARM resource ID of the Marketplace resource to which you would like to send Diagnostic Logs.",
  ).nullish(),
  "logAnalyticsDestinationType": z.string().describe(
    "A string indicating whether the export to Log Analytics should use the default destination type, i.e. AzureDiagnostics, or use a destination type constructed as follows: <normalized service identity>_<normalized category name>. Possible values are: Dedicated and null (null is default.)",
  ).nullish(),
});

const RetentionPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "days": z.number().int().nullish(),
});

const DiagnosticsMetricSettingsCreate: z.ZodType = z.object({
  "timeGrain": z.string().nullish(),
  "category": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "retentionPolicy": RetentionPolicyCreate.nullish(),
});

const DiagnosticsLogSettingsCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "categoryGroup": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "retentionPolicy": RetentionPolicyCreate.nullish(),
});

const DiagnosticSettingsCreate: z.ZodType = z.object({
  "storageAccountId": z.string().nullish(),
  "serviceBusRuleId": z.string().nullish(),
  "eventHubAuthorizationRuleId": z.string().nullish(),
  "eventHubName": z.string().nullish(),
  "metrics": z.array(DiagnosticsMetricSettingsCreate).nullish(),
  "logs": z.array(DiagnosticsLogSettingsCreate).nullish(),
  "workspaceId": z.string().nullish(),
  "marketplacePartnerId": z.string().nullish(),
  "logAnalyticsDestinationType": z.string().nullish(),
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

const RetentionPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "a value indicating whether the retention policy is enabled.",
  ).nullish(),
  "days": z.number().int().describe(
    "the number of days for the retention in days. A value of 0 will retain the events indefinitely.",
  ).nullish(),
});

const DiagnosticsMetricSettings = z.looseObject({
  "timeGrain": z.string().describe(
    "the timegrain of the metric in ISO8601 format.",
  ).nullish(),
  "category": z.string().describe(
    "Name of a Diagnostic Metric category for a resource type this setting is applied to. To obtain the list of Diagnostic metric categories for a resource, first perform a GET diagnostic settings operation.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "a value indicating whether this category is enabled.",
  ).nullish(),
  "retentionPolicy": RetentionPolicy.describe(
    "the retention policy for this category.",
  ).nullish(),
});

const DiagnosticsLogSettings = z.looseObject({
  "category": z.string().describe(
    "Name of a Diagnostic Log category for a resource type this setting is applied to. To obtain the list of Diagnostic Log categories for a resource, first perform a GET diagnostic settings operation.",
  ).nullish(),
  "categoryGroup": z.string().describe(
    "Name of a Diagnostic Log category group for a resource type this setting is applied to. To obtain the list of Diagnostic Log categories for a resource, first perform a GET diagnostic settings operation.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "a value indicating whether this log is enabled.",
  ).nullish(),
  "retentionPolicy": RetentionPolicy.describe(
    "the retention policy for this log.",
  ).nullish(),
});

const DiagnosticSettings = z.looseObject({
  "storageAccountId": z.string().describe(
    "The resource ID of the storage account to which you would like to send Diagnostic Logs.",
  ).nullish(),
  "serviceBusRuleId": z.string().describe(
    "The service bus rule Id of the diagnostic setting. This is here to maintain backwards compatibility.",
  ).nullish(),
  "eventHubAuthorizationRuleId": z.string().describe(
    "The resource Id for the event hub authorization rule.",
  ).nullish(),
  "eventHubName": z.string().describe(
    "The name of the event hub. If none is specified, the default event hub will be selected.",
  ).nullish(),
  "metrics": z.array(DiagnosticsMetricSettings).describe(
    "The list of metric settings.",
  ).nullish(),
  "logs": z.array(DiagnosticsLogSettings).describe("The list of logs settings.")
    .nullish(),
  "workspaceId": z.string().describe(
    "The full ARM resource ID of the Log Analytics workspace to which you would like to send Diagnostic Logs. Example: /subscriptions/4b9e8510-67ab-4e9a-95a9-e2f1e570ea9c/resourceGroups/insights-integration/providers/Microsoft.OperationalInsights/workspaces/viruela2",
  ).nullish(),
  "marketplacePartnerId": z.string().describe(
    "The full ARM resource ID of the Marketplace resource to which you would like to send Diagnostic Logs.",
  ).nullish(),
  "logAnalyticsDestinationType": z.string().describe(
    "A string indicating whether the export to Log Analytics should use the default destination type, i.e. AzureDiagnostics, or use a destination type constructed as follows: <normalized service identity>_<normalized category name>. Possible values are: Dedicated and null (null is default.)",
  ).nullish(),
});

const DiagnosticSettingsResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the diagnostic setting.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DiagnosticSettings.describe(
    "Properties of a Diagnostic Settings Resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DiagnosticSettingsCreate.nullish(),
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
  "resourceUri": z.string().describe(
    "Resource ID this diagnostic-setting applies to (path parameter resourceUri).",
  ).optional(),
  "name": z.string().describe(
    "Name of the diagnostic-setting (path parameter name).",
  ).optional(),
  "properties": DiagnosticSettingsInput.describe(
    "Properties of a Diagnostic Settings Resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Insights/diagnosticSettings. Registered at `@swamp/azure/insights/diagnostic-setting`. */
export const model = {
  type: "@swamp/azure/insights/diagnostic-setting",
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
        "Microsoft.Insights/diagnosticSettings as last read from Azure",
      schema: DiagnosticSettingsResource,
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
      description: "A diagnostic-setting found by list, named from its ARM ID",
      schema: DiagnosticSettingsResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the diagnostic-setting, or converge it to the definition (PUT is idempotent).",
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
        "Gets the active diagnostic settings for the specified resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the diagnostic-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes existing diagnostic settings for the specified resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List diagnostic-setting resources; each is stored as an item named from its ARM ID. Operations: list.",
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
