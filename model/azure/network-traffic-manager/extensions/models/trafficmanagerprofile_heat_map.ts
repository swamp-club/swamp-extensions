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

// Auto-generated extension model for @swamp/azure/network-traffic-manager/trafficmanagerprofile-heat-map
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/trafficmanagerprofiles/heatMaps.
 *
 * Gets latest heatmap for Traffic Manager profile.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/heatMaps/{heatMapType}",
    "lro": false,
    "query": [
      {
        "arg": "topLeft",
        "wire": "topLeft",
      },
      {
        "arg": "botRight",
        "wire": "botRight",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2017-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "trafficmanagerprofiles/heatMaps",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/heatMaps/{heatMapType}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "heatMapType": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2017-09-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const HeatMapEndpoint = z.looseObject({
  "resourceId": z.string().describe(
    "The ARM Resource ID of this Traffic Manager endpoint.",
  ).nullish(),
  "endpointId": z.number().int().describe(
    "A number uniquely identifying this endpoint in query experiences.",
  ).nullish(),
});

const QueryExperience = z.looseObject({
  "endpointId": z.number().int().describe(
    "The id of the endpoint from the 'endpoints' array which these queries were routed to.",
  ).nullish(),
  "queryCount": z.number().int().describe(
    "The number of queries originating from this location.",
  ).nullish(),
  "latency": z.number().describe(
    "The latency experienced by queries originating from this location.",
  ).nullish(),
});

const TrafficFlow = z.looseObject({
  "sourceIp": z.string().describe(
    "The IP address that this query experience originated from.",
  ).nullish(),
  "latitude": z.number().describe(
    "The approximate latitude that these queries originated from.",
  ).nullish(),
  "longitude": z.number().describe(
    "The approximate longitude that these queries originated from.",
  ).nullish(),
  "queryExperiences": z.array(QueryExperience).describe(
    "The query experiences produced in this HeatMap calculation.",
  ).nullish(),
});

const HeatMapProperties = z.looseObject({
  "startTime": z.string().describe(
    "The beginning of the time window for this HeatMap, inclusive.",
  ).nullish(),
  "endTime": z.string().describe(
    "The ending of the time window for this HeatMap, exclusive.",
  ).nullish(),
  "endpoints": z.array(HeatMapEndpoint).describe(
    "The endpoints used in this HeatMap calculation.",
  ).nullish(),
  "trafficFlows": z.array(TrafficFlow).describe(
    "The traffic flows produced in this HeatMap calculation.",
  ).nullish(),
});

const HeatMapModel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficManagerProfiles/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Network/trafficManagerProfiles.",
  ).nullish(),
  "properties": HeatMapProperties.describe(
    "The properties of the Traffic Manager HeatMap.",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "name": z.string().describe(
    "Name of the trafficmanagerprofile-heat-map (path parameter heatMapType).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Network/trafficmanagerprofiles/heatMaps. Registered at `@swamp/azure/network-traffic-manager/trafficmanagerprofile-heat-map`. */
export const model = {
  type: "@swamp/azure/network-traffic-manager/trafficmanagerprofile-heat-map",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Network/trafficmanagerprofiles/heatMaps as last read from Azure",
      schema: HeatMapModel,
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
      description: "Gets latest heatmap for Traffic Manager profile.",
      arguments: z.object({
        "topLeft": z.array(z.number()).describe(
          "The top left latitude,longitude pair of the rectangular viewport to query for.",
        ).optional(),
        "botRight": z.array(z.number()).describe(
          "The bottom right latitude,longitude pair of the rectangular viewport to query for.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the trafficmanagerprofile-heat-map is gone.",
      arguments: z.object({
        "topLeft": z.array(z.number()).describe(
          "The top left latitude,longitude pair of the rectangular viewport to query for.",
        ).optional(),
        "botRight": z.array(z.number()).describe(
          "The bottom right latitude,longitude pair of the rectangular viewport to query for.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
