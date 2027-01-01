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

// Auto-generated extension model for @swamp/azure/dataprotection/backup-vault-deleted-backup-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataProtection/backupVaults/deletedBackupInstances.
 *
 * Deleted Backup Instance
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/deletedBackupInstances/{backupInstanceName}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/deletedBackupInstances",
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
    ],
  },
  "undelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/deletedBackupInstances/{backupInstanceName}/undelete",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataProtection",
    "resourceType": "backupVaults/deletedBackupInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/deletedBackupInstances/{backupInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "backupInstanceName": "name",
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
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SystemData: z.ZodType = z.looseObject({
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

const BaseResourceProperties: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ).nullish(),
});

const Datasource: z.ZodType = z.looseObject({
  "datasourceType": z.string().describe("DatasourceType of the resource.")
    .nullish(),
  "objectType": z.string().describe(
    "Type of Datasource object, used to initialize the right inherited type",
  ).nullish(),
  "resourceID": z.string().describe(
    "Full ARM ID of the resource. For azure resources, this is ARM ID. For non azure resources, this will be the ID created by backup service via Fabric/Vault.",
  ).nullish(),
  "resourceLocation": z.string().describe("Location of datasource.").nullish(),
  "resourceName": z.string().describe(
    "Unique identifier of the resource in the context of parent.",
  ).nullish(),
  "resourceType": z.string().describe("Resource Type of Datasource.").nullish(),
  "resourceUri": z.string().describe("Uri of the resource.").nullish(),
  "resourceProperties": BaseResourceProperties.describe(
    "Properties specific to data source",
  ).nullish(),
});

const DatasourceSet: z.ZodType = z.looseObject({
  "datasourceType": z.string().describe("DatasourceType of the resource.")
    .nullish(),
  "objectType": z.string().describe(
    "Type of Datasource object, used to initialize the right inherited type",
  ).nullish(),
  "resourceID": z.string().describe(
    "Full ARM ID of the resource. For azure resources, this is ARM ID. For non azure resources, this will be the ID created by backup service via Fabric/Vault.",
  ).nullish(),
  "resourceLocation": z.string().describe("Location of datasource.").nullish(),
  "resourceName": z.string().describe(
    "Unique identifier of the resource in the context of parent.",
  ).nullish(),
  "resourceType": z.string().describe("Resource Type of Datasource.").nullish(),
  "resourceUri": z.string().describe("Uri of the resource.").nullish(),
  "resourceProperties": BaseResourceProperties.describe(
    "Properties specific to data source set",
  ).nullish(),
});

const DataStoreParameters: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ).nullish(),
  "dataStoreType": z.string().describe(
    "type of datastore; Operational/Vault/Archive",
  ).nullish(),
});

const BackupDatasourceParameters: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ).nullish(),
});

const PolicyParameters: z.ZodType = z.looseObject({
  "dataStoreParametersList": z.array(DataStoreParameters).describe(
    "Gets or sets the DataStore Parameters",
  ).nullish(),
  "backupDatasourceParametersList": z.array(BackupDatasourceParameters)
    .describe("Gets or sets the Backup Data Source Parameters").nullish(),
});

const PolicyInfo: z.ZodType = z.looseObject({
  "policyId": z.string().nullish(),
  "policyVersion": z.string().nullish(),
  "policyParameters": PolicyParameters.describe(
    "Policy parameters for the backup instance",
  ).nullish(),
});

const InnerError: z.ZodType = z.looseObject({
  "additionalInfo": z.record(z.string(), z.string().nullable()).describe(
    "Any Key value pairs that can be provided to the client for additional  verbose information.",
  ).nullish(),
  "code": z.string().describe("Unique code for this error").nullish(),
  "embeddedInnerError": z.lazy(() => InnerError).describe(
    "Child Inner Error, to allow Nesting.",
  ).nullish(),
});

const UserFacingError: z.ZodType = z.looseObject({
  "code": z.string().describe("Unique code for this error").nullish(),
  "details": z.array(z.lazy(() => UserFacingError)).describe(
    "Additional related Errors",
  ).nullish(),
  "innerError": InnerError.describe("Inner Error").nullish(),
  "isRetryable": z.boolean().describe(
    "Whether the operation will be retryable or not",
  ).nullish(),
  "isUserError": z.boolean().describe(
    "Whether the operation is due to a user error or service error",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "Any key value pairs that can be injected inside error object",
  ).nullish(),
  "message": z.string().nullish(),
  "recommendedAction": z.array(z.string()).describe(
    "RecommendedAction � localized.",
  ).nullish(),
  "target": z.string().describe("Target of the error.").nullish(),
});

const ProtectionStatusDetails: z.ZodType = z.looseObject({
  "errorDetails": UserFacingError.describe(
    "Specifies the protection status error of the resource",
  ).nullish(),
  "status": z.string().describe(
    "Specifies the protection status of the resource",
  ).nullish(),
});

const AuthCredentials: z.ZodType = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ).nullish(),
});

const IdentityDetails: z.ZodType = z.looseObject({
  "useSystemAssignedIdentity": z.boolean().describe(
    "Specifies if the BI is protected by System Identity.",
  ).nullish(),
  "userAssignedIdentityArmUrl": z.string().describe(
    "ARM URL for User Assigned Identity.",
  ).nullish(),
});

const DeletionInfo: z.ZodType = z.looseObject({
  "deletionTime": z.string().describe("Specifies time of deletion").nullish(),
  "billingEndDate": z.string().describe("Specifies billing end date").nullish(),
  "scheduledPurgeTime": z.string().describe("Specifies purge time").nullish(),
  "deleteActivityID": z.string().describe(
    "Delete activity ID for troubleshooting purpose",
  ).nullish(),
});

const DeletedBackupInstance: z.ZodType = z.looseObject({
  "friendlyName": z.string().describe(
    "Gets or sets the Backup Instance friendly name.",
  ).nullish(),
  "dataSourceInfo": Datasource.describe(
    "Gets or sets the data source information.",
  ).nullish(),
  "dataSourceSetInfo": DatasourceSet.describe(
    "Gets or sets the data source set information.",
  ).nullish(),
  "policyInfo": PolicyInfo.describe("Gets or sets the policy information.")
    .nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "protectionStatus": ProtectionStatusDetails.describe(
    "Specifies the protection status of the resource",
  ).nullish(),
  "currentProtectionState": z.string().describe(
    "Specifies the current protection state of the resource",
  ).nullish(),
  "protectionErrorDetails": UserFacingError.describe(
    "Specifies the protection error of the resource",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Specifies the provisioning state of the resource i.e. provisioning/updating/Succeeded/Failed",
  ).nullish(),
  "datasourceAuthCredentials": AuthCredentials.describe(
    "Credentials to use to authenticate with data source provider.",
  ).nullish(),
  "validationType": z.string().describe(
    "Specifies the type of validation. In case of DeepValidation, all validations from /validateForBackup API will run again.",
  ).nullish(),
  "identityDetails": IdentityDetails.describe(
    "Contains information of the Identity Details for the BI.\nIf it is null, default will be considered as System Assigned.",
  ).nullish(),
  "objectType": z.string().nullish(),
  "deletionInfo": DeletionInfo.describe("Deletion info of Backup Instance")
    .nullish(),
});

const DeletedBackupInstanceResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the deleted backup instance")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DeletedBackupInstance.describe(
    "DeletedBackupInstanceResource properties",
  ).nullish(),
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
    "Name of the backup-vault-deleted-backup-instance (path parameter backupInstanceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DataProtection/backupVaults/deletedBackupInstances. Registered at `@swamp/azure/dataprotection/backup-vault-deleted-backup-instance`. */
export const model = {
  type: "@swamp/azure/dataprotection/backup-vault-deleted-backup-instance",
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
        "Microsoft.DataProtection/backupVaults/deletedBackupInstances as last read from Azure",
      schema: DeletedBackupInstanceResource,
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
      description:
        "A backup-vault-deleted-backup-instance found by list, named from its ARM ID",
      schema: DeletedBackupInstanceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a deleted backup instance with name in a backup vault",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the backup-vault-deleted-backup-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List backup-vault-deleted-backup-instance resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "undelete": {
      description: "A long-running resource action.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["undelete"], "undelete", args, true),
    },
  },
};
