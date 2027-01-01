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

// Auto-generated extension model for @swamp/azure/datareplication/replication-vault-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataReplication/replicationVaults/jobs.
 *
 * Job model.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/jobs",
    "lro": false,
    "query": [
      {
        "arg": "odataOptions",
        "wire": "odataOptions",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataReplication",
    "resourceType": "replicationVaults/jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/jobs/{jobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "jobName": "name",
    },
    "knownApiVersions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const TaskModelCustomProperties: z.ZodType = z.looseObject({
  "instanceType": z.string().describe("Gets or sets the instance type.")
    .nullish(),
});

const TaskModel: z.ZodType = z.looseObject({
  "taskName": z.string().describe("Gets or sets the task name.").nullish(),
  "state": z.string().describe("Gets or sets the task state.").nullish(),
  "startTime": z.string().describe("Gets or sets the start time.").nullish(),
  "endTime": z.string().describe("Gets or sets the end time.").nullish(),
  "customProperties": TaskModelCustomProperties.describe(
    "Task model custom properties.",
  ).nullish(),
  "childrenJobs": z.array(z.lazy(() => JobModel)).describe(
    "Gets or sets the list of children job models.",
  ).nullish(),
});

const ErrorModel: z.ZodType = z.looseObject({
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "type": z.string().describe("Gets or sets the error type.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "creationTime": z.string().describe(
    "Gets or sets the creation time of error.",
  ).nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets the possible causes of error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets the recommended action to resolve error.",
  ).nullish(),
});

const AffectedObjectDetails: z.ZodType = z.looseObject({
  "description": z.string().describe(
    "Description of the affected object details.",
  ).nullish(),
  "type": z.literal("object").describe("Type of the affected object details.")
    .nullish(),
});

const JobModelCustomProperties: z.ZodType = z.looseObject({
  "affectedObjectDetails": AffectedObjectDetails.describe(
    "Gets or sets any custom properties of the affected object.",
  ).nullish(),
});

const JobModelProperties: z.ZodType = z.looseObject({
  "displayName": z.string().describe("Gets or sets the friendly display name.")
    .nullish(),
  "state": z.string().describe("Gets or sets the job state.").nullish(),
  "startTime": z.string().describe("Gets or sets the start time.").nullish(),
  "endTime": z.string().describe("Gets or sets the end time.").nullish(),
  "objectId": z.string().describe("Gets or sets the affected object Id.")
    .nullish(),
  "objectName": z.string().describe("Gets or sets the affected object name.")
    .nullish(),
  "objectInternalId": z.string().describe(
    "Gets or sets the affected object internal Id.",
  ).nullish(),
  "objectInternalName": z.string().describe(
    "Gets or sets the affected object internal name.",
  ).nullish(),
  "objectType": z.string().describe("Gets or sets the object type.").nullish(),
  "replicationProviderId": z.string().describe(
    "Gets or sets the replication provider.",
  ).nullish(),
  "sourceFabricProviderId": z.string().describe(
    "Gets or sets the source fabric provider.",
  ).nullish(),
  "targetFabricProviderId": z.string().describe(
    "Gets or sets the target fabric provider.",
  ).nullish(),
  "allowedActions": z.array(z.string()).describe(
    "Gets or sets the list of allowed actions on the job.",
  ).nullish(),
  "activityId": z.string().describe("Gets or sets the job activity id.")
    .nullish(),
  "tasks": z.array(TaskModel).describe("Gets or sets the list of tasks.")
    .nullish(),
  "errors": z.array(ErrorModel).describe("Gets or sets the list of errors.")
    .nullish(),
  "customProperties": JobModelCustomProperties.describe(
    "Job model custom properties.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state of the job.",
  ).nullish(),
});

const JobModel: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The job name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": JobModelProperties.describe(
    "The resource-specific properties for this resource.",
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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "name": z.string().describe(
    "Name of the replication-vault-job (path parameter jobName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DataReplication/replicationVaults/jobs. Registered at `@swamp/azure/datareplication/replication-vault-job`. */
export const model = {
  type: "@swamp/azure/datareplication/replication-vault-job",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, vaultName, name",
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
        "Microsoft.DataReplication/replicationVaults/jobs as last read from Azure",
      schema: JobModel,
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
        "A replication-vault-job found by list, named from its ARM ID",
      schema: JobModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the details of the job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the replication-vault-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List replication-vault-job resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "odataOptions": z.string().describe("OData options.").optional(),
        "continuationToken": z.string().describe("Continuation token.")
          .optional(),
        "pageSize": z.number().int().describe("Page size.").optional(),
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
