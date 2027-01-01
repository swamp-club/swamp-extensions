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

// Auto-generated extension model for @swamp/azure/marketplace/private-store
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Marketplace/privateStores.
 *
 * The PrivateStore data structure.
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
    "path": "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.Marketplace/privateStores",
    "lro": false,
    "query": [
      {
        "arg": "use-cache",
        "wire": "use-cache",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-01-01",
    ],
  },
  "anyExistingOffersInTheCollections": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/anyExistingOffersInTheCollections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
    ],
  },
  "queryOffers": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/queryOffers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
    ],
  },
  "queryUserOffers": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/queryUserOffers",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
    ],
  },
  "billingAccounts": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/billingAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
    ],
  },
  "collectionsToSubscriptionsMapping": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collectionsToSubscriptionsMapping",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
    ],
  },
  "queryApprovedPlans": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/queryApprovedPlans",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
    ],
  },
  "bulkCollectionsAction": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/bulkCollectionsAction",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
    ],
  },
  "queryNotificationsState": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/queryNotificationsState",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-12-01",
    ],
  },
  "acknowledgeOfferNotification": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/offers/{offerId}/acknowledgeNotification",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-12-01",
    ],
    "pathArgs": {
      "offerId": "offerId",
    },
  },
  "fetchAllSubscriptionsInTenant": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/fetchAllSubscriptionsInTenant",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
    ],
    "headers": [
      {
        "arg": "next-page-token",
        "wire": "next-page-token",
      },
    ],
  },
  "listNewPlansNotifications": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/listNewPlansNotifications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
    ],
  },
  "listStopSellOffersPlansNotifications": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/listStopSellOffersPlansNotifications",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "subscriptions",
        "wire": "subscriptions",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
    ],
  },
  "listSubscriptionsContext": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/listSubscriptionsContext",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
    ],
  },
  "queryUserRules": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/queryUserRules",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Marketplace",
    "resourceType": "privateStores",
    "instancePath":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}",
    "pathParams": {
      "privateStoreId": "name",
    },
    "knownApiVersions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
      "2020-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "properties.tenantId",
        "2021-06-01",
        null,
      ],
      [
        "properties.branding",
        "2021-06-01",
        null,
      ],
      [
        "properties.notificationsSettings",
        "2021-06-01",
        null,
      ],
      [
        "properties.notificationsSettings.recipients",
        "2021-06-01",
        null,
      ],
      [
        "properties.notificationsSettings.recipients[].principalId",
        "2021-06-01",
        null,
      ],
      [
        "properties.notificationsSettings.sendToAllMarketplaceAdmins",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RecipientInput = z.object({
  "principalId": z.string().describe("Principal ID").nullish(),
});

const NotificationsSettingsPropertiesInput = z.object({
  "recipients": z.array(RecipientInput).describe(
    "Gets or sets list of notified recipients for new requests",
  ).nullish(),
  "sendToAllMarketplaceAdmins": z.boolean().describe(
    "Gets or sets whether to send email to all marketplace admins for new requests",
  ).nullish(),
});

const PrivateStorePropertiesInput = z.object({
  "availability": z.string().describe(
    "Indicates private store availability Known values: enabled, disabled.",
  ).nullish(),
  "eTag": z.string().describe("Identifier for purposes of race condition")
    .nullish(),
  "privateStoreName": z.string().describe("Private Store Name").nullish(),
  "tenantId": z.string().describe("Tenant id").nullish(),
  "isGov": z.boolean().describe("Is government").nullish(),
  "branding": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets list of branding characteristics",
  ).nullish(),
  "notificationsSettings": NotificationsSettingsPropertiesInput.describe(
    "Gets or sets notifications settings",
  ).nullish(),
});

const RecipientCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
});

const NotificationsSettingsPropertiesCreate: z.ZodType = z.object({
  "recipients": z.array(RecipientCreate).nullish(),
  "sendToAllMarketplaceAdmins": z.boolean().nullish(),
});

const PrivateStorePropertiesCreate: z.ZodType = z.object({
  "availability": z.string().nullish(),
  "eTag": z.string().nullish(),
  "privateStoreName": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "isGov": z.boolean().nullish(),
  "branding": z.record(z.string(), z.string().nullable()).nullish(),
  "notificationsSettings": NotificationsSettingsPropertiesCreate.nullish(),
});

const QueryUserOffersDetailsInput = z.object({
  "offerIds": z.array(z.string()).describe("List of offer IDs").nullish(),
  "subscriptionIds": z.array(z.string()).describe("List of subscription IDs")
    .nullish(),
});

const CollectionsToSubscriptionsMappingPropertiesInput = z.object({
  "subscriptionIds": z.array(z.string()).describe("Subscriptions ids list")
    .nullish(),
});

const QueryApprovedPlansInput = z.object({
  "offerId": z.string().describe("Offer id").nullish(),
  "planIds": z.array(z.string()).describe("Offer plan ids").nullish(),
  "subscriptionIds": z.array(z.string()).describe("List of subscription IDs")
    .nullish(),
});

const BulkCollectionsDetailsInput = z.object({
  "collectionIds": z.array(z.string()).describe(
    "collection ids list that the action is performed on",
  ).nullish(),
  "action": z.string().describe(
    "Action to perform (For example: EnableCollections, DisableCollections)",
  ).nullish(),
});

const AcknowledgeOfferNotificationDetailsInput = z.object({
  "acknowledge": z.boolean().describe(
    "Gets or sets a value indicating whether acknowledge action flag is enabled",
  ).nullish(),
  "dismiss": z.boolean().describe(
    "Gets or sets a value indicating whether dismiss action flag is enabled",
  ).nullish(),
  "removeOffer": z.boolean().describe(
    "Gets or sets a value indicating whether remove offer action flag is enabled",
  ).nullish(),
  "addPlans": z.array(z.string()).describe("Gets or sets added plans")
    .nullish(),
  "removePlans": z.array(z.string()).describe("Gets or sets remove plans")
    .nullish(),
});

const QueryUserRulesDetailsInput = z.object({
  "subscriptionIds": z.array(z.string()).describe("List of subscription IDs")
    .nullish(),
});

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

const Recipient = z.looseObject({
  "principalId": z.string().describe("Principal ID").nullish(),
  "emailAddress": z.string().describe("Email Address").nullish(),
  "displayName": z.string().describe("Display Name").nullish(),
});

const NotificationsSettingsProperties = z.looseObject({
  "recipients": z.array(Recipient).describe(
    "Gets or sets list of notified recipients for new requests",
  ).nullish(),
  "sendToAllMarketplaceAdmins": z.boolean().describe(
    "Gets or sets whether to send email to all marketplace admins for new requests",
  ).nullish(),
});

const PrivateStoreProperties = z.looseObject({
  "availability": z.string().describe("Indicates private store availability")
    .nullish(),
  "privateStoreId": z.string().describe("Private Store id").nullish(),
  "eTag": z.string().describe("Identifier for purposes of race condition")
    .nullish(),
  "privateStoreName": z.string().describe("Private Store Name").nullish(),
  "tenantId": z.string().describe("Tenant id").nullish(),
  "isGov": z.boolean().describe("Is government").nullish(),
  "collectionIds": z.array(z.string()).describe(
    "Gets list of associated collection ids",
  ).nullish(),
  "branding": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets list of branding characteristics",
  ).nullish(),
  "notificationsSettings": NotificationsSettingsProperties.describe(
    "Gets or sets notifications settings",
  ).nullish(),
});

const PrivateStore = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The store ID - must use the tenant ID")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateStoreProperties.describe(
    "The PrivateStore data structure.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PrivateStorePropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the private-store (path parameter privateStoreId).",
  ).optional(),
  "properties": PrivateStorePropertiesInput.describe(
    "The PrivateStore data structure.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Marketplace/privateStores. Registered at `@swamp/azure/marketplace/private-store`. */
export const model = {
  type: "@swamp/azure/marketplace/private-store",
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
        "Microsoft.Marketplace/privateStores as last read from Azure",
      schema: PrivateStore,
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
      description: "A private-store found by list, named from its ARM ID",
      schema: PrivateStore,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-store, or converge it to the definition (PUT is idempotent).",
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
      description: "Get information about the private store",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-store is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the private store. All that is not saved will be lost.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List private-store resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "use-cache": z.string().describe(
          "Determines if to use cache or DB for serving this request",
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
    "anyExistingOffersInTheCollections": {
      description: "Query whether exists any offer in the collections.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["anyExistingOffersInTheCollections"],
          "anyExistingOffersInTheCollections",
          args,
          true,
        ),
    },
    "queryOffers": {
      description: "List of offers, regardless the collections",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryOffers"],
          "queryOffers",
          args,
          true,
        ),
    },
    "queryUserOffers": {
      description:
        "List of user's approved offers for the provided offers and subscriptions",
      arguments: z.object({
        "propertiesArg": QueryUserOffersDetailsInput.describe(
          "Query user's offers details",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryUserOffers"],
          "queryUserOffers",
          args,
          true,
        ),
    },
    "billingAccounts": {
      description: "Tenant billing accounts names",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingAccounts"],
          "billingAccounts",
          args,
          true,
        ),
    },
    "collectionsToSubscriptionsMapping": {
      description:
        "For a given subscriptions list, the API will return a map of collections and the related subscriptions from the supplied list.",
      arguments: z.object({
        "propertiesArg": CollectionsToSubscriptionsMappingPropertiesInput
          .describe("Subscriptions ids list").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["collectionsToSubscriptionsMapping"],
          "collectionsToSubscriptionsMapping",
          args,
          true,
        ),
    },
    "queryApprovedPlans": {
      description: "Get map of plans and related approved subscriptions.",
      arguments: z.object({
        "propertiesArg": QueryApprovedPlansInput.describe(
          "Query approved plans details",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryApprovedPlans"],
          "queryApprovedPlans",
          args,
          true,
        ),
    },
    "bulkCollectionsAction": {
      description: "Perform an action on bulk collections",
      arguments: z.object({
        "propertiesArg": BulkCollectionsDetailsInput.describe(
          "bulk collections properties details",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["bulkCollectionsAction"],
          "bulkCollectionsAction",
          args,
          true,
        ),
    },
    "queryNotificationsState": {
      description: "Get private store notifications state",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryNotificationsState"],
          "queryNotificationsState",
          args,
          true,
        ),
    },
    "acknowledgeOfferNotification": {
      description: "Acknowledge notification for offer",
      arguments: z.object({
        "offerId": z.string().describe("Path parameter offerId."),
        "propertiesArg": AcknowledgeOfferNotificationDetailsInput.describe(
          "Notification update request payload details",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["acknowledgeOfferNotification"],
          "acknowledgeOfferNotification",
          args,
          true,
        ),
    },
    "fetchAllSubscriptionsInTenant": {
      description:
        "Fetch all subscriptions in tenant, only for marketplace admin",
      arguments: z.object({
        "next-page-token": z.string().describe(
          "The skip token to get the next page.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fetchAllSubscriptionsInTenant"],
          "fetchAllSubscriptionsInTenant",
          args,
          true,
        ),
    },
    "listNewPlansNotifications": {
      description: "List new plans notifications",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listNewPlansNotifications"],
          "listNewPlansNotifications",
          args,
          false,
        ),
    },
    "listStopSellOffersPlansNotifications": {
      description:
        "List stop sell notifications for both stop sell offers and stop sell plans",
      arguments: z.object({
        "subscriptions": z.array(z.string()).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listStopSellOffersPlansNotifications"],
          "listStopSellOffersPlansNotifications",
          args,
          false,
        ),
    },
    "listSubscriptionsContext": {
      description: "List all the subscriptions in the private store context",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSubscriptionsContext"],
          "listSubscriptionsContext",
          args,
          false,
        ),
    },
    "queryUserRules": {
      description:
        "All rules approved in the private store that are relevant for user subscriptions",
      arguments: z.object({
        "propertiesArg": QueryUserRulesDetailsInput.describe(
          "Query user's rules details",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryUserRules"],
          "queryUserRules",
          args,
          true,
        ),
    },
  },
};
