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

// Auto-generated extension model for @swamp/azure/azureresiliencemanagement/recovery-plan-recovery-config-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureResilienceManagement/recoveryPlans/recoveryConfigProfiles.
 *
 * A reusable, plan-scoped clean-room recovery configuration.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryConfigProfiles/{recoveryConfigProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryConfigProfiles/{recoveryConfigProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryConfigProfiles/{recoveryConfigProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryConfigProfiles/{recoveryConfigProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryConfigProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureResilienceManagement",
    "resourceType": "recoveryPlans/recoveryConfigProfiles",
    "instancePath":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryConfigProfiles/{recoveryConfigProfileName}",
    "pathParams": {
      "serviceGroupName": "serviceGroupName",
      "recoveryPlanName": "recoveryPlanName",
      "recoveryConfigProfileName": "name",
    },
    "knownApiVersions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const TargetScopeInput = z.object({
  "subscriptionId": z.string().describe(
    "The target Azure subscription identifier.",
  ),
  "location": z.string().describe("The target Azure location."),
});

const WorkloadConfigInput = z.looseObject({
  "workloadType": z.string().describe(
    "The workload type represented by this configuration. Known values: AzureVm, SqlDatabaseInAzureVm, SapHanaInAzureVm, SapAseInAzureVm, OracleInAzureVm, AzureFileShare.",
  ),
});

const RecoveryPointPolicyInput = z.object({
  "type": z.string().describe(
    "The recovery point selection policy type. Known values: Latest, Random.",
  ),
  "startTime": z.string().describe(
    "The inclusive lower time bound. Required with endTime for Random selection when lookbackDuration is omitted; optional for Latest selection. Mutually exclusive with lookbackDuration.",
  ).nullish(),
  "endTime": z.string().describe(
    "The inclusive upper time bound. Required with startTime for Random selection when lookbackDuration is omitted; optional for Latest selection. Mutually exclusive with lookbackDuration.",
  ).nullish(),
  "lookbackDuration": z.string().describe(
    "A positive, fixed ISO 8601 duration for relative Random selection, such as P10D or PT12H. Only days, hours, minutes, and seconds are supported; calendar-dependent months and years are not supported. Mutually exclusive with startTime and endTime. The service resolves the duration to absolute bounds at execution time without modifying the saved profile.",
  ).nullish(),
  "backupType": z.array(z.string()).describe(
    "The explicit, non-empty list of unique backup mechanisms to consider. Random selection cannot include a backup type that contains log backups, even when other mechanisms are also selected.",
  ),
  "recoveryPointHealthStatus": z.string().describe(
    "The health filter for discrete recovery points. Omission means All. Log and point-in-time recovery candidates are not health-filtered. Known values: HealthyOnly, HealthyAndUnknown, All.",
  ).nullish(),
});

const RecoveryConfigProfilePropertiesInput = z.object({
  "targetScope": TargetScopeInput.describe(
    "The subscription and location targeted by this profile.",
  ),
  "workloadConfig": WorkloadConfigInput.describe(
    "The workload-specific recovery configuration.",
  ),
  "recoveryPointPolicy": RecoveryPointPolicyInput.describe(
    "Default recovery point selection.",
  ).nullish(),
});

const TargetScopeCreate: z.ZodType = z.object({
  "subscriptionId": z.string().nullish(),
  "location": z.string().nullish(),
});

const TargetResourceSpecCreate: z.ZodType = z.object({
  "armResourceType": z.string().nullish(),
  "provisioningMode": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "dependsOn": z.array(z.string()).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const VmRecoveryConfigCreate: z.ZodType = z.object({
  "workloadType": z.literal("AzureVm"),
  "recoveryType": z.string().nullish(),
  "targetNamePrefix": z.string().nullish(),
  "resourceGroup": TargetResourceSpecCreate.nullish(),
  "virtualNetwork": TargetResourceSpecCreate.nullish(),
  "subnet": TargetResourceSpecCreate.nullish(),
  "storageAccount": TargetResourceSpecCreate.nullish(),
  "diskEncryptionSet": TargetResourceSpecCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const SqlDatabaseInAzureVmRecoveryConfigCreate: z.ZodType = z.object({
  "workloadType": z.literal("SqlDatabaseInAzureVm"),
  "recoveryType": z.string().nullish(),
  "targetNamePrefix": z.string().nullish(),
  "targetDirectoryForFileRestore": z.string().nullish(),
  "targetVirtualMachineId": z.string().nullish(),
  "targetVaultId": z.string().nullish(),
  "overwriteOption": z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.number().int(),
  ]).nullish(),
  "instanceName": z.string().nullish(),
  "isNonRecoverable": z.boolean().nullish(),
  "targetPhysicalPath": z.string().nullish(),
});

const SapHanaInAzureVmRecoveryConfigCreate: z.ZodType = z.object({
  "workloadType": z.literal("SapHanaInAzureVm"),
  "recoveryType": z.string().nullish(),
  "targetNamePrefix": z.string().nullish(),
  "targetDirectoryForFileRestore": z.string().nullish(),
  "targetVirtualMachineId": z.string().nullish(),
  "targetVaultId": z.string().nullish(),
  "overwriteOption": z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.number().int(),
  ]).nullish(),
  "instanceName": z.string().nullish(),
});

const SapAseInAzureVmRecoveryConfigCreate: z.ZodType = z.object({
  "workloadType": z.literal("SapAseInAzureVm"),
  "recoveryType": z.string().nullish(),
  "targetNamePrefix": z.string().nullish(),
  "targetDirectoryForFileRestore": z.string().nullish(),
  "targetVirtualMachineId": z.string().nullish(),
  "targetVaultId": z.string().nullish(),
  "overwriteOption": z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.number().int(),
  ]).nullish(),
  "instanceName": z.string().nullish(),
});

const OracleInAzureVmRecoveryConfigCreate: z.ZodType = z.object({
  "workloadType": z.literal("OracleInAzureVm"),
  "recoveryType": z.string().nullish(),
  "targetNamePrefix": z.string().nullish(),
  "targetDirectoryForFileRestore": z.string().nullish(),
  "targetVirtualMachineId": z.string().nullish(),
  "targetVaultId": z.string().nullish(),
  "overwriteOption": z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.number().int(),
  ]).nullish(),
  "instanceName": z.string().nullish(),
});

const FileShareRecoveryConfigCreate: z.ZodType = z.object({
  "workloadType": z.literal("AzureFileShare"),
  "targetNamePrefix": z.string().nullish(),
  "storageAccount": TargetResourceSpecCreate.nullish(),
  "targetFolderPath": z.string().nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "copyOptions": z.string().nullish(),
});

const WorkloadConfigCreate: z.ZodType = z.union([
  VmRecoveryConfigCreate,
  SqlDatabaseInAzureVmRecoveryConfigCreate,
  SapHanaInAzureVmRecoveryConfigCreate,
  SapAseInAzureVmRecoveryConfigCreate,
  OracleInAzureVmRecoveryConfigCreate,
  FileShareRecoveryConfigCreate,
  z.object({
    "workloadType": z.string().nullish(),
  }),
]);

const RecoveryPointPolicyCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "lookbackDuration": z.string().nullish(),
  "backupType": z.array(z.string()).nullish(),
  "recoveryPointHealthStatus": z.string().nullish(),
});

const RecoveryConfigProfilePropertiesCreate: z.ZodType = z.object({
  "targetScope": TargetScopeCreate.nullish(),
  "workloadConfig": WorkloadConfigCreate.nullish(),
  "recoveryPointPolicy": RecoveryPointPolicyCreate.nullish(),
});

const TargetScopeUpdate: z.ZodType = z.object({
  "subscriptionId": z.string().nullish(),
  "location": z.string().nullish(),
});

const TargetResourceSpecUpdate: z.ZodType = z.object({
  "armResourceType": z.string().nullish(),
  "provisioningMode": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "dependsOn": z.array(z.string()).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const VmRecoveryConfigUpdate: z.ZodType = z.object({
  "workloadType": z.literal("AzureVm"),
  "recoveryType": z.string().nullish(),
  "targetNamePrefix": z.string().nullish(),
  "resourceGroup": TargetResourceSpecUpdate.nullish(),
  "virtualNetwork": TargetResourceSpecUpdate.nullish(),
  "subnet": TargetResourceSpecUpdate.nullish(),
  "storageAccount": TargetResourceSpecUpdate.nullish(),
  "diskEncryptionSet": TargetResourceSpecUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const SqlDatabaseInAzureVmRecoveryConfigUpdate: z.ZodType = z.object({
  "workloadType": z.literal("SqlDatabaseInAzureVm"),
  "recoveryType": z.string().nullish(),
  "targetNamePrefix": z.string().nullish(),
  "targetDirectoryForFileRestore": z.string().nullish(),
  "targetVirtualMachineId": z.string().nullish(),
  "targetVaultId": z.string().nullish(),
  "overwriteOption": z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.number().int(),
  ]).nullish(),
  "instanceName": z.string().nullish(),
  "isNonRecoverable": z.boolean().nullish(),
  "targetPhysicalPath": z.string().nullish(),
});

const SapHanaInAzureVmRecoveryConfigUpdate: z.ZodType = z.object({
  "workloadType": z.literal("SapHanaInAzureVm"),
  "recoveryType": z.string().nullish(),
  "targetNamePrefix": z.string().nullish(),
  "targetDirectoryForFileRestore": z.string().nullish(),
  "targetVirtualMachineId": z.string().nullish(),
  "targetVaultId": z.string().nullish(),
  "overwriteOption": z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.number().int(),
  ]).nullish(),
  "instanceName": z.string().nullish(),
});

const SapAseInAzureVmRecoveryConfigUpdate: z.ZodType = z.object({
  "workloadType": z.literal("SapAseInAzureVm"),
  "recoveryType": z.string().nullish(),
  "targetNamePrefix": z.string().nullish(),
  "targetDirectoryForFileRestore": z.string().nullish(),
  "targetVirtualMachineId": z.string().nullish(),
  "targetVaultId": z.string().nullish(),
  "overwriteOption": z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.number().int(),
  ]).nullish(),
  "instanceName": z.string().nullish(),
});

const OracleInAzureVmRecoveryConfigUpdate: z.ZodType = z.object({
  "workloadType": z.literal("OracleInAzureVm"),
  "recoveryType": z.string().nullish(),
  "targetNamePrefix": z.string().nullish(),
  "targetDirectoryForFileRestore": z.string().nullish(),
  "targetVirtualMachineId": z.string().nullish(),
  "targetVaultId": z.string().nullish(),
  "overwriteOption": z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.number().int(),
  ]).nullish(),
  "instanceName": z.string().nullish(),
});

const FileShareRecoveryConfigUpdate: z.ZodType = z.object({
  "workloadType": z.literal("AzureFileShare"),
  "targetNamePrefix": z.string().nullish(),
  "storageAccount": TargetResourceSpecUpdate.nullish(),
  "targetFolderPath": z.string().nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "copyOptions": z.string().nullish(),
});

const WorkloadConfigUpdate: z.ZodType = z.union([
  VmRecoveryConfigUpdate,
  SqlDatabaseInAzureVmRecoveryConfigUpdate,
  SapHanaInAzureVmRecoveryConfigUpdate,
  SapAseInAzureVmRecoveryConfigUpdate,
  OracleInAzureVmRecoveryConfigUpdate,
  FileShareRecoveryConfigUpdate,
  z.object({
    "workloadType": z.string().nullish(),
  }),
]);

const RecoveryPointPolicyUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "startTime": z.string().nullish(),
  "endTime": z.string().nullish(),
  "lookbackDuration": z.string().nullish(),
  "backupType": z.array(z.string()).nullish(),
  "recoveryPointHealthStatus": z.string().nullish(),
});

const RecoveryConfigProfilePropertiesUpdate: z.ZodType = z.object({
  "targetScope": TargetScopeUpdate.nullish(),
  "workloadConfig": WorkloadConfigUpdate.nullish(),
  "recoveryPointPolicy": RecoveryPointPolicyUpdate.nullish(),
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

const TargetScope = z.looseObject({
  "subscriptionId": z.string().describe(
    "The target Azure subscription identifier.",
  ).nullish(),
  "location": z.string().describe("The target Azure location.").nullish(),
});

const WorkloadConfig = z.looseObject({
  "workloadType": z.string().describe(
    "The workload type represented by this configuration.",
  ).nullish(),
});

const RecoveryPointPolicy = z.looseObject({
  "type": z.string().describe("The recovery point selection policy type.")
    .nullish(),
  "startTime": z.string().describe(
    "The inclusive lower time bound. Required with endTime for Random selection when lookbackDuration is omitted; optional for Latest selection. Mutually exclusive with lookbackDuration.",
  ).nullish(),
  "endTime": z.string().describe(
    "The inclusive upper time bound. Required with startTime for Random selection when lookbackDuration is omitted; optional for Latest selection. Mutually exclusive with lookbackDuration.",
  ).nullish(),
  "lookbackDuration": z.string().describe(
    "A positive, fixed ISO 8601 duration for relative Random selection, such as P10D or PT12H. Only days, hours, minutes, and seconds are supported; calendar-dependent months and years are not supported. Mutually exclusive with startTime and endTime. The service resolves the duration to absolute bounds at execution time without modifying the saved profile.",
  ).nullish(),
  "backupType": z.array(z.string()).describe(
    "The explicit, non-empty list of unique backup mechanisms to consider. Random selection cannot include a backup type that contains log backups, even when other mechanisms are also selected.",
  ).nullish(),
  "recoveryPointHealthStatus": z.string().describe(
    "The health filter for discrete recovery points. Omission means All. Log and point-in-time recovery candidates are not health-filtered.",
  ).nullish(),
});

const EffectiveConfiguration = z.looseObject({
  "workloadConfig": WorkloadConfig.describe(
    "The effective workload configuration.",
  ).nullish(),
});

const RecoveryConfigProfileProperties = z.looseObject({
  "workloadType": z.string().describe(
    "The workload type configured by this profile. This response-only value is populated by the service from workloadConfig.workloadType.",
  ).nullish(),
  "targetScope": TargetScope.describe(
    "The subscription and location targeted by this profile.",
  ).nullish(),
  "workloadConfig": WorkloadConfig.describe(
    "The workload-specific recovery configuration.",
  ).nullish(),
  "recoveryPointPolicy": RecoveryPointPolicy.describe(
    "Default recovery point selection.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("NeedsAttention"),
  ]).describe("The provisioning state of the recovery configuration profile.")
    .nullish(),
  "needsAttention": z.boolean().describe(
    "Indicates whether the profile requires user attention.",
  ).nullish(),
  "attentionReasons": z.array(z.string()).describe(
    "Structured reasons that the profile requires attention.",
  ).nullish(),
  "effectiveConfiguration": EffectiveConfiguration.describe(
    "The effective profile configuration resolved at read time.",
  ).nullish(),
});

const RecoveryConfigProfile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the recovery configuration profile.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RecoveryConfigProfileProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RecoveryConfigProfilePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": RecoveryConfigProfilePropertiesUpdate.nullish(),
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
  "serviceGroupName": z.string().describe("Path parameter serviceGroupName.")
    .optional(),
  "recoveryPlanName": z.string().describe("Path parameter recoveryPlanName.")
    .optional(),
  "name": z.string().describe(
    "Name of the recovery-plan-recovery-config-profile (path parameter recoveryConfigProfileName).",
  ).optional(),
  "properties": RecoveryConfigProfilePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureResilienceManagement/recoveryPlans/recoveryConfigProfiles. Registered at `@swamp/azure/azureresiliencemanagement/recovery-plan-recovery-config-profile`. */
export const model = {
  type:
    "@swamp/azure/azureresiliencemanagement/recovery-plan-recovery-config-profile",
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
      description:
        "Microsoft.AzureResilienceManagement/recoveryPlans/recoveryConfigProfiles as last read from Azure",
      schema: RecoveryConfigProfile,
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
        "A recovery-plan-recovery-config-profile found by list, named from its ARM ID",
      schema: RecoveryConfigProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the recovery-plan-recovery-config-profile, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a recovery configuration profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the recovery-plan-recovery-config-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a recovery configuration profile. Omitted fields remain unchanged.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a recovery configuration profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List recovery-plan-recovery-config-profile resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
