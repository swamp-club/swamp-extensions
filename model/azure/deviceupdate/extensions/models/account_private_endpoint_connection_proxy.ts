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

// Auto-generated extension model for @swamp/azure/deviceupdate/account-private-endpoint-connection-proxy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DeviceUpdate/accounts/privateEndpointConnectionProxies.
 *
 * (INTERNAL - DO NOT USE) Get the specified private endpoint connection proxy associated with the device update account.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/privateEndpointConnectionProxies/{privateEndpointConnectionProxyId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/privateEndpointConnectionProxies/{privateEndpointConnectionProxyId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/privateEndpointConnectionProxies/{privateEndpointConnectionProxyId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "list:listByAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/privateEndpointConnectionProxies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "updatePrivateEndpointProperties": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/privateEndpointConnectionProxies/{privateEndpointConnectionProxyId}/updatePrivateEndpointProperties",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "immutableSubscriptionId",
        "wire": "immutableSubscriptionId",
      },
      {
        "arg": "immutableResourceId",
        "wire": "immutableResourceId",
      },
      {
        "arg": "vnetTrafficTag",
        "wire": "vnetTrafficTag",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/privateEndpointConnectionProxies/{privateEndpointConnectionProxyId}/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "remotePrivateEndpointArg",
        "wire": "remotePrivateEndpoint",
      },
      {
        "arg": "statusArg",
        "wire": "status",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DeviceUpdate",
    "resourceType": "accounts/privateEndpointConnectionProxies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/accounts/{accountName}/privateEndpointConnectionProxies/{privateEndpointConnectionProxyId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "privateEndpointConnectionProxyId": "name",
    },
    "knownApiVersions": [
      "2023-07-01",
      "2022-12-01-preview",
      "2022-10-01",
      "2022-04-01-preview",
      "2020-03-01-preview",
    ],
    "fieldVersions": [
      [
        "remotePrivateEndpoint",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.id",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.location",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.immutableSubscriptionId",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.immutableResourceId",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.vnetTrafficTag",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.manualPrivateLinkServiceConnections",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.manualPrivateLinkServiceConnections[].name",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.manualPrivateLinkServiceConnections[].groupIds",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.manualPrivateLinkServiceConnections[].requestMessage",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceConnections",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceConnections[].name",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceConnections[].groupIds",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceConnections[].requestMessage",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceProxies",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceProxies[].id",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceProxies[].remotePrivateLinkServiceConnectionState",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceProxies[].remotePrivateLinkServiceConnectionState.status",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceProxies[].remotePrivateLinkServiceConnectionState.description",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceProxies[].remotePrivateLinkServiceConnectionState.actionsRequired",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceProxies[].remotePrivateEndpointConnection",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceProxies[].groupConnectivityInformation",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceProxies[].groupConnectivityInformation[].customerVisibleFqdns",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceProxies[].groupConnectivityInformation[].redirectMapId",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.privateLinkServiceProxies[].groupConnectivityInformation[].privateLinkServiceArmRegion",
        "2022-10-01",
        null,
      ],
      [
        "remotePrivateEndpoint.connectionDetails",
        "2022-10-01",
        null,
      ],
      [
        "status",
        "2022-10-01",
        null,
      ],
      [
        "properties",
        "2022-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PrivateLinkServiceConnectionInput = z.object({
  "name": z.string().describe("Private link service connection name.")
    .nullish(),
  "groupIds": z.array(z.string()).describe("List of group IDs.").nullish(),
  "requestMessage": z.string().describe("Request message.").nullish(),
});

const PrivateLinkServiceConnectionStateInput = z.object({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service. Known values: Pending, Approved, Rejected.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const GroupConnectivityInformationInput = z.object({
  "customerVisibleFqdns": z.array(z.string()).describe(
    "List of customer visible FQDNs.",
  ).nullish(),
  "redirectMapId": z.string().describe("Redirect map ID.").nullish(),
  "privateLinkServiceArmRegion": z.string().describe(
    "PrivateLinkService ARM region.",
  ).nullish(),
});

const PrivateLinkServiceProxyInput = z.object({
  "id": z.string().describe("NRP resource ID.").nullish(),
  "remotePrivateLinkServiceConnectionState":
    PrivateLinkServiceConnectionStateInput.describe(
      "Remote private link service connection state",
    ).nullish(),
  "remotePrivateEndpointConnection": z.object({}).describe(
    "Remote private endpoint connection details.",
  ).nullish(),
  "groupConnectivityInformation": z.array(GroupConnectivityInformationInput)
    .describe("Group connectivity information.").nullish(),
});

const ConnectionDetailsInput = z.object({});

const RemotePrivateEndpointInput = z.object({
  "id": z.string().describe("Remote endpoint resource ID.").nullish(),
  "location": z.string().describe(
    "ARM location of the remote private endpoint.",
  ).nullish(),
  "immutableSubscriptionId": z.string().describe(
    "Original subscription ID needed by Microsoft.Network.",
  ).nullish(),
  "immutableResourceId": z.string().describe(
    "Original resource ID needed by Microsoft.Network.",
  ).nullish(),
  "vnetTrafficTag": z.string().describe("Virtual network traffic tag.")
    .nullish(),
  "manualPrivateLinkServiceConnections": z.array(
    PrivateLinkServiceConnectionInput,
  ).describe(
    "List of private link service connections that need manual approval.",
  ).nullish(),
  "privateLinkServiceConnections": z.array(PrivateLinkServiceConnectionInput)
    .describe(
      "List of automatically approved private link service connections.",
    ).nullish(),
  "privateLinkServiceProxies": z.array(PrivateLinkServiceProxyInput).describe(
    "List of private link service proxies.",
  ).nullish(),
  "connectionDetails": z.array(ConnectionDetailsInput).describe(
    "List of connection details.",
  ).nullish(),
});

const PrivateLinkServiceConnectionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "groupIds": z.array(z.string()).nullish(),
  "requestMessage": z.string().nullish(),
});

const PrivateLinkServiceConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const GroupConnectivityInformationCreate: z.ZodType = z.object({
  "customerVisibleFqdns": z.array(z.string()).nullish(),
  "redirectMapId": z.string().nullish(),
  "privateLinkServiceArmRegion": z.string().nullish(),
});

const PrivateLinkServiceProxyCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "remotePrivateLinkServiceConnectionState":
    PrivateLinkServiceConnectionStateCreate.nullish(),
  "remotePrivateEndpointConnection": z.object({}).nullish(),
  "groupConnectivityInformation": z.array(GroupConnectivityInformationCreate)
    .nullish(),
});

const ConnectionDetailsCreate: z.ZodType = z.object({});

const RemotePrivateEndpointCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "immutableSubscriptionId": z.string().nullish(),
  "immutableResourceId": z.string().nullish(),
  "vnetTrafficTag": z.string().nullish(),
  "manualPrivateLinkServiceConnections": z.array(
    PrivateLinkServiceConnectionCreate,
  ).nullish(),
  "privateLinkServiceConnections": z.array(PrivateLinkServiceConnectionCreate)
    .nullish(),
  "privateLinkServiceProxies": z.array(PrivateLinkServiceProxyCreate).nullish(),
  "connectionDetails": z.array(ConnectionDetailsCreate).nullish(),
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

const PrivateLinkServiceConnection = z.looseObject({
  "name": z.string().describe("Private link service connection name.")
    .nullish(),
  "groupIds": z.array(z.string()).describe("List of group IDs.").nullish(),
  "requestMessage": z.string().describe("Request message.").nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const GroupConnectivityInformation = z.looseObject({
  "groupId": z.string().describe("Group ID.").nullish(),
  "memberName": z.string().describe("Member name.").nullish(),
  "customerVisibleFqdns": z.array(z.string()).describe(
    "List of customer visible FQDNs.",
  ).nullish(),
  "internalFqdn": z.string().describe("Internal FQDN.").nullish(),
  "redirectMapId": z.string().describe("Redirect map ID.").nullish(),
  "privateLinkServiceArmRegion": z.string().describe(
    "PrivateLinkService ARM region.",
  ).nullish(),
});

const PrivateLinkServiceProxy = z.looseObject({
  "id": z.string().describe("NRP resource ID.").nullish(),
  "remotePrivateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("Remote private link service connection state").nullish(),
  "remotePrivateEndpointConnection": z.looseObject({
    "id": z.string().describe("Remote private endpoint connection ID.")
      .nullish(),
  }).describe("Remote private endpoint connection details.").nullish(),
  "groupConnectivityInformation": z.array(GroupConnectivityInformation)
    .describe("Group connectivity information.").nullish(),
});

const ConnectionDetails = z.looseObject({
  "id": z.string().describe("Connection details ID.").nullish(),
  "privateIpAddress": z.string().describe("Private IP address.").nullish(),
  "linkIdentifier": z.string().describe("Link ID.").nullish(),
  "groupId": z.string().describe("Group ID.").nullish(),
  "memberName": z.string().describe("Member name.").nullish(),
});

const RemotePrivateEndpoint = z.looseObject({
  "id": z.string().describe("Remote endpoint resource ID.").nullish(),
  "location": z.string().describe(
    "ARM location of the remote private endpoint.",
  ).nullish(),
  "immutableSubscriptionId": z.string().describe(
    "Original subscription ID needed by Microsoft.Network.",
  ).nullish(),
  "immutableResourceId": z.string().describe(
    "Original resource ID needed by Microsoft.Network.",
  ).nullish(),
  "vnetTrafficTag": z.string().describe("Virtual network traffic tag.")
    .nullish(),
  "manualPrivateLinkServiceConnections": z.array(PrivateLinkServiceConnection)
    .describe(
      "List of private link service connections that need manual approval.",
    ).nullish(),
  "privateLinkServiceConnections": z.array(PrivateLinkServiceConnection)
    .describe(
      "List of automatically approved private link service connections.",
    ).nullish(),
  "privateLinkServiceProxies": z.array(PrivateLinkServiceProxy).describe(
    "List of private link service proxies.",
  ).nullish(),
  "connectionDetails": z.array(ConnectionDetails).describe(
    "List of connection details.",
  ).nullish(),
});

const PrivateEndpointConnectionProxy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "eTag": z.string().describe("ETag from NRP.").nullish(),
  "remotePrivateEndpoint": RemotePrivateEndpoint.describe(
    "Remote private endpoint details.",
  ).nullish(),
  "status": z.string().describe("Operation status.").nullish(),
  "properties": z.looseObject({
    "provisioningState": z.string().describe(
      "The provisioning state of the private endpoint connection proxy resource.",
    ).nullish(),
  }).describe("Private endpoint connection proxy object property bag.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "remotePrivateEndpoint": RemotePrivateEndpointCreate.nullish(),
  "status": z.string().nullish(),
  "properties": z.object({}).nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the account-private-endpoint-connection-proxy (path parameter privateEndpointConnectionProxyId).",
  ).optional(),
  "remotePrivateEndpoint": RemotePrivateEndpointInput.describe(
    "Remote private endpoint details.",
  ).nullish(),
  "status": z.string().describe("Operation status.").nullish(),
  "properties": z.object({}).describe(
    "Private endpoint connection proxy object property bag.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DeviceUpdate/accounts/privateEndpointConnectionProxies. Registered at `@swamp/azure/deviceupdate/account-private-endpoint-connection-proxy`. */
export const model = {
  type: "@swamp/azure/deviceupdate/account-private-endpoint-connection-proxy",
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
        "Microsoft.DeviceUpdate/accounts/privateEndpointConnectionProxies as last read from Azure",
      schema: PrivateEndpointConnectionProxy,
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
        "A account-private-endpoint-connection-proxy found by list, named from its ARM ID",
      schema: PrivateEndpointConnectionProxy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-private-endpoint-connection-proxy, or converge it to the definition (PUT is idempotent).",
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
        "(INTERNAL - DO NOT USE) Get the specified private endpoint connection proxy associated with the device update account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-private-endpoint-connection-proxy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "(INTERNAL - DO NOT USE) Deletes the specified private endpoint connection proxy associated with the device update account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-private-endpoint-connection-proxy resources; each is stored as an item named from its ARM ID. Operations: listByAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAccount"]).default("listByAccount")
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
    "updatePrivateEndpointProperties": {
      description:
        "(INTERNAL - DO NOT USE) Updates a private endpoint inside the private endpoint connection proxy object.",
      arguments: z.object({
        "id": z.string().describe("Remote endpoint resource ID.").nullish(),
        "location": z.string().describe(
          "ARM location of the remote private endpoint.",
        ).nullish(),
        "immutableSubscriptionId": z.string().describe(
          "Original subscription ID needed by Microsoft.Network.",
        ).nullish(),
        "immutableResourceId": z.string().describe(
          "Original resource ID needed by Microsoft.Network.",
        ).nullish(),
        "vnetTrafficTag": z.string().describe("Virtual network traffic tag.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updatePrivateEndpointProperties"],
          "updatePrivateEndpointProperties",
          args,
          true,
        ),
    },
    "validate": {
      description:
        "(INTERNAL - DO NOT USE) Validates a private endpoint connection proxy object.",
      arguments: z.object({
        "remotePrivateEndpointArg": RemotePrivateEndpointInput.describe(
          "Remote private endpoint details.",
        ).nullish(),
        "statusArg": z.string().describe("Operation status.").nullish(),
        "propertiesArg": z.object({}).describe(
          "Private endpoint connection proxy object property bag.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
  },
};
