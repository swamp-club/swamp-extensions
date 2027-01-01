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

// Auto-generated extension model for @swamp/azure/sql/server-database-service-tier-advisor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/servers/databases/serviceTierAdvisors.
 *
 * Gets a service tier advisor.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/serviceTierAdvisors/{serviceTierAdvisorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-04-01",
    ],
  },
  "list:listByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/serviceTierAdvisors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "servers/databases/serviceTierAdvisors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/serviceTierAdvisors/{serviceTierAdvisorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "databaseName": "databaseName",
      "serviceTierAdvisorName": "name",
    },
    "knownApiVersions": [
      "2014-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SloUsageMetric = z.looseObject({
  "serviceLevelObjective": z.string().describe(
    "The serviceLevelObjective for SLO usage metric.",
  ).nullish(),
  "serviceLevelObjectiveId": z.string().describe(
    "The serviceLevelObjectiveId for SLO usage metric.",
  ).nullish(),
  "inRangeTimeRatio": z.number().describe(
    "Gets or sets inRangeTimeRatio for SLO usage metric.",
  ).nullish(),
});

const ServiceTierAdvisorProperties = z.looseObject({
  "observationPeriodStart": z.string().describe(
    "The observation period start (ISO8601 format).",
  ).nullish(),
  "observationPeriodEnd": z.string().describe(
    "The observation period start (ISO8601 format).",
  ).nullish(),
  "activeTimeRatio": z.number().describe(
    "The activeTimeRatio for service tier advisor.",
  ).nullish(),
  "minDtu": z.number().describe("Gets or sets minDtu for service tier advisor.")
    .nullish(),
  "avgDtu": z.number().describe("Gets or sets avgDtu for service tier advisor.")
    .nullish(),
  "maxDtu": z.number().describe("Gets or sets maxDtu for service tier advisor.")
    .nullish(),
  "maxSizeInGB": z.number().describe(
    "Gets or sets maxSizeInGB for service tier advisor.",
  ).nullish(),
  "serviceLevelObjectiveUsageMetrics": z.array(SloUsageMetric).describe(
    "Gets or sets serviceLevelObjectiveUsageMetrics for the service tier advisor.",
  ).nullish(),
  "currentServiceLevelObjective": z.string().describe(
    "Gets or sets currentServiceLevelObjective for service tier advisor.",
  ).nullish(),
  "currentServiceLevelObjectiveId": z.string().describe(
    "Gets or sets currentServiceLevelObjectiveId for service tier advisor.",
  ).nullish(),
  "usageBasedRecommendationServiceLevelObjective": z.string().describe(
    "Gets or sets usageBasedRecommendationServiceLevelObjective for service tier advisor.",
  ).nullish(),
  "usageBasedRecommendationServiceLevelObjectiveId": z.string().describe(
    "Gets or sets usageBasedRecommendationServiceLevelObjectiveId for service tier advisor.",
  ).nullish(),
  "databaseSizeBasedRecommendationServiceLevelObjective": z.string().describe(
    "Gets or sets databaseSizeBasedRecommendationServiceLevelObjective for service tier advisor.",
  ).nullish(),
  "databaseSizeBasedRecommendationServiceLevelObjectiveId": z.string().describe(
    "Gets or sets databaseSizeBasedRecommendationServiceLevelObjectiveId for service tier advisor.",
  ).nullish(),
  "disasterPlanBasedRecommendationServiceLevelObjective": z.string().describe(
    "Gets or sets disasterPlanBasedRecommendationServiceLevelObjective for service tier advisor.",
  ).nullish(),
  "disasterPlanBasedRecommendationServiceLevelObjectiveId": z.string().describe(
    "Gets or sets disasterPlanBasedRecommendationServiceLevelObjectiveId for service tier advisor.",
  ).nullish(),
  "overallRecommendationServiceLevelObjective": z.string().describe(
    "Gets or sets overallRecommendationServiceLevelObjective for service tier advisor.",
  ).nullish(),
  "overallRecommendationServiceLevelObjectiveId": z.string().describe(
    "Gets or sets overallRecommendationServiceLevelObjectiveId for service tier advisor.",
  ).nullish(),
  "confidence": z.number().describe(
    "Gets or sets confidence for service tier advisor.",
  ).nullish(),
});

const ServiceTierAdvisor = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ServiceTierAdvisorProperties.describe(
    "The properties representing the resource.",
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
  "serverName": z.string().describe("Path parameter serverName.").optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the server-database-service-tier-advisor (path parameter serviceTierAdvisorName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Sql/servers/databases/serviceTierAdvisors. Registered at `@swamp/azure/sql/server-database-service-tier-advisor`. */
export const model = {
  type: "@swamp/azure/sql/server-database-service-tier-advisor",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, serverName, databaseName, name",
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
        "Microsoft.Sql/servers/databases/serviceTierAdvisors as last read from Azure",
      schema: ServiceTierAdvisor,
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
        "A server-database-service-tier-advisor found by list, named from its ARM ID",
      schema: ServiceTierAdvisor,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a service tier advisor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-database-service-tier-advisor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List server-database-service-tier-advisor resources; each is stored as an item named from its ARM ID. Operations: listByDatabase.",
      arguments: z.object({
        listOperation: z.enum(["listByDatabase"]).default("listByDatabase")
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
