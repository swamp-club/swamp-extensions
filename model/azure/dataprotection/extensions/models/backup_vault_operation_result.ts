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

// Auto-generated extension model for @swamp/azure/dataprotection/backup-vault-operation-result
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataProtection/backupVaults/operationResults.
 *
 * Backup Vault Resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/operationResults/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataProtection",
    "resourceType": "backupVaults/operationResults",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/operationResults/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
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

const AzureMonitorAlertSettings = z.looseObject({
  "alertsForAllJobFailures": z.string().nullish(),
});

const MonitoringSettings = z.looseObject({
  "azureMonitorAlertSettings": AzureMonitorAlertSettings.describe(
    "Settings for Azure Monitor based alerts",
  ).nullish(),
});

const CostManagementSettings = z.looseObject({
  "granularityLevel": z.string().describe("Settings for granularity level")
    .nullish(),
});

const ResourceMoveDetails = z.looseObject({
  "operationId": z.string().describe(
    "CorrelationId of latest ResourceMove operation attempted",
  ).nullish(),
  "startTimeUtc": z.string().describe(
    "Start time in UTC of latest ResourceMove operation attempted. ISO 8601 format.",
  ).nullish(),
  "completionTimeUtc": z.string().describe(
    "Completion time in UTC of latest ResourceMove operation attempted. ISO 8601 format.",
  ).nullish(),
  "sourceResourcePath": z.string().describe(
    "ARM resource path of source resource",
  ).nullish(),
  "targetResourcePath": z.string().describe(
    "ARM resource path of target resource used in latest ResourceMove operation",
  ).nullish(),
});

const SoftDeleteSettings = z.looseObject({
  "state": z.string().describe("State of soft delete").nullish(),
  "retentionDurationInDays": z.number().describe(
    "Soft delete retention duration",
  ).nullish(),
});

const ImmutabilityConfiguration = z.looseObject({
  "type": z.string().describe(
    "Type of immutability. Supported values: AsPerPolicy or TimeBased.",
  ).nullish(),
  "durationInDays": z.number().int().describe(
    "Duration in days for time-based immutability.\nRequired when type is TimeBased. Must be null when type is AsPerPolicy.",
  ).nullish(),
});

const ImmutabilitySettings = z.looseObject({
  "state": z.string().describe("Immutability state").nullish(),
  "configuration": ImmutabilityConfiguration.describe(
    "Immutability configuration containing type and duration.",
  ).nullish(),
});

const CmkKeyVaultProperties = z.looseObject({
  "keyUri": z.string().describe("The key uri of the Customer Managed Key")
    .nullish(),
});

const CmkKekIdentity = z.looseObject({
  "identityType": z.string().describe(
    "The identity type. 'SystemAssigned' and 'UserAssigned' are mutually exclusive. 'SystemAssigned' will use implicitly created managed identity.",
  ).nullish(),
  "identityId": z.string().describe(
    "The managed identity to be used which has access permissions to the Key Vault. Provide a value here in case identity types: 'UserAssigned' only.",
  ).nullish(),
});

const EncryptionSettings = z.looseObject({
  "state": z.string().describe("Encryption state of the Backup Vault.")
    .nullish(),
  "keyVaultProperties": CmkKeyVaultProperties.describe(
    "The properties of the Key Vault which hosts CMK",
  ).nullish(),
  "kekIdentity": CmkKekIdentity.describe(
    "The details of the managed identity used for CMK",
  ).nullish(),
  "infrastructureEncryption": z.string().describe(
    "Enabling/Disabling the Double Encryption state",
  ).nullish(),
});

const SecuritySettings = z.looseObject({
  "softDeleteSettings": SoftDeleteSettings.describe(
    "Soft delete related settings",
  ).nullish(),
  "immutabilitySettings": ImmutabilitySettings.describe(
    "Immutability Settings at vault level",
  ).nullish(),
  "encryptionSettings": EncryptionSettings.describe(
    "Customer Managed Key details of the resource.",
  ).nullish(),
});

const StorageSetting = z.looseObject({
  "datastoreType": z.string().describe(
    "Gets or sets the type of the datastore.",
  ).nullish(),
  "type": z.string().describe("Gets or sets the type.").nullish(),
});

const CrossSubscriptionRestoreSettings = z.looseObject({
  "state": z.string().describe("CrossSubscriptionRestore state").nullish(),
});

const CrossRegionRestoreSettings = z.looseObject({
  "state": z.string().describe("CrossRegionRestore state").nullish(),
});

const FeatureSettings = z.looseObject({
  "crossSubscriptionRestoreSettings": CrossSubscriptionRestoreSettings.describe(
    "CrossSubscriptionRestore Settings",
  ).nullish(),
  "crossRegionRestoreSettings": CrossRegionRestoreSettings.nullish(),
});

const BackupVault = z.looseObject({
  "monitoringSettings": MonitoringSettings.describe("Monitoring Settings")
    .nullish(),
  "costManagementSettings": CostManagementSettings.describe(
    "Cost Management Settings of the vault",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the BackupVault resource",
  ).nullish(),
  "resourceMoveState": z.string().describe(
    "Resource move state for backup vault",
  ).nullish(),
  "resourceMoveDetails": ResourceMoveDetails.describe(
    "Resource move details for backup vault",
  ).nullish(),
  "securitySettings": SecuritySettings.describe("Security Settings").nullish(),
  "storageSettings": z.array(StorageSetting).describe("Storage Settings")
    .nullish(),
  "isVaultProtectedByResourceGuard": z.boolean().describe(
    "Is vault protected by resource guard",
  ).nullish(),
  "featureSettings": FeatureSettings.describe("Feature Settings").nullish(),
  "secureScore": z.string().describe("Secure Score of Backup Vault").nullish(),
  "bcdrSecurityLevel": z.string().describe("Security Level of Backup Vault")
    .nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "replicatedRegions": z.array(z.string()).describe(
    "List of replicated regions for Backup Vault",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const DppIdentityDetails = z.looseObject({
  "principalId": z.string().describe(
    "The object ID of the service principal object for the managed identity that is used to grant role-based access to an Azure resource.",
  ).nullish(),
  "tenantId": z.string().describe(
    "A Globally Unique Identifier (GUID) that represents the Azure AD tenant where the resource is now a member.",
  ).nullish(),
  "type": z.string().describe(
    "The identityType which can be either SystemAssigned, UserAssigned, 'SystemAssigned,UserAssigned' or None",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe("Gets or sets the user assigned identities.").nullish(),
});

const BackupVaultResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the backup vault.").nullish(),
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
  "properties": BackupVault.describe("BackupVaultResource properties")
    .nullish(),
  "identity": DppIdentityDetails.describe("Input Managed Identity Details")
    .nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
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
    "Name of the backup-vault-operation-result (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DataProtection/backupVaults/operationResults. Registered at `@swamp/azure/dataprotection/backup-vault-operation-result`. */
export const model = {
  type: "@swamp/azure/dataprotection/backup-vault-operation-result",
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
        "Microsoft.DataProtection/backupVaults/operationResults as last read from Azure",
      schema: BackupVaultResource,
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
      description: "Get a BackupVaultResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the backup-vault-operation-result is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
