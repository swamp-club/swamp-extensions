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

// Auto-generated extension model for @swamp/azure/hdinsight/cluster-extension-azure-monitor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HDInsight/clusters/extensions.
 *
 * Gets the status of Azure Monitor on the HDInsight cluster.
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
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HDInsight",
    "resourceType": "clusters/extensions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
    },
    "knownApiVersions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
    "fieldVersions": [
      [
        "workspaceId",
        "2021-06-01",
        null,
      ],
      [
        "primaryKey",
        "2021-06-01",
        null,
      ],
      [
        "selectedConfigurations",
        "2021-06-01",
        null,
      ],
      [
        "selectedConfigurations.configurationVersion",
        "2021-06-01",
        null,
      ],
      [
        "selectedConfigurations.globalConfigurations",
        "2021-06-01",
        null,
      ],
      [
        "selectedConfigurations.tableList",
        "2021-06-01",
        null,
      ],
      [
        "selectedConfigurations.tableList[].name",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AzureMonitorTableConfigurationInput = z.object({
  "name": z.string().describe("The name.").nullish(),
});

const AzureMonitorSelectedConfigurationsInput = z.object({
  "configurationVersion": z.string().describe("The configuration version.")
    .nullish(),
  "globalConfigurations": z.record(z.string(), z.string().nullable()).describe(
    "The global configurations of selected configurations.",
  ).nullish(),
  "tableList": z.array(AzureMonitorTableConfigurationInput).describe(
    "The table list.",
  ).nullish(),
});

const AzureMonitorTableConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const AzureMonitorSelectedConfigurationsCreate: z.ZodType = z.object({
  "configurationVersion": z.string().nullish(),
  "globalConfigurations": z.record(z.string(), z.string().nullable()).nullish(),
  "tableList": z.array(AzureMonitorTableConfigurationCreate).nullish(),
});

const AzureMonitorTableConfiguration = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
});

const AzureMonitorSelectedConfigurations = z.looseObject({
  "configurationVersion": z.string().describe("The configuration version.")
    .nullish(),
  "globalConfigurations": z.record(z.string(), z.string().nullable()).describe(
    "The global configurations of selected configurations.",
  ).nullish(),
  "tableList": z.array(AzureMonitorTableConfiguration).describe(
    "The table list.",
  ).nullish(),
});

const AzureMonitorResponse = z.looseObject({
  "clusterMonitoringEnabled": z.boolean().describe(
    "The status of the monitor on the HDInsight cluster.",
  ).nullish(),
  "workspaceId": z.string().describe(
    "The workspace ID of the monitor on the HDInsight cluster.",
  ).nullish(),
  "selectedConfigurations": AzureMonitorSelectedConfigurations.describe(
    "The selected configurations.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "workspaceId": z.string().nullish(),
  "primaryKey": z.string().nullish(),
  "selectedConfigurations": AzureMonitorSelectedConfigurationsCreate.nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "workspaceId": z.string().describe("The Log Analytics workspace ID.")
    .nullish(),
  "primaryKey": z.string().meta({ sensitive: true }).describe(
    "The Log Analytics workspace key.",
  ).nullish(),
  "selectedConfigurations": AzureMonitorSelectedConfigurationsInput.describe(
    "The selected configurations.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HDInsight/clusters/extensions. Registered at `@swamp/azure/hdinsight/cluster-extension-azure-monitor`. */
export const model = {
  type: "@swamp/azure/hdinsight/cluster-extension-azure-monitor",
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
        "Microsoft.HDInsight/clusters/extensions as last read from Azure",
      schema: AzureMonitorResponse,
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
        "Create the cluster-extension-azure-monitor, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the status of Azure Monitor on the HDInsight cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-extension-azure-monitor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Disables the Azure Monitor on the HDInsight cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
