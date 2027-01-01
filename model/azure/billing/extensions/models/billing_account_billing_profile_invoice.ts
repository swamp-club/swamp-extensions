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

// Auto-generated extension model for @swamp/azure/billing/billing-account-billing-profile-invoice
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/invoices.
 *
 * Gets an invoice by ID. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoices/{invoiceName}",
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
  "list:listByBillingProfile": {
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
  "listByInvoice": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoices/{invoiceName}/transactions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
    ],
  },
  "download": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoices/{invoiceName}/pricesheet/default/download",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/billingProfiles/invoices",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoices/{invoiceName}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "billingProfileName": "billingProfileName",
      "invoiceName": "name",
    },
    "knownApiVersions": [
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const Amount = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe("Amount value.").nullish(),
});

const Document = z.looseObject({
  "kind": z.string().describe("The type of the document.").nullish(),
  "url": z.string().describe("Document URL.").nullish(),
  "documentNumbers": z.array(z.string()).describe(
    "Document numbers for an Enterprise Agreement invoice.",
  ).nullish(),
});

const PaymentProperties = z.looseObject({
  "paymentType": z.string().describe("The type of payment.").nullish(),
  "amount": Amount.describe("The paid amount.").nullish(),
  "date": z.string().describe("The date when the payment was made.").nullish(),
  "paymentMethodFamily": z.string().describe("The family of payment method.")
    .nullish(),
  "paymentMethodType": z.string().describe("The type of payment method.")
    .nullish(),
});

const InvoiceRebillDetails = z.looseObject({
  "rebillDocumentType": z.string().describe(
    "The type of the document generated when an Enterprise Agreement invoice is rebilled.",
  ).nullish(),
  "rebilledInvoiceId": z.string().describe(
    "The ID of the invoice generated when an Enterprise Agreement invoice is rebilled.",
  ).nullish(),
  "latestInvoiceId": z.string().describe(
    "The ID of the latest invoice generated when an Enterprise Agreement invoice is rebilled.",
  ).nullish(),
});

const InvoiceProperties = z.looseObject({
  "dueDate": z.string().describe("The due date for the invoice.").nullish(),
  "invoiceDate": z.string().describe("The date when the invoice was generated.")
    .nullish(),
  "status": z.string().describe("The current status of the invoice.").nullish(),
  "amountDue": Amount.describe("The amount due as of now.").nullish(),
  "azurePrepaymentApplied": Amount.describe(
    "The amount of Azure prepayment applied to the charges. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "billedAmount": Amount.describe(
    "The total charges for the invoice billing period.",
  ).nullish(),
  "creditAmount": Amount.describe(
    "The total refund for returns and cancellations during the invoice billing period. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "freeAzureCreditApplied": Amount.describe(
    "The amount of free Azure credits applied to the charges. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "subTotal": Amount.describe(
    "The pre-tax amount due. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "taxAmount": Amount.describe(
    "The amount of tax charged for the billing period. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "totalAmount": Amount.describe(
    "The amount due when the invoice was generated. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "invoicePeriodStartDate": z.string().describe(
    "The start date of the billing period for which the invoice is generated.",
  ).nullish(),
  "invoicePeriodEndDate": z.string().describe(
    "The end date of the billing period for which the invoice is generated.",
  ).nullish(),
  "invoiceType": z.string().describe("Invoice type.").nullish(),
  "isMonthlyInvoice": z.boolean().describe(
    "Specifies if the invoice is generated as part of monthly invoicing cycle or not. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "The ID of the billing profile for which the invoice is generated.",
  ).nullish(),
  "billingProfileDisplayName": z.string().describe(
    "The name of the billing profile for which the invoice is generated.",
  ).nullish(),
  "purchaseOrderNumber": z.string().describe(
    "An optional purchase order number for the invoice.",
  ).nullish(),
  "documents": z.array(Document).describe(
    "List of documents available to download such as invoice and tax receipt.",
  ).nullish(),
  "payments": z.array(PaymentProperties).describe("List of payments.")
    .nullish(),
  "subscriptionId": z.string().describe(
    "The ID of the subscription for which the invoice is generated.",
  ).nullish(),
  "rebillDetails": InvoiceRebillDetails.describe(
    "Rebill details of an Enterprise Agreement invoice.",
  ).nullish(),
});

const Invoice = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": InvoiceProperties.describe("An invoice.").nullish(),
});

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
  "billingProfileName": z.string().describe(
    "Path parameter billingProfileName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the billing-account-billing-profile-invoice (path parameter invoiceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/invoices. Registered at `@swamp/azure/billing/billing-account-billing-profile-invoice`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-billing-profile-invoice",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: billingAccountName, billingProfileName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: download",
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
        "Microsoft.Billing/billingAccounts/billingProfiles/invoices as last read from Azure",
      schema: Invoice,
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
        "A billing-account-billing-profile-invoice found by list, named from its ARM ID",
      schema: Invoice,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets an invoice by ID. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-billing-profile-invoice is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List billing-account-billing-profile-invoice resources; each is stored as an item named from its ARM ID. Operations: listByBillingProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingProfile"]).default(
          "listByBillingProfile",
        )
          .describe("Which list operation to call"),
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
    "listByInvoice": {
      description:
        "Lists the transactions for an invoice. Transactions include purchases, refunds and Azure usage charges.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByInvoice"],
          "listByInvoice",
          args,
          false,
        ),
    },
    "download": {
      description:
        "Gets a URL to download the pricesheet for an invoice. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["download"], "download", args, true),
    },
  },
};
