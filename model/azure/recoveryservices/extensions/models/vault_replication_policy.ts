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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-replication-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/replicationPolicies.
 *
 * Protection profile details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationPolicies/{policyName}",
    "lro": true,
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
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationPolicies/{policyName}",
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
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationPolicies/{policyName}",
    "lro": true,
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
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationPolicies/{policyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationPolicies",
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
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "vaults/replicationPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationPolicies/{policyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "policyName": "name",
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
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const A2ACrossClusterMigrationPolicyCreationInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("A2ACrossClusterMigration"),
});

const A2APolicyCreationInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("A2A"),
  "recoveryPointHistory": z.number().int().nullish(),
  "crashConsistentFrequencyInMinutes": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
  "multiVmSyncStatus": z.string().nullish(),
});

const HyperVReplicaAzurePolicyInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("HyperVReplicaAzure"),
  "recoveryPointHistoryDuration": z.number().int().nullish(),
  "applicationConsistentSnapshotFrequencyInHours": z.number().int().nullish(),
  "replicationInterval": z.number().int().nullish(),
  "onlineReplicationStartTime": z.string().nullish(),
  "storageAccounts": z.array(z.string()).nullish(),
});

const HyperVReplicaBluePolicyInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("HyperVReplica2012R2"),
  "recoveryPoints": z.number().int().nullish(),
  "applicationConsistentSnapshotFrequencyInHours": z.number().int().nullish(),
  "compression": z.string().nullish(),
  "initialReplicationMethod": z.string().nullish(),
  "onlineReplicationStartTime": z.string().nullish(),
  "offlineReplicationImportPath": z.string().nullish(),
  "offlineReplicationExportPath": z.string().nullish(),
  "replicationPort": z.number().int().nullish(),
  "allowedAuthenticationType": z.number().int().nullish(),
  "replicaDeletion": z.string().nullish(),
  "replicationFrequencyInSeconds": z.number().int().nullish(),
});

const HyperVReplicaPolicyInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("HyperVReplica2012"),
  "recoveryPoints": z.number().int().nullish(),
  "applicationConsistentSnapshotFrequencyInHours": z.number().int().nullish(),
  "compression": z.string().nullish(),
  "initialReplicationMethod": z.string().nullish(),
  "onlineReplicationStartTime": z.string().nullish(),
  "offlineReplicationImportPath": z.string().nullish(),
  "offlineReplicationExportPath": z.string().nullish(),
  "replicationPort": z.number().int().nullish(),
  "allowedAuthenticationType": z.number().int().nullish(),
  "replicaDeletion": z.string().nullish(),
});

const InMageAzureV2PolicyInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("InMageAzureV2"),
  "recoveryPointThresholdInMinutes": z.number().int().nullish(),
  "recoveryPointHistory": z.number().int().nullish(),
  "crashConsistentFrequencyInMinutes": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
  "multiVmSyncStatus": z.string().nullish(),
});

const InMagePolicyInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("InMage"),
  "recoveryPointThresholdInMinutes": z.number().int().nullish(),
  "recoveryPointHistory": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
  "multiVmSyncStatus": z.string().nullish(),
});

const InMageRcmFailbackPolicyCreationInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("InMageRcmFailback"),
  "crashConsistentFrequencyInMinutes": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
});

const InMageRcmPolicyCreationInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("InMageRcm"),
  "recoveryPointHistoryInMinutes": z.number().int().nullish(),
  "crashConsistentFrequencyInMinutes": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
  "enableMultiVmSync": z.string().nullish(),
});

const VMwareCbtPolicyCreationInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("VMwareCbt"),
  "recoveryPointHistoryInMinutes": z.number().int().nullish(),
  "crashConsistentFrequencyInMinutes": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
});

const PolicyProviderSpecificInputCreate: z.ZodType = z.union([
  A2ACrossClusterMigrationPolicyCreationInputCreate,
  A2APolicyCreationInputCreate,
  HyperVReplicaAzurePolicyInputCreate,
  HyperVReplicaBluePolicyInputCreate,
  HyperVReplicaPolicyInputCreate,
  InMageAzureV2PolicyInputCreate,
  InMagePolicyInputCreate,
  InMageRcmFailbackPolicyCreationInputCreate,
  InMageRcmPolicyCreationInputCreate,
  VMwareCbtPolicyCreationInputCreate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const CreatePolicyInputPropertiesCreate: z.ZodType = z.object({
  "providerSpecificInput": PolicyProviderSpecificInputCreate.nullish(),
});

const A2ACrossClusterMigrationPolicyCreationInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("A2ACrossClusterMigration"),
});

const A2APolicyCreationInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("A2A"),
  "recoveryPointHistory": z.number().int().nullish(),
  "crashConsistentFrequencyInMinutes": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
  "multiVmSyncStatus": z.string().nullish(),
});

const HyperVReplicaAzurePolicyInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("HyperVReplicaAzure"),
  "recoveryPointHistoryDuration": z.number().int().nullish(),
  "applicationConsistentSnapshotFrequencyInHours": z.number().int().nullish(),
  "replicationInterval": z.number().int().nullish(),
  "onlineReplicationStartTime": z.string().nullish(),
  "storageAccounts": z.array(z.string()).nullish(),
});

const HyperVReplicaBluePolicyInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("HyperVReplica2012R2"),
  "recoveryPoints": z.number().int().nullish(),
  "applicationConsistentSnapshotFrequencyInHours": z.number().int().nullish(),
  "compression": z.string().nullish(),
  "initialReplicationMethod": z.string().nullish(),
  "onlineReplicationStartTime": z.string().nullish(),
  "offlineReplicationImportPath": z.string().nullish(),
  "offlineReplicationExportPath": z.string().nullish(),
  "replicationPort": z.number().int().nullish(),
  "allowedAuthenticationType": z.number().int().nullish(),
  "replicaDeletion": z.string().nullish(),
  "replicationFrequencyInSeconds": z.number().int().nullish(),
});

const HyperVReplicaPolicyInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("HyperVReplica2012"),
  "recoveryPoints": z.number().int().nullish(),
  "applicationConsistentSnapshotFrequencyInHours": z.number().int().nullish(),
  "compression": z.string().nullish(),
  "initialReplicationMethod": z.string().nullish(),
  "onlineReplicationStartTime": z.string().nullish(),
  "offlineReplicationImportPath": z.string().nullish(),
  "offlineReplicationExportPath": z.string().nullish(),
  "replicationPort": z.number().int().nullish(),
  "allowedAuthenticationType": z.number().int().nullish(),
  "replicaDeletion": z.string().nullish(),
});

const InMageAzureV2PolicyInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("InMageAzureV2"),
  "recoveryPointThresholdInMinutes": z.number().int().nullish(),
  "recoveryPointHistory": z.number().int().nullish(),
  "crashConsistentFrequencyInMinutes": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
  "multiVmSyncStatus": z.string().nullish(),
});

const InMagePolicyInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("InMage"),
  "recoveryPointThresholdInMinutes": z.number().int().nullish(),
  "recoveryPointHistory": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
  "multiVmSyncStatus": z.string().nullish(),
});

const InMageRcmFailbackPolicyCreationInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("InMageRcmFailback"),
  "crashConsistentFrequencyInMinutes": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
});

const InMageRcmPolicyCreationInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("InMageRcm"),
  "recoveryPointHistoryInMinutes": z.number().int().nullish(),
  "crashConsistentFrequencyInMinutes": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
  "enableMultiVmSync": z.string().nullish(),
});

const VMwareCbtPolicyCreationInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("VMwareCbt"),
  "recoveryPointHistoryInMinutes": z.number().int().nullish(),
  "crashConsistentFrequencyInMinutes": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
});

const PolicyProviderSpecificInputUpdate: z.ZodType = z.union([
  A2ACrossClusterMigrationPolicyCreationInputUpdate,
  A2APolicyCreationInputUpdate,
  HyperVReplicaAzurePolicyInputUpdate,
  HyperVReplicaBluePolicyInputUpdate,
  HyperVReplicaPolicyInputUpdate,
  InMageAzureV2PolicyInputUpdate,
  InMagePolicyInputUpdate,
  InMageRcmFailbackPolicyCreationInputUpdate,
  InMageRcmPolicyCreationInputUpdate,
  VMwareCbtPolicyCreationInputUpdate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const UpdatePolicyInputPropertiesUpdate: z.ZodType = z.object({
  "replicationProviderSettings": PolicyProviderSpecificInputUpdate.nullish(),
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

const PolicyProviderSpecificDetails = z.looseObject({
  "instanceType": z.string().describe(
    "Gets the class type. Overridden in derived classes.",
  ).nullish(),
});

const PolicyProperties = z.looseObject({
  "friendlyName": z.string().describe("The FriendlyName.").nullish(),
  "providerSpecificDetails": PolicyProviderSpecificDetails.describe(
    "The ReplicationChannelSetting.",
  ).nullish(),
});

const Policy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Replication policy name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PolicyProperties.describe("The custom data.").nullish(),
  "location": z.string().describe("Resource Location").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CreatePolicyInputPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": UpdatePolicyInputPropertiesUpdate.nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the vault-replication-policy (path parameter policyName).",
  ).optional(),
  "properties": z.object({
    "providerSpecificInput": z.looseObject({
      "instanceType": z.union([
        z.string(),
        z.literal("A2ACrossClusterMigration"),
        z.literal("A2A"),
        z.literal("HyperVReplicaAzure"),
        z.literal("HyperVReplica2012R2"),
        z.literal("HyperVReplica2012"),
        z.literal("InMageAzureV2"),
        z.literal("InMage"),
        z.literal("InMageRcmFailback"),
        z.literal("InMageRcm"),
        z.literal("VMwareCbt"),
      ]).describe("The class type.").nullish(),
      "recoveryPointHistory": z.number().int().describe(
        "The duration in minutes until which the recovery points need to be stored.",
      ).nullish(),
      "crashConsistentFrequencyInMinutes": z.number().int().describe(
        "The crash consistent snapshot frequency (in minutes).",
      ).nullish(),
      "appConsistentFrequencyInMinutes": z.number().int().describe(
        "The app consistent snapshot frequency (in minutes).",
      ).nullish(),
      "multiVmSyncStatus": z.string().describe(
        "A value indicating whether multi-VM sync has to be enabled. Value should be 'Enabled' or 'Disabled'. Known values: Enable, Disable.",
      ).nullish(),
      "recoveryPointHistoryDuration": z.number().int().describe(
        "The duration (in hours) to which point the recovery history needs to be maintained.",
      ).nullish(),
      "applicationConsistentSnapshotFrequencyInHours": z.number().int()
        .describe(
          "The interval (in hours) at which Hyper-V Replica should create an application consistent snapshot within the VM.",
        ).nullish(),
      "replicationInterval": z.number().int().describe(
        "The replication interval.",
      ).nullish(),
      "onlineReplicationStartTime": z.string().describe(
        "The scheduled start time for the initial replication. If this parameter is Null, the initial replication starts immediately.",
      ).nullish(),
      "storageAccounts": z.array(z.string()).describe(
        "The list of storage accounts to which the VMs in the primary cloud can replicate to.",
      ).nullish(),
      "recoveryPoints": z.number().int().describe(
        "A value indicating the number of recovery points.",
      ).nullish(),
      "compression": z.string().describe(
        "A value indicating whether compression has to be enabled.",
      ).nullish(),
      "initialReplicationMethod": z.string().describe(
        "A value indicating whether IR is online.",
      ).nullish(),
      "offlineReplicationImportPath": z.string().describe(
        "A value indicating the offline IR import path.",
      ).nullish(),
      "offlineReplicationExportPath": z.string().describe(
        "A value indicating the offline IR export path.",
      ).nullish(),
      "replicationPort": z.number().int().describe(
        "A value indicating the recovery HTTPS port.",
      ).nullish(),
      "allowedAuthenticationType": z.number().int().describe(
        "A value indicating the authentication type.",
      ).nullish(),
      "replicaDeletion": z.string().describe(
        "A value indicating whether the VM has to be auto deleted.",
      ).nullish(),
      "replicationFrequencyInSeconds": z.number().int().describe(
        "A value indicating the replication interval.",
      ).nullish(),
      "recoveryPointThresholdInMinutes": z.number().int().describe(
        "The recovery point threshold in minutes.",
      ).nullish(),
      "recoveryPointHistoryInMinutes": z.number().int().describe(
        "The duration in minutes until which the recovery points need to be stored.",
      ).nullish(),
      "enableMultiVmSync": z.string().describe(
        "A value indicating whether multi-VM sync has to be enabled.",
      ).nullish(),
    }).describe("The ReplicationProviderSettings.").nullish(),
    "replicationProviderSettings": z.looseObject({
      "instanceType": z.union([
        z.string(),
        z.literal("A2ACrossClusterMigration"),
        z.literal("A2A"),
        z.literal("HyperVReplicaAzure"),
        z.literal("HyperVReplica2012R2"),
        z.literal("HyperVReplica2012"),
        z.literal("InMageAzureV2"),
        z.literal("InMage"),
        z.literal("InMageRcmFailback"),
        z.literal("InMageRcm"),
        z.literal("VMwareCbt"),
      ]).describe("The class type.").nullish(),
      "recoveryPointHistory": z.number().int().describe(
        "The duration in minutes until which the recovery points need to be stored.",
      ).nullish(),
      "crashConsistentFrequencyInMinutes": z.number().int().describe(
        "The crash consistent snapshot frequency (in minutes).",
      ).nullish(),
      "appConsistentFrequencyInMinutes": z.number().int().describe(
        "The app consistent snapshot frequency (in minutes).",
      ).nullish(),
      "multiVmSyncStatus": z.string().describe(
        "A value indicating whether multi-VM sync has to be enabled. Value should be 'Enabled' or 'Disabled'. Known values: Enable, Disable.",
      ).nullish(),
      "recoveryPointHistoryDuration": z.number().int().describe(
        "The duration (in hours) to which point the recovery history needs to be maintained.",
      ).nullish(),
      "applicationConsistentSnapshotFrequencyInHours": z.number().int()
        .describe(
          "The interval (in hours) at which Hyper-V Replica should create an application consistent snapshot within the VM.",
        ).nullish(),
      "replicationInterval": z.number().int().describe(
        "The replication interval.",
      ).nullish(),
      "onlineReplicationStartTime": z.string().describe(
        "The scheduled start time for the initial replication. If this parameter is Null, the initial replication starts immediately.",
      ).nullish(),
      "storageAccounts": z.array(z.string()).describe(
        "The list of storage accounts to which the VMs in the primary cloud can replicate to.",
      ).nullish(),
      "recoveryPoints": z.number().int().describe(
        "A value indicating the number of recovery points.",
      ).nullish(),
      "compression": z.string().describe(
        "A value indicating whether compression has to be enabled.",
      ).nullish(),
      "initialReplicationMethod": z.string().describe(
        "A value indicating whether IR is online.",
      ).nullish(),
      "offlineReplicationImportPath": z.string().describe(
        "A value indicating the offline IR import path.",
      ).nullish(),
      "offlineReplicationExportPath": z.string().describe(
        "A value indicating the offline IR export path.",
      ).nullish(),
      "replicationPort": z.number().int().describe(
        "A value indicating the recovery HTTPS port.",
      ).nullish(),
      "allowedAuthenticationType": z.number().int().describe(
        "A value indicating the authentication type.",
      ).nullish(),
      "replicaDeletion": z.string().describe(
        "A value indicating whether the VM has to be auto deleted.",
      ).nullish(),
      "replicationFrequencyInSeconds": z.number().int().describe(
        "A value indicating the replication interval.",
      ).nullish(),
      "recoveryPointThresholdInMinutes": z.number().int().describe(
        "The recovery point threshold in minutes.",
      ).nullish(),
      "recoveryPointHistoryInMinutes": z.number().int().describe(
        "The duration in minutes until which the recovery points need to be stored.",
      ).nullish(),
      "enableMultiVmSync": z.string().describe(
        "A value indicating whether multi-VM sync has to be enabled.",
      ).nullish(),
    }).describe("The ReplicationProviderSettings.").nullish(),
  }).describe("Policy creation properties.").nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/replicationPolicies. Registered at `@swamp/azure/recoveryservices/vault-replication-policy`. */
export const model = {
  type: "@swamp/azure/recoveryservices/vault-replication-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, resourceName, name, properties",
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
        "Microsoft.RecoveryServices/vaults/replicationPolicies as last read from Azure",
      schema: Policy,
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
        "A vault-replication-policy found by list, named from its ARM ID",
      schema: Policy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-replication-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of a replication policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-replication-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a replication policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a replication policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vault-replication-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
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
