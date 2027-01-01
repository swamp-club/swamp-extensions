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

// Auto-generated extension model for @swamp/azure/marketplace/private-store-collection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Marketplace/privateStores/collections.
 *
 * The Collection data structure.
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
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}",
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
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections",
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
  "setCollectionRules": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/setRules",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
      {
        "arg": "nextLink",
        "wire": "nextLink",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
    ],
  },
  "queryRules": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/queryRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
    ],
  },
  "transferOffers": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/transferOffers",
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
  "approveAllItems": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/approveAllItems",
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
  "disableApproveAllItems": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/disableApproveAllItems",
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
  "listByContexts": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/mapOffersToContexts",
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
    ],
  },
  "post": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": false,
    "versions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Marketplace",
    "resourceType": "privateStores/collections",
    "instancePath":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}",
    "pathParams": {
      "privateStoreId": "privateStoreId",
      "collectionId": "name",
    },
    "knownApiVersions": [
      "2025-01-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-12-01",
      "2021-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CollectionPropertiesInput = z.object({
  "collectionName": z.string().describe("Gets or sets collection name.")
    .nullish(),
  "claim": z.string().describe(
    "Gets or sets the association with Commercial's Billing Account.",
  ).nullish(),
  "allSubscriptions": z.boolean().describe(
    "Indicating whether all subscriptions are selected (=true) or not (=false).",
  ).nullish(),
  "subscriptionsList": z.array(z.string()).describe(
    "Gets or sets subscription ids list. Empty list indicates all subscriptions are selected, null indicates no update is done, explicit list indicates the explicit selected subscriptions. On insert, null is considered as bad request",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Indicating whether the collection is enabled or disabled.",
  ).nullish(),
});

const CollectionPropertiesCreate: z.ZodType = z.object({
  "collectionName": z.string().nullish(),
  "claim": z.string().nullish(),
  "allSubscriptions": z.boolean().nullish(),
  "subscriptionsList": z.array(z.string()).nullish(),
  "enabled": z.boolean().nullish(),
});

const RuleInput = z.object({
  "type": z.string().describe(
    "Rule type Known values: PrivateProducts, TermsAndCondition.",
  ).nullish(),
  "value": z.array(z.string()).nullish(),
});

const TransferOffersDetailsInput = z.object({
  "targetCollections": z.array(z.string()).describe("Target collections ids")
    .nullish(),
  "operation": z.string().describe(
    "Operation to perform (For example: Copy or Move)",
  ).nullish(),
  "offerIdsList": z.array(z.string()).describe(
    "Offers ids list to transfer from source collection to target collection(s)",
  ).nullish(),
});

const CollectionOffersByAllContextsPropertiesInput = z.object({
  "subscriptionIds": z.array(z.string()).describe("Subscription ids list")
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

const Rule = z.looseObject({
  "type": z.string().describe("Rule type").nullish(),
  "value": z.array(z.string()).nullish(),
});

const CollectionProperties = z.looseObject({
  "collectionId": z.string().describe("Gets collection Id.").nullish(),
  "collectionName": z.string().describe("Gets or sets collection name.")
    .nullish(),
  "claim": z.string().describe(
    "Gets or sets the association with Commercial's Billing Account.",
  ).nullish(),
  "allSubscriptions": z.boolean().describe(
    "Indicating whether all subscriptions are selected (=true) or not (=false).",
  ).nullish(),
  "approveAllItems": z.boolean().describe(
    "Indicating whether all items are approved for this collection (=true) or not (=false).",
  ).nullish(),
  "approveAllItemsModifiedAt": z.string().describe(
    "Gets the modified date of all items approved.",
  ).nullish(),
  "subscriptionsList": z.array(z.string()).describe(
    "Gets or sets subscription ids list. Empty list indicates all subscriptions are selected, null indicates no update is done, explicit list indicates the explicit selected subscriptions. On insert, null is considered as bad request",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Indicating whether the collection is enabled or disabled.",
  ).nullish(),
  "numberOfOffers": z.number().int().describe(
    "Gets the number of offers associated with the collection.",
  ).nullish(),
  "appliedRules": z.array(Rule).describe("Gets list of collection rules")
    .nullish(),
});

const Collection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The collection ID").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CollectionProperties.describe("The collection data structure.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CollectionPropertiesCreate.nullish(),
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
  "privateStoreId": z.string().describe("Path parameter privateStoreId.")
    .optional(),
  "name": z.string().describe(
    "Name of the private-store-collection (path parameter collectionId).",
  ).optional(),
  "properties": CollectionPropertiesInput.describe(
    "The collection data structure.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Marketplace/privateStores/collections. Registered at `@swamp/azure/marketplace/private-store-collection`. */
export const model = {
  type: "@swamp/azure/marketplace/private-store-collection",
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
      description: "Methods added: post",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.Marketplace/privateStores/collections as last read from Azure",
      schema: Collection,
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
        "A private-store-collection found by list, named from its ARM ID",
      schema: Collection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-store-collection, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets private store collection",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-store-collection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a collection from the given private store.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List private-store-collection resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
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
    "setCollectionRules": {
      description: "Set rule for specific private store and collection",
      arguments: z.object({
        "value": z.array(RuleInput).nullish(),
        "nextLink": z.string().describe(
          "URL to get the next set of rules list results if there are any.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setCollectionRules"],
          "setCollectionRules",
          args,
          true,
        ),
    },
    "queryRules": {
      description:
        "Get a list of all private store rules in the given private store and collection",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryRules"],
          "queryRules",
          args,
          true,
        ),
    },
    "transferOffers": {
      description:
        "transferring offers (copy or move) from source collection to target collection(s)",
      arguments: z.object({
        "propertiesArg": TransferOffersDetailsInput.describe(
          "transfer offers properties details",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["transferOffers"],
          "transferOffers",
          args,
          true,
        ),
    },
    "approveAllItems": {
      description:
        "Delete all existing offers from the collection and enable approve all items.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["approveAllItems"],
          "approveAllItems",
          args,
          true,
        ),
    },
    "disableApproveAllItems": {
      description: "Disable approve all items for the collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableApproveAllItems"],
          "disableApproveAllItems",
          args,
          true,
        ),
    },
    "listByContexts": {
      description:
        "Get a list of all offers in the given collection according to the required contexts.",
      arguments: z.object({
        "propertiesArg": CollectionOffersByAllContextsPropertiesInput.describe(
          "Subscriptions ids list",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByContexts"],
          "listByContexts",
          args,
          false,
        ),
    },
    "post": {
      description: "Delete Private store collection. This is a workaround.",
      arguments: z.object({
        "body": z.string().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["post"], "post", args, true),
    },
  },
};
