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

// Auto-generated extension model for @swamp/azure/loadtestservice/playwright-workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.LoadTestService/playwrightWorkspaces.
 *
 * Playwright workspace resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LoadTestService/playwrightWorkspaces/{playwrightWorkspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-10-preview",
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-08-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LoadTestService/playwrightWorkspaces/{playwrightWorkspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-10-preview",
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-08-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LoadTestService/playwrightWorkspaces/{playwrightWorkspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-10-preview",
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-08-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LoadTestService/playwrightWorkspaces/{playwrightWorkspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-10-preview",
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-08-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LoadTestService/playwrightWorkspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-10-preview",
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-08-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.LoadTestService/playwrightWorkspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-10-preview",
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-08-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.LoadTestService",
    "resourceType": "playwrightWorkspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LoadTestService/playwrightWorkspaces/{playwrightWorkspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "playwrightWorkspaceName": "name",
    },
    "knownApiVersions": [
      "2026-11-10-preview",
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-08-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.reporting",
        "2026-02-01-preview",
        null,
      ],
      [
        "properties.storageUri",
        "2026-01-01-preview",
        null,
      ],
      [
        "properties.subnetId",
        "2026-08-01-preview",
        null,
      ],
      [
        "properties.sessionArtifacts",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.storageIdentity",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.browserProxy",
        "2026-11-01-preview",
        null,
      ],
      [
        "properties.browserProfile",
        "2026-11-10-preview",
        null,
      ],
      [
        "properties.webBotAuth",
        "2026-11-10-preview",
        null,
      ],
      [
        "identity",
        "2026-02-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedIdentityInput = z.object({
  "type": z.string().describe(
    "The managed identity type: SystemAssigned or UserAssigned. Known values: SystemAssigned, UserAssigned.",
  ).nullish(),
  "resourceId": z.string().describe(
    "The Azure Resource Manager resource ID of the user-assigned managed identity. Required when type is UserAssigned. Omit when type is SystemAssigned.",
  ).nullish(),
});

const WebBotAuthSettingsInput = z.object({
  "status": z.string().describe(
    "Controls whether Web Bot Authentication is enabled for the workspace. Known values: Enabled, Disabled.",
  ).nullish(),
  "signingKey": z.string().describe(
    "The signing key used for Web Bot Authentication. If omitted, the service defaults to Microsoft. Known values: Microsoft, Workspace.",
  ).nullish(),
});

const PlaywrightWorkspacePropertiesInput = z.object({
  "regionalAffinity": z.string().describe(
    "Specifies where client workers connect to cloud-hosted browsers. When Enabled, workers connect to browsers in the nearest Azure region to reduce latency. When Disabled, workers connect to browsers in the workspace's Azure region. Known values: Enabled, Disabled.",
  ).nullish(),
  "localAuth": z.string().describe(
    "Specifies whether service access tokens can be used to authenticate workspace operations. Known values: Enabled, Disabled.",
  ).nullish(),
  "reporting": z.string().describe(
    "Specifies whether test reporting is enabled for the workspace. Known values: Enabled, Disabled.",
  ).nullish(),
  "storageUri": z.string().describe(
    "The URI of the Azure Storage account used to store workspace artifacts, test results, reports and browser profiles.",
  ).nullish(),
  "subnetId": z.string().describe(
    "The Azure Resource Manager resource ID of the subnet used for private network connectivity. Before creating the workspace, ensure the subnet meets the virtual network prerequisites at https://aka.ms/pww/docs/vnet. Format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Network/virtualNetworks/{virtualNetwork}/subnets/{subnet}. This value cannot be changed after workspace creation. Set at create; cannot change.",
  ).nullish(),
  "sessionArtifacts": z.string().describe(
    "Specifies whether session artifact recording is enabled for the workspace. Known values: Enabled, Disabled.",
  ).nullish(),
  "storageIdentity": ManagedIdentityInput.describe(
    "The managed identity used to manage session artifacts in the storage account.",
  ).nullish(),
  "browserProxy": z.string().describe(
    "Specifies whether the browser proxy is enabled for the workspace. Known values: Enabled, Disabled.",
  ).nullish(),
  "browserProfile": z.string().describe(
    "Specifies whether the browser profile is enabled for the workspace. Known values: Enabled, Disabled.",
  ).nullish(),
  "webBotAuth": WebBotAuthSettingsInput.describe(
    "The Web Bot Authentication settings for the workspace.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const ManagedIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const WebBotAuthSettingsCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "signingKey": z.string().nullish(),
});

const PlaywrightWorkspacePropertiesCreate: z.ZodType = z.object({
  "regionalAffinity": z.string().nullish(),
  "localAuth": z.string().nullish(),
  "reporting": z.string().nullish(),
  "storageUri": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "sessionArtifacts": z.string().nullish(),
  "storageIdentity": ManagedIdentityCreate.nullish(),
  "browserProxy": z.string().nullish(),
  "browserProfile": z.string().nullish(),
  "webBotAuth": WebBotAuthSettingsCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const ManagedIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const WebBotAuthSettingsUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "signingKey": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "regionalAffinity": z.string().nullish(),
  "localAuth": z.string().nullish(),
  "reporting": z.string().nullish(),
  "storageUri": z.string().nullish(),
  "sessionArtifacts": z.string().nullish(),
  "storageIdentity": ManagedIdentityUpdate.nullish(),
  "browserProxy": z.string().nullish(),
  "browserProfile": z.string().nullish(),
  "webBotAuth": WebBotAuthSettingsUpdate.nullish(),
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

const ManagedIdentity = z.looseObject({
  "type": z.string().describe(
    "The managed identity type: SystemAssigned or UserAssigned.",
  ).nullish(),
  "resourceId": z.string().describe(
    "The Azure Resource Manager resource ID of the user-assigned managed identity. Required when type is UserAssigned. Omit when type is SystemAssigned.",
  ).nullish(),
});

const WebBotAuthSettings = z.looseObject({
  "status": z.string().describe(
    "Controls whether Web Bot Authentication is enabled for the workspace.",
  ).nullish(),
  "signingKey": z.string().describe(
    "The signing key used for Web Bot Authentication. If omitted, the service defaults to Microsoft.",
  ).nullish(),
  "publicKeyDirectoryUri": z.string().describe(
    "The URI of the public key directory used for HTTP message signature verification. This property is returned only when signingKey is Workspace.",
  ).nullish(),
});

const PlaywrightWorkspaceProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Creating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last resource operation.").nullish(),
  "dataplaneUri": z.string().describe(
    "The API endpoint for workspace data plane operations.",
  ).nullish(),
  "regionalAffinity": z.string().describe(
    "Specifies where client workers connect to cloud-hosted browsers. When Enabled, workers connect to browsers in the nearest Azure region to reduce latency. When Disabled, workers connect to browsers in the workspace's Azure region.",
  ).nullish(),
  "localAuth": z.string().describe(
    "Specifies whether service access tokens can be used to authenticate workspace operations.",
  ).nullish(),
  "workspaceId": z.string().describe("The workspace ID in GUID format.")
    .nullish(),
  "reporting": z.string().describe(
    "Specifies whether test reporting is enabled for the workspace.",
  ).nullish(),
  "storageUri": z.string().describe(
    "The URI of the Azure Storage account used to store workspace artifacts, test results, reports and browser profiles.",
  ).nullish(),
  "subnetId": z.string().describe(
    "The Azure Resource Manager resource ID of the subnet used for private network connectivity. Before creating the workspace, ensure the subnet meets the virtual network prerequisites at https://aka.ms/pww/docs/vnet. Format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Network/virtualNetworks/{virtualNetwork}/subnets/{subnet}. This value cannot be changed after workspace creation.",
  ).nullish(),
  "sessionArtifacts": z.string().describe(
    "Specifies whether session artifact recording is enabled for the workspace.",
  ).nullish(),
  "storageIdentity": ManagedIdentity.describe(
    "The managed identity used to manage session artifacts in the storage account.",
  ).nullish(),
  "browserProxy": z.string().describe(
    "Specifies whether the browser proxy is enabled for the workspace.",
  ).nullish(),
  "browserProfile": z.string().describe(
    "Specifies whether the browser profile is enabled for the workspace.",
  ).nullish(),
  "webBotAuth": WebBotAuthSettings.describe(
    "The Web Bot Authentication settings for the workspace.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const PlaywrightWorkspace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the PlaywrightWorkspace").nullish(),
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
  "properties": PlaywrightWorkspaceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PlaywrightWorkspacePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
    "Name of the playwright-workspace (path parameter playwrightWorkspaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "regionalAffinity": z.string().describe(
      "Specifies where client workers connect to cloud-hosted browsers. When Enabled, workers connect to browsers in the nearest Azure region to reduce latency. When Disabled, workers connect to browsers in the workspace's Azure region. Known values: Enabled, Disabled.",
    ).nullish(),
    "localAuth": z.string().describe(
      "Specifies whether service access tokens can be used to authenticate workspace operations. Known values: Enabled, Disabled.",
    ).nullish(),
    "reporting": z.string().describe(
      "Specifies whether test reporting is enabled for the workspace. Known values: Enabled, Disabled.",
    ).nullish(),
    "storageUri": z.string().describe(
      "The URI of the Azure Storage account used to store workspace artifacts, test results, reports and browser profiles.",
    ).nullish(),
    "subnetId": z.string().describe(
      "The Azure Resource Manager resource ID of the subnet used for private network connectivity. Before creating the workspace, ensure the subnet meets the virtual network prerequisites at https://aka.ms/pww/docs/vnet. Format: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Network/virtualNetworks/{virtualNetwork}/subnets/{subnet}. This value cannot be changed after workspace creation. Set at create; cannot change.",
    ).nullish(),
    "sessionArtifacts": z.string().describe(
      "Specifies whether session artifact recording is enabled for the workspace. Known values: Enabled, Disabled.",
    ).nullish(),
    "storageIdentity": ManagedIdentityInput.describe(
      "The managed identity used to manage session artifacts in the storage account.",
    ).nullish(),
    "browserProxy": z.string().describe(
      "Specifies whether the browser proxy is enabled for the workspace. Known values: Enabled, Disabled.",
    ).nullish(),
    "browserProfile": z.string().describe(
      "Specifies whether the browser profile is enabled for the workspace. Known values: Enabled, Disabled.",
    ).nullish(),
    "webBotAuth": WebBotAuthSettingsInput.describe(
      "The Web Bot Authentication settings for the workspace.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.LoadTestService/playwrightWorkspaces. Registered at `@swamp/azure/loadtestservice/playwright-workspace`. */
export const model = {
  type: "@swamp/azure/loadtestservice/playwright-workspace",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.LoadTestService/playwrightWorkspaces as last read from Azure",
      schema: PlaywrightWorkspace,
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
        "A playwright-workspace found by list, named from its ARM ID",
      schema: PlaywrightWorkspace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the playwright-workspace, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a PlaywrightWorkspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the playwright-workspace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a Playwright workspace resource synchronously.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Playwright workspace resource asynchronously.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List playwright-workspace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
