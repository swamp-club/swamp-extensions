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

// Auto-generated extension model for @swamp/azure/billing/billing-property
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingProperty.
 *
 * A billing property.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Billing/billingProperty/default",
    "lro": false,
    "query": [
      {
        "arg": "includeBillingCountry",
        "wire": "includeBillingCountry",
      },
      {
        "arg": "includeTransitionStatus",
        "wire": "includeTransitionStatus",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Billing/billingProperty/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingProperty",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Billing/billingProperty/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const BillingPropertyPropertiesSubscriptionServiceUsageAddressInput = z.object({
  "addressLine1": z.string().describe("Address line 1."),
  "addressLine2": z.string().describe("Address line 2.").nullish(),
  "addressLine3": z.string().describe("Address line 3.").nullish(),
  "city": z.string().describe("Address city.").nullish(),
  "companyName": z.string().describe(
    "Company name. Optional for MCA Individual (Pay-as-you-go).",
  ).nullish(),
  "country": z.string().describe(
    "Country code uses ISO 3166-1 Alpha-2 format.",
  ),
  "district": z.string().describe("Address district.").nullish(),
  "email": z.string().describe("Email address.").nullish(),
  "firstName": z.string().describe("First name. Optional for MCA Enterprise.")
    .nullish(),
  "lastName": z.string().describe("Last name. Optional for MCA Enterprise.")
    .nullish(),
  "middleName": z.string().describe("Middle name.").nullish(),
  "phoneNumber": z.string().describe("Phone number.").nullish(),
  "postalCode": z.string().describe("Postal code.").nullish(),
  "region": z.string().describe("Address region.").nullish(),
  "isValidAddress": z.boolean().describe(
    "Indicates if the address is incomplete.",
  ).nullish(),
});

const BillingPropertyPropertiesEnrollmentDetailsInput = z.object({
  "departmentDisplayName": z.string().describe("The name of the department")
    .nullish(),
  "departmentId": z.string().describe(
    "The ID that uniquely identifies the department.",
  ).nullish(),
  "enrollmentAccountStatus": z.string().describe(
    "The status of the enrollment account.",
  ).nullish(),
  "enrollmentAccountDisplayName": z.string().describe(
    "The name of the enrollment account.",
  ).nullish(),
  "enrollmentAccountId": z.string().describe(
    "The ID that uniquely identifies an enrollment account.",
  ).nullish(),
});

const BillingPropertyPropertiesInput = z.object({
  "costCenter": z.string().describe(
    "The cost center applied to the subscription. Available for agreement type Microsoft Customer Agreement and Microsoft Partner Agreement. This property can be updated via patch.",
  ).nullish(),
  "subscriptionServiceUsageAddress":
    BillingPropertyPropertiesSubscriptionServiceUsageAddressInput.describe(
      "The address of the individual or organization where service subscription is being used. Available for agreement type Microsoft Online Services Program. This property can be updated via patch.",
    ).nullish(),
  "enrollmentDetails": BillingPropertyPropertiesEnrollmentDetailsInput.describe(
    "The enrollment details for the subscription. Available for billing accounts with agreement type Enterprise Agreement.",
  ).nullish(),
});

const BillingPropertyPropertiesSubscriptionServiceUsageAddressUpdate:
  z.ZodType = z.object({
    "addressLine1": z.string().nullish(),
    "addressLine2": z.string().nullish(),
    "addressLine3": z.string().nullish(),
    "city": z.string().nullish(),
    "companyName": z.string().nullish(),
    "country": z.string().nullish(),
    "district": z.string().nullish(),
    "email": z.string().nullish(),
    "firstName": z.string().nullish(),
    "lastName": z.string().nullish(),
    "middleName": z.string().nullish(),
    "phoneNumber": z.string().nullish(),
    "postalCode": z.string().nullish(),
    "region": z.string().nullish(),
    "isValidAddress": z.boolean().nullish(),
  });

const BillingPropertyPropertiesEnrollmentDetailsUpdate: z.ZodType = z.object({
  "departmentDisplayName": z.string().nullish(),
  "departmentId": z.string().nullish(),
  "enrollmentAccountStatus": z.string().nullish(),
  "enrollmentAccountDisplayName": z.string().nullish(),
  "enrollmentAccountId": z.string().nullish(),
});

const BillingPropertyPropertiesUpdate: z.ZodType = z.object({
  "costCenter": z.string().nullish(),
  "subscriptionServiceUsageAddress":
    BillingPropertyPropertiesSubscriptionServiceUsageAddressUpdate.nullish(),
  "enrollmentDetails": BillingPropertyPropertiesEnrollmentDetailsUpdate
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

const SpendingLimitDetails = z.looseObject({
  "amount": z.number().describe("The initial amount for the billing profile.")
    .nullish(),
  "currency": z.string().describe(
    "The currency in which the charges for the billing profile are billed.",
  ).nullish(),
  "startDate": z.string().describe(
    "The date when this spending limit goes into effect.",
  ).nullish(),
  "endDate": z.string().describe(
    "The date when this spending limit is no longer in effect.",
  ).nullish(),
  "type": z.string().describe("The type of spending limit.").nullish(),
  "status": z.string().describe("The status of current spending limit.")
    .nullish(),
});

const BillingSubscriptionStatusDetails = z.looseObject({
  "effectiveDate": z.string().describe(
    "The suspension effective date for a subscription. This field is not available for Enterprise Agreement billing accounts.",
  ).nullish(),
  "reason": z.string().describe(
    "The suspension reason for a subscription. This field is not available for Enterprise Agreement billing accounts.",
  ).nullish(),
});

const BillingPropertyPropertiesSubscriptionServiceUsageAddress = z.looseObject({
  "addressLine1": z.string().describe("Address line 1.").nullish(),
  "addressLine2": z.string().describe("Address line 2.").nullish(),
  "addressLine3": z.string().describe("Address line 3.").nullish(),
  "city": z.string().describe("Address city.").nullish(),
  "companyName": z.string().describe(
    "Company name. Optional for MCA Individual (Pay-as-you-go).",
  ).nullish(),
  "country": z.string().describe("Country code uses ISO 3166-1 Alpha-2 format.")
    .nullish(),
  "district": z.string().describe("Address district.").nullish(),
  "email": z.string().describe("Email address.").nullish(),
  "firstName": z.string().describe("First name. Optional for MCA Enterprise.")
    .nullish(),
  "lastName": z.string().describe("Last name. Optional for MCA Enterprise.")
    .nullish(),
  "middleName": z.string().describe("Middle name.").nullish(),
  "phoneNumber": z.string().describe("Phone number.").nullish(),
  "postalCode": z.string().describe("Postal code.").nullish(),
  "region": z.string().describe("Address region.").nullish(),
  "isValidAddress": z.boolean().describe(
    "Indicates if the address is incomplete.",
  ).nullish(),
});

const BillingPropertyPropertiesEnrollmentDetails = z.looseObject({
  "departmentDisplayName": z.string().describe("The name of the department")
    .nullish(),
  "departmentId": z.string().describe(
    "The ID that uniquely identifies the department.",
  ).nullish(),
  "enrollmentAccountStatus": z.string().describe(
    "The status of the enrollment account.",
  ).nullish(),
  "enrollmentAccountDisplayName": z.string().describe(
    "The name of the enrollment account.",
  ).nullish(),
  "enrollmentAccountId": z.string().describe(
    "The ID that uniquely identifies an enrollment account.",
  ).nullish(),
});

const BillingPropertyProperties = z.looseObject({
  "billingAccountAgreementType": z.string().describe("The type of agreement.")
    .nullish(),
  "billingAccountDisplayName": z.string().describe(
    "The name of the billing account.",
  ).nullish(),
  "billingAccountId": z.string().describe(
    "The fully qualified ID that uniquely identifies a billing account.",
  ).nullish(),
  "accountAdminNotificationEmailAddress": z.string().describe(
    "Notification email address for legacy account. Available for agreement type Microsoft Online Services Program.",
  ).nullish(),
  "billingAccountSoldToCountry": z.string().describe(
    "The country of the individual or organization that is responsible for the billing account.",
  ).nullish(),
  "billingAccountStatus": z.string().describe(
    "The current status of the billing account.",
  ).nullish(),
  "billingAccountStatusReasonCode": z.string().describe(
    "Reason for the specified billing account status.",
  ).nullish(),
  "billingAccountType": z.string().describe("The type of customer.").nullish(),
  "billingAccountSubType": z.string().describe("The tier of the account.")
    .nullish(),
  "billingCurrency": z.string().describe(
    "The billing currency for the subscription. Available for billing accounts with agreement type Enterprise Agreement",
  ).nullish(),
  "billingProfileDisplayName": z.string().describe(
    "The name of the billing profile.",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "The fully qualified ID that uniquely identifies a billing profile.",
  ).nullish(),
  "billingProfileSpendingLimit": z.string().describe(
    "The billing profile spending limit.",
  ).nullish(),
  "billingProfileSpendingLimitDetails": z.array(SpendingLimitDetails).describe(
    "The details of billing profile spending limit.",
  ).nullish(),
  "billingProfileStatus": z.string().describe(
    "The status of the billing profile.",
  ).nullish(),
  "billingProfileStatusReasonCode": z.string().describe(
    "Reason for the specified billing profile status.",
  ).nullish(),
  "billingProfilePaymentMethodFamily": z.string().describe(
    "The payment method family of the primary payment method for the billing profile.",
  ).nullish(),
  "billingProfilePaymentMethodType": z.string().describe(
    "The payment method type of the primary payment method for the billing profile.",
  ).nullish(),
  "billingTenantId": z.string().describe(
    "The Azure AD tenant ID of the billing account for the subscription.",
  ).nullish(),
  "costCenter": z.string().describe(
    "The cost center applied to the subscription. Available for agreement type Microsoft Customer Agreement and Microsoft Partner Agreement. This property can be updated via patch.",
  ).nullish(),
  "customerDisplayName": z.string().describe("The name of the customer.")
    .nullish(),
  "customerId": z.string().describe(
    "The fully qualified ID that uniquely identifies a customer.",
  ).nullish(),
  "customerStatus": z.string().describe(
    "Identifies the status of an customer. This is an upcoming property that will be populated in the future.",
  ).nullish(),
  "invoiceSectionDisplayName": z.string().describe(
    "The name of the invoice section.",
  ).nullish(),
  "invoiceSectionId": z.string().describe(
    "The fully qualified ID that uniquely identifies an invoice section.",
  ).nullish(),
  "invoiceSectionStatus": z.string().describe(
    "Identifies the status of an invoice section.",
  ).nullish(),
  "invoiceSectionStatusReasonCode": z.string().describe(
    "Reason for the specified invoice section status.",
  ).nullish(),
  "isTransitionedBillingAccount": z.boolean().describe(
    "Specifies if the billing account for the subscription is transitioned from a Microsoft Online Service Program to a Microsoft Customer Agreement (MCA) account. Will be present and value will be true if its a transitioned billing account.",
  ).nullish(),
  "skuDescription": z.string().describe("The sku description.").nullish(),
  "skuId": z.string().describe("The ID that uniquely identifies a sku.")
    .nullish(),
  "subscriptionBillingStatus": z.string().describe("The subscription status.")
    .nullish(),
  "subscriptionBillingStatusDetails": z.array(BillingSubscriptionStatusDetails)
    .describe("The reason codes for the subscription status.").nullish(),
  "subscriptionBillingType": z.string().describe(
    "The type of billing subscription.",
  ).nullish(),
  "subscriptionServiceUsageAddress":
    BillingPropertyPropertiesSubscriptionServiceUsageAddress.describe(
      "The address of the individual or organization where service subscription is being used. Available for agreement type Microsoft Online Services Program. This property can be updated via patch.",
    ).nullish(),
  "subscriptionWorkloadType": z.string().describe(
    "The Azure workload type of the subscription.",
  ).nullish(),
  "enrollmentDetails": BillingPropertyPropertiesEnrollmentDetails.describe(
    "The enrollment details for the subscription. Available for billing accounts with agreement type Enterprise Agreement.",
  ).nullish(),
  "isAccountAdmin": z.boolean().describe(
    "Indicates whether user is the account admin.",
  ).nullish(),
  "productId": z.string().describe("The ID that uniquely identifies a product.")
    .nullish(),
  "productName": z.string().describe(
    "The ID that uniquely identifies a product.",
  ).nullish(),
});

const BillingProperty = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BillingPropertyProperties.describe("A billing property.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": BillingPropertyPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "properties": BillingPropertyPropertiesInput.describe("A billing property.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Billing/billingProperty. Registered at `@swamp/azure/billing/billing-property`. */
export const model = {
  type: "@swamp/azure/billing/billing-property",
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
      description: "Microsoft.Billing/billingProperty as last read from Azure",
      schema: BillingProperty,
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
    get: {
      description: "Gets the billing properties for a subscription",
      arguments: z.object({
        "includeBillingCountry": z.boolean().describe(
          "A flag that specifies whether or not to include billing country.",
        ).optional(),
        "includeTransitionStatus": z.boolean().describe(
          "A flag that specifies whether or not to include transition status for billing accounts with agreement type Microsoft Customer Agreement.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-property is gone.",
      arguments: z.object({
        "includeBillingCountry": z.boolean().describe(
          "A flag that specifies whether or not to include billing country.",
        ).optional(),
        "includeTransitionStatus": z.boolean().describe(
          "A flag that specifies whether or not to include transition status for billing accounts with agreement type Microsoft Customer Agreement.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the billing property of a subscription. Currently, cost center can be updated for billing accounts with agreement type Microsoft Customer Agreement and subscription service usage address can be updated for billing accounts with agreement type Microsoft Online Service Program.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
  },
};
