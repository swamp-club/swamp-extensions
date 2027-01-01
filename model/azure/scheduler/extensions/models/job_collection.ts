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

// Auto-generated extension model for @swamp/azure/scheduler/job-collection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Scheduler/jobCollections.
 *
 * Gets a job collection.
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
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Scheduler/jobCollections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "disable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}/disable",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
  "enable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}/enable",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Scheduler",
    "resourceType": "jobCollections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scheduler/jobCollections/{jobCollectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "jobCollectionName": "name",
    },
    "knownApiVersions": [
      "2016-03-01",
      "2016-01-01",
      "2014-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2016-01-01",
        null,
      ],
      [
        "location",
        "2016-01-01",
        null,
      ],
      [
        "tags",
        "2016-01-01",
        null,
      ],
      [
        "properties",
        "2016-01-01",
        null,
      ],
      [
        "properties.sku",
        "2016-01-01",
        null,
      ],
      [
        "properties.sku.name",
        "2016-01-01",
        null,
      ],
      [
        "properties.state",
        "2016-01-01",
        null,
      ],
      [
        "properties.quota",
        "2016-01-01",
        null,
      ],
      [
        "properties.quota.maxJobCount",
        "2016-01-01",
        null,
      ],
      [
        "properties.quota.maxJobOccurrence",
        "2016-01-01",
        null,
      ],
      [
        "properties.quota.maxRecurrence",
        "2016-01-01",
        null,
      ],
      [
        "properties.quota.maxRecurrence.frequency",
        "2016-01-01",
        null,
      ],
      [
        "properties.quota.maxRecurrence.interval",
        "2016-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.enum(["Standard", "Free", "P10Premium", "P20Premium"]).describe(
    "Gets or set the SKU.",
  ).nullish(),
});

const JobMaxRecurrenceInput = z.object({
  "frequency": z.enum(["Minute", "Hour", "Day", "Week", "Month"]).describe(
    "Gets or sets the frequency of recurrence (second, minute, hour, day, week, month).",
  ).nullish(),
  "interval": z.number().int().describe(
    "Gets or sets the interval between retries.",
  ).nullish(),
});

const JobCollectionQuotaInput = z.object({
  "maxJobCount": z.number().int().describe("Gets or set the maximum job count.")
    .nullish(),
  "maxJobOccurrence": z.number().int().describe(
    "Gets or sets the maximum job occurrence.",
  ).nullish(),
  "maxRecurrence": JobMaxRecurrenceInput.describe(
    "Gets or set the maximum recurrence.",
  ).nullish(),
});

const JobCollectionPropertiesInput = z.object({
  "sku": SkuInput.describe("Gets or sets the SKU.").nullish(),
  "state": z.enum(["Enabled", "Disabled", "Suspended", "Deleted"]).describe(
    "Gets or sets the state.",
  ).nullish(),
  "quota": JobCollectionQuotaInput.describe(
    "Gets or sets the job collection quota.",
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const JobMaxRecurrenceCreate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "interval": z.number().int().nullish(),
});

const JobCollectionQuotaCreate: z.ZodType = z.object({
  "maxJobCount": z.number().int().nullish(),
  "maxJobOccurrence": z.number().int().nullish(),
  "maxRecurrence": JobMaxRecurrenceCreate.nullish(),
});

const JobCollectionPropertiesCreate: z.ZodType = z.object({
  "sku": SkuCreate.nullish(),
  "state": z.string().nullish(),
  "quota": JobCollectionQuotaCreate.nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const JobMaxRecurrenceUpdate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "interval": z.number().int().nullish(),
});

const JobCollectionQuotaUpdate: z.ZodType = z.object({
  "maxJobCount": z.number().int().nullish(),
  "maxJobOccurrence": z.number().int().nullish(),
  "maxRecurrence": JobMaxRecurrenceUpdate.nullish(),
});

const JobCollectionPropertiesUpdate: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
  "state": z.string().nullish(),
  "quota": JobCollectionQuotaUpdate.nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Gets or set the SKU.").nullish(),
});

const JobMaxRecurrence = z.looseObject({
  "frequency": z.string().describe(
    "Gets or sets the frequency of recurrence (second, minute, hour, day, week, month).",
  ).nullish(),
  "interval": z.number().int().describe(
    "Gets or sets the interval between retries.",
  ).nullish(),
});

const JobCollectionQuota = z.looseObject({
  "maxJobCount": z.number().int().describe("Gets or set the maximum job count.")
    .nullish(),
  "maxJobOccurrence": z.number().int().describe(
    "Gets or sets the maximum job occurrence.",
  ).nullish(),
  "maxRecurrence": JobMaxRecurrence.describe(
    "Gets or set the maximum recurrence.",
  ).nullish(),
});

const JobCollectionProperties = z.looseObject({
  "sku": Sku.describe("Gets or sets the SKU.").nullish(),
  "state": z.string().describe("Gets or sets the state.").nullish(),
  "quota": JobCollectionQuota.describe("Gets or sets the job collection quota.")
    .nullish(),
});

const JobCollectionDefinition = z.looseObject({
  "id": z.string().describe("Gets the job collection resource identifier.")
    .nullish(),
  "type": z.string().describe("Gets the job collection resource type.")
    .nullish(),
  "name": z.string().describe("Gets or sets the job collection resource name.")
    .nullish(),
  "location": z.string().describe("Gets or sets the storage account location.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the tags.",
  ).nullish(),
  "properties": JobCollectionProperties.describe(
    "Gets or sets the job collection properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": JobCollectionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": JobCollectionPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "name": z.string().describe(
    "Name of the job-collection (path parameter jobCollectionName).",
  ).optional(),
  "location": z.string().describe("Gets or sets the storage account location.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the tags.",
  ).nullish(),
  "properties": JobCollectionPropertiesInput.describe(
    "Gets or sets the job collection properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Scheduler/jobCollections. Registered at `@swamp/azure/scheduler/job-collection`. */
export const model = {
  type: "@swamp/azure/scheduler/job-collection",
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
      description: "Microsoft.Scheduler/jobCollections as last read from Azure",
      schema: JobCollectionDefinition,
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
      description: "A job-collection found by list, named from its ARM ID",
      schema: JobCollectionDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the job-collection, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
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
      description: "Gets a job collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the job-collection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patches an existing job collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a job collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List job-collection resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "disable": {
      description: "Disables all of the jobs in the job collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["disable"], "disable", args, true),
    },
    "enable": {
      description: "Enables all of the jobs in the job collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["enable"], "enable", args, true),
    },
  },
};
