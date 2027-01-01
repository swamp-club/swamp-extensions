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

// Auto-generated extension model for @swamp/azure/logic/workflow-run
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/workflows/runs.
 *
 * Gets a workflow run.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/runs/{runName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/runs/{runName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/runs",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-02-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/runs/{runName}/cancel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Logic",
    "resourceType": "workflows/runs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/runs/{runName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workflowName": "workflowName",
      "runName": "name",
    },
    "knownApiVersions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-02-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const Correlation = z.looseObject({
  "clientTrackingId": z.string().describe("The client tracking id.").nullish(),
});

const ResourceReference = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
});

const ContentHash = z.looseObject({
  "algorithm": z.string().describe("The algorithm of the content hash.")
    .nullish(),
  "value": z.string().describe("The value of the content hash.").nullish(),
});

const ContentLink = z.looseObject({
  "uri": z.string().describe("The content link URI.").nullish(),
  "contentVersion": z.string().describe("The content version.").nullish(),
  "contentSize": z.number().int().describe("The content size.").nullish(),
  "contentHash": ContentHash.describe("The content hash.").nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
});

const WorkflowRunTrigger = z.looseObject({
  "name": z.string().describe("Gets the name.").nullish(),
  "inputs": z.unknown().describe("Gets the inputs.").nullish(),
  "inputsLink": ContentLink.describe("Gets the link to inputs.").nullish(),
  "outputs": z.unknown().describe("Gets the outputs.").nullish(),
  "outputsLink": ContentLink.describe("Gets the link to outputs.").nullish(),
  "scheduledTime": z.string().describe("Gets the scheduled time.").nullish(),
  "startTime": z.string().describe("Gets the start time.").nullish(),
  "endTime": z.string().describe("Gets the end time.").nullish(),
  "trackingId": z.string().describe("Gets the tracking id.").nullish(),
  "correlation": Correlation.describe("The run correlation.").nullish(),
  "code": z.string().describe("Gets the code.").nullish(),
  "status": z.string().describe("Gets the status.").nullish(),
  "error": z.unknown().describe("Gets the error.").nullish(),
  "trackedProperties": z.unknown().describe("Gets the tracked properties.")
    .nullish(),
});

const WorkflowOutputParameter = z.looseObject({
  "type": z.string().describe("The type.").nullish(),
  "value": z.unknown().describe("The value.").nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
  "description": z.string().describe("The description.").nullish(),
  "error": z.unknown().describe("Gets the error.").nullish(),
});

const WorkflowRunProperties = z.looseObject({
  "waitEndTime": z.string().describe("Gets the wait end time.").nullish(),
  "startTime": z.string().describe("Gets the start time.").nullish(),
  "endTime": z.string().describe("Gets the end time.").nullish(),
  "status": z.string().describe("Gets the status.").nullish(),
  "code": z.string().describe("Gets the code.").nullish(),
  "error": z.unknown().describe("Gets the error.").nullish(),
  "correlationId": z.string().describe("Gets the correlation id.").nullish(),
  "correlation": Correlation.describe("The run correlation.").nullish(),
  "workflow": ResourceReference.describe(
    "Gets the reference to workflow version.",
  ).nullish(),
  "trigger": WorkflowRunTrigger.describe("Gets the fired trigger.").nullish(),
  "outputs": z.record(z.string(), WorkflowOutputParameter.nullable()).describe(
    "Gets the outputs.",
  ).nullish(),
  "response": WorkflowRunTrigger.describe("Gets the response of the flow run.")
    .nullish(),
});

const WorkflowRun = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "properties": WorkflowRunProperties.describe("The workflow run properties.")
    .nullish(),
  "name": z.string().describe("Gets the workflow run name.").nullish(),
  "type": z.string().describe("Gets the workflow run type.").nullish(),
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
  "workflowName": z.string().describe("Path parameter workflowName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workflow-run (path parameter runName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Logic/workflows/runs. Registered at `@swamp/azure/logic/workflow-run`. */
export const model = {
  type: "@swamp/azure/logic/workflow-run",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workflowName, name",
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
      description: "Microsoft.Logic/workflows/runs as last read from Azure",
      schema: WorkflowRun,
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
      description: "A workflow-run found by list, named from its ARM ID",
      schema: WorkflowRun,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a workflow run.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workflow-run is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a workflow run.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workflow-run resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of items to be included in the result.",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Options for filters include: Status, StartTime, and ClientTrackingId.",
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
    "cancel": {
      description: "Cancels a workflow run.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
  },
};
