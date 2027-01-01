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

// Auto-generated extension model for @swamp/azure/marketplace/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Marketplace operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "listByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Marketplace/products",
    "lro": false,
    "query": [
      {
        "arg": "language",
        "wire": "language",
      },
      {
        "arg": "excludePublicOffersAndPublicPlans",
        "wire": "excludePublicOffersAndPublicPlans",
      },
      {
        "arg": "locations",
        "wire": "locations",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$orderBy",
        "wire": "$orderBy",
      },
      {
        "arg": "$search",
        "wire": "$search",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "billingProfileId": "billingProfileId",
    },
  },
  "listByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Marketplace/products",
    "lro": false,
    "query": [
      {
        "arg": "language",
        "wire": "language",
      },
      {
        "arg": "excludePublicOffersAndPublicPlans",
        "wire": "excludePublicOffersAndPublicPlans",
      },
      {
        "arg": "locations",
        "wire": "locations",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$orderBy",
        "wire": "$orderBy",
      },
      {
        "arg": "$search",
        "wire": "$search",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "listByTenant": {
    "verb": "GET",
    "path": "/providers/Microsoft.Marketplace/products",
    "lro": false,
    "query": [
      {
        "arg": "market",
        "wire": "market",
      },
      {
        "arg": "language",
        "wire": "language",
      },
      {
        "arg": "excludePublicOffersAndPublicPlans",
        "wire": "excludePublicOffersAndPublicPlans",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$orderBy",
        "wire": "$orderBy",
      },
      {
        "arg": "$search",
        "wire": "$search",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
    ],
  },
  "postArm": {
    "verb": "POST",
    "path": "/providers/Microsoft.Marketplace/search",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "searchQuery",
        "wire": "searchQuery",
      },
      {
        "arg": "publisherName",
        "wire": "publisherName",
      },
      {
        "arg": "skip",
        "wire": "skip",
      },
      {
        "arg": "take",
        "wire": "take",
      },
      {
        "arg": "isAzureBenefitEligible",
        "wire": "isAzureBenefitEligible",
      },
      {
        "arg": "isMicrosoftProduct",
        "wire": "isMicrosoftProduct",
      },
      {
        "arg": "isThirdParty",
        "wire": "isThirdParty",
      },
      {
        "arg": "isCoreVm",
        "wire": "isCoreVm",
      },
      {
        "arg": "isPreferredSolution",
        "wire": "isPreferredSolution",
      },
      {
        "arg": "isAdditionalPurchaseRequired",
        "wire": "isAdditionalPurchaseRequired",
      },
      {
        "arg": "isPowerBICertified",
        "wire": "isPowerBICertified",
      },
      {
        "arg": "isIndustryCloud",
        "wire": "isIndustryCloud",
      },
      {
        "arg": "languages",
        "wire": "languages",
      },
      {
        "arg": "stores",
        "wire": "stores",
      },
      {
        "arg": "select",
        "wire": "select",
      },
      {
        "arg": "sortBy",
        "wire": "sortBy",
      },
      {
        "arg": "offerTypes",
        "wire": "offerTypes",
      },
      {
        "arg": "pricingTypes",
        "wire": "pricingTypes",
      },
      {
        "arg": "privateStoreAllowances",
        "wire": "privateStoreAllowances",
      },
      {
        "arg": "appSourceIndustries",
        "wire": "appSourceIndustries",
      },
      {
        "arg": "operatingSystems",
        "wire": "operatingSystems",
      },
      {
        "arg": "appSourceCategories",
        "wire": "appSourceCategories",
      },
      {
        "arg": "azureIndustries",
        "wire": "azureIndustries",
      },
      {
        "arg": "azureCategories",
        "wire": "azureCategories",
      },
      {
        "arg": "azurePortalCategories",
        "wire": "azurePortalCategories",
      },
      {
        "arg": "facets",
        "wire": "facets",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-02-02",
    ],
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
      {
        "arg": "x-ms-app",
        "wire": "x-ms-app",
      },
    ],
  },
  "getApiKeysList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Marketplace/keys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Marketplace/keys/{apiKeyAlias}/create",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01-preview",
    ],
    "pathArgs": {
      "apiKeyAlias": "apiKeyAlias",
    },
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
  "revokeApiKeyPost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Marketplace/keys/{apiKeyAlias}/revoke",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-01-01-preview",
    ],
    "pathArgs": {
      "apiKeyAlias": "apiKeyAlias",
    },
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
  "edgeZonesProductsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Marketplace/locations/{location}/edgeZones/{edgeZone}/products",
    "lro": false,
    "query": [
      {
        "arg": "language",
        "wire": "language",
      },
      {
        "arg": "market",
        "wire": "market",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-07-31",
    ],
    "pathArgs": {
      "location": "location",
      "edgeZone": "edgeZone",
    },
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Marketplace/products",
    "lro": false,
    "query": [
      {
        "arg": "language",
        "wire": "language",
      },
      {
        "arg": "excludePublicOffersAndPublicPlans",
        "wire": "excludePublicOffersAndPublicPlans",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$orderBy",
        "wire": "$orderBy",
      },
      {
        "arg": "$search",
        "wire": "$search",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listByBillingProfile": {
    "provider": "Microsoft.Marketplace",
    "resourceType": "products",
    "instancePath": "/providers/Microsoft.Marketplace/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
    ],
    "fieldVersions": [],
  },
  "listByBillingAccount": {
    "provider": "Microsoft.Marketplace",
    "resourceType": "products",
    "instancePath": "/providers/Microsoft.Marketplace/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
    ],
    "fieldVersions": [],
  },
  "listByTenant": {
    "provider": "Microsoft.Marketplace",
    "resourceType": "products",
    "instancePath": "/providers/Microsoft.Marketplace/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
    ],
    "fieldVersions": [],
  },
  "postArm": {
    "provider": "Microsoft.Marketplace",
    "resourceType": "search",
    "instancePath": "/providers/Microsoft.Marketplace/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-02-02",
    ],
    "fieldVersions": [],
  },
  "getApiKeysList": {
    "provider": "Microsoft.Marketplace",
    "resourceType": "keys",
    "instancePath": "/providers/Microsoft.Marketplace/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "post": {
    "provider": "Microsoft.Marketplace",
    "resourceType": "keys/create",
    "instancePath": "/providers/Microsoft.Marketplace/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "revokeApiKeyPost": {
    "provider": "Microsoft.Marketplace",
    "resourceType": "keys/revoke",
    "instancePath": "/providers/Microsoft.Marketplace/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "edgeZonesProductsList": {
    "provider": "Microsoft.Marketplace",
    "resourceType": "locations/edgeZones/products",
    "instancePath": "/providers/Microsoft.Marketplace/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-07-31",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.Marketplace",
    "resourceType": "products",
    "instancePath": "/providers/Microsoft.Marketplace/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
    ],
    "fieldVersions": [],
  },
};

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
});

/** Swamp extension model for Microsoft.Marketplace operations. Registered at `@swamp/azure/marketplace/provider`. */
export const model = {
  type: "@swamp/azure/marketplace/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: listByBillingProfile, listByBillingAccount, post, revokeApiKeyPost, edgeZonesProductsList",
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "listByBillingProfile": {
      description: "Lists products for billing profile.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "billingProfileId": z.string().describe(
          "Path parameter billingProfileId.",
        ),
        "language": z.string().describe(
          "Language to search, ISO 639-1 two-letter code, possible values - 'en,cs,de,es,fr,hu,it,ja,ko,nl,pl,pt-br,pt-pt,ru,sv,tr,id,zh-hans,zh-hant'. Default is \"en\"",
        ).optional(),
        "excludePublicOffersAndPublicPlans": z.boolean().describe(
          "Whether to exclude public offers and public plans from the response. Default is false, which means that public offers and public plans are included in the response. If set to true, only private plans will be returned.",
        ).optional(),
        "locations": z.string().describe(
          "Return products available in selected location. Enumeration of the Azure datacenter regions. See https://azure.microsoft.com/regions/",
        ).optional(),
        "$filter": z.string().describe(
          "Filters the results, based on a Boolean condition. Example: $filter=productType eq 'VirtualMachine'. Fields that can be filtered by are:\n- `displayName`\n- `productId`\n- `popularity`\n- `categoryIds`\n- `industryIds`\n- `publisherId`\n- `uniqueProductId`\n- `productType`\n- `operatingSystems`\n- `pricingTypes`\n- `publisherDisplayName`\n- `longSummary`\n- `summary`\n- `linkedAddinsTypes`\n- `description`\n- `supportedProducts`\n- `applicableProducts`\n- `lastModifiedDateTime`\n- `plan.planId`\n- `plan.displayName`\n- `plan.cspState`\n- `plan.altStackReference`\n- `plan.stackType`\n- `plan.categoryIds`\n- `plan.hasProtectedArtifacts`\n- `plan.pricingTypes`\n- `plan.summary`\n- `plan.description`\n- `plan.skuId`\n- `plan.displayRank`\n- `plan.isPrivate`",
        ).optional(),
        "$select": z.string().describe(
          "Selects which properties to include in the results. Example: $select=displayName",
        ).optional(),
        "$expand": z.string().describe("Expands related entities inline")
          .optional(),
        "$orderBy": z.string().describe(
          "Ordering expression for the results using OData notation. Avoid using orderby unless essential as this may impact the latency of your request.  Example: $orderby=displayName desc.This API only supports ordering by a single field. Fields that can be ordered by are:\n- `lastModifiedDateTime`\n- `uniqueProductId`\n- `productType`\n- `displayName`\n- `publisherId`'",
        ).optional(),
        "$search": z.string().describe(
          "Optional search by display name, publisher display name, or keywords. Example $search=Microsoft",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByBillingProfile"],
          OPS["listByBillingProfile"],
          "listByBillingProfile",
          args,
          false,
        ),
    },
    "listByBillingAccount": {
      description: "Lists products for billing account.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "language": z.string().describe(
          "Language to search, ISO 639-1 two-letter code, possible values - 'en,cs,de,es,fr,hu,it,ja,ko,nl,pl,pt-br,pt-pt,ru,sv,tr,id,zh-hans,zh-hant'. Default is \"en\"",
        ).optional(),
        "excludePublicOffersAndPublicPlans": z.boolean().describe(
          "Whether to exclude public offers and public plans from the response. Default is false, which means that public offers and public plans are included in the response. If set to true, only private plans will be returned.",
        ).optional(),
        "locations": z.string().describe(
          "Return products available in selected location. Enumeration of the Azure datacenter regions. See https://azure.microsoft.com/regions/",
        ).optional(),
        "$filter": z.string().describe(
          "Filters the results, based on a Boolean condition. Example: $filter=productType eq 'VirtualMachine'. Fields that can be filtered by are:\n- `displayName`\n- `productId`\n- `popularity`\n- `categoryIds`\n- `industryIds`\n- `publisherId`\n- `uniqueProductId`\n- `productType`\n- `operatingSystems`\n- `pricingTypes`\n- `publisherDisplayName`\n- `longSummary`\n- `summary`\n- `linkedAddinsTypes`\n- `description`\n- `supportedProducts`\n- `applicableProducts`\n- `lastModifiedDateTime`\n- `plan.planId`\n- `plan.displayName`\n- `plan.cspState`\n- `plan.altStackReference`\n- `plan.stackType`\n- `plan.categoryIds`\n- `plan.hasProtectedArtifacts`\n- `plan.pricingTypes`\n- `plan.summary`\n- `plan.description`\n- `plan.skuId`\n- `plan.displayRank`\n- `plan.isPrivate`",
        ).optional(),
        "$select": z.string().describe(
          "Selects which properties to include in the results. Example: $select=displayName",
        ).optional(),
        "$expand": z.string().describe("Expands related entities inline")
          .optional(),
        "$orderBy": z.string().describe(
          "Ordering expression for the results using OData notation. Avoid using orderby unless essential as this may impact the latency of your request.  Example: $orderby=displayName desc.This API only supports ordering by a single field. Fields that can be ordered by are:\n- `lastModifiedDateTime`\n- `uniqueProductId`\n- `productType`\n- `displayName`\n- `publisherId`'",
        ).optional(),
        "$search": z.string().describe(
          "Optional search by display name, publisher display name, or keywords. Example $search=Microsoft",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByBillingAccount"],
          OPS["listByBillingAccount"],
          "listByBillingAccount",
          args,
          false,
        ),
    },
    "listByTenant": {
      description: "Lists products for tenant.",
      arguments: z.object({
        "market": z.string().describe(
          "Product market value  (the response will include only products that can be sold in the specified market)\nPossible values can be found at https://docs.microsoft.com/en-us/azure/marketplace/marketplace-geo-availability-currencies. Example: 'US'",
        ).optional(),
        "language": z.string().describe(
          "Language to search, ISO 639-1 two-letter code, possible values - 'en,cs,de,es,fr,hu,it,ja,ko,nl,pl,pt-br,pt-pt,ru,sv,tr,id,zh-hans,zh-hant'. Default is \"en\"",
        ).optional(),
        "excludePublicOffersAndPublicPlans": z.boolean().describe(
          "Whether to exclude public offers and public plans from the response. Default is false, which means that public offers and public plans are included in the response. If set to true, only private plans will be returned.",
        ).optional(),
        "$filter": z.string().describe(
          "Filters the results, based on a Boolean condition. Example: $filter=productType eq 'VirtualMachine'. Fields that can be filtered by are:\n- `displayName`\n- `productId`\n- `popularity`\n- `categoryIds`\n- `industryIds`\n- `publisherId`\n- `uniqueProductId`\n- `productType`\n- `operatingSystems`\n- `pricingTypes`\n- `publisherDisplayName`\n- `longSummary`\n- `summary`\n- `linkedAddinsTypes`\n- `description`\n- `supportedProducts`\n- `applicableProducts`\n- `lastModifiedDateTime`\n- `plan.planId`\n- `plan.displayName`\n- `plan.cspState`\n- `plan.altStackReference`\n- `plan.stackType`\n- `plan.categoryIds`\n- `plan.hasProtectedArtifacts`\n- `plan.pricingTypes`\n- `plan.summary`\n- `plan.description`\n- `plan.skuId`\n- `plan.displayRank`\n- `plan.isPrivate`",
        ).optional(),
        "$select": z.string().describe(
          "Selects which properties to include in the results. Example: $select=displayName",
        ).optional(),
        "$expand": z.string().describe("Expands related entities inline")
          .optional(),
        "$orderBy": z.string().describe(
          "Ordering expression for the results using OData notation. Avoid using orderby unless essential as this may impact the latency of your request.  Example: $orderby=displayName desc.This API only supports ordering by a single field. Fields that can be ordered by are:\n- `lastModifiedDateTime`\n- `uniqueProductId`\n- `productType`\n- `displayName`\n- `publisherId`'",
        ).optional(),
        "$search": z.string().describe(
          "Optional search by display name, publisher display name, or keywords. Example $search=Microsoft",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByTenant"],
          OPS["listByTenant"],
          "listByTenant",
          args,
          false,
        ),
    },
    "postArm": {
      description:
        "Returns a list of azure private store marketplace catalog offers and total count and facets",
      arguments: z.object({
        "x-ms-client-tenant-id": z.string(),
        "x-ms-app": z.string().optional(),
        "searchQuery": z.string().nullish(),
        "publisherName": z.string().nullish(),
        "skip": z.number().int().nullish(),
        "take": z.number().int().nullish(),
        "isAzureBenefitEligible": z.boolean().nullish(),
        "isMicrosoftProduct": z.boolean().nullish(),
        "isThirdParty": z.boolean().nullish(),
        "isCoreVm": z.boolean().nullish(),
        "isPreferredSolution": z.boolean().nullish(),
        "isAdditionalPurchaseRequired": z.boolean().nullish(),
        "isPowerBICertified": z.boolean().nullish(),
        "isIndustryCloud": z.boolean().nullish(),
        "languages": z.array(z.string()).nullish(),
        "stores": z.array(z.string()).nullish(),
        "select": z.array(z.string()).nullish(),
        "sortBy": z.array(z.string()).nullish(),
        "offerTypes": z.array(z.string()).nullish(),
        "pricingTypes": z.array(z.string()).nullish(),
        "privateStoreAllowances": z.array(z.string()).nullish(),
        "appSourceIndustries": z.array(z.string()).nullish(),
        "operatingSystems": z.array(z.string()).nullish(),
        "appSourceCategories": z.array(z.string()).nullish(),
        "azureIndustries": z.array(z.string()).nullish(),
        "azureCategories": z.array(z.string()).nullish(),
        "azurePortalCategories": z.array(z.string()).nullish(),
        "facets": z.array(z.string()).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["postArm"],
          OPS["postArm"],
          "postArm",
          args,
          false,
        ),
    },
    "getApiKeysList": {
      description:
        "Retrieves a list of API keys associated with a selected subscription. Please note that this API is currently in a preview state and requires sign-up to the 'Discovery Api Key Early Access' preview feature using a valid Azure subscription. For more information on this process please see the documentation for Marketplace Catalog APIs [here](https://learn.microsoft.com/en-us/rest/api/marketplacecatalog/dataplane/products/get?view=rest-marketplacecatalog-dataplane-2023-05-01-preview&tabs=HTTP)",
      arguments: z.object({
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant associated with the subscription.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getApiKeysList"],
          OPS["getApiKeysList"],
          "getApiKeysList",
          args,
          false,
        ),
    },
    "post": {
      description:
        "Generates an API key, granting access to the full range of Marketplace Catalog APIs. Please note that this API is currently in a preview state and requires sign-up to the 'Discovery Api Key Early Access' preview feature using a valid Azure subscription. For more information on this process please see the documentation for Marketplace Catalog APIs [here](https://learn.microsoft.com/en-us/rest/api/marketplacecatalog/dataplane/products/get?view=rest-marketplacecatalog-dataplane-2023-05-01-preview&tabs=HTTP)",
      arguments: z.object({
        "apiKeyAlias": z.string().describe("Path parameter apiKeyAlias."),
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant associated with the subscription.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["post"], OPS["post"], "post", args, false),
    },
    "revokeApiKeyPost": {
      description:
        "Revokes an active API key. Please note that this API is currently in a preview state and requires sign-up to the 'Discovery Api Key Early Access' preview feature using a valid Azure subscription. For more information on this process please see the documentation for Marketplace Catalog APIs [here](https://learn.microsoft.com/en-us/rest/api/marketplacecatalog/dataplane/products/get?view=rest-marketplacecatalog-dataplane-2023-05-01-preview&tabs=HTTP)",
      arguments: z.object({
        "apiKeyAlias": z.string().describe("Path parameter apiKeyAlias."),
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant associated with the subscription.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["revokeApiKeyPost"],
          OPS["revokeApiKeyPost"],
          "revokeApiKeyPost",
          args,
          false,
        ),
    },
    "edgeZonesProductsList": {
      description: "Get a list of edge zone products",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "edgeZone": z.string().describe("Path parameter edgeZone."),
        "language": z.string().describe("The language of the free texts")
          .optional(),
        "market": z.string().describe("The required market").optional(),
        "$select": z.string().describe(
          "Properties to be returned in the response.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The optional page continuation token that is used in the event of paginated result.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["edgeZonesProductsList"],
          OPS["edgeZonesProductsList"],
          "edgeZonesProductsList",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description: "Lists products for subscription.",
      arguments: z.object({
        "language": z.string().describe(
          "Language to search, ISO 639-1 two-letter code, possible values - 'en,cs,de,es,fr,hu,it,ja,ko,nl,pl,pt-br,pt-pt,ru,sv,tr,id,zh-hans,zh-hant'. Default is \"en\"",
        ).optional(),
        "excludePublicOffersAndPublicPlans": z.boolean().describe(
          "Whether to exclude public offers and public plans from the response. Default is false, which means that public offers and public plans are included in the response. If set to true, only private plans will be returned.",
        ).optional(),
        "$filter": z.string().describe(
          "Filters the results, based on a Boolean condition. Example: $filter=productType eq 'VirtualMachine'. Fields that can be filtered by are:\n- `displayName`\n- `productId`\n- `popularity`\n- `categoryIds`\n- `industryIds`\n- `publisherId`\n- `uniqueProductId`\n- `productType`\n- `operatingSystems`\n- `pricingTypes`\n- `publisherDisplayName`\n- `longSummary`\n- `summary`\n- `linkedAddinsTypes`\n- `description`\n- `supportedProducts`\n- `applicableProducts`\n- `lastModifiedDateTime`\n- `plan.planId`\n- `plan.displayName`\n- `plan.cspState`\n- `plan.altStackReference`\n- `plan.stackType`\n- `plan.categoryIds`\n- `plan.hasProtectedArtifacts`\n- `plan.pricingTypes`\n- `plan.summary`\n- `plan.description`\n- `plan.skuId`\n- `plan.displayRank`\n- `plan.isPrivate`",
        ).optional(),
        "$select": z.string().describe(
          "Selects which properties to include in the results. Example: $select=displayName",
        ).optional(),
        "$expand": z.string().describe("Expands related entities inline")
          .optional(),
        "$orderBy": z.string().describe(
          "Ordering expression for the results using OData notation. Avoid using orderby unless essential as this may impact the latency of your request.  Example: $orderby=displayName desc.This API only supports ordering by a single field. Fields that can be ordered by are:\n- `lastModifiedDateTime`\n- `uniqueProductId`\n- `productType`\n- `displayName`\n- `publisherId`'",
        ).optional(),
        "$search": z.string().describe(
          "Optional search by display name, publisher display name, or keywords. Example $search=Microsoft",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySubscription"],
          OPS["listBySubscription"],
          "listBySubscription",
          args,
          false,
        ),
    },
  },
};
