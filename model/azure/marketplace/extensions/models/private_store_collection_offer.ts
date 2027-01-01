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

// Auto-generated extension model for @swamp/azure/marketplace/private-store-collection-offer
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Marketplace/privateStores/collections/offers.
 *
 * The privateStore offer data structure.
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
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/offers/{offerId}",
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
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/offers/{offerId}",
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
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/offers/{offerId}",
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
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/offers",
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
  "contextsView": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/offers/{offerId}/contextsView",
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
    ],
  },
  "upsertOfferWithMultiContext": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/offers/{offerId}/upsertOfferWithMultiContext",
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
  "post": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/offers/{offerId}",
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
    "resourceType": "privateStores/collections/offers",
    "instancePath":
      "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/collections/{collectionId}/offers/{offerId}",
    "pathParams": {
      "privateStoreId": "privateStoreId",
      "collectionId": "collectionId",
      "offerId": "name",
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

const PlanInput = z.object({
  "accessibility": z.string().describe(
    "Plan accessibility Known values: Unknown, Public, PrivateTenantOnLevel, PrivateSubscriptionOnLevel.",
  ).nullish(),
});

const OfferPropertiesInput = z.object({
  "eTag": z.string().describe("Identifier for purposes of race condition")
    .nullish(),
  "specificPlanIdsLimitation": z.array(z.string()).describe(
    "Plan ids limitation for this offer",
  ).nullish(),
  "updateSuppressedDueIdempotence": z.boolean().describe(
    "Indicating whether the offer was not updated to db (true = not updated). If the allow list is identical to the existed one in db, the offer would not be updated.",
  ).nullish(),
  "iconFileUris": z.record(z.string(), z.string().nullable()).describe(
    "Icon File Uris",
  ).nullish(),
  "plans": z.array(PlanInput).describe("Offer plans").nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "accessibility": z.string().nullish(),
});

const OfferPropertiesCreate: z.ZodType = z.object({
  "eTag": z.string().nullish(),
  "specificPlanIdsLimitation": z.array(z.string()).nullish(),
  "updateSuppressedDueIdempotence": z.boolean().nullish(),
  "iconFileUris": z.record(z.string(), z.string().nullable()).nullish(),
  "plans": z.array(PlanCreate).nullish(),
});

const CollectionOffersByAllContextsPropertiesInput = z.object({
  "subscriptionIds": z.array(z.string()).describe("Subscription ids list")
    .nullish(),
});

const ContextAndPlansDetailsInput = z.object({
  "context": z.string().describe(
    "Plan's context, e.g. subscription ID, tenant ID.",
  ).nullish(),
  "planIds": z.array(z.string()).describe("List of plan IDs.").nullish(),
});

const MultiContextAndPlansPropertiesInput = z.object({
  "offerId": z.string().describe("The offer ID which contains the plans.")
    .nullish(),
  "eTag": z.string().describe("The offer's eTag.").nullish(),
  "plansContext": z.array(ContextAndPlansDetailsInput).nullish(),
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

const Plan = z.looseObject({
  "skuId": z.string().describe("Identifier for this plan").nullish(),
  "planId": z.string().describe("Text identifier for this plan").nullish(),
  "planDisplayName": z.string().describe(
    "Friendly name for the plan for display in the marketplace",
  ).nullish(),
  "accessibility": z.string().describe("Plan accessibility").nullish(),
  "altStackReference": z.string().describe("Alternative stack type").nullish(),
  "stackType": z.string().describe("Stack type (classic or arm)").nullish(),
  "isStopSell": z.boolean().describe(
    "Indicating whether the plan is stop sell or not.",
  ).nullish(),
});

const OfferProperties = z.looseObject({
  "uniqueOfferId": z.string().describe("Offers unique id").nullish(),
  "offerDisplayName": z.string().describe(
    "It will be displayed prominently in the marketplace",
  ).nullish(),
  "publisherDisplayName": z.string().describe(
    "Publisher name that will be displayed prominently in the marketplace",
  ).nullish(),
  "eTag": z.string().describe("Identifier for purposes of race condition")
    .nullish(),
  "privateStoreId": z.string().describe("Private store unique id").nullish(),
  "createdAt": z.string().describe("Private store offer creation date")
    .nullish(),
  "modifiedAt": z.string().describe("Private store offer modification date")
    .nullish(),
  "specificPlanIdsLimitation": z.array(z.string()).describe(
    "Plan ids limitation for this offer",
  ).nullish(),
  "updateSuppressedDueIdempotence": z.boolean().describe(
    "Indicating whether the offer was not updated to db (true = not updated). If the allow list is identical to the existed one in db, the offer would not be updated.",
  ).nullish(),
  "iconFileUris": z.record(z.string(), z.string().nullable()).describe(
    "Icon File Uris",
  ).nullish(),
  "isStopSell": z.boolean().describe(
    "Indicating whether the offer is stop sell or not.",
  ).nullish(),
  "plans": z.array(Plan).describe("Offer plans").nullish(),
});

const Offer = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The offer ID to update or delete").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": OfferProperties.describe(
    "The privateStore offer data structure.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": OfferPropertiesCreate.nullish(),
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
  "collectionId": z.string().describe("Path parameter collectionId.")
    .optional(),
  "name": z.string().describe(
    "Name of the private-store-collection-offer (path parameter offerId).",
  ).optional(),
  "properties": OfferPropertiesInput.describe(
    "The privateStore offer data structure.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Marketplace/privateStores/collections/offers. Registered at `@swamp/azure/marketplace/private-store-collection-offer`. */
export const model = {
  type: "@swamp/azure/marketplace/private-store-collection-offer",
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
        "Microsoft.Marketplace/privateStores/collections/offers as last read from Azure",
      schema: Offer,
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
        "A private-store-collection-offer found by list, named from its ARM ID",
      schema: Offer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-store-collection-offer, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about a specific offer.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-store-collection-offer is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an offer from the given collection of private store.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List private-store-collection-offer resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "contextsView": {
      description:
        "Retrieve offer information with plans under required contexts restrictions.",
      arguments: z.object({
        "propertiesArg": CollectionOffersByAllContextsPropertiesInput.describe(
          "Subscriptions ids list",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["contextsView"],
          "contextsView",
          args,
          true,
        ),
    },
    "upsertOfferWithMultiContext": {
      description: "Upsert an offer with multiple context details.",
      arguments: z.object({
        "propertiesArg": MultiContextAndPlansPropertiesInput.describe(
          "Object describes multiple context and plans.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upsertOfferWithMultiContext"],
          "upsertOfferWithMultiContext",
          args,
          true,
        ),
    },
    "post": {
      description: "Delete Private store offer. This is a workaround.",
      arguments: z.object({
        "body": z.string().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["post"], "post", args, true),
    },
  },
};
