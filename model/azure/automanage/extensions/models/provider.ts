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

// Auto-generated extension model for @swamp/azure/automanage/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automanage operations with no resource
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
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Automanage/configurationProfileAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-04",
      "2021-04-30-preview",
      "2020-06-30-preview",
    ],
  },
  "servicePrincipalsListBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Automanage/servicePrincipals",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-04",
      "2021-04-30-preview",
    ],
  },
  "servicePrincipalsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Automanage/servicePrincipals/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-04",
      "2021-04-30-preview",
    ],
  },
  "configurationProfileAssignmentsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automanage/configurationProfileAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-04",
      "2021-04-30-preview",
      "2020-06-30-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listBySubscription": {
    "provider": "Microsoft.Automanage",
    "resourceType": "configurationProfileAssignments",
    "instancePath": "/providers/Microsoft.Automanage/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-05-04",
      "2021-04-30-preview",
      "2020-06-30-preview",
    ],
    "fieldVersions": [],
  },
  "servicePrincipalsListBySubscription": {
    "provider": "Microsoft.Automanage",
    "resourceType": "servicePrincipals",
    "instancePath": "/providers/Microsoft.Automanage/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-05-04",
      "2021-04-30-preview",
    ],
    "fieldVersions": [],
  },
  "servicePrincipalsGet": {
    "provider": "Microsoft.Automanage",
    "resourceType": "servicePrincipals/default",
    "instancePath": "/providers/Microsoft.Automanage/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-05-04",
      "2021-04-30-preview",
    ],
    "fieldVersions": [],
  },
  "configurationProfileAssignmentsList": {
    "provider": "Microsoft.Automanage",
    "resourceType": "configurationProfileAssignments",
    "instancePath": "/providers/Microsoft.Automanage/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-05-04",
      "2021-04-30-preview",
      "2020-06-30-preview",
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

/** Swamp extension model for Microsoft.Automanage operations. Registered at `@swamp/azure/automanage/provider`. */
export const model = {
  type: "@swamp/azure/automanage/provider",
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
    "listBySubscription": {
      description:
        "Get list of configuration profile assignments under a given subscription",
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
    "servicePrincipalsListBySubscription": {
      description:
        "Get the Automanage AAD first party Application Service Principal details for the subscription id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["servicePrincipalsListBySubscription"],
          OPS["servicePrincipalsListBySubscription"],
          "servicePrincipalsListBySubscription",
          args,
          false,
        ),
    },
    "servicePrincipalsGet": {
      description:
        "Get the Automanage AAD first party Application Service Principal details for the subscription id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["servicePrincipalsGet"],
          OPS["servicePrincipalsGet"],
          "servicePrincipalsGet",
          args,
          false,
        ),
    },
    "configurationProfileAssignmentsList": {
      description: "Get list of configuration profile assignments",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["configurationProfileAssignmentsList"],
          OPS["configurationProfileAssignmentsList"],
          "configurationProfileAssignmentsList",
          args,
          false,
        ),
    },
  },
};
