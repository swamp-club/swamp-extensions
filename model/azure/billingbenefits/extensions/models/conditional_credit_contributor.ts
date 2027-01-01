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

// Auto-generated extension model for @swamp/azure/billingbenefits/conditional-credit-contributor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BillingBenefits/conditionalCredits/contributors.
 *
 * Conditional credit contributor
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/conditionalCredits/{conditionalCreditName}/contributors/{contributorName}",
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
  },
  "list:listFromPrimary": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/conditionalCredits/{conditionalCreditName}/contributors",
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
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "conditionalCredits/contributors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/conditionalCredits/{conditionalCreditName}/contributors/{contributorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "conditionalCreditName": "conditionalCreditName",
      "contributorName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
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

const ProductDetailsBase = z.looseObject({
  "skuTitle": z.string().describe("SKU title of the product").nullish(),
  "productFamily": z.string().describe(
    'The product family, for example "Azure" or "M365".',
  ).nullish(),
  "productType": z.string().describe("The type of the product.").nullish(),
});

const Price = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
});

const Commitment = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
  "grain": z.string().describe("The grain of the commitment.").nullish(),
});

const Award = z.looseObject({
  "credit": Commitment.describe("Credit amount to be awarded").nullish(),
  "startAt": z.string().describe("Start date when the credit becomes effective")
    .nullish(),
  "endAt": z.string().describe("End date when the credit expires").nullish(),
  "resourceId": z.string().describe("Resource ID for the awarded credit.")
    .nullish(),
  "systemId": z.string().describe(
    "This is the globally unique identifier of the credit which will not change for its lifetime.",
  ).nullish(),
  "balanceVersion": z.number().describe(
    "Points to BalanceVersion document that indicates the remaining commitment balance when the credit was created.",
  ).nullish(),
  "duration": z.string().describe(
    "Duration for which the benefit is active. Will be in format P{int}M or P{int}Y. Any values representing up to 12 years are valid. Upper limit examples: P144M, P12Y.",
  ).nullish(),
});

const ContributorConditionalCreditMilestone = z.looseObject({
  "milestoneId": z.string().describe("Unique identifier for the milestone")
    .nullish(),
  "name": z.string().describe("Display name for the milestone").nullish(),
  "status": z.string().describe("Current status of the milestone").nullish(),
  "endAt": z.string().describe("End date for this milestone").nullish(),
  "spendTarget": Price.describe("Spend target for this milestone").nullish(),
  "award": Award.describe(
    "Award details for this milestone (only present for primary conditional credits)",
  ).nullish(),
});

const ContributorConditionalCreditProperties = z.looseObject({
  "entityType": z.literal("Contributor").describe(
    "Type of conditional credit entity",
  ).nullish(),
  "displayName": z.string().describe("Display name for the conditional credit")
    .nullish(),
  "billingAccountResourceId": z.string().describe(
    "The billing account resource ID",
  ).nullish(),
  "provisioningState": z.union([z.string(), z.literal("Pending")]).describe(
    "The provisioning state of the resource",
  ).nullish(),
  "status": z.string().describe("The status of the conditional credit")
    .nullish(),
  "startAt": z.string().describe(
    "Start date for the contributor conditional credit",
  ).nullish(),
  "endAt": z.string().describe(
    "End date of the conditional credit (derived from last milestone)",
  ).nullish(),
  "productCode": z.string().describe(
    "Product code for the contributor conditional credit",
  ).nullish(),
  "benefitResourceId": z.string().describe(
    "Fully-qualified identifier of the benefit under applicable benefit list.",
  ).nullish(),
  "resourceId": z.string().describe(
    "Fully-qualified resource identifier of the resource. Format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/{benefitType}/{benefitName}.",
  ).nullish(),
  "productDetails": ProductDetailsBase.describe(
    "Product details including SKU title, product family, and product type.",
  ).nullish(),
  "appliedScopeType": z.string().describe(
    "Type of the applied scope for the conditional credit.",
  ).nullish(),
  "invitationId": z.string().describe("Invitation identifier").nullish(),
  "consumed": Price.describe("Amount of benefit that has been consumed")
    .nullish(),
  "primaryResourceId": z.string().describe(
    "Resource ID of the primary conditional credit (required for contributors)",
  ).nullish(),
  "systemId": z.string().describe(
    "System identifier shared between primary and contributor conditional credits representing the same conditional credit program",
  ).nullish(),
  "milestones": z.array(ContributorConditionalCreditMilestone).describe(
    "List of milestones copied from primary conditional credit (excludes award details)",
  ).nullish(),
  "primaryBillingAccountResourceId": z.string().describe(
    "Fully-qualified billing account resource identifier of the primary CACO. Format must be Azure Resource ID: /providers/Microsoft.Billing/billingAccounts/{acctId:orgId}.",
  ).nullish(),
});

const ConditionalCreditContributor = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Unique name of contributor in the format {contributorCloudSubId}_{resourceGroupName}_{nameInContributorTenant}.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ContributorConditionalCreditProperties.describe(
    "Conditional credit contributor properties",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "conditionalCreditName": z.string().describe(
    "Path parameter conditionalCreditName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the conditional-credit-contributor (path parameter contributorName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.BillingBenefits/conditionalCredits/contributors. Registered at `@swamp/azure/billingbenefits/conditional-credit-contributor`. */
export const model = {
  type: "@swamp/azure/billingbenefits/conditional-credit-contributor",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, conditionalCreditName, name",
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
        "Microsoft.BillingBenefits/conditionalCredits/contributors as last read from Azure",
      schema: ConditionalCreditContributor,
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
        "A conditional-credit-contributor found by list, named from its ARM ID",
      schema: ConditionalCreditContributor,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get a conditional credit contributor for primary service admin",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the conditional-credit-contributor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List conditional-credit-contributor resources; each is stored as an item named from its ARM ID. Operations: listFromPrimary.",
      arguments: z.object({
        listOperation: z.enum(["listFromPrimary"]).default("listFromPrimary")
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
