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

// Auto-generated extension model for @swamp/azure/alertsmanagement/smart-detector-alert-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for microsoft.alertsManagement/smartDetectorAlertRules.
 *
 * Get a specific Smart Detector alert rule.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.alertsManagement/smartDetectorAlertRules/{alertRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-04-01",
      "2019-06-01",
      "2019-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.alertsManagement/smartDetectorAlertRules/{alertRuleName}",
    "lro": false,
    "query": [
      {
        "arg": "expandDetector",
        "wire": "expandDetector",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-04-01",
      "2019-06-01",
      "2019-03-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.alertsManagement/smartDetectorAlertRules/{alertRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-04-01",
      "2019-06-01",
      "2019-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.alertsManagement/smartDetectorAlertRules/{alertRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-04-01",
      "2019-06-01",
      "2019-03-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.alertsManagement/smartDetectorAlertRules",
    "lro": false,
    "query": [
      {
        "arg": "expandDetector",
        "wire": "expandDetector",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-04-01",
      "2019-06-01",
      "2019-03-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/microsoft.alertsManagement/smartDetectorAlertRules",
    "lro": false,
    "query": [
      {
        "arg": "expandDetector",
        "wire": "expandDetector",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-04-01",
      "2019-06-01",
      "2019-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "microsoft.alertsManagement",
    "resourceType": "smartDetectorAlertRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.alertsManagement/smartDetectorAlertRules/{alertRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "alertRuleName": "name",
    },
    "knownApiVersions": [
      "2021-04-01",
      "2019-06-01",
      "2019-03-01",
    ],
    "fieldVersions": [
      [
        "location",
        "2019-06-01",
        null,
      ],
      [
        "tags",
        "2019-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DetectorInput = z.object({
  "id": z.string().describe("The detector id."),
  "parameters": z.record(z.string(), z.unknown().nullable()).describe(
    "The detector's parameters.'",
  ).nullish(),
});

const ActionGroupsInformationInput = z.object({
  "customEmailSubject": z.string().describe(
    "An optional custom email subject to use in email notifications.",
  ).nullish(),
  "customWebhookPayload": z.string().describe(
    "An optional custom web-hook payload to use in web-hook notifications.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe("The Action Group resource IDs."),
});

const ThrottlingInformationInput = z.object({
  "duration": z.string().describe(
    "The required duration (in ISO8601 format) to wait before notifying on the alert rule again. The time granularity must be in minutes and minimum value is 0 minutes",
  ).nullish(),
});

const DetectorCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const ActionGroupsInformationCreate: z.ZodType = z.object({
  "customEmailSubject": z.string().nullish(),
  "customWebhookPayload": z.string().nullish(),
  "groupIds": z.array(z.string()).nullish(),
});

const ThrottlingInformationCreate: z.ZodType = z.object({
  "duration": z.string().nullish(),
});

const AlertRulePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "severity": z.string().nullish(),
  "frequency": z.string().nullish(),
  "detector": DetectorCreate.nullish(),
  "scope": z.array(z.string()).nullish(),
  "actionGroups": ActionGroupsInformationCreate.nullish(),
  "throttling": ThrottlingInformationCreate.nullish(),
});

const ActionGroupsInformationUpdate: z.ZodType = z.object({
  "customEmailSubject": z.string().nullish(),
  "customWebhookPayload": z.string().nullish(),
  "groupIds": z.array(z.string()).nullish(),
});

const ThrottlingInformationUpdate: z.ZodType = z.object({
  "duration": z.string().nullish(),
});

const AlertRulePatchPropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "state": z.string().nullish(),
  "severity": z.string().nullish(),
  "frequency": z.string().nullish(),
  "actionGroups": ActionGroupsInformationUpdate.nullish(),
  "throttling": ThrottlingInformationUpdate.nullish(),
});

const DetectorParameterDefinition = z.looseObject({
  "name": z.string().describe("The detector parameter name.").nullish(),
  "displayName": z.string().describe("The detector parameter display name.")
    .nullish(),
  "description": z.string().describe("The detector parameter description.")
    .nullish(),
  "type": z.string().describe("The detector parameter type.").nullish(),
  "isMandatory": z.boolean().describe(
    "A value indicating whether this detector parameter is mandatory.",
  ).nullish(),
});

const Detector = z.looseObject({
  "id": z.string().describe("The detector id.").nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).describe(
    "The detector's parameters.'",
  ).nullish(),
  "name": z.string().describe("The Smart Detector name.").nullish(),
  "description": z.string().describe("The Smart Detector description.")
    .nullish(),
  "supportedResourceTypes": z.array(z.string()).describe(
    "The Smart Detector supported resource types.",
  ).nullish(),
  "imagePaths": z.array(z.string()).describe(
    "The Smart Detector image path. By default this is not populated, unless it's specified in expandDetector",
  ).nullish(),
  "parameterDefinitions": z.array(DetectorParameterDefinition).describe(
    "The Smart Detector parameters definitions.'",
  ).nullish(),
  "supportedCadences": z.array(z.number().int()).describe(
    "The Smart Detector supported cadences.",
  ).nullish(),
});

const ActionGroupsInformation = z.looseObject({
  "customEmailSubject": z.string().describe(
    "An optional custom email subject to use in email notifications.",
  ).nullish(),
  "customWebhookPayload": z.string().describe(
    "An optional custom web-hook payload to use in web-hook notifications.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe("The Action Group resource IDs.")
    .nullish(),
});

const ThrottlingInformation = z.looseObject({
  "duration": z.string().describe(
    "The required duration (in ISO8601 format) to wait before notifying on the alert rule again. The time granularity must be in minutes and minimum value is 0 minutes",
  ).nullish(),
});

const AlertRuleProperties = z.looseObject({
  "description": z.string().describe("The alert rule description.").nullish(),
  "state": z.string().describe("The alert rule state.").nullish(),
  "severity": z.string().describe("The alert rule severity.").nullish(),
  "frequency": z.string().describe(
    "The alert rule frequency in ISO8601 format. The time granularity must be in minutes and minimum value is 1 minute, depending on the detector.",
  ).nullish(),
  "detector": Detector.describe("The alert rule's detector.").nullish(),
  "scope": z.array(z.string()).describe("The alert rule resources scope.")
    .nullish(),
  "actionGroups": ActionGroupsInformation.describe("The alert rule actions.")
    .nullish(),
  "throttling": ThrottlingInformation.describe(
    "The alert rule throttling information.",
  ).nullish(),
});

const AlertRule = z.looseObject({
  "id": z.string().describe("The resource ID.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": AlertRuleProperties.describe(
    "The properties of the alert rule.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AlertRulePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AlertRulePatchPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the smart-detector-alert-rule (path parameter alertRuleName).",
  ).optional(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": z.object({
    "description": z.string().describe("The alert rule description.").nullish(),
    "state": z.string().describe(
      "The alert rule state. Known values: Enabled, Disabled.",
    ).nullish(),
    "severity": z.string().describe(
      "The alert rule severity. Known values: Sev0, Sev1, Sev2, Sev3, Sev4.",
    ).nullish(),
    "frequency": z.string().describe(
      "The alert rule frequency in ISO8601 format. The time granularity must be in minutes and minimum value is 1 minute, depending on the detector.",
    ).nullish(),
    "detector": DetectorInput.describe("The alert rule's detector.").nullish(),
    "scope": z.array(z.string()).describe("The alert rule resources scope.")
      .nullish(),
    "actionGroups": ActionGroupsInformationInput.describe(
      "The alert rule actions.",
    ).nullish(),
    "throttling": ThrottlingInformationInput.describe(
      "The alert rule throttling information.",
    ).nullish(),
  }).describe("The properties of the alert rule.").nullish(),
});

/** Swamp extension model for microsoft.alertsManagement/smartDetectorAlertRules. Registered at `@swamp/azure/alertsmanagement/smart-detector-alert-rule`. */
export const model = {
  type: "@swamp/azure/alertsmanagement/smart-detector-alert-rule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, location, tags, properties",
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
        "microsoft.alertsManagement/smartDetectorAlertRules as last read from Azure",
      schema: AlertRule,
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
        "A smart-detector-alert-rule found by list, named from its ARM ID",
      schema: AlertRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the smart-detector-alert-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a specific Smart Detector alert rule.",
      arguments: z.object({
        "expandDetector": z.boolean().describe(
          "Indicates if Smart Detector should be expanded.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the smart-detector-alert-rule is gone.",
      arguments: z.object({
        "expandDetector": z.boolean().describe(
          "Indicates if Smart Detector should be expanded.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch a specific Smart Detector alert rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an existing Smart Detector alert rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List smart-detector-alert-rule resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "expandDetector": z.boolean().describe(
          "Indicates if Smart Detector should be expanded.",
        ).optional(),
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
