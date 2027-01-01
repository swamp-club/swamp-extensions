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

// Auto-generated extension model for @swamp/azure/timeseriesinsights/environment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.TimeSeriesInsights/environments.
 *
 * Gets the environment with the specified name in the specified subscription and resource group.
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
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
  "listSupported": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-31-preview",
    ],
  },
  "listByEnvironment": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/accessPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
  "eventSourcesListByEnvironment": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/eventSources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
  "privateEndpointConnectionsListByEnvironment": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/privateEndpointConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-31-preview",
    ],
  },
  "referenceDataSetsListByEnvironment": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/referenceDataSets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.TimeSeriesInsights",
    "resourceType": "environments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "name",
    },
    "knownApiVersions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2017-11-15",
        null,
      ],
      [
        "tags",
        "2017-11-15",
        null,
      ],
      [
        "kind",
        "2020-05-15",
        null,
      ],
      [
        "sku",
        "2017-11-15",
        null,
      ],
      [
        "sku.name",
        "2017-11-15",
        null,
      ],
      [
        "sku.capacity",
        "2017-11-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of this SKU. Known values: S1, S2, P1, L1.",
  ),
  "capacity": z.number().int().describe(
    "The capacity of the sku. For Gen1 environments, this value can be changed to support scale out of environments after they have been created.",
  ),
});

const TimeSeriesIdPropertyInput = z.object({
  "name": z.string().describe("The name of the property.").nullish(),
  "type": z.string().describe("The type of the property. Known values: String.")
    .nullish(),
});

const WarmStoreConfigurationPropertiesInput = z.object({
  "dataRetention": z.string().describe(
    "ISO8601 timespan specifying the number of days the environment's events will be available for query from the warm store.",
  ),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const TimeSeriesIdPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const Gen1EnvironmentCreationPropertiesCreate: z.ZodType = z.object({
  "dataRetentionTime": z.string().nullish(),
  "storageLimitExceededBehavior": z.string().nullish(),
  "partitionKeyProperties": z.array(TimeSeriesIdPropertyCreate).nullish(),
});

const Gen2StorageConfigurationInputCreate: z.ZodType = z.object({
  "accountName": z.string().nullish(),
  "managementKey": z.string().nullish(),
});

const WarmStoreConfigurationPropertiesCreate: z.ZodType = z.object({
  "dataRetention": z.string().nullish(),
});

const Gen2EnvironmentCreationPropertiesCreate: z.ZodType = z.object({
  "timeSeriesIdProperties": z.array(TimeSeriesIdPropertyCreate).nullish(),
  "storageConfiguration": Gen2StorageConfigurationInputCreate.nullish(),
  "warmStoreConfiguration": WarmStoreConfigurationPropertiesCreate.nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const Gen1EnvironmentMutablePropertiesUpdate: z.ZodType = z.object({
  "dataRetentionTime": z.string().nullish(),
  "storageLimitExceededBehavior": z.string().nullish(),
});

const Gen2StorageConfigurationMutablePropertiesUpdate: z.ZodType = z.object({
  "managementKey": z.string().nullish(),
});

const WarmStoreConfigurationPropertiesUpdate: z.ZodType = z.object({
  "dataRetention": z.string().nullish(),
});

const Gen2EnvironmentMutablePropertiesUpdate: z.ZodType = z.object({
  "storageConfiguration": Gen2StorageConfigurationMutablePropertiesUpdate
    .nullish(),
  "warmStoreConfiguration": WarmStoreConfigurationPropertiesUpdate.nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("The name of this SKU.").nullish(),
  "capacity": z.number().int().describe(
    "The capacity of the sku. For Gen1 environments, this value can be changed to support scale out of environments after they have been created.",
  ).nullish(),
});

const EnvironmentResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "sku": Sku.describe(
    "The sku determines the type of environment, either Gen1 (S1 or S2) or Gen2 (L1). For Gen1 environments the sku determines the capacity of the environment, the ingress rate, and the billing rate.",
  ).nullish(),
  "kind": z.string().describe("The kind of the environment.").nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "location": z.string().nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "kind": z.literal("Gen1"),
    "sku": SkuCreate.nullish(),
    "properties": Gen1EnvironmentCreationPropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "kind": z.literal("Gen2"),
    "sku": SkuCreate.nullish(),
    "properties": Gen2EnvironmentCreationPropertiesCreate.nullish(),
  }),
  z.object({
    "location": z.string().nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "kind": z.string().nullish(),
    "sku": SkuCreate.nullish(),
  }),
]);

const UpdateBodySchema: z.ZodType = z.union([
  z.object({
    "kind": z.literal("Gen1"),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "sku": SkuUpdate.nullish(),
    "properties": Gen1EnvironmentMutablePropertiesUpdate.nullish(),
  }),
  z.object({
    "kind": z.literal("Gen2"),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "properties": Gen2EnvironmentMutablePropertiesUpdate.nullish(),
  }),
  z.object({
    "kind": z.string().nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
  }),
]);

const REQUIRED: string[] = ["location", "kind", "sku"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "name": z.string().describe(
    "Name of the environment (path parameter environmentName).",
  ).optional(),
  "location": z.string().describe(
    "The location of the resource. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Key-value pairs of additional properties for the resource.",
  ).nullish(),
  "kind": z.string().describe(
    "The kind of the environment. Known values: Gen1, Gen2. Set at create; cannot change.",
  ).nullish(),
  "sku": SkuInput.describe(
    "The sku determines the type of environment, either Gen1 (S1 or S2) or Gen2 (L1). For Gen1 environments the sku determines the capacity of the environment, the ingress rate, and the billing rate.",
  ).nullish(),
  "properties": z.object({
    "dataRetentionTime": z.string().describe(
      "ISO8601 timespan specifying the minimum number of days the environment's events will be available for query.",
    ).nullish(),
    "storageLimitExceededBehavior": z.string().describe(
      'The behavior the Time Series Insights service should take when the environment\'s capacity has been exceeded. If "PauseIngress" is specified, new events will not be read from the event source. If "PurgeOldData" is specified, new events will continue to be read and old events will be deleted from the environment. The default behavior is PurgeOldData. Known values: PurgeOldData, PauseIngress.',
    ).nullish(),
    "partitionKeyProperties": z.array(TimeSeriesIdPropertyInput).describe(
      "The list of event properties which will be used to partition data in the environment. Currently, only a single partition key property is supported.",
    ).nullish(),
    "timeSeriesIdProperties": z.array(TimeSeriesIdPropertyInput).describe(
      "The list of event properties which will be used to define the environment's time series id.",
    ).nullish(),
    "storageConfiguration": z.object({
      "accountName": z.string().describe(
        "The name of the storage account that will hold the environment's Gen2 data.",
      ).nullish(),
      "managementKey": z.string().describe(
        "The value of the management key that grants the Time Series Insights service write access to the storage account. This property is not shown in environment responses.",
      ).nullish(),
    }).describe(
      "The storage configuration provides the connection details that allows the Time Series Insights service to connect to the customer storage account that is used to store the environment's data.",
    ).nullish(),
    "warmStoreConfiguration": WarmStoreConfigurationPropertiesInput.describe(
      "The warm store configuration provides the details to create a warm store cache that will retain a copy of the environment's data available for faster query.",
    ).nullish(),
  }).describe("Properties used to create a Gen1 environment.").nullish(),
});

/** Swamp extension model for Microsoft.TimeSeriesInsights/environments. Registered at `@swamp/azure/timeseriesinsights/environment`. */
export const model = {
  type: "@swamp/azure/timeseriesinsights/environment",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, location, tags, kind, sku, properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: listByEnvironment, eventSourcesListByEnvironment, privateEndpointConnectionsListByEnvironment, referenceDataSetsListByEnvironment",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.TimeSeriesInsights/environments as last read from Azure",
      schema: EnvironmentResource,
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
    create: {
      description:
        "Create the environment, or converge it to the definition (PUT is idempotent).",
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
        "Gets the environment with the specified name in the specified subscription and resource group.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Setting $expand=status will include the status of the internal services of the environment in the Time Series Insights service.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the environment is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Setting $expand=status will include the status of the internal services of the environment in the Time Series Insights service.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the environment with the specified name in the specified subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the environment with the specified name in the specified subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "listSupported": {
      description:
        "Gets a list of all supported private link resource types for the given environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSupported"],
          "listSupported",
          args,
          false,
        ),
    },
    "listByEnvironment": {
      description:
        "Lists all the available access policies associated with the environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByEnvironment"],
          "listByEnvironment",
          args,
          false,
        ),
    },
    "eventSourcesListByEnvironment": {
      description:
        "Lists all the available event sources associated with the subscription and within the specified resource group and environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["eventSourcesListByEnvironment"],
          "eventSourcesListByEnvironment",
          args,
          false,
        ),
    },
    "privateEndpointConnectionsListByEnvironment": {
      description:
        "Gets a list of all private endpoint connections in the given environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["privateEndpointConnectionsListByEnvironment"],
          "privateEndpointConnectionsListByEnvironment",
          args,
          false,
        ),
    },
    "referenceDataSetsListByEnvironment": {
      description:
        "Lists all the available reference data sets associated with the subscription and within the specified resource group and environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["referenceDataSetsListByEnvironment"],
          "referenceDataSetsListByEnvironment",
          args,
          false,
        ),
    },
  },
};
