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

// Auto-generated extension model for @swamp/azure/billing/billing-account-billing-profile-invoice-section-billing-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/invoiceSections/billingSubscriptions.
 *
 * Gets a subscription by its ID. The operation is supported only for billing accounts with agreement type Microsoft Customer Agreement.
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
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/billingSubscriptions/{billingSubscriptionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
    ],
  },
  "list:listByInvoiceSection": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/billingSubscriptions",
    "lro": false,
    "query": [
      {
        "arg": "includeDeleted",
        "wire": "includeDeleted",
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
      "2020-05-01",
      "2019-10-01-preview",
    ],
  },
  "transfer": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/billingSubscriptions/{billingSubscriptionName}/transfer",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "destinationInvoiceSectionId",
        "wire": "destinationInvoiceSectionId",
      },
      {
        "arg": "destinationBillingProfileId",
        "wire": "destinationBillingProfileId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-01-preview",
    ],
  },
  "validateTransfer": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/billingSubscriptions/{billingSubscriptionName}/validateTransferEligibility",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "destinationInvoiceSectionId",
        "wire": "destinationInvoiceSectionId",
      },
      {
        "arg": "destinationBillingProfileId",
        "wire": "destinationBillingProfileId",
      },
    ],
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
    "resourceType":
      "billingAccounts/billingProfiles/invoiceSections/billingSubscriptions",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/billingSubscriptions/{billingSubscriptionName}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "billingProfileName": "billingProfileName",
      "invoiceSectionName": "invoiceSectionName",
      "billingSubscriptionName": "name",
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

const Reseller = z.looseObject({
  "resellerId": z.string().describe("The MPN ID of the reseller.").nullish(),
  "description": z.string().describe("The name of the reseller.").nullish(),
});

const BillingSubscriptionProperties = z.looseObject({
  "displayName": z.string().describe("The name of the subscription.").nullish(),
  "subscriptionId": z.string().describe("The ID of the subscription.")
    .nullish(),
  "subscriptionBillingStatus": z.string().describe(
    "The current billing status of the subscription.",
  ).nullish(),
  "lastMonthCharges": Amount.describe("The last month charges.").nullish(),
  "monthToDateCharges": Amount.describe("The current month to date charges.")
    .nullish(),
  "billingProfileId": z.string().describe(
    "The ID of the billing profile to which the subscription is billed.",
  ).nullish(),
  "billingProfileDisplayName": z.string().describe(
    "The name of the billing profile to which the subscription is billed.",
  ).nullish(),
  "customerId": z.string().describe(
    "The ID of the customer for whom the subscription was created. The field is applicable only for Microsoft Partner Agreement billing account.",
  ).nullish(),
  "customerDisplayName": z.string().describe(
    "The name of the customer for whom the subscription was created. The field is applicable only for Microsoft Partner Agreement billing account.",
  ).nullish(),
  "invoiceSectionId": z.string().describe(
    "The ID of the invoice section to which the subscription is billed.",
  ).nullish(),
  "invoiceSectionDisplayName": z.string().describe(
    "The name of the invoice section to which the subscription is billed.",
  ).nullish(),
  "reseller": Reseller.describe("Reseller for this subscription.").nullish(),
  "skuId": z.string().describe(
    "The sku ID of the Azure plan for the subscription.",
  ).nullish(),
  "skuDescription": z.string().describe(
    "The sku description of the Azure plan for the subscription.",
  ).nullish(),
});

const BillingSubscription = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": BillingSubscriptionProperties.describe(
    "The billing properties of a subscription.",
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
  "invoiceSectionName": z.string().describe(
    "Path parameter invoiceSectionName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the billing-account-billing-profile-invoice-section-billing-subscription (path parameter billingSubscriptionName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/invoiceSections/billingSubscriptions. Registered at `@swamp/azure/billing/billing-account-billing-profile-invoice-section-billing-subscription`. */
export const model = {
  type:
    "@swamp/azure/billing/billing-account-billing-profile-invoice-section-billing-subscription",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: billingAccountName, billingProfileName, invoiceSectionName, name",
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
        "Microsoft.Billing/billingAccounts/billingProfiles/invoiceSections/billingSubscriptions as last read from Azure",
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
        "A billing-account-billing-profile-invoice-section-billing-subscription found by list, named from its ARM ID",
      schema: BillingSubscription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a subscription by its ID. The operation is supported only for billing accounts with agreement type Microsoft Customer Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-billing-profile-invoice-section-billing-subscription is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List billing-account-billing-profile-invoice-section-billing-subscription resources; each is stored as an item named from its ARM ID. Operations: listByInvoiceSection.",
      arguments: z.object({
        listOperation: z.enum(["listByInvoiceSection"]).default(
          "listByInvoiceSection",
        )
          .describe("Which list operation to call"),
        "includeDeleted": z.boolean().describe(
          "Can be used to get deleted billing subscriptions.",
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
    "transfer": {
      description:
        "Moves a subscription's charges to a new invoice section. The new invoice section must belong to the same billing profile as the existing invoice section. This operation is supported only for products that are purchased with a recurring charge and for billing accounts with agreement type Microsoft Customer Agreement.",
      arguments: z.object({
        "destinationInvoiceSectionId": z.string().describe(
          "The destination invoice section id.",
        ).nullish(),
        "destinationBillingProfileId": z.string().describe(
          "The destination billing profile id.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["transfer"], "transfer", args, true),
    },
    "validateTransfer": {
      description:
        "Validates if a subscription's charges can be moved to a new invoice section. This operation is supported only for products that are purchased with a recurring charge and for billing accounts with agreement type Microsoft Customer Agreement.",
      arguments: z.object({
        "destinationInvoiceSectionId": z.string().describe(
          "The destination invoice section id.",
        ).nullish(),
        "destinationBillingProfileId": z.string().describe(
          "The destination billing profile id.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateTransfer"],
          "validateTransfer",
          args,
          true,
        ),
    },
  },
};
