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

// Auto-generated extension model for @swamp/azure/compute/location-shared-gallery
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/locations/sharedGalleries.
 *
 * Get a shared gallery by subscription id or tenant id.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries",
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
    "resourceType": "locations/sharedGalleries",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "galleryUniqueName": "name",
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

const SharedGalleryProperties = z.looseObject({
  "artifactTags": z.record(z.string(), z.string().nullable()).describe(
    "The artifact tags of a shared gallery resource.",
  ).nullish(),
});

const SharedGallery = z.looseObject({
  "name": z.string().describe("Resource name").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "identifier": SharedGalleryIdentifier.describe(
    "The identifier information of shared gallery.",
  ).nullish(),
  "properties": SharedGalleryProperties.describe(
    "Specifies the properties of a shared gallery",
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
  "name": z.string().describe(
    "Name of the location-shared-gallery (path parameter galleryUniqueName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Compute/locations/sharedGalleries. Registered at `@swamp/azure/compute/location-shared-gallery`. */
export const model = {
  type: "@swamp/azure/compute/location-shared-gallery",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, name",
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
        "Microsoft.Compute/locations/sharedGalleries as last read from Azure",
      schema: SharedGallery,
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
        "A location-shared-gallery found by list, named from its ARM ID",
      schema: SharedGallery,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a shared gallery by subscription id or tenant id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-shared-gallery is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-shared-gallery resources; each is stored as an item named from its ARM ID. Operations: list.",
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
