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

// Auto-generated extension model for @swamp/azure/billingbenefits/credit
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BillingBenefits/credits.
 *
 * Credit resource definition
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/credits/{creditName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/credits/{creditName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/credits/{creditName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/credits/{creditName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/credits",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.BillingBenefits/credits",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/credits/{creditName}/cancel",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
  },
  "changeSponsor": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/credits/{creditName}/changeSponsor",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sponsorId",
        "wire": "sponsorId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "credits",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/credits/{creditName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "creditName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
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
        "properties.status",
        "2026-06-01",
        null,
      ],
      [
        "properties.productCode",
        "2026-06-01",
        null,
      ],
      [
        "properties.displayName",
        "2026-06-01",
        null,
      ],
      [
        "properties.reason",
        "2026-06-01",
        null,
      ],
      [
        "properties.reason.code",
        "2026-06-01",
        null,
      ],
      [
        "properties.reason.description",
        "2026-06-01",
        null,
      ],
      [
        "properties.credit",
        "2026-06-01",
        null,
      ],
      [
        "properties.credit.currencyCode",
        "2026-06-01",
        null,
      ],
      [
        "properties.credit.amount",
        "2026-06-01",
        null,
      ],
      [
        "properties.credit.grain",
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
        "properties.policies",
        "2026-06-01",
        null,
      ],
      [
        "properties.policies.redemption",
        "2026-06-01",
        null,
      ],
      [
        "properties.policies.expiration",
        "2026-06-01",
        null,
      ],
      [
        "properties.billingAccountResourceId",
        "2026-06-01",
        null,
      ],
      [
        "properties.breakdown",
        "2026-06-01",
        null,
      ],
      [
        "properties.breakdown[].allocation",
        "2026-06-01",
        null,
      ],
      [
        "properties.breakdown[].allocation.currencyCode",
        "2026-06-01",
        null,
      ],
      [
        "properties.breakdown[].allocation.amount",
        "2026-06-01",
        null,
      ],
      [
        "properties.breakdown[].allocation.grain",
        "2026-06-01",
        null,
      ],
      [
        "properties.breakdown[].startAt",
        "2026-06-01",
        null,
      ],
      [
        "properties.breakdown[].endAt",
        "2026-06-01",
        null,
      ],
      [
        "properties.breakdown[].dimensions",
        "2026-06-01",
        null,
      ],
      [
        "properties.breakdown[].dimensions[].key",
        "2026-06-01",
        null,
      ],
      [
        "properties.breakdown[].dimensions[].value",
        "2026-06-01",
        null,
      ],
      [
        "properties.systemId",
        "2026-06-01",
        null,
      ],
      [
        "properties.fundingSystemId",
        "2026-06-01",
        null,
      ],
      [
        "properties.resourceId",
        "2026-06-01",
        null,
      ],
      [
        "properties.invitationId",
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

const CreditReasonInput = z.object({
  "code": z.string().describe("The reason code for credit.").nullish(),
  "description": z.string().describe(
    "The free string description of the credit.",
  ).nullish(),
});

const CommitmentInput = z.object({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
  "grain": z.string().describe(
    "The grain of the commitment. Known values: Hourly, FullTerm, Unknown.",
  ).nullish(),
});

const CreditPoliciesInput = z.object({
  "redemption": z.string().describe(
    "Redemption policy of the Credit Known values: NotApplicable, AutoRedeem, ManualRedeem.",
  ).nullish(),
  "expiration": z.string().describe(
    "Expiration policy of the Credit Known values: None, SuspendBillingProfile.",
  ).nullish(),
});

const CreditDimensionInput = z.object({
  "key": z.string().describe(
    "The dimension key (e.g., productFamily, description, creditType)",
  ),
  "value": z.string().describe("The dimension value"),
});

const CreditBreakdownItemInput = z.object({
  "allocation": CommitmentInput.describe(
    "Allocation details including currency and amount for this breakdown item",
  ).nullish(),
  "startAt": z.string().describe("Start DateTime.").nullish(),
  "endAt": z.string().describe("End DateTime in UTC.").nullish(),
  "dimensions": z.array(CreditDimensionInput).describe(
    "Key-value pairs for additional parameters and metadata",
  ).nullish(),
});

const CreditPropertiesInput = z.object({
  "status": z.string().describe(
    "Status of the credit Known values: Unknown, Pending, Active, Succeeded, Canceled, Failed, Expired, Exhausted, NotStarted.",
  ).nullish(),
  "productCode": z.string().describe("Product UPN for the credit type")
    .nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "reason": CreditReasonInput.describe(
    "The reason for the credit. Not required if not applicable.",
  ).nullish(),
  "credit": CommitmentInput.describe(
    "The entire investment amount for the credit contract, including currency and amount",
  ).nullish(),
  "startAt": z.string().describe("Start DateTime.").nullish(),
  "endAt": z.string().describe("End DateTime in UTC.").nullish(),
  "policies": CreditPoliciesInput.describe(
    "Credit breakdown item representing a milestone, line-item, or no-charge service",
  ).nullish(),
  "billingAccountResourceId": z.string().describe(
    "Fully-qualified identifier of the billing account where the benefit is applied. Present only for Enterprise Agreement customers.",
  ).nullish(),
  "breakdown": z.array(CreditBreakdownItemInput).describe(
    "Credit line-items/milestones/no-charge services breakdown",
  ).nullish(),
  "systemId": z.string().describe("System identifier").nullish(),
  "fundingSystemId": z.string().describe(
    "Unique identifier (UUID) of the funding lot assigned by the benefit publisher. Used in credit transfer scenarios to trace the originating credit lot. Set at create; cannot change.",
  ).nullish(),
  "resourceId": z.string().describe(
    "Fully-qualified resource identifier of the resource. Format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/{benefitType}/{benefitName}.",
  ).nullish(),
  "invitationId": z.string().describe(
    "Invitation identifier Set at create; cannot change.",
  ).nullish(),
  "appliedScopeType": z.string().describe(
    "Type of the applied scope for the credit. Known values: BillingAccount, BillingProfile, Customer.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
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

const CreditReasonCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "description": z.string().nullish(),
});

const CommitmentCreate: z.ZodType = z.object({
  "currencyCode": z.string().nullish(),
  "amount": z.number().nullish(),
  "grain": z.string().nullish(),
});

const CreditPoliciesCreate: z.ZodType = z.object({
  "redemption": z.string().nullish(),
  "expiration": z.string().nullish(),
});

const CreditDimensionCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const CreditBreakdownItemCreate: z.ZodType = z.object({
  "allocation": CommitmentCreate.nullish(),
  "startAt": z.string().nullish(),
  "endAt": z.string().nullish(),
  "dimensions": z.array(CreditDimensionCreate).nullish(),
});

const CreditPropertiesCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "productCode": z.string().nullish(),
  "displayName": z.string().nullish(),
  "reason": CreditReasonCreate.nullish(),
  "credit": CommitmentCreate.nullish(),
  "startAt": z.string().nullish(),
  "endAt": z.string().nullish(),
  "policies": CreditPoliciesCreate.nullish(),
  "billingAccountResourceId": z.string().nullish(),
  "breakdown": z.array(CreditBreakdownItemCreate).nullish(),
  "systemId": z.string().nullish(),
  "fundingSystemId": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "invitationId": z.string().nullish(),
  "appliedScopeType": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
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

const CommitmentUpdate: z.ZodType = z.object({
  "currencyCode": z.string().nullish(),
  "amount": z.number().nullish(),
  "grain": z.string().nullish(),
});

const CreditDimensionUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const CreditBreakdownItemUpdate: z.ZodType = z.object({
  "allocation": CommitmentUpdate.nullish(),
  "startAt": z.string().nullish(),
  "endAt": z.string().nullish(),
  "dimensions": z.array(CreditDimensionUpdate).nullish(),
});

const CreditPatchPropertiesUpdate: z.ZodType = z.object({
  "credit": CommitmentUpdate.nullish(),
  "endAt": z.string().nullish(),
  "breakdown": z.array(CreditBreakdownItemUpdate).nullish(),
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

const CreditReason = z.looseObject({
  "code": z.string().describe("The reason code for credit.").nullish(),
  "description": z.string().describe(
    "The free string description of the credit.",
  ).nullish(),
});

const Commitment = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
  "grain": z.string().describe("The grain of the commitment.").nullish(),
});

const CreditPolicies = z.looseObject({
  "redemption": z.string().describe("Redemption policy of the Credit")
    .nullish(),
  "expiration": z.string().describe("Expiration policy of the Credit")
    .nullish(),
});

const CreditDimension = z.looseObject({
  "key": z.string().describe(
    "The dimension key (e.g., productFamily, description, creditType)",
  ).nullish(),
  "value": z.string().describe("The dimension value").nullish(),
});

const CreditBreakdownItem = z.looseObject({
  "allocation": Commitment.describe(
    "Allocation details including currency and amount for this breakdown item",
  ).nullish(),
  "startAt": z.string().describe("Start DateTime.").nullish(),
  "endAt": z.string().describe("End DateTime in UTC.").nullish(),
  "dimensions": z.array(CreditDimension).describe(
    "Key-value pairs for additional parameters and metadata",
  ).nullish(),
});

const Price = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
});

const CreditProductDetails = z.looseObject({
  "skuTitle": z.string().describe("SKU title of the product").nullish(),
  "productFamily": z.string().describe(
    'The product family, for example "Azure" or "M365".',
  ).nullish(),
  "productType": z.string().describe("The type of the product.").nullish(),
  "appliedOn": z.array(z.string()).describe(
    "Indicates where the credit benefit is applied (e.g., consume, invoice, or external application).",
  ).nullish(),
  "appliedPrice": z.string().describe(
    'Specifies which price point is used when applying the credit. Known values include "MarketPrice", "UnitPrice", and "BenefitGroupPrice:<groupId>" where <groupId> identifies the benefit group.',
  ).nullish(),
});

const CreditProperties = z.looseObject({
  "status": z.string().describe("Status of the credit").nullish(),
  "productCode": z.string().describe("Product UPN for the credit type")
    .nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "reason": CreditReason.describe(
    "The reason for the credit. Not required if not applicable.",
  ).nullish(),
  "credit": Commitment.describe(
    "The entire investment amount for the credit contract, including currency and amount",
  ).nullish(),
  "startAt": z.string().describe("Start DateTime.").nullish(),
  "endAt": z.string().describe("End DateTime in UTC.").nullish(),
  "policies": CreditPolicies.describe(
    "Credit breakdown item representing a milestone, line-item, or no-charge service",
  ).nullish(),
  "billingAccountResourceId": z.string().describe(
    "Fully-qualified identifier of the billing account where the benefit is applied. Present only for Enterprise Agreement customers.",
  ).nullish(),
  "billingProfileResourceId": z.string().describe(
    "Fully-qualified identifier of the billing profile where the benefit is applied. Present only for Field-led or Customer-led customers.",
  ).nullish(),
  "customerResourceId": z.string().describe(
    "Customer resource id where the benefit is scoped to.",
  ).nullish(),
  "breakdown": z.array(CreditBreakdownItem).describe(
    "Credit line-items/milestones/no-charge services breakdown",
  ).nullish(),
  "provisioningState": z.union([z.string(), z.literal("Pending")]).describe(
    "Provisioning state",
  ).nullish(),
  "systemId": z.string().describe("System identifier").nullish(),
  "orderId": z.string().describe(
    "Identifier of the $0 transaction created during credit acquisition.",
  ).nullish(),
  "fundingSystemId": z.string().describe(
    "Unique identifier (UUID) of the funding lot assigned by the benefit publisher. Used in credit transfer scenarios to trace the originating credit lot.",
  ).nullish(),
  "resourceId": z.string().describe(
    "Fully-qualified resource identifier of the resource. Format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/{benefitType}/{benefitName}.",
  ).nullish(),
  "invitationId": z.string().describe("Invitation identifier").nullish(),
  "consumed": Price.describe("Amount of benefit that has been consumed")
    .nullish(),
  "productDetails": CreditProductDetails.describe(
    "Product details including SKU title, product kind, offer type, and application details",
  ).nullish(),
  "appliedScopeType": z.string().describe(
    "Type of the applied scope for the credit.",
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
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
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

const Credit = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the credit").nullish(),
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
  "properties": CreditProperties.describe("Credit properties").nullish(),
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
  "properties": CreditPropertiesCreate.nullish(),
  "managedBy": z.string().nullish(),
  "kind": z.string().nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "plan": PlanCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": CreditPatchPropertiesUpdate.nullish(),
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
  "name": z.string().describe("Name of the credit (path parameter creditName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "status": z.string().describe(
      "Status of the credit Known values: Unknown, Pending, Active, Succeeded, Canceled, Failed, Expired, Exhausted, NotStarted.",
    ).nullish(),
    "productCode": z.string().describe("Product UPN for the credit type")
      .nullish(),
    "displayName": z.string().describe("Display name").nullish(),
    "reason": CreditReasonInput.describe(
      "The reason for the credit. Not required if not applicable.",
    ).nullish(),
    "credit": CommitmentInput.describe(
      "The entire investment amount for the credit contract, including currency and amount",
    ).nullish(),
    "startAt": z.string().describe("Start DateTime.").nullish(),
    "endAt": z.string().describe("End DateTime in UTC.").nullish(),
    "policies": CreditPoliciesInput.describe(
      "Credit breakdown item representing a milestone, line-item, or no-charge service",
    ).nullish(),
    "billingAccountResourceId": z.string().describe(
      "Fully-qualified identifier of the billing account where the benefit is applied. Present only for Enterprise Agreement customers.",
    ).nullish(),
    "breakdown": z.array(CreditBreakdownItemInput).describe(
      "Credit line-items/milestones/no-charge services breakdown",
    ).nullish(),
    "systemId": z.string().describe("System identifier").nullish(),
    "fundingSystemId": z.string().describe(
      "Unique identifier (UUID) of the funding lot assigned by the benefit publisher. Used in credit transfer scenarios to trace the originating credit lot. Set at create; cannot change.",
    ).nullish(),
    "resourceId": z.string().describe(
      "Fully-qualified resource identifier of the resource. Format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/{benefitType}/{benefitName}.",
    ).nullish(),
    "invitationId": z.string().describe(
      "Invitation identifier Set at create; cannot change.",
    ).nullish(),
    "appliedScopeType": z.string().describe(
      "Type of the applied scope for the credit. Known values: BillingAccount, BillingProfile, Customer.",
    ).nullish(),
  }).describe("Credit properties").nullish(),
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

/** Swamp extension model for Microsoft.BillingBenefits/credits. Registered at `@swamp/azure/billingbenefits/credit`. */
export const model = {
  type: "@swamp/azure/billingbenefits/credit",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.BillingBenefits/credits as last read from Azure",
      schema: Credit,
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
      description: "A credit found by list, named from its ARM ID",
      schema: Credit,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the credit, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a credit.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the credit is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a credit.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a credit.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List credit resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "cancel": {
      description: "Cancels a credit.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "changeSponsor": {
      description: "Change the sponsor of a credit.",
      arguments: z.object({
        "sponsorId": z.string().describe(
          "Financial code identifying the new sponsor. This is an alphanumeric identifier assigned by the billing system, for example P20567384.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["changeSponsor"],
          "changeSponsor",
          args,
          true,
        ),
    },
  },
};
