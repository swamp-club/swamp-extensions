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

// Auto-generated extension model for @swamp/azure/cache/redis-enterprise
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cache/redisEnterprise.
 *
 * Describes the Redis Enterprise cluster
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Cache/redisEnterprise",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
  "listSkusForScaling": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/listSkusForScaling",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
    ],
  },
  "unlinkMigratedEndpoint": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/unlinkMigratedEndpoint",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
    ],
  },
  "listByCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cache",
    "resourceType": "redisEnterprise",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-09-01",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-07-01",
      "2025-05-01-preview",
      "2025-04-01",
      "2024-10-01",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-03-01-preview",
      "2024-02-01",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-03-01-preview",
      "2022-11-01-preview",
      "2022-01-01",
      "2021-08-01",
      "2021-03-01",
      "2021-02-01-preview",
      "2020-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-09-01",
        null,
      ],
      [
        "tags",
        "2021-03-01",
        null,
      ],
      [
        "location",
        "2021-03-01",
        null,
      ],
      [
        "properties",
        "2021-03-01",
        null,
      ],
      [
        "properties.highAvailability",
        "2025-04-01",
        null,
      ],
      [
        "properties.minimumTlsVersion",
        "2021-03-01",
        null,
      ],
      [
        "properties.encryption",
        "2023-11-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption",
        "2023-11-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity",
        "2023-11-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity.userAssignedIdentityResourceId",
        "2023-11-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity.identityType",
        "2023-11-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyUrl",
        "2023-11-01",
        null,
      ],
      [
        "properties.maintenanceConfiguration",
        "2026-09-01",
        null,
      ],
      [
        "properties.maintenanceConfiguration.maintenanceWindows",
        "2026-09-01",
        null,
      ],
      [
        "properties.maintenanceConfiguration.maintenanceWindows[].type",
        "2026-09-01",
        null,
      ],
      [
        "properties.maintenanceConfiguration.maintenanceWindows[].duration",
        "2026-09-01",
        null,
      ],
      [
        "properties.maintenanceConfiguration.maintenanceWindows[].startHourUtc",
        "2026-09-01",
        null,
      ],
      [
        "properties.maintenanceConfiguration.maintenanceWindows[].schedule",
        "2026-09-01",
        null,
      ],
      [
        "properties.maintenanceConfiguration.maintenanceWindows[].schedule.dayOfWeek",
        "2026-09-01",
        null,
      ],
      [
        "properties.firewallRules",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.firewallRules[].name",
        "2026-09-01",
        null,
      ],
      [
        "properties.firewallRules[].sourceAddressPrefix",
        "2026-09-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2025-07-01",
        null,
      ],
      [
        "sku",
        "2021-03-01",
        null,
      ],
      [
        "sku.name",
        "2021-03-01",
        null,
      ],
      [
        "sku.capacity",
        "2021-03-01",
        null,
      ],
      [
        "zones",
        "2021-03-01",
        null,
      ],
      [
        "identity",
        "2023-11-01",
        null,
      ],
      [
        "identity.type",
        "2023-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ClusterPropertiesEncryptionCustomerManagedKeyEncryptionKeyIdentityInput =
  z.object({
    "userAssignedIdentityResourceId": z.string().describe(
      "User assigned identity to use for accessing key encryption key Url. Ex: /subscriptions/<sub uuid>/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId.",
    ).nullish(),
    "identityType": z.string().describe(
      "Only userAssignedIdentity is supported in this API version; other types may be supported in the future Known values: systemAssignedIdentity, userAssignedIdentity.",
    ).nullish(),
  });

const ClusterPropertiesEncryptionCustomerManagedKeyEncryptionInput = z.object({
  "keyEncryptionKeyIdentity":
    ClusterPropertiesEncryptionCustomerManagedKeyEncryptionKeyIdentityInput
      .describe(
        "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault.",
      ).nullish(),
  "keyEncryptionKeyUrl": z.string().describe(
    "Key encryption key Url, versioned only. Ex: https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78",
  ).nullish(),
});

const ClusterPropertiesEncryptionInput = z.object({
  "customerManagedKeyEncryption":
    ClusterPropertiesEncryptionCustomerManagedKeyEncryptionInput.describe(
      "All Customer-managed key encryption properties for the resource. Set this to an empty object to use Microsoft-managed key encryption.",
    ).nullish(),
});

const MaintenanceWindowScheduleInput = z.object({
  "dayOfWeek": z.string().describe(
    "Day of week. Required when the maintenance window type is 'Weekly'. Known values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
  ).nullish(),
});

const MaintenanceWindowInput = z.object({
  "type": z.string().describe("Maintenance window type. Known values: Weekly."),
  "duration": z.string().describe(
    "Duration in ISO-8601 format, for example 'PT5H'.",
  ),
  "startHourUtc": z.number().int().describe(
    "Start hour (0-23) in UTC when the maintenance window begins.",
  ),
  "schedule": MaintenanceWindowScheduleInput.describe(
    "Recurring schedule for the maintenance window.",
  ),
});

const MaintenanceConfigurationInput = z.object({
  "maintenanceWindows": z.array(MaintenanceWindowInput).describe(
    "Custom maintenance windows that apply to the cluster.",
  ).nullish(),
});

const FirewallRuleInput = z.object({
  "name": z.string().describe(
    "The name of the firewall rule, unique within the cluster ignoring case. Must be 1-80 characters and contain only letters, numbers, hyphens, or underscores.",
  ),
  "sourceAddressPrefix": z.string().describe(
    'An IPv4 address (for example, "203.0.113.1"), IPv4 CIDR prefix (for example, "203.0.113.0/24"), or Azure service tag (for example, "AzureCloud"). IPv6 addresses are not supported.',
  ),
});

const ClusterCreatePropertiesInput = z.object({
  "highAvailability": z.string().describe(
    "Enabled by default. If highAvailability is disabled, the data set is not replicated. This affects the availability SLA, and increases the risk of data loss. Known values: Enabled, Disabled.",
  ).nullish(),
  "minimumTlsVersion": z.string().describe(
    "The minimum TLS version for the cluster to support, e.g. '1.2'. Newer versions can be added in the future. Note that TLS 1.0 and TLS 1.1 are now completely obsolete -- you cannot use them. They are mentioned only for the sake of consistency with old API versions. Known values: 1.0, 1.1, 1.2.",
  ).nullish(),
  "encryption": ClusterPropertiesEncryptionInput.describe(
    "Encryption-at-rest configuration for the cluster.",
  ).nullish(),
  "maintenanceConfiguration": MaintenanceConfigurationInput.describe(
    "Cluster-level maintenance configuration.",
  ).nullish(),
  "firewallRules": z.array(FirewallRuleInput).describe(
    "The complete set of firewall rules for an Azure Managed Redis (AMR) cluster. At most 250 rules are supported, and non-empty rules require publicNetworkAccess to be Enabled.\n\nOn PUT, the supplied array replaces all existing rules. Omitting this property or supplying an empty array clears all rules.\n\nOn PATCH, omitting this property preserves existing rules. A supplied array replaces all existing rules; rules absent from it are deleted. Supplying an empty array clears all rules.\n\nDisabling publicNetworkAccess also clears existing rules. With publicNetworkAccess Enabled, an empty rule set allows all public traffic; it does not deny all traffic.\n\nFirewall rule changes cannot be combined with scaling or encryption changes in the same update request.",
  ).nullish(),
  "publicNetworkAccess": z.string().nullable().describe(
    "Whether or not public network traffic can access the Redis cluster. Only 'Enabled' or 'Disabled' can be set. null is returned only for clusters created using an old API version which do not have this property and cannot be set.",
  ),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The level of Redis Enterprise cluster to deploy. Possible values: ('Balanced_B5', 'MemoryOptimized_M10', 'ComputeOptimized_X5', etc.). For more information on SKUs see the latest pricing documentation. Note that additional SKUs may become supported in the future. Known values: Enterprise_E1, Enterprise_E5, Enterprise_E10, Enterprise_E20, Enterprise_E50, Enterprise_E100, Enterprise_E200, Enterprise_E400, EnterpriseFlash_F300, EnterpriseFlash_F700, EnterpriseFlash_F1500, Balanced_B0, Balanced_B1, Balanced_B3, Balanced_B5, Balanced_B10, Balanced_B20, Balanced_B50, Balanced_B100, Balanced_B150, Balanced_B250, Balanced_B350, Balanced_B500, Balanced_B700, Balanced_B1000, MemoryOptimized_M10, MemoryOptimized_M20, MemoryOptimized_M50, MemoryOptimized_M100, MemoryOptimized_M150, MemoryOptimized_M250, MemoryOptimized_M350, MemoryOptimized_M500, MemoryOptimized_M700, MemoryOptimized_M1000, MemoryOptimized_M1500, MemoryOptimized_M2000, ComputeOptimized_X3, ComputeOptimized_X5, ComputeOptimized_X10, ComputeOptimized_X20, ComputeOptimized_X50, ComputeOptimized_X100, ComputeOptimized_X150, ComputeOptimized_X250, ComputeOptimized_X350, ComputeOptimized_X500, ComputeOptimized_X700, FlashOptimized_A250, FlashOptimized_A500, FlashOptimized_A700, FlashOptimized_A1000, FlashOptimized_A1500, FlashOptimized_A2000, FlashOptimized_A4500.",
  ),
  "capacity": z.number().int().describe(
    "This property is only used with Enterprise and EnterpriseFlash SKUs. Determines the size of the cluster. Valid values are (2, 4, 6, ...) for Enterprise SKUs and (3, 9, 15, ...) for EnterpriseFlash SKUs.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityV4Input = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const ClusterPropertiesEncryptionCustomerManagedKeyEncryptionKeyIdentityCreate:
  z.ZodType = z.object({
    "userAssignedIdentityResourceId": z.string().nullish(),
    "identityType": z.string().nullish(),
  });

const ClusterPropertiesEncryptionCustomerManagedKeyEncryptionCreate: z.ZodType =
  z.object({
    "keyEncryptionKeyIdentity":
      ClusterPropertiesEncryptionCustomerManagedKeyEncryptionKeyIdentityCreate
        .nullish(),
    "keyEncryptionKeyUrl": z.string().nullish(),
  });

const ClusterPropertiesEncryptionCreate: z.ZodType = z.object({
  "customerManagedKeyEncryption":
    ClusterPropertiesEncryptionCustomerManagedKeyEncryptionCreate.nullish(),
});

const MaintenanceWindowScheduleCreate: z.ZodType = z.object({
  "dayOfWeek": z.string().nullish(),
});

const MaintenanceWindowCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "duration": z.string().nullish(),
  "startHourUtc": z.number().int().nullish(),
  "schedule": MaintenanceWindowScheduleCreate.nullish(),
});

const MaintenanceConfigurationCreate: z.ZodType = z.object({
  "maintenanceWindows": z.array(MaintenanceWindowCreate).nullish(),
});

const FirewallRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "sourceAddressPrefix": z.string().nullish(),
});

const ClusterCreatePropertiesCreate: z.ZodType = z.object({
  "highAvailability": z.string().nullish(),
  "minimumTlsVersion": z.string().nullish(),
  "encryption": ClusterPropertiesEncryptionCreate.nullish(),
  "maintenanceConfiguration": MaintenanceConfigurationCreate.nullish(),
  "firewallRules": z.array(FirewallRuleCreate).nullish(),
  "publicNetworkAccess": z.string().nullable().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityV4Create: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const ClusterPropertiesEncryptionCustomerManagedKeyEncryptionKeyIdentityUpdate:
  z.ZodType = z.object({
    "userAssignedIdentityResourceId": z.string().nullish(),
    "identityType": z.string().nullish(),
  });

const ClusterPropertiesEncryptionCustomerManagedKeyEncryptionUpdate: z.ZodType =
  z.object({
    "keyEncryptionKeyIdentity":
      ClusterPropertiesEncryptionCustomerManagedKeyEncryptionKeyIdentityUpdate
        .nullish(),
    "keyEncryptionKeyUrl": z.string().nullish(),
  });

const ClusterPropertiesEncryptionUpdate: z.ZodType = z.object({
  "customerManagedKeyEncryption":
    ClusterPropertiesEncryptionCustomerManagedKeyEncryptionUpdate.nullish(),
});

const MaintenanceWindowScheduleUpdate: z.ZodType = z.object({
  "dayOfWeek": z.string().nullish(),
});

const MaintenanceWindowUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "duration": z.string().nullish(),
  "startHourUtc": z.number().int().nullish(),
  "schedule": MaintenanceWindowScheduleUpdate.nullish(),
});

const MaintenanceConfigurationUpdate: z.ZodType = z.object({
  "maintenanceWindows": z.array(MaintenanceWindowUpdate).nullish(),
});

const FirewallRuleUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "sourceAddressPrefix": z.string().nullish(),
});

const ClusterUpdatePropertiesUpdate: z.ZodType = z.object({
  "highAvailability": z.string().nullish(),
  "minimumTlsVersion": z.string().nullish(),
  "encryption": ClusterPropertiesEncryptionUpdate.nullish(),
  "maintenanceConfiguration": MaintenanceConfigurationUpdate.nullish(),
  "firewallRules": z.array(FirewallRuleUpdate).nullish(),
  "publicNetworkAccess": z.string().nullable().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityV4Update: z.ZodType = z.object({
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

const ClusterPropertiesEncryptionCustomerManagedKeyEncryptionKeyIdentity = z
  .looseObject({
    "userAssignedIdentityResourceId": z.string().describe(
      "User assigned identity to use for accessing key encryption key Url. Ex: /subscriptions/<sub uuid>/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId.",
    ).nullish(),
    "identityType": z.string().describe(
      "Only userAssignedIdentity is supported in this API version; other types may be supported in the future",
    ).nullish(),
  });

const ClusterPropertiesEncryptionCustomerManagedKeyEncryption = z.looseObject({
  "keyEncryptionKeyIdentity":
    ClusterPropertiesEncryptionCustomerManagedKeyEncryptionKeyIdentity.describe(
      "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault.",
    ).nullish(),
  "keyEncryptionKeyUrl": z.string().describe(
    "Key encryption key Url, versioned only. Ex: https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78",
  ).nullish(),
});

const ClusterPropertiesEncryption = z.looseObject({
  "customerManagedKeyEncryption":
    ClusterPropertiesEncryptionCustomerManagedKeyEncryption.describe(
      "All Customer-managed key encryption properties for the resource. Set this to an empty object to use Microsoft-managed key encryption.",
    ).nullish(),
});

const MaintenanceWindowSchedule = z.looseObject({
  "dayOfWeek": z.string().describe(
    "Day of week. Required when the maintenance window type is 'Weekly'.",
  ).nullish(),
});

const MaintenanceWindow = z.looseObject({
  "type": z.string().describe("Maintenance window type.").nullish(),
  "duration": z.string().describe(
    "Duration in ISO-8601 format, for example 'PT5H'.",
  ).nullish(),
  "startHourUtc": z.number().int().describe(
    "Start hour (0-23) in UTC when the maintenance window begins.",
  ).nullish(),
  "schedule": MaintenanceWindowSchedule.describe(
    "Recurring schedule for the maintenance window.",
  ).nullish(),
});

const MaintenanceConfiguration = z.looseObject({
  "maintenanceWindows": z.array(MaintenanceWindow).describe(
    "Custom maintenance windows that apply to the cluster.",
  ).nullish(),
});

const FirewallRule = z.looseObject({
  "name": z.string().describe(
    "The name of the firewall rule, unique within the cluster ignoring case. Must be 1-80 characters and contain only letters, numbers, hyphens, or underscores.",
  ).nullish(),
  "sourceAddressPrefix": z.string().describe(
    'An IPv4 address (for example, "203.0.113.1"), IPv4 CIDR prefix (for example, "203.0.113.0/24"), or Azure service tag (for example, "AzureCloud"). IPv6 addresses are not supported.',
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
    "Resource properties.",
  ).nullish(),
});

const ClusterCreateProperties = z.looseObject({
  "highAvailability": z.string().describe(
    "Enabled by default. If highAvailability is disabled, the data set is not replicated. This affects the availability SLA, and increases the risk of data loss.",
  ).nullish(),
  "minimumTlsVersion": z.string().describe(
    "The minimum TLS version for the cluster to support, e.g. '1.2'. Newer versions can be added in the future. Note that TLS 1.0 and TLS 1.1 are now completely obsolete -- you cannot use them. They are mentioned only for the sake of consistency with old API versions.",
  ).nullish(),
  "encryption": ClusterPropertiesEncryption.describe(
    "Encryption-at-rest configuration for the cluster.",
  ).nullish(),
  "maintenanceConfiguration": MaintenanceConfiguration.describe(
    "Cluster-level maintenance configuration.",
  ).nullish(),
  "firewallRules": z.array(FirewallRule).describe(
    "The complete set of firewall rules for an Azure Managed Redis (AMR) cluster. At most 250 rules are supported, and non-empty rules require publicNetworkAccess to be Enabled.\n\nOn PUT, the supplied array replaces all existing rules. Omitting this property or supplying an empty array clears all rules.\n\nOn PATCH, omitting this property preserves existing rules. A supplied array replaces all existing rules; rules absent from it are deleted. Supplying an empty array clears all rules.\n\nDisabling publicNetworkAccess also clears existing rules. With publicNetworkAccess Enabled, an empty rule set allows all public traffic; it does not deny all traffic.\n\nFirewall rule changes cannot be combined with scaling or encryption changes in the same update request.",
  ).nullish(),
  "hostName": z.string().describe("DNS name of the cluster endpoint").nullish(),
  "provisioningState": z.string().describe(
    "Current provisioning status of the cluster",
  ).nullish(),
  "redundancyMode": z.string().describe(
    "Explains the current redundancy strategy of the cluster, which affects the expected SLA.",
  ).nullish(),
  "resourceState": z.string().describe("Current resource status of the cluster")
    .nullish(),
  "redisVersion": z.string().describe(
    "Version of redis the cluster supports, e.g. '6'",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections associated with the specified Redis Enterprise cluster",
  ).nullish(),
  "migratedEndpoint": z.string().describe(
    "The endpoint of the source resource that is currently pointing to this resource as a result of an ACR/ACRE to AMR migration.",
  ).nullish(),
  "publicNetworkAccess": z.string().nullable().describe(
    "Whether or not public network traffic can access the Redis cluster. Only 'Enabled' or 'Disabled' can be set. null is returned only for clusters created using an old API version which do not have this property and cannot be set.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The level of Redis Enterprise cluster to deploy. Possible values: ('Balanced_B5', 'MemoryOptimized_M10', 'ComputeOptimized_X5', etc.). For more information on SKUs see the latest pricing documentation. Note that additional SKUs may become supported in the future.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "This property is only used with Enterprise and EnterpriseFlash SKUs. Determines the size of the cluster. Valid values are (2, 4, 6, ...) for Enterprise SKUs and (3, 9, 15, ...) for EnterpriseFlash SKUs.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentityV4 = z.looseObject({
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
    UserAssignedIdentity.nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Cluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Redis Enterprise cluster. Name must be 1-60 characters long. Allowed characters(A-Z, a-z, 0-9) and hyphen(-). There can be no leading nor trailing nor consecutive hyphens",
  ).nullish(),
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
  "properties": ClusterCreateProperties.describe(
    "Other properties of the cluster.",
  ).nullish(),
  "kind": z.string().describe("Distinguishes the kind of cluster. Read-only.")
    .nullish(),
  "sku": Sku.describe(
    "The SKU to create, which affects price, performance, and features.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "identity": ManagedServiceIdentityV4.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ClusterCreatePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "identity": ManagedServiceIdentityV4Create.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
  "properties": ClusterUpdatePropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityV4Update.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
    "Name of the redis-enterprise (path parameter clusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "highAvailability": z.string().describe(
      "Enabled by default. If highAvailability is disabled, the data set is not replicated. This affects the availability SLA, and increases the risk of data loss. Known values: Enabled, Disabled.",
    ).nullish(),
    "minimumTlsVersion": z.string().describe(
      "The minimum TLS version for the cluster to support, e.g. '1.2'. Newer versions can be added in the future. Note that TLS 1.0 and TLS 1.1 are now completely obsolete -- you cannot use them. They are mentioned only for the sake of consistency with old API versions. Known values: 1.0, 1.1, 1.2.",
    ).nullish(),
    "encryption": ClusterPropertiesEncryptionInput.describe(
      "Encryption-at-rest configuration for the cluster.",
    ).nullish(),
    "maintenanceConfiguration": MaintenanceConfigurationInput.describe(
      "Cluster-level maintenance configuration.",
    ).nullish(),
    "firewallRules": z.array(FirewallRuleInput).describe(
      "The complete set of firewall rules for an Azure Managed Redis (AMR) cluster. At most 250 rules are supported, and non-empty rules require publicNetworkAccess to be Enabled.\n\nOn PUT, the supplied array replaces all existing rules. Omitting this property or supplying an empty array clears all rules.\n\nOn PATCH, omitting this property preserves existing rules. A supplied array replaces all existing rules; rules absent from it are deleted. Supplying an empty array clears all rules.\n\nDisabling publicNetworkAccess also clears existing rules. With publicNetworkAccess Enabled, an empty rule set allows all public traffic; it does not deny all traffic.\n\nFirewall rule changes cannot be combined with scaling or encryption changes in the same update request.",
    ).nullish(),
    "publicNetworkAccess": z.string().nullable().describe(
      "Whether or not public network traffic can access the Redis cluster. Only 'Enabled' or 'Disabled' can be set. null is returned only for clusters created using an old API version which do not have this property and cannot be set.",
    ).nullish(),
  }).describe("Other properties of the cluster.").nullish(),
  "sku": SkuInput.describe(
    "The SKU to create, which affects price, performance, and features.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "identity": ManagedServiceIdentityV4Input.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cache/redisEnterprise. Registered at `@swamp/azure/cache/redis-enterprise`. */
export const model = {
  type: "@swamp/azure/cache/redis-enterprise",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Cache/redisEnterprise as last read from Azure",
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
      description: "A redis-enterprise found by list, named from its ARM ID",
      schema: Cluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the redis-enterprise, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about a Redis Enterprise cluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the redis-enterprise is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing Redis Enterprise cluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Redis Enterprise cache cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List redis-enterprise resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "listSkusForScaling": {
      description:
        "Lists the available SKUs for scaling the Redis Enterprise cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSkusForScaling"],
          "listSkusForScaling",
          args,
          false,
        ),
    },
    "unlinkMigratedEndpoint": {
      description:
        "Unlinks the migrated endpoint from an Azure Managed Redis cluster that was migrated from Azure Cache for Redis Enterprise, removing the source cache endpoint that was redirected to this cluster during migration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unlinkMigratedEndpoint"],
          "unlinkMigratedEndpoint",
          args,
          true,
        ),
    },
    "listByCluster": {
      description:
        "Gets the private link resources that need to be created for a Redis Enterprise cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByCluster"],
          "listByCluster",
          args,
          false,
        ),
    },
  },
};
