// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/edgeorder/order-item
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EdgeOrder/orderItems.
 *
 * Represents order item resource.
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/orderItems/{orderItemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/orderItems/{orderItemName}",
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
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/orderItems/{orderItemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/orderItems/{orderItemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/orderItems",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOrder/orderItems",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/orderItems/{orderItemName}/cancel",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "reason",
        "wire": "reason",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "returnOrderItem": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/orderItems/{orderItemName}/return",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "returnAddress",
        "wire": "returnAddress",
      },
      {
        "arg": "returnReason",
        "wire": "returnReason",
      },
      {
        "arg": "serviceTag",
        "wire": "serviceTag",
      },
      {
        "arg": "shippingBoxRequired",
        "wire": "shippingBoxRequired",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EdgeOrder",
    "resourceType": "orderItems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/orderItems/{orderItemName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "orderItemName": "name",
    },
    "knownApiVersions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-02-01",
        null,
      ],
      [
        "tags",
        "2021-12-01",
        null,
      ],
      [
        "location",
        "2021-12-01",
        null,
      ],
      [
        "properties",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.displayInfo",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.hierarchyInformation",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.hierarchyInformation.productFamilyName",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.hierarchyInformation.productLineName",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.hierarchyInformation.productName",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.hierarchyInformation.configurationName",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.hierarchyInformation.configurationIdDisplayName",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.parentProvisioningDetails",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.parentProvisioningDetails.quantity",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.parentProvisioningDetails.provisioningArmId",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.parentProvisioningDetails.provisioningEndPoint",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.parentProvisioningDetails.serialNumber",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.parentProvisioningDetails.vendorName",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.parentProvisioningDetails.readyToConnectArmId",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.parentProvisioningDetails.managementResourceArmId",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.parentProvisioningDetails.autoProvisioningStatus",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.parentProvisioningDetails.devicePresenceVerification",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].hierarchyInformation",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].hierarchyInformation.productFamilyName",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].hierarchyInformation.productLineName",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].hierarchyInformation.productName",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].hierarchyInformation.configurationName",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].hierarchyInformation.configurationIdDisplayName",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].quantity",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].provisioningDetails",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].provisioningDetails[].quantity",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].provisioningDetails[].provisioningArmId",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].provisioningDetails[].provisioningEndPoint",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].provisioningDetails[].serialNumber",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].provisioningDetails[].vendorName",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].provisioningDetails[].readyToConnectArmId",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].provisioningDetails[].managementResourceArmId",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].provisioningDetails[].autoProvisioningStatus",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.productDetails.optInAdditionalConfigurations[].provisioningDetails[].devicePresenceVerification",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.orderItemType",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.orderItemMode",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.siteDetails",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.siteDetails.siteId",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences.notificationPreferences",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences.notificationPreferences[].stageName",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences.notificationPreferences[].sendNotification",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences.transportPreferences",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences.transportPreferences.preferredShipmentType",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences.encryptionPreferences",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences.encryptionPreferences.doubleEncryptionStatus",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences.managementResourcePreferences",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences.managementResourcePreferences.preferredManagementResourceId",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences.termCommitmentPreferences",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences.termCommitmentPreferences.preferredTermCommitmentType",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.preferences.termCommitmentPreferences.preferredTermCommitmentDuration",
        "2024-02-01",
        null,
      ],
      [
        "properties.orderItemDetails.notificationEmailList",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.addressClassification",
        "2024-02-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.shippingAddress",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.shippingAddress.streetAddress1",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.shippingAddress.streetAddress2",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.shippingAddress.streetAddress3",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.shippingAddress.city",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.shippingAddress.stateOrProvince",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.shippingAddress.country",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.shippingAddress.postalCode",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.shippingAddress.zipExtendedCode",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.shippingAddress.companyName",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.shippingAddress.addressType",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.contactDetails",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.contactDetails.contactName",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.contactDetails.phone",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.contactDetails.phoneExtension",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.contactDetails.mobile",
        "2021-12-01",
        null,
      ],
      [
        "properties.addressDetails.forwardAddress.contactDetails.emailList",
        "2021-12-01",
        null,
      ],
      [
        "properties.orderId",
        "2021-12-01",
        null,
      ],
      [
        "identity",
        "2024-02-01",
        null,
      ],
      [
        "identity.type",
        "2024-02-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DisplayInfoInput: z.ZodType = z.object({});

const HierarchyInformationInput: z.ZodType = z.object({
  "productFamilyName": z.string().describe(
    "Represents product family name that uniquely identifies product family.",
  ).nullish(),
  "productLineName": z.string().describe(
    "Represents product line name that uniquely identifies product line.",
  ).nullish(),
  "productName": z.string().describe(
    "Represents product name that uniquely identifies product.",
  ).nullish(),
  "configurationName": z.string().describe(
    "Represents configuration name that uniquely identifies configuration.",
  ).nullish(),
  "configurationIdDisplayName": z.string().describe(
    "Represents Model Display Name.",
  ).nullish(),
});

const DevicePresenceVerificationDetailsInput: z.ZodType = z.object({});

const ProvisioningDetailsInput: z.ZodType = z.object({
  "quantity": z.number().int().describe("Quantity of the devices.").nullish(),
  "provisioningArmId": z.string().describe("Provisioning Resource Arm ID.")
    .nullish(),
  "provisioningEndPoint": z.string().describe("Provisioning End Point.")
    .nullish(),
  "serialNumber": z.string().describe("Serial Number for the Device.")
    .nullish(),
  "vendorName": z.string().describe(
    "Vendor Name for the Device , (for 1P devices - Microsoft).",
  ).nullish(),
  "readyToConnectArmId": z.string().describe("Arc Enabled Resource Arm id.")
    .nullish(),
  "managementResourceArmId": z.string().describe("Management Resource ArmId.")
    .nullish(),
  "autoProvisioningStatus": z.string().describe(
    "Auto Provisioning Details. Known values: Enabled, Disabled.",
  ).nullish(),
  "devicePresenceVerification": DevicePresenceVerificationDetailsInput.describe(
    "Proof of possession details.",
  ).nullish(),
});

const AdditionalConfigurationInput: z.ZodType = z.object({
  "hierarchyInformation": HierarchyInformationInput.describe(
    "Hierarchy of the product which uniquely identifies the configuration.",
  ),
  "quantity": z.number().int().describe("Quantity of the product."),
  "provisioningDetails": z.array(ProvisioningDetailsInput).describe(
    "List Provisioning Details for Devices in Additional Config.",
  ).nullish(),
});

const ProductDetailsInput: z.ZodType = z.object({
  "displayInfo": DisplayInfoInput.describe("Display details of the product.")
    .nullish(),
  "hierarchyInformation": HierarchyInformationInput.describe(
    "Hierarchy of the product which uniquely identifies the product.",
  ),
  "parentProvisioningDetails": ProvisioningDetailsInput.describe(
    "Device Provisioning Details for Parent.",
  ).nullish(),
  "optInAdditionalConfigurations": z.array(AdditionalConfigurationInput)
    .describe(
      "List of additional configurations customer wants in the order item apart from the ones included in the base configuration.",
    ).nullish(),
});

const SiteDetailsInput: z.ZodType = z.object({
  "siteId": z.string().describe("Unique Id, Identifying A Site."),
});

const NotificationPreferenceInput: z.ZodType = z.object({
  "stageName": z.string().describe(
    "Name of the stage. Known values: Shipped, Delivered.",
  ),
  "sendNotification": z.boolean().describe("Notification is required or not."),
});

const TransportPreferencesInput: z.ZodType = z.object({
  "preferredShipmentType": z.string().describe(
    "Indicates Shipment Logistics type that the customer preferred. Known values: CustomerManaged, MicrosoftManaged.",
  ),
});

const EncryptionPreferencesInput: z.ZodType = z.object({
  "doubleEncryptionStatus": z.string().describe(
    "Double encryption status as entered by the customer. It is compulsory to give this parameter if the 'Deny' or 'Disabled' policy is configured. Known values: Disabled, Enabled.",
  ).nullish(),
});

const ManagementResourcePreferencesInput: z.ZodType = z.object({
  "preferredManagementResourceId": z.string().describe(
    "Customer preferred Management resource ARM ID.",
  ).nullish(),
});

const TermCommitmentPreferencesInput: z.ZodType = z.object({
  "preferredTermCommitmentType": z.string().describe(
    "Term Commitment Type Known values: None, Trial, Timed.",
  ),
  "preferredTermCommitmentDuration": z.string().describe(
    "Customer preferred Term Duration.",
  ).nullish(),
});

const PreferencesInput: z.ZodType = z.object({
  "notificationPreferences": z.array(NotificationPreferenceInput).describe(
    "Notification preferences.",
  ).nullish(),
  "transportPreferences": TransportPreferencesInput.describe(
    "Preferences related to the shipment logistics of the order.",
  ).nullish(),
  "encryptionPreferences": EncryptionPreferencesInput.describe(
    "Preferences related to the Encryption.",
  ).nullish(),
  "managementResourcePreferences": ManagementResourcePreferencesInput.describe(
    "Preferences related to the Management resource.",
  ).nullish(),
  "termCommitmentPreferences": TermCommitmentPreferencesInput.describe(
    "Preferences related to the Term commitment.",
  ).nullish(),
});

const OrderItemDetailsInput: z.ZodType = z.object({
  "productDetails": ProductDetailsInput.describe("Represents product details."),
  "orderItemType": z.string().describe(
    "Order item type. Known values: Purchase, Rental, External.",
  ),
  "orderItemMode": z.string().describe(
    "Defines the mode of the Order item. Known values: Default, DoNotFulfill.",
  ).nullish(),
  "siteDetails": SiteDetailsInput.describe("Site Related Details.").nullish(),
  "preferences": PreferencesInput.describe("Customer notification Preferences.")
    .nullish(),
  "notificationEmailList": z.array(z.string()).describe(
    "Additional notification email list.",
  ).nullish(),
});

const ShippingAddressInput: z.ZodType = z.object({
  "streetAddress1": z.string().describe("Street Address line 1.").nullish(),
  "streetAddress2": z.string().describe("Street Address line 2.").nullish(),
  "streetAddress3": z.string().describe("Street Address line 3.").nullish(),
  "city": z.string().describe("Name of the City.").nullish(),
  "stateOrProvince": z.string().describe("Name of the State or Province.")
    .nullish(),
  "country": z.string().describe("Name of the Country."),
  "postalCode": z.string().describe("Postal code.").nullish(),
  "zipExtendedCode": z.string().describe("Extended Zip Code.").nullish(),
  "companyName": z.string().describe("Name of the company.").nullish(),
  "addressType": z.string().describe(
    "Type of address. Known values: None, Residential, Commercial.",
  ).nullish(),
});

const ContactDetailsInput: z.ZodType = z.object({
  "contactName": z.string().describe("Contact name of the person.").nullish(),
  "phone": z.string().describe("Phone number of the contact person.").nullish(),
  "phoneExtension": z.string().describe(
    "Phone extension number of the contact person.",
  ).nullish(),
  "mobile": z.string().describe("Mobile number of the contact person.")
    .nullish(),
  "emailList": z.array(z.string()).describe(
    "List of Email-ids to be notified about job progress.",
  ).nullish(),
});

const AddressPropertiesInput: z.ZodType = z.object({
  "addressClassification": z.string().describe(
    "Type of address based on its usage context. Known values: Shipping, Site.",
  ).nullish(),
  "shippingAddress": ShippingAddressInput.describe(
    "Shipping details for the address.",
  ).nullish(),
  "contactDetails": ContactDetailsInput.describe(
    "Contact details for the address.",
  ).nullish(),
});

const AddressDetailsInput: z.ZodType = z.object({
  "forwardAddress": AddressPropertiesInput.describe(
    "Customer address and contact details.",
  ),
});

const OrderItemPropertiesInput: z.ZodType = z.object({
  "orderItemDetails": OrderItemDetailsInput.describe(
    "Represents order item details.",
  ),
  "addressDetails": AddressDetailsInput.describe(
    "Represents shipping and return address for order item.",
  ).nullish(),
  "orderId": z.string().describe(
    "Id of the order to which order item belongs to.",
  ),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const ResourceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe("Identity type").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("User Assigned Identities").nullish(),
});

const DisplayInfoCreate: z.ZodType = z.object({});

const HierarchyInformationCreate: z.ZodType = z.object({
  "productFamilyName": z.string().nullish(),
  "productLineName": z.string().nullish(),
  "productName": z.string().nullish(),
  "configurationName": z.string().nullish(),
  "configurationIdDisplayName": z.string().nullish(),
});

const DevicePresenceVerificationDetailsCreate: z.ZodType = z.object({});

const ProvisioningDetailsCreate: z.ZodType = z.object({
  "quantity": z.number().int().nullish(),
  "provisioningArmId": z.string().nullish(),
  "provisioningEndPoint": z.string().nullish(),
  "serialNumber": z.string().nullish(),
  "vendorName": z.string().nullish(),
  "readyToConnectArmId": z.string().nullish(),
  "managementResourceArmId": z.string().nullish(),
  "autoProvisioningStatus": z.string().nullish(),
  "devicePresenceVerification": DevicePresenceVerificationDetailsCreate
    .nullish(),
});

const AdditionalConfigurationCreate: z.ZodType = z.object({
  "hierarchyInformation": HierarchyInformationCreate.nullish(),
  "quantity": z.number().int().nullish(),
  "provisioningDetails": z.array(ProvisioningDetailsCreate).nullish(),
});

const ProductDetailsCreate: z.ZodType = z.object({
  "displayInfo": DisplayInfoCreate.nullish(),
  "hierarchyInformation": HierarchyInformationCreate.nullish(),
  "parentProvisioningDetails": ProvisioningDetailsCreate.nullish(),
  "optInAdditionalConfigurations": z.array(AdditionalConfigurationCreate)
    .nullish(),
});

const SiteDetailsCreate: z.ZodType = z.object({
  "siteId": z.string().nullish(),
});

const NotificationPreferenceCreate: z.ZodType = z.object({
  "stageName": z.string().nullish(),
  "sendNotification": z.boolean().nullish(),
});

const TransportPreferencesCreate: z.ZodType = z.object({
  "preferredShipmentType": z.string().nullish(),
});

const EncryptionPreferencesCreate: z.ZodType = z.object({
  "doubleEncryptionStatus": z.string().nullish(),
});

const ManagementResourcePreferencesCreate: z.ZodType = z.object({
  "preferredManagementResourceId": z.string().nullish(),
});

const TermCommitmentPreferencesCreate: z.ZodType = z.object({
  "preferredTermCommitmentType": z.string().nullish(),
  "preferredTermCommitmentDuration": z.string().nullish(),
});

const PreferencesCreate: z.ZodType = z.object({
  "notificationPreferences": z.array(NotificationPreferenceCreate).nullish(),
  "transportPreferences": TransportPreferencesCreate.nullish(),
  "encryptionPreferences": EncryptionPreferencesCreate.nullish(),
  "managementResourcePreferences": ManagementResourcePreferencesCreate
    .nullish(),
  "termCommitmentPreferences": TermCommitmentPreferencesCreate.nullish(),
});

const OrderItemDetailsCreate: z.ZodType = z.object({
  "productDetails": ProductDetailsCreate.nullish(),
  "orderItemType": z.string().nullish(),
  "orderItemMode": z.string().nullish(),
  "siteDetails": SiteDetailsCreate.nullish(),
  "preferences": PreferencesCreate.nullish(),
  "notificationEmailList": z.array(z.string()).nullish(),
});

const ShippingAddressCreate: z.ZodType = z.object({
  "streetAddress1": z.string().nullish(),
  "streetAddress2": z.string().nullish(),
  "streetAddress3": z.string().nullish(),
  "city": z.string().nullish(),
  "stateOrProvince": z.string().nullish(),
  "country": z.string().nullish(),
  "postalCode": z.string().nullish(),
  "zipExtendedCode": z.string().nullish(),
  "companyName": z.string().nullish(),
  "addressType": z.string().nullish(),
});

const ContactDetailsCreate: z.ZodType = z.object({
  "contactName": z.string().nullish(),
  "phone": z.string().nullish(),
  "phoneExtension": z.string().nullish(),
  "mobile": z.string().nullish(),
  "emailList": z.array(z.string()).nullish(),
});

const AddressPropertiesCreate: z.ZodType = z.object({
  "addressClassification": z.string().nullish(),
  "shippingAddress": ShippingAddressCreate.nullish(),
  "contactDetails": ContactDetailsCreate.nullish(),
});

const AddressDetailsCreate: z.ZodType = z.object({
  "forwardAddress": AddressPropertiesCreate.nullish(),
});

const OrderItemPropertiesCreate: z.ZodType = z.object({
  "orderItemDetails": OrderItemDetailsCreate.nullish(),
  "addressDetails": AddressDetailsCreate.nullish(),
  "orderId": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ResourceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const ShippingAddressUpdate: z.ZodType = z.object({
  "streetAddress1": z.string().nullish(),
  "streetAddress2": z.string().nullish(),
  "streetAddress3": z.string().nullish(),
  "city": z.string().nullish(),
  "stateOrProvince": z.string().nullish(),
  "country": z.string().nullish(),
  "postalCode": z.string().nullish(),
  "zipExtendedCode": z.string().nullish(),
  "companyName": z.string().nullish(),
  "addressType": z.string().nullish(),
});

const ContactDetailsUpdate: z.ZodType = z.object({
  "contactName": z.string().nullish(),
  "phone": z.string().nullish(),
  "phoneExtension": z.string().nullish(),
  "mobile": z.string().nullish(),
  "emailList": z.array(z.string()).nullish(),
});

const AddressPropertiesUpdate: z.ZodType = z.object({
  "addressClassification": z.string().nullish(),
  "shippingAddress": ShippingAddressUpdate.nullish(),
  "contactDetails": ContactDetailsUpdate.nullish(),
});

const NotificationPreferenceUpdate: z.ZodType = z.object({
  "stageName": z.string().nullish(),
  "sendNotification": z.boolean().nullish(),
});

const TransportPreferencesUpdate: z.ZodType = z.object({
  "preferredShipmentType": z.string().nullish(),
});

const EncryptionPreferencesUpdate: z.ZodType = z.object({
  "doubleEncryptionStatus": z.string().nullish(),
});

const ManagementResourcePreferencesUpdate: z.ZodType = z.object({
  "preferredManagementResourceId": z.string().nullish(),
});

const TermCommitmentPreferencesUpdate: z.ZodType = z.object({
  "preferredTermCommitmentType": z.string().nullish(),
  "preferredTermCommitmentDuration": z.string().nullish(),
});

const PreferencesUpdate: z.ZodType = z.object({
  "notificationPreferences": z.array(NotificationPreferenceUpdate).nullish(),
  "transportPreferences": TransportPreferencesUpdate.nullish(),
  "encryptionPreferences": EncryptionPreferencesUpdate.nullish(),
  "managementResourcePreferences": ManagementResourcePreferencesUpdate
    .nullish(),
  "termCommitmentPreferences": TermCommitmentPreferencesUpdate.nullish(),
});

const DevicePresenceVerificationDetailsUpdate: z.ZodType = z.object({});

const ProvisioningDetailsUpdate: z.ZodType = z.object({
  "quantity": z.number().int().nullish(),
  "provisioningArmId": z.string().nullish(),
  "provisioningEndPoint": z.string().nullish(),
  "serialNumber": z.string().nullish(),
  "vendorName": z.string().nullish(),
  "readyToConnectArmId": z.string().nullish(),
  "managementResourceArmId": z.string().nullish(),
  "autoProvisioningStatus": z.string().nullish(),
  "devicePresenceVerification": DevicePresenceVerificationDetailsUpdate
    .nullish(),
});

const ProductDetailsUpdateParameterUpdate: z.ZodType = z.object({
  "parentProvisioningDetails": ProvisioningDetailsUpdate.nullish(),
});

const SiteDetailsUpdate: z.ZodType = z.object({
  "siteId": z.string().nullish(),
});

const OrderItemDetailsUpdateParameterUpdate: z.ZodType = z.object({
  "productDetails": ProductDetailsUpdateParameterUpdate.nullish(),
  "siteDetails": SiteDetailsUpdate.nullish(),
});

const OrderItemUpdatePropertiesUpdate: z.ZodType = z.object({
  "forwardAddress": AddressPropertiesUpdate.nullish(),
  "preferences": PreferencesUpdate.nullish(),
  "notificationEmailList": z.array(z.string()).nullish(),
  "orderItemDetails": OrderItemDetailsUpdateParameterUpdate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ResourceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const DisplayInfo: z.ZodType = z.looseObject({
  "productFamilyDisplayName": z.string().describe(
    "Product family display name.",
  ).nullish(),
  "configurationDisplayName": z.string().describe("Configuration display name.")
    .nullish(),
});

const HierarchyInformation: z.ZodType = z.looseObject({
  "productFamilyName": z.string().describe(
    "Represents product family name that uniquely identifies product family.",
  ).nullish(),
  "productLineName": z.string().describe(
    "Represents product line name that uniquely identifies product line.",
  ).nullish(),
  "productName": z.string().describe(
    "Represents product name that uniquely identifies product.",
  ).nullish(),
  "configurationName": z.string().describe(
    "Represents configuration name that uniquely identifies configuration.",
  ).nullish(),
  "configurationIdDisplayName": z.string().describe(
    "Represents Model Display Name.",
  ).nullish(),
});

const DevicePresenceVerificationDetails: z.ZodType = z.looseObject({
  "status": z.string().describe("Proof of possession status.").nullish(),
  "message": z.string().describe("Insights on current status.").nullish(),
});

const ProvisioningDetails: z.ZodType = z.looseObject({
  "quantity": z.number().int().describe("Quantity of the devices.").nullish(),
  "provisioningArmId": z.string().describe("Provisioning Resource Arm ID.")
    .nullish(),
  "provisioningEndPoint": z.string().describe("Provisioning End Point.")
    .nullish(),
  "serialNumber": z.string().describe("Serial Number for the Device.")
    .nullish(),
  "vendorName": z.string().describe(
    "Vendor Name for the Device , (for 1P devices - Microsoft).",
  ).nullish(),
  "readyToConnectArmId": z.string().describe("Arc Enabled Resource Arm id.")
    .nullish(),
  "managementResourceArmId": z.string().describe("Management Resource ArmId.")
    .nullish(),
  "uniqueDeviceIdentifier": z.string().describe("Unique Identity for a Device.")
    .nullish(),
  "autoProvisioningStatus": z.string().describe("Auto Provisioning Details.")
    .nullish(),
  "devicePresenceVerification": DevicePresenceVerificationDetails.describe(
    "Proof of possession details.",
  ).nullish(),
});

const DeviceDetails: z.ZodType = z.looseObject({
  "serialNumber": z.string().describe("Device serial number.").nullish(),
  "displaySerialNumber": z.string().describe(
    "Device serial number to be displayed.",
  ).nullish(),
  "managementResourceId": z.string().describe("Management Resource Id.")
    .nullish(),
  "managementResourceTenantId": z.string().describe(
    "Management Resource Tenant ID.",
  ).nullish(),
  "provisioningSupport": z.string().describe(
    "Determining nature of provisioning that the configuration supports.",
  ).nullish(),
  "provisioningDetails": ProvisioningDetails.describe(
    "Provisioning Details for the device.",
  ).nullish(),
});

const AdditionalConfiguration: z.ZodType = z.looseObject({
  "hierarchyInformation": HierarchyInformation.describe(
    "Hierarchy of the product which uniquely identifies the configuration.",
  ).nullish(),
  "quantity": z.number().int().describe("Quantity of the product.").nullish(),
  "provisioningDetails": z.array(ProvisioningDetails).describe(
    "List Provisioning Details for Devices in Additional Config.",
  ).nullish(),
});

const TermCommitmentInformation: z.ZodType = z.looseObject({
  "termCommitmentType": z.string().describe("Term Commitment Type").nullish(),
  "termCommitmentTypeDuration": z.string().describe(
    "Term Commitment Duration. Currently Supporting P365D, P1095D",
  ).nullish(),
  "pendingDaysForTerm": z.number().int().describe(
    "Number of Days Pending for Term Commitment",
  ).nullish(),
});

const ConfigurationDeviceDetails: z.ZodType = z.looseObject({
  "displayInfo": DisplayInfo.describe("Display details of the product.")
    .nullish(),
  "hierarchyInformation": HierarchyInformation.describe(
    "Hierarchy of the product which uniquely identifies the configuration.",
  ).nullish(),
  "quantity": z.number().int().describe("Quantity of the product.").nullish(),
  "identificationType": z.string().describe(
    "Identification type of the configuration.",
  ).nullish(),
  "deviceDetails": z.array(DeviceDetails).describe("List of device details.")
    .nullish(),
  "termCommitmentInformation": TermCommitmentInformation.describe(
    "Term Commitment Information of the Device.",
  ).nullish(),
});

const ProductDetails: z.ZodType = z.looseObject({
  "displayInfo": DisplayInfo.describe("Display details of the product.")
    .nullish(),
  "hierarchyInformation": HierarchyInformation.describe(
    "Hierarchy of the product which uniquely identifies the product.",
  ).nullish(),
  "productDoubleEncryptionStatus": z.string().describe(
    "Double encryption status of the configuration. Read-only field.",
  ).nullish(),
  "identificationType": z.string().describe(
    "Identification type of the configuration.",
  ).nullish(),
  "parentDeviceDetails": DeviceDetails.describe(
    "Device details of the parent configuration.",
  ).nullish(),
  "parentProvisioningDetails": ProvisioningDetails.describe(
    "Device Provisioning Details for Parent.",
  ).nullish(),
  "optInAdditionalConfigurations": z.array(AdditionalConfiguration).describe(
    "List of additional configurations customer wants in the order item apart from the ones included in the base configuration.",
  ).nullish(),
  "childConfigurationDeviceDetails": z.array(ConfigurationDeviceDetails)
    .describe(
      "Details of all child configurations that are part of the order item.",
    ).nullish(),
  "termCommitmentInformation": TermCommitmentInformation.describe(
    "Term Commitment Information of the Device.",
  ).nullish(),
});

const SiteDetails: z.ZodType = z.looseObject({
  "siteId": z.string().describe("Unique Id, Identifying A Site.").nullish(),
});

const StageDetails: z.ZodType = z.looseObject({
  "stageStatus": z.string().describe("Stage status.").nullish(),
  "stageName": z.string().describe("Stage name.").nullish(),
  "displayName": z.string().describe("Display name of the resource stage.")
    .nullish(),
  "startTime": z.string().describe("Stage start time.").nullish(),
});

const NotificationPreference: z.ZodType = z.looseObject({
  "stageName": z.string().describe("Name of the stage.").nullish(),
  "sendNotification": z.boolean().describe("Notification is required or not.")
    .nullish(),
});

const TransportPreferences: z.ZodType = z.looseObject({
  "preferredShipmentType": z.string().describe(
    "Indicates Shipment Logistics type that the customer preferred.",
  ).nullish(),
});

const EncryptionPreferences: z.ZodType = z.looseObject({
  "doubleEncryptionStatus": z.string().describe(
    "Double encryption status as entered by the customer. It is compulsory to give this parameter if the 'Deny' or 'Disabled' policy is configured.",
  ).nullish(),
});

const ManagementResourcePreferences: z.ZodType = z.looseObject({
  "preferredManagementResourceId": z.string().describe(
    "Customer preferred Management resource ARM ID.",
  ).nullish(),
});

const TermCommitmentPreferences: z.ZodType = z.looseObject({
  "preferredTermCommitmentType": z.string().describe("Term Commitment Type")
    .nullish(),
  "preferredTermCommitmentDuration": z.string().describe(
    "Customer preferred Term Duration.",
  ).nullish(),
});

const Preferences: z.ZodType = z.looseObject({
  "notificationPreferences": z.array(NotificationPreference).describe(
    "Notification preferences.",
  ).nullish(),
  "transportPreferences": TransportPreferences.describe(
    "Preferences related to the shipment logistics of the order.",
  ).nullish(),
  "encryptionPreferences": EncryptionPreferences.describe(
    "Preferences related to the Encryption.",
  ).nullish(),
  "managementResourcePreferences": ManagementResourcePreferences.describe(
    "Preferences related to the Management resource.",
  ).nullish(),
  "termCommitmentPreferences": TermCommitmentPreferences.describe(
    "Preferences related to the Term commitment.",
  ).nullish(),
});

const ForwardShippingDetails: z.ZodType = z.looseObject({
  "carrierName": z.string().describe("Name of the carrier.").nullish(),
  "carrierDisplayName": z.string().describe(
    "Carrier Name for display purpose. Not to be used for any processing.",
  ).nullish(),
  "trackingId": z.string().describe("TrackingId of the package.").nullish(),
  "trackingUrl": z.string().describe("TrackingUrl of the package.").nullish(),
});

const ReverseShippingDetails: z.ZodType = z.looseObject({
  "sasKeyForLabel": z.string().describe(
    "SAS key to download the reverse shipment label of the package.",
  ).nullish(),
  "carrierName": z.string().describe("Name of the carrier.").nullish(),
  "carrierDisplayName": z.string().describe(
    "Carrier Name for display purpose. Not to be used for any processing.",
  ).nullish(),
  "trackingId": z.string().describe("TrackingId of the package.").nullish(),
  "trackingUrl": z.string().describe("TrackingUrl of the package.").nullish(),
});

const ResourceProviderDetails: z.ZodType = z.looseObject({
  "resourceProviderNamespace": z.string().describe(
    "Resource provider namespace.",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const OrderItemDetails: z.ZodType = z.looseObject({
  "productDetails": ProductDetails.describe("Represents product details.")
    .nullish(),
  "orderItemType": z.string().describe("Order item type.").nullish(),
  "orderItemMode": z.string().describe("Defines the mode of the Order item.")
    .nullish(),
  "siteDetails": SiteDetails.describe("Site Related Details.").nullish(),
  "currentStage": StageDetails.describe("Current Order item Status.").nullish(),
  "orderItemStageHistory": z.array(StageDetails).describe(
    "Order item status history.",
  ).nullish(),
  "preferences": Preferences.describe("Customer notification Preferences.")
    .nullish(),
  "forwardShippingDetails": ForwardShippingDetails.describe(
    "Forward Package Shipping details.",
  ).nullish(),
  "reverseShippingDetails": ReverseShippingDetails.describe(
    "Reverse Package Shipping details.",
  ).nullish(),
  "notificationEmailList": z.array(z.string()).describe(
    "Additional notification email list.",
  ).nullish(),
  "cancellationReason": z.string().describe("Cancellation reason.").nullish(),
  "cancellationStatus": z.string().describe(
    "Describes whether the order item is cancellable or not.",
  ).nullish(),
  "deletionStatus": z.string().describe(
    "Describes whether the order item is deletable or not.",
  ).nullish(),
  "returnReason": z.string().describe("Return reason.").nullish(),
  "returnStatus": z.string().describe(
    "Describes whether the order item is returnable or not.",
  ).nullish(),
  "managementRpDetailsList": z.array(ResourceProviderDetails).describe(
    "List of parent RP details supported for configuration.",
  ).nullish(),
  "error": ErrorDetail.describe("Top level error for the job.").nullish(),
});

const ShippingAddress: z.ZodType = z.looseObject({
  "streetAddress1": z.string().describe("Street Address line 1.").nullish(),
  "streetAddress2": z.string().describe("Street Address line 2.").nullish(),
  "streetAddress3": z.string().describe("Street Address line 3.").nullish(),
  "city": z.string().describe("Name of the City.").nullish(),
  "stateOrProvince": z.string().describe("Name of the State or Province.")
    .nullish(),
  "country": z.string().describe("Name of the Country.").nullish(),
  "postalCode": z.string().describe("Postal code.").nullish(),
  "zipExtendedCode": z.string().describe("Extended Zip Code.").nullish(),
  "companyName": z.string().describe("Name of the company.").nullish(),
  "addressType": z.string().describe("Type of address.").nullish(),
});

const ContactDetails: z.ZodType = z.looseObject({
  "contactName": z.string().describe("Contact name of the person.").nullish(),
  "phone": z.string().describe("Phone number of the contact person.").nullish(),
  "phoneExtension": z.string().describe(
    "Phone extension number of the contact person.",
  ).nullish(),
  "mobile": z.string().describe("Mobile number of the contact person.")
    .nullish(),
  "emailList": z.array(z.string()).describe(
    "List of Email-ids to be notified about job progress.",
  ).nullish(),
});

const AddressProperties: z.ZodType = z.looseObject({
  "addressClassification": z.string().describe(
    "Type of address based on its usage context.",
  ).nullish(),
  "shippingAddress": ShippingAddress.describe(
    "Shipping details for the address.",
  ).nullish(),
  "contactDetails": ContactDetails.describe("Contact details for the address.")
    .nullish(),
  "addressValidationStatus": z.string().describe(
    "Status of address validation.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state").nullish(),
});

const AddressDetails: z.ZodType = z.looseObject({
  "forwardAddress": AddressProperties.describe(
    "Customer address and contact details.",
  ).nullish(),
  "returnAddress": AddressProperties.describe("Return shipping address.")
    .nullish(),
});

const OrderItemProperties: z.ZodType = z.looseObject({
  "orderItemDetails": OrderItemDetails.describe(
    "Represents order item details.",
  ).nullish(),
  "addressDetails": AddressDetails.describe(
    "Represents shipping and return address for order item.",
  ).nullish(),
  "startTime": z.string().describe("Start time of order item.").nullish(),
  "orderId": z.string().describe(
    "Id of the order to which order item belongs to.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state").nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ResourceIdentity: z.ZodType = z.looseObject({
  "type": z.string().describe("Identity type").nullish(),
  "principalId": z.string().describe("Service Principal Id backing the Msi")
    .nullish(),
  "tenantId": z.string().describe("Home Tenant Id").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("User Assigned Identities").nullish(),
});

const OrderItemResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the order item.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": OrderItemProperties.describe("Order item properties.")
    .nullish(),
  "identity": ResourceIdentity.describe("Msi identity of the resource")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": OrderItemPropertiesCreate.nullish(),
  "identity": ResourceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": OrderItemUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ResourceIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "name": z.string().describe(
    "Name of the order-item (path parameter orderItemName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "orderItemDetails": z.object({
      "productDetails": z.object({
        "displayInfo": DisplayInfoInput.describe(
          "Display details of the product.",
        ).nullish(),
        "hierarchyInformation": HierarchyInformationInput.describe(
          "Hierarchy of the product which uniquely identifies the product.",
        ).nullish(),
        "parentProvisioningDetails": ProvisioningDetailsInput.describe(
          "Device Provisioning Details for Parent.",
        ).nullish(),
        "optInAdditionalConfigurations": z.array(AdditionalConfigurationInput)
          .describe(
            "List of additional configurations customer wants in the order item apart from the ones included in the base configuration.",
          ).nullish(),
      }).describe("Represents product details.").nullish(),
      "orderItemType": z.string().describe(
        "Order item type. Known values: Purchase, Rental, External.",
      ).nullish(),
      "orderItemMode": z.string().describe(
        "Defines the mode of the Order item. Known values: Default, DoNotFulfill.",
      ).nullish(),
      "siteDetails": SiteDetailsInput.describe("Site Related Details.")
        .nullish(),
      "preferences": PreferencesInput.describe(
        "Customer notification Preferences.",
      ).nullish(),
      "notificationEmailList": z.array(z.string()).describe(
        "Additional notification email list.",
      ).nullish(),
    }).describe("Represents order item details.").nullish(),
    "addressDetails": AddressDetailsInput.describe(
      "Represents shipping and return address for order item.",
    ).nullish(),
    "orderId": z.string().describe(
      "Id of the order to which order item belongs to.",
    ).nullish(),
    "forwardAddress": AddressPropertiesInput.describe(
      "Updates forward shipping address and contact details.",
    ).nullish(),
    "preferences": PreferencesInput.describe("Customer preference.").nullish(),
    "notificationEmailList": z.array(z.string()).describe(
      "Additional notification email list.",
    ).nullish(),
  }).describe("Order item properties.").nullish(),
  "identity": ResourceIdentityInput.describe("Msi identity of the resource")
    .nullish(),
});

/** Swamp extension model for Microsoft.EdgeOrder/orderItems. Registered at `@swamp/azure/edgeorder/order-item`. */
export const model = {
  type: "@swamp/azure/edgeorder/order-item",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.EdgeOrder/orderItems as last read from Azure",
      schema: OrderItemResource,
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
      description: "A order-item found by list, named from its ARM ID",
      schema: OrderItemResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the order-item, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an order item.",
      arguments: z.object({
        "$expand": z.string().describe(
          "$expand is supported on parent device details, device details, forward shipping details and reverse shipping details parameters. Each of these can be provided as a comma separated list. Parent Device Details for order item provides details on the devices of the product, Device Details for order item provides details on the devices of the child configurations of the product, Forward and Reverse Shipping details provide forward and reverse shipping details respectively.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the order-item is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "$expand is supported on parent device details, device details, forward shipping details and reverse shipping details parameters. Each of these can be provided as a comma separated list. Parent Device Details for order item provides details on the devices of the product, Device Details for order item provides details on the devices of the child configurations of the product, Forward and Reverse Shipping details provide forward and reverse shipping details respectively.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the properties of an existing order item.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "Defines the If-Match condition. The patch will be performed only if the ETag of the order on the server matches this value.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an order item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List order-item resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "$filter is supported to filter based on order id and order Item Type. Filter supports only equals operation.",
        ).optional(),
        "$expand": z.string().describe(
          "$expand is supported on parent device details, device details, forward shipping details and reverse shipping details parameters. Each of these can be provided as a comma separated list. Parent Device Details for order item provides details on the devices of the product, Device Details for order item provides details on the devices of the child configurations of the product, Forward and Reverse Shipping details provide forward and reverse shipping details respectively.",
        ).optional(),
        "$skipToken": z.string().describe(
          "$skipToken is supported on Get list of order items, which provides the next page in the list of order items.",
        ).optional(),
        "$top": z.number().int().describe(
          "$top is supported on fetching list of resources. $top=10 means that the first 10 items in the list will be returned to the API caller.",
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
    "cancel": {
      description: "Cancel order item.",
      arguments: z.object({
        "reason": z.string().describe("Reason for cancellation.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "returnOrderItem": {
      description: "Return order item.",
      arguments: z.object({
        "returnAddress": AddressPropertiesInput.describe(
          "Customer return address.",
        ).nullish(),
        "returnReason": z.string().describe("Return Reason.").nullish(),
        "serviceTag": z.string().describe(
          "Service tag (located on the bottom-right corner of the device).",
        ).nullish(),
        "shippingBoxRequired": z.boolean().describe("Shipping Box required.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["returnOrderItem"],
          "returnOrderItem",
          args,
          true,
        ),
    },
  },
};
