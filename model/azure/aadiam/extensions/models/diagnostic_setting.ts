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

// Auto-generated extension model for @swamp/azure/aadiam/diagnostic-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for microsoft.aadiam/diagnosticSettings.
 *
 * Gets the active diagnostic setting for AadIam.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path": "/providers/microsoft.aadiam/diagnosticSettings/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-01-preview",
      "2017-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/providers/microsoft.aadiam/diagnosticSettings/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-01-preview",
      "2017-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/providers/microsoft.aadiam/diagnosticSettings/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-04-01-preview",
      "2017-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "microsoft.aadiam",
    "resourceType": "diagnosticSettings",
    "instancePath": "/providers/microsoft.aadiam/diagnosticSettings/{name}",
    "pathParams": {
      "name": "name",
    },
    "knownApiVersions": [
      "2017-04-01-preview",
      "2017-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RetentionPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "A value indicating whether the retention policy is enabled.",
  ),
  "days": z.number().int().describe(
    "The number of days for the retention in days. A value of 0 will retain the events indefinitely.",
  ),
});

const LogSettingsInput = z.object({
  "category": z.string().describe(
    "Name of a Diagnostic Log category for a resource type this setting is applied to. To obtain the list of Diagnostic Log categories for a resource, first perform a GET diagnostic settings operation. Known values: AuditLogs, SignInLogs.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "A value indicating whether this log is enabled.",
  ),
  "retentionPolicy": RetentionPolicyInput.describe(
    "The retention policy for this log.",
  ).nullish(),
});

const DiagnosticSettingsInput = z.object({
  "storageAccountId": z.string().describe(
    "The resource ID of the storage account to which you would like to send Diagnostic Logs.",
  ).nullish(),
  "serviceBusRuleId": z.string().describe(
    "The service bus rule Id of the diagnostic setting. This is here to maintain backwards compatibility.",
  ).nullish(),
  "workspaceId": z.string().describe(
    "The workspace ID (resource ID of a Log Analytics workspace) for a Log Analytics workspace to which you would like to send Diagnostic Logs. Example: /subscriptions/4b9e8510-67ab-4e9a-95a9-e2f1e570ea9c/resourceGroups/insights-integration/providers/Microsoft.OperationalInsights/workspaces/viruela2",
  ).nullish(),
  "eventHubAuthorizationRuleId": z.string().describe(
    "The resource Id for the event hub authorization rule.",
  ).nullish(),
  "eventHubName": z.string().describe(
    "The name of the event hub. If none is specified, the default event hub will be selected.",
  ).nullish(),
  "logs": z.array(LogSettingsInput).describe("The list of logs settings.")
    .nullish(),
});

const RetentionPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "days": z.number().int().nullish(),
});

const LogSettingsCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "retentionPolicy": RetentionPolicyCreate.nullish(),
});

const DiagnosticSettingsCreate: z.ZodType = z.object({
  "storageAccountId": z.string().nullish(),
  "serviceBusRuleId": z.string().nullish(),
  "workspaceId": z.string().nullish(),
  "eventHubAuthorizationRuleId": z.string().nullish(),
  "eventHubName": z.string().nullish(),
  "logs": z.array(LogSettingsCreate).nullish(),
});

const RetentionPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "A value indicating whether the retention policy is enabled.",
  ).nullish(),
  "days": z.number().int().describe(
    "The number of days for the retention in days. A value of 0 will retain the events indefinitely.",
  ).nullish(),
});

const LogSettings = z.looseObject({
  "category": z.string().describe(
    "Name of a Diagnostic Log category for a resource type this setting is applied to. To obtain the list of Diagnostic Log categories for a resource, first perform a GET diagnostic settings operation.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "A value indicating whether this log is enabled.",
  ).nullish(),
  "retentionPolicy": RetentionPolicy.describe(
    "The retention policy for this log.",
  ).nullish(),
});

const DiagnosticSettings = z.looseObject({
  "storageAccountId": z.string().describe(
    "The resource ID of the storage account to which you would like to send Diagnostic Logs.",
  ).nullish(),
  "serviceBusRuleId": z.string().describe(
    "The service bus rule Id of the diagnostic setting. This is here to maintain backwards compatibility.",
  ).nullish(),
  "workspaceId": z.string().describe(
    "The workspace ID (resource ID of a Log Analytics workspace) for a Log Analytics workspace to which you would like to send Diagnostic Logs. Example: /subscriptions/4b9e8510-67ab-4e9a-95a9-e2f1e570ea9c/resourceGroups/insights-integration/providers/Microsoft.OperationalInsights/workspaces/viruela2",
  ).nullish(),
  "eventHubAuthorizationRuleId": z.string().describe(
    "The resource Id for the event hub authorization rule.",
  ).nullish(),
  "eventHubName": z.string().describe(
    "The name of the event hub. If none is specified, the default event hub will be selected.",
  ).nullish(),
  "logs": z.array(LogSettings).describe("The list of logs settings.").nullish(),
});

const DiagnosticSettingsResource = z.looseObject({
  "id": z.string().describe("Azure resource Id").nullish(),
  "name": z.string().describe("Azure resource name").nullish(),
  "type": z.string().describe("Azure resource type").nullish(),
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
  "name": z.string().describe(
    "Name of the diagnostic-setting (path parameter name).",
  ).optional(),
  "properties": DiagnosticSettingsInput.describe(
    "Properties of a Diagnostic Settings Resource.",
  ).nullish(),
});

/** Swamp extension model for microsoft.aadiam/diagnosticSettings. Registered at `@swamp/azure/aadiam/diagnostic-setting`. */
export const model = {
  type: "@swamp/azure/aadiam/diagnostic-setting",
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
        "microsoft.aadiam/diagnosticSettings as last read from Azure",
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
      description: "Gets the active diagnostic setting for AadIam.",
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
      description: "Deletes existing diagnostic setting for AadIam.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
