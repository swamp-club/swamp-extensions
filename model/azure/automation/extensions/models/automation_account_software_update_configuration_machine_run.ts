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

// Auto-generated extension model for @swamp/azure/automation/automation-account-software-update-configuration-machine-run
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/softwareUpdateConfigurationMachineRuns.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationMachineRuns/{softwareUpdateConfigurationMachineRunId}",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/softwareUpdateConfigurationMachineRuns",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationMachineRuns/{softwareUpdateConfigurationMachineRunId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "softwareUpdateConfigurationMachineRunId": "name",
    },
    "knownApiVersions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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
  "automationAccountName": z.string().describe(
    "Path parameter automationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the automation-account-software-update-configuration-machine-run (path parameter softwareUpdateConfigurationMachineRunId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/softwareUpdateConfigurationMachineRuns. Registered at `@swamp/azure/automation/automation-account-software-update-configuration-machine-run`. */
export const model = {
  type:
    "@swamp/azure/automation/automation-account-software-update-configuration-machine-run",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, automationAccountName, name",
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
        "Microsoft.Automation/automationAccounts/softwareUpdateConfigurationMachineRuns as last read from Azure",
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
  },
  methods: {
    get: {
      description:
        "Get a single software update configuration machine run by Id.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-software-update-configuration-machine-run is gone.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
