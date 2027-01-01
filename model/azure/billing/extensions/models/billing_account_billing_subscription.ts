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

// Auto-generated extension model for @swamp/azure/billing/billing-account-billing-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/billingSubscriptions.
 *
 * The billing properties of a subscription.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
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
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingSubscriptions/{billingSubscriptionName}",
    "lro": false,
    "query": [
      {
        "arg": "expand",
        "wire": "expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2021-10-01",
      "2020-05-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingSubscriptions/{billingSubscriptionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2021-10-01",
      "2020-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingSubscriptions/{billingSubscriptionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01",
      "2021-10-01",
    ],
  },
  "list:listByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingSubscriptions",
    "lro": false,
    "query": [
      {
        "arg": "includeDeleted",
        "wire": "includeDeleted",
      },
      {
        "arg": "includeTenantSubscriptions",
        "wire": "includeTenantSubscriptions",
      },
      {
        "arg": "includeFailed",
        "wire": "includeFailed",
      },
      {
        "arg": "expand",
        "wire": "expand",
      },
      {
        "arg": "filter",
        "wire": "filter",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "skip",
        "wire": "skip",
      },
      {
        "arg": "count",
        "wire": "count",
      },
      {
        "arg": "search",
        "wire": "search",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2021-10-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingSubscriptions/{billingSubscriptionName}/cancel",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "cancellationReason",
        "wire": "cancellationReason",
      },
      {
        "arg": "customerId",
        "wire": "customerId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01",
    ],
  },
  "merge": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingSubscriptions/{billingSubscriptionName}/merge",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetBillingSubscriptionName",
        "wire": "targetBillingSubscriptionName",
      },
      {
        "arg": "quantity",
        "wire": "quantity",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2021-10-01",
    ],
  },
  "move": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingSubscriptions/{billingSubscriptionName}/move",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "destinationInvoiceSectionId",
        "wire": "destinationInvoiceSectionId",
      },
      {
        "arg": "destinationEnrollmentAccountId",
        "wire": "destinationEnrollmentAccountId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2021-10-01",
      "2020-05-01",
    ],
  },
  "split": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingSubscriptions/{billingSubscriptionName}/split",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetProductTypeId",
        "wire": "targetProductTypeId",
      },
      {
        "arg": "targetSkuId",
        "wire": "targetSkuId",
      },
      {
        "arg": "quantity",
        "wire": "quantity",
      },
      {
        "arg": "termDuration",
        "wire": "termDuration",
      },
      {
        "arg": "billingFrequency",
        "wire": "billingFrequency",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2021-10-01",
    ],
  },
  "validateMoveEligibility": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingSubscriptions/{billingSubscriptionName}/validateMoveEligibility",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "destinationInvoiceSectionId",
        "wire": "destinationInvoiceSectionId",
      },
      {
        "arg": "destinationEnrollmentAccountId",
        "wire": "destinationEnrollmentAccountId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2021-10-01",
      "2020-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/billingSubscriptions",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingSubscriptions/{billingSubscriptionName}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "billingSubscriptionName": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
      "2021-10-01",
      "2020-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const BeneficiaryInput = z.object({
  "tenantId": z.string().describe("The ID that uniquely identifies a tenant.")
    .nullish(),
  "objectId": z.string().describe(
    "The ID that uniquely identifies a user in a tenant.",
  ).nullish(),
});

const SystemOverridesInput = z.object({});

const BillingSubscriptionPropertiesInput = z.object({
  "autoRenew": z.string().describe(
    "Indicates whether auto renewal is turned on or off for a product. Known values: Off, On.",
  ).nullish(),
  "beneficiaryTenantId": z.string().describe(
    "The provisioning tenant of the subscription.",
  ).nullish(),
  "beneficiary": BeneficiaryInput.describe(
    "The beneficiary of the billing subscription.",
  ).nullish(),
  "billingFrequency": z.string().describe(
    "The billing frequency in ISO8601 format of product in the subscription. Example: P1M, P3M, P1Y",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "The fully qualified ID that uniquely identifies a billing profile.",
  ).nullish(),
  "consumptionCostCenter": z.string().describe(
    "The cost center applied to the subscription. This field is only available for consumption subscriptions of Microsoft Customer Agreement or Enterprise Agreement Type billing accounts.",
  ).nullish(),
  "customerId": z.string().describe(
    "The fully qualified ID that uniquely identifies a customer.",
  ).nullish(),
  "displayName": z.string().describe("The name of the billing subscription.")
    .nullish(),
  "invoiceSectionId": z.string().describe(
    "The fully qualified ID that uniquely identifies an invoice section.",
  ).nullish(),
  "productTypeId": z.string().describe(
    "Id of the product for which the subscription is purchased.",
  ).nullish(),
  "quantity": z.number().int().describe(
    "The quantity of licenses or fulfillment units for the subscription.",
  ).nullish(),
  "skuId": z.string().describe(
    "The SKU ID of the product for which the subscription is purchased. This field is is only available  for Microsoft Customer Agreement billing accounts.",
  ).nullish(),
  "systemOverrides": SystemOverridesInput.describe(
    "System imposed policies that regulate behavior of the subscription.",
  ).nullish(),
  "termDuration": z.string().describe(
    "The duration in ISO8601 format for which you can use the subscription. Example: P1M, P3M, P1Y",
  ).nullish(),
  "provisioningTenantId": z.string().describe(
    "The tenant in which the subscription is provisioned.",
  ).nullish(),
});

const BeneficiaryUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "objectId": z.string().nullish(),
});

const SystemOverridesUpdate: z.ZodType = z.object({});

const BillingSubscriptionPropertiesUpdate: z.ZodType = z.object({
  "autoRenew": z.string().nullish(),
  "beneficiaryTenantId": z.string().nullish(),
  "beneficiary": BeneficiaryUpdate.nullish(),
  "billingFrequency": z.string().nullish(),
  "billingProfileId": z.string().nullish(),
  "consumptionCostCenter": z.string().nullish(),
  "customerId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "invoiceSectionId": z.string().nullish(),
  "productTypeId": z.string().nullish(),
  "quantity": z.number().int().nullish(),
  "skuId": z.string().nullish(),
  "systemOverrides": SystemOverridesUpdate.nullish(),
  "termDuration": z.string().nullish(),
  "provisioningTenantId": z.string().nullish(),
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

const Beneficiary = z.looseObject({
  "tenantId": z.string().describe("The ID that uniquely identifies a tenant.")
    .nullish(),
  "objectId": z.string().describe(
    "The ID that uniquely identifies a user in a tenant.",
  ).nullish(),
});

const EnrollmentAccountSubscriptionDetails = z.looseObject({
  "enrollmentAccountStartDate": z.string().describe(
    "The enrollment Account and the subscription association start date. This field is available only for the Enterprise Agreement Type.",
  ).nullish(),
  "subscriptionEnrollmentAccountStatus": z.string().describe(
    "The current enrollment account status of the subscription. This field is available only for the Enterprise Agreement Type.",
  ).nullish(),
});

const Amount = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe(
    "The amount value. For example, if the currency is USD, then a value of 600 would be $600.00.",
  ).nullish(),
});

const NextBillingCycleDetails = z.looseObject({
  "billingFrequency": z.string().describe(
    "Billing frequency of the product under the subscription.",
  ).nullish(),
});

const Reseller = z.looseObject({
  "resellerId": z.string().describe("The MPN ID of the reseller.").nullish(),
  "description": z.string().describe("The name of the reseller.").nullish(),
});

const RenewalTermDetails = z.looseObject({
  "billingFrequency": z.string().describe(
    "The billing frequency in ISO8601 format of product in the subscription. Example: P1M, P3M, P1Y",
  ).nullish(),
  "productId": z.string().describe(
    "Id of the product for which the subscription is purchased.",
  ).nullish(),
  "productTypeId": z.string().describe(
    "Type Id of the product for which the subscription is purchased.",
  ).nullish(),
  "skuId": z.string().describe(
    "The SKU ID of the product for which the subscription is purchased. This field is is only available  for Microsoft Customer Agreement billing accounts.",
  ).nullish(),
  "termDuration": z.string().describe(
    "The duration in ISO8601 format for which you can use the subscription. Example: P1M, P3M, P1Y",
  ).nullish(),
  "quantity": z.number().int().describe(
    "The quantity of licenses or fulfillment units for the subscription.",
  ).nullish(),
  "termEndDate": z.string().describe("End date of the term in UTC time.")
    .nullish(),
});

const SystemOverrides = z.looseObject({
  "cancellation": z.string().describe(
    "The policy override for the subscription indicates whether the self-serve cancellation or seat reduction is allowed.",
  ).nullish(),
  "cancellationAllowedEndDate": z.string().describe(
    "The end date in UTC time by when the self-serve cancellation ends.",
  ).nullish(),
});

const BillingSubscriptionStatusDetails = z.looseObject({
  "effectiveDate": z.string().describe(
    "The suspension effective date for a subscription. This field is not available for Enterprise Agreement billing accounts.",
  ).nullish(),
  "reason": z.string().describe(
    "The suspension reason for a subscription. This field is not available for Enterprise Agreement billing accounts.",
  ).nullish(),
});

const BillingSubscriptionProperties = z.looseObject({
  "autoRenew": z.string().describe(
    "Indicates whether auto renewal is turned on or off for a product.",
  ).nullish(),
  "beneficiaryTenantId": z.string().describe(
    "The provisioning tenant of the subscription.",
  ).nullish(),
  "beneficiary": Beneficiary.describe(
    "The beneficiary of the billing subscription.",
  ).nullish(),
  "billingFrequency": z.string().describe(
    "The billing frequency in ISO8601 format of product in the subscription. Example: P1M, P3M, P1Y",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "The fully qualified ID that uniquely identifies a billing profile.",
  ).nullish(),
  "billingPolicies": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of billing policies associated with the subscription.",
  ).nullish(),
  "billingProfileDisplayName": z.string().describe(
    "The name of the billing profile.",
  ).nullish(),
  "billingProfileName": z.string().describe(
    "The ID that uniquely identifies a billing profile.",
  ).nullish(),
  "consumptionCostCenter": z.string().describe(
    "The cost center applied to the subscription. This field is only available for consumption subscriptions of Microsoft Customer Agreement or Enterprise Agreement Type billing accounts.",
  ).nullish(),
  "customerId": z.string().describe(
    "The fully qualified ID that uniquely identifies a customer.",
  ).nullish(),
  "customerDisplayName": z.string().describe("The name of the customer.")
    .nullish(),
  "customerName": z.string().describe(
    "The ID that uniquely identifies a customer.",
  ).nullish(),
  "displayName": z.string().describe("The name of the billing subscription.")
    .nullish(),
  "enrollmentAccountId": z.string().describe(
    "The enrollment Account ID associated with the subscription. This field is available only for the Enterprise Agreement Type billing accounts.",
  ).nullish(),
  "enrollmentAccountDisplayName": z.string().describe(
    "The enrollment Account name associated with the subscription. This field is available only for the Enterprise Agreement Type billing accounts.",
  ).nullish(),
  "enrollmentAccountSubscriptionDetails": EnrollmentAccountSubscriptionDetails
    .describe(
      "Enrollment Account Subscription details. This field is available only for the Enterprise Agreement Type billing accounts.",
    ).nullish(),
  "invoiceSectionId": z.string().describe(
    "The fully qualified ID that uniquely identifies an invoice section.",
  ).nullish(),
  "invoiceSectionDisplayName": z.string().describe(
    "The name of the invoice section.",
  ).nullish(),
  "invoiceSectionName": z.string().describe(
    "The ID that uniquely identifies an invoice section.",
  ).nullish(),
  "lastMonthCharges": Amount.describe(
    "The last month's charges. This field is only available for usage based subscriptions of Microsoft Customer Agreement billing accounts.",
  ).nullish(),
  "monthToDateCharges": Amount.describe(
    "The current month to date charges. This field is only available for usage based subscriptions of Microsoft Customer Agreement billing accounts.",
  ).nullish(),
  "nextBillingCycleDetails": NextBillingCycleDetails.describe(
    "Next billing cycle details of the subscription.",
  ).nullish(),
  "offerId": z.string().describe(
    "The offer ID for the subscription. This field is only available for the Microsoft Online Services Program billing accounts or billing accounts with agreement type Enterprise Agreement.",
  ).nullish(),
  "productCategory": z.string().describe(
    "The category of the product for which the subscription is purchased. Possible values include: AzureSupport, Hardware, ReservationOrder, SaaS, SavingsPlanOrder, Software, UsageBased, Other.",
  ).nullish(),
  "productType": z.string().describe(
    "Type of the product for which the subscription is purchased.",
  ).nullish(),
  "productTypeId": z.string().describe(
    "Id of the product for which the subscription is purchased.",
  ).nullish(),
  "purchaseDate": z.string().describe(
    "Purchase date of the product in UTC time.",
  ).nullish(),
  "quantity": z.number().int().describe(
    "The quantity of licenses or fulfillment units for the subscription.",
  ).nullish(),
  "reseller": Reseller.describe(
    "Reseller for this subscription. The fields is not available for Microsoft Partner Agreement billing accounts.",
  ).nullish(),
  "renewalTermDetails": RenewalTermDetails.describe(
    "Details for the next renewal term of a subscription.",
  ).nullish(),
  "skuId": z.string().describe(
    "The SKU ID of the product for which the subscription is purchased. This field is is only available  for Microsoft Customer Agreement billing accounts.",
  ).nullish(),
  "skuDescription": z.string().describe(
    "The SKU description of the product for which the subscription is purchased. This field is is only available for billing accounts with agreement type Microsoft Customer Agreement and Microsoft Partner Agreement.",
  ).nullish(),
  "systemOverrides": SystemOverrides.describe(
    "System imposed policies that regulate behavior of the subscription.",
  ).nullish(),
  "resourceUri": z.string().describe(
    "Unique identifier of the linked resource.",
  ).nullish(),
  "termDuration": z.string().describe(
    "The duration in ISO8601 format for which you can use the subscription. Example: P1M, P3M, P1Y",
  ).nullish(),
  "termStartDate": z.string().describe("Start date of the term in UTC time.")
    .nullish(),
  "termEndDate": z.string().describe("End date of the term in UTC time.")
    .nullish(),
  "provisioningTenantId": z.string().describe(
    "The tenant in which the subscription is provisioned.",
  ).nullish(),
  "status": z.string().describe(
    "The status of the subscription. This field is not available for Enterprise Agreement billing accounts",
  ).nullish(),
  "operationStatus": z.string().describe(
    "The status of an operation on the subscription. When None, there is no ongoing operation. When LockedForUpdate, write operations will be blocked on the Billing Subscription. Other is the default value and you may need to refer to the latest API version for more details.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource during a long-running operation.",
  ).nullish(),
  "subscriptionId": z.string().describe("The ID of the subscription.")
    .nullish(),
  "suspensionReasons": z.array(z.string()).describe(
    "The suspension reason for a subscription. This field is not available for Enterprise Agreement billing accounts.",
  ).nullish(),
  "suspensionReasonDetails": z.array(BillingSubscriptionStatusDetails).describe(
    "The suspension details for a subscription. This field is not available for Enterprise Agreement billing accounts.",
  ).nullish(),
});

const BillingSubscription = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The ID that uniquely identifies a subscription.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BillingSubscriptionProperties.describe(
    "The properties of a(n) BillingSubscription",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": BillingSubscriptionPropertiesUpdate.nullish(),
});

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "billingAccountName": z.string().describe(
    "Path parameter billingAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the billing-account-billing-subscription (path parameter billingSubscriptionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
  "properties": BillingSubscriptionPropertiesInput.describe(
    "The properties of a(n) BillingSubscription",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/billingSubscriptions. Registered at `@swamp/azure/billing/billing-account-billing-subscription`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-billing-subscription",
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
        "Microsoft.Billing/billingAccounts/billingSubscriptions as last read from Azure",
      schema: BillingSubscription,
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
        "A billing-account-billing-subscription found by list, named from its ARM ID",
      schema: BillingSubscription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a subscription by its ID. The operation is supported for billing accounts with agreement type Microsoft Customer Agreement,  Microsoft Partner Agreement, and Enterprise Agreement.",
      arguments: z.object({
        "expand": z.string().describe(
          "Can be used to expand `Reseller`, `ConsumptionCostCenter`, `LastMonthCharges` and `MonthToDateCharges`",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-billing-subscription is gone.",
      arguments: z.object({
        "expand": z.string().describe(
          "Can be used to expand `Reseller`, `ConsumptionCostCenter`, `LastMonthCharges` and `MonthToDateCharges`",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the properties of a billing subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Cancels a billing subscription. This operation is supported only for billing accounts of type Microsoft Partner Agreement or Microsoft Customer Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List billing-account-billing-subscription resources; each is stored as an item named from its ARM ID. Operations: listByBillingAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingAccount"]).default(
          "listByBillingAccount",
        )
          .describe("Which list operation to call"),
        "includeDeleted": z.boolean().describe(
          "Can be used to get deleted billing subscriptions.",
        ).optional(),
        "includeTenantSubscriptions": z.boolean().describe(
          "Can be used to get tenant-owned billing subscriptions. This field is only applies to Microsoft Online Services Program billing accounts.",
        ).optional(),
        "includeFailed": z.boolean().describe(
          "Can be used to get failed billing subscriptions.",
        ).optional(),
        "expand": z.string().describe(
          "Can be used to expand `Reseller`, `ConsumptionCostCenter`, `LastMonthCharges` and `MonthToDateCharges`",
        ).optional(),
        "filter": z.string().describe(
          "The filter query option allows clients to filter a collection of resources that are addressed by a request URL.",
        ).optional(),
        "orderBy": z.string().describe(
          "The orderby query option allows clients to request resources in a particular order.",
        ).optional(),
        "top": z.number().int().describe(
          "The top query option requests the number of items in the queried collection to be included in the result. The maximum supported value for top is 50.",
        ).optional(),
        "skip": z.number().int().describe(
          "The skip query option requests the number of items in the queried collection that are to be skipped and not included in the result.",
        ).optional(),
        "count": z.boolean().describe(
          "The count query option allows clients to request a count of the matching resources included with the resources in the response.",
        ).optional(),
        "search": z.string().describe(
          "The search query option allows clients to request items within a collection matching a free-text search expression. search is only supported for string fields.",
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
    "cancel": {
      description:
        "Cancels a usage-based subscription. This operation is supported only for billing accounts of type Microsoft Partner Agreement.",
      arguments: z.object({
        "cancellationReason": z.string().describe(
          "Cancellation reason. Known values: Other, Compromise, Dispute.",
        ).nullish(),
        "customerId": z.string().describe(
          "The fully qualified ID that uniquely identifies a customer.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "merge": {
      description:
        "Merges the billing subscription provided in the request with a target billing subscription.",
      arguments: z.object({
        "targetBillingSubscriptionName": z.string().describe(
          "The ID of the target billing subscription that will be merged with the source subscription provided in the request.",
        ).nullish(),
        "quantity": z.number().int().describe(
          "The quantity of the source billing subscription that will be merged with the target billing subscription.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["merge"], "merge", args, true),
    },
    "move": {
      description:
        "Moves charges for a subscription to a new invoice section. The new invoice section must belong to the same billing profile as the existing invoice section. This operation is supported for billing accounts with agreement type Microsoft Customer Agreement.",
      arguments: z.object({
        "destinationInvoiceSectionId": z.string().describe(
          "The destination invoice section id.",
        ).nullish(),
        "destinationEnrollmentAccountId": z.string().describe(
          "The destination enrollment account id.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["move"], "move", args, true),
    },
    "split": {
      description:
        "Splits a subscription into a new subscription with quantity less than current subscription quantity and not equal to 0.",
      arguments: z.object({
        "targetProductTypeId": z.string().describe(
          "The ID of the target product to which the subscription needs to be split into. This value is not same as the value returned in Get API call and can be retrieved from Catalog API to know the product id to split into.",
        ).nullish(),
        "targetSkuId": z.string().describe(
          "The ID of the target product to which the subscription needs to be split into. This value is not same as the value returned in Get API call and can be retrieved from Catalog API to know the sku id to split into.",
        ).nullish(),
        "quantity": z.number().int().describe(
          "The quantity of the target product to which the subscription needs to be split into.",
        ).nullish(),
        "termDuration": z.string().describe(
          "The term duration of the target in ISO8601 format product to which the subscription needs to be split into. Example: P1M, P1Y",
        ).nullish(),
        "billingFrequency": z.string().describe(
          'The billing frequency of the target subscription in the ISO8601 format. Example: P1M, P3M, P1Y"',
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["split"], "split", args, true),
    },
    "validateMoveEligibility": {
      description:
        "Validates if charges for a subscription can be moved to a new invoice section. This operation is supported for billing accounts with agreement type Microsoft Customer Agreement.",
      arguments: z.object({
        "destinationInvoiceSectionId": z.string().describe(
          "The destination invoice section id.",
        ).nullish(),
        "destinationEnrollmentAccountId": z.string().describe(
          "The destination enrollment account id.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateMoveEligibility"],
          "validateMoveEligibility",
          args,
          true,
        ),
    },
  },
};
