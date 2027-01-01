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

// Auto-generated extension model for @swamp/azure/compute-admin/location-feature
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute.Admin/locations/features.
 *
 * Get an existing feature.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/features/{featureName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/features",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-11-01",
    ],
  },
  "disableTenantSubscriptionFeature": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/features/{featureName}/disableTenantSubscriptionFeature",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "tenantSubscriptionId",
        "wire": "tenantSubscriptionId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-11-01",
    ],
  },
  "enableTenantSubscriptionFeature": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/features/{featureName}/enableTenantSubscriptionFeature",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "tenantSubscriptionId",
        "wire": "tenantSubscriptionId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-11-01",
    ],
  },
  "updateGlobalFeatureSettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/features/{featureName}/updateGlobalFeatureSettings",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "globalFeatureState",
        "wire": "globalFeatureState",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute.Admin",
    "resourceType": "locations/features",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/features/{featureName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "featureName": "name",
    },
    "knownApiVersions": [
      "2020-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const GlobalFeatureSettings = z.looseObject({
  "globalFeatureState": z.string().describe("The state of the global feature.")
    .nullish(),
});

const FeatureProperties = z.looseObject({
  "featureName": z.string().describe("The name of the feature.").nullish(),
  "globalFeatureSettings": GlobalFeatureSettings.describe(
    "Higher-priority global feature flags.",
  ).nullish(),
  "enabledTenantSubscriptionIds": z.array(z.string()).describe(
    "List of subscription identifiers which have the feature enabled.",
  ).nullish(),
});

const Feature = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "properties": FeatureProperties.describe("Feature properties.").nullish(),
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
  "name": z.string().describe(
    "Name of the location-feature (path parameter featureName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Compute.Admin/locations/features. Registered at `@swamp/azure/compute-admin/location-feature`. */
export const model = {
  type: "@swamp/azure/compute-admin/location-feature",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, name",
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
        "Microsoft.Compute.Admin/locations/features as last read from Azure",
      schema: Feature,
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
      description: "A location-feature found by list, named from its ARM ID",
      schema: Feature,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get an existing feature.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-feature is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-feature resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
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
    "disableTenantSubscriptionFeature": {
      description: "Disable the tenant subscription feature.",
      arguments: z.object({
        "tenantSubscriptionId": z.string().describe(
          "The tenant subscription identifier.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableTenantSubscriptionFeature"],
          "disableTenantSubscriptionFeature",
          args,
          true,
        ),
    },
    "enableTenantSubscriptionFeature": {
      description: "Enable the tenant subscription feature.",
      arguments: z.object({
        "tenantSubscriptionId": z.string().describe(
          "The tenant subscription identifier.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableTenantSubscriptionFeature"],
          "enableTenantSubscriptionFeature",
          args,
          true,
        ),
    },
    "updateGlobalFeatureSettings": {
      description: "Update the feature settings.",
      arguments: z.object({
        "globalFeatureState": z.string().describe(
          "The state of the global feature. Known values: TenantSubscriptionLevel, Enabled, Disabled.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateGlobalFeatureSettings"],
          "updateGlobalFeatureSettings",
          args,
          true,
        ),
    },
  },
};
