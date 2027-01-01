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

// Auto-generated extension model for @swamp/azure/operationalinsights/workspace-feature-machine-process
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OperationalInsights/workspaces/features/machines/processes.
 *
 * Returns the specified process.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/processes/{processName}",
    "lro": false,
    "query": [
      {
        "arg": "timestamp",
        "wire": "timestamp",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "list:listProcesses": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/processes",
    "lro": false,
    "query": [
      {
        "arg": "live",
        "wire": "live",
      },
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "timestamp",
        "wire": "timestamp",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "listAcceptingPorts": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/processes/{processName}/acceptingPorts",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/processes/{processName}/connections",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/processes/{processName}/liveness",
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
    "resourceType": "workspaces/features/machines/processes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machines/{machineName}/processes/{processName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "machineName": "machineName",
      "processName": "name",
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

const ProcessHostedService = z.looseObject({
  "name": z.string().describe("The name of the service.").nullish(),
  "displayName": z.string().describe("The service's display name.").nullish(),
});

const ProcessDetails = z.looseObject({
  "persistentKey": z.string().describe(
    "A unique identifier for a process, generally resilient to process restart, computed by Service Map.",
  ).nullish(),
  "poolId": z.number().int().describe(
    "Represents the identity of the process pool assigned to the process by Dependency Agent.",
  ).nullish(),
  "firstPid": z.number().int().describe(
    "The Operating System Process Identifier (PID) of the first process in this process pool.",
  ).nullish(),
  "description": z.string().describe("Process description.").nullish(),
  "companyName": z.string().describe(
    "Name of company that created the process executable.",
  ).nullish(),
  "internalName": z.string().describe("Internal process name.").nullish(),
  "productName": z.string().describe("Product name.").nullish(),
  "productVersion": z.string().describe("Product version.").nullish(),
  "fileVersion": z.string().describe("File version.").nullish(),
  "commandLine": z.string().describe("Process command line.").nullish(),
  "executablePath": z.string().describe("Process executable path.").nullish(),
  "workingDirectory": z.string().describe("Process workingDirectory.")
    .nullish(),
  "services": z.array(ProcessHostedService).describe(
    "Collection of services hosted by this Process (Windows only).",
  ).nullish(),
  "zoneName": z.string().describe("Process zone name (Linux only).").nullish(),
});

const ProcessUser = z.looseObject({
  "userName": z.string().describe(
    "User name under which the process is running.",
  ).nullish(),
  "userDomain": z.string().describe("Domain name for the user.").nullish(),
});

const ProcessHostingConfiguration = z.looseObject({
  "provider": z.string().describe("The hosting provider of the VM.").nullish(),
  "kind": z.string().describe(
    "Additional hosting configuration type qualifier.",
  ).nullish(),
});

const Process = z.looseObject({
  "id": z.string().describe("Resource identifier.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "etag": z.string().describe("Resource ETAG.").nullish(),
  "kind": z.string().describe("Additional resource type qualifier.").nullish(),
  "properties": z.looseObject({
    "timestamp": z.string().describe(
      "UTC date and time when this process resource was updated in the system",
    ).nullish(),
    "monitoringState": z.string().describe(
      "Specifies whether the process is actively monitored or discovered.",
    ).nullish(),
    "machine": ResourceReference.describe("Machine hosting this process.")
      .nullish(),
    "executableName": z.string().describe("The name of the process executable")
      .nullish(),
    "displayName": z.string().describe("Name to use for display purposes")
      .nullish(),
    "startTime": z.string().describe(
      "UTC date and time when the process started",
    ).nullish(),
    "role": z.string().describe(
      "The inferred role of this process based on its name, command line, etc.",
    ).nullish(),
    "group": z.string().describe(
      "The name of the product or suite of the process. The group is determined by its executable name, command line, etc.",
    ).nullish(),
    "details": ProcessDetails.describe(
      "Process metadata (command line, product name, etc.).",
    ).nullish(),
    "user": ProcessUser.describe(
      "Information about the account under which the process is executing.",
    ).nullish(),
    "clientOf": ResourceReference.describe(
      "Present only for a discovered process acting as a client of a monitored process/machine/port. References the monitored process/machine/port that this process is a client of.",
    ).nullish(),
    "acceptorOf": ResourceReference.describe(
      "Present only for a discovered process acting as a server. References the port on which the discovered process is accepting.",
    ).nullish(),
    "hosting": ProcessHostingConfiguration.describe(
      "Information about the hosting environment",
    ).nullish(),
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
    "Name of the workspace-feature-machine-process (path parameter processName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.OperationalInsights/workspaces/features/machines/processes. Registered at `@swamp/azure/operationalinsights/workspace-feature-machine-process`. */
export const model = {
  type: "@swamp/azure/operationalinsights/workspace-feature-machine-process",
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
        "Microsoft.OperationalInsights/workspaces/features/machines/processes as last read from Azure",
      schema: Process,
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
        "A workspace-feature-machine-process found by list, named from its ARM ID",
      schema: Process,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns the specified process.",
      arguments: z.object({
        "timestamp": z.string().describe(
          "UTC date and time specifying a time instance relative to which to evaluate a resource. When not specified, the service uses DateTime.UtcNow.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-feature-machine-process is gone.",
      arguments: z.object({
        "timestamp": z.string().describe(
          "UTC date and time specifying a time instance relative to which to evaluate a resource. When not specified, the service uses DateTime.UtcNow.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List workspace-feature-machine-process resources; each is stored as an item named from its ARM ID. Operations: listProcesses.",
      arguments: z.object({
        listOperation: z.enum(["listProcesses"]).default("listProcesses")
          .describe("Which list operation to call"),
        "live": z.boolean().describe(
          "Specifies whether to return live resources (true) or inventory resources (false). Defaults to **true**. When retrieving live resources, the start time (`startTime`) and end time (`endTime`) of the desired interval should be included. When retrieving inventory resources, an optional timestamp (`timestamp`) parameter can be specified to return the version of each resource closest (not-after) that timestamp.",
        ).optional(),
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
        "timestamp": z.string().describe(
          "UTC date and time specifying a time instance relative to which to evaluate all process resource. Only applies when `live=false`. When not specified, the service uses DateTime.UtcNow.",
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
    "listAcceptingPorts": {
      description:
        "Returns a collection of ports on which this process is accepting",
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
          OPS["listAcceptingPorts"],
          "listAcceptingPorts",
          args,
          false,
        ),
    },
    "listConnections": {
      description:
        "Returns a collection of connections terminating or originating at the specified process",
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
        "Obtains the liveness status of the process during the specified time interval.",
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
