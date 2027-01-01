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

// Auto-generated extension model for @swamp/azure/authorization/provider-operation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/providerOperations.
 *
 * Gets provider operations metadata for the specified resource provider.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Authorization/providerOperations/{resourceProviderNamespace}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-01",
      "2018-01-01-preview",
      "2015-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.Authorization/providerOperations",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-01",
      "2018-01-01-preview",
      "2015-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "providerOperations",
    "instancePath":
      "/providers/Microsoft.Authorization/providerOperations/{resourceProviderNamespace}",
    "pathParams": {
      "resourceProviderNamespace": "name",
    },
    "knownApiVersions": [
      "2022-04-01",
      "2018-01-01-preview",
      "2015-07-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ProviderOperation = z.looseObject({
  "name": z.string().describe("The operation name.").nullish(),
  "displayName": z.string().describe("The operation display name.").nullish(),
  "description": z.string().describe("The operation description.").nullish(),
  "origin": z.string().describe("The operation origin.").nullish(),
  "properties": z.unknown().describe("The operation properties.").nullish(),
  "isDataAction": z.boolean().describe(
    "The dataAction flag to specify the operation type.",
  ).nullish(),
});

const ResourceType = z.looseObject({
  "name": z.string().describe("The resource type name.").nullish(),
  "displayName": z.string().describe("The resource type display name.")
    .nullish(),
  "operations": z.array(ProviderOperation).describe(
    "The resource type operations.",
  ).nullish(),
});

const ProviderOperationsMetadata = z.looseObject({
  "id": z.string().describe("The provider ID.").nullish(),
  "name": z.string().describe("The provider name.").nullish(),
  "type": z.string().describe("The provider type.").nullish(),
  "displayName": z.string().describe("The provider display name.").nullish(),
  "resourceTypes": z.array(ResourceType).describe("The provider resource types")
    .nullish(),
  "operations": z.array(ProviderOperation).describe("The provider operations.")
    .nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the provider-operation (path parameter resourceProviderNamespace).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Authorization/providerOperations. Registered at `@swamp/azure/authorization/provider-operation`. */
export const model = {
  type: "@swamp/azure/authorization/provider-operation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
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
        "Microsoft.Authorization/providerOperations as last read from Azure",
      schema: ProviderOperationsMetadata,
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
      description: "A provider-operation found by list, named from its ARM ID",
      schema: ProviderOperationsMetadata,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets provider operations metadata for the specified resource provider.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specifies whether to expand the values.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the provider-operation is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specifies whether to expand the values.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List provider-operation resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "Specifies whether to expand the values.",
        ).optional(),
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
  },
};
