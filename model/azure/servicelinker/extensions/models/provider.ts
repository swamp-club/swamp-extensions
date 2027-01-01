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

// Auto-generated extension model for @swamp/azure/servicelinker/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceLinker operations with no resource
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
  "listDaprConfigurations": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ServiceLinker/daprConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2024-04-01",
      "2023-04-01-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "configurationNamesList": {
    "verb": "GET",
    "path": "/providers/Microsoft.ServiceLinker/configurationNames",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2024-04-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listDaprConfigurations": {
    "provider": "Microsoft.ServiceLinker",
    "resourceType": "daprConfigurations",
    "instancePath": "/providers/Microsoft.ServiceLinker/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-07-01-preview",
      "2024-04-01",
      "2023-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "configurationNamesList": {
    "provider": "Microsoft.ServiceLinker",
    "resourceType": "configurationNames",
    "instancePath": "/providers/Microsoft.ServiceLinker/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2024-07-01-preview",
      "2024-04-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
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
});

/** Swamp extension model for Microsoft.ServiceLinker operations. Registered at `@swamp/azure/servicelinker/provider`. */
export const model = {
  type: "@swamp/azure/servicelinker/provider",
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
    "listDaprConfigurations": {
      description:
        "List the dapr configuration supported by Service Connector.",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listDaprConfigurations"],
          OPS["listDaprConfigurations"],
          "listDaprConfigurations",
          args,
          false,
        ),
    },
    "configurationNamesList": {
      description:
        "Lists the configuration names generated by Service Connector for all target, client types, auth types.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
        "$skipToken": z.string().describe(
          "OData skipToken option for pagination.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["configurationNamesList"],
          OPS["configurationNamesList"],
          "configurationNamesList",
          args,
          false,
        ),
    },
  },
};
