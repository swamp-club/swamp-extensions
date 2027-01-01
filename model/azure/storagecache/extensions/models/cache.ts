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

// Auto-generated extension model for @swamp/azure/storagecache/cache
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageCache/caches.
 *
 * A cache instance. Follows Azure Resource Manager standards: https://github.com/Azure/azure-resource-manager-rpc/blob/master/v1.0/resource-api-reference.md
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StorageCache/caches",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "debugInfo": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/debugInfo",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
    ],
  },
  "flush": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/flush",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "startPrimingJob": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/startPrimingJob",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "primingJobName",
        "wire": "primingJobName",
      },
      {
        "arg": "primingManifestUrl",
        "wire": "primingManifestUrl",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
    ],
  },
  "stopPrimingJob": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/stopPrimingJob",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "primingJobId",
        "wire": "primingJobId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
    ],
  },
  "pausePrimingJob": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/pausePrimingJob",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "primingJobId",
        "wire": "primingJobId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
    ],
  },
  "resumePrimingJob": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/resumePrimingJob",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "primingJobId",
        "wire": "primingJobId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
    ],
  },
  "upgradeFirmware": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/upgrade",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "spaceAllocation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}/spaceAllocation",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageCache",
    "resourceType": "caches",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageCache/caches/{cacheName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cacheName": "name",
    },
    "knownApiVersions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2019-11-01",
        null,
      ],
      [
        "properties.cacheSizeGB",
        "2019-11-01",
        null,
      ],
      [
        "properties.subnet",
        "2019-11-01",
        null,
      ],
      [
        "properties.upgradeSettings",
        "2022-05-01",
        null,
      ],
      [
        "properties.upgradeSettings.upgradeScheduleEnabled",
        "2022-05-01",
        null,
      ],
      [
        "properties.upgradeSettings.scheduledTime",
        "2022-05-01",
        null,
      ],
      [
        "properties.networkSettings",
        "2020-03-01",
        null,
      ],
      [
        "properties.networkSettings.mtu",
        "2020-03-01",
        null,
      ],
      [
        "properties.networkSettings.dnsServers",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkSettings.dnsSearchDomain",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkSettings.ntpServer",
        "2021-03-01",
        null,
      ],
      [
        "properties.encryptionSettings",
        "2020-03-01",
        null,
      ],
      [
        "properties.encryptionSettings.keyEncryptionKey",
        "2020-03-01",
        null,
      ],
      [
        "properties.encryptionSettings.keyEncryptionKey.keyUrl",
        "2020-03-01",
        null,
      ],
      [
        "properties.encryptionSettings.keyEncryptionKey.sourceVault",
        "2020-03-01",
        null,
      ],
      [
        "properties.encryptionSettings.keyEncryptionKey.sourceVault.id",
        "2020-03-01",
        null,
      ],
      [
        "properties.encryptionSettings.rotationToLatestKeyVersionEnabled",
        "2021-05-01",
        null,
      ],
      [
        "properties.securitySettings",
        "2020-03-01",
        null,
      ],
      [
        "properties.securitySettings.accessPolicies",
        "2020-10-01",
        null,
      ],
      [
        "properties.securitySettings.accessPolicies[].name",
        "2020-10-01",
        null,
      ],
      [
        "properties.securitySettings.accessPolicies[].accessRules",
        "2020-10-01",
        null,
      ],
      [
        "properties.securitySettings.accessPolicies[].accessRules[].scope",
        "2020-10-01",
        null,
      ],
      [
        "properties.securitySettings.accessPolicies[].accessRules[].filter",
        "2020-10-01",
        null,
      ],
      [
        "properties.securitySettings.accessPolicies[].accessRules[].access",
        "2020-10-01",
        null,
      ],
      [
        "properties.securitySettings.accessPolicies[].accessRules[].suid",
        "2020-10-01",
        null,
      ],
      [
        "properties.securitySettings.accessPolicies[].accessRules[].submountAccess",
        "2020-10-01",
        null,
      ],
      [
        "properties.securitySettings.accessPolicies[].accessRules[].rootSquash",
        "2020-10-01",
        null,
      ],
      [
        "properties.securitySettings.accessPolicies[].accessRules[].anonymousUID",
        "2020-10-01",
        null,
      ],
      [
        "properties.securitySettings.accessPolicies[].accessRules[].anonymousGID",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.activeDirectory",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.activeDirectory.primaryDnsIpAddress",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.activeDirectory.secondaryDnsIpAddress",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.activeDirectory.domainName",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.activeDirectory.domainNetBiosName",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.activeDirectory.cacheNetBiosName",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.activeDirectory.credentials",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.activeDirectory.credentials.username",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.activeDirectory.credentials.password",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.extendedGroups",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.usernameSource",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.groupFileURI",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.userFileURI",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.ldapServer",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.ldapBaseDN",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.encryptLdapConnection",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.requireValidCertificate",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.autoDownloadCertificate",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.caCertificateURI",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.credentials",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.credentials.bindDn",
        "2020-10-01",
        null,
      ],
      [
        "properties.directoryServicesSettings.usernameDownload.credentials.bindPassword",
        "2020-10-01",
        null,
      ],
      [
        "properties.zones",
        "2022-01-01",
        null,
      ],
      [
        "properties.primingJobs",
        "2026-01-01",
        null,
      ],
      [
        "properties.primingJobs[].primingJobName",
        "2026-01-01",
        null,
      ],
      [
        "properties.primingJobs[].primingManifestUrl",
        "2026-01-01",
        null,
      ],
      [
        "tags",
        "2019-11-01",
        null,
      ],
      [
        "location",
        "2019-11-01",
        null,
      ],
      [
        "identity",
        "2020-03-01",
        null,
      ],
      [
        "identity.type",
        "2020-03-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-05-01",
        null,
      ],
      [
        "sku",
        "2019-11-01",
        null,
      ],
      [
        "sku.name",
        "2019-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CacheUpgradeSettingsInput = z.object({
  "upgradeScheduleEnabled": z.boolean().describe(
    "True if the user chooses to select an installation time between now and firmwareUpdateDeadline. Else the firmware will automatically be installed after firmwareUpdateDeadline if not triggered earlier via the upgrade operation.",
  ).nullish(),
  "scheduledTime": z.string().describe(
    "When upgradeScheduleEnabled is true, this field holds the user-chosen upgrade time. At the user-chosen time, the firmware update will automatically be installed on the cache.",
  ).nullish(),
});

const CacheNetworkSettingsInput = z.object({
  "mtu": z.number().int().describe(
    "The IPv4 maximum transmission unit configured for the subnet.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe(
    "DNS servers for the cache to use.  It will be set from the network configuration if no value is provided.",
  ).nullish(),
  "dnsSearchDomain": z.string().describe("DNS search domain").nullish(),
  "ntpServer": z.string().describe(
    "NTP server IP Address or FQDN for the cache to use. The default is time.windows.com.",
  ).nullish(),
});

const KeyVaultKeyReferenceSourceVaultInput = z.object({
  "id": z.string().describe("Resource Id.").nullish(),
});

const KeyVaultKeyReferenceInput = z.object({
  "keyUrl": z.string().describe(
    "The URL referencing a key encryption key in key vault.",
  ),
  "sourceVault": KeyVaultKeyReferenceSourceVaultInput.describe(
    "Describes a resource Id to source key vault.",
  ),
});

const CacheEncryptionSettingsInput = z.object({
  "keyEncryptionKey": KeyVaultKeyReferenceInput.meta({ sensitive: true })
    .describe("Specifies the location of the key encryption key in key vault.")
    .nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().describe(
    "Specifies whether the service will automatically rotate to the newest version of the key in the key vault.",
  ).nullish(),
});

const NfsAccessRuleInput = z.object({
  "scope": z.string().describe(
    "Scope for this rule. The scope and filter determine which clients match the rule. Known values: default, network, host.",
  ),
  "filter": z.string().describe(
    "Filter applied to the scope for this rule. The filter's format depends on its scope. 'default' scope matches all clients and has no filter value. 'network' scope takes a filter in CIDR format (for example, 10.99.1.0/24). 'host' takes an IP address or fully qualified domain name as filter. If a client does not match any filter rule and there is no default rule, access is denied.",
  ).nullish(),
  "access": z.string().describe(
    "Access allowed by this rule. Known values: no, ro, rw.",
  ),
  "suid": z.boolean().describe("Allow SUID semantics.").nullish(),
  "submountAccess": z.boolean().describe(
    "For the default policy, allow access to subdirectories under the root export. If this is set to no, clients can only mount the path '/'. If set to yes, clients can mount a deeper path, like '/a/b'.",
  ).nullish(),
  "rootSquash": z.boolean().describe(
    "Map root accesses to anonymousUID and anonymousGID.",
  ).nullish(),
  "anonymousUID": z.string().describe(
    "UID value that replaces 0 when rootSquash is true. 65534 will be used if not provided.",
  ).nullish(),
  "anonymousGID": z.string().describe(
    "GID value that replaces 0 when rootSquash is true. This will use the value of anonymousUID if not provided.",
  ).nullish(),
});

const NfsAccessPolicyInput = z.object({
  "name": z.string().describe(
    "Name identifying this policy. Access Policy names are not case sensitive.",
  ),
  "accessRules": z.array(NfsAccessRuleInput).describe(
    "The set of rules describing client accesses allowed under this policy.",
  ),
});

const CacheSecuritySettingsInput = z.object({
  "accessPolicies": z.array(NfsAccessPolicyInput).describe(
    "NFS access policies defined for this cache.",
  ).nullish(),
});

const CacheActiveDirectorySettingsCredentialsInput = z.object({
  "username": z.string().describe(
    "Username of the Active Directory domain administrator. This value is stored encrypted and not returned on response.",
  ),
  "password": z.string().meta({ sensitive: true }).describe(
    "Plain text password of the Active Directory domain administrator. This value is stored encrypted and not returned on response.",
  ).nullish(),
});

const CacheActiveDirectorySettingsInput = z.object({
  "primaryDnsIpAddress": z.string().describe(
    "Primary DNS IP address used to resolve the Active Directory domain controller's fully qualified domain name.",
  ),
  "secondaryDnsIpAddress": z.string().describe(
    "Secondary DNS IP address used to resolve the Active Directory domain controller's fully qualified domain name.",
  ).nullish(),
  "domainName": z.string().describe(
    "The fully qualified domain name of the Active Directory domain controller.",
  ),
  "domainNetBiosName": z.string().describe(
    "The Active Directory domain's NetBIOS name.",
  ),
  "cacheNetBiosName": z.string().describe(
    "The NetBIOS name to assign to the HPC Cache when it joins the Active Directory domain as a server. Length must 1-15 characters from the class [-0-9a-zA-Z].",
  ),
  "credentials": CacheActiveDirectorySettingsCredentialsInput.describe(
    "Active Directory admin credentials used to join the HPC Cache to a domain.",
  ).nullish(),
});

const CacheUsernameDownloadSettingsCredentialsInput = z.object({
  "bindDn": z.string().describe(
    "The Bind Distinguished Name identity to be used in the secure LDAP connection. This value is stored encrypted and not returned on response.",
  ).nullish(),
  "bindPassword": z.string().meta({ sensitive: true }).describe(
    "The Bind password to be used in the secure LDAP connection. This value is stored encrypted and not returned on response.",
  ).nullish(),
});

const CacheUsernameDownloadSettingsInput = z.object({
  "extendedGroups": z.boolean().describe(
    "Whether or not Extended Groups is enabled.",
  ).nullish(),
  "usernameSource": z.string().describe(
    "This setting determines how the cache gets username and group names for clients. Known values: AD, LDAP, File, None.",
  ).nullish(),
  "groupFileURI": z.string().describe(
    "The URI of the file containing group information (in /etc/group file format). This field must be populated when 'usernameSource' is set to 'File'.",
  ).nullish(),
  "userFileURI": z.string().describe(
    "The URI of the file containing user information (in /etc/passwd file format). This field must be populated when 'usernameSource' is set to 'File'.",
  ).nullish(),
  "ldapServer": z.string().describe(
    "The fully qualified domain name or IP address of the LDAP server to use.",
  ).nullish(),
  "ldapBaseDN": z.string().describe(
    "The base distinguished name for the LDAP domain.",
  ).nullish(),
  "encryptLdapConnection": z.boolean().describe(
    "Whether or not the LDAP connection should be encrypted.",
  ).nullish(),
  "requireValidCertificate": z.boolean().describe(
    "Determines if the certificates must be validated by a certificate authority. When true, caCertificateURI must be provided.",
  ).nullish(),
  "autoDownloadCertificate": z.boolean().describe(
    "Determines if the certificate should be automatically downloaded. This applies to 'caCertificateURI' only if 'requireValidCertificate' is true.",
  ).nullish(),
  "caCertificateURI": z.string().describe(
    "The URI of the CA certificate to validate the LDAP secure connection. This field must be populated when 'requireValidCertificate' is set to true.",
  ).nullish(),
  "credentials": CacheUsernameDownloadSettingsCredentialsInput.describe(
    "When present, these are the credentials for the secure LDAP connection.",
  ).nullish(),
});

const CacheDirectorySettingsInput = z.object({
  "activeDirectory": CacheActiveDirectorySettingsInput.describe(
    "Specifies settings for joining the HPC Cache to an Active Directory domain.",
  ).nullish(),
  "usernameDownload": CacheUsernameDownloadSettingsInput.describe(
    "Specifies settings for Extended Groups. Extended Groups allows users to be members of more than 16 groups.",
  ).nullish(),
});

const PrimingJobInput = z.object({
  "primingJobName": z.string().describe(
    "The priming job name. Set at create; cannot change.",
  ),
  "primingManifestUrl": z.string().meta({ sensitive: true }).describe(
    "The URL for the priming manifest file to download. This file must be readable from the HPC Cache. When the file is in Azure blob storage the URL should include a Shared Access Signature (SAS) granting read permissions on the blob. Set at create; cannot change.",
  ),
});

const CachePropertiesInput = z.object({
  "cacheSizeGB": z.number().int().describe(
    "The size of this Cache, in GB. Set at create; cannot change.",
  ).nullish(),
  "subnet": z.string().describe(
    "Subnet used for the cache. Set at create; cannot change.",
  ).nullish(),
  "upgradeSettings": CacheUpgradeSettingsInput.describe(
    "Upgrade settings of the cache.",
  ).nullish(),
  "networkSettings": CacheNetworkSettingsInput.describe(
    "Specifies network settings of the cache.",
  ).nullish(),
  "encryptionSettings": CacheEncryptionSettingsInput.describe(
    "Specifies encryption settings of the cache.",
  ).nullish(),
  "securitySettings": CacheSecuritySettingsInput.describe(
    "Specifies security settings of the cache.",
  ).nullish(),
  "directoryServicesSettings": CacheDirectorySettingsInput.describe(
    "Specifies Directory Services settings of the cache.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "Availability zones for resources. This field should only contain a single element in the array. Set at create; cannot change.",
  ).nullish(),
  "primingJobs": z.array(PrimingJobInput).describe(
    "Specifies the priming jobs defined in the cache.",
  ).nullish(),
});

const UserAssignedIdentitiesValueInput = z.object({});

const CacheIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe("The type of identity used for the cache").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueInput.nullable(),
  ).describe(
    "A dictionary where each key is a user assigned identity resource ID, and each key's value is an empty dictionary.",
  ).nullish(),
});

const CacheSkuInput = z.object({
  "name": z.string().describe("SKU name for this cache.").nullish(),
});

const CacheUpgradeSettingsCreate: z.ZodType = z.object({
  "upgradeScheduleEnabled": z.boolean().nullish(),
  "scheduledTime": z.string().nullish(),
});

const CacheNetworkSettingsCreate: z.ZodType = z.object({
  "mtu": z.number().int().nullish(),
  "dnsServers": z.array(z.string()).nullish(),
  "dnsSearchDomain": z.string().nullish(),
  "ntpServer": z.string().nullish(),
});

const KeyVaultKeyReferenceSourceVaultCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultKeyReferenceCreate: z.ZodType = z.object({
  "keyUrl": z.string().nullish(),
  "sourceVault": KeyVaultKeyReferenceSourceVaultCreate.nullish(),
});

const CacheEncryptionSettingsCreate: z.ZodType = z.object({
  "keyEncryptionKey": KeyVaultKeyReferenceCreate.nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().nullish(),
});

const NfsAccessRuleCreate: z.ZodType = z.object({
  "scope": z.string().nullish(),
  "filter": z.string().nullish(),
  "access": z.string().nullish(),
  "suid": z.boolean().nullish(),
  "submountAccess": z.boolean().nullish(),
  "rootSquash": z.boolean().nullish(),
  "anonymousUID": z.string().nullish(),
  "anonymousGID": z.string().nullish(),
});

const NfsAccessPolicyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "accessRules": z.array(NfsAccessRuleCreate).nullish(),
});

const CacheSecuritySettingsCreate: z.ZodType = z.object({
  "accessPolicies": z.array(NfsAccessPolicyCreate).nullish(),
});

const CacheActiveDirectorySettingsCredentialsCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const CacheActiveDirectorySettingsCreate: z.ZodType = z.object({
  "primaryDnsIpAddress": z.string().nullish(),
  "secondaryDnsIpAddress": z.string().nullish(),
  "domainName": z.string().nullish(),
  "domainNetBiosName": z.string().nullish(),
  "cacheNetBiosName": z.string().nullish(),
  "credentials": CacheActiveDirectorySettingsCredentialsCreate.nullish(),
});

const CacheUsernameDownloadSettingsCredentialsCreate: z.ZodType = z.object({
  "bindDn": z.string().nullish(),
  "bindPassword": z.string().nullish(),
});

const CacheUsernameDownloadSettingsCreate: z.ZodType = z.object({
  "extendedGroups": z.boolean().nullish(),
  "usernameSource": z.string().nullish(),
  "groupFileURI": z.string().nullish(),
  "userFileURI": z.string().nullish(),
  "ldapServer": z.string().nullish(),
  "ldapBaseDN": z.string().nullish(),
  "encryptLdapConnection": z.boolean().nullish(),
  "requireValidCertificate": z.boolean().nullish(),
  "autoDownloadCertificate": z.boolean().nullish(),
  "caCertificateURI": z.string().nullish(),
  "credentials": CacheUsernameDownloadSettingsCredentialsCreate.nullish(),
});

const CacheDirectorySettingsCreate: z.ZodType = z.object({
  "activeDirectory": CacheActiveDirectorySettingsCreate.nullish(),
  "usernameDownload": CacheUsernameDownloadSettingsCreate.nullish(),
});

const PrimingJobCreate: z.ZodType = z.object({
  "primingJobName": z.string().nullish(),
  "primingManifestUrl": z.string().nullish(),
});

const CachePropertiesCreate: z.ZodType = z.object({
  "cacheSizeGB": z.number().int().nullish(),
  "subnet": z.string().nullish(),
  "upgradeSettings": CacheUpgradeSettingsCreate.nullish(),
  "networkSettings": CacheNetworkSettingsCreate.nullish(),
  "encryptionSettings": CacheEncryptionSettingsCreate.nullish(),
  "securitySettings": CacheSecuritySettingsCreate.nullish(),
  "directoryServicesSettings": CacheDirectorySettingsCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "primingJobs": z.array(PrimingJobCreate).nullish(),
});

const UserAssignedIdentitiesValueCreate: z.ZodType = z.object({});

const CacheIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueCreate.nullable(),
  ).nullish(),
});

const CacheSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const CacheUpgradeSettingsUpdate: z.ZodType = z.object({
  "upgradeScheduleEnabled": z.boolean().nullish(),
  "scheduledTime": z.string().nullish(),
});

const CacheNetworkSettingsUpdate: z.ZodType = z.object({
  "mtu": z.number().int().nullish(),
  "dnsServers": z.array(z.string()).nullish(),
  "dnsSearchDomain": z.string().nullish(),
  "ntpServer": z.string().nullish(),
});

const KeyVaultKeyReferenceSourceVaultUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultKeyReferenceUpdate: z.ZodType = z.object({
  "keyUrl": z.string().nullish(),
  "sourceVault": KeyVaultKeyReferenceSourceVaultUpdate.nullish(),
});

const CacheEncryptionSettingsUpdate: z.ZodType = z.object({
  "keyEncryptionKey": KeyVaultKeyReferenceUpdate.nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().nullish(),
});

const NfsAccessRuleUpdate: z.ZodType = z.object({
  "scope": z.string().nullish(),
  "filter": z.string().nullish(),
  "access": z.string().nullish(),
  "suid": z.boolean().nullish(),
  "submountAccess": z.boolean().nullish(),
  "rootSquash": z.boolean().nullish(),
  "anonymousUID": z.string().nullish(),
  "anonymousGID": z.string().nullish(),
});

const NfsAccessPolicyUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "accessRules": z.array(NfsAccessRuleUpdate).nullish(),
});

const CacheSecuritySettingsUpdate: z.ZodType = z.object({
  "accessPolicies": z.array(NfsAccessPolicyUpdate).nullish(),
});

const CacheActiveDirectorySettingsCredentialsUpdate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const CacheActiveDirectorySettingsUpdate: z.ZodType = z.object({
  "primaryDnsIpAddress": z.string().nullish(),
  "secondaryDnsIpAddress": z.string().nullish(),
  "domainName": z.string().nullish(),
  "domainNetBiosName": z.string().nullish(),
  "cacheNetBiosName": z.string().nullish(),
  "credentials": CacheActiveDirectorySettingsCredentialsUpdate.nullish(),
});

const CacheUsernameDownloadSettingsCredentialsUpdate: z.ZodType = z.object({
  "bindDn": z.string().nullish(),
  "bindPassword": z.string().nullish(),
});

const CacheUsernameDownloadSettingsUpdate: z.ZodType = z.object({
  "extendedGroups": z.boolean().nullish(),
  "usernameSource": z.string().nullish(),
  "groupFileURI": z.string().nullish(),
  "userFileURI": z.string().nullish(),
  "ldapServer": z.string().nullish(),
  "ldapBaseDN": z.string().nullish(),
  "encryptLdapConnection": z.boolean().nullish(),
  "requireValidCertificate": z.boolean().nullish(),
  "autoDownloadCertificate": z.boolean().nullish(),
  "caCertificateURI": z.string().nullish(),
  "credentials": CacheUsernameDownloadSettingsCredentialsUpdate.nullish(),
});

const CacheDirectorySettingsUpdate: z.ZodType = z.object({
  "activeDirectory": CacheActiveDirectorySettingsUpdate.nullish(),
  "usernameDownload": CacheUsernameDownloadSettingsUpdate.nullish(),
});

const PrimingJobUpdate: z.ZodType = z.object({});

const CachePropertiesUpdate: z.ZodType = z.object({
  "upgradeSettings": CacheUpgradeSettingsUpdate.nullish(),
  "networkSettings": CacheNetworkSettingsUpdate.nullish(),
  "encryptionSettings": CacheEncryptionSettingsUpdate.nullish(),
  "securitySettings": CacheSecuritySettingsUpdate.nullish(),
  "directoryServicesSettings": CacheDirectorySettingsUpdate.nullish(),
  "primingJobs": z.array(PrimingJobUpdate).nullish(),
});

const UserAssignedIdentitiesValueUpdate: z.ZodType = z.object({});

const CacheIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueUpdate.nullable(),
  ).nullish(),
});

const StorageTargetSpaceAllocationInput = z.object({
  "name": z.string().describe("Name of the storage target.").nullish(),
  "allocationPercentage": z.number().int().describe(
    "The percentage of cache space allocated for this storage target",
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

const Condition = z.looseObject({
  "timestamp": z.string().describe("The time when the condition was raised.")
    .nullish(),
  "message": z.string().describe("The issue requiring attention.").nullish(),
});

const CacheHealth = z.looseObject({
  "state": z.string().describe(
    "List of cache health states. Down is when the cluster is not responding.  Degraded is when its functioning but has some alerts. Transitioning when it is creating or deleting. Unknown will be returned in old api versions when a new value is added in future versions. WaitingForKey is when the create is waiting for the system assigned identity to be given access to the encryption key in the encryption settings.",
  ).nullish(),
  "statusDescription": z.string().describe("Describes explanation of state.")
    .nullish(),
  "conditions": z.array(Condition).describe(
    "Outstanding conditions that need to be investigated and resolved.",
  ).nullish(),
});

const CacheUpgradeStatus = z.looseObject({
  "currentFirmwareVersion": z.string().describe(
    "Version string of the firmware currently installed on this cache.",
  ).nullish(),
  "firmwareUpdateStatus": z.string().describe(
    "True if there is a firmware update ready to install on this cache. The firmware will automatically be installed after firmwareUpdateDeadline if not triggered earlier via the upgrade operation.",
  ).nullish(),
  "firmwareUpdateDeadline": z.string().describe(
    "Time at which the pending firmware update will automatically be installed on the cache.",
  ).nullish(),
  "lastFirmwareUpdate": z.string().describe(
    "Time of the last successful firmware update.",
  ).nullish(),
  "pendingFirmwareVersion": z.string().describe(
    "When firmwareUpdateAvailable is true, this field holds the version string for the update.",
  ).nullish(),
});

const CacheUpgradeSettings = z.looseObject({
  "upgradeScheduleEnabled": z.boolean().describe(
    "True if the user chooses to select an installation time between now and firmwareUpdateDeadline. Else the firmware will automatically be installed after firmwareUpdateDeadline if not triggered earlier via the upgrade operation.",
  ).nullish(),
  "scheduledTime": z.string().describe(
    "When upgradeScheduleEnabled is true, this field holds the user-chosen upgrade time. At the user-chosen time, the firmware update will automatically be installed on the cache.",
  ).nullish(),
});

const CacheNetworkSettings = z.looseObject({
  "mtu": z.number().int().describe(
    "The IPv4 maximum transmission unit configured for the subnet.",
  ).nullish(),
  "utilityAddresses": z.array(z.string()).describe(
    "Array of additional IP addresses used by this cache.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe(
    "DNS servers for the cache to use.  It will be set from the network configuration if no value is provided.",
  ).nullish(),
  "dnsSearchDomain": z.string().describe("DNS search domain").nullish(),
  "ntpServer": z.string().describe(
    "NTP server IP Address or FQDN for the cache to use. The default is time.windows.com.",
  ).nullish(),
});

const KeyVaultKeyReferenceSourceVault = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
});

const KeyVaultKeyReference = z.looseObject({
  "keyUrl": z.string().describe(
    "The URL referencing a key encryption key in key vault.",
  ).nullish(),
  "sourceVault": KeyVaultKeyReferenceSourceVault.describe(
    "Describes a resource Id to source key vault.",
  ).nullish(),
});

const CacheEncryptionSettings = z.looseObject({
  "keyEncryptionKey": KeyVaultKeyReference.meta({ sensitive: true }).describe(
    "Specifies the location of the key encryption key in key vault.",
  ).nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().describe(
    "Specifies whether the service will automatically rotate to the newest version of the key in the key vault.",
  ).nullish(),
});

const NfsAccessRule = z.looseObject({
  "scope": z.string().describe(
    "Scope for this rule. The scope and filter determine which clients match the rule.",
  ).nullish(),
  "filter": z.string().describe(
    "Filter applied to the scope for this rule. The filter's format depends on its scope. 'default' scope matches all clients and has no filter value. 'network' scope takes a filter in CIDR format (for example, 10.99.1.0/24). 'host' takes an IP address or fully qualified domain name as filter. If a client does not match any filter rule and there is no default rule, access is denied.",
  ).nullish(),
  "access": z.string().describe("Access allowed by this rule.").nullish(),
  "suid": z.boolean().describe("Allow SUID semantics.").nullish(),
  "submountAccess": z.boolean().describe(
    "For the default policy, allow access to subdirectories under the root export. If this is set to no, clients can only mount the path '/'. If set to yes, clients can mount a deeper path, like '/a/b'.",
  ).nullish(),
  "rootSquash": z.boolean().describe(
    "Map root accesses to anonymousUID and anonymousGID.",
  ).nullish(),
  "anonymousUID": z.string().describe(
    "UID value that replaces 0 when rootSquash is true. 65534 will be used if not provided.",
  ).nullish(),
  "anonymousGID": z.string().describe(
    "GID value that replaces 0 when rootSquash is true. This will use the value of anonymousUID if not provided.",
  ).nullish(),
});

const NfsAccessPolicy = z.looseObject({
  "name": z.string().describe(
    "Name identifying this policy. Access Policy names are not case sensitive.",
  ).nullish(),
  "accessRules": z.array(NfsAccessRule).describe(
    "The set of rules describing client accesses allowed under this policy.",
  ).nullish(),
});

const CacheSecuritySettings = z.looseObject({
  "accessPolicies": z.array(NfsAccessPolicy).describe(
    "NFS access policies defined for this cache.",
  ).nullish(),
});

const CacheActiveDirectorySettingsCredentials = z.looseObject({
  "username": z.string().describe(
    "Username of the Active Directory domain administrator. This value is stored encrypted and not returned on response.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Plain text password of the Active Directory domain administrator. This value is stored encrypted and not returned on response.",
  ).nullish(),
});

const CacheActiveDirectorySettings = z.looseObject({
  "primaryDnsIpAddress": z.string().describe(
    "Primary DNS IP address used to resolve the Active Directory domain controller's fully qualified domain name.",
  ).nullish(),
  "secondaryDnsIpAddress": z.string().describe(
    "Secondary DNS IP address used to resolve the Active Directory domain controller's fully qualified domain name.",
  ).nullish(),
  "domainName": z.string().describe(
    "The fully qualified domain name of the Active Directory domain controller.",
  ).nullish(),
  "domainNetBiosName": z.string().describe(
    "The Active Directory domain's NetBIOS name.",
  ).nullish(),
  "cacheNetBiosName": z.string().describe(
    "The NetBIOS name to assign to the HPC Cache when it joins the Active Directory domain as a server. Length must 1-15 characters from the class [-0-9a-zA-Z].",
  ).nullish(),
  "domainJoined": z.string().describe(
    "True if the HPC Cache is joined to the Active Directory domain.",
  ).nullish(),
  "credentials": CacheActiveDirectorySettingsCredentials.describe(
    "Active Directory admin credentials used to join the HPC Cache to a domain.",
  ).nullish(),
});

const CacheUsernameDownloadSettingsCredentials = z.looseObject({
  "bindDn": z.string().describe(
    "The Bind Distinguished Name identity to be used in the secure LDAP connection. This value is stored encrypted and not returned on response.",
  ).nullish(),
  "bindPassword": z.string().meta({ sensitive: true }).describe(
    "The Bind password to be used in the secure LDAP connection. This value is stored encrypted and not returned on response.",
  ).nullish(),
});

const CacheUsernameDownloadSettings = z.looseObject({
  "extendedGroups": z.boolean().describe(
    "Whether or not Extended Groups is enabled.",
  ).nullish(),
  "usernameSource": z.string().describe(
    "This setting determines how the cache gets username and group names for clients.",
  ).nullish(),
  "groupFileURI": z.string().describe(
    "The URI of the file containing group information (in /etc/group file format). This field must be populated when 'usernameSource' is set to 'File'.",
  ).nullish(),
  "userFileURI": z.string().describe(
    "The URI of the file containing user information (in /etc/passwd file format). This field must be populated when 'usernameSource' is set to 'File'.",
  ).nullish(),
  "ldapServer": z.string().describe(
    "The fully qualified domain name or IP address of the LDAP server to use.",
  ).nullish(),
  "ldapBaseDN": z.string().describe(
    "The base distinguished name for the LDAP domain.",
  ).nullish(),
  "encryptLdapConnection": z.boolean().describe(
    "Whether or not the LDAP connection should be encrypted.",
  ).nullish(),
  "requireValidCertificate": z.boolean().describe(
    "Determines if the certificates must be validated by a certificate authority. When true, caCertificateURI must be provided.",
  ).nullish(),
  "autoDownloadCertificate": z.boolean().describe(
    "Determines if the certificate should be automatically downloaded. This applies to 'caCertificateURI' only if 'requireValidCertificate' is true.",
  ).nullish(),
  "caCertificateURI": z.string().describe(
    "The URI of the CA certificate to validate the LDAP secure connection. This field must be populated when 'requireValidCertificate' is set to true.",
  ).nullish(),
  "usernameDownloaded": z.string().describe(
    "Indicates whether or not the HPC Cache has performed the username download successfully.",
  ).nullish(),
  "credentials": CacheUsernameDownloadSettingsCredentials.describe(
    "When present, these are the credentials for the secure LDAP connection.",
  ).nullish(),
});

const CacheDirectorySettings = z.looseObject({
  "activeDirectory": CacheActiveDirectorySettings.describe(
    "Specifies settings for joining the HPC Cache to an Active Directory domain.",
  ).nullish(),
  "usernameDownload": CacheUsernameDownloadSettings.describe(
    "Specifies settings for Extended Groups. Extended Groups allows users to be members of more than 16 groups.",
  ).nullish(),
});

const PrimingJob = z.looseObject({
  "primingJobName": z.string().describe("The priming job name.").nullish(),
  "primingManifestUrl": z.string().meta({ sensitive: true }).describe(
    "The URL for the priming manifest file to download. This file must be readable from the HPC Cache. When the file is in Azure blob storage the URL should include a Shared Access Signature (SAS) granting read permissions on the blob.",
  ).nullish(),
  "primingJobId": z.string().describe(
    "The unique identifier of the priming job.",
  ).nullish(),
  "primingJobState": z.string().describe("The state of the priming operation.")
    .nullish(),
  "primingJobStatus": z.string().describe("The status code of the priming job.")
    .nullish(),
  "primingJobDetails": z.string().describe(
    "The job details or error information if any.",
  ).nullish(),
  "primingJobPercentComplete": z.number().describe(
    "The current progress of the priming job, as a percentage.",
  ).nullish(),
});

const StorageTargetSpaceAllocation = z.looseObject({
  "name": z.string().describe("Name of the storage target.").nullish(),
  "allocationPercentage": z.number().int().describe(
    "The percentage of cache space allocated for this storage target",
  ).nullish(),
});

const CacheProperties = z.looseObject({
  "cacheSizeGB": z.number().int().describe("The size of this Cache, in GB.")
    .nullish(),
  "health": CacheHealth.describe("Health of the cache.").nullish(),
  "mountAddresses": z.array(z.string()).describe(
    "Array of IPv4 addresses that can be used by clients mounting this cache.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "ARM provisioning state, see https://github.com/Azure/azure-resource-manager-rpc/blob/master/v1.0/Addendum.md#provisioningstate-property",
  ).nullish(),
  "subnet": z.string().describe("Subnet used for the cache.").nullish(),
  "upgradeStatus": CacheUpgradeStatus.describe("Upgrade status of the cache.")
    .nullish(),
  "upgradeSettings": CacheUpgradeSettings.describe(
    "Upgrade settings of the cache.",
  ).nullish(),
  "networkSettings": CacheNetworkSettings.describe(
    "Specifies network settings of the cache.",
  ).nullish(),
  "encryptionSettings": CacheEncryptionSettings.describe(
    "Specifies encryption settings of the cache.",
  ).nullish(),
  "securitySettings": CacheSecuritySettings.describe(
    "Specifies security settings of the cache.",
  ).nullish(),
  "directoryServicesSettings": CacheDirectorySettings.describe(
    "Specifies Directory Services settings of the cache.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "Availability zones for resources. This field should only contain a single element in the array.",
  ).nullish(),
  "primingJobs": z.array(PrimingJob).describe(
    "Specifies the priming jobs defined in the cache.",
  ).nullish(),
  "spaceAllocation": z.array(StorageTargetSpaceAllocation).describe(
    "Specifies the space allocation percentage for each storage target in the cache.",
  ).nullish(),
});

const UserAssignedIdentitiesValue = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the user-assigned identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The client ID of the user-assigned identity.",
  ).nullish(),
});

const CacheIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID for the system-assigned identity of the cache.",
  ).nullish(),
  "tenantId": z.string().describe("The tenant ID associated with the cache.")
    .nullish(),
  "type": z.string().describe("The type of identity used for the cache")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValue.nullable(),
  ).describe(
    "A dictionary where each key is a user assigned identity resource ID, and each key's value is an empty dictionary.",
  ).nullish(),
});

const CacheSku = z.looseObject({
  "name": z.string().describe("SKU name for this cache.").nullish(),
});

const Cache = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of cache. Length of name must not be greater than 80 and chars must be from the [-0-9a-zA-Z_] char class.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CacheProperties.describe("Properties of the cache.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("Region name string.").nullish(),
  "identity": CacheIdentity.describe(
    "The identity of the cache, if configured.",
  ).nullish(),
  "sku": CacheSku.describe("SKU for the cache.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CachePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "identity": CacheIdentityCreate.nullish(),
  "sku": CacheSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": CachePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": CacheIdentityUpdate.nullish(),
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
  "name": z.string().describe("Name of the cache (path parameter cacheName).")
    .optional(),
  "properties": CachePropertiesInput.describe("Properties of the cache.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "Region name string. Set at create; cannot change.",
  ).nullish(),
  "identity": CacheIdentityInput.describe(
    "The identity of the cache, if configured.",
  ).nullish(),
  "sku": CacheSkuInput.describe(
    "SKU for the cache. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.StorageCache/caches. Registered at `@swamp/azure/storagecache/cache`. */
export const model = {
  type: "@swamp/azure/storagecache/cache",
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
      description: "Microsoft.StorageCache/caches as last read from Azure",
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
      description: "A cache found by list, named from its ARM ID",
      schema: Cache,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cache, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns a cache.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cache is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a cache instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Schedules a cache for deletion.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cache resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "debugInfo": {
      description:
        "Tells a cache to write generate debug info for support to process.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["debugInfo"], "debugInfo", args, true),
    },
    "flush": {
      description:
        "Tells a cache to write all dirty data to the Storage Target(s). During the flush, clients will see errors returned until the flush is complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["flush"], "flush", args, true),
    },
    "start": {
      description: "Tells a Stopped state cache to transition to Active state.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Tells an Active cache to transition to Stopped state.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "startPrimingJob": {
      description:
        "Create a priming job. This operation is only allowed when the cache is healthy.",
      arguments: z.object({
        "primingJobName": z.string().describe(
          "The priming job name. Set at create; cannot change.",
        ).nullish(),
        "primingManifestUrl": z.string().meta({ sensitive: true }).describe(
          "The URL for the priming manifest file to download. This file must be readable from the HPC Cache. When the file is in Azure blob storage the URL should include a Shared Access Signature (SAS) granting read permissions on the blob. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startPrimingJob"],
          "startPrimingJob",
          args,
          true,
        ),
    },
    "stopPrimingJob": {
      description: "Schedule a priming job for deletion.",
      arguments: z.object({
        "primingJobId": z.string().describe(
          "The unique identifier of the priming job.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopPrimingJob"],
          "stopPrimingJob",
          args,
          true,
        ),
    },
    "pausePrimingJob": {
      description: "Schedule a priming job to be paused.",
      arguments: z.object({
        "primingJobId": z.string().describe(
          "The unique identifier of the priming job.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["pausePrimingJob"],
          "pausePrimingJob",
          args,
          true,
        ),
    },
    "resumePrimingJob": {
      description: "Resumes a paused priming job.",
      arguments: z.object({
        "primingJobId": z.string().describe(
          "The unique identifier of the priming job.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resumePrimingJob"],
          "resumePrimingJob",
          args,
          true,
        ),
    },
    "upgradeFirmware": {
      description:
        "Upgrade a cache's firmware if a new version is available. Otherwise, this operation has no effect.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upgradeFirmware"],
          "upgradeFirmware",
          args,
          true,
        ),
    },
    "spaceAllocation": {
      description: "Update cache space allocation.",
      arguments: z.object({
        "body": z.array(StorageTargetSpaceAllocationInput).describe(
          "Request body",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["spaceAllocation"],
          "spaceAllocation",
          args,
          true,
        ),
    },
  },
};
