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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-backup-cross-tenant-vault-mapping
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings.
 *
 * Cross-tenant vault mapping resource for cross-tenant restore.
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
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}",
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings",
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
  "remove": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/removeCrossTenantVaultMapping",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceGuardOperationRequests",
        "wire": "resourceGuardOperationRequests",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-05-31-preview",
      "2026-03-31-preview",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupValidateOperation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-05-31-preview",
      "2026-03-31-preview",
    ],
  },
  "trigger": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupTriggerValidateOperation",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-05-31-preview",
      "2026-03-31-preview",
    ],
  },
  "generate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/vaultCredentials/{certificateName}/generate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "certificateCreateOptions",
        "wire": "certificateCreateOptions",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-05-31-preview",
      "2026-03-31-preview",
    ],
    "pathArgs": {
      "certificateName": "certificateName",
    },
  },
  "bulkRestoresFromCrossTenantVaultTrigger": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/restore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "eTag",
        "wire": "eTag",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
    ],
    "pathArgs": {
      "fabricName": "fabricName",
    },
  },
  "preCheck": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/preCheckRestore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "eTag",
        "wire": "eTag",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
    ],
    "pathArgs": {
      "fabricName": "fabricName",
    },
  },
  "recoveryPointsFromCrossTenantVaultList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/getRecoveryPoints",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "protectedItemIds",
        "wire": "protectedItemIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
    ],
    "pathArgs": {
      "fabricName": "fabricName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "vaults/backupCrossTenantVaultMappings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "crossTenantVaultMappingName": "name",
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

const CrossTenantVaultMappingPropertiesInput = z.object({
  "sourceVaultId": z.string().describe("ARM resource ID of the source vault."),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed.",
  ).nullish(),
});

const CrossTenantVaultMappingPropertiesCreate: z.ZodType = z.object({
  "sourceVaultId": z.string().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
});

const ValidateOperationRequestInput = z.looseObject({
  "objectType": z.string().describe(
    "This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.",
  ),
});

const VaultCredentialCertificateCreateOptionsInput = z.object({
  "validityInHours": z.number().int().describe(
    "Validity period of the generated certificate in hours.",
  ).nullish(),
});

const RestoreRequestInput = z.looseObject({
  "objectType": z.string().describe(
    "This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.",
  ),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
});

const RestoreRequestInput2 = z.looseObject({
  "objectType": z.string().describe(
    "This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.",
  ),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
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

const CrossTenantVaultMappingProperties = z.looseObject({
  "sourceVaultId": z.string().describe("ARM resource ID of the source vault.")
    .nullish(),
  "sourceTenantId": z.string().describe(
    "Tenant ID of the source vault for cross-tenant mapping.",
  ).nullish(),
  "mappingName": z.string().describe("Name of the mapping.").nullish(),
  "createdTime": z.string().describe("Timestamp when the mapping was created.")
    .nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("Provisioning state of the resource.").nullish(),
});

const CrossTenantVaultMapping = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Cross-tenant vault mapping name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CrossTenantVaultMappingProperties.describe(
    "CrossTenantVaultMapping properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CrossTenantVaultMappingPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
    "Name of the vault-backup-cross-tenant-vault-mapping (path parameter crossTenantVaultMappingName).",
  ).optional(),
  "properties": CrossTenantVaultMappingPropertiesInput.describe(
    "CrossTenantVaultMapping properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings. Registered at `@swamp/azure/recoveryservices/vault-backup-cross-tenant-vault-mapping`. */
export const model = {
  type: "@swamp/azure/recoveryservices/vault-backup-cross-tenant-vault-mapping",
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
      description:
        "Methods added: bulkRestoresFromCrossTenantVaultTrigger, preCheck, recoveryPointsFromCrossTenantVaultList",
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
        "Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings as last read from Azure",
      schema: CrossTenantVaultMapping,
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
        "A vault-backup-cross-tenant-vault-mapping found by list, named from its ARM ID",
      schema: CrossTenantVaultMapping,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-backup-cross-tenant-vault-mapping, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the cross-tenant vault mapping by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-backup-cross-tenant-vault-mapping is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List vault-backup-cross-tenant-vault-mapping resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "remove": {
      description:
        "Removes the cross-tenant vault mapping for cross-tenant restore operations.",
      arguments: z.object({
        "resourceGuardOperationRequests": z.array(z.string()).describe(
          "ResourceGuardOperationRequests on which LAC check will be performed.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["remove"], "remove", args, true),
    },
    "validate": {
      description:
        "Validates a backup operation for cross-tenant restore scenarios.",
      arguments: z.object({
        "id": z.string().describe("Recovery point ID.").nullish(),
        "propertiesArg": ValidateOperationRequestInput.describe(
          "ValidateOperationRequestResource properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
    "trigger": {
      description:
        "Triggers a validate operation for cross-tenant restore scenarios.",
      arguments: z.object({
        "id": z.string().describe("Recovery point ID.").nullish(),
        "propertiesArg": ValidateOperationRequestInput.describe(
          "ValidateOperationRequestResource properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["trigger"], "trigger", args, true),
    },
    "generate": {
      description:
        "Generates a vault credential certificate for cross-tenant restore scenarios.",
      arguments: z.object({
        "certificateName": z.string().describe(
          "Path parameter certificateName.",
        ),
        "certificateCreateOptions": VaultCredentialCertificateCreateOptionsInput
          .describe("Options for certificate generation.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["generate"], "generate", args, true),
    },
    "bulkRestoresFromCrossTenantVaultTrigger": {
      description:
        "Triggers a bulk restore from the source vault in a different tenant. This is an asynchronous operation.",
      arguments: z.object({
        "fabricName": z.string().describe("Path parameter fabricName."),
        "location": z.string().describe("Resource location.").nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "eTag": z.string().describe("Optional ETag.").nullish(),
        "propertiesArg": RestoreRequestInput.describe(
          "RestoreRequestResource properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["bulkRestoresFromCrossTenantVaultTrigger"],
          "bulkRestoresFromCrossTenantVaultTrigger",
          args,
          true,
        ),
    },
    "preCheck": {
      description:
        "Triggers a bulk restore pre-check from the source vault in a different tenant. This is an asynchronous operation.",
      arguments: z.object({
        "fabricName": z.string().describe("Path parameter fabricName."),
        "location": z.string().describe("Resource location.").nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "eTag": z.string().describe("Optional ETag.").nullish(),
        "propertiesArg": RestoreRequestInput2.describe(
          "RestoreRequestResource properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["preCheck"], "preCheck", args, true),
    },
    "recoveryPointsFromCrossTenantVaultList": {
      description:
        "Triggers recovery point discovery for bulk restore from the source vault in a different tenant. This is an asynchronous operation.",
      arguments: z.object({
        "fabricName": z.string().describe("Path parameter fabricName."),
        "protectedItemIds": z.array(z.string()).describe(
          "Protected item IDs for which recovery points should be fetched.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPointsFromCrossTenantVaultList"],
          "recoveryPointsFromCrossTenantVaultList",
          args,
          false,
        ),
    },
  },
};
