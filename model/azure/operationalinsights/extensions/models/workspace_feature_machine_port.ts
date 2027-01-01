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

// Auto-generated extension model for @swamp/azure/operationalinsights/workspace-feature-machine-port
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OperationalInsights/workspaces/features/machines/ports.
 *
 * Returns the specified port. The port must be live during the specified time interval. If the port is not live during the interval, status 404 (Not Found) is returned.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/ports/{portName}",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "list:listPorts": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/ports",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "listAcceptingProcesses": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/ports/{portName}/acceptingProcesses",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "listConnections": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/ports/{portName}/connections",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "getLiveness": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/ports/{portName}/liveness",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "workspaces/features/machines/ports",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/ports/{portName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "machineName": "machineName",
      "portName": "name",
    },
    "knownApiVersions": [
      "2015-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ResourceReference = z.looseObject({
  "id": z.string().describe("Resource URI.").nullish(),
  "type": z.string().describe("Resource type qualifier.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "kind": z.string().describe("Specifies the sub-class of the reference.")
    .nullish(),
});

const Port = z.looseObject({
  "id": z.string().describe("Resource identifier.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "etag": z.string().describe("Resource ETAG.").nullish(),
  "kind": z.string().describe("Additional resource type qualifier.").nullish(),
  "properties": z.looseObject({
    "monitoringState": z.string().describe(
      "Specifies whether the port is actively monitored or discovered.",
    ).nullish(),
    "machine": ResourceReference.describe("Machine hosting this port.")
      .nullish(),
    "displayName": z.string().describe("Name to use for display purposes.")
      .nullish(),
    "ipAddress": z.string().describe(
      "IP address associated with the port. At present only IPv4 addresses are supported.",
    ).nullish(),
    "portNumber": z.number().int().describe("Port number.").nullish(),
  }).describe("Resource properties.").nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "machineName": z.string().describe("Path parameter machineName.").optional(),
  "name": z.string().describe(
    "Name of the workspace-feature-machine-port (path parameter portName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.OperationalInsights/workspaces/features/machines/ports. Registered at `@swamp/azure/operationalinsights/workspace-feature-machine-port`. */
export const model = {
  type: "@swamp/azure/operationalinsights/workspace-feature-machine-port",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workspaceName, machineName, name",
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
        "Microsoft.OperationalInsights/workspaces/features/machines/ports as last read from Azure",
      schema: Port,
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
        "A workspace-feature-machine-port found by list, named from its ARM ID",
      schema: Port,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Returns the specified port. The port must be live during the specified time interval. If the port is not live during the interval, status 404 (Not Found) is returned.",
      arguments: z.object({
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-feature-machine-port is gone.",
      arguments: z.object({
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List workspace-feature-machine-port resources; each is stored as an item named from its ARM ID. Operations: listPorts.",
      arguments: z.object({
        listOperation: z.enum(["listPorts"]).default("listPorts")
          .describe("Which list operation to call"),
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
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
    "listAcceptingProcesses": {
      description:
        "Returns a collection of processes accepting on the specified port",
      arguments: z.object({
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAcceptingProcesses"],
          "listAcceptingProcesses",
          args,
          false,
        ),
    },
    "listConnections": {
      description:
        "Returns a collection of connections established via the specified port.",
      arguments: z.object({
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listConnections"],
          "listConnections",
          args,
          false,
        ),
    },
    "getLiveness": {
      description:
        "Obtains the liveness status of the port during the specified time interval.",
      arguments: z.object({
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getLiveness"],
          "getLiveness",
          args,
          false,
        ),
    },
  },
};
