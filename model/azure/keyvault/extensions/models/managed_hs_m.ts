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

// Auto-generated extension model for @swamp/azure/keyvault/managed-hs-m
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KeyVault/managedHSMs.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}",
    "lro": true,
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
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs",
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
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/managedHSMs",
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
    ],
  },
  "listByMHSMResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateLinkResources",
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
    ],
  },
  "listByResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/regions",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.KeyVault",
    "resourceType": "managedHSMs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties",
        "2021-10-01",
        null,
      ],
      [
        "properties.tenantId",
        "2021-10-01",
        null,
      ],
      [
        "properties.initialAdminObjectIds",
        "2021-10-01",
        null,
      ],
      [
        "properties.enableSoftDelete",
        "2021-10-01",
        null,
      ],
      [
        "properties.softDeleteRetentionInDays",
        "2021-10-01",
        null,
      ],
      [
        "properties.enablePurgeProtection",
        "2021-10-01",
        null,
      ],
      [
        "properties.createMode",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkAcls",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkAcls.bypass",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkAcls.defaultAction",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules[].value",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkAcls.serviceTags",
        "2025-05-01",
        null,
      ],
      [
        "properties.networkAcls.serviceTags[].tag",
        "2025-05-01",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkAcls.virtualNetworkRules[].id",
        "2021-10-01",
        null,
      ],
      [
        "properties.regions",
        "2023-02-01",
        null,
      ],
      [
        "properties.regions[].name",
        "2023-02-01",
        null,
      ],
      [
        "properties.regions[].isPrimary",
        "2023-02-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-10-01",
        null,
      ],
      [
        "sku",
        "2021-10-01",
        null,
      ],
      [
        "sku.family",
        "2021-10-01",
        null,
      ],
      [
        "sku.name",
        "2021-10-01",
        null,
      ],
      [
        "identity",
        "2023-07-01",
        null,
      ],
      [
        "identity.type",
        "2023-07-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-07-01",
        null,
      ],
      [
        "location",
        "2021-10-01",
        null,
      ],
      [
        "tags",
        "2021-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MhsmipRuleInput = z.object({
  "value": z.string().describe(
    "An IPv4 address range in CIDR notation, such as '124.56.78.91' (simple IP address) or '124.56.78.0/24' (all addresses that start with 124.56.78).",
  ),
});

const MhsmServiceTagRuleInput = z.object({
  "tag": z.string().describe("Name of the service tag."),
});

const MhsmVirtualNetworkRuleInput = z.object({
  "id": z.string().describe(
    "Full resource id of a vnet subnet, such as '/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/test-vnet/subnets/subnet1'.",
  ),
});

const MhsmNetworkRuleSetInput = z.object({
  "bypass": z.string().describe(
    "Tells what traffic can bypass network rules. This can be 'AzureServices' or 'None'.  If not specified the default is 'AzureServices'. Known values: AzureServices, None.",
  ).nullish(),
  "defaultAction": z.string().describe(
    "The default action when no rule from ipRules and from virtualNetworkRules match. This is only used after the bypass property has been evaluated. Known values: Allow, Deny.",
  ).nullish(),
  "ipRules": z.array(MhsmipRuleInput).describe("The list of IP address rules.")
    .nullish(),
  "serviceTags": z.array(MhsmServiceTagRuleInput).describe(
    "The list of service tags.",
  ).nullish(),
  "virtualNetworkRules": z.array(MhsmVirtualNetworkRuleInput).describe(
    "The list of virtual network rules.",
  ).nullish(),
});

const MhsmGeoReplicatedRegionInput = z.object({
  "name": z.string().describe("Name of the geo replicated region.").nullish(),
  "isPrimary": z.boolean().describe(
    "A boolean value that indicates whether the region is the primary region or a secondary region.",
  ).nullish(),
});

const ManagedHsmPropertiesInput = z.object({
  "tenantId": z.string().describe(
    "The Azure Active Directory tenant ID that should be used for authenticating requests to the managed HSM pool.",
  ).nullish(),
  "initialAdminObjectIds": z.array(z.string()).describe(
    "Array of initial administrators object ids for this managed hsm pool.",
  ).nullish(),
  "enableSoftDelete": z.boolean().describe(
    "Property to specify whether the 'soft delete' functionality is enabled for this managed HSM pool. Soft delete is enabled by default for all managed HSMs and is immutable.",
  ).nullish(),
  "softDeleteRetentionInDays": z.number().int().describe(
    "Soft deleted data retention days. When you delete an HSM or a key, it will remain recoverable for the configured retention period or for a default period of 90 days. It accepts values between 7 and 90.",
  ).nullish(),
  "enablePurgeProtection": z.boolean().describe(
    "Property specifying whether protection against purge is enabled for this managed HSM pool. Setting this property to true activates protection against purge for this managed HSM pool and its content - only the Managed HSM service may initiate a hard, irrecoverable deletion. Enabling this functionality is irreversible.",
  ).nullish(),
  "createMode": z.enum(["recover", "default"]).describe(
    "The create mode to indicate whether the resource is being created or is being recovered from a deleted resource.",
  ).nullish(),
  "networkAcls": MhsmNetworkRuleSetInput.describe(
    "Rules governing the accessibility of the key vault from specific network locations.",
  ).nullish(),
  "regions": z.array(MhsmGeoReplicatedRegionInput).describe(
    "List of all regions associated with the managed hsm pool.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Control permission to the managed HSM from public networks. Known values: Enabled, Disabled.",
  ).nullish(),
});

const ManagedHsmSkuInput = z.object({
  "family": z.string().describe(
    "SKU Family of the managed HSM Pool Known values: B, C.",
  ),
  "name": z.string().describe(
    "SKU of the managed HSM Pool Known values: Standard_B1, Custom_B32, Custom_B6, Custom_C42, Custom_C10, Standard_B1v2, Standard_B5v2, Standard_B10v2, Standard_B15v2, Standard_B20v2.",
  ),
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

const MhsmipRuleCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const MhsmServiceTagRuleCreate: z.ZodType = z.object({
  "tag": z.string().nullish(),
});

const MhsmVirtualNetworkRuleCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const MhsmNetworkRuleSetCreate: z.ZodType = z.object({
  "bypass": z.string().nullish(),
  "defaultAction": z.string().nullish(),
  "ipRules": z.array(MhsmipRuleCreate).nullish(),
  "serviceTags": z.array(MhsmServiceTagRuleCreate).nullish(),
  "virtualNetworkRules": z.array(MhsmVirtualNetworkRuleCreate).nullish(),
});

const MhsmGeoReplicatedRegionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "isPrimary": z.boolean().nullish(),
});

const ManagedHsmPropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "initialAdminObjectIds": z.array(z.string()).nullish(),
  "enableSoftDelete": z.boolean().nullish(),
  "softDeleteRetentionInDays": z.number().int().nullish(),
  "enablePurgeProtection": z.boolean().nullish(),
  "createMode": z.string().nullish(),
  "networkAcls": MhsmNetworkRuleSetCreate.nullish(),
  "regions": z.array(MhsmGeoReplicatedRegionCreate).nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const ManagedHsmSkuCreate: z.ZodType = z.object({
  "family": z.string().nullish(),
  "name": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const MhsmipRuleUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const MhsmServiceTagRuleUpdate: z.ZodType = z.object({
  "tag": z.string().nullish(),
});

const MhsmVirtualNetworkRuleUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const MhsmNetworkRuleSetUpdate: z.ZodType = z.object({
  "bypass": z.string().nullish(),
  "defaultAction": z.string().nullish(),
  "ipRules": z.array(MhsmipRuleUpdate).nullish(),
  "serviceTags": z.array(MhsmServiceTagRuleUpdate).nullish(),
  "virtualNetworkRules": z.array(MhsmVirtualNetworkRuleUpdate).nullish(),
});

const MhsmGeoReplicatedRegionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "isPrimary": z.boolean().nullish(),
});

const ManagedHsmPropertiesUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "initialAdminObjectIds": z.array(z.string()).nullish(),
  "enableSoftDelete": z.boolean().nullish(),
  "softDeleteRetentionInDays": z.number().int().nullish(),
  "enablePurgeProtection": z.boolean().nullish(),
  "createMode": z.string().nullish(),
  "networkAcls": MhsmNetworkRuleSetUpdate.nullish(),
  "regions": z.array(MhsmGeoReplicatedRegionUpdate).nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const ManagedHsmSkuUpdate: z.ZodType = z.object({
  "family": z.string().nullish(),
  "name": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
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

const MhsmipRule = z.looseObject({
  "value": z.string().describe(
    "An IPv4 address range in CIDR notation, such as '124.56.78.91' (simple IP address) or '124.56.78.0/24' (all addresses that start with 124.56.78).",
  ).nullish(),
});

const MhsmServiceTagRule = z.looseObject({
  "tag": z.string().describe("Name of the service tag.").nullish(),
});

const MhsmVirtualNetworkRule = z.looseObject({
  "id": z.string().describe(
    "Full resource id of a vnet subnet, such as '/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/test-vnet/subnets/subnet1'.",
  ).nullish(),
});

const MhsmNetworkRuleSet = z.looseObject({
  "bypass": z.string().describe(
    "Tells what traffic can bypass network rules. This can be 'AzureServices' or 'None'.  If not specified the default is 'AzureServices'.",
  ).nullish(),
  "defaultAction": z.string().describe(
    "The default action when no rule from ipRules and from virtualNetworkRules match. This is only used after the bypass property has been evaluated.",
  ).nullish(),
  "ipRules": z.array(MhsmipRule).describe("The list of IP address rules.")
    .nullish(),
  "serviceTags": z.array(MhsmServiceTagRule).describe(
    "The list of service tags.",
  ).nullish(),
  "virtualNetworkRules": z.array(MhsmVirtualNetworkRule).describe(
    "The list of virtual network rules.",
  ).nullish(),
});

const MhsmGeoReplicatedRegion = z.looseObject({
  "name": z.string().describe("Name of the geo replicated region.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the geo replicated region.",
  ).nullish(),
  "isPrimary": z.boolean().describe(
    "A boolean value that indicates whether the region is the primary region or a secondary region.",
  ).nullish(),
});

const MhsmPrivateEndpoint = z.looseObject({
  "id": z.string().describe("Full identifier of the private endpoint resource.")
    .nullish(),
});

const MhsmPrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been approved, rejected or removed by the key vault owner.",
  ).nullish(),
  "description": z.string().describe("The reason for approval or rejection.")
    .nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const MhsmPrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": MhsmPrivateEndpoint.describe(
    "Properties of the private endpoint object.",
  ).nullish(),
  "privateLinkServiceConnectionState": MhsmPrivateLinkServiceConnectionState
    .describe("Approval state of the private link connection.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the private endpoint connection.",
  ).nullish(),
});

const MhsmPrivateEndpointConnectionItem = z.looseObject({
  "id": z.string().describe("Id of private endpoint connection.").nullish(),
  "etag": z.string().describe(
    "Modified whenever there is a change in the state of private endpoint connection.",
  ).nullish(),
  "properties": MhsmPrivateEndpointConnectionProperties.describe(
    "Private endpoint connection properties.",
  ).nullish(),
});

const ManagedHSMSecurityDomainProperties = z.looseObject({
  "activationStatus": z.string().describe("Activation Status").nullish(),
  "activationStatusMessage": z.string().describe("Activation Status Message.")
    .nullish(),
});

const ManagedHsmProperties = z.looseObject({
  "tenantId": z.string().describe(
    "The Azure Active Directory tenant ID that should be used for authenticating requests to the managed HSM pool.",
  ).nullish(),
  "initialAdminObjectIds": z.array(z.string()).describe(
    "Array of initial administrators object ids for this managed hsm pool.",
  ).nullish(),
  "hsmUri": z.string().describe(
    "The URI of the managed hsm pool for performing operations on keys.",
  ).nullish(),
  "enableSoftDelete": z.boolean().describe(
    "Property to specify whether the 'soft delete' functionality is enabled for this managed HSM pool. Soft delete is enabled by default for all managed HSMs and is immutable.",
  ).nullish(),
  "softDeleteRetentionInDays": z.number().int().describe(
    "Soft deleted data retention days. When you delete an HSM or a key, it will remain recoverable for the configured retention period or for a default period of 90 days. It accepts values between 7 and 90.",
  ).nullish(),
  "enablePurgeProtection": z.boolean().describe(
    "Property specifying whether protection against purge is enabled for this managed HSM pool. Setting this property to true activates protection against purge for this managed HSM pool and its content - only the Managed HSM service may initiate a hard, irrecoverable deletion. Enabling this functionality is irreversible.",
  ).nullish(),
  "createMode": z.string().describe(
    "The create mode to indicate whether the resource is being created or is being recovered from a deleted resource.",
  ).nullish(),
  "statusMessage": z.string().describe("Resource Status Message.").nullish(),
  "provisioningState": z.string().describe("Provisioning state.").nullish(),
  "networkAcls": MhsmNetworkRuleSet.describe(
    "Rules governing the accessibility of the key vault from specific network locations.",
  ).nullish(),
  "regions": z.array(MhsmGeoReplicatedRegion).describe(
    "List of all regions associated with the managed hsm pool.",
  ).nullish(),
  "privateEndpointConnections": z.array(MhsmPrivateEndpointConnectionItem)
    .describe(
      "List of private endpoint connections associated with the managed hsm pool.",
    ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Control permission to the managed HSM from public networks.",
  ).nullish(),
  "scheduledPurgeDate": z.string().describe("The scheduled purge date in UTC.")
    .nullish(),
  "securityDomainProperties": ManagedHSMSecurityDomainProperties.describe(
    "Managed HSM security domain properties.",
  ).nullish(),
});

const ManagedHsmSku = z.looseObject({
  "family": z.string().describe("SKU Family of the managed HSM Pool").nullish(),
  "name": z.string().describe("SKU of the managed HSM Pool").nullish(),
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

const ManagedHsm = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the managed HSM Pool.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagedHsmProperties.describe("Properties of the managed HSM")
    .nullish(),
  "sku": ManagedHsmSku.describe("SKU details").nullish(),
  "identity": ManagedServiceIdentity.describe("Managed service identity")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ManagedHsmPropertiesCreate.nullish(),
  "sku": ManagedHsmSkuCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ManagedHsmPropertiesUpdate.nullish(),
  "sku": ManagedHsmSkuUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "location": z.string().nullish(),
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
  "name": z.string().describe("Name of the managed-hs-m (path parameter name).")
    .optional(),
  "properties": ManagedHsmPropertiesInput.describe(
    "Properties of the managed HSM",
  ).nullish(),
  "sku": ManagedHsmSkuInput.describe("SKU details").nullish(),
  "identity": ManagedServiceIdentityInput.describe("Managed service identity")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

/** Swamp extension model for Microsoft.KeyVault/managedHSMs. Registered at `@swamp/azure/keyvault/managed-hs-m`. */
export const model = {
  type: "@swamp/azure/keyvault/managed-hs-m",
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
      description: "Microsoft.KeyVault/managedHSMs as last read from Azure",
      schema: ManagedHsm,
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
      description: "A managed-hs-m found by list, named from its ARM ID",
      schema: ManagedHsm,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-hs-m, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified managed HSM Pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-hs-m is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a managed HSM Pool in the specified subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified managed HSM Pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-hs-m resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "listByMHSMResource": {
      description:
        "Gets the private link resources supported for the managed hsm pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByMHSMResource"],
          "listByMHSMResource",
          args,
          false,
        ),
    },
    "listByResource": {
      description:
        "The List operation gets information about the regions associated with the managed HSM Pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByResource"],
          "listByResource",
          args,
          false,
        ),
    },
  },
};
