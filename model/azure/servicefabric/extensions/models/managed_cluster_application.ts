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

// Auto-generated extension model for @swamp/azure/servicefabric/managed-cluster-application
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceFabric/managedClusters/applications.
 *
 * The application resource.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "readUpgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/fetchUpgradeStatus",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
    ],
  },
  "resumeUpgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/resumeUpgrade",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "upgradeDomainName",
        "wire": "upgradeDomainName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
    ],
  },
  "startRollback": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/startRollback",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
    ],
  },
  "updateUpgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/updateUpgrade",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "upgradeKind",
        "wire": "upgradeKind",
      },
      {
        "arg": "applicationHealthPolicy",
        "wire": "applicationHealthPolicy",
      },
      {
        "arg": "updateDescription",
        "wire": "updateDescription",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
    ],
  },
  "fetchHealth": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/fetchHealth",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "eventsHealthStateFilter",
        "wire": "eventsHealthStateFilter",
      },
      {
        "arg": "deployedApplicationsHealthStateFilter",
        "wire": "deployedApplicationsHealthStateFilter",
      },
      {
        "arg": "servicesHealthStateFilter",
        "wire": "servicesHealthStateFilter",
      },
      {
        "arg": "excludeHealthStatistics",
        "wire": "excludeHealthStatistics",
      },
      {
        "arg": "timeout",
        "wire": "timeout",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
    ],
  },
  "restartDeployedCodePackage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/restartDeployedCodePackage",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "nodeName",
        "wire": "nodeName",
      },
      {
        "arg": "serviceManifestName",
        "wire": "serviceManifestName",
      },
      {
        "arg": "codePackageName",
        "wire": "codePackageName",
      },
      {
        "arg": "codePackageInstanceId",
        "wire": "codePackageInstanceId",
      },
      {
        "arg": "servicePackageActivationId",
        "wire": "servicePackageActivationId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "managedClusters/applications",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "applicationName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedIdentities",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedIdentities[].name",
        "2021-05-01",
        null,
      ],
      [
        "properties.managedIdentities[].principalId",
        "2021-05-01",
        null,
      ],
      [
        "properties.version",
        "2021-05-01",
        null,
      ],
      [
        "properties.parameters",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.considerWarningAsError",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.maxPercentUnhealthyDeployedApplications",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.defaultServiceTypeHealthPolicy",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.defaultServiceTypeHealthPolicy.maxPercentUnhealthyServices",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.defaultServiceTypeHealthPolicy.maxPercentUnhealthyPartitionsPerService",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.defaultServiceTypeHealthPolicy.maxPercentUnhealthyReplicasPerPartition",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.serviceTypeHealthPolicyMap",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.forceRestart",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy.failureAction",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy.healthCheckWaitDuration",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy.healthCheckStableDuration",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy.healthCheckRetryTimeout",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy.upgradeTimeout",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy.upgradeDomainTimeout",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.instanceCloseDelayDuration",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.upgradeMode",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.upgradeReplicaSetCheckTimeout",
        "2021-05-01",
        null,
      ],
      [
        "properties.upgradePolicy.recreateApplication",
        "2021-05-01",
        null,
      ],
      [
        "tags",
        "2021-05-01",
        null,
      ],
      [
        "identity",
        "2021-05-01",
        null,
      ],
      [
        "identity.type",
        "2021-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-05-01",
        null,
      ],
      [
        "location",
        "2021-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ApplicationUserAssignedIdentityInput = z.object({
  "name": z.string().describe("The friendly name of user assigned identity."),
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ),
});

const ServiceTypeHealthPolicyInput = z.object({
  "maxPercentUnhealthyServices": z.number().int().describe(
    "The maximum allowed percentage of unhealthy services.\n\nThe percentage represents the maximum tolerated percentage of services that can be unhealthy before the application is considered in error.\nIf the percentage is respected but there is at least one unhealthy service, the health is evaluated as Warning.\nThis is calculated by dividing the number of unhealthy services of the specific service type over the total number of services of the specific service type.\nThe computation rounds up to tolerate one failure on small numbers of services.",
  ),
  "maxPercentUnhealthyPartitionsPerService": z.number().int().describe(
    "The maximum allowed percentage of unhealthy partitions per service.\n\nThe percentage represents the maximum tolerated percentage of partitions that can be unhealthy before the service is considered in error.\nIf the percentage is respected but there is at least one unhealthy partition, the health is evaluated as Warning.\nThe percentage is calculated by dividing the number of unhealthy partitions over the total number of partitions in the service.\nThe computation rounds up to tolerate one failure on small numbers of partitions.",
  ),
  "maxPercentUnhealthyReplicasPerPartition": z.number().int().describe(
    "The maximum allowed percentage of unhealthy replicas per partition.\n\nThe percentage represents the maximum tolerated percentage of replicas that can be unhealthy before the partition is considered in error.\nIf the percentage is respected but there is at least one unhealthy replica, the health is evaluated as Warning.\nThe percentage is calculated by dividing the number of unhealthy replicas over the total number of replicas in the partition.\nThe computation rounds up to tolerate one failure on small numbers of replicas.",
  ),
});

const ApplicationHealthPolicyInput = z.object({
  "considerWarningAsError": z.boolean().describe(
    "Indicates whether warnings are treated with the same severity as errors.",
  ),
  "maxPercentUnhealthyDeployedApplications": z.number().int().describe(
    "The maximum allowed percentage of unhealthy deployed applications. Allowed values are Byte values from zero to 100.\nThe percentage represents the maximum tolerated percentage of deployed applications that can be unhealthy before the application is considered in error.\nThis is calculated by dividing the number of unhealthy deployed applications over the number of nodes where the application is currently deployed on in the cluster.\nThe computation rounds up to tolerate one failure on small numbers of nodes. Default percentage is zero.",
  ),
  "defaultServiceTypeHealthPolicy": ServiceTypeHealthPolicyInput.describe(
    "The health policy used by default to evaluate the health of a service type.",
  ).nullish(),
  "serviceTypeHealthPolicyMap": z.record(
    z.string(),
    ServiceTypeHealthPolicyInput.nullable(),
  ).describe(
    "The map with service type health policy per service type name. The map is empty by default.",
  ).nullish(),
});

const RollingUpgradeMonitoringPolicyInput = z.object({
  "failureAction": z.string().describe(
    "The compensating action to perform when a Monitored upgrade encounters monitoring policy or health policy violations. Invalid indicates the failure action is invalid. Rollback specifies that the upgrade will start rolling back automatically. Manual indicates that the upgrade will switch to UnmonitoredManual upgrade mode. Known values: Rollback, Manual.",
  ),
  "healthCheckWaitDuration": z.string().describe(
    'The amount of time to wait after completing an upgrade domain before applying health policies. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".',
  ),
  "healthCheckStableDuration": z.string().describe(
    'The amount of time that the application or cluster must remain healthy before the upgrade proceeds to the next upgrade domain. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".',
  ),
  "healthCheckRetryTimeout": z.string().describe(
    'The amount of time to retry health evaluation when the application or cluster is unhealthy before FailureAction is executed. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".',
  ),
  "upgradeTimeout": z.string().describe(
    'The amount of time the overall upgrade has to complete before FailureAction is executed. Cannot be larger than 12 hours. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".',
  ),
  "upgradeDomainTimeout": z.string().describe(
    'The amount of time each upgrade domain has to complete before FailureAction is executed. Cannot be larger than 12 hours. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".',
  ),
});

const ApplicationUpgradePolicyInput = z.object({
  "applicationHealthPolicy": ApplicationHealthPolicyInput.describe(
    "Defines a health policy used to evaluate the health of an application or one of its children entities.",
  ).nullish(),
  "forceRestart": z.boolean().describe(
    "If true, then processes are forcefully restarted during upgrade even when the code version has not changed (the upgrade only changes configuration or data).",
  ).nullish(),
  "rollingUpgradeMonitoringPolicy": RollingUpgradeMonitoringPolicyInput
    .describe("The policy used for monitoring the application upgrade")
    .nullish(),
  "instanceCloseDelayDuration": z.number().int().describe(
    "Duration in seconds, to wait before a stateless instance is closed, to allow the active requests to drain gracefully. This would be effective when the instance is closing during the application/cluster upgrade, only for those instances which have a non-zero delay duration configured in the service description.",
  ).nullish(),
  "upgradeMode": z.string().describe(
    "The mode used to monitor health during a rolling upgrade. The values are Monitored, and UnmonitoredAuto. Known values: Monitored, UnmonitoredAuto.",
  ).nullish(),
  "upgradeReplicaSetCheckTimeout": z.number().int().describe(
    "The maximum amount of time to block processing of an upgrade domain and prevent loss of availability when there are unexpected issues. When this timeout expires, processing of the upgrade domain will proceed regardless of availability loss issues. The timeout is reset at the start of each upgrade domain. Valid values are between 0 and 42949672925 inclusive. (unsigned 32-bit integer). Unit is in seconds.",
  ).nullish(),
  "recreateApplication": z.boolean().describe(
    "Determines whether the application should be recreated on update. If value=true, the rest of the upgrade policy parameters are not allowed.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedIdentityInput = z.object({
  "type": z.enum([
    "None",
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
  ]).describe("The type of managed identity for the resource.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ApplicationUserAssignedIdentityCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "principalId": z.string().nullish(),
});

const ServiceTypeHealthPolicyCreate: z.ZodType = z.object({
  "maxPercentUnhealthyServices": z.number().int().nullish(),
  "maxPercentUnhealthyPartitionsPerService": z.number().int().nullish(),
  "maxPercentUnhealthyReplicasPerPartition": z.number().int().nullish(),
});

const ApplicationHealthPolicyCreate: z.ZodType = z.object({
  "considerWarningAsError": z.boolean().nullish(),
  "maxPercentUnhealthyDeployedApplications": z.number().int().nullish(),
  "defaultServiceTypeHealthPolicy": ServiceTypeHealthPolicyCreate.nullish(),
  "serviceTypeHealthPolicyMap": z.record(
    z.string(),
    ServiceTypeHealthPolicyCreate.nullable(),
  ).nullish(),
});

const RollingUpgradeMonitoringPolicyCreate: z.ZodType = z.object({
  "failureAction": z.string().nullish(),
  "healthCheckWaitDuration": z.string().nullish(),
  "healthCheckStableDuration": z.string().nullish(),
  "healthCheckRetryTimeout": z.string().nullish(),
  "upgradeTimeout": z.string().nullish(),
  "upgradeDomainTimeout": z.string().nullish(),
});

const ApplicationUpgradePolicyCreate: z.ZodType = z.object({
  "applicationHealthPolicy": ApplicationHealthPolicyCreate.nullish(),
  "forceRestart": z.boolean().nullish(),
  "rollingUpgradeMonitoringPolicy": RollingUpgradeMonitoringPolicyCreate
    .nullish(),
  "instanceCloseDelayDuration": z.number().int().nullish(),
  "upgradeMode": z.string().nullish(),
  "upgradeReplicaSetCheckTimeout": z.number().int().nullish(),
  "recreateApplication": z.boolean().nullish(),
});

const ApplicationResourcePropertiesCreate: z.ZodType = z.object({
  "managedIdentities": z.array(ApplicationUserAssignedIdentityCreate).nullish(),
  "version": z.string().nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "upgradePolicy": ApplicationUpgradePolicyCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const ApplicationUpdateParametersPropertiesUpdate: z.ZodType = z.object({
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
});

const RuntimeServiceTypeHealthPolicyInput = z.object({
  "maxPercentUnhealthyServices": z.number().int().describe(
    "The maximum allowed percentage of unhealthy services.\n\nThe percentage represents the maximum tolerated percentage of services that can be unhealthy before the application is considered in error.\nIf the percentage is respected but there is at least one unhealthy service, the health is evaluated as Warning.\nThis is calculated by dividing the number of unhealthy services of the specific service type over the total number of services of the specific service type.\nThe computation rounds up to tolerate one failure on small numbers of services.",
  ),
  "maxPercentUnhealthyPartitionsPerService": z.number().int().describe(
    "The maximum allowed percentage of unhealthy partitions per service.\n\nThe percentage represents the maximum tolerated percentage of partitions that can be unhealthy before the service is considered in error.\nIf the percentage is respected but there is at least one unhealthy partition, the health is evaluated as Warning.\nThe percentage is calculated by dividing the number of unhealthy partitions over the total number of partitions in the service.\nThe computation rounds up to tolerate one failure on small numbers of partitions.",
  ),
  "maxPercentUnhealthyReplicasPerPartition": z.number().int().describe(
    "The maximum allowed percentage of unhealthy replicas per partition.\n\nThe percentage represents the maximum tolerated percentage of replicas that can be unhealthy before the partition is considered in error.\nIf the percentage is respected but there is at least one unhealthy replica, the health is evaluated as Warning.\nThe percentage is calculated by dividing the number of unhealthy replicas over the total number of replicas in the partition.\nThe computation rounds up to tolerate one failure on small numbers of replicas.",
  ),
});

const RuntimeApplicationHealthPolicyInput = z.object({
  "considerWarningAsError": z.boolean().describe(
    "Indicates whether warnings are treated with the same severity as errors.",
  ),
  "maxPercentUnhealthyDeployedApplications": z.number().int().describe(
    "The maximum allowed percentage of unhealthy deployed applications. Allowed values are Byte values from zero to 100.\nThe percentage represents the maximum tolerated percentage of deployed applications that can be unhealthy before the application is considered in error.\nThis is calculated by dividing the number of unhealthy deployed applications over the number of nodes where the application is currently deployed on in the cluster.\nThe computation rounds up to tolerate one failure on small numbers of nodes. Default percentage is zero.",
  ),
  "defaultServiceTypeHealthPolicy": RuntimeServiceTypeHealthPolicyInput
    .describe(
      "The health policy used by default to evaluate the health of a service type.",
    ).nullish(),
  "serviceTypeHealthPolicyMap": z.record(
    z.string(),
    RuntimeServiceTypeHealthPolicyInput.nullable(),
  ).describe(
    "The map with service type health policy per service type name. The map is empty by default.",
  ).nullish(),
});

const RuntimeRollingUpgradeUpdateMonitoringPolicyInput = z.object({
  "rollingUpgradeMode": z.string().describe(
    "The mode used to monitor health during a rolling upgrade. Known values: UnmonitoredAuto, UnmonitoredManual, Monitored.",
  ),
  "forceRestart": z.boolean().describe(
    "If true, then processes are forcefully restarted during upgrade even when the code version has not changed (the upgrade only changes configuration or data).",
  ).nullish(),
  "replicaSetCheckTimeoutInMilliseconds": z.number().int().describe(
    "The maximum amount of time to block processing of an upgrade domain and prevent loss of availability when there are unexpected issues. When this timeout expires, processing of the upgrade domain will proceed regardless of availability loss issues. The timeout is reset at the start of each upgrade domain. Valid values are between 0 and 42949672925 inclusive. (unsigned 32-bit integer).",
  ).nullish(),
  "failureAction": z.string().describe(
    "The compensating action to perform when a Monitored upgrade encounters monitoring policy or health policy violations. Invalid indicates the failure action is invalid. Rollback specifies that the upgrade will start rolling back automatically. Manual indicates that the upgrade will switch to UnmonitoredManual upgrade mode Known values: Rollback, Manual.",
  ).nullish(),
  "healthCheckWaitDurationInMilliseconds": z.string().describe(
    "The amount of time to wait after completing an upgrade domain before applying health policies. It is first interpreted as a string representing an ISO 8601 duration. If that fails, then it is interpreted as a number representing the total number of milliseconds.",
  ).nullish(),
  "healthCheckStableDurationInMilliseconds": z.string().describe(
    "The amount of time that the application or cluster must remain healthy before the upgrade proceeds to the next upgrade domain. It is first interpreted as a string representing an ISO 8601 duration. If that fails, then it is interpreted as a number representing the total number of milliseconds.",
  ).nullish(),
  "healthCheckRetryTimeoutInMilliseconds": z.string().describe(
    "The amount of time to retry health evaluation when the application or cluster is unhealthy before FailureAction is executed. It is first interpreted as a string representing an ISO 8601 duration. If that fails, then it is interpreted as a number representing the total number of milliseconds.",
  ).nullish(),
  "upgradeTimeoutInMilliseconds": z.string().describe(
    "The amount of time the overall upgrade has to complete before FailureAction is executed. It is first interpreted as a string representing an ISO 8601 duration. If that fails, then it is interpreted as a number representing the total number of milliseconds.",
  ).nullish(),
  "upgradeDomainTimeoutInMilliseconds": z.string().describe(
    "The amount of time each upgrade domain has to complete before FailureAction is executed. It is first interpreted as a string representing an ISO 8601 duration. If that fails, then it is interpreted as a number representing the total number of milliseconds.",
  ).nullish(),
  "instanceCloseDelayDurationInSeconds": z.number().int().describe(
    "Duration in seconds, to wait before a stateless instance is closed, to allow the active requests to drain gracefully. This would be effective when the instance is closing during the application/cluster upgrade, only for those instances which have a non-zero delay duration configured in the service description.",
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

const ApplicationUserAssignedIdentity = z.looseObject({
  "name": z.string().describe("The friendly name of user assigned identity.")
    .nullish(),
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
});

const ServiceTypeHealthPolicy = z.looseObject({
  "maxPercentUnhealthyServices": z.number().int().describe(
    "The maximum allowed percentage of unhealthy services.\n\nThe percentage represents the maximum tolerated percentage of services that can be unhealthy before the application is considered in error.\nIf the percentage is respected but there is at least one unhealthy service, the health is evaluated as Warning.\nThis is calculated by dividing the number of unhealthy services of the specific service type over the total number of services of the specific service type.\nThe computation rounds up to tolerate one failure on small numbers of services.",
  ).nullish(),
  "maxPercentUnhealthyPartitionsPerService": z.number().int().describe(
    "The maximum allowed percentage of unhealthy partitions per service.\n\nThe percentage represents the maximum tolerated percentage of partitions that can be unhealthy before the service is considered in error.\nIf the percentage is respected but there is at least one unhealthy partition, the health is evaluated as Warning.\nThe percentage is calculated by dividing the number of unhealthy partitions over the total number of partitions in the service.\nThe computation rounds up to tolerate one failure on small numbers of partitions.",
  ).nullish(),
  "maxPercentUnhealthyReplicasPerPartition": z.number().int().describe(
    "The maximum allowed percentage of unhealthy replicas per partition.\n\nThe percentage represents the maximum tolerated percentage of replicas that can be unhealthy before the partition is considered in error.\nIf the percentage is respected but there is at least one unhealthy replica, the health is evaluated as Warning.\nThe percentage is calculated by dividing the number of unhealthy replicas over the total number of replicas in the partition.\nThe computation rounds up to tolerate one failure on small numbers of replicas.",
  ).nullish(),
});

const ApplicationHealthPolicy = z.looseObject({
  "considerWarningAsError": z.boolean().describe(
    "Indicates whether warnings are treated with the same severity as errors.",
  ).nullish(),
  "maxPercentUnhealthyDeployedApplications": z.number().int().describe(
    "The maximum allowed percentage of unhealthy deployed applications. Allowed values are Byte values from zero to 100.\nThe percentage represents the maximum tolerated percentage of deployed applications that can be unhealthy before the application is considered in error.\nThis is calculated by dividing the number of unhealthy deployed applications over the number of nodes where the application is currently deployed on in the cluster.\nThe computation rounds up to tolerate one failure on small numbers of nodes. Default percentage is zero.",
  ).nullish(),
  "defaultServiceTypeHealthPolicy": ServiceTypeHealthPolicy.describe(
    "The health policy used by default to evaluate the health of a service type.",
  ).nullish(),
  "serviceTypeHealthPolicyMap": z.record(
    z.string(),
    ServiceTypeHealthPolicy.nullable(),
  ).describe(
    "The map with service type health policy per service type name. The map is empty by default.",
  ).nullish(),
});

const RollingUpgradeMonitoringPolicy = z.looseObject({
  "failureAction": z.string().describe(
    "The compensating action to perform when a Monitored upgrade encounters monitoring policy or health policy violations. Invalid indicates the failure action is invalid. Rollback specifies that the upgrade will start rolling back automatically. Manual indicates that the upgrade will switch to UnmonitoredManual upgrade mode.",
  ).nullish(),
  "healthCheckWaitDuration": z.string().describe(
    'The amount of time to wait after completing an upgrade domain before applying health policies. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".',
  ).nullish(),
  "healthCheckStableDuration": z.string().describe(
    'The amount of time that the application or cluster must remain healthy before the upgrade proceeds to the next upgrade domain. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".',
  ).nullish(),
  "healthCheckRetryTimeout": z.string().describe(
    'The amount of time to retry health evaluation when the application or cluster is unhealthy before FailureAction is executed. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".',
  ).nullish(),
  "upgradeTimeout": z.string().describe(
    'The amount of time the overall upgrade has to complete before FailureAction is executed. Cannot be larger than 12 hours. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".',
  ).nullish(),
  "upgradeDomainTimeout": z.string().describe(
    'The amount of time each upgrade domain has to complete before FailureAction is executed. Cannot be larger than 12 hours. It is interpreted as a string representing an ISO 8601 duration with following format "hh:mm:ss.fff".',
  ).nullish(),
});

const ApplicationUpgradePolicy = z.looseObject({
  "applicationHealthPolicy": ApplicationHealthPolicy.describe(
    "Defines a health policy used to evaluate the health of an application or one of its children entities.",
  ).nullish(),
  "forceRestart": z.boolean().describe(
    "If true, then processes are forcefully restarted during upgrade even when the code version has not changed (the upgrade only changes configuration or data).",
  ).nullish(),
  "rollingUpgradeMonitoringPolicy": RollingUpgradeMonitoringPolicy.describe(
    "The policy used for monitoring the application upgrade",
  ).nullish(),
  "instanceCloseDelayDuration": z.number().int().describe(
    "Duration in seconds, to wait before a stateless instance is closed, to allow the active requests to drain gracefully. This would be effective when the instance is closing during the application/cluster upgrade, only for those instances which have a non-zero delay duration configured in the service description.",
  ).nullish(),
  "upgradeMode": z.string().describe(
    "The mode used to monitor health during a rolling upgrade. The values are Monitored, and UnmonitoredAuto.",
  ).nullish(),
  "upgradeReplicaSetCheckTimeout": z.number().int().describe(
    "The maximum amount of time to block processing of an upgrade domain and prevent loss of availability when there are unexpected issues. When this timeout expires, processing of the upgrade domain will proceed regardless of availability loss issues. The timeout is reset at the start of each upgrade domain. Valid values are between 0 and 42949672925 inclusive. (unsigned 32-bit integer). Unit is in seconds.",
  ).nullish(),
  "recreateApplication": z.boolean().describe(
    "Determines whether the application should be recreated on update. If value=true, the rest of the upgrade policy parameters are not allowed.",
  ).nullish(),
});

const ApplicationResourceProperties = z.looseObject({
  "managedIdentities": z.array(ApplicationUserAssignedIdentity).describe(
    "List of user assigned identities for the application, each mapped to a friendly name.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current deployment or provisioning state, which only appears in the response",
  ).nullish(),
  "version": z.string().describe(
    "The version of the application type as defined in the application manifest.\nThis name must be the full Arm Resource ID for the referenced application type version.",
  ).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "List of application parameters with overridden values from their default values specified in the application manifest.",
  ).nullish(),
  "upgradePolicy": ApplicationUpgradePolicy.describe(
    "Describes the policy for a monitored application upgrade.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const ManagedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the managed identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the managed identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe("The type of managed identity for the resource.")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ApplicationResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the application resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ApplicationResourceProperties.describe(
    "The application resource properties.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "identity": ManagedIdentity.describe(
    "Describes the managed identities for an Azure resource.",
  ).nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ApplicationResourcePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedIdentityCreate.nullish(),
  "location": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ApplicationUpdateParametersPropertiesUpdate.nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the managed-cluster-application (path parameter applicationName).",
  ).optional(),
  "properties": z.object({
    "managedIdentities": z.array(ApplicationUserAssignedIdentityInput).describe(
      "List of user assigned identities for the application, each mapped to a friendly name.",
    ).nullish(),
    "version": z.string().describe(
      "The version of the application type as defined in the application manifest.\nThis name must be the full Arm Resource ID for the referenced application type version.",
    ).nullish(),
    "parameters": z.record(z.string(), z.string().nullable()).describe(
      "List of application parameters with overridden values from their default values specified in the application manifest.",
    ).nullish(),
    "upgradePolicy": ApplicationUpgradePolicyInput.describe(
      "Describes the policy for a monitored application upgrade.",
    ).nullish(),
  }).describe("The application resource properties.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "identity": ManagedIdentityInput.describe(
    "Describes the managed identities for an Azure resource.",
  ).nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ServiceFabric/managedClusters/applications. Registered at `@swamp/azure/servicefabric/managed-cluster-application`. */
export const model = {
  type: "@swamp/azure/servicefabric/managed-cluster-application",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, clusterName, name, properties, tags, identity, location",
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
        "Microsoft.ServiceFabric/managedClusters/applications as last read from Azure",
      schema: ApplicationResource,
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
        "A managed-cluster-application found by list, named from its ARM ID",
      schema: ApplicationResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-cluster-application, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Get a Service Fabric managed application resource created or in the process of being created in the Service Fabric cluster resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-application is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an application resource of a given managed cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a Service Fabric managed application resource with the specified name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-cluster-application resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "readUpgrade": {
      description:
        "Get the status of the latest application upgrade. It will query the cluster to find the status of the latest application upgrade.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["readUpgrade"],
          "readUpgrade",
          args,
          true,
        ),
    },
    "resumeUpgrade": {
      description:
        "Send a request to resume the current application upgrade. This will resume the application upgrade from where it was paused.",
      arguments: z.object({
        "upgradeDomainName": z.string().describe(
          "The upgrade domain name. Expected to be the next upgrade domain if the application is upgrading.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resumeUpgrade"],
          "resumeUpgrade",
          args,
          true,
        ),
    },
    "startRollback": {
      description:
        "Send a request to start a rollback of the current application upgrade. This will start rolling back the application to the previous version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startRollback"],
          "startRollback",
          args,
          true,
        ),
    },
    "updateUpgrade": {
      description: "Send a request to update the current application upgrade.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "The name of the application, including the 'fabric:' URI scheme.",
        ).nullish(),
        "upgradeKind": z.string().describe(
          "The kind of the upgrade. Known values: Rolling.",
        ).nullish(),
        "applicationHealthPolicy": RuntimeApplicationHealthPolicyInput.describe(
          "Defines a health policy used to evaluate the health of an application or one of its children entities.",
        ).nullish(),
        "updateDescription": RuntimeRollingUpgradeUpdateMonitoringPolicyInput
          .describe(
            "Describes the parameters for updating a rolling upgrade of application or cluster and a monitoring policy.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateUpgrade"],
          "updateUpgrade",
          args,
          true,
        ),
    },
    "fetchHealth": {
      description:
        "Get the status of the deployed application health. It will query the cluster to find the health of the deployed application.",
      arguments: z.object({
        "eventsHealthStateFilter": z.string().describe(
          "Allows filtering of the health events returned in the response based on health state. Known values: Default, None, Ok, Warning, Error, All.",
        ).nullish(),
        "deployedApplicationsHealthStateFilter": z.string().describe(
          "Allows filtering of the deployed applications health state objects returned in the result of application health query based on their health state. Known values: Default, None, Ok, Warning, Error, All.",
        ).nullish(),
        "servicesHealthStateFilter": z.string().describe(
          "Allows filtering of the services health state objects returned in the result of services health query based on their health state. Known values: Default, None, Ok, Warning, Error, All.",
        ).nullish(),
        "excludeHealthStatistics": z.boolean().describe(
          "Indicates whether the health statistics should be returned as part of the query result. False by default. The statistics show the number of children entities in health state Ok, Warning, and Error.",
        ).nullish(),
        "timeout": z.number().int().describe(
          "Request timeout for the health query in seconds. The default value is 60 seconds.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fetchHealth"],
          "fetchHealth",
          args,
          true,
        ),
    },
    "restartDeployedCodePackage": {
      description:
        "Restart a code package instance of a service replica or instance. This is a potentially destabilizing operation that should be used with immense care.",
      arguments: z.object({
        "nodeName": z.string().describe(
          "The name of the node where the code package needs to be restarted. Use '*' to restart on all nodes where the code package is running.",
        ).nullish(),
        "serviceManifestName": z.string().describe(
          "The name of the service manifest as specified in the code package.",
        ).nullish(),
        "codePackageName": z.string().describe(
          "The name of the code package as specified in the service manifest.",
        ).nullish(),
        "codePackageInstanceId": z.string().describe(
          "The instance ID for currently running entry point. For a code package setup entry point (if specified) runs first and after it finishes main entry point is started. Each time entry point executable is run, its instance ID will change. If 0 is passed in as the code package instance ID, the API will restart the code package with whatever instance ID it is currently running. If an instance ID other than 0 is passed in, the API will restart the code package only if the current Instance ID matches the passed in instance ID. Note, passing in the exact instance ID (not 0) in the API is safer, because if ensures at most one restart of the code package.",
        ).nullish(),
        "servicePackageActivationId": z.string().describe(
          "The activation id of a deployed service package. If ServicePackageActivationMode specified at the time of creating the service is 'SharedProcess' (or if it is not specified, in which case it defaults to 'SharedProcess'), then value of ServicePackageActivationId is always an empty string.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restartDeployedCodePackage"],
          "restartDeployedCodePackage",
          args,
          true,
        ),
    },
  },
};
