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

// Auto-generated extension model for @swamp/azure/oracle-database/location-db-system-shape
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Oracle.Database/locations/dbSystemShapes.
 *
 * DbSystemShape resource definition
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
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/locations/{location}/dbSystemShapes/{dbsystemshapename}",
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
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/locations/{location}/dbSystemShapes",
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
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/locations/{location}/dbSystemShapes",
    "lro": false,
    "query": [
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
    "resourceType": "locations/dbSystemShapes",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/locations/{location}/dbSystemShapes/{dbsystemshapename}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "dbsystemshapename": "name",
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

const DbSystemShapeProperties = z.looseObject({
  "shapeFamily": z.string().describe(
    "The family of the shape used for the DB system.",
  ).nullish(),
  "shapeName": z.string().describe("The shape used for the DB system.")
    .nullish(),
  "availableCoreCount": z.number().int().describe(
    "The maximum number of CPU cores that can be enabled on the DB system for this shape.",
  ).nullish(),
  "minimumCoreCount": z.number().int().describe(
    "The minimum number of CPU cores that can be enabled on the DB system for this shape.",
  ).nullish(),
  "runtimeMinimumCoreCount": z.number().int().describe(
    "The runtime minimum number of CPU cores that can be enabled on the DB system for this shape.",
  ).nullish(),
  "coreCountIncrement": z.number().int().describe(
    "The discrete number by which the CPU core count for this shape can be increased or decreased.",
  ).nullish(),
  "minStorageCount": z.number().int().describe(
    "The minimum number of Exadata storage servers available for the Exadata infrastructure.",
  ).nullish(),
  "maxStorageCount": z.number().int().describe(
    "The maximum number of Exadata storage servers available for the Exadata infrastructure.",
  ).nullish(),
  "availableDataStoragePerServerInTbs": z.number().describe(
    "The maximum data storage available per storage server for this shape. Only applicable to ExaCC Elastic shapes.",
  ).nullish(),
  "availableMemoryPerNodeInGbs": z.number().int().describe(
    "The maximum memory available per database node for this shape. Only applicable to ExaCC Elastic shapes.",
  ).nullish(),
  "availableDbNodePerNodeInGbs": z.number().int().describe(
    "The maximum Db Node storage available per database node for this shape. Only applicable to ExaCC Elastic shapes.",
  ).nullish(),
  "minCoreCountPerNode": z.number().int().describe(
    "The minimum number of CPU cores that can be enabled per node for this shape.",
  ).nullish(),
  "availableMemoryInGbs": z.number().int().describe(
    "The maximum memory that can be enabled for this shape.",
  ).nullish(),
  "minMemoryPerNodeInGbs": z.number().int().describe(
    "The minimum memory that need be allocated per node for this shape.",
  ).nullish(),
  "availableDbNodeStorageInGbs": z.number().int().describe(
    "The maximum Db Node storage that can be enabled for this shape.",
  ).nullish(),
  "minDbNodeStoragePerNodeInGbs": z.number().int().describe(
    "The minimum Db Node storage that need be allocated per node for this shape.",
  ).nullish(),
  "availableDataStorageInTbs": z.number().int().describe(
    "The maximum DATA storage that can be enabled for this shape.",
  ).nullish(),
  "minDataStorageInTbs": z.number().int().describe(
    "The minimum data storage that need be allocated for this shape.",
  ).nullish(),
  "minimumNodeCount": z.number().int().describe(
    "The minimum number of database nodes available for this shape.",
  ).nullish(),
  "maximumNodeCount": z.number().int().describe(
    "The maximum number of database nodes available for this shape.",
  ).nullish(),
  "availableCoreCountPerNode": z.number().int().describe(
    "The maximum number of CPU cores per database node that can be enabled for this shape. Only applicable to the flex Exadata shape and ExaCC Elastic shapes.",
  ).nullish(),
  "computeModel": z.string().describe(
    "The compute model of the Exadata Infrastructure",
  ).nullish(),
  "areServerTypesSupported": z.boolean().describe(
    "Indicates if the shape supports database and storage server types",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the shape used for the DB system",
  ).nullish(),
  "shapeAttributes": z.array(z.string()).describe(
    "The shapeAttributes of the DB system shape..",
  ).nullish(),
});

const DbSystemShape = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("DbSystemShape name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DbSystemShapeProperties.describe(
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
    "Name of the location-db-system-shape (path parameter dbsystemshapename).",
  ).optional(),
});

/** Swamp extension model for Oracle.Database/locations/dbSystemShapes. Registered at `@swamp/azure/oracle-database/location-db-system-shape`. */
export const model = {
  type: "@swamp/azure/oracle-database/location-db-system-shape",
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
        "Oracle.Database/locations/dbSystemShapes as last read from Azure",
      schema: DbSystemShape,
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
      description:
        "A location-db-system-shape found by list, named from its ARM ID",
      schema: DbSystemShape,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a DbSystemShape",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-db-system-shape is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-db-system-shape resources; each is stored as an item named from its ARM ID. Operations: listByLocationDeprecated, listByLocation.",
      arguments: z.object({
        listOperation: z.enum(["listByLocationDeprecated", "listByLocation"])
          .default("listByLocationDeprecated")
          .describe("Which list operation to call"),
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
