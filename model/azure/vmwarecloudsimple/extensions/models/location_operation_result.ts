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

// Auto-generated extension model for @swamp/azure/vmwarecloudsimple/location-operation-result
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.VMwareCloudSimple/locations/operationResults.
 *
 * Return an async operation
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.VMwareCloudSimple/locations/{regionId}/operationResults/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
    "headers": [
      {
        "arg": "Referer",
        "wire": "Referer",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.VMwareCloudSimple",
    "resourceType": "locations/operationResults",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.VMwareCloudSimple/locations/{regionId}/operationResults/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "regionId": "regionId",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2019-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const OperationError = z.looseObject({
  "code": z.string().describe("Error's code").nullish(),
  "message": z.string().describe("Error's message").nullish(),
});

const OperationResource = z.looseObject({
  "endTime": z.string().describe("End time of the operation").nullish(),
  "error": OperationError.describe("Error Message if operation failed")
    .nullish(),
  "id": z.string().describe("Operation Id").nullish(),
  "name": z.string().describe("Operation ID").nullish(),
  "startTime": z.string().describe("Start time of the operation").nullish(),
  "status": z.string().describe("Operation status").nullish(),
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
  "regionId": z.string().describe("Path parameter regionId.").optional(),
  "name": z.string().describe(
    "Name of the location-operation-result (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.VMwareCloudSimple/locations/operationResults. Registered at `@swamp/azure/vmwarecloudsimple/location-operation-result`. */
export const model = {
  type: "@swamp/azure/vmwarecloudsimple/location-operation-result",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, regionId, name",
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
        "Microsoft.VMwareCloudSimple/locations/operationResults as last read from Azure",
      schema: OperationResource,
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
      description: "Return an async operation",
      arguments: z.object({
        "Referer": z.string().describe("referer url"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-operation-result is gone.",
      arguments: z.object({
        "Referer": z.string().describe("referer url"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
