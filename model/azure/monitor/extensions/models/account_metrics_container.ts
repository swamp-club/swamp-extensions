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

// Auto-generated extension model for @swamp/azure/monitor/account-metrics-container
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Monitor/accounts/metricsContainers.
 *
 * Metrics container resource for an Azure Monitor Workspace.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/metricsContainers/{metricsContainerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/metricsContainers/{metricsContainerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
  "list:listByAzureMonitorWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/metricsContainers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Monitor",
    "resourceType": "accounts/metricsContainers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/accounts/{azureMonitorWorkspaceName}/metricsContainers/{metricsContainerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "azureMonitorWorkspaceName": "azureMonitorWorkspaceName",
      "metricsContainerName": "name",
    },
    "knownApiVersions": [
      "2026-09-03-preview",
      "2025-10-03-preview",
      "2025-10-03",
      "2025-05-03-preview",
    ],
    "fieldVersions": [
      [
        "properties.limits",
        "2026-09-03-preview",
        null,
      ],
      [
        "properties.limits.enableAutoScale",
        "2026-09-03-preview",
        null,
      ],
      [
        "properties.version",
        "2025-10-03",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MetricsLimitsInput = z.object({
  "enableAutoScale": z.boolean().describe(
    "Indicates whether automatic scaling of ingestion limits is enabled.",
  ).nullish(),
  "maxActiveTimeSeries": z.number().int().describe(
    "Maximum number of active time series allowed on the metrics containers.",
  ).nullish(),
  "maxEventsPerMinute": z.number().int().describe(
    "Maximum rate (events per minute) that can be processed on the metrics containers.",
  ).nullish(),
});

const MetricsContainerInput = z.object({
  "limits": MetricsLimitsInput.describe("Metrics limits.").nullish(),
  "version": z.string().describe(
    "The version of Metrics Query Service that this AMW will use for all metric queries.",
  ).nullish(),
});

const MetricsLimitsCreate: z.ZodType = z.object({
  "enableAutoScale": z.boolean().nullish(),
  "maxActiveTimeSeries": z.number().int().nullish(),
  "maxEventsPerMinute": z.number().int().nullish(),
});

const MetricsContainerCreate: z.ZodType = z.object({
  "limits": MetricsLimitsCreate.nullish(),
  "version": z.string().nullish(),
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

const MetricsLimits = z.looseObject({
  "enableAutoScale": z.boolean().describe(
    "Indicates whether automatic scaling of ingestion limits is enabled.",
  ).nullish(),
  "maxActiveTimeSeries": z.number().int().describe(
    "Maximum number of active time series allowed on the metrics containers.",
  ).nullish(),
  "maxEventsPerMinute": z.number().int().describe(
    "Maximum rate (events per minute) that can be processed on the metrics containers.",
  ).nullish(),
});

const MetricsContainer = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the metrics container.",
  ).nullish(),
  "limits": MetricsLimits.describe("Metrics limits.").nullish(),
  "version": z.string().describe(
    "The version of Metrics Query Service that this AMW will use for all metric queries.",
  ).nullish(),
});

const MetricsContainerResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the MetricsContainer").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MetricsContainer.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MetricsContainerCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the account-metrics-container (path parameter metricsContainerName).",
  ).optional(),
  "properties": MetricsContainerInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Monitor/accounts/metricsContainers. Registered at `@swamp/azure/monitor/account-metrics-container`. */
export const model = {
  type: "@swamp/azure/monitor/account-metrics-container",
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
        "Microsoft.Monitor/accounts/metricsContainers as last read from Azure",
      schema: MetricsContainerResource,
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
        "A account-metrics-container found by list, named from its ARM ID",
      schema: MetricsContainerResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-metrics-container, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets metrics container settings for a monitoring account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-metrics-container is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List account-metrics-container resources; each is stored as an item named from its ARM ID. Operations: listByAzureMonitorWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByAzureMonitorWorkspace"]).default(
          "listByAzureMonitorWorkspace",
        )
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
