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

// Auto-generated extension model for @swamp/azure/purestorage-block/reservation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PureStorage.Block/reservations.
 *
 * Pure Storage cloud service resource type, also called reservation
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/PureStorage.Block/reservations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
    ],
  },
  "getResourceLimits": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/getResourceLimits",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
    ],
  },
  "getBillingStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/getBillingStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
    ],
  },
  "getBillingReport": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/getBillingReport",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
    ],
  },
  "linkSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/linkSaaS",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "saaSResourceId",
        "wire": "saaSResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
    ],
  },
  "latestLinkedSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/latestLinkedSaaS",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "PureStorage.Block",
    "resourceType": "reservations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "reservationName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2024-11-01-preview",
      "2024-11-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.marketplace.saaSResourceId",
        "2026-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const OfferDetailsInput = z.object({
  "publisherId": z.string().describe("Publisher ID for the marketplace offer"),
  "offerId": z.string().describe("Offer ID for the marketplace offer"),
  "planId": z.string().describe("Plan ID for the marketplace offer"),
  "planName": z.string().describe("Plan Name for the marketplace offer")
    .nullish(),
  "termUnit": z.string().describe("Term Unit for the marketplace offer")
    .nullish(),
  "termId": z.string().describe("Term ID for the marketplace offer").nullish(),
});

const MarketplaceDetailsInput = z.object({
  "subscriptionStatus": z.string().describe(
    "Marketplace subscription status Known values: PendingFulfillmentStart, Subscribed, Suspended, Unsubscribed.",
  ).nullish(),
  "offerDetails": OfferDetailsInput.describe(
    "Offer details of the marketplace subscription",
  ).nullish(),
  "saaSResourceId": z.string().describe(
    "ARM ID of the Marketplace SaaS resource. Only used in Create operations. Set at create; cannot change.",
  ).nullish(),
});

const AddressInput = z.object({
  "addressLine1": z.string().describe("Address line 1"),
  "addressLine2": z.string().describe("Address line 2").nullish(),
  "city": z.string().describe("Name of the city"),
  "state": z.string().describe("State (if any)"),
  "country": z.string().describe("Name of the country"),
  "postalCode": z.string().describe("Postal code"),
});

const CompanyDetailsInput = z.object({
  "companyName": z.string().describe("Company name"),
  "address": AddressInput.describe("Company address").nullish(),
});

const UserDetailsInput = z.object({
  "firstName": z.string().describe("First name"),
  "lastName": z.string().describe("Last name"),
  "emailAddress": z.string().describe("Email address"),
  "upn": z.string().describe("Principal name").nullish(),
  "phoneNumber": z.string().describe("Phone number").nullish(),
  "companyDetails": CompanyDetailsInput.describe("Company details").nullish(),
});

const OfferDetailsCreate: z.ZodType = z.object({
  "publisherId": z.string().nullish(),
  "offerId": z.string().nullish(),
  "planId": z.string().nullish(),
  "planName": z.string().nullish(),
  "termUnit": z.string().nullish(),
  "termId": z.string().nullish(),
});

const MarketplaceDetailsCreate: z.ZodType = z.object({
  "subscriptionStatus": z.string().nullish(),
  "offerDetails": OfferDetailsCreate.nullish(),
  "saaSResourceId": z.string().nullish(),
});

const AddressCreate: z.ZodType = z.object({
  "addressLine1": z.string().nullish(),
  "addressLine2": z.string().nullish(),
  "city": z.string().nullish(),
  "state": z.string().nullish(),
  "country": z.string().nullish(),
  "postalCode": z.string().nullish(),
});

const CompanyDetailsCreate: z.ZodType = z.object({
  "companyName": z.string().nullish(),
  "address": AddressCreate.nullish(),
});

const UserDetailsCreate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "upn": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
  "companyDetails": CompanyDetailsCreate.nullish(),
});

const ReservationPropertiesCreate: z.ZodType = z.object({
  "marketplace": MarketplaceDetailsCreate.nullish(),
  "user": UserDetailsCreate.nullish(),
});

const AddressUpdate: z.ZodType = z.object({
  "addressLine1": z.string().nullish(),
  "addressLine2": z.string().nullish(),
  "city": z.string().nullish(),
  "state": z.string().nullish(),
  "country": z.string().nullish(),
  "postalCode": z.string().nullish(),
});

const CompanyDetailsUpdate: z.ZodType = z.object({
  "companyName": z.string().nullish(),
  "address": AddressUpdate.nullish(),
});

const UserDetailsUpdate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "upn": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
  "companyDetails": CompanyDetailsUpdate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "user": UserDetailsUpdate.nullish(),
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

const OfferDetails = z.looseObject({
  "publisherId": z.string().describe("Publisher ID for the marketplace offer")
    .nullish(),
  "offerId": z.string().describe("Offer ID for the marketplace offer")
    .nullish(),
  "planId": z.string().describe("Plan ID for the marketplace offer").nullish(),
  "planName": z.string().describe("Plan Name for the marketplace offer")
    .nullish(),
  "termUnit": z.string().describe("Term Unit for the marketplace offer")
    .nullish(),
  "termId": z.string().describe("Term ID for the marketplace offer").nullish(),
});

const MarketplaceDetails = z.looseObject({
  "subscriptionId": z.string().describe("Marketplace subscription ID")
    .nullish(),
  "subscriptionStatus": z.string().describe("Marketplace subscription status")
    .nullish(),
  "offerDetails": OfferDetails.describe(
    "Offer details of the marketplace subscription",
  ).nullish(),
  "saaSResourceId": z.string().describe(
    "ARM ID of the Marketplace SaaS resource. Only used in Create operations.",
  ).nullish(),
});

const Address = z.looseObject({
  "addressLine1": z.string().describe("Address line 1").nullish(),
  "addressLine2": z.string().describe("Address line 2").nullish(),
  "city": z.string().describe("Name of the city").nullish(),
  "state": z.string().describe("State (if any)").nullish(),
  "country": z.string().describe("Name of the country").nullish(),
  "postalCode": z.string().describe("Postal code").nullish(),
});

const CompanyDetails = z.looseObject({
  "companyName": z.string().describe("Company name").nullish(),
  "address": Address.describe("Company address").nullish(),
});

const UserDetails = z.looseObject({
  "firstName": z.string().describe("First name").nullish(),
  "lastName": z.string().describe("Last name").nullish(),
  "emailAddress": z.string().describe("Email address").nullish(),
  "upn": z.string().describe("Principal name").nullish(),
  "phoneNumber": z.string().describe("Phone number").nullish(),
  "companyDetails": CompanyDetails.describe("Company details").nullish(),
});

const ReservationProperties = z.looseObject({
  "reservationInternalId": z.string().describe(
    "Pure Storage's internal ID for the reservation",
  ).nullish(),
  "marketplace": MarketplaceDetails.describe("Marketplace details").nullish(),
  "user": UserDetails.describe("User details").nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.string(),
  ]).describe("Provisioning state of the resource").nullish(),
});

const Reservation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the reservation.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ReservationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ReservationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "name": z.string().describe(
    "Name of the reservation (path parameter reservationName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "marketplace": MarketplaceDetailsInput.describe(
      "Marketplace details Set at create; cannot change.",
    ).nullish(),
    "user": UserDetailsInput.describe("User details").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for PureStorage.Block/reservations. Registered at `@swamp/azure/purestorage-block/reservation`. */
export const model = {
  type: "@swamp/azure/purestorage-block/reservation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties",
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
      description: "PureStorage.Block/reservations as last read from Azure",
      schema: Reservation,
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
      description: "A reservation found by list, named from its ARM ID",
      schema: Reservation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the reservation, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a reservation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the reservation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a reservation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a reservation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List reservation resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "getResourceLimits": {
      description: "Limits constraining certain resource properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getResourceLimits"],
          "getResourceLimits",
          args,
          false,
        ),
    },
    "getBillingStatus": {
      description:
        "Provides various statistics about resources billed via given reservation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getBillingStatus"],
          "getBillingStatus",
          args,
          false,
        ),
    },
    "getBillingReport": {
      description:
        "Provides a summarized report along with actions for resources billed via given reservation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getBillingReport"],
          "getBillingReport",
          args,
          false,
        ),
    },
    "linkSaaS": {
      description: "A long-running resource action.",
      arguments: z.object({
        "saaSResourceId": z.string().describe("SaaS resource id").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["linkSaaS"], "linkSaaS", args, true),
    },
    "latestLinkedSaaS": {
      description: "Returns the latest SaaS linked to the reservation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["latestLinkedSaaS"],
          "latestLinkedSaaS",
          args,
          true,
        ),
    },
  },
};
