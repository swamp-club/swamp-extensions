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

// Auto-generated extension model for @swamp/azure/billing/billing-account-billing-profile-payment-method-link
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/paymentMethodLinks.
 *
 * A payment method link.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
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
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/paymentMethodLinks/{paymentMethodName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2021-10-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/paymentMethodLinks/{paymentMethodName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-10-01",
    ],
  },
  "list:listByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/paymentMethodLinks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2021-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/billingProfiles/paymentMethodLinks",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/paymentMethodLinks/{paymentMethodName}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "billingProfileName": "billingProfileName",
      "paymentMethodName": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
      "2021-10-01",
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

const PaymentMethodLogo = z.looseObject({
  "mimeType": z.string().describe("MIME type of the logo.").nullish(),
  "url": z.string().describe("Public URL of image of the logo.").nullish(),
});

const PaymentMethodProperties = z.looseObject({
  "id": z.string().describe("Id of payment method.").nullish(),
  "accountHolderName": z.string().describe(
    "The account holder name for the payment method. This is only supported for payment methods with family CreditCard.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the payment method.")
    .nullish(),
  "expiration": z.string().describe(
    "The expiration month and year of the payment method. This is only supported for payment methods with family CreditCard.",
  ).nullish(),
  "family": z.string().describe("The family of payment method.").nullish(),
  "lastFourDigits": z.string().describe("Last four digits of payment method.")
    .nullish(),
  "logos": z.array(PaymentMethodLogo).describe(
    "The list of logos for the payment method.",
  ).nullish(),
  "paymentMethodType": z.string().describe("The type of payment method.")
    .nullish(),
  "status": z.string().describe("Status of the payment method.").nullish(),
});

const PaymentMethodLinkProperties = z.looseObject({
  "accountHolderName": z.string().describe(
    "The account holder name for the payment method. This is only supported for payment methods with family CreditCard.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the payment method.")
    .nullish(),
  "expiration": z.string().describe(
    "The expiration month and year of the payment method. This is only supported for payment methods with family CreditCard.",
  ).nullish(),
  "family": z.string().describe("The family of payment method.").nullish(),
  "lastFourDigits": z.string().describe("Last four digits of payment method.")
    .nullish(),
  "logos": z.array(PaymentMethodLogo).describe(
    "The list of logos for the payment method.",
  ).nullish(),
  "paymentMethod": PaymentMethodProperties.describe(
    "Projection of a payment method. Will not be returned in this or future versions.",
  ).nullish(),
  "paymentMethodId": z.string().describe(
    "Id of payment method. Example: /providers/Microsoft.Billing/paymentMethods/ABCDABCDABC0",
  ).nullish(),
  "paymentMethodType": z.string().describe("The type of payment method.")
    .nullish(),
  "status": z.string().describe("Status of the payment method.").nullish(),
});

const PaymentMethodLink = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The ID that uniquely identifies a payment method.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PaymentMethodLinkProperties.describe(
    "Payment method link properties",
  ).nullish(),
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
  "billingAccountName": z.string().describe(
    "Path parameter billingAccountName.",
  ).optional(),
  "billingProfileName": z.string().describe(
    "Path parameter billingProfileName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the billing-account-billing-profile-payment-method-link (path parameter paymentMethodName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/paymentMethodLinks. Registered at `@swamp/azure/billing/billing-account-billing-profile-payment-method-link`. */
export const model = {
  type:
    "@swamp/azure/billing/billing-account-billing-profile-payment-method-link",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: billingAccountName, billingProfileName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: delete",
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
        "Microsoft.Billing/billingAccounts/billingProfiles/paymentMethodLinks as last read from Azure",
      schema: PaymentMethodLink,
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
        "A billing-account-billing-profile-payment-method-link found by list, named from its ARM ID",
      schema: PaymentMethodLink,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a payment method linked with a billing profile. The operation is supported only for billing accounts with agreement type Microsoft Customer Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-billing-profile-payment-method-link is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes a payment method link and removes the payment method from a billing profile. The operation is supported only for billing accounts with agreement type Microsoft Customer Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List billing-account-billing-profile-payment-method-link resources; each is stored as an item named from its ARM ID. Operations: listByBillingProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingProfile"]).default(
          "listByBillingProfile",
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
  },
};
