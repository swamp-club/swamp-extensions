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

// Auto-generated extension model for @swamp/azure/oracle-database/location-gi-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Oracle.Database/locations/giVersions.
 *
 * GiVersion resource definition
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
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/locations/{location}/giVersions/{giversionname}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "list:listByLocationDeprecated": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/locations/{location}/giVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "list:listByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/locations/{location}/giVersions",
    "lro": false,
    "query": [
      {
        "arg": "shape",
        "wire": "shape",
      },
      {
        "arg": "zone",
        "wire": "zone",
      },
      {
        "arg": "shapeAttribute",
        "wire": "shapeAttribute",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Oracle.Database",
    "resourceType": "locations/giVersions",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/locations/{location}/giVersions/{giversionname}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "giversionname": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const GiVersionProperties = z.looseObject({
  "version": z.string().describe(
    "A valid Oracle Grid Infrastructure (GI) software version.",
  ).nullish(),
});

const GiVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("GiVersion name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GiVersionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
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
    "Name of the location-gi-version (path parameter giversionname).",
  ).optional(),
});

/** Swamp extension model for Oracle.Database/locations/giVersions. Registered at `@swamp/azure/oracle-database/location-gi-version`. */
export const model = {
  type: "@swamp/azure/oracle-database/location-gi-version",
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
        "Oracle.Database/locations/giVersions as last read from Azure",
      schema: GiVersion,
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
      description: "A location-gi-version found by list, named from its ARM ID",
      schema: GiVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a GiVersion",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-gi-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-gi-version resources; each is stored as an item named from its ARM ID. Operations: listByLocationDeprecated, listByLocation.",
      arguments: z.object({
        listOperation: z.enum(["listByLocationDeprecated", "listByLocation"])
          .default("listByLocationDeprecated")
          .describe("Which list operation to call"),
        "shape": z.string().describe(
          "If provided, filters the results for the given shape Known values: Exadata.X9M, Exadata.X11M, Exadata.X11MV, ExaDbXS.",
        ).optional(),
        "zone": z.string().describe(
          "Filters the result for the given Azure Availability Zone",
        ).optional(),
        "shapeAttribute": z.string().describe(
          "Filters the result for the given Shape Attribute, such as BLOCK_STORAGE or SMART_STORAGE.",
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
