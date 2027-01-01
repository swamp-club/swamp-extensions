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

// Auto-generated extension model for @swamp/azure/servicefabric/location-environment-cluster-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceFabric/locations/environments/clusterVersions.
 *
 * Gets information about an available Service Fabric cluster code version by environment.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/environments/{environment}/clusterVersions/{clusterVersion}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "locations/environments/clusterVersions",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/environments/{environment}/clusterVersions/{clusterVersion}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "environment": "environment",
      "clusterVersion": "name",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ClusterVersionDetails = z.looseObject({
  "codeVersion": z.string().describe(
    "The Service Fabric runtime version of the cluster.",
  ).nullish(),
  "supportExpiryUtc": z.string().describe(
    "The date of expiry of support of the version.",
  ).nullish(),
  "environment": z.string().describe(
    "Indicates if this version is for Windows or Linux operating system.",
  ).nullish(),
});

const ClusterCodeVersionsResult = z.looseObject({
  "id": z.string().describe("The identification of the result").nullish(),
  "name": z.string().describe("The name of the result").nullish(),
  "type": z.string().describe("The result resource type").nullish(),
  "properties": ClusterVersionDetails.describe(
    "The detail of the Service Fabric runtime version result",
  ).nullish(),
});

const ClusterCodeVersionsListResult = z.looseObject({
  "value": z.array(ClusterCodeVersionsResult).describe(
    "The ClusterCodeVersions items on this page",
  ).nullish(),
  "nextLink": z.string().describe("The link to the next page of items")
    .nullish(),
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
  "environment": z.string().describe("Path parameter environment.").optional(),
  "name": z.string().describe(
    "Name of the location-environment-cluster-version (path parameter clusterVersion).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ServiceFabric/locations/environments/clusterVersions. Registered at `@swamp/azure/servicefabric/location-environment-cluster-version`. */
export const model = {
  type: "@swamp/azure/servicefabric/location-environment-cluster-version",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, environment, name",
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
        "Microsoft.ServiceFabric/locations/environments/clusterVersions as last read from Azure",
      schema: ClusterCodeVersionsListResult,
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
        "Gets information about an available Service Fabric cluster code version by environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-environment-cluster-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
