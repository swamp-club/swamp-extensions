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

// Auto-generated extension model for @swamp/azure/purview/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Purview operations with no resource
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
  "purviewPoliciesList": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Purview/policies",
    "lro": false,
    "query": [
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "defaultAccountsGet": {
    "verb": "GET",
    "path": "/providers/Microsoft.Purview/getDefaultAccount",
    "lro": false,
    "query": [
      {
        "arg": "scopeTenantId",
        "wire": "scopeTenantId",
      },
      {
        "arg": "scopeType",
        "wire": "scopeType",
      },
      {
        "arg": "scope",
        "wire": "scope",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
  },
  "remove": {
    "verb": "POST",
    "path": "/providers/Microsoft.Purview/removeDefaultAccount",
    "lro": false,
    "query": [
      {
        "arg": "scopeTenantId",
        "wire": "scopeTenantId",
      },
      {
        "arg": "scopeType",
        "wire": "scopeType",
      },
      {
        "arg": "scope",
        "wire": "scope",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
  },
  "set": {
    "verb": "POST",
    "path": "/providers/Microsoft.Purview/setDefaultAccount",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "accountName",
        "wire": "accountName",
      },
      {
        "arg": "resourceGroupName",
        "wire": "resourceGroupName",
      },
      {
        "arg": "scope",
        "wire": "scope",
      },
      {
        "arg": "scopeTenantId",
        "wire": "scopeTenantId",
      },
      {
        "arg": "scopeType",
        "wire": "scopeType",
      },
      {
        "arg": "subscriptionIdArg",
        "wire": "subscriptionId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Purview/checkNameAvailability",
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
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
  },
  "usagesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Purview/locations/{location}/usages",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "subscriptionGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Purview/locations/{locations}/listFeatures",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "features",
        "wire": "features",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
    ],
    "pathArgs": {
      "locations": "locations",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "purviewPoliciesList": {
    "provider": "Microsoft.Purview",
    "resourceType": "policies",
    "instancePath": "/providers/Microsoft.Purview/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "defaultAccountsGet": {
    "provider": "Microsoft.Purview",
    "resourceType": "getDefaultAccount",
    "instancePath": "/providers/Microsoft.Purview/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "remove": {
    "provider": "Microsoft.Purview",
    "resourceType": "removeDefaultAccount",
    "instancePath": "/providers/Microsoft.Purview/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "set": {
    "provider": "Microsoft.Purview",
    "resourceType": "setDefaultAccount",
    "instancePath": "/providers/Microsoft.Purview/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "checkNameAvailability": {
    "provider": "Microsoft.Purview",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.Purview/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
      "2021-07-01",
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "usagesGet": {
    "provider": "Microsoft.Purview",
    "resourceType": "locations/usages",
    "instancePath": "/providers/Microsoft.Purview/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
    ],
    "fieldVersions": [],
  },
  "subscriptionGet": {
    "provider": "Microsoft.Purview",
    "resourceType": "locations/listFeatures",
    "instancePath": "/providers/Microsoft.Purview/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-04-01-preview",
      "2023-05-01-preview",
      "2021-12-01",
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

/** Swamp extension model for Microsoft.Purview operations. Registered at `@swamp/azure/purview/provider`. */
export const model = {
  type: "@swamp/azure/purview/provider",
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
    "purviewPoliciesList": {
      description:
        "The API lists the Azure purview RBAC policies affecting the scope. The scope can be any valid ARM resource id",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "skipToken": z.string().describe("Paging key to paginate to next page.")
          .optional(),
        "$filter": z.string().describe(
          "Supported filters : $filter=policyType eq SelfService, $filter=policyType eq SqlDevops. Returns only the policies of the specified type. If not specified, all policies are returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["purviewPoliciesList"],
          OPS["purviewPoliciesList"],
          "purviewPoliciesList",
          args,
          false,
        ),
    },
    "defaultAccountsGet": {
      description: "Get the default account for the scope.",
      arguments: z.object({
        "scopeTenantId": z.string().describe("The tenant ID."),
        "scopeType": z.string().describe(
          "The scope for the default account. Known values: Tenant, Subscription.",
        ),
        "scope": z.string().describe(
          'The Id of the scope object, for example if the scope is "Subscription" then it is the ID of that subscription.',
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["defaultAccountsGet"],
          OPS["defaultAccountsGet"],
          "defaultAccountsGet",
          args,
          false,
        ),
    },
    "remove": {
      description: "Removes the default account from the scope.",
      arguments: z.object({
        "scopeTenantId": z.string().describe("The tenant ID."),
        "scopeType": z.string().describe(
          "The scope for the default account. Known values: Tenant, Subscription.",
        ),
        "scope": z.string().describe(
          'The Id of the scope object, for example if the scope is "Subscription" then it is the ID of that subscription.',
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["remove"], OPS["remove"], "remove", args, false),
    },
    "set": {
      description: "Sets the default account for the scope.",
      arguments: z.object({
        "accountName": z.string().describe(
          "The name of the account that is set as the default.",
        ).nullish(),
        "resourceGroupName": z.string().describe(
          "The resource group name of the account that is set as the default.",
        ).nullish(),
        "scope": z.string().describe(
          "The scope object ID. For example, sub ID or tenant ID.",
        ).nullish(),
        "scopeTenantId": z.string().describe(
          "The scope tenant in which the default account is set.",
        ).nullish(),
        "scopeType": z.string().describe(
          "The scope where the default account is set. Known values: Tenant, Subscription.",
        ).nullish(),
        "subscriptionIdArg": z.string().describe(
          "The subscription ID of the account that is set as the default.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["set"], OPS["set"], "set", args, false),
    },
    "checkNameAvailability": {
      description: "Checks if account name is available.",
      arguments: z.object({
        "name": z.string().describe("Resource name to verify for availability")
          .nullish(),
        "type": z.string().describe(
          "Fully qualified resource type which includes provider namespace",
        ).nullish(),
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
    "usagesGet": {
      description: "Get the usage quota configuration",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "$filter": z.string().describe("The filter, currently unused.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usagesGet"],
          OPS["usagesGet"],
          "usagesGet",
          args,
          false,
        ),
    },
    "subscriptionGet": {
      description: "Gets details from a list of feature names.",
      arguments: z.object({
        "locations": z.string().describe("Path parameter locations."),
        "features": z.array(z.string()).describe("Set of features").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["subscriptionGet"],
          OPS["subscriptionGet"],
          "subscriptionGet",
          args,
          false,
        ),
    },
  },
};
