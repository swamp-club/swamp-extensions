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

// Auto-generated extension model for @swamp/azure/logic/integration-account-batch-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/integrationAccounts/batchConfigurations.
 *
 * Get a batch configuration for an integration account.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/batchConfigurations/{batchConfigurationName}",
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/batchConfigurations/{batchConfigurationName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/batchConfigurations/{batchConfigurationName}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/batchConfigurations",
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
    "resourceType": "integrationAccounts/batchConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/batchConfigurations/{batchConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "integrationAccountName": "integrationAccountName",
      "batchConfigurationName": "name",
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

const RecurrenceScheduleOccurrenceInput = z.object({
  "day": z.enum([
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ]).describe("The day of the week.").nullish(),
  "occurrence": z.number().int().describe("The occurrence.").nullish(),
});

const RecurrenceScheduleInput = z.object({
  "minutes": z.array(z.number().int()).describe("The minutes.").nullish(),
  "hours": z.array(z.number().int()).describe("The hours.").nullish(),
  "weekDays": z.array(
    z.enum([
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ]),
  ).describe("The days of the week.").nullish(),
  "monthDays": z.array(z.number().int()).describe("The month days.").nullish(),
  "monthlyOccurrences": z.array(RecurrenceScheduleOccurrenceInput).describe(
    "The monthly occurrences.",
  ).nullish(),
});

const WorkflowTriggerRecurrenceInput = z.object({
  "frequency": z.string().describe(
    "The frequency. Known values: NotSpecified, Second, Minute, Hour, Day, Week, Month, Year.",
  ).nullish(),
  "interval": z.number().int().describe("The interval.").nullish(),
  "startTime": z.string().describe("The start time.").nullish(),
  "endTime": z.string().describe("The end time.").nullish(),
  "timeZone": z.string().describe("The time zone.").nullish(),
  "schedule": RecurrenceScheduleInput.describe("The recurrence schedule.")
    .nullish(),
});

const BatchReleaseCriteriaInput = z.object({
  "messageCount": z.number().int().describe("The message count.").nullish(),
  "batchSize": z.number().int().describe("The batch size in bytes.").nullish(),
  "recurrence": WorkflowTriggerRecurrenceInput.describe("The recurrence.")
    .nullish(),
});

const BatchConfigurationPropertiesInput = z.object({
  "createdTime": z.string().describe("The created time.").nullish(),
  "changedTime": z.string().describe("The changed time.").nullish(),
  "metadata": z.unknown().nullish(),
  "batchGroupName": z.string().describe("The name of the batch group."),
  "releaseCriteria": BatchReleaseCriteriaInput.describe(
    "The batch release criteria.",
  ),
});

const RecurrenceScheduleOccurrenceCreate: z.ZodType = z.object({
  "day": z.string().nullish(),
  "occurrence": z.number().int().nullish(),
});

const RecurrenceScheduleCreate: z.ZodType = z.object({
  "minutes": z.array(z.number().int()).nullish(),
  "hours": z.array(z.number().int()).nullish(),
  "weekDays": z.array(z.string()).nullish(),
  "monthDays": z.array(z.number().int()).nullish(),
  "monthlyOccurrences": z.array(RecurrenceScheduleOccurrenceCreate).nullish(),
});

const WorkflowTriggerRecurrenceCreate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "interval": z.number().int().nullish(),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "schedule": RecurrenceScheduleCreate.nullish(),
});

const BatchReleaseCriteriaCreate: z.ZodType = z.object({
  "messageCount": z.number().int().nullish(),
  "batchSize": z.number().int().nullish(),
  "recurrence": WorkflowTriggerRecurrenceCreate.nullish(),
});

const BatchConfigurationPropertiesCreate: z.ZodType = z.object({
  "createdTime": z.string().nullish(),
  "changedTime": z.string().nullish(),
  "metadata": z.unknown().nullish(),
  "batchGroupName": z.string().nullish(),
  "releaseCriteria": BatchReleaseCriteriaCreate.nullish(),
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

const BatchReleaseCriteria = z.looseObject({
  "messageCount": z.number().int().describe("The message count.").nullish(),
  "batchSize": z.number().int().describe("The batch size in bytes.").nullish(),
  "recurrence": WorkflowTriggerRecurrence.describe("The recurrence.").nullish(),
});

const BatchConfigurationProperties = z.looseObject({
  "createdTime": z.string().describe("The created time.").nullish(),
  "changedTime": z.string().describe("The changed time.").nullish(),
  "metadata": z.unknown().nullish(),
  "batchGroupName": z.string().describe("The name of the batch group.")
    .nullish(),
  "releaseCriteria": BatchReleaseCriteria.describe(
    "The batch release criteria.",
  ).nullish(),
});

const BatchConfiguration = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": BatchConfigurationProperties.describe(
    "The batch configuration properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": BatchConfigurationPropertiesCreate.nullish(),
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
  "integrationAccountName": z.string().describe(
    "Path parameter integrationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the integration-account-batch-configuration (path parameter batchConfigurationName).",
  ).optional(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": BatchConfigurationPropertiesInput.describe(
    "The batch configuration properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Logic/integrationAccounts/batchConfigurations. Registered at `@swamp/azure/logic/integration-account-batch-configuration`. */
export const model = {
  type: "@swamp/azure/logic/integration-account-batch-configuration",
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
        "Microsoft.Logic/integrationAccounts/batchConfigurations as last read from Azure",
      schema: BatchConfiguration,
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
        "A integration-account-batch-configuration found by list, named from its ARM ID",
      schema: BatchConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the integration-account-batch-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a batch configuration for an integration account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the integration-account-batch-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a batch configuration for an integration account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List integration-account-batch-configuration resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
