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

// Auto-generated extension model for @swamp/azure/marketplaceordering/offer-type-publisher-offer-plan-agreement
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MarketplaceOrdering/offerTypes/publishers/offers/plans/agreements.
 *
 * Get marketplace terms.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.MarketplaceOrdering/offerTypes/{offerType}/publishers/{publisherId}/offers/{offerId}/plans/{planId}/agreements/current",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2015-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.MarketplaceOrdering/offerTypes/{offerType}/publishers/{publisherId}/offers/{offerId}/plans/{planId}/agreements/current",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2015-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MarketplaceOrdering",
    "resourceType": "offerTypes/publishers/offers/plans/agreements",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.MarketplaceOrdering/offerTypes/{offerType}/publishers/{publisherId}/offers/{offerId}/plans/{planId}/agreements/current",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "offerType": "offerType",
      "publisherId": "publisherId",
      "offerId": "offerId",
      "planId": "planId",
    },
    "knownApiVersions": [
      "2021-01-01",
      "2015-06-01",
    ],
    "fieldVersions": [
      [
        "properties.marketplaceTermsLink",
        "2021-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AgreementPropertiesInput = z.object({
  "publisher": z.string().describe(
    "Publisher identifier string of image being deployed.",
  ).nullish(),
  "product": z.string().describe(
    "Offer identifier string of image being deployed.",
  ).nullish(),
  "plan": z.string().describe("Plan identifier string of image being deployed.")
    .nullish(),
  "licenseTextLink": z.string().describe(
    "Link to HTML with Microsoft and Publisher terms.",
  ).nullish(),
  "privacyPolicyLink": z.string().describe(
    "Link to the privacy policy of the publisher.",
  ).nullish(),
  "marketplaceTermsLink": z.string().describe(
    "Link to HTML with Azure Marketplace terms.",
  ).nullish(),
  "retrieveDatetime": z.string().describe(
    "Date and time in UTC of when the terms were accepted. This is empty if Accepted is false.",
  ).nullish(),
  "signature": z.string().describe("Terms signature.").nullish(),
  "accepted": z.boolean().describe(
    "If any version of the terms have been accepted, otherwise false.",
  ).nullish(),
});

const AgreementPropertiesCreate: z.ZodType = z.object({
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "plan": z.string().nullish(),
  "licenseTextLink": z.string().nullish(),
  "privacyPolicyLink": z.string().nullish(),
  "marketplaceTermsLink": z.string().nullish(),
  "retrieveDatetime": z.string().nullish(),
  "signature": z.string().nullish(),
  "accepted": z.boolean().nullish(),
});

const AgreementProperties = z.looseObject({
  "publisher": z.string().describe(
    "Publisher identifier string of image being deployed.",
  ).nullish(),
  "product": z.string().describe(
    "Offer identifier string of image being deployed.",
  ).nullish(),
  "plan": z.string().describe("Plan identifier string of image being deployed.")
    .nullish(),
  "licenseTextLink": z.string().describe(
    "Link to HTML with Microsoft and Publisher terms.",
  ).nullish(),
  "privacyPolicyLink": z.string().describe(
    "Link to the privacy policy of the publisher.",
  ).nullish(),
  "marketplaceTermsLink": z.string().describe(
    "Link to HTML with Azure Marketplace terms.",
  ).nullish(),
  "retrieveDatetime": z.string().describe(
    "Date and time in UTC of when the terms were accepted. This is empty if Accepted is false.",
  ).nullish(),
  "signature": z.string().describe("Terms signature.").nullish(),
  "accepted": z.boolean().describe(
    "If any version of the terms have been accepted, otherwise false.",
  ).nullish(),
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

const AgreementTerms = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": AgreementProperties.describe(
    "Represents the properties of the resource.",
  ).nullish(),
  "systemData": SystemData.describe(
    "The system meta data relating to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AgreementPropertiesCreate.nullish(),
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
  "offerType": z.string().describe("Path parameter offerType.").optional(),
  "publisherId": z.string().describe("Path parameter publisherId.").optional(),
  "offerId": z.string().describe("Path parameter offerId.").optional(),
  "planId": z.string().describe("Path parameter planId.").optional(),
  "properties": AgreementPropertiesInput.describe(
    "Represents the properties of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MarketplaceOrdering/offerTypes/publishers/offers/plans/agreements. Registered at `@swamp/azure/marketplaceordering/offer-type-publisher-offer-plan-agreement`. */
export const model = {
  type:
    "@swamp/azure/marketplaceordering/offer-type-publisher-offer-plan-agreement",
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
        "Microsoft.MarketplaceOrdering/offerTypes/publishers/offers/plans/agreements as last read from Azure",
      schema: AgreementTerms,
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
    create: {
      description:
        "Create the offer-type-publisher-offer-plan-agreement, or converge it to the definition (PUT is idempotent).",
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
      description: "Get marketplace terms.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the offer-type-publisher-offer-plan-agreement is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
