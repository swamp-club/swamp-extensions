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

// Auto-generated extension model for @swamp/azure/peering/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Peering operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "cdnPeeringPrefixesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/cdnPeeringPrefixes",
    "lro": false,
    "query": [
      {
        "arg": "peeringLocation",
        "wire": "peeringLocation",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
    ],
  },
  "checkServiceProviderAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/checkServiceProviderAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "peeringServiceLocation",
        "wire": "peeringServiceLocation",
      },
      {
        "arg": "peeringServiceProvider",
        "wire": "peeringServiceProvider",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "initializeConnectionMonitor": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/initializeConnectionMonitor",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
  },
  "legacyPeeringsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/legacyPeerings",
    "lro": false,
    "query": [
      {
        "arg": "peeringLocation",
        "wire": "peeringLocation",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "asn",
        "wire": "asn",
      },
      {
        "arg": "directPeeringType",
        "wire": "directPeeringType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "invoke": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/lookingGlass",
    "lro": false,
    "query": [
      {
        "arg": "command",
        "wire": "command",
      },
      {
        "arg": "sourceType",
        "wire": "sourceType",
      },
      {
        "arg": "sourceLocation",
        "wire": "sourceLocation",
      },
      {
        "arg": "destinationIP",
        "wire": "destinationIP",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
  },
  "peeringLocationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/peeringLocations",
    "lro": false,
    "query": [
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "directPeeringType",
        "wire": "directPeeringType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "peeringServiceCountriesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/peeringServiceCountries",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
    ],
  },
  "peeringServiceLocationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/peeringServiceLocations",
    "lro": false,
    "query": [
      {
        "arg": "country",
        "wire": "country",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "peeringServiceProvidersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/peeringServiceProviders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "cdnPeeringPrefixesList": {
    "provider": "Microsoft.Peering",
    "resourceType": "cdnPeeringPrefixes",
    "instancePath": "/providers/Microsoft.Peering/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
    ],
    "fieldVersions": [],
  },
  "checkServiceProviderAvailability": {
    "provider": "Microsoft.Peering",
    "resourceType": "checkServiceProviderAvailability",
    "instancePath": "/providers/Microsoft.Peering/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "initializeConnectionMonitor": {
    "provider": "Microsoft.Peering",
    "resourceType": "initializeConnectionMonitor",
    "instancePath": "/providers/Microsoft.Peering/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
    "fieldVersions": [],
  },
  "legacyPeeringsList": {
    "provider": "Microsoft.Peering",
    "resourceType": "legacyPeerings",
    "instancePath": "/providers/Microsoft.Peering/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "invoke": {
    "provider": "Microsoft.Peering",
    "resourceType": "lookingGlass",
    "instancePath": "/providers/Microsoft.Peering/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
    "fieldVersions": [],
  },
  "peeringLocationsList": {
    "provider": "Microsoft.Peering",
    "resourceType": "peeringLocations",
    "instancePath": "/providers/Microsoft.Peering/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "peeringServiceCountriesList": {
    "provider": "Microsoft.Peering",
    "resourceType": "peeringServiceCountries",
    "instancePath": "/providers/Microsoft.Peering/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "peeringServiceLocationsList": {
    "provider": "Microsoft.Peering",
    "resourceType": "peeringServiceLocations",
    "instancePath": "/providers/Microsoft.Peering/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "peeringServiceProvidersList": {
    "provider": "Microsoft.Peering",
    "resourceType": "peeringServiceProviders",
    "instancePath": "/providers/Microsoft.Peering/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
    "fieldVersions": [],
  },
};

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
});

/** Swamp extension model for Microsoft.Peering operations. Registered at `@swamp/azure/peering/provider`. */
export const model = {
  type: "@swamp/azure/peering/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "cdnPeeringPrefixesList": {
      description:
        "Lists all of the advertised prefixes for the specified peering location",
      arguments: z.object({
        "peeringLocation": z.string().describe("The peering location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["cdnPeeringPrefixesList"],
          OPS["cdnPeeringPrefixesList"],
          "cdnPeeringPrefixesList",
          args,
          false,
        ),
    },
    "checkServiceProviderAvailability": {
      description:
        "Checks if the peering service provider is present within 1000 miles of customer's location",
      arguments: z.object({
        "peeringServiceLocation": z.string().describe(
          "Gets or sets the peering service location.",
        ).nullish(),
        "peeringServiceProvider": z.string().describe(
          "Gets or sets the peering service provider.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkServiceProviderAvailability"],
          OPS["checkServiceProviderAvailability"],
          "checkServiceProviderAvailability",
          args,
          false,
        ),
    },
    "initializeConnectionMonitor": {
      description:
        "Initialize Peering Service for Connection Monitor functionality",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["initializeConnectionMonitor"],
          OPS["initializeConnectionMonitor"],
          "initializeConnectionMonitor",
          args,
          false,
        ),
    },
    "legacyPeeringsList": {
      description:
        "Lists all of the legacy peerings under the given subscription matching the specified kind and location.",
      arguments: z.object({
        "peeringLocation": z.string().describe("The location of the peering."),
        "kind": z.string().describe(
          "The kind of the peering. Known values: Direct, Exchange.",
        ),
        "asn": z.number().int().describe(
          "The ASN number associated with a legacy peering.",
        ).optional(),
        "directPeeringType": z.string().describe(
          "The direct peering type. Known values: Edge, Transit, Cdn, Internal, Ix, IxRs, Voice, EdgeZoneForOperators, PeerProp.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["legacyPeeringsList"],
          OPS["legacyPeeringsList"],
          "legacyPeeringsList",
          args,
          false,
        ),
    },
    "invoke": {
      description: "Run looking glass functionality",
      arguments: z.object({
        "command": z.string().describe(
          "The command to be executed: ping, traceroute, bgpRoute. Known values: Traceroute, Ping, BgpRoute.",
        ),
        "sourceType": z.string().describe(
          "The type of the source: Edge site or Azure Region. Known values: EdgeSite, AzureRegion.",
        ),
        "sourceLocation": z.string().describe("The location of the source."),
        "destinationIP": z.string().describe(
          "The IP address of the destination.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["invoke"], OPS["invoke"], "invoke", args, false),
    },
    "peeringLocationsList": {
      description:
        "Lists all of the available peering locations for the specified kind of peering.",
      arguments: z.object({
        "kind": z.string().describe(
          "The kind of the peering. Known values: Direct, Exchange.",
        ),
        "directPeeringType": z.string().describe(
          "The type of direct peering. Known values: Edge, Transit, Cdn, Internal, Ix, IxRs, Voice, EdgeZoneForOperators, PeerProp.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["peeringLocationsList"],
          OPS["peeringLocationsList"],
          "peeringLocationsList",
          args,
          false,
        ),
    },
    "peeringServiceCountriesList": {
      description: "Lists all of the available countries for peering service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["peeringServiceCountriesList"],
          OPS["peeringServiceCountriesList"],
          "peeringServiceCountriesList",
          args,
          false,
        ),
    },
    "peeringServiceLocationsList": {
      description: "Lists all of the available locations for peering service.",
      arguments: z.object({
        "country": z.string().describe(
          "The country of interest, in which the locations are to be present.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["peeringServiceLocationsList"],
          OPS["peeringServiceLocationsList"],
          "peeringServiceLocationsList",
          args,
          false,
        ),
    },
    "peeringServiceProvidersList": {
      description:
        "Lists all of the available peering service locations for the specified kind of peering.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["peeringServiceProvidersList"],
          OPS["peeringServiceProvidersList"],
          "peeringServiceProvidersList",
          args,
          false,
        ),
    },
  },
};
