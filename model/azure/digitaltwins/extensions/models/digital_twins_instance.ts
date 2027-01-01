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

// Auto-generated extension model for @swamp/azure/digitaltwins/digital-twins-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DigitalTwins/digitalTwinsInstances.
 *
 * Get DigitalTwinsInstances resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}",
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
      "2020-12-01",
      "2020-10-31",
      "2020-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}",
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
      "2020-12-01",
      "2020-10-31",
      "2020-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}",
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
      "2020-12-01",
      "2020-10-31",
      "2020-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}",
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
      "2020-12-01",
      "2020-10-31",
      "2020-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances",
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
      "2020-12-01",
      "2020-10-31",
      "2020-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DigitalTwins/digitalTwinsInstances",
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
      "2020-12-01",
      "2020-10-31",
      "2020-03-01-preview",
    ],
  },
  "privateEndpointConnectionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/privateEndpointConnections",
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
      "2020-12-01",
    ],
  },
  "privateLinkResourcesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/privateLinkResources",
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
      "2020-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DigitalTwins",
    "resourceType": "digitalTwinsInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
      "2020-12-01",
      "2020-10-31",
      "2020-03-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2020-10-31",
        null,
      ],
      [
        "tags",
        "2020-10-31",
        null,
      ],
      [
        "identity",
        "2020-12-01",
        null,
      ],
      [
        "identity.type",
        "2020-12-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-10-31",
        null,
      ],
      [
        "properties",
        "2020-10-31",
        null,
      ],
      [
        "properties.privateEndpointConnections",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.groupIds",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.status",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.description",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.actionsRequired",
        "2020-12-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2020-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UserAssignedIdentityInput = z.object({});

const DigitalTwinsIdentityInput = z.object({
  "type": z.string().describe(
    "The type of Managed Identity used by the DigitalTwinsInstance. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\r\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.\r\n.",
  ).nullish(),
});

const PrivateEndpointInput = z.object({});

const ConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe("The private endpoint.")
    .nullish(),
  "groupIds": z.array(z.string()).describe(
    "The list of group ids for the private endpoint connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": z.object({
    "status": z.string().describe(
      "The status of a private endpoint connection. Known values: Pending, Approved, Rejected, Disconnected.",
    ),
    "description": z.string().describe(
      "The description for the current state of a private endpoint connection.",
    ),
    "actionsRequired": z.string().describe(
      "Actions required for a private endpoint connection.",
    ).nullish(),
  }).describe("The connection state.").nullish(),
});

const PrivateEndpointConnectionInput = z.object({
  "properties": ConnectionPropertiesInput.describe(
    "The connection properties.",
  ),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const DigitalTwinsIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const PrivateEndpointCreate: z.ZodType = z.object({});

const ConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "groupIds": z.array(z.string()).nullish(),
  "privateLinkServiceConnectionState": z.object({
    "status": z.string().nullish(),
    "description": z.string().nullish(),
    "actionsRequired": z.string().nullish(),
  }).nullish(),
});

const PrivateEndpointConnectionCreate: z.ZodType = z.object({
  "properties": ConnectionPropertiesCreate.nullish(),
});

const DigitalTwinsPropertiesCreate: z.ZodType = z.object({
  "privateEndpointConnections": z.array(PrivateEndpointConnectionCreate)
    .nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const DigitalTwinsIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const DigitalTwinsPatchPropertiesUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "clientId": z.string().describe(
    "The client id of the User Assigned Identity Resource.",
  ).nullish(),
  "principalId": z.string().describe(
    "The object id of the User Assigned Identity Resource.",
  ).nullish(),
});

const DigitalTwinsIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of Managed Identity used by the DigitalTwinsInstance.",
  ).nullish(),
  "principalId": z.string().describe(
    "The object id of the Managed Identity Resource. This will be sent to the RP from ARM via the x-ms-identity-principal-id header in the PUT request if the resource has a systemAssigned(implicit) identity",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the Managed Identity Resource. This will be sent to the RP from ARM via the x-ms-client-tenant-id header in the PUT request if the resource has a systemAssigned(implicit) identity",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\r\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.\r\n.",
  ).nullish(),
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
});

const ConnectionProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint.")
    .nullish(),
  "groupIds": z.array(z.string()).describe(
    "The list of group ids for the private endpoint connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": z.looseObject({
    "status": z.string().describe(
      "The status of a private endpoint connection.",
    ).nullish(),
    "description": z.string().describe(
      "The description for the current state of a private endpoint connection.",
    ).nullish(),
    "actionsRequired": z.string().describe(
      "Actions required for a private endpoint connection.",
    ).nullish(),
  }).describe("The connection state.").nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": ConnectionProperties.describe("The connection properties.")
    .nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the private endpoint connection.",
  ).nullish(),
});

const DigitalTwinsProperties = z.looseObject({
  "createdTime": z.string().describe(
    "Time when DigitalTwinsInstance was created.",
  ).nullish(),
  "lastUpdatedTime": z.string().describe(
    "Time when DigitalTwinsInstance was updated.",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "hostName": z.string().describe(
    "Api endpoint to work with DigitalTwinsInstance.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The private endpoint connections.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Public network access for the DigitalTwinsInstance.",
  ).nullish(),
});

const DigitalTwinsDescription = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "identity": DigitalTwinsIdentity.describe(
    "The managed identity for the DigitalTwinsInstance.",
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the DigitalTwinsInstance.",
  ).nullish(),
  "properties": DigitalTwinsProperties.describe(
    "DigitalTwins instance properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": DigitalTwinsIdentityCreate.nullish(),
  "properties": DigitalTwinsPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": DigitalTwinsIdentityUpdate.nullish(),
  "properties": DigitalTwinsPatchPropertiesUpdate.nullish(),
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
    "Name of the digital-twins-instance (path parameter resourceName).",
  ).optional(),
  "location": z.string().describe(
    "The resource location. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "identity": DigitalTwinsIdentityInput.describe(
    "The managed identity for the DigitalTwinsInstance.",
  ).nullish(),
  "properties": z.object({
    "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
      .describe("The private endpoint connections.").nullish(),
    "publicNetworkAccess": z.string().describe(
      "Public network access for the DigitalTwinsInstance. Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("DigitalTwins instance properties.").nullish(),
});

/** Swamp extension model for Microsoft.DigitalTwins/digitalTwinsInstances. Registered at `@swamp/azure/digitaltwins/digital-twins-instance`. */
export const model = {
  type: "@swamp/azure/digitaltwins/digital-twins-instance",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, location, tags, identity, properties",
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
        "Methods added: privateEndpointConnectionsList, privateLinkResourcesList",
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
        "Microsoft.DigitalTwins/digitalTwinsInstances as last read from Azure",
      schema: DigitalTwinsDescription,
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
        "A digital-twins-instance found by list, named from its ARM ID",
      schema: DigitalTwinsDescription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the digital-twins-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Get DigitalTwinsInstances resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the digital-twins-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update metadata of DigitalTwinsInstance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a DigitalTwinsInstance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List digital-twins-instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "privateEndpointConnectionsList": {
      description: "List private endpoint connection properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["privateEndpointConnectionsList"],
          "privateEndpointConnectionsList",
          args,
          false,
        ),
    },
    "privateLinkResourcesList": {
      description: "List private link resources for given Digital Twin.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["privateLinkResourcesList"],
          "privateLinkResourcesList",
          args,
          false,
        ),
    },
  },
};
