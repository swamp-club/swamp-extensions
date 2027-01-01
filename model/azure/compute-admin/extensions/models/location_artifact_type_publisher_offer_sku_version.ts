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

// Auto-generated extension model for @swamp/azure/compute-admin/location-artifact-type-publisher-offer-sku-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute.Admin/locations/artifactTypes/publishers/offers/skus/versions.
 *
 * Returns the specific platform image matching publisher, offer, skus and version.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/artifactTypes/platformImage/publishers/{publisher}/offers/{offer}/skus/{sku}/versions/{version}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/artifactTypes/platformImage/publishers/{publisher}/offers/{offer}/skus/{sku}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/artifactTypes/platformImage/publishers/{publisher}/offers/{offer}/skus/{sku}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute.Admin",
    "resourceType": "locations/artifactTypes/publishers/offers/skus/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/artifactTypes/platformImage/publishers/{publisher}/offers/{offer}/skus/{sku}/versions/{version}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "publisher": "publisher",
      "offer": "offer",
      "sku": "sku",
      "version": "name",
    },
    "knownApiVersions": [
      "2015-12-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const OsDiskInput = z.object({
  "osType": z.string().describe(
    "Operating system type. Known values: Unknown, Windows, Linux.",
  ).nullish(),
  "uri": z.string().describe("Location of the disk.").nullish(),
});

const DataDiskInput = z.object({
  "lun": z.number().int().describe("Logical unit number.").nullish(),
  "uri": z.string().describe("Location of the disk template.").nullish(),
});

const ImageDetailsInput = z.object({
  "billingPartNumber": z.string().describe(
    "The part number is used to bill for software costs.",
  ).nullish(),
});

const PlatformImagePropertiesInput = z.object({
  "osDisk": OsDiskInput.describe(
    "Operating system used for this platform image.",
  ).nullish(),
  "dataDisks": z.array(DataDiskInput).describe(
    "Data disks used by the platform image.",
  ).nullish(),
  "details": ImageDetailsInput.describe("Information about the image.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning status of the platform image. Known values: Creating, Failed, Succeeded, Canceled.",
  ).nullish(),
});

const OsDiskCreate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "uri": z.string().nullish(),
});

const DataDiskCreate: z.ZodType = z.object({
  "lun": z.number().int().nullish(),
  "uri": z.string().nullish(),
});

const ImageDetailsCreate: z.ZodType = z.object({
  "billingPartNumber": z.string().nullish(),
});

const PlatformImagePropertiesCreate: z.ZodType = z.object({
  "osDisk": OsDiskCreate.nullish(),
  "dataDisks": z.array(DataDiskCreate).nullish(),
  "details": ImageDetailsCreate.nullish(),
  "provisioningState": z.string().nullish(),
});

const OsDisk = z.looseObject({
  "osType": z.string().describe("Operating system type.").nullish(),
  "uri": z.string().describe("Location of the disk.").nullish(),
});

const DataDisk = z.looseObject({
  "lun": z.number().int().describe("Logical unit number.").nullish(),
  "uri": z.string().describe("Location of the disk template.").nullish(),
});

const ImageDetails = z.looseObject({
  "billingPartNumber": z.string().describe(
    "The part number is used to bill for software costs.",
  ).nullish(),
});

const PlatformImageProperties = z.looseObject({
  "osDisk": OsDisk.describe("Operating system used for this platform image.")
    .nullish(),
  "dataDisks": z.array(DataDisk).describe(
    "Data disks used by the platform image.",
  ).nullish(),
  "details": ImageDetails.describe("Information about the image.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning status of the platform image.",
  ).nullish(),
});

const PlatformImage = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "properties": PlatformImageProperties.describe("Platform image properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PlatformImagePropertiesCreate.nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
  "publisher": z.string().describe("Path parameter publisher.").optional(),
  "offer": z.string().describe("Path parameter offer.").optional(),
  "sku": z.string().describe("Path parameter sku.").optional(),
  "name": z.string().describe(
    "Name of the location-artifact-type-publisher-offer-sku-version (path parameter version).",
  ).optional(),
  "properties": PlatformImagePropertiesInput.describe(
    "Platform image properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute.Admin/locations/artifactTypes/publishers/offers/skus/versions. Registered at `@swamp/azure/compute-admin/location-artifact-type-publisher-offer-sku-version`. */
export const model = {
  type:
    "@swamp/azure/compute-admin/location-artifact-type-publisher-offer-sku-version",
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
        "Microsoft.Compute.Admin/locations/artifactTypes/publishers/offers/skus/versions as last read from Azure",
      schema: PlatformImage,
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
    create: {
      description:
        "Create the location-artifact-type-publisher-offer-sku-version, or converge it to the definition (PUT is idempotent).",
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
        "Returns the specific platform image matching publisher, offer, skus and version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-artifact-type-publisher-offer-sku-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a platform image",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
