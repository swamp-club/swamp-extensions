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

// Auto-generated extension model for @swamp/azure/storagediscovery/storage-discovery-workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageDiscovery/storageDiscoveryWorkspaces.
 *
 * A Storage Discovery Workspace resource. This resource configures the collection of storage account metrics.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageDiscovery/storageDiscoveryWorkspaces/{storageDiscoveryWorkspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2025-09-01",
      "2025-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageDiscovery/storageDiscoveryWorkspaces/{storageDiscoveryWorkspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2025-09-01",
      "2025-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageDiscovery/storageDiscoveryWorkspaces/{storageDiscoveryWorkspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2025-09-01",
      "2025-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageDiscovery/storageDiscoveryWorkspaces/{storageDiscoveryWorkspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2025-09-01",
      "2025-06-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageDiscovery/storageDiscoveryWorkspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2025-09-01",
      "2025-06-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StorageDiscovery/storageDiscoveryWorkspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2025-09-01",
      "2025-06-01-preview",
    ],
  },
  "report": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageDiscovery/storageDiscoveryWorkspaces/{storageDiscoveryWorkspaceName}/report",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "queries",
        "wire": "queries",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2025-09-01",
      "2025-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageDiscovery",
    "resourceType": "storageDiscoveryWorkspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageDiscovery/storageDiscoveryWorkspaces/{storageDiscoveryWorkspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storageDiscoveryWorkspaceName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2025-09-01",
      "2025-06-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.capabilities",
        "2026-10-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CapacityDetailsInput = z.object({
  "status": z.string().describe(
    "The enablement status of the capacity details capability. Known values: Enabled, Disabled.",
  ),
});

const PrefixConfigurationInput = z.object({
  "storageAccountName": z.string().describe("The name of the storage account."),
  "containerName": z.string().describe(
    "The name of the blob container within the storage account.",
  ),
  "prefix": z.string().describe(
    "The blob prefix within the container to scope capacity details to. An empty value scopes to the entire container. Must not start with a '/'.",
  ).nullish(),
});

const AzureBlobStorageCapabilityInput = z.object({
  "capacityDetails": CapacityDetailsInput.describe(
    "The capacity details configuration for Azure Blob Storage.",
  ),
  "prefixConfigurations": z.array(PrefixConfigurationInput).describe(
    "The prefix configurations that scope the capacity details to specific storage accounts, containers, and prefixes.",
  ).nullish(),
});

const StorageDiscoveryCapabilitiesInput = z.object({
  "azureBlobStorage": AzureBlobStorageCapabilityInput.describe(
    "The Azure Blob Storage capability configuration for the storage discovery workspace.",
  ),
});

const StorageDiscoveryScopeInput = z.object({
  "displayName": z.string().describe("Display name of the collection"),
  "resourceTypes": z.array(z.string()).describe(
    "Resource types for the collection",
  ),
  "tagKeysOnly": z.array(z.string()).describe(
    "The storage account tags keys to filter",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

const StorageDiscoveryWorkspacePropertiesInput = z.object({
  "sku": z.string().describe(
    "The storage discovery sku Known values: Standard, Free.",
  ).nullish(),
  "description": z.string().describe(
    "The description of the storage discovery workspace",
  ).nullish(),
  "capabilities": StorageDiscoveryCapabilitiesInput.describe(
    "The capabilities configured for the storage discovery workspace.",
  ).nullish(),
  "workspaceRoots": z.array(z.string()).describe(
    "The view level storage discovery data estate",
  ),
  "scopes": z.array(StorageDiscoveryScopeInput).describe(
    "The scopes of the storage discovery workspace.",
  ),
});

const PrefixConfigurationUpdateInput = z.object({
  "storageAccountName": z.string().describe("The name of the storage account.")
    .nullish(),
  "containerName": z.string().describe(
    "The name of the blob container within the storage account.",
  ).nullish(),
  "prefix": z.string().describe(
    "The blob prefix within the container to scope capacity details to. An empty value scopes to the entire container. Must not start with a '/'.",
  ).nullish(),
});

const CapacityDetailsCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const PrefixConfigurationCreate: z.ZodType = z.object({
  "storageAccountName": z.string().nullish(),
  "containerName": z.string().nullish(),
  "prefix": z.string().nullish(),
});

const AzureBlobStorageCapabilityCreate: z.ZodType = z.object({
  "capacityDetails": CapacityDetailsCreate.nullish(),
  "prefixConfigurations": z.array(PrefixConfigurationCreate).nullish(),
});

const StorageDiscoveryCapabilitiesCreate: z.ZodType = z.object({
  "azureBlobStorage": AzureBlobStorageCapabilityCreate.nullish(),
});

const StorageDiscoveryScopeCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "resourceTypes": z.array(z.string()).nullish(),
  "tagKeysOnly": z.array(z.string()).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const StorageDiscoveryWorkspacePropertiesCreate: z.ZodType = z.object({
  "sku": z.string().nullish(),
  "description": z.string().nullish(),
  "capabilities": StorageDiscoveryCapabilitiesCreate.nullish(),
  "workspaceRoots": z.array(z.string()).nullish(),
  "scopes": z.array(StorageDiscoveryScopeCreate).nullish(),
});

const StorageDiscoveryScopeUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "resourceTypes": z.array(z.string()).nullish(),
  "tagKeysOnly": z.array(z.string()).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const CapacityDetailsUpdateUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const PrefixConfigurationUpdateUpdate: z.ZodType = z.object({
  "storageAccountName": z.string().nullish(),
  "containerName": z.string().nullish(),
  "prefix": z.string().nullish(),
});

const AzureBlobStorageCapabilityUpdateUpdate: z.ZodType = z.object({
  "capacityDetails": CapacityDetailsUpdateUpdate.nullish(),
  "prefixConfigurations": z.array(PrefixConfigurationUpdateUpdate).nullish(),
});

const StorageDiscoveryCapabilitiesUpdateUpdate: z.ZodType = z.object({
  "azureBlobStorage": AzureBlobStorageCapabilityUpdateUpdate.nullish(),
});

const StorageDiscoveryWorkspacePropertiesUpdateUpdate: z.ZodType = z.object({
  "sku": z.string().nullish(),
  "description": z.string().nullish(),
  "workspaceRoots": z.array(z.string()).nullish(),
  "scopes": z.array(StorageDiscoveryScopeUpdate).nullish(),
  "capabilities": StorageDiscoveryCapabilitiesUpdateUpdate.nullish(),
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

const CapacityDetails = z.looseObject({
  "status": z.string().describe(
    "The enablement status of the capacity details capability.",
  ).nullish(),
});

const PrefixConfiguration = z.looseObject({
  "storageAccountName": z.string().describe("The name of the storage account.")
    .nullish(),
  "containerName": z.string().describe(
    "The name of the blob container within the storage account.",
  ).nullish(),
  "prefix": z.string().describe(
    "The blob prefix within the container to scope capacity details to. An empty value scopes to the entire container. Must not start with a '/'.",
  ).nullish(),
});

const AzureBlobStorageCapability = z.looseObject({
  "capacityDetails": CapacityDetails.describe(
    "The capacity details configuration for Azure Blob Storage.",
  ).nullish(),
  "prefixConfigurations": z.array(PrefixConfiguration).describe(
    "The prefix configurations that scope the capacity details to specific storage accounts, containers, and prefixes.",
  ).nullish(),
});

const StorageDiscoveryCapabilities = z.looseObject({
  "azureBlobStorage": AzureBlobStorageCapability.describe(
    "The Azure Blob Storage capability configuration for the storage discovery workspace.",
  ).nullish(),
});

const StorageDiscoveryScope = z.looseObject({
  "displayName": z.string().describe("Display name of the collection")
    .nullish(),
  "resourceTypes": z.array(z.string()).describe(
    "Resource types for the collection",
  ).nullish(),
  "tagKeysOnly": z.array(z.string()).describe(
    "The storage account tags keys to filter",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

const StorageDiscoveryWorkspaceProperties = z.looseObject({
  "sku": z.string().describe("The storage discovery sku").nullish(),
  "description": z.string().describe(
    "The description of the storage discovery workspace",
  ).nullish(),
  "capabilities": StorageDiscoveryCapabilities.describe(
    "The capabilities configured for the storage discovery workspace.",
  ).nullish(),
  "workspaceRoots": z.array(z.string()).describe(
    "The view level storage discovery data estate",
  ).nullish(),
  "scopes": z.array(StorageDiscoveryScope).describe(
    "The scopes of the storage discovery workspace.",
  ).nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const StorageDiscoveryWorkspace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the StorageDiscoveryWorkspace")
    .nullish(),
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
  "properties": StorageDiscoveryWorkspaceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": StorageDiscoveryWorkspacePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": StorageDiscoveryWorkspacePropertiesUpdateUpdate.nullish(),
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
    "Name of the storage-discovery-workspace (path parameter storageDiscoveryWorkspaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "sku": z.string().describe(
      "The storage discovery sku Known values: Standard, Free.",
    ).nullish(),
    "description": z.string().describe(
      "The description of the storage discovery workspace",
    ).nullish(),
    "capabilities": z.object({
      "azureBlobStorage": z.object({
        "capacityDetails": z.object({
          "status": z.string().describe(
            "The enablement status of the capacity details capability. Known values: Enabled, Disabled.",
          ).nullish(),
        }).describe(
          "The capacity details configuration for Azure Blob Storage.",
        ).nullish(),
        "prefixConfigurations": z.union([
          z.array(PrefixConfigurationInput),
          z.array(PrefixConfigurationUpdateInput),
        ]).describe(
          "The prefix configurations that scope the capacity details to specific storage accounts, containers, and prefixes.",
        ).nullish(),
      }).describe(
        "The Azure Blob Storage capability configuration for the storage discovery workspace.",
      ).nullish(),
    }).describe(
      "The capabilities configured for the storage discovery workspace.",
    ).nullish(),
    "workspaceRoots": z.array(z.string()).describe(
      "The view level storage discovery data estate",
    ).nullish(),
    "scopes": z.array(StorageDiscoveryScopeInput).describe(
      "The scopes of the storage discovery workspace.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.StorageDiscovery/storageDiscoveryWorkspaces. Registered at `@swamp/azure/storagediscovery/storage-discovery-workspace`. */
export const model = {
  type: "@swamp/azure/storagediscovery/storage-discovery-workspace",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.StorageDiscovery/storageDiscoveryWorkspaces as last read from Azure",
      schema: StorageDiscoveryWorkspace,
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
        "A storage-discovery-workspace found by list, named from its ARM ID",
      schema: StorageDiscoveryWorkspace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-discovery-workspace, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a StorageDiscoveryWorkspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-discovery-workspace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a StorageDiscoveryWorkspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a StorageDiscoveryWorkspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-discovery-workspace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "report": {
      description: "A long-running resource action.",
      arguments: z.object({
        "queries": z.array(z.string()).describe(
          'The queries to execute against Storage Discovery data.\nFormat: Base64-encoded JSON object with structure:\n{"queries":[{"name":"queryName","query":"KQL query"}]}\nFor query syntax and available tables, see: https://aka.ms/storageDiscoveryQuery',
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["report"], "report", args, true),
    },
  },
};
