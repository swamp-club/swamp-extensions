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

// Auto-generated extension model for @swamp/azure/billing/billing-account-reservation-order
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/reservationOrders.
 *
 * Details of a reservation order being returned.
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
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/reservationOrders/{reservationOrderId}",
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
  "list:listByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/reservationOrders",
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
        "arg": "skiptoken",
        "wire": "skiptoken",
      },
    ],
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
    "resourceType": "billingAccounts/reservationOrders",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/reservationOrders/{reservationOrderId}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "reservationOrderId": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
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

const Price = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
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

const ReservationPaymentDetail = z.looseObject({
  "dueDate": z.string().describe("Date when the payment needs to be done.")
    .nullish(),
  "paymentDate": z.string().describe(
    "Date when the transaction is completed. Is null when it is scheduled.",
  ).nullish(),
  "pricingCurrencyTotal": Price.describe(
    "Amount in pricing currency. Tax not included.",
  ).nullish(),
  "billingCurrencyTotal": Price.describe(
    "Amount charged in Billing currency. Tax not included. Is null for future payments",
  ).nullish(),
  "billingAccount": z.string().describe(
    "Shows the Account that is charged for this payment.",
  ).nullish(),
  "status": z.string().describe(
    "Describes whether the payment is completed, failed, pending, cancelled or scheduled in the future.",
  ).nullish(),
  "extendedStatusInfo": ReservationExtendedStatusInfo.describe(
    "Extended status information for the reservation.",
  ).nullish(),
});

const ReservationOrderBillingPlanInformation = z.looseObject({
  "pricingCurrencyTotal": Price.describe(
    "Amount of money to be paid for the Order. Tax is not included.",
  ).nullish(),
  "startDate": z.string().describe("Date when the billing plan has started.")
    .nullish(),
  "nextPaymentDueDate": z.string().describe(
    "For recurring billing plans, indicates the date when next payment will be processed. Null when total is paid off.",
  ).nullish(),
  "transactions": z.array(ReservationPaymentDetail).nullish(),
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

const ReservationOrderProperty = z.looseObject({
  "displayName": z.string().describe(
    "Friendly name for user to easily identified the reservation order.",
  ).nullish(),
  "enrollmentId": z.string().describe("Enrollment id of the reservation order.")
    .nullish(),
  "customerId": z.string().describe(
    "Fully-qualified identifier of the customerId where the benefit is applied. Present only for Enterprise Agreement PartnerLed customers.",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "Billing profile Id associated to this reservation order.",
  ).nullish(),
  "billingAccountId": z.string().describe(
    "Billing account Id associated to this reservation order.",
  ).nullish(),
  "requestDateTime": z.string().describe(
    "This is the DateTime when the reservation order was initially requested for purchase.",
  ).nullish(),
  "createdDateTime": z.string().describe(
    "This is the DateTime when the reservation order was created.",
  ).nullish(),
  "expiryDate": z.string().describe(
    "This is the date when the reservation order will expire.",
  ).nullish(),
  "expiryDateTime": z.string().describe(
    "This is the date-time when the reservation order will expire.",
  ).nullish(),
  "benefitStartTime": z.string().describe(
    "This is the DateTime when the reservation benefit started.",
  ).nullish(),
  "originalQuantity": z.number().int().describe(
    "Total original quantity of the skus purchased in the reservation order.",
  ).nullish(),
  "term": z.string().describe("The term of the reservation, e.g. P1Y")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the reservation, e.g. Succeeded",
  ).nullish(),
  "billingPlan": z.string().describe("Represent the billing plans.").nullish(),
  "planInformation": ReservationOrderBillingPlanInformation.describe(
    "Information describing the type of billing plan for this reservation order.",
  ).nullish(),
  "reservations": z.array(Reservation).nullish(),
  "reviewDateTime": z.string().describe(
    "This is the date-time when the Azure Hybrid Benefit needs to be reviewed.",
  ).nullish(),
  "extendedStatusInfo": ReservationExtendedStatusInfo.describe(
    "Extended status information for the reservation.",
  ).nullish(),
  "productCode": z.string().describe("Represents UPN").nullish(),
});

const ReservationOrder = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Order Id of the reservation").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ReservationOrderProperty.describe(
    "The properties associated to this reservation order",
  ).nullish(),
  "etag": z.number().int().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags for this reservation",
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
  "name": z.string().describe(
    "Name of the billing-account-reservation-order (path parameter reservationOrderId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/reservationOrders. Registered at `@swamp/azure/billing/billing-account-reservation-order`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-reservation-order",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: billingAccountName, name",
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
        "Microsoft.Billing/billingAccounts/reservationOrders as last read from Azure",
      schema: ReservationOrder,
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
        "A billing-account-reservation-order found by list, named from its ARM ID",
      schema: ReservationOrder,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the details of the ReservationOrder in the billing account.",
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
        "Refresh stored state from Azure; records notFound when the billing-account-reservation-order is gone.",
      arguments: z.object({
        "expand": z.string().describe(
          "May be used to expand the detail information of some properties.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List billing-account-reservation-order resources; each is stored as an item named from its ARM ID. Operations: listByBillingAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingAccount"]).default(
          "listByBillingAccount",
        )
          .describe("Which list operation to call"),
        "filter": z.string().describe(
          "The filter query option allows clients to filter a collection of resources that are addressed by a request URL.",
        ).optional(),
        "orderBy": z.string().describe(
          "The orderby query option allows clients to request resources in a particular order.",
        ).optional(),
        "skiptoken": z.number().describe(
          "The number of reservations to skip from the list before returning results",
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
  },
};
