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

// Auto-generated extension model for @swamp/azure/insights/guest-diagnostic-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for microsoft.insights/guestDiagnosticSettings.
 *
 * Gets guest diagnostics settings.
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/microsoft.insights/guestDiagnosticSettings/{diagnosticSettingsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/microsoft.insights/guestDiagnosticSettings/{diagnosticSettingsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/microsoft.insights/guestDiagnosticSettings/{diagnosticSettingsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/microsoft.insights/guestDiagnosticSettings/{diagnosticSettingsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/guestDiagnosticSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/microsoft.insights/guestDiagnosticSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "microsoft.insights",
    "resourceType": "guestDiagnosticSettings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/microsoft.insights/guestDiagnosticSettings/{diagnosticSettingsName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "diagnosticSettingsName": "name",
    },
    "knownApiVersions": [
      "2018-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EtwEventConfigurationInput = z.object({
  "name": z.string(),
  "id": z.number().int(),
  "filter": z.string().nullish(),
});

const EtwProviderConfigurationInput = z.object({
  "id": z.string(),
  "events": z.array(EtwEventConfigurationInput),
});

const PerformanceCounterConfigurationInput = z.object({
  "name": z.string(),
  "samplingPeriod": z.string(),
  "instance": z.string().nullish(),
});

const EventLogConfigurationInput = z.object({
  "logName": z.string(),
  "filter": z.string().nullish(),
});

const DataSourceConfigurationInput = z.object({
  "providers": z.array(EtwProviderConfigurationInput).describe(
    "ETW providers configuration",
  ).nullish(),
  "perfCounters": z.array(PerformanceCounterConfigurationInput).describe(
    "Performance counter configuration",
  ).nullish(),
  "eventLogs": z.array(EventLogConfigurationInput).describe(
    "Windows event logs configuration.",
  ).nullish(),
});

const SinkConfigurationInput = z.object({
  "kind": z.string().describe(
    "Known values: EventHub, ApplicationInsights, LogAnalytics.",
  ),
});

const DataSourceInput = z.object({
  "kind": z.string().describe(
    "Datasource kind Known values: PerformanceCounter, ETWProviders, WindowsEventLogs.",
  ),
  "configuration": DataSourceConfigurationInput,
  "sinks": z.array(SinkConfigurationInput),
});

const GuestDiagnosticSettingsInput = z.object({
  "osType": z.string().describe(
    "Operating system type for the configuration Known values: Windows, Linux.",
  ).nullish(),
  "dataSources": z.array(DataSourceInput).describe(
    "the array of data source object which are configured to collect and send data",
  ).nullish(),
  "proxySetting": z.string().nullish(),
});

const EtwEventConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "id": z.number().int().nullish(),
  "filter": z.string().nullish(),
});

const EtwProviderConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "events": z.array(EtwEventConfigurationCreate).nullish(),
});

const PerformanceCounterConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "samplingPeriod": z.string().nullish(),
  "instance": z.string().nullish(),
});

const EventLogConfigurationCreate: z.ZodType = z.object({
  "logName": z.string().nullish(),
  "filter": z.string().nullish(),
});

const DataSourceConfigurationCreate: z.ZodType = z.object({
  "providers": z.array(EtwProviderConfigurationCreate).nullish(),
  "perfCounters": z.array(PerformanceCounterConfigurationCreate).nullish(),
  "eventLogs": z.array(EventLogConfigurationCreate).nullish(),
});

const SinkConfigurationCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
});

const DataSourceCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "configuration": DataSourceConfigurationCreate.nullish(),
  "sinks": z.array(SinkConfigurationCreate).nullish(),
});

const GuestDiagnosticSettingsCreate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "dataSources": z.array(DataSourceCreate).nullish(),
  "proxySetting": z.string().nullish(),
});

const EtwEventConfigurationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "id": z.number().int().nullish(),
  "filter": z.string().nullish(),
});

const EtwProviderConfigurationUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "events": z.array(EtwEventConfigurationUpdate).nullish(),
});

const PerformanceCounterConfigurationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "samplingPeriod": z.string().nullish(),
  "instance": z.string().nullish(),
});

const EventLogConfigurationUpdate: z.ZodType = z.object({
  "logName": z.string().nullish(),
  "filter": z.string().nullish(),
});

const DataSourceConfigurationUpdate: z.ZodType = z.object({
  "providers": z.array(EtwProviderConfigurationUpdate).nullish(),
  "perfCounters": z.array(PerformanceCounterConfigurationUpdate).nullish(),
  "eventLogs": z.array(EventLogConfigurationUpdate).nullish(),
});

const SinkConfigurationUpdate: z.ZodType = z.object({
  "kind": z.string().nullish(),
});

const DataSourceUpdate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "configuration": DataSourceConfigurationUpdate.nullish(),
  "sinks": z.array(SinkConfigurationUpdate).nullish(),
});

const GuestDiagnosticSettingsUpdate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "dataSources": z.array(DataSourceUpdate).nullish(),
  "proxySetting": z.string().nullish(),
});

const EtwEventConfiguration = z.looseObject({
  "name": z.string().nullish(),
  "id": z.number().int().nullish(),
  "filter": z.string().nullish(),
});

const EtwProviderConfiguration = z.looseObject({
  "id": z.string().nullish(),
  "events": z.array(EtwEventConfiguration).nullish(),
});

const PerformanceCounterConfiguration = z.looseObject({
  "name": z.string().nullish(),
  "samplingPeriod": z.string().nullish(),
  "instance": z.string().nullish(),
});

const EventLogConfiguration = z.looseObject({
  "logName": z.string().nullish(),
  "filter": z.string().nullish(),
});

const DataSourceConfiguration = z.looseObject({
  "providers": z.array(EtwProviderConfiguration).describe(
    "ETW providers configuration",
  ).nullish(),
  "perfCounters": z.array(PerformanceCounterConfiguration).describe(
    "Performance counter configuration",
  ).nullish(),
  "eventLogs": z.array(EventLogConfiguration).describe(
    "Windows event logs configuration.",
  ).nullish(),
});

const SinkConfiguration = z.looseObject({
  "kind": z.string().nullish(),
});

const DataSource = z.looseObject({
  "kind": z.string().describe("Datasource kind").nullish(),
  "configuration": DataSourceConfiguration.nullish(),
  "sinks": z.array(SinkConfiguration).nullish(),
});

const GuestDiagnosticSettings = z.looseObject({
  "osType": z.string().describe("Operating system type for the configuration")
    .nullish(),
  "dataSources": z.array(DataSource).describe(
    "the array of data source object which are configured to collect and send data",
  ).nullish(),
  "proxySetting": z.string().nullish(),
});

const GuestDiagnosticSettingsResource = z.looseObject({
  "id": z.string().describe("Azure resource Id").nullish(),
  "name": z.string().describe("Azure resource name").nullish(),
  "type": z.string().describe("Azure resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": GuestDiagnosticSettings.describe(
    "The diagnostic settings to be applied to azure resources.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": GuestDiagnosticSettingsCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": GuestDiagnosticSettingsUpdate.nullish(),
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
    "Name of the guest-diagnostic-setting (path parameter diagnosticSettingsName).",
  ).optional(),
  "location": z.string().describe(
    "Resource location Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": GuestDiagnosticSettingsInput.describe(
    "The diagnostic settings to be applied to azure resources.",
  ).nullish(),
});

/** Swamp extension model for microsoft.insights/guestDiagnosticSettings. Registered at `@swamp/azure/insights/guest-diagnostic-setting`. */
export const model = {
  type: "@swamp/azure/insights/guest-diagnostic-setting",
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
        "microsoft.insights/guestDiagnosticSettings as last read from Azure",
      schema: GuestDiagnosticSettingsResource,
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
        "A guest-diagnostic-setting found by list, named from its ARM ID",
      schema: GuestDiagnosticSettingsResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the guest-diagnostic-setting, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets guest diagnostics settings.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the guest-diagnostic-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates guest diagnostics settings.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete guest diagnostics settings.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List guest-diagnostic-setting resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
