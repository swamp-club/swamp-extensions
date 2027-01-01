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

// Auto-generated extension model for @swamp/azure/billing/billing-account-invoice-section
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/invoiceSections.
 *
 * Get the InvoiceSection by id.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}",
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
  "elevateToBillingProfile": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}/elevate",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "initiate": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}/initiateTransfer",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "listByInvoiceSectionName": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}/transactions",
    "lro": false,
    "query": [
      {
        "arg": "startDate",
        "wire": "startDate",
      },
      {
        "arg": "endDate",
        "wire": "endDate",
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
      "2018-11-01-preview",
    ],
  },
  "listByInvoiceSections": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}/providers/Microsoft.Billing/billingPermissions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "billingRoleAssignmentsListByInvoiceSectionName": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}/providers/Microsoft.Billing/billingRoleAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "billingRoleDefinitionsListByInvoiceSectionName": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}/providers/Microsoft.Billing/billingRoleDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "addByInvoiceSectionName": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}/providers/Microsoft.Billing/createBillingRoleAssignment",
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
    "resourceType": "billingAccounts/invoiceSections",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "invoiceSectionName": "name",
    },
    "knownApiVersions": [
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AddressInput: z.ZodType = z.object({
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

const EnabledAzureSKUsInput: z.ZodType = z.object({
  "skuId": z.string().describe("The sku id.").nullish(),
});

const InvoiceSectionInput: z.ZodType = z.object({
  "properties": z.lazy(() => InvoiceSectionPropertiesInput).describe(
    "The InvoiceSection.",
  ).nullish(),
});

const BillingProfilePropertiesInput: z.ZodType = z.object({
  "displayName": z.string().describe("The billing profile name.").nullish(),
  "poNumber": z.string().describe("Purchase order number.").nullish(),
  "address": AddressInput.describe("Billing address.").nullish(),
  "enabledAzureSKUs": z.array(EnabledAzureSKUsInput).describe(
    "Information about the product.",
  ).nullish(),
  "invoiceSections": z.array(InvoiceSectionInput).describe(
    "The invoice sections associated to the billing profile.",
  ).nullish(),
});

const BillingProfileInput: z.ZodType = z.object({
  "properties": BillingProfilePropertiesInput.describe("A billing profile.")
    .nullish(),
});

const InvoiceSectionPropertiesInput: z.ZodType = z.object({
  "displayName": z.string().describe("The name of the InvoiceSection.")
    .nullish(),
  "billingProfiles": z.array(BillingProfileInput).describe(
    "The billing profiles associated to the billing account.",
  ).nullish(),
});

const AddressCreate: z.ZodType = z.object({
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

const EnabledAzureSKUsCreate: z.ZodType = z.object({
  "skuId": z.string().nullish(),
});

const InvoiceSectionCreate: z.ZodType = z.object({
  "properties": z.lazy(() => InvoiceSectionPropertiesCreate).nullish(),
});

const BillingProfilePropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "poNumber": z.string().nullish(),
  "address": AddressCreate.nullish(),
  "enabledAzureSKUs": z.array(EnabledAzureSKUsCreate).nullish(),
  "invoiceSections": z.array(InvoiceSectionCreate).nullish(),
});

const BillingProfileCreate: z.ZodType = z.object({
  "properties": BillingProfilePropertiesCreate.nullish(),
});

const InvoiceSectionPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "billingProfiles": z.array(BillingProfileCreate).nullish(),
});

const InitiateTransferPropertiesInput: z.ZodType = z.object({
  "billingProfileId": z.string().describe(
    "Target Usage context for devTest subscriptions.",
  ).nullish(),
  "recipientEmailId": z.string().describe("Email Id of recipient for transfer.")
    .nullish(),
});

const Address: z.ZodType = z.looseObject({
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

const EnabledAzureSKUs: z.ZodType = z.looseObject({
  "skuId": z.string().describe("The sku id.").nullish(),
  "skuDescription": z.string().describe("The sku description.").nullish(),
});

const BillingProfileProperties: z.ZodType = z.looseObject({
  "displayName": z.string().describe("The billing profile name.").nullish(),
  "poNumber": z.string().describe("Purchase order number.").nullish(),
  "address": Address.describe("Billing address.").nullish(),
  "invoiceEmailOptIn": z.boolean().describe(
    "If the billing profile is opted in to receive invoices via email.",
  ).nullish(),
  "isClassic": z.boolean().describe("Is OMS bootstrapped billing profile.")
    .nullish(),
  "invoiceDay": z.number().int().describe("Invoice day.").nullish(),
  "currency": z.string().describe(
    "The currency associated with the billing profile.",
  ).nullish(),
  "enabledAzureSKUs": z.array(EnabledAzureSKUs).describe(
    "Information about the product.",
  ).nullish(),
  "invoiceSections": z.array(z.lazy(() => InvoiceSection)).describe(
    "The invoice sections associated to the billing profile.",
  ).nullish(),
});

const BillingProfile: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": BillingProfileProperties.describe("A billing profile.")
    .nullish(),
});

const InvoiceSectionProperties: z.ZodType = z.looseObject({
  "displayName": z.string().describe("The name of the InvoiceSection.")
    .nullish(),
  "billingProfiles": z.array(BillingProfile).describe(
    "The billing profiles associated to the billing account.",
  ).nullish(),
});

const InvoiceSection: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": InvoiceSectionProperties.describe("The InvoiceSection.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": InvoiceSectionPropertiesCreate.nullish(),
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
  "billingAccountName": z.string().describe(
    "Path parameter billingAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the billing-account-invoice-section (path parameter invoiceSectionName).",
  ).optional(),
  "properties": InvoiceSectionPropertiesInput.describe("The InvoiceSection.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/invoiceSections. Registered at `@swamp/azure/billing/billing-account-invoice-section`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-invoice-section",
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
      description:
        "Methods added: listByInvoiceSections, billingRoleAssignmentsListByInvoiceSectionName, billingRoleDefinitionsListByInvoiceSectionName, addByInvoiceSectionName",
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
        "Microsoft.Billing/billingAccounts/invoiceSections as last read from Azure",
      schema: InvoiceSection,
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
        "Create the billing-account-invoice-section, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the InvoiceSection by id.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the billingProfiles.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-invoice-section is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the billingProfiles.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    "elevateToBillingProfile": {
      description:
        "Elevates the caller's access to match their billing profile access.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["elevateToBillingProfile"],
          "elevateToBillingProfile",
          args,
          true,
        ),
    },
    "initiate": {
      description:
        "Initiates the request to transfer the legacy subscriptions or RIs.",
      arguments: z.object({
        "propertiesArg": InitiateTransferPropertiesInput.describe(
          "Request parameters to initiate transfer.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["initiate"], "initiate", args, true),
    },
    "listByInvoiceSectionName": {
      description:
        "Lists the transactions by invoice section name for given start date and end date.",
      arguments: z.object({
        "startDate": z.string().describe("Start date"),
        "endDate": z.string().describe("End date"),
        "$filter": z.string().describe(
          "May be used to filter by transaction kind. The filter supports 'eq', 'lt', 'gt', 'le', 'ge', and 'and'. It does not currently support 'ne', 'or', or 'not'. Tag filter is a key value pair string where key and value is separated by a colon (:).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByInvoiceSectionName"],
          "listByInvoiceSectionName",
          args,
          false,
        ),
    },
    "listByInvoiceSections": {
      description:
        "Lists all billing permissions for the caller under invoice section.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByInvoiceSections"],
          "listByInvoiceSections",
          args,
          false,
        ),
    },
    "billingRoleAssignmentsListByInvoiceSectionName": {
      description: "Get the role assignments on the invoice Section",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingRoleAssignmentsListByInvoiceSectionName"],
          "billingRoleAssignmentsListByInvoiceSectionName",
          args,
          false,
        ),
    },
    "billingRoleDefinitionsListByInvoiceSectionName": {
      description: "Lists the role definition for an invoice Section",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingRoleDefinitionsListByInvoiceSectionName"],
          "billingRoleDefinitionsListByInvoiceSectionName",
          args,
          false,
        ),
    },
    "addByInvoiceSectionName": {
      description:
        "The operation to add a role assignment to a invoice Section.",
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
          OPS["addByInvoiceSectionName"],
          "addByInvoiceSectionName",
          args,
          true,
        ),
    },
  },
};
