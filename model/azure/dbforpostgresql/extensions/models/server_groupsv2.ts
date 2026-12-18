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

// Auto-generated extension model for @swamp/azure/dbforpostgresql/server-groupsv2
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DBforPostgreSQL/serverGroupsv2.
 *
 * Represents a cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
  },
  "promoteReadReplica": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2/{clusterName}/promote",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "enableGeoBackup",
        "wire": "enableGeoBackup",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-02-preview",
      "2022-11-08",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2/{clusterName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2/{clusterName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2/{clusterName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "serverGroupsv2",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
    },
    "knownApiVersions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-03-02-preview",
        null,
      ],
      [
        "tags",
        "2022-11-08",
        null,
      ],
      [
        "location",
        "2022-11-08",
        null,
      ],
      [
        "properties",
        "2022-11-08",
        null,
      ],
      [
        "properties.administratorLoginPassword",
        "2022-11-08",
        null,
      ],
      [
        "properties.dataEncryption",
        "2023-03-02-preview",
        null,
      ],
      [
        "properties.dataEncryption.primaryKeyUri",
        "2023-03-02-preview",
        null,
      ],
      [
        "properties.dataEncryption.primaryUserAssignedIdentityId",
        "2023-03-02-preview",
        null,
      ],
      [
        "properties.dataEncryption.type",
        "2023-03-02-preview",
        null,
      ],
      [
        "properties.postgresqlVersion",
        "2022-11-08",
        null,
      ],
      [
        "properties.citusVersion",
        "2022-11-08",
        null,
      ],
      [
        "properties.maintenanceWindow",
        "2022-11-08",
        null,
      ],
      [
        "properties.maintenanceWindow.customWindow",
        "2022-11-08",
        null,
      ],
      [
        "properties.maintenanceWindow.startHour",
        "2022-11-08",
        null,
      ],
      [
        "properties.maintenanceWindow.startMinute",
        "2022-11-08",
        null,
      ],
      [
        "properties.maintenanceWindow.dayOfWeek",
        "2022-11-08",
        null,
      ],
      [
        "properties.preferredPrimaryZone",
        "2022-11-08",
        null,
      ],
      [
        "properties.enableShardsOnCoordinator",
        "2022-11-08",
        null,
      ],
      [
        "properties.enableHa",
        "2022-11-08",
        null,
      ],
      [
        "properties.coordinatorServerEdition",
        "2022-11-08",
        null,
      ],
      [
        "properties.coordinatorStorageQuotaInMb",
        "2022-11-08",
        null,
      ],
      [
        "properties.coordinatorVCores",
        "2022-11-08",
        null,
      ],
      [
        "properties.coordinatorEnablePublicIpAccess",
        "2022-11-08",
        null,
      ],
      [
        "properties.nodeServerEdition",
        "2022-11-08",
        null,
      ],
      [
        "properties.nodeCount",
        "2022-11-08",
        null,
      ],
      [
        "properties.nodeStorageQuotaInMb",
        "2022-11-08",
        null,
      ],
      [
        "properties.nodeVCores",
        "2022-11-08",
        null,
      ],
      [
        "properties.nodeEnablePublicIpAccess",
        "2022-11-08",
        null,
      ],
      [
        "properties.sourceResourceId",
        "2022-11-08",
        null,
      ],
      [
        "properties.sourceLocation",
        "2022-11-08",
        null,
      ],
      [
        "properties.pointInTimeUTC",
        "2022-11-08",
        null,
      ],
      [
        "properties.databaseName",
        "2023-03-02-preview",
        null,
      ],
      [
        "properties.enableGeoBackup",
        "2023-03-02-preview",
        null,
      ],
      [
        "properties.authConfig",
        "2023-03-02-preview",
        null,
      ],
      [
        "properties.authConfig.activeDirectoryAuth",
        "2023-03-02-preview",
        null,
      ],
      [
        "properties.authConfig.passwordAuth",
        "2023-03-02-preview",
        null,
      ],
      [
        "identity",
        "2023-03-02-preview",
        null,
      ],
      [
        "identity.type",
        "2023-03-02-preview",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-03-02-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DataEncryptionInput = z.object({
  "primaryKeyUri": z.string().describe(
    "URI for the key in keyvault for data encryption of the primary server.",
  ).nullish(),
  "primaryUserAssignedIdentityId": z.string().describe(
    "Resource Id for the User assigned identity to be used for data encryption of the primary server.",
  ).nullish(),
  "type": z.string().describe("Known values: AzureKeyVault, SystemAssigned.")
    .nullish(),
});

const MaintenanceWindowInput = z.object({
  "customWindow": z.string().describe(
    "Indicates whether custom maintenance window is enabled or not.",
  ).nullish(),
  "startHour": z.number().int().describe(
    "Start hour within preferred day of the week for maintenance window.",
  ).nullish(),
  "startMinute": z.number().int().describe(
    "Start minute within the start hour for maintenance window.",
  ).nullish(),
  "dayOfWeek": z.number().int().describe(
    "Preferred day of the week for maintenance window.",
  ).nullish(),
});

const AuthConfigInput = z.object({
  "activeDirectoryAuth": z.string().describe("Known values: enabled, disabled.")
    .nullish(),
  "passwordAuth": z.string().describe("Known values: enabled, disabled.")
    .nullish(),
});

const ClusterPropertiesInput = z.object({
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator login. Required for creation.",
  ).nullish(),
  "dataEncryption": DataEncryptionInput.describe(
    "The data encryption properties of a cluster.",
  ).nullish(),
  "postgresqlVersion": z.string().describe(
    "The major PostgreSQL version on all cluster servers.",
  ).nullish(),
  "citusVersion": z.string().describe(
    "The Citus extension version on all cluster servers.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindowInput.describe(
    "Maintenance window of a cluster.",
  ).nullish(),
  "preferredPrimaryZone": z.string().describe(
    "Preferred primary availability zone (AZ) for all cluster servers.",
  ).nullish(),
  "enableShardsOnCoordinator": z.boolean().describe(
    "If distributed tables are placed on coordinator or not. Should be set to 'true' on single node clusters. Requires shard rebalancing after value is changed.",
  ).nullish(),
  "enableHa": z.boolean().describe(
    "If high availability (HA) is enabled or not for the cluster.",
  ).nullish(),
  "coordinatorServerEdition": z.string().describe(
    "The edition of a coordinator server (default: GeneralPurpose). Required for creation.",
  ).nullish(),
  "coordinatorStorageQuotaInMb": z.number().int().describe(
    "The storage of a server in MB. Required for creation. See https://learn.microsoft.com/azure/cosmos-db/postgresql/resources-compute for more information.",
  ).nullish(),
  "coordinatorVCores": z.number().int().describe(
    "The vCores count of a server (max: 96). Required for creation. See https://learn.microsoft.com/azure/cosmos-db/postgresql/resources-compute for more information.",
  ).nullish(),
  "coordinatorEnablePublicIpAccess": z.boolean().describe(
    "If public access is enabled on coordinator.",
  ).nullish(),
  "nodeServerEdition": z.string().describe(
    "The edition of a node server (default: MemoryOptimized).",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "Worker node count of the cluster. When node count is 0, it represents a single node configuration with the ability to create distributed tables on that node. 2 or more worker nodes represent multi-node configuration. Node count value cannot be 1. Required for creation.",
  ).nullish(),
  "nodeStorageQuotaInMb": z.number().int().describe(
    "The storage in MB on each worker node. See https://learn.microsoft.com/azure/cosmos-db/postgresql/resources-compute for more information.",
  ).nullish(),
  "nodeVCores": z.number().int().describe(
    "The compute in vCores on each worker node (max: 104). See https://learn.microsoft.com/azure/cosmos-db/postgresql/resources-compute for more information.",
  ).nullish(),
  "nodeEnablePublicIpAccess": z.boolean().describe(
    "If public access is enabled on worker nodes.",
  ).nullish(),
  "sourceResourceId": z.string().describe(
    "The resource id of source cluster for read replica clusters.",
  ).nullish(),
  "sourceLocation": z.string().describe(
    "The Azure region of source cluster for read replica clusters.",
  ).nullish(),
  "pointInTimeUTC": z.string().describe(
    "Date and time in UTC (ISO8601 format) for cluster restore.",
  ).nullish(),
  "databaseName": z.string().describe(
    "The database name of the cluster. Only one database per cluster is supported.",
  ).nullish(),
  "enableGeoBackup": z.boolean().describe(
    "If cluster backup is stored in another Azure region in addition to the copy of the backup stored in the cluster's region. Enabled only at the time of cluster creation.",
  ).nullish(),
  "authConfig": AuthConfigInput.describe(
    "Authentication configuration of a cluster.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const IdentityPropertiesInput = z.object({
  "type": z.string().describe("Known values: UserAssigned, SystemAssigned.")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const DataEncryptionCreate: z.ZodType = z.object({
  "primaryKeyUri": z.string().nullish(),
  "primaryUserAssignedIdentityId": z.string().nullish(),
  "type": z.string().nullish(),
});

const MaintenanceWindowCreate: z.ZodType = z.object({
  "customWindow": z.string().nullish(),
  "startHour": z.number().int().nullish(),
  "startMinute": z.number().int().nullish(),
  "dayOfWeek": z.number().int().nullish(),
});

const AuthConfigCreate: z.ZodType = z.object({
  "activeDirectoryAuth": z.string().nullish(),
  "passwordAuth": z.string().nullish(),
});

const ClusterPropertiesCreate: z.ZodType = z.object({
  "administratorLoginPassword": z.string().nullish(),
  "dataEncryption": DataEncryptionCreate.nullish(),
  "postgresqlVersion": z.string().nullish(),
  "citusVersion": z.string().nullish(),
  "maintenanceWindow": MaintenanceWindowCreate.nullish(),
  "preferredPrimaryZone": z.string().nullish(),
  "enableShardsOnCoordinator": z.boolean().nullish(),
  "enableHa": z.boolean().nullish(),
  "coordinatorServerEdition": z.string().nullish(),
  "coordinatorStorageQuotaInMb": z.number().int().nullish(),
  "coordinatorVCores": z.number().int().nullish(),
  "coordinatorEnablePublicIpAccess": z.boolean().nullish(),
  "nodeServerEdition": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
  "nodeStorageQuotaInMb": z.number().int().nullish(),
  "nodeVCores": z.number().int().nullish(),
  "nodeEnablePublicIpAccess": z.boolean().nullish(),
  "sourceResourceId": z.string().nullish(),
  "sourceLocation": z.string().nullish(),
  "pointInTimeUTC": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "enableGeoBackup": z.boolean().nullish(),
  "authConfig": AuthConfigCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const IdentityPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const MaintenanceWindowUpdate: z.ZodType = z.object({
  "customWindow": z.string().nullish(),
  "startHour": z.number().int().nullish(),
  "startMinute": z.number().int().nullish(),
  "dayOfWeek": z.number().int().nullish(),
});

const ClusterPropertiesForUpdateUpdate: z.ZodType = z.object({
  "administratorLoginPassword": z.string().nullish(),
  "postgresqlVersion": z.string().nullish(),
  "citusVersion": z.string().nullish(),
  "enableShardsOnCoordinator": z.boolean().nullish(),
  "enableHa": z.boolean().nullish(),
  "preferredPrimaryZone": z.string().nullish(),
  "coordinatorServerEdition": z.string().nullish(),
  "coordinatorStorageQuotaInMb": z.number().int().nullish(),
  "coordinatorVCores": z.number().int().nullish(),
  "coordinatorEnablePublicIpAccess": z.boolean().nullish(),
  "nodeServerEdition": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
  "nodeStorageQuotaInMb": z.number().int().nullish(),
  "nodeVCores": z.number().int().nullish(),
  "maintenanceWindow": MaintenanceWindowUpdate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const IdentityPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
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

const DataEncryption = z.looseObject({
  "primaryKeyUri": z.string().describe(
    "URI for the key in keyvault for data encryption of the primary server.",
  ).nullish(),
  "primaryUserAssignedIdentityId": z.string().describe(
    "Resource Id for the User assigned identity to be used for data encryption of the primary server.",
  ).nullish(),
  "type": z.string().nullish(),
});

const MaintenanceWindow = z.looseObject({
  "customWindow": z.string().describe(
    "Indicates whether custom maintenance window is enabled or not.",
  ).nullish(),
  "startHour": z.number().int().describe(
    "Start hour within preferred day of the week for maintenance window.",
  ).nullish(),
  "startMinute": z.number().int().describe(
    "Start minute within the start hour for maintenance window.",
  ).nullish(),
  "dayOfWeek": z.number().int().describe(
    "Preferred day of the week for maintenance window.",
  ).nullish(),
});

const ServerNameItem = z.looseObject({
  "name": z.string().describe("The name of a server.").nullish(),
  "fullyQualifiedDomainName": z.string().describe(
    "The fully qualified domain name of a server.",
  ).nullish(),
});

const PrivateEndpointProperty = z.looseObject({
  "id": z.string().describe("Resource id of the private endpoint.").nullish(),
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

const PrivateEndpointConnectionSimpleProperties = z.looseObject({
  "privateEndpoint": PrivateEndpointProperty.describe(
    "Private endpoint which the connection belongs to.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "Group ids of the private endpoint connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
});

const SimplePrivateEndpointConnection = z.looseObject({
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
  "properties": PrivateEndpointConnectionSimpleProperties.describe(
    "Properties of the private endpoint connection.",
  ).nullish(),
});

const AuthConfig = z.looseObject({
  "activeDirectoryAuth": z.string().nullish(),
  "passwordAuth": z.string().nullish(),
});

const ClusterProperties = z.looseObject({
  "aadAuthEnabled": z.string().describe(
    "Indicates whether the cluster was created using AAD authentication.",
  ).nullish(),
  "administratorLogin": z.string().describe(
    "The administrator's login name of the servers in the cluster.",
  ).nullish(),
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator login. Required for creation.",
  ).nullish(),
  "dataEncryption": DataEncryption.describe(
    "The data encryption properties of a cluster.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the cluster")
    .nullish(),
  "state": z.string().describe(
    "A state of a cluster/server that is visible to user.",
  ).nullish(),
  "postgresqlVersion": z.string().describe(
    "The major PostgreSQL version on all cluster servers.",
  ).nullish(),
  "citusVersion": z.string().describe(
    "The Citus extension version on all cluster servers.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindow.describe(
    "Maintenance window of a cluster.",
  ).nullish(),
  "preferredPrimaryZone": z.string().describe(
    "Preferred primary availability zone (AZ) for all cluster servers.",
  ).nullish(),
  "enableShardsOnCoordinator": z.boolean().describe(
    "If distributed tables are placed on coordinator or not. Should be set to 'true' on single node clusters. Requires shard rebalancing after value is changed.",
  ).nullish(),
  "enableHa": z.boolean().describe(
    "If high availability (HA) is enabled or not for the cluster.",
  ).nullish(),
  "coordinatorServerEdition": z.string().describe(
    "The edition of a coordinator server (default: GeneralPurpose). Required for creation.",
  ).nullish(),
  "coordinatorStorageQuotaInMb": z.number().int().describe(
    "The storage of a server in MB. Required for creation. See https://learn.microsoft.com/azure/cosmos-db/postgresql/resources-compute for more information.",
  ).nullish(),
  "coordinatorVCores": z.number().int().describe(
    "The vCores count of a server (max: 96). Required for creation. See https://learn.microsoft.com/azure/cosmos-db/postgresql/resources-compute for more information.",
  ).nullish(),
  "coordinatorEnablePublicIpAccess": z.boolean().describe(
    "If public access is enabled on coordinator.",
  ).nullish(),
  "nodeServerEdition": z.string().describe(
    "The edition of a node server (default: MemoryOptimized).",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "Worker node count of the cluster. When node count is 0, it represents a single node configuration with the ability to create distributed tables on that node. 2 or more worker nodes represent multi-node configuration. Node count value cannot be 1. Required for creation.",
  ).nullish(),
  "nodeStorageQuotaInMb": z.number().int().describe(
    "The storage in MB on each worker node. See https://learn.microsoft.com/azure/cosmos-db/postgresql/resources-compute for more information.",
  ).nullish(),
  "nodeVCores": z.number().int().describe(
    "The compute in vCores on each worker node (max: 104). See https://learn.microsoft.com/azure/cosmos-db/postgresql/resources-compute for more information.",
  ).nullish(),
  "nodeEnablePublicIpAccess": z.boolean().describe(
    "If public access is enabled on worker nodes.",
  ).nullish(),
  "serverNames": z.array(ServerNameItem).describe(
    "The list of server names in the cluster",
  ).nullish(),
  "sourceResourceId": z.string().describe(
    "The resource id of source cluster for read replica clusters.",
  ).nullish(),
  "sourceLocation": z.string().describe(
    "The Azure region of source cluster for read replica clusters.",
  ).nullish(),
  "passwordEnabled": z.string().describe(
    "Indicates whether the cluster was created with a password or using AAD authentication.",
  ).nullish(),
  "pointInTimeUTC": z.string().describe(
    "Date and time in UTC (ISO8601 format) for cluster restore.",
  ).nullish(),
  "readReplicas": z.array(z.string()).describe(
    "The array of read replica clusters.",
  ).nullish(),
  "earliestRestoreTime": z.string().describe(
    "The earliest restore point time (ISO8601 format) for the cluster.",
  ).nullish(),
  "privateEndpointConnections": z.array(SimplePrivateEndpointConnection)
    .describe("The private endpoint connections for a cluster.").nullish(),
  "databaseName": z.string().describe(
    "The database name of the cluster. Only one database per cluster is supported.",
  ).nullish(),
  "enableGeoBackup": z.boolean().describe(
    "If cluster backup is stored in another Azure region in addition to the copy of the backup stored in the cluster's region. Enabled only at the time of cluster creation.",
  ).nullish(),
  "authConfig": AuthConfig.describe(
    "Authentication configuration of a cluster.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const IdentityProperties = z.looseObject({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const Cluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cluster.").nullish(),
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
  "properties": ClusterProperties.describe("Properties of the cluster.")
    .nullish(),
  "identity": IdentityProperties.describe(
    "Describes the identity of the cluster.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ClusterPropertiesCreate.nullish(),
  "identity": IdentityPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ClusterPropertiesForUpdateUpdate.nullish(),
  "identity": IdentityPropertiesUpdate.nullish(),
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
    "Name of the server-groupsv2 (path parameter clusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
      "The password of the administrator login. Required for creation.",
    ).nullish(),
    "dataEncryption": DataEncryptionInput.describe(
      "The data encryption properties of a cluster.",
    ).nullish(),
    "postgresqlVersion": z.string().describe(
      "The major PostgreSQL version on all cluster servers.",
    ).nullish(),
    "citusVersion": z.string().describe(
      "The Citus extension version on all cluster servers.",
    ).nullish(),
    "maintenanceWindow": MaintenanceWindowInput.describe(
      "Maintenance window of a cluster.",
    ).nullish(),
    "preferredPrimaryZone": z.string().describe(
      "Preferred primary availability zone (AZ) for all cluster servers.",
    ).nullish(),
    "enableShardsOnCoordinator": z.boolean().describe(
      "If distributed tables are placed on coordinator or not. Should be set to 'true' on single node clusters. Requires shard rebalancing after value is changed.",
    ).nullish(),
    "enableHa": z.boolean().describe(
      "If high availability (HA) is enabled or not for the cluster.",
    ).nullish(),
    "coordinatorServerEdition": z.string().describe(
      "The edition of a coordinator server (default: GeneralPurpose). Required for creation.",
    ).nullish(),
    "coordinatorStorageQuotaInMb": z.number().int().describe(
      "The storage of a server in MB. Required for creation. See https://learn.microsoft.com/azure/cosmos-db/postgresql/resources-compute for more information.",
    ).nullish(),
    "coordinatorVCores": z.number().int().describe(
      "The vCores count of a server (max: 96). Required for creation. See https://learn.microsoft.com/azure/cosmos-db/postgresql/resources-compute for more information.",
    ).nullish(),
    "coordinatorEnablePublicIpAccess": z.boolean().describe(
      "If public access is enabled on coordinator.",
    ).nullish(),
    "nodeServerEdition": z.string().describe(
      "The edition of a node server (default: MemoryOptimized).",
    ).nullish(),
    "nodeCount": z.number().int().describe(
      "Worker node count of the cluster. When node count is 0, it represents a single node configuration with the ability to create distributed tables on that node. 2 or more worker nodes represent multi-node configuration. Node count value cannot be 1. Required for creation.",
    ).nullish(),
    "nodeStorageQuotaInMb": z.number().int().describe(
      "The storage in MB on each worker node. See https://learn.microsoft.com/azure/cosmos-db/postgresql/resources-compute for more information.",
    ).nullish(),
    "nodeVCores": z.number().int().describe(
      "The compute in vCores on each worker node (max: 104). See https://learn.microsoft.com/azure/cosmos-db/postgresql/resources-compute for more information.",
    ).nullish(),
    "nodeEnablePublicIpAccess": z.boolean().describe(
      "If public access is enabled on worker nodes.",
    ).nullish(),
    "sourceResourceId": z.string().describe(
      "The resource id of source cluster for read replica clusters.",
    ).nullish(),
    "sourceLocation": z.string().describe(
      "The Azure region of source cluster for read replica clusters.",
    ).nullish(),
    "pointInTimeUTC": z.string().describe(
      "Date and time in UTC (ISO8601 format) for cluster restore.",
    ).nullish(),
    "databaseName": z.string().describe(
      "The database name of the cluster. Only one database per cluster is supported.",
    ).nullish(),
    "enableGeoBackup": z.boolean().describe(
      "If cluster backup is stored in another Azure region in addition to the copy of the backup stored in the cluster's region. Enabled only at the time of cluster creation.",
    ).nullish(),
    "authConfig": AuthConfigInput.describe(
      "Authentication configuration of a cluster.",
    ).nullish(),
  }).describe("Properties of the cluster.").nullish(),
  "identity": IdentityPropertiesInput.describe(
    "Describes the identity of the cluster.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DBforPostgreSQL/serverGroupsv2. Registered at `@swamp/azure/dbforpostgresql/server-groupsv2`. */
export const model = {
  type: "@swamp/azure/dbforpostgresql/server-groupsv2",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DBforPostgreSQL/serverGroupsv2 as last read from Azure",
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
      description: "A server-groupsv2 found by list, named from its ARM ID",
      schema: Cluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the server-groupsv2, or converge it to the definition (PUT is idempotent).",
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
        "Gets information about a cluster such as compute and storage configuration and cluster lifecycle metadata such as cluster creation date and time.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-groupsv2 is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing cluster. The request body can contain one or several properties from the cluster definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a cluster together with servers in it.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List server-groupsv2 resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "promoteReadReplica": {
      description:
        "Promotes read replica cluster to an independent read-write cluster.",
      arguments: z.object({
        "enableGeoBackup": z.boolean().describe(
          "Boolean property to enable geo-redundant replica promotion.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["promoteReadReplica"],
          "promoteReadReplica",
          args,
          true,
        ),
    },
    "restart": {
      description: "Restarts all nodes in the cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "start": {
      description: "Starts stopped compute on all cluster nodes.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops compute on all cluster nodes.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
