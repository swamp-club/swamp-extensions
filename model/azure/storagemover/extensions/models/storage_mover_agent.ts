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

// Auto-generated extension model for @swamp/azure/storagemover/storage-mover-agent
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageMover/storageMovers/agents.
 *
 * The Agent resource.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/agents/{agentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/agents/{agentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/agents/{agentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/agents/{agentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/agents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageMover",
    "resourceType": "storageMovers/agents",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageMover/storageMovers/{storageMoverName}/agents/{agentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storageMoverName": "storageMoverName",
      "agentName": "name",
    },
    "knownApiVersions": [
      "2026-05-01",
      "2025-12-01",
      "2025-08-01",
      "2025-07-01",
      "2024-07-01",
      "2023-10-01",
      "2023-07-01-preview",
      "2023-03-01",
      "2022-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-07-01",
        null,
      ],
      [
        "properties",
        "2023-03-01",
        null,
      ],
      [
        "properties.description",
        "2023-03-01",
        null,
      ],
      [
        "properties.arcResourceId",
        "2023-03-01",
        null,
      ],
      [
        "properties.arcVmUuid",
        "2023-03-01",
        null,
      ],
      [
        "properties.uploadLimitSchedule",
        "2024-07-01",
        null,
      ],
      [
        "properties.uploadLimitSchedule.weeklyRecurrences",
        "2024-07-01",
        null,
      ],
      [
        "properties.uploadLimitSchedule.weeklyRecurrences[].startTime",
        "2024-07-01",
        null,
      ],
      [
        "properties.uploadLimitSchedule.weeklyRecurrences[].startTime.hour",
        "2024-07-01",
        null,
      ],
      [
        "properties.uploadLimitSchedule.weeklyRecurrences[].startTime.minute",
        "2024-07-01",
        null,
      ],
      [
        "properties.uploadLimitSchedule.weeklyRecurrences[].endTime",
        "2024-07-01",
        null,
      ],
      [
        "properties.uploadLimitSchedule.weeklyRecurrences[].endTime.hour",
        "2024-07-01",
        null,
      ],
      [
        "properties.uploadLimitSchedule.weeklyRecurrences[].endTime.minute",
        "2024-07-01",
        null,
      ],
      [
        "properties.uploadLimitSchedule.weeklyRecurrences[].days",
        "2024-07-01",
        null,
      ],
      [
        "properties.uploadLimitSchedule.weeklyRecurrences[].limitInMbps",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TimeInput = z.object({
  "hour": z.number().int().describe(
    "The hour element of the time. Allowed values range from 0 (start of the selected day) to 24 (end of the selected day). Hour value 24 cannot be combined with any other minute value but 0.",
  ),
  "minute": z.union([z.number().int(), z.literal(0), z.literal(30)]).describe(
    "The minute element of the time. Allowed values are 0 and 30. If not specified, its value defaults to 0.",
  ).nullish(),
});

const UploadLimitWeeklyRecurrenceInput = z.object({
  "startTime": TimeInput.describe(
    "The start time of the schedule recurrence. Full hour and 30-minute intervals are supported.",
  ),
  "endTime": TimeInput.describe(
    "The end time of the schedule recurrence. Full hour and 30-minute intervals are supported.",
  ),
  "days": z.array(
    z.enum([
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ]),
  ).describe(
    "The set of days of week for the schedule recurrence. A day must not be specified more than once in a recurrence.",
  ),
  "limitInMbps": z.number().int().describe(
    "The WAN-link upload bandwidth (maximum data transfer rate) in megabits per second. Value of 0 indicates no throughput is allowed and any running migration job is effectively paused for the duration of this recurrence. Only data plane operations are governed by this limit. Control plane operations ensure seamless functionality. The agent may exceed this limit with control messages, if necessary.",
  ),
});

const UploadLimitScheduleInput = z.object({
  "weeklyRecurrences": z.array(UploadLimitWeeklyRecurrenceInput).describe(
    "The set of weekly repeating recurrences of the WAN-link upload limit schedule.",
  ).nullish(),
});

const TimeCreate: z.ZodType = z.object({
  "hour": z.number().int().nullish(),
  "minute": z.union([z.number().int(), z.literal(0), z.literal(30)]).nullish(),
});

const UploadLimitWeeklyRecurrenceCreate: z.ZodType = z.object({
  "startTime": TimeCreate.nullish(),
  "endTime": TimeCreate.nullish(),
  "days": z.array(z.string()).nullish(),
  "limitInMbps": z.number().int().nullish(),
});

const UploadLimitScheduleCreate: z.ZodType = z.object({
  "weeklyRecurrences": z.array(UploadLimitWeeklyRecurrenceCreate).nullish(),
});

const AgentPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "arcResourceId": z.string().nullish(),
  "arcVmUuid": z.string().nullish(),
  "uploadLimitSchedule": UploadLimitScheduleCreate.nullish(),
});

const TimeUpdate: z.ZodType = z.object({
  "hour": z.number().int().nullish(),
  "minute": z.union([z.number().int(), z.literal(0), z.literal(30)]).nullish(),
});

const UploadLimitWeeklyRecurrenceUpdate: z.ZodType = z.object({
  "startTime": TimeUpdate.nullish(),
  "endTime": TimeUpdate.nullish(),
  "days": z.array(z.string()).nullish(),
  "limitInMbps": z.number().int().nullish(),
});

const UploadLimitScheduleUpdate: z.ZodType = z.object({
  "weeklyRecurrences": z.array(UploadLimitWeeklyRecurrenceUpdate).nullish(),
});

const AgentUpdatePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "uploadLimitSchedule": UploadLimitScheduleUpdate.nullish(),
});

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

const Time = z.looseObject({
  "hour": z.number().int().describe(
    "The hour element of the time. Allowed values range from 0 (start of the selected day) to 24 (end of the selected day). Hour value 24 cannot be combined with any other minute value but 0.",
  ).nullish(),
  "minute": z.union([z.number().int(), z.literal(0), z.literal(30)]).describe(
    "The minute element of the time. Allowed values are 0 and 30. If not specified, its value defaults to 0.",
  ).nullish(),
});

const UploadLimitWeeklyRecurrence = z.looseObject({
  "startTime": Time.describe(
    "The start time of the schedule recurrence. Full hour and 30-minute intervals are supported.",
  ).nullish(),
  "endTime": Time.describe(
    "The end time of the schedule recurrence. Full hour and 30-minute intervals are supported.",
  ).nullish(),
  "days": z.array(z.string()).describe(
    "The set of days of week for the schedule recurrence. A day must not be specified more than once in a recurrence.",
  ).nullish(),
  "limitInMbps": z.number().int().describe(
    "The WAN-link upload bandwidth (maximum data transfer rate) in megabits per second. Value of 0 indicates no throughput is allowed and any running migration job is effectively paused for the duration of this recurrence. Only data plane operations are governed by this limit. Control plane operations ensure seamless functionality. The agent may exceed this limit with control messages, if necessary.",
  ).nullish(),
});

const UploadLimitSchedule = z.looseObject({
  "weeklyRecurrences": z.array(UploadLimitWeeklyRecurrence).describe(
    "The set of weekly repeating recurrences of the WAN-link upload limit schedule.",
  ).nullish(),
});

const AgentPropertiesErrorDetails = z.looseObject({
  "code": z.string().describe("Error code reported by Agent").nullish(),
  "message": z.string().describe("Expanded description of reported error code")
    .nullish(),
});

const AgentProperties = z.looseObject({
  "description": z.string().describe("A description for the Agent.").nullish(),
  "agentVersion": z.string().describe("The Agent version.").nullish(),
  "arcResourceId": z.string().describe(
    "The fully qualified resource ID of the Hybrid Compute resource for the Agent.",
  ).nullish(),
  "arcVmUuid": z.string().describe(
    "The VM UUID of the Hybrid Compute resource for the Agent.",
  ).nullish(),
  "agentStatus": z.string().describe("The Agent status.").nullish(),
  "lastStatusUpdate": z.string().describe(
    "The last updated time of the Agent status.",
  ).nullish(),
  "localIPAddress": z.string().describe(
    "Local IP address reported by the Agent.",
  ).nullish(),
  "memoryInMB": z.number().int().describe(
    "Available memory reported by the Agent, in MB.",
  ).nullish(),
  "numberOfCores": z.number().int().describe(
    "Available compute cores reported by the Agent.",
  ).nullish(),
  "uptimeInSeconds": z.number().int().describe(
    "Uptime of the Agent in seconds.",
  ).nullish(),
  "timeZone": z.string().describe(
    "The agent's local time zone represented in Windows format.",
  ).nullish(),
  "uploadLimitSchedule": UploadLimitSchedule.describe(
    "The WAN-link upload limit schedule that applies to any Job Run the agent executes. Data plane operations (migrating files) are affected. Control plane operations ensure seamless migration functionality and are not limited by this schedule. The schedule is interpreted with the agent's local time.",
  ).nullish(),
  "errorDetails": AgentPropertiesErrorDetails.nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of this resource.",
  ).nullish(),
});

const Agent = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Agent resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AgentProperties.nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AgentPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AgentUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "storageMoverName": z.string().describe("Path parameter storageMoverName.")
    .optional(),
  "name": z.string().describe(
    "Name of the storage-mover-agent (path parameter agentName).",
  ).optional(),
  "properties": z.object({
    "description": z.string().describe("A description for the Agent.")
      .nullish(),
    "arcResourceId": z.string().describe(
      "The fully qualified resource ID of the Hybrid Compute resource for the Agent. Set at create; cannot change.",
    ).nullish(),
    "arcVmUuid": z.string().describe(
      "The VM UUID of the Hybrid Compute resource for the Agent. Set at create; cannot change.",
    ).nullish(),
    "uploadLimitSchedule": UploadLimitScheduleInput.describe(
      "The WAN-link upload limit schedule that applies to any Job Run the agent executes. Data plane operations (migrating files) are affected. Control plane operations ensure seamless migration functionality and are not limited by this schedule. The schedule is interpreted with the agent's local time.",
    ).nullish(),
  }).nullish(),
});

/** Swamp extension model for Microsoft.StorageMover/storageMovers/agents. Registered at `@swamp/azure/storagemover/storage-mover-agent`. */
export const model = {
  type: "@swamp/azure/storagemover/storage-mover-agent",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, storageMoverName, name, properties",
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
        "Microsoft.StorageMover/storageMovers/agents as last read from Azure",
      schema: Agent,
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
      description: "A storage-mover-agent found by list, named from its ARM ID",
      schema: Agent,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-mover-agent, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an Agent resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-mover-agent is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Creates or updates an Agent resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an Agent resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-mover-agent resources; each is stored as an item named from its ARM ID. Operations: list.",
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
