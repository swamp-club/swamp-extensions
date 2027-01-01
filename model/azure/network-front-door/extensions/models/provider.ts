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

// Auto-generated extension model for @swamp/azure/network-front-door/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network operations with no resource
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
  "check": {
    "verb": "POST",
    "path": "/providers/Microsoft.Network/checkFrontDoorNameAvailability",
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
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
  "frontDoorNameAvailabilityWithSubscriptionCheck": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/checkFrontDoorNameAvailability",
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
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
  "frontDoorsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/frontDoors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
  "managedRuleSetsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/frontDoorWebApplicationFirewallManagedRuleSets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
      "2021-06-01",
      "2020-11-01",
      "2020-04-01",
      "2019-10-01",
      "2019-03-01-preview",
      "2019-03-01",
    ],
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
    ],
  },
  "profilesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/NetworkExperimentProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2019-11-01",
    ],
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "webApplicationFirewallPoliciesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
      "2021-06-01",
      "2020-11-01",
      "2020-04-01",
      "2019-10-01",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-08-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "profilesListByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2019-11-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "check": {
    "provider": "Microsoft.Network",
    "resourceType": "checkFrontDoorNameAvailability",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "frontDoorNameAvailabilityWithSubscriptionCheck": {
    "provider": "Microsoft.Network",
    "resourceType": "checkFrontDoorNameAvailability",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "frontDoorsList": {
    "provider": "Microsoft.Network",
    "resourceType": "frontDoors",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "managedRuleSetsList": {
    "provider": "Microsoft.Network",
    "resourceType": "frontDoorWebApplicationFirewallManagedRuleSets",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
      "2021-06-01",
      "2020-11-01",
      "2020-04-01",
      "2019-10-01",
      "2019-03-01-preview",
      "2019-03-01",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.Network",
    "resourceType": "FrontDoorWebApplicationFirewallPolicies",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
    ],
    "fieldVersions": [],
  },
  "profilesList": {
    "provider": "Microsoft.Network",
    "resourceType": "NetworkExperimentProfiles",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2019-11-01",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.Network",
    "resourceType": "frontDoors",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "webApplicationFirewallPoliciesList": {
    "provider": "Microsoft.Network",
    "resourceType": "FrontDoorWebApplicationFirewallPolicies",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2025-03-01",
      "2024-02-01",
      "2022-05-01",
      "2021-06-01",
      "2020-11-01",
      "2020-04-01",
      "2019-10-01",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "profilesListByResourceGroup": {
    "provider": "Microsoft.Network",
    "resourceType": "NetworkExperimentProfiles",
    "instancePath": "/providers/Microsoft.Network/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2019-11-01",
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

/** Swamp extension model for Microsoft.Network operations. Registered at `@swamp/azure/network-front-door/provider`. */
export const model = {
  type: "@swamp/azure/network-front-door/provider",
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
    "check": {
      description: "Check the availability of a Front Door resource name.",
      arguments: z.object({
        "name": z.string().describe("The resource name to validate.").nullish(),
        "type": z.enum([
          "Microsoft.Network/frontDoors",
          "Microsoft.Network/frontDoors/frontendEndpoints",
        ]).describe("The type of the resource whose name is to be validated.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["check"], OPS["check"], "check", args, false),
    },
    "frontDoorNameAvailabilityWithSubscriptionCheck": {
      description: "Check the availability of a Front Door subdomain.",
      arguments: z.object({
        "name": z.string().describe("The resource name to validate.").nullish(),
        "type": z.enum([
          "Microsoft.Network/frontDoors",
          "Microsoft.Network/frontDoors/frontendEndpoints",
        ]).describe("The type of the resource whose name is to be validated.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["frontDoorNameAvailabilityWithSubscriptionCheck"],
          OPS["frontDoorNameAvailabilityWithSubscriptionCheck"],
          "frontDoorNameAvailabilityWithSubscriptionCheck",
          args,
          false,
        ),
    },
    "frontDoorsList": {
      description: "Lists all of the Front Doors within an Azure subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["frontDoorsList"],
          OPS["frontDoorsList"],
          "frontDoorsList",
          args,
          false,
        ),
    },
    "managedRuleSetsList": {
      description: "Lists all available managed rule sets.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["managedRuleSetsList"],
          OPS["managedRuleSetsList"],
          "managedRuleSetsList",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description:
        "Lists all of the protection policies within a subscription.",
      arguments: z.object({}),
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
    "profilesList": {
      description:
        "Gets a list of Network Experiment Profiles under a subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["profilesList"],
          OPS["profilesList"],
          "profilesList",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description:
        "Lists all of the Front Doors within a resource group under a subscription.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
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
    "webApplicationFirewallPoliciesList": {
      description:
        "Lists all of the protection policies within a resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["webApplicationFirewallPoliciesList"],
          OPS["webApplicationFirewallPoliciesList"],
          "webApplicationFirewallPoliciesList",
          args,
          false,
        ),
    },
    "profilesListByResourceGroup": {
      description:
        "Gets a list of Network Experiment Profiles within a resource group under a subscription",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["profilesListByResourceGroup"],
          OPS["profilesListByResourceGroup"],
          "profilesListByResourceGroup",
          args,
          false,
        ),
    },
  },
};
