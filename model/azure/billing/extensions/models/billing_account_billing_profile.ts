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

// Auto-generated extension model for @swamp/azure/billing/billing-account-billing-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles.
 *
 * A billing profile.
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
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01",
    ],
  },
  "list:listByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles",
    "lro": false,
    "query": [
      {
        "arg": "includeDeleted",
        "wire": "includeDeleted",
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
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "listByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/billingPermissions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
    ],
  },
  "checkAccessByBillingProfile": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/checkAccess",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "actions",
        "wire": "actions",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "validateDeleteEligibility": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/validateDeleteEligibility",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "billingRequestsListByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/billingRequests",
    "lro": false,
    "query": [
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
    ],
  },
  "createByBillingProfile": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/createBillingRoleAssignment",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "principalPuid",
        "wire": "principalPuid",
      },
      {
        "arg": "principalId",
        "wire": "principalId",
      },
      {
        "arg": "principalTenantId",
        "wire": "principalTenantId",
      },
      {
        "arg": "roleDefinitionId",
        "wire": "roleDefinitionId",
      },
      {
        "arg": "scope",
        "wire": "scope",
      },
      {
        "arg": "userAuthenticationType",
        "wire": "userAuthenticationType",
      },
      {
        "arg": "userEmailAddress",
        "wire": "userEmailAddress",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2019-10-01-preview",
    ],
  },
  "resolveByBillingProfile": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/resolveBillingRoleAssignments",
    "lro": true,
    "query": [
      {
        "arg": "resolveScopeDisplayNames",
        "wire": "resolveScopeDisplayNames",
      },
      {
        "arg": "filter",
        "wire": "filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "invoicesListByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoices",
    "lro": false,
    "query": [
      {
        "arg": "periodStartDate",
        "wire": "periodStartDate",
      },
      {
        "arg": "periodEndDate",
        "wire": "periodEndDate",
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
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "productsListByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/products",
    "lro": false,
    "query": [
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
      "2020-05-01",
    ],
  },
  "reservationsListByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/reservations",
    "lro": false,
    "query": [
      {
        "arg": "filter",
        "wire": "filter",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
      {
        "arg": "skiptoken",
        "wire": "skiptoken",
      },
      {
        "arg": "refreshSummary",
        "wire": "refreshSummary",
      },
      {
        "arg": "selectedState",
        "wire": "selectedState",
      },
      {
        "arg": "take",
        "wire": "take",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
    ],
  },
  "transactionsListByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/transactions",
    "lro": false,
    "query": [
      {
        "arg": "periodStartDate",
        "wire": "periodStartDate",
      },
      {
        "arg": "periodEndDate",
        "wire": "periodEndDate",
      },
      {
        "arg": "type",
        "wire": "type",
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
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "downloadMultipleBillingProfileInvoices": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/downloadDocuments",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
    ],
  },
  "paymentMethodsListByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/paymentMethods",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "getEligibilityToDetachPaymentMethod": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/validateDetachPaymentMethodEligibility",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
    ],
  },
  "getByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/availableBalance/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "downloadByBillingProfile": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/pricesheet/default/download",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
    ],
  },
  "billingPermissionsListByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/providers/Microsoft.Billing/billingPermissions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "listByBillingProfileName": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/providers/Microsoft.Billing/billingRoleAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "billingRoleDefinitionsListByBillingProfileName": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/providers/Microsoft.Billing/billingRoleDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "addByBillingProfileName": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/providers/Microsoft.Billing/createBillingRoleAssignment",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "principalId",
        "wire": "principalId",
      },
      {
        "arg": "billingRoleDefinitionId",
        "wire": "billingRoleDefinitionId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/billingProfiles",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "billingProfileName": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-04-01",
        null,
      ],
      [
        "properties",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.addressLine1",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.addressLine2",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.addressLine3",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.city",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.companyName",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.country",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.district",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.email",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.firstName",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.lastName",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.middleName",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.phoneNumber",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.postalCode",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.region",
        "2020-05-01",
        null,
      ],
      [
        "properties.billTo.isValidAddress",
        "2024-04-01",
        null,
      ],
      [
        "properties.displayName",
        "2020-05-01",
        null,
      ],
      [
        "properties.enabledAzurePlans",
        "2020-05-01",
        null,
      ],
      [
        "properties.enabledAzurePlans[].productId",
        "2024-04-01",
        null,
      ],
      [
        "properties.enabledAzurePlans[].skuId",
        "2020-05-01",
        null,
      ],
      [
        "properties.enabledAzurePlans[].skuDescription",
        "2024-04-01",
        null,
      ],
      [
        "properties.indirectRelationshipInfo",
        "2024-04-01",
        null,
      ],
      [
        "properties.indirectRelationshipInfo.billingAccountName",
        "2024-04-01",
        null,
      ],
      [
        "properties.indirectRelationshipInfo.billingProfileName",
        "2024-04-01",
        null,
      ],
      [
        "properties.indirectRelationshipInfo.displayName",
        "2024-04-01",
        null,
      ],
      [
        "properties.invoiceEmailOptIn",
        "2020-05-01",
        null,
      ],
      [
        "properties.invoiceRecipients",
        "2024-04-01",
        null,
      ],
      [
        "properties.poNumber",
        "2020-05-01",
        null,
      ],
      [
        "properties.shipTo",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.addressLine1",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.addressLine2",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.addressLine3",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.city",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.companyName",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.country",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.district",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.email",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.firstName",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.lastName",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.middleName",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.phoneNumber",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.postalCode",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.region",
        "2024-04-01",
        null,
      ],
      [
        "properties.shipTo.isValidAddress",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.addressLine1",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.addressLine2",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.addressLine3",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.city",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.companyName",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.country",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.district",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.email",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.firstName",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.lastName",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.middleName",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.phoneNumber",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.postalCode",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.region",
        "2024-04-01",
        null,
      ],
      [
        "properties.soldTo.isValidAddress",
        "2024-04-01",
        null,
      ],
      [
        "properties.tags",
        "2020-05-01",
        null,
      ],
      [
        "properties.currentPaymentTerm",
        "2024-04-01",
        null,
      ],
      [
        "properties.currentPaymentTerm.term",
        "2024-04-01",
        null,
      ],
      [
        "properties.currentPaymentTerm.startDate",
        "2024-04-01",
        null,
      ],
      [
        "properties.currentPaymentTerm.endDate",
        "2024-04-01",
        null,
      ],
      [
        "tags",
        "2024-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BillingProfilePropertiesBillToInput = z.object({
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

const AzurePlanInput = z.object({
  "productId": z.string().describe("The ID that uniquely identifies a product.")
    .nullish(),
  "skuId": z.string().describe("The ID that uniquely identifies a sku.")
    .nullish(),
  "skuDescription": z.string().describe("The sku description.").nullish(),
});

const AzurePlanInput2 = z.object({
  "skuId": z.string().describe("The sku id.").nullish(),
});

const BillingProfilePropertiesIndirectRelationshipInfoInput = z.object({
  "billingAccountName": z.string().describe(
    "The billing account name of the partner or the customer for an indirect motion.",
  ).nullish(),
  "billingProfileName": z.string().describe(
    "The billing profile name of the partner or the customer for an indirect motion.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the partner or customer for an indirect motion.",
  ).nullish(),
});

const BillingProfilePropertiesShipToInput = z.object({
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

const BillingProfilePropertiesSoldToInput = z.object({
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

const BillingProfilePropertiesCurrentPaymentTermInput = z.object({
  "term": z.string().describe(
    "Represents duration in netXX format. Always in days.",
  ).nullish(),
  "startDate": z.string().describe(
    "The date on when the defined 'Payment Term' will be effective from and is always in UTC.",
  ).nullish(),
  "endDate": z.string().describe(
    "The date on when the defined 'Payment Term' will end and is always in UTC.",
  ).nullish(),
});

const AddressDetailsInput = z.object({
  "firstName": z.string().describe("First name.").nullish(),
  "lastName": z.string().describe("Last name.").nullish(),
  "companyName": z.string().describe("Company name.").nullish(),
  "addressLine1": z.string().describe("Address line 1.").nullish(),
  "addressLine2": z.string().describe("Address line 2.").nullish(),
  "addressLine3": z.string().describe("Address line 3.").nullish(),
  "city": z.string().describe("Address city.").nullish(),
  "region": z.string().describe("Address region.").nullish(),
  "country": z.string().describe("Country code uses ISO2, 2-digit format.")
    .nullish(),
  "postalCode": z.string().describe("Postal code.").nullish(),
});

const InvoiceSectionPropertiesInput = z.object({
  "displayName": z.string().describe("The name of the invoice section.")
    .nullish(),
});

const InvoiceSectionInput = z.object({
  "properties": InvoiceSectionPropertiesInput.describe(
    "The properties of an invoice section.",
  ).nullish(),
});

const BillingProfilePropertiesBillToCreate: z.ZodType = z.object({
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

const AzurePlanCreate: z.ZodType = z.object({
  "productId": z.string().nullish(),
  "skuId": z.string().nullish(),
  "skuDescription": z.string().nullish(),
});

const BillingProfilePropertiesIndirectRelationshipInfoCreate: z.ZodType = z
  .object({
    "billingAccountName": z.string().nullish(),
    "billingProfileName": z.string().nullish(),
    "displayName": z.string().nullish(),
  });

const BillingProfilePropertiesShipToCreate: z.ZodType = z.object({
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

const BillingProfilePropertiesSoldToCreate: z.ZodType = z.object({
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

const BillingProfilePropertiesCurrentPaymentTermCreate: z.ZodType = z.object({
  "term": z.string().nullish(),
  "startDate": z.string().nullish(),
  "endDate": z.string().nullish(),
});

const BillingProfilePropertiesCreate: z.ZodType = z.object({
  "billTo": BillingProfilePropertiesBillToCreate.nullish(),
  "displayName": z.string().nullish(),
  "enabledAzurePlans": z.array(AzurePlanCreate).nullish(),
  "indirectRelationshipInfo":
    BillingProfilePropertiesIndirectRelationshipInfoCreate.nullish(),
  "invoiceEmailOptIn": z.boolean().nullish(),
  "invoiceRecipients": z.array(z.string()).nullish(),
  "poNumber": z.string().nullish(),
  "shipTo": BillingProfilePropertiesShipToCreate.nullish(),
  "soldTo": BillingProfilePropertiesSoldToCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "currentPaymentTerm": BillingProfilePropertiesCurrentPaymentTermCreate
    .nullish(),
});

const AddressDetailsUpdate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "companyName": z.string().nullish(),
  "addressLine1": z.string().nullish(),
  "addressLine2": z.string().nullish(),
  "addressLine3": z.string().nullish(),
  "city": z.string().nullish(),
  "region": z.string().nullish(),
  "country": z.string().nullish(),
  "postalCode": z.string().nullish(),
});

const AzurePlanUpdate: z.ZodType = z.object({
  "skuId": z.string().nullish(),
});

const InvoiceSectionPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
});

const InvoiceSectionUpdate: z.ZodType = z.object({
  "properties": InvoiceSectionPropertiesUpdate.nullish(),
});

const BillingProfilePropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "poNumber": z.string().nullish(),
  "address": AddressDetailsUpdate.nullish(),
  "invoiceEmailOptIn": z.boolean().nullish(),
  "enabledAzurePlans": z.array(AzurePlanUpdate).nullish(),
  "invoiceSections": z.array(InvoiceSectionUpdate).nullish(),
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

const BillingProfilePropertiesBillTo = z.looseObject({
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

const AzurePlan = z.looseObject({
  "productId": z.string().describe("The ID that uniquely identifies a product.")
    .nullish(),
  "skuId": z.string().describe("The ID that uniquely identifies a sku.")
    .nullish(),
  "skuDescription": z.string().describe("The sku description.").nullish(),
});

const BillingProfilePropertiesIndirectRelationshipInfo = z.looseObject({
  "billingAccountName": z.string().describe(
    "The billing account name of the partner or the customer for an indirect motion.",
  ).nullish(),
  "billingProfileName": z.string().describe(
    "The billing profile name of the partner or the customer for an indirect motion.",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the partner or customer for an indirect motion.",
  ).nullish(),
});

const BillingProfilePropertiesShipTo = z.looseObject({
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

const BillingProfilePropertiesSoldTo = z.looseObject({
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

const BillingProfilePropertiesCurrentPaymentTerm = z.looseObject({
  "term": z.string().describe(
    "Represents duration in netXX format. Always in days.",
  ).nullish(),
  "startDate": z.string().describe(
    "The date on when the defined 'Payment Term' will be effective from and is always in UTC.",
  ).nullish(),
  "endDate": z.string().describe(
    "The date on when the defined 'Payment Term' will end and is always in UTC.",
  ).nullish(),
  "isDefault": z.boolean().describe(
    "Indicates payment term is the standard payment term.",
  ).nullish(),
});

const PaymentTerm = z.looseObject({
  "term": z.string().describe(
    "Represents duration in netXX format. Always in days.",
  ).nullish(),
  "startDate": z.string().describe(
    "The date on when the defined 'Payment Term' will be effective from and is always in UTC.",
  ).nullish(),
  "endDate": z.string().describe(
    "The date on when the defined 'Payment Term' will end and is always in UTC.",
  ).nullish(),
  "isDefault": z.boolean().describe(
    "Indicates payment term is the standard payment term.",
  ).nullish(),
});

const BillingProfileProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the resource during a long-running operation.",
  ).nullish(),
  "billingRelationshipType": z.string().describe(
    "Identifies the billing relationship represented by the billing profile. The billing relationship may be between Microsoft, the customer, and/or a third-party.",
  ).nullish(),
  "billTo": BillingProfilePropertiesBillTo.describe("Billing address.")
    .nullish(),
  "currency": z.string().describe(
    "The currency in which the charges for the billing profile are billed.",
  ).nullish(),
  "displayName": z.string().describe("The name of the billing profile.")
    .nullish(),
  "enabledAzurePlans": z.array(AzurePlan).describe(
    "Information about the enabled azure plans.",
  ).nullish(),
  "hasReadAccess": z.boolean().describe(
    "Indicates whether user has read access to the billing profile.",
  ).nullish(),
  "indirectRelationshipInfo": BillingProfilePropertiesIndirectRelationshipInfo
    .describe(
      "Identifies the billing profile that is linked to another billing profile in indirect purchase motion.",
    ).nullish(),
  "invoiceDay": z.number().int().describe(
    "The day of the month when the invoice for the billing profile is generated.",
  ).nullish(),
  "invoiceEmailOptIn": z.boolean().describe(
    "Flag controlling whether the invoices for the billing profile are sent through email.",
  ).nullish(),
  "invoiceRecipients": z.array(z.string()).describe(
    "The list of email addresses to receive invoices by email for the billing profile.",
  ).nullish(),
  "poNumber": z.string().describe(
    "The default purchase order number that will appear on the invoices generated for the billing profile.",
  ).nullish(),
  "shipTo": BillingProfilePropertiesShipTo.describe(
    "The default address where the products are shipped, or the services are being used. If a ship to is not specified for a product or a subscription, then this address will be used.",
  ).nullish(),
  "soldTo": BillingProfilePropertiesSoldTo.describe(
    "The address of the individual or organization that is responsible for the billing account.",
  ).nullish(),
  "spendingLimit": z.string().describe("The billing profile spending limit.")
    .nullish(),
  "spendingLimitDetails": z.array(SpendingLimitDetails).describe(
    "The details of billing profile spending limit.",
  ).nullish(),
  "status": z.string().describe("The status of the billing profile.").nullish(),
  "statusReasonCode": z.string().describe(
    "Reason for the specified billing profile status.",
  ).nullish(),
  "systemId": z.string().describe(
    "The system generated unique identifier for a billing profile.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
  "targetClouds": z.array(z.string()).describe(
    "Identifies the cloud environments that are associated with a billing profile. This is a system managed optional field and gets updated as the billing profile gets associated with accounts in various clouds.",
  ).nullish(),
  "currentPaymentTerm": BillingProfilePropertiesCurrentPaymentTerm.describe(
    "The current payment term of the billing profile.",
  ).nullish(),
  "otherPaymentTerms": z.array(PaymentTerm).describe(
    "The other payment terms of the billing profile.",
  ).nullish(),
});

const BillingProfile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The ID that uniquely identifies a billing profile.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BillingProfileProperties.describe("A billing profile.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BillingProfilePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": BillingProfilePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "billingAccountName": z.string().describe(
    "Path parameter billingAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the billing-account-billing-profile (path parameter billingProfileName).",
  ).optional(),
  "properties": z.object({
    "billTo": BillingProfilePropertiesBillToInput.describe("Billing address.")
      .nullish(),
    "displayName": z.string().describe("The name of the billing profile.")
      .nullish(),
    "enabledAzurePlans": z.union([
      z.array(AzurePlanInput),
      z.array(AzurePlanInput2),
    ]).describe("Information about the enabled azure plans.").nullish(),
    "indirectRelationshipInfo":
      BillingProfilePropertiesIndirectRelationshipInfoInput.describe(
        "Identifies the billing profile that is linked to another billing profile in indirect purchase motion.",
      ).nullish(),
    "invoiceEmailOptIn": z.boolean().describe(
      "Flag controlling whether the invoices for the billing profile are sent through email.",
    ).nullish(),
    "invoiceRecipients": z.array(z.string()).describe(
      "The list of email addresses to receive invoices by email for the billing profile.",
    ).nullish(),
    "poNumber": z.string().describe(
      "The default purchase order number that will appear on the invoices generated for the billing profile.",
    ).nullish(),
    "shipTo": BillingProfilePropertiesShipToInput.describe(
      "The default address where the products are shipped, or the services are being used. If a ship to is not specified for a product or a subscription, then this address will be used.",
    ).nullish(),
    "soldTo": BillingProfilePropertiesSoldToInput.describe(
      "The address of the individual or organization that is responsible for the billing account.",
    ).nullish(),
    "tags": z.record(z.string(), z.string().nullable()).describe(
      "Dictionary of metadata associated with the resource. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
    ).nullish(),
    "currentPaymentTerm": BillingProfilePropertiesCurrentPaymentTermInput
      .describe("The current payment term of the billing profile.").nullish(),
    "address": AddressDetailsInput.describe("Billing address.").nullish(),
    "invoiceSections": z.array(InvoiceSectionInput).describe(
      "The invoice sections associated to the billing profile.",
    ).nullish(),
  }).describe("A billing profile.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles. Registered at `@swamp/azure/billing/billing-account-billing-profile`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-billing-profile",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: update, downloadMultipleBillingProfileInvoices, paymentMethodsListByBillingProfile, getEligibilityToDetachPaymentMethod",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: getByBillingProfile, downloadByBillingProfile, billingPermissionsListByBillingProfile, listByBillingProfileName, billingRoleDefinitionsListByBillingProfileName, addByBillingProfileName",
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
        "Microsoft.Billing/billingAccounts/billingProfiles as last read from Azure",
      schema: BillingProfile,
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
        "A billing-account-billing-profile found by list, named from its ARM ID",
      schema: BillingProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the billing-account-billing-profile, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets a billing profile by its ID. The operation is supported for billing accounts with agreement type Microsoft Customer Agreement and Microsoft Partner Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-billing-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the properties of a billing profile. Currently, displayName, poNumber, bill-to address and invoiceEmailOptIn can be updated. The operation is supported for billing accounts with agreement type Microsoft Customer Agreement or Microsoft Partner Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a billing profile. The operation is supported for billing accounts with agreement type Microsoft Customer Agreement and Microsoft Partner Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List billing-account-billing-profile resources; each is stored as an item named from its ARM ID. Operations: listByBillingAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingAccount"]).default(
          "listByBillingAccount",
        )
          .describe("Which list operation to call"),
        "includeDeleted": z.boolean().describe(
          "Can be used to get deleted billing profiles.",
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
    "listByBillingProfile": {
      description:
        "Lists the billing permissions the caller has on a billing profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByBillingProfile"],
          "listByBillingProfile",
          args,
          false,
        ),
    },
    "checkAccessByBillingProfile": {
      description:
        "Provides a list of check access response objects for a billing profile.",
      arguments: z.object({
        "actions": z.array(z.string()).describe(
          "List of actions passed in the request body against which the permissions will be checked.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkAccessByBillingProfile"],
          "checkAccessByBillingProfile",
          args,
          true,
        ),
    },
    "validateDeleteEligibility": {
      description:
        "Validates if the billing profile can be deleted. The operation is supported for billing accounts with agreement type Microsoft Customer Agreement and Microsoft Partner Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateDeleteEligibility"],
          "validateDeleteEligibility",
          args,
          true,
        ),
    },
    "billingRequestsListByBillingProfile": {
      description:
        "The list of billing requests submitted for the billing profile.",
      arguments: z.object({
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
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingRequestsListByBillingProfile"],
          "billingRequestsListByBillingProfile",
          args,
          false,
        ),
    },
    "createByBillingProfile": {
      description:
        "Adds a role assignment on a billing profile. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.",
      arguments: z.object({
        "principalPuid": z.string().describe(
          "The principal PUID of the user to whom the role was assigned.",
        ).nullish(),
        "principalId": z.string().describe(
          "The object id of the user to whom the role was assigned.",
        ).nullish(),
        "principalTenantId": z.string().describe(
          "The principal tenant id of the user to whom the role was assigned.",
        ).nullish(),
        "roleDefinitionId": z.string().describe(
          "The ID of the role definition.",
        ).nullish(),
        "scope": z.string().describe(
          "The scope at which the role was assigned.",
        ).nullish(),
        "userAuthenticationType": z.string().describe(
          "The authentication type of the user, whether Organization or MSA, of the user to whom the role was assigned. This is supported only for billing accounts with agreement type Enterprise Agreement.",
        ).nullish(),
        "userEmailAddress": z.string().describe(
          "The email address of the user to whom the role was assigned. This is supported only for billing accounts with agreement type Enterprise Agreement.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createByBillingProfile"],
          "createByBillingProfile",
          args,
          true,
        ),
    },
    "resolveByBillingProfile": {
      description:
        "Lists the role assignments for the caller on an billing profile while fetching user info for each role assignment. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.",
      arguments: z.object({
        "resolveScopeDisplayNames": z.boolean().describe(
          "Resolves the scope display name for each of the role assignments.",
        ).optional(),
        "filter": z.string().describe(
          "The filter query option allows clients to filter a collection of resources that are addressed by a request URL.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resolveByBillingProfile"],
          "resolveByBillingProfile",
          args,
          true,
        ),
    },
    "invoicesListByBillingProfile": {
      description:
        "Lists the invoices for a billing profile for a given start date and end date. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.",
      arguments: z.object({
        "periodStartDate": z.string().describe(
          "The start date of the billing period for which the invoice is generated. The date is in MM-DD-YYYY format.",
        ).optional(),
        "periodEndDate": z.string().describe(
          "The end date of the billing period for which the invoice is generated. The date is in MM-DD-YYYY format.",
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
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["invoicesListByBillingProfile"],
          "invoicesListByBillingProfile",
          args,
          false,
        ),
    },
    "productsListByBillingProfile": {
      description:
        "Lists the products for a billing profile. These don't include products billed based on usage. The operation is supported for billing accounts with agreement type Microsoft Customer Agreement or Microsoft Partner Agreement.",
      arguments: z.object({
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
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["productsListByBillingProfile"],
          "productsListByBillingProfile",
          args,
          false,
        ),
    },
    "reservationsListByBillingProfile": {
      description:
        "Lists the reservations for a billing profile and the roll up counts of reservations group by provisioning state.",
      arguments: z.object({
        "filter": z.string().describe(
          "The filter query option allows clients to filter a collection of resources that are addressed by a request URL.",
        ).optional(),
        "orderBy": z.string().describe(
          "The orderby query option allows clients to request resources in a particular order.",
        ).optional(),
        "skiptoken": z.number().describe(
          "The number of reservations to skip from the list before returning results",
        ).optional(),
        "refreshSummary": z.string().describe(
          "To indicate whether to refresh the roll up counts of the reservations group by provisioning states",
        ).optional(),
        "selectedState": z.string().describe("The selected provisioning state")
          .optional(),
        "take": z.number().describe(
          "The number of reservations to return in API response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["reservationsListByBillingProfile"],
          "reservationsListByBillingProfile",
          args,
          false,
        ),
    },
    "transactionsListByBillingProfile": {
      description:
        "Lists the billed or unbilled transactions by billing profile name for given start and end date. Transactions include purchases, refunds and Azure usage charges. Unbilled transactions are listed under pending invoice Id and do not include tax. Tax is added to the amount once an invoice is generated.",
      arguments: z.object({
        "periodStartDate": z.string().describe(
          "The start date to fetch the transactions. The date should be specified in MM-DD-YYYY format.",
        ),
        "periodEndDate": z.string().describe(
          "The end date to fetch the transactions. The date should be specified in MM-DD-YYYY format.",
        ),
        "type": z.string().describe(
          "The type of transaction. Known values: Other, Billed, Unbilled.",
        ),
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
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["transactionsListByBillingProfile"],
          "transactionsListByBillingProfile",
          args,
          false,
        ),
    },
    "downloadMultipleBillingProfileInvoices": {
      description:
        "Gets a URL to download multiple invoice documents (invoice pdf, tax receipts, credit notes) as a zip file.",
      arguments: z.object({
        "body": z.array(z.string()).describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["downloadMultipleBillingProfileInvoices"],
          "downloadMultipleBillingProfileInvoices",
          args,
          true,
        ),
    },
    "paymentMethodsListByBillingProfile": {
      description:
        "Lists the payment Methods for a billing profile. The operation is supported only for billing accounts with agreement type Microsoft Customer Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["paymentMethodsListByBillingProfile"],
          "paymentMethodsListByBillingProfile",
          args,
          false,
        ),
    },
    "getEligibilityToDetachPaymentMethod": {
      description:
        "Validates if the default payment method can be detached from the billing profile. The operation is supported for billing accounts with agreement type Microsoft Customer Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getEligibilityToDetachPaymentMethod"],
          "getEligibilityToDetachPaymentMethod",
          args,
          false,
        ),
    },
    "getByBillingProfile": {
      description:
        "The Available Credit or Payment on Account Balance for a billing profile. The credit balance can be used to settle due or past due invoices and is supported for billing accounts with agreement type Microsoft Customer Agreement. The payment on account balance is supported for billing accounts with agreement type Microsoft Customer Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getByBillingProfile"],
          "getByBillingProfile",
          args,
          false,
        ),
    },
    "downloadByBillingProfile": {
      description:
        "Gets a URL to download the current month's pricesheet for a billing profile. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.This API is hereby deprecated in favor of https://docs.microsoft.com/en-us/rest/api/cost-management/2022-02-01-preview/price-sheet/download-by-billing-profile. We highly recommend you move to the new preview version, as the csv file in the current preview version will have 500k max size that cannot scale with Azure product growth.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["downloadByBillingProfile"],
          "downloadByBillingProfile",
          args,
          true,
        ),
    },
    "billingPermissionsListByBillingProfile": {
      description:
        "Lists all billingPermissions for the caller has for a billing account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingPermissionsListByBillingProfile"],
          "billingPermissionsListByBillingProfile",
          args,
          false,
        ),
    },
    "listByBillingProfileName": {
      description: "Get the role assignments on the Billing Profile",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByBillingProfileName"],
          "listByBillingProfileName",
          args,
          false,
        ),
    },
    "billingRoleDefinitionsListByBillingProfileName": {
      description: "Lists the role definition for a Billing Profile",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingRoleDefinitionsListByBillingProfileName"],
          "billingRoleDefinitionsListByBillingProfileName",
          args,
          false,
        ),
    },
    "addByBillingProfileName": {
      description:
        "The operation to add a role assignment to a billing profile.",
      arguments: z.object({
        "principalId": z.string().describe(
          "The user's principal id that the role gets assigned to",
        ).nullish(),
        "billingRoleDefinitionId": z.string().describe("The role definition id")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addByBillingProfileName"],
          "addByBillingProfileName",
          args,
          true,
        ),
    },
  },
};
