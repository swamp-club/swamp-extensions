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

// Auto-generated extension model for @swamp/azure/databox/job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBox/jobs.
 *
 * Job Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/jobs/{jobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
      "2025-02-01",
      "2024-03-01-preview",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-03-01",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01",
      "2021-12-01",
      "2021-08-01-preview",
      "2021-05-01",
      "2021-03-01",
      "2020-11-01",
      "2020-04-01",
      "2019-09-01",
      "2018-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/jobs/{jobName}",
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
      "2025-07-01",
      "2025-02-01",
      "2024-03-01-preview",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-03-01",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01",
      "2021-12-01",
      "2021-08-01-preview",
      "2021-05-01",
      "2021-03-01",
      "2020-11-01",
      "2020-04-01",
      "2019-09-01",
      "2018-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/jobs/{jobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
      "2025-02-01",
      "2024-03-01-preview",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-03-01",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01",
      "2021-12-01",
      "2021-08-01-preview",
      "2021-05-01",
      "2021-03-01",
      "2020-11-01",
      "2020-04-01",
      "2019-09-01",
      "2018-01-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/jobs/{jobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-07-01",
      "2025-02-01",
      "2024-03-01-preview",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-03-01",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01",
      "2021-12-01",
      "2021-08-01-preview",
      "2021-05-01",
      "2021-03-01",
      "2020-11-01",
      "2020-04-01",
      "2019-09-01",
      "2018-01-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/jobs",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
      "2025-02-01",
      "2024-03-01-preview",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-03-01",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01",
      "2021-12-01",
      "2021-08-01-preview",
      "2021-05-01",
      "2021-03-01",
      "2020-11-01",
      "2020-04-01",
      "2019-09-01",
      "2018-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.DataBox/jobs",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
      "2025-02-01",
      "2024-03-01-preview",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-03-01",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01",
      "2021-12-01",
      "2021-08-01-preview",
      "2021-05-01",
      "2021-03-01",
      "2020-11-01",
      "2020-04-01",
      "2019-09-01",
      "2018-01-01",
    ],
  },
  "bookShipmentPickUp": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/jobs/{jobName}/bookShipmentPickUp",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "shipmentLocation",
        "wire": "shipmentLocation",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
      "2025-02-01",
      "2024-03-01-preview",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-03-01",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01",
      "2021-12-01",
      "2021-08-01-preview",
      "2021-05-01",
      "2021-03-01",
      "2020-11-01",
      "2020-04-01",
      "2019-09-01",
      "2018-01-01",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/jobs/{jobName}/cancel",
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
      "2025-07-01",
      "2025-02-01",
      "2024-03-01-preview",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-03-01",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01",
      "2021-12-01",
      "2021-08-01-preview",
      "2021-05-01",
      "2021-03-01",
      "2020-11-01",
      "2020-04-01",
      "2019-09-01",
      "2018-01-01",
    ],
  },
  "listCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/jobs/{jobName}/listCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
      "2025-02-01",
      "2024-03-01-preview",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-03-01",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01",
      "2021-12-01",
      "2021-08-01-preview",
      "2021-05-01",
      "2021-03-01",
      "2020-11-01",
      "2020-04-01",
      "2019-09-01",
      "2018-01-01",
    ],
  },
  "markDevicesShipped": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/jobs/{jobName}/markDevicesShipped",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "deliverToDcPackageDetails",
        "wire": "deliverToDcPackageDetails",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-07-01",
      "2025-02-01",
      "2024-03-01-preview",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-03-01",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01",
      "2021-12-01",
      "2021-08-01-preview",
    ],
  },
  "mitigate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/jobs/{jobName}/mitigate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "customerResolutionCode",
        "wire": "customerResolutionCode",
      },
      {
        "arg": "serialNumberCustomerResolutionMap",
        "wire": "serialNumberCustomerResolutionMap",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-01",
      "2024-03-01-preview",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-03-01",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01",
      "2021-12-01",
      "2021-08-01-preview",
      "2021-05-01",
      "2021-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataBox",
    "resourceType": "jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/jobs/{jobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "jobName": "name",
    },
    "knownApiVersions": [
      "2025-07-01",
      "2025-02-01",
      "2024-03-01-preview",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-03-01",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-02-01",
      "2021-12-01",
      "2021-08-01-preview",
      "2021-05-01",
      "2021-03-01",
      "2020-11-01",
      "2020-04-01",
      "2019-09-01",
      "2018-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01",
        null,
      ],
      [
        "properties.transferType",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.shippingAddress.skipAddressValidation",
        "2022-12-01",
        null,
      ],
      [
        "properties.details.shippingAddress.taxIdentificationNumber",
        "2022-12-01",
        null,
      ],
      [
        "properties.details.dataImportDetails",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataImportDetails[].accountDetails",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataImportDetails[].accountDetails.dataAccountType",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataImportDetails[].accountDetails.sharePassword",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataImportDetails[].logCollectionLevel",
        "2021-12-01",
        null,
      ],
      [
        "properties.details.dataExportDetails",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferConfigurationType",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include.dataAccountType",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include.blobFilterDetails",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include.blobFilterDetails.blobPrefixList",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include.blobFilterDetails.blobPathList",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include.blobFilterDetails.containerList",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include.azureFileFilterDetails",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include.azureFileFilterDetails.filePrefixList",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include.azureFileFilterDetails.filePathList",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include.azureFileFilterDetails.fileShareList",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include.filterFileDetails",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include.filterFileDetails[].filterFileType",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferFilterDetails.include.filterFileDetails[].filterFilePath",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferAllDetails",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferAllDetails.include",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferAllDetails.include.dataAccountType",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferAllDetails.include.transferAllBlobs",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].transferConfiguration.transferAllDetails.include.transferAllFiles",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].logCollectionLevel",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].accountDetails",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].accountDetails.dataAccountType",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.dataExportDetails[].accountDetails.sharePassword",
        "2020-04-01",
        null,
      ],
      [
        "properties.details.preferences.transportPreferences",
        "2019-09-01",
        null,
      ],
      [
        "properties.details.preferences.transportPreferences.preferredShipmentType",
        "2019-09-01",
        null,
      ],
      [
        "properties.details.preferences.reverseTransportPreferences",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.preferences.reverseTransportPreferences.preferredShipmentType",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.preferences.encryptionPreferences",
        "2020-11-01",
        null,
      ],
      [
        "properties.details.preferences.encryptionPreferences.doubleEncryption",
        "2020-11-01",
        null,
      ],
      [
        "properties.details.preferences.encryptionPreferences.hardwareEncryption",
        "2022-12-01",
        null,
      ],
      [
        "properties.details.preferences.storageAccountAccessTierPreferences",
        "2021-12-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.contactDetails",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.contactDetails.contactName",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.contactDetails.phone",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.contactDetails.phoneExtension",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.contactDetails.mobile",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress.streetAddress1",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress.streetAddress2",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress.streetAddress3",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress.city",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress.stateOrProvince",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress.country",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress.postalCode",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress.zipExtendedCode",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress.companyName",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress.addressType",
        "2022-09-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress.skipAddressValidation",
        "2022-12-01",
        null,
      ],
      [
        "properties.details.reverseShippingDetails.shippingAddress.taxIdentificationNumber",
        "2022-12-01",
        null,
      ],
      [
        "properties.details.keyEncryptionKey",
        "2020-11-01",
        null,
      ],
      [
        "properties.details.keyEncryptionKey.kekType",
        "2020-11-01",
        null,
      ],
      [
        "properties.details.keyEncryptionKey.identityProperties",
        "2020-11-01",
        null,
      ],
      [
        "properties.details.keyEncryptionKey.identityProperties.type",
        "2020-11-01",
        null,
      ],
      [
        "properties.details.keyEncryptionKey.identityProperties.userAssigned",
        "2020-11-01",
        null,
      ],
      [
        "properties.details.keyEncryptionKey.identityProperties.userAssigned.resourceId",
        "2020-11-01",
        null,
      ],
      [
        "properties.details.keyEncryptionKey.kekUrl",
        "2020-11-01",
        null,
      ],
      [
        "properties.details.keyEncryptionKey.kekVaultResourceID",
        "2020-11-01",
        null,
      ],
      [
        "properties.deliveryType",
        "2019-09-01",
        null,
      ],
      [
        "properties.deliveryInfo",
        "2019-09-01",
        null,
      ],
      [
        "properties.deliveryInfo.scheduledDateTime",
        "2019-09-01",
        null,
      ],
      [
        "sku.model",
        "2025-02-01",
        null,
      ],
      [
        "identity",
        "2020-04-01",
        null,
      ],
      [
        "identity.type",
        "2020-04-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2020-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NotificationPreferenceInput: z.ZodType = z.object({
  "stageName": z.string().describe(
    "Name of the stage. Known values: DevicePrepared, Dispatched, Delivered, PickedUp, AtAzureDC, DataCopy, Created, ShippedToCustomer.",
  ),
  "sendNotification": z.boolean().describe("Notification is required or not."),
});

const ContactDetailsInput: z.ZodType = z.object({
  "contactName": z.string().describe("Contact name of the person."),
  "phone": z.string().describe("Phone number of the contact person."),
  "phoneExtension": z.string().describe(
    "Phone extension number of the contact person.",
  ).nullish(),
  "mobile": z.string().describe("Mobile number of the contact person.")
    .nullish(),
  "emailList": z.array(z.string()).describe(
    "List of Email-ids to be notified about job progress.",
  ),
  "notificationPreference": z.array(NotificationPreferenceInput).describe(
    "Notification preference for a job stage.",
  ).nullish(),
});

const ShippingAddressInput: z.ZodType = z.object({
  "streetAddress1": z.string().describe("Street Address line 1."),
  "streetAddress2": z.string().describe("Street Address line 2.").nullish(),
  "streetAddress3": z.string().describe("Street Address line 3.").nullish(),
  "city": z.string().describe("Name of the City.").nullish(),
  "stateOrProvince": z.string().describe("Name of the State or Province.")
    .nullish(),
  "country": z.string().describe("Name of the Country."),
  "postalCode": z.string().describe("Postal code.").nullish(),
  "zipExtendedCode": z.string().describe("Extended Zip Code.").nullish(),
  "companyName": z.string().describe("Name of the company.").nullish(),
  "addressType": z.enum(["None", "Residential", "Commercial"]).describe(
    "Type of address.",
  ).nullish(),
  "skipAddressValidation": z.boolean().describe(
    "Flag to indicate if customer has chosen to skip default address validation",
  ).nullish(),
  "taxIdentificationNumber": z.string().describe("Tax Identification Number")
    .nullish(),
});

const DataAccountDetailsInput: z.ZodType = z.looseObject({
  "dataAccountType": z.enum(["StorageAccount", "ManagedDisk"]).describe(
    "Account Type of the data to be transferred.",
  ),
  "sharePassword": z.string().meta({ sensitive: true }).describe(
    "Password for all the shares to be created on the device. Should not be passed for TransferType:ExportFromAzure jobs. If this is not passed, the service will generate password itself. This will not be returned in Get Call. Password Requirements :  Password must be minimum of 12 and maximum of 64 characters. Password must have at least one uppercase alphabet, one number and one special character. Password cannot have the following characters : IilLoO0 Password can have only alphabets, numbers and these characters : @#\\-$%^!+=;:_()]+ Set at create; cannot change.",
  ).nullish(),
});

const DataImportDetailsInput: z.ZodType = z.object({
  "accountDetails": DataAccountDetailsInput.describe(
    "Account details of the data to be transferred",
  ),
  "logCollectionLevel": z.enum(["Error", "Verbose"]).describe(
    "Level of the logs to be collected.",
  ).nullish(),
});

const BlobFilterDetailsInput: z.ZodType = z.object({
  "blobPrefixList": z.array(z.string()).describe(
    "Prefix list of the Azure blobs to be transferred.",
  ).nullish(),
  "blobPathList": z.array(z.string()).describe(
    "List of full path of the blobs to be transferred.",
  ).nullish(),
  "containerList": z.array(z.string()).describe(
    "List of blob containers to be transferred.",
  ).nullish(),
});

const AzureFileFilterDetailsInput: z.ZodType = z.object({
  "filePrefixList": z.array(z.string()).describe(
    "Prefix list of the Azure files to be transferred.",
  ).nullish(),
  "filePathList": z.array(z.string()).describe(
    "List of full path of the files to be transferred.",
  ).nullish(),
  "fileShareList": z.array(z.string()).describe(
    "List of file shares to be transferred.",
  ).nullish(),
});

const FilterFileDetailsInput: z.ZodType = z.object({
  "filterFileType": z.enum(["AzureBlob", "AzureFile"]).describe(
    "Type of the filter file.",
  ),
  "filterFilePath": z.string().describe(
    "Path of the file that contains the details of all items to transfer.",
  ),
});

const TransferFilterDetailsInput: z.ZodType = z.object({
  "dataAccountType": z.enum(["StorageAccount", "ManagedDisk"]).describe(
    "Type of the account of data.",
  ),
  "blobFilterDetails": BlobFilterDetailsInput.describe(
    "Filter details to transfer blobs.",
  ).nullish(),
  "azureFileFilterDetails": AzureFileFilterDetailsInput.describe(
    "Filter details to transfer Azure files.",
  ).nullish(),
  "filterFileDetails": z.array(FilterFileDetailsInput).describe(
    "Details of the filter files to be used for data transfer.",
  ).nullish(),
});

const TransferConfigurationTransferFilterDetailsInput: z.ZodType = z.object({
  "include": TransferFilterDetailsInput.describe(
    "Details of the filtering the transfer of data.",
  ).nullish(),
});

const TransferAllDetailsInput: z.ZodType = z.object({
  "dataAccountType": z.enum(["StorageAccount", "ManagedDisk"]).describe(
    "Type of the account of data",
  ),
  "transferAllBlobs": z.boolean().describe(
    "To indicate if all Azure blobs have to be transferred",
  ).nullish(),
  "transferAllFiles": z.boolean().describe(
    "To indicate if all Azure Files have to be transferred",
  ).nullish(),
});

const TransferConfigurationTransferAllDetailsInput: z.ZodType = z.object({
  "include": TransferAllDetailsInput.describe("Details to transfer all data.")
    .nullish(),
});

const TransferConfigurationInput: z.ZodType = z.object({
  "transferConfigurationType": z.enum(["TransferAll", "TransferUsingFilter"])
    .describe("Type of the configuration for transfer."),
  "transferFilterDetails": TransferConfigurationTransferFilterDetailsInput
    .describe(
      "Map of filter type and the details to filter. This field is required only if the TransferConfigurationType is given as TransferUsingFilter.",
    ).nullish(),
  "transferAllDetails": TransferConfigurationTransferAllDetailsInput.describe(
    "Map of filter type and the details to transfer all data. This field is required only if the TransferConfigurationType is given as TransferAll",
  ).nullish(),
});

const DataExportDetailsInput: z.ZodType = z.object({
  "transferConfiguration": TransferConfigurationInput.describe(
    "Configuration for the data transfer.",
  ),
  "logCollectionLevel": z.enum(["Error", "Verbose"]).describe(
    "Level of the logs to be collected.",
  ).nullish(),
  "accountDetails": DataAccountDetailsInput.describe(
    "Account details of the data to be transferred",
  ),
});

const TransportPreferencesInput: z.ZodType = z.object({
  "preferredShipmentType": z.enum(["CustomerManaged", "MicrosoftManaged"])
    .describe("Indicates Shipment Logistics type that the customer preferred."),
});

const EncryptionPreferencesInput: z.ZodType = z.object({
  "doubleEncryption": z.enum(["Enabled", "Disabled"]).describe(
    "Defines secondary layer of software-based encryption enablement.",
  ).nullish(),
  "hardwareEncryption": z.enum(["Enabled", "Disabled"]).describe(
    "Defines Hardware level encryption (Only for disk)",
  ).nullish(),
});

const PreferencesInput: z.ZodType = z.object({
  "preferredDataCenterRegion": z.array(z.string()).describe(
    "Preferred data center region.",
  ).nullish(),
  "transportPreferences": TransportPreferencesInput.describe(
    "Preferences related to the shipment logistics of the sku.",
  ).nullish(),
  "reverseTransportPreferences": TransportPreferencesInput.describe(
    "Optional Preferences related to the reverse shipment logistics of the sku.",
  ).nullish(),
  "encryptionPreferences": EncryptionPreferencesInput.describe(
    "Preferences related to the Encryption.",
  ).nullish(),
  "storageAccountAccessTierPreferences": z.array(z.literal("Archive")).describe(
    "Preferences related to the Access Tier of storage accounts.",
  ).nullish(),
});

const ContactInfoInput: z.ZodType = z.object({
  "contactName": z.string().describe("Contact name of the person."),
  "phone": z.string().describe("Phone number of the contact person."),
  "phoneExtension": z.string().describe(
    "Phone extension number of the contact person.",
  ).nullish(),
  "mobile": z.string().describe("Mobile number of the contact person.")
    .nullish(),
});

const ReverseShippingDetailsInput: z.ZodType = z.object({
  "contactDetails": ContactInfoInput.describe("Contact Info.").nullish(),
  "shippingAddress": ShippingAddressInput.describe(
    "Shipping address where customer wishes to receive the device.",
  ).nullish(),
});

const UserAssignedPropertiesInput: z.ZodType = z.object({
  "resourceId": z.string().describe(
    "Arm resource id for user assigned identity to be used to fetch MSI token.",
  ).nullish(),
});

const IdentityPropertiesInput: z.ZodType = z.object({
  "type": z.string().describe("Managed service identity type.").nullish(),
  "userAssigned": UserAssignedPropertiesInput.describe(
    "User assigned identity properties.",
  ).nullish(),
});

const KeyEncryptionKeyInput: z.ZodType = z.object({
  "kekType": z.enum(["MicrosoftManaged", "CustomerManaged"]).describe(
    "Type of encryption key used for key encryption.",
  ),
  "identityProperties": IdentityPropertiesInput.describe(
    "Managed identity properties used for key encryption.",
  ).nullish(),
  "kekUrl": z.string().describe(
    "Key encryption key. It is required in case of Customer managed KekType.",
  ).nullish(),
  "kekVaultResourceID": z.string().describe(
    "Kek vault resource id. It is required in case of Customer managed KekType.",
  ).nullish(),
});

const ImportDiskDetailsInput: z.ZodType = z.object({
  "manifestFile": z.string().describe(
    "The relative path of the manifest file on the disk.",
  ),
  "manifestHash": z.string().describe(
    "The Base16-encoded MD5 hash of the manifest file on the disk.",
  ),
  "bitLockerKey": z.string().meta({ sensitive: true }).describe(
    "BitLocker key used to encrypt the disk.",
  ),
});

const PackageCarrierDetailsInput: z.ZodType = z.object({
  "carrierAccountNumber": z.string().meta({ sensitive: true }).describe(
    "Carrier Account Number of customer for customer disk.",
  ).nullish(),
  "carrierName": z.string().describe("Name of the carrier.").nullish(),
  "trackingId": z.string().describe("Tracking Id of shipment.").nullish(),
});

const JobDeliveryInfoInput: z.ZodType = z.object({
  "scheduledDateTime": z.string().describe("Scheduled date time.").nullish(),
});

const SkuInput: z.ZodType = z.object({
  "name": z.enum([
    "DataBox",
    "DataBoxDisk",
    "DataBoxHeavy",
    "DataBoxCustomerDisk",
  ]).describe("The sku name."),
  "displayName": z.string().describe("The display name of the sku.").nullish(),
  "family": z.string().describe("The sku family.").nullish(),
  "model": z.enum([
    "DataBox",
    "DataBoxDisk",
    "DataBoxHeavy",
    "DataBoxCustomerDisk",
    "AzureDataBox120",
    "AzureDataBox525",
  ]).describe(
    "The customer friendly name of the combination of version and capacity of the device. This field is necessary only at the time of ordering the newer generation device i.e. AzureDataBox120 and AzureDataBox525 as of Feb/2025",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const ResourceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe("Identity type").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe("User Assigned Identities").nullish(),
});

const NotificationPreferenceCreate: z.ZodType = z.object({
  "stageName": z.string().nullish(),
  "sendNotification": z.boolean().nullish(),
});

const ContactDetailsCreate: z.ZodType = z.object({
  "contactName": z.string().nullish(),
  "phone": z.string().nullish(),
  "phoneExtension": z.string().nullish(),
  "mobile": z.string().nullish(),
  "emailList": z.array(z.string()).nullish(),
  "notificationPreference": z.array(NotificationPreferenceCreate).nullish(),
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
  "skipAddressValidation": z.boolean().nullish(),
  "taxIdentificationNumber": z.string().nullish(),
});

const ManagedDiskDetailsCreate: z.ZodType = z.object({
  "dataAccountType": z.literal("ManagedDisk"),
  "sharePassword": z.string().nullish(),
  "resourceGroupId": z.string().nullish(),
  "stagingStorageAccountId": z.string().nullish(),
});

const StorageAccountDetailsCreate: z.ZodType = z.object({
  "dataAccountType": z.literal("StorageAccount"),
  "sharePassword": z.string().nullish(),
  "storageAccountId": z.string().nullish(),
});

const DataAccountDetailsCreate: z.ZodType = z.union([
  ManagedDiskDetailsCreate,
  StorageAccountDetailsCreate,
  z.object({
    "dataAccountType": z.string().nullish(),
    "sharePassword": z.string().nullish(),
  }),
]);

const DataImportDetailsCreate: z.ZodType = z.object({
  "accountDetails": DataAccountDetailsCreate.nullish(),
  "logCollectionLevel": z.string().nullish(),
});

const BlobFilterDetailsCreate: z.ZodType = z.object({
  "blobPrefixList": z.array(z.string()).nullish(),
  "blobPathList": z.array(z.string()).nullish(),
  "containerList": z.array(z.string()).nullish(),
});

const AzureFileFilterDetailsCreate: z.ZodType = z.object({
  "filePrefixList": z.array(z.string()).nullish(),
  "filePathList": z.array(z.string()).nullish(),
  "fileShareList": z.array(z.string()).nullish(),
});

const FilterFileDetailsCreate: z.ZodType = z.object({
  "filterFileType": z.string().nullish(),
  "filterFilePath": z.string().nullish(),
});

const TransferFilterDetailsCreate: z.ZodType = z.object({
  "dataAccountType": z.string().nullish(),
  "blobFilterDetails": BlobFilterDetailsCreate.nullish(),
  "azureFileFilterDetails": AzureFileFilterDetailsCreate.nullish(),
  "filterFileDetails": z.array(FilterFileDetailsCreate).nullish(),
});

const TransferConfigurationTransferFilterDetailsCreate: z.ZodType = z.object({
  "include": TransferFilterDetailsCreate.nullish(),
});

const TransferAllDetailsCreate: z.ZodType = z.object({
  "dataAccountType": z.string().nullish(),
  "transferAllBlobs": z.boolean().nullish(),
  "transferAllFiles": z.boolean().nullish(),
});

const TransferConfigurationTransferAllDetailsCreate: z.ZodType = z.object({
  "include": TransferAllDetailsCreate.nullish(),
});

const TransferConfigurationCreate: z.ZodType = z.object({
  "transferConfigurationType": z.string().nullish(),
  "transferFilterDetails": TransferConfigurationTransferFilterDetailsCreate
    .nullish(),
  "transferAllDetails": TransferConfigurationTransferAllDetailsCreate.nullish(),
});

const DataExportDetailsCreate: z.ZodType = z.object({
  "transferConfiguration": TransferConfigurationCreate.nullish(),
  "logCollectionLevel": z.string().nullish(),
  "accountDetails": DataAccountDetailsCreate.nullish(),
});

const TransportPreferencesCreate: z.ZodType = z.object({
  "preferredShipmentType": z.string().nullish(),
});

const EncryptionPreferencesCreate: z.ZodType = z.object({
  "doubleEncryption": z.string().nullish(),
  "hardwareEncryption": z.string().nullish(),
});

const PreferencesCreate: z.ZodType = z.object({
  "preferredDataCenterRegion": z.array(z.string()).nullish(),
  "transportPreferences": TransportPreferencesCreate.nullish(),
  "reverseTransportPreferences": TransportPreferencesCreate.nullish(),
  "encryptionPreferences": EncryptionPreferencesCreate.nullish(),
  "storageAccountAccessTierPreferences": z.array(z.literal("Archive"))
    .nullish(),
});

const ContactInfoCreate: z.ZodType = z.object({
  "contactName": z.string().nullish(),
  "phone": z.string().nullish(),
  "phoneExtension": z.string().nullish(),
  "mobile": z.string().nullish(),
});

const ReverseShippingDetailsCreate: z.ZodType = z.object({
  "contactDetails": ContactInfoCreate.nullish(),
  "shippingAddress": ShippingAddressCreate.nullish(),
});

const UserAssignedPropertiesCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const IdentityPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssigned": UserAssignedPropertiesCreate.nullish(),
});

const KeyEncryptionKeyCreate: z.ZodType = z.object({
  "kekType": z.string().nullish(),
  "identityProperties": IdentityPropertiesCreate.nullish(),
  "kekUrl": z.string().nullish(),
  "kekVaultResourceID": z.string().nullish(),
});

const ImportDiskDetailsCreate: z.ZodType = z.object({
  "manifestFile": z.string().nullish(),
  "manifestHash": z.string().nullish(),
  "bitLockerKey": z.string().nullish(),
});

const PackageCarrierDetailsCreate: z.ZodType = z.object({
  "carrierAccountNumber": z.string().nullish(),
  "carrierName": z.string().nullish(),
  "trackingId": z.string().nullish(),
});

const DataBoxCustomerDiskJobDetailsCreate: z.ZodType = z.object({
  "contactDetails": ContactDetailsCreate.nullish(),
  "shippingAddress": ShippingAddressCreate.nullish(),
  "dataImportDetails": z.array(DataImportDetailsCreate).nullish(),
  "dataExportDetails": z.array(DataExportDetailsCreate).nullish(),
  "jobDetailsType": z.literal("DataBoxCustomerDisk"),
  "preferences": PreferencesCreate.nullish(),
  "reverseShippingDetails": ReverseShippingDetailsCreate.nullish(),
  "keyEncryptionKey": KeyEncryptionKeyCreate.nullish(),
  "expectedDataSizeInTeraBytes": z.number().int().nullish(),
  "importDiskDetailsCollection": z.record(
    z.string(),
    ImportDiskDetailsCreate.nullable(),
  ).nullish(),
  "returnToCustomerPackageDetails": PackageCarrierDetailsCreate.nullish(),
  "enableManifestBackup": z.boolean().nullish(),
});

const DataBoxDiskJobDetailsCreate: z.ZodType = z.object({
  "contactDetails": ContactDetailsCreate.nullish(),
  "shippingAddress": ShippingAddressCreate.nullish(),
  "dataImportDetails": z.array(DataImportDetailsCreate).nullish(),
  "dataExportDetails": z.array(DataExportDetailsCreate).nullish(),
  "jobDetailsType": z.literal("DataBoxDisk"),
  "preferences": PreferencesCreate.nullish(),
  "reverseShippingDetails": ReverseShippingDetailsCreate.nullish(),
  "keyEncryptionKey": KeyEncryptionKeyCreate.nullish(),
  "expectedDataSizeInTeraBytes": z.number().int().nullish(),
  "preferredDisks": z.record(z.string(), z.number().int().nullable()).nullish(),
  "passkey": z.string().nullish(),
});

const DataBoxHeavyJobDetailsCreate: z.ZodType = z.object({
  "contactDetails": ContactDetailsCreate.nullish(),
  "shippingAddress": ShippingAddressCreate.nullish(),
  "dataImportDetails": z.array(DataImportDetailsCreate).nullish(),
  "dataExportDetails": z.array(DataExportDetailsCreate).nullish(),
  "jobDetailsType": z.literal("DataBoxHeavy"),
  "preferences": PreferencesCreate.nullish(),
  "reverseShippingDetails": ReverseShippingDetailsCreate.nullish(),
  "keyEncryptionKey": KeyEncryptionKeyCreate.nullish(),
  "expectedDataSizeInTeraBytes": z.number().int().nullish(),
  "devicePassword": z.string().nullish(),
});

const DataBoxJobDetailsCreate: z.ZodType = z.object({
  "contactDetails": ContactDetailsCreate.nullish(),
  "shippingAddress": ShippingAddressCreate.nullish(),
  "dataImportDetails": z.array(DataImportDetailsCreate).nullish(),
  "dataExportDetails": z.array(DataExportDetailsCreate).nullish(),
  "jobDetailsType": z.literal("DataBox"),
  "preferences": PreferencesCreate.nullish(),
  "reverseShippingDetails": ReverseShippingDetailsCreate.nullish(),
  "keyEncryptionKey": KeyEncryptionKeyCreate.nullish(),
  "expectedDataSizeInTeraBytes": z.number().int().nullish(),
  "devicePassword": z.string().nullish(),
});

const JobDetailsCreate: z.ZodType = z.union([
  DataBoxCustomerDiskJobDetailsCreate,
  DataBoxDiskJobDetailsCreate,
  DataBoxHeavyJobDetailsCreate,
  DataBoxJobDetailsCreate,
  z.object({
    "contactDetails": ContactDetailsCreate.nullish(),
    "shippingAddress": ShippingAddressCreate.nullish(),
    "dataImportDetails": z.array(DataImportDetailsCreate).nullish(),
    "dataExportDetails": z.array(DataExportDetailsCreate).nullish(),
    "jobDetailsType": z.string().nullish(),
    "preferences": PreferencesCreate.nullish(),
    "reverseShippingDetails": ReverseShippingDetailsCreate.nullish(),
    "keyEncryptionKey": KeyEncryptionKeyCreate.nullish(),
    "expectedDataSizeInTeraBytes": z.number().int().nullish(),
  }),
]);

const JobDeliveryInfoCreate: z.ZodType = z.object({
  "scheduledDateTime": z.string().nullish(),
});

const JobPropertiesCreate: z.ZodType = z.object({
  "transferType": z.string().nullish(),
  "details": JobDetailsCreate.nullish(),
  "deliveryType": z.string().nullish(),
  "deliveryInfo": JobDeliveryInfoCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "displayName": z.string().nullish(),
  "family": z.string().nullish(),
  "model": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ResourceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const NotificationPreferenceUpdate: z.ZodType = z.object({
  "stageName": z.string().nullish(),
  "sendNotification": z.boolean().nullish(),
});

const ContactDetailsUpdate: z.ZodType = z.object({
  "contactName": z.string().nullish(),
  "phone": z.string().nullish(),
  "phoneExtension": z.string().nullish(),
  "mobile": z.string().nullish(),
  "emailList": z.array(z.string()).nullish(),
  "notificationPreference": z.array(NotificationPreferenceUpdate).nullish(),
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
  "skipAddressValidation": z.boolean().nullish(),
  "taxIdentificationNumber": z.string().nullish(),
});

const ContactInfoUpdate: z.ZodType = z.object({
  "contactName": z.string().nullish(),
  "phone": z.string().nullish(),
  "phoneExtension": z.string().nullish(),
  "mobile": z.string().nullish(),
});

const ReverseShippingDetailsUpdate: z.ZodType = z.object({
  "contactDetails": ContactInfoUpdate.nullish(),
  "shippingAddress": ShippingAddressUpdate.nullish(),
});

const TransportPreferencesUpdate: z.ZodType = z.object({
  "preferredShipmentType": z.string().nullish(),
});

const EncryptionPreferencesUpdate: z.ZodType = z.object({
  "doubleEncryption": z.string().nullish(),
  "hardwareEncryption": z.string().nullish(),
});

const PreferencesUpdate: z.ZodType = z.object({
  "preferredDataCenterRegion": z.array(z.string()).nullish(),
  "transportPreferences": TransportPreferencesUpdate.nullish(),
  "reverseTransportPreferences": TransportPreferencesUpdate.nullish(),
  "encryptionPreferences": EncryptionPreferencesUpdate.nullish(),
  "storageAccountAccessTierPreferences": z.array(z.literal("Archive"))
    .nullish(),
});

const UserAssignedPropertiesUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const IdentityPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssigned": UserAssignedPropertiesUpdate.nullish(),
});

const KeyEncryptionKeyUpdate: z.ZodType = z.object({
  "kekType": z.string().nullish(),
  "identityProperties": IdentityPropertiesUpdate.nullish(),
  "kekUrl": z.string().nullish(),
  "kekVaultResourceID": z.string().nullish(),
});

const PackageCarrierDetailsUpdate: z.ZodType = z.object({
  "carrierAccountNumber": z.string().nullish(),
  "carrierName": z.string().nullish(),
  "trackingId": z.string().nullish(),
});

const UpdateJobDetailsUpdate: z.ZodType = z.object({
  "contactDetails": ContactDetailsUpdate.nullish(),
  "shippingAddress": ShippingAddressUpdate.nullish(),
  "reverseShippingDetails": ReverseShippingDetailsUpdate.nullish(),
  "preferences": PreferencesUpdate.nullish(),
  "keyEncryptionKey": KeyEncryptionKeyUpdate.nullish(),
  "returnToCustomerPackageDetails": PackageCarrierDetailsUpdate.nullish(),
});

const UpdateJobPropertiesUpdate: z.ZodType = z.object({
  "details": UpdateJobDetailsUpdate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ResourceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const PackageCarrierInfoInput: z.ZodType = z.object({
  "carrierName": z.string().describe("Name of the carrier.").nullish(),
  "trackingId": z.string().describe("Tracking Id of shipment.").nullish(),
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

const AdditionalErrorInfo: z.ZodType = z.looseObject({
  "info": z.record(z.string(), z.unknown().nullable()).describe(
    "Additional information of the type of error.",
  ).nullish(),
  "type": z.string().describe(
    "Type of error (e.g. CustomerIntervention, PolicyViolation, SecurityViolation).",
  ).nullish(),
});

const CloudError: z.ZodType = z.looseObject({
  "additionalInfo": z.array(AdditionalErrorInfo).describe(
    "Gets or sets additional error info.",
  ).nullish(),
  "code": z.string().describe("Error code.").nullish(),
  "details": z.array(z.lazy(() => CloudError)).describe(
    "Gets or sets details for the error.",
  ).nullish(),
  "message": z.string().describe(
    "The error message parsed from the body of the http error response.",
  ).nullish(),
  "target": z.string().describe("Gets or sets the target of the error.")
    .nullish(),
});

const JobDelayDetails: z.ZodType = z.looseObject({
  "status": z.string().describe("Status of notification").nullish(),
  "errorCode": z.string().describe("Delay Error code").nullish(),
  "description": z.string().describe("Description of the delay.").nullish(),
  "startTime": z.string().describe(
    "Timestamp when the delay notification was created.",
  ).nullish(),
  "resolutionTime": z.string().describe(
    "Timestamp when the delay notification was resolved.",
  ).nullish(),
});

const JobStages: z.ZodType = z.looseObject({
  "stageName": z.string().describe("Name of the job stage.").nullish(),
  "displayName": z.string().describe("Display name of the job stage.")
    .nullish(),
  "stageStatus": z.string().describe("Status of the job stage.").nullish(),
  "stageTime": z.string().describe(
    "Time for the job stage in UTC ISO 8601 format.",
  ).nullish(),
  "jobStageDetails": z.unknown().describe("Job Stage Details").nullish(),
  "delayInformation": z.array(JobDelayDetails).describe(
    "Delay information for the job stages.",
  ).nullish(),
});

const NotificationPreference: z.ZodType = z.looseObject({
  "stageName": z.string().describe("Name of the stage.").nullish(),
  "sendNotification": z.boolean().describe("Notification is required or not.")
    .nullish(),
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
  "notificationPreference": z.array(NotificationPreference).describe(
    "Notification preference for a job stage.",
  ).nullish(),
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
  "skipAddressValidation": z.boolean().describe(
    "Flag to indicate if customer has chosen to skip default address validation",
  ).nullish(),
  "taxIdentificationNumber": z.string().describe("Tax Identification Number")
    .nullish(),
});

const PackageShippingDetails: z.ZodType = z.looseObject({
  "trackingUrl": z.string().describe("Url where shipment can be tracked.")
    .nullish(),
  "carrierName": z.string().describe("Name of the carrier.").nullish(),
  "trackingId": z.string().describe("Tracking Id of shipment.").nullish(),
});

const DataAccountDetails: z.ZodType = z.looseObject({
  "dataAccountType": z.string().describe(
    "Account Type of the data to be transferred.",
  ).nullish(),
  "sharePassword": z.string().meta({ sensitive: true }).describe(
    "Password for all the shares to be created on the device. Should not be passed for TransferType:ExportFromAzure jobs. If this is not passed, the service will generate password itself. This will not be returned in Get Call. Password Requirements :  Password must be minimum of 12 and maximum of 64 characters. Password must have at least one uppercase alphabet, one number and one special character. Password cannot have the following characters : IilLoO0 Password can have only alphabets, numbers and these characters : @#\\-$%^!+=;:_()]+",
  ).nullish(),
});

const DataImportDetails: z.ZodType = z.looseObject({
  "accountDetails": DataAccountDetails.describe(
    "Account details of the data to be transferred",
  ).nullish(),
  "logCollectionLevel": z.string().describe(
    "Level of the logs to be collected.",
  ).nullish(),
});

const BlobFilterDetails: z.ZodType = z.looseObject({
  "blobPrefixList": z.array(z.string()).describe(
    "Prefix list of the Azure blobs to be transferred.",
  ).nullish(),
  "blobPathList": z.array(z.string()).describe(
    "List of full path of the blobs to be transferred.",
  ).nullish(),
  "containerList": z.array(z.string()).describe(
    "List of blob containers to be transferred.",
  ).nullish(),
});

const AzureFileFilterDetails: z.ZodType = z.looseObject({
  "filePrefixList": z.array(z.string()).describe(
    "Prefix list of the Azure files to be transferred.",
  ).nullish(),
  "filePathList": z.array(z.string()).describe(
    "List of full path of the files to be transferred.",
  ).nullish(),
  "fileShareList": z.array(z.string()).describe(
    "List of file shares to be transferred.",
  ).nullish(),
});

const FilterFileDetails: z.ZodType = z.looseObject({
  "filterFileType": z.string().describe("Type of the filter file.").nullish(),
  "filterFilePath": z.string().describe(
    "Path of the file that contains the details of all items to transfer.",
  ).nullish(),
});

const TransferFilterDetails: z.ZodType = z.looseObject({
  "dataAccountType": z.string().describe("Type of the account of data.")
    .nullish(),
  "blobFilterDetails": BlobFilterDetails.describe(
    "Filter details to transfer blobs.",
  ).nullish(),
  "azureFileFilterDetails": AzureFileFilterDetails.describe(
    "Filter details to transfer Azure files.",
  ).nullish(),
  "filterFileDetails": z.array(FilterFileDetails).describe(
    "Details of the filter files to be used for data transfer.",
  ).nullish(),
});

const TransferConfigurationTransferFilterDetails: z.ZodType = z.looseObject({
  "include": TransferFilterDetails.describe(
    "Details of the filtering the transfer of data.",
  ).nullish(),
});

const TransferAllDetails: z.ZodType = z.looseObject({
  "dataAccountType": z.string().describe("Type of the account of data")
    .nullish(),
  "transferAllBlobs": z.boolean().describe(
    "To indicate if all Azure blobs have to be transferred",
  ).nullish(),
  "transferAllFiles": z.boolean().describe(
    "To indicate if all Azure Files have to be transferred",
  ).nullish(),
});

const TransferConfigurationTransferAllDetails: z.ZodType = z.looseObject({
  "include": TransferAllDetails.describe("Details to transfer all data.")
    .nullish(),
});

const TransferConfiguration: z.ZodType = z.looseObject({
  "transferConfigurationType": z.string().describe(
    "Type of the configuration for transfer.",
  ).nullish(),
  "transferFilterDetails": TransferConfigurationTransferFilterDetails.describe(
    "Map of filter type and the details to filter. This field is required only if the TransferConfigurationType is given as TransferUsingFilter.",
  ).nullish(),
  "transferAllDetails": TransferConfigurationTransferAllDetails.describe(
    "Map of filter type and the details to transfer all data. This field is required only if the TransferConfigurationType is given as TransferAll",
  ).nullish(),
});

const DataExportDetails: z.ZodType = z.looseObject({
  "transferConfiguration": TransferConfiguration.describe(
    "Configuration for the data transfer.",
  ).nullish(),
  "logCollectionLevel": z.string().describe(
    "Level of the logs to be collected.",
  ).nullish(),
  "accountDetails": DataAccountDetails.describe(
    "Account details of the data to be transferred",
  ).nullish(),
});

const TransportPreferences: z.ZodType = z.looseObject({
  "preferredShipmentType": z.string().describe(
    "Indicates Shipment Logistics type that the customer preferred.",
  ).nullish(),
  "isUpdated": z.boolean().describe(
    "Read only property which indicates whether transport preferences has been updated or not after device is prepared.",
  ).nullish(),
});

const EncryptionPreferences: z.ZodType = z.looseObject({
  "doubleEncryption": z.string().describe(
    "Defines secondary layer of software-based encryption enablement.",
  ).nullish(),
  "hardwareEncryption": z.string().describe(
    "Defines Hardware level encryption (Only for disk)",
  ).nullish(),
});

const Preferences: z.ZodType = z.looseObject({
  "preferredDataCenterRegion": z.array(z.string()).describe(
    "Preferred data center region.",
  ).nullish(),
  "transportPreferences": TransportPreferences.describe(
    "Preferences related to the shipment logistics of the sku.",
  ).nullish(),
  "reverseTransportPreferences": TransportPreferences.describe(
    "Optional Preferences related to the reverse shipment logistics of the sku.",
  ).nullish(),
  "encryptionPreferences": EncryptionPreferences.describe(
    "Preferences related to the Encryption.",
  ).nullish(),
  "storageAccountAccessTierPreferences": z.array(z.literal("Archive")).describe(
    "Preferences related to the Access Tier of storage accounts.",
  ).nullish(),
});

const ContactInfo: z.ZodType = z.looseObject({
  "contactName": z.string().describe("Contact name of the person.").nullish(),
  "phone": z.string().describe("Phone number of the contact person.").nullish(),
  "phoneExtension": z.string().describe(
    "Phone extension number of the contact person.",
  ).nullish(),
  "mobile": z.string().describe("Mobile number of the contact person.")
    .nullish(),
});

const ReverseShippingDetails: z.ZodType = z.looseObject({
  "contactDetails": ContactInfo.describe("Contact Info.").nullish(),
  "shippingAddress": ShippingAddress.describe(
    "Shipping address where customer wishes to receive the device.",
  ).nullish(),
  "isUpdated": z.boolean().describe(
    "A flag to indicate whether Reverse Shipping details are updated or not after device has been prepared.\nRead only field",
  ).nullish(),
});

const CopyLogDetails: z.ZodType = z.looseObject({
  "copyLogDetailsType": z.string().describe(
    "Indicates the type of job details.",
  ).nullish(),
});

const DeviceErasureDetails: z.ZodType = z.looseObject({
  "deviceErasureStatus": z.string().describe(
    "Holds the device erasure completion status",
  ).nullish(),
  "erasureOrDestructionCertificateSasKey": z.string().describe(
    "Shared access key to download cleanup or destruction certificate for device",
  ).nullish(),
  "secureErasureCertificateSasKey": z.string().describe(
    "Shared access key to download secure erasure certificate for the device",
  ).nullish(),
});

const UserAssignedProperties: z.ZodType = z.looseObject({
  "resourceId": z.string().describe(
    "Arm resource id for user assigned identity to be used to fetch MSI token.",
  ).nullish(),
});

const IdentityProperties: z.ZodType = z.looseObject({
  "type": z.string().describe("Managed service identity type.").nullish(),
  "userAssigned": UserAssignedProperties.describe(
    "User assigned identity properties.",
  ).nullish(),
});

const KeyEncryptionKey: z.ZodType = z.looseObject({
  "kekType": z.string().describe(
    "Type of encryption key used for key encryption.",
  ).nullish(),
  "identityProperties": IdentityProperties.describe(
    "Managed identity properties used for key encryption.",
  ).nullish(),
  "kekUrl": z.string().describe(
    "Key encryption key. It is required in case of Customer managed KekType.",
  ).nullish(),
  "kekVaultResourceID": z.string().describe(
    "Kek vault resource id. It is required in case of Customer managed KekType.",
  ).nullish(),
});

const LastMitigationActionOnJob: z.ZodType = z.looseObject({
  "actionDateTimeInUtc": z.string().describe("Action performed date time")
    .nullish(),
  "isPerformedByCustomer": z.boolean().describe(
    "Action performed by customer,\npossibility is that mitigation might happen by customer or service or by ops",
  ).nullish(),
  "customerResolution": z.string().describe(
    "Resolution code provided by customer",
  ).nullish(),
});

const DatacenterAddressResponse: z.ZodType = z.looseObject({
  "datacenterAddressType": z.string().describe("Data center address type")
    .nullish(),
  "supportedCarriersForReturnShipment": z.array(z.string()).describe(
    "List of supported carriers for return shipment.",
  ).nullish(),
  "dataCenterAzureLocation": z.string().describe(
    "Azure Location where the Data Center serves primarily.",
  ).nullish(),
});

const JobDetails: z.ZodType = z.looseObject({
  "jobStages": z.array(JobStages).describe(
    "List of stages that run in the job.",
  ).nullish(),
  "contactDetails": ContactDetails.describe(
    "Contact details for notification and shipping.",
  ).nullish(),
  "shippingAddress": ShippingAddress.describe(
    "Shipping address of the customer.",
  ).nullish(),
  "deliveryPackage": PackageShippingDetails.describe(
    "Delivery package shipping details.",
  ).nullish(),
  "returnPackage": PackageShippingDetails.describe(
    "Return package shipping details.",
  ).nullish(),
  "dataImportDetails": z.array(DataImportDetails).describe(
    "Details of the data to be imported into azure.",
  ).nullish(),
  "dataExportDetails": z.array(DataExportDetails).describe(
    "Details of the data to be exported from azure.",
  ).nullish(),
  "jobDetailsType": z.string().describe("Indicates the type of job details.")
    .nullish(),
  "preferences": Preferences.describe("Preferences for the order.").nullish(),
  "reverseShippingDetails": ReverseShippingDetails.describe(
    "Optional Reverse Shipping details for order.",
  ).nullish(),
  "copyLogDetails": z.array(CopyLogDetails).describe(
    "List of copy log details.",
  ).nullish(),
  "reverseShipmentLabelSasKey": z.string().describe(
    "Shared access key to download the return shipment label",
  ).nullish(),
  "chainOfCustodySasKey": z.string().describe(
    "Shared access key to download the chain of custody logs",
  ).nullish(),
  "deviceErasureDetails": DeviceErasureDetails.describe(
    "Holds device data erasure details",
  ).nullish(),
  "keyEncryptionKey": KeyEncryptionKey.describe(
    "Details about which key encryption type is being used.",
  ).nullish(),
  "expectedDataSizeInTeraBytes": z.number().int().describe(
    "The expected size of the data, which needs to be transferred in this job, in terabytes.",
  ).nullish(),
  "actions": z.array(z.string()).describe("Available actions on the job.")
    .nullish(),
  "lastMitigationActionOnJob": LastMitigationActionOnJob.describe(
    "Last mitigation action performed on the job.",
  ).nullish(),
  "datacenterAddress": DatacenterAddressResponse.describe(
    "Datacenter address to ship to, for the given sku and storage location.",
  ).nullish(),
  "dataCenterCode": z.string().describe("DataCenter code.").nullish(),
});

const JobDeliveryInfo: z.ZodType = z.looseObject({
  "scheduledDateTime": z.string().describe("Scheduled date time.").nullish(),
});

const JobProperties: z.ZodType = z.looseObject({
  "transferType": z.string().describe("Type of the data transfer.").nullish(),
  "isCancellable": z.boolean().describe(
    "Describes whether the job is cancellable or not.",
  ).nullish(),
  "isDeletable": z.boolean().describe(
    "Describes whether the job is deletable or not.",
  ).nullish(),
  "isShippingAddressEditable": z.boolean().describe(
    "Describes whether the shipping address is editable or not.",
  ).nullish(),
  "reverseShippingDetailsUpdate": z.string().describe(
    "The Editable status for Reverse Shipping Address and Contact Info",
  ).nullish(),
  "reverseTransportPreferenceUpdate": z.string().describe(
    "The Editable status for Reverse Transport preferences",
  ).nullish(),
  "isPrepareToShipEnabled": z.boolean().describe(
    "Is Prepare To Ship Enabled on this job",
  ).nullish(),
  "status": z.string().describe("Name of the stage which is in progress.")
    .nullish(),
  "delayedStage": z.string().describe(
    "Name of the stage where delay might be present.",
  ).nullish(),
  "startTime": z.string().describe(
    "Time at which the job was started in UTC ISO 8601 format.",
  ).nullish(),
  "error": CloudError.describe("Top level error for the job.").nullish(),
  "details": JobDetails.describe(
    "Details of a job run. This field will only be sent for expand details filter.",
  ).nullish(),
  "cancellationReason": z.string().describe("Reason for cancellation.")
    .nullish(),
  "deliveryType": z.string().describe("Delivery type of Job.").nullish(),
  "deliveryInfo": JobDeliveryInfo.describe("Delivery Info of Job.").nullish(),
  "isCancellableWithoutFee": z.boolean().describe(
    "Flag to indicate cancellation of scheduled job.",
  ).nullish(),
  "allDevicesLost": z.boolean().describe(
    "Flag to indicate if all devices associated with the job are lost.",
  ).nullish(),
});

const Sku: z.ZodType = z.looseObject({
  "name": z.string().describe("The sku name.").nullish(),
  "displayName": z.string().describe("The display name of the sku.").nullish(),
  "family": z.string().describe("The sku family.").nullish(),
  "model": z.string().describe(
    "The customer friendly name of the combination of version and capacity of the device. This field is necessary only at the time of ordering the newer generation device i.e. AzureDataBox120 and AzureDataBox525 as of Feb/2025",
  ).nullish(),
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
    UserAssignedIdentity.nullable(),
  ).describe("User Assigned Identities").nullish(),
});

const JobResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the job Resource within the specified resource group. job names must be between 3 and 24 characters in length and use any alphanumeric and underscore only",
  ).nullish(),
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
  "properties": JobProperties.describe("Properties of a job.").nullish(),
  "sku": Sku.describe("The sku type.").nullish(),
  "identity": ResourceIdentity.describe("Msi identity of the resource")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": JobPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "identity": ResourceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": UpdateJobPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ResourceIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties", "sku"];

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
  "name": z.string().describe("Name of the job (path parameter jobName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "transferType": z.enum(["ImportToAzure", "ExportFromAzure"]).describe(
      "Type of the data transfer.",
    ).nullish(),
    "details": z.looseObject({
      "contactDetails": ContactDetailsInput.describe(
        "Contact details for notification and shipping.",
      ).nullish(),
      "shippingAddress": ShippingAddressInput.describe(
        "Shipping address of the customer.",
      ).nullish(),
      "dataImportDetails": z.array(DataImportDetailsInput).describe(
        "Details of the data to be imported into azure.",
      ).nullish(),
      "dataExportDetails": z.array(DataExportDetailsInput).describe(
        "Details of the data to be exported from azure.",
      ).nullish(),
      "jobDetailsType": z.union([
        z.enum([
          "DataBox",
          "DataBoxDisk",
          "DataBoxHeavy",
          "DataBoxCustomerDisk",
        ]),
        z.literal("DataBoxCustomerDisk"),
        z.literal("DataBoxDisk"),
        z.literal("DataBoxHeavy"),
        z.literal("DataBox"),
      ]).describe("Indicates the type of job details.").nullish(),
      "preferences": PreferencesInput.describe("Preferences for the order.")
        .nullish(),
      "reverseShippingDetails": ReverseShippingDetailsInput.describe(
        "Optional Reverse Shipping details for order.",
      ).nullish(),
      "keyEncryptionKey": KeyEncryptionKeyInput.describe(
        "Details about which key encryption type is being used.",
      ).nullish(),
      "expectedDataSizeInTeraBytes": z.number().int().describe(
        "The expected size of the data, which needs to be transferred in this job, in terabytes.",
      ).nullish(),
      "importDiskDetailsCollection": z.record(
        z.string(),
        ImportDiskDetailsInput.nullable(),
      ).describe(
        "Contains the map of disk serial number to the disk details for import jobs.",
      ).nullish(),
      "returnToCustomerPackageDetails": PackageCarrierDetailsInput.describe(
        "Return package shipping details.",
      ).nullish(),
      "enableManifestBackup": z.boolean().describe(
        "Flag to indicate if disk manifest should be backed-up in the Storage Account.",
      ).nullish(),
      "preferredDisks": z.record(z.string(), z.number().int().nullable())
        .describe(
          "User preference on what size disks are needed for the job. The map is from the disk size in TB to the count. Eg. {2,5} means 5 disks of 2 TB size. Key is string but will be checked against an int.",
        ).nullish(),
      "passkey": z.string().describe(
        "User entered passkey for DataBox Disk job.",
      ).nullish(),
      "devicePassword": z.string().meta({ sensitive: true }).describe(
        "Set Device password for unlocking Databox Heavy. Should not be passed for TransferType:ExportFromAzure jobs. If this is not passed, the service will generate password itself. This will not be returned in Get Call. Password Requirements :  Password must be minimum of 12 and maximum of 64 characters. Password must have at least one uppercase alphabet, one number and one special character. Password cannot have the following characters : IilLoO0 Password can have only alphabets, numbers and these characters : @#\\-$%^!+=;:_()]+",
      ).nullish(),
    }).describe(
      "Details of a job run. This field will only be sent for expand details filter.",
    ).nullish(),
    "deliveryType": z.enum(["NonScheduled", "Scheduled"]).describe(
      "Delivery type of Job.",
    ).nullish(),
    "deliveryInfo": JobDeliveryInfoInput.describe("Delivery Info of Job.")
      .nullish(),
  }).describe("Properties of a job.").nullish(),
  "sku": SkuInput.describe("The sku type.").nullish(),
  "identity": ResourceIdentityInput.describe("Msi identity of the resource")
    .nullish(),
});

/** Swamp extension model for Microsoft.DataBox/jobs. Registered at `@swamp/azure/databox/job`. */
export const model = {
  type: "@swamp/azure/databox/job",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, sku, identity",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: mitigate",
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
      description: "Microsoft.DataBox/jobs as last read from Azure",
      schema: JobResource,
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
      description: "A job found by list, named from its ARM ID",
      schema: JobResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the job, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about the specified job.",
      arguments: z.object({
        "$expand": z.string().describe(
          "$expand is supported on details parameter for job, which provides details on the job stages.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the job is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "$expand is supported on details parameter for job, which provides details on the job stages.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the properties of an existing job.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "Defines the If-Match condition. The patch will be performed only if the ETag of the job on the server matches this value.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List job resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe(
          "$skipToken is supported on Get list of jobs, which provides the next page in the list of jobs.",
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
    "bookShipmentPickUp": {
      description: "Book shipment pick up.",
      arguments: z.object({
        "startTime": z.string().describe(
          "Minimum date after which the pick up should commence, this must be in local time of pick up area.",
        ).nullish(),
        "endTime": z.string().describe(
          "Maximum date before which the pick up should commence, this must be in local time of pick up area.",
        ).nullish(),
        "shipmentLocation": z.string().describe(
          "Shipment Location in the pickup place. Eg.front desk",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["bookShipmentPickUp"],
          "bookShipmentPickUp",
          args,
          true,
        ),
    },
    "cancel": {
      description: "CancelJob.",
      arguments: z.object({
        "reason": z.string().describe("Reason for cancellation.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "listCredentials": {
      description:
        "This method gets the unencrypted secrets related to the job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCredentials"],
          "listCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "markDevicesShipped": {
      description: "Request to mark devices for a given job as shipped",
      arguments: z.object({
        "deliverToDcPackageDetails": PackageCarrierInfoInput.describe(
          "Delivery package details",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["markDevicesShipped"],
          "markDevicesShipped",
          args,
          true,
        ),
    },
    "mitigate": {
      description: "Request to mitigate for a given job",
      arguments: z.object({
        "customerResolutionCode": z.enum([
          "None",
          "MoveToCleanUpDevice",
          "Resume",
          "Restart",
          "ReachOutToOperation",
        ]).describe("Resolution code for the job").nullish(),
        "serialNumberCustomerResolutionMap": z.record(
          z.string(),
          z.enum([
            "None",
            "MoveToCleanUpDevice",
            "Resume",
            "Restart",
            "ReachOutToOperation",
          ]).nullable(),
        ).describe(
          "Serial number and the customer resolution code corresponding to each serial number",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["mitigate"], "mitigate", args, true),
    },
  },
};
