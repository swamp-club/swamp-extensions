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

// Auto-generated extension model for @swamp/azure/billing/billing-account-reservation-order-reservation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/reservationOrders/reservations.
 *
 * The definition of the reservation.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/reservationOrders/{reservationOrderId}/reservations/{reservationId}",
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
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/reservationOrders/{reservationOrderId}/reservations/{reservationId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "list:listByReservationOrder": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/reservationOrders/{reservationOrderId}/reservations",
    "lro": false,
    "query": [],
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
    "resourceType": "billingAccounts/reservationOrders/reservations",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/reservationOrders/{reservationOrderId}/reservations/{reservationId}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "reservationOrderId": "reservationOrderId",
      "reservationId": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ReservationAppliedScopePropertiesInput = z.object({
  "tenantId": z.string().describe(
    "Tenant ID where the reservation should apply benefit.",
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

const SkuNameInput = z.object({
  "name": z.string().nullish(),
});

const ReservationPurchaseRequestPropertiesReservedResourcePropertiesInput = z
  .object({
    "instanceFlexibility": z.string().describe(
      "Turning this on will apply the reservation discount to other VMs in the same VM size group. Only specify for VirtualMachines reserved resource type. Known values: On, Off.",
    ).nullish(),
  });

const ReservationPurchaseRequestPropertiesInput = z.object({
  "billingPlan": z.string().describe(
    "Represent the billing plans. Known values: Upfront, Monthly.",
  ).nullish(),
  "quantity": z.number().int().describe(
    "Quantity of the skus that are part of the reservation. Must be greater than zero.",
  ).nullish(),
  "displayName": z.string().describe("Friendly name of the reservation")
    .nullish(),
  "appliedScopeType": z.string().describe(
    "Type of the Applied Scope. Known values: Single, Shared, ManagementGroup.",
  ).nullish(),
  "appliedScopes": z.array(z.string()).describe(
    "List of the subscriptions that the benefit will be applied. Do not specify if AppliedScopeType is Shared.",
  ).nullish(),
  "appliedScopeProperties": ReservationAppliedScopePropertiesInput.describe(
    "Properties specific to applied scope type. Not required if not applicable. Required and need to provide tenantId and managementGroupId if AppliedScopeType is ManagementGroup",
  ).nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new benefit on the expiration date time.",
  ).nullish(),
  "reservedResourceProperties":
    ReservationPurchaseRequestPropertiesReservedResourcePropertiesInput
      .describe(
        "Properties specific to each reserved resource type. Not required if not applicable.",
      ).nullish(),
  "instanceFlexibility": z.string().describe(
    "Allows reservation discount to be applied across skus within the same auto fit group. Not all skus support instance size flexibility. Known values: On, Off.",
  ).nullish(),
  "reviewDateTime": z.string().describe(
    "This is the date-time when the Azure hybrid benefit needs to be reviewed.",
  ).nullish(),
});

const ReservationPurchaseRequestInput = z.object({
  "sku": SkuNameInput.describe("The name of sku").nullish(),
  "location": z.string().describe(
    "The Azure region where the reserved resource lives. Set at create; cannot change.",
  ).nullish(),
  "properties": ReservationPurchaseRequestPropertiesInput.describe(
    "Properties of reservation purchase request",
  ).nullish(),
});

const PatchPropertiesRenewPropertiesInput = z.object({
  "purchaseProperties": ReservationPurchaseRequestInput.describe(
    "The request for reservation purchase",
  ).nullish(),
});

const PatchPropertiesInput = z.object({
  "appliedScopeType": z.string().describe(
    "Type of the Applied Scope. Known values: Single, Shared, ManagementGroup.",
  ).nullish(),
  "appliedScopeProperties": ReservationAppliedScopePropertiesInput.describe(
    "Properties specific to applied scope type. Not required if not applicable. Required and need to provide tenantId and managementGroupId if AppliedScopeType is ManagementGroup",
  ).nullish(),
  "instanceFlexibility": z.string().describe(
    "Turning this on will apply the reservation discount to other VMs in the same VM size group. Only specify for VirtualMachines reserved resource type. Known values: On, Off.",
  ).nullish(),
  "displayName": z.string().describe("Display name of the reservation")
    .nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new benefit on the expiration date time.",
  ).nullish(),
  "renewProperties": PatchPropertiesRenewPropertiesInput.nullish(),
  "reviewDateTime": z.string().describe(
    "This is the date-time when the Azure hybrid benefit needs to be reviewed.",
  ).nullish(),
});

const ReservationSkuPropertyInput = z.object({});

const ReservationAppliedScopePropertiesUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "managementGroupId": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "resourceGroupId": z.string().nullish(),
  "displayName": z.string().nullish(),
});

const SkuNameUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const ReservationPurchaseRequestPropertiesReservedResourcePropertiesUpdate:
  z.ZodType = z.object({
    "instanceFlexibility": z.string().nullish(),
  });

const ReservationPurchaseRequestPropertiesUpdate: z.ZodType = z.object({
  "billingPlan": z.string().nullish(),
  "quantity": z.number().int().nullish(),
  "displayName": z.string().nullish(),
  "appliedScopeType": z.string().nullish(),
  "appliedScopes": z.array(z.string()).nullish(),
  "appliedScopeProperties": ReservationAppliedScopePropertiesUpdate.nullish(),
  "renew": z.boolean().nullish(),
  "reservedResourceProperties":
    ReservationPurchaseRequestPropertiesReservedResourcePropertiesUpdate
      .nullish(),
  "instanceFlexibility": z.string().nullish(),
  "reviewDateTime": z.string().nullish(),
});

const ReservationPurchaseRequestUpdate: z.ZodType = z.object({
  "sku": SkuNameUpdate.nullish(),
  "properties": ReservationPurchaseRequestPropertiesUpdate.nullish(),
});

const PatchPropertiesRenewPropertiesUpdate: z.ZodType = z.object({
  "purchaseProperties": ReservationPurchaseRequestUpdate.nullish(),
});

const PatchPropertiesUpdate: z.ZodType = z.object({
  "appliedScopeType": z.string().nullish(),
  "appliedScopeProperties": ReservationAppliedScopePropertiesUpdate.nullish(),
  "instanceFlexibility": z.string().nullish(),
  "displayName": z.string().nullish(),
  "renew": z.boolean().nullish(),
  "renewProperties": PatchPropertiesRenewPropertiesUpdate.nullish(),
  "reviewDateTime": z.string().nullish(),
});

const ReservationSkuPropertyUpdate: z.ZodType = z.object({});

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

const ExtendedStatusDefinitionProperties = z.looseObject({
  "subscriptionId": z.string().describe("Subscription Id").nullish(),
});

const ReservationExtendedStatusInfo = z.looseObject({
  "statusCode": z.string().describe("The status of the reservation.").nullish(),
  "message": z.string().describe(
    "The message giving detailed information about the status code.",
  ).nullish(),
  "properties": ExtendedStatusDefinitionProperties.describe(
    "Properties for extended status information",
  ).nullish(),
});

const ReservationSplitProperties = z.looseObject({
  "splitDestinations": z.array(z.string()).describe(
    "List of destination resource id that are created due to split. Format of the resource id is /providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}",
  ).nullish(),
  "splitSource": z.string().describe(
    "Resource id of the reservation from which this is split. Format of the resource id is /providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}",
  ).nullish(),
});

const ReservationMergeProperties = z.looseObject({
  "mergeDestination": z.string().describe(
    "Reservation resource id Created due to the merge. Format of the resource id is /providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}",
  ).nullish(),
  "mergeSources": z.array(z.string()).describe(
    "Resource ids of the source reservation's merged to form this reservation. Format of the resource id is /providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}",
  ).nullish(),
});

const ReservationSwapProperties = z.looseObject({
  "swapSource": z.string().describe(
    "Resource id of the source reservation that gets swapped. Format of the resource id is /providers/microsoft.capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}",
  ).nullish(),
  "swapDestination": z.string().describe(
    "Reservation resource id that the original resource gets swapped to. Format of the resource id is /providers/microsoft.capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}",
  ).nullish(),
});

const ReservationAppliedScopeProperties = z.looseObject({
  "tenantId": z.string().describe(
    "Tenant ID where the reservation should apply benefit.",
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

const SkuName = z.looseObject({
  "name": z.string().nullish(),
});

const ReservationPurchaseRequestPropertiesReservedResourceProperties = z
  .looseObject({
    "instanceFlexibility": z.string().describe(
      "Turning this on will apply the reservation discount to other VMs in the same VM size group. Only specify for VirtualMachines reserved resource type.",
    ).nullish(),
  });

const ReservationPurchaseRequestProperties = z.looseObject({
  "reservedResourceType": z.string().describe(
    "The reserved source type of the reservation, e.g. virtual machine.",
  ).nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing reservation or savings plan",
  ).nullish(),
  "term": z.string().describe("The term of the reservation, e.g. P1Y")
    .nullish(),
  "billingPlan": z.string().describe("Represent the billing plans.").nullish(),
  "quantity": z.number().int().describe(
    "Quantity of the skus that are part of the reservation. Must be greater than zero.",
  ).nullish(),
  "displayName": z.string().describe("Friendly name of the reservation")
    .nullish(),
  "appliedScopeType": z.string().describe("Type of the Applied Scope.")
    .nullish(),
  "appliedScopes": z.array(z.string()).describe(
    "List of the subscriptions that the benefit will be applied. Do not specify if AppliedScopeType is Shared.",
  ).nullish(),
  "appliedScopeProperties": ReservationAppliedScopeProperties.describe(
    "Properties specific to applied scope type. Not required if not applicable. Required and need to provide tenantId and managementGroupId if AppliedScopeType is ManagementGroup",
  ).nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new benefit on the expiration date time.",
  ).nullish(),
  "reservedResourceProperties":
    ReservationPurchaseRequestPropertiesReservedResourceProperties.describe(
      "Properties specific to each reserved resource type. Not required if not applicable.",
    ).nullish(),
  "instanceFlexibility": z.string().describe(
    "Allows reservation discount to be applied across skus within the same auto fit group. Not all skus support instance size flexibility.",
  ).nullish(),
  "reviewDateTime": z.string().describe(
    "This is the date-time when the Azure hybrid benefit needs to be reviewed.",
  ).nullish(),
});

const ReservationPurchaseRequest = z.looseObject({
  "sku": SkuName.describe("The name of sku").nullish(),
  "location": z.string().describe(
    "The Azure region where the reserved resource lives.",
  ).nullish(),
  "properties": ReservationPurchaseRequestProperties.describe(
    "Properties of reservation purchase request",
  ).nullish(),
});

const Price = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
});

const RenewPropertiesResponse = z.looseObject({
  "purchaseProperties": ReservationPurchaseRequest.describe(
    "The request for reservation purchase",
  ).nullish(),
  "pricingCurrencyTotal": Price.describe(
    "Amount that Microsoft uses for record. Used during refund for calculating refund limit. Tax is not included. This is locked price 30 days before expiry.",
  ).nullish(),
  "billingCurrencyTotal": Price.describe(
    "Currency and amount that customer will be charged in customer's local currency for renewal purchase. Tax is not included.",
  ).nullish(),
});

const ReservationUtilizationAggregates = z.looseObject({
  "grain": z.number().describe("The grain of the aggregate").nullish(),
  "grainUnit": z.string().describe("The grain unit of the aggregate").nullish(),
  "value": z.number().describe("The aggregate value").nullish(),
  "valueUnit": z.string().describe("The aggregate value unit").nullish(),
});

const ReservationPropertyUtilization = z.looseObject({
  "trend": z.string().describe("last 7 day utilization trend for a reservation")
    .nullish(),
  "aggregates": z.array(ReservationUtilizationAggregates).describe(
    "The array of aggregates of a reservation's utilization",
  ).nullish(),
});

const ReservationProperty = z.looseObject({
  "reservedResourceType": z.string().describe(
    "The reserved source type of the reservation, e.g. virtual machine.",
  ).nullish(),
  "instanceFlexibility": z.string().describe(
    "Allows reservation discount to be applied across skus within the same auto fit group. Not all skus support instance size flexibility.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the reservation")
    .nullish(),
  "appliedScopes": z.array(z.string()).describe(
    "The array of applied scopes of a reservation. Will be null if the reservation is in Shared scope",
  ).nullish(),
  "appliedScopeType": z.string().describe(
    "The applied scope type of the reservation.",
  ).nullish(),
  "archived": z.boolean().describe("Indicates if the reservation is archived")
    .nullish(),
  "capabilities": z.string().describe("Capabilities of the reservation")
    .nullish(),
  "quantity": z.number().describe("The number of the reservation.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the reservation, e.g. Succeeded",
  ).nullish(),
  "effectiveDateTime": z.string().describe(
    "The effective date time of the reservation",
  ).nullish(),
  "benefitStartTime": z.string().describe(
    "This is the DateTime when the reservation benefit started.",
  ).nullish(),
  "lastUpdatedDateTime": z.string().describe(
    "DateTime of the last time the reservation was updated.",
  ).nullish(),
  "expiryDate": z.string().describe("The expiry date of the reservation")
    .nullish(),
  "expiryDateTime": z.string().describe(
    "This is the date-time when the reservation will expire.",
  ).nullish(),
  "reviewDateTime": z.string().describe(
    "This is the date-time when the Azure Hybrid Benefit needs to be reviewed.",
  ).nullish(),
  "skuDescription": z.string().describe(
    "The sku description of the reservation",
  ).nullish(),
  "extendedStatusInfo": ReservationExtendedStatusInfo.describe(
    "The message giving detailed information about the status code.",
  ).nullish(),
  "billingPlan": z.string().describe(
    "The billing plan options available for this sku.",
  ).nullish(),
  "displayProvisioningState": z.string().describe(
    "The provisioning state of the reservation for display, e.g. Succeeded",
  ).nullish(),
  "provisioningSubState": z.string().describe(
    "The provisioning state of the reservation, e.g. Succeeded",
  ).nullish(),
  "purchaseDate": z.string().describe(
    "This is the date when the reservation was purchased.",
  ).nullish(),
  "purchaseDateTime": z.string().describe(
    "This is the date-time when the reservation was purchased.",
  ).nullish(),
  "splitProperties": ReservationSplitProperties.describe(
    "Properties of reservation split",
  ).nullish(),
  "mergeProperties": ReservationMergeProperties.describe(
    "Properties of reservation merge",
  ).nullish(),
  "swapProperties": ReservationSwapProperties.describe(
    "Properties of reservation swap",
  ).nullish(),
  "appliedScopeProperties": ReservationAppliedScopeProperties.describe(
    "Properties specific to applied scope type. Not required if not applicable. Required and need to provide tenantId and managementGroupId if AppliedScopeType is ManagementGroup",
  ).nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing reservation or savings plan",
  ).nullish(),
  "renew": z.boolean().describe("The renew state of the reservation").nullish(),
  "renewSource": z.string().describe("The renew source of the reservation")
    .nullish(),
  "renewDestination": z.string().describe(
    "Reservation Id of the reservation which is purchased because of renew. Format of the resource Id is /providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}.",
  ).nullish(),
  "renewProperties": RenewPropertiesResponse.describe(
    "The renew properties for a reservation.",
  ).nullish(),
  "term": z.string().describe("The term of the reservation, e.g. P1Y")
    .nullish(),
  "userFriendlyAppliedScopeType": z.string().describe(
    "The applied scope type of the reservation for display, e.g. Shared",
  ).nullish(),
  "userFriendlyRenewState": z.string().describe(
    "The renew state of the reservation for display, e.g. On",
  ).nullish(),
  "utilization": ReservationPropertyUtilization.describe(
    "Reservation utilization",
  ).nullish(),
  "productCode": z.string().describe("Represents UPN").nullish(),
});

const ReservationSkuProperty = z.looseObject({
  "name": z.string().describe("The name of the reservation sku.").nullish(),
});

const Reservation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Id of the reservation item").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ReservationProperty.describe(
    "The properties associated to this reservation",
  ).nullish(),
  "location": z.string().describe("The location of the reservation.").nullish(),
  "etag": z.number().int().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags for this reservation",
  ).nullish(),
  "sku": ReservationSkuProperty.describe(
    "The sku information associated to this reservation",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PatchPropertiesUpdate.nullish(),
  "sku": ReservationSkuPropertyUpdate.nullish(),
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
  "reservationOrderId": z.string().describe(
    "Path parameter reservationOrderId.",
  ).optional(),
  "name": z.string().describe(
    "Name of the billing-account-reservation-order-reservation (path parameter reservationId).",
  ).optional(),
  "properties": PatchPropertiesInput.describe(
    "Properties for reservation patch",
  ).nullish(),
  "sku": ReservationSkuPropertyInput.describe(
    "The sku information associated to this reservation",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags for this reservation",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/reservationOrders/reservations. Registered at `@swamp/azure/billing/billing-account-reservation-order-reservation`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-reservation-order-reservation",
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
        "Microsoft.Billing/billingAccounts/reservationOrders/reservations as last read from Azure",
      schema: Reservation,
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
        "A billing-account-reservation-order-reservation found by list, named from its ARM ID",
      schema: Reservation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get specific Reservation details in the billing account.",
      arguments: z.object({
        "expand": z.string().describe(
          "May be used to expand the detail information of some properties.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-reservation-order-reservation is gone.",
      arguments: z.object({
        "expand": z.string().describe(
          "May be used to expand the detail information of some properties.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update reservation by billing account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List billing-account-reservation-order-reservation resources; each is stored as an item named from its ARM ID. Operations: listByReservationOrder.",
      arguments: z.object({
        listOperation: z.enum(["listByReservationOrder"]).default(
          "listByReservationOrder",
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
