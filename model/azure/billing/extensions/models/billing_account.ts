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

// Auto-generated extension model for @swamp/azure/billing/billing-account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts.
 *
 * A billing account.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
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
    "path": "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}",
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
    "path": "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}",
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
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.Billing/billingAccounts",
    "lro": false,
    "query": [
      {
        "arg": "includeAll",
        "wire": "includeAll",
      },
      {
        "arg": "includeAllWithoutBillingProfiles",
        "wire": "includeAllWithoutBillingProfiles",
      },
      {
        "arg": "includeDeleted",
        "wire": "includeDeleted",
      },
      {
        "arg": "includePendingAgreement",
        "wire": "includePendingAgreement",
      },
      {
        "arg": "includeResellee",
        "wire": "includeResellee",
      },
      {
        "arg": "legalOwnerTID",
        "wire": "legalOwnerTID",
      },
      {
        "arg": "legalOwnerOID",
        "wire": "legalOwnerOID",
      },
      {
        "arg": "filter",
        "wire": "filter",
      },
      {
        "arg": "expand",
        "wire": "expand",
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
  "addPaymentTerms": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/addPaymentTerms",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "cancelPaymentTerms": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/cancelPaymentTerms",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "confirmTransition": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/confirmTransition",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "listInvoiceSectionsByCreateSubscriptionPermission": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/listInvoiceSectionsWithCreateSubscriptionPermission",
    "lro": false,
    "query": [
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
      "2020-05-01",
      "2019-10-01-preview",
    ],
  },
  "validatePaymentTerms": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/validatePaymentTerms",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "listByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingPermissions",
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
  "checkAccessByBillingAccount": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/checkAccess",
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
  "billingRequestsListByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingRequests",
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
  "createByBillingAccount": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/createBillingRoleAssignment",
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
  "resolveByBillingAccount": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/resolveBillingRoleAssignments",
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
  "savingsPlansListByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/savingsPlans",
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
        "arg": "take",
        "wire": "take",
      },
      {
        "arg": "selectedState",
        "wire": "selectedState",
      },
      {
        "arg": "refreshSummary",
        "wire": "refreshSummary",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "downloadDocumentsByBillingAccount": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/downloadDocuments",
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
  "reservationsListByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/reservations",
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
  "billingProfilesCreate": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "displayName",
        "wire": "displayName",
      },
      {
        "arg": "poNumber",
        "wire": "poNumber",
      },
      {
        "arg": "address",
        "wire": "address",
      },
      {
        "arg": "invoiceEmailOptIn",
        "wire": "invoiceEmailOptIn",
      },
      {
        "arg": "enableAzureSKUs",
        "wire": "enableAzureSKUs",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "invoiceSectionsCreate": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "displayName",
        "wire": "displayName",
      },
      {
        "arg": "billingProfileId",
        "wire": "billingProfileId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "listByCreateSubscriptionPermission": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/listInvoiceSectionsWithCreateSubscriptionPermission",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "transactionsListByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/transactions",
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
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "getByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/availableBalance/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "listByBillingAccountName": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "billingPermissionsListByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/providers/Microsoft.Billing/billingPermissions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "billingRoleAssignmentsListByBillingAccountName": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/providers/Microsoft.Billing/billingRoleAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "billingRoleDefinitionsListByBillingAccountName": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/providers/Microsoft.Billing/billingRoleDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "addByBillingAccountName": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/providers/Microsoft.Billing/createBillingRoleAssignment",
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
    "resourceType": "billingAccounts",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}",
    "pathParams": {
      "billingAccountName": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EnrollmentDetailsIndirectRelationshipInfoInput = z.object({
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

const BillingAccountPropertiesEnrollmentDetailsInput = z.object({
  "startDate": z.string().describe("The start date of the enrollment.")
    .nullish(),
  "endDate": z.string().describe("The end date of the enrollment.").nullish(),
  "poNumber": z.string().describe(
    "The purchase order number of the enrollment.",
  ).nullish(),
  "indirectRelationshipInfo": EnrollmentDetailsIndirectRelationshipInfoInput
    .describe(
      "The properties of an enrollment which are applicable only for indirect enrollments.",
    ).nullish(),
});

const BillingAccountPropertiesSoldToInput = z.object({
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

const BillingAccountPropertiesRegistrationNumberInput = z.object({
  "id": z.string().describe(
    "The unique identification number of the organization linked with the billing account.",
  ).nullish(),
});

const TaxIdentifierInput = z.object({
  "id": z.string().describe("The id of the tax identifier.").nullish(),
  "type": z.string().describe(
    "The type of the tax identifier. Known values: Other, BrazilCcmId, BrazilCnpjId, BrazilCpfId, CanadianFederalExempt, CanadianProvinceExempt, ExternalTaxation, IndiaFederalTanId, IndiaFederalServiceTaxId, IndiaPanId, IndiaStateCstId, IndiaStateGstINId, IndiaStateVatId, IntlExempt, USExempt, VatId, LoveCode, MobileBarCode, NationalIdentificationNumber, PublicSectorId.",
  ).nullish(),
  "scope": z.string().describe("The scope of the tax identifier.").nullish(),
  "country": z.string().describe("The country of the tax identifier.")
    .nullish(),
  "status": z.string().describe(
    "The status of the tax identifier. Known values: Other, Valid, Invalid.",
  ).nullish(),
});

const BillingAccountPropertiesInput = z.object({
  "displayName": z.string().describe("The billing account name.").nullish(),
  "enrollmentDetails": BillingAccountPropertiesEnrollmentDetailsInput.describe(
    "The properties of an enrollment.",
  ).nullish(),
  "hasReadAccess": z.boolean().describe(
    "Indicates whether user has read access to the billing account.",
  ).nullish(),
  "hasNoBillingProfiles": z.boolean().describe(
    "Indicates whether or not the billing account has any billing profiles.",
  ).nullish(),
  "notificationEmailAddress": z.string().describe(
    "Notification email address for legacy account. Available for agreement type Microsoft Online Services Program.",
  ).nullish(),
  "primaryBillingTenantId": z.string().describe(
    "The tenant that was used to set up the billing account. By default, only users from this tenant can get role assignments on the billing account and all purchases are provisioned in this tenant.",
  ).nullish(),
  "soldTo": BillingAccountPropertiesSoldToInput.describe(
    "The address of the individual or organization that is responsible for the billing account.",
  ).nullish(),
  "registrationNumber": BillingAccountPropertiesRegistrationNumberInput
    .describe(
      "Describes the registration number of the organization linked with the billing account.",
    ).nullish(),
  "taxIds": z.array(TaxIdentifierInput).describe(
    "A list of tax identifiers for the billing account.",
  ).nullish(),
});

const EnrollmentDetailsIndirectRelationshipInfoUpdate: z.ZodType = z.object({
  "billingAccountName": z.string().nullish(),
  "billingProfileName": z.string().nullish(),
  "displayName": z.string().nullish(),
});

const BillingAccountPropertiesEnrollmentDetailsUpdate: z.ZodType = z.object({
  "startDate": z.string().nullish(),
  "endDate": z.string().nullish(),
  "poNumber": z.string().nullish(),
  "indirectRelationshipInfo": EnrollmentDetailsIndirectRelationshipInfoUpdate
    .nullish(),
});

const BillingAccountPropertiesSoldToUpdate: z.ZodType = z.object({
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

const BillingAccountPropertiesRegistrationNumberUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const TaxIdentifierUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
  "scope": z.string().nullish(),
  "country": z.string().nullish(),
  "status": z.string().nullish(),
});

const BillingAccountPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "enrollmentDetails": BillingAccountPropertiesEnrollmentDetailsUpdate
    .nullish(),
  "hasReadAccess": z.boolean().nullish(),
  "hasNoBillingProfiles": z.boolean().nullish(),
  "notificationEmailAddress": z.string().nullish(),
  "primaryBillingTenantId": z.string().nullish(),
  "soldTo": BillingAccountPropertiesSoldToUpdate.nullish(),
  "registrationNumber": BillingAccountPropertiesRegistrationNumberUpdate
    .nullish(),
  "taxIds": z.array(TaxIdentifierUpdate).nullish(),
});

const PaymentTermInput = z.object({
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

const DocumentDownloadRequestInput = z.object({
  "documentName": z.string().describe(
    "The ID that uniquely identifies an invoice document. This ID may be an identifier for an invoice PDF, a credit note, or a tax receipt. If omitted, the most recent invoice PDF for the invoice will be returned.",
  ).nullish(),
  "invoiceName": z.string().describe(
    "The ID that uniquely identifies an invoice.",
  ).nullish(),
});

const AddressInput = z.object({
  "firstName": z.string().describe("First Name.").nullish(),
  "lastName": z.string().describe("Last Name.").nullish(),
  "companyName": z.string().describe("Company Name.").nullish(),
  "addressLine1": z.string().describe("Address Line1.").nullish(),
  "addressLine2": z.string().describe("Address Line2.").nullish(),
  "addressLine3": z.string().describe("Address Line3.").nullish(),
  "city": z.string().describe("Address City.").nullish(),
  "region": z.string().describe("Address Region.").nullish(),
  "country": z.string().describe("Country code uses ISO2, 2-digit format.")
    .nullish(),
  "postalCode": z.string().describe("Address Postal Code.").nullish(),
});

const EnabledAzureSKUsInput = z.object({
  "skuId": z.string().describe("The sku id.").nullish(),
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

const EnrollmentDetailsIndirectRelationshipInfo = z.looseObject({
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

const BillingAccountPropertiesEnrollmentDetails = z.looseObject({
  "startDate": z.string().describe("The start date of the enrollment.")
    .nullish(),
  "endDate": z.string().describe("The end date of the enrollment.").nullish(),
  "currency": z.string().describe("The billing currency for the enrollment.")
    .nullish(),
  "channel": z.string().describe("The channel type of the enrollment.")
    .nullish(),
  "language": z.string().describe("The language for the enrollment.").nullish(),
  "countryCode": z.string().describe("The country code of the enrollment.")
    .nullish(),
  "billingCycle": z.string().describe("The billing cycle for the enrollment.")
    .nullish(),
  "extendedTermOption": z.string().describe(
    "The billing account extension opted by the company.",
  ).nullish(),
  "supportLevel": z.string().describe(
    "The support level offer associated with an enrollment.",
  ).nullish(),
  "supportCoverage": z.string().describe(
    "The support coverage period for the enrollment.",
  ).nullish(),
  "cloud": z.string().describe("The cloud of the enrollment.").nullish(),
  "poNumber": z.string().describe(
    "The purchase order number of the enrollment.",
  ).nullish(),
  "markupStatus": z.string().describe(
    "Markup status of enrollment, applicable only for indirect enrollments.",
  ).nullish(),
  "indirectRelationshipInfo": EnrollmentDetailsIndirectRelationshipInfo
    .describe(
      "The properties of an enrollment which are applicable only for indirect enrollments.",
    ).nullish(),
  "invoiceRecipient": z.string().describe(
    "The contact who receives invoices of the enrollment.",
  ).nullish(),
});

const BillingAccountPropertiesSoldTo = z.looseObject({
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

const BillingAccountPropertiesRegistrationNumber = z.looseObject({
  "id": z.string().describe(
    "The unique identification number of the organization linked with the billing account.",
  ).nullish(),
  "required": z.boolean().describe(
    "Identifies if the registration number is required for the billing account.",
  ).nullish(),
  "type": z.array(z.string()).describe(
    "The types of registration number allowed based on the country of the billing account.",
  ).nullish(),
});

const TaxIdentifier = z.looseObject({
  "id": z.string().describe("The id of the tax identifier.").nullish(),
  "type": z.string().describe("The type of the tax identifier.").nullish(),
  "scope": z.string().describe("The scope of the tax identifier.").nullish(),
  "country": z.string().describe("The country of the tax identifier.")
    .nullish(),
  "status": z.string().describe("The status of the tax identifier.").nullish(),
});

const BillingAccountProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the resource during a long-running operation.",
  ).nullish(),
  "accountStatus": z.string().describe(
    "The current status of the billing account.",
  ).nullish(),
  "accountType": z.string().describe("The type of customer.").nullish(),
  "accountSubType": z.string().describe("The tier of the account.").nullish(),
  "accountStatusReasonCode": z.string().describe(
    "Reason for the specified billing account status.",
  ).nullish(),
  "agreementType": z.string().describe("The type of agreement.").nullish(),
  "displayName": z.string().describe("The billing account name.").nullish(),
  "enrollmentDetails": BillingAccountPropertiesEnrollmentDetails.describe(
    "The properties of an enrollment.",
  ).nullish(),
  "hasReadAccess": z.boolean().describe(
    "Indicates whether user has read access to the billing account.",
  ).nullish(),
  "hasNoBillingProfiles": z.boolean().describe(
    "Indicates whether or not the billing account has any billing profiles.",
  ).nullish(),
  "notificationEmailAddress": z.string().describe(
    "Notification email address for legacy account. Available for agreement type Microsoft Online Services Program.",
  ).nullish(),
  "primaryBillingTenantId": z.string().describe(
    "The tenant that was used to set up the billing account. By default, only users from this tenant can get role assignments on the billing account and all purchases are provisioned in this tenant.",
  ).nullish(),
  "soldTo": BillingAccountPropertiesSoldTo.describe(
    "The address of the individual or organization that is responsible for the billing account.",
  ).nullish(),
  "registrationNumber": BillingAccountPropertiesRegistrationNumber.describe(
    "Describes the registration number of the organization linked with the billing account.",
  ).nullish(),
  "billingRelationshipTypes": z.array(z.string()).describe(
    "Identifies the billing relationships represented by a billing account. The billing relationship may be between Microsoft, the customer, and/or a third-party.",
  ).nullish(),
  "qualifications": z.array(z.string()).describe(
    "Qualifications for pricing on a billing account. Values may be Commercial, Education, Charity or Government.",
  ).nullish(),
  "taxIds": z.array(TaxIdentifier).describe(
    "A list of tax identifiers for the billing account.",
  ).nullish(),
});

const BillingAccount = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The ID that uniquely identifies a billing account.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BillingAccountProperties.describe("A billing account.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": BillingAccountPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the billing-account (path parameter billingAccountName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
  "properties": BillingAccountPropertiesInput.describe("A billing account.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts. Registered at `@swamp/azure/billing/billing-account`. */
export const model = {
  type: "@swamp/azure/billing/billing-account",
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
        "Methods added: billingProfilesCreate, invoiceSectionsCreate, listByCreateSubscriptionPermission, transactionsListByBillingAccount",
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
        "Methods added: getByBillingAccount, listByBillingAccountName, billingPermissionsListByBillingAccount, billingRoleAssignmentsListByBillingAccountName, billingRoleDefinitionsListByBillingAccountName, addByBillingAccountName",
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
      description: "Microsoft.Billing/billingAccounts as last read from Azure",
      schema: BillingAccount,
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
      description: "A billing-account found by list, named from its ARM ID",
      schema: BillingAccount,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a billing account by its ID.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the properties of a billing account. Currently, displayName and address can be updated for billing accounts with agreement type Microsoft Customer Agreement. Currently address and notification email address can be updated for billing accounts with agreement type Microsoft Online Services Agreement. Currently, purchase order number can be edited for billing accounts with agreement type Enterprise Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List billing-account resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "includeAll": z.boolean().describe(
          "When true, results will include Billing Accounts that the user does not have a direct role assignment on if the user has one of the following AAD roles: Global Administrator, Global Reader, Billing Administrator.",
        ).optional(),
        "includeAllWithoutBillingProfiles": z.boolean().describe(
          "When true, results will include Billing Accounts that are not fully created if the user has one of the following AAD roles: Global Administrator, Global Reader, Billing Administrator.",
        ).optional(),
        "includeDeleted": z.boolean().describe(
          "When true, results will include any billing accounts in a deleted state.",
        ).optional(),
        "includePendingAgreement": z.boolean().describe(
          "Includes billing accounts with agreement pending signature that the user has access to.",
        ).optional(),
        "includeResellee": z.boolean().describe(
          "Includes the customer's billing account of Microsoft Partner Agreement that the user has access to.",
        ).optional(),
        "legalOwnerTID": z.string().describe(
          "Must be combined with legalOwnerOID, results will only include Billing Accounts for whom is legally responsible for the Billing Accounts. Optional.",
        ).optional(),
        "legalOwnerOID": z.string().describe(
          "Must be combined with legalOwnerTID, results will only include Billing Accounts for whom is legally responsible for the Billing Accounts. Optional.",
        ).optional(),
        "filter": z.string().describe(
          "The filter query option allows clients to filter a collection of resources that are addressed by a request URL.",
        ).optional(),
        "expand": z.string().describe(
          "Expand is allowed for SoldTo and EnrollmentDetails/PONumber.",
        ).optional(),
        "top": z.number().int().describe(
          "The top query option requests the number of items in the queried collection to be included in the result. The maximum supported value for top is 50.",
        ).optional(),
        "skip": z.number().int().describe(
          "The skip query option requests the number of items in the queried collection that are to be skipped and not included in the result.",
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
    "addPaymentTerms": {
      description:
        "Adds payment terms to all the billing profiles under the billing account. Currently, payment terms can be added only on billing accounts that have Agreement Type as 'Microsoft Customer Agreement' and AccountType as 'Enterprise'. This action needs pre-authorization and only Field Sellers are authorized to add the payment terms and is not a self-serve action.",
      arguments: z.object({
        "body": z.array(PaymentTermInput).describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addPaymentTerms"],
          "addPaymentTerms",
          args,
          true,
        ),
    },
    "cancelPaymentTerms": {
      description:
        "Cancels all the payment terms on billing account that falls after the cancellation date in the request. Currently, cancel payment terms is only served by admin actions and is not a self-serve action.",
      arguments: z.object({
        "body": z.string().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelPaymentTerms"],
          "cancelPaymentTerms",
          args,
          true,
        ),
    },
    "confirmTransition": {
      description:
        "Gets the transition details for a billing account that has transitioned from agreement type Microsoft Online Services Program to agreement type Microsoft Customer Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["confirmTransition"],
          "confirmTransition",
          args,
          true,
        ),
    },
    "listInvoiceSectionsByCreateSubscriptionPermission": {
      description:
        "Lists the invoice sections for which the user has permission to create Azure subscriptions. The operation is supported only for billing accounts with agreement type Microsoft Customer Agreement.",
      arguments: z.object({
        "filter": z.string().describe(
          "The filter query option allows clients to filter a collection of resources that are addressed by a request URL.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listInvoiceSectionsByCreateSubscriptionPermission"],
          "listInvoiceSectionsByCreateSubscriptionPermission",
          args,
          false,
        ),
    },
    "validatePaymentTerms": {
      description:
        "Validates payment terms on a billing account with agreement type 'Microsoft Customer Agreement' and account type 'Enterprise'.",
      arguments: z.object({
        "body": z.array(PaymentTermInput).describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validatePaymentTerms"],
          "validatePaymentTerms",
          args,
          true,
        ),
    },
    "listByBillingAccount": {
      description:
        "Lists the billing permissions the caller has on a billing account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByBillingAccount"],
          "listByBillingAccount",
          args,
          false,
        ),
    },
    "checkAccessByBillingAccount": {
      description:
        "Provides a list of check access response objects for a billing account.",
      arguments: z.object({
        "actions": z.array(z.string()).describe(
          "List of actions passed in the request body against which the permissions will be checked.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkAccessByBillingAccount"],
          "checkAccessByBillingAccount",
          args,
          true,
        ),
    },
    "billingRequestsListByBillingAccount": {
      description:
        "The list of billing requests submitted for the billing account.",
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
          OPS["billingRequestsListByBillingAccount"],
          "billingRequestsListByBillingAccount",
          args,
          false,
        ),
    },
    "createByBillingAccount": {
      description:
        "Adds a role assignment on a billing account. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.",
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
          OPS["createByBillingAccount"],
          "createByBillingAccount",
          args,
          true,
        ),
    },
    "resolveByBillingAccount": {
      description:
        "Lists the role assignments for the caller on a billing account while fetching user info for each role assignment. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement, Microsoft Customer Agreement or Enterprise Agreement.",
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
          OPS["resolveByBillingAccount"],
          "resolveByBillingAccount",
          args,
          true,
        ),
    },
    "savingsPlansListByBillingAccount": {
      description: "List savings plans by billing account.",
      arguments: z.object({
        "filter": z.string().describe(
          "The filter query option allows clients to filter a collection of resources that are addressed by a request URL.",
        ).optional(),
        "orderBy": z.string().describe(
          "The orderby query option allows clients to request resources in a particular order.",
        ).optional(),
        "skiptoken": z.number().describe(
          "The number of savings plans to skip from the list before returning results",
        ).optional(),
        "take": z.number().describe("The number of savings plans to return")
          .optional(),
        "selectedState": z.string().describe("The selected provisioning state")
          .optional(),
        "refreshSummary": z.string().describe(
          "To indicate whether to refresh the roll up counts of the savings plans group by provisioning states",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["savingsPlansListByBillingAccount"],
          "savingsPlansListByBillingAccount",
          args,
          false,
        ),
    },
    "downloadDocumentsByBillingAccount": {
      description:
        "Gets a URL to download multiple invoice documents (invoice pdf, tax receipts, credit notes) as a zip file. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.",
      arguments: z.object({
        "body": z.array(DocumentDownloadRequestInput).describe("Request body")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["downloadDocumentsByBillingAccount"],
          "downloadDocumentsByBillingAccount",
          args,
          true,
        ),
    },
    "reservationsListByBillingAccount": {
      description:
        "Lists the reservations in the billing account and the roll up counts of reservations group by provisioning states.",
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
          OPS["reservationsListByBillingAccount"],
          "reservationsListByBillingAccount",
          args,
          false,
        ),
    },
    "billingProfilesCreate": {
      description: "The operation to create a BillingProfile.",
      arguments: z.object({
        "displayName": z.string().describe("The billing profile name.")
          .nullish(),
        "poNumber": z.string().describe("Purchase order number.").nullish(),
        "address": AddressInput.describe("Billing address.").nullish(),
        "invoiceEmailOptIn": z.boolean().describe(
          "If the billing profile is opted in to receive invoices via email.",
        ).nullish(),
        "enableAzureSKUs": z.array(EnabledAzureSKUsInput).describe(
          "Azure skus to enable for this billing profile..",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingProfilesCreate"],
          "billingProfilesCreate",
          args,
          true,
        ),
    },
    "invoiceSectionsCreate": {
      description: "The operation to create a InvoiceSection.",
      arguments: z.object({
        "displayName": z.string().describe("The name of the InvoiceSection.")
          .nullish(),
        "billingProfileId": z.string().describe("The billing profile id.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["invoiceSectionsCreate"],
          "invoiceSectionsCreate",
          args,
          true,
        ),
    },
    "listByCreateSubscriptionPermission": {
      description:
        "Lists all invoiceSections with create subscription permission for a user.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the billingProfiles.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByCreateSubscriptionPermission"],
          "listByCreateSubscriptionPermission",
          args,
          false,
        ),
    },
    "transactionsListByBillingAccount": {
      description:
        "Lists the billed and unbilled transactions by billing account name for given start and end date. Transactions include purchases, refunds and Azure usage charges. Unbilled transactions are listed under pending invoice ID and do not include tax. Tax is added to the amount once an invoice is generated.",
      arguments: z.object({
        "periodStartDate": z.string().describe(
          "The start date to fetch the transactions. The date should be specified in MM-DD-YYYY format.",
        ),
        "periodEndDate": z.string().describe(
          "The end date to fetch the transactions. The date should be specified in MM-DD-YYYY format.",
        ),
        "$filter": z.string().describe(
          "May be used to filter by transaction type. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value are separated by a colon (:).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["transactionsListByBillingAccount"],
          "transactionsListByBillingAccount",
          args,
          false,
        ),
    },
    "getByBillingAccount": {
      description:
        "The Available Credit or Payment on Account Balance for a billing account. The credit balance can be used to settle due or past due invoices and is supported for billing accounts with agreement type Microsoft Customer Agreement. The payment on account balance is supported for billing accounts with agreement type Microsoft Customer Agreement or Microsoft Online Services Program.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getByBillingAccount"],
          "getByBillingAccount",
          args,
          false,
        ),
    },
    "listByBillingAccountName": {
      description: "Lists all invoice sections for which a user has access.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the billingProfiles.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByBillingAccountName"],
          "listByBillingAccountName",
          args,
          false,
        ),
    },
    "billingPermissionsListByBillingAccount": {
      description:
        "Lists all billing permissions for the caller under a billing account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingPermissionsListByBillingAccount"],
          "billingPermissionsListByBillingAccount",
          args,
          false,
        ),
    },
    "billingRoleAssignmentsListByBillingAccountName": {
      description: "Get the role assignments on the Billing Account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingRoleAssignmentsListByBillingAccountName"],
          "billingRoleAssignmentsListByBillingAccountName",
          args,
          false,
        ),
    },
    "billingRoleDefinitionsListByBillingAccountName": {
      description: "Lists the role definition for a billing account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingRoleDefinitionsListByBillingAccountName"],
          "billingRoleDefinitionsListByBillingAccountName",
          args,
          false,
        ),
    },
    "addByBillingAccountName": {
      description:
        "The operation to add a role assignment to a billing account.",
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
          OPS["addByBillingAccountName"],
          "addByBillingAccountName",
          args,
          true,
        ),
    },
  },
};
