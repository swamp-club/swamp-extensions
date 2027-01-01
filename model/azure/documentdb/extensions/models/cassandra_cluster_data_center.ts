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

// Auto-generated extension model for @swamp/azure/documentdb/cassandra-cluster-data-center
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB/cassandraClusters/dataCenters.
 *
 * A managed Cassandra data center.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/dataCenters/{dataCenterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/dataCenters/{dataCenterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/dataCenters/{dataCenterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/dataCenters/{dataCenterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/dataCenters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DocumentDB",
    "resourceType": "cassandraClusters/dataCenters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/dataCenters/{dataCenterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "dataCenterName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-04-01-preview",
      "2021-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-03-15",
        null,
      ],
      [
        "properties",
        "2021-10-15",
        null,
      ],
      [
        "properties.provisioningState",
        "2021-10-15",
        null,
      ],
      [
        "properties.dataCenterLocation",
        "2021-10-15",
        null,
      ],
      [
        "properties.delegatedSubnetId",
        "2021-10-15",
        null,
      ],
      [
        "properties.nodeCount",
        "2021-10-15",
        null,
      ],
      [
        "properties.base64EncodedCassandraYamlFragment",
        "2021-10-15",
        null,
      ],
      [
        "properties.managedDiskCustomerKeyUri",
        "2021-10-15",
        null,
      ],
      [
        "properties.backupStorageCustomerKeyUri",
        "2021-10-15",
        null,
      ],
      [
        "properties.sku",
        "2021-10-15",
        null,
      ],
      [
        "properties.diskSku",
        "2021-10-15",
        null,
      ],
      [
        "properties.diskCapacity",
        "2021-10-15",
        null,
      ],
      [
        "properties.availabilityZone",
        "2021-10-15",
        null,
      ],
      [
        "properties.authenticationMethodLdapProperties",
        "2023-03-15",
        null,
      ],
      [
        "properties.authenticationMethodLdapProperties.serverHostname",
        "2023-03-15",
        null,
      ],
      [
        "properties.authenticationMethodLdapProperties.serverPort",
        "2023-03-15",
        null,
      ],
      [
        "properties.authenticationMethodLdapProperties.serviceUserDistinguishedName",
        "2023-03-15",
        null,
      ],
      [
        "properties.authenticationMethodLdapProperties.serviceUserPassword",
        "2023-03-15",
        null,
      ],
      [
        "properties.authenticationMethodLdapProperties.searchBaseDistinguishedName",
        "2023-03-15",
        null,
      ],
      [
        "properties.authenticationMethodLdapProperties.searchFilterTemplate",
        "2023-03-15",
        null,
      ],
      [
        "properties.authenticationMethodLdapProperties.serverCertificates",
        "2023-03-15",
        null,
      ],
      [
        "properties.authenticationMethodLdapProperties.serverCertificates[].pem",
        "2023-03-15",
        null,
      ],
      [
        "properties.authenticationMethodLdapProperties.connectionTimeoutInMs",
        "2023-03-15",
        null,
      ],
      [
        "properties.deallocated",
        "2023-03-15",
        null,
      ],
      [
        "properties.provisionError",
        "2023-03-15",
        null,
      ],
      [
        "properties.provisionError.code",
        "2023-03-15",
        null,
      ],
      [
        "properties.provisionError.message",
        "2023-03-15",
        null,
      ],
      [
        "properties.provisionError.target",
        "2023-03-15",
        null,
      ],
      [
        "properties.provisionError.additionalErrorInfo",
        "2023-03-15",
        null,
      ],
      [
        "properties.privateEndpointIpAddress",
        "2024-05-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CertificateInput = z.object({
  "pem": z.string().describe("PEM formatted public key.").nullish(),
});

const AuthenticationMethodLdapPropertiesInput = z.object({
  "serverHostname": z.string().describe("Hostname of the LDAP server.")
    .nullish(),
  "serverPort": z.number().int().describe("Port of the LDAP server.").nullish(),
  "serviceUserDistinguishedName": z.string().describe(
    "Distinguished name of the look up user account, who can look up user details on authentication.",
  ).nullish(),
  "serviceUserPassword": z.string().meta({ sensitive: true }).describe(
    "Password of the look up user.",
  ).nullish(),
  "searchBaseDistinguishedName": z.string().describe(
    "Distinguished name of the object to start the recursive search of users from.",
  ).nullish(),
  "searchFilterTemplate": z.string().describe(
    "Template to use for searching. Defaults to (cn=%s) where %s will be replaced by the username used to login.",
  ).nullish(),
  "serverCertificates": z.array(CertificateInput).nullish(),
  "connectionTimeoutInMs": z.number().int().describe(
    "Timeout for connecting to the LDAP server in miliseconds. The default is 5000 ms.",
  ).nullish(),
});

const CassandraErrorInput = z.object({
  "code": z.string().describe("The code of error that occurred.").nullish(),
  "message": z.string().describe("The message of the error.").nullish(),
  "target": z.string().describe("The target resource of the error.").nullish(),
  "additionalErrorInfo": z.string().describe(
    "Additional information about the error.",
  ).nullish(),
});

const DataCenterResourcePropertiesInput = z.object({
  "provisioningState": z.string().describe(
    "The status of the resource at the time the operation was called. Known values: Creating, Updating, Deleting, Succeeded, Failed, Canceled.",
  ).nullish(),
  "dataCenterLocation": z.string().describe(
    "The region this data center should be created in. Set at create; cannot change.",
  ).nullish(),
  "delegatedSubnetId": z.string().describe(
    "Resource id of a subnet the nodes in this data center should have their network interfaces connected to. The subnet must be in the same region specified in 'dataCenterLocation' and must be able to route to the subnet specified in the cluster's 'delegatedManagementSubnetId' property. This resource id will be of the form '/subscriptions/<subscription id>/resourceGroups/<resource group>/providers/Microsoft.Network/virtualNetworks/<virtual network>/subnets/<subnet>'. Set at create; cannot change.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "The number of nodes the data center should have. This is the desired number. After it is set, it may take some time for the data center to be scaled to match. To monitor the number of nodes and their status, use the fetchNodeStatus method on the cluster.",
  ).nullish(),
  "base64EncodedCassandraYamlFragment": z.string().describe(
    "A fragment of a cassandra.yaml configuration file to be included in the cassandra.yaml for all nodes in this data center. The fragment should be Base64 encoded, and only a subset of keys are allowed.",
  ).nullish(),
  "managedDiskCustomerKeyUri": z.string().describe(
    "Key uri to use for encryption of managed disks. Ensure the system assigned identity of the cluster has been assigned appropriate permissions(key get/wrap/unwrap permissions) on the key.",
  ).nullish(),
  "backupStorageCustomerKeyUri": z.string().describe(
    "Indicates the Key Uri of the customer key to use for encryption of the backup storage account.",
  ).nullish(),
  "sku": z.string().describe(
    "Virtual Machine SKU used for data centers. Default value is Standard_DS14_v2",
  ).nullish(),
  "diskSku": z.string().describe(
    "Disk SKU used for data centers. Default value is P30.",
  ).nullish(),
  "diskCapacity": z.number().int().describe(
    "Number of disks attached to each node. Default is 4.",
  ).nullish(),
  "availabilityZone": z.boolean().describe(
    "If the data center has Availability Zone support, apply it to the Virtual Machine ScaleSet that host the cassandra data center virtual machines.",
  ).nullish(),
  "authenticationMethodLdapProperties": AuthenticationMethodLdapPropertiesInput
    .describe(
      "Ldap authentication method properties. This feature is in preview.",
    ).nullish(),
  "deallocated": z.boolean().describe(
    "Whether the data center has been deallocated.",
  ).nullish(),
  "provisionError": CassandraErrorInput.describe(
    "Error related to resource provisioning.",
  ).nullish(),
  "privateEndpointIpAddress": z.string().describe(
    "Ip of the VPN Endpoint for this data center.",
  ).nullish(),
});

const CertificateCreate: z.ZodType = z.object({
  "pem": z.string().nullish(),
});

const AuthenticationMethodLdapPropertiesCreate: z.ZodType = z.object({
  "serverHostname": z.string().nullish(),
  "serverPort": z.number().int().nullish(),
  "serviceUserDistinguishedName": z.string().nullish(),
  "serviceUserPassword": z.string().nullish(),
  "searchBaseDistinguishedName": z.string().nullish(),
  "searchFilterTemplate": z.string().nullish(),
  "serverCertificates": z.array(CertificateCreate).nullish(),
  "connectionTimeoutInMs": z.number().int().nullish(),
});

const CassandraErrorCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
  "target": z.string().nullish(),
  "additionalErrorInfo": z.string().nullish(),
});

const DataCenterResourcePropertiesCreate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "dataCenterLocation": z.string().nullish(),
  "delegatedSubnetId": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
  "base64EncodedCassandraYamlFragment": z.string().nullish(),
  "managedDiskCustomerKeyUri": z.string().nullish(),
  "backupStorageCustomerKeyUri": z.string().nullish(),
  "sku": z.string().nullish(),
  "diskSku": z.string().nullish(),
  "diskCapacity": z.number().int().nullish(),
  "availabilityZone": z.boolean().nullish(),
  "authenticationMethodLdapProperties": AuthenticationMethodLdapPropertiesCreate
    .nullish(),
  "deallocated": z.boolean().nullish(),
  "provisionError": CassandraErrorCreate.nullish(),
  "privateEndpointIpAddress": z.string().nullish(),
});

const CertificateUpdate: z.ZodType = z.object({
  "pem": z.string().nullish(),
});

const AuthenticationMethodLdapPropertiesUpdate: z.ZodType = z.object({
  "serverHostname": z.string().nullish(),
  "serverPort": z.number().int().nullish(),
  "serviceUserDistinguishedName": z.string().nullish(),
  "serviceUserPassword": z.string().nullish(),
  "searchBaseDistinguishedName": z.string().nullish(),
  "searchFilterTemplate": z.string().nullish(),
  "serverCertificates": z.array(CertificateUpdate).nullish(),
  "connectionTimeoutInMs": z.number().int().nullish(),
});

const CassandraErrorUpdate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
  "target": z.string().nullish(),
  "additionalErrorInfo": z.string().nullish(),
});

const DataCenterResourcePropertiesUpdate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
  "base64EncodedCassandraYamlFragment": z.string().nullish(),
  "managedDiskCustomerKeyUri": z.string().nullish(),
  "backupStorageCustomerKeyUri": z.string().nullish(),
  "sku": z.string().nullish(),
  "diskSku": z.string().nullish(),
  "diskCapacity": z.number().int().nullish(),
  "availabilityZone": z.boolean().nullish(),
  "authenticationMethodLdapProperties": AuthenticationMethodLdapPropertiesUpdate
    .nullish(),
  "deallocated": z.boolean().nullish(),
  "provisionError": CassandraErrorUpdate.nullish(),
  "privateEndpointIpAddress": z.string().nullish(),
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

const SeedNode = z.looseObject({
  "ipAddress": z.string().describe("IP address of this seed node.").nullish(),
});

const Certificate = z.looseObject({
  "pem": z.string().describe("PEM formatted public key.").nullish(),
});

const AuthenticationMethodLdapProperties = z.looseObject({
  "serverHostname": z.string().describe("Hostname of the LDAP server.")
    .nullish(),
  "serverPort": z.number().int().describe("Port of the LDAP server.").nullish(),
  "serviceUserDistinguishedName": z.string().describe(
    "Distinguished name of the look up user account, who can look up user details on authentication.",
  ).nullish(),
  "serviceUserPassword": z.string().meta({ sensitive: true }).describe(
    "Password of the look up user.",
  ).nullish(),
  "searchBaseDistinguishedName": z.string().describe(
    "Distinguished name of the object to start the recursive search of users from.",
  ).nullish(),
  "searchFilterTemplate": z.string().describe(
    "Template to use for searching. Defaults to (cn=%s) where %s will be replaced by the username used to login.",
  ).nullish(),
  "serverCertificates": z.array(Certificate).nullish(),
  "connectionTimeoutInMs": z.number().int().describe(
    "Timeout for connecting to the LDAP server in miliseconds. The default is 5000 ms.",
  ).nullish(),
});

const CassandraError = z.looseObject({
  "code": z.string().describe("The code of error that occurred.").nullish(),
  "message": z.string().describe("The message of the error.").nullish(),
  "target": z.string().describe("The target resource of the error.").nullish(),
  "additionalErrorInfo": z.string().describe(
    "Additional information about the error.",
  ).nullish(),
});

const DataCenterResourceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The status of the resource at the time the operation was called.",
  ).nullish(),
  "dataCenterLocation": z.string().describe(
    "The region this data center should be created in.",
  ).nullish(),
  "delegatedSubnetId": z.string().describe(
    "Resource id of a subnet the nodes in this data center should have their network interfaces connected to. The subnet must be in the same region specified in 'dataCenterLocation' and must be able to route to the subnet specified in the cluster's 'delegatedManagementSubnetId' property. This resource id will be of the form '/subscriptions/<subscription id>/resourceGroups/<resource group>/providers/Microsoft.Network/virtualNetworks/<virtual network>/subnets/<subnet>'.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "The number of nodes the data center should have. This is the desired number. After it is set, it may take some time for the data center to be scaled to match. To monitor the number of nodes and their status, use the fetchNodeStatus method on the cluster.",
  ).nullish(),
  "seedNodes": z.array(SeedNode).describe(
    "IP addresses for seed nodes in this data center. This is for reference. Generally you will want to use the seedNodes property on the cluster, which aggregates the seed nodes from all data centers in the cluster.",
  ).nullish(),
  "base64EncodedCassandraYamlFragment": z.string().describe(
    "A fragment of a cassandra.yaml configuration file to be included in the cassandra.yaml for all nodes in this data center. The fragment should be Base64 encoded, and only a subset of keys are allowed.",
  ).nullish(),
  "managedDiskCustomerKeyUri": z.string().describe(
    "Key uri to use for encryption of managed disks. Ensure the system assigned identity of the cluster has been assigned appropriate permissions(key get/wrap/unwrap permissions) on the key.",
  ).nullish(),
  "backupStorageCustomerKeyUri": z.string().describe(
    "Indicates the Key Uri of the customer key to use for encryption of the backup storage account.",
  ).nullish(),
  "sku": z.string().describe(
    "Virtual Machine SKU used for data centers. Default value is Standard_DS14_v2",
  ).nullish(),
  "diskSku": z.string().describe(
    "Disk SKU used for data centers. Default value is P30.",
  ).nullish(),
  "diskCapacity": z.number().int().describe(
    "Number of disks attached to each node. Default is 4.",
  ).nullish(),
  "availabilityZone": z.boolean().describe(
    "If the data center has Availability Zone support, apply it to the Virtual Machine ScaleSet that host the cassandra data center virtual machines.",
  ).nullish(),
  "authenticationMethodLdapProperties": AuthenticationMethodLdapProperties
    .describe(
      "Ldap authentication method properties. This feature is in preview.",
    ).nullish(),
  "deallocated": z.boolean().describe(
    "Whether the data center has been deallocated.",
  ).nullish(),
  "provisionError": CassandraError.describe(
    "Error related to resource provisioning.",
  ).nullish(),
  "privateEndpointIpAddress": z.string().describe(
    "Ip of the VPN Endpoint for this data center.",
  ).nullish(),
});

const DataCenterResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Data center name in a managed Cassandra cluster.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DataCenterResourceProperties.describe(
    "Properties of a managed Cassandra data center.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DataCenterResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DataCenterResourcePropertiesUpdate.nullish(),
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
    "Name of the cassandra-cluster-data-center (path parameter dataCenterName).",
  ).optional(),
  "properties": DataCenterResourcePropertiesInput.describe(
    "Properties of a managed Cassandra data center.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DocumentDB/cassandraClusters/dataCenters. Registered at `@swamp/azure/documentdb/cassandra-cluster-data-center`. */
export const model = {
  type: "@swamp/azure/documentdb/cassandra-cluster-data-center",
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
        "Microsoft.DocumentDB/cassandraClusters/dataCenters as last read from Azure",
      schema: DataCenterResource,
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
        "A cassandra-cluster-data-center found by list, named from its ARM ID",
      schema: DataCenterResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cassandra-cluster-data-center, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the properties of a managed Cassandra data center.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cassandra-cluster-data-center is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update some of the properties of a managed Cassandra data center.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a managed Cassandra data center.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cassandra-cluster-data-center resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
