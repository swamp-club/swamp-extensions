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

// Auto-generated extension model for @swamp/azure/healthcareapis/workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HealthcareApis/workspaces.
 *
 * Workspace resource.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HealthcareApis/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HealthcareApis",
    "resourceType": "workspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2025-04-01-preview",
        null,
      ],
      [
        "tags",
        "2021-11-01",
        null,
      ],
      [
        "location",
        "2021-11-01",
        null,
      ],
      [
        "etag",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WorkspacePropertiesInput = z.object({
  "publicNetworkAccess": z.string().describe(
    "Control permission for data plane traffic coming from public networks while private endpoint is enabled. Known values: Enabled, Disabled.",
  ).nullish(),
});

const WorkspacePropertiesCreate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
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
  "id": z.string().describe("The resource identifier of the private endpoint")
    .nullish(),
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

const PrivateEndpointConnectionProperties = z.looseObject({
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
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
  "properties": PrivateEndpointConnectionProperties.describe(
    "The private endpoint connection properties",
  ).nullish(),
});

const WorkspaceProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The list of private endpoint connections that are set up for this resource.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Control permission for data plane traffic coming from public networks while private endpoint is enabled.",
  ).nullish(),
});

const Workspace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of workspace resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WorkspaceProperties.describe(
    "Workspaces resource specific properties.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The common properties of tracked resources in the service.",
  ).nullish(),
  "location": z.string().describe(
    "The common properties for any location based resource, tracked or proxy.",
  ).nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WorkspacePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "name": z.string().describe(
    "Name of the workspace (path parameter workspaceName).",
  ).optional(),
  "properties": WorkspacePropertiesInput.describe(
    "Workspaces resource specific properties.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The common properties of tracked resources in the service.",
  ).nullish(),
  "location": z.string().describe(
    "The common properties for any location based resource, tracked or proxy.",
  ).nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HealthcareApis/workspaces. Registered at `@swamp/azure/healthcareapis/workspace`. */
export const model = {
  type: "@swamp/azure/healthcareapis/workspace",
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
        "Microsoft.HealthcareApis/workspaces as last read from Azure",
      schema: Workspace,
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
      description: "A workspace found by list, named from its ARM ID",
      schema: Workspace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the properties of the specified workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch workspace details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a specified workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
