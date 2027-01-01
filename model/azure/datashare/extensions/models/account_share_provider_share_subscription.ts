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

// Auto-generated extension model for @swamp/azure/datashare/account-share-provider-share-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataShare/accounts/shares/providerShareSubscriptions.
 *
 * Get share subscription in a provider share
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/providerShareSubscriptions/{providerShareSubscriptionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
  "list:listByShare": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/providerShareSubscriptions",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
  "adjust": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/providerShareSubscriptions/{providerShareSubscriptionId}/adjust",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
    ],
  },
  "reinstate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/providerShareSubscriptions/{providerShareSubscriptionId}/reinstate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
  "revoke": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/providerShareSubscriptions/{providerShareSubscriptionId}/revoke",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataShare",
    "resourceType": "accounts/shares/providerShareSubscriptions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shares/{shareName}/providerShareSubscriptions/{providerShareSubscriptionId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "shareName": "shareName",
      "providerShareSubscriptionId": "name",
    },
    "knownApiVersions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ProviderShareSubscriptionPropertiesInput = z.object({
  "expirationDate": z.string().describe(
    "Expiration date of the share subscription in UTC format",
  ).nullish(),
});

const SystemData = z.looseObject({
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
});

const ProviderShareSubscriptionProperties = z.looseObject({
  "consumerEmail": z.string().describe(
    "Email of the consumer who created the share subscription",
  ).nullish(),
  "consumerName": z.string().describe(
    "Name of the consumer who created the share subscription",
  ).nullish(),
  "consumerTenantName": z.string().describe(
    "Tenant name of the consumer who created the share subscription",
  ).nullish(),
  "createdAt": z.string().describe("created at").nullish(),
  "expirationDate": z.string().describe(
    "Expiration date of the share subscription in UTC format",
  ).nullish(),
  "providerEmail": z.string().describe(
    "Email of the provider who created the share",
  ).nullish(),
  "providerName": z.string().describe(
    "Name of the provider who created the share",
  ).nullish(),
  "sharedAt": z.string().describe("Shared at").nullish(),
  "shareSubscriptionObjectId": z.string().describe(
    "share Subscription Object Id",
  ).nullish(),
  "shareSubscriptionStatus": z.string().describe(
    "Gets the status of share subscription",
  ).nullish(),
});

const ProviderShareSubscription = z.looseObject({
  "id": z.string().describe("The resource id of the azure resource").nullish(),
  "name": z.string().describe("Name of the azure resource").nullish(),
  "systemData": SystemData.describe("System Data of the Azure resource.")
    .nullish(),
  "type": z.string().describe("Type of the azure resource").nullish(),
  "properties": ProviderShareSubscriptionProperties.describe(
    "properties of providerShareSubscription",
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "shareName": z.string().describe("Path parameter shareName.").optional(),
  "name": z.string().describe(
    "Name of the account-share-provider-share-subscription (path parameter providerShareSubscriptionId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DataShare/accounts/shares/providerShareSubscriptions. Registered at `@swamp/azure/datashare/account-share-provider-share-subscription`. */
export const model = {
  type: "@swamp/azure/datashare/account-share-provider-share-subscription",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, accountName, shareName, name",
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
        "Microsoft.DataShare/accounts/shares/providerShareSubscriptions as last read from Azure",
      schema: ProviderShareSubscription,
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
        "A account-share-provider-share-subscription found by list, named from its ARM ID",
      schema: ProviderShareSubscription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get share subscription in a provider share",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-share-provider-share-subscription is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List account-share-provider-share-subscription resources; each is stored as an item named from its ARM ID. Operations: listByShare.",
      arguments: z.object({
        listOperation: z.enum(["listByShare"]).default("listByShare")
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("Continuation Token").optional(),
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
    "adjust": {
      description:
        "Adjust a share subscription's expiration date in a provider share",
      arguments: z.object({
        "properties": ProviderShareSubscriptionPropertiesInput.describe(
          "properties of providerShareSubscription",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["adjust"], "adjust", args, true),
    },
    "reinstate": {
      description: "Reinstate share subscription in a provider share",
      arguments: z.object({
        "properties": ProviderShareSubscriptionPropertiesInput.describe(
          "properties of providerShareSubscription",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reinstate"], "reinstate", args, true),
    },
    "revoke": {
      description: "Revoke share subscription in a provider share",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["revoke"], "revoke", args, true),
    },
  },
};
