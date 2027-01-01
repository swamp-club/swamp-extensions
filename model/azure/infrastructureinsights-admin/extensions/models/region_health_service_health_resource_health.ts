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

// Auto-generated extension model for @swamp/azure/infrastructureinsights-admin/region-health-service-health-resource-health
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.InfrastructureInsights.Admin/regionHealths/serviceHealths/resourceHealths.
 *
 * Returns the requested health information about a resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.InfrastructureInsights.Admin/regionHealths/{location}/serviceHealths/{serviceRegistrationId}/resourceHealths/{resourceRegistrationId}",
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
      "2016-05-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.InfrastructureInsights.Admin/regionHealths/{location}/serviceHealths/{serviceRegistrationId}/resourceHealths",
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
      "2016-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.InfrastructureInsights.Admin",
    "resourceType": "regionHealths/serviceHealths/resourceHealths",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.InfrastructureInsights.Admin/regionHealths/{location}/serviceHealths/{serviceRegistrationId}/resourceHealths/{resourceRegistrationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "location": "location",
      "serviceRegistrationId": "serviceRegistrationId",
      "resourceRegistrationId": "name",
    },
    "knownApiVersions": [
      "2016-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AlertSummary = z.looseObject({
  "criticalAlertCount": z.number().int().describe(
    "The number of critical alerts for the service.",
  ).nullish(),
  "warningAlertCount": z.number().int().describe(
    "The number of warning alerts for the service.",
  ).nullish(),
});

const Metrics = z.looseObject({
  "name": z.string().describe("Name of the usage metric.").nullish(),
  "maCounterName": z.string().describe("Name of the counter.").nullish(),
  "observedTimestamp": z.string().describe("Time counter was observed.")
    .nullish(),
  "sourceType": z.string().describe("Type of the source.").nullish(),
  "sourceName": z.string().describe("Name of the source.").nullish(),
  "unit": z.string().describe("Unit for the metric.").nullish(),
  "value": z.number().describe("Name of the usage metric.").nullish(),
});

const UsageMetrics = z.looseObject({
  "name": z.string().describe("Name of the usage metric.").nullish(),
  "metricsValue": z.array(Metrics).describe("List of usage metrics.").nullish(),
});

const ResourceHealthModel = z.looseObject({
  "alertSummary": AlertSummary.describe("Alert summary.").nullish(),
  "healthState": z.string().describe("Health state.").nullish(),
  "namespace": z.string().describe("Namespace of the health resource.")
    .nullish(),
  "registrationId": z.string().describe("Registration ID.").nullish(),
  "routePrefix": z.string().describe("Route prefix.").nullish(),
  "resourceLocation": z.string().describe("Resource location.").nullish(),
  "resourceName": z.string().describe("Resource name.").nullish(),
  "resourceDisplayName": z.string().describe("Resource display name.")
    .nullish(),
  "resourceType": z.string().describe("Resource type.").nullish(),
  "resourceURI": z.string().describe("Gets or sets the resource URI.")
    .nullish(),
  "rpRegistrationId": z.string().describe(
    "Gets or sets the resource provider registration ID.",
  ).nullish(),
  "usageMetrics": z.array(UsageMetrics).describe("Usage metrics.").nullish(),
});

const ResourceHealth = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource")
    .nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The Azure Region where the resource lives")
    .nullish(),
  "properties": ResourceHealthModel.describe(
    "Health information related to a resource.",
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
  "location": z.string().describe("Path parameter location.").optional(),
  "serviceRegistrationId": z.string().describe(
    "Path parameter serviceRegistrationId.",
  ).optional(),
  "name": z.string().describe(
    "Name of the region-health-service-health-resource-health (path parameter resourceRegistrationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.InfrastructureInsights.Admin/regionHealths/serviceHealths/resourceHealths. Registered at `@swamp/azure/infrastructureinsights-admin/region-health-service-health-resource-health`. */
export const model = {
  type:
    "@swamp/azure/infrastructureinsights-admin/region-health-service-health-resource-health",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, location, serviceRegistrationId, name",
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
        "Microsoft.InfrastructureInsights.Admin/regionHealths/serviceHealths/resourceHealths as last read from Azure",
      schema: ResourceHealth,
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
        "A region-health-service-health-resource-health found by list, named from its ARM ID",
      schema: ResourceHealth,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns the requested health information about a resource.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter parameter.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the region-health-service-health-resource-health is gone.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter parameter.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List region-health-service-health-resource-health resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("OData filter parameter.").optional(),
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
