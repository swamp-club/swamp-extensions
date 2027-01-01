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

// Auto-generated extension model for @swamp/azure/billingbenefits/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BillingBenefits operations with no resource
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
  "scopeList": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.BillingBenefits/applicableConditionalCredits",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "listApplicable": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.BillingBenefits/applicableCredits",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "discountsScopeList": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.BillingBenefits/applicableDiscounts",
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
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "listFromApplicableConditionalCredit": {
    "verb": "GET",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableConditionalCredits/{systemId}/providers/microsoft.BillingBenefits/applicableContributors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "systemId": "systemId",
    },
  },
  "applicableMaccsList": {
    "verb": "GET",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableMaccs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
    },
  },
  "listFromApplicableMacc": {
    "verb": "GET",
    "path":
      "/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableMaccs/{systemId}/providers/microsoft.BillingBenefits/applicableContributors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
    "pathArgs": {
      "billingAccountId": "billingAccountId",
      "systemId": "systemId",
    },
  },
  "sellerResourceList": {
    "verb": "POST",
    "path": "/providers/Microsoft.BillingBenefits/listSellerResources",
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
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
  },
  "listAll": {
    "verb": "GET",
    "path": "/providers/Microsoft.BillingBenefits/savingsPlans",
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
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
      "2022-11-01",
    ],
  },
  "validate": {
    "verb": "POST",
    "path": "/providers/Microsoft.BillingBenefits/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "benefits",
        "wire": "benefits",
      },
    ],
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

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "scopeList": {
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "applicableConditionalCredits",
    "instancePath": "/providers/Microsoft.BillingBenefits/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "listApplicable": {
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "applicableCredits",
    "instancePath": "/providers/Microsoft.BillingBenefits/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "discountsScopeList": {
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "applicableDiscounts",
    "instancePath": "/providers/Microsoft.BillingBenefits/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "listFromApplicableConditionalCredit": {
    "provider": "microsoft.BillingBenefits",
    "resourceType": "applicableContributors",
    "instancePath": "/providers/microsoft.BillingBenefits/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "applicableMaccsList": {
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "applicableMaccs",
    "instancePath": "/providers/Microsoft.BillingBenefits/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "listFromApplicableMacc": {
    "provider": "microsoft.BillingBenefits",
    "resourceType": "applicableContributors",
    "instancePath": "/providers/microsoft.BillingBenefits/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "sellerResourceList": {
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "listSellerResources",
    "instancePath": "/providers/Microsoft.BillingBenefits/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "listAll": {
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "savingsPlans",
    "instancePath": "/providers/Microsoft.BillingBenefits/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
      "2022-11-01",
    ],
    "fieldVersions": [],
  },
  "validate": {
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "validate",
    "instancePath": "/providers/Microsoft.BillingBenefits/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
      "2022-11-01",
    ],
    "fieldVersions": [],
  },
};

const SellerResourceListRequestPropertiesInput = z.object({
  "billingAccountResourceId": z.string().describe(
    "Fully-qualified billing account resource identifier where the benefit is applied. Present only for Enterprise Agreement customers.",
  ),
  "$filter": z.string().describe(
    "This is an OData expresssion to filter the list of MACCs based on the properties of MACC passed in the filter.",
  ).nullish(),
  "contributors": z.boolean().describe(
    "Setting it to true will return the list of contributors associated with the MACC.",
  ).nullish(),
  "milestones": z.boolean().describe(
    "Setting it to true will return the list of milestones associated with the MACC.",
  ).nullish(),
  "primaryResourceId": z.string().describe(
    "Fully-qualified resource identifier of the primary MACC. Format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/maccs/{maccName}.",
  ).nullish(),
});

const BenefitValidateModelInput = z.looseObject({
  "benefitType": z.union([
    z.string(),
    z.literal("SavingsPlan"),
    z.literal("MACC"),
  ]).describe(
    "Type of benefit to validate. This is used to determine the model type for validation.",
  ),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
});

/** Swamp extension model for Microsoft.BillingBenefits operations. Registered at `@swamp/azure/billingbenefits/provider`. */
export const model = {
  type: "@swamp/azure/billingbenefits/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: listFromApplicableConditionalCredit, applicableMaccsList, listFromApplicableMacc",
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
    "scopeList": {
      description:
        "List conditional credits that are applicable for a given scope. Currently supported scopes: billing accounts",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["scopeList"],
          OPS["scopeList"],
          "scopeList",
          args,
          false,
        ),
    },
    "listApplicable": {
      description:
        "List applicable credits for the provided scope. Currently supported scopes: BillingAccountResourceId",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listApplicable"],
          OPS["listApplicable"],
          "listApplicable",
          args,
          false,
        ),
    },
    "discountsScopeList": {
      description:
        "List discounts that are applicable for a given scope. Currently supported scopes: billing accounts",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["discountsScopeList"],
          OPS["discountsScopeList"],
          "discountsScopeList",
          args,
          false,
        ),
    },
    "listFromApplicableConditionalCredit": {
      description:
        "List contributors under applicable conditional credits for a given billing account.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "systemId": z.string().describe("Path parameter systemId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listFromApplicableConditionalCredit"],
          OPS["listFromApplicableConditionalCredit"],
          "listFromApplicableConditionalCredit",
          args,
          false,
        ),
    },
    "applicableMaccsList": {
      description:
        "List maccs that are applicable for a given billing account.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["applicableMaccsList"],
          OPS["applicableMaccsList"],
          "applicableMaccsList",
          args,
          false,
        ),
    },
    "listFromApplicableMacc": {
      description:
        "List contributors under applicable MACCs for a given billing account.",
      arguments: z.object({
        "billingAccountId": z.string().describe(
          "Path parameter billingAccountId.",
        ),
        "systemId": z.string().describe("Path parameter systemId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listFromApplicableMacc"],
          OPS["listFromApplicableMacc"],
          "listFromApplicableMacc",
          args,
          false,
        ),
    },
    "sellerResourceList": {
      description: "List maccs by billing account",
      arguments: z.object({
        "properties": SellerResourceListRequestPropertiesInput.describe(
          "Request properties to list maccs under a billing account",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["sellerResourceList"],
          OPS["sellerResourceList"],
          "sellerResourceList",
          args,
          false,
        ),
    },
    "listAll": {
      description: "List savings plans.",
      arguments: z.object({
        "$filter": z.string().describe(
          "May be used to filter by reservation properties. The filter supports 'eq', 'or', and 'and'. It does not currently support 'ne', 'gt', 'le', 'ge', or 'not'. Reservation properties include sku/name, properties/{appliedScopeType, archived, displayName, displayProvisioningState, effectiveDateTime, expiryDate, provisioningState, quantity, renew, reservedResourceType, term, userFriendlyAppliedScopeType, userFriendlyRenewState}",
        ).optional(),
        "$orderby": z.string().describe(
          "May be used to sort order by reservation properties.",
        ).optional(),
        "refreshSummary": z.string().describe(
          "To indicate whether to refresh the roll up counts of the savings plans group by provisioning states",
        ).optional(),
        "$skiptoken": z.number().describe(
          "The number of savings plans to skip from the list before returning results",
        ).optional(),
        "selectedState": z.string().describe("The selected provisioning state")
          .optional(),
        "take": z.number().describe("To number of savings plans to return")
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
    "validate": {
      description: "Validate savings plan purchase.",
      arguments: z.object({
        "benefits": z.array(BenefitValidateModelInput).describe(
          "Defines benefits for validation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validate"],
          OPS["validate"],
          "validate",
          args,
          false,
        ),
    },
  },
};
