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

// Auto-generated extension model for @swamp/azure/digitaltwins/digital-twins-instance-time-series-database-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DigitalTwins/digitalTwinsInstances/timeSeriesDatabaseConnections.
 *
 * Get the description of an existing time series database connection.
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
  dropKeys,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/timeSeriesDatabaseConnections/{timeSeriesDatabaseConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/timeSeriesDatabaseConnections/{timeSeriesDatabaseConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/timeSeriesDatabaseConnections/{timeSeriesDatabaseConnectionName}",
    "lro": true,
    "query": [
      {
        "arg": "cleanupConnectionArtifacts",
        "wire": "cleanupConnectionArtifacts",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/timeSeriesDatabaseConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DigitalTwins",
    "resourceType": "digitalTwinsInstances/timeSeriesDatabaseConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/timeSeriesDatabaseConnections/{timeSeriesDatabaseConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "timeSeriesDatabaseConnectionName": "name",
    },
    "knownApiVersions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2022-05-31",
        null,
      ],
      [
        "properties.connectionType",
        "2022-05-31",
        null,
      ],
      [
        "properties.identity",
        "2022-10-31",
        null,
      ],
      [
        "properties.identity.type",
        "2022-10-31",
        null,
      ],
      [
        "properties.identity.userAssignedIdentity",
        "2022-10-31",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedIdentityReferenceInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. Known values: SystemAssigned, UserAssigned.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user identity ARM resource id if the managed identity type is 'UserAssigned'.",
  ).nullish(),
});

const TimeSeriesDatabaseConnectionPropertiesInput = z.looseObject({
  "connectionType": z.string().describe(
    "The type of time series connection resource. Known values: AzureDataExplorer.",
  ),
  "identity": ManagedIdentityReferenceInput.describe(
    "Managed identity properties for the time series database connection resource.",
  ).nullish(),
});

const ManagedIdentityReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const AzureDataExplorerConnectionPropertiesCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState"]),
  z.looseObject({
    "connectionType": z.literal("AzureDataExplorer"),
    "identity": ManagedIdentityReferenceCreate.nullish(),
    "adxResourceId": z.string().nullish(),
    "adxEndpointUri": z.string().nullish(),
    "adxDatabaseName": z.string().nullish(),
    "adxTableName": z.string().nullish(),
    "adxTwinLifecycleEventsTableName": z.string().nullish(),
    "adxRelationshipLifecycleEventsTableName": z.string().nullish(),
    "eventHubEndpointUri": z.string().nullish(),
    "eventHubEntityPath": z.string().nullish(),
    "eventHubNamespaceResourceId": z.string().nullish(),
    "eventHubConsumerGroup": z.string().nullish(),
    "recordPropertyAndItemRemovals": z.string().nullish(),
  }),
);

const TimeSeriesDatabaseConnectionPropertiesCreate: z.ZodType = z.union([
  AzureDataExplorerConnectionPropertiesCreate,
  z.object({
    "connectionType": z.string().nullish(),
    "identity": ManagedIdentityReferenceCreate.nullish(),
  }),
]);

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

const ManagedIdentityReference = z.looseObject({
  "type": z.string().describe("The type of managed identity used.").nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user identity ARM resource id if the managed identity type is 'UserAssigned'.",
  ).nullish(),
});

const TimeSeriesDatabaseConnectionProperties = z.looseObject({
  "connectionType": z.string().describe(
    "The type of time series connection resource.",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "identity": ManagedIdentityReference.describe(
    "Managed identity properties for the time series database connection resource.",
  ).nullish(),
});

const TimeSeriesDatabaseConnection = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("Extension resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": TimeSeriesDatabaseConnectionProperties.describe(
    "Properties of a specific time series database connection.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": TimeSeriesDatabaseConnectionPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the digital-twins-instance-time-series-database-connection (path parameter timeSeriesDatabaseConnectionName).",
  ).optional(),
  "properties": TimeSeriesDatabaseConnectionPropertiesInput.describe(
    "Properties of a specific time series database connection.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DigitalTwins/digitalTwinsInstances/timeSeriesDatabaseConnections. Registered at `@swamp/azure/digitaltwins/digital-twins-instance-time-series-database-connection`. */
export const model = {
  type:
    "@swamp/azure/digitaltwins/digital-twins-instance-time-series-database-connection",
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
        "Microsoft.DigitalTwins/digitalTwinsInstances/timeSeriesDatabaseConnections as last read from Azure",
      schema: TimeSeriesDatabaseConnection,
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
        "A digital-twins-instance-time-series-database-connection found by list, named from its ARM ID",
      schema: TimeSeriesDatabaseConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the digital-twins-instance-time-series-database-connection, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Get the description of an existing time series database connection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the digital-twins-instance-time-series-database-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a time series database connection.",
      arguments: z.object({
        "cleanupConnectionArtifacts": z.string().describe(
          "Specifies whether or not to attempt to clean up artifacts that were created in order to establish a connection to the time series database. This is a best-effort attempt that will fail if appropriate permissions are not in place. Setting this to 'true' does not delete any recorded data. Known values: true, false.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List digital-twins-instance-time-series-database-connection resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
