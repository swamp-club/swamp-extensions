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

// Auto-generated extension model for @swamp/azure/workloads/monitor-sap-landscape-monitor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Workloads/monitors/sapLandscapeMonitor.
 *
 * configuration associated with SAP Landscape Monitor Dashboard.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/sapLandscapeMonitor/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/sapLandscapeMonitor/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/sapLandscapeMonitor/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/sapLandscapeMonitor/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
    ],
  },
  "list:listByMonitor": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/sapLandscapeMonitor",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Workloads",
    "resourceType": "monitors/sapLandscapeMonitor",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/sapLandscapeMonitor/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "monitorName",
    },
    "knownApiVersions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties",
        "2023-04-01",
        null,
      ],
      [
        "properties.grouping",
        "2023-04-01",
        null,
      ],
      [
        "properties.grouping.landscape",
        "2023-04-01",
        null,
      ],
      [
        "properties.grouping.landscape[].name",
        "2023-04-01",
        null,
      ],
      [
        "properties.grouping.landscape[].topSid",
        "2023-04-01",
        null,
      ],
      [
        "properties.grouping.sapApplication",
        "2023-04-01",
        null,
      ],
      [
        "properties.grouping.sapApplication[].name",
        "2023-04-01",
        null,
      ],
      [
        "properties.grouping.sapApplication[].topSid",
        "2023-04-01",
        null,
      ],
      [
        "properties.topMetricsThresholds",
        "2023-04-01",
        null,
      ],
      [
        "properties.topMetricsThresholds[].name",
        "2023-04-01",
        null,
      ],
      [
        "properties.topMetricsThresholds[].green",
        "2023-04-01",
        null,
      ],
      [
        "properties.topMetricsThresholds[].yellow",
        "2023-04-01",
        null,
      ],
      [
        "properties.topMetricsThresholds[].red",
        "2023-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SapLandscapeMonitorSidMappingInput = z.object({
  "name": z.string().describe("Gets or sets the name of the grouping.")
    .nullish(),
  "topSid": z.array(z.string()).describe("Gets or sets the list of SID's.")
    .nullish(),
});

const SapLandscapeMonitorPropertiesGroupingInput = z.object({
  "landscape": z.array(SapLandscapeMonitorSidMappingInput).describe(
    "Gets or sets the list of landscape to SID mappings.",
  ).nullish(),
  "sapApplication": z.array(SapLandscapeMonitorSidMappingInput).describe(
    "Gets or sets the list of Sap Applications to SID mappings.",
  ).nullish(),
});

const SapLandscapeMonitorMetricThresholdsInput = z.object({
  "name": z.string().describe("Gets or sets the name of the threshold.")
    .nullish(),
  "green": z.number().describe("Gets or sets the threshold value for Green.")
    .nullish(),
  "yellow": z.number().describe("Gets or sets the threshold value for Yellow.")
    .nullish(),
  "red": z.number().describe("Gets or sets the threshold value for Red.")
    .nullish(),
});

const SapLandscapeMonitorPropertiesInput = z.object({
  "grouping": SapLandscapeMonitorPropertiesGroupingInput.describe(
    "Gets or sets the SID groupings by landscape and Environment.",
  ).nullish(),
  "topMetricsThresholds": z.array(SapLandscapeMonitorMetricThresholdsInput)
    .describe(
      "Gets or sets the list Top Metric Thresholds for SAP Landscape Monitor Dashboard",
    ).nullish(),
});

const SapLandscapeMonitorSidMappingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "topSid": z.array(z.string()).nullish(),
});

const SapLandscapeMonitorPropertiesGroupingCreate: z.ZodType = z.object({
  "landscape": z.array(SapLandscapeMonitorSidMappingCreate).nullish(),
  "sapApplication": z.array(SapLandscapeMonitorSidMappingCreate).nullish(),
});

const SapLandscapeMonitorMetricThresholdsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "green": z.number().nullish(),
  "yellow": z.number().nullish(),
  "red": z.number().nullish(),
});

const SapLandscapeMonitorPropertiesCreate: z.ZodType = z.object({
  "grouping": SapLandscapeMonitorPropertiesGroupingCreate.nullish(),
  "topMetricsThresholds": z.array(SapLandscapeMonitorMetricThresholdsCreate)
    .nullish(),
});

const SapLandscapeMonitorSidMappingUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "topSid": z.array(z.string()).nullish(),
});

const SapLandscapeMonitorPropertiesGroupingUpdate: z.ZodType = z.object({
  "landscape": z.array(SapLandscapeMonitorSidMappingUpdate).nullish(),
  "sapApplication": z.array(SapLandscapeMonitorSidMappingUpdate).nullish(),
});

const SapLandscapeMonitorMetricThresholdsUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "green": z.number().nullish(),
  "yellow": z.number().nullish(),
  "red": z.number().nullish(),
});

const SapLandscapeMonitorPropertiesUpdate: z.ZodType = z.object({
  "grouping": SapLandscapeMonitorPropertiesGroupingUpdate.nullish(),
  "topMetricsThresholds": z.array(SapLandscapeMonitorMetricThresholdsUpdate)
    .nullish(),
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

const SapLandscapeMonitorSidMapping = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the grouping.")
    .nullish(),
  "topSid": z.array(z.string()).describe("Gets or sets the list of SID's.")
    .nullish(),
});

const SapLandscapeMonitorPropertiesGrouping = z.looseObject({
  "landscape": z.array(SapLandscapeMonitorSidMapping).describe(
    "Gets or sets the list of landscape to SID mappings.",
  ).nullish(),
  "sapApplication": z.array(SapLandscapeMonitorSidMapping).describe(
    "Gets or sets the list of Sap Applications to SID mappings.",
  ).nullish(),
});

const SapLandscapeMonitorMetricThresholds = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the threshold.")
    .nullish(),
  "green": z.number().describe("Gets or sets the threshold value for Green.")
    .nullish(),
  "yellow": z.number().describe("Gets or sets the threshold value for Yellow.")
    .nullish(),
  "red": z.number().describe("Gets or sets the threshold value for Red.")
    .nullish(),
});

const SapLandscapeMonitorProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "State of provisioning of the SAP monitor.",
  ).nullish(),
  "grouping": SapLandscapeMonitorPropertiesGrouping.describe(
    "Gets or sets the SID groupings by landscape and Environment.",
  ).nullish(),
  "topMetricsThresholds": z.array(SapLandscapeMonitorMetricThresholds).describe(
    "Gets or sets the list Top Metric Thresholds for SAP Landscape Monitor Dashboard",
  ).nullish(),
});

const SapLandscapeMonitorResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SapLandscapeMonitorProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SapLandscapeMonitorPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SapLandscapeMonitorPropertiesUpdate.nullish(),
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
  "monitorName": z.string().describe("Path parameter monitorName.").optional(),
  "properties": SapLandscapeMonitorPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Workloads/monitors/sapLandscapeMonitor. Registered at `@swamp/azure/workloads/monitor-sap-landscape-monitor`. */
export const model = {
  type: "@swamp/azure/workloads/monitor-sap-landscape-monitor",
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
        "Microsoft.Workloads/monitors/sapLandscapeMonitor as last read from Azure",
      schema: SapLandscapeMonitorResource,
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
        "A monitor-sap-landscape-monitor found by list, named from its ARM ID",
      schema: SapLandscapeMonitorResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the monitor-sap-landscape-monitor, or converge it to the definition (PUT is idempotent).",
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
        "Gets configuration values for Single Pane Of Glass for SAP monitor for the specified subscription, resource group, and resource name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the monitor-sap-landscape-monitor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patches the SAP Landscape Monitor Dashboard for the specified subscription, resource group, and SAP monitor name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a SAP Landscape Monitor Dashboard with the specified subscription, resource group, and SAP monitor name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List monitor-sap-landscape-monitor resources; each is stored as an item named from its ARM ID. Operations: listByMonitor.",
      arguments: z.object({
        listOperation: z.enum(["listByMonitor"]).default("listByMonitor")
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
