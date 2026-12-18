// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/oracle-database/golden-gate-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Oracle.Database/goldenGateConnections.
 *
 * GoldenGate Connection resource model.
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateConnections/{goldenGateConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateConnections/{goldenGateConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateConnections/{goldenGateConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateConnections/{goldenGateConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/goldenGateConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "assignDeployment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateConnections/{goldenGateConnectionName}/assignDeployment",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "deploymentId",
        "wire": "deploymentId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
  "unassignDeployment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateConnections/{goldenGateConnectionName}/unassignDeployment",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "deploymentId",
        "wire": "deploymentId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Oracle.Database",
    "resourceType": "goldenGateConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/goldenGateConnections/{goldenGateConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "goldenGateConnectionName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConnectionBasePropertiesInput = z.looseObject({
  "connectionType": z.string().describe(
    "The connection type to be created. Known values: GOLDENGATE, KAFKA, KAFKA_SCHEMA_REGISTRY, MYSQL, JAVA_MESSAGE_SERVICE, MICROSOFT_SQLSERVER, OCI_OBJECT_STORAGE, ORACLE, AZURE_DATA_LAKE_STORAGE, POSTGRESQL, AZURE_SYNAPSE_ANALYTICS, SNOWFLAKE, AMAZON_S3, HDFS, ORACLE_NOSQL, MONGODB, AMAZON_KINESIS, AMAZON_REDSHIFT, DB2, REDIS, ELASTICSEARCH, GENERIC, GOOGLE_CLOUD_STORAGE, GOOGLE_BIGQUERY, DATABRICKS, GOOGLE_PUBSUB, MICROSOFT_FABRIC, ICEBERG.",
  ),
  "displayName": z.string().describe("The connection display name."),
  "resourceAnchorId": z.string().describe(
    "The corresponding resource anchor Azure ID. Set at create; cannot change.",
  ),
  "networkAnchorId": z.string().describe(
    "The corresponding network anchor Azure ID. Set at create; cannot change.",
  ),
  "routingMethod": z.string().describe(
    "Controls the network traffic direction to the target. Known values: SHARED_SERVICE_ENDPOINT, SHARED_DEPLOYMENT_ENDPOINT, DEDICATED_ENDPOINT.",
  ).nullish(),
  "vaultId": z.string().describe("The customer's vault OCID.").nullish(),
  "keyId": z.string().describe("The customer's master key OCID.").nullish(),
  "doesUseSecretIds": z.boolean().describe(
    "Indicates whether secret OCIDs are used for credential fields.",
  ).nullish(),
});

const KafkaBootstrapServerInput = z.object({
  "host": z.string().describe("The name or address of a host."),
  "port": z.number().int().describe(
    "The port of an endpoint usually specified for a connection.",
  ).nullish(),
});

const KafkaBootstrapServerCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const KafkaConnectionDetailsCreate: z.ZodType = z.object({
  "connectionType": z.literal("KAFKA"),
  "displayName": z.string().nullish(),
  "resourceAnchorId": z.string().nullish(),
  "networkAnchorId": z.string().nullish(),
  "routingMethod": z.string().nullish(),
  "vaultId": z.string().nullish(),
  "keyId": z.string().nullish(),
  "doesUseSecretIds": z.boolean().nullish(),
  "technologyType": z.string().nullish(),
  "bootstrapServers": z.array(KafkaBootstrapServerCreate).nullish(),
  "securityProtocol": z.string().nullish(),
  "username": z.string().nullish(),
  "passwordSecretId": z.string().nullish(),
  "trustStoreSecretId": z.string().nullish(),
  "trustStorePasswordSecretId": z.string().nullish(),
  "keyStoreSecretId": z.string().nullish(),
  "keyStorePasswordSecretId": z.string().nullish(),
  "sslKeyPasswordSecretId": z.string().nullish(),
  "consumerProperties": z.string().nullish(),
  "producerProperties": z.string().nullish(),
  "streamPoolId": z.string().nullish(),
  "clusterId": z.string().nullish(),
  "shouldUseResourcePrincipal": z.boolean().nullish(),
});

const MicrosoftFabricConnectionDetailsCreate: z.ZodType = z.object({
  "connectionType": z.literal("MICROSOFT_FABRIC"),
  "displayName": z.string().nullish(),
  "resourceAnchorId": z.string().nullish(),
  "networkAnchorId": z.string().nullish(),
  "routingMethod": z.string().nullish(),
  "vaultId": z.string().nullish(),
  "keyId": z.string().nullish(),
  "doesUseSecretIds": z.boolean().nullish(),
  "technologyType": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecretSecretId": z.string().nullish(),
  "endpoint": z.string().nullish(),
});

const OracleConnectionDetailsCreate: z.ZodType = z.object({
  "connectionType": z.literal("ORACLE"),
  "displayName": z.string().nullish(),
  "resourceAnchorId": z.string().nullish(),
  "networkAnchorId": z.string().nullish(),
  "routingMethod": z.string().nullish(),
  "vaultId": z.string().nullish(),
  "keyId": z.string().nullish(),
  "doesUseSecretIds": z.boolean().nullish(),
  "technologyType": z.string().nullish(),
  "sessionMode": z.string().nullish(),
  "username": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "authenticationMode": z.string().nullish(),
  "passwordSecretId": z.string().nullish(),
  "walletSecretId": z.string().nullish(),
  "databaseId": z.string().nullish(),
  "privateIp": z.string().nullish(),
});

const ConnectionBasePropertiesCreate: z.ZodType = z.union([
  KafkaConnectionDetailsCreate,
  MicrosoftFabricConnectionDetailsCreate,
  OracleConnectionDetailsCreate,
  z.object({
    "connectionType": z.string().nullish(),
    "displayName": z.string().nullish(),
    "resourceAnchorId": z.string().nullish(),
    "networkAnchorId": z.string().nullish(),
    "routingMethod": z.string().nullish(),
    "vaultId": z.string().nullish(),
    "keyId": z.string().nullish(),
    "doesUseSecretIds": z.boolean().nullish(),
  }),
]);

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "connectionType": z.string().nullish(),
  "displayName": z.string().nullish(),
  "routingMethod": z.string().nullish(),
  "vaultId": z.string().nullish(),
  "keyId": z.string().nullish(),
  "doesUseSecretIds": z.boolean().nullish(),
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

const ConnectionBaseProperties = z.looseObject({
  "connectionType": z.string().describe("The connection type to be created.")
    .nullish(),
  "displayName": z.string().describe("The connection display name.").nullish(),
  "resourceAnchorId": z.string().describe(
    "The corresponding resource anchor Azure ID.",
  ).nullish(),
  "networkAnchorId": z.string().describe(
    "The corresponding network anchor Azure ID.",
  ).nullish(),
  "compartmentId": z.string().describe(
    "The OCID of the compartment being referenced.",
  ).nullish(),
  "ocid": z.string().describe("The OCID of the connection being referenced.")
    .nullish(),
  "routingMethod": z.string().describe(
    "Controls the network traffic direction to the target.",
  ).nullish(),
  "vaultId": z.string().describe("The customer's vault OCID.").nullish(),
  "keyId": z.string().describe("The customer's master key OCID.").nullish(),
  "doesUseSecretIds": z.boolean().describe(
    "Indicates whether secret OCIDs are used for credential fields.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.string(),
  ]).describe("Connection provisioning state.").nullish(),
  "lifecycleState": z.string().describe("The connection lifecycle state.")
    .nullish(),
  "lifecycleDetails": z.string().describe(
    "The description of lifecycle state in detail.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "The date time the resource was created in OCI.",
  ).nullish(),
  "timeUpdated": z.string().describe(
    "The date time the resource was last updated in OCI.",
  ).nullish(),
});

const GoldenGateConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the GoldenGateConnection").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ConnectionBaseProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ConnectionBasePropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "zones": z.array(z.string()).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the golden-gate-connection (path parameter goldenGateConnectionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.looseObject({
    "connectionType": z.union([
      z.string(),
      z.literal("KAFKA"),
      z.literal("MICROSOFT_FABRIC"),
      z.literal("ORACLE"),
    ]).describe(
      "The connection type to be created. Known values: GOLDENGATE, KAFKA, KAFKA_SCHEMA_REGISTRY, MYSQL, JAVA_MESSAGE_SERVICE, MICROSOFT_SQLSERVER, OCI_OBJECT_STORAGE, ORACLE, AZURE_DATA_LAKE_STORAGE, POSTGRESQL, AZURE_SYNAPSE_ANALYTICS, SNOWFLAKE, AMAZON_S3, HDFS, ORACLE_NOSQL, MONGODB, AMAZON_KINESIS, AMAZON_REDSHIFT, DB2, REDIS, ELASTICSEARCH, GENERIC, GOOGLE_CLOUD_STORAGE, GOOGLE_BIGQUERY, DATABRICKS, GOOGLE_PUBSUB, MICROSOFT_FABRIC, ICEBERG.",
    ).nullish(),
    "displayName": z.string().describe("The connection display name.")
      .nullish(),
    "resourceAnchorId": z.string().describe(
      "The corresponding resource anchor Azure ID. Set at create; cannot change.",
    ).nullish(),
    "networkAnchorId": z.string().describe(
      "The corresponding network anchor Azure ID. Set at create; cannot change.",
    ).nullish(),
    "routingMethod": z.string().describe(
      "Controls the network traffic direction to the target. Known values: SHARED_SERVICE_ENDPOINT, SHARED_DEPLOYMENT_ENDPOINT, DEDICATED_ENDPOINT.",
    ).nullish(),
    "vaultId": z.string().describe("The customer's vault OCID.").nullish(),
    "keyId": z.string().describe("The customer's master key OCID.").nullish(),
    "doesUseSecretIds": z.boolean().describe(
      "Indicates whether secret OCIDs are used for credential fields.",
    ).nullish(),
    "technologyType": z.string().describe(
      "The Kafka technology type. Known values: APACHE_KAFKA, AZURE_EVENT_HUBS, CONFLUENT_KAFKA, OCI_STREAMING.",
    ).nullish(),
    "bootstrapServers": z.array(KafkaBootstrapServerInput).describe(
      "The list of KafkaBootstrapServer objects specified by host/port.",
    ).nullish(),
    "securityProtocol": z.string().describe(
      "The Kafka security protocol used to connect to the broker.",
    ).nullish(),
    "username": z.string().describe(
      "The username used to authenticate to Kafka.",
    ).nullish(),
    "passwordSecretId": z.string().describe(
      "The OCID of the Secret where the password is stored.",
    ).nullish(),
    "trustStoreSecretId": z.string().describe(
      "The OCID of the Secret where the truststore is stored.",
    ).nullish(),
    "trustStorePasswordSecretId": z.string().describe(
      "The OCID of the Secret where the truststore password is stored.",
    ).nullish(),
    "keyStoreSecretId": z.string().describe(
      "The OCID of the Secret where the keystore is stored.",
    ).nullish(),
    "keyStorePasswordSecretId": z.string().describe(
      "The OCID of the Secret where the keystore password is stored.",
    ).nullish(),
    "sslKeyPasswordSecretId": z.string().describe(
      "The OCID of the Secret where the SSL key password is stored.",
    ).nullish(),
    "consumerProperties": z.string().describe(
      "The additional consumer properties in string format.",
    ).nullish(),
    "producerProperties": z.string().describe(
      "The additional producer properties in string format.",
    ).nullish(),
    "streamPoolId": z.string().describe(
      "The OCID of the stream pool being referenced.",
    ).nullish(),
    "clusterId": z.string().describe(
      "The OCID of the Kafka cluster being referenced.",
    ).nullish(),
    "shouldUseResourcePrincipal": z.boolean().describe(
      "Indicates if resource principal should be used for authentication.",
    ).nullish(),
    "tenantId": z.string().describe("Azure tenant ID of the application.")
      .nullish(),
    "clientId": z.string().describe("Azure client ID of the application.")
      .nullish(),
    "clientSecretSecretId": z.string().describe(
      "The OCID of the Secret where the client secret is stored.",
    ).nullish(),
    "endpoint": z.string().describe("The Microsoft Fabric service endpoint.")
      .nullish(),
    "sessionMode": z.string().describe(
      "The mode of the database connection session to be established by the data client. Known values: DIRECT, REDIRECT.",
    ).nullish(),
    "connectionString": z.string().meta({ sensitive: true }).describe(
      "The connection string used to connect the associated database.",
    ).nullish(),
    "authenticationMode": z.string().describe(
      "The authentication mode used to connect the associated database.",
    ).nullish(),
    "walletSecretId": z.string().describe(
      "The OCID of the Secret where the wallet is stored.",
    ).nullish(),
    "databaseId": z.string().describe("The OCID of the associated database.")
      .nullish(),
    "privateIp": z.string().describe(
      "The private IP of the associated database endpoint.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

/** Swamp extension model for Oracle.Database/goldenGateConnections. Registered at `@swamp/azure/oracle-database/golden-gate-connection`. */
export const model = {
  type: "@swamp/azure/oracle-database/golden-gate-connection",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Oracle.Database/goldenGateConnections as last read from Azure",
      schema: GoldenGateConnection,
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
        "A golden-gate-connection found by list, named from its ARM ID",
      schema: GoldenGateConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the golden-gate-connection, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a GoldenGateConnection",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the golden-gate-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a GoldenGateConnection",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a GoldenGateConnection",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List golden-gate-connection resources; each is stored as an item named from its ARM ID. Operations: listBySubscription, listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription", "listByResourceGroup"])
          .default("listBySubscription")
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
    "assignDeployment": {
      description: "Assign a GoldenGate deployment to a connection.",
      arguments: z.object({
        "deploymentId": z.string().describe(
          "The Azure resource ID of the deployment to assign or unassign.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["assignDeployment"],
          "assignDeployment",
          args,
          true,
        ),
    },
    "unassignDeployment": {
      description: "Unassign a GoldenGate deployment from a connection.",
      arguments: z.object({
        "deploymentId": z.string().describe(
          "The Azure resource ID of the deployment to assign or unassign.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unassignDeployment"],
          "unassignDeployment",
          args,
          true,
        ),
    },
  },
};
