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

// Auto-generated extension model for @swamp/azure/keyvault/vault
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KeyVault/vaults.
 *
 * Resource information with extended details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
      "2015-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
      "2015-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
      "2015-06-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults",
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
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
      "2015-06-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/vaults",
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
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
    ],
  },
  "updateAccessPolicy": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/accessPolicies/{operationKind}",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
    ],
    "pathArgs": {
      "operationKind": "operationKind",
    },
  },
  "listByVault": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.KeyVault",
    "resourceType": "vaults",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
      "2015-06-01",
    ],
    "fieldVersions": [
      [
        "identity",
        "2026-10-01-preview",
        null,
      ],
      [
        "identity.type",
        "2025-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-05-01",
        null,
      ],
      [
        "properties.accessPolicies[].permissions.storage",
        "2016-10-01",
        null,
      ],
      [
        "properties.softDeleteRetentionInDays",
        "2019-09-01",
        null,
      ],
      [
        "properties.enableRbacAuthorization",
        "2019-09-01",
        null,
      ],
      [
        "properties.createMode",
        "2016-10-01",
        null,
      ],
      [
        "properties.enablePurgeProtection",
        "2016-10-01",
        null,
      ],
      [
        "properties.networkAcls",
        "2018-02-14",
        null,
      ],
      [
        "properties.networkAcls.bypass",
        "2018-02-14",
        null,
      ],
      [
        "properties.networkAcls.defaultAction",
        "2018-02-14",
        null,
      ],
      [
        "properties.networkAcls.ipRules",
        "2018-02-14",
        null,
      ],
      [
        "properties.networkAcls.ipRules[].value",
        "2018-02-14",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules",
        "2018-02-14",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules[].id",
        "2018-02-14",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules[].ignoreMissingVnetServiceEndpoint",
        "2019-09-01",
        null,
      ],
      [
        "properties.provisioningState",
        "2019-09-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-10-01",
        null,
      ],
      [
        "properties.tokenBindingParameters",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.tokenBindingParameters.mode",
        "2025-05-01",
        null,
      ],
      [
        "properties.tokenBindingParameters.minimumTokenBindingStrength",
        "2025-05-01",
        null,
      ],
      [
        "properties.enableCrossTenantAccessProtection",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.protectionKeysWrappingKey",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.protectionKeysWrappingKey.keyValue",
        "2025-05-01",
        null,
      ],
      [
        "properties.protectionKeysWrappingKey.keyValue.url",
        "2025-05-01",
        null,
      ],
      [
        "properties.protectionKeysWrappingKey.keyValue.kty",
        "2025-05-01",
        null,
      ],
      [
        "properties.protectionKeysWrappingKey.keyAuthenticationData",
        "2025-05-01",
        null,
      ],
      [
        "properties.protectionKeysWrappingKey.keyAuthenticationData.authType",
        "2025-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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

const SkuInput = z.object({
  "family": z.string().describe("SKU family name Known values: A."),
  "name": z.enum(["standard", "premium"]).describe(
    "SKU name to specify whether the key vault is a standard vault or a premium vault.",
  ),
});

const PermissionsInput = z.object({
  "keys": z.array(z.string()).describe("Permissions to keys").nullish(),
  "secrets": z.array(z.string()).describe("Permissions to secrets").nullish(),
  "certificates": z.array(z.string()).describe("Permissions to certificates")
    .nullish(),
  "storage": z.array(z.string()).describe("Permissions to storage accounts")
    .nullish(),
});

const AccessPolicyEntryInput = z.object({
  "tenantId": z.string().describe(
    "The Azure Active Directory tenant ID that should be used for authenticating requests to the key vault.",
  ),
  "objectId": z.string().describe(
    "The object ID of a user, service principal or security group in the Azure Active Directory tenant for the vault. The object ID must be unique for the list of access policies.",
  ),
  "applicationId": z.string().describe(
    "Application ID of the client making request on behalf of a principal",
  ).nullish(),
  "permissions": PermissionsInput.describe(
    "Permissions the identity has for keys, secrets and certificates.",
  ),
});

const IPRuleInput = z.object({
  "value": z.string().describe(
    "An IPv4 address range in CIDR notation, such as '124.56.78.91' (simple IP address) or '124.56.78.0/24' (all addresses that start with 124.56.78).",
  ),
});

const VirtualNetworkRuleInput = z.object({
  "id": z.string().describe(
    "Full resource id of a vnet subnet, such as '/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/test-vnet/subnets/subnet1'.",
  ),
  "ignoreMissingVnetServiceEndpoint": z.boolean().describe(
    "Property to specify whether NRP will ignore the check if parent subnet has serviceEndpoints configured.",
  ).nullish(),
});

const NetworkRuleSetInput = z.object({
  "bypass": z.string().describe(
    "Tells what traffic can bypass network rules. This can be 'AzureServices' or 'None'.  If not specified the default is 'AzureServices'. Known values: AzureServices, None.",
  ).nullish(),
  "defaultAction": z.string().describe(
    "The default action when no rule from ipRules and from virtualNetworkRules match. This is only used after the bypass property has been evaluated. Known values: Allow, Deny.",
  ).nullish(),
  "ipRules": z.array(IPRuleInput).describe("The list of IP address rules.")
    .nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleInput).describe(
    "The list of virtual network rules.",
  ).nullish(),
});

const TokenBindingParametersInput = z.object({
  "mode": z.string().describe(
    "This specifies whether token binding is disabled, enabled or enforced. Known values: Enforced, NotEnforced.",
  ).nullish(),
  "minimumTokenBindingStrength": z.string().describe(
    'Must be one of the following values "NoValidation", "Unattested", "AttestedTrustedLaunch", "AttestedConfidential". Strength of the token binding increases with each value in that order. Known values: NoValidation, Unattested, AttestedTrustedLaunch, AttestedConfidential.',
  ).nullish(),
});

const WrappingKeyValueInput = z.object({
  "url": z.string().describe(
    "Absolute HTTPS URL of a key on a supported Managed HSM endpoint.\nThe path must be /keys/{key-name} or /keys/{key-name}/{key-version}.\nUser information, query strings, fragments, and non-default ports are not supported.",
  ),
  "kty": z.literal("oct").describe("Wrapping key type. Only oct is supported."),
});

const WrappingKeyAuthenticationDataInput = z.object({
  "authType": z.literal("ServiceIdentity").describe(
    "Authentication mechanism. Only ServiceIdentity is supported.\nA caller-supplied vault managed identity is not required.",
  ),
});

const WrappingKeyConfigurationInput = z.object({
  "keyValue": WrappingKeyValueInput.describe(
    "Identifies the external wrapping key.",
  ),
  "keyAuthenticationData": WrappingKeyAuthenticationDataInput.describe(
    "Specifies how the service authenticates to the external wrapping key.",
  ),
});

const VaultPropertiesInput = z.object({
  "tenantId": z.string().describe(
    "The Azure Active Directory tenant ID that should be used for authenticating requests to the key vault.",
  ),
  "sku": SkuInput.describe("SKU details"),
  "accessPolicies": z.array(AccessPolicyEntryInput).describe(
    "An array of 0 to 1024 identities that have access to the key vault. All identities in the array must use the same tenant ID as the key vault's tenant ID. When `createMode` is set to `recover`, access policies are not required. Otherwise, access policies are required.",
  ).nullish(),
  "vaultUri": z.string().describe(
    "The URI of the vault for performing operations on keys and secrets.",
  ).nullish(),
  "enabledForDeployment": z.boolean().describe(
    "Property to specify whether Azure Virtual Machines are permitted to retrieve certificates stored as secrets from the key vault.",
  ).nullish(),
  "enabledForDiskEncryption": z.boolean().describe(
    "Property to specify whether Azure Disk Encryption is permitted to retrieve secrets from the vault and unwrap keys.",
  ).nullish(),
  "enabledForTemplateDeployment": z.boolean().describe(
    "Property to specify whether Azure Resource Manager is permitted to retrieve secrets from the key vault.",
  ).nullish(),
  "enableSoftDelete": z.boolean().describe(
    "Property to specify whether the 'soft delete' functionality is enabled for this key vault. If it's not set to any value(true or false) when creating new key vault, it will be set to true by default. Once set to true, it cannot be reverted to false.",
  ).nullish(),
  "softDeleteRetentionInDays": z.number().int().describe(
    "softDelete data retention days. It accepts >=7 and <=90.",
  ).nullish(),
  "enableRbacAuthorization": z.boolean().describe(
    "Property that controls how data actions are authorized. When true, the key vault will use Role Based Access Control (RBAC) for authorization of data actions, and the access policies specified in vault properties will be  ignored. When false, the key vault will use the access policies specified in vault properties, and any policy stored on Azure Resource Manager will be ignored. If null or not specified, the vault is created with the default value of false. Note that management actions are always authorized with RBAC.",
  ).nullish(),
  "createMode": z.enum(["recover", "default"]).describe(
    "The vault's create mode to indicate whether the vault need to be recovered or not.",
  ).nullish(),
  "enablePurgeProtection": z.boolean().describe(
    "Property specifying whether protection against purge is enabled for this vault. Setting this property to true activates protection against purge for this vault and its content - only the Key Vault service may initiate a hard, irrecoverable deletion. The setting is effective only if soft delete is also enabled. Enabling this functionality is irreversible - that is, the property does not accept false as its value.",
  ).nullish(),
  "networkAcls": NetworkRuleSetInput.describe(
    "Rules governing the accessibility of the key vault from specific network locations.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the vault. Known values: Succeeded, RegisteringDns.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Property to specify whether the vault will accept traffic from public internet. If set to 'disabled' all traffic except private endpoint traffic and that that originates from trusted services will be blocked. This will override the set firewall rules, meaning that even if the firewall rules are present we will not honor the rules.",
  ).nullish(),
  "tokenBindingParameters": TokenBindingParametersInput.describe(
    "Configuration for Token Binding for Entra tokens",
  ).nullish(),
  "enableCrossTenantAccessProtection": z.boolean().describe(
    "Whether cross-tenant access protection is enabled for this vault. When enabled, the vault tenant ID can only be set or changed to the subscription's home tenant ID. Once enabled, this protection cannot be disabled. If omitted when creating a vault, protection is disabled. If omitted when updating a vault, the existing value is preserved.",
  ).nullish(),
  "protectionKeysWrappingKey": WrappingKeyConfigurationInput.describe(
    "Configures an external Managed HSM key used to wrap the vault's protection keys.\nWhen configured, this property is returned in create, update, get, and list responses.\nResponses contain the persisted key reference and authentication mechanism, not key material or credentials.\nIt can be supplied when creating a vault or enabling wrapping on an existing vault.\nThis property is available starting with API version 2026-10-01-preview, when the protection-key wrapping capability is available for the target vault.\nReapplying an equivalent configuration is supported; replacing or removing it is not.\nA versionless reference can match the persisted versioned reference; resubmitting it does not rotate the key.\nAfter configuration, vault availability depends on the persisted Managed HSM key version remaining usable and accessible to the service.\nDisabling or deleting that key version, or revoking the service's access, can make the vault unavailable.\nOmitting this property preserves the existing configuration.",
  ).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "family": z.string().nullish(),
  "name": z.string().nullish(),
});

const PermissionsCreate: z.ZodType = z.object({
  "keys": z.array(z.string()).nullish(),
  "secrets": z.array(z.string()).nullish(),
  "certificates": z.array(z.string()).nullish(),
  "storage": z.array(z.string()).nullish(),
});

const AccessPolicyEntryCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "applicationId": z.string().nullish(),
  "permissions": PermissionsCreate.nullish(),
});

const IPRuleCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const VirtualNetworkRuleCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "ignoreMissingVnetServiceEndpoint": z.boolean().nullish(),
});

const NetworkRuleSetCreate: z.ZodType = z.object({
  "bypass": z.string().nullish(),
  "defaultAction": z.string().nullish(),
  "ipRules": z.array(IPRuleCreate).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleCreate).nullish(),
});

const TokenBindingParametersCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "minimumTokenBindingStrength": z.string().nullish(),
});

const WrappingKeyValueCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "kty": z.literal("oct").nullish(),
});

const WrappingKeyAuthenticationDataCreate: z.ZodType = z.object({
  "authType": z.literal("ServiceIdentity").nullish(),
});

const WrappingKeyConfigurationCreate: z.ZodType = z.object({
  "keyValue": WrappingKeyValueCreate.nullish(),
  "keyAuthenticationData": WrappingKeyAuthenticationDataCreate.nullish(),
});

const VaultPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "sku": SkuCreate.nullish(),
  "accessPolicies": z.array(AccessPolicyEntryCreate).nullish(),
  "vaultUri": z.string().nullish(),
  "enabledForDeployment": z.boolean().nullish(),
  "enabledForDiskEncryption": z.boolean().nullish(),
  "enabledForTemplateDeployment": z.boolean().nullish(),
  "enableSoftDelete": z.boolean().nullish(),
  "softDeleteRetentionInDays": z.number().int().nullish(),
  "enableRbacAuthorization": z.boolean().nullish(),
  "createMode": z.string().nullish(),
  "enablePurgeProtection": z.boolean().nullish(),
  "networkAcls": NetworkRuleSetCreate.nullish(),
  "provisioningState": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "tokenBindingParameters": TokenBindingParametersCreate.nullish(),
  "enableCrossTenantAccessProtection": z.boolean().nullish(),
  "protectionKeysWrappingKey": WrappingKeyConfigurationCreate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "family": z.string().nullish(),
  "name": z.string().nullish(),
});

const PermissionsUpdate: z.ZodType = z.object({
  "keys": z.array(z.string()).nullish(),
  "secrets": z.array(z.string()).nullish(),
  "certificates": z.array(z.string()).nullish(),
  "storage": z.array(z.string()).nullish(),
});

const AccessPolicyEntryUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "applicationId": z.string().nullish(),
  "permissions": PermissionsUpdate.nullish(),
});

const IPRuleUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const VirtualNetworkRuleUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "ignoreMissingVnetServiceEndpoint": z.boolean().nullish(),
});

const NetworkRuleSetUpdate: z.ZodType = z.object({
  "bypass": z.string().nullish(),
  "defaultAction": z.string().nullish(),
  "ipRules": z.array(IPRuleUpdate).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRuleUpdate).nullish(),
});

const TokenBindingParametersUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "minimumTokenBindingStrength": z.string().nullish(),
});

const WrappingKeyValueUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "kty": z.literal("oct").nullish(),
});

const WrappingKeyAuthenticationDataUpdate: z.ZodType = z.object({
  "authType": z.literal("ServiceIdentity").nullish(),
});

const WrappingKeyConfigurationUpdate: z.ZodType = z.object({
  "keyValue": WrappingKeyValueUpdate.nullish(),
  "keyAuthenticationData": WrappingKeyAuthenticationDataUpdate.nullish(),
});

const VaultPatchPropertiesUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "sku": SkuUpdate.nullish(),
  "accessPolicies": z.array(AccessPolicyEntryUpdate).nullish(),
  "enabledForDeployment": z.boolean().nullish(),
  "enabledForDiskEncryption": z.boolean().nullish(),
  "enabledForTemplateDeployment": z.boolean().nullish(),
  "enableSoftDelete": z.boolean().nullish(),
  "enableRbacAuthorization": z.boolean().nullish(),
  "softDeleteRetentionInDays": z.number().int().nullish(),
  "createMode": z.string().nullish(),
  "enablePurgeProtection": z.boolean().nullish(),
  "networkAcls": NetworkRuleSetUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "tokenBindingParameters": TokenBindingParametersUpdate.nullish(),
  "enableCrossTenantAccessProtection": z.boolean().nullish(),
  "protectionKeysWrappingKey": WrappingKeyConfigurationUpdate.nullish(),
});

const VaultAccessPolicyPropertiesInput = z.object({
  "accessPolicies": z.array(AccessPolicyEntryInput).describe(
    "An array of 0 to 16 identities that have access to the key vault. All identities in the array must use the same tenant ID as the key vault's tenant ID.",
  ),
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

const Sku = z.looseObject({
  "family": z.string().describe("SKU family name").nullish(),
  "name": z.string().describe(
    "SKU name to specify whether the key vault is a standard vault or a premium vault.",
  ).nullish(),
});

const Permissions = z.looseObject({
  "keys": z.array(z.string()).describe("Permissions to keys").nullish(),
  "secrets": z.array(z.string()).describe("Permissions to secrets").nullish(),
  "certificates": z.array(z.string()).describe("Permissions to certificates")
    .nullish(),
  "storage": z.array(z.string()).describe("Permissions to storage accounts")
    .nullish(),
});

const AccessPolicyEntry = z.looseObject({
  "tenantId": z.string().describe(
    "The Azure Active Directory tenant ID that should be used for authenticating requests to the key vault.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object ID of a user, service principal or security group in the Azure Active Directory tenant for the vault. The object ID must be unique for the list of access policies.",
  ).nullish(),
  "applicationId": z.string().describe(
    "Application ID of the client making request on behalf of a principal",
  ).nullish(),
  "permissions": Permissions.describe(
    "Permissions the identity has for keys, secrets and certificates.",
  ).nullish(),
});

const IPRule = z.looseObject({
  "value": z.string().describe(
    "An IPv4 address range in CIDR notation, such as '124.56.78.91' (simple IP address) or '124.56.78.0/24' (all addresses that start with 124.56.78).",
  ).nullish(),
});

const VirtualNetworkRule = z.looseObject({
  "id": z.string().describe(
    "Full resource id of a vnet subnet, such as '/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/test-vnet/subnets/subnet1'.",
  ).nullish(),
  "ignoreMissingVnetServiceEndpoint": z.boolean().describe(
    "Property to specify whether NRP will ignore the check if parent subnet has serviceEndpoints configured.",
  ).nullish(),
});

const NetworkRuleSet = z.looseObject({
  "bypass": z.string().describe(
    "Tells what traffic can bypass network rules. This can be 'AzureServices' or 'None'.  If not specified the default is 'AzureServices'.",
  ).nullish(),
  "defaultAction": z.string().describe(
    "The default action when no rule from ipRules and from virtualNetworkRules match. This is only used after the bypass property has been evaluated.",
  ).nullish(),
  "ipRules": z.array(IPRule).describe("The list of IP address rules.")
    .nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRule).describe(
    "The list of virtual network rules.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("Full identifier of the private endpoint resource.")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been approved, rejected or removed by the key vault owner.",
  ).nullish(),
  "description": z.string().describe("The reason for approval or rejection.")
    .nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "Properties of the private endpoint object.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("Approval state of the private link connection.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the private endpoint connection.",
  ).nullish(),
});

const PrivateEndpointConnectionItem = z.looseObject({
  "id": z.string().describe("Id of private endpoint connection.").nullish(),
  "etag": z.string().describe(
    "Modified whenever there is a change in the state of private endpoint connection.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Private endpoint connection properties.",
  ).nullish(),
});

const TokenBindingParameters = z.looseObject({
  "mode": z.string().describe(
    "This specifies whether token binding is disabled, enabled or enforced.",
  ).nullish(),
  "minimumTokenBindingStrength": z.string().describe(
    'Must be one of the following values "NoValidation", "Unattested", "AttestedTrustedLaunch", "AttestedConfidential". Strength of the token binding increases with each value in that order.',
  ).nullish(),
});

const WrappingKeyValue = z.looseObject({
  "url": z.string().describe(
    "Absolute HTTPS URL of a key on a supported Managed HSM endpoint.\nThe path must be /keys/{key-name} or /keys/{key-name}/{key-version}.\nUser information, query strings, fragments, and non-default ports are not supported.",
  ).nullish(),
  "kty": z.literal("oct").describe("Wrapping key type. Only oct is supported.")
    .nullish(),
});

const WrappingKeyAuthenticationData = z.looseObject({
  "authType": z.literal("ServiceIdentity").describe(
    "Authentication mechanism. Only ServiceIdentity is supported.\nA caller-supplied vault managed identity is not required.",
  ).nullish(),
});

const WrappingKeyConfiguration = z.looseObject({
  "keyValue": WrappingKeyValue.describe("Identifies the external wrapping key.")
    .nullish(),
  "keyAuthenticationData": WrappingKeyAuthenticationData.describe(
    "Specifies how the service authenticates to the external wrapping key.",
  ).nullish(),
});

const VaultProperties = z.looseObject({
  "tenantId": z.string().describe(
    "The Azure Active Directory tenant ID that should be used for authenticating requests to the key vault.",
  ).nullish(),
  "sku": Sku.describe("SKU details").nullish(),
  "accessPolicies": z.array(AccessPolicyEntry).describe(
    "An array of 0 to 1024 identities that have access to the key vault. All identities in the array must use the same tenant ID as the key vault's tenant ID. When `createMode` is set to `recover`, access policies are not required. Otherwise, access policies are required.",
  ).nullish(),
  "vaultUri": z.string().describe(
    "The URI of the vault for performing operations on keys and secrets.",
  ).nullish(),
  "hsmPoolResourceId": z.string().describe("The resource id of HSM Pool.")
    .nullish(),
  "enabledForDeployment": z.boolean().describe(
    "Property to specify whether Azure Virtual Machines are permitted to retrieve certificates stored as secrets from the key vault.",
  ).nullish(),
  "enabledForDiskEncryption": z.boolean().describe(
    "Property to specify whether Azure Disk Encryption is permitted to retrieve secrets from the vault and unwrap keys.",
  ).nullish(),
  "enabledForTemplateDeployment": z.boolean().describe(
    "Property to specify whether Azure Resource Manager is permitted to retrieve secrets from the key vault.",
  ).nullish(),
  "enableSoftDelete": z.boolean().describe(
    "Property to specify whether the 'soft delete' functionality is enabled for this key vault. If it's not set to any value(true or false) when creating new key vault, it will be set to true by default. Once set to true, it cannot be reverted to false.",
  ).nullish(),
  "softDeleteRetentionInDays": z.number().int().describe(
    "softDelete data retention days. It accepts >=7 and <=90.",
  ).nullish(),
  "enableRbacAuthorization": z.boolean().describe(
    "Property that controls how data actions are authorized. When true, the key vault will use Role Based Access Control (RBAC) for authorization of data actions, and the access policies specified in vault properties will be  ignored. When false, the key vault will use the access policies specified in vault properties, and any policy stored on Azure Resource Manager will be ignored. If null or not specified, the vault is created with the default value of false. Note that management actions are always authorized with RBAC.",
  ).nullish(),
  "createMode": z.string().describe(
    "The vault's create mode to indicate whether the vault need to be recovered or not.",
  ).nullish(),
  "enablePurgeProtection": z.boolean().describe(
    "Property specifying whether protection against purge is enabled for this vault. Setting this property to true activates protection against purge for this vault and its content - only the Key Vault service may initiate a hard, irrecoverable deletion. The setting is effective only if soft delete is also enabled. Enabling this functionality is irreversible - that is, the property does not accept false as its value.",
  ).nullish(),
  "networkAcls": NetworkRuleSet.describe(
    "Rules governing the accessibility of the key vault from specific network locations.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the vault.")
    .nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionItem).describe(
    "List of private endpoint connections associated with the key vault.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Property to specify whether the vault will accept traffic from public internet. If set to 'disabled' all traffic except private endpoint traffic and that that originates from trusted services will be blocked. This will override the set firewall rules, meaning that even if the firewall rules are present we will not honor the rules.",
  ).nullish(),
  "tokenBindingParameters": TokenBindingParameters.describe(
    "Configuration for Token Binding for Entra tokens",
  ).nullish(),
  "enableCrossTenantAccessProtection": z.boolean().describe(
    "Whether cross-tenant access protection is enabled for this vault. When enabled, the vault tenant ID can only be set or changed to the subscription's home tenant ID. Once enabled, this protection cannot be disabled. If omitted when creating a vault, protection is disabled. If omitted when updating a vault, the existing value is preserved.",
  ).nullish(),
  "protectionKeysWrappingKey": WrappingKeyConfiguration.describe(
    "Configures an external Managed HSM key used to wrap the vault's protection keys.\nWhen configured, this property is returned in create, update, get, and list responses.\nResponses contain the persisted key reference and authentication mechanism, not key material or credentials.\nIt can be supplied when creating a vault or enabling wrapping on an existing vault.\nThis property is available starting with API version 2026-10-01-preview, when the protection-key wrapping capability is available for the target vault.\nReapplying an equivalent configuration is supported; replacing or removing it is not.\nA versionless reference can match the persisted versioned reference; resubmitting it does not rotate the key.\nAfter configuration, vault availability depends on the persisted Managed HSM key version remaining usable and accessible to the service.\nDisabling or deleting that key version, or revoking the service's access, can make the vault unavailable.\nOmitting this property preserves the existing configuration.",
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

const Vault = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the vault.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": VaultProperties.describe("Properties of the vault").nullish(),
  "location": z.string().describe("Azure location of the key vault resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags assigned to the key vault resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": VaultPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": VaultPatchPropertiesUpdate.nullish(),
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
  "name": z.string().describe("Name of the vault (path parameter vaultName).")
    .optional(),
  "identity": ManagedServiceIdentityInput.describe(
    "Managed service identity assigned to the vault.",
  ).nullish(),
  "location": z.string().describe(
    "The supported Azure location where the key vault should be created.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags that will be assigned to the key vault.",
  ).nullish(),
  "properties": z.object({
    "tenantId": z.string().describe(
      "The Azure Active Directory tenant ID that should be used for authenticating requests to the key vault.",
    ).nullish(),
    "sku": SkuInput.describe("SKU details").nullish(),
    "accessPolicies": z.array(AccessPolicyEntryInput).describe(
      "An array of 0 to 1024 identities that have access to the key vault. All identities in the array must use the same tenant ID as the key vault's tenant ID. When `createMode` is set to `recover`, access policies are not required. Otherwise, access policies are required.",
    ).nullish(),
    "vaultUri": z.string().describe(
      "The URI of the vault for performing operations on keys and secrets.",
    ).nullish(),
    "enabledForDeployment": z.boolean().describe(
      "Property to specify whether Azure Virtual Machines are permitted to retrieve certificates stored as secrets from the key vault.",
    ).nullish(),
    "enabledForDiskEncryption": z.boolean().describe(
      "Property to specify whether Azure Disk Encryption is permitted to retrieve secrets from the vault and unwrap keys.",
    ).nullish(),
    "enabledForTemplateDeployment": z.boolean().describe(
      "Property to specify whether Azure Resource Manager is permitted to retrieve secrets from the key vault.",
    ).nullish(),
    "enableSoftDelete": z.boolean().describe(
      "Property to specify whether the 'soft delete' functionality is enabled for this key vault. If it's not set to any value(true or false) when creating new key vault, it will be set to true by default. Once set to true, it cannot be reverted to false.",
    ).nullish(),
    "softDeleteRetentionInDays": z.number().int().describe(
      "softDelete data retention days. It accepts >=7 and <=90.",
    ).nullish(),
    "enableRbacAuthorization": z.boolean().describe(
      "Property that controls how data actions are authorized. When true, the key vault will use Role Based Access Control (RBAC) for authorization of data actions, and the access policies specified in vault properties will be  ignored. When false, the key vault will use the access policies specified in vault properties, and any policy stored on Azure Resource Manager will be ignored. If null or not specified, the vault is created with the default value of false. Note that management actions are always authorized with RBAC.",
    ).nullish(),
    "createMode": z.enum(["recover", "default"]).describe(
      "The vault's create mode to indicate whether the vault need to be recovered or not.",
    ).nullish(),
    "enablePurgeProtection": z.boolean().describe(
      "Property specifying whether protection against purge is enabled for this vault. Setting this property to true activates protection against purge for this vault and its content - only the Key Vault service may initiate a hard, irrecoverable deletion. The setting is effective only if soft delete is also enabled. Enabling this functionality is irreversible - that is, the property does not accept false as its value.",
    ).nullish(),
    "networkAcls": NetworkRuleSetInput.describe(
      "Rules governing the accessibility of the key vault from specific network locations.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "Provisioning state of the vault. Known values: Succeeded, RegisteringDns.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Property to specify whether the vault will accept traffic from public internet. If set to 'disabled' all traffic except private endpoint traffic and that that originates from trusted services will be blocked. This will override the set firewall rules, meaning that even if the firewall rules are present we will not honor the rules.",
    ).nullish(),
    "tokenBindingParameters": TokenBindingParametersInput.describe(
      "Configuration for Token Binding for Entra tokens",
    ).nullish(),
    "enableCrossTenantAccessProtection": z.boolean().describe(
      "Whether cross-tenant access protection is enabled for this vault. When enabled, the vault tenant ID can only be set or changed to the subscription's home tenant ID. Once enabled, this protection cannot be disabled. If omitted when creating a vault, protection is disabled. If omitted when updating a vault, the existing value is preserved.",
    ).nullish(),
    "protectionKeysWrappingKey": WrappingKeyConfigurationInput.describe(
      "Configures an external Managed HSM key used to wrap the vault's protection keys.\nWhen configured, this property is returned in create, update, get, and list responses.\nResponses contain the persisted key reference and authentication mechanism, not key material or credentials.\nIt can be supplied when creating a vault or enabling wrapping on an existing vault.\nThis property is available starting with API version 2026-10-01-preview, when the protection-key wrapping capability is available for the target vault.\nReapplying an equivalent configuration is supported; replacing or removing it is not.\nA versionless reference can match the persisted versioned reference; resubmitting it does not rotate the key.\nAfter configuration, vault availability depends on the persisted Managed HSM key version remaining usable and accessible to the service.\nDisabling or deleting that key version, or revoking the service's access, can make the vault unavailable.\nOmitting this property preserves the existing configuration.",
    ).nullish(),
  }).describe("Properties of the vault").nullish(),
});

/** Swamp extension model for Microsoft.KeyVault/vaults. Registered at `@swamp/azure/keyvault/vault`. */
export const model = {
  type: "@swamp/azure/keyvault/vault",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.KeyVault/vaults as last read from Azure",
      schema: Vault,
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
      description: "A vault found by list, named from its ARM ID",
      schema: Vault,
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
        "Create the vault, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified Azure key vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a key vault in the specified subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Azure key vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vault resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "Maximum number of results to return.",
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
    "updateAccessPolicy": {
      description:
        "Update access policies in a key vault in the specified subscription.",
      arguments: z.object({
        "operationKind": z.string().describe("Path parameter operationKind."),
        "propertiesArg": VaultAccessPolicyPropertiesInput.describe(
          "Properties of the access policy",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAccessPolicy"],
          "updateAccessPolicy",
          args,
          true,
          "secretResult",
        ),
    },
    "listByVault": {
      description:
        "Gets the private link resources supported for the key vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByVault"],
          "listByVault",
          args,
          false,
        ),
    },
  },
};
