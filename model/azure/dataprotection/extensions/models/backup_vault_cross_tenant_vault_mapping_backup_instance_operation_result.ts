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

// Auto-generated extension model for @swamp/azure/dataprotection/backup-vault-cross-tenant-vault-mapping-backup-instance-operation-result
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances/operationResults.
 *
 * Fetches the result of a cross-tenant operation (e.g. a cross-tenant restore) for a backup instance of the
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappings/{mappingName}/backupInstances/{backupInstanceName}/operationResults/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataProtection",
    "resourceType":
      "backupVaults/crossTenantVaultMappings/backupInstances/operationResults",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappings/{mappingName}/backupInstances/{backupInstanceName}/operationResults/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "mappingName": "mappingName",
      "backupInstanceName": "backupInstanceName",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const OperationJobExtendedInfo = z.looseObject({
  "objectType": z.string().describe(
    "This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.",
  ).nullish(),
  "jobId": z.string().describe(
    "Name or Arm Id of the job created for this operation.",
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
  "mappingName": z.string().describe("Path parameter mappingName.").optional(),
  "backupInstanceName": z.string().describe(
    "Path parameter backupInstanceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the backup-vault-cross-tenant-vault-mapping-backup-instance-operation-result (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances/operationResults. Registered at `@swamp/azure/dataprotection/backup-vault-cross-tenant-vault-mapping-backup-instance-operation-result`. */
export const model = {
  type:
    "@swamp/azure/dataprotection/backup-vault-cross-tenant-vault-mapping-backup-instance-operation-result",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, vaultName, mappingName, backupInstanceName, name",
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
        "Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances/operationResults as last read from Azure",
      schema: OperationJobExtendedInfo,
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
        "Fetches the result of a cross-tenant operation (e.g. a cross-tenant restore) for a backup instance of the",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the backup-vault-cross-tenant-vault-mapping-backup-instance-operation-result is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
