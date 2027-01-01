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

// Auto-generated extension model for @swamp/azure/quantum/workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Quantum/workspaces.
 *
 * The resource proxy definition object for Quantum Workspace.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Quantum/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-12-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Quantum/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-12-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Quantum/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-12-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Quantum/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-15-preview",
      "2025-12-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Quantum/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-12-15-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Quantum/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-12-15-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Quantum/workspaces/{workspaceName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-12-15-preview",
    ],
  },
  "regenerateKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Quantum/workspaces/{workspaceName}/regenerateKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keys",
        "wire": "keys",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-15-preview",
      "2025-12-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Quantum",
    "resourceType": "workspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Quantum/workspaces/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2026-06-15-preview",
      "2025-12-15-preview",
    ],
    "fieldVersions": [
      [
        "properties.providers[].targetQuotas",
        "2026-06-15-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const QuotaAllocationsInput = z.object({
  "standardMinutesLifetime": z.number().int().describe(
    "Lifetime limit for standard priority jobs execution in minutes.",
  ),
  "highMinutesLifetime": z.number().int().describe(
    "Lifetime limit for high priority jobs execution in minutes.",
  ).nullish(),
});

const TargetQuotaAllocationsInput = z.object({
  "targetId": z.string().describe(
    "The ID of the Target these quota allocations apply to.",
  ),
  "standardMinutesLifetime": z.number().int().describe(
    "Lifetime limit for standard priority jobs execution in minutes.",
  ),
  "highMinutesLifetime": z.number().int().describe(
    "Lifetime limit for high priority jobs execution in minutes.",
  ).nullish(),
});

const ProviderInput = z.object({
  "providerId": z.string().describe("Unique id of this provider.").nullish(),
  "providerSku": z.string().describe(
    "The sku associated with pricing information for this provider.",
  ).nullish(),
  "instanceUri": z.string().describe(
    "A Uri identifying the specific instance of this provider.",
  ).nullish(),
  "applicationName": z.string().describe(
    "The provider's marketplace application display name.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning status field Known values: Succeeded, Launching, Updating, Deleting, Deleted, Failed.",
  ).nullish(),
  "resourceUsageId": z.string().describe(
    "Id to track resource usage for the provider.",
  ).nullish(),
  "quotas": QuotaAllocationsInput.describe(
    "Quota allocations associated with this provider. Available only for special providers.",
  ).nullish(),
  "targetQuotas": z.array(TargetQuotaAllocationsInput).describe(
    "Target-specific quota allocations associated with this provider. Available only for special providers.",
  ).nullish(),
});

const WorkspaceResourcePropertiesInput = z.object({
  "providers": z.array(ProviderInput).describe(
    "List of Providers selected for this Workspace",
  ).nullish(),
  "storageAccount": z.string().describe(
    "ARM Resource Id of the storage account associated with this workspace.",
  ).nullish(),
  "workspaceKind": z.string().describe(
    "Whether this workspace is V1 or V2. Known values: V1, V2.",
  ).nullish(),
  "apiKeyEnabled": z.boolean().describe(
    "Indicator of enablement of the Quantum workspace Api keys.",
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

const QuotaAllocationsCreate: z.ZodType = z.object({
  "standardMinutesLifetime": z.number().int().nullish(),
  "highMinutesLifetime": z.number().int().nullish(),
});

const TargetQuotaAllocationsCreate: z.ZodType = z.object({
  "targetId": z.string().nullish(),
  "standardMinutesLifetime": z.number().int().nullish(),
  "highMinutesLifetime": z.number().int().nullish(),
});

const ProviderCreate: z.ZodType = z.object({
  "providerId": z.string().nullish(),
  "providerSku": z.string().nullish(),
  "instanceUri": z.string().nullish(),
  "applicationName": z.string().nullish(),
  "provisioningState": z.string().nullish(),
  "resourceUsageId": z.string().nullish(),
  "quotas": QuotaAllocationsCreate.nullish(),
  "targetQuotas": z.array(TargetQuotaAllocationsCreate).nullish(),
});

const WorkspaceResourcePropertiesCreate: z.ZodType = z.object({
  "providers": z.array(ProviderCreate).nullish(),
  "storageAccount": z.string().nullish(),
  "workspaceKind": z.string().nullish(),
  "apiKeyEnabled": z.boolean().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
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

const QuotaAllocations = z.looseObject({
  "standardMinutesLifetime": z.number().int().describe(
    "Lifetime limit for standard priority jobs execution in minutes.",
  ).nullish(),
  "highMinutesLifetime": z.number().int().describe(
    "Lifetime limit for high priority jobs execution in minutes.",
  ).nullish(),
});

const TargetQuotaAllocations = z.looseObject({
  "targetId": z.string().describe(
    "The ID of the Target these quota allocations apply to.",
  ).nullish(),
  "standardMinutesLifetime": z.number().int().describe(
    "Lifetime limit for standard priority jobs execution in minutes.",
  ).nullish(),
  "highMinutesLifetime": z.number().int().describe(
    "Lifetime limit for high priority jobs execution in minutes.",
  ).nullish(),
});

const Provider = z.looseObject({
  "providerId": z.string().describe("Unique id of this provider.").nullish(),
  "providerSku": z.string().describe(
    "The sku associated with pricing information for this provider.",
  ).nullish(),
  "instanceUri": z.string().describe(
    "A Uri identifying the specific instance of this provider.",
  ).nullish(),
  "applicationName": z.string().describe(
    "The provider's marketplace application display name.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning status field")
    .nullish(),
  "resourceUsageId": z.string().describe(
    "Id to track resource usage for the provider.",
  ).nullish(),
  "quotas": QuotaAllocations.describe(
    "Quota allocations associated with this provider. Available only for special providers.",
  ).nullish(),
  "targetQuotas": z.array(TargetQuotaAllocations).describe(
    "Target-specific quota allocations associated with this provider. Available only for special providers.",
  ).nullish(),
});

const MoboBrokerResource = z.looseObject({
  "id": z.string().describe(
    "Resource identifier of a Managed-On-Behalf-Of broker resource",
  ).nullish(),
});

const ManagedOnBehalfOfConfiguration = z.looseObject({
  "moboBrokerResources": z.array(MoboBrokerResource).describe(
    "Managed-On-Behalf-Of broker resources",
  ).nullish(),
});

const WorkspaceResourceProperties = z.looseObject({
  "providers": z.array(Provider).describe(
    "List of Providers selected for this Workspace",
  ).nullish(),
  "usable": z.string().describe(
    "Whether the current workspace is ready to accept Jobs.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Succeeded"),
    z.literal("ProviderLaunching"),
    z.literal("ProviderUpdating"),
    z.literal("ProviderDeleting"),
    z.literal("ProviderProvisioning"),
    z.literal("Failed"),
  ]).describe("Provisioning status field").nullish(),
  "storageAccount": z.string().describe(
    "ARM Resource Id of the storage account associated with this workspace.",
  ).nullish(),
  "workspaceKind": z.string().describe("Whether this workspace is V1 or V2.")
    .nullish(),
  "endpointUri": z.string().describe("The URI of the workspace endpoint.")
    .nullish(),
  "apiKeyEnabled": z.boolean().describe(
    "Indicator of enablement of the Quantum workspace Api keys.",
  ).nullish(),
  "managedOnBehalfOfConfiguration": ManagedOnBehalfOfConfiguration.describe(
    "Managed On Behalf Of configuration.",
  ).nullish(),
  "managedStorageAccount": z.string().describe(
    "ARM Resource Id of the managed storage account associated with this workspace.",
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

const QuantumWorkspace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the quantum workspace resource.")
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
  "properties": WorkspaceResourceProperties.describe(
    "Gets or sets the properties. Define quantum workspace's specific properties.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": WorkspaceResourcePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the workspace (path parameter workspaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": WorkspaceResourcePropertiesInput.describe(
    "Gets or sets the properties. Define quantum workspace's specific properties.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Quantum/workspaces. Registered at `@swamp/azure/quantum/workspace`. */
export const model = {
  type: "@swamp/azure/quantum/workspace",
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
      description: "Microsoft.Quantum/workspaces as last read from Azure",
      schema: QuantumWorkspace,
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
      schema: QuantumWorkspace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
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
      description:
        "Returns the Workspace resource associated with the given name.",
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
      description: "Updates an existing Workspace's tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Workspace resource.",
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
    "listKeys": {
      description:
        "Get the keys to use with the Quantum APIs. A key is used to authenticate and authorize access to the Quantum REST APIs. Only one key is needed at a time; two are given to provide seamless key regeneration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKeys": {
      description:
        "Regenerate either the primary or secondary key for use with the Quantum APIs. The old key will stop working immediately.",
      arguments: z.object({
        "keys": z.array(z.string()).describe("A list of api key names.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKeys"],
          "regenerateKeys",
          args,
          true,
        ),
    },
  },
};
