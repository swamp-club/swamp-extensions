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

// Auto-generated extension model for @swamp/azure/eventhub/namespace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventHub/namespaces.
 *
 * Single Namespace item in List or Get Operation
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EventHub/namespaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
  },
  "failover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/failover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2023-01-01-preview",
    ],
  },
  "privateLinkResourcesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/disasterRecoveryConfigs/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
  "listPostAuthorizationRules": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/AuthorizationRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-09-01",
    ],
  },
  "getMessagingPlan": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/messagingplan",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventHub",
    "resourceType": "namespaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
      "2015-08-01",
      "2014-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties.minimumTlsVersion",
        "2024-01-01",
        null,
      ],
      [
        "properties.clusterArmId",
        "2021-11-01",
        null,
      ],
      [
        "properties.isAutoInflateEnabled",
        "2017-04-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2024-01-01",
        null,
      ],
      [
        "properties.maximumThroughputUnits",
        "2017-04-01",
        null,
      ],
      [
        "properties.kafkaEnabled",
        "2017-04-01",
        null,
      ],
      [
        "properties.zoneRedundant",
        "2021-11-01",
        null,
      ],
      [
        "properties.encryption",
        "2021-11-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties",
        "2021-11-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties[].keyName",
        "2021-11-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties[].keyVaultUri",
        "2021-11-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties[].keyVersion",
        "2021-11-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties[].identity",
        "2021-11-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties[].identity.userAssignedIdentity",
        "2021-11-01",
        null,
      ],
      [
        "properties.encryption.keySource",
        "2021-11-01",
        null,
      ],
      [
        "properties.encryption.requireInfrastructureEncryption",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].name",
        "2026-01-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint.id",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.status",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.description",
        "2021-11-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.provisioningState",
        "2021-11-01",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2021-11-01",
        null,
      ],
      [
        "properties.alternateName",
        "2021-11-01",
        null,
      ],
      [
        "properties.platformCapabilities",
        "2026-01-01",
        null,
      ],
      [
        "properties.platformCapabilities.confidentialCompute",
        "2026-01-01",
        null,
      ],
      [
        "properties.platformCapabilities.confidentialCompute.mode",
        "2026-01-01",
        null,
      ],
      [
        "properties.geoDataReplication",
        "2026-01-01",
        null,
      ],
      [
        "properties.geoDataReplication.maxReplicationLagDurationInSeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.geoDataReplication.locations",
        "2026-01-01",
        null,
      ],
      [
        "properties.geoDataReplication.locations[].locationName",
        "2026-01-01",
        null,
      ],
      [
        "properties.geoDataReplication.locations[].roleType",
        "2026-01-01",
        null,
      ],
      [
        "properties.geoDataReplication.locations[].clusterArmId",
        "2026-01-01",
        null,
      ],
      [
        "properties.ipAddressType",
        "2026-01-01",
        null,
      ],
      [
        "identity",
        "2021-11-01",
        null,
      ],
      [
        "identity.type",
        "2021-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UserAssignedIdentityPropertiesInput = z.object({
  "userAssignedIdentity": z.string().describe(
    "ARM ID of user Identity selected for encryption",
  ).nullish(),
});

const KeyVaultPropertiesInput = z.object({
  "keyName": z.string().describe("Name of the Key from KeyVault").nullish(),
  "keyVaultUri": z.string().describe("Uri of KeyVault").nullish(),
  "keyVersion": z.string().describe("Key Version").nullish(),
  "identity": UserAssignedIdentityPropertiesInput.nullish(),
});

const EncryptionInput = z.object({
  "keyVaultProperties": z.array(KeyVaultPropertiesInput).describe(
    "Properties of KeyVault",
  ).nullish(),
  "keySource": z.literal("Microsoft.KeyVault").describe(
    "Enumerates the possible value of keySource for Encryption",
  ).nullish(),
  "requireInfrastructureEncryption": z.boolean().describe(
    "Enable Infrastructure Encryption (Double Encryption)",
  ).nullish(),
});

const PrivateEndpointInput = z.object({
  "id": z.string().describe("The ARM identifier for Private Endpoint.")
    .nullish(),
});

const ConnectionStateInput = z.object({
  "status": z.string().describe(
    "Status of the connection. Known values: Pending, Approved, Rejected, Disconnected.",
  ).nullish(),
  "description": z.string().describe("Description of the connection state.")
    .nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe(
    "The Private Endpoint resource for this Connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": ConnectionStateInput.describe(
    "Details about the state of the connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Private Endpoint Connection. Known values: Creating, Updating, Deleting, Succeeded, Canceled, Failed.",
  ).nullish(),
});

const PrivateEndpointConnectionInput = z.object({
  "name": z.string().describe("The PrivateEndpointConnection name").nullish(),
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "Properties of the PrivateEndpointConnection.",
  ).nullish(),
});

const ConfidentialComputeInput = z.object({
  "mode": z.string().describe(
    "Setting to Enable or Disable Confidential Compute Known values: Disabled, Enabled.",
  ).nullish(),
});

const PlatformCapabilitiesInput = z.object({
  "confidentialCompute": ConfidentialComputeInput.nullish(),
});

const NamespaceReplicaLocationInput = z.object({
  "locationName": z.string().describe(
    "Azure regions where a replica of the namespace is maintained",
  ).nullish(),
  "roleType": z.string().describe(
    "GeoDR Role Types Known values: Primary, Secondary.",
  ).nullish(),
  "clusterArmId": z.string().describe(
    "Optional property that denotes the ARM ID of the Cluster. This is required, if a namespace replica should be placed in a Dedicated Event Hub Cluster",
  ).nullish(),
});

const GeoDataReplicationPropertiesInput = z.object({
  "maxReplicationLagDurationInSeconds": z.number().int().describe(
    "The maximum acceptable lag for data replication operations from the primary replica to a quorum of secondary replicas.  When the lag exceeds the configured amount, operations on the primary replica will be failed. The allowed values are 0 and 5 minutes to 1 day.",
  ).nullish(),
  "locations": z.array(NamespaceReplicaLocationInput).describe(
    "A list of regions where replicas of the namespace are maintained.",
  ).nullish(),
});

const EHNamespacePropertiesInput = z.object({
  "minimumTlsVersion": z.string().describe(
    "The minimum TLS version for the cluster to support, e.g. '1.2' Known values: 1.0, 1.1, 1.2, 1.3.",
  ).nullish(),
  "clusterArmId": z.string().describe("Cluster ARM ID of the Namespace.")
    .nullish(),
  "isAutoInflateEnabled": z.boolean().describe(
    "Value that indicates whether AutoInflate is enabled for eventhub namespace.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "This determines if traffic is allowed over public network. By default it is enabled. Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "maximumThroughputUnits": z.number().int().describe(
    "Upper limit of throughput units when AutoInflate is enabled, value should be within 0 to 20 throughput units. ( '0' if AutoInflateEnabled = true)",
  ).nullish(),
  "kafkaEnabled": z.boolean().describe(
    "Value that indicates whether Kafka is enabled for eventhub namespace.",
  ).nullish(),
  "zoneRedundant": z.boolean().describe(
    "Enabling this property creates a Standard Event Hubs Namespace in regions supported availability zones.",
  ).nullish(),
  "encryption": EncryptionInput.describe(
    "Properties of BYOK Encryption description",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
    .describe("List of private endpoint connections.").nullish(),
  "disableLocalAuth": z.boolean().describe(
    "This property disables SAS authentication for the Event Hubs namespace.",
  ).nullish(),
  "alternateName": z.string().describe(
    "Alternate name specified when alias and namespace names are same.",
  ).nullish(),
  "platformCapabilities": PlatformCapabilitiesInput.nullish(),
  "geoDataReplication": GeoDataReplicationPropertiesInput.describe(
    "Geo Data Replication settings for the namespace",
  ).nullish(),
  "ipAddressType": z.string().describe(
    "The IP address type for the namespace. Determines whether the namespace supports IPv4 only or both IPv4 and IPv6 (dual stack). Known values: IPv4, DualStack.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "Name of this SKU. Known values: Basic, Standard, Premium.",
  ),
  "tier": z.string().describe(
    "The billing tier of this particular SKU. Known values: Basic, Standard, Premium.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "The Event Hubs throughput units for Basic or Standard tiers, where value should be 0 to 20 throughput units. The Event Hubs premium units for Premium tier, where value should be 0 to 10 premium units.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const IdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe("Type of managed service identity.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe("Properties for User Assigned Identities").nullish(),
});

const UserAssignedIdentityPropertiesCreate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "identity": UserAssignedIdentityPropertiesCreate.nullish(),
});

const EncryptionCreate: z.ZodType = z.object({
  "keyVaultProperties": z.array(KeyVaultPropertiesCreate).nullish(),
  "keySource": z.literal("Microsoft.KeyVault").nullish(),
  "requireInfrastructureEncryption": z.boolean().nullish(),
});

const PrivateEndpointCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "privateLinkServiceConnectionState": ConnectionStateCreate.nullish(),
  "provisioningState": z.string().nullish(),
});

const PrivateEndpointConnectionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": PrivateEndpointConnectionPropertiesCreate.nullish(),
});

const ConfidentialComputeCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const PlatformCapabilitiesCreate: z.ZodType = z.object({
  "confidentialCompute": ConfidentialComputeCreate.nullish(),
});

const NamespaceReplicaLocationCreate: z.ZodType = z.object({
  "locationName": z.string().nullish(),
  "roleType": z.string().nullish(),
  "clusterArmId": z.string().nullish(),
});

const GeoDataReplicationPropertiesCreate: z.ZodType = z.object({
  "maxReplicationLagDurationInSeconds": z.number().int().nullish(),
  "locations": z.array(NamespaceReplicaLocationCreate).nullish(),
});

const EHNamespacePropertiesCreate: z.ZodType = z.object({
  "minimumTlsVersion": z.string().nullish(),
  "clusterArmId": z.string().nullish(),
  "isAutoInflateEnabled": z.boolean().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "maximumThroughputUnits": z.number().int().nullish(),
  "kafkaEnabled": z.boolean().nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "encryption": EncryptionCreate.nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionCreate)
    .nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "alternateName": z.string().nullish(),
  "platformCapabilities": PlatformCapabilitiesCreate.nullish(),
  "geoDataReplication": GeoDataReplicationPropertiesCreate.nullish(),
  "ipAddressType": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const UserAssignedIdentityPropertiesUpdate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "identity": UserAssignedIdentityPropertiesUpdate.nullish(),
});

const EncryptionUpdate: z.ZodType = z.object({
  "keyVaultProperties": z.array(KeyVaultPropertiesUpdate).nullish(),
  "keySource": z.literal("Microsoft.KeyVault").nullish(),
  "requireInfrastructureEncryption": z.boolean().nullish(),
});

const PrivateEndpointUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ConnectionStateUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesUpdate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointUpdate.nullish(),
  "privateLinkServiceConnectionState": ConnectionStateUpdate.nullish(),
  "provisioningState": z.string().nullish(),
});

const PrivateEndpointConnectionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": PrivateEndpointConnectionPropertiesUpdate.nullish(),
});

const ConfidentialComputeUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const PlatformCapabilitiesUpdate: z.ZodType = z.object({
  "confidentialCompute": ConfidentialComputeUpdate.nullish(),
});

const NamespaceReplicaLocationUpdate: z.ZodType = z.object({
  "locationName": z.string().nullish(),
  "roleType": z.string().nullish(),
  "clusterArmId": z.string().nullish(),
});

const GeoDataReplicationPropertiesUpdate: z.ZodType = z.object({
  "maxReplicationLagDurationInSeconds": z.number().int().nullish(),
  "locations": z.array(NamespaceReplicaLocationUpdate).nullish(),
});

const EHNamespacePropertiesUpdate: z.ZodType = z.object({
  "minimumTlsVersion": z.string().nullish(),
  "clusterArmId": z.string().nullish(),
  "isAutoInflateEnabled": z.boolean().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "maximumThroughputUnits": z.number().int().nullish(),
  "kafkaEnabled": z.boolean().nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "encryption": EncryptionUpdate.nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionUpdate)
    .nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "alternateName": z.string().nullish(),
  "platformCapabilities": PlatformCapabilitiesUpdate.nullish(),
  "geoDataReplication": GeoDataReplicationPropertiesUpdate.nullish(),
  "ipAddressType": z.string().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const FailOverPropertiesInput = z.object({
  "primaryLocation": z.string().describe(
    "Query parameter for the new primary location after failover.",
  ).nullish(),
  "force": z.boolean().describe(
    "If Force is false then graceful failover is attempted after ensuring no data loss. If Force flag is set to true, Forced failover is attempted with possible data loss.",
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

const UserAssignedIdentityProperties = z.looseObject({
  "userAssignedIdentity": z.string().describe(
    "ARM ID of user Identity selected for encryption",
  ).nullish(),
});

const KeyVaultProperties = z.looseObject({
  "keyName": z.string().describe("Name of the Key from KeyVault").nullish(),
  "keyVaultUri": z.string().describe("Uri of KeyVault").nullish(),
  "keyVersion": z.string().describe("Key Version").nullish(),
  "identity": UserAssignedIdentityProperties.nullish(),
});

const Encryption = z.looseObject({
  "keyVaultProperties": z.array(KeyVaultProperties).describe(
    "Properties of KeyVault",
  ).nullish(),
  "keySource": z.literal("Microsoft.KeyVault").describe(
    "Enumerates the possible value of keySource for Encryption",
  ).nullish(),
  "requireInfrastructureEncryption": z.boolean().describe(
    "Enable Infrastructure Encryption (Double Encryption)",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for Private Endpoint.")
    .nullish(),
});

const ConnectionState = z.looseObject({
  "status": z.string().describe("Status of the connection.").nullish(),
  "description": z.string().describe("Description of the connection state.")
    .nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The Private Endpoint resource for this Connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": ConnectionState.describe(
    "Details about the state of the connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Private Endpoint Connection.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The PrivateEndpointConnection name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Properties of the PrivateEndpointConnection.",
  ).nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const ConfidentialCompute = z.looseObject({
  "mode": z.string().describe(
    "Setting to Enable or Disable Confidential Compute",
  ).nullish(),
});

const PlatformCapabilities = z.looseObject({
  "confidentialCompute": ConfidentialCompute.nullish(),
});

const NamespaceReplicaLocation = z.looseObject({
  "locationName": z.string().describe(
    "Azure regions where a replica of the namespace is maintained",
  ).nullish(),
  "roleType": z.string().describe("GeoDR Role Types").nullish(),
  "replicaState": z.string().describe("state of Namespace replica.").nullish(),
  "clusterArmId": z.string().describe(
    "Optional property that denotes the ARM ID of the Cluster. This is required, if a namespace replica should be placed in a Dedicated Event Hub Cluster",
  ).nullish(),
});

const GeoDataReplicationProperties = z.looseObject({
  "maxReplicationLagDurationInSeconds": z.number().int().describe(
    "The maximum acceptable lag for data replication operations from the primary replica to a quorum of secondary replicas.  When the lag exceeds the configured amount, operations on the primary replica will be failed. The allowed values are 0 and 5 minutes to 1 day.",
  ).nullish(),
  "locations": z.array(NamespaceReplicaLocation).describe(
    "A list of regions where replicas of the namespace are maintained.",
  ).nullish(),
});

const EHNamespaceProperties = z.looseObject({
  "minimumTlsVersion": z.string().describe(
    "The minimum TLS version for the cluster to support, e.g. '1.2'",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Namespace.",
  ).nullish(),
  "status": z.string().describe("Status of the Namespace.").nullish(),
  "createdAt": z.string().describe("The time the Namespace was created.")
    .nullish(),
  "updatedAt": z.string().describe("The time the Namespace was updated.")
    .nullish(),
  "serviceBusEndpoint": z.string().describe(
    "Endpoint you can use to perform Service Bus operations.",
  ).nullish(),
  "clusterArmId": z.string().describe("Cluster ARM ID of the Namespace.")
    .nullish(),
  "metricId": z.string().describe("Identifier for Azure Insights metrics.")
    .nullish(),
  "isAutoInflateEnabled": z.boolean().describe(
    "Value that indicates whether AutoInflate is enabled for eventhub namespace.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "This determines if traffic is allowed over public network. By default it is enabled.",
  ).nullish(),
  "maximumThroughputUnits": z.number().int().describe(
    "Upper limit of throughput units when AutoInflate is enabled, value should be within 0 to 20 throughput units. ( '0' if AutoInflateEnabled = true)",
  ).nullish(),
  "kafkaEnabled": z.boolean().describe(
    "Value that indicates whether Kafka is enabled for eventhub namespace.",
  ).nullish(),
  "zoneRedundant": z.boolean().describe(
    "Enabling this property creates a Standard Event Hubs Namespace in regions supported availability zones.",
  ).nullish(),
  "encryption": Encryption.describe("Properties of BYOK Encryption description")
    .nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "This property disables SAS authentication for the Event Hubs namespace.",
  ).nullish(),
  "alternateName": z.string().describe(
    "Alternate name specified when alias and namespace names are same.",
  ).nullish(),
  "platformCapabilities": PlatformCapabilities.nullish(),
  "geoDataReplication": GeoDataReplicationProperties.describe(
    "Geo Data Replication settings for the namespace",
  ).nullish(),
  "ipAddressType": z.string().describe(
    "The IP address type for the namespace. Determines whether the namespace supports IPv4 only or both IPv4 and IPv6 (dual stack).",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of this SKU.").nullish(),
  "tier": z.string().describe("The billing tier of this particular SKU.")
    .nullish(),
  "capacity": z.number().int().describe(
    "The Event Hubs throughput units for Basic or Standard tiers, where value should be 0 to 20 throughput units. The Event Hubs premium units for Premium tier, where value should be 0 to 10 premium units.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe("Principal Id of user assigned identity")
    .nullish(),
  "clientId": z.string().describe("Client Id of user assigned identity")
    .nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("ObjectId from the KeyVault").nullish(),
  "tenantId": z.string().describe("TenantId from the KeyVault").nullish(),
  "type": z.string().describe("Type of managed service identity.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe("Properties for User Assigned Identities").nullish(),
});

const EHNamespace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The Namespace name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EHNamespaceProperties.describe(
    "Namespace properties supplied for create namespace operation.",
  ).nullish(),
  "sku": Sku.describe("Properties of sku resource").nullish(),
  "identity": Identity.describe("Properties of BYOK Identity description")
    .nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EHNamespacePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "identity": IdentityCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": EHNamespacePropertiesUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
  "identity": IdentityUpdate.nullish(),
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
    "Name of the namespace (path parameter namespaceName).",
  ).optional(),
  "properties": EHNamespacePropertiesInput.describe(
    "Namespace properties supplied for create namespace operation.",
  ).nullish(),
  "sku": SkuInput.describe("Properties of sku resource").nullish(),
  "identity": IdentityInput.describe("Properties of BYOK Identity description")
    .nullish(),
  "location": z.string().describe(
    "Resource location. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

/** Swamp extension model for Microsoft.EventHub/namespaces. Registered at `@swamp/azure/eventhub/namespace`. */
export const model = {
  type: "@swamp/azure/eventhub/namespace",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: listPostAuthorizationRules, getMessagingPlan",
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
      description: "Microsoft.EventHub/namespaces as last read from Azure",
      schema: EHNamespace,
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
      description: "A namespace found by list, named from its ARM ID",
      schema: EHNamespace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the description of the specified namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Creates or updates a namespace. Once created, this namespace's resource manifest is immutable. This operation is idempotent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an existing namespace. This operation also removes all associated resources under the namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "failover": {
      description: "GeoDR Failover",
      arguments: z.object({
        "propertiesArg": FailOverPropertiesInput.nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failover"], "failover", args, true),
    },
    "privateLinkResourcesGet": {
      description: "Gets lists of resources that supports Privatelinks.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["privateLinkResourcesGet"],
          "privateLinkResourcesGet",
          args,
          false,
        ),
    },
    "checkNameAvailability": {
      description: "Check the give Namespace name availability.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "Name to check the namespace name availability",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          true,
        ),
    },
    "listPostAuthorizationRules": {
      description: "Gets a list of authorization rules for a Namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPostAuthorizationRules"],
          "listPostAuthorizationRules",
          args,
          false,
        ),
    },
    "getMessagingPlan": {
      description: "Gets messaging plan for specified namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getMessagingPlan"],
          "getMessagingPlan",
          args,
          false,
        ),
    },
  },
};
