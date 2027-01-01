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

// Auto-generated extension model for @swamp/azure/databoxedge/data-box-edge-device-order
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/orders.
 *
 * The order details.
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
  deleteResource,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/orders/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/orders/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/orders/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "list:listByDataBoxEdgeDevice": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/orders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "listDCAccessCode": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/orders/default/listDCAccessCode",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataBoxEdge",
    "resourceType": "dataBoxEdgeDevices/orders",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/orders/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deviceName": "deviceName",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-12-01",
        null,
      ],
      [
        "properties.shipmentType",
        "2020-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ContactDetailsInput = z.object({
  "contactPerson": z.string().describe("The contact person name."),
  "companyName": z.string().describe("The name of the company."),
  "phone": z.string().describe("The phone number."),
  "emailList": z.array(z.string()).describe("The email list."),
});

const AddressInput = z.object({
  "addressLine1": z.string().describe("The address line1.").nullish(),
  "addressLine2": z.string().describe("The address line2.").nullish(),
  "addressLine3": z.string().describe("The address line3.").nullish(),
  "postalCode": z.string().describe("The postal code.").nullish(),
  "city": z.string().describe("The city name.").nullish(),
  "state": z.string().describe("The state name.").nullish(),
  "country": z.string().describe("The country name."),
});

const OrderPropertiesInput = z.object({
  "contactInformation": ContactDetailsInput.describe("The contact details."),
  "shippingAddress": AddressInput.describe("The shipping address.").nullish(),
  "shipmentType": z.string().describe(
    "ShipmentType of the order Known values: NotApplicable, ShippedToCustomer, SelfPickup.",
  ).nullish(),
});

const ContactDetailsCreate: z.ZodType = z.object({
  "contactPerson": z.string().nullish(),
  "companyName": z.string().nullish(),
  "phone": z.string().nullish(),
  "emailList": z.array(z.string()).nullish(),
});

const AddressCreate: z.ZodType = z.object({
  "addressLine1": z.string().nullish(),
  "addressLine2": z.string().nullish(),
  "addressLine3": z.string().nullish(),
  "postalCode": z.string().nullish(),
  "city": z.string().nullish(),
  "state": z.string().nullish(),
  "country": z.string().nullish(),
});

const OrderPropertiesCreate: z.ZodType = z.object({
  "contactInformation": ContactDetailsCreate.nullish(),
  "shippingAddress": AddressCreate.nullish(),
  "shipmentType": z.string().nullish(),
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

const ContactDetails = z.looseObject({
  "contactPerson": z.string().describe("The contact person name.").nullish(),
  "companyName": z.string().describe("The name of the company.").nullish(),
  "phone": z.string().describe("The phone number.").nullish(),
  "emailList": z.array(z.string()).describe("The email list.").nullish(),
});

const Address = z.looseObject({
  "addressLine1": z.string().describe("The address line1.").nullish(),
  "addressLine2": z.string().describe("The address line2.").nullish(),
  "addressLine3": z.string().describe("The address line3.").nullish(),
  "postalCode": z.string().describe("The postal code.").nullish(),
  "city": z.string().describe("The city name.").nullish(),
  "state": z.string().describe("The state name.").nullish(),
  "country": z.string().describe("The country name.").nullish(),
});

const TrackingInfo = z.looseObject({
  "serialNumber": z.string().describe(
    "Serial number of the device being tracked.",
  ).nullish(),
  "carrierName": z.string().describe(
    "Name of the carrier used in the delivery.",
  ).nullish(),
  "trackingId": z.string().describe("Tracking ID of the shipment.").nullish(),
  "trackingUrl": z.string().describe("Tracking URL of the shipment.").nullish(),
});

const OrderStatus = z.looseObject({
  "status": z.string().describe(
    "Status of the order as per the allowed status types.",
  ).nullish(),
  "updateDateTime": z.string().describe("Time of status update.").nullish(),
  "comments": z.string().describe("Comments related to this status change.")
    .nullish(),
  "trackingInformation": TrackingInfo.describe(
    "Tracking information related to the state in the ordering flow",
  ).nullish(),
  "additionalOrderDetails": z.record(z.string(), z.string().nullable())
    .describe(
      "Dictionary to hold generic information which is not stored\nby the already existing properties",
    ).nullish(),
});

const OrderProperties = z.looseObject({
  "orderId": z.string().describe("It specify the order resource id.").nullish(),
  "contactInformation": ContactDetails.describe("The contact details.")
    .nullish(),
  "shippingAddress": Address.describe("The shipping address.").nullish(),
  "currentStatus": OrderStatus.describe("Current status of the order.")
    .nullish(),
  "orderHistory": z.array(OrderStatus).describe(
    "List of status changes in the order.",
  ).nullish(),
  "serialNumber": z.string().describe("Serial number of the device.").nullish(),
  "deliveryTrackingInfo": z.array(TrackingInfo).describe(
    "Tracking information for the package delivered to the customer whether it has an original or a replacement device.",
  ).nullish(),
  "returnTrackingInfo": z.array(TrackingInfo).describe(
    "Tracking information for the package returned from the customer whether it has an original or a replacement device.",
  ).nullish(),
  "shipmentType": z.string().describe("ShipmentType of the order").nullish(),
});

const Order = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": OrderProperties.describe("The order properties.").nullish(),
  "kind": z.string().describe("It specify the order api version.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": OrderPropertiesCreate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "deviceName": z.string().describe("Path parameter deviceName.").optional(),
  "properties": OrderPropertiesInput.describe("The order properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/orders. Registered at `@swamp/azure/databoxedge/data-box-edge-device-order`. */
export const model = {
  type: "@swamp/azure/databoxedge/data-box-edge-device-order",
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
        "Microsoft.DataBoxEdge/dataBoxEdgeDevices/orders as last read from Azure",
      schema: Order,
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
        "A data-box-edge-device-order found by list, named from its ARM ID",
      schema: Order,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the data-box-edge-device-order, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a specific order by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-box-edge-device-order is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the order related to the device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-box-edge-device-order resources; each is stored as an item named from its ARM ID. Operations: listByDataBoxEdgeDevice.",
      arguments: z.object({
        listOperation: z.enum(["listByDataBoxEdgeDevice"]).default(
          "listByDataBoxEdgeDevice",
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
    "listDCAccessCode": {
      description: "Gets the DCAccess Code",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listDCAccessCode"],
          "listDCAccessCode",
          args,
          false,
        ),
    },
  },
};
