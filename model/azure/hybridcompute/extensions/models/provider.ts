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

// Auto-generated extension model for @swamp/azure/hybridcompute/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridCompute operations with no resource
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
  "extensionPublisherList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.HybridCompute/locations/{location}/publishers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "extensionTypeList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.HybridCompute/locations/{location}/publishers/{publisher}/extensionTypes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
    ],
    "pathArgs": {
      "location": "location",
      "publisher": "publisher",
    },
  },
  "validateLicense": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridCompute/validateLicense",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "extensionPublisherList": {
    "provider": "Microsoft.HybridCompute",
    "resourceType": "locations/publishers",
    "instancePath": "/providers/Microsoft.HybridCompute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
    ],
    "fieldVersions": [],
  },
  "extensionTypeList": {
    "provider": "Microsoft.HybridCompute",
    "resourceType": "locations/publishers/extensionTypes",
    "instancePath": "/providers/Microsoft.HybridCompute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
    ],
    "fieldVersions": [],
  },
  "validateLicense": {
    "provider": "Microsoft.HybridCompute",
    "resourceType": "validateLicense",
    "instancePath": "/providers/Microsoft.HybridCompute/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
    "fieldVersions": [],
  },
};

const VolumeLicenseDetailsInput = z.object({
  "programYear": z.string().describe(
    "Describes the program year the volume license is for. Known values: Year 1, Year 2, Year 3.",
  ).nullish(),
  "invoiceId": z.string().describe("The invoice id for the volume license.")
    .nullish(),
});

const LicenseDetailsInput = z.object({
  "state": z.string().describe(
    "Describes the state of the license. Known values: Activated, Deactivated.",
  ).nullish(),
  "target": z.string().describe(
    "Describes the license target server. Known values: Windows Server 2012, Windows Server 2012 R2, Windows Server 2016.",
  ).nullish(),
  "edition": z.string().describe(
    "Describes the edition of the license. The values are either Standard or Datacenter. Known values: Standard, Datacenter.",
  ).nullish(),
  "type": z.string().describe(
    "Describes the license core type (pCore or vCore). Known values: pCore, vCore.",
  ).nullish(),
  "processors": z.number().int().describe("Describes the number of processors.")
    .nullish(),
  "volumeLicenseDetails": z.array(VolumeLicenseDetailsInput).describe(
    "A list of volume license details.",
  ).nullish(),
});

const LicensePropertiesInput = z.object({
  "tenantId": z.string().describe("Describes the tenant id.").nullish(),
  "licenseType": z.string().describe(
    "The type of the license resource. Known values: ESU.",
  ).nullish(),
  "licenseDetails": LicenseDetailsInput.describe(
    "Describes the properties of a License.",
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

/** Swamp extension model for Microsoft.HybridCompute operations. Registered at `@swamp/azure/hybridcompute/provider`. */
export const model = {
  type: "@swamp/azure/hybridcompute/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: extensionTypeList",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
    "extensionPublisherList": {
      description: "Gets all Extension publishers based on the location",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["extensionPublisherList"],
          OPS["extensionPublisherList"],
          "extensionPublisherList",
          args,
          false,
        ),
    },
    "extensionTypeList": {
      description: "Gets all Extension types based on location and publisher",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "publisher": z.string().describe("Path parameter publisher."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["extensionTypeList"],
          OPS["extensionTypeList"],
          "extensionTypeList",
          args,
          false,
        ),
    },
    "validateLicense": {
      description: "The operation to validate a license.",
      arguments: z.object({
        "name": z.string().describe("The name of the license.").nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "location": z.string().describe(
          "The geo-location where the resource lives Set at create; cannot change.",
        ).nullish(),
        "properties": LicensePropertiesInput.describe(
          "Hybrid Compute License properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateLicense"],
          OPS["validateLicense"],
          "validateLicense",
          args,
          false,
        ),
    },
  },
};
