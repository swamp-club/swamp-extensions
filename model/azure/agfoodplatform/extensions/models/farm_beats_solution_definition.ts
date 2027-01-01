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

// Auto-generated extension model for @swamp/azure/agfoodplatform/farm-beats-solution-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AgFoodPlatform/farmBeatsSolutionDefinitions.
 *
 * Get Data Manager For Agriculture solution by id.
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
      "/providers/Microsoft.AgFoodPlatform/farmBeatsSolutionDefinitions/{dataManagerForAgricultureSolutionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.AgFoodPlatform/farmBeatsSolutionDefinitions",
    "lro": false,
    "query": [
      {
        "arg": "farmBeatsSolutionIds",
        "wire": "farmBeatsSolutionIds",
      },
      {
        "arg": "farmBeatsSolutionNames",
        "wire": "farmBeatsSolutionNames",
      },
      {
        "arg": "$maxPageSize",
        "wire": "$maxPageSize",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AgFoodPlatform",
    "resourceType": "farmBeatsSolutionDefinitions",
    "instancePath":
      "/providers/Microsoft.AgFoodPlatform/farmBeatsSolutionDefinitions/{dataManagerForAgricultureSolutionId}",
    "pathParams": {
      "dataManagerForAgricultureSolutionId": "name",
    },
    "knownApiVersions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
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

const MarketplaceOfferDetails = z.looseObject({
  "saasOfferId": z.string().nullish(),
  "publisherId": z.string().nullish(),
});

const DataManagerForAgricultureSolutionProperties = z.looseObject({
  "partnerId": z.string().describe("Solution Partner Id.").nullish(),
  "partnerTenantId": z.string().describe("Solution Partner Tenant Id.")
    .nullish(),
  "dataAccessScopes": z.array(z.string()).describe(
    "Gets scope of the Data manager For Agriculture data access that's required for processing solution request to partner.\r\nExample: For gdd they might need weatherScope and satelliteScope.",
  ).nullish(),
  "marketplaceOfferDetails": MarketplaceOfferDetails.nullish(),
  "openApiSpecsDictionary": z.record(z.string(), z.unknown().nullable())
    .describe(
      "Gets api-version Swagger Document Dictionary to capture all api-versions of swagger exposed by partner to Data Manager For Agriculture.",
    ).nullish(),
  "accessFBApplicationId": z.string().describe(
    "Application id of the multi tenant application to be used by partner to access Data Manager For Agriculture data.",
  ).nullish(),
  "saaSApplicationId": z.string().describe(
    "Application id of the SaaS multi tenant application.",
  ).nullish(),
  "actionIds": z.array(z.string()).describe(
    "List of ActionIds needed to make the SaaS multi tenant application access relevant fb data.",
  ).nullish(),
  "roleId": z.string().describe(
    "Role Id of the SaaS multi tenant application to access relevant fb data.",
  ).nullish(),
  "roleName": z.string().describe(
    "Role Name of the SaaS multi tenant application to access relevant fb data.",
  ).nullish(),
  "accessFBApplicationName": z.string().describe(
    "Application name of the multi tenant application to be used by partner to access Data Manager For Agriculture Data.",
  ).nullish(),
});

const DataManagerForAgricultureSolution = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": DataManagerForAgricultureSolutionProperties.describe(
    "DataManagerForAgricultureSolution properties.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the farm-beats-solution-definition (path parameter dataManagerForAgricultureSolutionId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AgFoodPlatform/farmBeatsSolutionDefinitions. Registered at `@swamp/azure/agfoodplatform/farm-beats-solution-definition`. */
export const model = {
  type: "@swamp/azure/agfoodplatform/farm-beats-solution-definition",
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
        "Microsoft.AgFoodPlatform/farmBeatsSolutionDefinitions as last read from Azure",
      schema: DataManagerForAgricultureSolution,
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
        "A farm-beats-solution-definition found by list, named from its ARM ID",
      schema: DataManagerForAgricultureSolution,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get Data Manager For Agriculture solution by id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the farm-beats-solution-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List farm-beats-solution-definition resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "farmBeatsSolutionIds": z.array(z.string()).describe(
          "Ids of Data Manager For Agriculture Solutions which the customer requests to fetch.",
        ).optional(),
        "farmBeatsSolutionNames": z.array(z.string()).describe(
          "Names of Data Manager For Agriculture Solutions which the customer requests to fetch.",
        ).optional(),
        "$maxPageSize": z.number().int().describe(
          "Maximum number of items needed (inclusive).\r\nMinimum = 10, Maximum = 1000, Default value = 50.",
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
