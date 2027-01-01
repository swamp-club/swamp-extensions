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

// Auto-generated extension model for @swamp/azure/edgeorder/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EdgeOrder operations with no resource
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
  "listConfigurations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOrder/listConfigurations",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": [
      {
        "arg": "configurationFilter",
        "wire": "configurationFilter",
      },
      {
        "arg": "customerSubscriptionDetails",
        "wire": "customerSubscriptionDetails",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "listProductFamilies": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOrder/listProductFamilies",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": [
      {
        "arg": "filterableProperties",
        "wire": "filterableProperties",
      },
      {
        "arg": "customerSubscriptionDetails",
        "wire": "customerSubscriptionDetails",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOrder/orders",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "listProductFamiliesMetadata": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOrder/productFamiliesMetadata",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/orders",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listConfigurations": {
    "provider": "Microsoft.EdgeOrder",
    "resourceType": "listConfigurations",
    "instancePath": "/providers/Microsoft.EdgeOrder/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "listProductFamilies": {
    "provider": "Microsoft.EdgeOrder",
    "resourceType": "listProductFamilies",
    "instancePath": "/providers/Microsoft.EdgeOrder/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.EdgeOrder",
    "resourceType": "orders",
    "instancePath": "/providers/Microsoft.EdgeOrder/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "listProductFamiliesMetadata": {
    "provider": "Microsoft.EdgeOrder",
    "resourceType": "productFamiliesMetadata",
    "instancePath": "/providers/Microsoft.EdgeOrder/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.EdgeOrder",
    "resourceType": "orders",
    "instancePath": "/providers/Microsoft.EdgeOrder/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-02-01",
      "2022-05-01-preview",
      "2021-12-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
};

const HierarchyInformationInput = z.object({
  "productFamilyName": z.string().describe(
    "Represents product family name that uniquely identifies product family.",
  ).nullish(),
  "productLineName": z.string().describe(
    "Represents product line name that uniquely identifies product line.",
  ).nullish(),
  "productName": z.string().describe(
    "Represents product name that uniquely identifies product.",
  ).nullish(),
  "configurationName": z.string().describe(
    "Represents configuration name that uniquely identifies configuration.",
  ).nullish(),
  "configurationIdDisplayName": z.string().describe(
    "Represents Model Display Name.",
  ).nullish(),
});

const FilterablePropertyInput = z.object({
  "type": z.string().describe(
    "Type of product filter. Known values: ShipToCountries, DoubleEncryptionStatus.",
  ),
  "supportedValues": z.array(z.string()).describe("Values to be filtered."),
});

const ChildConfigurationFilterInput = z.object({
  "hierarchyInformations": z.array(HierarchyInformationInput).describe(
    "The list of child configuration hierarchy customer wants to filter for the given configuration.",
  ).nullish(),
  "childConfigurationTypes": z.array(z.string()).describe(
    "Filter to fetch all child configurations belonging to the given list of configuration types.",
  ).nullish(),
});

const ConfigurationFilterInput = z.object({
  "hierarchyInformation": HierarchyInformationInput.describe(
    "Product hierarchy information.",
  ),
  "filterableProperty": z.array(FilterablePropertyInput).describe(
    "Filters specific to product.",
  ).nullish(),
  "childConfigurationFilter": ChildConfigurationFilterInput.describe(
    "Filter to fetch specific child configurations that exist in the configuration. This must be passed to either fetch a list of specific child configurations, or all child configurations of specific types of child configurations.",
  ).nullish(),
});

const CustomerSubscriptionRegisteredFeaturesInput = z.object({
  "name": z.string().describe("Name of subscription registered feature.")
    .nullish(),
  "state": z.string().describe("State of subscription registered feature.")
    .nullish(),
});

const CustomerSubscriptionDetailsInput = z.object({
  "registeredFeatures": z.array(CustomerSubscriptionRegisteredFeaturesInput)
    .describe("List of registered feature flags for subscription.").nullish(),
  "locationPlacementId": z.string().describe(
    "Location placement Id of a subscription.",
  ).nullish(),
  "quotaId": z.string().describe("Quota ID of a subscription."),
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

/** Swamp extension model for Microsoft.EdgeOrder operations. Registered at `@swamp/azure/edgeorder/provider`. */
export const model = {
  type: "@swamp/azure/edgeorder/provider",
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
    "listConfigurations": {
      description:
        "List configurations for the given product family, product line and product for the given subscription.",
      arguments: z.object({
        "$skipToken": z.string().describe(
          "$skipToken is supported on list of configurations, which provides the next page in the list of configurations.",
        ).optional(),
        "configurationFilter": ConfigurationFilterInput.describe(
          "Holds details about product hierarchy information and filterable property.",
        ).nullish(),
        "customerSubscriptionDetails": CustomerSubscriptionDetailsInput
          .describe(
            "Customer subscription properties. Clients can display available products to unregistered customers by explicitly passing subscription details.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listConfigurations"],
          OPS["listConfigurations"],
          "listConfigurations",
          args,
          false,
        ),
    },
    "listProductFamilies": {
      description: "List product families for the given subscription.",
      arguments: z.object({
        "$expand": z.string().describe(
          "$expand is supported on configurations parameter for product, which provides details on the configurations for the product.",
        ).optional(),
        "$skipToken": z.string().describe(
          "$skipToken is supported on list of product families, which provides the next page in the list of product families.",
        ).optional(),
        "filterableProperties": z.record(
          z.string(),
          z.array(FilterablePropertyInput).nullable(),
        ).describe("Dictionary of filterable properties on product family.")
          .nullish(),
        "customerSubscriptionDetails": CustomerSubscriptionDetailsInput
          .describe(
            "Customer subscription properties. Clients can display available products to unregistered customers by explicitly passing subscription details.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listProductFamilies"],
          OPS["listProductFamilies"],
          "listProductFamilies",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description: "List orders at subscription level.",
      arguments: z.object({
        "$skipToken": z.string().describe(
          "$skipToken is supported on Get list of orders, which provides the next page in the list of orders.",
        ).optional(),
        "$top": z.number().int().describe(
          "$top is supported on fetching list of resources. $top=10 means that the first 10 items in the list will be returned to the API caller.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySubscription"],
          OPS["listBySubscription"],
          "listBySubscription",
          args,
          false,
        ),
    },
    "listProductFamiliesMetadata": {
      description: "List product families metadata for the given subscription.",
      arguments: z.object({
        "$skipToken": z.string().describe(
          "$skipToken is supported on list of product families metadata, which provides the next page in the list of product families metadata.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listProductFamiliesMetadata"],
          OPS["listProductFamiliesMetadata"],
          "listProductFamiliesMetadata",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description: "List orders at resource group level.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "$skipToken": z.string().describe(
          "$skipToken is supported on Get list of orders, which provides the next page in the list of orders.",
        ).optional(),
        "$top": z.number().int().describe(
          "$top is supported on fetching list of resources. $top=10 means that the first 10 items in the list will be returned to the API caller.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResourceGroup"],
          OPS["listByResourceGroup"],
          "listByResourceGroup",
          args,
          false,
        ),
    },
  },
};
