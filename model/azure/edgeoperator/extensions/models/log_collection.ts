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

// Auto-generated extension model for @swamp/azure/edgeoperator/log-collection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EdgeOperator/logCollections.
 *
 * A read-only log collection job created by collectLogs or collectLogsIndirect.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOperator/logCollections/{jobId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOperator/logCollections",
    "lro": false,
    "query": [
      {
        "arg": "logRangeStartTime",
        "wire": "logRangeStartTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EdgeOperator",
    "resourceType": "logCollections",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOperator/logCollections/{jobId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "jobId": "name",
    },
    "knownApiVersions": [
      "2026-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const LogCollectionErrorDetails = z.looseObject({
  "code": z.string().describe(
    "The service-defined error code. Omitted when no code is available.",
  ).nullish(),
  "message": z.string().describe(
    "The error message. Omitted when no message is available.",
  ).nullish(),
});

const LogCollectionUploadDetails = z.looseObject({
  "uploadStartTime": z.string().describe(
    "The upload start time in UTC. Omitted when unavailable.",
  ).nullish(),
  "uploadSizeInMb": z.number().int().describe(
    "The size in megabytes of the collected logs, as reported by the log collection service.",
  ).nullish(),
  "uploadNumberOfFiles": z.number().int().describe(
    "The number of collected log files, as reported by the log collection service.",
  ).nullish(),
  "uploadDirectory": z.string().describe(
    "The directory containing the uploaded logs. Omitted when unavailable.",
  ).nullish(),
});

const LogCollectionProperties = z.looseObject({
  "provisioningState": z.union([z.string(), z.literal("Running")]).describe(
    "The provisioning state derived from the log collection service's job state.",
  ).nullish(),
  "jobStartTime": z.string().describe(
    "The job start time in UTC, when available.",
  ).nullish(),
  "jobEndTime": z.string().describe(
    "The job completion time in UTC, when available.",
  ).nullish(),
  "collectionStartTime": z.string().describe(
    "The collection start time in UTC, when available in job history.",
  ).nullish(),
  "collectionEndTime": z.string().describe(
    "The collection completion time in UTC, when available in job history.",
  ).nullish(),
  "logRangeStartTime": z.string().describe(
    "The requested start of the log time range in UTC, when available in job history.",
  ).nullish(),
  "logRangeEndTime": z.string().describe(
    "The requested end of the log time range in UTC, when available in job history.",
  ).nullish(),
  "jobType": z.string().describe("The job type, when available in job history.")
    .nullish(),
  "storageKind": z.string().describe(
    "Where the collected logs are delivered, when available in job history.",
  ).nullish(),
  "saveToPath": z.string().describe(
    "The absolute UNC path to the destination file share where the collected logs\nare saved, for example `\\\\fileserver\\share\\logs`.\nPresent only when storageKind is FileShare.",
  ).nullish(),
  "reason": z.string().describe(
    "A free-text description of why the job ran, when available in job history.",
  ).nullish(),
  "error": LogCollectionErrorDetails.describe(
    "The error details associated with the job. Omitted when the service reports no error.",
  ).nullish(),
  "uploadDetails": LogCollectionUploadDetails.describe(
    "The upload details associated with the job. Omitted when the service reports no upload details.",
  ).nullish(),
});

const LogCollection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the LogCollection").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": LogCollectionProperties.describe(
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
  "name": z.string().describe(
    "Name of the log-collection (path parameter jobId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.EdgeOperator/logCollections. Registered at `@swamp/azure/edgeoperator/log-collection`. */
export const model = {
  type: "@swamp/azure/edgeoperator/log-collection",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, name",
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
        "Microsoft.EdgeOperator/logCollections as last read from Azure",
      schema: LogCollection,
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
      description: "A log-collection found by list, named from its ARM ID",
      schema: LogCollection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the status and available history details of a log collection job by its GUID identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the log-collection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List log-collection resources; each is stored as an item named from its ARM ID. Operations: listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription"]).default(
          "listBySubscription",
        )
          .describe("Which list operation to call"),
        "logRangeStartTime": z.string().describe(
          "The earliest date and time in UTC for which job history is requested.\nThe downstream log collection service requires a history start time and supports no other filter criteria,\nso this is a typed parameter rather than an OData $filter expression.",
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
  },
};
