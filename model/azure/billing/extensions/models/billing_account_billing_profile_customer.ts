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

// Auto-generated extension model for @swamp/azure/billing/billing-account-billing-profile-customer
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/customers.
 *
 * A partner's customer.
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
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "list:listByBillingProfile": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers",
    "lro": false,
    "query": [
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
  "listByCustomer": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/billingPermissions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "checkAccessByCustomer": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/checkAccess",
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
  "billingRequestsListByCustomer": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/billingRequests",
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
  "createByCustomer": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/createBillingRoleAssignment",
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
    ],
  },
  "resolveByCustomer": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/resolveBillingRoleAssignments",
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
  "billingSubscriptionsListByCustomer": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/billingSubscriptions",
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
    ],
  },
  "createOrUpdateByCustomer": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/policies/default",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "transactionsListByCustomer": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/transactions",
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
    ],
  },
  "initiate": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/initiateTransfer",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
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
    "resourceType": "billingAccounts/billingProfiles/customers",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "billingProfileName": "billingProfileName",
      "customerName": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PolicySummaryInput = z.object({
  "name": z.string().describe("The name of the policy.").nullish(),
  "value": z.string().describe("The value of the policy.").nullish(),
  "policyType": z.string().describe(
    "The type of the policy. Known values: Other, UserControlled, SystemControlled.",
  ).nullish(),
  "scope": z.string().describe("The scope at which the policy is defined.")
    .nullish(),
});

const CustomerPolicyPropertiesInput = z.object({
  "viewCharges": z.string().describe(
    "The policy that controls whether the users in customer's organization can view charges at pay-as-you-go prices. Known values: Other, Allowed, NotAllowed.",
  ),
  "policies": z.array(PolicySummaryInput).describe(
    "List of all policies defined at the billing scope.",
  ).nullish(),
});

const InitiateTransferPropertiesInput = z.object({
  "recipientEmailId": z.string().describe(
    "The email ID of the recipient to whom the transfer request is sent.",
  ).nullish(),
  "resellerId": z.string().describe(
    "Optional MPN ID of the reseller for transfer requests that are sent from a Microsoft Partner Agreement billing account.",
  ).nullish(),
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

const AzurePlan = z.looseObject({
  "productId": z.string().describe("The ID that uniquely identifies a product.")
    .nullish(),
  "skuId": z.string().describe("The ID that uniquely identifies a sku.")
    .nullish(),
  "skuDescription": z.string().describe("The sku description.").nullish(),
});

const Reseller = z.looseObject({
  "resellerId": z.string().describe("The MPN ID of the reseller.").nullish(),
  "description": z.string().describe("The name of the reseller.").nullish(),
});

const CustomerProperties = z.looseObject({
  "billingProfileDisplayName": z.string().describe(
    "The name of the billing profile.",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "The fully qualified ID that uniquely identifies a billing profile.",
  ).nullish(),
  "displayName": z.string().describe("The name of the customer.").nullish(),
  "systemId": z.string().describe(
    "The system generated unique identifier for a customer.",
  ).nullish(),
  "status": z.string().describe(
    "Identifies the status of an customer. This is an upcoming property that will be populated in the future.",
  ).nullish(),
  "enabledAzurePlans": z.array(AzurePlan).describe(
    "Azure plans enabled for the customer.",
  ).nullish(),
  "resellers": z.array(Reseller).describe(
    "The list of resellers for which an Azure plan is enabled for the customer.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

const Customer = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The ID that uniquely identifies a customer.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CustomerProperties.describe("A partner's customer.").nullish(),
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
    "Name of the billing-account-billing-profile-customer (path parameter customerName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/customers. Registered at `@swamp/azure/billing/billing-account-billing-profile-customer`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-billing-profile-customer",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: billingAccountName, billingProfileName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: initiate",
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
        "Microsoft.Billing/billingAccounts/billingProfiles/customers as last read from Azure",
      schema: Customer,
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
        "A billing-account-billing-profile-customer found by list, named from its ARM ID",
      schema: Customer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a customer by its ID. The operation is supported only for billing accounts with agreement type Microsoft Partner Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-billing-profile-customer is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List billing-account-billing-profile-customer resources; each is stored as an item named from its ARM ID. Operations: listByBillingProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingProfile"]).default(
          "listByBillingProfile",
        )
          .describe("Which list operation to call"),
        "expand": z.string().describe(
          "May be used to expand enabledAzurePlans and resellers",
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
    "listByCustomer": {
      description:
        "Lists the billing permissions the caller has for a customer.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByCustomer"],
          "listByCustomer",
          args,
          false,
        ),
    },
    "checkAccessByCustomer": {
      description:
        "Provides a list of check access response objects for a customer.",
      arguments: z.object({
        "actions": z.array(z.string()).describe(
          "List of actions passed in the request body against which the permissions will be checked.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkAccessByCustomer"],
          "checkAccessByCustomer",
          args,
          true,
        ),
    },
    "billingRequestsListByCustomer": {
      description: "The list of billing requests submitted for the customer.",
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
          OPS["billingRequestsListByCustomer"],
          "billingRequestsListByCustomer",
          args,
          false,
        ),
    },
    "createByCustomer": {
      description:
        "Adds a role assignment on a customer. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement.",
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
          OPS["createByCustomer"],
          "createByCustomer",
          args,
          true,
        ),
    },
    "resolveByCustomer": {
      description:
        "Lists the role assignments for the caller on a customer while fetching user info for each role assignment. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement.",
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
          OPS["resolveByCustomer"],
          "resolveByCustomer",
          args,
          true,
        ),
    },
    "billingSubscriptionsListByCustomer": {
      description:
        "Lists the subscriptions for a customer. The operation is supported only for billing accounts with agreement type Microsoft Partner Agreement.",
      arguments: z.object({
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
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingSubscriptionsListByCustomer"],
          "billingSubscriptionsListByCustomer",
          args,
          false,
        ),
    },
    "createOrUpdateByCustomer": {
      description:
        "Updates the policies for a customer. This operation is supported only for billing accounts with agreement type Microsoft Partner Agreement.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "Service-defined resource names such as 'default' which are reserved resource names. Known values: default.",
        ).nullish(),
        "properties": CustomerPolicyPropertiesInput.describe(
          "A policy at customer scope.",
        ).nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createOrUpdateByCustomer"],
          "createOrUpdateByCustomer",
          args,
          true,
        ),
    },
    "transactionsListByCustomer": {
      description:
        "Lists the billed or unbilled transactions by customer id for given start date and end date. Transactions include purchases, refunds and Azure usage charges. Unbilled transactions are listed under pending invoice Id and do not include tax. Tax is added to the amount once an invoice is generated.",
      arguments: z.object({
        "periodStartDate": z.string().describe(
          "The start date to fetch the transactions. The date should be specified in MM-DD-YYYY format.",
        ),
        "periodEndDate": z.string().describe(
          "The end date to fetch the transactions. The date should be specified in MM-DD-YYYY format.",
        ),
        "type": z.string().describe(
          "The type of transaction. Known values: Other, Billed, Unbilled.",
        ),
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
          OPS["transactionsListByCustomer"],
          "transactionsListByCustomer",
          args,
          false,
        ),
    },
    "initiate": {
      description:
        "Sends a request to a user in a customer's billing account to transfer billing ownership of their subscriptions. The operation is supported only for billing accounts with agreement type Microsoft Partner Agreement.",
      arguments: z.object({
        "properties": InitiateTransferPropertiesInput.describe(
          "Request parameters to initiate transfer.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["initiate"], "initiate", args, true),
    },
  },
};
