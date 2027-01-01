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

// Auto-generated extension model for @swamp/azure/subscription/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Subscription operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "createSubscription": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/providers/Microsoft.Subscription/createSubscription",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "displayName",
        "wire": "displayName",
      },
      {
        "arg": "skuId",
        "wire": "skuId",
      },
      {
        "arg": "costCenter",
        "wire": "costCenter",
      },
      {
        "arg": "owner",
        "wire": "owner",
      },
      {
        "arg": "managementGroupId",
        "wire": "managementGroupId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-01-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
    "pathArgs": {
      "billingAccountName": "billingAccountName",
      "billingProfileName": "billingProfileName",
      "invoiceSectionName": "invoiceSectionName",
    },
  },
  "createCspSubscription": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/customers/{customerName}/providers/Microsoft.Subscription/createSubscription",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "displayName",
        "wire": "displayName",
      },
      {
        "arg": "skuId",
        "wire": "skuId",
      },
      {
        "arg": "resellerId",
        "wire": "resellerId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-01-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
    "pathArgs": {
      "billingAccountName": "billingAccountName",
      "customerName": "customerName",
    },
  },
  "createSubscriptionInEnrollmentAccount": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/enrollmentAccounts/{enrollmentAccountName}/providers/Microsoft.Subscription/createSubscription",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "displayName",
        "wire": "displayName",
      },
      {
        "arg": "managementGroupId",
        "wire": "managementGroupId",
      },
      {
        "arg": "owners",
        "wire": "owners",
      },
      {
        "arg": "offerType",
        "wire": "offerType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-01-01",
      "2019-10-01-preview",
      "2018-03-01-preview",
    ],
    "pathArgs": {
      "enrollmentAccountName": "enrollmentAccountName",
    },
  },
  "subscriptionList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Subscription/subscriptionOperations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-03-01-preview",
    ],
  },
  "acceptTargetDirectory": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Subscription/subscriptions/{subscriptionId}/acceptChangeTenant",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
    ],
  },
  "acceptOwnership": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Subscription/subscriptions/{subscriptionId}/acceptOwnership",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
    ],
  },
  "acceptOwnershipStatus": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Subscription/subscriptions/{subscriptionId}/acceptOwnershipStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
    ],
  },
  "targetDirectoryStatus": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Subscription/subscriptions/{subscriptionId}/changeTenantStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscription/cancel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2020-01-01",
      "2019-10-01-preview",
      "2019-03-01-preview",
    ],
  },
  "enable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscription/enable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2020-01-01",
      "2019-10-01-preview",
      "2019-03-01-preview",
    ],
  },
  "rename": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscription/rename",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "subscriptionName",
        "wire": "subscriptionName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2020-01-01",
      "2019-10-01-preview",
      "2019-03-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "createSubscription": {
    "provider": "Microsoft.Subscription",
    "resourceType": "createSubscription",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-01-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "createCspSubscription": {
    "provider": "Microsoft.Subscription",
    "resourceType": "createSubscription",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-01-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "createSubscriptionInEnrollmentAccount": {
    "provider": "Microsoft.Subscription",
    "resourceType": "createSubscription",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-01-01",
      "2019-10-01-preview",
      "2018-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "subscriptionList": {
    "provider": "Microsoft.Subscription",
    "resourceType": "subscriptionOperations",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "acceptTargetDirectory": {
    "provider": "Microsoft.Subscription",
    "resourceType": "subscriptions/acceptChangeTenant",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "acceptOwnership": {
    "provider": "Microsoft.Subscription",
    "resourceType": "subscriptions/acceptOwnership",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
    ],
    "fieldVersions": [],
  },
  "acceptOwnershipStatus": {
    "provider": "Microsoft.Subscription",
    "resourceType": "subscriptions/acceptOwnershipStatus",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
    ],
    "fieldVersions": [],
  },
  "targetDirectoryStatus": {
    "provider": "Microsoft.Subscription",
    "resourceType": "subscriptions/changeTenantStatus",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "cancel": {
    "provider": "Microsoft.Subscription",
    "resourceType": "cancel",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2020-01-01",
      "2019-10-01-preview",
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "enable": {
    "provider": "Microsoft.Subscription",
    "resourceType": "enable",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2020-01-01",
      "2019-10-01-preview",
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "rename": {
    "provider": "Microsoft.Subscription",
    "resourceType": "rename",
    "instancePath": "/providers/Microsoft.Subscription/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2020-01-01",
      "2019-10-01-preview",
      "2019-03-01-preview",
    ],
    "fieldVersions": [],
  },
};

const AdPrincipalInput = z.object({
  "objectId": z.string().describe("Object id of the Principal"),
});

const AcceptOwnershipRequestPropertiesInput = z.object({
  "displayName": z.string().describe("The friendly name of the subscription."),
  "managementGroupId": z.string().describe(
    "Management group Id for the subscription.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags for the subscription",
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
});

/** Swamp extension model for Microsoft.Subscription operations. Registered at `@swamp/azure/subscription/provider`. */
export const model = {
  type: "@swamp/azure/subscription/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "API versions added: 2020-01-01, 2019-10-01-preview, 2018-11-01-preview. Methods added: createSubscription, createCspSubscription, createSubscriptionInEnrollmentAccount, acceptTargetDirectory, acceptOwnership, acceptOwnershipStatus, targetDirectoryStatus",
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "createSubscription": {
      description:
        "The operation to create a new WebDirect or EA Azure subscription.",
      arguments: z.object({
        "billingAccountName": z.string().describe(
          "Path parameter billingAccountName.",
        ),
        "billingProfileName": z.string().describe(
          "Path parameter billingProfileName.",
        ),
        "invoiceSectionName": z.string().describe(
          "Path parameter invoiceSectionName.",
        ),
        "displayName": z.string().describe(
          "The friendly name of the subscription.",
        ).nullish(),
        "skuId": z.string().describe(
          "The SKU ID of the Azure plan. Azure plan determines the pricing and service-level agreement of the subscription.  Use 001 for Microsoft Azure Plan and 002 for Microsoft Azure Plan for DevTest.",
        ).nullish(),
        "costCenter": z.string().describe(
          "If set, the cost center will show up on the Azure usage and charges file.",
        ).nullish(),
        "owner": AdPrincipalInput.describe(
          "If specified, the AD principal will get owner access to the subscription, along with the user who is performing the create subscription operation",
        ).nullish(),
        "managementGroupId": z.string().describe(
          "The identifier of the management group to which this subscription will be associated.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createSubscription"],
          OPS["createSubscription"],
          "createSubscription",
          args,
          false,
        ),
    },
    "createCspSubscription": {
      description: "The operation to create a new CSP subscription.",
      arguments: z.object({
        "billingAccountName": z.string().describe(
          "Path parameter billingAccountName.",
        ),
        "customerName": z.string().describe("Path parameter customerName."),
        "displayName": z.string().describe(
          "The friendly name of the subscription.",
        ).nullish(),
        "skuId": z.string().describe(
          "The SKU ID of the Azure plan. Azure plan determines the pricing and service-level agreement of the subscription.  Use 001 for Microsoft Azure Plan and 002 for Microsoft Azure Plan for DevTest.",
        ).nullish(),
        "resellerId": z.string().describe("Reseller ID, basically MPN Id.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createCspSubscription"],
          OPS["createCspSubscription"],
          "createCspSubscription",
          args,
          false,
        ),
    },
    "createSubscriptionInEnrollmentAccount": {
      description: "Creates an Azure subscription",
      arguments: z.object({
        "enrollmentAccountName": z.string().describe(
          "Path parameter enrollmentAccountName.",
        ),
        "displayName": z.string().describe(
          "The display name of the subscription.",
        ).nullish(),
        "managementGroupId": z.string().describe("The Management Group Id.")
          .nullish(),
        "owners": z.array(AdPrincipalInput).describe(
          "The list of principals that should be granted Owner access on the subscription. Principals should be of type User, Service Principal or Security Group.",
        ).nullish(),
        "offerType": z.string().describe(
          "The offer type of the subscription. For example, MS-AZR-0017P (EnterpriseAgreement) and MS-AZR-0148P (EnterpriseAgreement devTest) are available. Only valid when creating a subscription in a enrollment account scope. Known values: MS-AZR-0017P, MS-AZR-0148P.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createSubscriptionInEnrollmentAccount"],
          OPS["createSubscriptionInEnrollmentAccount"],
          "createSubscriptionInEnrollmentAccount",
          args,
          false,
        ),
    },
    "subscriptionList": {
      description:
        "Lists all of the available pending Microsoft.Subscription API operations.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["subscriptionList"],
          OPS["subscriptionList"],
          "subscriptionList",
          args,
          false,
        ),
    },
    "acceptTargetDirectory": {
      description: "The operation to accept Subscription Changed Request",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["acceptTargetDirectory"],
          OPS["acceptTargetDirectory"],
          "acceptTargetDirectory",
          args,
          false,
        ),
    },
    "acceptOwnership": {
      description: "Accept subscription ownership.",
      arguments: z.object({
        "properties": AcceptOwnershipRequestPropertiesInput.describe(
          "Accept subscription ownership request properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["acceptOwnership"],
          OPS["acceptOwnership"],
          "acceptOwnership",
          args,
          false,
        ),
    },
    "acceptOwnershipStatus": {
      description: "Accept subscription ownership status.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["acceptOwnershipStatus"],
          OPS["acceptOwnershipStatus"],
          "acceptOwnershipStatus",
          args,
          false,
        ),
    },
    "targetDirectoryStatus": {
      description: "The operation for Acceptor to view the accepted request",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["targetDirectoryStatus"],
          OPS["targetDirectoryStatus"],
          "targetDirectoryStatus",
          args,
          false,
        ),
    },
    "cancel": {
      description: "The operation to cancel a subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["cancel"], OPS["cancel"], "cancel", args, false),
    },
    "enable": {
      description: "The operation to enable a subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["enable"], OPS["enable"], "enable", args, false),
    },
    "rename": {
      description: "The operation to rename a subscription",
      arguments: z.object({
        "subscriptionName": z.string().describe("New subscription name")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["rename"], OPS["rename"], "rename", args, false),
    },
  },
};
