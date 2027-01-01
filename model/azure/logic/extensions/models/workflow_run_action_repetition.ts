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

// Auto-generated extension model for @swamp/azure/logic/workflow-run-action-repetition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/workflows/runs/actions/repetitions.
 *
 * Get a workflow run action repetition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/runs/{runName}/actions/{actionName}/repetitions/{repetitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/runs/{runName}/actions/{actionName}/repetitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
  "listExpressionTraces": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/runs/{runName}/actions/{actionName}/repetitions/{repetitionName}/listExpressionTraces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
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
    "resourceType": "workflows/runs/actions/repetitions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/runs/{runName}/actions/{actionName}/repetitions/{repetitionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workflowName": "workflowName",
      "runName": "runName",
      "actionName": "actionName",
      "repetitionName": "name",
    },
    "knownApiVersions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RunActionCorrelation = z.looseObject({
  "clientTrackingId": z.string().describe("The client tracking identifier.")
    .nullish(),
  "clientKeywords": z.array(z.string()).describe("The client keywords.")
    .nullish(),
  "actionTrackingId": z.string().describe("The action tracking identifier.")
    .nullish(),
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

const ErrorProperties = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe(
    "Error message indicating why the operation failed.",
  ).nullish(),
});

const ErrorResponse = z.looseObject({
  "error": ErrorProperties.describe("The error properties.").nullish(),
});

const RetryHistory = z.looseObject({
  "startTime": z.string().describe("Gets the start time.").nullish(),
  "endTime": z.string().describe("Gets the end time.").nullish(),
  "code": z.string().describe("Gets the status code.").nullish(),
  "clientRequestId": z.string().describe("Gets the client request Id.")
    .nullish(),
  "serviceRequestId": z.string().describe("Gets the service request Id.")
    .nullish(),
  "error": ErrorResponse.describe("Gets the error response.").nullish(),
});

const RepetitionIndex = z.looseObject({
  "scopeName": z.string().describe("The scope.").nullish(),
  "itemIndex": z.number().int().describe("The index.").nullish(),
});

const WorkflowRunActionRepetitionProperties = z.looseObject({
  "startTime": z.string().describe(
    "The start time of the workflow scope repetition.",
  ).nullish(),
  "endTime": z.string().describe(
    "The end time of the workflow scope repetition.",
  ).nullish(),
  "correlation": RunActionCorrelation.describe("The correlation properties.")
    .nullish(),
  "status": z.string().describe("The status of the workflow scope repetition.")
    .nullish(),
  "code": z.string().describe("The workflow scope repetition code.").nullish(),
  "error": z.unknown().nullish(),
  "trackingId": z.string().describe("Gets the tracking id.").nullish(),
  "inputs": z.unknown().describe("Gets the inputs.").nullish(),
  "inputsLink": ContentLink.describe("Gets the link to inputs.").nullish(),
  "outputs": z.unknown().describe("Gets the outputs.").nullish(),
  "outputsLink": ContentLink.describe("Gets the link to outputs.").nullish(),
  "trackedProperties": z.unknown().describe("Gets the tracked properties.")
    .nullish(),
  "retryHistory": z.array(RetryHistory).describe("Gets the retry histories.")
    .nullish(),
  "iterationCount": z.number().int().nullish(),
  "repetitionIndexes": z.array(RepetitionIndex).describe(
    "The repetition indexes.",
  ).nullish(),
});

const WorkflowRunActionRepetitionDefinition = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": WorkflowRunActionRepetitionProperties.describe(
    "The workflow run action repetition properties definition.",
  ).nullish(),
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
  "runName": z.string().describe("Path parameter runName.").optional(),
  "actionName": z.string().describe("Path parameter actionName.").optional(),
  "name": z.string().describe(
    "Name of the workflow-run-action-repetition (path parameter repetitionName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Logic/workflows/runs/actions/repetitions. Registered at `@swamp/azure/logic/workflow-run-action-repetition`. */
export const model = {
  type: "@swamp/azure/logic/workflow-run-action-repetition",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workflowName, runName, actionName, name",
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
        "Microsoft.Logic/workflows/runs/actions/repetitions as last read from Azure",
      schema: WorkflowRunActionRepetitionDefinition,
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
        "A workflow-run-action-repetition found by list, named from its ARM ID",
      schema: WorkflowRunActionRepetitionDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a workflow run action repetition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workflow-run-action-repetition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List workflow-run-action-repetition resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "listExpressionTraces": {
      description: "Lists a workflow run expression trace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listExpressionTraces"],
          "listExpressionTraces",
          args,
          false,
        ),
    },
  },
};
