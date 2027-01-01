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

// Auto-generated extension model for @swamp/azure/workloads/monitor-alert-template
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Workloads/monitors/alertTemplates.
 *
 * Concrete proxy resource types can be created by aliasing this type using a specific property type.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/alertTemplates/{alertTemplateName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/alertTemplates",
    "lro": false,
    "query": [
      {
        "arg": "providerType",
        "wire": "providerType",
      },
    ],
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
    "resourceType": "monitors/alertTemplates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/alertTemplates/{alertTemplateName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "monitorName",
      "alertTemplateName": "name",
    },
    "knownApiVersions": [
      "2024-02-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const AlertTemplateMetricMeasurement: z.ZodType = z.looseObject({
  "thresholdOperator": z.string().describe(
    "Operator used for threshold comparison.",
  ).nullish(),
  "threshold": z.number().int().describe(
    "The Threshold Value Associated with the Alert Template for Metric Measurement.",
  ).nullish(),
  "metricTriggerType": z.string().describe(
    "Metric Trigger Type Associated with the Alert Template for Metric Measurement.",
  ).nullish(),
  "metricColumn": z.string().describe(
    "Metric Column Associated with the Alert Template for Metric Measurement.",
  ).nullish(),
  "frequencyInMinutes": z.number().int().describe(
    "Frequency (mins) value Associated with the Alert Template for Metric Measurement.",
  ).nullish(),
  "timeWindowInMinutes": z.number().int().describe(
    "Time Window (mins) Value Associated with the Alert Template for Metric Measurement.",
  ).nullish(),
});

const AlertTemplateQueryInputParameter: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of the Query Input Parameter").nullish(),
  "type": z.string().describe("Type of the Query Input Parameter").nullish(),
  "description": z.string().describe("Description of the Query Input Parameter")
    .nullish(),
  "defaultValue": z.string().describe(
    "Default Value of the Query Input Parameter",
  ).nullish(),
  "laQuery": z.string().describe(
    "Log Analytics query associated with the parameter.",
  ).nullish(),
  "selectionMode": z.string().describe("Selection mode for the parameter.")
    .nullish(),
  "displayName": z.string().describe(
    "Display Name of the Query Input Parameter.",
  ).nullish(),
});

const AlertTemplateProperties: z.ZodType = z.looseObject({
  "errors": ErrorDetail.describe(
    "Defines the SAP monitor Alert Template errors.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "State of provisioning of the Alert Template.",
  ).nullish(),
  "templateDisplayName": z.string().describe(
    "Display name of the alert template.",
  ).nullish(),
  "providerType": z.string().describe(
    "The provider type for alert template. For example, the value can be SapHana.",
  ).nullish(),
  "description": z.string().describe("Description of the template.").nullish(),
  "severity": z.number().int().describe(
    "Severity of the alert. Should be an integer between [0-4]. Value of 0 is most severe and value of 4 is least severe.",
  ).nullish(),
  "query": z.string().describe("Query associated with the alert template.")
    .nullish(),
  "thresholdOperator": z.string().describe(
    "Operator used for threshold comparison.",
  ).nullish(),
  "defaultThreshold": z.number().int().describe("Default threshold value.")
    .nullish(),
  "lowerBound": z.number().int().describe(
    "Minimum possible Default Threshold Value Associated with the Alert Template.",
  ).nullish(),
  "upperBound": z.number().int().describe(
    "Maximum possible Default Threshold Value Associated with the Alert Template.",
  ).nullish(),
  "defaultThresholdInputOption": z.string().describe(
    "Input option for the default threshold.",
  ).nullish(),
  "alertUnit": z.string().describe("Unit of the alert.").nullish(),
  "metricMeasurement": AlertTemplateMetricMeasurement.describe(
    "Describes the properties for metric measurement in alerts template.",
  ).nullish(),
  "queryInputParameters": z.array(AlertTemplateQueryInputParameter).describe(
    "Describes the Query Input Parameter properties in alerts template.",
  ).nullish(),
});

const AlertTemplate: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("SAP monitor alert template resource name.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AlertTemplateProperties.describe("Alert Template properties")
    .nullish(),
});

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
    "Name of the monitor-alert-template (path parameter alertTemplateName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Workloads/monitors/alertTemplates. Registered at `@swamp/azure/workloads/monitor-alert-template`. */
export const model = {
  type: "@swamp/azure/workloads/monitor-alert-template",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, monitorName, name",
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
        "Microsoft.Workloads/monitors/alertTemplates as last read from Azure",
      schema: AlertTemplate,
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
        "A monitor-alert-template found by list, named from its ARM ID",
      schema: AlertTemplate,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets properties of an alert template for the specified subscription, resource group, SAP monitor name, and resource name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the monitor-alert-template is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List monitor-alert-template resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "providerType": z.string().describe(
          "The provider type for filtering alert templates.",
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
