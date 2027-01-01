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

// Auto-generated extension model for @swamp/azure/migrate/migrate-project-web-site
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/migrateProjects/webSites.
 *
 * Gets a website in the migrate project.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/webSites/{webSiteName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "list:listWebSites": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/webSites",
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
    "resourceType": "migrateProjects/webSites",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/webSites/{webSiteName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "migrateProjectName": "migrateProjectName",
      "webSiteName": "name",
    },
    "knownApiVersions": [
      "2023-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const WebSiteDiscoveryDetails = z.looseObject({
  "lastUpdatedTime": z.string().nullish(),
  "id": z.string().describe(
    "Gets the relative URL to get to this WebSiteDiscoveryDetails resource.",
  ).nullish(),
  "webServerId": z.string().nullish(),
  "webServerType": z.string().nullish(),
  "webSiteName": z.string().nullish(),
  "enqueueTime": z.string().nullish(),
  "solutionName": z.string().nullish(),
  "port": z.number().int().nullish(),
  "extendedInfo": z.record(z.string(), z.string().nullable()).nullish(),
});

const WebSiteAssessmentDetails = z.looseObject({
  "assessmentId": z.string().nullish(),
  "id": z.string().describe(
    "Gets the relative URL to get to this WebSiteAssessmentDetails resource.",
  ).nullish(),
  "isReadyForMigration": z.boolean().nullish(),
  "assessmentTargetType": z.string().nullish(),
  "migrationBlockersCount": z.number().int().nullish(),
  "successList": z.array(z.string()).nullish(),
  "warningList": z.array(z.string()).nullish(),
  "errorList": z.array(z.string()).nullish(),
  "framework": z.string().nullish(),
  "frameworkVersion": z.string().nullish(),
  "lastUpdatedTime": z.string().nullish(),
  "webServerId": z.string().nullish(),
  "webServerType": z.string().nullish(),
  "webSiteName": z.string().nullish(),
  "enqueueTime": z.string().nullish(),
  "solutionName": z.string().nullish(),
  "port": z.number().int().nullish(),
  "extendedInfo": z.record(z.string(), z.string().nullable()).nullish(),
});

const WebSiteMigrationDetails = z.looseObject({
  "id": z.string().describe(
    "Gets the relative URL to get to this WebSiteMigrationDetails resource.",
  ).nullish(),
  "migrationPhase": z.string().nullish(),
  "progressPercentage": z.number().int().nullish(),
  "targetAppServiceArmId": z.string().nullish(),
  "lastUpdatedTime": z.string().nullish(),
  "webServerId": z.string().nullish(),
  "webServerType": z.string().nullish(),
  "webSiteName": z.string().nullish(),
  "enqueueTime": z.string().nullish(),
  "solutionName": z.string().nullish(),
  "port": z.number().int().nullish(),
  "extendedInfo": z.record(z.string(), z.string().nullable()).nullish(),
});

const WebSiteProperties = z.looseObject({
  "discoveryData": z.array(WebSiteDiscoveryDetails).nullish(),
  "assessmentData": z.array(WebSiteAssessmentDetails).nullish(),
  "migrationData": z.array(WebSiteMigrationDetails).nullish(),
  "lastUpdatedTime": z.string().nullish(),
});

const WebSite = z.looseObject({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "properties": WebSiteProperties.describe(
    "Properties of class representing web site.",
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
    "Name of the migrate-project-web-site (path parameter webSiteName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/migrateProjects/webSites. Registered at `@swamp/azure/migrate/migrate-project-web-site`. */
export const model = {
  type: "@swamp/azure/migrate/migrate-project-web-site",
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
        "Microsoft.Migrate/migrateProjects/webSites as last read from Azure",
      schema: WebSite,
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
        "A migrate-project-web-site found by list, named from its ARM ID",
      schema: WebSite,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a website in the migrate project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the migrate-project-web-site is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List migrate-project-web-site resources; each is stored as an item named from its ARM ID. Operations: listWebSites.",
      arguments: z.object({
        listOperation: z.enum(["listWebSites"]).default("listWebSites")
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
