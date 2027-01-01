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

// Auto-generated extension model for @swamp/azure/web/serverfarm-operationresult
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/serverfarms/operationresults.
 *
 * Gets a server farm operation
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/operationresults/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "serverfarms/operationresults",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/operationresults/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "serverfarmName",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const HostingEnvironmentProfile = z.looseObject({
  "id": z.string().describe(
    "Resource id of the hostingEnvironment (App Service Environment)",
  ).nullish(),
  "name": z.string().describe(
    "Name of the hostingEnvironment (App Service Environment) (read only)",
  ).nullish(),
  "type": z.string().describe(
    "Resource type of the hostingEnvironment (App Service Environment) (read only)",
  ).nullish(),
});

const SkuDescription = z.looseObject({
  "name": z.string().describe("Name of the resource sku").nullish(),
  "tier": z.string().describe("Service Tier of the resource sku").nullish(),
  "size": z.string().describe("Size specifier of the resource sku").nullish(),
  "family": z.string().describe("Family code of the resource sku").nullish(),
  "capacity": z.number().int().describe(
    "Current number of instances assigned to the resource",
  ).nullish(),
});

const ServerFarmWithRichSku = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource Name").nullish(),
  "kind": z.string().describe("Kind of resource").nullish(),
  "location": z.string().describe("Resource Location").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.looseObject({
    "name": z.string().describe("Name for the App Service Plan").nullish(),
    "workerTierName": z.string().describe(
      "Target worker tier assigned to the App Service Plan",
    ).nullish(),
    "status": z.string().describe("App Service Plan Status").nullish(),
    "subscription": z.string().describe("App Service Plan Subscription")
      .nullish(),
    "adminSiteName": z.string().describe("App Service Plan administration site")
      .nullish(),
    "hostingEnvironmentProfile": HostingEnvironmentProfile.describe(
      "Specification for the hosting environment (App Service Environment) to use for the App Service Plan",
    ).nullish(),
    "maximumNumberOfWorkers": z.number().int().describe(
      "Maximum number of instances that can be assigned to this App Service Plan",
    ).nullish(),
    "geoRegion": z.string().describe(
      "Geographical location for the App Service Plan",
    ).nullish(),
    "perSiteScaling": z.boolean().describe(
      "If True apps assigned to this App Service Plan can be scaled independently\r\n            If False apps assigned to this App Service Plan will scale to all instances of the plan",
    ).nullish(),
    "numberOfSites": z.number().int().describe(
      "Number of web apps assigned to this App Service Plan",
    ).nullish(),
    "resourceGroup": z.string().describe("Resource group of the server farm")
      .nullish(),
    "reserved": z.boolean().describe(
      "Enables creation of a Linux App Service Plan",
    ).nullish(),
  }).nullish(),
  "sku": SkuDescription.describe("Describes a sku for a scalable resource")
    .nullish(),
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
  "serverfarmName": z.string().describe("Path parameter name.").optional(),
  "name": z.string().describe(
    "Name of the serverfarm-operationresult (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Web/serverfarms/operationresults. Registered at `@swamp/azure/web/serverfarm-operationresult`. */
export const model = {
  type: "@swamp/azure/web/serverfarm-operationresult",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, serverfarmName, name",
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
        "Microsoft.Web/serverfarms/operationresults as last read from Azure",
      schema: ServerFarmWithRichSku,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a server farm operation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the serverfarm-operationresult is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
