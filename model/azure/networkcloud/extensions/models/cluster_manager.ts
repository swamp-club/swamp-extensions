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

// Auto-generated extension model for @swamp/azure/networkcloud/cluster-manager
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkCloud/clusterManagers.
 *
 * ClusterManager represents a control-plane to manage one or more on-premises clusters.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusterManagers/{clusterManagerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusterManagers/{clusterManagerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusterManagers/{clusterManagerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusterManagers/{clusterManagerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusterManagers",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetworkCloud/clusterManagers",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "updateRelayPrivateEndpointConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusterManagers/{clusterManagerName}/updateRelayPrivateEndpointConnection",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "connectionState",
        "wire": "connectionState",
      },
      {
        "arg": "description",
        "wire": "description",
      },
      {
        "arg": "privateEndpointResourceId",
        "wire": "privateEndpointResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkCloud",
    "resourceType": "clusterManagers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusterManagers/{clusterManagerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterManagerName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties.rolloutRing",
        "2026-08-01-preview",
        null,
      ],
      [
        "identity",
        "2024-07-01",
        null,
      ],
      [
        "identity.type",
        "2024-07-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-07-01",
        null,
      ],
      [
        "kind",
        "2026-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedResourceGroupConfigurationInput = z.object({
  "location": z.string().describe(
    "The location of the managed resource group. If not specified, the location of the parent resource is chosen. Set at create; cannot change.",
  ).nullish(),
  "name": z.string().describe(
    "The name for the managed resource group. If not specified, the unique name is automatically generated. Set at create; cannot change.",
  ).nullish(),
});

const ClusterManagerPropertiesInput = z.object({
  "analyticsWorkspaceId": z.string().describe(
    "The resource ID of the Log Analytics workspace that is used for the logs collection. Set at create; cannot change.",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    "The Azure availability zones within the region that will be used to support the cluster manager resource. Set at create; cannot change.",
  ).nullish(),
  "fabricControllerId": z.string().describe(
    "The resource ID of the fabric controller that has one to one mapping with the cluster manager. Set at create; cannot change.",
  ),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationInput
    .describe(
      "The configuration of the managed resource group associated with the resource.",
    ).nullish(),
  "rolloutRing": z.number().int().describe(
    "The relative ordering group used to apply software updates to associated clusters. The minimum accepted value is 1; the service enforces the upper bound currently in effect, which may change over time.",
  ).nullish(),
  "vmSize": z.string().describe(
    "The size of the Azure virtual machines to use for hosting the cluster manager resource. Set at create; cannot change.",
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

const ManagedResourceGroupConfigurationCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "name": z.string().nullish(),
});

const ClusterManagerPropertiesCreate: z.ZodType = z.object({
  "analyticsWorkspaceId": z.string().nullish(),
  "availabilityZones": z.array(z.string()).nullish(),
  "fabricControllerId": z.string().nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationCreate
    .nullish(),
  "rolloutRing": z.number().int().nullish(),
  "vmSize": z.string().nullish(),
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

const ClusterManagerPatchPropertiesUpdate: z.ZodType = z.object({
  "rolloutRing": z.number().int().nullish(),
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

const ClusterAvailableVersion = z.looseObject({
  "supportExpiryDate": z.string().describe(
    "The last date the version of the platform is supported.",
  ).nullish(),
  "targetClusterVersion": z.string().describe(
    "The version of the cluster to be deployed.",
  ).nullish(),
});

const ManagedResourceGroupConfiguration = z.looseObject({
  "location": z.string().describe(
    "The location of the managed resource group. If not specified, the location of the parent resource is chosen.",
  ).nullish(),
  "name": z.string().describe(
    "The name for the managed resource group. If not specified, the unique name is automatically generated.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const ClusterManagerRelayConfiguration = z.looseObject({
  "relayNamespaceId": z.string().describe(
    "The resource ID of the Azure relay namespace managed by the cluster manager.",
  ).nullish(),
});

const ClusterManagerProperties = z.looseObject({
  "analyticsWorkspaceId": z.string().describe(
    "The resource ID of the Log Analytics workspace that is used for the logs collection.",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    "The Azure availability zones within the region that will be used to support the cluster manager resource.",
  ).nullish(),
  "clusterVersions": z.array(ClusterAvailableVersion).describe(
    "The list of the cluster versions the manager supports. It is used as input in clusterVersion property of a cluster resource.",
  ).nullish(),
  "detailedStatus": z.string().describe(
    "The detailed status that provides additional information about the cluster manager.",
  ).nullish(),
  "detailedStatusMessage": z.string().describe(
    "The descriptive message about the current detailed status.",
  ).nullish(),
  "fabricControllerId": z.string().describe(
    "The resource ID of the fabric controller that has one to one mapping with the cluster manager.",
  ).nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfiguration
    .describe(
      "The configuration of the managed resource group associated with the resource.",
    ).nullish(),
  "managerExtendedLocation": ExtendedLocation.describe(
    "The extended location (custom location) that represents the cluster manager's control plane location. This extended location is used when creating cluster and rack manifest resources.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the cluster manager.",
  ).nullish(),
  "relayConfiguration": ClusterManagerRelayConfiguration.describe(
    "The relay configuration for the cluster manager.",
  ).nullish(),
  "rolloutRing": z.number().int().describe(
    "The relative ordering group used to apply software updates to associated clusters. The minimum accepted value is 1; the service enforces the upper bound currently in effect, which may change over time.",
  ).nullish(),
  "vmSize": z.string().describe(
    "The size of the Azure virtual machines to use for hosting the cluster manager resource.",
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

const ClusterManager = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cluster manager.").nullish(),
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
  "properties": ClusterManagerProperties.describe(
    "The list of the resource properties.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "kind": z.string().describe("The kind of the cluster manager.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ClusterManagerPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ClusterManagerPatchPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the cluster-manager (path parameter clusterManagerName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "analyticsWorkspaceId": z.string().describe(
      "The resource ID of the Log Analytics workspace that is used for the logs collection. Set at create; cannot change.",
    ).nullish(),
    "availabilityZones": z.array(z.string()).describe(
      "The Azure availability zones within the region that will be used to support the cluster manager resource. Set at create; cannot change.",
    ).nullish(),
    "fabricControllerId": z.string().describe(
      "The resource ID of the fabric controller that has one to one mapping with the cluster manager. Set at create; cannot change.",
    ).nullish(),
    "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationInput
      .describe(
        "The configuration of the managed resource group associated with the resource.",
      ).nullish(),
    "rolloutRing": z.number().int().describe(
      "The relative ordering group used to apply software updates to associated clusters. The minimum accepted value is 1; the service enforces the upper bound currently in effect, which may change over time.",
    ).nullish(),
    "vmSize": z.string().describe(
      "The size of the Azure virtual machines to use for hosting the cluster manager resource. Set at create; cannot change.",
    ).nullish(),
  }).describe("The list of the resource properties.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "kind": z.string().describe(
    "The kind of the cluster manager. Known values: Nexus, AzureLocal. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetworkCloud/clusterManagers. Registered at `@swamp/azure/networkcloud/cluster-manager`. */
export const model = {
  type: "@swamp/azure/networkcloud/cluster-manager",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetworkCloud/clusterManagers as last read from Azure",
      schema: ClusterManager,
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
      description: "A cluster-manager found by list, named from its ARM ID",
      schema: ClusterManager,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-manager, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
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
      description: "Get the properties of the provided cluster manager.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-manager is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patch properties of the provided cluster manager, or update the tags assigned to the cluster manager. Properties and tag updates can be done independently.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the provided cluster manager.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-manager resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The opaque token that the server returns to indicate where to continue listing resources from. This is used for paging through large result sets.",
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
    "updateRelayPrivateEndpointConnection": {
      description:
        "Update the private endpoint connection for the Azure Relay namespace managed by the specified cluster manager. Use this operation to approve or reject a pending private endpoint connection request for the relay namespace managed by the cluster manager.",
      arguments: z.object({
        "connectionState": z.string().describe(
          "The state to set for the private endpoint connection. Known values: Approved, Rejected.",
        ).nullish(),
        "description": z.string().describe(
          "The description to associate with the private endpoint connection.",
        ).nullish(),
        "privateEndpointResourceId": z.string().describe(
          "The resource ID of private endpoint to be permitted or denied connection to the relay namespace.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateRelayPrivateEndpointConnection"],
          "updateRelayPrivateEndpointConnection",
          args,
          true,
        ),
    },
  },
};
