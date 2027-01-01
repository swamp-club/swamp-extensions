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

// Auto-generated extension model for @swamp/azure/migrate/migrate-project-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/migrateProjects/databases.
 *
 * Gets a database in the migrate project.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/databases/{databaseName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "list:listDatabases": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/databases",
    "lro": false,
    "query": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "migrateProjects/databases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/databases/{databaseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "migrateProjectName": "migrateProjectName",
      "databaseName": "name",
    },
    "knownApiVersions": [
      "2023-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DatabaseAssessmentDetails = z.looseObject({
  "assessmentId": z.string().describe(
    "Gets or sets the database assessment scope/Id.",
  ).nullish(),
  "id": z.string().describe(
    "Gets the relative URL to get to this DatabaseAssessmentDetails resource.",
  ).nullish(),
  "migrationBlockersCount": z.number().int().describe(
    "Gets or sets the number of blocking changes found.",
  ).nullish(),
  "breakingChangesCount": z.number().int().describe(
    "Gets or sets the number of breaking changes found.",
  ).nullish(),
  "isReadyForMigration": z.boolean().describe(
    "Gets or sets a value indicating whether the database is ready for migration.",
  ).nullish(),
  "assessmentTargetType": z.string().describe(
    "Gets or sets the assessed target database type.",
  ).nullish(),
  "lastAssessedTime": z.string().describe(
    "Gets or sets the time when the database was last assessed.",
  ).nullish(),
  "compatibilityLevel": z.string().describe(
    "Gets or sets the compatibility level of the database.",
  ).nullish(),
  "databaseSizeInMB": z.string().describe("Gets or sets the database size.")
    .nullish(),
  "lastUpdatedTime": z.string().describe(
    "Gets or sets the time of the last modification of the database details.",
  ).nullish(),
  "enqueueTime": z.string().describe(
    "Gets or sets the time the message was enqueued.",
  ).nullish(),
  "solutionName": z.string().describe(
    "Gets or sets the name of the solution that sent the data.",
  ).nullish(),
  "instanceId": z.string().describe(
    "Gets or sets the database server instance Id.",
  ).nullish(),
  "databaseName": z.string().describe("Gets or sets the database name.")
    .nullish(),
  "extendedInfo": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the extended properties of the database.",
  ).nullish(),
});

const DatabaseProperties = z.looseObject({
  "assessmentData": z.array(DatabaseAssessmentDetails).describe(
    "Gets or sets the assessment details of the database published by various sources.",
  ).nullish(),
  "lastUpdatedTime": z.string().describe(
    "Gets or sets the time of the last modification of the database.",
  ).nullish(),
});

const Database = z.looseObject({
  "id": z.string().describe(
    "Gets or sets the relative URL to get to this REST resource.",
  ).nullish(),
  "name": z.string().describe("Gets or sets the name of this REST resource.")
    .nullish(),
  "type": z.string().describe("Gets the type of this REST resource.").nullish(),
  "properties": DatabaseProperties.describe(
    "Gets or sets the properties of the database.",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "migrateProjectName": z.string().describe(
    "Path parameter migrateProjectName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the migrate-project-database (path parameter databaseName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/migrateProjects/databases. Registered at `@swamp/azure/migrate/migrate-project-database`. */
export const model = {
  type: "@swamp/azure/migrate/migrate-project-database",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, migrateProjectName, name",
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
        "Microsoft.Migrate/migrateProjects/databases as last read from Azure",
      schema: Database,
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
        "A migrate-project-database found by list, named from its ARM ID",
      schema: Database,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a database in the migrate project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the migrate-project-database is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List migrate-project-database resources; each is stored as an item named from its ARM ID. Operations: listDatabases.",
      arguments: z.object({
        listOperation: z.enum(["listDatabases"]).default("listDatabases")
          .describe("Which list operation to call"),
        "continuationToken": z.string().describe("The continuation token.")
          .optional(),
        "pageSize": z.number().int().describe(
          "The number of items to be returned in a single page. This value is honored only if it is less than the 100.",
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
