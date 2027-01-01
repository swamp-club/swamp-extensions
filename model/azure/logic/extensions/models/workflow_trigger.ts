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

// Auto-generated extension model for @swamp/azure/logic/workflow-trigger
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/workflows/triggers.
 *
 * Gets a workflow trigger.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/triggers/{triggerName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/triggers",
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
    ],
  },
  "listCallbackUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/triggers/{triggerName}/listCallbackUrl",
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
  "reset": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/triggers/{triggerName}/reset",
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
  "run": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/triggers/{triggerName}/run",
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
  "setState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/triggers/{triggerName}/setState",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "source",
        "wire": "source",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
  "getSchemaJson": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/triggers/{triggerName}/schemas/json",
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
    "resourceType": "workflows/triggers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/workflows/{workflowName}/triggers/{triggerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workflowName": "workflowName",
      "triggerName": "name",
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

const WorkflowTriggerReferenceInput = z.object({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("The workflow trigger resource reference name.")
    .nullish(),
  "flowName": z.string().describe("The workflow name.").nullish(),
  "triggerName": z.string().describe("The workflow trigger name.").nullish(),
});

const RecurrenceScheduleOccurrence = z.looseObject({
  "day": z.string().describe("The day of the week.").nullish(),
  "occurrence": z.number().int().describe("The occurrence.").nullish(),
});

const RecurrenceSchedule = z.looseObject({
  "minutes": z.array(z.number().int()).describe("The minutes.").nullish(),
  "hours": z.array(z.number().int()).describe("The hours.").nullish(),
  "weekDays": z.array(z.string()).describe("The days of the week.").nullish(),
  "monthDays": z.array(z.number().int()).describe("The month days.").nullish(),
  "monthlyOccurrences": z.array(RecurrenceScheduleOccurrence).describe(
    "The monthly occurrences.",
  ).nullish(),
});

const WorkflowTriggerRecurrence = z.looseObject({
  "frequency": z.string().describe("The frequency.").nullish(),
  "interval": z.number().int().describe("The interval.").nullish(),
  "startTime": z.string().describe("The start time.").nullish(),
  "endTime": z.string().describe("The end time.").nullish(),
  "timeZone": z.string().describe("The time zone.").nullish(),
  "schedule": RecurrenceSchedule.describe("The recurrence schedule.").nullish(),
});

const ResourceReference = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
});

const WorkflowTriggerProperties = z.looseObject({
  "provisioningState": z.string().describe("Gets the provisioning state.")
    .nullish(),
  "createdTime": z.string().describe("Gets the created time.").nullish(),
  "changedTime": z.string().describe("Gets the changed time.").nullish(),
  "state": z.string().describe("Gets the state.").nullish(),
  "status": z.string().describe("Gets the status.").nullish(),
  "lastExecutionTime": z.string().describe("Gets the last execution time.")
    .nullish(),
  "nextExecutionTime": z.string().describe("Gets the next execution time.")
    .nullish(),
  "recurrence": WorkflowTriggerRecurrence.describe(
    "Gets the workflow trigger recurrence.",
  ).nullish(),
  "workflow": ResourceReference.describe("Gets the reference to workflow.")
    .nullish(),
});

const WorkflowTrigger = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "properties": WorkflowTriggerProperties.describe(
    "The workflow trigger properties.",
  ).nullish(),
  "name": z.string().describe("Gets the workflow trigger name.").nullish(),
  "type": z.string().describe("Gets the workflow trigger type.").nullish(),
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
    "Name of the workflow-trigger (path parameter triggerName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Logic/workflows/triggers. Registered at `@swamp/azure/logic/workflow-trigger`. */
export const model = {
  type: "@swamp/azure/logic/workflow-trigger",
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
      description: "Methods added: getSchemaJson",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
      description: "Microsoft.Logic/workflows/triggers as last read from Azure",
      schema: WorkflowTrigger,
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
      description: "A workflow-trigger found by list, named from its ARM ID",
      schema: WorkflowTrigger,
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
    get: {
      description: "Gets a workflow trigger.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workflow-trigger is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List workflow-trigger resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of items to be included in the result.",
        ).optional(),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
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
    "listCallbackUrl": {
      description: "Get the callback URL for a workflow trigger.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCallbackUrl"],
          "listCallbackUrl",
          args,
          false,
          "secretResult",
        ),
    },
    "reset": {
      description: "Resets a workflow trigger.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reset"], "reset", args, true),
    },
    "run": {
      description: "Runs a workflow trigger.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["run"], "run", args, true),
    },
    "setState": {
      description: "Sets the state of a workflow trigger.",
      arguments: z.object({
        "source": WorkflowTriggerReferenceInput.describe("The source.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["setState"], "setState", args, true),
    },
    "getSchemaJson": {
      description: "Get the trigger schema as JSON.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSchemaJson"],
          "getSchemaJson",
          args,
          false,
        ),
    },
  },
};
