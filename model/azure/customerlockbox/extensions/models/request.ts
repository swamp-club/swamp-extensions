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

// Auto-generated extension model for @swamp/azure/customerlockbox/request
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CustomerLockbox/requests.
 *
 * Get Customer Lockbox request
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.CustomerLockbox/requests/{requestId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-28-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CustomerLockbox/requests",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-28-preview",
    ],
  },
  "updateStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CustomerLockbox/requests/{requestId}/updateApproval",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "status",
        "wire": "status",
      },
      {
        "arg": "reason",
        "wire": "reason",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-28-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CustomerLockbox",
    "resourceType": "requests",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CustomerLockbox/requests/{requestId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "requestId": "name",
    },
    "knownApiVersions": [
      "2018-02-28-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const LockboxRequestResponseProperties = z.looseObject({
  "requestId": z.string().describe("The Lockbox request ID.").nullish(),
  "justification": z.string().describe("The justification of the requestor.")
    .nullish(),
  "status": z.string().describe("The status of the request.").nullish(),
  "createdDateTime": z.string().describe("The creation time of the request.")
    .nullish(),
  "expirationDateTime": z.string().describe(
    "The expiration time of the request.",
  ).nullish(),
  "duration": z.string().describe("The duration of the request in hours.")
    .nullish(),
  "resourceIds": z.string().describe(
    "A list of resource IDs associated with the Lockbox request separated by ','.",
  ).nullish(),
  "resourceType": z.string().describe(
    "The resource type of the requested resources.",
  ).nullish(),
  "supportRequest": z.string().describe(
    "The id of the support request associated.",
  ).nullish(),
  "supportCaseUrl": z.string().describe("The url of the support case.")
    .nullish(),
  "workitemsource": z.string().describe(
    "The support case system that was used to initiate the request.",
  ).nullish(),
  "subscriptionId": z.string().describe("The subscription ID.").nullish(),
  "accessLevel": z.string().describe("Access level for requested resource")
    .nullish(),
});

const LockboxRequestResponse = z.looseObject({
  "id": z.string().describe("The Arm resource id of the Lockbox request.")
    .nullish(),
  "name": z.string().describe("The name of the Lockbox request.").nullish(),
  "type": z.string().describe("The type of the Lockbox request.").nullish(),
  "properties": LockboxRequestResponseProperties.describe(
    "The properties that are associated with a lockbox request.",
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
  "name": z.string().describe("Name of the request (path parameter requestId).")
    .optional(),
});

/** Swamp extension model for Microsoft.CustomerLockbox/requests. Registered at `@swamp/azure/customerlockbox/request`. */
export const model = {
  type: "@swamp/azure/customerlockbox/request",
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
      description: "Microsoft.CustomerLockbox/requests as last read from Azure",
      schema: LockboxRequestResponse,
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
      description: "A request found by list, named from its ARM ID",
      schema: LockboxRequestResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get Customer Lockbox request",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the request is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List request resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The $filter OData query parameter. Only filter by request status is supported, e.g $filter=properties/status eq 'Pending'",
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
    "updateStatus": {
      description: "Update Customer Lockbox request approval status API",
      arguments: z.object({
        "status": z.string().describe(
          "Approval decision to the Lockbox request. Known values: Approve, Deny.",
        ).nullish(),
        "reason": z.string().describe("Reason of the decision").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateStatus"],
          "updateStatus",
          args,
          true,
        ),
    },
  },
};
