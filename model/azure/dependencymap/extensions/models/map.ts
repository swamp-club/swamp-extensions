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

// Auto-generated extension model for @swamp/azure/dependencymap/map
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DependencyMap/maps.
 *
 * A Maps resource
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DependencyMap/maps/{mapName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01-preview",
      "2025-05-01-preview",
      "2025-01-31-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DependencyMap/maps/{mapName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01-preview",
      "2025-05-01-preview",
      "2025-01-31-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DependencyMap/maps/{mapName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01-preview",
      "2025-05-01-preview",
      "2025-01-31-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DependencyMap/maps/{mapName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-07-01-preview",
      "2025-05-01-preview",
      "2025-01-31-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DependencyMap/maps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01-preview",
      "2025-05-01-preview",
      "2025-01-31-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DependencyMap/maps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01-preview",
      "2025-05-01-preview",
      "2025-01-31-preview",
    ],
  },
  "getDependencyViewForFocusedMachine": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DependencyMap/maps/{mapName}/getDependencyViewForFocusedMachine",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "focusedMachineId",
        "wire": "focusedMachineId",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-07-01-preview",
      "2025-05-01-preview",
      "2025-01-31-preview",
    ],
  },
  "getConnectionsWithConnectedMachineForFocusedMachine": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DependencyMap/maps/{mapName}/getConnectionsWithConnectedMachineForFocusedMachine",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "focusedMachineId",
        "wire": "focusedMachineId",
      },
      {
        "arg": "connectedMachineId",
        "wire": "connectedMachineId",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-07-01-preview",
      "2025-05-01-preview",
      "2025-01-31-preview",
    ],
  },
  "getConnectionsForProcessOnFocusedMachine": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DependencyMap/maps/{mapName}/getConnectionsForProcessOnFocusedMachine",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "focusedMachineId",
        "wire": "focusedMachineId",
      },
      {
        "arg": "processIdOnFocusedMachine",
        "wire": "processIdOnFocusedMachine",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-07-01-preview",
      "2025-05-01-preview",
      "2025-01-31-preview",
    ],
  },
  "exportDependencies": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DependencyMap/maps/{mapName}/exportDependencies",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "focusedMachineId",
        "wire": "focusedMachineId",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
      {
        "arg": "applianceNameList",
        "wire": "applianceNameList",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01-preview",
      "2025-05-01-preview",
      "2025-01-31-preview",
    ],
  },
  "getDependencyViewForAllMachines": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DependencyMap/maps/{mapName}/getDependencyViewForAllMachines",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "filters",
        "wire": "filters",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DependencyMap",
    "resourceType": "maps",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DependencyMap/maps/{mapName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mapName": "name",
    },
    "knownApiVersions": [
      "2025-07-01-preview",
      "2025-05-01-preview",
      "2025-01-31-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MapsResourcePropertiesInput = z.object({});

const MapsResourcePropertiesCreate: z.ZodType = z.object({});

const DateTimeFilterInput = z.object({
  "startDateTimeUtc": z.string().describe(
    "Start date time for dependency map visualization query",
  ).nullish(),
  "endDateTimeUtc": z.string().describe(
    "End date time for dependency map visualization query",
  ).nullish(),
});

const ProcessNameFilterInput = z.object({
  "operator": z.string().describe(
    "Operator for process name filter Known values: contains, notContains.",
  ),
  "processNames": z.array(z.string()).describe(
    "List of process names on which the operator should be applied",
  ),
});

const DependencyMapVisualizationFilterInput = z.object({
  "dateTime": DateTimeFilterInput.describe("DateTime filter").nullish(),
  "processNameFilter": ProcessNameFilterInput.describe("Process name filter")
    .nullish(),
});

const DependencyProcessFilterInput = z.object({
  "processNameFilter": ProcessNameFilterInput.describe("Process name filter")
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

const MapsResourceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of Maps resource.",
  ).nullish(),
});

const MapsResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Maps resource name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": MapsResourceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MapsResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe("Name of the map (path parameter mapName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": MapsResourcePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DependencyMap/maps. Registered at `@swamp/azure/dependencymap/map`. */
export const model = {
  type: "@swamp/azure/dependencymap/map",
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
      description: "Microsoft.DependencyMap/maps as last read from Azure",
      schema: MapsResource,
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
      description: "A map found by list, named from its ARM ID",
      schema: MapsResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the map, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a MapsResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the map is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a MapsResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a MapsResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List map resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "getDependencyViewForFocusedMachine": {
      description: "Get dependency map of single machine",
      arguments: z.object({
        "focusedMachineId": z.string().describe("Machine arm id").nullish(),
        "filters": DependencyMapVisualizationFilterInput.describe(
          "Filters for GetSingleMachineDependencyView",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDependencyViewForFocusedMachine"],
          "getDependencyViewForFocusedMachine",
          args,
          false,
        ),
    },
    "getConnectionsWithConnectedMachineForFocusedMachine": {
      description: "Get network connections between machines",
      arguments: z.object({
        "focusedMachineId": z.string().describe("Source machine arm id")
          .nullish(),
        "connectedMachineId": z.string().describe("Destination machine arm id")
          .nullish(),
        "filters": DependencyMapVisualizationFilterInput.describe(
          "Filters for GetNetworkConnectionsBetweenMachines",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getConnectionsWithConnectedMachineForFocusedMachine"],
          "getConnectionsWithConnectedMachineForFocusedMachine",
          args,
          false,
        ),
    },
    "getConnectionsForProcessOnFocusedMachine": {
      description: "Get network connections of a process",
      arguments: z.object({
        "focusedMachineId": z.string().describe("Machine arm id").nullish(),
        "processIdOnFocusedMachine": z.string().describe("Process id")
          .nullish(),
        "filters": DependencyMapVisualizationFilterInput.describe(
          "Filters for GetProcessNetworkConnections",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getConnectionsForProcessOnFocusedMachine"],
          "getConnectionsForProcessOnFocusedMachine",
          args,
          false,
        ),
    },
    "exportDependencies": {
      description: "Export dependencies",
      arguments: z.object({
        "focusedMachineId": z.string().describe("Machine arm id").nullish(),
        "filters": DependencyMapVisualizationFilterInput.describe(
          "Filters for ExportDependencies",
        ).nullish(),
        "applianceNameList": z.array(z.string()).describe(
          "List of Appliance Names",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportDependencies"],
          "exportDependencies",
          args,
          true,
          "secretResult",
        ),
    },
    "getDependencyViewForAllMachines": {
      description: "Get dependencies for all machines",
      arguments: z.object({
        "filters": DependencyProcessFilterInput.describe(
          "Filters for GetDependencyViewForAllMachines",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDependencyViewForAllMachines"],
          "getDependencyViewForAllMachines",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
