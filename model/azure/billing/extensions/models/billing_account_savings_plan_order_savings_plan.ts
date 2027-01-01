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

// Auto-generated extension model for @swamp/azure/billing/billing-account-savings-plan-order-savings-plan
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/savingsPlanOrders/savingsPlans.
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
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans/{savingsPlanId}",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans/{savingsPlanId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "list:listBySavingsPlanOrder": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "validateUpdateByBillingAccount": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans/{savingsPlanId}/validate",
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
      "2024-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/savingsPlanOrders/savingsPlans",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans/{savingsPlanId}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "savingsPlanOrderId": "savingsPlanOrderId",
      "savingsPlanId": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AppliedScopePropertiesInput = z.object({
  "tenantId": z.string().describe(
    "Tenant ID where the savings plan where the benefit is applied.",
  ).nullish(),
  "managementGroupId": z.string().describe(
    "Fully-qualified identifier of the management group where the benefit is applied.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "Fully-qualified identifier of the subscription where the benefit is applied.",
  ).nullish(),
  "resourceGroupId": z.string().describe(
    "Fully-qualified identifier of the resource group where the benefit is applied.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe("Name of the SKU to be applied").nullish(),
});

const CommitmentInput = z.object({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
  "grain": z.string().describe("Commitment grain. Known values: Hourly.")
    .nullish(),
});

const PurchaseRequestPropertiesInput = z.object({
  "displayName": z.string().describe("Friendly name of the savings plan")
    .nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing SavingsPlan",
  ).nullish(),
  "term": z.string().describe(
    "Represents the Savings plan term in ISO 8601 format. Known values: P1Y, P3Y, P5Y.",
  ).nullish(),
  "billingPlan": z.string().describe(
    "Represents the billing plan in ISO 8601 format. Required only for monthly purchases. Known values: P1M.",
  ).nullish(),
  "appliedScopeType": z.string().describe(
    "Type of the Applied Scope. Known values: Single, Shared, ManagementGroup.",
  ).nullish(),
  "commitment": CommitmentInput.describe("Commitment towards the benefit.")
    .nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new benefit on the expiration date time.",
  ).nullish(),
  "appliedScopeProperties": AppliedScopePropertiesInput.describe(
    "Properties specific to applied scope type. Not required if not applicable.",
  ).nullish(),
});

const PurchaseRequestInput = z.object({
  "sku": SkuInput.describe("The SKU to be applied for this resource").nullish(),
  "properties": PurchaseRequestPropertiesInput.describe(
    "Purchase request properties.",
  ).nullish(),
});

const RenewPropertiesInput = z.object({
  "purchaseProperties": PurchaseRequestInput.describe("Purchase request.")
    .nullish(),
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
  "renewProperties": RenewPropertiesInput.describe(
    "Properties specific to renew.",
  ).nullish(),
});

const AppliedScopePropertiesUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "managementGroupId": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "resourceGroupId": z.string().nullish(),
  "displayName": z.string().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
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
  "appliedScopeProperties": AppliedScopePropertiesUpdate.nullish(),
});

const PurchaseRequestUpdate: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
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

const Sku = z.looseObject({
  "name": z.string().describe("Name of the SKU to be applied").nullish(),
});

const Commitment = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
  "grain": z.string().describe("Commitment grain.").nullish(),
});

const AppliedScopeProperties = z.looseObject({
  "tenantId": z.string().describe(
    "Tenant ID where the savings plan where the benefit is applied.",
  ).nullish(),
  "managementGroupId": z.string().describe(
    "Fully-qualified identifier of the management group where the benefit is applied.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "Fully-qualified identifier of the subscription where the benefit is applied.",
  ).nullish(),
  "resourceGroupId": z.string().describe(
    "Fully-qualified identifier of the resource group where the benefit is applied.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
});

const PurchaseRequestProperties = z.looseObject({
  "displayName": z.string().describe("Friendly name of the savings plan")
    .nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing SavingsPlan",
  ).nullish(),
  "term": z.string().describe(
    "Represents the Savings plan term in ISO 8601 format.",
  ).nullish(),
  "billingPlan": z.string().describe(
    "Represents the billing plan in ISO 8601 format. Required only for monthly purchases.",
  ).nullish(),
  "appliedScopeType": z.string().describe("Type of the Applied Scope.")
    .nullish(),
  "commitment": Commitment.describe("Commitment towards the benefit.")
    .nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new benefit on the expiration date time.",
  ).nullish(),
  "appliedScopeProperties": AppliedScopeProperties.describe(
    "Properties specific to applied scope type. Not required if not applicable.",
  ).nullish(),
});

const PurchaseRequest = z.looseObject({
  "sku": Sku.describe("The SKU to be applied for this resource").nullish(),
  "properties": PurchaseRequestProperties.describe(
    "Purchase request properties.",
  ).nullish(),
});

const RenewProperties = z.looseObject({
  "purchaseProperties": PurchaseRequest.describe("Purchase request.").nullish(),
});

const UtilizationAggregates = z.looseObject({
  "grain": z.number().describe("The grain of the aggregate").nullish(),
  "grainUnit": z.string().describe("The grain unit of the aggregate").nullish(),
  "value": z.number().describe("The aggregate value").nullish(),
  "valueUnit": z.string().describe("The aggregate value unit").nullish(),
});

const Utilization = z.looseObject({
  "trend": z.string().describe("The trend for a savings plan's utilization")
    .nullish(),
  "aggregates": z.array(UtilizationAggregates).describe(
    "The array of aggregates of a savings plan's utilization",
  ).nullish(),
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

const SavingsPlanModelProperties = z.looseObject({
  "displayName": z.string().describe("Display name").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource during a long-running operation.",
  ).nullish(),
  "displayProvisioningState": z.string().describe(
    "The provisioning state of the savings plan for display, e.g. Succeeded",
  ).nullish(),
  "userFriendlyAppliedScopeType": z.string().describe(
    "The applied scope type of the savings plan for display, e.g. Shared",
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
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new benefit on the expiration date time.",
  ).nullish(),
  "renewSource": z.string().describe(
    "SavingsPlan Id of the SavingsPlan from which this SavingsPlan is renewed.",
  ).nullish(),
  "renewDestination": z.string().describe(
    "SavingsPlan Id of the SavingsPlan which is purchased because of renew.",
  ).nullish(),
  "renewProperties": RenewProperties.describe("Properties specific to renew.")
    .nullish(),
  "billingPlan": z.string().describe(
    "Represents the billing plan in ISO 8601 format. Required only for monthly purchases.",
  ).nullish(),
  "appliedScopeType": z.string().describe("Type of the Applied Scope.")
    .nullish(),
  "appliedScopeProperties": AppliedScopeProperties.describe(
    "Properties specific to applied scope type. Not required if not applicable.",
  ).nullish(),
  "commitment": Commitment.describe("Commitment towards the benefit.")
    .nullish(),
  "effectiveDateTime": z.string().describe(
    "DateTime of the savings plan starting when this version is effective from.",
  ).nullish(),
  "benefitStartTime": z.string().describe(
    "This is the DateTime when the savings plan benefit starts.",
  ).nullish(),
  "expiryDateTime": z.string().describe(
    "This is the date-time when the savings plan will expire.",
  ).nullish(),
  "purchaseDateTime": z.string().describe(
    "Date time when the savings plan was purchased.",
  ).nullish(),
  "utilization": Utilization.describe("Savings plan utilization").nullish(),
  "extendedStatusInfo": ExtendedStatusInfo.describe(
    "Extended status information",
  ).nullish(),
  "productCode": z.string().describe("Represents UPN").nullish(),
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
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
  "sku": Sku.describe("Savings plan SKU").nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SavingsPlanUpdateRequestPropertiesUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "billingAccountName": z.string().describe(
    "Path parameter billingAccountName.",
  ).optional(),
  "savingsPlanOrderId": z.string().describe(
    "Path parameter savingsPlanOrderId.",
  ).optional(),
  "name": z.string().describe(
    "Name of the billing-account-savings-plan-order-savings-plan (path parameter savingsPlanId).",
  ).optional(),
  "properties": SavingsPlanUpdateRequestPropertiesInput.describe(
    "Savings plan patch request",
  ).nullish(),
  "sku": SkuInput.describe("The SKU to be applied for this resource").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags for this reservation",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/savingsPlanOrders/savingsPlans. Registered at `@swamp/azure/billing/billing-account-savings-plan-order-savings-plan`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-savings-plan-order-savings-plan",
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
        "Microsoft.Billing/billingAccounts/savingsPlanOrders/savingsPlans as last read from Azure",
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
        "A billing-account-savings-plan-order-savings-plan found by list, named from its ARM ID",
      schema: SavingsPlanModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get savings plan by billing account.",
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
        "Refresh stored state from Azure; records notFound when the billing-account-savings-plan-order-savings-plan is gone.",
      arguments: z.object({
        "expand": z.string().describe(
          "May be used to expand the planInformation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update savings plan by billing account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List billing-account-savings-plan-order-savings-plan resources; each is stored as an item named from its ARM ID. Operations: listBySavingsPlanOrder.",
      arguments: z.object({
        listOperation: z.enum(["listBySavingsPlanOrder"]).default(
          "listBySavingsPlanOrder",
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
    "validateUpdateByBillingAccount": {
      description: "Validate savings plan patch by billing account.",
      arguments: z.object({
        "benefits": z.array(SavingsPlanUpdateRequestPropertiesInput).describe(
          "The benefits of a savings plan.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateUpdateByBillingAccount"],
          "validateUpdateByBillingAccount",
          args,
          true,
        ),
    },
  },
};
