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

// Auto-generated extension model for @swamp/azure/marketplace/sku-by-billing-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Marketplace/skus.
 *
 * SKU resource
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Marketplace/skus/{skuId}",
    "lro": false,
    "query": [
      {
        "arg": "language",
        "wire": "language",
      },
      {
        "arg": "includeStopSold",
        "wire": "includeStopSold",
      },
      {
        "arg": "includeFutureAvailabilities",
        "wire": "includeFutureAvailabilities",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
    ],
  },
  "list:listByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Marketplace/skus",
    "lro": false,
    "query": [
      {
        "arg": "serviceFamily",
        "wire": "serviceFamily",
      },
      {
        "arg": "service",
        "wire": "service",
      },
      {
        "arg": "language",
        "wire": "language",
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
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Marketplace",
    "resourceType": "skus",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Marketplace/skus/{skuId}",
    "pathParams": {
      "billingAccountId": "billingAccountId",
      "billingProfileId": "billingProfileId",
      "skuId": "name",
    },
    "knownApiVersions": [
      "2025-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const Attribute = z.looseObject({
  "key": z.string().describe("The attribute key.").nullish(),
  "value": z.string().describe("The attribute value.").nullish(),
});

const SkuProperties = z.looseObject({
  "category": z.string().describe("The SKU category.").nullish(),
  "dataDiskType": z.string().describe("The data disk type, such as 'Ssd'.")
    .nullish(),
  "diskType": z.string().describe("The disk type, such as 'Ssd'.").nullish(),
  "numberOfCores": z.string().describe("The number of cores.").nullish(),
  "ram": z.string().describe("The RAM.").nullish(),
  "vCpu": z.string().describe("The number of virtual CPUs.").nullish(),
  "armSkuName": z.string().describe("The ARM SKU name.").nullish(),
  "accessTier": z.string().describe("The access tier, such as 'Standard'.")
    .nullish(),
});

const OfferingProperties = z.looseObject({
  "meterType": z.string().describe("The meter type.").nullish(),
  "billingMeterId": z.string().describe("The billing meter id.").nullish(),
  "offeringId": z.string().describe("The offering id.").nullish(),
  "productCode": z.string().describe("The product code (UPN).").nullish(),
  "termId": z.string().describe("The term id.").nullish(),
  "type": z.string().describe(
    "The pricing property type (e.g., Consumption, Reservation, Entitlement).",
  ).nullish(),
});

const ProductAlternateIds = z.looseObject({
  "applicablePromotion": z.array(z.string()).describe(
    "Applicable promotion product identifiers.",
  ).nullish(),
  "addOnParent": z.array(z.string()).describe(
    "Add-on parent product identifiers.",
  ).nullish(),
  "applicableFuturePriceConcession": z.array(z.string()).describe(
    "Applicable future price concession product identifiers.",
  ).nullish(),
  "benefitSku": z.array(z.string()).describe("Benefit SKU product identifiers.")
    .nullish(),
  "includedInBundle": z.array(z.string()).describe(
    "Included in bundle product identifiers.",
  ).nullish(),
  "associatedSku": z.array(z.string()).describe(
    "Associated SKU product identifiers.",
  ).nullish(),
});

const SkuAlternateIds = z.looseObject({
  "aadSkuId": z.array(z.string()).describe("AAD SKU identifiers.").nullish(),
  "legacyOfferGuid": z.array(z.string()).describe(
    "Legacy offer GUID identifiers.",
  ).nullish(),
  "applicablePromotion": z.array(z.string()).describe(
    "Applicable promotion identifiers.",
  ).nullish(),
  "addOnParent": z.array(z.string()).describe("Add-on parent identifiers.")
    .nullish(),
  "applicableFuturePriceConcession": z.array(z.string()).describe(
    "Applicable future price concession identifiers.",
  ).nullish(),
  "benefitSku": z.array(z.string()).describe("Benefit SKU identifiers.")
    .nullish(),
  "includedInBundle": z.array(z.string()).describe(
    "Included in bundle identifiers.",
  ).nullish(),
  "associatedSku": z.array(z.string()).describe("Associated SKU identifiers.")
    .nullish(),
  "products": ProductAlternateIds.describe(
    "Product-level alternate ids (product id without SKU id), used for OData lookup on SKUs of a specific product.",
  ).nullish(),
});

const SkuSummary = z.looseObject({
  "productId": z.string().describe("The unique id of the product.").nullish(),
  "productDisplayName": z.string().describe("Product display name.").nullish(),
  "productDescription": z.string().describe("The product description text.")
    .nullish(),
  "serviceFamily": z.string().describe(
    "The service family of the product, such as 'Compute'.",
  ).nullish(),
  "service": z.string().describe(
    "The service name of the product, such as 'Virtual Machines'.",
  ).nullish(),
  "publisherId": z.string().describe("Publisher id.").nullish(),
  "publisherType": z.string().describe(
    "Identifies the publisher relationship to Microsoft for support and partnership classification.\\n- `Microsoft` - First-party Microsoft product with direct Microsoft support and development\\n- `ThirdParty` - Independent software vendor product with publisher-provided support and maintenance",
  ).nullish(),
  "productType": z.string().describe("Offer type.").nullish(),
  "productSubType": z.string().describe("Product sub type.").nullish(),
  "summary": z.string().describe("Product summary.").nullish(),
  "productAttributes": z.array(Attribute).describe("The product attributes.")
    .nullish(),
  "skuName": z.string().describe("SKU name.").nullish(),
  "skuId": z.string().describe("SKU id.").nullish(),
  "skuType": z.string().describe("SKU type.").nullish(),
  "language": z.string().describe("Language code for the SKU content.")
    .nullish(),
  "skuDescription": z.string().describe("SKU description localized.").nullish(),
  "skuTitle": z.string().describe("SKU title localized.").nullish(),
  "lastModifiedDateTime": z.string().describe("Latest update date of the SKU.")
    .nullish(),
  "location": z.string().describe("Location (region).").nullish(),
  "armRegionName": z.string().describe("The ARM region name.").nullish(),
  "cloud": z.string().describe("The cloud, such as 'Global'.").nullish(),
  "locationType": z.string().describe("The location type, such as 'Region'.")
    .nullish(),
  "region": z.string().describe("The region.").nullish(),
  "skuGroupId": z.string().describe("The SKU group id.").nullish(),
  "zone": z.string().describe("The zone, such as 'Zone 1'.").nullish(),
  "feature": z.string().describe("The feature.").nullish(),
  "serviceType": z.string().describe("The service type.").nullish(),
  "minQuantity": z.number().int().describe("Minimum order quantity.").nullish(),
  "maxQuantity": z.number().int().describe("Maximum order quantity.").nullish(),
  "cspState": z.string().describe(
    "Controls plan availability and partner access within the Microsoft Cloud Solution Provider (CSP) program.\\n- `OptIn` - Enables all authorized Cloud Solution Provider partners to resell and deploy the product to customers\\n- `OptOut` - Excluded from Cloud Solution Provider program, available only through direct channels\\n- `SelectiveOptIn` - Available only to selected Cloud Solution Provider partners for resale and customer deployment",
  ).nullish(),
  "hasRi": z.boolean().describe(
    "A value indicating whether the SKU supports reservations.",
  ).nullish(),
  "skuAttributes": z.array(Attribute).describe("The SKU attributes.").nullish(),
  "skuProperties": SkuProperties.describe("The SKU properties.").nullish(),
  "offeringProperties": z.array(OfferingProperties).describe(
    "Offering properties such as: product code (UPN), term id, meter type, offering id.",
  ).nullish(),
  "alternateIds": SkuAlternateIds.describe("Alternate ids for the SKU.")
    .nullish(),
  "offeringType": z.string().describe("Offering type of product family Offers.")
    .nullish(),
  "categoryIds": z.array(z.string()).describe("Category IDs for this SKU.")
    .nullish(),
  "pricingAudiences": z.array(z.string()).describe(
    "Pricing audiences for the SKU.",
  ).nullish(),
});

const Sku = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Sku").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SkuSummary.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "billingAccountId": z.string().describe("Path parameter billingAccountId.")
    .optional(),
  "billingProfileId": z.string().describe("Path parameter billingProfileId.")
    .optional(),
  "name": z.string().describe(
    "Name of the sku-by-billing-profile (path parameter skuId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Marketplace/skus. Registered at `@swamp/azure/marketplace/sku-by-billing-profile`. */
export const model = {
  type: "@swamp/azure/marketplace/sku-by-billing-profile",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: billingAccountId, billingProfileId, name",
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
      description: "Microsoft.Marketplace/skus as last read from Azure",
      schema: Sku,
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
        "A sku-by-billing-profile found by list, named from its ARM ID",
      schema: Sku,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a single SKU with availabilities for the given billing account and billing profile.",
      arguments: z.object({
        "language": z.string().describe(
          "Language to search, ISO 639-1 two-letter code, possible values - 'en,cs,de,es,fr,hu,it,ja,ko,nl,pl,pt-br,pt-pt,ru,sv,tr,id,zh-hans,zh-hant'. Default is 'en'.",
        ).optional(),
        "includeStopSold": z.boolean().describe(
          "Include stop-sold SKUs in the response. Default is false.",
        ).optional(),
        "includeFutureAvailabilities": z.boolean().describe(
          "Include availabilities whose start date is in the future. Default is false.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sku-by-billing-profile is gone.",
      arguments: z.object({
        "language": z.string().describe(
          "Language to search, ISO 639-1 two-letter code, possible values - 'en,cs,de,es,fr,hu,it,ja,ko,nl,pl,pt-br,pt-pt,ru,sv,tr,id,zh-hans,zh-hant'. Default is 'en'.",
        ).optional(),
        "includeStopSold": z.boolean().describe(
          "Include stop-sold SKUs in the response. Default is false.",
        ).optional(),
        "includeFutureAvailabilities": z.boolean().describe(
          "Include availabilities whose start date is in the future. Default is false.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List sku-by-billing-profile resources; each is stored as an item named from its ARM ID. Operations: listByBillingProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingProfile"]).default(
          "listByBillingProfile",
        )
          .describe("Which list operation to call"),
        "serviceFamily": z.string().describe(
          "The service family to filter by, such as 'Compute'.",
        ).optional(),
        "service": z.string().describe(
          "The service to filter by, such as 'Virtual Machines'.",
        ).optional(),
        "language": z.string().describe(
          "Language to search, ISO 639-1 two-letter code, possible values - 'en,cs,de,es,fr,hu,it,ja,ko,nl,pl,pt-br,pt-pt,ru,sv,tr,id,zh-hans,zh-hant'. Default is 'en'.",
        ).optional(),
        "locations": z.array(z.string()).describe(
          "Return SKUs available in the selected locations. Enumeration of the Azure datacenter regions. See https://azure.microsoft.com/regions/.",
        ).optional(),
        "$filter": z.string().describe(
          "Filters the results, based on a Boolean condition. Example: $filter=serviceFamily eq 'Compute'. Fields that can be filtered by are:\n- `productId`\n- `serviceFamily`\n- `service`\n- `skuId`\n- `skuName`\n- `skuType`\n- `armRegionName`\n- `location`\n- `publisherId`\n- `productType`",
        ).optional(),
        "$select": z.string().describe(
          "Selects which properties to include in the results. Example: $select=skuName,skuId",
        ).optional(),
        "$expand": z.string().describe("Expands related entities inline.")
          .optional(),
        "$orderBy": z.string().describe(
          "Ordering expression for the results using OData notation. Avoid using orderBy unless essential as this may impact the latency of your request. Example: $orderBy=skuName desc. This API only supports ordering by a single field. Fields that can be ordered by are:\n- `lastModifiedDateTime`\n- `skuName`\n- `skuId`\n- `productId`\n- `serviceFamily`\n- `service`",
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
  },
};
