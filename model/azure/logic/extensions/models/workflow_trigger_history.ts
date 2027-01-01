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

// Auto-generated extension model for @swamp/azure/logic/workflow-trigger-history
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/workflows/triggers/histories.
 *
 * Gets a workflow trigger history.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/triggers/{triggerName}/histories/{historyName}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/triggers/{triggerName}/histories",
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
  "resubmit": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/triggers/{triggerName}/histories/{historyName}/resubmit",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Logic",
    "resourceType": "workflows/triggers/histories",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/triggers/{triggerName}/histories/{historyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workflowName": "workflowName",
      "triggerName": "triggerName",
      "historyName": "name",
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

const ResourceReference = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
});

const WorkflowTriggerHistoryProperties = z.looseObject({
  "startTime": z.string().describe("Gets the start time.").nullish(),
  "endTime": z.string().describe("Gets the end time.").nullish(),
  "scheduledTime": z.string().describe("The scheduled time.").nullish(),
  "status": z.string().describe("Gets the status.").nullish(),
  "code": z.string().describe("Gets the code.").nullish(),
  "error": z.unknown().describe("Gets the error.").nullish(),
  "trackingId": z.string().describe("Gets the tracking id.").nullish(),
  "correlation": Correlation.describe("The run correlation.").nullish(),
  "inputsLink": ContentLink.describe("Gets the link to input parameters.")
    .nullish(),
  "outputsLink": ContentLink.describe("Gets the link to output parameters.")
    .nullish(),
  "fired": z.boolean().describe(
    "The value indicating whether trigger was fired.",
  ).nullish(),
  "run": ResourceReference.describe("Gets the reference to workflow run.")
    .nullish(),
});

const WorkflowTriggerHistory = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "properties": WorkflowTriggerHistoryProperties.describe(
    "Gets the workflow trigger history properties.",
  ).nullish(),
  "name": z.string().describe("Gets the workflow trigger history name.")
    .nullish(),
  "type": z.string().describe("Gets the workflow trigger history type.")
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
  "workflowName": z.string().describe("Path parameter workflowName.")
    .optional(),
  "triggerName": z.string().describe("Path parameter triggerName.").optional(),
  "name": z.string().describe(
    "Name of the workflow-trigger-history (path parameter historyName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Logic/workflows/triggers/histories. Registered at `@swamp/azure/logic/workflow-trigger-history`. */
export const model = {
  type: "@swamp/azure/logic/workflow-trigger-history",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workflowName, triggerName, name",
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
        "Microsoft.Logic/workflows/triggers/histories as last read from Azure",
      schema: WorkflowTriggerHistory,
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
        "A workflow-trigger-history found by list, named from its ARM ID",
      schema: WorkflowTriggerHistory,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a workflow trigger history.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workflow-trigger-history is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List workflow-trigger-history resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "resubmit": {
      description: "Resubmits a workflow run based on the trigger history.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resubmit"], "resubmit", args, true),
    },
  },
};
