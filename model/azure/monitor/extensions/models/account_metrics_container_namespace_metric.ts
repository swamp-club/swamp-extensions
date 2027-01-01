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

// Auto-generated extension model for @swamp/azure/monitor/account-metrics-container-namespace-metric
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Monitor/accounts/metricsContainers/namespaces/metrics.
 *
 * A metric configuration in an Azure Monitor Workspace metric namespace.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/metricsContainers/{metricsContainerName}/namespaces/{encodedMetricNamespace}/metrics/{encodedMetricName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/metricsContainers/{metricsContainerName}/namespaces/{encodedMetricNamespace}/metrics/{encodedMetricName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/metricsContainers/{metricsContainerName}/namespaces/{encodedMetricNamespace}/metrics/{encodedMetricName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-03-preview",
    ],
  },
  "list:listByMetricNamespace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/metricsContainers/{metricsContainerName}/namespaces/{encodedMetricNamespace}/metrics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Monitor",
    "resourceType": "accounts/metricsContainers/namespaces/metrics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/metricsContainers/{metricsContainerName}/namespaces/{encodedMetricNamespace}/metrics/{encodedMetricName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "azureMonitorWorkspaceName": "azureMonitorWorkspaceName",
      "metricsContainerName": "metricsContainerName",
      "encodedMetricNamespace": "encodedMetricNamespace",
      "encodedMetricName": "name",
    },
    "knownApiVersions": [
      "2026-09-03-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MetricAggregationFunctionsInput = z.object({
  "enableMinMax": z.boolean().describe(
    "Whether minimum and maximum aggregations are enabled.",
  ),
  "enablePercentiles": z.boolean().describe(
    "Whether percentile aggregations are enabled.",
  ),
});

const MetricAggregationConfigurationInput = z.object({
  "storeAggregatedData": z.boolean().describe(
    "Whether aggregated metric data is stored.",
  ).nullish(),
  "dimensions": z.array(z.string()).describe(
    "Dimensions included in this aggregation.",
  ).nullish(),
  "aggregationFunctions": MetricAggregationFunctionsInput.describe(
    "Aggregation functions enabled for this aggregation.",
  ).nullish(),
});

const MetricConfigurationPropertiesInput = z.object({
  "namespace": z.string().describe(
    "The actual metric namespace before route encoding.",
  ).nullish(),
  "metricName": z.string().describe(
    "The actual ingested metric name before route encoding.",
  ).nullish(),
  "metricType": z.string().describe(
    "The metric type. Known values: Raw, Aggregated.",
  ).nullish(),
  "storeRawData": z.boolean().describe("Whether raw metric data is stored.")
    .nullish(),
  "aggregationConfigurations": z.array(MetricAggregationConfigurationInput)
    .describe("Aggregation configurations for an aggregated metric.").nullish(),
  "sourceMetricResourceId": z.string().describe(
    "The resource ID of the source metric for an aggregated metric.",
  ).nullish(),
});

const MetricAggregationFunctionsCreate: z.ZodType = z.object({
  "enableMinMax": z.boolean().nullish(),
  "enablePercentiles": z.boolean().nullish(),
});

const MetricAggregationConfigurationCreate: z.ZodType = z.object({
  "storeAggregatedData": z.boolean().nullish(),
  "dimensions": z.array(z.string()).nullish(),
  "aggregationFunctions": MetricAggregationFunctionsCreate.nullish(),
});

const MetricConfigurationPropertiesCreate: z.ZodType = z.object({
  "namespace": z.string().nullish(),
  "metricName": z.string().nullish(),
  "metricType": z.string().nullish(),
  "storeRawData": z.boolean().nullish(),
  "aggregationConfigurations": z.array(MetricAggregationConfigurationCreate)
    .nullish(),
  "sourceMetricResourceId": z.string().nullish(),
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

const MetricAggregationFunctions = z.looseObject({
  "enableMinMax": z.boolean().describe(
    "Whether minimum and maximum aggregations are enabled.",
  ).nullish(),
  "enablePercentiles": z.boolean().describe(
    "Whether percentile aggregations are enabled.",
  ).nullish(),
});

const MetricAggregationConfiguration = z.looseObject({
  "storeAggregatedData": z.boolean().describe(
    "Whether aggregated metric data is stored.",
  ).nullish(),
  "dimensions": z.array(z.string()).describe(
    "Dimensions included in this aggregation.",
  ).nullish(),
  "aggregationFunctions": MetricAggregationFunctions.describe(
    "Aggregation functions enabled for this aggregation.",
  ).nullish(),
});

const MetricConfigurationProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the metric configuration.",
  ).nullish(),
  "namespace": z.string().describe(
    "The actual metric namespace before route encoding.",
  ).nullish(),
  "metricName": z.string().describe(
    "The actual ingested metric name before route encoding.",
  ).nullish(),
  "metricType": z.string().describe("The metric type.").nullish(),
  "dimensions": z.array(z.string()).describe(
    "Dimensions emitted by the metric.",
  ).nullish(),
  "storeRawData": z.boolean().describe("Whether raw metric data is stored.")
    .nullish(),
  "aggregationConfigurations": z.array(MetricAggregationConfiguration).describe(
    "Aggregation configurations for an aggregated metric.",
  ).nullish(),
  "sourceMetricResourceId": z.string().describe(
    "The resource ID of the source metric for an aggregated metric.",
  ).nullish(),
});

const MetricConfigurationResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Tilde encoding is used for the metric name in the URL path. It is similar to percent encoding but uses `~` instead of `%`. For example, `/` is encoded as `~2F`. The original metric name is provided in `properties.metricName`.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MetricConfigurationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MetricConfigurationPropertiesCreate.nullish(),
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
  "azureMonitorWorkspaceName": z.string().describe(
    "Path parameter azureMonitorWorkspaceName.",
  ).optional(),
  "metricsContainerName": z.string().describe(
    "Path parameter metricsContainerName.",
  ).optional(),
  "encodedMetricNamespace": z.string().describe(
    "Path parameter encodedMetricNamespace.",
  ).optional(),
  "name": z.string().describe(
    "Name of the account-metrics-container-namespace-metric (path parameter encodedMetricName).",
  ).optional(),
  "properties": MetricConfigurationPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Monitor/accounts/metricsContainers/namespaces/metrics. Registered at `@swamp/azure/monitor/account-metrics-container-namespace-metric`. */
export const model = {
  type: "@swamp/azure/monitor/account-metrics-container-namespace-metric",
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
        "Microsoft.Monitor/accounts/metricsContainers/namespaces/metrics as last read from Azure",
      schema: MetricConfigurationResource,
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
        "A account-metrics-container-namespace-metric found by list, named from its ARM ID",
      schema: MetricConfigurationResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-metrics-container-namespace-metric, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a metric configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-metrics-container-namespace-metric is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a metric configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-metrics-container-namespace-metric resources; each is stored as an item named from its ARM ID. Operations: listByMetricNamespace.",
      arguments: z.object({
        listOperation: z.enum(["listByMetricNamespace"]).default(
          "listByMetricNamespace",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "An OData filter for source metric resource IDs.",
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
