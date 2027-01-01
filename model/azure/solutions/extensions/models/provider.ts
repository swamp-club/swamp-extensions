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

// Auto-generated extension model for @swamp/azure/solutions/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Solutions operations with no resource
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
  "portalRegistryPackage": {
    "verb": "POST",
    "path": "/providers/Microsoft.Solutions/portalRegistryPackage",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "publisher",
        "wire": "publisher",
      },
      {
        "arg": "offer",
        "wire": "offer",
      },
      {
        "arg": "plan",
        "wire": "plan",
      },
      {
        "arg": "version",
        "wire": "version",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
    ],
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Solutions/applicationDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "applicationsListBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Solutions/applications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "jitRequestDefinitionsListBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Solutions/jitRequests",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
    ],
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "applicationsListByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "jitRequestDefinitionsListByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/jitRequests",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "portalRegistryPackage": {
    "provider": "Microsoft.Solutions",
    "resourceType": "portalRegistryPackage",
    "instancePath": "/providers/Microsoft.Solutions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.Solutions",
    "resourceType": "applicationDefinitions",
    "instancePath": "/providers/Microsoft.Solutions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
    "fieldVersions": [],
  },
  "applicationsListBySubscription": {
    "provider": "Microsoft.Solutions",
    "resourceType": "applications",
    "instancePath": "/providers/Microsoft.Solutions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
    "fieldVersions": [],
  },
  "jitRequestDefinitionsListBySubscription": {
    "provider": "Microsoft.Solutions",
    "resourceType": "jitRequests",
    "instancePath": "/providers/Microsoft.Solutions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.Solutions",
    "resourceType": "applicationDefinitions",
    "instancePath": "/providers/Microsoft.Solutions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
    "fieldVersions": [],
  },
  "applicationsListByResourceGroup": {
    "provider": "Microsoft.Solutions",
    "resourceType": "applications",
    "instancePath": "/providers/Microsoft.Solutions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
    "fieldVersions": [],
  },
  "jitRequestDefinitionsListByResourceGroup": {
    "provider": "Microsoft.Solutions",
    "resourceType": "jitRequests",
    "instancePath": "/providers/Microsoft.Solutions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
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

/** Swamp extension model for Microsoft.Solutions operations. Registered at `@swamp/azure/solutions/provider`. */
export const model = {
  type: "@swamp/azure/solutions/provider",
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
    "portalRegistryPackage": {
      description:
        "Generates the registry package links for Managed Applications and Solution Templates.",
      arguments: z.object({
        "publisher": z.string().describe("The publisher ID.").nullish(),
        "offer": z.string().describe("The offer Id.").nullish(),
        "plan": z.string().describe("The plan Id.").nullish(),
        "version": z.string().describe("The plan's version.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["portalRegistryPackage"],
          OPS["portalRegistryPackage"],
          "portalRegistryPackage",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description:
        "Lists all the application definitions within a subscription.",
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
    "applicationsListBySubscription": {
      description: "Lists all the applications within a subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["applicationsListBySubscription"],
          OPS["applicationsListBySubscription"],
          "applicationsListBySubscription",
          args,
          false,
        ),
    },
    "jitRequestDefinitionsListBySubscription": {
      description: "Lists all JIT requests within the subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["jitRequestDefinitionsListBySubscription"],
          OPS["jitRequestDefinitionsListBySubscription"],
          "jitRequestDefinitionsListBySubscription",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description:
        "Lists the managed application definitions in a resource group.",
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
    "applicationsListByResourceGroup": {
      description: "Lists all the applications within a resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["applicationsListByResourceGroup"],
          OPS["applicationsListByResourceGroup"],
          "applicationsListByResourceGroup",
          args,
          false,
        ),
    },
    "jitRequestDefinitionsListByResourceGroup": {
      description: "Lists all JIT requests within the resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["jitRequestDefinitionsListByResourceGroup"],
          OPS["jitRequestDefinitionsListByResourceGroup"],
          "jitRequestDefinitionsListByResourceGroup",
          args,
          false,
        ),
    },
  },
};
