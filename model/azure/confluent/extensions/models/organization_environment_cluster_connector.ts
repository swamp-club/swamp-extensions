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

// Auto-generated extension model for @swamp/azure/confluent/organization-environment-cluster-connector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Confluent/organizations/environments/clusters/connectors.
 *
 * Details of connector record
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}/connectors/{connectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}/connectors/{connectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}/connectors/{connectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}/connectors",
    "lro": false,
    "query": [
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "pageToken",
        "wire": "pageToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Confluent",
    "resourceType": "organizations/environments/clusters/connectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/clusters/{clusterId}/connectors/{connectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationName": "organizationName",
      "environmentId": "environmentId",
      "clusterId": "clusterId",
      "connectorName": "name",
    },
    "knownApiVersions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
      "2025-08-18-preview",
      "2025-07-17-preview",
      "2024-07-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConnectorInfoBaseInput = z.object({
  "connectorType": z.string().describe(
    "Connector Type Known values: SINK, SOURCE.",
  ).nullish(),
  "connectorClass": z.string().describe(
    "Connector Class Known values: AZUREBLOBSOURCE, AZUREBLOBSINK, AZURECOSMOSV2SINK, AZURECOSMOSV2SOURCE.",
  ).nullish(),
  "connectorName": z.string().describe("Connector Name").nullish(),
  "connectorId": z.string().describe("Connector Id").nullish(),
  "connectorState": z.string().describe(
    "Connector Status Known values: PROVISIONING, RUNNING, PAUSED, FAILED.",
  ).nullish(),
});

const ConnectorServiceTypeInfoBaseInput = z.looseObject({
  "connectorServiceType": z.string().describe(
    "The connector service type. Known values: AzureBlobStorageSinkConnector, AzureBlobStorageSourceConnector, AzureCosmosDBSinkConnector, AzureCosmosDBSourceConnector, AzureSynapseAnalyticsSinkConnector.",
  ),
});

const PartnerInfoBaseInput = z.looseObject({
  "partnerConnectorType": z.string().describe(
    "The partner connector type. Known values: KafkaAzureBlobStorageSource, KafkaAzureBlobStorageSink, KafkaAzureCosmosDBSource, KafkaAzureCosmosDBSink, KafkaAzureSynapseAnalyticsSink.",
  ),
});

const ConnectorResourcePropertiesInput = z.object({
  "connectorBasicInfo": ConnectorInfoBaseInput.describe("Connector Info Base")
    .nullish(),
  "connectorServiceTypeInfo": ConnectorServiceTypeInfoBaseInput.describe(
    "Connector Service type info base properties.",
  ).nullish(),
  "partnerConnectorInfo": PartnerInfoBaseInput.describe(
    "The connection information consumed by applications.",
  ).nullish(),
});

const ConnectorInfoBaseCreate: z.ZodType = z.object({
  "connectorType": z.string().nullish(),
  "connectorClass": z.string().nullish(),
  "connectorName": z.string().nullish(),
  "connectorId": z.string().nullish(),
  "connectorState": z.string().nullish(),
});

const AzureBlobStorageSinkConnectorServiceInfoCreate: z.ZodType = z.object({
  "connectorServiceType": z.literal("AzureBlobStorageSinkConnector"),
  "storageAccountName": z.string().nullish(),
  "storageAccountKey": z.string().nullish(),
  "storageContainerName": z.string().nullish(),
});

const AzureBlobStorageSourceConnectorServiceInfoCreate: z.ZodType = z.object({
  "connectorServiceType": z.literal("AzureBlobStorageSourceConnector"),
  "storageAccountName": z.string().nullish(),
  "storageAccountKey": z.string().nullish(),
  "storageContainerName": z.string().nullish(),
});

const AzureCosmosDBSinkConnectorServiceInfoCreate: z.ZodType = z.object({
  "connectorServiceType": z.literal("AzureCosmosDBSinkConnector"),
  "cosmosDatabaseName": z.string().nullish(),
  "cosmosMasterKey": z.string().nullish(),
  "cosmosConnectionEndpoint": z.string().nullish(),
  "cosmosContainersTopicMapping": z.string().nullish(),
  "cosmosIdStrategy": z.string().nullish(),
  "cosmosWriteDetails": z.string().nullish(),
});

const AzureCosmosDBSourceConnectorServiceInfoCreate: z.ZodType = z.object({
  "connectorServiceType": z.literal("AzureCosmosDBSourceConnector"),
  "cosmosDatabaseName": z.string().nullish(),
  "cosmosMasterKey": z.string().nullish(),
  "cosmosConnectionEndpoint": z.string().nullish(),
  "cosmosContainersTopicMapping": z.string().nullish(),
  "cosmosMessageKeyEnabled": z.boolean().nullish(),
  "cosmosMessageKeyField": z.string().nullish(),
  "cosmosIncludeAllContainers": z.string().nullish(),
});

const AzureSynapseAnalyticsSinkConnectorServiceInfoCreate: z.ZodType = z.object(
  {
    "connectorServiceType": z.literal("AzureSynapseAnalyticsSinkConnector"),
    "synapseSqlServerName": z.string().nullish(),
    "synapseSqlUser": z.string().nullish(),
    "synapseSqlPassword": z.string().nullish(),
    "synapseSqlDatabaseName": z.string().nullish(),
  },
);

const ConnectorServiceTypeInfoBaseCreate: z.ZodType = z.union([
  AzureBlobStorageSinkConnectorServiceInfoCreate,
  AzureBlobStorageSourceConnectorServiceInfoCreate,
  AzureCosmosDBSinkConnectorServiceInfoCreate,
  AzureCosmosDBSourceConnectorServiceInfoCreate,
  AzureSynapseAnalyticsSinkConnectorServiceInfoCreate,
  z.object({
    "connectorServiceType": z.string().nullish(),
  }),
]);

const KafkaAzureBlobStorageSinkConnectorInfoCreate: z.ZodType = z.object({
  "partnerConnectorType": z.literal("KafkaAzureBlobStorageSink"),
  "authType": z.string().nullish(),
  "inputFormat": z.string().nullish(),
  "outputFormat": z.string().nullish(),
  "apiKey": z.string().nullish(),
  "apiSecret": z.string().nullish(),
  "serviceAccountId": z.string().nullish(),
  "serviceAccountName": z.string().nullish(),
  "topics": z.array(z.string()).nullish(),
  "topicsDir": z.string().nullish(),
  "flushSize": z.string().nullish(),
  "maxTasks": z.string().nullish(),
  "timeInterval": z.string().nullish(),
});

const KafkaAzureBlobStorageSourceConnectorInfoCreate: z.ZodType = z.object({
  "partnerConnectorType": z.literal("KafkaAzureBlobStorageSource"),
  "authType": z.string().nullish(),
  "inputFormat": z.string().nullish(),
  "outputFormat": z.string().nullish(),
  "apiKey": z.string().nullish(),
  "apiSecret": z.string().nullish(),
  "serviceAccountId": z.string().nullish(),
  "serviceAccountName": z.string().nullish(),
  "topicRegex": z.string().nullish(),
  "topicsDir": z.string().nullish(),
  "maxTasks": z.string().nullish(),
});

const KafkaAzureCosmosDBSinkConnectorInfoCreate: z.ZodType = z.object({
  "partnerConnectorType": z.literal("KafkaAzureCosmosDBSink"),
  "authType": z.string().nullish(),
  "inputFormat": z.string().nullish(),
  "outputFormat": z.string().nullish(),
  "apiKey": z.string().nullish(),
  "apiSecret": z.string().nullish(),
  "serviceAccountId": z.string().nullish(),
  "serviceAccountName": z.string().nullish(),
  "topics": z.array(z.string()).nullish(),
  "topicsDir": z.string().nullish(),
  "flushSize": z.string().nullish(),
  "maxTasks": z.string().nullish(),
  "timeInterval": z.string().nullish(),
});

const KafkaAzureCosmosDBSourceConnectorInfoCreate: z.ZodType = z.object({
  "partnerConnectorType": z.literal("KafkaAzureCosmosDBSource"),
  "authType": z.string().nullish(),
  "inputFormat": z.string().nullish(),
  "outputFormat": z.string().nullish(),
  "apiKey": z.string().nullish(),
  "apiSecret": z.string().nullish(),
  "serviceAccountId": z.string().nullish(),
  "serviceAccountName": z.string().nullish(),
  "topicRegex": z.string().nullish(),
  "topicsDir": z.string().nullish(),
  "maxTasks": z.string().nullish(),
});

const KafkaAzureSynapseAnalyticsSinkConnectorInfoCreate: z.ZodType = z.object({
  "partnerConnectorType": z.literal("KafkaAzureSynapseAnalyticsSink"),
  "authType": z.string().nullish(),
  "inputFormat": z.string().nullish(),
  "outputFormat": z.string().nullish(),
  "apiKey": z.string().nullish(),
  "apiSecret": z.string().nullish(),
  "serviceAccountId": z.string().nullish(),
  "serviceAccountName": z.string().nullish(),
  "topics": z.array(z.string()).nullish(),
  "topicsDir": z.string().nullish(),
  "flushSize": z.string().nullish(),
  "maxTasks": z.string().nullish(),
  "timeInterval": z.string().nullish(),
});

const PartnerInfoBaseCreate: z.ZodType = z.union([
  KafkaAzureBlobStorageSinkConnectorInfoCreate,
  KafkaAzureBlobStorageSourceConnectorInfoCreate,
  KafkaAzureCosmosDBSinkConnectorInfoCreate,
  KafkaAzureCosmosDBSourceConnectorInfoCreate,
  KafkaAzureSynapseAnalyticsSinkConnectorInfoCreate,
  z.object({
    "partnerConnectorType": z.string().nullish(),
  }),
]);

const ConnectorResourcePropertiesCreate: z.ZodType = z.object({
  "connectorBasicInfo": ConnectorInfoBaseCreate.nullish(),
  "connectorServiceTypeInfo": ConnectorServiceTypeInfoBaseCreate.nullish(),
  "partnerConnectorInfo": PartnerInfoBaseCreate.nullish(),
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

const ConnectorInfoBase = z.looseObject({
  "connectorType": z.string().describe("Connector Type").nullish(),
  "connectorClass": z.string().describe("Connector Class").nullish(),
  "connectorName": z.string().describe("Connector Name").nullish(),
  "connectorId": z.string().describe("Connector Id").nullish(),
  "connectorState": z.string().describe("Connector Status").nullish(),
});

const ConnectorServiceTypeInfoBase = z.looseObject({
  "connectorServiceType": z.string().describe("The connector service type.")
    .nullish(),
});

const PartnerInfoBase = z.looseObject({
  "partnerConnectorType": z.string().describe("The partner connector type.")
    .nullish(),
});

const ConnectorResourceProperties = z.looseObject({
  "connectorBasicInfo": ConnectorInfoBase.describe("Connector Info Base")
    .nullish(),
  "connectorServiceTypeInfo": ConnectorServiceTypeInfoBase.describe(
    "Connector Service type info base properties.",
  ).nullish(),
  "partnerConnectorInfo": PartnerInfoBase.describe(
    "The connection information consumed by applications.",
  ).nullish(),
});

const ConnectorResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Confluent connector name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ConnectorResourceProperties.describe(
    "The properties of the Connector",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConnectorResourcePropertiesCreate.nullish(),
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
  "organizationName": z.string().describe("Path parameter organizationName.")
    .optional(),
  "environmentId": z.string().describe("Path parameter environmentId.")
    .optional(),
  "clusterId": z.string().describe("Path parameter clusterId.").optional(),
  "name": z.string().describe(
    "Name of the organization-environment-cluster-connector (path parameter connectorName).",
  ).optional(),
  "properties": ConnectorResourcePropertiesInput.describe(
    "The properties of the Connector",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Confluent/organizations/environments/clusters/connectors. Registered at `@swamp/azure/confluent/organization-environment-cluster-connector`. */
export const model = {
  type: "@swamp/azure/confluent/organization-environment-cluster-connector",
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
        "Microsoft.Confluent/organizations/environments/clusters/connectors as last read from Azure",
      schema: ConnectorResource,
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
        "A organization-environment-cluster-connector found by list, named from its ARM ID",
      schema: ConnectorResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the organization-environment-cluster-connector, or converge it to the definition (PUT is idempotent).",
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
      description: "Get confluent connector by Name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the organization-environment-cluster-connector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete confluent connector by name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List organization-environment-cluster-connector resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "pageSize": z.number().int().describe("Pagination size").optional(),
        "pageToken": z.string().describe(
          "An opaque pagination token to fetch the next set of records",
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
