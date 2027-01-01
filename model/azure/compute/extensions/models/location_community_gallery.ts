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

// Auto-generated extension model for @swamp/azure/compute/location-community-gallery
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/locations/communityGalleries.
 *
 * Get a community gallery by gallery public name.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "locations/communityGalleries",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "publicGalleryName": "name",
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

const CommunityGalleryMetadata = z.looseObject({
  "publisherUri": z.string().describe(
    "The publisher URI of this community gallery.",
  ).nullish(),
  "publisherContact": z.string().describe(
    "The publisher email id of this community gallery.",
  ).nullish(),
  "eula": z.string().describe(
    "The end-user license agreement for this community gallery.",
  ).nullish(),
  "publicNames": z.array(z.string()).describe(
    "A list of public names the gallery has.",
  ).nullish(),
  "privacyStatementUri": z.string().describe(
    "The link for the privacy statement of this community gallery from the gallery publisher.",
  ).nullish(),
});

const CommunityGalleryProperties = z.looseObject({
  "disclaimer": z.string().describe(
    "The disclaimer for a community gallery resource.",
  ).nullish(),
  "artifactTags": z.record(z.string(), z.string().nullable()).describe(
    "The artifact tags of a community gallery resource.",
  ).nullish(),
  "communityMetadata": CommunityGalleryMetadata.describe(
    "The metadata of community gallery.",
  ).nullish(),
});

const CommunityGallery = z.looseObject({
  "name": z.string().describe("Resource name").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "identifier": CommunityGalleryIdentifier.describe(
    "The identifier information of community gallery.",
  ).nullish(),
  "properties": CommunityGalleryProperties.describe(
    "Describes the properties of a community gallery.",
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
    "Name of the location-community-gallery (path parameter publicGalleryName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Compute/locations/communityGalleries. Registered at `@swamp/azure/compute/location-community-gallery`. */
export const model = {
  type: "@swamp/azure/compute/location-community-gallery",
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
        "Microsoft.Compute/locations/communityGalleries as last read from Azure",
      schema: CommunityGallery,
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
      description: "Get a community gallery by gallery public name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-community-gallery is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
