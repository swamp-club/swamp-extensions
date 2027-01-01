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

// Auto-generated extension model for @swamp/azure/datafactory/factory-pipelinerun
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataFactory/factories/pipelineruns.
 *
 * Get a pipeline run by its run ID.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}",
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
  "listByPipelineRun": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/activityruns",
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
      {
        "arg": "status",
        "wire": "status",
      },
      {
        "arg": "activityName",
        "wire": "activityName",
      },
      {
        "arg": "linkedServiceName",
        "wire": "linkedServiceName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-09-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/cancel",
    "lro": false,
    "query": [
      {
        "arg": "isRecursive",
        "wire": "isRecursive",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
    ],
  },
  "queryByPipelineRun": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/queryActivityruns",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "lastUpdatedAfter",
        "wire": "lastUpdatedAfter",
      },
      {
        "arg": "lastUpdatedBefore",
        "wire": "lastUpdatedBefore",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataFactory",
    "resourceType": "factories/pipelineruns",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "factoryName": "factoryName",
      "runId": "name",
    },
    "knownApiVersions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RunQueryFilterInput = z.object({
  "operand": z.string().describe(
    "Parameter name to be used for filter. The allowed operands to query pipeline runs are PipelineName, RunStart, RunEnd and Status; to query activity runs are ActivityName, ActivityRunStart, ActivityRunEnd, ActivityType and Status, and to query trigger runs are TriggerName, TriggerRunTimestamp and Status. Known values: PipelineName, Status, RunStart, RunEnd, ActivityName, ActivityRunStart, ActivityRunEnd, ActivityType, TriggerName, TriggerRunTimestamp, RunGroupId, LatestOnly.",
  ),
  "operator": z.string().describe(
    "Operator to be used for filter. Known values: Equals, NotEquals, In, NotIn.",
  ),
  "values": z.array(z.string()).describe("List of filter values."),
});

const RunQueryOrderByInput = z.object({
  "orderBy": z.string().describe(
    "Parameter name to be used for order by. The allowed parameters to order by for pipeline runs are PipelineName, RunStart, RunEnd and Status; for activity runs are ActivityName, ActivityRunStart, ActivityRunEnd and Status; for trigger runs are TriggerName, TriggerRunTimestamp and Status. Known values: RunStart, RunEnd, PipelineName, Status, ActivityName, ActivityRunStart, ActivityRunEnd, TriggerName, TriggerRunTimestamp.",
  ),
  "order": z.string().describe(
    "Sorting order of the parameter. Known values: ASC, DESC.",
  ),
});

const PipelineRunInvokedBy = z.looseObject({
  "name": z.string().describe(
    "Name of the entity that started the pipeline run.",
  ).nullish(),
  "id": z.string().describe("The ID of the entity that started the run.")
    .nullish(),
  "invokedByType": z.string().describe(
    "The type of the entity that started the run.",
  ).nullish(),
  "pipelineName": z.string().describe(
    "The name of the pipeline that triggered the run, if any.",
  ).nullish(),
  "pipelineRunId": z.string().describe(
    "The run id of the pipeline that triggered the run, if any.",
  ).nullish(),
});

const PipelineRun = z.looseObject({
  "runId": z.string().describe("Identifier of a run.").nullish(),
  "runGroupId": z.string().describe(
    "Identifier that correlates all the recovery runs of a pipeline run.",
  ).nullish(),
  "isLatest": z.boolean().describe(
    "Indicates if the recovered pipeline run is the latest in its group.",
  ).nullish(),
  "pipelineName": z.string().describe("The pipeline name.").nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "The full or partial list of parameter name, value pair used in the pipeline run.",
  ).nullish(),
  "runDimensions": z.record(z.string(), z.string().nullable()).describe(
    "Run dimensions emitted by Pipeline run.",
  ).nullish(),
  "invokedBy": PipelineRunInvokedBy.describe(
    "Entity that started the pipeline run.",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "The last updated timestamp for the pipeline run event in ISO8601 format.",
  ).nullish(),
  "runStart": z.string().describe(
    "The start time of a pipeline run in ISO8601 format.",
  ).nullish(),
  "runEnd": z.string().describe(
    "The end time of a pipeline run in ISO8601 format.",
  ).nullish(),
  "durationInMs": z.number().int().describe("The duration of a pipeline run.")
    .nullish(),
  "status": z.string().describe(
    "The status of a pipeline run. Possible values: Queued, InProgress, Succeeded, Failed, Canceling, Cancelled",
  ).nullish(),
  "message": z.string().describe("The message from a pipeline run.").nullish(),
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
  "factoryName": z.string().describe("Path parameter factoryName.").optional(),
  "name": z.string().describe(
    "Name of the factory-pipelinerun (path parameter runId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DataFactory/factories/pipelineruns. Registered at `@swamp/azure/datafactory/factory-pipelinerun`. */
export const model = {
  type: "@swamp/azure/datafactory/factory-pipelinerun",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, factoryName, name",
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
        "Microsoft.DataFactory/factories/pipelineruns as last read from Azure",
      schema: PipelineRun,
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
      description: "Get a pipeline run by its run ID.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the factory-pipelinerun is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    "listByPipelineRun": {
      description: "List activity runs based on input filter conditions.",
      arguments: z.object({
        "startTime": z.string().describe(
          "The start time of activity runs in ISO8601 format.",
        ),
        "endTime": z.string().describe(
          "The end time of activity runs in ISO8601 format.",
        ),
        "status": z.string().describe("The status of the pipeline run.")
          .optional(),
        "activityName": z.string().describe("The name of the activity.")
          .optional(),
        "linkedServiceName": z.string().describe("The linked service name.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByPipelineRun"],
          "listByPipelineRun",
          args,
          false,
        ),
    },
    "cancel": {
      description: "Cancel a pipeline run by its run ID.",
      arguments: z.object({
        "isRecursive": z.boolean().describe(
          "If true, cancel all the Child pipelines that are triggered by the current pipeline.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "queryByPipelineRun": {
      description: "Query activity runs based on input filter conditions.",
      arguments: z.object({
        "continuationToken": z.string().describe(
          "The continuation token for getting the next page of results. Null for first page.",
        ).nullish(),
        "lastUpdatedAfter": z.string().describe(
          "The time at or after which the run event was updated in 'ISO 8601' format.",
        ).nullish(),
        "lastUpdatedBefore": z.string().describe(
          "The time at or before which the run event was updated in 'ISO 8601' format.",
        ).nullish(),
        "filters": z.array(RunQueryFilterInput).describe("List of filters.")
          .nullish(),
        "orderBy": z.array(RunQueryOrderByInput).describe(
          "List of OrderBy option.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryByPipelineRun"],
          "queryByPipelineRun",
          args,
          true,
        ),
    },
  },
};
