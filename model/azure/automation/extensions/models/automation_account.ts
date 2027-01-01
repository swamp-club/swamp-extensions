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

// Auto-generated extension model for @swamp/azure/automation/automation-account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts.
 *
 * Definition of the automation account type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2021-06-22",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2021-06-22",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2021-06-22",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2021-06-22",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2021-06-22",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Automation/automationAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2021-06-22",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "softwareUpdateConfigurationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurations",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "automation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2020-01-13-preview",
    ],
  },
  "agentRegistrationInformationGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/agentRegistrationInformation",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/agentRegistrationInformation/regenerateKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyName",
        "wire": "keyName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
  "listDeletedRunbooks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/listDeletedRunbooks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
    ],
  },
  "listByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/statistics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2021-06-22",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "usagesListByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2021-06-22",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "keysListByAutomationAccount": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2021-06-22",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "jobListByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
      "2015-10-31",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "linkedWorkspaceGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/linkedWorkspace",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
  },
  "convertGraphRunbookContent": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/convertGraphRunbookContent",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "rawContent",
        "wire": "rawContent",
      },
      {
        "arg": "graphRunbookJson",
        "wire": "graphRunbookJson",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2021-06-22",
    ],
  },
  "softwareUpdateConfigurationMachineRunsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationMachineRuns",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "softwareUpdateConfigurationRunsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationRuns",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "generateUri": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/webhooks/generateUri",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2015-10-31",
    ],
  },
  "listFieldsByType": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/objectDataTypes/{typeName}/fields",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
    "pathArgs": {
      "typeName": "typeName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "name",
    },
    "knownApiVersions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2021-06-22",
      "2020-01-13-preview",
      "2019-06-01",
      "2015-10-31",
    ],
    "fieldVersions": [
      [
        "properties.encryption",
        "2021-06-22",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties",
        "2021-06-22",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyvaultUri",
        "2021-06-22",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyName",
        "2021-06-22",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyVersion",
        "2021-06-22",
        null,
      ],
      [
        "properties.encryption.keySource",
        "2021-06-22",
        null,
      ],
      [
        "properties.encryption.identity",
        "2021-06-22",
        null,
      ],
      [
        "properties.encryption.identity.userAssignedIdentity",
        "2021-06-22",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-06-22",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2021-06-22",
        null,
      ],
      [
        "identity",
        "2021-06-22",
        null,
      ],
      [
        "identity.type",
        "2021-06-22",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-06-22",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe(
    "Gets or sets the SKU name of the account. Known values: Free, Basic.",
  ),
  "family": z.string().describe("Gets or sets the SKU family.").nullish(),
  "capacity": z.number().int().describe("Gets or sets the SKU capacity.")
    .nullish(),
});

const KeyVaultPropertiesInput = z.object({
  "keyvaultUri": z.string().describe(
    "The URI of the key vault key used to encrypt data.",
  ).nullish(),
  "keyName": z.string().describe("The name of key used to encrypt data.")
    .nullish(),
  "keyVersion": z.string().describe(
    "The key version of the key used to encrypt data.",
  ).nullish(),
});

const EncryptionPropertiesIdentityInput = z.object({
  "userAssignedIdentity": z.unknown().describe(
    "The user identity used for CMK. It will be an ARM resource id in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const EncryptionPropertiesInput = z.object({
  "keyVaultProperties": KeyVaultPropertiesInput.describe(
    "Key vault properties.",
  ).nullish(),
  "keySource": z.enum(["Microsoft.Automation", "Microsoft.Keyvault"]).describe(
    "Encryption Key Source",
  ).nullish(),
  "identity": EncryptionPropertiesIdentityInput.describe(
    "User identity used for CMK.",
  ).nullish(),
});

const UserAssignedIdentitiesPropertiesInput = z.object({});

const IdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesPropertiesInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyvaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
});

const EncryptionPropertiesIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentity": z.unknown().nullish(),
});

const EncryptionPropertiesCreate: z.ZodType = z.object({
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
  "keySource": z.string().nullish(),
  "identity": EncryptionPropertiesIdentityCreate.nullish(),
});

const AutomationAccountCreateOrUpdatePropertiesCreate: z.ZodType = z.object({
  "sku": SkuCreate.nullish(),
  "encryption": EncryptionPropertiesCreate.nullish(),
  "publicNetworkAccess": z.boolean().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
});

const UserAssignedIdentitiesPropertiesCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesPropertiesCreate.nullable(),
  ).nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyvaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
});

const EncryptionPropertiesIdentityUpdate: z.ZodType = z.object({
  "userAssignedIdentity": z.unknown().nullish(),
});

const EncryptionPropertiesUpdate: z.ZodType = z.object({
  "keyVaultProperties": KeyVaultPropertiesUpdate.nullish(),
  "keySource": z.string().nullish(),
  "identity": EncryptionPropertiesIdentityUpdate.nullish(),
});

const AutomationAccountUpdatePropertiesUpdate: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
  "encryption": EncryptionPropertiesUpdate.nullish(),
  "publicNetworkAccess": z.boolean().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
});

const UserAssignedIdentitiesPropertiesUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesPropertiesUpdate.nullable(),
  ).nullish(),
});

const RawGraphicalRunbookContentInput = z.object({
  "schemaVersion": z.string().describe("Schema version of the serializer.")
    .nullish(),
  "runbookDefinition": z.string().describe("Serialized Graphical runbook")
    .nullish(),
  "runbookType": z.string().describe(
    "Runbook Type Known values: GraphPowerShell, GraphPowerShellWorkflow.",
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

const Sku = z.looseObject({
  "name": z.string().describe("Gets or sets the SKU name of the account.")
    .nullish(),
  "family": z.string().describe("Gets or sets the SKU family.").nullish(),
  "capacity": z.number().int().describe("Gets or sets the SKU capacity.")
    .nullish(),
});

const KeyVaultProperties = z.looseObject({
  "keyvaultUri": z.string().describe(
    "The URI of the key vault key used to encrypt data.",
  ).nullish(),
  "keyName": z.string().describe("The name of key used to encrypt data.")
    .nullish(),
  "keyVersion": z.string().describe(
    "The key version of the key used to encrypt data.",
  ).nullish(),
});

const EncryptionPropertiesIdentity = z.looseObject({
  "userAssignedIdentity": z.unknown().describe(
    "The user identity used for CMK. It will be an ARM resource id in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const EncryptionProperties = z.looseObject({
  "keyVaultProperties": KeyVaultProperties.describe("Key vault properties.")
    .nullish(),
  "keySource": z.string().describe("Encryption Key Source").nullish(),
  "identity": EncryptionPropertiesIdentity.describe(
    "User identity used for CMK.",
  ).nullish(),
});

const PrivateEndpointProperty = z.looseObject({
  "id": z.string().describe("Resource id of the private endpoint.").nullish(),
});

const PrivateLinkServiceConnectionStateProperty = z.looseObject({
  "status": z.string().describe("The private link service connection status.")
    .nullish(),
  "description": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "Any action that is required beyond basic workflow (approve/ reject/ disconnect)",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpointProperty.describe(
    "Private endpoint which the connection belongs to.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe("Gets the groupIds.").nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateProperty
    .describe("Connection State of the Private Endpoint Connection.").nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the private endpoint connection.")
    .nullish(),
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

const AutomationAccountProperties = z.looseObject({
  "sku": Sku.describe("Gets or sets the SKU of account.").nullish(),
  "lastModifiedBy": z.string().describe("Gets or sets the last modified by.")
    .nullish(),
  "state": z.string().describe("Gets status of account.").nullish(),
  "creationTime": z.string().describe("Gets the creation time.").nullish(),
  "lastModifiedTime": z.string().describe("Gets the last modified time.")
    .nullish(),
  "description": z.string().describe("Gets or sets the description.").nullish(),
  "encryption": EncryptionProperties.describe(
    "Encryption properties for the automation account",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of Automation operations supported by the Automation resource provider.",
  ).nullish(),
  "publicNetworkAccess": z.boolean().describe(
    "Indicates whether traffic on the non-ARM endpoint (Webhook/Agent) is allowed from the public internet",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "Indicates whether requests using non-AAD authentication are blocked",
  ).nullish(),
  "automationHybridServiceUrl": z.string().describe(
    "URL of automation hybrid service which is used for hybrid worker on-boarding.",
  ).nullish(),
});

const UserAssignedIdentitiesProperties = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of resource identity. The value must be an UUID.",
  ).nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesProperties.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const AutomationAccount = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the automation account.").nullish(),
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
  "properties": AutomationAccountProperties.describe(
    "Gets or sets the automation account properties.",
  ).nullish(),
  "etag": z.string().describe("Gets or sets the etag of the resource.")
    .nullish(),
  "identity": Identity.describe("Identity for the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AutomationAccountCreateOrUpdatePropertiesCreate.nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "identity": IdentityCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AutomationAccountUpdatePropertiesUpdate.nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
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
    "Name of the automation-account (path parameter automationAccountName).",
  ).optional(),
  "properties": z.object({
    "sku": SkuInput.describe("Gets or sets account SKU.").nullish(),
    "encryption": EncryptionPropertiesInput.describe(
      "Set the encryption properties for the automation account",
    ).nullish(),
    "publicNetworkAccess": z.boolean().describe(
      "Indicates whether traffic on the non-ARM endpoint (Webhook/Agent) is allowed from the public internet",
    ).nullish(),
    "disableLocalAuth": z.boolean().describe(
      "Indicates whether requests using non-AAD authentication are blocked",
    ).nullish(),
  }).describe("Gets or sets account create or update properties.").nullish(),
  "location": z.string().describe("Gets or sets the location of the resource.")
    .nullish(),
  "identity": IdentityInput.describe(
    "Sets the identity property for automation account",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the tags attached to the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts. Registered at `@swamp/azure/automation/automation-account`. */
export const model = {
  type: "@swamp/azure/automation/automation-account",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, properties, location, identity, tags",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: listFieldsByType",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.Automation/automationAccounts as last read from Azure",
      schema: AutomationAccount,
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
      description: "A automation-account found by list, named from its ARM ID",
      schema: AutomationAccount,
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
        "Create the automation-account, or converge it to the definition (PUT is idempotent).",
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
      description: "Get information about an Automation Account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an automation account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an automation account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List automation-account resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "softwareUpdateConfigurationsList": {
      description: "Get all software update configurations for the account.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["softwareUpdateConfigurationsList"],
          "softwareUpdateConfigurationsList",
          args,
          false,
        ),
    },
    "automation": {
      description:
        "Gets the private link resources that need to be created for Automation account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["automation"],
          "automation",
          args,
          false,
        ),
    },
    "agentRegistrationInformationGet": {
      description: "Retrieve the automation agent registration information.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["agentRegistrationInformationGet"],
          "agentRegistrationInformationGet",
          args,
          false,
        ),
    },
    "regenerateKey": {
      description: "Regenerate a primary or secondary agent registration key",
      arguments: z.object({
        "keyName": z.string().describe(
          "Gets or sets the agent registration key name - primary or secondary. Known values: primary, secondary.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKey"],
          "regenerateKey",
          args,
          true,
          "secretResult",
        ),
    },
    "listDeletedRunbooks": {
      description: "Retrieve the deleted runbooks for an automation account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listDeletedRunbooks"],
          "listDeletedRunbooks",
          args,
          false,
        ),
    },
    "listByAutomationAccount": {
      description: "Retrieve the statistics for the account.",
      arguments: z.object({
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByAutomationAccount"],
          "listByAutomationAccount",
          args,
          false,
        ),
    },
    "usagesListByAutomationAccount": {
      description: "Retrieve the usage for the account id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["usagesListByAutomationAccount"],
          "usagesListByAutomationAccount",
          args,
          false,
        ),
    },
    "keysListByAutomationAccount": {
      description: "Retrieve the automation keys for an account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["keysListByAutomationAccount"],
          "keysListByAutomationAccount",
          args,
          true,
        ),
    },
    "jobListByAutomationAccount": {
      description: "Retrieve a list of jobs.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["jobListByAutomationAccount"],
          "jobListByAutomationAccount",
          args,
          false,
        ),
    },
    "linkedWorkspaceGet": {
      description: "Retrieve the linked workspace for the account id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["linkedWorkspaceGet"],
          "linkedWorkspaceGet",
          args,
          false,
        ),
    },
    "convertGraphRunbookContent": {
      description:
        "Post operation to serialize or deserialize GraphRunbookContent",
      arguments: z.object({
        "rawContent": RawGraphicalRunbookContentInput.nullable().describe(
          "Raw graphical Runbook content.",
        ).nullish(),
        "graphRunbookJson": z.string().nullable().describe(
          "Graphical Runbook content as JSON",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["convertGraphRunbookContent"],
          "convertGraphRunbookContent",
          args,
          true,
        ),
    },
    "softwareUpdateConfigurationMachineRunsList": {
      description: "Return list of software update configuration machine runs",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply on the operation. You can use the following filters: 'properties/osType', 'properties/status', 'properties/startTime', and 'properties/softwareUpdateConfiguration/name'",
        ).optional(),
        "$skip": z.string().describe(
          "number of entries you skip before returning results",
        ).optional(),
        "$top": z.string().describe(
          "Maximum number of entries returned in the results collection",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["softwareUpdateConfigurationMachineRunsList"],
          "softwareUpdateConfigurationMachineRunsList",
          args,
          false,
        ),
    },
    "softwareUpdateConfigurationRunsList": {
      description: "Return list of software update configuration runs",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply on the operation. You can use the following filters: 'properties/osType', 'properties/status', 'properties/startTime', and 'properties/softwareUpdateConfiguration/name'",
        ).optional(),
        "$skip": z.string().describe(
          "Number of entries you skip before returning results",
        ).optional(),
        "$top": z.string().describe(
          "Maximum number of entries returned in the results collection",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["softwareUpdateConfigurationRunsList"],
          "softwareUpdateConfigurationRunsList",
          args,
          false,
        ),
    },
    "generateUri": {
      description: "Generates a Uri for use in creating a webhook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateUri"],
          "generateUri",
          args,
          true,
        ),
    },
    "listFieldsByType": {
      description:
        "Retrieve a list of fields of a given type across all accessible modules.",
      arguments: z.object({
        "typeName": z.string().describe("Path parameter typeName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listFieldsByType"],
          "listFieldsByType",
          args,
          false,
        ),
    },
  },
};
