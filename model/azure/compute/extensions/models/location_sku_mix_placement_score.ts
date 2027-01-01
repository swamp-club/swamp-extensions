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

// Auto-generated extension model for @swamp/azure/compute/location-sku-mix-placement-score
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/locations/skuMixPlacementScores.
 *
 * Contains metadata of the SkuMixPlacement scoring resource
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/skuMixPlacementScores/recommendations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
    ],
  },
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/skuMixPlacementScores/recommendations/generate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "zones",
        "wire": "zones",
      },
      {
        "arg": "capacityProfile",
        "wire": "capacityProfile",
      },
      {
        "arg": "instanceDescription",
        "wire": "instanceDescription",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "locations/skuMixPlacementScores",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/skuMixPlacementScores/recommendations",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
    },
    "knownApiVersions": [
      "2026-10-05-preview",
      "2026-09-05-preview",
      "2026-05-05-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SkuMixPlacementSpotPriorityProfileInput = z.object({
  "maxPricePerVm": z.number().describe(
    "Maximum price per VM the customer is willing to pay. Default: -1 (no price restriction).",
  ).nullish(),
});

const SkuMixPlacementZonePreferenceInput = z.object({
  "zone": z.string().describe('Logical zone (e.g. "1", "2", "3").'),
  "rank": z.number().int().describe(
    "Rank of the zone. Lower values = higher priority (0 is highest).",
  ).nullish(),
  "targetMaxCapacity": z.number().int().describe(
    "Best-effort limit to avoid allocating more than this count within the zone. Used with the Prioritized strategy.",
  ).nullish(),
});

const SkuMixPlacementZoneAllocationPolicyInput = z.object({
  "distributionStrategy": z.string().describe(
    "Distribution strategy for allocating capacity across zones. Known values: BestEffortBalanced, Prioritized, BestEffortSingleZone.",
  ).nullish(),
  "zonePreferences": z.array(SkuMixPlacementZonePreferenceInput).describe(
    "Per-zone allocation preferences. Used with the Prioritized strategy.",
  ).nullish(),
});

const SkuMixPlacementCapacityProfileInput = z.object({
  "capacity": z.number().int().describe(
    "The capacity to run the workload. For VMs: [1..10,000]. For vCPUs: [1..100,000].",
  ),
  "capacityType": z.string().describe(
    "The unit type for the capacity value. Known values: VM, VCpu.",
  ),
  "priority": z.string().describe(
    "The priority of the VMs to allocate. Known values: Regular, Spot.",
  ),
  "spotPriorityProfile": SkuMixPlacementSpotPriorityProfileInput.describe(
    "Contains spot-specific configuration.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "The allocation strategy for determining the optimal SKU split. Known values: LowestPrice, Prioritized, EvictionOptimized.",
  ).nullish(),
  "osType": z.string().describe(
    "The OS type. Required when allocationStrategy is LowestPrice because pricing varies by OS. Known values: Windows, Linux.",
  ).nullish(),
  "zoneAllocationPolicy": SkuMixPlacementZoneAllocationPolicyInput.describe(
    "Zone allocation policy. Default: BestEffortBalanced.",
  ).nullish(),
});

const SkuMixPlacementVMSizeInput = z.object({
  "name": z.string().describe("SKU name (e.g. Standard_D2s_v3)."),
  "rank": z.number().int().describe(
    "Rank of the VM size. Lower = higher priority (starting at 0). Only valid with Prioritized strategy.",
  ).nullish(),
});

const SkuMixPlacementInstanceDescriptionInput = z.object({
  "vmSizes": z.array(SkuMixPlacementVMSizeInput).describe(
    "The list of VM sizes to consider for placement.",
  ),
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

const SkuMixPlacementProperties = z.looseObject({
  "supportedResourceTypes": z.array(z.string()).describe(
    "Describes what resource types are supported by the mix placement scoring service.",
  ).nullish(),
});

const SkuMixPlacementBase = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the SkuMixPlacementBase").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SkuMixPlacementProperties.describe(
    "The resource-specific properties for this resource.",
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

/** Swamp extension model for Microsoft.Compute/locations/skuMixPlacementScores. Registered at `@swamp/azure/compute/location-sku-mix-placement-score`. */
export const model = {
  type: "@swamp/azure/compute/location-sku-mix-placement-score",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location",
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
        "Microsoft.Compute/locations/skuMixPlacementScores as last read from Azure",
      schema: SkuMixPlacementBase,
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
      description: "Gets SkuMixPlacement scoring metadata.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-sku-mix-placement-score is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    "post": {
      description: "Generates placement scores for VM SKU mix placement.",
      arguments: z.object({
        "zones": z.array(z.string()).describe(
          'Optional logical zones to consider (e.g. ["1","2","3"]). Omitted or empty implies regional deployment.',
        ).nullish(),
        "capacityProfile": SkuMixPlacementCapacityProfileInput.describe(
          "All capacity-related properties.",
        ).nullish(),
        "instanceDescription": SkuMixPlacementInstanceDescriptionInput.describe(
          "Describes how the service should choose candidate VM sizes.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["post"], "post", args, true),
    },
  },
};
