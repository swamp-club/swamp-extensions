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

// Auto-generated extension model for @swamp/azure/billingbenefits/macc-contributor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BillingBenefits/maccs/contributors.
 *
 * MACC contributor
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/maccs/{maccName}/contributors/{contributorName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/maccs/{maccName}/contributors",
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
    "resourceType": "maccs/contributors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/maccs/{maccName}/contributors/{contributorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "maccName": "maccName",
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

const Commitment = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
  "grain": z.string().describe("The grain of the commitment.").nullish(),
});

const AutomaticShortfallSuppressReason = z.looseObject({
  "code": z.string().describe("Code for the suppression reason.").nullish(),
  "message": z.string().describe("Message for suppression reason.").nullish(),
});

const Shortfall = z.looseObject({
  "productCode": z.string().describe("Represents catalog UPN.").nullish(),
  "charge": Commitment.describe("Shortfall amount with grain.").nullish(),
  "startAt": z.string().describe("Start DateTime.").nullish(),
  "endAt": z.string().describe("End DateTime in UTC.").nullish(),
  "resourceId": z.string().describe(
    "Fully-qualified resource identifier of the credits associated with the shortfall.",
  ).nullish(),
  "balanceVersion": z.number().describe(
    "Points to BalanceVersion document that indicates the remaining commitment balance when the credit was created.",
  ).nullish(),
  "systemId": z.string().describe(
    "This is an identifier of the shortfall which will not change for its lifetime.",
  ).nullish(),
});

const Price = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
});

const MaccMilestone = z.looseObject({
  "milestoneId": z.string().describe(
    "Globally unique identifier for the milestone. Format: {guid}",
  ).nullish(),
  "commitment": Price.describe("Commitment associated with this milestone.")
    .nullish(),
  "endAt": z.string().describe(
    "End date time for the milestone. Timestamp must be in the ISO date format YYYY-MM-DDT23:59:59Z.",
  ).nullish(),
  "automaticShortfall": z.string().describe(
    "Setting this to 'Enable' enables automatic shortfall invoicing when milestone commitment is not met.",
  ).nullish(),
  "automaticShortfallSuppressReason": AutomaticShortfallSuppressReason.describe(
    "Optional field to record suppression reason for automatic shortfall.",
  ).nullish(),
  "status": z.string().describe(
    "Represents the current status of the Milestone.",
  ).nullish(),
  "shortfall": Shortfall.describe(
    "Details of the shortfall associated with this milestone.",
  ).nullish(),
});

const ProductDetailsBase = z.looseObject({
  "skuTitle": z.string().describe("SKU title of the product").nullish(),
  "productFamily": z.string().describe(
    'The product family, for example "Azure" or "M365".',
  ).nullish(),
  "productType": z.string().describe("The type of the product.").nullish(),
});

const MaccModelProperties = z.looseObject({
  "provisioningState": z.union([z.string(), z.literal("Pending")]).describe(
    "Provisioning state of MACC as assigned by RPaaS. This indicates the last operation's status. For all practical purposes, this can be ignored. For current status of MACC resource, refer to MaccStatus.",
  ).nullish(),
  "status": z.string().describe("Represents the current status of the MACC.")
    .nullish(),
  "entityType": z.string().describe(
    "Represents type of the object being operated on. Possible values are primary or contributor.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "productCode": z.string().describe("Represents catalog UPN.").nullish(),
  "billingAccountResourceId": z.string().describe(
    "Fully-qualified identifier of the billing account where the MACC is applied. Present only for Enterprise Agreement customers. Format must be Azure Resource ID: /providers/Microsoft.Billing/billingAccounts/{acctId:orgId}",
  ).nullish(),
  "commitment": Commitment.describe("Commitment towards the benefit.")
    .nullish(),
  "startAt": z.string().describe(
    "Must be start of month. Timestamp must be in the ISO date format YYYY-MM-DDT00:00:00Z.",
  ).nullish(),
  "endAt": z.string().describe(
    "Must be end of month. Timestamp must be in the ISO date format YYYY-MM-DDT23:59:59Z.",
  ).nullish(),
  "systemId": z.string().describe(
    "This is the globally unique identifier of the MACC which will not change for the lifetime of the MACC.",
  ).nullish(),
  "automaticShortfall": z.string().describe(
    "Setting this to 'Enable' enables automatic shortfall charging when commitment is not met.",
  ).nullish(),
  "automaticShortfallSuppressReason": AutomaticShortfallSuppressReason.describe(
    "Optional field to record suppression reason for automatic shortfall.",
  ).nullish(),
  "shortfall": Shortfall.describe("MACC shortfall").nullish(),
  "milestones": z.array(MaccMilestone).describe(
    "List of milestones associated with this MACC.",
  ).nullish(),
  "resourceId": z.string().describe(
    "This is the resource identifier of either the primary MACC or the contributor. Format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/maccs/{maccName}.",
  ).nullish(),
  "allowContributors": z.boolean().describe(
    "Setting this to true means multi-entity.",
  ).nullish(),
  "primaryResourceId": z.string().describe(
    "Fully-qualified resource identifier of the primary MACC. Format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BillingBenefits/maccs/{maccName}.",
  ).nullish(),
  "primaryBillingAccountResourceId": z.string().describe(
    "Fully-qualified billing account resource identifier of the primary MACC. Format must be Azure Resource ID: /providers/Microsoft.Billing/billingAccounts/{acctId:orgId}.",
  ).nullish(),
  "productDetails": ProductDetailsBase.describe(
    "Product details including SKU title, product family, and product type.",
  ).nullish(),
  "appliedScopeType": z.string().describe(
    "Type of the applied scope for the MACC.",
  ).nullish(),
  "invitationId": z.string().describe("Invitation identifier").nullish(),
  "consumed": Price.describe("Amount of benefit that has been consumed")
    .nullish(),
});

const Contributor = z.looseObject({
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
  "properties": MaccModelProperties.describe("MACC contributor properties")
    .nullish(),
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
  "maccName": z.string().describe("Path parameter maccName.").optional(),
  "name": z.string().describe(
    "Name of the macc-contributor (path parameter contributorName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.BillingBenefits/maccs/contributors. Registered at `@swamp/azure/billingbenefits/macc-contributor`. */
export const model = {
  type: "@swamp/azure/billingbenefits/macc-contributor",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, maccName, name",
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
        "Microsoft.BillingBenefits/maccs/contributors as last read from Azure",
      schema: Contributor,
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
      description: "A macc-contributor found by list, named from its ARM ID",
      schema: Contributor,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a contributor for primary service admin",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the macc-contributor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List macc-contributor resources; each is stored as an item named from its ARM ID. Operations: listFromPrimary.",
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
