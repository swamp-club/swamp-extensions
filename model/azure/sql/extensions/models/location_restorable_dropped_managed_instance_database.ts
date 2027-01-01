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

// Auto-generated extension model for @swamp/azure/sql/location-restorable-dropped-managed-instance-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/locations/restorableDroppedManagedInstances/restorableDroppedManagedDatabases.
 *
 * A restorable database under a dropped managed instance.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/restorableDroppedManagedInstances/{restorableDroppedManagedInstanceId}/restorableDroppedManagedDatabases/{restorableDroppedDatabaseId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
    ],
  },
  "list:listByDroppedManagedInstance": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/restorableDroppedManagedInstances/{restorableDroppedManagedInstanceId}/restorableDroppedManagedDatabases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType":
      "locations/restorableDroppedManagedInstances/restorableDroppedManagedDatabases",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/restorableDroppedManagedInstances/{restorableDroppedManagedInstanceId}/restorableDroppedManagedDatabases/{restorableDroppedDatabaseId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "locationName": "locationName",
      "restorableDroppedManagedInstanceId":
        "restorableDroppedManagedInstanceId",
      "restorableDroppedDatabaseId": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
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

const RestorableDroppedManagedDatabaseProperties = z.looseObject({
  "databaseName": z.string().describe("The name of the database.").nullish(),
  "creationDate": z.string().describe(
    "The creation date of the database (ISO8601 format).",
  ).nullish(),
  "deletionDate": z.string().describe(
    "The deletion date of the database (ISO8601 format).",
  ).nullish(),
  "earliestRestoreDate": z.string().describe(
    "The earliest restore date of the database (ISO8601 format).",
  ).nullish(),
  "resourceGroupName": z.string().describe(
    "The name of the resource group that contained the source managed instance.",
  ).nullish(),
});

const RestorableDroppedManagedDatabaseFromDroppedManagedInstance = z
  .looseObject({
    "id": z.string().describe(
      "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
    ).nullish(),
    "name": z.string().describe(
      "The identifier of the restorable database under a dropped managed instance.",
    ).nullish(),
    "type": z.string().describe(
      'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
    ).nullish(),
    "systemData": SystemData.describe(
      "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
    ).nullish(),
    "properties": RestorableDroppedManagedDatabaseProperties.describe(
      "Resource properties.",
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
  "locationName": z.string().describe("Path parameter locationName.")
    .optional(),
  "restorableDroppedManagedInstanceId": z.string().describe(
    "Path parameter restorableDroppedManagedInstanceId.",
  ).optional(),
  "name": z.string().describe(
    "Name of the location-restorable-dropped-managed-instance-database (path parameter restorableDroppedDatabaseId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Sql/locations/restorableDroppedManagedInstances/restorableDroppedManagedDatabases. Registered at `@swamp/azure/sql/location-restorable-dropped-managed-instance-database`. */
export const model = {
  type:
    "@swamp/azure/sql/location-restorable-dropped-managed-instance-database",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, locationName, restorableDroppedManagedInstanceId, name",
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
        "Microsoft.Sql/locations/restorableDroppedManagedInstances/restorableDroppedManagedDatabases as last read from Azure",
      schema: RestorableDroppedManagedDatabaseFromDroppedManagedInstance,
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
        "A location-restorable-dropped-managed-instance-database found by list, named from its ARM ID",
      schema: RestorableDroppedManagedDatabaseFromDroppedManagedInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a restorable database under a dropped managed instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-restorable-dropped-managed-instance-database is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-restorable-dropped-managed-instance-database resources; each is stored as an item named from its ARM ID. Operations: listByDroppedManagedInstance.",
      arguments: z.object({
        listOperation: z.enum(["listByDroppedManagedInstance"]).default(
          "listByDroppedManagedInstance",
        )
          .describe("Which list operation to call"),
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
