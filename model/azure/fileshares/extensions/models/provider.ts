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

// Auto-generated extension model for @swamp/azure/fileshares/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.FileShares operations with no resource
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
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.FileShares/locations/{location}/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "getLimitsBeforeOffer": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.FileShares/locations/{location}/getLimits",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "getProvisioningRecommendation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.FileShares/locations/{location}/getProvisioningRecommendation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "getUsageData": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.FileShares/locations/{location}/getUsageData",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.FileShares",
    "resourceType": "locations/checkNameAvailability",
    "instancePath": "/providers/Microsoft.FileShares/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "getLimitsBeforeOffer": {
    "provider": "Microsoft.FileShares",
    "resourceType": "locations/getLimits",
    "instancePath": "/providers/Microsoft.FileShares/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "getProvisioningRecommendation": {
    "provider": "Microsoft.FileShares",
    "resourceType": "locations/getProvisioningRecommendation",
    "instancePath": "/providers/Microsoft.FileShares/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "getUsageData": {
    "provider": "Microsoft.FileShares",
    "resourceType": "locations/getUsageData",
    "instancePath": "/providers/Microsoft.FileShares/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-06-01",
      "2025-09-01-preview",
      "2025-06-01-preview",
    ],
    "fieldVersions": [],
  },
};

const FileShareProvisioningRecommendationInputInput = z.object({
  "provisionedStorageGiB": z.number().int().describe(
    "The desired provisioned storage size of the share in GiB. Will be use to calculate the values of remaining provisioning parameters.",
  ),
  "protocol": z.string().describe(
    "The file sharing protocol. Defaults to NFS. Known values: NFS.",
  ).nullish(),
  "mediaTier": z.string().describe(
    "The storage media tier. Defaults to SSD. Known values: SSD, HDD.",
  ).nullish(),
  "scaleMode": z.string().describe(
    "The scale mode. Defaults to Compatibility. Known values: Compatibility, Scale.",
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
});

/** Swamp extension model for Microsoft.FileShares operations. Registered at `@swamp/azure/fileshares/provider`. */
export const model = {
  type: "@swamp/azure/fileshares/provider",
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
    "checkNameAvailability": {
      description: "Implements local CheckNameAvailability operations",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "name": z.string().describe(
          "The name of the resource for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkNameAvailability"],
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          false,
        ),
    },
    "getLimitsBeforeOffer": {
      description: "Get file shares limits.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getLimitsBeforeOffer"],
          OPS["getLimitsBeforeOffer"],
          "getLimitsBeforeOffer",
          args,
          false,
        ),
    },
    "getProvisioningRecommendation": {
      description: "Get file shares provisioning parameters recommendation.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "properties": FileShareProvisioningRecommendationInputInput.describe(
          "The properties of the file share provisioning recommendation input.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getProvisioningRecommendation"],
          OPS["getProvisioningRecommendation"],
          "getProvisioningRecommendation",
          args,
          false,
        ),
    },
    "getUsageData": {
      description: "Get file shares usage data.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getUsageData"],
          OPS["getUsageData"],
          "getUsageData",
          args,
          false,
        ),
    },
  },
};
