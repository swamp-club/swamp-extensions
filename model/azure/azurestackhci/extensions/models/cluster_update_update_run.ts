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

// Auto-generated extension model for @swamp/azure/azurestackhci/cluster-update-update-run
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/clusters/updates/updateRuns.
 *
 * Details of an Update run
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updates/{updateName}/updateRuns/{updateRunName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updates/{updateName}/updateRuns/{updateRunName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updates/{updateName}/updateRuns/{updateRunName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updates/{updateName}/updateRuns",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "clusters/updates/updateRuns",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updates/{updateName}/updateRuns/{updateRunName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "updateName": "updateName",
      "updateRunName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2022-12-01",
        null,
      ],
      [
        "properties.timeStarted",
        "2022-12-01",
        null,
      ],
      [
        "properties.lastUpdatedTime",
        "2022-12-01",
        null,
      ],
      [
        "properties.duration",
        "2022-12-01",
        null,
      ],
      [
        "properties.state",
        "2022-12-01",
        null,
      ],
      [
        "properties.progress",
        "2022-12-01",
        null,
      ],
      [
        "properties.progress.name",
        "2022-12-01",
        null,
      ],
      [
        "properties.progress.description",
        "2022-12-01",
        null,
      ],
      [
        "properties.progress.errorMessage",
        "2022-12-01",
        null,
      ],
      [
        "properties.progress.status",
        "2022-12-01",
        null,
      ],
      [
        "properties.progress.startTimeUtc",
        "2022-12-01",
        null,
      ],
      [
        "properties.progress.endTimeUtc",
        "2022-12-01",
        null,
      ],
      [
        "properties.progress.lastUpdatedTimeUtc",
        "2022-12-01",
        null,
      ],
      [
        "properties.progress.expectedExecutionTime",
        "2024-04-01",
        null,
      ],
      [
        "properties.progress.steps",
        "2022-12-01",
        null,
      ],
      [
        "properties.updateRunType",
        "2027-01-15-preview",
        null,
      ],
      [
        "location",
        "2022-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const StepInput: z.ZodType = z.object({
  "name": z.string().describe("Name of the step.").nullish(),
  "description": z.string().describe("More detailed description of the step.")
    .nullish(),
  "errorMessage": z.string().describe(
    "Error message, specified if the step is in a failed state.",
  ).nullish(),
  "status": z.string().describe(
    "Status of the step, bubbled up from the ECE action plan for installation attempts. Values are: 'Success', 'Error', 'InProgress', and 'Unknown status'.",
  ).nullish(),
  "startTimeUtc": z.string().describe(
    "When the step started, or empty if it has not started executing.",
  ).nullish(),
  "endTimeUtc": z.string().describe("When the step reached a terminal state.")
    .nullish(),
  "lastUpdatedTimeUtc": z.string().describe(
    "Completion time of this step or the last completed sub-step.",
  ).nullish(),
  "expectedExecutionTime": z.string().describe(
    "Expected execution time of a given step. This is optionally authored in the update action plan and can be empty.",
  ).nullish(),
  "steps": z.array(z.lazy(() => StepInput)).describe(
    "Recursive model for child steps of this step.",
  ).nullish(),
});

const UpdateRunPropertiesInput: z.ZodType = z.object({
  "timeStarted": z.string().describe("Timestamp of the update run was started.")
    .nullish(),
  "lastUpdatedTime": z.string().describe(
    "Timestamp of the most recently completed step in the update run.",
  ).nullish(),
  "duration": z.string().describe("Duration of the update run.").nullish(),
  "state": z.string().describe(
    "Represents the current state of the update run. Indicates whether the update is in progress, has completed successfully, failed, or is in an unknown state. Known values: Unknown, Succeeded, InProgress, Failed.",
  ).nullish(),
  "progress": StepInput.describe(
    "Progress representation of the update run steps.",
  ).nullish(),
  "updateRunType": z.string().describe(
    "Differentiates the purpose of an update run so that clients can represent it correctly. Known values: Unknown, PrepareIntoInstall, PrepareOnly, Install.",
  ).nullish(),
});

const StepCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "errorMessage": z.string().nullish(),
  "status": z.string().nullish(),
  "startTimeUtc": z.string().nullish(),
  "endTimeUtc": z.string().nullish(),
  "lastUpdatedTimeUtc": z.string().nullish(),
  "expectedExecutionTime": z.string().nullish(),
  "steps": z.array(z.lazy(() => StepCreate)).nullish(),
});

const UpdateRunPropertiesCreate: z.ZodType = z.object({
  "timeStarted": z.string().nullish(),
  "lastUpdatedTime": z.string().nullish(),
  "duration": z.string().nullish(),
  "state": z.string().nullish(),
  "progress": StepCreate.nullish(),
  "updateRunType": z.string().nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const Step: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of the step.").nullish(),
  "description": z.string().describe("More detailed description of the step.")
    .nullish(),
  "errorMessage": z.string().describe(
    "Error message, specified if the step is in a failed state.",
  ).nullish(),
  "status": z.string().describe(
    "Status of the step, bubbled up from the ECE action plan for installation attempts. Values are: 'Success', 'Error', 'InProgress', and 'Unknown status'.",
  ).nullish(),
  "startTimeUtc": z.string().describe(
    "When the step started, or empty if it has not started executing.",
  ).nullish(),
  "endTimeUtc": z.string().describe("When the step reached a terminal state.")
    .nullish(),
  "lastUpdatedTimeUtc": z.string().describe(
    "Completion time of this step or the last completed sub-step.",
  ).nullish(),
  "expectedExecutionTime": z.string().describe(
    "Expected execution time of a given step. This is optionally authored in the update action plan and can be empty.",
  ).nullish(),
  "steps": z.array(z.lazy(() => Step)).describe(
    "Recursive model for child steps of this step.",
  ).nullish(),
});

const UpdateRunProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the UpdateRuns proxy resource. Indicates the current lifecycle status of the update operation, such as whether it has been accepted, is in progress, or has completed.",
  ).nullish(),
  "timeStarted": z.string().describe("Timestamp of the update run was started.")
    .nullish(),
  "lastUpdatedTime": z.string().describe(
    "Timestamp of the most recently completed step in the update run.",
  ).nullish(),
  "duration": z.string().describe("Duration of the update run.").nullish(),
  "state": z.string().describe(
    "Represents the current state of the update run. Indicates whether the update is in progress, has completed successfully, failed, or is in an unknown state.",
  ).nullish(),
  "progress": Step.describe("Progress representation of the update run steps.")
    .nullish(),
  "updateRunType": z.string().describe(
    "Differentiates the purpose of an update run so that clients can represent it correctly.",
  ).nullish(),
});

const UpdateRun: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Update Run").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": UpdateRunProperties.describe("Describes Update Run Properties.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": UpdateRunPropertiesCreate.nullish(),
  "location": z.string().nullish(),
});

const REQUIRED: string[] = [];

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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "updateName": z.string().describe("Path parameter updateName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-update-update-run (path parameter updateRunName).",
  ).optional(),
  "properties": UpdateRunPropertiesInput.describe(
    "Describes Update Run Properties.",
  ).nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/clusters/updates/updateRuns. Registered at `@swamp/azure/azurestackhci/cluster-update-update-run`. */
export const model = {
  type: "@swamp/azure/azurestackhci/cluster-update-update-run",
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
        "Microsoft.AzureStackHCI/clusters/updates/updateRuns as last read from Azure",
      schema: UpdateRun,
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
        "A cluster-update-update-run found by list, named from its ARM ID",
      schema: UpdateRun,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-update-update-run, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the Update run for a specified update",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-update-update-run is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete specified Update Run",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-update-update-run resources; each is stored as an item named from its ARM ID. Operations: list.",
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
