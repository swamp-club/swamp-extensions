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

// Auto-generated extension model for @swamp/azure/botservice/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BotService operations with no resource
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
  "getCheckNameAvailability": {
    "verb": "GET",
    "path": "/providers/Microsoft.BotService/botServices/checkNameAvailability",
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
      "2017-12-01",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.BotService/checkEnterpriseChannelNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-07-12",
    ],
  },
  "botsGetCheckNameAvailability": {
    "verb": "POST",
    "path": "/providers/Microsoft.BotService/checkNameAvailability",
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
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
    ],
  },
  "hostSettingsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.BotService/hostSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
    ],
  },
  "listServiceProviders": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.BotService/listAuthServiceProviders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "qnAMakerEndpointKeysGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.BotService/listQnAMakerEndpointKeys",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "hostname",
        "wire": "hostname",
      },
      {
        "arg": "authkey",
        "wire": "authkey",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "getCheckNameAvailability": {
    "provider": "Microsoft.BotService",
    "resourceType": "botServices/checkNameAvailability",
    "instancePath": "/providers/Microsoft.BotService/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2017-12-01",
    ],
    "fieldVersions": [],
  },
  "checkNameAvailability": {
    "provider": "Microsoft.BotService",
    "resourceType": "checkEnterpriseChannelNameAvailability",
    "instancePath": "/providers/Microsoft.BotService/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-07-12",
    ],
    "fieldVersions": [],
  },
  "botsGetCheckNameAvailability": {
    "provider": "Microsoft.BotService",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.BotService/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
    ],
    "fieldVersions": [],
  },
  "hostSettingsGet": {
    "provider": "Microsoft.BotService",
    "resourceType": "hostSettings",
    "instancePath": "/providers/Microsoft.BotService/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
    ],
    "fieldVersions": [],
  },
  "listServiceProviders": {
    "provider": "Microsoft.BotService",
    "resourceType": "listAuthServiceProviders",
    "instancePath": "/providers/Microsoft.BotService/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
    "fieldVersions": [],
  },
  "qnAMakerEndpointKeysGet": {
    "provider": "Microsoft.BotService",
    "resourceType": "listQnAMakerEndpointKeys",
    "instancePath": "/providers/Microsoft.BotService/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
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

/** Swamp extension model for Microsoft.BotService operations. Registered at `@swamp/azure/botservice/provider`. */
export const model = {
  type: "@swamp/azure/botservice/provider",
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
    "getCheckNameAvailability": {
      description: "Check whether a bot name is available.",
      arguments: z.object({
        "name": z.string().describe(
          "the name of the bot for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe(
          "the type of the bot for which availability needs to be checked",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getCheckNameAvailability"],
          OPS["getCheckNameAvailability"],
          "getCheckNameAvailability",
          args,
          false,
        ),
    },
    "checkNameAvailability": {
      description: "Check whether an Enterprise Channel name is available.",
      arguments: z.object({
        "name": z.string().describe(
          "The name of the Enterprise Channel for which availability needs to be checked.",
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
    "botsGetCheckNameAvailability": {
      description: "Check whether a bot name is available.",
      arguments: z.object({
        "name": z.string().describe(
          "the name of the bot for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe(
          "the type of the bot for which availability needs to be checked",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["botsGetCheckNameAvailability"],
          OPS["botsGetCheckNameAvailability"],
          "botsGetCheckNameAvailability",
          args,
          false,
        ),
    },
    "hostSettingsGet": {
      description:
        "Get per subscription settings needed to host bot in compute resource such as Azure App Service",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["hostSettingsGet"],
          OPS["hostSettingsGet"],
          "hostSettingsGet",
          args,
          false,
        ),
    },
    "listServiceProviders": {
      description:
        "Lists the available Service Providers for creating Connection Settings",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listServiceProviders"],
          OPS["listServiceProviders"],
          "listServiceProviders",
          args,
          false,
        ),
    },
    "qnAMakerEndpointKeysGet": {
      description: "Lists the QnA Maker endpoint keys",
      arguments: z.object({
        "hostname": z.string().describe(
          "the host name of the QnA Maker endpoint",
        ).nullish(),
        "authkey": z.string().describe(
          "Subscription key which provides access to this API.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["qnAMakerEndpointKeysGet"],
          OPS["qnAMakerEndpointKeysGet"],
          "qnAMakerEndpointKeysGet",
          args,
          false,
        ),
    },
  },
};
