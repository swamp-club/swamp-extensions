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

// Auto-generated extension model for @swamp/azure/chaos/experiment-execution-detail
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Chaos/experiments/executionDetails.
 *
 * Get an execution detail of a Experiment resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/experiments/{experimentName}/executionDetails/{executionDetailsId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
  },
  "list:listExecutionDetails": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/experiments/{experimentName}/executionDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Chaos",
    "resourceType": "experiments/executionDetails",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/experiments/{experimentName}/executionDetails/{executionDetailsId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "experimentName": "experimentName",
      "executionDetailsId": "name",
    },
    "knownApiVersions": [
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ExperimentExecutionActionTargetDetailsError = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message").nullish(),
});

const ExperimentExecutionActionTargetDetailsProperties = z.looseObject({
  "status": z.string().describe("The status of the execution.").nullish(),
  "target": z.string().describe("The target for the action.").nullish(),
  "targetFailedTime": z.string().describe(
    "String that represents the failed date time.",
  ).nullish(),
  "targetCompletedTime": z.string().describe(
    "String that represents the completed date time.",
  ).nullish(),
  "error": ExperimentExecutionActionTargetDetailsError.describe(
    "The error of the action.",
  ).nullish(),
});

const ActionStatus = z.looseObject({
  "actionName": z.string().describe("The name of the action status.").nullish(),
  "actionId": z.string().describe("The id of the action status.").nullish(),
  "status": z.string().describe("The status of the action.").nullish(),
  "startTime": z.string().describe(
    "String that represents the start time of the action.",
  ).nullish(),
  "endTime": z.string().describe(
    "String that represents the end time of the action.",
  ).nullish(),
  "targets": z.array(ExperimentExecutionActionTargetDetailsProperties).describe(
    "The array of targets.",
  ).nullish(),
});

const BranchStatus = z.looseObject({
  "branchName": z.string().describe("The name of the branch status.").nullish(),
  "branchId": z.string().describe("The id of the branch status.").nullish(),
  "status": z.string().describe("The status of the branch.").nullish(),
  "actions": z.array(ActionStatus).describe("The array of actions.").nullish(),
});

const StepStatus = z.looseObject({
  "stepName": z.string().describe("The name of the step.").nullish(),
  "stepId": z.string().describe("The id of the step.").nullish(),
  "status": z.string().describe("The value of the status of the step.")
    .nullish(),
  "branches": z.array(BranchStatus).describe("The array of branches.")
    .nullish(),
});

const ExperimentExecutionDetailsProperties = z.looseObject({
  "experimentId": z.string().describe("The id of the experiment.").nullish(),
  "status": z.string().describe(
    "The value of the status of the experiment execution.",
  ).nullish(),
  "failureReason": z.string().describe("The reason why the execution failed.")
    .nullish(),
  "createdDateTime": z.string().describe(
    "String that represents the created date time.",
  ).nullish(),
  "lastActionDateTime": z.string().describe(
    "String that represents the last action date time.",
  ).nullish(),
  "startDateTime": z.string().describe(
    "String that represents the start date time.",
  ).nullish(),
  "stopDateTime": z.string().describe(
    "String that represents the stop date time.",
  ).nullish(),
  "runInformation": z.looseObject({
    "steps": z.array(StepStatus).describe("The steps of the experiment run.")
      .nullish(),
  }).describe("The information of the experiment run.").nullish(),
});

const ExperimentExecutionDetails = z.looseObject({
  "type": z.string().describe("String of the resource type.").nullish(),
  "id": z.string().describe("String of the fully qualified resource ID.")
    .nullish(),
  "name": z.string().describe("String of the resource name.").nullish(),
  "properties": ExperimentExecutionDetailsProperties.describe(
    "The properties of the experiment execution details.",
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
  "experimentName": z.string().describe("Path parameter experimentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the experiment-execution-detail (path parameter executionDetailsId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Chaos/experiments/executionDetails. Registered at `@swamp/azure/chaos/experiment-execution-detail`. */
export const model = {
  type: "@swamp/azure/chaos/experiment-execution-detail",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, experimentName, name",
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
        "Microsoft.Chaos/experiments/executionDetails as last read from Azure",
      schema: ExperimentExecutionDetails,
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
        "A experiment-execution-detail found by list, named from its ARM ID",
      schema: ExperimentExecutionDetails,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get an execution detail of a Experiment resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the experiment-execution-detail is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List experiment-execution-detail resources; each is stored as an item named from its ARM ID. Operations: listExecutionDetails.",
      arguments: z.object({
        listOperation: z.enum(["listExecutionDetails"]).default(
          "listExecutionDetails",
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
