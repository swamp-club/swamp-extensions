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

// Auto-generated extension model for @swamp/azure/workloads/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Workloads operations with no resource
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
  "getAvailabilityZoneDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getAvailabilityZoneDetails",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "appLocation",
        "wire": "appLocation",
      },
      {
        "arg": "sapProduct",
        "wire": "sapProduct",
      },
      {
        "arg": "databaseType",
        "wire": "databaseType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "getDiskConfigurations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getDiskConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "appLocation",
        "wire": "appLocation",
      },
      {
        "arg": "environment",
        "wire": "environment",
      },
      {
        "arg": "sapProduct",
        "wire": "sapProduct",
      },
      {
        "arg": "databaseType",
        "wire": "databaseType",
      },
      {
        "arg": "deploymentType",
        "wire": "deploymentType",
      },
      {
        "arg": "dbVmSku",
        "wire": "dbVmSku",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "getSapSupportedSku": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSapSupportedSku",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "appLocation",
        "wire": "appLocation",
      },
      {
        "arg": "environment",
        "wire": "environment",
      },
      {
        "arg": "sapProduct",
        "wire": "sapProduct",
      },
      {
        "arg": "deploymentType",
        "wire": "deploymentType",
      },
      {
        "arg": "databaseType",
        "wire": "databaseType",
      },
      {
        "arg": "highAvailabilityType",
        "wire": "highAvailabilityType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "getSizingRecommendations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSizingRecommendations",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "appLocation",
        "wire": "appLocation",
      },
      {
        "arg": "environment",
        "wire": "environment",
      },
      {
        "arg": "sapProduct",
        "wire": "sapProduct",
      },
      {
        "arg": "deploymentType",
        "wire": "deploymentType",
      },
      {
        "arg": "saps",
        "wire": "saps",
      },
      {
        "arg": "dbMemory",
        "wire": "dbMemory",
      },
      {
        "arg": "databaseType",
        "wire": "databaseType",
      },
      {
        "arg": "dbScaleMethod",
        "wire": "dbScaleMethod",
      },
      {
        "arg": "highAvailabilityType",
        "wire": "highAvailabilityType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "skusList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Workloads/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "getAvailabilityZoneDetails": {
    "provider": "Microsoft.Workloads",
    "resourceType":
      "locations/sapVirtualInstanceMetadata/default/getAvailabilityZoneDetails",
    "instancePath": "/providers/Microsoft.Workloads/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "getDiskConfigurations": {
    "provider": "Microsoft.Workloads",
    "resourceType":
      "locations/sapVirtualInstanceMetadata/default/getDiskConfigurations",
    "instancePath": "/providers/Microsoft.Workloads/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "getSapSupportedSku": {
    "provider": "Microsoft.Workloads",
    "resourceType":
      "locations/sapVirtualInstanceMetadata/default/getSapSupportedSku",
    "instancePath": "/providers/Microsoft.Workloads/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "getSizingRecommendations": {
    "provider": "Microsoft.Workloads",
    "resourceType":
      "locations/sapVirtualInstanceMetadata/default/getSizingRecommendations",
    "instancePath": "/providers/Microsoft.Workloads/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "skusList": {
    "provider": "Microsoft.Workloads",
    "resourceType": "skus",
    "instancePath": "/providers/Microsoft.Workloads/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-12-01-preview",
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

/** Swamp extension model for Microsoft.Workloads operations. Registered at `@swamp/azure/workloads/provider`. */
export const model = {
  type: "@swamp/azure/workloads/provider",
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
    "getAvailabilityZoneDetails": {
      description:
        "Get the recommended SAP Availability Zone Pair Details for your region.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "appLocation": z.string().describe(
          "The geo-location where the SAP resources will be created.",
        ).nullish(),
        "sapProduct": z.string().describe(
          "Defines the SAP Product type. Known values: ECC, S4HANA, Other.",
        ).nullish(),
        "databaseType": z.string().describe(
          "The database type. Eg: HANA, DB2, etc Known values: HANA, DB2.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getAvailabilityZoneDetails"],
          OPS["getAvailabilityZoneDetails"],
          "getAvailabilityZoneDetails",
          args,
          false,
        ),
    },
    "getDiskConfigurations": {
      description:
        "Get the SAP Disk Configuration Layout prod/non-prod SAP System.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "appLocation": z.string().describe(
          "The geo-location where the SAP resources will be created.",
        ).nullish(),
        "environment": z.string().describe(
          "Defines the environment type - Production/Non Production. Known values: NonProd, Prod.",
        ).nullish(),
        "sapProduct": z.string().describe(
          "Defines the SAP Product type. Known values: ECC, S4HANA, Other.",
        ).nullish(),
        "databaseType": z.string().describe(
          "The database type. Eg: HANA, DB2, etc Known values: HANA, DB2.",
        ).nullish(),
        "deploymentType": z.string().describe(
          "The deployment type. Eg: SingleServer/ThreeTier Known values: SingleServer, ThreeTier.",
        ).nullish(),
        "dbVmSku": z.string().describe("The VM SKU for database instance.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getDiskConfigurations"],
          OPS["getDiskConfigurations"],
          "getDiskConfigurations",
          args,
          false,
        ),
    },
    "getSapSupportedSku": {
      description:
        "Get a list of SAP supported SKUs for ASCS, Application and Database tier.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "appLocation": z.string().describe(
          "The geo-location where the resource is to be created.",
        ).nullish(),
        "environment": z.string().describe(
          "Defines the environment type - Production/Non Production. Known values: NonProd, Prod.",
        ).nullish(),
        "sapProduct": z.string().describe(
          "Defines the SAP Product type. Known values: ECC, S4HANA, Other.",
        ).nullish(),
        "deploymentType": z.string().describe(
          "The deployment type. Eg: SingleServer/ThreeTier Known values: SingleServer, ThreeTier.",
        ).nullish(),
        "databaseType": z.string().describe(
          "The database type. Eg: HANA, DB2, etc Known values: HANA, DB2.",
        ).nullish(),
        "highAvailabilityType": z.string().describe(
          "The high availability type. Known values: AvailabilitySet, AvailabilityZone.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getSapSupportedSku"],
          OPS["getSapSupportedSku"],
          "getSapSupportedSku",
          args,
          false,
        ),
    },
    "getSizingRecommendations": {
      description: "Gets the sizing recommendations.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "appLocation": z.string().describe(
          "The geo-location where the resource is to be created.",
        ).nullish(),
        "environment": z.string().describe(
          "Defines the environment type - Production/Non Production. Known values: NonProd, Prod.",
        ).nullish(),
        "sapProduct": z.string().describe(
          "Defines the SAP Product type. Known values: ECC, S4HANA, Other.",
        ).nullish(),
        "deploymentType": z.string().describe(
          "The deployment type. Eg: SingleServer/ThreeTier Known values: SingleServer, ThreeTier.",
        ).nullish(),
        "saps": z.number().int().describe(
          "The SAP Application Performance Standard measurement.",
        ).nullish(),
        "dbMemory": z.number().int().describe(
          "The database memory configuration.",
        ).nullish(),
        "databaseType": z.string().describe(
          "The database type. Known values: HANA, DB2.",
        ).nullish(),
        "dbScaleMethod": z.string().describe(
          "The DB scale method. Known values: ScaleUp.",
        ).nullish(),
        "highAvailabilityType": z.string().describe(
          "The high availability type. Known values: AvailabilitySet, AvailabilityZone.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getSizingRecommendations"],
          OPS["getSizingRecommendations"],
          "getSizingRecommendations",
          args,
          false,
        ),
    },
    "skusList": {
      description: "Lists all the available SKUs under this PR",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["skusList"],
          OPS["skusList"],
          "skusList",
          args,
          false,
        ),
    },
  },
};
