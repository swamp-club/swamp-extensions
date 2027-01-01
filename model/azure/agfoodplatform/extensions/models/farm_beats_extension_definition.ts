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

// Auto-generated extension model for @swamp/azure/agfoodplatform/farm-beats-extension-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AgFoodPlatform/farmBeatsExtensionDefinitions.
 *
 * Get Data Manager For Agriculture extension.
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
      "/providers/Microsoft.AgFoodPlatform/farmBeatsExtensionDefinitions/{dataManagerForAgricultureExtensionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
      "2020-05-12-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.AgFoodPlatform/farmBeatsExtensionDefinitions",
    "lro": false,
    "query": [
      {
        "arg": "farmBeatsExtensionIds",
        "wire": "farmBeatsExtensionIds",
      },
      {
        "arg": "farmBeatsExtensionNames",
        "wire": "farmBeatsExtensionNames",
      },
      {
        "arg": "extensionCategories",
        "wire": "extensionCategories",
      },
      {
        "arg": "publisherIds",
        "wire": "publisherIds",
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
      "2020-05-12-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AgFoodPlatform",
    "resourceType": "farmBeatsExtensionDefinitions",
    "instancePath":
      "/providers/Microsoft.AgFoodPlatform/farmBeatsExtensionDefinitions/{dataManagerForAgricultureExtensionId}",
    "pathParams": {
      "dataManagerForAgricultureExtensionId": "name",
    },
    "knownApiVersions": [
      "2023-06-01-preview",
      "2021-09-01-preview",
      "2020-05-12-preview",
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

const UnitSystemsInfo = z.looseObject({
  "key": z.string().describe("UnitSystem key sent as part of ProviderInput.")
    .nullish(),
  "values": z.array(z.string()).describe(
    "List of unit systems supported by this data provider.",
  ).nullish(),
});

const DetailedInformation = z.looseObject({
  "apiName": z.string().describe(
    "ApiName available for the Data Manager For Agriculture Extension.",
  ).nullish(),
  "apiDocsLink": z.string().describe(
    "Extension provider's API documentation link.",
  ).nullish(),
  "apiType": z.string().describe("Type of Api in Extension.").nullish(),
  "customParameters": z.array(z.string()).describe("List of customParameters.")
    .nullish(),
  "platformParameters": z.array(z.string()).describe(
    "List of platformParameters.",
  ).nullish(),
  "apiDefaultInputParameters": z.array(z.string()).describe(
    "List of defaultParameters.",
  ).nullish(),
  "unitsSupported": UnitSystemsInfo.describe(
    "Unit systems info for the data provider.",
  ).nullish(),
  "apiInputParameters": z.array(z.string()).describe(
    "List of apiInputParameters.",
  ).nullish(),
});

const DataManagerForAgricultureExtensionProperties = z.looseObject({
  "targetResourceType": z.string().describe(
    "Target ResourceType of the Data Manager For Agriculture Extension.",
  ).nullish(),
  "farmBeatsExtensionId": z.string().describe(
    "Data Manager For Agriculture Extension ID.",
  ).nullish(),
  "farmBeatsExtensionName": z.string().describe(
    "Data Manager For Agriculture Extension name.",
  ).nullish(),
  "farmBeatsExtensionVersion": z.string().describe(
    "Data Manager For Agriculture Extension version.",
  ).nullish(),
  "publisherId": z.string().describe("Publisher ID.").nullish(),
  "description": z.string().describe("Textual description.").nullish(),
  "extensionCategory": z.string().describe(
    "Category of the extension. e.g. weather/sensor/satellite.",
  ).nullish(),
  "extensionAuthLink": z.string().describe(
    "Data Manager For Agriculture Extension auth link.",
  ).nullish(),
  "extensionApiDocsLink": z.string().describe(
    "Data Manager For Agriculture Extension api docs link.",
  ).nullish(),
  "detailedInformation": z.array(DetailedInformation).describe(
    "Detailed information which shows summary of requested data.\r\nUsed in descriptive get extension metadata call.\r\nInformation for weather category per api included are apisSupported,\r\ncustomParameters, PlatformParameters and Units supported.",
  ).nullish(),
});

const DataManagerForAgricultureExtension = z.looseObject({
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
  "properties": DataManagerForAgricultureExtensionProperties.describe(
    "DataManagerForAgricultureExtension properties.",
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
    "Name of the farm-beats-extension-definition (path parameter dataManagerForAgricultureExtensionId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AgFoodPlatform/farmBeatsExtensionDefinitions. Registered at `@swamp/azure/agfoodplatform/farm-beats-extension-definition`. */
export const model = {
  type: "@swamp/azure/agfoodplatform/farm-beats-extension-definition",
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
        "Microsoft.AgFoodPlatform/farmBeatsExtensionDefinitions as last read from Azure",
      schema: DataManagerForAgricultureExtension,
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
        "A farm-beats-extension-definition found by list, named from its ARM ID",
      schema: DataManagerForAgricultureExtension,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get Data Manager For Agriculture extension.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the farm-beats-extension-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List farm-beats-extension-definition resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "farmBeatsExtensionIds": z.array(z.string()).describe(
          "DataManagerForAgricultureExtension ids.",
        ).optional(),
        "farmBeatsExtensionNames": z.array(z.string()).describe(
          "DataManagerForAgriculture extension names.",
        ).optional(),
        "extensionCategories": z.array(z.string()).describe(
          "Extension categories.",
        ).optional(),
        "publisherIds": z.array(z.string()).describe("Publisher ids.")
          .optional(),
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
