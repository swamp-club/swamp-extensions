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

// Auto-generated extension model for @swamp/azure/compute/scheduled-action-occurrence
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/scheduledActions/occurrences.
 *
 * One scheduled execution of a recurring bulk action.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/occurrences/{occurrenceId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "list:listByScheduledAction": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/occurrences",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/occurrences/{occurrenceId}/cancel",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
  "delay": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/occurrences/{occurrenceId}/delay",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "delay",
        "wire": "delay",
      },
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "scheduledActions/occurrences",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}/occurrences/{occurrenceId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "scheduledActionName": "scheduledActionName",
      "occurrenceId": "name",
    },
    "knownApiVersions": [
      "2026-10-06-preview",
      "2026-09-06-preview",
      "2026-08-06-preview",
      "2026-07-06-preview",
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

const InnerError: z.ZodType = z.looseObject({
  "code": z.string().describe("One of a server-defined set of error codes.")
    .nullish(),
  "innererror": z.lazy(() => InnerError).describe("Inner error.").nullish(),
});

const ErrorSchema: z.ZodType = z.looseObject({
  "code": z.string().describe("One of a server-defined set of error codes.")
    .nullish(),
  "message": z.string().describe(
    "A human-readable representation of the error.",
  ).nullish(),
  "target": z.string().describe("The target of the error.").nullish(),
  "details": z.array(z.lazy(() => ErrorSchema)).describe(
    "An array of details about specific errors that led to this reported error.",
  ).nullish(),
  "innererror": InnerError.describe(
    "An object containing more specific information than the current object about the error.",
  ).nullish(),
});

const ResourceResultSummary: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "The result code shared by the resources in this group. A successful result uses `Success`.",
  ).nullish(),
  "count": z.number().int().describe(
    "The number of resources with this result code.",
  ).nullish(),
  "errorDetails": ErrorSchema.describe(
    "Error details for failed resources. This property is omitted for successful results.",
  ).nullish(),
});

const OccurrenceResultSummary: z.ZodType = z.looseObject({
  "total": z.number().int().describe(
    "The number of resources targeted by the occurrence.",
  ).nullish(),
  "statuses": z.array(ResourceResultSummary).describe(
    "Resource counts grouped by result code.",
  ).nullish(),
});

const OccurrenceProperties: z.ZodType = z.looseObject({
  "scheduledTime": z.string().describe(
    "Read-only. The UTC date and time when the occurrence is scheduled to run.",
  ).nullish(),
  "resultSummary": OccurrenceResultSummary.describe(
    "Read-only. The result summary after the occurrence reaches a final state.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Read-only. The current state of the occurrence.",
  ).nullish(),
});

const Occurrence: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The occurrence ID in UUID format.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": OccurrenceProperties.describe(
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
  "scheduledActionName": z.string().describe(
    "Path parameter scheduledActionName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the scheduled-action-occurrence (path parameter occurrenceId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Compute/scheduledActions/occurrences. Registered at `@swamp/azure/compute/scheduled-action-occurrence`. */
export const model = {
  type: "@swamp/azure/compute/scheduled-action-occurrence",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, scheduledActionName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
      description:
        "Added: subscriptionId, resourceGroupName, scheduledActionName, name",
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
        "Microsoft.Compute/scheduledActions/occurrences as last read from Azure",
      schema: Occurrence,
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
        "A scheduled-action-occurrence found by list, named from its ARM ID",
      schema: Occurrence,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the specified occurrence.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the scheduled-action-occurrence is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List scheduled-action-occurrence resources; each is stored as an item named from its ARM ID. Operations: listByScheduledAction.",
      arguments: z.object({
        listOperation: z.enum(["listByScheduledAction"]).default(
          "listByScheduledAction",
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
    "cancel": {
      description:
        "Cancels the specified occurrence for the specified resource IDs.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "The resources for which operations should be canceled. An empty array cancels all operations for all resources for the occurrence.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "delay": {
      description:
        "Delays the specified occurrence for the specified resource IDs.",
      arguments: z.object({
        "delay": z.string().describe(
          "The new date and time for the occurrence, including the UTC offset.",
        ).nullish(),
        "resourceIds": z.array(z.string()).describe(
          "The resources to delay. An empty array delays all resources in the occurrence.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["delay"], "delay", args, true),
    },
  },
};
