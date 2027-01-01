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

// Auto-generated extension model for @swamp/azure/capacity/reservation-order
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Capacity/reservationOrders.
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
  type BodySpec,
  createOrReplace,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-01-preview",
      "2019-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}",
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
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-01-preview",
      "2019-04-01",
      "2018-06-01",
      "2017-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.Capacity/reservationOrders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-01-preview",
      "2019-04-01",
      "2018-06-01",
      "2017-11-01",
    ],
  },
  "split": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/split",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-01-preview",
      "2019-04-01",
      "2018-06-01",
      "2017-11-01",
    ],
  },
  "merge": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/merge",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-01-preview",
      "2019-04-01",
      "2018-06-01",
      "2017-11-01",
    ],
  },
  "changeDirectory": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/changeDirectory",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "destinationTenantId",
        "wire": "destinationTenantId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-11-15-preview",
    ],
  },
  "post": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/calculateRefund",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "returnPost": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/return",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Capacity",
    "resourceType": "reservationOrders",
    "instancePath":
      "/providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}",
    "pathParams": {
      "reservationOrderId": "name",
    },
    "knownApiVersions": [
      "2022-11-01",
      "2022-03-01",
      "2021-07-01",
      "2020-10-01-preview",
      "2019-04-01",
      "2018-06-01",
      "2017-11-01",
    ],
    "fieldVersions": [
      [
        "sku",
        "2019-04-01",
        null,
      ],
      [
        "sku.name",
        "2019-04-01",
        null,
      ],
      [
        "location",
        "2019-04-01",
        null,
      ],
      [
        "properties",
        "2019-04-01",
        null,
      ],
      [
        "properties.reservedResourceType",
        "2019-04-01",
        null,
      ],
      [
        "properties.billingScopeId",
        "2019-04-01",
        null,
      ],
      [
        "properties.term",
        "2019-04-01",
        null,
      ],
      [
        "properties.billingPlan",
        "2019-04-01",
        null,
      ],
      [
        "properties.quantity",
        "2019-04-01",
        null,
      ],
      [
        "properties.displayName",
        "2019-04-01",
        null,
      ],
      [
        "properties.appliedScopeType",
        "2019-04-01",
        null,
      ],
      [
        "properties.appliedScopes",
        "2019-04-01",
        null,
      ],
      [
        "properties.appliedScopeProperties",
        "2022-11-01",
        null,
      ],
      [
        "properties.appliedScopeProperties.tenantId",
        "2022-11-01",
        null,
      ],
      [
        "properties.appliedScopeProperties.managementGroupId",
        "2022-11-01",
        null,
      ],
      [
        "properties.appliedScopeProperties.subscriptionId",
        "2022-11-01",
        null,
      ],
      [
        "properties.appliedScopeProperties.resourceGroupId",
        "2022-11-01",
        null,
      ],
      [
        "properties.appliedScopeProperties.displayName",
        "2022-11-01",
        null,
      ],
      [
        "properties.renew",
        "2019-04-01",
        null,
      ],
      [
        "properties.reservedResourceProperties",
        "2019-04-01",
        null,
      ],
      [
        "properties.reservedResourceProperties.instanceFlexibility",
        "2019-04-01",
        null,
      ],
      [
        "properties.reviewDateTime",
        "2022-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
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

const SkuNameCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const AppliedScopePropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "managementGroupId": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "resourceGroupId": z.string().nullish(),
  "displayName": z.string().nullish(),
});

const PurchaseRequestPropertiesReservedResourcePropertiesCreate: z.ZodType = z
  .object({
    "instanceFlexibility": z.string().nullish(),
  });

const PurchaseRequestPropertiesCreate: z.ZodType = z.object({
  "reservedResourceType": z.string().nullish(),
  "billingScopeId": z.string().nullish(),
  "term": z.string().nullish(),
  "billingPlan": z.string().nullish(),
  "quantity": z.number().int().nullish(),
  "displayName": z.string().nullish(),
  "appliedScopeType": z.string().nullish(),
  "appliedScopes": z.array(z.string()).nullish(),
  "appliedScopeProperties": AppliedScopePropertiesCreate.nullish(),
  "renew": z.boolean().nullish(),
  "reservedResourceProperties":
    PurchaseRequestPropertiesReservedResourcePropertiesCreate.nullish(),
  "reviewDateTime": z.string().nullish(),
});

const SplitPropertiesInput = z.object({
  "quantities": z.array(z.number().int()).describe(
    "List of the quantities in the new reservations to create.",
  ).nullish(),
  "reservationId": z.string().describe(
    "Resource id of the reservation to be split. Format of the resource id should be /providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}",
  ).nullish(),
});

const MergePropertiesInput = z.object({
  "sources": z.array(z.string()).describe(
    "Format of the resource id should be /providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}",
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

const CalculateRefundRequestPropertiesInput = z.object({
  "scope": z.string().describe("The scope of the refund, e.g. Reservation")
    .nullish(),
  "reservationToReturn": ReservationToReturnInput.describe(
    "Reservation to return",
  ).nullish(),
});

const RefundRequestPropertiesInput = z.object({
  "sessionId": z.string().describe(
    "SessionId that was returned by CalculateRefund API.",
  ).nullish(),
  "scope": z.string().describe("The scope of the refund, e.g. Reservation")
    .nullish(),
  "reservationToReturn": ReservationToReturnInput.describe(
    "Reservation to return",
  ).nullish(),
  "returnReason": z.string().describe("The reason of returning the reservation")
    .nullish(),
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

const Price = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
});

const ExtendedStatusInfo = z.looseObject({
  "statusCode": z.string().nullish(),
  "message": z.string().describe(
    "The message giving detailed information about the status code.",
  ).nullish(),
});

const PaymentDetail = z.looseObject({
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
    "Describes whether the payment is completed, failed, cancelled or scheduled in the future.",
  ).nullish(),
  "extendedStatusInfo": ExtendedStatusInfo.nullish(),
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
  "transactions": z.array(PaymentDetail).nullish(),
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

const AppliedScopeProperties = z.looseObject({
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

const SkuName = z.looseObject({
  "name": z.string().nullish(),
});

const PurchaseRequestPropertiesReservedResourceProperties = z.looseObject({
  "instanceFlexibility": z.string().describe(
    "Turning this on will apply the reservation discount to other VMs in the same VM size group. Only specify for VirtualMachines reserved resource type.",
  ).nullish(),
});

const PurchaseRequestProperties = z.looseObject({
  "reservedResourceType": z.string().describe(
    "The type of the resource that is being reserved. In addition to below types we have also added the following: OpenAIPTU, MDC, Sentinel.",
  ).nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing reservation or savings plan",
  ).nullish(),
  "term": z.string().describe("Represent the term of reservation.").nullish(),
  "billingPlan": z.string().describe("Represent the billing plans.").nullish(),
  "quantity": z.number().int().describe(
    "Quantity of the skus that are part of the reservation.",
  ).nullish(),
  "displayName": z.string().describe("Friendly name of the reservation")
    .nullish(),
  "appliedScopeType": z.string().describe("Type of the Applied Scope.")
    .nullish(),
  "appliedScopes": z.array(z.string()).describe(
    "List of the subscriptions that the benefit will be applied. Do not specify if AppliedScopeType is Shared. This property will be deprecated and replaced by appliedScopeProperties instead for Single AppliedScopeType.",
  ).nullish(),
  "appliedScopeProperties": AppliedScopeProperties.describe(
    "Properties specific to applied scope type. Not required if not applicable. Required and need to provide tenantId and managementGroupId if AppliedScopeType is ManagementGroup",
  ).nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new reservation on the expiration date time.",
  ).nullish(),
  "reservedResourceProperties":
    PurchaseRequestPropertiesReservedResourceProperties.describe(
      "Properties specific to each reserved resource type. Not required if not applicable.",
    ).nullish(),
  "reviewDateTime": z.string().describe(
    "This is the date-time when the Azure hybrid benefit needs to be reviewed.",
  ).nullish(),
});

const PurchaseRequest = z.looseObject({
  "sku": SkuName.describe("The name of sku").nullish(),
  "location": z.string().describe(
    "The Azure region where the reserved resource lives.",
  ).nullish(),
  "properties": PurchaseRequestProperties.describe(
    "Properties of reservation purchase request",
  ).nullish(),
});

const RenewPropertiesResponsePricingCurrencyTotal = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
});

const RenewPropertiesResponseBillingCurrencyTotal = z.looseObject({
  "currencyCode": z.string().describe(
    "The ISO 4217 3-letter currency code for the currency used by this purchase record.",
  ).nullish(),
  "amount": z.number().nullish(),
});

const RenewPropertiesResponse = z.looseObject({
  "purchaseProperties": PurchaseRequest.describe(
    "The request for reservation purchase",
  ).nullish(),
  "pricingCurrencyTotal": RenewPropertiesResponsePricingCurrencyTotal.describe(
    "Amount that Microsoft uses for record. Used during refund for calculating refund limit. Tax is not included. This is locked price 30 days before expiry.",
  ).nullish(),
  "billingCurrencyTotal": RenewPropertiesResponseBillingCurrencyTotal.describe(
    "Currency and amount that customer will be charged in customer's local currency for renewal purchase. Tax is not included.",
  ).nullish(),
});

const ReservationUtilizationAggregates = z.looseObject({
  "grain": z.number().describe("The grain of the aggregate").nullish(),
  "grainUnit": z.string().describe("The grain unit of the aggregate").nullish(),
  "value": z.number().describe("The aggregate value").nullish(),
  "valueUnit": z.string().describe("The aggregate value unit").nullish(),
});

const ReservationsPropertiesUtilization = z.looseObject({
  "trend": z.string().describe("last 7 day utilization trend for a reservation")
    .nullish(),
  "aggregates": z.array(ReservationUtilizationAggregates).describe(
    "The array of aggregates of a reservation's utilization",
  ).nullish(),
});

const ReservationsProperties = z.looseObject({
  "reservedResourceType": z.string().describe(
    "The type of the resource that is being reserved.",
  ).nullish(),
  "instanceFlexibility": z.string().describe(
    "Allows reservation discount to be applied across skus within the same auto fit group. Not all skus support instance size flexibility.",
  ).nullish(),
  "displayName": z.string().describe(
    "Friendly name for user to easily identify the reservation",
  ).nullish(),
  "appliedScopes": z.array(z.string()).describe("The list of applied scopes")
    .nullish(),
  "appliedScopeType": z.string().describe("The applied scope type").nullish(),
  "archived": z.boolean().describe("Indicates if the reservation is archived")
    .nullish(),
  "capabilities": z.string().describe("Capabilities of the reservation")
    .nullish(),
  "quantity": z.number().int().describe(
    "Quantity of the skus that are part of the reservation. Must be greater than zero.",
  ).nullish(),
  "provisioningState": z.string().describe("Current state of the reservation.")
    .nullish(),
  "effectiveDateTime": z.string().describe(
    "DateTime of the reservation starting when this version is effective from.",
  ).nullish(),
  "benefitStartTime": z.string().describe(
    "This is the DateTime when the reservation benefit started.",
  ).nullish(),
  "lastUpdatedDateTime": z.string().describe(
    "DateTime of the last time the reservation was updated.",
  ).nullish(),
  "expiryDate": z.string().describe(
    "This is the date when the reservation will expire.",
  ).nullish(),
  "expiryDateTime": z.string().describe(
    "This is the date-time when the reservation will expire.",
  ).nullish(),
  "reviewDateTime": z.string().describe(
    "This is the date-time when the Azure Hybrid Benefit needs to be reviewed.",
  ).nullish(),
  "skuDescription": z.string().describe("Description of the sku in english.")
    .nullish(),
  "extendedStatusInfo": ExtendedStatusInfo.describe(
    "The message giving detailed information about the status code.",
  ).nullish(),
  "billingPlan": z.string().describe(
    "The billing plan options available for this sku.",
  ).nullish(),
  "displayProvisioningState": z.string().describe(
    "The provisioning state of the reservation for display, e.g. Succeeded",
  ).nullish(),
  "provisioningSubState": z.string().describe(
    "The provisioning sub-state of the reservation, e.g. Succeeded",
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
  "appliedScopeProperties": AppliedScopeProperties.describe(
    "Properties specific to applied scope type. Not required if not applicable. Required and need to provide tenantId and managementGroupId if AppliedScopeType is ManagementGroup",
  ).nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing reservation or savings plan",
  ).nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new reservation on the expiration date time.",
  ).nullish(),
  "renewSource": z.string().describe(
    "Reservation Id of the reservation from which this reservation is renewed. Format of the resource Id is /providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}.",
  ).nullish(),
  "renewDestination": z.string().describe(
    "Reservation Id of the reservation which is purchased because of renew. Format of the resource Id is /providers/Microsoft.Capacity/reservationOrders/{reservationOrderId}/reservations/{reservationId}.",
  ).nullish(),
  "renewProperties": RenewPropertiesResponse.describe(
    "The renew properties for a reservation.",
  ).nullish(),
  "term": z.string().describe("Represent the term of reservation.").nullish(),
  "userFriendlyAppliedScopeType": z.string().describe(
    "The applied scope type of the reservation for display, e.g. Shared",
  ).nullish(),
  "userFriendlyRenewState": z.string().describe(
    "The renew state of the reservation for display, e.g. On",
  ).nullish(),
  "utilization": ReservationsPropertiesUtilization.describe(
    "Reservation utilization",
  ).nullish(),
});

const ReservationResponse = z.looseObject({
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
  "properties": ReservationsProperties.describe(
    "The properties associated to this reservation ",
  ).nullish(),
  "location": z.string().describe(
    "The Azure region where the reserved resource lives.",
  ).nullish(),
  "etag": z.number().int().nullish(),
  "sku": SkuName.describe("The sku information associated to this reservation")
    .nullish(),
  "kind": z.literal("Microsoft.Compute").describe(
    "Resource Provider type to be reserved.",
  ).nullish(),
});

const ReservationOrderProperties = z.looseObject({
  "displayName": z.string().describe(
    "Friendly name for user to easily identified the reservation.",
  ).nullish(),
  "requestDateTime": z.string().describe(
    "This is the DateTime when the reservation was initially requested for purchase.",
  ).nullish(),
  "createdDateTime": z.string().describe(
    "This is the DateTime when the reservation was created.",
  ).nullish(),
  "expiryDate": z.string().describe(
    "This is the date when the reservation will expire.",
  ).nullish(),
  "expiryDateTime": z.string().describe(
    "This is the date-time when the reservation will expire.",
  ).nullish(),
  "benefitStartTime": z.string().describe(
    "This is the DateTime when the reservation benefit started.",
  ).nullish(),
  "originalQuantity": z.number().int().describe(
    "Total Quantity of the skus purchased in the reservation.",
  ).nullish(),
  "term": z.string().describe("Represent the term of reservation.").nullish(),
  "provisioningState": z.string().describe("Current state of the reservation.")
    .nullish(),
  "billingPlan": z.string().describe("Represent the billing plans.").nullish(),
  "planInformation": ReservationOrderBillingPlanInformation.describe(
    "Information describing the type of billing plan for this reservation.",
  ).nullish(),
  "reservations": z.array(ReservationResponse).nullish(),
  "reviewDateTime": z.string().describe(
    "This is the date-time when the Azure Hybrid Benefit needs to be reviewed.",
  ).nullish(),
});

const ReservationOrderResponse = z.looseObject({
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
  "properties": ReservationOrderProperties.describe(
    "Properties of a reservation order.",
  ).nullish(),
  "etag": z.number().int().nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "sku": SkuNameCreate.nullish(),
  "location": z.string().nullish(),
  "properties": PurchaseRequestPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the reservation-order (path parameter reservationOrderId).",
  ).optional(),
  "sku": SkuNameInput.describe("The name of sku").nullish(),
  "location": z.string().describe(
    "The Azure region where the reserved resource lives.",
  ).nullish(),
  "properties": PurchaseRequestPropertiesInput.describe(
    "Properties of reservation purchase request",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Capacity/reservationOrders. Registered at `@swamp/azure/capacity/reservation-order`. */
export const model = {
  type: "@swamp/azure/capacity/reservation-order",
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
        "Microsoft.Capacity/reservationOrders as last read from Azure",
      schema: ReservationOrderResponse,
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
      description: "A reservation-order found by list, named from its ARM ID",
      schema: ReservationOrderResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the reservation-order, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description: "Get the details of the `ReservationOrder`.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the planInformation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the reservation-order is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the planInformation.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List reservation-order resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "split": {
      description:
        "Split a `Reservation` into two `Reservation`s with specified quantity distribution.",
      arguments: z.object({
        "propertiesArg": SplitPropertiesInput.describe(
          "Properties for reservation split",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["split"], "split", args, true),
    },
    "merge": {
      description:
        "Merge the specified `Reservation`s into a new `Reservation`. The two `Reservation`s being merged must have same properties.",
      arguments: z.object({
        "propertiesArg": MergePropertiesInput.describe(
          "Properties for reservation merge",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["merge"], "merge", args, true),
    },
    "changeDirectory": {
      description:
        "Change directory (tenant) of `ReservationOrder` and all `Reservation` under it to specified tenant id",
      arguments: z.object({
        "destinationTenantId": z.string().describe(
          "Tenant id GUID that reservation order is to be transferred to",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["changeDirectory"],
          "changeDirectory",
          args,
          true,
        ),
    },
    "post": {
      description:
        "Calculate price for returning `Reservations` if there are no policy errors.",
      arguments: z.object({
        "id": z.string().describe(
          "Fully qualified identifier of the reservation order being returned",
        ).nullish(),
        "propertiesArg": CalculateRefundRequestPropertiesInput.describe(
          "Properties needed for calculate refund including the scope and the reservation to be returned.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["post"], "post", args, true),
    },
    "returnPost": {
      description: "Return a reservation and get refund information.",
      arguments: z.object({
        "propertiesArg": RefundRequestPropertiesInput.describe(
          "Properties needed for refund request including the session id from calculate refund, the scope, the reservation to be returned and the return reason.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["returnPost"],
          "returnPost",
          args,
          true,
        ),
    },
  },
};
