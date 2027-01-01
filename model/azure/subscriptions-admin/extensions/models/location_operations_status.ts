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

// Auto-generated extension model for @swamp/azure/subscriptions-admin/location-operations-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Subscriptions.Admin/locations/operationsStatus.
 *
 * Get the operation status.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/locations/{location}/operationsStatus/{operationsStatusName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Subscriptions.Admin",
    "resourceType": "locations/operationsStatus",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/locations/{location}/operationsStatus/{operationsStatusName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "operationsStatusName": "name",
    },
    "knownApiVersions": [
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const OperationsStatusIdentifier: z.ZodType = z.looseObject({
  "location": z.string().describe("The location of the operations status.")
    .nullish(),
  "name": z.string().describe("The name of the operations status.").nullish(),
  "subscriptionId": z.string().describe("The subscription identifier..")
    .nullish(),
});

const ExtendedErrorInfoList: z.ZodType = z.looseObject({
  "value": z.array(z.lazy(() => ExtendedErrorInfo)).describe(
    "List of the extended error information.",
  ).nullish(),
  "nextLink": z.string().describe("URI to next page.").nullish(),
});

const ExtendedErrorInfo: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "details": ExtendedErrorInfoList.describe(
    "The detailed error message details.",
  ).nullish(),
});

const OperationsStatus: z.ZodType = z.looseObject({
  "id": OperationsStatusIdentifier.describe("The operation status identifier.")
    .nullish(),
  "status": z.string().describe("The status of the operation.").nullish(),
  "startTime": z.string().describe("The start time of the operation.")
    .nullish(),
  "endTime": z.string().describe("The end time of the operation.").nullish(),
  "percentComplete": z.number().describe(
    "The completion percentage of the operation.",
  ).nullish(),
  "properties": z.unknown().describe("The internal operation properties.")
    .nullish(),
  "error": ExtendedErrorInfo.describe("The operation error.").nullish(),
  "retryAfter": z.string().describe("The amount of time clients should wait..")
    .nullish(),
  "terminalHttpStatusCode": z.string().describe(
    "The terminal http status code for the operation.",
  ).nullish(),
  "responseContent": z.unknown().describe("The content of the response.")
    .nullish(),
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
    "Name of the location-operations-status (path parameter operationsStatusName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Subscriptions.Admin/locations/operationsStatus. Registered at `@swamp/azure/subscriptions-admin/location-operations-status`. */
export const model = {
  type: "@swamp/azure/subscriptions-admin/location-operations-status",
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
        "Microsoft.Subscriptions.Admin/locations/operationsStatus as last read from Azure",
      schema: OperationsStatus,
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
      description: "Get the operation status.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-operations-status is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
