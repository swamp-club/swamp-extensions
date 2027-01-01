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

// Auto-generated extension model for @swamp/azure/agfoodplatform/farm-beat-data-connector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AgFoodPlatform/farmBeats/dataConnectors.
 *
 * Get specific Data Connector resource by DataConnectorName.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}/dataConnectors/{dataConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}/dataConnectors/{dataConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}/dataConnectors/{dataConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-06-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}/dataConnectors",
    "lro": false,
    "query": [
      {
        "arg": "$maxPageSize",
        "wire": "$maxPageSize",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AgFoodPlatform",
    "resourceType": "farmBeats/dataConnectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgFoodPlatform/farmBeats/{dataManagerForAgricultureResourceName}/dataConnectors/{dataConnectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "dataManagerForAgricultureResourceName":
        "dataManagerForAgricultureResourceName",
      "dataConnectorName": "name",
    },
    "knownApiVersions": [
      "2023-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AuthCredentialsInput = z.looseObject({
  "kind": z.string().describe(
    "Enum for different types of AuthCredentials supported. Known values: OAuthClientCredentials, ApiKeyAuthCredentials.",
  ),
});

const DataConnectorPropertiesInput = z.object({
  "credentials": AuthCredentialsInput.describe(
    "AuthCredentials abstract base class for Auth Purpose.",
  ),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyVaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
});

const ApiKeyAuthCredentialsCreate: z.ZodType = z.looseObject({
  "kind": z.literal("ApiKeyAuthCredentials"),
  "apiKey": KeyVaultPropertiesCreate.nullish(),
});

const OAuthClientCredentialsCreate: z.ZodType = z.looseObject({
  "kind": z.literal("OAuthClientCredentials"),
  "clientId": z.string().nullish(),
  "clientSecret": KeyVaultPropertiesCreate.nullish(),
});

const AuthCredentialsCreate: z.ZodType = z.union([
  ApiKeyAuthCredentialsCreate,
  OAuthClientCredentialsCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const DataConnectorPropertiesCreate: z.ZodType = z.object({
  "credentials": AuthCredentialsCreate.nullish(),
});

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

const AuthCredentials = z.looseObject({
  "kind": z.string().describe(
    "Enum for different types of AuthCredentials supported.",
  ).nullish(),
});

const DataConnectorProperties = z.looseObject({
  "credentials": AuthCredentials.describe(
    "AuthCredentials abstract base class for Auth Purpose.",
  ).nullish(),
});

const DataConnector = z.looseObject({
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
  "properties": DataConnectorProperties.describe("DataConnector Properties.")
    .nullish(),
  "eTag": z.string().describe(
    "The ETag value to implement optimistic concurrency.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DataConnectorPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "dataManagerForAgricultureResourceName": z.string().describe(
    "Path parameter dataManagerForAgricultureResourceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the farm-beat-data-connector (path parameter dataConnectorName).",
  ).optional(),
  "properties": DataConnectorPropertiesInput.describe(
    "DataConnector Properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AgFoodPlatform/farmBeats/dataConnectors. Registered at `@swamp/azure/agfoodplatform/farm-beat-data-connector`. */
export const model = {
  type: "@swamp/azure/agfoodplatform/farm-beat-data-connector",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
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
        "Microsoft.AgFoodPlatform/farmBeats/dataConnectors as last read from Azure",
      schema: DataConnector,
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
        "A farm-beat-data-connector found by list, named from its ARM ID",
      schema: DataConnector,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the farm-beat-data-connector, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description: "Get specific Data Connector resource by DataConnectorName.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the farm-beat-data-connector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Data Connectors with given dataConnector name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List farm-beat-data-connector resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$maxPageSize": z.number().int().describe(
          "Maximum number of items needed (inclusive).\r\nMinimum = 10, Maximum = 1000, Default value = 50.",
        ).optional(),
        "$skipToken": z.string().describe(
          "Continuation token for getting next set of results.",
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
