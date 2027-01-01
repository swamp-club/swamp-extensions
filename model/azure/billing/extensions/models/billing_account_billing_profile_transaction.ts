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

// Auto-generated extension model for @swamp/azure/billing/billing-account-billing-profile-transaction
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/transactions.
 *
 * Gets a transaction by ID. The operation is supported for billing accounts with agreement type Microsoft Customer Agreement or Microsoft Partner Agreement.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/transactions/{transactionName}",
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
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
    ],
  },
  "list:listByBillingProfile": {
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/billingProfiles/transactions",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/transactions/{transactionName}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "billingProfileName": "billingProfileName",
      "transactionName": "name",
    },
    "knownApiVersions": [
      "2019-10-01-preview",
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

const TransactionProperties = z.looseObject({
  "kind": z.string().describe(
    "The kind of transaction. Options are all or reservation.",
  ).nullish(),
  "date": z.string().describe("The date of transaction.").nullish(),
  "invoice": z.string().describe(
    "Invoice on which the transaction was billed or 'pending' if the transaction is not billed.",
  ).nullish(),
  "orderId": z.string().describe(
    "The order ID of the reservation. The field is only applicable for transaction of kind reservation.",
  ).nullish(),
  "orderName": z.string().describe(
    "The name of the reservation order. The field is only applicable for transactions of kind reservation.",
  ).nullish(),
  "productFamily": z.string().describe(
    "The family of the product for which the transaction took place.",
  ).nullish(),
  "productTypeId": z.string().describe(
    "The ID of the product type for which the transaction took place.",
  ).nullish(),
  "productType": z.string().describe(
    "The type of the product for which the transaction took place.",
  ).nullish(),
  "productDescription": z.string().describe(
    "The description of the product for which the transaction took place.",
  ).nullish(),
  "transactionType": z.string().describe("The type of transaction.").nullish(),
  "transactionAmount": Amount.describe(
    "The charge associated with the transaction.",
  ).nullish(),
  "quantity": z.number().int().describe(
    "The quantity purchased in the transaction.",
  ).nullish(),
  "invoiceSectionId": z.string().describe(
    "The ID of the invoice section which will be billed for the transaction.",
  ).nullish(),
  "invoiceSectionDisplayName": z.string().describe(
    "The name of the invoice section which will be billed for the transaction.",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "The ID of the billing profile which will be billed for the transaction.",
  ).nullish(),
  "billingProfileDisplayName": z.string().describe(
    "The name of the billing profile which will be billed for the transaction.",
  ).nullish(),
  "customerId": z.string().describe(
    "The ID of the customer for which the transaction took place. The field is applicable only for Microsoft Partner Agreement billing account.",
  ).nullish(),
  "customerDisplayName": z.string().describe(
    "The name of the customer for which the transaction took place. The field is applicable only for Microsoft Partner Agreement billing account.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "The ID of the subscription that was used for the transaction. The field is only applicable for transaction of kind reservation.",
  ).nullish(),
  "subscriptionName": z.string().describe(
    "The name of the subscription that was used for the transaction. The field is only applicable for transaction of kind reservation.",
  ).nullish(),
  "azureCreditApplied": Amount.describe(
    "The amount of any Azure credits automatically applied to this transaction.",
  ).nullish(),
  "billingCurrency": z.string().describe(
    "The ISO 4217 code for the currency in which this transaction is billed.",
  ).nullish(),
  "discount": z.number().describe(
    "The percentage discount, if any, applied to this transaction.",
  ).nullish(),
  "effectivePrice": Amount.describe(
    "The price of the product after applying any discounts.",
  ).nullish(),
  "exchangeRate": z.number().describe(
    "The exchange rate used to convert charged amount to billing currency, if applicable.",
  ).nullish(),
  "marketPrice": Amount.describe("The retail price of the product.").nullish(),
  "pricingCurrency": z.string().describe(
    "The ISO 4217 code for the currency in which the product is priced.",
  ).nullish(),
  "servicePeriodStartDate": z.string().describe(
    "The date of the purchase of the product, or the start date of the month in which usage started.",
  ).nullish(),
  "servicePeriodEndDate": z.string().describe(
    "The end date of the product term, or the end date of the month in which usage ended.",
  ).nullish(),
  "subTotal": Amount.describe("The pre-tax charged amount for the transaction.")
    .nullish(),
  "tax": Amount.describe("The tax amount applied to the transaction.")
    .nullish(),
  "unitOfMeasure": z.string().describe(
    "The unit of measure used to bill for the product. For example, compute services are billed per hour.",
  ).nullish(),
  "units": z.number().describe("The number of units used for a given product.")
    .nullish(),
  "unitType": z.string().describe(
    "The description for the unit of measure for a given product.",
  ).nullish(),
});

const Transaction = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": TransactionProperties.describe(
    "The properties of a transaction.",
  ).nullish(),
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
    "Name of the billing-account-billing-profile-transaction (path parameter transactionName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/transactions. Registered at `@swamp/azure/billing/billing-account-billing-profile-transaction`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-billing-profile-transaction",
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
        "Microsoft.Billing/billingAccounts/billingProfiles/transactions as last read from Azure",
      schema: Transaction,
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
        "A billing-account-billing-profile-transaction found by list, named from its ARM ID",
      schema: Transaction,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a transaction by ID. The operation is supported for billing accounts with agreement type Microsoft Customer Agreement or Microsoft Partner Agreement.",
      arguments: z.object({
        "periodStartDate": z.string().describe(
          "The start date to fetch the transactions. The date should be specified in MM-DD-YYYY format.",
        ),
        "periodEndDate": z.string().describe(
          "The end date to fetch the transactions. The date should be specified in MM-DD-YYYY format.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-billing-profile-transaction is gone.",
      arguments: z.object({
        "periodStartDate": z.string().describe(
          "The start date to fetch the transactions. The date should be specified in MM-DD-YYYY format.",
        ),
        "periodEndDate": z.string().describe(
          "The end date to fetch the transactions. The date should be specified in MM-DD-YYYY format.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List billing-account-billing-profile-transaction resources; each is stored as an item named from its ARM ID. Operations: listByBillingProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingProfile"]).default(
          "listByBillingProfile",
        )
          .describe("Which list operation to call"),
        "periodStartDate": z.string().describe(
          "The start date to fetch the transactions. The date should be specified in MM-DD-YYYY format.",
        ).optional(),
        "periodEndDate": z.string().describe(
          "The end date to fetch the transactions. The date should be specified in MM-DD-YYYY format.",
        ).optional(),
        "type": z.string().describe(
          "The type of transaction. Known values: Other, Billed, Unbilled.",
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
  },
};
