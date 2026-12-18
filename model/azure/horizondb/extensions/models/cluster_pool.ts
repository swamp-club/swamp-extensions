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

// Auto-generated extension model for @swamp/azure/horizondb/cluster-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HorizonDb/clusters/pools.
 *
 * Represents the HorizonDB pool.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/pools/{poolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-01-20-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/pools/{poolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/pools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-01-20-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/pools/{poolName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/pools/{poolName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/pools/{poolName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HorizonDb",
    "resourceType": "clusters/pools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/pools/{poolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "poolName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-01-20-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.computeModel",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.computeModel.type",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.computeModel.computeProcessor",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.computeModel.computeGeneration",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.computeModel.vCores",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.nodeCount",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.highAvailability",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.highAvailability.mode",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.parameterGroup",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.parameterGroup.parameterGroupResourceId",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.parameterGroup.applyMethod",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.scheduledMaintenance",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.scheduledMaintenance.maintenanceManagementType",
        "2026-10-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PoolComputeModelInput = z.object({
  "type": z.string().describe(
    "The type of compute model. Known values: Provisioned.",
  ),
  "computeProcessor": z.string().describe(
    "The processor type for the compute model. Known values: Intel, AMD.",
  ),
  "computeGeneration": z.number().int().describe(
    "The compute generation for the compute model.",
  ),
  "vCores": z.number().int().describe(
    "The number of vCores. Allowed values are 1 through 192.",
  ),
});

const PoolHighAvailabilityInput = z.object({
  "mode": z.string().describe(
    "The high-availability mode. Disabled is required when nodeCount is 1. AnyZone or ZoneRedundant is required when nodeCount is 2 through 16. Known values: Disabled, AnyZone, ZoneRedundant.",
  ),
});

const PoolParameterGroupReferenceInput = z.object({
  "parameterGroupResourceId": z.string().describe(
    "The Azure resource ID of the associated parameter group. When the parameter group is supplied during initial pool creation in this API version, the ID must identify the corresponding Microsoft.HorizonDb/locations/parameterGroups resource. For an existing pool, PUT can specify either the corresponding default group or a customer-created Microsoft.HorizonDb/parameterGroups resource.",
  ),
  "applyMethod": z.string().describe(
    "Determines when dynamic parameter changes from the associated parameter group become effective. Static parameter changes always require a customer-initiated pool Restart, regardless of this value. Stop followed by Start and scheduled maintenance do not apply pending parameter changes. Known values: Immediate, PendingReboot.",
  ),
});

const ScheduledMaintenancePropertiesInput = z.looseObject({
  "maintenanceManagementType": z.string().describe(
    "Specifies whether scheduled maintenance is managed by the system or by the user. Known values: System.",
  ),
});

const PoolPropertiesInput = z.object({
  "computeModel": PoolComputeModelInput.describe(
    "The required compute model for the HorizonDB pool.",
  ),
  "nodeCount": z.number().int().describe(
    "The required number of nodes to allocate and assign to the pool. Allowed values are 1 through 16. To deallocate runtime compute without changing the configured node count, stop the pool.",
  ),
  "highAvailability": PoolHighAvailabilityInput.describe(
    "The required high-availability configuration for the pool. mode must be Disabled when nodeCount is 1, and must be AnyZone or ZoneRedundant when nodeCount is 2 through 16.",
  ),
  "parameterGroup": PoolParameterGroupReferenceInput.describe(
    "The parameter group associated with the pool. When omitted during creation, the service applies the default parameter group compatible with the parent cluster's PostgreSQL version. When supplied during creation in this API version, it must reference the corresponding default parameter group; customer-created parameter groups are not accepted during creation. For an existing pool, PUT or PATCH can associate either the corresponding default parameter group or a customer-created parameter group. The create-visible shape intentionally supports both resource ID forms so a future API version can allow customer-created parameter groups during creation without a breaking schema change.",
  ).nullish(),
  "scheduledMaintenance": ScheduledMaintenancePropertiesInput.describe(
    "The scheduled maintenance configuration for the pool. The properties available depend on the selected maintenance management type.",
  ).nullish(),
});

const PoolComputeModelCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "computeProcessor": z.string().nullish(),
  "computeGeneration": z.number().int().nullish(),
  "vCores": z.number().int().nullish(),
});

const PoolHighAvailabilityCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const PoolParameterGroupReferenceCreate: z.ZodType = z.object({
  "parameterGroupResourceId": z.string().nullish(),
  "applyMethod": z.string().nullish(),
});

const SystemScheduledMaintenancePropertiesCreate: z.ZodType = z.object({
  "maintenanceManagementType": z.literal("System"),
});

const ScheduledMaintenancePropertiesCreate: z.ZodType = z.union([
  SystemScheduledMaintenancePropertiesCreate,
  z.object({
    "maintenanceManagementType": z.string().nullish(),
  }),
]);

const PoolPropertiesCreate: z.ZodType = z.object({
  "computeModel": PoolComputeModelCreate.nullish(),
  "nodeCount": z.number().int().nullish(),
  "highAvailability": PoolHighAvailabilityCreate.nullish(),
  "parameterGroup": PoolParameterGroupReferenceCreate.nullish(),
  "scheduledMaintenance": ScheduledMaintenancePropertiesCreate.nullish(),
});

const PoolComputeModelForPatchUpdateUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "computeProcessor": z.string().nullish(),
  "computeGeneration": z.number().int().nullish(),
  "vCores": z.number().int().nullish(),
});

const PoolHighAvailabilityPatchUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const PoolParameterGroupReferenceForPatchUpdateUpdate: z.ZodType = z.object({
  "parameterGroupResourceId": z.string().nullish(),
  "applyMethod": z.string().nullish(),
});

const ScheduledMaintenancePropertiesForPatchUpdateUpdate: z.ZodType = z.object({
  "maintenanceManagementType": z.string().nullish(),
});

const PoolPropertiesForPatchUpdateUpdate: z.ZodType = z.object({
  "computeModel": PoolComputeModelForPatchUpdateUpdate.nullish(),
  "nodeCount": z.number().int().nullish(),
  "highAvailability": PoolHighAvailabilityPatchUpdate.nullish(),
  "parameterGroup": PoolParameterGroupReferenceForPatchUpdateUpdate.nullish(),
  "scheduledMaintenance": ScheduledMaintenancePropertiesForPatchUpdateUpdate
    .nullish(),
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

const PoolComputeModel = z.looseObject({
  "type": z.string().describe("The type of compute model.").nullish(),
  "computeProcessor": z.string().describe(
    "The processor type for the compute model.",
  ).nullish(),
  "computeGeneration": z.number().int().describe(
    "The compute generation for the compute model.",
  ).nullish(),
  "vCores": z.number().int().describe(
    "The number of vCores. Allowed values are 1 through 192.",
  ).nullish(),
});

const PoolHighAvailability = z.looseObject({
  "mode": z.string().describe(
    "The high-availability mode. Disabled is required when nodeCount is 1. AnyZone or ZoneRedundant is required when nodeCount is 2 through 16.",
  ).nullish(),
});

const PoolParameterGroupReference = z.looseObject({
  "parameterGroupResourceId": z.string().describe(
    "The Azure resource ID of the associated parameter group. When the parameter group is supplied during initial pool creation in this API version, the ID must identify the corresponding Microsoft.HorizonDb/locations/parameterGroups resource. For an existing pool, PUT can specify either the corresponding default group or a customer-created Microsoft.HorizonDb/parameterGroups resource.",
  ).nullish(),
  "applyMethod": z.string().describe(
    "Determines when dynamic parameter changes from the associated parameter group become effective. Static parameter changes always require a customer-initiated pool Restart, regardless of this value. Stop followed by Start and scheduled maintenance do not apply pending parameter changes.",
  ).nullish(),
  "syncStatus": z.string().describe(
    "The synchronization status between the pool and its parameter group. PendingReboot changes remain pending across Stop, Start, and scheduled maintenance and become effective only after a customer-initiated Restart.",
  ).nullish(),
});

const ScheduledMaintenanceProperties = z.looseObject({
  "maintenanceManagementType": z.string().describe(
    "Specifies whether scheduled maintenance is managed by the system or by the user.",
  ).nullish(),
});

const PoolProperties = z.looseObject({
  "state": z.string().describe("Current state of the pool.").nullish(),
  "computeModel": PoolComputeModel.describe(
    "The required compute model for the HorizonDB pool.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "The required number of nodes to allocate and assign to the pool. Allowed values are 1 through 16. To deallocate runtime compute without changing the configured node count, stop the pool.",
  ).nullish(),
  "highAvailability": PoolHighAvailability.describe(
    "The required high-availability configuration for the pool. mode must be Disabled when nodeCount is 1, and must be AnyZone or ZoneRedundant when nodeCount is 2 through 16.",
  ).nullish(),
  "parameterGroup": PoolParameterGroupReference.describe(
    "The parameter group associated with the pool. When omitted during creation, the service applies the default parameter group compatible with the parent cluster's PostgreSQL version. When supplied during creation in this API version, it must reference the corresponding default parameter group; customer-created parameter groups are not accepted during creation. For an existing pool, PUT or PATCH can associate either the corresponding default parameter group or a customer-created parameter group. The create-visible shape intentionally supports both resource ID forms so a future API version can allow customer-created parameter groups during creation without a breaking schema change.",
  ).nullish(),
  "scheduledMaintenance": ScheduledMaintenanceProperties.describe(
    "The scheduled maintenance configuration for the pool. The properties available depend on the selected maintenance management type.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("InProgress"),
    z.literal("Provisioning"),
    z.literal("Updating"),
  ]).describe("The provisioning state of the pool.").nullish(),
});

const Pool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the HorizonDB pool.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PoolProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PoolPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PoolPropertiesForPatchUpdateUpdate.nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-pool (path parameter poolName).",
  ).optional(),
  "properties": z.object({
    "computeModel": z.object({
      "type": z.string().describe(
        "The type of compute model. Known values: Provisioned.",
      ).nullish(),
      "computeProcessor": z.string().describe(
        "The processor type for the compute model. Known values: Intel, AMD.",
      ).nullish(),
      "computeGeneration": z.number().int().describe(
        "The compute generation for the compute model.",
      ).nullish(),
      "vCores": z.number().int().describe(
        "The number of vCores. Allowed values are 1 through 192.",
      ).nullish(),
    }).describe("The required compute model for the HorizonDB pool.").nullish(),
    "nodeCount": z.number().int().describe(
      "The required number of nodes to allocate and assign to the pool. Allowed values are 1 through 16. To deallocate runtime compute without changing the configured node count, stop the pool.",
    ).nullish(),
    "highAvailability": z.object({
      "mode": z.string().describe(
        "The high-availability mode. Disabled is required when nodeCount is 1. AnyZone or ZoneRedundant is required when nodeCount is 2 through 16. Known values: Disabled, AnyZone, ZoneRedundant.",
      ).nullish(),
    }).describe(
      "The required high-availability configuration for the pool. mode must be Disabled when nodeCount is 1, and must be AnyZone or ZoneRedundant when nodeCount is 2 through 16.",
    ).nullish(),
    "parameterGroup": z.object({
      "parameterGroupResourceId": z.string().describe(
        "The Azure resource ID of the associated parameter group. When the parameter group is supplied during initial pool creation in this API version, the ID must identify the corresponding Microsoft.HorizonDb/locations/parameterGroups resource. For an existing pool, PUT can specify either the corresponding default group or a customer-created Microsoft.HorizonDb/parameterGroups resource.",
      ).nullish(),
      "applyMethod": z.string().describe(
        "Determines when dynamic parameter changes from the associated parameter group become effective. Static parameter changes always require a customer-initiated pool Restart, regardless of this value. Stop followed by Start and scheduled maintenance do not apply pending parameter changes. Known values: Immediate, PendingReboot.",
      ).nullish(),
    }).describe(
      "The parameter group associated with the pool. When omitted during creation, the service applies the default parameter group compatible with the parent cluster's PostgreSQL version. When supplied during creation in this API version, it must reference the corresponding default parameter group; customer-created parameter groups are not accepted during creation. For an existing pool, PUT or PATCH can associate either the corresponding default parameter group or a customer-created parameter group. The create-visible shape intentionally supports both resource ID forms so a future API version can allow customer-created parameter groups during creation without a breaking schema change.",
    ).nullish(),
    "scheduledMaintenance": z.looseObject({
      "maintenanceManagementType": z.union([z.string(), z.literal("System")])
        .describe(
          "Specifies whether scheduled maintenance is managed by the system or by the user. Known values: System.",
        ).nullish(),
    }).describe(
      "The scheduled maintenance configuration for the pool. The properties available depend on the selected maintenance management type.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.HorizonDb/clusters/pools. Registered at `@swamp/azure/horizondb/cluster-pool`. */
export const model = {
  type: "@swamp/azure/horizondb/cluster-pool",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.HorizonDb/clusters/pools as last read from Azure",
      schema: Pool,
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
      description: "A cluster-pool found by list, named from its ARM ID",
      schema: Pool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about a HorizonDB pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing HorizonDB pool, including its node allocation, selected compute model properties, compute model type, high-availability configuration, or associated parameter group. Omitted nodeCount and highAvailability.mode values preserve their existing values; the service recursively merges the PATCH before atomically validating the effective tuple. nodeCount, when supplied, must be 1 through 16. Disabled is valid only when the effective nodeCount is 1. AnyZone and ZoneRedundant are valid only when the effective nodeCount is 2 through 16. Therefore, crossing between those node-count ranges requires nodeCount and highAvailability.mode to be changed together. AnyZone permits same-zone or cross-zone placement. Changing from AnyZone to ZoneRedundant may allocate a replacement node in another availability zone and replace a read-only node, disconnecting connections to the replaced node. If all requested nodes or the required zonal topology cannot be provisioned, the long-running operation fails and the previous resource state is preserved. To deallocate runtime compute without changing the configured nodeCount, use the Pool stop action. When parameterGroup is supplied, both parameterGroupResourceId and applyMethod are required. The pool can switch its association in either direction between the corresponding default parameter group and a customer-created parameter group. applyMethod controls when dynamic parameter changes become effective. Static parameter changes always require a customer-initiated Restart; Stop followed by Start and scheduled maintenance do not apply pending changes. Subtype-specific compute constraints are validated against the recursively merged configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a HorizonDB pool together with the Pool-scoped Endpoint whose associatedResourceId identifies that Pool and all FirewallRule children of that Endpoint. The Endpoint cannot outlive or be deleted independently from its Pool. When this is the Cluster's last surviving Pool, the service also disconnects every existing private endpoint connection associated with the Cluster by setting its privateLinkServiceConnectionState.status to Rejected and providing a description that the last Pool was deleted. The HorizonDB private endpoint connection resources remain available for inspection and cleanup, and customer-owned Microsoft.Network/privateEndpoints resources are not deleted. The delete long-running operation completes only after all required private endpoint disconnections have completed.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-pool resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "start": {
      description:
        "Starts a stopped HorizonDB pool. Power operations are supported only at pool scope in this API version; there is no cluster-level start action. Start does not apply pending dynamic or static parameter changes; parameterGroup.syncStatus remains PendingReboot until a customer-initiated Restart. When the pool is already Ready, the operation succeeds as a true idempotent no-op and likewise leaves pending parameter changes pending. The operation is allowed when the pool has no allocated nodes. After the Pool is running, its Pool-scoped ReadOnly Endpoint routes only when at least one allocated node is not currently playing the read-write role. The request fails with 409 Conflict when another operation is in progress or the pool is in any other incompatible state.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description:
        "Stops a running HorizonDB pool and deallocates compute. Power operations are supported only at pool scope in this API version; there is no cluster-level stop action. Stop does not apply pending dynamic or static parameter changes; parameterGroup.syncStatus remains PendingReboot. A subsequent Start also preserves those pending changes. The operation succeeds as an idempotent no-op when the pool is already Stopped. It is allowed when the pool has no allocated nodes. The Pool-scoped ReadOnly Endpoint remains discoverable but has no routing destination while the Pool is Stopped. The request fails with 409 Conflict when another operation is in progress or the pool is in any other incompatible state.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "restart": {
      description:
        "Restarts the PostgreSQL container on all allocated nodes in a ready HorizonDB pool and applies pending dynamic and static parameter changes. This customer-initiated Restart is the only operation that applies static parameter changes or dynamic parameter changes requested with PendingReboot; Stop followed by Start and scheduled maintenance do not apply them. Power operations are supported only at pool scope in this API version; there is no cluster-level restart action. When the pool has no allocated nodes, the operation succeeds without restarting any nodes, pending changes are considered applied, parameterGroup.syncStatus becomes InSync, and the resulting configuration applies to nodes allocated later. The request fails with 409 Conflict when another operation is in progress or the pool is in any other incompatible state.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
  },
};
