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

// Auto-generated extension model for @swamp/azure/datalakestore/account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataLakeStore/accounts.
 *
 * Gets the specified Data Lake Store account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeStore/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeStore/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeStore/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeStore/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeStore/accounts",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$count",
        "wire": "$count",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataLakeStore/accounts",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$count",
        "wire": "$count",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "enableKeyVault": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeStore/accounts/{accountName}/enableKeyVault",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataLakeStore",
    "resourceType": "accounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeStore/accounts/{accountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "name",
    },
    "knownApiVersions": [
      "2016-11-01",
      "2015-10-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2016-11-01",
        null,
      ],
      [
        "tags",
        "2016-11-01",
        null,
      ],
      [
        "identity",
        "2016-11-01",
        null,
      ],
      [
        "identity.type",
        "2016-11-01",
        null,
      ],
      [
        "properties",
        "2016-11-01",
        null,
      ],
      [
        "properties.defaultGroup",
        "2016-11-01",
        null,
      ],
      [
        "properties.encryptionConfig",
        "2016-11-01",
        null,
      ],
      [
        "properties.encryptionConfig.type",
        "2016-11-01",
        null,
      ],
      [
        "properties.encryptionConfig.keyVaultMetaInfo",
        "2016-11-01",
        null,
      ],
      [
        "properties.encryptionConfig.keyVaultMetaInfo.keyVaultResourceId",
        "2016-11-01",
        null,
      ],
      [
        "properties.encryptionConfig.keyVaultMetaInfo.encryptionKeyName",
        "2016-11-01",
        null,
      ],
      [
        "properties.encryptionConfig.keyVaultMetaInfo.encryptionKeyVersion",
        "2016-11-01",
        null,
      ],
      [
        "properties.encryptionState",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallRules",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallRules[].name",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallRules[].properties",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallRules[].properties.startIpAddress",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallRules[].properties.endIpAddress",
        "2016-11-01",
        null,
      ],
      [
        "properties.virtualNetworkRules",
        "2016-11-01",
        null,
      ],
      [
        "properties.virtualNetworkRules[].name",
        "2016-11-01",
        null,
      ],
      [
        "properties.virtualNetworkRules[].properties",
        "2016-11-01",
        null,
      ],
      [
        "properties.virtualNetworkRules[].properties.subnetId",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallState",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallAllowAzureIps",
        "2016-11-01",
        null,
      ],
      [
        "properties.trustedIdProviders",
        "2016-11-01",
        null,
      ],
      [
        "properties.trustedIdProviders[].name",
        "2016-11-01",
        null,
      ],
      [
        "properties.trustedIdProviders[].properties",
        "2016-11-01",
        null,
      ],
      [
        "properties.trustedIdProviders[].properties.idProvider",
        "2016-11-01",
        null,
      ],
      [
        "properties.trustedIdProviderState",
        "2016-11-01",
        null,
      ],
      [
        "properties.newTier",
        "2016-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EncryptionIdentityInput = z.object({
  "type": z.enum(["SystemAssigned"]).describe(
    "The type of encryption being used. Currently the only supported type is 'SystemAssigned'.",
  ),
});

const KeyVaultMetaInfoInput = z.object({
  "keyVaultResourceId": z.string().describe(
    "The resource identifier for the user managed Key Vault being used to encrypt.",
  ),
  "encryptionKeyName": z.string().describe(
    "The name of the user managed encryption key.",
  ),
  "encryptionKeyVersion": z.string().describe(
    "The version of the user managed encryption key.",
  ),
});

const EncryptionConfigInput = z.object({
  "type": z.enum(["UserManaged", "ServiceManaged"]).describe(
    "The type of encryption configuration being used. Currently the only supported types are 'UserManaged' and 'ServiceManaged'.",
  ),
  "keyVaultMetaInfo": KeyVaultMetaInfoInput.describe(
    "The Key Vault information for connecting to user managed encryption keys.",
  ).nullish(),
});

const CreateOrUpdateFirewallRulePropertiesInput = z.object({
  "startIpAddress": z.string().describe(
    "The start IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ),
  "endIpAddress": z.string().describe(
    "The end IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ),
});

const CreateFirewallRuleWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the firewall rule to create.",
  ),
  "properties": CreateOrUpdateFirewallRulePropertiesInput.describe(
    "The firewall rule properties to use when creating a new firewall rule.",
  ),
});

const CreateOrUpdateVirtualNetworkRulePropertiesInput = z.object({
  "subnetId": z.string().describe("The resource identifier for the subnet."),
});

const CreateVirtualNetworkRuleWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the virtual network rule to create.",
  ),
  "properties": CreateOrUpdateVirtualNetworkRulePropertiesInput.describe(
    "The virtual network rule properties to use when creating a new virtual network rule.",
  ),
});

const CreateOrUpdateTrustedIdProviderPropertiesInput = z.object({
  "idProvider": z.string().describe(
    "The URL of this trusted identity provider.",
  ),
});

const CreateTrustedIdProviderWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the trusted identity provider to create.",
  ),
  "properties": CreateOrUpdateTrustedIdProviderPropertiesInput.describe(
    "The trusted identity provider properties to use when creating a new trusted identity provider.",
  ),
});

const CreateDataLakeStoreAccountPropertiesInput = z.object({
  "defaultGroup": z.string().describe(
    "The default owner group for all new folders and files created in the Data Lake Store account.",
  ).nullish(),
  "encryptionConfig": EncryptionConfigInput.describe(
    "The Key Vault encryption configuration.",
  ).nullish(),
  "encryptionState": z.enum(["Enabled", "Disabled"]).describe(
    "The current state of encryption for this Data Lake Store account.",
  ).nullish(),
  "firewallRules": z.array(CreateFirewallRuleWithAccountParametersInput)
    .describe(
      "The list of firewall rules associated with this Data Lake Store account.",
    ).nullish(),
  "virtualNetworkRules": z.array(
    CreateVirtualNetworkRuleWithAccountParametersInput,
  ).describe(
    "The list of virtual network rules associated with this Data Lake Store account.",
  ).nullish(),
  "firewallState": z.enum(["Enabled", "Disabled"]).describe(
    "The current state of the IP address firewall for this Data Lake Store account.",
  ).nullish(),
  "firewallAllowAzureIps": z.enum(["Enabled", "Disabled"]).describe(
    "The current state of allowing or disallowing IPs originating within Azure through the firewall. If the firewall is disabled, this is not enforced.",
  ).nullish(),
  "trustedIdProviders": z.array(
    CreateTrustedIdProviderWithAccountParametersInput,
  ).describe(
    "The list of trusted identity providers associated with this Data Lake Store account.",
  ).nullish(),
  "trustedIdProviderState": z.enum(["Enabled", "Disabled"]).describe(
    "The current state of the trusted identity provider feature for this Data Lake Store account.",
  ).nullish(),
  "newTier": z.enum([
    "Consumption",
    "Commitment_1TB",
    "Commitment_10TB",
    "Commitment_100TB",
    "Commitment_500TB",
    "Commitment_1PB",
    "Commitment_5PB",
  ]).describe("The commitment tier to use for next month.").nullish(),
});

const UpdateFirewallRulePropertiesInput = z.object({
  "startIpAddress": z.string().describe(
    "The start IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ).nullish(),
  "endIpAddress": z.string().describe(
    "The end IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ).nullish(),
});

const UpdateFirewallRuleWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the firewall rule to update.",
  ),
  "properties": UpdateFirewallRulePropertiesInput.describe(
    "The firewall rule properties to use when updating a firewall rule.",
  ).nullish(),
});

const UpdateVirtualNetworkRulePropertiesInput = z.object({
  "subnetId": z.string().describe("The resource identifier for the subnet.")
    .nullish(),
});

const UpdateVirtualNetworkRuleWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the virtual network rule to update.",
  ),
  "properties": UpdateVirtualNetworkRulePropertiesInput.describe(
    "The virtual network rule properties to use when updating a virtual network rule.",
  ).nullish(),
});

const UpdateTrustedIdProviderPropertiesInput = z.object({
  "idProvider": z.string().describe(
    "The URL of this trusted identity provider.",
  ).nullish(),
});

const UpdateTrustedIdProviderWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the trusted identity provider to update.",
  ),
  "properties": UpdateTrustedIdProviderPropertiesInput.describe(
    "The trusted identity provider properties to use when updating a trusted identity provider.",
  ).nullish(),
});

const EncryptionIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const KeyVaultMetaInfoCreate: z.ZodType = z.object({
  "keyVaultResourceId": z.string().nullish(),
  "encryptionKeyName": z.string().nullish(),
  "encryptionKeyVersion": z.string().nullish(),
});

const EncryptionConfigCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "keyVaultMetaInfo": KeyVaultMetaInfoCreate.nullish(),
});

const CreateOrUpdateFirewallRulePropertiesCreate: z.ZodType = z.object({
  "startIpAddress": z.string().nullish(),
  "endIpAddress": z.string().nullish(),
});

const CreateFirewallRuleWithAccountParametersCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": CreateOrUpdateFirewallRulePropertiesCreate.nullish(),
});

const CreateOrUpdateVirtualNetworkRulePropertiesCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
});

const CreateVirtualNetworkRuleWithAccountParametersCreate: z.ZodType = z.object(
  {
    "name": z.string().nullish(),
    "properties": CreateOrUpdateVirtualNetworkRulePropertiesCreate.nullish(),
  },
);

const CreateOrUpdateTrustedIdProviderPropertiesCreate: z.ZodType = z.object({
  "idProvider": z.string().nullish(),
});

const CreateTrustedIdProviderWithAccountParametersCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": CreateOrUpdateTrustedIdProviderPropertiesCreate.nullish(),
});

const CreateDataLakeStoreAccountPropertiesCreate: z.ZodType = z.object({
  "defaultGroup": z.string().nullish(),
  "encryptionConfig": EncryptionConfigCreate.nullish(),
  "encryptionState": z.string().nullish(),
  "firewallRules": z.array(CreateFirewallRuleWithAccountParametersCreate)
    .nullish(),
  "virtualNetworkRules": z.array(
    CreateVirtualNetworkRuleWithAccountParametersCreate,
  ).nullish(),
  "firewallState": z.string().nullish(),
  "firewallAllowAzureIps": z.string().nullish(),
  "trustedIdProviders": z.array(
    CreateTrustedIdProviderWithAccountParametersCreate,
  ).nullish(),
  "trustedIdProviderState": z.string().nullish(),
  "newTier": z.string().nullish(),
});

const UpdateKeyVaultMetaInfoUpdate: z.ZodType = z.object({
  "encryptionKeyVersion": z.string().nullish(),
});

const UpdateEncryptionConfigUpdate: z.ZodType = z.object({
  "keyVaultMetaInfo": UpdateKeyVaultMetaInfoUpdate.nullish(),
});

const UpdateFirewallRulePropertiesUpdate: z.ZodType = z.object({
  "startIpAddress": z.string().nullish(),
  "endIpAddress": z.string().nullish(),
});

const UpdateFirewallRuleWithAccountParametersUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": UpdateFirewallRulePropertiesUpdate.nullish(),
});

const UpdateVirtualNetworkRulePropertiesUpdate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
});

const UpdateVirtualNetworkRuleWithAccountParametersUpdate: z.ZodType = z.object(
  {
    "name": z.string().nullish(),
    "properties": UpdateVirtualNetworkRulePropertiesUpdate.nullish(),
  },
);

const UpdateTrustedIdProviderPropertiesUpdate: z.ZodType = z.object({
  "idProvider": z.string().nullish(),
});

const UpdateTrustedIdProviderWithAccountParametersUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": UpdateTrustedIdProviderPropertiesUpdate.nullish(),
});

const UpdateDataLakeStoreAccountPropertiesUpdate: z.ZodType = z.object({
  "defaultGroup": z.string().nullish(),
  "encryptionConfig": UpdateEncryptionConfigUpdate.nullish(),
  "firewallRules": z.array(UpdateFirewallRuleWithAccountParametersUpdate)
    .nullish(),
  "virtualNetworkRules": z.array(
    UpdateVirtualNetworkRuleWithAccountParametersUpdate,
  ).nullish(),
  "firewallState": z.string().nullish(),
  "firewallAllowAzureIps": z.string().nullish(),
  "trustedIdProviders": z.array(
    UpdateTrustedIdProviderWithAccountParametersUpdate,
  ).nullish(),
  "trustedIdProviderState": z.string().nullish(),
  "newTier": z.string().nullish(),
});

const EncryptionIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of encryption being used. Currently the only supported type is 'SystemAssigned'.",
  ).nullish(),
  "principalId": z.string().describe(
    "The principal identifier associated with the encryption.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant identifier associated with the encryption.",
  ).nullish(),
});

const KeyVaultMetaInfo = z.looseObject({
  "keyVaultResourceId": z.string().describe(
    "The resource identifier for the user managed Key Vault being used to encrypt.",
  ).nullish(),
  "encryptionKeyName": z.string().describe(
    "The name of the user managed encryption key.",
  ).nullish(),
  "encryptionKeyVersion": z.string().describe(
    "The version of the user managed encryption key.",
  ).nullish(),
});

const EncryptionConfig = z.looseObject({
  "type": z.string().describe(
    "The type of encryption configuration being used. Currently the only supported types are 'UserManaged' and 'ServiceManaged'.",
  ).nullish(),
  "keyVaultMetaInfo": KeyVaultMetaInfo.describe(
    "The Key Vault information for connecting to user managed encryption keys.",
  ).nullish(),
});

const FirewallRuleProperties = z.looseObject({
  "startIpAddress": z.string().describe(
    "The start IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ).nullish(),
  "endIpAddress": z.string().describe(
    "The end IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ).nullish(),
});

const FirewallRule = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": FirewallRuleProperties.describe("The firewall rule properties.")
    .nullish(),
});

const VirtualNetworkRuleProperties = z.looseObject({
  "subnetId": z.string().describe("The resource identifier for the subnet.")
    .nullish(),
});

const VirtualNetworkRule = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": VirtualNetworkRuleProperties.describe(
    "The virtual network rule properties.",
  ).nullish(),
});

const TrustedIdProviderProperties = z.looseObject({
  "idProvider": z.string().describe(
    "The URL of this trusted identity provider.",
  ).nullish(),
});

const TrustedIdProvider = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": TrustedIdProviderProperties.describe(
    "The trusted identity provider properties.",
  ).nullish(),
});

const DataLakeStoreAccountProperties = z.looseObject({
  "accountId": z.string().describe(
    "The unique identifier associated with this Data Lake Store account.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the Data Lake Store account.",
  ).nullish(),
  "state": z.string().describe("The state of the Data Lake Store account.")
    .nullish(),
  "creationTime": z.string().describe("The account creation time.").nullish(),
  "lastModifiedTime": z.string().describe("The account last modified time.")
    .nullish(),
  "endpoint": z.string().describe("The full CName endpoint for this account.")
    .nullish(),
  "defaultGroup": z.string().describe(
    "The default owner group for all new folders and files created in the Data Lake Store account.",
  ).nullish(),
  "encryptionConfig": EncryptionConfig.describe(
    "The Key Vault encryption configuration.",
  ).nullish(),
  "encryptionState": z.string().describe(
    "The current state of encryption for this Data Lake Store account.",
  ).nullish(),
  "encryptionProvisioningState": z.string().describe(
    "The current state of encryption provisioning for this Data Lake Store account.",
  ).nullish(),
  "firewallRules": z.array(FirewallRule).describe(
    "The list of firewall rules associated with this Data Lake Store account.",
  ).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRule).describe(
    "The list of virtual network rules associated with this Data Lake Store account.",
  ).nullish(),
  "firewallState": z.string().describe(
    "The current state of the IP address firewall for this Data Lake Store account.",
  ).nullish(),
  "firewallAllowAzureIps": z.string().describe(
    "The current state of allowing or disallowing IPs originating within Azure through the firewall. If the firewall is disabled, this is not enforced.",
  ).nullish(),
  "trustedIdProviders": z.array(TrustedIdProvider).describe(
    "The list of trusted identity providers associated with this Data Lake Store account.",
  ).nullish(),
  "trustedIdProviderState": z.string().describe(
    "The current state of the trusted identity provider feature for this Data Lake Store account.",
  ).nullish(),
  "newTier": z.string().describe("The commitment tier to use for next month.")
    .nullish(),
  "currentTier": z.string().describe(
    "The commitment tier in use for the current month.",
  ).nullish(),
});

const DataLakeStoreAccount = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "identity": EncryptionIdentity.describe(
    "The Key Vault encryption identity, if any.",
  ).nullish(),
  "properties": DataLakeStoreAccountProperties.describe(
    "The Data Lake Store account properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": EncryptionIdentityCreate.nullish(),
  "properties": CreateDataLakeStoreAccountPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": UpdateDataLakeStoreAccountPropertiesUpdate.nullish(),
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
    "Name of the account (path parameter accountName).",
  ).optional(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "identity": EncryptionIdentityInput.describe(
    "The Key Vault encryption identity, if any.",
  ).nullish(),
  "properties": z.object({
    "defaultGroup": z.string().describe(
      "The default owner group for all new folders and files created in the Data Lake Store account.",
    ).nullish(),
    "encryptionConfig": z.object({
      "type": z.enum(["UserManaged", "ServiceManaged"]).describe(
        "The type of encryption configuration being used. Currently the only supported types are 'UserManaged' and 'ServiceManaged'.",
      ).nullish(),
      "keyVaultMetaInfo": z.object({
        "keyVaultResourceId": z.string().describe(
          "The resource identifier for the user managed Key Vault being used to encrypt.",
        ).nullish(),
        "encryptionKeyName": z.string().describe(
          "The name of the user managed encryption key.",
        ).nullish(),
        "encryptionKeyVersion": z.string().describe(
          "The version of the user managed encryption key.",
        ).nullish(),
      }).describe(
        "The Key Vault information for connecting to user managed encryption keys.",
      ).nullish(),
    }).describe("The Key Vault encryption configuration.").nullish(),
    "encryptionState": z.enum(["Enabled", "Disabled"]).describe(
      "The current state of encryption for this Data Lake Store account.",
    ).nullish(),
    "firewallRules": z.union([
      z.array(CreateFirewallRuleWithAccountParametersInput),
      z.array(UpdateFirewallRuleWithAccountParametersInput),
    ]).describe(
      "The list of firewall rules associated with this Data Lake Store account.",
    ).nullish(),
    "virtualNetworkRules": z.union([
      z.array(CreateVirtualNetworkRuleWithAccountParametersInput),
      z.array(UpdateVirtualNetworkRuleWithAccountParametersInput),
    ]).describe(
      "The list of virtual network rules associated with this Data Lake Store account.",
    ).nullish(),
    "firewallState": z.enum(["Enabled", "Disabled"]).describe(
      "The current state of the IP address firewall for this Data Lake Store account.",
    ).nullish(),
    "firewallAllowAzureIps": z.enum(["Enabled", "Disabled"]).describe(
      "The current state of allowing or disallowing IPs originating within Azure through the firewall. If the firewall is disabled, this is not enforced.",
    ).nullish(),
    "trustedIdProviders": z.union([
      z.array(CreateTrustedIdProviderWithAccountParametersInput),
      z.array(UpdateTrustedIdProviderWithAccountParametersInput),
    ]).describe(
      "The list of trusted identity providers associated with this Data Lake Store account.",
    ).nullish(),
    "trustedIdProviderState": z.enum(["Enabled", "Disabled"]).describe(
      "The current state of the trusted identity provider feature for this Data Lake Store account.",
    ).nullish(),
    "newTier": z.enum([
      "Consumption",
      "Commitment_1TB",
      "Commitment_10TB",
      "Commitment_100TB",
      "Commitment_500TB",
      "Commitment_1PB",
      "Commitment_5PB",
    ]).describe("The commitment tier to use for next month.").nullish(),
  }).describe("The Data Lake Store account properties to use for creating.")
    .nullish(),
});

/** Swamp extension model for Microsoft.DataLakeStore/accounts. Registered at `@swamp/azure/datalakestore/account`. */
export const model = {
  type: "@swamp/azure/datalakestore/account",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.DataLakeStore/accounts as last read from Azure",
      schema: DataLakeStoreAccount,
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
      description: "A account found by list, named from its ARM ID",
      schema: DataLakeStoreAccount,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified Data Lake Store account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the specified Data Lake Store account information.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Data Lake Store account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe("OData filter. Optional.").optional(),
        "$top": z.number().int().describe(
          "The number of items to return. Optional.",
        ).optional(),
        "$skip": z.number().int().describe(
          "The number of items to skip over before returning elements. Optional.",
        ).optional(),
        "$select": z.string().describe(
          "OData Select statement. Limits the properties on each entry to just those requested, e.g. Categories?$select=CategoryName,Description. Optional.",
        ).optional(),
        "$orderby": z.string().describe(
          'OrderBy clause. One or more comma-separated expressions with an optional "asc" (the default) or "desc" depending on the order you\'d like the values sorted, e.g. Categories?$orderby=CategoryName desc. Optional.',
        ).optional(),
        "$count": z.boolean().describe(
          "A Boolean value of true or false to request a count of the matching resources included with the resources in the response, e.g. Categories?$count=true. Optional.",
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
    "enableKeyVault": {
      description:
        "Attempts to enable a user managed Key Vault for encryption of the specified Data Lake Store account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableKeyVault"],
          "enableKeyVault",
          args,
          true,
        ),
    },
  },
};
