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

// Auto-generated extension model for @swamp/azure/compute/location-community-gallery-image-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/locations/communityGalleries/images/versions.
 *
 * Get a community gallery image version.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}/versions/{galleryImageVersionName}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}/versions",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "locations/communityGalleries/images/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}/versions/{galleryImageVersionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "publicGalleryName": "publicGalleryName",
      "galleryImageName": "galleryImageName",
      "galleryImageVersionName": "name",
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
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CommunityGalleryIdentifier = z.looseObject({
  "uniqueId": z.string().describe("The unique id of this community gallery.")
    .nullish(),
});

const SharedGalleryOSDiskImage = z.looseObject({
  "diskSizeGB": z.number().int().describe(
    "This property indicates the size of the VHD to be created.",
  ).nullish(),
  "hostCaching": z.string().describe(
    "The host caching of the disk. Valid values are 'None', 'ReadOnly', and 'ReadWrite'",
  ).nullish(),
});

const SharedGalleryDataDiskImage = z.looseObject({
  "diskSizeGB": z.number().int().describe(
    "This property indicates the size of the VHD to be created.",
  ).nullish(),
  "hostCaching": z.string().describe(
    "The host caching of the disk. Valid values are 'None', 'ReadOnly', and 'ReadWrite'",
  ).nullish(),
  "lun": z.number().int().describe(
    "This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.",
  ).nullish(),
});

const SharedGalleryImageVersionStorageProfile = z.looseObject({
  "osDiskImage": SharedGalleryOSDiskImage.describe("This is the OS disk image.")
    .nullish(),
  "dataDiskImages": z.array(SharedGalleryDataDiskImage).describe(
    "A list of data disk images.",
  ).nullish(),
});

const CommunityGalleryImageVersionProperties = z.looseObject({
  "publishedDate": z.string().describe(
    "The published date of the gallery image version Definition. This property can be used for decommissioning purposes. This property is updatable.",
  ).nullish(),
  "endOfLifeDate": z.string().describe(
    "The end of life date of the gallery image version Definition. This property can be used for decommissioning purposes. This property is updatable.",
  ).nullish(),
  "excludeFromLatest": z.boolean().describe(
    "If set to true, Virtual Machines deployed from the latest version of the Image Definition won't use this Image Version.",
  ).nullish(),
  "storageProfile": SharedGalleryImageVersionStorageProfile.describe(
    "Describes the storage profile of the image version.",
  ).nullish(),
  "disclaimer": z.string().describe(
    "The disclaimer for a community gallery resource.",
  ).nullish(),
  "artifactTags": z.record(z.string(), z.string().nullable()).describe(
    "The artifact tags of a community gallery resource.",
  ).nullish(),
  "consumptionEndTime": z.string().describe(
    "The timestamp after which a soft-deleted gallery image version is no longer consumable for VM/VMSS creation or VMSS scale out. It is calculated from the soft-deleted time plus the retention period, and is not present for active gallery image versions. In dateTime offset format.",
  ).nullish(),
  "imageState": z.string().describe(
    "The state of the gallery image version, derived from its soft-delete status.",
  ).nullish(),
});

const CommunityGalleryImageVersion = z.looseObject({
  "name": z.string().describe("Resource name").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "identifier": CommunityGalleryIdentifier.describe(
    "The identifier information of community gallery.",
  ).nullish(),
  "properties": CommunityGalleryImageVersionProperties.describe(
    "Describes the properties of a gallery image version.",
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
  "publicGalleryName": z.string().describe("Path parameter publicGalleryName.")
    .optional(),
  "galleryImageName": z.string().describe("Path parameter galleryImageName.")
    .optional(),
  "name": z.string().describe(
    "Name of the location-community-gallery-image-version (path parameter galleryImageVersionName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Compute/locations/communityGalleries/images/versions. Registered at `@swamp/azure/compute/location-community-gallery-image-version`. */
export const model = {
  type: "@swamp/azure/compute/location-community-gallery-image-version",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, location, publicGalleryName, galleryImageName, name",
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
        "Microsoft.Compute/locations/communityGalleries/images/versions as last read from Azure",
      schema: CommunityGalleryImageVersion,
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
        "A location-community-gallery-image-version found by list, named from its ARM ID",
      schema: CommunityGalleryImageVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a community gallery image version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-community-gallery-image-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-community-gallery-image-version resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
