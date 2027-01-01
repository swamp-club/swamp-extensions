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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-replication-fabric-replication-protection-container-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectionClusters.
 *
 * Replication protection Cluster.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}",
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
    ],
  },
  "list:listByReplicationProtectionContainers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters",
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
    ],
  },
  "applyRecoveryPoint": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}/applyRecoveryPoint",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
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
    ],
  },
  "failoverCommit": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}/failoverCommit",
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
    ],
  },
  "repairReplication": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}/repairReplication",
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
    ],
  },
  "testFailover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}/testFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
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
    ],
  },
  "testFailoverCleanup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}/testFailoverCleanup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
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
    ],
  },
  "unplannedFailover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}/unplannedFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType":
      "vaults/replicationFabrics/replicationProtectionContainers/replicationProtectionClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "fabricName": "fabricName",
      "protectionContainerName": "protectionContainerName",
      "replicationProtectionClusterName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const InnerHealthErrorInput = z.object({
  "errorSource": z.string().describe("Source of error.").nullish(),
  "errorType": z.string().describe("Type of error.").nullish(),
  "errorLevel": z.string().describe("Level of error.").nullish(),
  "errorCategory": z.string().describe("Category of error.").nullish(),
  "errorCode": z.string().describe("Error code.").nullish(),
  "summaryMessage": z.string().describe("Summary message of the entity.")
    .nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "possibleCauses": z.string().describe("Possible causes of error.").nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action to resolve error.",
  ).nullish(),
  "creationTimeUtc": z.string().describe("Error creation time (UTC).")
    .nullish(),
  "recoveryProviderErrorMessage": z.string().describe("DRA error message.")
    .nullish(),
  "entityId": z.string().describe("ID of the entity.").nullish(),
  "errorId": z.string().describe("The health error unique id.").nullish(),
  "customerResolvability": z.string().describe(
    "Value indicating whether the health error is customer resolvable. Known values: Allowed, NotAllowed.",
  ).nullish(),
});

const HealthErrorInput = z.object({
  "innerHealthErrors": z.array(InnerHealthErrorInput).describe(
    "The inner health errors. HealthError having a list of HealthError as child errors is problematic. InnerHealthError is used because this will prevent an infinite loop of structures when Hydra tries to auto-generate the contract. We are exposing the related health errors as inner health errors and all API consumers can utilize this in the same fashion as Exception -&gt; InnerException.",
  ).nullish(),
  "errorSource": z.string().describe("Source of error.").nullish(),
  "errorType": z.string().describe("Type of error.").nullish(),
  "errorLevel": z.string().describe("Level of error.").nullish(),
  "errorCategory": z.string().describe("Category of error.").nullish(),
  "errorCode": z.string().describe("Error code.").nullish(),
  "summaryMessage": z.string().describe("Summary message of the entity.")
    .nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "possibleCauses": z.string().describe("Possible causes of error.").nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action to resolve error.",
  ).nullish(),
  "creationTimeUtc": z.string().describe("Error creation time (UTC).")
    .nullish(),
  "recoveryProviderErrorMessage": z.string().describe("DRA error message.")
    .nullish(),
  "entityId": z.string().describe("ID of the entity.").nullish(),
  "errorId": z.string().describe("The health error unique id.").nullish(),
  "customerResolvability": z.string().describe(
    "Value indicating whether the health error is customer resolvable. Known values: Allowed, NotAllowed.",
  ).nullish(),
});

const CurrentScenarioDetailsInput = z.object({
  "scenarioName": z.string().describe("Scenario name.").nullish(),
  "jobId": z.string().describe("ARM Id of the job being executed.").nullish(),
  "startTime": z.string().describe("Start time of the workflow.").nullish(),
});

const RegisteredClusterNodesInput = z.object({
  "clusterNodeFqdn": z.string().describe("The cluster node name.").nullish(),
  "machineId": z.string().describe("The machine ID.").nullish(),
  "biosId": z.string().describe("The BIOS ID.").nullish(),
  "isSharedDiskVirtualNode": z.boolean().describe(
    "A value indicating whether this represents virtual entity hosting all the shared disks.",
  ).nullish(),
});

const ReplicationClusterProviderSpecificSettingsInput = z.looseObject({
  "instanceType": z.string().describe("Gets the Instance type."),
});

const SharedDiskReplicationProviderSpecificSettingsInput = z.looseObject({
  "instanceType": z.string().describe("Gets the Instance type."),
});

const SharedDiskReplicationItemPropertiesInput = z.object({
  "protectionState": z.string().describe("The protection state of shared disk.")
    .nullish(),
  "testFailoverState": z.string().describe("The tfo state of shared disk.")
    .nullish(),
  "activeLocation": z.string().describe(
    "The Current active location of the PE.",
  ).nullish(),
  "allowedOperations": z.array(z.string()).describe(
    "The allowed operations on the Replication protected item.",
  ).nullish(),
  "replicationHealth": z.string().describe(
    "The consolidated protection health for the VM taking any issues with SRS as well as all the replication units associated with the VM's replication group into account. This is a string representation of the ProtectionHealth enumeration.",
  ).nullish(),
  "healthErrors": z.array(HealthErrorInput).describe("List of health errors.")
    .nullish(),
  "currentScenario": CurrentScenarioDetailsInput.describe(
    "The current scenario.",
  ).nullish(),
  "sharedDiskProviderSpecificDetails":
    SharedDiskReplicationProviderSpecificSettingsInput.describe(
      "The Replication provider custom settings.",
    ).nullish(),
});

const ReplicationProtectionClusterPropertiesInput = z.object({
  "protectionClusterType": z.string().describe(
    "The type of protection cluster type.",
  ).nullish(),
  "primaryFabricFriendlyName": z.string().describe(
    "The friendly name of the primary fabric.",
  ).nullish(),
  "primaryFabricProvider": z.string().describe(
    "The fabric provider of the primary fabric.",
  ).nullish(),
  "recoveryFabricFriendlyName": z.string().describe(
    "The friendly name of recovery fabric.",
  ).nullish(),
  "recoveryFabricId": z.string().describe("The Arm Id of recovery fabric.")
    .nullish(),
  "primaryProtectionContainerFriendlyName": z.string().describe(
    "The name of primary protection container friendly name.",
  ).nullish(),
  "recoveryProtectionContainerFriendlyName": z.string().describe(
    "The name of recovery container friendly name.",
  ).nullish(),
  "protectionState": z.string().describe("The protection status.").nullish(),
  "protectionStateDescription": z.string().describe(
    "The protection state description.",
  ).nullish(),
  "activeLocation": z.string().describe(
    "The Current active location of the Protection cluster.",
  ).nullish(),
  "testFailoverState": z.string().describe("The Test failover state.")
    .nullish(),
  "testFailoverStateDescription": z.string().describe(
    "The Test failover state description.",
  ).nullish(),
  "allowedOperations": z.array(z.string()).describe(
    "The allowed operations on the Replication protection cluster.",
  ).nullish(),
  "replicationHealth": z.string().describe(
    "The consolidated protection health for the VM taking any issues with SRS as well as all the replication units associated with the VM's replication group into account. This is a string representation of the ProtectionHealth enumeration.",
  ).nullish(),
  "healthErrors": z.array(HealthErrorInput).describe("List of health errors.")
    .nullish(),
  "lastSuccessfulFailoverTime": z.string().describe(
    "The last successful failover time.",
  ).nullish(),
  "lastSuccessfulTestFailoverTime": z.string().describe(
    "The last successful test failover time.",
  ).nullish(),
  "policyFriendlyName": z.string().describe(
    "The name of Policy governing this PE.",
  ).nullish(),
  "currentScenario": CurrentScenarioDetailsInput.describe(
    "The current scenario.",
  ).nullish(),
  "recoveryContainerId": z.string().describe("The recovery container Id.")
    .nullish(),
  "agentClusterId": z.string().describe("The Agent cluster Id.").nullish(),
  "clusterFqdn": z.string().describe("The cluster FQDN.").nullish(),
  "clusterNodeFqdns": z.array(z.string()).describe(
    "The List of cluster Node FQDNs.",
  ).nullish(),
  "clusterProtectedItemIds": z.array(z.string()).describe(
    "The List of Protected Item Id's.",
  ).nullish(),
  "areAllClusterNodesRegistered": z.boolean().describe(
    "A value indicating whether all nodes of the cluster are registered or not.",
  ).nullish(),
  "clusterRegisteredNodes": z.array(RegisteredClusterNodesInput).describe(
    "The registered node details.",
  ).nullish(),
  "providerSpecificDetails": ReplicationClusterProviderSpecificSettingsInput
    .describe("The Replication cluster provider custom settings.").nullish(),
  "sharedDiskProperties": SharedDiskReplicationItemPropertiesInput.describe(
    "The shared disk properties.",
  ).nullish(),
  "policyId": z.string().describe("The Policy Id.").nullish(),
});

const InnerHealthErrorCreate: z.ZodType = z.object({
  "errorSource": z.string().nullish(),
  "errorType": z.string().nullish(),
  "errorLevel": z.string().nullish(),
  "errorCategory": z.string().nullish(),
  "errorCode": z.string().nullish(),
  "summaryMessage": z.string().nullish(),
  "errorMessage": z.string().nullish(),
  "possibleCauses": z.string().nullish(),
  "recommendedAction": z.string().nullish(),
  "creationTimeUtc": z.string().nullish(),
  "recoveryProviderErrorMessage": z.string().nullish(),
  "entityId": z.string().nullish(),
  "errorId": z.string().nullish(),
  "customerResolvability": z.string().nullish(),
});

const HealthErrorCreate: z.ZodType = z.object({
  "innerHealthErrors": z.array(InnerHealthErrorCreate).nullish(),
  "errorSource": z.string().nullish(),
  "errorType": z.string().nullish(),
  "errorLevel": z.string().nullish(),
  "errorCategory": z.string().nullish(),
  "errorCode": z.string().nullish(),
  "summaryMessage": z.string().nullish(),
  "errorMessage": z.string().nullish(),
  "possibleCauses": z.string().nullish(),
  "recommendedAction": z.string().nullish(),
  "creationTimeUtc": z.string().nullish(),
  "recoveryProviderErrorMessage": z.string().nullish(),
  "entityId": z.string().nullish(),
  "errorId": z.string().nullish(),
  "customerResolvability": z.string().nullish(),
});

const CurrentScenarioDetailsCreate: z.ZodType = z.object({
  "scenarioName": z.string().nullish(),
  "jobId": z.string().nullish(),
  "startTime": z.string().nullish(),
});

const RegisteredClusterNodesCreate: z.ZodType = z.object({
  "clusterNodeFqdn": z.string().nullish(),
  "machineId": z.string().nullish(),
  "biosId": z.string().nullish(),
  "isSharedDiskVirtualNode": z.boolean().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const A2AReplicationProtectionClusterDetailsCreate: z.ZodType = z.object({
  "instanceType": z.literal("A2A"),
  "multiVmGroupId": z.string().nullish(),
  "multiVmGroupName": z.string().nullish(),
  "multiVmGroupCreateOption": z.string().nullish(),
  "primaryFabricLocation": z.string().nullish(),
  "recoveryFabricLocation": z.string().nullish(),
  "failoverRecoveryPointId": z.string().nullish(),
  "clusterManagementId": z.string().nullish(),
  "rpoInSeconds": z.number().int().nullish(),
  "lastRpoCalculatedTime": z.string().nullish(),
  "initialPrimaryZone": z.string().nullish(),
  "initialPrimaryFabricLocation": z.string().nullish(),
  "initialRecoveryZone": z.string().nullish(),
  "initialRecoveryFabricLocation": z.string().nullish(),
  "initialPrimaryExtendedLocation": ExtendedLocationCreate.nullish(),
  "initialRecoveryExtendedLocation": ExtendedLocationCreate.nullish(),
  "primaryAvailabilityZone": z.string().nullish(),
  "recoveryAvailabilityZone": z.string().nullish(),
  "primaryExtendedLocation": ExtendedLocationCreate.nullish(),
  "recoveryExtendedLocation": ExtendedLocationCreate.nullish(),
  "lifecycleId": z.string().nullish(),
});

const ReplicationClusterProviderSpecificSettingsCreate: z.ZodType = z.union([
  A2AReplicationProtectionClusterDetailsCreate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const A2AUnprotectedDiskDetailsCreate: z.ZodType = z.object({
  "diskLunId": z.number().int().nullish(),
  "diskAutoProtectionStatus": z.string().nullish(),
});

const A2AProtectedManagedDiskDetailsCreate: z.ZodType = z.object({
  "diskId": z.string().nullish(),
  "recoveryResourceGroupId": z.string().nullish(),
  "recoveryTargetDiskId": z.string().nullish(),
  "recoveryReplicaDiskId": z.string().nullish(),
  "recoveryOrignalTargetDiskId": z.string().nullish(),
  "recoveryReplicaDiskAccountType": z.string().nullish(),
  "recoveryTargetDiskAccountType": z.string().nullish(),
  "recoveryDiskEncryptionSetId": z.string().nullish(),
  "primaryDiskEncryptionSetId": z.string().nullish(),
  "diskName": z.string().nullish(),
  "diskCapacityInBytes": z.number().int().nullish(),
  "primaryStagingAzureStorageAccountId": z.string().nullish(),
  "diskType": z.string().nullish(),
  "resyncRequired": z.boolean().nullish(),
  "monitoringPercentageCompletion": z.number().int().nullish(),
  "monitoringJobType": z.string().nullish(),
  "dataPendingInStagingStorageAccountInMB": z.number().nullish(),
  "dataPendingAtSourceAgentInMB": z.number().nullish(),
  "diskState": z.string().nullish(),
  "allowedDiskLevelOperation": z.array(z.string()).nullish(),
  "isDiskEncrypted": z.boolean().nullish(),
  "secretIdentifier": z.string().nullish(),
  "dekKeyVaultArmId": z.string().nullish(),
  "isDiskKeyEncrypted": z.boolean().nullish(),
  "keyIdentifier": z.string().nullish(),
  "kekKeyVaultArmId": z.string().nullish(),
  "failoverDiskName": z.string().nullish(),
  "tfoDiskName": z.string().nullish(),
  "recoveryNetworkAccessPolicy": z.string().nullish(),
  "recoveryDiskAccessId": z.string().nullish(),
  "recoveryPublicNetworkAccess": z.string().nullish(),
});

const A2ASharedDiskIRErrorDetailsCreate: z.ZodType = z.object({});

const A2ASharedDiskReplicationDetailsCreate: z.ZodType = z.object({
  "instanceType": z.literal("A2A"),
  "managementId": z.string().nullish(),
  "unprotectedDisks": z.array(A2AUnprotectedDiskDetailsCreate).nullish(),
  "protectedManagedDisks": z.array(A2AProtectedManagedDiskDetailsCreate)
    .nullish(),
  "primaryFabricLocation": z.string().nullish(),
  "recoveryFabricLocation": z.string().nullish(),
  "failoverRecoveryPointId": z.string().nullish(),
  "monitoringPercentageCompletion": z.number().int().nullish(),
  "monitoringJobType": z.string().nullish(),
  "rpoInSeconds": z.number().int().nullish(),
  "lastRpoCalculatedTime": z.string().nullish(),
  "sharedDiskIRErrors": z.array(A2ASharedDiskIRErrorDetailsCreate).nullish(),
});

const SharedDiskReplicationProviderSpecificSettingsCreate: z.ZodType = z.union([
  A2ASharedDiskReplicationDetailsCreate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const SharedDiskReplicationItemPropertiesCreate: z.ZodType = z.object({
  "protectionState": z.string().nullish(),
  "testFailoverState": z.string().nullish(),
  "activeLocation": z.string().nullish(),
  "allowedOperations": z.array(z.string()).nullish(),
  "replicationHealth": z.string().nullish(),
  "healthErrors": z.array(HealthErrorCreate).nullish(),
  "currentScenario": CurrentScenarioDetailsCreate.nullish(),
  "sharedDiskProviderSpecificDetails":
    SharedDiskReplicationProviderSpecificSettingsCreate.nullish(),
});

const ReplicationProtectionClusterPropertiesCreate: z.ZodType = z.object({
  "protectionClusterType": z.string().nullish(),
  "primaryFabricFriendlyName": z.string().nullish(),
  "primaryFabricProvider": z.string().nullish(),
  "recoveryFabricFriendlyName": z.string().nullish(),
  "recoveryFabricId": z.string().nullish(),
  "primaryProtectionContainerFriendlyName": z.string().nullish(),
  "recoveryProtectionContainerFriendlyName": z.string().nullish(),
  "protectionState": z.string().nullish(),
  "protectionStateDescription": z.string().nullish(),
  "activeLocation": z.string().nullish(),
  "testFailoverState": z.string().nullish(),
  "testFailoverStateDescription": z.string().nullish(),
  "allowedOperations": z.array(z.string()).nullish(),
  "replicationHealth": z.string().nullish(),
  "healthErrors": z.array(HealthErrorCreate).nullish(),
  "lastSuccessfulFailoverTime": z.string().nullish(),
  "lastSuccessfulTestFailoverTime": z.string().nullish(),
  "policyFriendlyName": z.string().nullish(),
  "currentScenario": CurrentScenarioDetailsCreate.nullish(),
  "recoveryContainerId": z.string().nullish(),
  "agentClusterId": z.string().nullish(),
  "clusterFqdn": z.string().nullish(),
  "clusterNodeFqdns": z.array(z.string()).nullish(),
  "clusterProtectedItemIds": z.array(z.string()).nullish(),
  "areAllClusterNodesRegistered": z.boolean().nullish(),
  "clusterRegisteredNodes": z.array(RegisteredClusterNodesCreate).nullish(),
  "providerSpecificDetails": ReplicationClusterProviderSpecificSettingsCreate
    .nullish(),
  "sharedDiskProperties": SharedDiskReplicationItemPropertiesCreate.nullish(),
  "policyId": z.string().nullish(),
});

const ApplyClusterRecoveryPointProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const ApplyClusterRecoveryPointInputPropertiesInput = z.object({
  "clusterRecoveryPointId": z.string().describe(
    "The cluster recovery point id to be passed to failover to a particular recovery point.",
  ).nullish(),
  "individualNodeRecoveryPoints": z.array(z.string()).describe(
    "The list of individual node recovery points.",
  ).nullish(),
  "providerSpecificDetails": ApplyClusterRecoveryPointProviderSpecificInputInput
    .describe(
      "The provider specific input for applying cluster recovery point.",
    ),
});

const ClusterTestFailoverProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const ClusterTestFailoverInputPropertiesInput = z.object({
  "failoverDirection": z.string().describe(
    "Failover direction. Known values: PrimaryToRecovery, RecoveryToPrimary.",
  ).nullish(),
  "networkType": z.string().describe(
    "Network type to be used for test failover.",
  ).nullish(),
  "networkId": z.string().describe(
    "The id of the network to be used for test failover.",
  ).nullish(),
  "providerSpecificDetails": ClusterTestFailoverProviderSpecificInputInput
    .describe("Provider specific settings.").nullish(),
});

const ClusterTestFailoverCleanupInputPropertiesInput = z.object({
  "comments": z.string().describe("Test failover cleanup comments.").nullish(),
});

const ClusterUnplannedFailoverProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const ClusterUnplannedFailoverInputPropertiesInput = z.object({
  "failoverDirection": z.string().describe("Failover direction.").nullish(),
  "sourceSiteOperations": z.string().describe("Source site operations status.")
    .nullish(),
  "providerSpecificDetails": ClusterUnplannedFailoverProviderSpecificInputInput
    .describe("Provider specific settings.").nullish(),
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

const InnerHealthError = z.looseObject({
  "errorSource": z.string().describe("Source of error.").nullish(),
  "errorType": z.string().describe("Type of error.").nullish(),
  "errorLevel": z.string().describe("Level of error.").nullish(),
  "errorCategory": z.string().describe("Category of error.").nullish(),
  "errorCode": z.string().describe("Error code.").nullish(),
  "summaryMessage": z.string().describe("Summary message of the entity.")
    .nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "possibleCauses": z.string().describe("Possible causes of error.").nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action to resolve error.",
  ).nullish(),
  "creationTimeUtc": z.string().describe("Error creation time (UTC).")
    .nullish(),
  "recoveryProviderErrorMessage": z.string().describe("DRA error message.")
    .nullish(),
  "entityId": z.string().describe("ID of the entity.").nullish(),
  "errorId": z.string().describe("The health error unique id.").nullish(),
  "customerResolvability": z.string().describe(
    "Value indicating whether the health error is customer resolvable.",
  ).nullish(),
});

const HealthError = z.looseObject({
  "innerHealthErrors": z.array(InnerHealthError).describe(
    "The inner health errors. HealthError having a list of HealthError as child errors is problematic. InnerHealthError is used because this will prevent an infinite loop of structures when Hydra tries to auto-generate the contract. We are exposing the related health errors as inner health errors and all API consumers can utilize this in the same fashion as Exception -&gt; InnerException.",
  ).nullish(),
  "errorSource": z.string().describe("Source of error.").nullish(),
  "errorType": z.string().describe("Type of error.").nullish(),
  "errorLevel": z.string().describe("Level of error.").nullish(),
  "errorCategory": z.string().describe("Category of error.").nullish(),
  "errorCode": z.string().describe("Error code.").nullish(),
  "summaryMessage": z.string().describe("Summary message of the entity.")
    .nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "possibleCauses": z.string().describe("Possible causes of error.").nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action to resolve error.",
  ).nullish(),
  "creationTimeUtc": z.string().describe("Error creation time (UTC).")
    .nullish(),
  "recoveryProviderErrorMessage": z.string().describe("DRA error message.")
    .nullish(),
  "entityId": z.string().describe("ID of the entity.").nullish(),
  "errorId": z.string().describe("The health error unique id.").nullish(),
  "customerResolvability": z.string().describe(
    "Value indicating whether the health error is customer resolvable.",
  ).nullish(),
});

const CurrentScenarioDetails = z.looseObject({
  "scenarioName": z.string().describe("Scenario name.").nullish(),
  "jobId": z.string().describe("ARM Id of the job being executed.").nullish(),
  "startTime": z.string().describe("Start time of the workflow.").nullish(),
});

const RegisteredClusterNodes = z.looseObject({
  "clusterNodeFqdn": z.string().describe("The cluster node name.").nullish(),
  "machineId": z.string().describe("The machine ID.").nullish(),
  "biosId": z.string().describe("The BIOS ID.").nullish(),
  "isSharedDiskVirtualNode": z.boolean().describe(
    "A value indicating whether this represents virtual entity hosting all the shared disks.",
  ).nullish(),
});

const ReplicationClusterProviderSpecificSettings = z.looseObject({
  "instanceType": z.string().describe("Gets the Instance type.").nullish(),
});

const SharedDiskReplicationProviderSpecificSettings = z.looseObject({
  "instanceType": z.string().describe("Gets the Instance type.").nullish(),
});

const SharedDiskReplicationItemProperties = z.looseObject({
  "protectionState": z.string().describe("The protection state of shared disk.")
    .nullish(),
  "testFailoverState": z.string().describe("The tfo state of shared disk.")
    .nullish(),
  "activeLocation": z.string().describe(
    "The Current active location of the PE.",
  ).nullish(),
  "allowedOperations": z.array(z.string()).describe(
    "The allowed operations on the Replication protected item.",
  ).nullish(),
  "replicationHealth": z.string().describe(
    "The consolidated protection health for the VM taking any issues with SRS as well as all the replication units associated with the VM's replication group into account. This is a string representation of the ProtectionHealth enumeration.",
  ).nullish(),
  "healthErrors": z.array(HealthError).describe("List of health errors.")
    .nullish(),
  "currentScenario": CurrentScenarioDetails.describe("The current scenario.")
    .nullish(),
  "sharedDiskProviderSpecificDetails":
    SharedDiskReplicationProviderSpecificSettings.describe(
      "The Replication provider custom settings.",
    ).nullish(),
});

const ReplicationProtectionClusterProperties = z.looseObject({
  "protectionClusterType": z.string().describe(
    "The type of protection cluster type.",
  ).nullish(),
  "primaryFabricFriendlyName": z.string().describe(
    "The friendly name of the primary fabric.",
  ).nullish(),
  "primaryFabricProvider": z.string().describe(
    "The fabric provider of the primary fabric.",
  ).nullish(),
  "recoveryFabricFriendlyName": z.string().describe(
    "The friendly name of recovery fabric.",
  ).nullish(),
  "recoveryFabricId": z.string().describe("The Arm Id of recovery fabric.")
    .nullish(),
  "primaryProtectionContainerFriendlyName": z.string().describe(
    "The name of primary protection container friendly name.",
  ).nullish(),
  "recoveryProtectionContainerFriendlyName": z.string().describe(
    "The name of recovery container friendly name.",
  ).nullish(),
  "protectionState": z.string().describe("The protection status.").nullish(),
  "protectionStateDescription": z.string().describe(
    "The protection state description.",
  ).nullish(),
  "activeLocation": z.string().describe(
    "The Current active location of the Protection cluster.",
  ).nullish(),
  "testFailoverState": z.string().describe("The Test failover state.")
    .nullish(),
  "testFailoverStateDescription": z.string().describe(
    "The Test failover state description.",
  ).nullish(),
  "allowedOperations": z.array(z.string()).describe(
    "The allowed operations on the Replication protection cluster.",
  ).nullish(),
  "replicationHealth": z.string().describe(
    "The consolidated protection health for the VM taking any issues with SRS as well as all the replication units associated with the VM's replication group into account. This is a string representation of the ProtectionHealth enumeration.",
  ).nullish(),
  "healthErrors": z.array(HealthError).describe("List of health errors.")
    .nullish(),
  "lastSuccessfulFailoverTime": z.string().describe(
    "The last successful failover time.",
  ).nullish(),
  "lastSuccessfulTestFailoverTime": z.string().describe(
    "The last successful test failover time.",
  ).nullish(),
  "policyFriendlyName": z.string().describe(
    "The name of Policy governing this PE.",
  ).nullish(),
  "currentScenario": CurrentScenarioDetails.describe("The current scenario.")
    .nullish(),
  "recoveryContainerId": z.string().describe("The recovery container Id.")
    .nullish(),
  "agentClusterId": z.string().describe("The Agent cluster Id.").nullish(),
  "clusterFqdn": z.string().describe("The cluster FQDN.").nullish(),
  "clusterNodeFqdns": z.array(z.string()).describe(
    "The List of cluster Node FQDNs.",
  ).nullish(),
  "clusterProtectedItemIds": z.array(z.string()).describe(
    "The List of Protected Item Id's.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the cluster.",
  ).nullish(),
  "areAllClusterNodesRegistered": z.boolean().describe(
    "A value indicating whether all nodes of the cluster are registered or not.",
  ).nullish(),
  "clusterRegisteredNodes": z.array(RegisteredClusterNodes).describe(
    "The registered node details.",
  ).nullish(),
  "providerSpecificDetails": ReplicationClusterProviderSpecificSettings
    .describe("The Replication cluster provider custom settings.").nullish(),
  "sharedDiskProperties": SharedDiskReplicationItemProperties.describe(
    "The shared disk properties.",
  ).nullish(),
  "policyId": z.string().describe("The Policy Id.").nullish(),
});

const ReplicationProtectionCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Replication protection cluster name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ReplicationProtectionClusterProperties.describe(
    "The custom data.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ReplicationProtectionClusterPropertiesCreate.nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "fabricName": z.string().describe("Path parameter fabricName.").optional(),
  "protectionContainerName": z.string().describe(
    "Path parameter protectionContainerName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the vault-replication-fabric-replication-protection-container-cluster (path parameter replicationProtectionClusterName).",
  ).optional(),
  "properties": ReplicationProtectionClusterPropertiesInput.describe(
    "The custom data.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectionClusters. Registered at `@swamp/azure/recoveryservices/vault-replication-fabric-replication-protection-container-cluster`. */
export const model = {
  type:
    "@swamp/azure/recoveryservices/vault-replication-fabric-replication-protection-container-cluster",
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
        "Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectionClusters as last read from Azure",
      schema: ReplicationProtectionCluster,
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
        "A vault-replication-fabric-replication-protection-container-cluster found by list, named from its ARM ID",
      schema: ReplicationProtectionCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-replication-fabric-replication-protection-container-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of an ASR replication protection cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-replication-fabric-replication-protection-container-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "The operation to purge the replication protection cluster. This operation will force delete the replication protection cluster. Use the remove operation on replication protection cluster to perform a clean disable replication protection cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vault-replication-fabric-replication-protection-container-cluster resources; each is stored as an item named from its ARM ID. Operations: listByReplicationProtectionContainers.",
      arguments: z.object({
        listOperation: z.enum(["listByReplicationProtectionContainers"])
          .default("listByReplicationProtectionContainers")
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
    "applyRecoveryPoint": {
      description:
        "Operation to apply a new cluster recovery point on the Protection cluster.",
      arguments: z.object({
        "propertiesArg": ApplyClusterRecoveryPointInputPropertiesInput.describe(
          "The properties to apply cluster recovery point input.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["applyRecoveryPoint"],
          "applyRecoveryPoint",
          args,
          true,
        ),
    },
    "failoverCommit": {
      description:
        "Operation to initiate commit failover of the replication protection cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["failoverCommit"],
          "failoverCommit",
          args,
          true,
        ),
    },
    "repairReplication": {
      description: "The operation to repair replication protection cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["repairReplication"],
          "repairReplication",
          args,
          true,
        ),
    },
    "testFailover": {
      description:
        "Operation to initiate a failover of the replication protection cluster.",
      arguments: z.object({
        "propertiesArg": ClusterTestFailoverInputPropertiesInput.describe(
          "Test failover input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testFailover"],
          "testFailover",
          args,
          true,
        ),
    },
    "testFailoverCleanup": {
      description:
        "Operation to clean up the test failover of a replication protected cluster.",
      arguments: z.object({
        "propertiesArg": ClusterTestFailoverCleanupInputPropertiesInput
          .describe("Test failover cleanup input properties.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testFailoverCleanup"],
          "testFailoverCleanup",
          args,
          true,
        ),
    },
    "unplannedFailover": {
      description:
        "Operation to initiate a failover of the replication protection cluster.",
      arguments: z.object({
        "propertiesArg": ClusterUnplannedFailoverInputPropertiesInput.describe(
          "Unplanned failover input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unplannedFailover"],
          "unplannedFailover",
          args,
          true,
        ),
    },
  },
};
