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

// Auto-generated extension model for @swamp/azure/billingbenefits/savings-plan-order-savings-plan
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BillingBenefits/savingsPlanOrders/savingsPlans.
 *
 * Savings plan
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans/{savingsPlanId}",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans/{savingsPlanId}",
    "lro": true,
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
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans",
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
  "validateUpdate": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans/{savingsPlanId}/validate",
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

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "savingsPlanOrders/savingsPlans",
    "instancePath":
      "/providers/Microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans/{savingsPlanId}",
    "pathParams": {
      "savingsPlanOrderId": "savingsPlanOrderId",
      "savingsPlanId": "name",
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

const AppliedScopePropertiesInput = z.object({
  "tenantId": z.string().describe("Tenant ID where the benefit is applied.")
    .nullish(),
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
  "benefitFilter": z.string().describe(
    'A filter string passed to downstream services to categorize and apply usage benefits to specific resource models. Expected format: "key/value" (e.g., "contractId/2025 H2CPU"). The value is not validated by BillingBenefits and is forwarded as-is.',
  ).nullish(),
});

const ResourceSkuInput = z.object({
  "name": z.string().nullish(),
});

const CommitmentInput = z.object({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
  "grain": z.string().describe(
    "The grain of the commitment. Known values: Hourly, FullTerm, Unknown.",
  ).nullish(),
});

const PurchaseRequestPropertiesInput = z.object({
  "displayName": z.string().describe("Friendly name of the savings plan")
    .nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing the benefit",
  ).nullish(),
  "term": z.string().describe(
    "Represent benefit term in ISO 8601 format. Known values: P1M, P1Y, P3Y, P5Y.",
  ).nullish(),
  "billingPlan": z.string().describe(
    "Represents the billing plan in ISO 8601 format. Required only for monthly billing plans. Known values: P1M.",
  ).nullish(),
  "appliedScopeType": z.string().describe(
    "Type of the Applied Scope. Known values: Single, Shared, ManagementGroup.",
  ).nullish(),
  "commitment": CommitmentInput.describe("Commitment towards the benefit.")
    .nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new benefit on the expiration date time.",
  ).nullish(),
  "renewAction": z.string().describe(
    "Represents the renewal action for a reservation to be a new purchase or existing renewal. Known values: CreateNew, RenewExisting.",
  ).nullish(),
  "appliedScopeProperties": AppliedScopePropertiesInput.describe(
    "Properties specific to applied scope type. Not required if not applicable.",
  ).nullish(),
});

const PurchaseRequestInput = z.object({
  "sku": ResourceSkuInput.describe("The SKU to be applied for this resource")
    .nullish(),
  "properties": PurchaseRequestPropertiesInput.nullish(),
});

const RenewPropertiesInput = z.object({
  "purchaseProperties": PurchaseRequestInput.nullish(),
});

const SavingsPlanUpdateRequestPropertiesInput = z.object({
  "displayName": z.string().describe("Display name").nullish(),
  "appliedScopeType": z.string().describe(
    "Type of the Applied Scope. Known values: Single, Shared, ManagementGroup.",
  ).nullish(),
  "appliedScopeProperties": AppliedScopePropertiesInput.describe(
    "Properties specific to applied scope type. Not required if not applicable.",
  ).nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new benefit on the expiration date time.",
  ).nullish(),
  "renewProperties": RenewPropertiesInput.nullish(),
});

const AppliedScopePropertiesUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "managementGroupId": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "resourceGroupId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "benefitFilter": z.string().nullish(),
});

const ResourceSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const CommitmentUpdate: z.ZodType = z.object({
  "currencyCode": z.string().nullish(),
  "amount": z.number().nullish(),
  "grain": z.string().nullish(),
});

const PurchaseRequestPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "billingScopeId": z.string().nullish(),
  "term": z.string().nullish(),
  "billingPlan": z.string().nullish(),
  "appliedScopeType": z.string().nullish(),
  "commitment": CommitmentUpdate.nullish(),
  "renew": z.boolean().nullish(),
  "renewAction": z.string().nullish(),
  "appliedScopeProperties": AppliedScopePropertiesUpdate.nullish(),
});

const PurchaseRequestUpdate: z.ZodType = z.object({
  "sku": ResourceSkuUpdate.nullish(),
  "properties": PurchaseRequestPropertiesUpdate.nullish(),
});

const RenewPropertiesUpdate: z.ZodType = z.object({
  "purchaseProperties": PurchaseRequestUpdate.nullish(),
});

const SavingsPlanUpdateRequestPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "appliedScopeType": z.string().nullish(),
  "appliedScopeProperties": AppliedScopePropertiesUpdate.nullish(),
  "renew": z.boolean().nullish(),
  "renewProperties": RenewPropertiesUpdate.nullish(),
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

const AppliedScopeProperties = z.looseObject({
  "tenantId": z.string().describe("Tenant ID where the benefit is applied.")
    .nullish(),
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
  "benefitFilter": z.string().describe(
    'A filter string passed to downstream services to categorize and apply usage benefits to specific resource models. Expected format: "key/value" (e.g., "contractId/2025 H2CPU"). The value is not validated by BillingBenefits and is forwarded as-is.',
  ).nullish(),
});

const Commitment = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
  "grain": z.string().describe("The grain of the commitment.").nullish(),
});

const ExtendedStatusInfo = z.looseObject({
  "statusCode": z.string().describe(
    "Status code providing additional information.",
  ).nullish(),
  "message": z.string().describe(
    "The message giving detailed information about the status code.",
  ).nullish(),
});

const UtilizationAggregates = z.looseObject({
  "grain": z.number().describe("The grain of the aggregate").nullish(),
  "grainUnit": z.string().describe("The grain unit of the aggregate").nullish(),
  "value": z.number().describe("The aggregate value").nullish(),
  "valueUnit": z.string().describe("The aggregate value unit").nullish(),
});

const Utilization = z.looseObject({
  "trend": z.string().describe("The number of days trend for a savings plan")
    .nullish(),
  "aggregates": z.array(UtilizationAggregates).describe(
    "The array of aggregates of a savings plan's utilization",
  ).nullish(),
});

const ResourceSku = z.looseObject({
  "name": z.string().nullish(),
});

const PurchaseRequestProperties = z.looseObject({
  "displayName": z.string().describe("Friendly name of the savings plan")
    .nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing the benefit",
  ).nullish(),
  "term": z.string().describe("Represent benefit term in ISO 8601 format.")
    .nullish(),
  "billingPlan": z.string().describe(
    "Represents the billing plan in ISO 8601 format. Required only for monthly billing plans.",
  ).nullish(),
  "appliedScopeType": z.string().describe("Type of the Applied Scope.")
    .nullish(),
  "commitment": Commitment.describe("Commitment towards the benefit.")
    .nullish(),
  "effectiveDateTime": z.string().describe(
    "DateTime of the savings plan starts providing benefit from.",
  ).nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new benefit on the expiration date time.",
  ).nullish(),
  "renewAction": z.string().describe(
    "Represents the renewal action for a reservation to be a new purchase or existing renewal.",
  ).nullish(),
  "appliedScopeProperties": AppliedScopeProperties.describe(
    "Properties specific to applied scope type. Not required if not applicable.",
  ).nullish(),
});

const PurchaseRequest = z.looseObject({
  "sku": ResourceSku.describe("The SKU to be applied for this resource")
    .nullish(),
  "properties": PurchaseRequestProperties.nullish(),
});

const RenewProperties = z.looseObject({
  "purchaseProperties": PurchaseRequest.nullish(),
});

const SavingsPlanModelProperties = z.looseObject({
  "displayName": z.string().describe("Display name").nullish(),
  "provisioningState": z.string().describe("Provisioning state").nullish(),
  "displayProvisioningState": z.string().describe(
    "The provisioning state of the savings plan for display, e.g. Succeeded",
  ).nullish(),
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
  "appliedScopeType": z.string().describe("Type of the Applied Scope.")
    .nullish(),
  "userFriendlyAppliedScopeType": z.string().describe(
    "The applied scope type of the savings plan for display, e.g. Shared",
  ).nullish(),
  "appliedScopeProperties": AppliedScopeProperties.describe(
    "Properties specific to applied scope type. Not required if not applicable.",
  ).nullish(),
  "commitment": Commitment.describe("Commitment towards the benefit.")
    .nullish(),
  "effectiveDateTime": z.string().describe(
    "DateTime of the savings plan starts providing benefit from.",
  ).nullish(),
  "expiryDateTime": z.string().describe("Expiry date time").nullish(),
  "purchaseDateTime": z.string().describe(
    "Date time when the savings plan was purchased",
  ).nullish(),
  "benefitStartTime": z.string().describe(
    "This is the DateTime when the savings plan benefit started.",
  ).nullish(),
  "extendedStatusInfo": ExtendedStatusInfo.nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new benefit on the expiration date time.",
  ).nullish(),
  "utilization": Utilization.describe("Savings plan utilization").nullish(),
  "renewSource": z.string().describe(
    "SavingsPlan Id of the SavingsPlan from which this SavingsPlan is renewed.",
  ).nullish(),
  "renewDestination": z.string().describe(
    "SavingsPlan Id of the SavingsPlan which is purchased because of renew.",
  ).nullish(),
  "renewProperties": RenewProperties.nullish(),
});

const SavingsPlanModel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("ID of the savings plan").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SavingsPlanModelProperties.describe("Savings plan properties")
    .nullish(),
  "sku": ResourceSku.describe("Savings plan SKU").nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SavingsPlanUpdateRequestPropertiesUpdate.nullish(),
});

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "savingsPlanOrderId": z.string().describe(
    "Path parameter savingsPlanOrderId.",
  ).optional(),
  "name": z.string().describe(
    "Name of the savings-plan-order-savings-plan (path parameter savingsPlanId).",
  ).optional(),
  "properties": SavingsPlanUpdateRequestPropertiesInput.describe(
    "Savings plan patch request",
  ).nullish(),
});

/** Swamp extension model for Microsoft.BillingBenefits/savingsPlanOrders/savingsPlans. Registered at `@swamp/azure/billingbenefits/savings-plan-order-savings-plan`. */
export const model = {
  type: "@swamp/azure/billingbenefits/savings-plan-order-savings-plan",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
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
        "Microsoft.BillingBenefits/savingsPlanOrders/savingsPlans as last read from Azure",
      schema: SavingsPlanModel,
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
        "A savings-plan-order-savings-plan found by list, named from its ARM ID",
      schema: SavingsPlanModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get savings plan.",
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
        "Refresh stored state from Azure; records notFound when the savings-plan-order-savings-plan is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the detail information of some properties.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update savings plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List savings-plan-order-savings-plan resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "validateUpdate": {
      description: "Validate savings plan patch.",
      arguments: z.object({
        "benefits": z.array(SavingsPlanUpdateRequestPropertiesInput).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateUpdate"],
          "validateUpdate",
          args,
          true,
        ),
    },
  },
};
