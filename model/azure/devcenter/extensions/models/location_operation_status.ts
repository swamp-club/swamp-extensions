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

// Auto-generated extension model for @swamp/azure/devcenter/location-operation-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevCenter/locations/operationStatuses.
 *
 * Gets the current status of an async operation.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevCenter/locations/{location}/operationStatuses/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevCenter",
    "resourceType": "locations/operationStatuses",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevCenter/locations/{location}/operationStatuses/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const OperationStatusResult: z.ZodType = z.looseObject({
  "id": z.string().describe("Fully qualified ID for the async operation.")
    .nullish(),
  "resourceId": z.string().describe(
    "Fully qualified ID of the resource against which the original async operation was started.",
  ).nullish(),
  "name": z.string().describe("Name of the async operation.").nullish(),
  "status": z.string().describe("Operation status.").nullish(),
  "percentComplete": z.number().describe(
    "Percent of the operation that is complete.",
  ).nullish(),
  "startTime": z.string().describe("The start time of the operation.")
    .nullish(),
  "endTime": z.string().describe("The end time of the operation.").nullish(),
  "operations": z.array(z.lazy(() => OperationStatusResult)).describe(
    "The operations list.",
  ).nullish(),
  "error": ErrorDetail.describe("If present, details of the operation error.")
    .nullish(),
});

const OperationStatus: z.ZodType = z.looseObject({
  "id": z.string().describe("Fully qualified ID for the async operation.")
    .nullish(),
  "resourceId": z.string().describe(
    "Fully qualified ID of the resource against which the original async operation was started.",
  ).nullish(),
  "name": z.string().describe("Name of the async operation.").nullish(),
  "status": z.string().describe("Operation status.").nullish(),
  "percentComplete": z.number().describe(
    "Percent of the operation that is complete.",
  ).nullish(),
  "startTime": z.string().describe("The start time of the operation.")
    .nullish(),
  "endTime": z.string().describe("The end time of the operation.").nullish(),
  "operations": z.array(OperationStatusResult).describe("The operations list.")
    .nullish(),
  "error": ErrorDetail.describe("If present, details of the operation error.")
    .nullish(),
  "properties": z.record(z.string(), z.unknown().nullable()).describe(
    "Custom operation properties, populated only for a successful operation.",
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-operation-status (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DevCenter/locations/operationStatuses. Registered at `@swamp/azure/devcenter/location-operation-status`. */
export const model = {
  type: "@swamp/azure/devcenter/location-operation-status",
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
        "Microsoft.DevCenter/locations/operationStatuses as last read from Azure",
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
      description: "Gets the current status of an async operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-operation-status is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
