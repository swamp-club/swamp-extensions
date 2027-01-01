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

// Auto-generated extension model for @swamp/azure/billing/billing-account-invoice-section-billing-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/invoiceSections/billingSubscriptions.
 *
 * Get a single billing subscription by name.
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
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}/billingSubscriptions/{billingSubscriptionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "list:listByInvoiceSectionName": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}/billingSubscriptions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "transfer": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}/billingSubscriptions/{billingSubscriptionName}/transfer",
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
      "2018-11-01-preview",
    ],
  },
  "validateTransfer": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}/billingSubscriptions/{billingSubscriptionName}/validateTransferEligibility",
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
      "2018-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/invoiceSections/billingSubscriptions",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoiceSections/{invoiceSectionName}/billingSubscriptions/{billingSubscriptionName}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "invoiceSectionName": "invoiceSectionName",
      "billingSubscriptionName": "name",
    },
    "knownApiVersions": [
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

const Reseller = z.looseObject({
  "resellerId": z.string().describe("The reseller id.").nullish(),
  "description": z.string().describe("A description of the reseller.")
    .nullish(),
});

const BillingSubscriptionProperties = z.looseObject({
  "displayName": z.string().describe("display name.").nullish(),
  "subscriptionId": z.string().describe("Subscription Id.").nullish(),
  "subscriptionBillingStatus": z.string().describe(
    "Subscription billing status.",
  ).nullish(),
  "lastMonthCharges": Amount.describe("Last month charges.").nullish(),
  "monthToDateCharges": Amount.describe("Month to date charges.").nullish(),
  "billingProfileId": z.string().describe(
    "Billing Profile id to which this product belongs.",
  ).nullish(),
  "billingProfileName": z.string().describe(
    "Billing Profile name to which this product belongs.",
  ).nullish(),
  "customerId": z.string().describe(
    "Customer id to which this product belongs.",
  ).nullish(),
  "customerDisplayName": z.string().describe(
    "Display name of customer to which this product belongs.",
  ).nullish(),
  "invoiceSectionId": z.string().describe(
    "Invoice section id to which this product belongs.",
  ).nullish(),
  "invoiceSectionName": z.string().describe(
    "Invoice section name to which this product belongs.",
  ).nullish(),
  "skuId": z.string().describe("The sku id.").nullish(),
  "skuDescription": z.string().describe("The sku description.").nullish(),
  "reseller": Reseller.describe("Reseller for this subscription.").nullish(),
});

const BillingSubscriptionSummary = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": BillingSubscriptionProperties.describe(
    "The usage context properties.",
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
  "invoiceSectionName": z.string().describe(
    "Path parameter invoiceSectionName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the billing-account-invoice-section-billing-subscription (path parameter billingSubscriptionName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/invoiceSections/billingSubscriptions. Registered at `@swamp/azure/billing/billing-account-invoice-section-billing-subscription`. */
export const model = {
  type:
    "@swamp/azure/billing/billing-account-invoice-section-billing-subscription",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: billingAccountName, invoiceSectionName, name",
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
        "Microsoft.Billing/billingAccounts/invoiceSections/billingSubscriptions as last read from Azure",
      schema: BillingSubscriptionSummary,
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
        "A billing-account-invoice-section-billing-subscription found by list, named from its ARM ID",
      schema: BillingSubscriptionSummary,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a single billing subscription by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-invoice-section-billing-subscription is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List billing-account-invoice-section-billing-subscription resources; each is stored as an item named from its ARM ID. Operations: listByInvoiceSectionName.",
      arguments: z.object({
        listOperation: z.enum(["listByInvoiceSectionName"]).default(
          "listByInvoiceSectionName",
        )
          .describe("Which list operation to call"),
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
        "Transfers the subscription from one invoice section to another within a billing account.",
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
        "Validates the transfer of billing subscriptions across invoice sections.",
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
