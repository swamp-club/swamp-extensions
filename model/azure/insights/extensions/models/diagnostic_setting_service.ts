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

// Auto-generated extension model for @swamp/azure/insights/diagnostic-setting-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for microsoft.insights/diagnosticSettings.
 *
 * Description of a service diagnostic setting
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
      "/{resourceUri}/providers/microsoft.insights/diagnosticSettings/service",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-09-01",
      "2015-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/microsoft.insights/diagnosticSettings/service",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-09-01",
      "2015-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{resourceUri}/providers/microsoft.insights/diagnosticSettings/service",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "microsoft.insights",
    "resourceType": "diagnosticSettings",
    "instancePath":
      "/{resourceUri}/providers/microsoft.insights/diagnosticSettings/service",
    "pathParams": {
      "resourceUri": "resourceUri",
    },
    "knownApiVersions": [
      "2016-09-01",
      "2015-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-11",
        null,
      ],
      [
        "properties.eventHubAuthorizationRuleId",
        "2016-09-01",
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

const MetricSettingsInput = z.object({
  "timeGrain": z.string().describe(
    "the timegrain of the metric in ISO8601 format.",
  ),
  "enabled": z.boolean().describe(
    "a value indicating whether this timegrain is enabled.",
  ),
  "retentionPolicy": RetentionPolicyInput.describe(
    "the retention policy for this timegrain.",
  ).nullish(),
});

const LogSettingsInput = z.object({
  "category": z.string().describe(
    "Name of a Diagnostic Log category for a resource type this setting is applied to. To obtain the list of Diagnostic Log categories for a resource, first perform a GET diagnostic settings operation.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "a value indicating whether this log is enabled.",
  ),
  "retentionPolicy": RetentionPolicyInput.describe(
    "the retention policy for this log.",
  ).nullish(),
});

const ServiceDiagnosticSettingsInput = z.object({
  "storageAccountId": z.string().describe(
    "The resource ID of the storage account to which you would like to send Diagnostic Logs.",
  ).nullish(),
  "serviceBusRuleId": z.string().describe(
    "The service bus rule ID of the service bus namespace in which you would like to have Event Hubs created for streaming Diagnostic Logs. The rule ID is of the format: '{service bus resource ID}/authorizationrules/{key name}'.",
  ).nullish(),
  "eventHubAuthorizationRuleId": z.string().describe(
    "The resource Id for the event hub namespace authorization rule.",
  ).nullish(),
  "metrics": z.array(MetricSettingsInput).describe(
    "the list of metric settings.",
  ).nullish(),
  "logs": z.array(LogSettingsInput).describe("the list of logs settings.")
    .nullish(),
  "workspaceId": z.string().describe(
    "The workspace ID (resource ID of a Log Analytics workspace) for a Log Analytics workspace to which you would like to send Diagnostic Logs. Example: /subscriptions/4b9e8510-67ab-4e9a-95a9-e2f1e570ea9c/resourceGroups/insights-integration/providers/Microsoft.OperationalInsights/workspaces/viruela2",
  ).nullish(),
});

const RetentionPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "days": z.number().int().nullish(),
});

const MetricSettingsCreate: z.ZodType = z.object({
  "timeGrain": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "retentionPolicy": RetentionPolicyCreate.nullish(),
});

const LogSettingsCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "retentionPolicy": RetentionPolicyCreate.nullish(),
});

const ServiceDiagnosticSettingsCreate: z.ZodType = z.object({
  "storageAccountId": z.string().nullish(),
  "serviceBusRuleId": z.string().nullish(),
  "eventHubAuthorizationRuleId": z.string().nullish(),
  "metrics": z.array(MetricSettingsCreate).nullish(),
  "logs": z.array(LogSettingsCreate).nullish(),
  "workspaceId": z.string().nullish(),
});

const RetentionPolicyUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "days": z.number().int().nullish(),
});

const MetricSettingsUpdate: z.ZodType = z.object({
  "timeGrain": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "retentionPolicy": RetentionPolicyUpdate.nullish(),
});

const LogSettingsUpdate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "retentionPolicy": RetentionPolicyUpdate.nullish(),
});

const ServiceDiagnosticSettingsUpdate: z.ZodType = z.object({
  "storageAccountId": z.string().nullish(),
  "serviceBusRuleId": z.string().nullish(),
  "eventHubAuthorizationRuleId": z.string().nullish(),
  "metrics": z.array(MetricSettingsUpdate).nullish(),
  "logs": z.array(LogSettingsUpdate).nullish(),
  "workspaceId": z.string().nullish(),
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

const MetricSettings = z.looseObject({
  "timeGrain": z.string().describe(
    "the timegrain of the metric in ISO8601 format.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "a value indicating whether this timegrain is enabled.",
  ).nullish(),
  "retentionPolicy": RetentionPolicy.describe(
    "the retention policy for this timegrain.",
  ).nullish(),
});

const LogSettings = z.looseObject({
  "category": z.string().describe(
    "Name of a Diagnostic Log category for a resource type this setting is applied to. To obtain the list of Diagnostic Log categories for a resource, first perform a GET diagnostic settings operation.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "a value indicating whether this log is enabled.",
  ).nullish(),
  "retentionPolicy": RetentionPolicy.describe(
    "the retention policy for this log.",
  ).nullish(),
});

const ServiceDiagnosticSettings = z.looseObject({
  "storageAccountId": z.string().describe(
    "The resource ID of the storage account to which you would like to send Diagnostic Logs.",
  ).nullish(),
  "serviceBusRuleId": z.string().describe(
    "The service bus rule ID of the service bus namespace in which you would like to have Event Hubs created for streaming Diagnostic Logs. The rule ID is of the format: '{service bus resource ID}/authorizationrules/{key name}'.",
  ).nullish(),
  "eventHubAuthorizationRuleId": z.string().describe(
    "The resource Id for the event hub namespace authorization rule.",
  ).nullish(),
  "metrics": z.array(MetricSettings).describe("the list of metric settings.")
    .nullish(),
  "logs": z.array(LogSettings).describe("the list of logs settings.").nullish(),
  "workspaceId": z.string().describe(
    "The workspace ID (resource ID of a Log Analytics workspace) for a Log Analytics workspace to which you would like to send Diagnostic Logs. Example: /subscriptions/4b9e8510-67ab-4e9a-95a9-e2f1e570ea9c/resourceGroups/insights-integration/providers/Microsoft.OperationalInsights/workspaces/viruela2",
  ).nullish(),
});

const ServiceDiagnosticSettingsResource = z.looseObject({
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
  "properties": ServiceDiagnosticSettings.describe(
    "The service diagnostics settings of the resource.",
  ).nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ServiceDiagnosticSettingsCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ServiceDiagnosticSettingsUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "resourceUri": z.string().describe(
    "Resource ID this diagnostic-setting-service applies to (path parameter resourceUri).",
  ).optional(),
  "properties": ServiceDiagnosticSettingsInput.describe(
    "The service diagnostics settings of the resource.",
  ).nullish(),
  "location": z.string().describe(
    "Resource location Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
});

/** Swamp extension model for microsoft.insights/diagnosticSettings. Registered at `@swamp/azure/insights/diagnostic-setting-service`. */
export const model = {
  type: "@swamp/azure/insights/diagnostic-setting-service",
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
        "microsoft.insights/diagnosticSettings as last read from Azure",
      schema: ServiceDiagnosticSettingsResource,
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
        "Create the diagnostic-setting-service, or converge it to the definition (PUT is idempotent).",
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
        "Gets the active diagnostic settings for the specified resource. **WARNING**: This method will be deprecated in future releases.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the diagnostic-setting-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing ServiceDiagnosticSettingsResource. To update other fields use the CreateOrUpdate method. **WARNING**: This method will be deprecated in future releases.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
  },
};
