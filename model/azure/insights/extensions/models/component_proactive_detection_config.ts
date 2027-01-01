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

// Auto-generated extension model for @swamp/azure/insights/component-proactive-detection-config
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/components/ProactiveDetectionConfigs.
 *
 * Get the ProactiveDetection configuration for this configuration id.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-05-01-preview",
      "2015-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "components/ProactiveDetectionConfigs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "ConfigurationId": "name",
    },
    "knownApiVersions": [
      "2018-05-01-preview",
      "2015-05-01",
    ],
    "fieldVersions": [
      [
        "location",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties.enabled",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties.sendEmailsToSubscriptionOwners",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties.customEmails",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties.ruleDefinitions",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties.ruleDefinitions.Name",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties.ruleDefinitions.DisplayName",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties.ruleDefinitions.Description",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties.ruleDefinitions.HelpUrl",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties.ruleDefinitions.IsHidden",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties.ruleDefinitions.IsEnabledByDefault",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties.ruleDefinitions.IsInPreview",
        "2018-05-01-preview",
        null,
      ],
      [
        "properties.ruleDefinitions.SupportsEmailNotifications",
        "2018-05-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ApplicationInsightsComponentProactiveDetectionConfigurationPropertiesInput =
  z.object({
    "enabled": z.boolean().describe(
      "A flag that indicates whether this rule is enabled by the user",
    ).nullish(),
    "sendEmailsToSubscriptionOwners": z.boolean().describe(
      "A flag that indicated whether notifications on this rule should be sent to subscription owners",
    ).nullish(),
    "customEmails": z.array(z.string()).describe(
      "Custom email addresses for this rule notifications",
    ).nullish(),
    "ruleDefinitions": z.object({
      "Name": z.string().describe("The rule name").nullish(),
      "DisplayName": z.string().describe(
        "The rule name as it is displayed in UI",
      ).nullish(),
      "Description": z.string().describe("The rule description").nullish(),
      "HelpUrl": z.string().describe(
        "URL which displays additional info about the proactive detection rule",
      ).nullish(),
      "IsHidden": z.boolean().describe(
        "A flag indicating whether the rule is hidden (from the UI)",
      ).nullish(),
      "IsEnabledByDefault": z.boolean().describe(
        "A flag indicating whether the rule is enabled by default",
      ).nullish(),
      "IsInPreview": z.boolean().describe(
        "A flag indicating whether the rule is in preview",
      ).nullish(),
      "SupportsEmailNotifications": z.boolean().describe(
        "A flag indicating whether email notifications are supported for detections for this rule",
      ).nullish(),
    }).describe(
      "Static definitions of the ProactiveDetection configuration rule (same values for all components).",
    ).nullish(),
  });

const ApplicationInsightsComponentProactiveDetectionConfigurationPropertiesCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "sendEmailsToSubscriptionOwners": z.boolean().nullish(),
    "customEmails": z.array(z.string()).nullish(),
    "ruleDefinitions": z.object({
      "Name": z.string().nullish(),
      "DisplayName": z.string().nullish(),
      "Description": z.string().nullish(),
      "HelpUrl": z.string().nullish(),
      "IsHidden": z.boolean().nullish(),
      "IsEnabledByDefault": z.boolean().nullish(),
      "IsInPreview": z.boolean().nullish(),
      "SupportsEmailNotifications": z.boolean().nullish(),
    }).nullish(),
  });

const ApplicationInsightsComponentProactiveDetectionConfigurationProperties = z
  .looseObject({
    "name": z.string().describe("The rule name").nullish(),
    "enabled": z.boolean().describe(
      "A flag that indicates whether this rule is enabled by the user",
    ).nullish(),
    "sendEmailsToSubscriptionOwners": z.boolean().describe(
      "A flag that indicated whether notifications on this rule should be sent to subscription owners",
    ).nullish(),
    "customEmails": z.array(z.string()).describe(
      "Custom email addresses for this rule notifications",
    ).nullish(),
    "lastUpdatedTime": z.string().describe(
      "The last time this rule was updated",
    ).nullish(),
    "ruleDefinitions": z.looseObject({
      "Name": z.string().describe("The rule name").nullish(),
      "DisplayName": z.string().describe(
        "The rule name as it is displayed in UI",
      ).nullish(),
      "Description": z.string().describe("The rule description").nullish(),
      "HelpUrl": z.string().describe(
        "URL which displays additional info about the proactive detection rule",
      ).nullish(),
      "IsHidden": z.boolean().describe(
        "A flag indicating whether the rule is hidden (from the UI)",
      ).nullish(),
      "IsEnabledByDefault": z.boolean().describe(
        "A flag indicating whether the rule is enabled by default",
      ).nullish(),
      "IsInPreview": z.boolean().describe(
        "A flag indicating whether the rule is in preview",
      ).nullish(),
      "SupportsEmailNotifications": z.boolean().describe(
        "A flag indicating whether email notifications are supported for detections for this rule",
      ).nullish(),
    }).describe(
      "Static definitions of the ProactiveDetection configuration rule (same values for all components).",
    ).nullish(),
  });

const ApplicationInsightsComponentProactiveDetectionConfiguration = z
  .looseObject({
    "id": z.string().describe("Azure resource Id").nullish(),
    "name": z.string().describe("Azure resource name").nullish(),
    "type": z.string().describe("Azure resource type").nullish(),
    "location": z.string().describe("Resource location").nullish(),
    "properties":
      ApplicationInsightsComponentProactiveDetectionConfigurationProperties
        .describe("Properties that define a ProactiveDetection configuration.")
        .nullish(),
  });

const CreateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "properties":
    ApplicationInsightsComponentProactiveDetectionConfigurationPropertiesCreate
      .nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the component-proactive-detection-config (path parameter ConfigurationId).",
  ).optional(),
  "location": z.string().describe("Resource location").nullish(),
  "properties":
    ApplicationInsightsComponentProactiveDetectionConfigurationPropertiesInput
      .describe("Properties that define a ProactiveDetection configuration.")
      .nullish(),
});

/** Swamp extension model for Microsoft.Insights/components/ProactiveDetectionConfigs. Registered at `@swamp/azure/insights/component-proactive-detection-config`. */
export const model = {
  type: "@swamp/azure/insights/component-proactive-detection-config",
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
        "Microsoft.Insights/components/ProactiveDetectionConfigs as last read from Azure",
      schema: ApplicationInsightsComponentProactiveDetectionConfiguration,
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
        "Create the component-proactive-detection-config, or converge it to the definition (PUT is idempotent).",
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
        "Get the ProactiveDetection configuration for this configuration id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the component-proactive-detection-config is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
