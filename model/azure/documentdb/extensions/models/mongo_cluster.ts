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

// Auto-generated extension model for @swamp/azure/documentdb/mongo-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/mongoClusters.
 *
 * Represents a DocumentDB cluster resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters/{mongoClusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-02-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
      "2024-07-01",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters/{mongoClusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-02-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
      "2024-07-01",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters/{mongoClusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-02-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
      "2024-07-01",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters/{mongoClusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-02-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
      "2024-07-01",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-02-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
      "2024-07-01",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/mongoClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-02-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
      "2024-07-01",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
  },
  "listConnectionStrings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters/{mongoClusterName}/listConnectionStrings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-02-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
      "2024-07-01",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
  },
  "promote": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters/{mongoClusterName}/promote",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "promoteOption",
        "wire": "promoteOption",
      },
      {
        "arg": "mode",
        "wire": "mode",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-09-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-02-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
      "2024-07-01",
      "2024-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "mongoClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/mongoClusters/{mongoClusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mongoClusterName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-09-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-02-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
      "2024-07-01",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.replicaParameters",
        "2024-07-01",
        null,
      ],
      [
        "properties.administratorLogin",
        null,
        "2024-07-01",
      ],
      [
        "properties.administratorLoginPassword",
        null,
        "2024-07-01",
      ],
      [
        "properties.administrator",
        "2024-07-01",
        null,
      ],
      [
        "properties.nodeGroupSpecs",
        null,
        "2024-07-01",
      ],
      [
        "properties.highAvailability",
        "2024-07-01",
        null,
      ],
      [
        "properties.storage",
        "2024-07-01",
        null,
      ],
      [
        "properties.storage.type",
        "2025-09-01",
        null,
      ],
      [
        "properties.storage.iops",
        "2025-09-01",
        "2025-09-01",
      ],
      [
        "properties.storage.throughput",
        "2025-09-01",
        "2025-09-01",
      ],
      [
        "properties.sharding",
        "2024-07-01",
        null,
      ],
      [
        "properties.compute",
        "2024-07-01",
        null,
      ],
      [
        "properties.backup",
        "2024-07-01",
        null,
      ],
      [
        "properties.dataApi",
        "2025-09-01",
        null,
      ],
      [
        "properties.previewFeatures",
        "2024-07-01",
        null,
      ],
      [
        "properties.authConfig",
        "2025-09-01",
        null,
      ],
      [
        "properties.encryption",
        "2025-09-01",
        null,
      ],
      [
        "properties.networkBypassMode",
        "2026-06-01",
        null,
      ],
      [
        "properties.serviceManagedFailover",
        "2026-10-15-preview",
        null,
      ],
      [
        "identity",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MongoClusterRestoreParametersInput = z.object({
  "pointInTimeUTC": z.string().describe(
    "UTC point in time to restore a DocumentDB cluster",
  ).nullish(),
  "sourceResourceId": z.string().describe(
    "Resource ID to locate the source cluster to restore",
  ).nullish(),
});

const MongoClusterReplicaParametersInput = z.object({
  "sourceResourceId": z.string().describe(
    "The id of the replication source cluster.",
  ),
  "sourceLocation": z.string().describe("The location of the source cluster"),
});

const AdministratorPropertiesInput = z.object({
  "userName": z.string().describe("The administrator user name.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The administrator password.",
  ).nullish(),
});

const NodeGroupSpecInput = z.object({
  "sku": z.string().describe(
    "The resource sku for the node group. This defines the size of CPU and memory that is provisioned for each node. Example values: 'M30', 'M40'.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "The disk storage size for the node group in GB. Example values: 128, 256, 512, 1024.",
  ).nullish(),
  "enableHa": z.boolean().describe(
    "Whether high availability is enabled on the node group.",
  ).nullish(),
  "kind": z.string().describe(
    "The node type deployed in the node group. Known values: Shard.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "The number of nodes in the node group.",
  ).nullish(),
});

const HighAvailabilityPropertiesInput = z.object({
  "targetMode": z.string().describe(
    "The target high availability mode requested for the cluster. Known values: Disabled, SameZone, ZoneRedundantPreferred.",
  ).nullish(),
});

const StoragePropertiesInput = z.object({
  "sizeGb": z.number().int().describe(
    "The size of the data disk assigned to each server.",
  ).nullish(),
  "type": z.string().describe(
    "The type of storage to provision the cluster servers with. Defaults to 'PremiumSSDv2' when omitted during cluster creation. Omitting this property during an update leaves the storage type unchanged. Known values: PremiumSSD, PremiumSSDv2.",
  ).nullish(),
  "iops": z.number().int().describe(
    "The IOPs of the storage assigned to each server. Only applicable if the type is 'PremiumSSDv2'.",
  ).nullish(),
  "throughput": z.number().int().describe(
    "The throughput of the storage assigned to each server. Only applicable if the type is 'PremiumSSDv2'.",
  ).nullish(),
});

const ShardingPropertiesInput = z.object({
  "shardCount": z.number().int().describe(
    "Number of shards to provision on the cluster.",
  ).nullish(),
});

const ComputePropertiesInput = z.object({
  "tier": z.string().describe(
    "The compute tier to assign to the cluster, where each tier maps to a virtual-core and memory size. Example values: 'M30', 'M40'.",
  ).nullish(),
});

const BackupPropertiesInput = z.object({});

const DataApiPropertiesInput = z.object({
  "mode": z.string().describe(
    "The mode to indicate whether the Mongo Data API is enabled for a cluster. Known values: Enabled, Disabled.",
  ).nullish(),
});

const AuthConfigPropertiesInput = z.object({
  "allowedModes": z.array(z.string()).describe(
    "Allowed authentication modes for data access on the cluster.",
  ).nullish(),
});

const KeyEncryptionKeyIdentityInput = z.object({
  "identityType": z.string().describe(
    "The type of identity. Only 'UserAssignedIdentity' is supported. Known values: UserAssignedIdentity.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "The user assigned identity resource id.",
  ).nullish(),
});

const CustomerManagedKeyEncryptionPropertiesInput = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityInput.describe(
    "The identity used to access the key encryption key.",
  ).nullish(),
  "keyEncryptionKeyUrl": z.string().describe(
    "The URI of the key vault key used for encryption.",
  ).nullish(),
});

const EncryptionPropertiesInput = z.object({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionPropertiesInput
    .describe("Customer managed key encryption settings.").nullish(),
});

const ServiceManagedFailoverPropertiesInput = z.object({
  "mode": z.string().describe(
    "Whether service-managed failover is enabled for the cluster. Known values: Enabled, Disabled.",
  ).nullish(),
});

const MongoClusterPropertiesInput = z.object({
  "createMode": z.string().describe(
    "The mode to create a DocumentDB cluster. Known values: Default, PointInTimeRestore, GeoReplica, Replica. Set at create; cannot change.",
  ).nullish(),
  "restoreParameters": MongoClusterRestoreParametersInput.describe(
    "The parameters to create a point-in-time restore DocumentDB cluster. Set at create; cannot change.",
  ).nullish(),
  "replicaParameters": MongoClusterReplicaParametersInput.describe(
    "The parameters to create a replica DocumentDB cluster. Set at create; cannot change.",
  ).nullish(),
  "administratorLogin": z.string().describe(
    "The administrator's login for the DocumentDB cluster.",
  ).nullish(),
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator login.",
  ).nullish(),
  "administrator": AdministratorPropertiesInput.describe(
    "The local administrator properties for the DocumentDB cluster.",
  ).nullish(),
  "serverVersion": z.string().describe(
    "The Mongo DB server version. Defaults to the latest available version if not specified.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public endpoint access is allowed for this DocumentDB cluster. Known values: Enabled, Disabled.",
  ).nullish(),
  "nodeGroupSpecs": z.array(NodeGroupSpecInput).describe(
    "The list of node group specs in the cluster.",
  ).nullish(),
  "highAvailability": HighAvailabilityPropertiesInput.describe(
    "The high availability properties of the DocumentDB cluster.",
  ).nullish(),
  "storage": StoragePropertiesInput.describe(
    "The storage properties of the DocumentDB cluster.",
  ).nullish(),
  "sharding": ShardingPropertiesInput.describe(
    "The sharding properties of the DocumentDB cluster.",
  ).nullish(),
  "compute": ComputePropertiesInput.describe(
    "The compute properties of the DocumentDB cluster.",
  ).nullish(),
  "backup": BackupPropertiesInput.describe(
    "The backup properties of the DocumentDB cluster.",
  ).nullish(),
  "dataApi": DataApiPropertiesInput.describe(
    "The Data API properties of the DocumentDB cluster.",
  ).nullish(),
  "previewFeatures": z.array(z.string()).describe(
    "List of private endpoint connections.",
  ).nullish(),
  "authConfig": AuthConfigPropertiesInput.describe(
    "The authentication configuration for the cluster.",
  ).nullish(),
  "encryption": EncryptionPropertiesInput.describe(
    "The encryption configuration for the cluster. Depends on identity being configured.",
  ).nullish(),
  "networkBypassMode": z.string().describe(
    "The network bypass mode for the cluster. Setting to 'AzureCosmosDB' allows the Azure Cosmos DB service to bypass network restrictions. Known values: None, AzureCosmosDB.",
  ).nullish(),
  "serviceManagedFailover": ServiceManagedFailoverPropertiesInput.describe(
    "The service-managed failover configuration for the cluster.",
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

const MongoClusterRestoreParametersCreate: z.ZodType = z.object({
  "pointInTimeUTC": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
});

const MongoClusterReplicaParametersCreate: z.ZodType = z.object({
  "sourceResourceId": z.string().nullish(),
  "sourceLocation": z.string().nullish(),
});

const AdministratorPropertiesCreate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
});

const NodeGroupSpecCreate: z.ZodType = z.object({
  "sku": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "enableHa": z.boolean().nullish(),
  "kind": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
});

const HighAvailabilityPropertiesCreate: z.ZodType = z.object({
  "targetMode": z.string().nullish(),
});

const StoragePropertiesCreate: z.ZodType = z.object({
  "sizeGb": z.number().int().nullish(),
  "type": z.string().nullish(),
  "iops": z.number().int().nullish(),
  "throughput": z.number().int().nullish(),
});

const ShardingPropertiesCreate: z.ZodType = z.object({
  "shardCount": z.number().int().nullish(),
});

const ComputePropertiesCreate: z.ZodType = z.object({
  "tier": z.string().nullish(),
});

const BackupPropertiesCreate: z.ZodType = z.object({});

const DataApiPropertiesCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const AuthConfigPropertiesCreate: z.ZodType = z.object({
  "allowedModes": z.array(z.string()).nullish(),
});

const KeyEncryptionKeyIdentityCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const CustomerManagedKeyEncryptionPropertiesCreate: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityCreate.nullish(),
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const EncryptionPropertiesCreate: z.ZodType = z.object({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionPropertiesCreate
    .nullish(),
});

const ServiceManagedFailoverPropertiesCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const MongoClusterPropertiesCreate: z.ZodType = z.object({
  "createMode": z.string().nullish(),
  "restoreParameters": MongoClusterRestoreParametersCreate.nullish(),
  "replicaParameters": MongoClusterReplicaParametersCreate.nullish(),
  "administratorLogin": z.string().nullish(),
  "administratorLoginPassword": z.string().nullish(),
  "administrator": AdministratorPropertiesCreate.nullish(),
  "serverVersion": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "nodeGroupSpecs": z.array(NodeGroupSpecCreate).nullish(),
  "highAvailability": HighAvailabilityPropertiesCreate.nullish(),
  "storage": StoragePropertiesCreate.nullish(),
  "sharding": ShardingPropertiesCreate.nullish(),
  "compute": ComputePropertiesCreate.nullish(),
  "backup": BackupPropertiesCreate.nullish(),
  "dataApi": DataApiPropertiesCreate.nullish(),
  "previewFeatures": z.array(z.string()).nullish(),
  "authConfig": AuthConfigPropertiesCreate.nullish(),
  "encryption": EncryptionPropertiesCreate.nullish(),
  "networkBypassMode": z.string().nullish(),
  "serviceManagedFailover": ServiceManagedFailoverPropertiesCreate.nullish(),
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

const AdministratorPropertiesUpdate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
});

const NodeGroupSpecUpdate: z.ZodType = z.object({
  "sku": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "enableHa": z.boolean().nullish(),
  "kind": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
});

const HighAvailabilityPropertiesUpdate: z.ZodType = z.object({
  "targetMode": z.string().nullish(),
});

const StoragePropertiesUpdate: z.ZodType = z.object({
  "sizeGb": z.number().int().nullish(),
  "type": z.string().nullish(),
  "iops": z.number().int().nullish(),
  "throughput": z.number().int().nullish(),
});

const ShardingPropertiesUpdate: z.ZodType = z.object({
  "shardCount": z.number().int().nullish(),
});

const ComputePropertiesUpdate: z.ZodType = z.object({
  "tier": z.string().nullish(),
});

const BackupPropertiesUpdate: z.ZodType = z.object({});

const DataApiPropertiesUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const AuthConfigPropertiesUpdate: z.ZodType = z.object({
  "allowedModes": z.array(z.string()).nullish(),
});

const KeyEncryptionKeyIdentityUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const CustomerManagedKeyEncryptionPropertiesUpdate: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityUpdate.nullish(),
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const EncryptionPropertiesUpdate: z.ZodType = z.object({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionPropertiesUpdate
    .nullish(),
});

const ServiceManagedFailoverPropertiesUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "administratorLogin": z.string().nullish(),
  "administratorLoginPassword": z.string().nullish(),
  "administrator": AdministratorPropertiesUpdate.nullish(),
  "serverVersion": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "nodeGroupSpecs": z.array(NodeGroupSpecUpdate).nullish(),
  "highAvailability": HighAvailabilityPropertiesUpdate.nullish(),
  "storage": StoragePropertiesUpdate.nullish(),
  "sharding": ShardingPropertiesUpdate.nullish(),
  "compute": ComputePropertiesUpdate.nullish(),
  "backup": BackupPropertiesUpdate.nullish(),
  "dataApi": DataApiPropertiesUpdate.nullish(),
  "previewFeatures": z.array(z.string()).nullish(),
  "authConfig": AuthConfigPropertiesUpdate.nullish(),
  "encryption": EncryptionPropertiesUpdate.nullish(),
  "networkBypassMode": z.string().nullish(),
  "serviceManagedFailover": ServiceManagedFailoverPropertiesUpdate.nullish(),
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

const MongoClusterRestoreParameters = z.looseObject({
  "pointInTimeUTC": z.string().describe(
    "UTC point in time to restore a DocumentDB cluster",
  ).nullish(),
  "sourceResourceId": z.string().describe(
    "Resource ID to locate the source cluster to restore",
  ).nullish(),
});

const MongoClusterReplicaParameters = z.looseObject({
  "sourceResourceId": z.string().describe(
    "The id of the replication source cluster.",
  ).nullish(),
  "sourceLocation": z.string().describe("The location of the source cluster")
    .nullish(),
});

const AdministratorProperties = z.looseObject({
  "userName": z.string().describe("The administrator user name.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The administrator password.",
  ).nullish(),
});

const NodeGroupSpec = z.looseObject({
  "sku": z.string().describe(
    "The resource sku for the node group. This defines the size of CPU and memory that is provisioned for each node. Example values: 'M30', 'M40'.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "The disk storage size for the node group in GB. Example values: 128, 256, 512, 1024.",
  ).nullish(),
  "enableHa": z.boolean().describe(
    "Whether high availability is enabled on the node group.",
  ).nullish(),
  "kind": z.string().describe("The node type deployed in the node group.")
    .nullish(),
  "nodeCount": z.number().int().describe(
    "The number of nodes in the node group.",
  ).nullish(),
});

const HighAvailabilityProperties = z.looseObject({
  "targetMode": z.string().describe(
    "The target high availability mode requested for the cluster.",
  ).nullish(),
});

const StorageProperties = z.looseObject({
  "sizeGb": z.number().int().describe(
    "The size of the data disk assigned to each server.",
  ).nullish(),
  "type": z.string().describe(
    "The type of storage to provision the cluster servers with. Defaults to 'PremiumSSDv2' when omitted during cluster creation. Omitting this property during an update leaves the storage type unchanged.",
  ).nullish(),
  "iops": z.number().int().describe(
    "The IOPs of the storage assigned to each server. Only applicable if the type is 'PremiumSSDv2'.",
  ).nullish(),
  "throughput": z.number().int().describe(
    "The throughput of the storage assigned to each server. Only applicable if the type is 'PremiumSSDv2'.",
  ).nullish(),
});

const ShardingProperties = z.looseObject({
  "shardCount": z.number().int().describe(
    "Number of shards to provision on the cluster.",
  ).nullish(),
});

const ComputeProperties = z.looseObject({
  "tier": z.string().describe(
    "The compute tier to assign to the cluster, where each tier maps to a virtual-core and memory size. Example values: 'M30', 'M40'.",
  ).nullish(),
});

const BackupProperties = z.looseObject({
  "earliestRestoreTime": z.string().describe(
    "Earliest restore timestamp in UTC ISO8601 format.",
  ).nullish(),
});

const DataApiProperties = z.looseObject({
  "mode": z.string().describe(
    "The mode to indicate whether the Mongo Data API is enabled for a cluster.",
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

const ReplicationProperties = z.looseObject({
  "sourceResourceId": z.string().describe(
    "The resource id the source cluster for the replica cluster.",
  ).nullish(),
  "role": z.string().describe("The replication role of the cluster").nullish(),
  "replicationState": z.string().describe(
    "The replication link state of the replica cluster.",
  ).nullish(),
});

const AuthConfigProperties = z.looseObject({
  "allowedModes": z.array(z.string()).describe(
    "Allowed authentication modes for data access on the cluster.",
  ).nullish(),
});

const KeyEncryptionKeyIdentity = z.looseObject({
  "identityType": z.string().describe(
    "The type of identity. Only 'UserAssignedIdentity' is supported.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "The user assigned identity resource id.",
  ).nullish(),
});

const CustomerManagedKeyEncryptionProperties = z.looseObject({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentity.describe(
    "The identity used to access the key encryption key.",
  ).nullish(),
  "keyEncryptionKeyUrl": z.string().describe(
    "The URI of the key vault key used for encryption.",
  ).nullish(),
});

const EncryptionProperties = z.looseObject({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionProperties
    .describe("Customer managed key encryption settings.").nullish(),
});

const ServiceManagedFailoverProperties = z.looseObject({
  "mode": z.string().describe(
    "Whether service-managed failover is enabled for the cluster.",
  ).nullish(),
});

const MongoClusterProperties = z.looseObject({
  "createMode": z.string().describe("The mode to create a DocumentDB cluster.")
    .nullish(),
  "restoreParameters": MongoClusterRestoreParameters.describe(
    "The parameters to create a point-in-time restore DocumentDB cluster.",
  ).nullish(),
  "replicaParameters": MongoClusterReplicaParameters.describe(
    "The parameters to create a replica DocumentDB cluster.",
  ).nullish(),
  "administratorLogin": z.string().describe(
    "The administrator's login for the DocumentDB cluster.",
  ).nullish(),
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator login.",
  ).nullish(),
  "administrator": AdministratorProperties.describe(
    "The local administrator properties for the DocumentDB cluster.",
  ).nullish(),
  "serverVersion": z.string().describe(
    "The Mongo DB server version. Defaults to the latest available version if not specified.",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "The default mongo connection string for the cluster.",
  ).nullish(),
  "earliestRestoreTime": z.string().describe(
    "Earliest restore timestamp in UTC ISO8601 format.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("InProgress"),
    z.literal("Updating"),
    z.literal("Dropping"),
  ]).describe("The provisioning state of the DocumentDB cluster.").nullish(),
  "clusterStatus": z.string().describe("The status of the DocumentDB cluster.")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public endpoint access is allowed for this DocumentDB cluster.",
  ).nullish(),
  "nodeGroupSpecs": z.array(NodeGroupSpec).describe(
    "The list of node group specs in the cluster.",
  ).nullish(),
  "highAvailability": HighAvailabilityProperties.describe(
    "The high availability properties of the DocumentDB cluster.",
  ).nullish(),
  "storage": StorageProperties.describe(
    "The storage properties of the DocumentDB cluster.",
  ).nullish(),
  "sharding": ShardingProperties.describe(
    "The sharding properties of the DocumentDB cluster.",
  ).nullish(),
  "compute": ComputeProperties.describe(
    "The compute properties of the DocumentDB cluster.",
  ).nullish(),
  "backup": BackupProperties.describe(
    "The backup properties of the DocumentDB cluster.",
  ).nullish(),
  "dataApi": DataApiProperties.describe(
    "The Data API properties of the DocumentDB cluster.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections.",
  ).nullish(),
  "previewFeatures": z.array(z.string()).describe(
    "List of private endpoint connections.",
  ).nullish(),
  "replica": ReplicationProperties.describe(
    "The replication properties for the DocumentDB cluster",
  ).nullish(),
  "infrastructureVersion": z.string().describe(
    "The infrastructure version the cluster is provisioned on.",
  ).nullish(),
  "authConfig": AuthConfigProperties.describe(
    "The authentication configuration for the cluster.",
  ).nullish(),
  "encryption": EncryptionProperties.describe(
    "The encryption configuration for the cluster. Depends on identity being configured.",
  ).nullish(),
  "networkBypassMode": z.string().describe(
    "The network bypass mode for the cluster. Setting to 'AzureCosmosDB' allows the Azure Cosmos DB service to bypass network restrictions.",
  ).nullish(),
  "serviceManagedFailover": ServiceManagedFailoverProperties.describe(
    "The service-managed failover configuration for the cluster.",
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

const MongoCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the DocumentDB cluster.").nullish(),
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
  "properties": MongoClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MongoClusterPropertiesCreate.nullish(),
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
    "Name of the mongo-cluster (path parameter mongoClusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "createMode": z.string().describe(
      "The mode to create a DocumentDB cluster. Known values: Default, PointInTimeRestore, GeoReplica, Replica. Set at create; cannot change.",
    ).nullish(),
    "restoreParameters": MongoClusterRestoreParametersInput.describe(
      "The parameters to create a point-in-time restore DocumentDB cluster. Set at create; cannot change.",
    ).nullish(),
    "replicaParameters": MongoClusterReplicaParametersInput.describe(
      "The parameters to create a replica DocumentDB cluster. Set at create; cannot change.",
    ).nullish(),
    "administratorLogin": z.string().describe(
      "The administrator's login for the DocumentDB cluster.",
    ).nullish(),
    "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
      "The password of the administrator login.",
    ).nullish(),
    "administrator": AdministratorPropertiesInput.describe(
      "The local administrator properties for the DocumentDB cluster.",
    ).nullish(),
    "serverVersion": z.string().describe(
      "The Mongo DB server version. Defaults to the latest available version if not specified.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Whether or not public endpoint access is allowed for this DocumentDB cluster. Known values: Enabled, Disabled.",
    ).nullish(),
    "nodeGroupSpecs": z.array(NodeGroupSpecInput).describe(
      "The list of node group specs in the cluster.",
    ).nullish(),
    "highAvailability": HighAvailabilityPropertiesInput.describe(
      "The high availability properties of the DocumentDB cluster.",
    ).nullish(),
    "storage": StoragePropertiesInput.describe(
      "The storage properties of the DocumentDB cluster.",
    ).nullish(),
    "sharding": ShardingPropertiesInput.describe(
      "The sharding properties of the DocumentDB cluster.",
    ).nullish(),
    "compute": ComputePropertiesInput.describe(
      "The compute properties of the DocumentDB cluster.",
    ).nullish(),
    "backup": BackupPropertiesInput.describe(
      "The backup properties of the DocumentDB cluster.",
    ).nullish(),
    "dataApi": DataApiPropertiesInput.describe(
      "The Data API properties of the DocumentDB cluster.",
    ).nullish(),
    "previewFeatures": z.array(z.string()).describe(
      "List of private endpoint connections.",
    ).nullish(),
    "authConfig": AuthConfigPropertiesInput.describe(
      "The authentication configuration for the cluster.",
    ).nullish(),
    "encryption": EncryptionPropertiesInput.describe(
      "The encryption configuration for the cluster. Depends on identity being configured.",
    ).nullish(),
    "networkBypassMode": z.string().describe(
      "The network bypass mode for the cluster. Setting to 'AzureCosmosDB' allows the Azure Cosmos DB service to bypass network restrictions. Known values: None, AzureCosmosDB.",
    ).nullish(),
    "serviceManagedFailover": ServiceManagedFailoverPropertiesInput.describe(
      "The service-managed failover configuration for the cluster.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/mongoClusters. Registered at `@swamp/azure/documentdb/mongo-cluster`. */
export const model = {
  type: "@swamp/azure/documentdb/mongo-cluster",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.DocumentDB/mongoClusters as last read from Azure",
      schema: MongoCluster,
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
      description: "A mongo-cluster found by list, named from its ARM ID",
      schema: MongoCluster,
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
        "Create the mongo-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about a DocumentDB cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the mongo-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing DocumentDB cluster. The request body can contain one to many of the properties present in the normal DocumentDB cluster definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a DocumentDB cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List mongo-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "listConnectionStrings": {
      description:
        "List DocumentDB cluster connection strings. This includes the default connection string using SCRAM-SHA-256, as well as other connection strings supported by the cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listConnectionStrings"],
          "listConnectionStrings",
          args,
          false,
          "secretResult",
        ),
    },
    "promote": {
      description: "Promotes a replica DocumentDB cluster to a primary role.",
      arguments: z.object({
        "promoteOption": z.string().describe(
          "The promote option to apply to the operation. Known values: Forced, Planned.",
        ).nullish(),
        "mode": z.string().describe(
          "The mode to apply to the promote operation. Value is optional and default value is 'Switchover'. Known values: Switchover.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["promote"], "promote", args, true),
    },
  },
};
