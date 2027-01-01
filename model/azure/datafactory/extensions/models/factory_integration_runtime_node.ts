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

// Auto-generated extension model for @swamp/azure/datafactory/factory-integration-runtime-node
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataFactory/factories/integrationRuntimes/nodes.
 *
 * Gets a self-hosted integration runtime node.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  deleteResource,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "getIpAddress": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}/ipAddress",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataFactory",
    "resourceType": "factories/integrationRuntimes/nodes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "factoryName": "factoryName",
      "integrationRuntimeName": "integrationRuntimeName",
      "nodeName": "name",
    },
    "knownApiVersions": [
      "2018-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SelfHostedIntegrationRuntimeNode = z.looseObject({
  "nodeName": z.string().describe("Name of the integration runtime node.")
    .nullish(),
  "machineName": z.string().describe(
    "Machine name of the integration runtime node.",
  ).nullish(),
  "hostServiceUri": z.string().describe(
    "URI for the host machine of the integration runtime.",
  ).nullish(),
  "status": z.string().describe("Status of the integration runtime node.")
    .nullish(),
  "capabilities": z.record(z.string(), z.string().nullable()).describe(
    "The integration runtime capabilities dictionary",
  ).nullish(),
  "versionStatus": z.string().describe(
    "Status of the integration runtime node version.",
  ).nullish(),
  "version": z.string().describe("Version of the integration runtime node.")
    .nullish(),
  "registerTime": z.string().describe(
    "The time at which the integration runtime node was registered in ISO8601 format.",
  ).nullish(),
  "lastConnectTime": z.string().describe(
    "The most recent time at which the integration runtime was connected in ISO8601 format.",
  ).nullish(),
  "expiryTime": z.string().describe(
    "The time at which the integration runtime will expire in ISO8601 format.",
  ).nullish(),
  "lastStartTime": z.string().describe("The time the node last started up.")
    .nullish(),
  "lastStopTime": z.string().describe(
    "The integration runtime node last stop time.",
  ).nullish(),
  "lastUpdateResult": z.string().describe(
    "The result of the last integration runtime node update.",
  ).nullish(),
  "lastStartUpdateTime": z.string().describe(
    "The last time for the integration runtime node update start.",
  ).nullish(),
  "lastEndUpdateTime": z.string().describe(
    "The last time for the integration runtime node update end.",
  ).nullish(),
  "isActiveDispatcher": z.boolean().describe(
    "Indicates whether this node is the active dispatcher for integration runtime requests.",
  ).nullish(),
  "concurrentJobsLimit": z.number().int().describe(
    "Maximum concurrent jobs on the integration runtime node.",
  ).nullish(),
  "maxConcurrentJobs": z.number().int().describe(
    "The maximum concurrent jobs in this integration runtime.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "concurrentJobsLimit": z.number().int().nullish(),
});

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
  "factoryName": z.string().describe("Path parameter factoryName.").optional(),
  "integrationRuntimeName": z.string().describe(
    "Path parameter integrationRuntimeName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the factory-integration-runtime-node (path parameter nodeName).",
  ).optional(),
  "concurrentJobsLimit": z.number().int().describe(
    "The number of concurrent jobs permitted to run on the integration runtime node. Values between 1 and maxConcurrentJobs(inclusive) are allowed.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataFactory/factories/integrationRuntimes/nodes. Registered at `@swamp/azure/datafactory/factory-integration-runtime-node`. */
export const model = {
  type: "@swamp/azure/datafactory/factory-integration-runtime-node",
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
        "Microsoft.DataFactory/factories/integrationRuntimes/nodes as last read from Azure",
      schema: SelfHostedIntegrationRuntimeNode,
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
    get: {
      description: "Gets a self-hosted integration runtime node.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the factory-integration-runtime-node is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a self-hosted integration runtime node.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a self-hosted integration runtime node.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "getIpAddress": {
      description:
        "Get the IP address of self-hosted integration runtime node.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getIpAddress"],
          "getIpAddress",
          args,
          false,
        ),
    },
  },
};
