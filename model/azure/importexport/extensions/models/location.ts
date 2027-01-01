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

// Auto-generated extension model for @swamp/azure/importexport/location
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ImportExport/locations.
 *
 * Returns the details about a location to which you can ship the disks associated with an import or export job. A location is an Azure region.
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
    "path": "/providers/Microsoft.ImportExport/locations/{locationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2020-08-01",
      "2016-11-01",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.ImportExport/locations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2020-08-01",
      "2016-11-01",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ImportExport",
    "resourceType": "locations",
    "instancePath":
      "/providers/Microsoft.ImportExport/locations/{locationName}",
    "pathParams": {
      "locationName": "name",
    },
    "knownApiVersions": [
      "2021-01-01",
      "2020-08-01",
      "2016-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const Location = z.looseObject({
  "id": z.string().describe(
    "Specifies the resource identifier of the location. ",
  ).nullish(),
  "name": z.string().describe(
    "Specifies the name of the location. Use List Locations to get all supported locations. ",
  ).nullish(),
  "type": z.string().describe("Specifies the type of the location. ").nullish(),
  "properties": z.looseObject({
    "recipientName": z.string().describe(
      "The recipient name to use when shipping the drives to the Azure data center. ",
    ).nullish(),
    "streetAddress1": z.string().describe(
      "The first line of the street address to use when shipping the drives to the Azure data center. ",
    ).nullish(),
    "streetAddress2": z.string().describe(
      "The second line of the street address to use when shipping the drives to the Azure data center. ",
    ).nullish(),
    "city": z.string().describe(
      "The city name to use when shipping the drives to the Azure data center. ",
    ).nullish(),
    "stateOrProvince": z.string().describe(
      "The state or province to use when shipping the drives to the Azure data center. ",
    ).nullish(),
    "postalCode": z.string().describe(
      "The postal code to use when shipping the drives to the Azure data center. ",
    ).nullish(),
    "countryOrRegion": z.string().describe(
      "The country or region to use when shipping the drives to the Azure data center. ",
    ).nullish(),
    "phone": z.string().describe("The phone number for the Azure data center. ")
      .nullish(),
    "additionalShippingInformation": z.string().describe(
      "Additional shipping information for customer, specific to datacenter to which customer should send their disks.",
    ).nullish(),
    "supportedCarriers": z.array(z.string()).describe(
      "A list of carriers that are supported at this location. ",
    ).nullish(),
    "alternateLocations": z.array(z.string()).describe(
      "A list of location IDs that should be used to ship shipping drives to for jobs created against the current location. If the current location is active, it will be part of the list. If it is temporarily closed due to maintenance, this list may contain other locations. ",
    ).nullish(),
  }).describe("location properties").nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the location (path parameter locationName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ImportExport/locations. Registered at `@swamp/azure/importexport/location`. */
export const model = {
  type: "@swamp/azure/importexport/location",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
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
      description: "Microsoft.ImportExport/locations as last read from Azure",
      schema: Location,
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
      description: "A location found by list, named from its ARM ID",
      schema: Location,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Returns the details about a location to which you can ship the disks associated with an import or export job. A location is an Azure region.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Specifies the preferred language for the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location is gone.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Specifies the preferred language for the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "Accept-Language": z.string().describe(
          "Specifies the preferred language for the response.",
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
