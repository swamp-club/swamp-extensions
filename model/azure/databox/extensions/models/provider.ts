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

// Auto-generated extension model for @swamp/azure/databox/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBox operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "listAvailableSkus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataBox/locations/{location}/availableSkus",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "transferType",
        "wire": "transferType",
      },
      {
        "arg": "country",
        "wire": "country",
      },
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "skuNames",
        "wire": "skuNames",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-09-01",
      "2018-01-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "regionConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataBox/locations/{location}/regionConfiguration",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "scheduleAvailabilityRequest",
        "wire": "scheduleAvailabilityRequest",
      },
      {
        "arg": "transportAvailabilityRequest",
        "wire": "transportAvailabilityRequest",
      },
      {
        "arg": "datacenterAddressRequest",
        "wire": "datacenterAddressRequest",
      },
      {
        "arg": "deviceCapabilityRequest",
        "wire": "deviceCapabilityRequest",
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
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "validateAddress": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataBox/locations/{location}/validateAddress",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "validationType",
        "wire": "validationType",
      },
      {
        "arg": "shippingAddress",
        "wire": "shippingAddress",
      },
      {
        "arg": "deviceType",
        "wire": "deviceType",
      },
      {
        "arg": "transportPreferences",
        "wire": "transportPreferences",
      },
      {
        "arg": "model",
        "wire": "model",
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
    "pathArgs": {
      "location": "location",
    },
  },
  "validateInputs": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataBox/locations/{location}/validateInputs",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "validationCategory",
        "wire": "validationCategory",
      },
      {
        "arg": "individualRequestDetails",
        "wire": "individualRequestDetails",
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
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listAvailableSkusByResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/locations/{location}/availableSkus",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "transferType",
        "wire": "transferType",
      },
      {
        "arg": "country",
        "wire": "country",
      },
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "skuNames",
        "wire": "skuNames",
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
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "regionConfigurationByResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/locations/{location}/regionConfiguration",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "scheduleAvailabilityRequest",
        "wire": "scheduleAvailabilityRequest",
      },
      {
        "arg": "transportAvailabilityRequest",
        "wire": "transportAvailabilityRequest",
      },
      {
        "arg": "datacenterAddressRequest",
        "wire": "datacenterAddressRequest",
      },
      {
        "arg": "deviceCapabilityRequest",
        "wire": "deviceCapabilityRequest",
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
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "validateInputsByResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/locations/{location}/validateInputs",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "validationCategory",
        "wire": "validationCategory",
      },
      {
        "arg": "individualRequestDetails",
        "wire": "individualRequestDetails",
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
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listAvailableSkus": {
    "provider": "Microsoft.DataBox",
    "resourceType": "locations/availableSkus",
    "instancePath": "/providers/Microsoft.DataBox/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-09-01",
      "2018-01-01",
    ],
    "fieldVersions": [],
  },
  "regionConfiguration": {
    "provider": "Microsoft.DataBox",
    "resourceType": "locations/regionConfiguration",
    "instancePath": "/providers/Microsoft.DataBox/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    ],
    "fieldVersions": [],
  },
  "validateAddress": {
    "provider": "Microsoft.DataBox",
    "resourceType": "locations/validateAddress",
    "instancePath": "/providers/Microsoft.DataBox/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    "fieldVersions": [],
  },
  "validateInputs": {
    "provider": "Microsoft.DataBox",
    "resourceType": "locations/validateInputs",
    "instancePath": "/providers/Microsoft.DataBox/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    ],
    "fieldVersions": [],
  },
  "listAvailableSkusByResourceGroup": {
    "provider": "Microsoft.DataBox",
    "resourceType": "locations/availableSkus",
    "instancePath": "/providers/Microsoft.DataBox/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    ],
    "fieldVersions": [],
  },
  "regionConfigurationByResourceGroup": {
    "provider": "Microsoft.DataBox",
    "resourceType": "locations/regionConfiguration",
    "instancePath": "/providers/Microsoft.DataBox/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    ],
    "fieldVersions": [],
  },
  "validateInputsByResourceGroup": {
    "provider": "Microsoft.DataBox",
    "resourceType": "locations/validateInputs",
    "instancePath": "/providers/Microsoft.DataBox/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
    ],
    "fieldVersions": [],
  },
};

const ScheduleAvailabilityRequestInput = z.looseObject({
  "storageLocation": z.string().describe(
    "Location for data transfer. For locations check: https://management.azure.com/subscriptions/SUBSCRIPTIONID/locations?api-version=2018-01-01",
  ),
  "skuName": z.enum([
    "DataBox",
    "DataBoxDisk",
    "DataBoxHeavy",
    "DataBoxCustomerDisk",
  ]).describe("Sku Name for which the order is to be scheduled."),
  "country": z.string().describe(
    "Country in which storage location should be supported.",
  ).nullish(),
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

const TransportAvailabilityRequestInput = z.object({
  "skuName": z.enum([
    "DataBox",
    "DataBoxDisk",
    "DataBoxHeavy",
    "DataBoxCustomerDisk",
  ]).describe("Type of the device.").nullish(),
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

const DatacenterAddressRequestInput = z.object({
  "storageLocation": z.string().describe(
    "Storage location. For locations check: https://management.azure.com/subscriptions/SUBSCRIPTIONID/locations?api-version=2018-01-01",
  ),
  "skuName": z.enum([
    "DataBox",
    "DataBoxDisk",
    "DataBoxHeavy",
    "DataBoxCustomerDisk",
  ]).describe("Sku Name for which the data center address requested."),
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

const DeviceCapabilityRequestInput = z.object({
  "skuName": z.enum([
    "DataBox",
    "DataBoxDisk",
    "DataBoxHeavy",
    "DataBoxCustomerDisk",
  ]).describe("Type of the device.").nullish(),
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

const ShippingAddressInput = z.object({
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

const TransportPreferencesInput = z.object({
  "preferredShipmentType": z.enum(["CustomerManaged", "MicrosoftManaged"])
    .describe("Indicates Shipment Logistics type that the customer preferred."),
});

const ValidationInputRequestInput = z.looseObject({
  "validationType": z.enum([
    "ValidateAddress",
    "ValidateSubscriptionIsAllowedToCreateJob",
    "ValidatePreferences",
    "ValidateCreateOrderLimit",
    "ValidateSkuAvailability",
    "ValidateDataTransferDetails",
  ]).describe("Identifies the type of validation request."),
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
});

/** Swamp extension model for Microsoft.DataBox operations. Registered at `@swamp/azure/databox/provider`. */
export const model = {
  type: "@swamp/azure/databox/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "listAvailableSkus": {
      description:
        "This method provides the list of available skus for the given subscription and location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "transferType": z.string().describe(
          "Type of the transfer. Known values: ImportToAzure.",
        ).nullish(),
        "country": z.string().describe(
          "ISO country code. Country for hardware shipment. For codes check: https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements",
        ).nullish(),
        "locationArg": z.string().describe(
          "Location for data transfer. For locations check: https://management.azure.com/subscriptions/SUBSCRIPTIONID/locations?api-version=2018-01-01",
        ).nullish(),
        "skuNames": z.array(z.string()).describe(
          "Sku Names to filter for available skus",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAvailableSkus"],
          OPS["listAvailableSkus"],
          "listAvailableSkus",
          args,
          false,
        ),
    },
    "regionConfiguration": {
      description:
        "This API provides configuration details specific to given region/location at Subscription level.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "scheduleAvailabilityRequest": ScheduleAvailabilityRequestInput
          .describe(
            "Request body to get the availability for scheduling orders.",
          ).nullish(),
        "transportAvailabilityRequest": TransportAvailabilityRequestInput
          .describe(
            "Request body to get the transport availability for given sku.",
          ).nullish(),
        "datacenterAddressRequest": DatacenterAddressRequestInput.describe(
          "Request body to get the datacenter address for given sku.",
        ).nullish(),
        "deviceCapabilityRequest": DeviceCapabilityRequestInput.describe(
          "Request body to get the device capabilities for a given sku.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["regionConfiguration"],
          OPS["regionConfiguration"],
          "regionConfiguration",
          args,
          false,
        ),
    },
    "validateAddress": {
      description:
        "[DEPRECATED NOTICE: This operation will soon be removed]. This method validates the customer shipping address and provide alternate addresses if any.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "validationType": z.literal("ValidateAddress").describe(
          "Identifies the type of validation request.",
        ).nullish(),
        "shippingAddress": ShippingAddressInput.describe(
          "Shipping address of the customer.",
        ).nullish(),
        "deviceType": z.enum([
          "DataBox",
          "DataBoxDisk",
          "DataBoxHeavy",
          "DataBoxCustomerDisk",
        ]).describe("Device type to be used for the job.").nullish(),
        "transportPreferences": TransportPreferencesInput.describe(
          "Preferences related to the shipment logistics of the sku.",
        ).nullish(),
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
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateAddress"],
          OPS["validateAddress"],
          "validateAddress",
          args,
          false,
        ),
    },
    "validateInputs": {
      description:
        "This method does all necessary pre-job creation validation under subscription.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "validationCategory": z.literal("JobCreationValidation").describe(
          "Identify the nature of validation.",
        ).nullish(),
        "individualRequestDetails": z.array(ValidationInputRequestInput)
          .describe(
            "List of request details contain validationType and its request as key and value respectively.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateInputs"],
          OPS["validateInputs"],
          "validateInputs",
          args,
          false,
        ),
    },
    "listAvailableSkusByResourceGroup": {
      description:
        "This method provides the list of available skus for the given subscription, resource group and location.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "transferType": z.enum(["ImportToAzure", "ExportFromAzure"]).describe(
          "Type of the transfer.",
        ).nullish(),
        "country": z.string().describe(
          "ISO country code. Country for hardware shipment. For codes check: https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements",
        ).nullish(),
        "locationArg": z.string().describe(
          "Location for data transfer. For locations check: https://management.azure.com/subscriptions/SUBSCRIPTIONID/locations?api-version=2018-01-01",
        ).nullish(),
        "skuNames": z.array(
          z.enum([
            "DataBox",
            "DataBoxDisk",
            "DataBoxHeavy",
            "DataBoxCustomerDisk",
          ]),
        ).describe("Sku Names to filter for available skus").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAvailableSkusByResourceGroup"],
          OPS["listAvailableSkusByResourceGroup"],
          "listAvailableSkusByResourceGroup",
          args,
          false,
        ),
    },
    "regionConfigurationByResourceGroup": {
      description:
        "This API provides configuration details specific to given region/location at Resource group level.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "scheduleAvailabilityRequest": ScheduleAvailabilityRequestInput
          .describe(
            "Request body to get the availability for scheduling orders.",
          ).nullish(),
        "transportAvailabilityRequest": TransportAvailabilityRequestInput
          .describe(
            "Request body to get the transport availability for given sku.",
          ).nullish(),
        "datacenterAddressRequest": DatacenterAddressRequestInput.describe(
          "Request body to get the datacenter address for given sku.",
        ).nullish(),
        "deviceCapabilityRequest": DeviceCapabilityRequestInput.describe(
          "Request body to get the device capabilities for a given sku.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["regionConfigurationByResourceGroup"],
          OPS["regionConfigurationByResourceGroup"],
          "regionConfigurationByResourceGroup",
          args,
          false,
        ),
    },
    "validateInputsByResourceGroup": {
      description:
        "This method does all necessary pre-job creation validation under resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "validationCategory": z.literal("JobCreationValidation").describe(
          "Identify the nature of validation.",
        ).nullish(),
        "individualRequestDetails": z.array(ValidationInputRequestInput)
          .describe(
            "List of request details contain validationType and its request as key and value respectively.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateInputsByResourceGroup"],
          OPS["validateInputsByResourceGroup"],
          "validateInputsByResourceGroup",
          args,
          false,
        ),
    },
  },
};
