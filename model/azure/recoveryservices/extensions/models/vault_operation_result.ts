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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-operation-result
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/operationResults.
 *
 * Gets the operation result for a resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/operationResults/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "vaults/operationResults",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/operationResults/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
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

const UpgradeDetails = z.looseObject({
  "operationId": z.string().describe("ID of the vault upgrade operation.")
    .nullish(),
  "startTimeUtc": z.string().describe(
    "UTC time at which the upgrade operation has started.",
  ).nullish(),
  "lastUpdatedTimeUtc": z.string().describe(
    "UTC time at which the upgrade operation status was last updated.",
  ).nullish(),
  "endTimeUtc": z.string().describe(
    "UTC time at which the upgrade operation has ended.",
  ).nullish(),
  "status": z.string().describe("Status of the vault upgrade operation.")
    .nullish(),
  "message": z.string().describe(
    "Message to the user containing information about the upgrade operation.",
  ).nullish(),
  "triggerType": z.string().describe("The way the vault upgrade was triggered.")
    .nullish(),
  "upgradedResourceId": z.string().describe(
    "Resource ID of the upgraded vault.",
  ).nullish(),
  "previousResourceId": z.string().describe(
    "Resource ID of the vault before the upgrade.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("Gets or sets id.").nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("Gets or sets the status.").nullish(),
  "description": z.string().describe("Gets or sets description.").nullish(),
  "actionsRequired": z.string().describe("Gets or sets actions required.")
    .nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "provisioningState": z.string().describe(
    "Gets or sets provisioning state of the private endpoint connection.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe(
    "The Private Endpoint network resource that is linked to the Private Endpoint connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("Gets or sets private link service connection state.").nullish(),
  "groupIds": z.array(z.string()).describe("Group Ids for the Private Endpoint")
    .nullish(),
});

const PrivateEndpointConnectionVaultProperties = z.looseObject({
  "id": z.string().describe(
    "Format of id subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.[Service]/{resource}/{resourceName}/privateEndpointConnections/{connectionName}.",
  ).nullish(),
  "properties": PrivateEndpointConnection.describe(
    "Private Endpoint Connection Response Properties.",
  ).nullish(),
  "name": z.string().describe("The name of the private Endpoint Connection")
    .nullish(),
  "type": z.string().describe(
    "The type, which will be of the format, Microsoft.RecoveryServices/vaults/privateEndpointConnections",
  ).nullish(),
  "location": z.string().describe(
    "The location of the private Endpoint connection",
  ).nullish(),
});

const CmkKeyVaultProperties = z.looseObject({
  "keyUri": z.string().describe("The key uri of the Customer Managed Key")
    .nullish(),
});

const CmkKekIdentity = z.looseObject({
  "useSystemAssignedIdentity": z.boolean().describe(
    "Indicate that system assigned identity should be used. Mutually exclusive with 'userAssignedIdentity' field",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user assigned identity to be used to grant permissions in case the type of identity used is UserAssigned",
  ).nullish(),
});

const VaultPropertiesEncryption = z.looseObject({
  "keyVaultProperties": CmkKeyVaultProperties.describe(
    "The properties of the Key Vault which hosts CMK",
  ).nullish(),
  "kekIdentity": CmkKekIdentity.describe(
    "The details of the identity used for CMK",
  ).nullish(),
  "infrastructureEncryption": z.string().describe(
    "Enabling/Disabling the Double Encryption state",
  ).nullish(),
});

const VaultPropertiesMoveDetails = z.looseObject({
  "operationId": z.string().describe(
    "OperationId of the Resource Move Operation",
  ).nullish(),
  "startTimeUtc": z.string().describe(
    "Start Time of the Resource Move Operation",
  ).nullish(),
  "completionTimeUtc": z.string().describe(
    "End Time of the Resource Move Operation",
  ).nullish(),
  "sourceResourceId": z.string().describe(
    "Source Resource of the Resource Move Operation",
  ).nullish(),
  "targetResourceId": z.string().describe(
    "Target Resource of the Resource Move Operation",
  ).nullish(),
});

const AzureMonitorAlertSettings = z.looseObject({
  "alertsForAllJobFailures": z.string().nullish(),
  "alertsForAllReplicationIssues": z.string().nullish(),
  "alertsForAllFailoverIssues": z.string().nullish(),
});

const ClassicAlertSettings = z.looseObject({
  "alertsForCriticalOperations": z.string().nullish(),
  "emailNotificationsForSiteRecovery": z.string().nullish(),
});

const MonitoringSettings = z.looseObject({
  "azureMonitorAlertSettings": AzureMonitorAlertSettings.describe(
    "Settings for Azure Monitor based alerts",
  ).nullish(),
  "classicAlertSettings": ClassicAlertSettings.describe(
    "Settings for classic alerts",
  ).nullish(),
});

const CostManagementSettings = z.looseObject({
  "granularityLevel": z.string().describe("Settings for granularity level")
    .nullish(),
});

const CrossSubscriptionRestoreSettings = z.looseObject({
  "crossSubscriptionRestoreState": z.string().nullish(),
});

const RestoreSettings = z.looseObject({
  "crossSubscriptionRestoreSettings": CrossSubscriptionRestoreSettings.describe(
    "Settings for CrossSubscriptionRestore",
  ).nullish(),
});

const VaultPropertiesRedundancySettings = z.looseObject({
  "standardTierStorageRedundancy": z.string().describe(
    "The storage redundancy setting of a vault",
  ).nullish(),
  "crossRegionRestore": z.string().describe(
    "Flag to show if Cross Region Restore is enabled on the Vault or not",
  ).nullish(),
});

const ImmutabilityConfiguration = z.looseObject({
  "type": z.string().describe(
    "Immutability type. 'AsPerPolicy' inherits duration from backup policy; 'TimeBased' requires explicit durationInDays.",
  ).nullish(),
  "durationInDays": z.number().int().describe(
    "Duration in days. Required when type is TimeBased, omitted when AsPerPolicy.",
  ).nullish(),
});

const ImmutabilitySettings = z.looseObject({
  "state": z.string().nullish(),
  "configuration": ImmutabilityConfiguration.describe(
    "Immutability configuration of the vault — selects whether immutability is\ninherited from the backup policy (AsPerPolicy) or fixed for a specific\nduration (TimeBased).",
  ).nullish(),
});

const SoftDeleteSettings = z.looseObject({
  "softDeleteState": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().describe(
    "Soft delete retention period in days",
  ).nullish(),
  "enhancedSecurityState": z.string().nullish(),
});

const AssociatedIdentity = z.looseObject({
  "operationIdentityType": z.string().describe(
    "Identity type that should be used for an operation.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "User assigned identity to be used for an operation if operationIdentityType is UserAssigned.",
  ).nullish(),
});

const SourceScanConfiguration = z.looseObject({
  "state": z.string().nullish(),
  "sourceScanIdentity": AssociatedIdentity.describe(
    "Identity details to be used for an operation",
  ).nullish(),
});

const SecuritySettings = z.looseObject({
  "immutabilitySettings": ImmutabilitySettings.describe(
    "Immutability Settings of a vault",
  ).nullish(),
  "softDeleteSettings": SoftDeleteSettings.describe(
    "Soft delete Settings of a vault",
  ).nullish(),
  "multiUserAuthorization": z.string().describe("MUA Settings of a vault")
    .nullish(),
  "sourceScanConfiguration": SourceScanConfiguration.describe(
    "Source scan configuration of vault",
  ).nullish(),
});

const RegionOfChoiceSettings = z.looseObject({
  "status": z.string().describe(
    "The status of region of choice settings - Enabled or Disabled.",
  ).nullish(),
});

const VaultProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning State.").nullish(),
  "upgradeDetails": UpgradeDetails.describe("Details for upgrading vault.")
    .nullish(),
  "privateEndpointConnections": z.array(
    PrivateEndpointConnectionVaultProperties,
  ).describe("List of private endpoint connection.").nullish(),
  "privateEndpointStateForBackup": z.string().describe(
    "Private endpoint state for backup.",
  ).nullish(),
  "privateEndpointStateForSiteRecovery": z.string().describe(
    "Private endpoint state for site recovery.",
  ).nullish(),
  "encryption": VaultPropertiesEncryption.describe(
    "Customer Managed Key details of the resource.",
  ).nullish(),
  "moveDetails": VaultPropertiesMoveDetails.describe(
    "The details of the latest move operation performed on the Azure Resource",
  ).nullish(),
  "moveState": z.string().describe(
    "The State of the Resource after the move operation",
  ).nullish(),
  "backupStorageVersion": z.string().describe("Backup storage version")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    "property to enable or disable resource provider inbound network traffic from public clients",
  ).nullish(),
  "monitoringSettings": MonitoringSettings.describe(
    "Monitoring Settings of the vault",
  ).nullish(),
  "costManagementSettings": CostManagementSettings.describe(
    "Cost Management Settings of the vault",
  ).nullish(),
  "restoreSettings": RestoreSettings.describe("Restore Settings of the vault")
    .nullish(),
  "redundancySettings": VaultPropertiesRedundancySettings.describe(
    "The redundancy Settings of a Vault",
  ).nullish(),
  "securitySettings": SecuritySettings.describe(
    "Security Settings of the vault",
  ).nullish(),
  "secureScore": z.string().describe("Secure Score of Recovery Services Vault")
    .nullish(),
  "bcdrSecurityLevel": z.string().describe(
    "Security levels of Recovery Services Vault for business continuity and disaster recovery",
  ).nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "regionOfChoiceSettings": RegionOfChoiceSettings.describe(
    "Region of choice settings for this vault.",
  ).nullish(),
});

const UserIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the user-assigned identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The client ID of the user-assigned identity.",
  ).nullish(),
});

const IdentityData = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove any identities.",
  ).nullish(),
  "userAssignedIdentities": z.record(z.string(), UserIdentity.nullable())
    .describe(
      "The list of user-assigned identities associated with the resource. The user-assigned identity dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
    ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "Name of SKU is RS0 (Recovery Services 0th version) and the tier is standard tier. They do not have affect on backend storage redundancy or any other vault settings. To manage storage redundancy, use the backupstorageconfig",
  ).nullish(),
  "tier": z.string().describe("The Sku tier.").nullish(),
  "family": z.string().describe("The sku family").nullish(),
  "size": z.string().describe("The sku size").nullish(),
  "capacity": z.string().describe("The sku capacity").nullish(),
});

const Vault = z.looseObject({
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
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": VaultProperties.describe("Properties of the vault.").nullish(),
  "identity": IdentityData.describe("Identity for the resource.").nullish(),
  "sku": Sku.describe(
    "Identifies the unique system identifier for each Azure resource.",
  ).nullish(),
  "etag": z.string().describe("etag for the resource.").nullish(),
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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "name": z.string().describe(
    "Name of the vault-operation-result (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/operationResults. Registered at `@swamp/azure/recoveryservices/vault-operation-result`. */
export const model = {
  type: "@swamp/azure/recoveryservices/vault-operation-result",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, vaultName, name",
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
        "Microsoft.RecoveryServices/vaults/operationResults as last read from Azure",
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
  },
  methods: {
    get: {
      description: "Gets the operation result for a resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-operation-result is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
