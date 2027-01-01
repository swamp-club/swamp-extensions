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

// Auto-generated extension model for @swamp/azure/labservices/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.LabServices operations with no resource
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
  "getEnvironment": {
    "verb": "POST",
    "path": "/providers/Microsoft.LabServices/users/{userName}/getEnvironment",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": [
      {
        "arg": "environmentId",
        "wire": "environmentId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
    "pathArgs": {
      "userName": "userName",
    },
  },
  "getOperationBatchStatus": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.LabServices/users/{userName}/getOperationBatchStatus",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "urls",
        "wire": "urls",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
    "pathArgs": {
      "userName": "userName",
    },
  },
  "getPersonalPreferences": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.LabServices/users/{userName}/getPersonalPreferences",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "labAccountResourceId",
        "wire": "labAccountResourceId",
      },
      {
        "arg": "addRemove",
        "wire": "addRemove",
      },
      {
        "arg": "labResourceId",
        "wire": "labResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
    "pathArgs": {
      "userName": "userName",
    },
  },
  "listEnvironments": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.LabServices/users/{userName}/listEnvironments",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "labId",
        "wire": "labId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
    "pathArgs": {
      "userName": "userName",
    },
  },
  "listLabs": {
    "verb": "POST",
    "path": "/providers/Microsoft.LabServices/users/{userName}/listLabs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
    "pathArgs": {
      "userName": "userName",
    },
  },
  "register": {
    "verb": "POST",
    "path": "/providers/Microsoft.LabServices/users/{userName}/register",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "registrationCode",
        "wire": "registrationCode",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
    "pathArgs": {
      "userName": "userName",
    },
  },
  "resetPassword": {
    "verb": "POST",
    "path": "/providers/Microsoft.LabServices/users/{userName}/resetPassword",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "environmentId",
        "wire": "environmentId",
      },
      {
        "arg": "username",
        "wire": "username",
      },
      {
        "arg": "password",
        "wire": "password",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
    "pathArgs": {
      "userName": "userName",
    },
  },
  "startEnvironment": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.LabServices/users/{userName}/startEnvironment",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "environmentId",
        "wire": "environmentId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
    "pathArgs": {
      "userName": "userName",
    },
  },
  "stopEnvironment": {
    "verb": "POST",
    "path": "/providers/Microsoft.LabServices/users/{userName}/stopEnvironment",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "environmentId",
        "wire": "environmentId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
    "pathArgs": {
      "userName": "userName",
    },
  },
  "listByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.LabServices/locations/{location}/usages",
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
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "skusList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.LabServices/skus",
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
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "getEnvironment": {
    "provider": "Microsoft.LabServices",
    "resourceType": "users/getEnvironment",
    "instancePath": "/providers/Microsoft.LabServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  "getOperationBatchStatus": {
    "provider": "Microsoft.LabServices",
    "resourceType": "users/getOperationBatchStatus",
    "instancePath": "/providers/Microsoft.LabServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  "getPersonalPreferences": {
    "provider": "Microsoft.LabServices",
    "resourceType": "users/getPersonalPreferences",
    "instancePath": "/providers/Microsoft.LabServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  "listEnvironments": {
    "provider": "Microsoft.LabServices",
    "resourceType": "users/listEnvironments",
    "instancePath": "/providers/Microsoft.LabServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  "listLabs": {
    "provider": "Microsoft.LabServices",
    "resourceType": "users/listLabs",
    "instancePath": "/providers/Microsoft.LabServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  "register": {
    "provider": "Microsoft.LabServices",
    "resourceType": "users/register",
    "instancePath": "/providers/Microsoft.LabServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  "resetPassword": {
    "provider": "Microsoft.LabServices",
    "resourceType": "users/resetPassword",
    "instancePath": "/providers/Microsoft.LabServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  "startEnvironment": {
    "provider": "Microsoft.LabServices",
    "resourceType": "users/startEnvironment",
    "instancePath": "/providers/Microsoft.LabServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  "stopEnvironment": {
    "provider": "Microsoft.LabServices",
    "resourceType": "users/stopEnvironment",
    "instancePath": "/providers/Microsoft.LabServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  "listByLocation": {
    "provider": "Microsoft.LabServices",
    "resourceType": "locations/usages",
    "instancePath": "/providers/Microsoft.LabServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
    ],
    "fieldVersions": [],
  },
  "skusList": {
    "provider": "Microsoft.LabServices",
    "resourceType": "skus",
    "instancePath": "/providers/Microsoft.LabServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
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

/** Swamp extension model for Microsoft.LabServices operations. Registered at `@swamp/azure/labservices/provider`. */
export const model = {
  type: "@swamp/azure/labservices/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "API versions added: 2018-10-15. Methods added: getEnvironment, getOperationBatchStatus, getPersonalPreferences, listEnvironments, listLabs, register, resetPassword, startEnvironment, stopEnvironment",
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
    "getEnvironment": {
      description: "Gets the virtual machine details",
      arguments: z.object({
        "userName": z.string().describe("Path parameter userName."),
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=environment)'",
        ).optional(),
        "environmentId": z.string().describe(
          "The resourceId of the environment",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getEnvironment"],
          OPS["getEnvironment"],
          "getEnvironment",
          args,
          false,
        ),
    },
    "getOperationBatchStatus": {
      description: "Get batch operation status",
      arguments: z.object({
        "userName": z.string().describe("Path parameter userName."),
        "urls": z.array(z.string()).describe(
          "The operation url of long running operation",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getOperationBatchStatus"],
          OPS["getOperationBatchStatus"],
          "getOperationBatchStatus",
          args,
          false,
        ),
    },
    "getPersonalPreferences": {
      description: "Get personal preferences for a user",
      arguments: z.object({
        "userName": z.string().describe("Path parameter userName."),
        "labAccountResourceId": z.string().describe(
          "Resource Id of the lab account",
        ).nullish(),
        "addRemove": z.string().describe(
          "Enum indicating if user is adding or removing a favorite lab Known values: Add, Remove.",
        ).nullish(),
        "labResourceId": z.string().describe(
          "Resource Id of the lab to add/remove from the favorites list",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getPersonalPreferences"],
          OPS["getPersonalPreferences"],
          "getPersonalPreferences",
          args,
          false,
        ),
    },
    "listEnvironments": {
      description: "List Environments for the user",
      arguments: z.object({
        "userName": z.string().describe("Path parameter userName."),
        "labId": z.string().describe("The resource Id of the lab").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listEnvironments"],
          OPS["listEnvironments"],
          "listEnvironments",
          args,
          false,
        ),
    },
    "listLabs": {
      description: "List labs for the user.",
      arguments: z.object({
        "userName": z.string().describe("Path parameter userName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listLabs"],
          OPS["listLabs"],
          "listLabs",
          args,
          false,
        ),
    },
    "register": {
      description: "Register a user to a managed lab",
      arguments: z.object({
        "userName": z.string().describe("Path parameter userName."),
        "registrationCode": z.string().describe(
          "The registration code of the lab.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["register"],
          OPS["register"],
          "register",
          args,
          false,
        ),
    },
    "resetPassword": {
      description:
        "Resets the user password on an environment This operation can take a while to complete",
      arguments: z.object({
        "userName": z.string().describe("Path parameter userName."),
        "environmentId": z.string().describe(
          "The resourceId of the environment",
        ).nullish(),
        "username": z.string().describe(
          "The username for which the password will be reset.",
        ).nullish(),
        "password": z.string().meta({ sensitive: true }).describe(
          "The password to assign to the user specified in",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resetPassword"],
          OPS["resetPassword"],
          "resetPassword",
          args,
          false,
        ),
    },
    "startEnvironment": {
      description:
        "Starts an environment by starting all resources inside the environment. This operation can take a while to complete",
      arguments: z.object({
        "userName": z.string().describe("Path parameter userName."),
        "environmentId": z.string().describe(
          "The resourceId of the environment",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["startEnvironment"],
          OPS["startEnvironment"],
          "startEnvironment",
          args,
          false,
        ),
    },
    "stopEnvironment": {
      description:
        "Stops an environment by stopping all resources inside the environment This operation can take a while to complete",
      arguments: z.object({
        "userName": z.string().describe("Path parameter userName."),
        "environmentId": z.string().describe(
          "The resourceId of the environment",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["stopEnvironment"],
          OPS["stopEnvironment"],
          "stopEnvironment",
          args,
          false,
        ),
    },
    "listByLocation": {
      description:
        "Returns list of usage per SKU family for the specified subscription in the specified region.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "$filter": z.string().describe("The filter to apply to the operation.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByLocation"],
          OPS["listByLocation"],
          "listByLocation",
          args,
          false,
        ),
    },
    "skusList": {
      description: "Returns a list of Azure Lab Services resource SKUs.",
      arguments: z.object({
        "$filter": z.string().describe("The filter to apply to the operation.")
          .optional(),
      }),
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
