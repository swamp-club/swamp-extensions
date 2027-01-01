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

// Auto-generated extension model for @swamp/azure/videoindexer/location-classic-account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.VideoIndexer/locations/classicAccounts.
 *
 * Gets the properties of an Azure Video Indexer Classic account.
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
      "/providers/Microsoft.VideoIndexer/locations/{location}/classicAccounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-08-01",
      "2022-07-20-preview",
      "2022-04-13-preview",
      "2021-11-10-preview",
      "2021-10-27-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.VideoIndexer",
    "resourceType": "locations/classicAccounts",
    "instancePath":
      "/providers/Microsoft.VideoIndexer/locations/{location}/classicAccounts/{accountName}",
    "pathParams": {
      "location": "location",
      "accountName": "name",
    },
    "knownApiVersions": [
      "2022-08-01",
      "2022-07-20-preview",
      "2022-04-13-preview",
      "2021-11-10-preview",
      "2021-10-27-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ClassicAccountMediaServices = z.looseObject({
  "aadApplicationId": z.string().describe("The aad application id").nullish(),
  "aadTenantId": z.string().describe("The aad tenant id").nullish(),
  "connected": z.boolean().describe(
    "Represents wether the media services is connected or not",
  ).nullish(),
  "eventGridProviderRegistered": z.boolean().describe(
    "Represents if the media services event grid is connected or not",
  ).nullish(),
  "name": z.string().describe("The media services name").nullish(),
  "resourceGroup": z.string().describe(
    "The resource group that the media services belong to",
  ).nullish(),
  "streamingEndpointStarted": z.boolean().describe(
    "Represents wether the media services streaming endpoint has started",
  ).nullish(),
  "subscriptionId": z.string().describe("The media services subscriptionId")
    .nullish(),
});

const ClassicAccountProperties = z.looseObject({
  "mediaServices": ClassicAccountMediaServices.describe(
    "The media services details",
  ).nullish(),
});

const ClassicAccount = z.looseObject({
  "name": z.string().describe("The account's name").nullish(),
  "location": z.string().describe("The account's location").nullish(),
  "id": z.string().describe("The account's id").nullish(),
  "properties": ClassicAccountProperties.describe(
    "List of classic account properties",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-classic-account (path parameter accountName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.VideoIndexer/locations/classicAccounts. Registered at `@swamp/azure/videoindexer/location-classic-account`. */
export const model = {
  type: "@swamp/azure/videoindexer/location-classic-account",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: location, name",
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
        "Microsoft.VideoIndexer/locations/classicAccounts as last read from Azure",
      schema: ClassicAccount,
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
      description:
        "Gets the properties of an Azure Video Indexer Classic account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-classic-account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
