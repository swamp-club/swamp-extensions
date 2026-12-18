// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/billingbenefits/discount
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BillingBenefits/discounts.
 *
 * Resource definition for Discounts.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/discounts/{discountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/discounts/{discountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/discounts/{discountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/discounts/{discountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
    ],
  },
  "list:resourceGroupList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/discounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
    ],
  },
  "list:subscriptionList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.BillingBenefits/discounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/discounts/{discountName}/cancel",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "discounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/discounts/{discountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "discountName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-06-01",
        null,
      ],
      [
        "tags",
        "2026-06-01",
        null,
      ],
      [
        "location",
        "2026-06-01",
        null,
      ],
      [
        "properties",
        "2026-06-01",
        null,
      ],
      [
        "properties.entityType",
        "2026-06-01",
        null,
      ],
      [
        "properties.productCode",
        "2026-06-01",
        null,
      ],
      [
        "properties.startAt",
        "2026-06-01",
        null,
      ],
      [
        "properties.endAt",
        "2026-06-01",
        null,
      ],
      [
        "properties.systemId",
        "2026-06-01",
        null,
      ],
      [
        "properties.invitationId",
        "2026-06-01",
        null,
      ],
      [
        "properties.displayName",
        "2026-06-01",
        null,
      ],
      [
        "properties.appliedScopeType",
        "2026-06-01",
        null,
      ],
      [
        "managedBy",
        "2026-06-01",
        null,
      ],
      [
        "kind",
        "2026-06-01",
        null,
      ],
      [
        "identity",
        "2026-06-01",
        null,
      ],
      [
        "identity.type",
        "2026-06-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2026-06-01",
        null,
      ],
      [
        "sku",
        "2026-06-01",
        null,
      ],
      [
        "sku.name",
        "2026-06-01",
        null,
      ],
      [
        "sku.tier",
        "2026-06-01",
        null,
      ],
      [
        "sku.size",
        "2026-06-01",
        null,
      ],
      [
        "sku.family",
        "2026-06-01",
        null,
      ],
      [
        "sku.capacity",
        "2026-06-01",
        null,
      ],
      [
        "plan",
        "2026-06-01",
        null,
      ],
      [
        "plan.name",
        "2026-06-01",
        null,
      ],
      [
        "plan.publisher",
        "2026-06-01",
        null,
      ],
      [
        "plan.product",
        "2026-06-01",
        null,
      ],
      [
        "plan.promotionCode",
        "2026-06-01",
        null,
      ],
      [
        "plan.version",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DiscountPropertiesInput = z.looseObject({
  "entityType": z.string().describe(
    "This defines whether the entity being created is primary or affiliate. Supported values: primary, affiliate. Validation: Required, must match one of the 2 values. Known values: Primary, Affiliate.",
  ),
  "productCode": z.string().describe(
    "This is the catalog UPN for the product.",
  ),
  "startAt": z.string().describe(
    "Start date of the discount. Value is the date the discount started or will start in the future.",
  ),
  "endAt": z.string().describe(
    "End date of the discount. No duration will be supported. Allowed value is any date greater than or equal to startDate.",
  ).nullish(),
  "systemId": z.string().describe(
    "This is the globally unique identifier of the Discount which will not change for the lifetime of the Discount.",
  ).nullish(),
  "invitationId": z.string().describe(
    "Invitation identifier Set at create; cannot change.",
  ).nullish(),
  "displayName": z.string().describe(
    "This defines a user friendly display name for the discount.",
  ).nullish(),
  "appliedScopeType": z.string().describe(
    "List of applied scopes supported for discounts. Known values: BillingAccount, BillingProfile, Customer.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. E.g. P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const PlanInput = z.object({
  "name": z.string().describe(
    "A user defined name of the 3rd Party Artifact that is being procured.",
  ),
  "publisher": z.string().describe(
    "The publisher of the 3rd Party Artifact that is being bought. E.g. NewRelic",
  ),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured. E.g. NewRelic. Product maps to the OfferID specified for the artifact at the time of Data Market onboarding.",
  ),
  "promotionCode": z.string().describe(
    "A publisher provided promotion code as provisioned in Data Market for the said product/artifact.",
  ).nullish(),
  "version": z.string().describe("The version of the desired product/artifact.")
    .nullish(),
});

const PriceGuaranteePropertiesInput = z.object({
  "pricingPolicy": z.string().describe(
    "Supported values: Protected, Locked Known values: Protected, Locked.",
  ).nullish(),
  "priceGuaranteeDate": z.string().describe(
    "The date on which prices are to be used for guarantee calculation. Validation: expected to be 00 hours, Format: 2024-09-30T00:00:00Z. Must be in UTC.",
  ).nullish(),
});

const ConditionsItemInput = z.object({
  "conditionName": z.string().nullish(),
  "value": z.array(z.string()).describe("These items are open-ended strings.")
    .nullish(),
  "type": z.string().nullish(),
});

const CatalogClaimsItemInput = z.object({
  "catalogClaimsItemType": z.string().nullish(),
  "value": z.string().nullish(),
});

const MarketSetPricesItemsInput = z.object({
  "markets": z.array(z.string()),
  "value": z.number().describe(
    "The locked price for the priceable node. Validation: Required. Must be greater than or equal to 0. If the case of billing plans. This represents the price for each cycle charge.",
  ),
  "currency": z.string().describe(
    "The currency of the locked price value. Validation: Required. Must be a valid ISO 4217 3-letter currency code.",
  ),
});

const CustomPricePropertiesInput = z.object({
  "ruleType": z.string().describe(
    "The type of the priceable node pricing rule. Validation: Required. Supported values are fixedPriceLock, fixedListPrice, and priceCeiling. Known values: FixedPriceLock, FixedListPrice, PriceCeiling.",
  ),
  "catalogId": z.string().describe(
    "The catalog instance where the priceable node lives. Validation: Required. No defined format, will vary per team.",
  ),
  "catalogClaims": z.array(CatalogClaimsItemInput).describe(
    "The set of BigCat claims. Validation: Required. Must contain AgreementType, NationalCloud, and PricingAudience claims. Additionally requires AccessPass claim when creating custom price with action == consume on the pricing instructions.",
  ),
  "termUnits": z.string().describe(
    "The term units for the priceable node. Validation: Optional, Maximum length 128 characters. Must be present if and only if the availability derived by market, product, sku, and claims has terms.",
  ).nullish(),
  "billingPeriod": z.string().describe(
    "The billing period of the priceable node. Validation: Optional, Maximum length 128 characters. Only allowed if the availability derived by market, product, sku, and claims has terms and at least one of those terms has a billing period. When specified, termUnits must be specified.",
  ).nullish(),
  "meterType": z.string().describe(
    "Must be present if the market, product, sku, and claims, and optional term information resolves to multiple availabilities that only differ by meter type. Validation: Maximum length 128 characters.",
  ).nullish(),
  "marketSetPrices": z.array(MarketSetPricesItemsInput).describe(
    "The set of market set prices of the priceable node. Validation: Required. Must contain at least one element.",
  ),
});

const EntityTypeAffiliateDiscountCreate: z.ZodType = z.object({
  "entityType": z.literal("Affiliate"),
  "productCode": z.string().nullish(),
  "startAt": z.string().nullish(),
  "systemId": z.string().nullish(),
  "invitationId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "appliedScopeType": z.string().nullish(),
});

const PriceGuaranteePropertiesCreate: z.ZodType = z.object({
  "pricingPolicy": z.string().nullish(),
  "priceGuaranteeDate": z.string().nullish(),
});

const ConditionsItemCreate: z.ZodType = z.object({
  "conditionName": z.string().nullish(),
  "value": z.array(z.string()).nullish(),
  "type": z.string().nullish(),
});

const DiscountTypeAzurePromotionCreate: z.ZodType = z.object({
  "discountType": z.literal("AzurePromotion"),
  "applyDiscountOn": z.string().nullish(),
  "discountPercentage": z.number().nullish(),
  "discountCombinationRule": z.string().nullish(),
  "priceGuaranteeProperties": PriceGuaranteePropertiesCreate.nullish(),
  "conditions": z.array(ConditionsItemCreate).nullish(),
  "productFamilyName": z.string().nullish(),
});

const DiscountTypeProductFamilyCreate: z.ZodType = z.object({
  "discountType": z.literal("ProductFamily"),
  "applyDiscountOn": z.string().nullish(),
  "discountPercentage": z.number().nullish(),
  "discountCombinationRule": z.string().nullish(),
  "priceGuaranteeProperties": PriceGuaranteePropertiesCreate.nullish(),
  "conditions": z.array(ConditionsItemCreate).nullish(),
  "productFamilyName": z.string().nullish(),
});

const DiscountTypeProductCreate: z.ZodType = z.object({
  "discountType": z.literal("Product"),
  "applyDiscountOn": z.string().nullish(),
  "discountPercentage": z.number().nullish(),
  "discountCombinationRule": z.string().nullish(),
  "priceGuaranteeProperties": PriceGuaranteePropertiesCreate.nullish(),
  "conditions": z.array(ConditionsItemCreate).nullish(),
  "productFamilyName": z.string().nullish(),
  "productId": z.string().nullish(),
});

const DiscountTypeProductSkuCreate: z.ZodType = z.object({
  "discountType": z.literal("Sku"),
  "applyDiscountOn": z.string().nullish(),
  "discountPercentage": z.number().nullish(),
  "discountCombinationRule": z.string().nullish(),
  "priceGuaranteeProperties": PriceGuaranteePropertiesCreate.nullish(),
  "conditions": z.array(ConditionsItemCreate).nullish(),
  "productFamilyName": z.string().nullish(),
  "productId": z.string().nullish(),
  "skuId": z.string().nullish(),
});

const CatalogClaimsItemCreate: z.ZodType = z.object({
  "catalogClaimsItemType": z.string().nullish(),
  "value": z.string().nullish(),
});

const MarketSetPricesItemsCreate: z.ZodType = z.object({
  "markets": z.array(z.string()).nullish(),
  "value": z.number().nullish(),
  "currency": z.string().nullish(),
});

const CustomPricePropertiesCreate: z.ZodType = z.object({
  "ruleType": z.string().nullish(),
  "catalogId": z.string().nullish(),
  "catalogClaims": z.array(CatalogClaimsItemCreate).nullish(),
  "termUnits": z.string().nullish(),
  "billingPeriod": z.string().nullish(),
  "meterType": z.string().nullish(),
  "marketSetPrices": z.array(MarketSetPricesItemsCreate).nullish(),
});

const DiscountTypeCustomPriceCreate: z.ZodType = z.object({
  "discountType": z.literal("CustomPrice"),
  "applyDiscountOn": z.string().nullish(),
  "discountPercentage": z.number().nullish(),
  "discountCombinationRule": z.string().nullish(),
  "priceGuaranteeProperties": PriceGuaranteePropertiesCreate.nullish(),
  "conditions": z.array(ConditionsItemCreate).nullish(),
  "productFamilyName": z.string().nullish(),
  "productId": z.string().nullish(),
  "skuId": z.string().nullish(),
  "customPriceProperties": CustomPricePropertiesCreate.nullish(),
});

const DiscountTypeCustomPriceMultiCurrencyCreate: z.ZodType = z.object({
  "discountType": z.literal("CustomPriceMultiCurrency"),
  "applyDiscountOn": z.string().nullish(),
  "discountPercentage": z.number().nullish(),
  "discountCombinationRule": z.string().nullish(),
  "priceGuaranteeProperties": PriceGuaranteePropertiesCreate.nullish(),
  "conditions": z.array(ConditionsItemCreate).nullish(),
  "productFamilyName": z.string().nullish(),
  "productId": z.string().nullish(),
  "skuId": z.string().nullish(),
  "customPriceProperties": CustomPricePropertiesCreate.nullish(),
});

const DiscountTypePropertiesCreate: z.ZodType = z.union([
  DiscountTypeAzurePromotionCreate,
  DiscountTypeProductFamilyCreate,
  DiscountTypeProductCreate,
  DiscountTypeProductSkuCreate,
  DiscountTypeCustomPriceCreate,
  DiscountTypeCustomPriceMultiCurrencyCreate,
  z.object({
    "discountType": z.string().nullish(),
    "applyDiscountOn": z.string().nullish(),
    "discountPercentage": z.number().nullish(),
    "discountCombinationRule": z.string().nullish(),
    "priceGuaranteeProperties": PriceGuaranteePropertiesCreate.nullish(),
    "conditions": z.array(ConditionsItemCreate).nullish(),
  }),
]);

const EntityTypePrimaryDiscountCreate: z.ZodType = z.object({
  "entityType": z.literal("Primary"),
  "productCode": z.string().nullish(),
  "startAt": z.string().nullish(),
  "endAt": z.string().nullish(),
  "systemId": z.string().nullish(),
  "invitationId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "appliedScopeType": z.string().nullish(),
  "discountTypeProperties": DiscountTypePropertiesCreate.nullish(),
});

const DiscountPropertiesCreate: z.ZodType = z.union([
  EntityTypeAffiliateDiscountCreate,
  EntityTypePrimaryDiscountCreate,
  z.object({
    "entityType": z.string().nullish(),
    "productCode": z.string().nullish(),
    "startAt": z.string().nullish(),
    "endAt": z.string().nullish(),
    "systemId": z.string().nullish(),
    "invitationId": z.string().nullish(),
    "displayName": z.string().nullish(),
    "appliedScopeType": z.string().nullish(),
  }),
]);

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "version": z.string().nullish(),
});

const DiscountPatchRequestPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "endAt": z.string().nullish(),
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

const ProductDetailsBase = z.looseObject({
  "skuTitle": z.string().describe("SKU title of the product").nullish(),
  "productFamily": z.string().describe(
    'The product family, for example "Azure" or "M365".',
  ).nullish(),
  "productType": z.string().describe("The type of the product.").nullish(),
});

const DiscountProperties = z.looseObject({
  "entityType": z.string().describe(
    "This defines whether the entity being created is primary or affiliate. Supported values: primary, affiliate. Validation: Required, must match one of the 2 values.",
  ).nullish(),
  "productCode": z.string().describe("This is the catalog UPN for the product.")
    .nullish(),
  "startAt": z.string().describe(
    "Start date of the discount. Value is the date the discount started or will start in the future.",
  ).nullish(),
  "endAt": z.string().describe(
    "End date of the discount. No duration will be supported. Allowed value is any date greater than or equal to startDate.",
  ).nullish(),
  "systemId": z.string().describe(
    "This is the globally unique identifier of the Discount which will not change for the lifetime of the Discount.",
  ).nullish(),
  "provisioningState": z.union([z.string(), z.literal("Pending")]).describe(
    "The state of the resource. Supported values are Pending, Failed, Succeeded, Canceled.",
  ).nullish(),
  "billingAccountResourceId": z.string().describe(
    "Fully-qualified identifier of the billing account where the benefit is applied.",
  ).nullish(),
  "billingProfileResourceId": z.string().describe(
    "Fully-qualified identifier of the billing profile where the benefit is applied.",
  ).nullish(),
  "customerResourceId": z.string().describe(
    "Customer resource id where the benefit is scoped to.",
  ).nullish(),
  "invitationId": z.string().describe("Invitation identifier").nullish(),
  "displayName": z.string().describe(
    "This defines a user friendly display name for the discount.",
  ).nullish(),
  "status": z.string().describe(
    "Represents the current status of the discount.",
  ).nullish(),
  "benefitResourceId": z.string().describe(
    "Fully-qualified identifier of the benefit under applicable benefit list.",
  ).nullish(),
  "appliedScopeType": z.string().describe(
    "List of applied scopes supported for discounts.",
  ).nullish(),
  "productDetails": ProductDetailsBase.describe(
    "Product details including SKU title, product family, and product type.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed).",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. E.g. P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const Plan = z.looseObject({
  "name": z.string().describe(
    "A user defined name of the 3rd Party Artifact that is being procured.",
  ).nullish(),
  "publisher": z.string().describe(
    "The publisher of the 3rd Party Artifact that is being bought. E.g. NewRelic",
  ).nullish(),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured. E.g. NewRelic. Product maps to the OfferID specified for the artifact at the time of Data Market onboarding.",
  ).nullish(),
  "promotionCode": z.string().describe(
    "A publisher provided promotion code as provisioned in Data Market for the said product/artifact.",
  ).nullish(),
  "version": z.string().describe("The version of the desired product/artifact.")
    .nullish(),
});

const Discount = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the discount").nullish(),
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
  "properties": DiscountProperties.describe("Discount properties").nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type. E.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
  "etag": z.string().describe(
    "The etag field is *not* required. If it is provided in the response body, it must also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "sku": Sku.describe("The resource model definition representing SKU")
    .nullish(),
  "plan": Plan.describe("Plan for the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DiscountPropertiesCreate.nullish(),
  "managedBy": z.string().nullish(),
  "kind": z.string().nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "plan": PlanCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DiscountPatchRequestPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the discount (path parameter discountName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.looseObject({
    "entityType": z.union([
      z.string(),
      z.literal("Affiliate"),
      z.literal("Primary"),
    ]).describe(
      "This defines whether the entity being created is primary or affiliate. Supported values: primary, affiliate. Validation: Required, must match one of the 2 values. Known values: Primary, Affiliate.",
    ).nullish(),
    "productCode": z.string().describe(
      "This is the catalog UPN for the product.",
    ).nullish(),
    "startAt": z.string().describe(
      "Start date of the discount. Value is the date the discount started or will start in the future.",
    ).nullish(),
    "endAt": z.string().describe(
      "End date of the discount. No duration will be supported. Allowed value is any date greater than or equal to startDate.",
    ).nullish(),
    "systemId": z.string().describe(
      "This is the globally unique identifier of the Discount which will not change for the lifetime of the Discount.",
    ).nullish(),
    "invitationId": z.string().describe(
      "Invitation identifier Set at create; cannot change.",
    ).nullish(),
    "displayName": z.string().describe(
      "This defines a user friendly display name for the discount.",
    ).nullish(),
    "appliedScopeType": z.string().describe(
      "List of applied scopes supported for discounts. Known values: BillingAccount, BillingProfile, Customer.",
    ).nullish(),
    "discountTypeProperties": z.looseObject({
      "discountType": z.union([
        z.string(),
        z.literal("AzurePromotion"),
        z.literal("ProductFamily"),
        z.literal("Product"),
        z.literal("Sku"),
        z.literal("CustomPrice"),
        z.literal("CustomPriceMultiCurrency"),
      ]).describe(
        "Defines the type of discount. Supported values are ProductFamily, Product, Sku, CustomPrice, and CustomPriceMultiCurrency. Known values: ProductFamily, Product, Sku, CustomPrice, CustomPriceMultiCurrency, AzurePromotion.",
      ).nullish(),
      "applyDiscountOn": z.string().describe(
        "The customer action on which the discount is applied. Supported values are Purchase, Consume, and Renew. Validation: Required, one of supported values. Known values: Purchase, Consume, Renew.",
      ).nullish(),
      "discountPercentage": z.number().describe(
        "Discount percentage provided for the customer. Validation: Required unless this is a price rule.",
      ).nullish(),
      "discountCombinationRule": z.string().describe(
        "The discount combination rule when there are multiple applicable custom prices. Validation: Required. Supported values are Stackable and BestOf. Known values: BestOf, Stackable.",
      ).nullish(),
      "priceGuaranteeProperties": PriceGuaranteePropertiesInput.describe(
        "Set only in price guarantee scenario.",
      ).nullish(),
      "conditions": z.array(ConditionsItemInput).describe(
        "Array of conditions for the discount. Validation: Optional. Maximum length is 1000.",
      ).nullish(),
      "productFamilyName": z.string().describe(
        "Product family for which the discount is given. Validation: Optional",
      ).nullish(),
      "productId": z.string().describe(
        "Product ID for which the discount is given. Validation: Optional. No specific format, example: DZH318Z09V6F",
      ).nullish(),
      "skuId": z.string().describe(
        "ResourceSku for the given discount. Validation: Optional.",
      ).nullish(),
      "customPriceProperties": CustomPricePropertiesInput.describe(
        "Custom price properties for a given discount.",
      ).nullish(),
    }).describe("This defines the conditions for a given discount type.")
      .nullish(),
  }).describe("Discount properties").nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type. E.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value. Set at create; cannot change.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "sku": SkuInput.describe("The resource model definition representing SKU")
    .nullish(),
  "plan": PlanInput.describe("Plan for the resource.").nullish(),
});

/** Swamp extension model for Microsoft.BillingBenefits/discounts. Registered at `@swamp/azure/billingbenefits/discount`. */
export const model = {
  type: "@swamp/azure/billingbenefits/discount",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.BillingBenefits/discounts as last read from Azure",
      schema: Discount,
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
      description: "A discount found by list, named from its ARM ID",
      schema: Discount,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the discount, or converge it to the definition (PUT is idempotent).",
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
      description: "Get discount at resource group level",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the discount is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update discounts",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete discount. Clears the metadata from the user's view.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List discount resources; each is stored as an item named from its ARM ID. Operations: resourceGroupList, subscriptionList.",
      arguments: z.object({
        listOperation: z.enum(["resourceGroupList", "subscriptionList"])
          .default("resourceGroupList")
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
    "cancel": {
      description: "Cancel discount. Stops applying the benefit.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
  },
};
