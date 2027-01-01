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

// Auto-generated extension model for @swamp/azure/compute-admin/location-diskmigrationjob
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute.Admin/locations/diskmigrationjobs.
 *
 * Returns the requested disk migration job.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/diskmigrationjobs/{migrationId}",
    "lro": false,
    "query": [
      {
        "arg": "targetShare",
        "wire": "targetShare",
      },
      {
        "arg": "targetScaleUnit",
        "wire": "targetScaleUnit",
      },
      {
        "arg": "targetVolumeLabel",
        "wire": "targetVolumeLabel",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-09-01",
      "2021-04-01",
      "2018-07-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/diskmigrationjobs/{migrationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-09-01",
      "2021-04-01",
      "2018-07-30-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/diskmigrationjobs",
    "lro": false,
    "query": [
      {
        "arg": "status",
        "wire": "status",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-09-01",
      "2021-04-01",
      "2018-07-30-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/diskMigrationJobs/{migrationId}/cancel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-09-01",
      "2021-04-01",
      "2018-07-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute.Admin",
    "resourceType": "locations/diskmigrationjobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/diskmigrationjobs/{migrationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "migrationId": "name",
    },
    "knownApiVersions": [
      "2021-09-01",
      "2021-04-01",
      "2018-07-30-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DiskPropertiesInput = z.object({
  "diskId": z.string().describe("The disk id.").nullish(),
  "status": z.string().describe(
    "The disk status. Known values: Undefined, Unattached, Attached, Reserved, ActiveSAS, Unknown, All, Recommended, OfflineMigration, OnlineMigration.",
  ).nullish(),
  "sharePath": z.string().describe("The disk share path.").nullish(),
});

const DiskInput = z.object({
  "location": z.string().describe("Location of the resource.").nullish(),
  "properties": DiskPropertiesInput.describe("Disk properties.").nullish(),
});

const MigrationSubTaskProperties = z.looseObject({
  "migrationSubtaskStatus": z.string().describe(
    "The disk migration child task status.",
  ).nullish(),
  "reason": z.string().describe("The reason of task failure.").nullish(),
  "startTime": z.string().describe("The task start time.").nullish(),
  "endTime": z.string().describe("The task end time.").nullish(),
  "targetShare": z.string().describe("The target share of migration task.")
    .nullish(),
  "sourceShare": z.string().describe("The source share of migration task.")
    .nullish(),
  "targetDiskStateForMigration": z.string().describe("The disk status.")
    .nullish(),
  "diskId": z.string().describe("The id of disk.").nullish(),
  "progress": z.string().describe(
    "The progress of migration sub task which measures the percent of content migrated.",
  ).nullish(),
});

const MigrationSubTask = z.looseObject({
  "migrationSubTaskId": z.string().describe("The id of migration child task.")
    .nullish(),
  "properties": MigrationSubTaskProperties.describe(
    "Disk migration child task properties.",
  ).nullish(),
});

const DiskMigrationJobProperties = z.looseObject({
  "migrationId": z.string().describe("The disk migration id.").nullish(),
  "status": z.string().describe("The current status of disk migration job.")
    .nullish(),
  "subtasks": z.array(MigrationSubTask).describe(
    "The list of child migration tasks.",
  ).nullish(),
  "creationTime": z.string().describe("The job creation time.").nullish(),
  "startTime": z.string().describe("The job start time.").nullish(),
  "endTime": z.string().describe("The job end time.").nullish(),
  "targetShare": z.string().describe("The target share of migration job.")
    .nullish(),
});

const DiskMigrationJob = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "properties": DiskMigrationJobProperties.describe(
    "Disk migration properties.",
  ).nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { raw: "requestBody" };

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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-diskmigrationjob (path parameter migrationId).",
  ).optional(),
  "requestBody": z.array(DiskInput).describe("Request body, sent as is.")
    .optional(),
});

/** Swamp extension model for Microsoft.Compute.Admin/locations/diskmigrationjobs. Registered at `@swamp/azure/compute-admin/location-diskmigrationjob`. */
export const model = {
  type: "@swamp/azure/compute-admin/location-diskmigrationjob",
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
        "Microsoft.Compute.Admin/locations/diskmigrationjobs as last read from Azure",
      schema: DiskMigrationJob,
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
        "A location-diskmigrationjob found by list, named from its ARM ID",
      schema: DiskMigrationJob,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the location-diskmigrationjob, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "targetShare": z.string().describe("The target share name.").optional(),
        "targetScaleUnit": z.string().describe("The target scale unit name.")
          .optional(),
        "targetVolumeLabel": z.string().describe("The target volume label.")
          .optional(),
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
      description: "Returns the requested disk migration job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-diskmigrationjob is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-diskmigrationjob resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "status": z.string().describe(
          "The parameters of disk migration job status.",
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
      description: "Cancel a disk migration job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
  },
};
