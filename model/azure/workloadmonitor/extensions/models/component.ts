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

// Auto-generated extension model for @swamp/azure/workloadmonitor/component
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.WorkloadMonitor/components.
 *
 * Get details of a component.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceNamespace}/{resourceType}/{resourceName}/providers/Microsoft.WorkloadMonitor/components/{componentId}",
    "lro": false,
    "query": [
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-08-31-preview",
    ],
    "spanArgs": [
      "resourceType",
    ],
  },
  "list:listByResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceNamespace}/{resourceType}/{resourceName}/providers/Microsoft.WorkloadMonitor/components",
    "lro": false,
    "query": [
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-08-31-preview",
    ],
    "spanArgs": [
      "resourceType",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.WorkloadMonitor",
    "resourceType": "components",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceNamespace}/{resourceType}/{resourceName}/providers/Microsoft.WorkloadMonitor/components/{componentId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceNamespace": "resourceNamespace",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
      "componentId": "name",
    },
    "knownApiVersions": [
      "2018-08-31-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ComponentProperties: z.ZodType = z.looseObject({
  "workspaceId": z.string().describe("ID of the workspace.").nullish(),
  "solutionId": z.string().describe(
    "ID of the OMS solution this component belong to.",
  ).nullish(),
  "workloadType": z.string().describe("Type of the workload.").nullish(),
  "componentName": z.string().describe("Name of the component.").nullish(),
  "componentTypeId": z.string().describe("ID of the component type.").nullish(),
  "componentTypeName": z.string().describe(
    "Name of the component type. Qualifies the type of component such as whether it is a SQL database, logical disk, website, etc.",
  ).nullish(),
  "componentTypeGroupCategory": z.string().describe(
    "Component type group category. Classification of component type groups into a logical category. e.g. Network, Disk, Memory, CPU.",
  ).nullish(),
  "healthState": z.string().describe("Health state of the component.")
    .nullish(),
  "healthStateCategory": z.string().describe(
    "Category of component's health state.",
  ).nullish(),
  "healthStateChangesStartTime": z.string().describe(
    "Start time for health state changes.",
  ).nullish(),
  "healthStateChangesEndTime": z.string().describe(
    "End time for health state changes.",
  ).nullish(),
  "lastHealthStateChangeTime": z.string().describe(
    "Time of last health state change.",
  ).nullish(),
  "vmId": z.string().describe("ID of the VM this component belongs to.")
    .nullish(),
  "vmName": z.string().describe("Name of the VM this component belongs to.")
    .nullish(),
  "vmTags": z.record(z.string(), z.string().nullable()).describe(
    "Tags on the VM this component belongs to.",
  ).nullish(),
  "aggregateProperties": z.record(z.string(), z.string().nullable()).describe(
    "Properties requested in aggregation queries.",
  ).nullish(),
  "children": z.array(z.lazy(() => Component)).describe("component children.")
    .nullish(),
});

const Component: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "etag": z.string().describe("For optimistic concurrency control.").nullish(),
  "properties": ComponentProperties.describe("Properties of the component.")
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
  "resourceNamespace": z.string().describe("Path parameter resourceNamespace.")
    .optional(),
  "resourceType": z.string().describe("Path parameter resourceType.")
    .optional(),
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the component (path parameter componentId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.WorkloadMonitor/components. Registered at `@swamp/azure/workloadmonitor/component`. */
export const model = {
  type: "@swamp/azure/workloadmonitor/component",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, resourceNamespace, resourceType, resourceName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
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
        "Microsoft.WorkloadMonitor/components as last read from Azure",
      schema: Component,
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
      description: "A component found by list, named from its ARM ID",
      schema: Component,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get details of a component.",
      arguments: z.object({
        "$select": z.string().describe(
          "Properties to be returned in the response.",
        ).optional(),
        "$expand": z.string().describe(
          "Include properties inline in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the component is gone.",
      arguments: z.object({
        "$select": z.string().describe(
          "Properties to be returned in the response.",
        ).optional(),
        "$expand": z.string().describe(
          "Include properties inline in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List component resources; each is stored as an item named from its ARM ID. Operations: listByResource.",
      arguments: z.object({
        listOperation: z.enum(["listByResource"]).default("listByResource")
          .describe("Which list operation to call"),
        "$select": z.string().describe(
          "Properties to be returned in the response.",
        ).optional(),
        "$filter": z.string().describe("Filter to be applied on the operation.")
          .optional(),
        "$apply": z.string().describe("Apply aggregation.").optional(),
        "$orderby": z.string().describe(
          "Sort the result on one or more properties.",
        ).optional(),
        "$expand": z.string().describe(
          "Include properties inline in the response.",
        ).optional(),
        "$top": z.string().describe(
          "Limit the result to the specified number of rows.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "The page-continuation token to use with a paged version of this API.",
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
