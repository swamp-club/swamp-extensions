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

// Auto-generated extension model for @swamp/azure/datashare/account-share-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataShare/accounts/shareSubscriptions.
 *
 * Get a shareSubscription in an account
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}",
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}",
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
  "list:listByAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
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
  "cancelSynchronization": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}/cancelSynchronization",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "synchronizationId",
        "wire": "synchronizationId",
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
  "listByShareSubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}/consumerSourceDataSets",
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
  "listSourceShareSynchronizationSettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}/listSourceShareSynchronizationSettings",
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
  "listSynchronizationDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}/listSynchronizationDetails",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": [
      {
        "arg": "synchronizationId",
        "wire": "synchronizationId",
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
  "listSynchronizations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}/listSynchronizations",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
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
  "synchronize": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}/synchronize",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "synchronizationMode",
        "wire": "synchronizationMode",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataShare",
    "resourceType": "accounts/shareSubscriptions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataShare/accounts/{accountName}/shareSubscriptions/{shareSubscriptionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "shareSubscriptionName": "name",
    },
    "knownApiVersions": [
      "2021-08-01",
      "2020-10-01-preview",
      "2020-09-01",
      "2019-11-01",
      "2018-11-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2019-11-01",
        null,
      ],
      [
        "properties.expirationDate",
        "2020-09-01",
        null,
      ],
      [
        "properties.invitationId",
        "2019-11-01",
        null,
      ],
      [
        "properties.sourceShareLocation",
        "2019-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ShareSubscriptionPropertiesInput = z.object({
  "expirationDate": z.string().describe(
    "The expiration date of the share subscription.",
  ).nullish(),
  "invitationId": z.string().describe("The invitation id."),
  "sourceShareLocation": z.string().describe("Source share location."),
});

const ShareSubscriptionPropertiesCreate: z.ZodType = z.object({
  "expirationDate": z.string().nullish(),
  "invitationId": z.string().nullish(),
  "sourceShareLocation": z.string().nullish(),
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

const ShareSubscriptionProperties = z.looseObject({
  "createdAt": z.string().describe(
    "Time at which the share subscription was created.",
  ).nullish(),
  "expirationDate": z.string().describe(
    "The expiration date of the share subscription.",
  ).nullish(),
  "invitationId": z.string().describe("The invitation id.").nullish(),
  "providerEmail": z.string().describe(
    "Email of the provider who created the resource",
  ).nullish(),
  "providerName": z.string().describe(
    "Name of the provider who created the resource",
  ).nullish(),
  "providerTenantName": z.string().describe(
    "Tenant name of the provider who created the resource",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the share subscription",
  ).nullish(),
  "shareDescription": z.string().describe("Description of share").nullish(),
  "shareKind": z.string().describe("Kind of share").nullish(),
  "shareName": z.string().describe("Name of the share").nullish(),
  "shareSubscriptionStatus": z.string().describe(
    "Gets the current status of share subscription.",
  ).nullish(),
  "shareTerms": z.string().describe("Terms of a share").nullish(),
  "sourceShareLocation": z.string().describe("Source share location.")
    .nullish(),
  "userEmail": z.string().describe("Email of the user who created the resource")
    .nullish(),
  "userName": z.string().describe("Name of the user who created the resource")
    .nullish(),
});

const ShareSubscription = z.looseObject({
  "id": z.string().describe("The resource id of the azure resource").nullish(),
  "name": z.string().describe("Name of the azure resource").nullish(),
  "systemData": SystemData.describe("System Data of the Azure resource.")
    .nullish(),
  "type": z.string().describe("Type of the azure resource").nullish(),
  "properties": ShareSubscriptionProperties.describe(
    "Properties on the share subscription",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ShareSubscriptionPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the account-share-subscription (path parameter shareSubscriptionName).",
  ).optional(),
  "properties": ShareSubscriptionPropertiesInput.describe(
    "Properties on the share subscription",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataShare/accounts/shareSubscriptions. Registered at `@swamp/azure/datashare/account-share-subscription`. */
export const model = {
  type: "@swamp/azure/datashare/account-share-subscription",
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
        "Microsoft.DataShare/accounts/shareSubscriptions as last read from Azure",
      schema: ShareSubscription,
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
        "A account-share-subscription found by list, named from its ARM ID",
      schema: ShareSubscription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-share-subscription, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a shareSubscription in an account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-share-subscription is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a shareSubscription in an account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-share-subscription resources; each is stored as an item named from its ARM ID. Operations: listByAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAccount"]).default("listByAccount")
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("Continuation Token").optional(),
        "$filter": z.string().describe(
          "Filters the results using OData syntax.",
        ).optional(),
        "$orderby": z.string().describe("Sorts the results using OData syntax.")
          .optional(),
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
    "cancelSynchronization": {
      description: "Request to cancel a synchronization.",
      arguments: z.object({
        "synchronizationId": z.string().describe("Synchronization id")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelSynchronization"],
          "cancelSynchronization",
          args,
          true,
        ),
    },
    "listByShareSubscription": {
      description: "Get source dataSets of a shareSubscription",
      arguments: z.object({
        "$skipToken": z.string().describe("Continuation token").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByShareSubscription"],
          "listByShareSubscription",
          args,
          false,
        ),
    },
    "listSourceShareSynchronizationSettings": {
      description: "Get synchronization settings set on a share",
      arguments: z.object({
        "$skipToken": z.string().describe("Continuation token").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSourceShareSynchronizationSettings"],
          "listSourceShareSynchronizationSettings",
          args,
          false,
        ),
    },
    "listSynchronizationDetails": {
      description: "List synchronization details",
      arguments: z.object({
        "$skipToken": z.string().describe("Continuation token").optional(),
        "$filter": z.string().describe(
          "Filters the results using OData syntax.",
        ).optional(),
        "$orderby": z.string().describe("Sorts the results using OData syntax.")
          .optional(),
        "synchronizationId": z.string().describe("Synchronization id")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSynchronizationDetails"],
          "listSynchronizationDetails",
          args,
          false,
        ),
    },
    "listSynchronizations": {
      description: "List synchronizations of a share subscription",
      arguments: z.object({
        "$skipToken": z.string().describe("Continuation token").optional(),
        "$filter": z.string().describe(
          "Filters the results using OData syntax.",
        ).optional(),
        "$orderby": z.string().describe("Sorts the results using OData syntax.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSynchronizations"],
          "listSynchronizations",
          args,
          false,
        ),
    },
    "synchronize": {
      description: "Initiate a copy",
      arguments: z.object({
        "synchronizationMode": z.string().describe(
          "Mode of synchronization used in triggers and snapshot sync. Incremental by default Known values: Incremental, FullSync.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["synchronize"],
          "synchronize",
          args,
          true,
        ),
    },
  },
};
