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

// Auto-generated extension model for @swamp/azure/subscriptions-admin/subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Subscriptions.Admin/subscriptions.
 *
 * Get a specified subscription.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/subscriptions/{targetSubscriptionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/subscriptions/{targetSubscriptionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/subscriptions/{targetSubscriptionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/subscriptions",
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
      "2015-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Subscriptions.Admin",
    "resourceType": "subscriptions",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/subscriptions/{targetSubscriptionId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "targetSubscriptionId": "name",
    },
    "knownApiVersions": [
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SubscriptionDefinition = z.looseObject({
  "delegatedProviderSubscriptionId": z.string().describe(
    "Parent DelegatedProvider subscription identifier.",
  ).nullish(),
  "displayName": z.string().describe("Subscription name.").nullish(),
  "id": z.string().describe("Fully qualified identifier.").nullish(),
  "externalReferenceId": z.string().describe("External reference identifier.")
    .nullish(),
  "offerId": z.string().describe(
    "Identifier of the offer under the scope of a delegated provider.",
  ).nullish(),
  "owner": z.string().describe("Subscription owner.").nullish(),
  "routingResourceManagerType": z.string().describe(
    "Routing resource manager type.",
  ).nullish(),
  "state": z.string().describe("Subscription state.").nullish(),
  "subscriptionId": z.string().describe("Subscription identifier.").nullish(),
  "tenantId": z.string().describe("Directory tenant identifier.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "delegatedProviderSubscriptionId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "id": z.string().nullish(),
  "externalReferenceId": z.string().nullish(),
  "offerId": z.string().nullish(),
  "owner": z.string().nullish(),
  "routingResourceManagerType": z.string().nullish(),
  "state": z.string().nullish(),
  "tenantId": z.string().nullish(),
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
  "name": z.string().describe(
    "Name of the subscription (path parameter targetSubscriptionId).",
  ).optional(),
  "delegatedProviderSubscriptionId": z.string().describe(
    "Parent DelegatedProvider subscription identifier.",
  ).nullish(),
  "displayName": z.string().describe("Subscription name.").nullish(),
  "id": z.string().describe("Fully qualified identifier.").nullish(),
  "externalReferenceId": z.string().describe("External reference identifier.")
    .nullish(),
  "offerId": z.string().describe(
    "Identifier of the offer under the scope of a delegated provider.",
  ).nullish(),
  "owner": z.string().describe("Subscription owner.").nullish(),
  "routingResourceManagerType": z.string().describe(
    "Routing resource manager type. Known values: Default, Admin.",
  ).nullish(),
  "state": z.string().describe(
    "Subscription state. Known values: NotDefined, Enabled, Warned, PastDue, Disabled, Deleted, Deleting, PartiallyDeleted.",
  ).nullish(),
  "tenantId": z.string().describe("Directory tenant identifier.").nullish(),
});

/** Swamp extension model for Microsoft.Subscriptions.Admin/subscriptions. Registered at `@swamp/azure/subscriptions-admin/subscription`. */
export const model = {
  type: "@swamp/azure/subscriptions-admin/subscription",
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
        "Microsoft.Subscriptions.Admin/subscriptions as last read from Azure",
      schema: SubscriptionDefinition,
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
      description: "A subscription found by list, named from its ARM ID",
      schema: SubscriptionDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the subscription, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a specified subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the subscription is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the specified subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List subscription resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("OData filter parameter.").optional(),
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
