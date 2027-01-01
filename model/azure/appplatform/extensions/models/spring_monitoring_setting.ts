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

// Auto-generated extension model for @swamp/azure/appplatform/spring-monitoring-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/monitoringSettings.
 *
 * Get the Monitoring Setting and its properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/monitoringSettings/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/monitoringSettings/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/monitoringSettings/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppPlatform",
    "resourceType": "Spring/monitoringSettings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/monitoringSettings/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
    },
    "knownApiVersions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
    "fieldVersions": [
      [
        "properties.appInsightsSamplingRate",
        "2022-04-01",
        null,
      ],
      [
        "properties.appInsightsAgentVersions",
        "2022-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ErrorSchemaInput = z.object({
  "code": z.string().describe("The code of error.").nullish(),
  "message": z.string().describe("The message of error.").nullish(),
});

const ApplicationInsightsAgentVersionsInput = z.object({});

const MonitoringSettingPropertiesInput = z.object({
  "error": ErrorSchemaInput.describe(
    "Error when apply Monitoring Setting changes.",
  ).nullish(),
  "traceEnabled": z.boolean().describe(
    "Indicates whether enable the trace functionality, which will be deprecated since api version 2020-11-01-preview. Please leverage appInsightsInstrumentationKey to indicate if monitoringSettings enabled or not",
  ).nullish(),
  "appInsightsInstrumentationKey": z.string().describe(
    "Target application insight instrumentation key, null or whitespace include empty will disable monitoringSettings",
  ).nullish(),
  "appInsightsSamplingRate": z.number().describe(
    "Indicates the sampling rate of application insight agent, should be in range [0.0, 100.0]",
  ).nullish(),
  "appInsightsAgentVersions": ApplicationInsightsAgentVersionsInput.describe(
    "Indicates the versions of application insight agent",
  ).nullish(),
});

const ErrorSchemaCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
});

const ApplicationInsightsAgentVersionsCreate: z.ZodType = z.object({});

const MonitoringSettingPropertiesCreate: z.ZodType = z.object({
  "error": ErrorSchemaCreate.nullish(),
  "traceEnabled": z.boolean().nullish(),
  "appInsightsInstrumentationKey": z.string().nullish(),
  "appInsightsSamplingRate": z.number().nullish(),
  "appInsightsAgentVersions": ApplicationInsightsAgentVersionsCreate.nullish(),
});

const ErrorSchemaUpdate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
});

const ApplicationInsightsAgentVersionsUpdate: z.ZodType = z.object({});

const MonitoringSettingPropertiesUpdate: z.ZodType = z.object({
  "error": ErrorSchemaUpdate.nullish(),
  "traceEnabled": z.boolean().nullish(),
  "appInsightsInstrumentationKey": z.string().nullish(),
  "appInsightsSamplingRate": z.number().nullish(),
  "appInsightsAgentVersions": ApplicationInsightsAgentVersionsUpdate.nullish(),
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
    "The timestamp of resource modification (UTC).",
  ).nullish(),
});

const ErrorSchema = z.looseObject({
  "code": z.string().describe("The code of error.").nullish(),
  "message": z.string().describe("The message of error.").nullish(),
});

const ApplicationInsightsAgentVersions = z.looseObject({
  "java": z.string().describe(
    "Indicates the version of application insight java agent",
  ).nullish(),
});

const MonitoringSettingProperties = z.looseObject({
  "provisioningState": z.string().describe("State of the Monitoring Setting.")
    .nullish(),
  "error": ErrorSchema.describe("Error when apply Monitoring Setting changes.")
    .nullish(),
  "traceEnabled": z.boolean().describe(
    "Indicates whether enable the trace functionality, which will be deprecated since api version 2020-11-01-preview. Please leverage appInsightsInstrumentationKey to indicate if monitoringSettings enabled or not",
  ).nullish(),
  "appInsightsInstrumentationKey": z.string().describe(
    "Target application insight instrumentation key, null or whitespace include empty will disable monitoringSettings",
  ).nullish(),
  "appInsightsSamplingRate": z.number().describe(
    "Indicates the sampling rate of application insight agent, should be in range [0.0, 100.0]",
  ).nullish(),
  "appInsightsAgentVersions": ApplicationInsightsAgentVersions.describe(
    "Indicates the versions of application insight agent",
  ).nullish(),
});

const MonitoringSettingResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": MonitoringSettingProperties.describe(
    "Properties of the Monitoring Setting resource",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MonitoringSettingPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": MonitoringSettingPropertiesUpdate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "properties": MonitoringSettingPropertiesInput.describe(
    "Properties of the Monitoring Setting resource",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/monitoringSettings. Registered at `@swamp/azure/appplatform/spring-monitoring-setting`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-monitoring-setting",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
      description:
        "Added: subscriptionId, resourceGroupName, serviceName, properties",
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
        "Microsoft.AppPlatform/Spring/monitoringSettings as last read from Azure",
      schema: MonitoringSettingResource,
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
        "Create the spring-monitoring-setting, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the Monitoring Setting and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-monitoring-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the Monitoring Setting.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
  },
};
