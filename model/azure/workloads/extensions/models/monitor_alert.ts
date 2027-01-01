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

// Auto-generated extension model for @swamp/azure/workloads/monitor-alert
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Workloads/monitors/alerts.
 *
 * A alert associated with SAP monitor.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/alerts/{alertName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/alerts/{alertName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/alerts/{alertName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/alerts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Workloads",
    "resourceType": "monitors/alerts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/alerts/{alertName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "monitorName",
      "alertName": "name",
    },
    "knownApiVersions": [
      "2024-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.templateName",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.providerType",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.providerNames",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.status",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.severity",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.actionGroups",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.threshold",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.thresholdOperator",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.windowSize",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.evaluationFrequency",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.failingPeriodsToAlert",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.failingPeriodsOperator",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.muteActionsDuration",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.autoMitigate",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.dimension",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.alertQueryParameters",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.alertQueryParameters[].name",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.alertRuleProperties.alertQueryParameters[].value",
        "2023-12-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AlertQueryParameterInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the alert query parameter.")
    .nullish(),
  "value": z.string().describe("The value of the alert query parameter.")
    .nullish(),
});

const AlertRulePropertiesInput: z.ZodType = z.object({
  "status": z.string().describe(
    "Indicates whether the alert is in an enabled state. Known values: Enabled, Disabled.",
  ).nullish(),
  "severity": z.number().int().describe(
    "Severity of the alert. Should be an integer between [0-4]. Value of 0 is severest.",
  ).nullish(),
  "actionGroups": z.array(z.string()).describe(
    "Action Group resource Ids to invoke when the alert fires",
  ).nullish(),
  "threshold": z.number().int().describe("The threshold of the alert.")
    .nullish(),
  "thresholdOperator": z.string().describe(
    "The threshold operator of the alert. Known values: LessThan, GreaterThan, Equal, GreaterThanOrEqual, LessThanOrEqual.",
  ).nullish(),
  "windowSize": z.number().int().describe(
    "The period of time on which the Alert query will be executed.",
  ).nullish(),
  "evaluationFrequency": z.number().int().describe(
    "How often the scheduled query rule is evaluated.",
  ).nullish(),
  "failingPeriodsToAlert": z.number().int().describe(
    "The number of failing periods to trigger an alert.",
  ).nullish(),
  "failingPeriodsOperator": z.string().describe(
    "The operator for failing periods. Known values: LessThan, GreaterThan, Equal, GreaterThanOrEqual, LessThanOrEqual.",
  ).nullish(),
  "muteActionsDuration": z.number().int().describe(
    "Mute actions for the chosen period of time after the alert is fired.",
  ).nullish(),
  "autoMitigate": z.string().describe(
    "The value that indicates whether the alert should be automatically resolved or not. The default is Disable. Known values: Enable, Disable.",
  ).nullish(),
  "dimension": z.string().describe(
    "Evaluation of metric on a particular column.",
  ).nullish(),
  "alertQueryParameters": z.array(AlertQueryParameterInput).describe(
    "The alert query parameters.",
  ).nullish(),
});

const AlertPropertiesInput: z.ZodType = z.object({
  "templateName": z.string().describe(
    "Name of the alert template from which it was created.",
  ).nullish(),
  "providerType": z.string().describe(
    "The provider type for alert. For example, the value can be SapHana.",
  ).nullish(),
  "providerNames": z.array(z.string()).describe(
    "Name of provider instances associated with the alert.",
  ).nullish(),
  "alertRuleProperties": AlertRulePropertiesInput.describe(
    "Describes the properties of an alert.",
  ).nullish(),
});

const AlertQueryParameterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AlertRulePropertiesCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "severity": z.number().int().nullish(),
  "actionGroups": z.array(z.string()).nullish(),
  "threshold": z.number().int().nullish(),
  "thresholdOperator": z.string().nullish(),
  "windowSize": z.number().int().nullish(),
  "evaluationFrequency": z.number().int().nullish(),
  "failingPeriodsToAlert": z.number().int().nullish(),
  "failingPeriodsOperator": z.string().nullish(),
  "muteActionsDuration": z.number().int().nullish(),
  "autoMitigate": z.string().nullish(),
  "dimension": z.string().nullish(),
  "alertQueryParameters": z.array(AlertQueryParameterCreate).nullish(),
});

const AlertPropertiesCreate: z.ZodType = z.object({
  "templateName": z.string().nullish(),
  "providerType": z.string().nullish(),
  "providerNames": z.array(z.string()).nullish(),
  "alertRuleProperties": AlertRulePropertiesCreate.nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const AlertQueryParameter: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the alert query parameter.")
    .nullish(),
  "value": z.string().describe("The value of the alert query parameter.")
    .nullish(),
});

const AlertRuleProperties: z.ZodType = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the alert is in an enabled state.",
  ).nullish(),
  "severity": z.number().int().describe(
    "Severity of the alert. Should be an integer between [0-4]. Value of 0 is severest.",
  ).nullish(),
  "actionGroups": z.array(z.string()).describe(
    "Action Group resource Ids to invoke when the alert fires",
  ).nullish(),
  "threshold": z.number().int().describe("The threshold of the alert.")
    .nullish(),
  "thresholdOperator": z.string().describe(
    "The threshold operator of the alert.",
  ).nullish(),
  "windowSize": z.number().int().describe(
    "The period of time on which the Alert query will be executed.",
  ).nullish(),
  "evaluationFrequency": z.number().int().describe(
    "How often the scheduled query rule is evaluated.",
  ).nullish(),
  "failingPeriodsToAlert": z.number().int().describe(
    "The number of failing periods to trigger an alert.",
  ).nullish(),
  "failingPeriodsOperator": z.string().describe(
    "The operator for failing periods.",
  ).nullish(),
  "muteActionsDuration": z.number().int().describe(
    "Mute actions for the chosen period of time after the alert is fired.",
  ).nullish(),
  "autoMitigate": z.string().describe(
    "The value that indicates whether the alert should be automatically resolved or not. The default is Disable.",
  ).nullish(),
  "dimension": z.string().describe(
    "Evaluation of metric on a particular column.",
  ).nullish(),
  "alertQueryParameters": z.array(AlertQueryParameter).describe(
    "The alert query parameters.",
  ).nullish(),
});

const AlertProperties: z.ZodType = z.looseObject({
  "errors": ErrorDetail.describe("Defines the alert instance errors.")
    .nullish(),
  "alertRuleResourceId": z.string().describe(
    "ID of the alert rule resource created.",
  ).nullish(),
  "templateName": z.string().describe(
    "Name of the alert template from which it was created.",
  ).nullish(),
  "providerType": z.string().describe(
    "The provider type for alert. For example, the value can be SapHana.",
  ).nullish(),
  "providerNames": z.array(z.string()).describe(
    "Name of provider instances associated with the alert.",
  ).nullish(),
  "alertRuleProperties": AlertRuleProperties.describe(
    "Describes the properties of an alert.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "State of provisioning of the alert instance",
  ).nullish(),
});

const Alert: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the SAP monitor alert resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AlertProperties.describe("Alert Instance properties").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AlertPropertiesCreate.nullish(),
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
    "Name of the monitor-alert (path parameter alertName).",
  ).optional(),
  "properties": AlertPropertiesInput.describe("Alert Instance properties")
    .nullish(),
});

/** Swamp extension model for Microsoft.Workloads/monitors/alerts. Registered at `@swamp/azure/workloads/monitor-alert`. */
export const model = {
  type: "@swamp/azure/workloads/monitor-alert",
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
        "Microsoft.Workloads/monitors/alerts as last read from Azure",
      schema: Alert,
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
      description: "A monitor-alert found by list, named from its ARM ID",
      schema: Alert,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the monitor-alert, or converge it to the definition (PUT is idempotent).",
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
        "Gets properties of an alert for the specified subscription, resource group, SAP monitor name, and resource name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the monitor-alert is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an alert for the specified subscription, resource group, SAP monitor name, and resource name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List monitor-alert resources; each is stored as an item named from its ARM ID. Operations: list.",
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
