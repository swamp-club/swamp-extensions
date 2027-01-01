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

// Auto-generated extension model for @swamp/azure/capacity/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Capacity operations with no resource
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
  "post": {
    "verb": "POST",
    "path": "/providers/Microsoft.Capacity/calculateExchange",
    "lro": true,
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
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-25",
      "2020-10-01-preview",
    ],
  },
  "calculate": {
    "verb": "POST",
    "path": "/providers/Microsoft.Capacity/calculatePrice",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "sku",
        "wire": "sku",
      },
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-25",
      "2020-10-01-preview",
      "2019-04-01",
    ],
  },
  "exchangePost": {
    "verb": "POST",
    "path": "/providers/Microsoft.Capacity/exchange",
    "lro": true,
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
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-25",
      "2020-10-01-preview",
    ],
  },
  "listAll": {
    "verb": "GET",
    "path": "/providers/Microsoft.Capacity/reservations",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "refreshSummary",
        "wire": "refreshSummary",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "selectedState",
        "wire": "selectedState",
      },
      {
        "arg": "take",
        "wire": "take",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-25",
    ],
  },
  "getAppliedReservationList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/appliedReservations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-25",
      "2020-10-01-preview",
      "2019-04-01",
      "2018-06-01",
      "2017-11-01",
    ],
  },
  "getProperties": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/autoQuotaIncrease",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-07-19-preview",
    ],
  },
  "autoQuotaIncreaseCreate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/autoQuotaIncrease",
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
      "2019-07-19-preview",
    ],
  },
  "getCatalog": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/catalogs",
    "lro": false,
    "query": [
      {
        "arg": "reservedResourceType",
        "wire": "reservedResourceType",
      },
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "publisherId",
        "wire": "publisherId",
      },
      {
        "arg": "offerId",
        "wire": "offerId",
      },
      {
        "arg": "planId",
        "wire": "planId",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$take",
        "wire": "$take",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-25",
      "2020-10-01-preview",
      "2019-04-01",
      "2018-06-01",
      "2017-11-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "post": {
    "provider": "Microsoft.Capacity",
    "resourceType": "calculateExchange",
    "instancePath": "/providers/Microsoft.Capacity/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-25",
      "2020-10-01-preview",
    ],
    "fieldVersions": [],
  },
  "calculate": {
    "provider": "Microsoft.Capacity",
    "resourceType": "calculatePrice",
    "instancePath": "/providers/Microsoft.Capacity/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-25",
      "2020-10-01-preview",
      "2019-04-01",
    ],
    "fieldVersions": [],
  },
  "exchangePost": {
    "provider": "Microsoft.Capacity",
    "resourceType": "exchange",
    "instancePath": "/providers/Microsoft.Capacity/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-25",
      "2020-10-01-preview",
    ],
    "fieldVersions": [],
  },
  "listAll": {
    "provider": "Microsoft.Capacity",
    "resourceType": "reservations",
    "instancePath": "/providers/Microsoft.Capacity/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-25",
    ],
    "fieldVersions": [],
  },
  "getAppliedReservationList": {
    "provider": "Microsoft.Capacity",
    "resourceType": "appliedReservations",
    "instancePath": "/providers/Microsoft.Capacity/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-25",
      "2020-10-01-preview",
      "2019-04-01",
      "2018-06-01",
      "2017-11-01",
    ],
    "fieldVersions": [],
  },
  "getProperties": {
    "provider": "Microsoft.Capacity",
    "resourceType": "autoQuotaIncrease",
    "instancePath": "/providers/Microsoft.Capacity/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-07-19-preview",
    ],
    "fieldVersions": [],
  },
  "autoQuotaIncreaseCreate": {
    "provider": "Microsoft.Capacity",
    "resourceType": "autoQuotaIncrease",
    "instancePath": "/providers/Microsoft.Capacity/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-07-19-preview",
    ],
    "fieldVersions": [],
  },
  "getCatalog": {
    "provider": "Microsoft.Capacity",
    "resourceType": "catalogs",
    "instancePath": "/providers/Microsoft.Capacity/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-25",
      "2020-10-01-preview",
      "2019-04-01",
      "2018-06-01",
      "2017-11-01",
    ],
    "fieldVersions": [],
  },
};

const SkuNameInput = z.object({
  "name": z.string().nullish(),
});

const AppliedScopePropertiesInput = z.object({
  "tenantId": z.string().describe(
    "Tenant ID where the savings plan should apply benefit.",
  ).nullish(),
  "managementGroupId": z.string().describe(
    "Fully-qualified identifier of the management group where the benefit must be applied.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "Fully-qualified identifier of the subscription.",
  ).nullish(),
  "resourceGroupId": z.string().describe(
    "Fully-qualified identifier of the resource group.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
});

const PurchaseRequestPropertiesReservedResourcePropertiesInput = z.object({
  "instanceFlexibility": z.string().describe(
    "Turning this on will apply the reservation discount to other VMs in the same VM size group. Only specify for VirtualMachines reserved resource type. Known values: On, Off.",
  ).nullish(),
});

const PurchaseRequestPropertiesInput = z.object({
  "reservedResourceType": z.string().describe(
    "The type of the resource that is being reserved. In addition to below types we have also added the following: OpenAIPTU, MDC, Sentinel. Known values: VirtualMachines, SqlDatabases, SuseLinux, CosmosDb, RedHat, SqlDataWarehouse, VMwareCloudSimple, RedHatOsa, Databricks, AppService, ManagedDisk, BlockBlob, RedisCache, AzureDataExplorer, MySql, MariaDb, PostgreSql, DedicatedHost, SapHana, SqlAzureHybridBenefit, AVS, DataFactory, NetAppStorage, AzureFiles, SqlEdge, VirtualMachineSoftware.",
  ).nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing reservation or savings plan",
  ).nullish(),
  "term": z.string().describe(
    "Represent the term of reservation. Known values: P1Y, P3Y, P5Y.",
  ).nullish(),
  "billingPlan": z.string().describe(
    "Represent the billing plans. Known values: Upfront, Monthly.",
  ).nullish(),
  "quantity": z.number().int().describe(
    "Quantity of the skus that are part of the reservation.",
  ).nullish(),
  "displayName": z.string().describe("Friendly name of the reservation")
    .nullish(),
  "appliedScopeType": z.string().describe(
    "Type of the Applied Scope. Known values: Single, Shared, ManagementGroup.",
  ).nullish(),
  "appliedScopes": z.array(z.string()).describe(
    "List of the subscriptions that the benefit will be applied. Do not specify if AppliedScopeType is Shared. This property will be deprecated and replaced by appliedScopeProperties instead for Single AppliedScopeType.",
  ).nullish(),
  "appliedScopeProperties": AppliedScopePropertiesInput.describe(
    "Properties specific to applied scope type. Not required if not applicable. Required and need to provide tenantId and managementGroupId if AppliedScopeType is ManagementGroup",
  ).nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new reservation on the expiration date time.",
  ).nullish(),
  "reservedResourceProperties":
    PurchaseRequestPropertiesReservedResourcePropertiesInput.describe(
      "Properties specific to each reserved resource type. Not required if not applicable.",
    ).nullish(),
  "reviewDateTime": z.string().describe(
    "This is the date-time when the Azure hybrid benefit needs to be reviewed.",
  ).nullish(),
});

const PurchaseRequestInput = z.object({
  "sku": SkuNameInput.describe("The name of sku").nullish(),
  "location": z.string().describe(
    "The Azure region where the reserved resource lives.",
  ).nullish(),
  "properties": PurchaseRequestPropertiesInput.describe(
    "Properties of reservation purchase request",
  ).nullish(),
});

const CommitmentInput = z.object({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
  "grain": z.string().describe("Commitment grain. Known values: Hourly.")
    .nullish(),
});

const SavingsPlanPurchaseRequestPropertiesInput = z.object({
  "displayName": z.string().describe("Friendly name of the savings plan")
    .nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing reservation or savings plan",
  ).nullish(),
  "term": z.string().describe(
    "Represent savings plan term in ISO 8601 format. Known values: P1Y, P3Y.",
  ).nullish(),
  "billingPlan": z.string().describe(
    "Represents the billing plan in ISO 8601 format. Required only for monthly billing plans. Known values: P1M.",
  ).nullish(),
  "appliedScopeType": z.string().describe(
    "Type of the Applied Scope. Known values: Single, Shared, ManagementGroup.",
  ).nullish(),
  "appliedScopeProperties": AppliedScopePropertiesInput.describe(
    "Properties specific to applied scope type. Not required if not applicable. Required and need to provide tenantId and managementGroupId if AppliedScopeType is ManagementGroup",
  ).nullish(),
  "commitment": CommitmentInput.describe("Commitment towards the benefit.")
    .nullish(),
});

const SavingsPlanPurchaseRequestInput = z.object({
  "sku": SkuNameInput.describe("The name of sku").nullish(),
  "properties": SavingsPlanPurchaseRequestPropertiesInput.describe(
    "Properties of a savings plan purchase",
  ).nullish(),
});

const ReservationToReturnInput = z.object({
  "reservationId": z.string().describe(
    "Fully qualified identifier of the reservation being returned",
  ).nullish(),
  "quantity": z.number().int().describe(
    "Quantity to be returned. Must be greater than zero.",
  ).nullish(),
});

const CalculateExchangeRequestPropertiesInput = z.object({
  "reservationsToPurchase": z.array(PurchaseRequestInput).describe(
    "List of reservations that are being purchased in this exchange.",
  ).nullish(),
  "savingsPlansToPurchase": z.array(SavingsPlanPurchaseRequestInput).describe(
    "List of savings plans that are being purchased in this exchange.",
  ).nullish(),
  "reservationsToExchange": z.array(ReservationToReturnInput).describe(
    "List of reservations that are being returned in this exchange.",
  ).nullish(),
});

const ExchangeRequestPropertiesInput = z.object({
  "sessionId": z.string().describe(
    "SessionId that was returned by CalculateExchange API.",
  ).nullish(),
});

const AqiSettingsInput = z.object({
  "autoQuotaIncreaseState": z.string().describe(
    "If the subscription has enabled automatic quota increase. Known values: enabled, disabled.",
  ).nullish(),
});

const EmailActionInput = z.object({
  "emailAddress": z.string().describe("The email address for the action.")
    .nullish(),
});

const EmailActionsInput = z.object({
  "emailAddresses": z.array(EmailActionInput).describe(
    "The list of email actions.",
  ).nullish(),
});

const ActionsInput = z.object({
  "emailActions": EmailActionsInput.describe(
    "The email actions for auto quota increase.",
  ).nullish(),
});

const SupportRequestActionInput = z.object({
  "severity": z.string().describe(
    "The support request severity. Known values: Critical, Moderate, Minimal.",
  ).nullish(),
  "firstName": z.string().describe("The first name of the recipient.")
    .nullish(),
  "lastName": z.string().describe("The last name of the recipient.").nullish(),
  "country": z.string().describe("The country of the recipient.").nullish(),
  "phoneNumber": z.string().describe("The phone number of the recipient.")
    .nullish(),
  "primaryEmailAddress": z.string().describe(
    "The primary email addresses of the recipients.",
  ).nullish(),
  "supportLanguage": z.string().describe("The support language.").nullish(),
  "preferredContactMethod": z.string().describe(
    "The preferred communication channel. Known values: Email, Phone.",
  ).nullish(),
  "alternateEmailAddresses": z.array(z.string()).describe(
    "The alternate email address of the recipient.",
  ).nullish(),
});

const AutoQuotaIncreaseSettingsInput = z.object({
  "settings": AqiSettingsInput.describe(
    "Settings for automatic quota increase.",
  ).nullish(),
  "onFailure": ActionsInput.describe("The on failure Actions.").nullish(),
  "onSuccess": ActionsInput.describe("The on success Actions.").nullish(),
  "supportTicketAction": SupportRequestActionInput.describe(
    "The support ticket action.",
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

/** Swamp extension model for Microsoft.Capacity operations. Registered at `@swamp/azure/capacity/provider`. */
export const model = {
  type: "@swamp/azure/capacity/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "post": {
      description:
        "Calculates price for exchanging `Reservations` if there are no policy errors.",
      arguments: z.object({
        "properties": CalculateExchangeRequestPropertiesInput.describe(
          "Calculate exchange request properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["post"], OPS["post"], "post", args, false),
    },
    "calculate": {
      description: "Calculate price for placing a `ReservationOrder`.",
      arguments: z.object({
        "sku": SkuNameInput.describe("The name of sku").nullish(),
        "location": z.string().describe(
          "The Azure region where the reserved resource lives.",
        ).nullish(),
        "properties": PurchaseRequestPropertiesInput.describe(
          "Properties of reservation purchase request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["calculate"],
          OPS["calculate"],
          "calculate",
          args,
          false,
        ),
    },
    "exchangePost": {
      description:
        "Returns one or more `Reservations` in exchange for one or more `Reservation` purchases.",
      arguments: z.object({
        "properties": ExchangeRequestPropertiesInput.describe(
          "Exchange request properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["exchangePost"],
          OPS["exchangePost"],
          "exchangePost",
          args,
          false,
        ),
    },
    "listAll": {
      description:
        "List the reservations and the roll up counts of reservations group by provisioning states that the user has access to in the current tenant.",
      arguments: z.object({
        "$filter": z.string().describe(
          "May be used to filter by reservation properties. The filter supports 'eq', 'or', and 'and'. It does not currently support 'ne', 'gt', 'le', 'ge', or 'not'. Reservation properties include sku/name, properties/{appliedScopeType, archived, displayName, displayProvisioningState, effectiveDateTime, expiryDate, expiryDateTime, provisioningState, quantity, renew, reservedResourceType, term, userFriendlyAppliedScopeType, userFriendlyRenewState}",
        ).optional(),
        "$orderby": z.string().describe(
          "May be used to sort order by reservation properties.",
        ).optional(),
        "refreshSummary": z.string().describe(
          "To indicate whether to refresh the roll up counts of the reservations group by provisioning states",
        ).optional(),
        "$skiptoken": z.number().describe(
          "The number of reservations to skip from the list before returning results",
        ).optional(),
        "selectedState": z.string().describe("The selected provisioning state")
          .optional(),
        "take": z.number().describe("To number of reservations to return")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAll"],
          OPS["listAll"],
          "listAll",
          args,
          false,
        ),
    },
    "getAppliedReservationList": {
      description:
        "Get applicable `Reservation`s that are applied to this subscription or a resource group under this subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getAppliedReservationList"],
          OPS["getAppliedReservationList"],
          "getAppliedReservationList",
          args,
          false,
        ),
    },
    "getProperties": {
      description:
        "Gets the Auto Quota Increase enrollment details for the specified subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getProperties"],
          OPS["getProperties"],
          "getProperties",
          args,
          false,
        ),
    },
    "autoQuotaIncreaseCreate": {
      description:
        "Sets the Auto Quota Increase enrollment properties for the specified subscription.",
      arguments: z.object({
        "properties": AutoQuotaIncreaseSettingsInput.describe(
          "Actions for auto quota increase.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["autoQuotaIncreaseCreate"],
          OPS["autoQuotaIncreaseCreate"],
          "autoQuotaIncreaseCreate",
          args,
          false,
        ),
    },
    "getCatalog": {
      description:
        "Get the regions and skus that are available for RI purchase for the specified Azure subscription.",
      arguments: z.object({
        "reservedResourceType": z.string().describe(
          "The type of the resource for which the skus should be provided.",
        ).optional(),
        "location": z.string().describe(
          "Filters the skus based on the location specified in this parameter. This can be an azure region or global",
        ).optional(),
        "publisherId": z.string().describe(
          "Publisher id used to get the third party products",
        ).optional(),
        "offerId": z.string().describe(
          "Offer id used to get the third party products",
        ).optional(),
        "planId": z.string().describe(
          "Plan id used to get the third party products",
        ).optional(),
        "$filter": z.string().describe(
          "May be used to filter by Catalog properties. The filter supports 'eq', 'or', and 'and'.",
        ).optional(),
        "$skip": z.number().describe(
          "The number of reservations to skip from the list before returning results",
        ).optional(),
        "$take": z.number().describe("To number of reservations to return")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getCatalog"],
          OPS["getCatalog"],
          "getCatalog",
          args,
          false,
        ),
    },
  },
};
