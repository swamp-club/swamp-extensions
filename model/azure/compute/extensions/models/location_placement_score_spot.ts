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

// Auto-generated extension model for @swamp/azure/compute/location-placement-score-spot
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/locations/placementScores.
 *
 * Contains metadata of the Spot Placement Scores resource.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/placementScores/spot",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-05",
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
      "2025-06-05",
      "2025-02-01-preview",
      "2024-06-01-preview",
    ],
  },
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/placementScores/spot/generate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "desiredLocations",
        "wire": "desiredLocations",
      },
      {
        "arg": "desiredSizes",
        "wire": "desiredSizes",
      },
      {
        "arg": "desiredCount",
        "wire": "desiredCount",
      },
      {
        "arg": "availabilityZones",
        "wire": "availabilityZones",
      },
      {
        "arg": "priority",
        "wire": "priority",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-05",
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
      "2025-06-05",
      "2025-02-01-preview",
      "2024-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "locations/placementScores",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/placementScores/spot",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
    },
    "knownApiVersions": [
      "2026-12-05",
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
      "2025-06-05",
      "2025-02-01-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ResourceSizeInput = z.object({
  "sku": z.string().describe("The resource's CRP virtual machine SKU size.")
    .nullish(),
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

const PlacementScoresProperties = z.looseObject({
  "supportedResourceTypes": z.array(z.string()).describe(
    "Describes the supported resource types for placement scoring.",
  ).nullish(),
});

const SpotPlacementScoresBase = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PlacementScoresProperties.describe(
    "Contains additional properties of a placement scores resource.",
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
});

/** Swamp extension model for Microsoft.Compute/locations/placementScores. Registered at `@swamp/azure/compute/location-placement-score-spot`. */
export const model = {
  type: "@swamp/azure/compute/location-placement-score-spot",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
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
        "Microsoft.Compute/locations/placementScores as last read from Azure",
      schema: SpotPlacementScoresBase,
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
      description: "Gets Spot Placement Scores metadata.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-placement-score-spot is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    "post": {
      description: "Generates placement scores for Spot VM skus.",
      arguments: z.object({
        "desiredLocations": z.array(z.string()).describe(
          "The desired regions. If not set, the location from the request URI is used as the desired location. Each location in this list must be a valid Azure region.",
        ).nullish(),
        "desiredSizes": z.array(ResourceSizeInput).describe(
          "The desired virtual machine SKU sizes.",
        ).nullish(),
        "desiredCount": z.number().int().describe(
          "Desired instance count per region/zone based on the scope. If not set, defaults to 1.",
        ).nullish(),
        "availabilityZones": z.boolean().describe(
          "Defines if the scope is zonal or regional.",
        ).nullish(),
        "priority": z.string().describe(
          "The virtual machine priority to generate placement scores for: `Spot` scores Classic Spot capacity and `SpotPlus` scores Spot Plus capacity. The value is matched case-insensitively and leading or trailing whitespace is not trimmed. An explicit value is honored whether or not Spot Plus placement scores are enabled for the subscription. If omitted or null, `SpotPlus` is used when Spot Plus placement scores are enabled for the subscription; otherwise `Spot` is used. Any other value, including an empty or whitespace-only string or a non-string value, is rejected with HTTP status 400 and error code `ParameterValueInvalid`; the error message lists the allowed values. Known values: Spot, SpotPlus.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["post"], "post", args, true),
    },
  },
};
