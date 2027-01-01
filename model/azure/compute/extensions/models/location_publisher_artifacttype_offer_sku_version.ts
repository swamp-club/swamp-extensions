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

// Auto-generated extension model for @swamp/azure/compute/location-publisher-artifacttype-offer-sku-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/locations/publishers/artifacttypes/offers/skus/versions.
 *
 * Gets a virtual machine image.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus/{skus}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "locations/publishers/artifacttypes/offers/skus/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus/{skus}/versions/{version}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "publisherName": "publisherName",
      "offer": "offer",
      "skus": "skus",
      "version": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const PurchasePlan = z.looseObject({
  "publisher": z.string().describe("The publisher ID.").nullish(),
  "name": z.string().describe("The plan ID.").nullish(),
  "product": z.string().describe(
    "Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.",
  ).nullish(),
});

const OSDiskImage = z.looseObject({
  "operatingSystem": z.string().describe(
    "The operating system of the osDiskImage.",
  ).nullish(),
});

const DataDiskImage = z.looseObject({
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.",
  ).nullish(),
});

const AutomaticOSUpgradeProperties = z.looseObject({
  "automaticOSUpgradeSupported": z.boolean().describe(
    "Specifies whether automatic OS upgrade is supported on the image.",
  ).nullish(),
});

const DisallowedConfiguration = z.looseObject({
  "vmDiskType": z.string().describe("VM disk types which are disallowed.")
    .nullish(),
});

const VirtualMachineImageFeature = z.looseObject({
  "name": z.string().describe("The name of the feature.").nullish(),
  "value": z.string().describe("The corresponding value for the feature.")
    .nullish(),
});

const AlternativeOption = z.looseObject({
  "type": z.string().describe("Describes the type of the alternative option.")
    .nullish(),
  "value": z.string().describe(
    "Indicates the alternative option value specified by the Publisher. This is the Offer name when the type is Offer or the Plan name when the type is Plan.",
  ).nullish(),
});

const ImageDeprecationStatus = z.looseObject({
  "imageState": z.string().describe("Describes the state of the image.")
    .nullish(),
  "scheduledDeprecationTime": z.string().describe(
    "The time, in future, at which this image will be marked as deprecated. This scheduled time is chosen by the Publisher.",
  ).nullish(),
  "alternativeOption": AlternativeOption.describe(
    "Describes the alternative option specified by the Publisher for this image when this image is deprecated.",
  ).nullish(),
});

const VirtualMachineImageProperties = z.looseObject({
  "plan": PurchasePlan.describe(
    "Used for establishing the purchase context of any 3rd Party artifact through MarketPlace.",
  ).nullish(),
  "osDiskImage": OSDiskImage.describe("Contains the os disk image information.")
    .nullish(),
  "dataDiskImages": z.array(DataDiskImage).describe(
    "The list of data disk images information.",
  ).nullish(),
  "automaticOSUpgradeProperties": AutomaticOSUpgradeProperties.describe(
    "Describes automatic OS upgrade properties on the image.",
  ).nullish(),
  "hyperVGeneration": z.string().describe("Specifies the HyperVGeneration Type")
    .nullish(),
  "disallowed": DisallowedConfiguration.describe(
    "Specifies disallowed configuration for the VirtualMachine created from the image",
  ).nullish(),
  "features": z.array(VirtualMachineImageFeature).nullish(),
  "architecture": z.string().describe("Specifies the Architecture Type")
    .nullish(),
  "imageDeprecationStatus": ImageDeprecationStatus.describe(
    "Describes image deprecation status properties on the image.",
  ).nullish(),
});

const VirtualMachineImage = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "location": z.string().describe(
    "The supported Azure location of the resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Specifies the tags that are assigned to the virtual machine. For more information about using tags, see [Using tags to organize your Azure resources](https://docs.microsoft.com/azure/azure-resource-manager/resource-group-using-tags.md).",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the Virtual Machine.",
  ).nullish(),
  "properties": VirtualMachineImageProperties.describe(
    "Describes the properties of a Virtual Machine Image.",
  ).nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
  "publisherName": z.string().describe("Path parameter publisherName.")
    .optional(),
  "offer": z.string().describe("Path parameter offer.").optional(),
  "skus": z.string().describe("Path parameter skus.").optional(),
  "name": z.string().describe(
    "Name of the location-publisher-artifacttype-offer-sku-version (path parameter version).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Compute/locations/publishers/artifacttypes/offers/skus/versions. Registered at `@swamp/azure/compute/location-publisher-artifacttype-offer-sku-version`. */
export const model = {
  type:
    "@swamp/azure/compute/location-publisher-artifacttype-offer-sku-version",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, location, publisherName, offer, skus, name",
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
        "Microsoft.Compute/locations/publishers/artifacttypes/offers/skus/versions as last read from Azure",
      schema: VirtualMachineImage,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a virtual machine image.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-publisher-artifacttype-offer-sku-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
