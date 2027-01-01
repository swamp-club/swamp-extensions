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

// Auto-generated extension model for @swamp/azure/databoxedge/data-box-edge-device
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices.
 *
 * The Data Box Edge/Gateway device.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}",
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices",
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices",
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
  "downloadUpdates": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/downloadUpdates",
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
  "generateCertificate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/generateCertificate",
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
  "getExtendedInformation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/getExtendedInformation",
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
  "installUpdates": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/installUpdates",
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
  "scanForUpdates": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/scanForUpdates",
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
  "createOrUpdateSecuritySettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/securitySettings/default/update",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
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
  "updateExtendedInformation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/updateExtendedInformation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "clientSecretStoreId",
        "wire": "clientSecretStoreId",
      },
      {
        "arg": "clientSecretStoreUrl",
        "wire": "clientSecretStoreUrl",
      },
      {
        "arg": "channelIntegrityKeyName",
        "wire": "channelIntegrityKeyName",
      },
      {
        "arg": "channelIntegrityKeyVersion",
        "wire": "channelIntegrityKeyVersion",
      },
      {
        "arg": "syncStatus",
        "wire": "syncStatus",
      },
    ],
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
  "uploadCertificate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/uploadCertificate",
    "lro": false,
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
  "checkResourceCreationFeasibility": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/deviceCapacityCheck",
    "lro": true,
    "query": [
      {
        "arg": "capacityName",
        "wire": "capacityName",
      },
    ],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
    ],
  },
  "listByDataBoxEdgeDevice": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/nodes",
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
    ],
  },
  "triggerSupportPackage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/triggerSupportPackage",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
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
      "2021-02-01",
    ],
  },
  "listOffers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/offers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01-preview",
      "2022-12-01-preview",
    ],
  },
  "listPublishers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/publishers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01-preview",
      "2022-12-01-preview",
    ],
  },
  "listOffersbyPublisher": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/publishers/{publisherName}/offers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01-preview",
      "2022-12-01-preview",
    ],
    "pathArgs": {
      "publisherName": "publisherName",
    },
  },
  "listSKUsWithinOffer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/publishers/{publisherName}/offers/{offerName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01-preview",
      "2022-12-01-preview",
    ],
    "pathArgs": {
      "publisherName": "publisherName",
      "offerName": "offerName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataBoxEdge",
    "resourceType": "dataBoxEdgeDevices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deviceName": "name",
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
        "properties.dataResidency",
        "2021-02-01",
        null,
      ],
      [
        "properties.dataResidency.type",
        "2021-02-01",
        null,
      ],
      [
        "identity",
        "2020-09-01",
        null,
      ],
      [
        "identity.type",
        "2020-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DataResidencyInput = z.object({
  "type": z.string().describe(
    "DataResidencyType enum Known values: GeoZoneReplication, ZoneReplication.",
  ).nullish(),
});

const EdgeProfileSubscriptionPatchInput = z.object({
  "id": z.string().describe(
    "The path ID that uniquely identifies the subscription of the edge profile.",
  ).nullish(),
});

const EdgeProfilePatchInput = z.object({
  "subscription": EdgeProfileSubscriptionPatchInput.describe(
    "The Data Box Edge/Gateway Edge Profile Subscription patch",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "SKU name. Known values: Gateway, Edge, TEA_1Node, TEA_1Node_UPS, TEA_1Node_Heater, TEA_1Node_UPS_Heater, TEA_4Node_Heater, TEA_4Node_UPS_Heater, TMA, TDC, TCA_Small, GPU, TCA_Large, EdgeP_Base, EdgeP_High, EdgePR_Base, EdgePR_Base_UPS, EP2_64_1VPU_W, EP2_128_1T4_Mx1_W, EP2_256_2T4_W, EdgeMR_Mini, RCA_Small, RCA_Large, RDC, Management, EP2_64_Mx1_W, EP2_128_GPU1_Mx1_W, EP2_256_GPU2_Mx1, EdgeMR_TCP.",
  ).nullish(),
  "tier": z.string().describe(
    "The SKU tier. This is based on the SKU name. Known values: Standard.",
  ).nullish(),
});

const ResourceIdentityInput = z.object({
  "type": z.string().describe(
    "Identity type Known values: None, SystemAssigned, UserAssigned.",
  ).nullish(),
});

const DataResidencyCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const DataBoxEdgeDevicePropertiesCreate: z.ZodType = z.object({
  "dataResidency": DataResidencyCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const ResourceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ResourceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const EdgeProfileSubscriptionPatchUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const EdgeProfilePatchUpdate: z.ZodType = z.object({
  "subscription": EdgeProfileSubscriptionPatchUpdate.nullish(),
});

const DataBoxEdgeDevicePropertiesPatchUpdate: z.ZodType = z.object({
  "edgeProfile": EdgeProfilePatchUpdate.nullish(),
});

const AsymmetricEncryptedSecretInput = z.object({
  "value": z.string().describe("The value of the secret."),
  "encryptionCertThumbprint": z.string().meta({ sensitive: true }).describe(
    'Thumbprint certificate used to encrypt \\"Value\\". If the value is unencrypted, it will be null.',
  ).nullish(),
  "encryptionAlgorithm": z.string().describe(
    'The algorithm used to encrypt "Value". Known values: None, AES256, RSAES_PKCS1_v_1_5.',
  ),
});

const SecuritySettingsPropertiesInput = z.object({
  "deviceAdminPassword": AsymmetricEncryptedSecretInput.describe(
    "Device administrator password as an encrypted string (encrypted using RSA PKCS #1) is used to sign into the  local web UI of the device. The Actual password should have at least 8 characters that are a combination of  uppercase, lowercase, numeric, and special characters.",
  ),
});

const RawCertificateDataInput = z.object({
  "authenticationType": z.string().describe(
    "The authentication type. Known values: Invalid, AzureActiveDirectory.",
  ).nullish(),
  "certificate": z.string().describe(
    "The base64 encoded certificate raw data.",
  ),
});

const VmPlacementRequestResultInput = z.object({
  "vmSize": z.array(z.string()).describe("List of VM sizes being checked.")
    .nullish(),
  "isFeasible": z.boolean().describe(
    "Boolean value indicating if the VM(s) in VmSize can be created.",
  ).nullish(),
  "messageCode": z.string().describe(
    "MessageCode indicating reason for success or failure.",
  ).nullish(),
  "message": z.string().describe(
    "Localized message to be displayed to the user to explain the check result.",
  ).nullish(),
});

const DeviceCapacityRequestInfoPropertiesInput = z.object({
  "vmPlacementQuery": z.array(z.array(z.string())).describe(
    "Array containing the sizes of the VMs for checking if its feasible to create them on the appliance.",
  ),
  "vmPlacementResults": z.array(VmPlacementRequestResultInput).describe(
    "Array of the VMs of the sizes in VmSizes can be provisioned on the appliance.",
  ).nullish(),
});

const SupportPackageRequestPropertiesInput = z.object({
  "minimumTimeStamp": z.string().describe(
    "MinimumTimeStamp from where logs need to be collected",
  ).nullish(),
  "maximumTimeStamp": z.string().describe(
    "Start of the timespan of the log collection",
  ).nullish(),
  "include": z.string().describe(
    "Type of files, which need to be included in the logs\nThis will contain the type of logs (Default/DefaultWithDumps/None/All/DefaultWithArchived)\nor a comma separated list of log types that are required",
  ).nullish(),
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

const ResourceMoveDetails = z.looseObject({
  "operationInProgress": z.string().describe(
    "Denotes whether move operation is in progress",
  ).nullish(),
  "operationInProgressLockTimeoutInUTC": z.string().describe(
    "Denotes the timeout of the operation to finish",
  ).nullish(),
});

const SubscriptionRegisteredFeatures = z.looseObject({
  "name": z.string().nullish(),
  "state": z.string().nullish(),
});

const SubscriptionProperties = z.looseObject({
  "tenantId": z.string().nullish(),
  "locationPlacementId": z.string().nullish(),
  "quotaId": z.string().nullish(),
  "serializedDetails": z.string().nullish(),
  "registeredFeatures": z.array(SubscriptionRegisteredFeatures).nullish(),
});

const EdgeProfileSubscription = z.looseObject({
  "registrationId": z.string().describe("Edge Subscription Registration ID")
    .nullish(),
  "id": z.string().describe("ARM ID of the subscription").nullish(),
  "state": z.string().nullish(),
  "registrationDate": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "properties": SubscriptionProperties.nullish(),
});

const EdgeProfile = z.looseObject({
  "subscription": EdgeProfileSubscription.describe("Edge Profile Subscription")
    .nullish(),
});

const DataResidency = z.looseObject({
  "type": z.string().describe("DataResidencyType enum").nullish(),
});

const DataBoxEdgeDeviceProperties = z.looseObject({
  "systemData": SystemData.describe("DataBoxEdge Device Properties").nullish(),
  "dataBoxEdgeDeviceStatus": z.string().describe(
    "The status of the Data Box Edge/Gateway device.",
  ).nullish(),
  "serialNumber": z.string().describe(
    "The Serial Number of Data Box Edge/Gateway device.",
  ).nullish(),
  "description": z.string().describe(
    "The Description of the Data Box Edge/Gateway device.",
  ).nullish(),
  "modelDescription": z.string().describe(
    "The description of the Data Box Edge/Gateway device model.",
  ).nullish(),
  "deviceType": z.string().describe(
    "The type of the Data Box Edge/Gateway device.",
  ).nullish(),
  "friendlyName": z.string().describe("The Data Box Edge/Gateway device name.")
    .nullish(),
  "culture": z.string().describe("The Data Box Edge/Gateway device culture.")
    .nullish(),
  "deviceModel": z.string().describe("The Data Box Edge/Gateway device model.")
    .nullish(),
  "deviceSoftwareVersion": z.string().describe(
    "The Data Box Edge/Gateway device software version.",
  ).nullish(),
  "deviceLocalCapacity": z.number().int().describe(
    "The Data Box Edge/Gateway device local capacity in MB.",
  ).nullish(),
  "timeZone": z.string().describe("The Data Box Edge/Gateway device timezone.")
    .nullish(),
  "deviceHcsVersion": z.string().describe(
    "The device software version number of the device (eg: 1.2.18105.6).",
  ).nullish(),
  "configuredRoleTypes": z.array(z.string()).describe(
    "Type of compute roles configured.",
  ).nullish(),
  "nodeCount": z.number().int().describe("The number of nodes in the cluster.")
    .nullish(),
  "resourceMoveDetails": ResourceMoveDetails.describe(
    "The details of the move operation on this resource.",
  ).nullish(),
  "edgeProfile": EdgeProfile.describe(
    "The details of Edge Profile for this resource",
  ).nullish(),
  "dataResidency": DataResidency.describe(
    "The details of data-residency related properties for this resource",
  ).nullish(),
  "kubernetesWorkloadProfile": z.string().describe(
    "Kubernetes Workload Profile",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("SKU name.").nullish(),
  "tier": z.string().describe("The SKU tier. This is based on the SKU name.")
    .nullish(),
});

const ResourceIdentity = z.looseObject({
  "type": z.string().describe("Identity type").nullish(),
  "principalId": z.string().describe("Service Principal Id backing the Msi")
    .nullish(),
  "tenantId": z.string().describe("Home Tenant Id").nullish(),
});

const DataBoxEdgeDevice = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The device name.").nullish(),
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
  "properties": DataBoxEdgeDeviceProperties.describe(
    "The properties of the Data Box Edge/Gateway device.",
  ).nullish(),
  "sku": Sku.describe("The SKU type.").nullish(),
  "etag": z.string().describe("The etag for the devices.").nullish(),
  "identity": ResourceIdentity.describe("Msi identity of the resource")
    .nullish(),
  "kind": z.string().describe("The kind of the device.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DataBoxEdgeDevicePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "etag": z.string().nullish(),
  "identity": ResourceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ResourceIdentityUpdate.nullish(),
  "properties": DataBoxEdgeDevicePropertiesPatchUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the data-box-edge-device (path parameter deviceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "dataResidency": DataResidencyInput.describe(
      "The details of data-residency related properties for this resource",
    ).nullish(),
    "edgeProfile": EdgeProfilePatchInput.describe(
      "Edge Profile property of the Data Box Edge/Gateway device",
    ).nullish(),
  }).describe("The properties of the Data Box Edge/Gateway device.").nullish(),
  "sku": SkuInput.describe("The SKU type.").nullish(),
  "etag": z.string().describe("The etag for the devices.").nullish(),
  "identity": ResourceIdentityInput.describe("Msi identity of the resource")
    .nullish(),
});

/** Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices. Registered at `@swamp/azure/databoxedge/data-box-edge-device`. */
export const model = {
  type: "@swamp/azure/databoxedge/data-box-edge-device",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, sku, etag, identity",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listOffers",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: listPublishers, listOffersbyPublisher, listSKUsWithinOffer",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.DataBoxEdge/dataBoxEdgeDevices as last read from Azure",
      schema: DataBoxEdgeDevice,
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
        "A data-box-edge-device found by list, named from its ARM ID",
      schema: DataBoxEdgeDevice,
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
        "Create the data-box-edge-device, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the properties of the Data Box Edge/Data Box Gateway device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-box-edge-device is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Modifies a Data Box Edge/Data Box Gateway resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the Data Box Edge/Data Box Gateway device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-box-edge-device resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "Specify $expand=details to populate additional fields related to the resource or Specify $skipToken=<token> to populate the next page in the list.",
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
    "downloadUpdates": {
      description:
        "Downloads the updates on a Data Box Edge/Data Box Gateway device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["downloadUpdates"],
          "downloadUpdates",
          args,
          true,
        ),
    },
    "generateCertificate": {
      description: "Generates certificate for activation key.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateCertificate"],
          "generateCertificate",
          args,
          true,
          "secretResult",
        ),
    },
    "getExtendedInformation": {
      description:
        "Gets additional information for the specified Azure Stack Edge/Data Box Gateway device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getExtendedInformation"],
          "getExtendedInformation",
          args,
          false,
          "secretResult",
        ),
    },
    "installUpdates": {
      description:
        "Installs the updates on the Data Box Edge/Data Box Gateway device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["installUpdates"],
          "installUpdates",
          args,
          true,
        ),
    },
    "scanForUpdates": {
      description:
        "Scans for updates on a Data Box Edge/Data Box Gateway device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["scanForUpdates"],
          "scanForUpdates",
          args,
          true,
        ),
    },
    "createOrUpdateSecuritySettings": {
      description:
        "Updates the security settings on a Data Box Edge/Data Box Gateway device.",
      arguments: z.object({
        "propertiesArg": SecuritySettingsPropertiesInput.describe(
          "Properties of the security settings.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createOrUpdateSecuritySettings"],
          "createOrUpdateSecuritySettings",
          args,
          true,
        ),
    },
    "updateExtendedInformation": {
      description:
        "Gets additional information for the specified Data Box Edge/Data Box Gateway device.",
      arguments: z.object({
        "clientSecretStoreId": z.string().describe(
          "The Key Vault ARM Id for client secrets",
        ).nullish(),
        "clientSecretStoreUrl": z.string().describe(
          "The url to access the Client Key Vault",
        ).nullish(),
        "channelIntegrityKeyName": z.string().describe(
          "The name for Channel Integrity Key stored in the Client Key Vault",
        ).nullish(),
        "channelIntegrityKeyVersion": z.string().describe(
          "The version of Channel Integrity Key stored in the Client Key Vault",
        ).nullish(),
        "syncStatus": z.string().describe(
          "For changing or to initiate the resync to key-vault set the status to KeyVaultSyncPending, rest of the status will not be applicable. Known values: KeyVaultSynced, KeyVaultSyncFailed, KeyVaultNotConfigured, KeyVaultSyncPending, KeyVaultSyncing, KeyVaultNotSynced.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateExtendedInformation"],
          "updateExtendedInformation",
          args,
          true,
          "secretResult",
        ),
    },
    "uploadCertificate": {
      description: "Uploads registration certificate for the device.",
      arguments: z.object({
        "propertiesArg": RawCertificateDataInput.describe(
          "The Base 64 encoded certificate raw data.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["uploadCertificate"],
          "uploadCertificate",
          args,
          true,
        ),
    },
    "checkResourceCreationFeasibility": {
      description:
        "Posts the device capacity request info to check feasibility.",
      arguments: z.object({
        "capacityName": z.string().describe("The capacity name.").optional(),
        "propertiesArg": DeviceCapacityRequestInfoPropertiesInput.describe(
          "The properties of the Device Capacity Request.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkResourceCreationFeasibility"],
          "checkResourceCreationFeasibility",
          args,
          true,
        ),
    },
    "listByDataBoxEdgeDevice": {
      description:
        "Gets all the nodes currently configured under this Data Box Edge device",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByDataBoxEdgeDevice"],
          "listByDataBoxEdgeDevice",
          args,
          false,
        ),
    },
    "triggerSupportPackage": {
      description: "Triggers support package on the device",
      arguments: z.object({
        "propertiesArg": SupportPackageRequestPropertiesInput.describe(
          "The TriggerSupportPackageRequest properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggerSupportPackage"],
          "triggerSupportPackage",
          args,
          true,
        ),
    },
    "listOffers": {
      description: "Returns list of all offers",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listOffers"],
          "listOffers",
          args,
          false,
        ),
    },
    "listPublishers": {
      description: "Returns list of publishers",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPublishers"],
          "listPublishers",
          args,
          false,
        ),
    },
    "listOffersbyPublisher": {
      description: "Returns List of Offers by Publisher name",
      arguments: z.object({
        "publisherName": z.string().describe("Path parameter publisherName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listOffersbyPublisher"],
          "listOffersbyPublisher",
          args,
          false,
        ),
    },
    "listSKUsWithinOffer": {
      description: "Returns List of SKUs Within Offer",
      arguments: z.object({
        "publisherName": z.string().describe("Path parameter publisherName."),
        "offerName": z.string().describe("Path parameter offerName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSKUsWithinOffer"],
          "listSKUsWithinOffer",
          args,
          false,
        ),
    },
  },
};
