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

// Auto-generated extension model for @swamp/azure/datafactory/factory-trigger
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataFactory/factories/triggers.
 *
 * Trigger resource type.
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
  dropKeys,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "headers": [
      {
        "arg": "if-none-match",
        "wire": "if-none-match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}",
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
  "list:listByFactory": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers",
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
  "subscribeToEvents": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/subscribeToEvents",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "getEventSubscriptionStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/getEventSubscriptionStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "unsubscribeFromEvents": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/unsubscribeFromEvents",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "rerun": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerRuns/{runId}/rerun",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
    ],
    "pathArgs": {
      "runId": "runId",
    },
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerRuns/{runId}/cancel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
    ],
    "pathArgs": {
      "runId": "runId",
    },
  },
  "listRuns": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerruns",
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
      "2017-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataFactory",
    "resourceType": "factories/triggers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "factoryName": "factoryName",
      "triggerName": "name",
    },
    "knownApiVersions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2018-06-01",
        null,
      ],
      [
        "properties",
        "2018-06-01",
        null,
      ],
      [
        "properties.type",
        "2018-06-01",
        null,
      ],
      [
        "properties.description",
        "2018-06-01",
        null,
      ],
      [
        "properties.annotations",
        "2018-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TriggerInput = z.looseObject({
  "type": z.string().describe("Trigger type."),
  "description": z.string().describe("Trigger description.").nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the trigger.",
  ).nullish(),
});

const PipelineReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "name": z.string().nullish(),
});

const TriggerPipelineReferenceCreate: z.ZodType = z.object({
  "pipelineReference": PipelineReferenceCreate.nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const MultiplePipelineTriggerCreate: z.ZodType = z.preprocess(
  dropKeys(["runtimeState"]),
  z.looseObject({
    "type": z.literal("MultiplePipelineTrigger"),
    "description": z.string().nullish(),
    "annotations": z.array(z.unknown()).nullish(),
    "pipelines": z.array(TriggerPipelineReferenceCreate).nullish(),
  }),
);

const RecurrenceScheduleOccurrenceCreate: z.ZodType = z.looseObject({
  "day": z.string().nullish(),
  "occurrence": z.number().int().nullish(),
});

const RecurrenceScheduleCreate: z.ZodType = z.looseObject({
  "minutes": z.array(z.number().int()).nullish(),
  "hours": z.array(z.number().int()).nullish(),
  "weekDays": z.array(z.string()).nullish(),
  "monthDays": z.array(z.number().int()).nullish(),
  "monthlyOccurrences": z.array(RecurrenceScheduleOccurrenceCreate).nullish(),
});

const ScheduleTriggerRecurrenceCreate: z.ZodType = z.looseObject({
  "frequency": z.string().nullish(),
  "interval": z.number().int().nullish(),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "schedule": RecurrenceScheduleCreate.nullish(),
});

const ScheduleTriggerTypePropertiesCreate: z.ZodType = z.object({
  "recurrence": ScheduleTriggerRecurrenceCreate.nullish(),
});

const ScheduleTriggerCreate: z.ZodType = z.preprocess(
  dropKeys(["runtimeState"]),
  z.looseObject({
    "type": z.literal("ScheduleTrigger"),
    "description": z.string().nullish(),
    "annotations": z.array(z.unknown()).nullish(),
    "pipelines": z.array(TriggerPipelineReferenceCreate).nullish(),
    "typeProperties": ScheduleTriggerTypePropertiesCreate.nullish(),
  }),
);

const LinkedServiceReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const BlobTriggerTypePropertiesCreate: z.ZodType = z.object({
  "folderPath": z.string().nullish(),
  "maxConcurrency": z.number().int().nullish(),
  "linkedService": LinkedServiceReferenceCreate.nullish(),
});

const BlobTriggerCreate: z.ZodType = z.preprocess(
  dropKeys(["runtimeState"]),
  z.looseObject({
    "type": z.literal("BlobTrigger"),
    "description": z.string().nullish(),
    "annotations": z.array(z.unknown()).nullish(),
    "pipelines": z.array(TriggerPipelineReferenceCreate).nullish(),
    "typeProperties": BlobTriggerTypePropertiesCreate.nullish(),
  }),
);

const BlobEventsTriggerTypePropertiesCreate: z.ZodType = z.object({
  "blobPathBeginsWith": z.string().nullish(),
  "blobPathEndsWith": z.string().nullish(),
  "ignoreEmptyBlobs": z.boolean().nullish(),
  "events": z.array(z.string()).nullish(),
  "scope": z.string().nullish(),
});

const BlobEventsTriggerCreate: z.ZodType = z.preprocess(
  dropKeys(["runtimeState"]),
  z.looseObject({
    "type": z.literal("BlobEventsTrigger"),
    "description": z.string().nullish(),
    "annotations": z.array(z.unknown()).nullish(),
    "pipelines": z.array(TriggerPipelineReferenceCreate).nullish(),
    "typeProperties": BlobEventsTriggerTypePropertiesCreate.nullish(),
  }),
);

const CustomEventsTriggerTypePropertiesCreate: z.ZodType = z.object({
  "subjectBeginsWith": z.string().nullish(),
  "subjectEndsWith": z.string().nullish(),
  "events": z.array(z.unknown()).nullish(),
  "scope": z.string().nullish(),
});

const CustomEventsTriggerCreate: z.ZodType = z.preprocess(
  dropKeys(["runtimeState"]),
  z.looseObject({
    "type": z.literal("CustomEventsTrigger"),
    "description": z.string().nullish(),
    "annotations": z.array(z.unknown()).nullish(),
    "pipelines": z.array(TriggerPipelineReferenceCreate).nullish(),
    "typeProperties": CustomEventsTriggerTypePropertiesCreate.nullish(),
  }),
);

const RetryPolicyCreate: z.ZodType = z.object({
  "count": z.unknown().nullish(),
  "intervalInSeconds": z.number().int().nullish(),
});

const TriggerReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
});

const TriggerDependencyReferenceCreate: z.ZodType = z.object({
  "type": z.literal("TriggerDependencyReference"),
  "referenceTrigger": TriggerReferenceCreate.nullish(),
});

const TumblingWindowTriggerDependencyReferenceCreate: z.ZodType = z.object({
  "type": z.literal("TumblingWindowTriggerDependencyReference"),
  "referenceTrigger": TriggerReferenceCreate.nullish(),
  "offset": z.string().nullish(),
  "size": z.string().nullish(),
});

const SelfDependencyTumblingWindowTriggerReferenceCreate: z.ZodType = z.object({
  "type": z.literal("SelfDependencyTumblingWindowTriggerReference"),
  "offset": z.string().nullish(),
  "size": z.string().nullish(),
});

const DependencyReferenceCreate: z.ZodType = z.union([
  TriggerDependencyReferenceCreate,
  TumblingWindowTriggerDependencyReferenceCreate,
  SelfDependencyTumblingWindowTriggerReferenceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const TumblingWindowTriggerTypePropertiesCreate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "interval": z.number().int().nullish(),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "delay": z.unknown().nullish(),
  "maxConcurrency": z.number().int().nullish(),
  "retryPolicy": RetryPolicyCreate.nullish(),
  "dependsOn": z.array(DependencyReferenceCreate).nullish(),
});

const TumblingWindowTriggerCreate: z.ZodType = z.preprocess(
  dropKeys(["runtimeState"]),
  z.looseObject({
    "type": z.literal("TumblingWindowTrigger"),
    "description": z.string().nullish(),
    "annotations": z.array(z.unknown()).nullish(),
    "pipeline": TriggerPipelineReferenceCreate.nullish(),
    "typeProperties": TumblingWindowTriggerTypePropertiesCreate.nullish(),
  }),
);

const RerunTumblingWindowTriggerTypePropertiesCreate: z.ZodType = z.object({
  "parentTrigger": z.unknown().nullish(),
  "requestedStartTime": z.string().nullish(),
  "requestedEndTime": z.string().nullish(),
  "rerunConcurrency": z.number().int().nullish(),
});

const RerunTumblingWindowTriggerCreate: z.ZodType = z.preprocess(
  dropKeys(["runtimeState"]),
  z.looseObject({
    "type": z.literal("RerunTumblingWindowTrigger"),
    "description": z.string().nullish(),
    "annotations": z.array(z.unknown()).nullish(),
    "typeProperties": RerunTumblingWindowTriggerTypePropertiesCreate.nullish(),
  }),
);

const ChainingTriggerTypePropertiesCreate: z.ZodType = z.object({
  "dependsOn": z.array(PipelineReferenceCreate).nullish(),
  "runDimension": z.string().nullish(),
});

const ChainingTriggerCreate: z.ZodType = z.preprocess(
  dropKeys(["runtimeState"]),
  z.looseObject({
    "type": z.literal("ChainingTrigger"),
    "description": z.string().nullish(),
    "annotations": z.array(z.unknown()).nullish(),
    "pipeline": TriggerPipelineReferenceCreate.nullish(),
    "typeProperties": ChainingTriggerTypePropertiesCreate.nullish(),
  }),
);

const TriggerCreate: z.ZodType = z.union([
  MultiplePipelineTriggerCreate,
  ScheduleTriggerCreate,
  BlobTriggerCreate,
  BlobEventsTriggerCreate,
  CustomEventsTriggerCreate,
  TumblingWindowTriggerCreate,
  RerunTumblingWindowTriggerCreate,
  ChainingTriggerCreate,
  z.preprocess(
    dropKeys(["runtimeState"]),
    z.looseObject({
      "type": z.string().nullish(),
      "description": z.string().nullish(),
      "annotations": z.array(z.unknown()).nullish(),
    }),
  ),
]);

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

const Trigger = z.looseObject({
  "type": z.string().describe("Trigger type.").nullish(),
  "description": z.string().describe("Trigger description.").nullish(),
  "runtimeState": z.string().describe(
    "Indicates if trigger is running or not. Updated when Start/Stop APIs are called on the Trigger.",
  ).nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the trigger.",
  ).nullish(),
});

const TriggerResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The trigger name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": Trigger.describe("Properties of the trigger.").nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": TriggerCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
    "Name of the factory-trigger (path parameter triggerName).",
  ).optional(),
  "properties": TriggerInput.describe("Properties of the trigger.").nullish(),
});

/** Swamp extension model for Microsoft.DataFactory/factories/triggers. Registered at `@swamp/azure/datafactory/factory-trigger`. */
export const model = {
  type: "@swamp/azure/datafactory/factory-trigger",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listRuns",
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
        "Microsoft.DataFactory/factories/triggers as last read from Azure",
      schema: TriggerResource,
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
      description: "A factory-trigger found by list, named from its ARM ID",
      schema: TriggerResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the factory-trigger, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "if-match": z.string().describe(
          "ETag of the trigger entity.  Should only be specified for update, for which it should match existing entity or can be * for unconditional update.",
        ).optional(),
      }),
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
      description: "Gets a trigger.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the trigger entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the factory-trigger is gone.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the trigger entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a trigger.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List factory-trigger resources; each is stored as an item named from its ARM ID. Operations: listByFactory.",
      arguments: z.object({
        listOperation: z.enum(["listByFactory"]).default("listByFactory")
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
    "subscribeToEvents": {
      description: "Subscribe event trigger to events.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["subscribeToEvents"],
          "subscribeToEvents",
          args,
          true,
        ),
    },
    "getEventSubscriptionStatus": {
      description: "Get a trigger's event subscription status.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getEventSubscriptionStatus"],
          "getEventSubscriptionStatus",
          args,
          false,
        ),
    },
    "unsubscribeFromEvents": {
      description: "Unsubscribe event trigger from events.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unsubscribeFromEvents"],
          "unsubscribeFromEvents",
          args,
          true,
        ),
    },
    "start": {
      description: "Starts a trigger.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops a trigger.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "rerun": {
      description: "Rerun single trigger instance by runId.",
      arguments: z.object({
        "runId": z.string().describe("Path parameter runId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["rerun"], "rerun", args, true),
    },
    "cancel": {
      description: "Cancel a single trigger instance by runId.",
      arguments: z.object({
        "runId": z.string().describe("Path parameter runId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "listRuns": {
      description: "List trigger runs.",
      arguments: z.object({
        "startTime": z.string().describe("Start time for trigger runs."),
        "endTime": z.string().describe("End time for trigger runs."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["listRuns"], "listRuns", args, false),
    },
  },
};
