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

// Auto-generated extension model for @swamp/azure/storagesync/location-workflow-operation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageSync/locations/workflows/operations.
 *
 * Get Operation status
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/locations/{locationName}/workflows/{workflowId}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageSync",
    "resourceType": "locations/workflows/operations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/locations/{locationName}/workflows/{workflowId}/operations/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "locationName": "locationName",
      "workflowId": "workflowId",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const StorageSyncErrorDetails = z.looseObject({
  "code": z.string().describe("Error code of the given entry.").nullish(),
  "message": z.string().describe("Error message of the given entry.").nullish(),
  "target": z.string().describe("Target of the given entry.").nullish(),
  "requestUri": z.string().describe("Request URI of the given entry.")
    .nullish(),
  "exceptionType": z.string().describe("Exception type of the given entry.")
    .nullish(),
  "httpMethod": z.string().describe("HTTP method of the given entry.")
    .nullish(),
  "hashedMessage": z.string().describe("Hashed message of the given entry.")
    .nullish(),
  "httpErrorCode": z.string().describe("HTTP error code of the given entry.")
    .nullish(),
});

const StorageSyncInnerErrorDetails = z.looseObject({
  "callStack": z.string().describe("Call stack of the error.").nullish(),
  "message": z.string().describe("Error message of the error.").nullish(),
  "innerException": z.string().describe("Exception of the inner error.")
    .nullish(),
  "innerExceptionCallStack": z.string().describe(
    "Call stack of the inner error.",
  ).nullish(),
});

const StorageSyncApiError = z.looseObject({
  "code": z.string().describe("Error code of the given entry.").nullish(),
  "message": z.string().describe("Error message of the given entry.").nullish(),
  "target": z.string().describe("Target of the given error entry.").nullish(),
  "details": StorageSyncErrorDetails.describe(
    "Error details of the given entry.",
  ).nullish(),
  "innererror": StorageSyncInnerErrorDetails.describe(
    "Inner error details of the given entry.",
  ).nullish(),
});

const OperationStatus = z.looseObject({
  "name": z.string().describe("Operation Id").nullish(),
  "status": z.string().describe("Operation status").nullish(),
  "startTime": z.string().describe("Start time of the operation").nullish(),
  "endTime": z.string().describe("End time of the operation").nullish(),
  "error": StorageSyncApiError.describe("Error details.").nullish(),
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
  "locationName": z.string().describe("Path parameter locationName.")
    .optional(),
  "workflowId": z.string().describe("Path parameter workflowId.").optional(),
  "name": z.string().describe(
    "Name of the location-workflow-operation (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.StorageSync/locations/workflows/operations. Registered at `@swamp/azure/storagesync/location-workflow-operation`. */
export const model = {
  type: "@swamp/azure/storagesync/location-workflow-operation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, locationName, workflowId, name",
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
        "Microsoft.StorageSync/locations/workflows/operations as last read from Azure",
      schema: OperationStatus,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get Operation status",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-workflow-operation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
