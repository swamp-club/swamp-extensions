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

// Auto-generated extension model for @swamp/azure/databoxedge/data-box-edge-device-role-monitoring-config
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/roles/monitoringConfig.
 *
 * The metric setting details for the role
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/roles/{roleName}/monitoringConfig/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/roles/{roleName}/monitoringConfig/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/roles/{roleName}/monitoringConfig/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/roles/{roleName}/monitoringConfig",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataBoxEdge",
    "resourceType": "dataBoxEdgeDevices/roles/monitoringConfig",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/roles/{roleName}/monitoringConfig/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deviceName": "deviceName",
      "roleName": "roleName",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MetricDimensionInput = z.object({
  "sourceType": z.string().describe("The dimension type."),
  "sourceName": z.string().describe("The dimension value."),
});

const MetricCounterInput = z.object({
  "name": z.string().describe("The counter name."),
  "instance": z.string().describe(
    "The instance from which counter should be collected.",
  ).nullish(),
  "dimensionFilter": z.array(MetricDimensionInput).describe(
    "The dimension filter.",
  ).nullish(),
  "additionalDimensions": z.array(MetricDimensionInput).describe(
    "The additional dimensions to be added to metric.",
  ).nullish(),
});

const MetricCounterSetInput = z.object({
  "counters": z.array(MetricCounterInput).describe(
    "The counters that should be collected in this set.",
  ),
});

const MetricConfigurationInput = z.object({
  "resourceId": z.string().describe(
    "The Resource ID on which the metrics should be pushed.",
  ),
  "mdmAccount": z.string().describe(
    "The MDM account to which the counters should be pushed.",
  ).nullish(),
  "metricNameSpace": z.string().describe(
    "The MDM namespace to which the counters should be pushed. This is required if MDMAccount is specified",
  ).nullish(),
  "counterSets": z.array(MetricCounterSetInput).describe(
    "Host name for the IoT hub associated to the device.",
  ),
});

const MonitoringMetricConfigurationPropertiesInput = z.object({
  "metricConfigurations": z.array(MetricConfigurationInput).describe(
    "The metrics configuration details",
  ),
});

const MetricDimensionCreate: z.ZodType = z.object({
  "sourceType": z.string().nullish(),
  "sourceName": z.string().nullish(),
});

const MetricCounterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "instance": z.string().nullish(),
  "dimensionFilter": z.array(MetricDimensionCreate).nullish(),
  "additionalDimensions": z.array(MetricDimensionCreate).nullish(),
});

const MetricCounterSetCreate: z.ZodType = z.object({
  "counters": z.array(MetricCounterCreate).nullish(),
});

const MetricConfigurationCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "mdmAccount": z.string().nullish(),
  "metricNameSpace": z.string().nullish(),
  "counterSets": z.array(MetricCounterSetCreate).nullish(),
});

const MonitoringMetricConfigurationPropertiesCreate: z.ZodType = z.object({
  "metricConfigurations": z.array(MetricConfigurationCreate).nullish(),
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

const MetricDimension = z.looseObject({
  "sourceType": z.string().describe("The dimension type.").nullish(),
  "sourceName": z.string().describe("The dimension value.").nullish(),
});

const MetricCounter = z.looseObject({
  "name": z.string().describe("The counter name.").nullish(),
  "instance": z.string().describe(
    "The instance from which counter should be collected.",
  ).nullish(),
  "dimensionFilter": z.array(MetricDimension).describe("The dimension filter.")
    .nullish(),
  "additionalDimensions": z.array(MetricDimension).describe(
    "The additional dimensions to be added to metric.",
  ).nullish(),
});

const MetricCounterSet = z.looseObject({
  "counters": z.array(MetricCounter).describe(
    "The counters that should be collected in this set.",
  ).nullish(),
});

const MetricConfiguration = z.looseObject({
  "resourceId": z.string().describe(
    "The Resource ID on which the metrics should be pushed.",
  ).nullish(),
  "mdmAccount": z.string().describe(
    "The MDM account to which the counters should be pushed.",
  ).nullish(),
  "metricNameSpace": z.string().describe(
    "The MDM namespace to which the counters should be pushed. This is required if MDMAccount is specified",
  ).nullish(),
  "counterSets": z.array(MetricCounterSet).describe(
    "Host name for the IoT hub associated to the device.",
  ).nullish(),
});

const MonitoringMetricConfigurationProperties = z.looseObject({
  "metricConfigurations": z.array(MetricConfiguration).describe(
    "The metrics configuration details",
  ).nullish(),
});

const MonitoringMetricConfiguration = z.looseObject({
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
  "properties": MonitoringMetricConfigurationProperties.describe(
    "The metric setting properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MonitoringMetricConfigurationPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "deviceName": z.string().describe("Path parameter deviceName.").optional(),
  "roleName": z.string().describe("Path parameter roleName.").optional(),
  "properties": MonitoringMetricConfigurationPropertiesInput.describe(
    "The metric setting properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/roles/monitoringConfig. Registered at `@swamp/azure/databoxedge/data-box-edge-device-role-monitoring-config`. */
export const model = {
  type: "@swamp/azure/databoxedge/data-box-edge-device-role-monitoring-config",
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
        "Microsoft.DataBoxEdge/dataBoxEdgeDevices/roles/monitoringConfig as last read from Azure",
      schema: MonitoringMetricConfiguration,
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
        "A data-box-edge-device-role-monitoring-config found by list, named from its ARM ID",
      schema: MonitoringMetricConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the data-box-edge-device-role-monitoring-config, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a  metric configuration of a role.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-box-edge-device-role-monitoring-config is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "deletes a new metric configuration for a role.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-box-edge-device-role-monitoring-config resources; each is stored as an item named from its ARM ID. Operations: list.",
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
