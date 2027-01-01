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

// Auto-generated extension model for @swamp/azure/dbformysql/server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DBforMySQL/servers.
 *
 * Gets information about a server.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-privatepreview",
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-privatepreview",
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-privatepreview",
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01-privatepreview",
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-privatepreview",
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforMySQL/servers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-privatepreview",
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "listByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}/logFiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-privatepreview",
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "serverBasedPerformanceTierList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}/performanceTiers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "recoverableServersGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}/recoverableServers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "replicasListByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}/replicas",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-privatepreview",
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "resetQueryPerformanceInsightData": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}/resetQueryPerformanceInsightData",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01-privatepreview",
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-01-01",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-01-01",
    ],
  },
  "listUpdateConfigurations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}/updateConfigurations",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "upgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}/upgrade",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DBforMySQL",
    "resourceType": "servers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/servers/{serverName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "name",
    },
    "knownApiVersions": [
      "2018-06-01-privatepreview",
      "2017-12-01-preview",
      "2017-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the sku, typically, tier + family + cores, e.g. B_Gen4_1, GP_Gen5_8.",
  ),
  "tier": z.string().describe(
    "The tier of the particular SKU, e.g. Basic. Known values: Basic, GeneralPurpose, MemoryOptimized.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "The scale up/out capacity, representing server's compute units.",
  ).nullish(),
  "size": z.string().describe(
    "The size code, to be interpreted by resource as appropriate.",
  ).nullish(),
  "family": z.string().describe("The family of hardware.").nullish(),
});

const StorageProfileInput = z.object({
  "backupRetentionDays": z.number().int().describe(
    "Backup retention days for the server.",
  ).nullish(),
  "geoRedundantBackup": z.string().describe(
    "Enable Geo-redundant or not for server backup. Known values: Enabled, Disabled.",
  ).nullish(),
  "storageMB": z.number().int().describe("Max storage allowed for a server.")
    .nullish(),
  "storageAutogrow": z.string().describe(
    "Enable Storage Auto Grow. Known values: Enabled, Disabled.",
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "backupRetentionDays": z.number().int().nullish(),
  "geoRedundantBackup": z.string().nullish(),
  "storageMB": z.number().int().nullish(),
  "storageAutogrow": z.string().nullish(),
});

const ServerPropertiesForDefaultCreateCreate: z.ZodType = z.looseObject({
  "version": z.string().nullish(),
  "sslEnforcement": z.string().nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "createMode": z.literal("Default"),
  "administratorLogin": z.string().nullish(),
  "administratorLoginPassword": z.string().nullish(),
});

const ServerPropertiesForRestoreCreate: z.ZodType = z.looseObject({
  "version": z.string().nullish(),
  "sslEnforcement": z.string().nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "createMode": z.literal("PointInTimeRestore"),
  "sourceServerId": z.string().nullish(),
  "restorePointInTime": z.string().nullish(),
});

const ServerPropertiesForGeoRestoreCreate: z.ZodType = z.looseObject({
  "version": z.string().nullish(),
  "sslEnforcement": z.string().nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "createMode": z.literal("GeoRestore"),
  "sourceServerId": z.string().nullish(),
});

const ServerPropertiesForReplicaCreate: z.ZodType = z.looseObject({
  "version": z.string().nullish(),
  "sslEnforcement": z.string().nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "createMode": z.literal("Replica"),
  "sourceServerId": z.string().nullish(),
});

const ServerPropertiesForCreateCreate: z.ZodType = z.union([
  ServerPropertiesForDefaultCreateCreate,
  ServerPropertiesForRestoreCreate,
  ServerPropertiesForGeoRestoreCreate,
  ServerPropertiesForReplicaCreate,
  z.object({
    "version": z.string().nullish(),
    "sslEnforcement": z.string().nullish(),
    "storageProfile": StorageProfileCreate.nullish(),
    "createMode": z.string().nullish(),
  }),
]);

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
});

const StorageProfileUpdate: z.ZodType = z.object({
  "backupRetentionDays": z.number().int().nullish(),
  "geoRedundantBackup": z.string().nullish(),
  "storageMB": z.number().int().nullish(),
  "storageAutogrow": z.string().nullish(),
});

const ConfigurationPropertiesInput = z.object({
  "value": z.string().describe("Value of the configuration.").nullish(),
  "source": z.string().describe("Source of the configuration.").nullish(),
});

const ConfigurationInput = z.object({
  "properties": ConfigurationPropertiesInput.describe(
    "The properties of a configuration.",
  ).nullish(),
});

const ResourceIdentity = z.looseObject({
  "principalId": z.string().describe("The Azure Active Directory principal id.")
    .nullish(),
  "type": z.string().describe(
    "The identity type. Set this to 'SystemAssigned' in order to automatically create and assign an Azure Active Directory principal for the resource.",
  ).nullish(),
  "tenantId": z.string().describe("The Azure Active Directory tenant id.")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the sku, typically, tier + family + cores, e.g. B_Gen4_1, GP_Gen5_8.",
  ).nullish(),
  "tier": z.string().describe("The tier of the particular SKU, e.g. Basic.")
    .nullish(),
  "capacity": z.number().int().describe(
    "The scale up/out capacity, representing server's compute units.",
  ).nullish(),
  "size": z.string().describe(
    "The size code, to be interpreted by resource as appropriate.",
  ).nullish(),
  "family": z.string().describe("The family of hardware.").nullish(),
});

const StorageProfile = z.looseObject({
  "backupRetentionDays": z.number().int().describe(
    "Backup retention days for the server.",
  ).nullish(),
  "geoRedundantBackup": z.string().describe(
    "Enable Geo-redundant or not for server backup.",
  ).nullish(),
  "storageMB": z.number().int().describe("Max storage allowed for a server.")
    .nullish(),
  "storageAutogrow": z.string().describe("Enable Storage Auto Grow.").nullish(),
});

const PrivateEndpointProperty = z.looseObject({
  "id": z.string().describe("Resource id of the private endpoint.").nullish(),
});

const ServerPrivateLinkServiceConnectionStateProperty = z.looseObject({
  "status": z.string().describe("The private link service connection status.")
    .nullish(),
  "description": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "The actions required for private link service connection.",
  ).nullish(),
});

const ServerPrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpointProperty.describe(
    "Private endpoint which the connection belongs to.",
  ).nullish(),
  "privateLinkServiceConnectionState":
    ServerPrivateLinkServiceConnectionStateProperty.describe(
      "Connection state of the private endpoint connection.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "State of the private endpoint connection.",
  ).nullish(),
});

const ServerPrivateEndpointConnection = z.looseObject({
  "id": z.string().describe("Resource Id of the private endpoint connection.")
    .nullish(),
  "properties": ServerPrivateEndpointConnectionProperties.describe(
    "Private endpoint connection properties",
  ).nullish(),
});

const ServerProperties = z.looseObject({
  "administratorLogin": z.string().describe(
    "The administrator's login name of a server. Can only be specified when the server is being created (and is required for creation).",
  ).nullish(),
  "version": z.string().describe("Server version.").nullish(),
  "sslEnforcement": z.string().describe(
    "Enable ssl enforcement or not when connect to server.",
  ).nullish(),
  "minimalTlsVersion": z.string().describe(
    "Enforce a minimal Tls version for the server.",
  ).nullish(),
  "byokEnforcement": z.string().describe(
    "Status showing whether the server data encryption is enabled with customer-managed keys.",
  ).nullish(),
  "infrastructureEncryption": z.string().describe(
    "Status showing whether the server enabled infrastructure encryption.",
  ).nullish(),
  "userVisibleState": z.string().describe(
    "A state of a server that is visible to user.",
  ).nullish(),
  "fullyQualifiedDomainName": z.string().describe(
    "The fully qualified domain name of a server.",
  ).nullish(),
  "earliestRestoreDate": z.string().describe(
    "Earliest restore point creation time (ISO8601 format)",
  ).nullish(),
  "storageProfile": StorageProfile.describe("Storage profile of a server.")
    .nullish(),
  "replicationRole": z.string().describe("The replication role of the server.")
    .nullish(),
  "masterServerId": z.string().describe(
    "The master server id of a replica server.",
  ).nullish(),
  "replicaCapacity": z.number().int().describe(
    "The maximum number of replicas that a master server can have.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public endpoint access is allowed for this server.  Value is optional but if passed in, must be 'Enabled' or 'Disabled'",
  ).nullish(),
  "privateEndpointConnections": z.array(ServerPrivateEndpointConnection)
    .describe("List of private endpoint connections on a server").nullish(),
});

const Server = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "identity": ResourceIdentity.describe(
    "The Azure Active Directory identity of the server.",
  ).nullish(),
  "sku": Sku.describe("The SKU (pricing tier) of the server.").nullish(),
  "properties": ServerProperties.describe("Properties of the server.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "sku": SkuCreate.nullish(),
  "properties": ServerPropertiesForCreateCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
  "properties": z.object({
    "storageProfile": StorageProfileUpdate.nullish(),
    "administratorLoginPassword": z.string().nullish(),
    "version": z.string().nullish(),
    "sslEnforcement": z.string().nullish(),
    "minimalTlsVersion": z.string().nullish(),
    "replicationRole": z.string().nullish(),
  }).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["properties", "location"];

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
  "name": z.string().describe("Name of the server (path parameter serverName).")
    .optional(),
  "sku": SkuInput.describe("The SKU (pricing tier) of the server.").nullish(),
  "properties": z.looseObject({
    "version": z.string().describe("Server version. Known values: 5.6, 5.7.")
      .nullish(),
    "sslEnforcement": z.enum(["Enabled", "Disabled"]).describe(
      "Enable ssl enforcement or not when connect to server.",
    ).nullish(),
    "storageProfile": StorageProfileInput.describe(
      "Storage profile of a server.",
    ).nullish(),
    "createMode": z.string().describe(
      "The mode to create a new server. Known values: Default, PointInTimeRestore, GeoRestore, Replica.",
    ).nullish(),
    "administratorLogin": z.string().describe(
      "The administrator's login name of a server. Can only be specified when the server is being created (and is required for creation).",
    ).nullish(),
    "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
      "The password of the administrator login.",
    ).nullish(),
    "sourceServerId": z.string().describe(
      "The source server id to restore from.",
    ).nullish(),
    "restorePointInTime": z.string().describe(
      "Restore point creation time (ISO8601 format), specifying the time to restore from.",
    ).nullish(),
    "minimalTlsVersion": z.string().describe(
      "Enforce a minimal Tls version for the server. Known values: TLS1_0, TLS1_1, TLS1_2, TLSEnforcementDisabled.",
    ).nullish(),
    "replicationRole": z.string().describe(
      "The replication role of the server.",
    ).nullish(),
  }).describe("Properties of the server.").nullish(),
  "location": z.string().describe("The location the resource resides in.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Application-specific metadata in the form of key-value pairs.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DBforMySQL/servers. Registered at `@swamp/azure/dbformysql/server`. */
export const model = {
  type: "@swamp/azure/dbformysql/server",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, sku, properties, location, tags",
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
      description: "Microsoft.DBforMySQL/servers as last read from Azure",
      schema: Server,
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
      description: "A server found by list, named from its ARM ID",
      schema: Server,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the server, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing server. The request body can contain one to many of the properties present in the normal server definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List server resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
    "listByServer": {
      description: "List all the log files in a given server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByServer"],
          "listByServer",
          args,
          false,
        ),
    },
    "serverBasedPerformanceTierList": {
      description: "List all the performance tiers for a MySQL server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["serverBasedPerformanceTierList"],
          "serverBasedPerformanceTierList",
          args,
          false,
        ),
    },
    "recoverableServersGet": {
      description: "Gets a recoverable MySQL Server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoverableServersGet"],
          "recoverableServersGet",
          args,
          false,
        ),
    },
    "replicasListByServer": {
      description: "List all the replicas for a given server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicasListByServer"],
          "replicasListByServer",
          args,
          false,
        ),
    },
    "resetQueryPerformanceInsightData": {
      description: "Reset data for Query Performance Insight.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetQueryPerformanceInsightData"],
          "resetQueryPerformanceInsightData",
          args,
          true,
        ),
    },
    "restart": {
      description: "Restarts a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "start": {
      description: "Starts a stopped server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops a running server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "listUpdateConfigurations": {
      description: "Update a list of configurations in a given server.",
      arguments: z.object({
        "value": z.array(ConfigurationInput).describe(
          "The list of server configurations.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listUpdateConfigurations"],
          "listUpdateConfigurations",
          args,
          false,
        ),
    },
    "upgrade": {
      description: "Upgrade server version.",
      arguments: z.object({
        "propertiesArg": z.object({
          "targetServerVersion": z.string().describe(
            "Represents an server storage profile.",
          ).nullish(),
        }).describe("The properties that can be updated for a server.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upgrade"], "upgrade", args, true),
    },
  },
};
