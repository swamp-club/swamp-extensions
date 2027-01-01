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

// Auto-generated extension model for @swamp/azure/billing/billing-account-billing-subscription-invoice
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/billingSubscriptions/invoices.
 *
 * An invoice.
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
      "/providers/Microsoft.Billing/billingAccounts/default/billingSubscriptions/{subscriptionId}/invoices/{invoiceName}",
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
  "list:listByBillingSubscription": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/default/billingSubscriptions/{subscriptionId}/invoices",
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
    ],
  },
  "downloadByBillingSubscription": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/default/billingSubscriptions/{subscriptionId}/invoices/{invoiceName}/download",
    "lro": true,
    "query": [
      {
        "arg": "documentName",
        "wire": "documentName",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/billingSubscriptions/invoices",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/default/billingSubscriptions/{subscriptionId}/invoices/{invoiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "invoiceName": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
      "2020-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SystemData: z.ZodType = z.looseObject({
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

const InvoicePropertiesAmountDue: z.ZodType = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe(
    "The amount value. For example, if the currency is USD, then a value of 600 would be $600.00.",
  ).nullish(),
});

const InvoicePropertiesAzurePrepaymentApplied: z.ZodType = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe(
    "The amount value. For example, if the currency is USD, then a value of 600 would be $600.00.",
  ).nullish(),
});

const InvoicePropertiesBilledAmount: z.ZodType = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe(
    "The amount value. For example, if the currency is USD, then a value of 600 would be $600.00.",
  ).nullish(),
});

const InvoicePropertiesCreditAmount: z.ZodType = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe(
    "The amount value. For example, if the currency is USD, then a value of 600 would be $600.00.",
  ).nullish(),
});

const InvoiceDocument: z.ZodType = z.looseObject({
  "documentNumbers": z.array(z.string()).describe(
    "The document numbers for the invoice document.",
  ).nullish(),
  "externalUrl": z.string().describe(
    "The URL to download the invoice document if the source is external to Microsoft.Billing.",
  ).nullish(),
  "kind": z.string().describe("The type of the document.").nullish(),
  "name": z.string().describe(
    "The ID that uniquely identifies an invoice document. This ID may be an identifier for an invoice PDF, a credit note, or a tax receipt.",
  ).nullish(),
  "url": z.string().describe(
    "The URL to download the invoice document if the source is internal to Microsoft.Billing.",
  ).nullish(),
  "source": z.string().describe(
    "The source of the document. ENF for Brazil and DRS for rest of the world.",
  ).nullish(),
});

const FailedPayment: z.ZodType = z.looseObject({
  "date": z.string().describe("The date when the payment was attempted.")
    .nullish(),
  "failedPaymentReason": z.string().describe(
    "The reason that the payment failed.",
  ).nullish(),
});

const InvoicePropertiesFreeAzureCreditApplied: z.ZodType = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe(
    "The amount value. For example, if the currency is USD, then a value of 600 would be $600.00.",
  ).nullish(),
});

const PaymentAmount: z.ZodType = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe(
    "The amount value. For example, if the currency is USD, then a value of 600 would be $600.00.",
  ).nullish(),
});

const Payment: z.ZodType = z.looseObject({
  "amount": PaymentAmount.describe("The paid amount.").nullish(),
  "date": z.string().describe("The date when the payment was made.").nullish(),
  "paymentMethodId": z.string().describe(
    "The ID that uniquely identifies the payment method used for the invoice.",
  ).nullish(),
  "paymentMethodFamily": z.string().describe("The family of payment method.")
    .nullish(),
  "paymentMethodType": z.string().describe("The type of payment method.")
    .nullish(),
  "paymentType": z.string().describe("The type of payment.").nullish(),
});

const RebillDetails: z.ZodType = z.looseObject({
  "invoiceDocumentId": z.string().describe("The ID of invoice.").nullish(),
  "creditNoteDocumentId": z.string().describe("The ID of credit note.")
    .nullish(),
  "rebillDetails": z.lazy(() => RebillDetails).describe(
    "The rebill details of an invoice.",
  ).nullish(),
});

const InvoicePropertiesRebillDetails: z.ZodType = z.looseObject({
  "invoiceDocumentId": z.string().describe("The ID of invoice.").nullish(),
  "creditNoteDocumentId": z.string().describe("The ID of credit note.")
    .nullish(),
  "rebillDetails": RebillDetails.describe("The rebill details of an invoice.")
    .nullish(),
});

const InvoicePropertiesSubTotal: z.ZodType = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe(
    "The amount value. For example, if the currency is USD, then a value of 600 would be $600.00.",
  ).nullish(),
});

const InvoicePropertiesTaxAmount: z.ZodType = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe(
    "The amount value. For example, if the currency is USD, then a value of 600 would be $600.00.",
  ).nullish(),
});

const InvoicePropertiesTotalAmount: z.ZodType = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe(
    "The amount value. For example, if the currency is USD, then a value of 600 would be $600.00.",
  ).nullish(),
});

const RefundDetailsSummaryAmountRequested: z.ZodType = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe(
    "The amount value. For example, if the currency is USD, then a value of 600 would be $600.00.",
  ).nullish(),
});

const RefundDetailsSummaryAmountRefunded: z.ZodType = z.looseObject({
  "currency": z.string().describe("The currency for the amount value.")
    .nullish(),
  "value": z.number().describe(
    "The amount value. For example, if the currency is USD, then a value of 600 would be $600.00.",
  ).nullish(),
});

const InvoicePropertiesRefundDetails: z.ZodType = z.looseObject({
  "requestedOn": z.string().describe("Date when the refund was requested.")
    .nullish(),
  "approvedOn": z.string().describe("Date when the refund was approved.")
    .nullish(),
  "completedOn": z.string().describe("Date when the refund was completed.")
    .nullish(),
  "amountRequested": RefundDetailsSummaryAmountRequested.describe(
    "The amount of refund requested.",
  ).nullish(),
  "amountRefunded": RefundDetailsSummaryAmountRefunded.describe(
    "The amount refunded.",
  ).nullish(),
  "rebillInvoiceId": z.string().describe(
    "The invoice ID of the rebill invoice for a refund.",
  ).nullish(),
  "transactionCount": z.number().int().describe(
    "The number of transactions refunded.",
  ).nullish(),
  "refundStatus": z.string().describe("The status of refund request.")
    .nullish(),
  "refundOperationId": z.string().describe("The ID of refund operation.")
    .nullish(),
  "refundReason": z.string().describe("The reason for refund.").nullish(),
});

const InvoiceProperties: z.ZodType = z.looseObject({
  "amountDue": InvoicePropertiesAmountDue.describe("The amount due as of now.")
    .nullish(),
  "azurePrepaymentApplied": InvoicePropertiesAzurePrepaymentApplied.describe(
    "The amount of Azure prepayment applied to the charges. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "billedAmount": InvoicePropertiesBilledAmount.describe(
    "The total charges for the invoice billing period.",
  ).nullish(),
  "billedDocumentId": z.string().describe(
    "The Id of the active invoice which is originally billed after this invoice was voided. This field is applicable to the void invoices only.",
  ).nullish(),
  "billingProfileDisplayName": z.string().describe(
    "The name of the billing profile for which the invoice is generated.",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "The ID of the billing profile for which the invoice is generated.",
  ).nullish(),
  "creditAmount": InvoicePropertiesCreditAmount.describe(
    "The total refund for returns and cancellations during the invoice billing period. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "creditForDocumentId": z.string().describe(
    "The Id of the invoice which got voided and this credit note was issued as a result. This field is applicable to the credit notes only.",
  ).nullish(),
  "documents": z.array(InvoiceDocument).describe(
    "List of documents available to download and view such as invoice, credit note, or tax receipt.",
  ).nullish(),
  "documentType": z.string().describe("The type of the document.").nullish(),
  "dueDate": z.string().describe("The due date for the invoice.").nullish(),
  "failedPayments": z.array(FailedPayment).describe("List of failed payments.")
    .nullish(),
  "freeAzureCreditApplied": InvoicePropertiesFreeAzureCreditApplied.describe(
    "The amount of free Azure credits applied to the charges. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "invoiceDate": z.string().describe("The date when the invoice was generated.")
    .nullish(),
  "invoicePeriodEndDate": z.string().describe(
    "The end date of the billing period for which the invoice is generated. The date is in MM-DD-YYYY format.",
  ).nullish(),
  "invoicePeriodStartDate": z.string().describe(
    "The start date of the billing period for which the invoice is generated. The date is in MM-DD-YYYY format.",
  ).nullish(),
  "invoiceType": z.string().describe("Invoice type.").nullish(),
  "isMonthlyInvoice": z.boolean().describe(
    "Specifies if the invoice is generated as part of monthly invoicing cycle or not. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "payments": z.array(Payment).describe("List of payments.").nullish(),
  "purchaseOrderNumber": z.string().describe(
    "An optional purchase order number for the invoice.",
  ).nullish(),
  "rebillDetails": InvoicePropertiesRebillDetails.describe(
    "Rebill details for an invoice.",
  ).nullish(),
  "status": z.string().describe("The current status of the invoice.").nullish(),
  "subscriptionDisplayName": z.string().describe(
    "The name of the billing subscription for which the invoice is generated.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "The ID of the subscription for which the invoice is generated.",
  ).nullish(),
  "specialTaxationType": z.string().describe(
    "Identifies the type of tax calculation used for the invoice. The field is applicable only to invoices with special tax calculation logic.",
  ).nullish(),
  "subTotal": InvoicePropertiesSubTotal.describe(
    "The pre-tax amount due. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "taxAmount": InvoicePropertiesTaxAmount.describe(
    "The amount of tax charged for the billing period. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "totalAmount": InvoicePropertiesTotalAmount.describe(
    "The amount due when the invoice was generated. This field is applicable to billing accounts with agreement type Microsoft Customer Agreement.",
  ).nullish(),
  "refundDetails": InvoicePropertiesRefundDetails.describe(
    "The details of a refund request.",
  ).nullish(),
});

const Invoice: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The ID that uniquely identifies an invoice.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": InvoiceProperties.describe("An invoice.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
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
  "name": z.string().describe(
    "Name of the billing-account-billing-subscription-invoice (path parameter invoiceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/billingSubscriptions/invoices. Registered at `@swamp/azure/billing/billing-account-billing-subscription-invoice`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-billing-subscription-invoice",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, name",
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
        "Microsoft.Billing/billingAccounts/billingSubscriptions/invoices as last read from Azure",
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
        "A billing-account-billing-subscription-invoice found by list, named from its ARM ID",
      schema: Invoice,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets an invoice by subscription ID and invoice ID. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-billing-subscription-invoice is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List billing-account-billing-subscription-invoice resources; each is stored as an item named from its ARM ID. Operations: listByBillingSubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingSubscription"]).default(
          "listByBillingSubscription",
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
    "downloadByBillingSubscription": {
      description:
        "Gets a URL to download an invoice by billing subscription. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement or Microsoft Customer Agreement.",
      arguments: z.object({
        "documentName": z.string().describe(
          "The ID that uniquely identifies an invoice document. This ID may be an identifier for an invoice PDF, a credit note, or a tax receipt.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["downloadByBillingSubscription"],
          "downloadByBillingSubscription",
          args,
          true,
        ),
    },
  },
};
