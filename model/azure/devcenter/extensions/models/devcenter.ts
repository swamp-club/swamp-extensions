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

// Auto-generated extension model for @swamp/azure/devcenter/devcenter
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevCenter/devcenters.
 *
 * Represents a devcenter resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevCenter/devcenters",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "listByDevCenter": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/images",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevCenter",
    "resourceType": "devcenters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "devCenterName": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01-preview",
        null,
      ],
      [
        "tags",
        "2023-04-01",
        null,
      ],
      [
        "location",
        "2023-04-01",
        null,
      ],
      [
        "properties",
        "2023-04-01",
        null,
      ],
      [
        "properties.encryption",
        "2024-02-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption",
        "2024-02-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity",
        "2024-02-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity.identityType",
        "2024-02-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity.userAssignedIdentityResourceId",
        "2024-02-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity.federatedClientId",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyIdentity.delegatedIdentityClientId",
        "2024-02-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyUrl",
        "2024-02-01",
        null,
      ],
      [
        "properties.displayName",
        "2024-02-01",
        null,
      ],
      [
        "properties.projectCatalogSettings",
        "2024-02-01",
        null,
      ],
      [
        "properties.projectCatalogSettings.catalogItemSyncEnableStatus",
        "2024-02-01",
        null,
      ],
      [
        "properties.networkSettings",
        "2025-02-01",
        null,
      ],
      [
        "properties.networkSettings.microsoftHostedNetworkEnableStatus",
        "2025-02-01",
        null,
      ],
      [
        "properties.devBoxProvisioningSettings",
        "2025-02-01",
        null,
      ],
      [
        "properties.devBoxProvisioningSettings.installAzureMonitorAgentEnableStatus",
        "2025-02-01",
        null,
      ],
      [
        "identity",
        "2023-04-01",
        null,
      ],
      [
        "identity.type",
        "2023-04-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyEncryptionKeyIdentityInput = z.object({
  "identityType": z.string().describe(
    "The type of identity to use. Values can be systemAssignedIdentity, userAssignedIdentity, or delegatedResourceIdentity. Known values: systemAssignedIdentity, userAssignedIdentity, delegatedResourceIdentity.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "User assigned identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "application client identity to use for accessing key encryption key Url in a different tenant. Ex: f83c6b1b-4d34-47e4-bb34-9d83df58b540",
  ).nullish(),
  "delegatedIdentityClientId": z.string().describe(
    "delegated identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity and userAssignedIdentity - internal use only.",
  ).nullish(),
});

const CustomerManagedKeyEncryptionInput = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityInput.describe(
    "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault.",
  ).nullish(),
  "keyEncryptionKeyUrl": z.string().describe(
    "key encryption key Url, versioned or non-versioned. Ex: https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78 or https://contosovault.vault.azure.net/keys/contosokek.",
  ).nullish(),
});

const EncryptionInput = z.object({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionInput.describe(
    "All Customer-managed key encryption properties for the resource.",
  ).nullish(),
});

const DevCenterProjectCatalogSettingsInput = z.object({
  "catalogItemSyncEnableStatus": z.string().describe(
    "Whether project catalogs associated with projects in this dev center can be configured to sync catalog items. Known values: Enabled, Disabled.",
  ).nullish(),
});

const DevCenterNetworkSettingsInput = z.object({
  "microsoftHostedNetworkEnableStatus": z.string().describe(
    "Indicates whether pools in this Dev Center can use Microsoft Hosted Networks. Defaults to Enabled if not set. Known values: Enabled, Disabled.",
  ).nullish(),
});

const DevBoxProvisioningSettingsInput = z.object({
  "installAzureMonitorAgentEnableStatus": z.string().describe(
    "Indicates whether to install the Azure Monitor Agent service on Dev Boxes that belong to this dev center Known values: Enabled, Disabled.",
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

const KeyEncryptionKeyIdentityCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
  "federatedClientId": z.string().nullish(),
  "delegatedIdentityClientId": z.string().nullish(),
});

const CustomerManagedKeyEncryptionCreate: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityCreate.nullish(),
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const EncryptionCreate: z.ZodType = z.object({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionCreate.nullish(),
});

const DevCenterProjectCatalogSettingsCreate: z.ZodType = z.object({
  "catalogItemSyncEnableStatus": z.string().nullish(),
});

const DevCenterNetworkSettingsCreate: z.ZodType = z.object({
  "microsoftHostedNetworkEnableStatus": z.string().nullish(),
});

const DevBoxProvisioningSettingsCreate: z.ZodType = z.object({
  "installAzureMonitorAgentEnableStatus": z.string().nullish(),
});

const DevCenterPropertiesCreate: z.ZodType = z.object({
  "encryption": EncryptionCreate.nullish(),
  "displayName": z.string().nullish(),
  "projectCatalogSettings": DevCenterProjectCatalogSettingsCreate.nullish(),
  "networkSettings": DevCenterNetworkSettingsCreate.nullish(),
  "devBoxProvisioningSettings": DevBoxProvisioningSettingsCreate.nullish(),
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

const KeyEncryptionKeyIdentityUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
  "federatedClientId": z.string().nullish(),
  "delegatedIdentityClientId": z.string().nullish(),
});

const CustomerManagedKeyEncryptionUpdate: z.ZodType = z.object({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityUpdate.nullish(),
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const EncryptionUpdate: z.ZodType = z.object({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryptionUpdate.nullish(),
});

const DevCenterProjectCatalogSettingsUpdate: z.ZodType = z.object({
  "catalogItemSyncEnableStatus": z.string().nullish(),
});

const DevCenterNetworkSettingsUpdate: z.ZodType = z.object({
  "microsoftHostedNetworkEnableStatus": z.string().nullish(),
});

const DevBoxProvisioningSettingsUpdate: z.ZodType = z.object({
  "installAzureMonitorAgentEnableStatus": z.string().nullish(),
});

const DevCenterUpdatePropertiesUpdate: z.ZodType = z.object({
  "encryption": EncryptionUpdate.nullish(),
  "displayName": z.string().nullish(),
  "projectCatalogSettings": DevCenterProjectCatalogSettingsUpdate.nullish(),
  "networkSettings": DevCenterNetworkSettingsUpdate.nullish(),
  "devBoxProvisioningSettings": DevBoxProvisioningSettingsUpdate.nullish(),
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

const KeyEncryptionKeyIdentity = z.looseObject({
  "identityType": z.string().describe(
    "The type of identity to use. Values can be systemAssignedIdentity, userAssignedIdentity, or delegatedResourceIdentity.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "User assigned identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "application client identity to use for accessing key encryption key Url in a different tenant. Ex: f83c6b1b-4d34-47e4-bb34-9d83df58b540",
  ).nullish(),
  "delegatedIdentityClientId": z.string().describe(
    "delegated identity to use for accessing key encryption key Url. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity and userAssignedIdentity - internal use only.",
  ).nullish(),
});

const CustomerManagedKeyEncryption = z.looseObject({
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentity.describe(
    "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault.",
  ).nullish(),
  "keyEncryptionKeyUrl": z.string().describe(
    "key encryption key Url, versioned or non-versioned. Ex: https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78 or https://contosovault.vault.azure.net/keys/contosokek.",
  ).nullish(),
});

const Encryption = z.looseObject({
  "customerManagedKeyEncryption": CustomerManagedKeyEncryption.describe(
    "All Customer-managed key encryption properties for the resource.",
  ).nullish(),
});

const DevCenterProjectCatalogSettings = z.looseObject({
  "catalogItemSyncEnableStatus": z.string().describe(
    "Whether project catalogs associated with projects in this dev center can be configured to sync catalog items.",
  ).nullish(),
});

const DevCenterNetworkSettings = z.looseObject({
  "microsoftHostedNetworkEnableStatus": z.string().describe(
    "Indicates whether pools in this Dev Center can use Microsoft Hosted Networks. Defaults to Enabled if not set.",
  ).nullish(),
});

const DevBoxProvisioningSettings = z.looseObject({
  "installAzureMonitorAgentEnableStatus": z.string().describe(
    "Indicates whether to install the Azure Monitor Agent service on Dev Boxes that belong to this dev center",
  ).nullish(),
});

const DevCenterProperties = z.looseObject({
  "encryption": Encryption.describe(
    "Encryption settings to be used for server-side encryption for proprietary content (such as catalogs, logs, customizations).",
  ).nullish(),
  "displayName": z.string().describe("The display name of the devcenter.")
    .nullish(),
  "projectCatalogSettings": DevCenterProjectCatalogSettings.describe(
    "Dev Center settings to be used when associating a project with a catalog.",
  ).nullish(),
  "networkSettings": DevCenterNetworkSettings.describe(
    "Network settings that will be enforced on network resources associated with the Dev Center.",
  ).nullish(),
  "devBoxProvisioningSettings": DevBoxProvisioningSettings.describe(
    "Settings to be used in the provisioning of all Dev Boxes that belong to this dev center.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "devCenterUri": z.string().describe("The URI of the Dev Center.").nullish(),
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

const DevCenter = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the devcenter.").nullish(),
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
  "properties": DevCenterProperties.describe("DevCenter properties").nullish(),
  "identity": ManagedServiceIdentity.describe("Managed identity properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DevCenterPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": DevCenterUpdatePropertiesUpdate.nullish(),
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
    "Name of the devcenter (path parameter devCenterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "encryption": EncryptionInput.describe(
      "Encryption settings to be used for server-side encryption for proprietary content (such as catalogs, logs, customizations).",
    ).nullish(),
    "displayName": z.string().describe("The display name of the devcenter.")
      .nullish(),
    "projectCatalogSettings": DevCenterProjectCatalogSettingsInput.describe(
      "Dev Center settings to be used when associating a project with a catalog.",
    ).nullish(),
    "networkSettings": DevCenterNetworkSettingsInput.describe(
      "Network settings that will be enforced on network resources associated with the Dev Center.",
    ).nullish(),
    "devBoxProvisioningSettings": DevBoxProvisioningSettingsInput.describe(
      "Settings to be used in the provisioning of all Dev Boxes that belong to this dev center.",
    ).nullish(),
  }).describe("DevCenter properties").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Managed identity properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DevCenter/devcenters. Registered at `@swamp/azure/devcenter/devcenter`. */
export const model = {
  type: "@swamp/azure/devcenter/devcenter",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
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
      description: "Microsoft.DevCenter/devcenters as last read from Azure",
      schema: DevCenter,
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
      description: "A devcenter found by list, named from its ARM ID",
      schema: DevCenter,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the devcenter, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a devcenter.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the devcenter is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Partially updates a devcenter.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a devcenter.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List devcenter resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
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
    "listByDevCenter": {
      description: "Lists images for a devcenter.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByDevCenter"],
          "listByDevCenter",
          args,
          false,
        ),
    },
  },
};
