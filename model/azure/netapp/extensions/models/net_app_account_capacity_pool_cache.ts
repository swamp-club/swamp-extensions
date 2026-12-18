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

// Auto-generated extension model for @swamp/azure/netapp/net-app-account-capacity-pool-cache
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/netAppAccounts/capacityPools/caches.
 *
 * Cache resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/caches/{cacheName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/caches/{cacheName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/caches/{cacheName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/caches/{cacheName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "list:listByCapacityPools": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/caches",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/caches",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "listPeeringPassphrases": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/caches/{cacheName}/listPeeringPassphrases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "poolChange": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/caches/{cacheName}/poolChange",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "newPoolResourceId",
        "wire": "newPoolResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "resetSmbPassword": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/caches/{cacheName}/resetSmbPassword",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "netAppAccounts/capacityPools/caches",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/caches/{cacheName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "poolName": "poolName",
      "cacheName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "tags",
        "2025-06-01",
        null,
      ],
      [
        "location",
        "2025-06-01",
        null,
      ],
      [
        "properties",
        "2025-06-01",
        null,
      ],
      [
        "properties.filePath",
        "2025-06-01",
        null,
      ],
      [
        "properties.size",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].ruleIndex",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].unixReadOnly",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].unixReadWrite",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].kerberos5ReadOnly",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].kerberos5ReadWrite",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].kerberos5iReadOnly",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].kerberos5iReadWrite",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].kerberos5pReadOnly",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].kerberos5pReadWrite",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].cifs",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].nfsv3",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].nfsv41",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].allowedClients",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].hasRootAccess",
        "2025-06-01",
        null,
      ],
      [
        "properties.exportPolicy.rules[].chownMode",
        "2025-06-01",
        null,
      ],
      [
        "properties.protocolTypes",
        "2025-06-01",
        null,
      ],
      [
        "properties.cacheSubnetResourceId",
        "2025-06-01",
        null,
      ],
      [
        "properties.peeringSubnetResourceId",
        "2025-06-01",
        null,
      ],
      [
        "properties.kerberos",
        "2025-06-01",
        null,
      ],
      [
        "properties.smbSettings",
        "2025-06-01",
        null,
      ],
      [
        "properties.smbSettings.smbEncryption",
        "2025-06-01",
        null,
      ],
      [
        "properties.smbSettings.smbAccessBasedEnumeration",
        "2025-06-01",
        null,
      ],
      [
        "properties.smbSettings.smbNonBrowsable",
        "2025-06-01",
        null,
      ],
      [
        "properties.smbSettings.smbOplocks",
        "2026-08-01",
        null,
      ],
      [
        "properties.throughputMibps",
        "2025-06-01",
        null,
      ],
      [
        "properties.encryptionKeySource",
        "2025-06-01",
        null,
      ],
      [
        "properties.keyVaultPrivateEndpointResourceId",
        "2025-06-01",
        null,
      ],
      [
        "properties.ldap",
        "2025-06-01",
        null,
      ],
      [
        "properties.ldapServerType",
        "2025-06-01",
        null,
      ],
      [
        "properties.originClusterInformation",
        "2025-06-01",
        null,
      ],
      [
        "properties.originClusterInformation.peerClusterName",
        "2025-06-01",
        null,
      ],
      [
        "properties.originClusterInformation.peerAddresses",
        "2025-06-01",
        null,
      ],
      [
        "properties.originClusterInformation.peerVserverName",
        "2025-06-01",
        null,
      ],
      [
        "properties.originClusterInformation.peerVolumeName",
        "2025-06-01",
        null,
      ],
      [
        "properties.cifsChangeNotifications",
        "2025-06-01",
        null,
      ],
      [
        "properties.globalFileLocking",
        "2025-06-01",
        null,
      ],
      [
        "properties.writeBack",
        "2025-06-01",
        null,
      ],
      [
        "zones",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ExportPolicyRuleInput = z.object({
  "ruleIndex": z.number().int().describe("Order index").nullish(),
  "unixReadOnly": z.boolean().describe("Read only access").nullish(),
  "unixReadWrite": z.boolean().describe("Read and write access").nullish(),
  "kerberos5ReadOnly": z.boolean().describe(
    "Kerberos5 Read only access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5ReadWrite": z.boolean().describe(
    "Kerberos5 Read and write access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5iReadOnly": z.boolean().describe(
    "Kerberos5i Read only access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5iReadWrite": z.boolean().describe(
    "Kerberos5i Read and write access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5pReadOnly": z.boolean().describe(
    "Kerberos5p Read only access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5pReadWrite": z.boolean().describe(
    "Kerberos5p Read and write access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "cifs": z.boolean().describe("Allows CIFS protocol").nullish(),
  "nfsv3": z.boolean().describe(
    "Allows NFSv3 protocol. Enable only for NFSv3 type volumes",
  ).nullish(),
  "nfsv41": z.boolean().describe(
    "Allows NFSv4.1 protocol. Enable only for NFSv4.1 type volumes",
  ).nullish(),
  "allowedClients": z.string().describe(
    "Client ingress specification as comma separated string with IPv4 CIDRs, IPv4 host addresses and host names",
  ).nullish(),
  "hasRootAccess": z.boolean().describe("Has root access to volume").nullish(),
  "chownMode": z.string().describe(
    "This parameter specifies who is authorized to change the ownership of a file. restricted - Only root user can change the ownership of the file. unrestricted - Non-root users can change ownership of files that they own. Known values: Restricted, Unrestricted.",
  ).nullish(),
});

const CachePropertiesExportPolicyInput = z.object({
  "rules": z.array(ExportPolicyRuleInput).describe("Export policy rule")
    .nullish(),
});

const SmbSettingsInput = z.object({
  "smbEncryption": z.string().describe(
    "Enables encryption for in-flight smb3 data. Only applicable for SMB/DualProtocol cache. Known values: Disabled, Enabled.",
  ).nullish(),
  "smbAccessBasedEnumeration": z.string().describe(
    "Enables access-based enumeration share property for SMB Shares. Only applicable for SMB/DualProtocol cache Known values: Disabled, Enabled.",
  ).nullish(),
  "smbNonBrowsable": z.string().describe(
    "Enables non-browsable property for SMB Shares. Only applicable for SMB/DualProtocol cache Known values: Disabled, Enabled.",
  ).nullish(),
  "smbOplocks": z.string().describe(
    "Enables or disables SMB opportunistic lock property for SMB Shares. Only applicable for SMB/DualProtocol cache Known values: Disabled, Enabled.",
  ).nullish(),
});

const OriginClusterInformationInput = z.object({
  "peerClusterName": z.string().describe(
    "ONTAP cluster name of external cluster hosting the origin volume. Must match the exact cluster name.",
  ),
  "peerAddresses": z.array(z.string()).describe(
    "ONTAP Intercluster LIF IP addresses. One IP address per cluster node is required",
  ),
  "peerVserverName": z.string().describe(
    "External Vserver (SVM) name  name of the SVM hosting the origin volume",
  ),
  "peerVolumeName": z.string().describe(
    "External origin volume name associated to this cache",
  ),
});

const CachePropertiesInput = z.object({
  "filePath": z.string().describe(
    "The file path of the Cache. Set at create; cannot change.",
  ),
  "size": z.number().int().describe(
    "Maximum storage quota allowed for a file system in bytes. Valid values are in the range 50GiB to 1PiB. Values expressed in bytes as multiples of 1GiB.",
  ),
  "exportPolicy": CachePropertiesExportPolicyInput.describe(
    "Set of export policy rules",
  ).nullish(),
  "protocolTypes": z.array(z.string()).describe(
    "Set of supported protocol types, which include NFSv3, NFSv4 and SMB protocol",
  ).nullish(),
  "cacheSubnetResourceId": z.string().describe(
    "The Azure Resource URI for a delegated cache subnet that will be used to allocate data IPs. Set at create; cannot change.",
  ),
  "peeringSubnetResourceId": z.string().describe(
    "The Azure Resource URI for a delegated subnet that will be used for ANF Intercluster Interface IP addresses. Set at create; cannot change.",
  ),
  "kerberos": z.string().describe(
    "Describe if a cache is Kerberos enabled. Known values: Disabled, Enabled. Set at create; cannot change.",
  ).nullish(),
  "smbSettings": SmbSettingsInput.describe("SMB information for the cache")
    .nullish(),
  "throughputMibps": z.number().describe(
    "Maximum throughput in MiB/s that can be achieved by this cache volume and this will be accepted as input only for manual qosType cache",
  ).nullish(),
  "encryptionKeySource": z.string().describe(
    "Source of key used to encrypt data in the cache. Applicable if NetApp account has encryption.keySource = 'Microsoft.KeyVault'. Possible values (case-insensitive) are: 'Microsoft.NetApp, Microsoft.KeyVault' Known values: Microsoft.NetApp, Microsoft.KeyVault. Set at create; cannot change.",
  ),
  "keyVaultPrivateEndpointResourceId": z.string().describe(
    "The resource ID of private endpoint for KeyVault. It must reside in the same VNET as the volume. Only applicable if encryptionKeySource = 'Microsoft.KeyVault'.",
  ).nullish(),
  "ldap": z.string().describe(
    "Specifies whether LDAP is enabled or not for flexcache volume. Known values: Disabled, Enabled. Set at create; cannot change.",
  ).nullish(),
  "ldapServerType": z.string().describe(
    "Specifies the type of LDAP server for flexcache volume. Known values: ActiveDirectory, OpenLDAP, OpenLdap. Set at create; cannot change.",
  ).nullish(),
  "originClusterInformation": OriginClusterInformationInput.describe(
    "Origin cluster information Set at create; cannot change.",
  ),
  "cifsChangeNotifications": z.string().describe(
    "Flag indicating whether a CIFS change notification is enabled for the cache. Known values: Disabled, Enabled.",
  ).nullish(),
  "globalFileLocking": z.string().describe(
    "Flag indicating whether the global file lock is enabled for the cache. Known values: Disabled, Enabled. Set at create; cannot change.",
  ).nullish(),
  "writeBack": z.string().describe(
    "Flag indicating whether writeback is enabled for the cache. Known values: Disabled, Enabled.",
  ).nullish(),
});

const ExportPolicyRuleCreate: z.ZodType = z.object({
  "ruleIndex": z.number().int().nullish(),
  "unixReadOnly": z.boolean().nullish(),
  "unixReadWrite": z.boolean().nullish(),
  "kerberos5ReadOnly": z.boolean().nullish(),
  "kerberos5ReadWrite": z.boolean().nullish(),
  "kerberos5iReadOnly": z.boolean().nullish(),
  "kerberos5iReadWrite": z.boolean().nullish(),
  "kerberos5pReadOnly": z.boolean().nullish(),
  "kerberos5pReadWrite": z.boolean().nullish(),
  "cifs": z.boolean().nullish(),
  "nfsv3": z.boolean().nullish(),
  "nfsv41": z.boolean().nullish(),
  "allowedClients": z.string().nullish(),
  "hasRootAccess": z.boolean().nullish(),
  "chownMode": z.string().nullish(),
});

const CachePropertiesExportPolicyCreate: z.ZodType = z.object({
  "rules": z.array(ExportPolicyRuleCreate).nullish(),
});

const SmbSettingsCreate: z.ZodType = z.object({
  "smbEncryption": z.string().nullish(),
  "smbAccessBasedEnumeration": z.string().nullish(),
  "smbNonBrowsable": z.string().nullish(),
  "smbOplocks": z.string().nullish(),
});

const OriginClusterInformationCreate: z.ZodType = z.object({
  "peerClusterName": z.string().nullish(),
  "peerAddresses": z.array(z.string()).nullish(),
  "peerVserverName": z.string().nullish(),
  "peerVolumeName": z.string().nullish(),
});

const CachePropertiesCreate: z.ZodType = z.object({
  "filePath": z.string().nullish(),
  "size": z.number().int().nullish(),
  "exportPolicy": CachePropertiesExportPolicyCreate.nullish(),
  "protocolTypes": z.array(z.string()).nullish(),
  "cacheSubnetResourceId": z.string().nullish(),
  "peeringSubnetResourceId": z.string().nullish(),
  "kerberos": z.string().nullish(),
  "smbSettings": SmbSettingsCreate.nullish(),
  "throughputMibps": z.number().nullish(),
  "encryptionKeySource": z.string().nullish(),
  "keyVaultPrivateEndpointResourceId": z.string().nullish(),
  "ldap": z.string().nullish(),
  "ldapServerType": z.string().nullish(),
  "originClusterInformation": OriginClusterInformationCreate.nullish(),
  "cifsChangeNotifications": z.string().nullish(),
  "globalFileLocking": z.string().nullish(),
  "writeBack": z.string().nullish(),
});

const ExportPolicyRuleUpdate: z.ZodType = z.object({
  "ruleIndex": z.number().int().nullish(),
  "unixReadOnly": z.boolean().nullish(),
  "unixReadWrite": z.boolean().nullish(),
  "kerberos5ReadOnly": z.boolean().nullish(),
  "kerberos5ReadWrite": z.boolean().nullish(),
  "kerberos5iReadOnly": z.boolean().nullish(),
  "kerberos5iReadWrite": z.boolean().nullish(),
  "kerberos5pReadOnly": z.boolean().nullish(),
  "kerberos5pReadWrite": z.boolean().nullish(),
  "cifs": z.boolean().nullish(),
  "nfsv3": z.boolean().nullish(),
  "nfsv41": z.boolean().nullish(),
  "allowedClients": z.string().nullish(),
  "hasRootAccess": z.boolean().nullish(),
  "chownMode": z.string().nullish(),
});

const CachePropertiesExportPolicyUpdate: z.ZodType = z.object({
  "rules": z.array(ExportPolicyRuleUpdate).nullish(),
});

const SmbSettingsUpdate: z.ZodType = z.object({
  "smbEncryption": z.string().nullish(),
  "smbAccessBasedEnumeration": z.string().nullish(),
  "smbNonBrowsable": z.string().nullish(),
  "smbOplocks": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "size": z.number().int().nullish(),
  "exportPolicy": CachePropertiesExportPolicyUpdate.nullish(),
  "protocolTypes": z.array(z.string()).nullish(),
  "smbSettings": SmbSettingsUpdate.nullish(),
  "throughputMibps": z.number().nullish(),
  "keyVaultPrivateEndpointResourceId": z.string().nullish(),
  "cifsChangeNotifications": z.string().nullish(),
  "writeBack": z.string().nullish(),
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

const ExportPolicyRule = z.looseObject({
  "ruleIndex": z.number().int().describe("Order index").nullish(),
  "unixReadOnly": z.boolean().describe("Read only access").nullish(),
  "unixReadWrite": z.boolean().describe("Read and write access").nullish(),
  "kerberos5ReadOnly": z.boolean().describe(
    "Kerberos5 Read only access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5ReadWrite": z.boolean().describe(
    "Kerberos5 Read and write access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5iReadOnly": z.boolean().describe(
    "Kerberos5i Read only access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5iReadWrite": z.boolean().describe(
    "Kerberos5i Read and write access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5pReadOnly": z.boolean().describe(
    "Kerberos5p Read only access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "kerberos5pReadWrite": z.boolean().describe(
    "Kerberos5p Read and write access. To be use with swagger version 2020-05-01 or later",
  ).nullish(),
  "cifs": z.boolean().describe("Allows CIFS protocol").nullish(),
  "nfsv3": z.boolean().describe(
    "Allows NFSv3 protocol. Enable only for NFSv3 type volumes",
  ).nullish(),
  "nfsv41": z.boolean().describe(
    "Allows NFSv4.1 protocol. Enable only for NFSv4.1 type volumes",
  ).nullish(),
  "allowedClients": z.string().describe(
    "Client ingress specification as comma separated string with IPv4 CIDRs, IPv4 host addresses and host names",
  ).nullish(),
  "hasRootAccess": z.boolean().describe("Has root access to volume").nullish(),
  "chownMode": z.string().describe(
    "This parameter specifies who is authorized to change the ownership of a file. restricted - Only root user can change the ownership of the file. unrestricted - Non-root users can change ownership of files that they own.",
  ).nullish(),
});

const CachePropertiesExportPolicy = z.looseObject({
  "rules": z.array(ExportPolicyRule).describe("Export policy rule").nullish(),
});

const CacheMountTargetProperties = z.looseObject({
  "mountTargetId": z.string().describe(
    "UUID v4 used to identify the MountTarget",
  ).nullish(),
  "ipAddress": z.string().describe(
    "The mount target's IPv4 address, used to mount the cache.",
  ).nullish(),
  "smbServerFqdn": z.string().describe(
    "The SMB server's Fully Qualified Domain Name, FQDN",
  ).nullish(),
});

const SmbSettings = z.looseObject({
  "smbEncryption": z.string().describe(
    "Enables encryption for in-flight smb3 data. Only applicable for SMB/DualProtocol cache.",
  ).nullish(),
  "smbAccessBasedEnumeration": z.string().describe(
    "Enables access-based enumeration share property for SMB Shares. Only applicable for SMB/DualProtocol cache",
  ).nullish(),
  "smbNonBrowsable": z.string().describe(
    "Enables non-browsable property for SMB Shares. Only applicable for SMB/DualProtocol cache",
  ).nullish(),
  "smbOplocks": z.string().describe(
    "Enables or disables SMB opportunistic lock property for SMB Shares. Only applicable for SMB/DualProtocol cache",
  ).nullish(),
});

const OriginClusterInformation = z.looseObject({
  "peerClusterName": z.string().describe(
    "ONTAP cluster name of external cluster hosting the origin volume. Must match the exact cluster name.",
  ).nullish(),
  "peerAddresses": z.array(z.string()).describe(
    "ONTAP Intercluster LIF IP addresses. One IP address per cluster node is required",
  ).nullish(),
  "peerVserverName": z.string().describe(
    "External Vserver (SVM) name  name of the SVM hosting the origin volume",
  ).nullish(),
  "peerVolumeName": z.string().describe(
    "External origin volume name associated to this cache",
  ).nullish(),
});

const CacheProperties = z.looseObject({
  "filePath": z.string().describe("The file path of the Cache.").nullish(),
  "size": z.number().int().describe(
    "Maximum storage quota allowed for a file system in bytes. Valid values are in the range 50GiB to 1PiB. Values expressed in bytes as multiples of 1GiB.",
  ).nullish(),
  "exportPolicy": CachePropertiesExportPolicy.describe(
    "Set of export policy rules",
  ).nullish(),
  "protocolTypes": z.array(z.string()).describe(
    "Set of supported protocol types, which include NFSv3, NFSv4 and SMB protocol",
  ).nullish(),
  "provisioningState": z.string().describe("Azure lifecycle management")
    .nullish(),
  "cacheState": z.string().describe(
    "Azure NetApp Files Cache lifecycle management",
  ).nullish(),
  "cacheSubnetResourceId": z.string().describe(
    "The Azure Resource URI for a delegated cache subnet that will be used to allocate data IPs.",
  ).nullish(),
  "peeringSubnetResourceId": z.string().describe(
    "The Azure Resource URI for a delegated subnet that will be used for ANF Intercluster Interface IP addresses.",
  ).nullish(),
  "mountTargets": z.array(CacheMountTargetProperties).describe(
    "List of mount targets that can be used to mount this cache",
  ).nullish(),
  "kerberos": z.string().describe("Describe if a cache is Kerberos enabled.")
    .nullish(),
  "smbSettings": SmbSettings.describe("SMB information for the cache")
    .nullish(),
  "throughputMibps": z.number().describe(
    "Maximum throughput in MiB/s that can be achieved by this cache volume and this will be accepted as input only for manual qosType cache",
  ).nullish(),
  "actualThroughputMibps": z.number().describe(
    "Actual throughput in MiB/s for auto qosType volumes calculated based on size and serviceLevel",
  ).nullish(),
  "encryptionKeySource": z.string().describe(
    "Source of key used to encrypt data in the cache. Applicable if NetApp account has encryption.keySource = 'Microsoft.KeyVault'. Possible values (case-insensitive) are: 'Microsoft.NetApp, Microsoft.KeyVault'",
  ).nullish(),
  "keyVaultPrivateEndpointResourceId": z.string().describe(
    "The resource ID of private endpoint for KeyVault. It must reside in the same VNET as the volume. Only applicable if encryptionKeySource = 'Microsoft.KeyVault'.",
  ).nullish(),
  "maximumNumberOfFiles": z.number().int().describe(
    "Maximum number of files allowed.",
  ).nullish(),
  "encryption": z.string().describe(
    "Specifies if the cache is encryption or not.",
  ).nullish(),
  "language": z.string().describe("Language supported for volume.").nullish(),
  "ldap": z.string().describe(
    "Specifies whether LDAP is enabled or not for flexcache volume.",
  ).nullish(),
  "ldapServerType": z.string().describe(
    "Specifies the type of LDAP server for flexcache volume.",
  ).nullish(),
  "originClusterInformation": OriginClusterInformation.describe(
    "Origin cluster information",
  ).nullish(),
  "cifsChangeNotifications": z.string().describe(
    "Flag indicating whether a CIFS change notification is enabled for the cache.",
  ).nullish(),
  "globalFileLocking": z.string().describe(
    "Flag indicating whether the global file lock is enabled for the cache.",
  ).nullish(),
  "writeBack": z.string().describe(
    "Flag indicating whether writeback is enabled for the cache.",
  ).nullish(),
  "fileAccessLogs": z.string().describe(
    "Flag indicating whether file access logs are enabled for the Cache, based on active diagnostic settings present on the Cache.",
  ).nullish(),
});

const Cache = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cache resource.").nullish(),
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
  "properties": CacheProperties.describe("Cache properties").nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CachePropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "poolName": z.string().describe("Path parameter poolName.").optional(),
  "name": z.string().describe(
    "Name of the net-app-account-capacity-pool-cache (path parameter cacheName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "filePath": z.string().describe(
      "The file path of the Cache. Set at create; cannot change.",
    ).nullish(),
    "size": z.number().int().describe(
      "Maximum storage quota allowed for a file system in bytes. Valid values are in the range 50GiB to 1PiB. Values expressed in bytes as multiples of 1GiB.",
    ).nullish(),
    "exportPolicy": CachePropertiesExportPolicyInput.describe(
      "Set of export policy rules",
    ).nullish(),
    "protocolTypes": z.array(z.string()).describe(
      "Set of supported protocol types, which include NFSv3, NFSv4 and SMB protocol",
    ).nullish(),
    "cacheSubnetResourceId": z.string().describe(
      "The Azure Resource URI for a delegated cache subnet that will be used to allocate data IPs. Set at create; cannot change.",
    ).nullish(),
    "peeringSubnetResourceId": z.string().describe(
      "The Azure Resource URI for a delegated subnet that will be used for ANF Intercluster Interface IP addresses. Set at create; cannot change.",
    ).nullish(),
    "kerberos": z.string().describe(
      "Describe if a cache is Kerberos enabled. Known values: Disabled, Enabled. Set at create; cannot change.",
    ).nullish(),
    "smbSettings": SmbSettingsInput.describe("SMB information for the cache")
      .nullish(),
    "throughputMibps": z.number().describe(
      "Maximum throughput in MiB/s that can be achieved by this cache volume and this will be accepted as input only for manual qosType cache",
    ).nullish(),
    "encryptionKeySource": z.string().describe(
      "Source of key used to encrypt data in the cache. Applicable if NetApp account has encryption.keySource = 'Microsoft.KeyVault'. Possible values (case-insensitive) are: 'Microsoft.NetApp, Microsoft.KeyVault' Known values: Microsoft.NetApp, Microsoft.KeyVault. Set at create; cannot change.",
    ).nullish(),
    "keyVaultPrivateEndpointResourceId": z.string().describe(
      "The resource ID of private endpoint for KeyVault. It must reside in the same VNET as the volume. Only applicable if encryptionKeySource = 'Microsoft.KeyVault'.",
    ).nullish(),
    "ldap": z.string().describe(
      "Specifies whether LDAP is enabled or not for flexcache volume. Known values: Disabled, Enabled. Set at create; cannot change.",
    ).nullish(),
    "ldapServerType": z.string().describe(
      "Specifies the type of LDAP server for flexcache volume. Known values: ActiveDirectory, OpenLDAP, OpenLdap. Set at create; cannot change.",
    ).nullish(),
    "originClusterInformation": OriginClusterInformationInput.describe(
      "Origin cluster information Set at create; cannot change.",
    ).nullish(),
    "cifsChangeNotifications": z.string().describe(
      "Flag indicating whether a CIFS change notification is enabled for the cache. Known values: Disabled, Enabled.",
    ).nullish(),
    "globalFileLocking": z.string().describe(
      "Flag indicating whether the global file lock is enabled for the cache. Known values: Disabled, Enabled. Set at create; cannot change.",
    ).nullish(),
    "writeBack": z.string().describe(
      "Flag indicating whether writeback is enabled for the cache. Known values: Disabled, Enabled.",
    ).nullish(),
  }).describe("Cache properties").nullish(),
  "zones": z.array(z.string()).describe(
    "The availability zones. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetApp/netAppAccounts/capacityPools/caches. Registered at `@swamp/azure/netapp/net-app-account-capacity-pool-cache`. */
export const model = {
  type: "@swamp/azure/netapp/net-app-account-capacity-pool-cache",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetApp/netAppAccounts/capacityPools/caches as last read from Azure",
      schema: Cache,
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
        "A net-app-account-capacity-pool-cache found by list, named from its ARM ID",
      schema: Cache,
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
        "Create the net-app-account-capacity-pool-cache, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the details of the specified Cache",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the net-app-account-capacity-pool-cache is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch the specified Cache",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the specified cache",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List net-app-account-capacity-pool-cache resources; each is stored as an item named from its ARM ID. Operations: listByCapacityPools, list.",
      arguments: z.object({
        listOperation: z.enum(["listByCapacityPools", "list"]).default(
          "listByCapacityPools",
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
    "listPeeringPassphrases": {
      description:
        "This operation will list the cluster peering command, cluster peering passphrase and the vserver peering command",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPeeringPassphrases"],
          "listPeeringPassphrases",
          args,
          false,
          "secretResult",
        ),
    },
    "poolChange": {
      description: "Moves Cache  to another Capacity Pool",
      arguments: z.object({
        "newPoolResourceId": z.string().describe(
          "Resource id of the pool to move volume to",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["poolChange"],
          "poolChange",
          args,
          true,
        ),
    },
    "resetSmbPassword": {
      description: "Resets the SMB password for the cache",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetSmbPassword"],
          "resetSmbPassword",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
