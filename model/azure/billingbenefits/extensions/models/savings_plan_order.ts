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

// Auto-generated extension model for @swamp/azure/billingbenefits/savings-plan-order
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BillingBenefits/savingsPlanOrders.
 *
 * Savings plan order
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
      "/providers/Microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}",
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
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
      "2022-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.BillingBenefits/savingsPlanOrders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
      "2022-11-01",
    ],
  },
  "elevate": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/elevate",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
      "2022-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "savingsPlanOrders",
    "instancePath":
      "/providers/Microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}",
    "pathParams": {
      "savingsPlanOrderId": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
      "2022-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const Price = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
});

const ExtendedStatusInfo = z.looseObject({
  "statusCode": z.string().describe(
    "Status code providing additional information.",
  ).nullish(),
  "message": z.string().describe(
    "The message giving detailed information about the status code.",
  ).nullish(),
});

const PaymentDetail = z.looseObject({
  "dueDate": z.string().describe("Date when the payment needs to be done.")
    .nullish(),
  "paymentDate": z.string().describe(
    "Date when the transaction is completed. Is null when it is scheduled.",
  ).nullish(),
  "pricingCurrencyTotal": Price.describe(
    "Amount in pricing currency. Tax not included.",
  ).nullish(),
  "billingCurrencyTotal": Price.describe(
    "Amount charged in Billing currency. Tax not included. Is null for future payments",
  ).nullish(),
  "status": z.string().describe(
    "Describes whether the payment is completed, failed, cancelled or scheduled in the future.",
  ).nullish(),
  "extendedStatusInfo": ExtendedStatusInfo.nullish(),
  "billingAccount": z.string().describe("Billing account").nullish(),
});

const BillingPlanInformation = z.looseObject({
  "pricingCurrencyTotal": Price.describe(
    "Amount of money to be paid for the Order. Tax is not included.",
  ).nullish(),
  "startDate": z.string().describe("Date when the billing plan has started.")
    .nullish(),
  "nextPaymentDueDate": z.string().describe(
    "For recurring billing plans, indicates the date when next payment will be processed. Null when total is paid off.",
  ).nullish(),
  "transactions": z.array(PaymentDetail).nullish(),
});

const SavingsPlanOrderModelProperties = z.looseObject({
  "displayName": z.string().describe("Display name").nullish(),
  "provisioningState": z.string().describe("Provisioning state").nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing the benefit",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "Fully-qualified identifier of the billing profile where the benefit is applied. Present only for Field-led or Customer-led customers.",
  ).nullish(),
  "customerId": z.string().describe(
    "Fully-qualified identifier of the customer where the savings plan is applied. Present only for Partner-led customers.",
  ).nullish(),
  "billingAccountId": z.string().describe(
    "Fully-qualified identifier of the billing account where the benefit is applied. Present only for Enterprise Agreement customers.",
  ).nullish(),
  "term": z.string().describe("Represent benefit term in ISO 8601 format.")
    .nullish(),
  "billingPlan": z.string().describe(
    "Represents the billing plan in ISO 8601 format. Required only for monthly billing plans.",
  ).nullish(),
  "expiryDateTime": z.string().describe("Expiry date time").nullish(),
  "benefitStartTime": z.string().describe(
    "This is the DateTime when the savings plan benefit started.",
  ).nullish(),
  "planInformation": BillingPlanInformation.describe(
    "Information describing the type of billing plan for this savings plan.",
  ).nullish(),
  "savingsPlans": z.array(z.string()).nullish(),
  "extendedStatusInfo": ExtendedStatusInfo.nullish(),
});

const ResourceSku = z.looseObject({
  "name": z.string().nullish(),
});

const SavingsPlanOrderModel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Order ID of the savings plan").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SavingsPlanOrderModelProperties.describe(
    "Savings plan order properties",
  ).nullish(),
  "sku": ResourceSku.describe("Savings plan SKU").nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the savings-plan-order (path parameter savingsPlanOrderId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.BillingBenefits/savingsPlanOrders. Registered at `@swamp/azure/billingbenefits/savings-plan-order`. */
export const model = {
  type: "@swamp/azure/billingbenefits/savings-plan-order",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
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
        "Microsoft.BillingBenefits/savingsPlanOrders as last read from Azure",
      schema: SavingsPlanOrderModel,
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
      description: "A savings-plan-order found by list, named from its ARM ID",
      schema: SavingsPlanOrderModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a savings plan order.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the detail information of some properties.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the savings-plan-order is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the detail information of some properties.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List savings-plan-order resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "elevate": {
      description:
        "Elevate as owner on savings plan order based on billing permissions.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["elevate"], "elevate", args, true),
    },
  },
};
