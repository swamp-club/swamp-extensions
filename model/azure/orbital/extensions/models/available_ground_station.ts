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

// Auto-generated extension model for @swamp/azure/orbital/available-ground-station
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Orbital/availableGroundStations.
 *
 * Gets the specified available ground station.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Orbital/availableGroundStations/{groundStationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-03-01",
    ],
  },
  "list:listByCapability": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Orbital/availableGroundStations",
    "lro": false,
    "query": [
      {
        "arg": "capability",
        "wire": "capability",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Orbital",
    "resourceType": "availableGroundStations",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Orbital/availableGroundStations/{groundStationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "groundStationName": "name",
    },
    "knownApiVersions": [
      "2022-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AvailableGroundStation = z.looseObject({
  "id": z.string().describe("ID of groundStation.").nullish(),
  "name": z.string().describe("Name of the ground station.").nullish(),
  "location": z.string().describe("Azure region.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": z.looseObject({
    "city": z.string().describe("City of ground station.").nullish(),
    "providerName": z.string().describe("Ground station provider name.")
      .nullish(),
    "longitudeDegrees": z.number().describe(
      "Longitude of the ground station in decimal degrees.",
    ).nullish(),
    "latitudeDegrees": z.number().describe(
      "Latitude of the ground station in decimal degrees.",
    ).nullish(),
    "altitudeMeters": z.number().describe("Altitude of the ground station.")
      .nullish(),
    "releaseMode": z.string().describe("Release Status of a ground station.")
      .nullish(),
  }).describe("The properties bag for this resource.").nullish(),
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
  "name": z.string().describe(
    "Name of the available-ground-station (path parameter groundStationName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Orbital/availableGroundStations. Registered at `@swamp/azure/orbital/available-ground-station`. */
export const model = {
  type: "@swamp/azure/orbital/available-ground-station",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, name",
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
        "Microsoft.Orbital/availableGroundStations as last read from Azure",
      schema: AvailableGroundStation,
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
        "A available-ground-station found by list, named from its ARM ID",
      schema: AvailableGroundStation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the specified available ground station.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the available-ground-station is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List available-ground-station resources; each is stored as an item named from its ARM ID. Operations: listByCapability.",
      arguments: z.object({
        listOperation: z.enum(["listByCapability"]).default("listByCapability")
          .describe("Which list operation to call"),
        "capability": z.string().describe(
          "Ground Station Capability. Known values: EarthObservation, Communication.",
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
