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

// Auto-generated extension model for @swamp/azure/compute/location-shared-gallery-image
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/locations/sharedGalleries/images.
 *
 * Get a shared gallery image by subscription id or tenant id.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-07-01",
      "2020-09-30",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images",
    "lro": false,
    "query": [
      {
        "arg": "sharedTo",
        "wire": "sharedTo",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-07-01",
      "2020-09-30",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "locations/sharedGalleries/images",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "galleryUniqueName": "galleryUniqueName",
      "galleryImageName": "name",
    },
    "knownApiVersions": [
      "2026-03-03",
      "2025-12-03",
      "2025-03-03",
      "2024-03-03",
      "2023-07-03",
      "2022-08-03",
      "2022-03-03",
      "2022-01-03",
      "2021-07-01",
      "2020-09-30",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SharedGalleryIdentifier = z.looseObject({
  "uniqueId": z.string().describe("The unique id of this shared gallery.")
    .nullish(),
});

const GalleryImageIdentifier = z.looseObject({
  "publisher": z.string().describe(
    "The name of the gallery image definition publisher.",
  ).nullish(),
  "offer": z.string().describe(
    "The name of the gallery image definition offer.",
  ).nullish(),
  "sku": z.string().describe("The name of the gallery image definition SKU.")
    .nullish(),
});

const ResourceRange = z.looseObject({
  "min": z.number().int().describe("The minimum number of the resource.")
    .nullish(),
  "max": z.number().int().describe("The maximum number of the resource.")
    .nullish(),
});

const RecommendedMachineConfiguration = z.looseObject({
  "vCPUs": ResourceRange.describe("Describes the resource range.").nullish(),
  "memory": ResourceRange.describe("Describes the resource range.").nullish(),
});

const Disallowed = z.looseObject({
  "diskTypes": z.array(z.string()).describe("A list of disk types.").nullish(),
});

const GalleryImageFeature = z.looseObject({
  "name": z.string().describe("The name of the gallery image feature.")
    .nullish(),
  "value": z.string().describe("The value of the gallery image feature.")
    .nullish(),
  "startsAtVersion": z.string().describe(
    "The minimum gallery image version which supports this feature.",
  ).nullish(),
});

const ImagePurchasePlan = z.looseObject({
  "name": z.string().describe("The plan ID.").nullish(),
  "publisher": z.string().describe("The publisher ID.").nullish(),
  "product": z.string().describe("The product ID.").nullish(),
});

const SharedGalleryImageProperties = z.looseObject({
  "osType": z.string().describe(
    "This property allows you to specify the type of the OS that is included in the disk when creating a VM from a managed image. Possible values are: **Windows,** **Linux.**",
  ).nullish(),
  "osState": z.string().describe(
    "This property allows the user to specify whether the virtual machines created under this image are 'Generalized' or 'Specialized'.",
  ).nullish(),
  "endOfLifeDate": z.string().describe(
    "The end of life date of the gallery image definition. This property can be used for decommissioning purposes. This property is updatable.",
  ).nullish(),
  "identifier": GalleryImageIdentifier.describe(
    "This is the gallery image definition identifier.",
  ).nullish(),
  "recommended": RecommendedMachineConfiguration.describe(
    "The properties describe the recommended machine configuration for this Image Definition. These properties are updatable.",
  ).nullish(),
  "disallowed": Disallowed.describe("Describes the disallowed disk types.")
    .nullish(),
  "hyperVGeneration": z.string().describe(
    "The hypervisor generation of the Virtual Machine. Applicable to OS disks only.",
  ).nullish(),
  "features": z.array(GalleryImageFeature).describe(
    "A list of gallery image features.",
  ).nullish(),
  "purchasePlan": ImagePurchasePlan.describe(
    "Describes the gallery image definition purchase plan. This is used by marketplace images.",
  ).nullish(),
  "architecture": z.string().describe(
    "The architecture of the image. Applicable to OS disks only.",
  ).nullish(),
  "privacyStatementUri": z.string().describe(
    "Privacy statement uri for the current community gallery image.",
  ).nullish(),
  "eula": z.string().describe(
    "End-user license agreement for the current community gallery image.",
  ).nullish(),
  "artifactTags": z.record(z.string(), z.string().nullable()).describe(
    "The artifact tags of a shared gallery resource.",
  ).nullish(),
});

const SharedGalleryImage = z.looseObject({
  "name": z.string().describe("Resource name").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "identifier": SharedGalleryIdentifier.describe(
    "The identifier information of shared gallery.",
  ).nullish(),
  "properties": SharedGalleryImageProperties.describe(
    "Describes the properties of a gallery image definition.",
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
  "galleryUniqueName": z.string().describe("Path parameter galleryUniqueName.")
    .optional(),
  "name": z.string().describe(
    "Name of the location-shared-gallery-image (path parameter galleryImageName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Compute/locations/sharedGalleries/images. Registered at `@swamp/azure/compute/location-shared-gallery-image`. */
export const model = {
  type: "@swamp/azure/compute/location-shared-gallery-image",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, galleryUniqueName, name",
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
        "Microsoft.Compute/locations/sharedGalleries/images as last read from Azure",
      schema: SharedGalleryImage,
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
        "A location-shared-gallery-image found by list, named from its ARM ID",
      schema: SharedGalleryImage,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get a shared gallery image by subscription id or tenant id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-shared-gallery-image is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-shared-gallery-image resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "sharedTo": z.string().describe(
          "The query parameter to decide what shared galleries to fetch when doing listing operations. Known values: tenant.",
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
