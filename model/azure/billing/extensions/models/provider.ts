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

// Auto-generated extension model for @swamp/azure/billing/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing operations with no resource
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
  "downloadDocumentsByBillingSubscription": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/default/billingSubscriptions/{subscriptionId}/downloadDocuments",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
    ],
  },
  "validate": {
    "verb": "POST",
    "path": "/providers/Microsoft.Billing/validateAddress",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "addressLine1",
        "wire": "addressLine1",
      },
      {
        "arg": "addressLine2",
        "wire": "addressLine2",
      },
      {
        "arg": "addressLine3",
        "wire": "addressLine3",
      },
      {
        "arg": "city",
        "wire": "city",
      },
      {
        "arg": "companyName",
        "wire": "companyName",
      },
      {
        "arg": "country",
        "wire": "country",
      },
      {
        "arg": "district",
        "wire": "district",
      },
      {
        "arg": "email",
        "wire": "email",
      },
      {
        "arg": "firstName",
        "wire": "firstName",
      },
      {
        "arg": "lastName",
        "wire": "lastName",
      },
      {
        "arg": "middleName",
        "wire": "middleName",
      },
      {
        "arg": "phoneNumber",
        "wire": "phoneNumber",
      },
      {
        "arg": "postalCode",
        "wire": "postalCode",
      },
      {
        "arg": "region",
        "wire": "region",
      },
      {
        "arg": "isValidAddress",
        "wire": "isValidAddress",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "getForBillingPeriodByManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/Microsoft.Consumption/aggregatedCost",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
      "billingPeriodName": "billingPeriodName",
    },
  },
  "billingPropertyGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Billing/billingProperty",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "billingPropertyGet2": {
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
  "billingPropertyUpdate": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Billing/billingProperty/default",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
    ],
  },
  "getLatest": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Billing/invoices/latest",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-03-01-preview",
      "2017-04-24-preview",
      "2017-02-27-preview",
    ],
  },
  "getBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Billing/policies/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "checkEligibility": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Billing/promotions/{promotionSkuId}/checkEligibility",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-11-01-preview",
      "2020-09-01-preview",
    ],
    "pathArgs": {
      "promotionSkuId": "promotionSkuId",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "downloadDocumentsByBillingSubscription": {
    "provider": "Microsoft.Billing",
    "resourceType":
      "billingAccounts/default/billingSubscriptions/downloadDocuments",
    "instancePath": "/providers/Microsoft.Billing/provider",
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
  "validate": {
    "provider": "Microsoft.Billing",
    "resourceType": "validateAddress",
    "instancePath": "/providers/Microsoft.Billing/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "getForBillingPeriodByManagementGroup": {
    "provider": "Microsoft.Billing",
    "resourceType": "billingPeriods/Microsoft.Consumption/aggregatedCost",
    "instancePath": "/providers/Microsoft.Billing/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
    ],
    "fieldVersions": [],
  },
  "billingPropertyGet": {
    "provider": "Microsoft.Billing",
    "resourceType": "billingProperty",
    "instancePath": "/providers/Microsoft.Billing/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "billingPropertyGet2": {
    "provider": "Microsoft.Billing",
    "resourceType": "billingProperty/default",
    "instancePath": "/providers/Microsoft.Billing/provider",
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
  "billingPropertyUpdate": {
    "provider": "Microsoft.Billing",
    "resourceType": "billingProperty/default",
    "instancePath": "/providers/Microsoft.Billing/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-04-01",
      "2020-05-01",
    ],
    "fieldVersions": [],
  },
  "getLatest": {
    "provider": "Microsoft.Billing",
    "resourceType": "invoices/latest",
    "instancePath": "/providers/Microsoft.Billing/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-03-01-preview",
      "2017-04-24-preview",
      "2017-02-27-preview",
    ],
    "fieldVersions": [],
  },
  "getBySubscription": {
    "provider": "Microsoft.Billing",
    "resourceType": "policies/default",
    "instancePath": "/providers/Microsoft.Billing/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-04-01",
    ],
    "fieldVersions": [],
  },
  "checkEligibility": {
    "provider": "Microsoft.Billing",
    "resourceType": "promotions/checkEligibility",
    "instancePath": "/providers/Microsoft.Billing/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-11-01-preview",
      "2020-09-01-preview",
    ],
    "fieldVersions": [],
  },
};

const DocumentDownloadRequestInput = z.object({
  "documentName": z.string().describe(
    "The ID that uniquely identifies an invoice document. This ID may be an identifier for an invoice PDF, a credit note, or a tax receipt. If omitted, the most recent invoice PDF for the invoice will be returned.",
  ).nullish(),
  "invoiceName": z.string().describe(
    "The ID that uniquely identifies an invoice.",
  ).nullish(),
});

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

/** Swamp extension model for Microsoft.Billing operations. Registered at `@swamp/azure/billing/provider`. */
export const model = {
  type: "@swamp/azure/billing/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: downloadDocumentsByBillingSubscription, getForBillingPeriodByManagementGroup, checkEligibility",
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
    "downloadDocumentsByBillingSubscription": {
      description:
        "Gets a URL to download multiple invoice documents (invoice pdf, tax receipts, credit notes) as a zip file. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.",
      arguments: z.object({
        "body": z.array(DocumentDownloadRequestInput).describe("Request body")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["downloadDocumentsByBillingSubscription"],
          OPS["downloadDocumentsByBillingSubscription"],
          "downloadDocumentsByBillingSubscription",
          args,
          false,
        ),
    },
    "validate": {
      description:
        "Validates an address. Use the operation to validate an address before using it as soldTo or a billTo address.",
      arguments: z.object({
        "addressLine1": z.string().describe("Address line 1.").nullish(),
        "addressLine2": z.string().describe("Address line 2.").nullish(),
        "addressLine3": z.string().describe("Address line 3.").nullish(),
        "city": z.string().describe("Address city.").nullish(),
        "companyName": z.string().describe(
          "Company name. Optional for MCA Individual (Pay-as-you-go).",
        ).nullish(),
        "country": z.string().describe(
          "Country code uses ISO 3166-1 Alpha-2 format.",
        ).nullish(),
        "district": z.string().describe("Address district.").nullish(),
        "email": z.string().describe("Email address.").nullish(),
        "firstName": z.string().describe(
          "First name. Optional for MCA Enterprise.",
        ).nullish(),
        "lastName": z.string().describe(
          "Last name. Optional for MCA Enterprise.",
        ).nullish(),
        "middleName": z.string().describe("Middle name.").nullish(),
        "phoneNumber": z.string().describe("Phone number.").nullish(),
        "postalCode": z.string().describe("Postal code.").nullish(),
        "region": z.string().describe("Address region.").nullish(),
        "isValidAddress": z.boolean().describe(
          "Indicates if the address is incomplete.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validate"],
          OPS["validate"],
          "validate",
          args,
          false,
        ),
    },
    "getForBillingPeriodByManagementGroup": {
      description:
        "Provides the aggregate cost of a management group and all child management groups by specified billing period",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "billingPeriodName": z.string().describe(
          "Path parameter billingPeriodName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getForBillingPeriodByManagementGroup"],
          OPS["getForBillingPeriodByManagementGroup"],
          "getForBillingPeriodByManagementGroup",
          args,
          false,
        ),
    },
    "billingPropertyGet": {
      description: "Get billing property by subscription Id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["billingPropertyGet"],
          OPS["billingPropertyGet"],
          "billingPropertyGet",
          args,
          false,
        ),
    },
    "billingPropertyGet2": {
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
        runAction(
          context,
          RES["billingPropertyGet2"],
          OPS["billingPropertyGet2"],
          "billingPropertyGet2",
          args,
          false,
        ),
    },
    "billingPropertyUpdate": {
      description:
        "Updates the billing property of a subscription. Currently, cost center can be updated for billing accounts with agreement type Microsoft Customer Agreement and subscription service usage address can be updated for billing accounts with agreement type Microsoft Online Service Program.",
      arguments: z.object({
        "properties": BillingPropertyPropertiesInput.describe(
          "A billing property.",
        ).nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["billingPropertyUpdate"],
          OPS["billingPropertyUpdate"],
          "billingPropertyUpdate",
          args,
          false,
        ),
    },
    "getLatest": {
      description:
        "Gets the most recent invoice. When getting a single invoice, the downloadUrl property is expanded automatically.  This is only supported for Azure Web-Direct subscriptions. Other subscription types which were not purchased directly through the Azure web portal are not supported through this preview API.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getLatest"],
          OPS["getLatest"],
          "getLatest",
          args,
          false,
        ),
    },
    "getBySubscription": {
      description:
        "Lists the policies that are managed by the Billing Admin for the defined subscriptions. This is supported for Microsoft Online Services Program, Microsoft Customer Agreement and Microsoft Partner Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getBySubscription"],
          OPS["getBySubscription"],
          "getBySubscription",
          args,
          false,
        ),
    },
    "checkEligibility": {
      description:
        "Checks the eligibility of a subscription for all active promotions.",
      arguments: z.object({
        "promotionSkuId": z.string().describe("Path parameter promotionSkuId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkEligibility"],
          OPS["checkEligibility"],
          "checkEligibility",
          args,
          false,
        ),
    },
  },
};
