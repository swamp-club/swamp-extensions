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

// Auto-generated extension model for @swamp/azure/operationalinsights/cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OperationalInsights/clusters.
 *
 * The top level Log Analytics cluster resource container.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2019-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/clusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2019-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2019-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2019-08-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/clusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2019-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.OperationalInsights/clusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2019-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "clusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/clusters/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
      "2019-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01",
        null,
      ],
      [
        "tags",
        "2020-08-01",
        null,
      ],
      [
        "location",
        "2020-08-01",
        null,
      ],
      [
        "properties",
        "2020-08-01",
        null,
      ],
      [
        "properties.isDoubleEncryptionEnabled",
        "2020-10-01",
        null,
      ],
      [
        "properties.isAvailabilityZonesEnabled",
        "2020-10-01",
        null,
      ],
      [
        "properties.billingType",
        "2020-10-01",
        null,
      ],
      [
        "properties.keyVaultProperties",
        "2020-08-01",
        null,
      ],
      [
        "properties.keyVaultProperties.keyVaultUri",
        "2020-08-01",
        null,
      ],
      [
        "properties.keyVaultProperties.keyName",
        "2020-08-01",
        null,
      ],
      [
        "properties.keyVaultProperties.keyVersion",
        "2020-08-01",
        null,
      ],
      [
        "properties.keyVaultProperties.keyRsaSize",
        "2020-10-01",
        null,
      ],
      [
        "properties.associatedWorkspaces",
        "2020-10-01",
        null,
      ],
      [
        "properties.capacityReservationProperties",
        "2020-10-01",
        null,
      ],
      [
        "properties.replication",
        "2025-02-01",
        null,
      ],
      [
        "properties.replication.location",
        "2025-02-01",
        null,
      ],
      [
        "properties.replication.enabled",
        "2025-02-01",
        null,
      ],
      [
        "properties.replication.isAvailabilityZonesEnabled",
        "2025-02-01",
        null,
      ],
      [
        "identity",
        "2020-08-01",
        null,
      ],
      [
        "identity.type",
        "2020-08-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2020-10-01",
        null,
      ],
      [
        "sku",
        "2020-08-01",
        null,
      ],
      [
        "sku.capacity",
        "2020-08-01",
        null,
      ],
      [
        "sku.name",
        "2020-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyVaultPropertiesInput = z.object({
  "keyVaultUri": z.string().describe(
    "The Key Vault uri which holds they key associated with the Log Analytics cluster.",
  ).nullish(),
  "keyName": z.string().describe(
    "The name of the key associated with the Log Analytics cluster.",
  ).nullish(),
  "keyVersion": z.string().describe(
    "The version of the key associated with the Log Analytics cluster.",
  ).nullish(),
  "keyRsaSize": z.number().int().describe("Selected key minimum required size.")
    .nullish(),
});

const AssociatedWorkspaceInput = z.object({});

const CapacityReservationPropertiesInput = z.object({});

const ClusterReplicationPropertiesInput = z.object({
  "location": z.string().describe(
    "The secondary location of the replication. If replication is being enabled, enabled must be provided. Set at create; cannot change.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specifies whether the replication is enabled or not. When true the cluster is replicate to the specified location.",
  ).nullish(),
  "isAvailabilityZonesEnabled": z.boolean().describe(
    "Should enable AvailabilityZones for the given replicated cluster",
  ).nullish(),
});

const ClusterPropertiesInput = z.object({
  "isDoubleEncryptionEnabled": z.boolean().describe(
    "Configures whether cluster will use double encryption. This Property can not be modified after cluster creation. Default value is 'true' Set at create; cannot change.",
  ).nullish(),
  "isAvailabilityZonesEnabled": z.boolean().describe(
    "Sets whether the cluster will support availability zones. This can be set as true only in regions where Azure Data Explorer support Availability Zones. This Property can not be modified after cluster creation. Default value is 'true' if region supports Availability Zones.",
  ).nullish(),
  "billingType": z.string().describe(
    "The cluster's billing type. Known values: Cluster, Workspaces.",
  ).nullish(),
  "keyVaultProperties": KeyVaultPropertiesInput.describe(
    "The associated key properties.",
  ).nullish(),
  "associatedWorkspaces": z.array(AssociatedWorkspaceInput).describe(
    "The list of Log Analytics workspaces associated with the cluster",
  ).nullish(),
  "capacityReservationProperties": CapacityReservationPropertiesInput.describe(
    "Additional properties for capacity reservation",
  ).nullish(),
  "replication": ClusterReplicationPropertiesInput.describe(
    "Cluster's replication properties.",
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

const ClusterSkuInput = z.object({
  "capacity": z.number().int().nullable().describe(
    "The capacity reservation level in Gigabytes for this cluster.",
  ).nullish(),
  "name": z.string().describe(
    "The SKU (tier) of a cluster. Known values: CapacityReservation.",
  ).nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyVaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyRsaSize": z.number().int().nullish(),
});

const AssociatedWorkspaceCreate: z.ZodType = z.object({});

const CapacityReservationPropertiesCreate: z.ZodType = z.object({});

const ClusterReplicationPropertiesCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "isAvailabilityZonesEnabled": z.boolean().nullish(),
});

const ClusterPropertiesCreate: z.ZodType = z.object({
  "isDoubleEncryptionEnabled": z.boolean().nullish(),
  "isAvailabilityZonesEnabled": z.boolean().nullish(),
  "billingType": z.string().nullish(),
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
  "associatedWorkspaces": z.array(AssociatedWorkspaceCreate).nullish(),
  "capacityReservationProperties": CapacityReservationPropertiesCreate
    .nullish(),
  "replication": ClusterReplicationPropertiesCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const ClusterSkuCreate: z.ZodType = z.object({
  "capacity": z.number().int().nullable().nullish(),
  "name": z.string().nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyVaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyRsaSize": z.number().int().nullish(),
});

const ClusterPatchPropertiesUpdate: z.ZodType = z.object({
  "keyVaultProperties": KeyVaultPropertiesUpdate.nullish(),
  "billingType": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const ClusterSkuUpdate: z.ZodType = z.object({
  "capacity": z.number().int().nullable().nullish(),
  "name": z.string().nullish(),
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

const KeyVaultProperties = z.looseObject({
  "keyVaultUri": z.string().describe(
    "The Key Vault uri which holds they key associated with the Log Analytics cluster.",
  ).nullish(),
  "keyName": z.string().describe(
    "The name of the key associated with the Log Analytics cluster.",
  ).nullish(),
  "keyVersion": z.string().describe(
    "The version of the key associated with the Log Analytics cluster.",
  ).nullish(),
  "keyRsaSize": z.number().int().describe("Selected key minimum required size.")
    .nullish(),
});

const AssociatedWorkspace = z.looseObject({
  "workspaceId": z.string().describe("Associated workspace immutable id.")
    .nullish(),
  "workspaceName": z.string().describe("Associated workspace resource name.")
    .nullish(),
  "resourceId": z.string().describe(
    "Associated workspace arm resource id, in the form of: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}.",
  ).nullish(),
  "associateDate": z.string().describe("The time of workspace association.")
    .nullish(),
});

const CapacityReservationProperties = z.looseObject({
  "lastSkuUpdate": z.string().describe("The last time Sku was updated.")
    .nullish(),
  "minCapacity": z.number().int().describe(
    "Minimum CapacityReservation value in Gigabytes.",
  ).nullish(),
});

const ClusterReplicationProperties = z.looseObject({
  "location": z.string().describe(
    "The secondary location of the replication. If replication is being enabled, enabled must be provided.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specifies whether the replication is enabled or not. When true the cluster is replicate to the specified location.",
  ).nullish(),
  "isAvailabilityZonesEnabled": z.boolean().describe(
    "Should enable AvailabilityZones for the given replicated cluster",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the cluster replication.",
  ).nullish(),
  "createdDate": z.string().describe("The cluster's replication creation time")
    .nullish(),
  "lastModifiedDate": z.string().describe(
    "The last time the cluster's replication was updated.",
  ).nullish(),
});

const ClusterProperties = z.looseObject({
  "clusterId": z.string().describe("The ID associated with the cluster.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the cluster.",
  ).nullish(),
  "isDoubleEncryptionEnabled": z.boolean().describe(
    "Configures whether cluster will use double encryption. This Property can not be modified after cluster creation. Default value is 'true'",
  ).nullish(),
  "isAvailabilityZonesEnabled": z.boolean().describe(
    "Sets whether the cluster will support availability zones. This can be set as true only in regions where Azure Data Explorer support Availability Zones. This Property can not be modified after cluster creation. Default value is 'true' if region supports Availability Zones.",
  ).nullish(),
  "billingType": z.string().describe("The cluster's billing type.").nullish(),
  "keyVaultProperties": KeyVaultProperties.describe(
    "The associated key properties.",
  ).nullish(),
  "lastModifiedDate": z.string().describe(
    "The last time the cluster was updated.",
  ).nullish(),
  "createdDate": z.string().describe("The cluster creation time").nullish(),
  "associatedWorkspaces": z.array(AssociatedWorkspace).describe(
    "The list of Log Analytics workspaces associated with the cluster",
  ).nullish(),
  "capacityReservationProperties": CapacityReservationProperties.describe(
    "Additional properties for capacity reservation",
  ).nullish(),
  "replication": ClusterReplicationProperties.describe(
    "Cluster's replication properties.",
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

const ClusterSku = z.looseObject({
  "capacity": z.number().int().nullable().describe(
    "The capacity reservation level in Gigabytes for this cluster.",
  ).nullish(),
  "name": z.string().describe("The SKU (tier) of a cluster.").nullish(),
});

const Cluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Log Analytics Cluster.").nullish(),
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
  "properties": ClusterProperties.describe("Log Analytics cluster properties.")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "sku": ClusterSku.describe("The sku properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ClusterPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "sku": ClusterSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ClusterPatchPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "sku": ClusterSkuUpdate.nullish(),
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
    "Name of the cluster (path parameter clusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "isDoubleEncryptionEnabled": z.boolean().describe(
      "Configures whether cluster will use double encryption. This Property can not be modified after cluster creation. Default value is 'true' Set at create; cannot change.",
    ).nullish(),
    "isAvailabilityZonesEnabled": z.boolean().describe(
      "Sets whether the cluster will support availability zones. This can be set as true only in regions where Azure Data Explorer support Availability Zones. This Property can not be modified after cluster creation. Default value is 'true' if region supports Availability Zones.",
    ).nullish(),
    "billingType": z.string().describe(
      "The cluster's billing type. Known values: Cluster, Workspaces.",
    ).nullish(),
    "keyVaultProperties": KeyVaultPropertiesInput.describe(
      "The associated key properties.",
    ).nullish(),
    "associatedWorkspaces": z.array(AssociatedWorkspaceInput).describe(
      "The list of Log Analytics workspaces associated with the cluster",
    ).nullish(),
    "capacityReservationProperties": CapacityReservationPropertiesInput
      .describe("Additional properties for capacity reservation").nullish(),
    "replication": ClusterReplicationPropertiesInput.describe(
      "Cluster's replication properties.",
    ).nullish(),
  }).describe("Log Analytics cluster properties.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "sku": ClusterSkuInput.describe("The sku properties.").nullish(),
});

/** Swamp extension model for Microsoft.OperationalInsights/clusters. Registered at `@swamp/azure/operationalinsights/cluster`. */
export const model = {
  type: "@swamp/azure/operationalinsights/cluster",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.OperationalInsights/clusters as last read from Azure",
      schema: Cluster,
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
      description: "A cluster found by list, named from its ARM ID",
      schema: Cluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Log Analytics cluster instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a Log Analytics cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a cluster instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
  },
};
