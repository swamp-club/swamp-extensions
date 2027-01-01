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

// Auto-generated extension model for @swamp/azure/storage-admin/location-async-operation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage.Admin/locations/asyncOperations.
 *
 * Returns the async operation specified by asyncOperationId.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage.Admin/locations/{location}/asyncOperations/{asyncOperationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-08",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage.Admin",
    "resourceType": "locations/asyncOperations",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Storage.Admin/locations/{location}/asyncOperations/{asyncOperationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "asyncOperationId": "name",
    },
    "knownApiVersions": [
      "2019-08-08",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const OperationRequestContext = z.looseObject({
  "apiVersion": z.string().describe("Operation api version.").nullish(),
  "activityId": z.string().describe("Activity id for the operation.").nullish(),
  "operationName": z.string().describe("Async operation name.").nullish(),
  "errorCode": z.string().describe(
    "Async operation error code if operation failed.",
  ).nullish(),
  "runtimeException": z.string().describe(
    "Runtime exception if operation failed.",
  ).nullish(),
  "startTime": z.string().describe("Start time for the operation.").nullish(),
});

const AsyncOperation = z.looseObject({
  "name": z.string().describe("Async operation name").nullish(),
});

const AsyncOperationModel = z.looseObject({
  "id": z.string().describe("The operation id.").nullish(),
  "operationStartTime": z.string().describe("Operation start time.").nullish(),
  "operationEndTime": z.string().describe("Operation end time.").nullish(),
  "subscriptionId": z.string().describe("Subscription id for async operation.")
    .nullish(),
  "locationHeader": z.string().describe("Location header for async operation.")
    .nullish(),
  "httpStatus": z.string().describe("Http status for the async operation.")
    .nullish(),
  "response": z.string().describe("Response for the async operation.")
    .nullish(),
  "context": OperationRequestContext.describe("Operation context.").nullish(),
  "operation": AsyncOperation.describe("Async operation content.").nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-async-operation (path parameter asyncOperationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Storage.Admin/locations/asyncOperations. Registered at `@swamp/azure/storage-admin/location-async-operation`. */
export const model = {
  type: "@swamp/azure/storage-admin/location-async-operation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, name",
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
        "Microsoft.Storage.Admin/locations/asyncOperations as last read from Azure",
      schema: AsyncOperationModel,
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
      description: "Returns the async operation specified by asyncOperationId.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-async-operation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
