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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-backup-cross-tenant-vault-mapping-backup-fabric-protection-container-protected-item-operations-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems/operationsStatus.
 *
 * Fetches the status of a cross-tenant operation such as triggering a restore.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/protectedItems/{protectedItemName}/operationsStatus/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-05-31-preview",
      "2026-03-31-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType":
      "vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems/operationsStatus",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/protectedItems/{protectedItemName}/operationsStatus/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "crossTenantVaultMappingName": "crossTenantVaultMappingName",
      "fabricName": "fabricName",
      "containerName": "containerName",
      "protectedItemName": "protectedItemName",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-05-31-preview",
      "2026-03-31-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const OperationStatusError = z.looseObject({
  "code": z.string().describe("Error code of the operation failure.").nullish(),
  "message": z.string().describe(
    "Error message displayed if the operation failure.",
  ).nullish(),
});

const OperationStatusExtendedInfo = z.looseObject({
  "objectType": z.string().describe(
    "This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.",
  ).nullish(),
});

const OperationStatus = z.looseObject({
  "id": z.string().describe("ID of the operation.").nullish(),
  "name": z.string().describe("Name of the operation.").nullish(),
  "status": z.string().describe("Operation status.").nullish(),
  "startTime": z.string().describe("Operation start time. Format: ISO-8601.")
    .nullish(),
  "endTime": z.string().describe("Operation end time. Format: ISO-8601.")
    .nullish(),
  "error": OperationStatusError.describe(
    "Error information related to this operation.",
  ).nullish(),
  "properties": OperationStatusExtendedInfo.describe(
    "Additional information associated with this operation.",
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
  "crossTenantVaultMappingName": z.string().describe(
    "Path parameter crossTenantVaultMappingName.",
  ).optional(),
  "fabricName": z.string().describe("Path parameter fabricName.").optional(),
  "containerName": z.string().describe("Path parameter containerName.")
    .optional(),
  "protectedItemName": z.string().describe("Path parameter protectedItemName.")
    .optional(),
  "name": z.string().describe(
    "Name of the vault-backup-cross-tenant-vault-mapping-backup-fabric-protection-container-protected-item-operations-status (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems/operationsStatus. Registered at `@swamp/azure/recoveryservices/vault-backup-cross-tenant-vault-mapping-backup-fabric-protection-container-protected-item-operations-status`. */
export const model = {
  type:
    "@swamp/azure/recoveryservices/vault-backup-cross-tenant-vault-mapping-backup-fabric-protection-container-protected-item-operations-status",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems/operationsStatus as last read from Azure",
      schema: OperationStatus,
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
        "Fetches the status of a cross-tenant operation such as triggering a restore.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-backup-cross-tenant-vault-mapping-backup-fabric-protection-container-protected-item-operations-status is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
