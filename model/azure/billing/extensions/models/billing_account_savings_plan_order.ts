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

// Auto-generated extension model for @swamp/azure/billing/billing-account-savings-plan-order
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/savingsPlanOrders.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/savingsPlanOrders/{savingsPlanOrderId}",
    "lro": false,
    "query": [
      {
        "arg": "expand",
        "wire": "expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "list:listByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/savingsPlanOrders",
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
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/savingsPlanOrders",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/savingsPlanOrders/{savingsPlanOrderId}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "savingsPlanOrderId": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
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

const ExtendedStatusInfoProperties = z.looseObject({
  "subscriptionId": z.string().describe(
    "The subscription that has failed credit line check.",
  ).nullish(),
});

const ExtendedStatusInfo = z.looseObject({
  "statusCode": z.string().describe(
    "Status code providing additional information.",
  ).nullish(),
  "message": z.string().describe(
    "The message giving detailed information about the status code.",
  ).nullish(),
  "properties": ExtendedStatusInfoProperties.describe(
    "Properties specific to credit line check failure",
  ).nullish(),
});

const PaymentDetail = z.looseObject({
  "dueDate": z.string().describe("Date when the payment needs to be done.")
    .nullish(),
  "paymentDate": z.string().describe(
    "Date when the transaction is completed. Null when it is scheduled.",
  ).nullish(),
  "pricingCurrencyTotal": Price.describe(
    "Amount in pricing currency. Tax not included.",
  ).nullish(),
  "billingCurrencyTotal": Price.describe(
    "Amount charged in Billing currency. Tax not included. Is null for future payments",
  ).nullish(),
  "status": z.string().describe(
    "Describes whether the payment is completed, failed, pending, cancelled or scheduled in the future.",
  ).nullish(),
  "extendedStatusInfo": ExtendedStatusInfo.describe(
    "Extended status information",
  ).nullish(),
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
  "provisioningState": z.string().describe(
    "The provisioning state of the savings plan, e.g. Succeeded",
  ).nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing SavingsPlan",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "Fully-qualified identifier of the billing profile where the savings plan is applied. Present only for Field-led or Customer-led customers.",
  ).nullish(),
  "customerId": z.string().describe(
    "Fully-qualified identifier of the customer where the savings plan is applied. Present only for Partner-led customers.",
  ).nullish(),
  "billingAccountId": z.string().describe(
    "Fully-qualified identifier of the billing account where the savings plan is applied.",
  ).nullish(),
  "term": z.string().describe(
    "Represents the Savings plan term in ISO 8601 format.",
  ).nullish(),
  "billingPlan": z.string().describe(
    "Represents the billing plan in ISO 8601 format. Required only for monthly purchases.",
  ).nullish(),
  "benefitStartTime": z.string().describe(
    "DateTime when the savings plan benefit started.",
  ).nullish(),
  "expiryDateTime": z.string().describe(
    "DateTime when the savings plan will expire.",
  ).nullish(),
  "planInformation": BillingPlanInformation.describe(
    "Information describing the type of billing plan for this savings plan.",
  ).nullish(),
  "savingsPlans": z.array(z.string()).nullish(),
  "extendedStatusInfo": ExtendedStatusInfo.describe(
    "Extended status information",
  ).nullish(),
  "productCode": z.string().describe("Represents UPN").nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the SKU to be applied").nullish(),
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
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
  "sku": Sku.describe("Savings plan SKU").nullish(),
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
  "name": z.string().describe(
    "Name of the billing-account-savings-plan-order (path parameter savingsPlanOrderId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/savingsPlanOrders. Registered at `@swamp/azure/billing/billing-account-savings-plan-order`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-savings-plan-order",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: billingAccountName, name",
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
        "Microsoft.Billing/billingAccounts/savingsPlanOrders as last read from Azure",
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
      description:
        "A billing-account-savings-plan-order found by list, named from its ARM ID",
      schema: SavingsPlanOrderModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a savings plan order by billing account.",
      arguments: z.object({
        "expand": z.string().describe(
          "May be used to expand the planInformation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-savings-plan-order is gone.",
      arguments: z.object({
        "expand": z.string().describe(
          "May be used to expand the planInformation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List billing-account-savings-plan-order resources; each is stored as an item named from its ARM ID. Operations: listByBillingAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingAccount"]).default(
          "listByBillingAccount",
        )
          .describe("Which list operation to call"),
        "filter": z.string().describe(
          "The filter query option allows clients to filter a collection of resources that are addressed by a request URL.",
        ).optional(),
        "orderBy": z.string().describe(
          "The orderby query option allows clients to request resources in a particular order.",
        ).optional(),
        "skiptoken": z.number().describe(
          "The number of savings plans to skip from the list before returning results",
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
