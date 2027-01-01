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

// Auto-generated extension model for @swamp/azure/storagesync/storage-sync-service-registered-server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageSync/storageSyncServices/registeredServers.
 *
 * Registered Server resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/registeredServers/{serverId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
      "2018-04-02",
      "2017-06-05-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/registeredServers/{serverId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
      "2018-04-02",
      "2017-06-05-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/registeredServers/{serverId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01",
      "2022-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/registeredServers/{serverId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
      "2018-04-02",
      "2017-06-05-preview",
    ],
  },
  "list:listByStorageSyncService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/registeredServers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
      "2018-04-02",
      "2017-06-05-preview",
    ],
  },
  "triggerRollover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/registeredServers/{serverId}/triggerRollover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "serverCertificate",
        "wire": "serverCertificate",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageSync",
    "resourceType": "storageSyncServices/registeredServers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/storageSyncServices/{storageSyncServiceName}/registeredServers/{serverId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storageSyncServiceName": "storageSyncServiceName",
      "serverId": "name",
    },
    "knownApiVersions": [
      "2025-12-01",
      "2022-09-01",
      "2022-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-10-01",
      "2019-06-01",
      "2019-03-01",
      "2019-02-01",
      "2018-10-01",
      "2018-07-01",
      "2018-04-02",
      "2017-06-05-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2018-04-02",
        null,
      ],
      [
        "properties.serverCertificate",
        "2018-04-02",
        null,
      ],
      [
        "properties.agentVersion",
        "2018-04-02",
        null,
      ],
      [
        "properties.serverOSVersion",
        "2018-04-02",
        null,
      ],
      [
        "properties.lastHeartBeat",
        "2018-04-02",
        null,
      ],
      [
        "properties.serverRole",
        "2018-04-02",
        null,
      ],
      [
        "properties.clusterId",
        "2018-04-02",
        null,
      ],
      [
        "properties.clusterName",
        "2018-04-02",
        null,
      ],
      [
        "properties.serverId",
        "2018-04-02",
        null,
      ],
      [
        "properties.friendlyName",
        "2018-04-02",
        null,
      ],
      [
        "properties.applicationId",
        "2022-09-01",
        null,
      ],
      [
        "properties.identity",
        "2022-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RegisteredServerCreateParametersPropertiesCreate: z.ZodType = z.object({
  "serverCertificate": z.string().nullish(),
  "agentVersion": z.string().nullish(),
  "serverOSVersion": z.string().nullish(),
  "lastHeartBeat": z.string().nullish(),
  "serverRole": z.string().nullish(),
  "clusterId": z.string().nullish(),
  "clusterName": z.string().nullish(),
  "serverId": z.string().nullish(),
  "friendlyName": z.string().nullish(),
  "applicationId": z.string().nullish(),
  "identity": z.boolean().nullish(),
});

const RegisteredServerUpdatePropertiesUpdate: z.ZodType = z.object({
  "identity": z.boolean().nullish(),
  "applicationId": z.string().nullish(),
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

const RegisteredServerProperties = z.looseObject({
  "serverCertificate": z.string().describe("Registered Server Certificate")
    .nullish(),
  "agentVersion": z.string().describe("Registered Server Agent Version")
    .nullish(),
  "agentVersionStatus": z.string().describe(
    "Registered Server Agent Version Status",
  ).nullish(),
  "agentVersionExpirationDate": z.string().describe(
    "Registered Server Agent Version Expiration Date",
  ).nullish(),
  "serverOSVersion": z.string().describe("Registered Server OS Version")
    .nullish(),
  "serverManagementErrorCode": z.number().int().describe(
    "Registered Server Management Error Code",
  ).nullish(),
  "lastHeartBeat": z.string().describe("Registered Server last heart beat")
    .nullish(),
  "provisioningState": z.string().describe(
    "Registered Server Provisioning State",
  ).nullish(),
  "serverRole": z.string().describe("Registered Server serverRole").nullish(),
  "clusterId": z.string().describe("Registered Server clusterId").nullish(),
  "clusterName": z.string().describe("Registered Server clusterName").nullish(),
  "serverId": z.string().describe("Registered Server serverId").nullish(),
  "storageSyncServiceUid": z.string().describe(
    "Registered Server storageSyncServiceUid",
  ).nullish(),
  "lastWorkflowId": z.string().describe("Registered Server lastWorkflowId")
    .nullish(),
  "lastOperationName": z.string().describe("Resource Last Operation Name")
    .nullish(),
  "discoveryEndpointUri": z.string().describe("Resource discoveryEndpointUri")
    .nullish(),
  "resourceLocation": z.string().describe("Resource Location").nullish(),
  "serviceLocation": z.string().describe("Service Location").nullish(),
  "friendlyName": z.string().describe("Friendly Name").nullish(),
  "managementEndpointUri": z.string().describe("Management Endpoint Uri")
    .nullish(),
  "monitoringEndpointUri": z.string().describe("Telemetry Endpoint Uri")
    .nullish(),
  "monitoringConfiguration": z.string().describe("Monitoring Configuration")
    .nullish(),
  "serverName": z.string().describe("Server name").nullish(),
  "applicationId": z.string().describe("Server Application Id").nullish(),
  "identity": z.boolean().describe(
    "Apply server with newly discovered ApplicationId if available.",
  ).nullish(),
  "latestApplicationId": z.string().describe(
    "Latest Server Application Id discovered from the server. It is not yet applied.",
  ).nullish(),
  "activeAuthType": z.string().describe("Server auth type.").nullish(),
});

const RegisteredServer = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("GUID identifying the on-premises server.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RegisteredServerProperties.describe(
    "RegisteredServer properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RegisteredServerCreateParametersPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": RegisteredServerUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "storageSyncServiceName": z.string().describe(
    "Path parameter storageSyncServiceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the storage-sync-service-registered-server (path parameter serverId).",
  ).optional(),
  "properties": z.object({
    "serverCertificate": z.string().describe("Registered Server Certificate")
      .nullish(),
    "agentVersion": z.string().describe("Registered Server Agent Version")
      .nullish(),
    "serverOSVersion": z.string().describe("Registered Server OS Version")
      .nullish(),
    "lastHeartBeat": z.string().describe("Registered Server last heart beat")
      .nullish(),
    "serverRole": z.string().describe("Registered Server serverRole").nullish(),
    "clusterId": z.string().describe("Registered Server clusterId").nullish(),
    "clusterName": z.string().describe("Registered Server clusterName")
      .nullish(),
    "serverId": z.string().describe("Registered Server serverId").nullish(),
    "friendlyName": z.string().describe("Friendly Name").nullish(),
    "applicationId": z.string().describe("Server ServicePrincipal Id")
      .nullish(),
    "identity": z.boolean().describe(
      "Apply server with newly discovered ApplicationId if available.",
    ).nullish(),
  }).describe("The parameters used to create the registered server.").nullish(),
});

/** Swamp extension model for Microsoft.StorageSync/storageSyncServices/registeredServers. Registered at `@swamp/azure/storagesync/storage-sync-service-registered-server`. */
export const model = {
  type: "@swamp/azure/storagesync/storage-sync-service-registered-server",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, storageSyncServiceName, name, properties",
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
        "Microsoft.StorageSync/storageSyncServices/registeredServers as last read from Azure",
      schema: RegisteredServer,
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
        "A storage-sync-service-registered-server found by list, named from its ARM ID",
      schema: RegisteredServer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-sync-service-registered-server, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a given registered server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-sync-service-registered-server is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update registered server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the given registered server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-sync-service-registered-server resources; each is stored as an item named from its ARM ID. Operations: listByStorageSyncService.",
      arguments: z.object({
        listOperation: z.enum(["listByStorageSyncService"]).default(
          "listByStorageSyncService",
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
    "triggerRollover": {
      description: "Triggers Server certificate rollover.",
      arguments: z.object({
        "serverCertificate": z.string().describe("Certificate Data").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggerRollover"],
          "triggerRollover",
          args,
          true,
        ),
    },
  },
};
