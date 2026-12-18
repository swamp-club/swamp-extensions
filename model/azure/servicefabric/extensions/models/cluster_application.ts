// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/servicefabric/cluster-application
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceFabric/clusters/applications.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/applications/{applicationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2017-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/applications/{applicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2017-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/applications/{applicationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2017-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/applications/{applicationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2017-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/applications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2017-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "clusters/applications",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/applications/{applicationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "applicationName": "name",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2017-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-11-01-preview",
        null,
      ],
      [
        "properties",
        "2019-03-01",
        null,
      ],
      [
        "properties.typeVersion",
        "2019-03-01",
        null,
      ],
      [
        "properties.parameters",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.upgradeReplicaSetCheckTimeout",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.forceRestart",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy.failureAction",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy.healthCheckWaitDuration",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy.healthCheckStableDuration",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy.healthCheckRetryTimeout",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy.upgradeTimeout",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradeMonitoringPolicy.upgradeDomainTimeout",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.considerWarningAsError",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.maxPercentUnhealthyDeployedApplications",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.defaultServiceTypeHealthPolicy",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.defaultServiceTypeHealthPolicy.maxPercentUnhealthyServices",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.defaultServiceTypeHealthPolicy.maxPercentUnhealthyPartitionsPerService",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.defaultServiceTypeHealthPolicy.maxPercentUnhealthyReplicasPerPartition",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.applicationHealthPolicy.serviceTypeHealthPolicyMap",
        "2019-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.upgradeMode",
        "2020-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.recreateApplication",
        "2020-03-01",
        null,
      ],
      [
        "properties.minimumNodes",
        "2019-03-01",
        null,
      ],
      [
        "properties.maximumNodes",
        "2019-03-01",
        null,
      ],
      [
        "properties.removeApplicationCapacity",
        "2019-03-01",
        null,
      ],
      [
        "properties.metrics",
        "2019-03-01",
        null,
      ],
      [
        "properties.metrics[].name",
        "2019-03-01",
        null,
      ],
      [
        "properties.metrics[].maximumCapacity",
        "2019-03-01",
        null,
      ],
      [
        "properties.metrics[].reservationCapacity",
        "2019-03-01",
        null,
      ],
      [
        "properties.metrics[].totalApplicationCapacity",
        "2019-03-01",
        null,
      ],
      [
        "properties.managedIdentities",
        "2020-03-01",
        null,
      ],
      [
        "properties.managedIdentities[].name",
        "2020-03-01",
        null,
      ],
      [
        "properties.managedIdentities[].principalId",
        "2020-03-01",
        null,
      ],
      [
        "properties.typeName",
        "2019-03-01",
        null,
      ],
      [
        "location",
        "2019-03-01",
        null,
      ],
      [
        "tags",
        "2019-03-01",
        null,
      ],
      [
        "identity",
        "2020-03-01",
        null,
      ],
      [
        "identity.type",
        "2020-03-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2020-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ArmRollingUpgradeMonitoringPolicyInput = z.object({
  "failureAction": z.string().describe(
    "The activation Mode of the service package Known values: Rollback, Manual.",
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

const ArmServiceTypeHealthPolicyInput = z.object({
  "maxPercentUnhealthyServices": z.number().int().describe(
    "The maximum percentage of services allowed to be unhealthy before your application is considered in error.",
  ).nullish(),
  "maxPercentUnhealthyPartitionsPerService": z.number().int().describe(
    "The maximum percentage of partitions per service allowed to be unhealthy before your application is considered in error.",
  ).nullish(),
  "maxPercentUnhealthyReplicasPerPartition": z.number().int().describe(
    "The maximum percentage of replicas per partition allowed to be unhealthy before your application is considered in error.",
  ).nullish(),
});

const ArmApplicationHealthPolicyInput = z.object({
  "considerWarningAsError": z.boolean().describe(
    "Indicates whether warnings are treated with the same severity as errors.",
  ).nullish(),
  "maxPercentUnhealthyDeployedApplications": z.number().int().describe(
    "The maximum allowed percentage of unhealthy deployed applications. Allowed values are Byte values from zero to 100.\nThe percentage represents the maximum tolerated percentage of deployed applications that can be unhealthy before the application is considered in error.\nThis is calculated by dividing the number of unhealthy deployed applications over the number of nodes where the application is currently deployed on in the cluster.\nThe computation rounds up to tolerate one failure on small numbers of nodes. Default percentage is zero.",
  ).nullish(),
  "defaultServiceTypeHealthPolicy": ArmServiceTypeHealthPolicyInput.describe(
    "The health policy used by default to evaluate the health of a service type.",
  ).nullish(),
  "serviceTypeHealthPolicyMap": z.record(
    z.string(),
    ArmServiceTypeHealthPolicyInput.nullable(),
  ).describe(
    "The map with service type health policy per service type name. The map is empty by default.",
  ).nullish(),
});

const ApplicationUpgradePolicyInput = z.object({
  "upgradeReplicaSetCheckTimeout": z.string().describe(
    "The maximum amount of time to block processing of an upgrade domain and prevent loss of availability when there are unexpected issues. When this timeout expires, processing of the upgrade domain will proceed regardless of availability loss issues. The timeout is reset at the start of each upgrade domain. Valid values are between 0 and 42949672925 inclusive. (unsigned 32-bit integer).",
  ).nullish(),
  "forceRestart": z.boolean().describe(
    "If true, then processes are forcefully restarted during upgrade even when the code version has not changed (the upgrade only changes configuration or data).",
  ).nullish(),
  "rollingUpgradeMonitoringPolicy": ArmRollingUpgradeMonitoringPolicyInput
    .describe("The policy used for monitoring the application upgrade")
    .nullish(),
  "applicationHealthPolicy": ArmApplicationHealthPolicyInput.describe(
    "Defines a health policy used to evaluate the health of an application or one of its children entities.",
  ).nullish(),
  "upgradeMode": z.string().describe(
    "The mode used to monitor health during a rolling upgrade. The values are UnmonitoredAuto, UnmonitoredManual, and Monitored. Known values: Invalid, UnmonitoredAuto, UnmonitoredManual, Monitored.",
  ).nullish(),
  "recreateApplication": z.boolean().describe(
    "Determines whether the application should be recreated on update. If value=true, the rest of the upgrade policy parameters are not allowed and it will result in availability loss.",
  ).nullish(),
});

const ApplicationMetricDescriptionInput = z.object({
  "name": z.string().describe("The name of the metric.").nullish(),
  "maximumCapacity": z.number().int().describe(
    "The maximum node capacity for Service Fabric application.\nThis is the maximum Load for an instance of this application on a single node. Even if the capacity of node is greater than this value, Service Fabric will limit the total load of services within the application on each node to this value.\nIf set to zero, capacity for this metric is unlimited on each node.\nWhen creating a new application with application capacity defined, the product of MaximumNodes and this value must always be smaller than or equal to TotalApplicationCapacity.\nWhen updating existing application with application capacity, the product of MaximumNodes and this value must always be smaller than or equal to TotalApplicationCapacity.",
  ).nullish(),
  "reservationCapacity": z.number().int().describe(
    "The node reservation capacity for Service Fabric application.\nThis is the amount of load which is reserved on nodes which have instances of this application.\nIf MinimumNodes is specified, then the product of these values will be the capacity reserved in the cluster for the application.\nIf set to zero, no capacity is reserved for this metric.\nWhen setting application capacity or when updating application capacity; this value must be smaller than or equal to MaximumCapacity for each metric.",
  ).nullish(),
  "totalApplicationCapacity": z.number().int().describe(
    "The total metric capacity for Service Fabric application.\nThis is the total metric capacity for this application in the cluster. Service Fabric will try to limit the sum of loads of services within the application to this value.\nWhen creating a new application with application capacity defined, the product of MaximumNodes and MaximumCapacity must always be smaller than or equal to this value.",
  ).nullish(),
});

const ApplicationUserAssignedIdentityInput = z.object({
  "name": z.string().describe("The friendly name of user assigned identity."),
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ),
});

const ApplicationResourcePropertiesInput = z.object({
  "typeVersion": z.string().describe(
    "The version of the application type as defined in the application manifest.",
  ).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "List of application parameters with overridden values from their default values specified in the application manifest.",
  ).nullish(),
  "upgradePolicy": ApplicationUpgradePolicyInput.describe(
    "Describes the policy for a monitored application upgrade.",
  ).nullish(),
  "minimumNodes": z.number().int().describe(
    "The minimum number of nodes where Service Fabric will reserve capacity for this application. Note that this does not mean that the services of this application will be placed on all of those nodes. If this property is set to zero, no capacity will be reserved. The value of this property cannot be more than the value of the MaximumNodes property.",
  ).nullish(),
  "maximumNodes": z.number().int().describe(
    "The maximum number of nodes where Service Fabric will reserve capacity for this application. Note that this does not mean that the services of this application will be placed on all of those nodes. By default, the value of this property is zero and it means that the services can be placed on any node.",
  ).nullish(),
  "removeApplicationCapacity": z.boolean().describe(
    "Remove the current application capacity settings.",
  ).nullish(),
  "metrics": z.array(ApplicationMetricDescriptionInput).describe(
    "List of application capacity metric description.",
  ).nullish(),
  "managedIdentities": z.array(ApplicationUserAssignedIdentityInput).describe(
    "List of user assigned identities for the application, each mapped to a friendly name.",
  ).nullish(),
  "typeName": z.string().describe(
    "The application type name as defined in the application manifest.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe("The type of managed identity for the resource.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const SystemDataInput = z.object({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource. Known values: User, Application, ManagedIdentity, Key.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource. Known values: User, Application, ManagedIdentity, Key.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const ArmRollingUpgradeMonitoringPolicyCreate: z.ZodType = z.object({
  "failureAction": z.string().nullish(),
  "healthCheckWaitDuration": z.string().nullish(),
  "healthCheckStableDuration": z.string().nullish(),
  "healthCheckRetryTimeout": z.string().nullish(),
  "upgradeTimeout": z.string().nullish(),
  "upgradeDomainTimeout": z.string().nullish(),
});

const ArmServiceTypeHealthPolicyCreate: z.ZodType = z.object({
  "maxPercentUnhealthyServices": z.number().int().nullish(),
  "maxPercentUnhealthyPartitionsPerService": z.number().int().nullish(),
  "maxPercentUnhealthyReplicasPerPartition": z.number().int().nullish(),
});

const ArmApplicationHealthPolicyCreate: z.ZodType = z.object({
  "considerWarningAsError": z.boolean().nullish(),
  "maxPercentUnhealthyDeployedApplications": z.number().int().nullish(),
  "defaultServiceTypeHealthPolicy": ArmServiceTypeHealthPolicyCreate.nullish(),
  "serviceTypeHealthPolicyMap": z.record(
    z.string(),
    ArmServiceTypeHealthPolicyCreate.nullable(),
  ).nullish(),
});

const ApplicationUpgradePolicyCreate: z.ZodType = z.object({
  "upgradeReplicaSetCheckTimeout": z.string().nullish(),
  "forceRestart": z.boolean().nullish(),
  "rollingUpgradeMonitoringPolicy": ArmRollingUpgradeMonitoringPolicyCreate
    .nullish(),
  "applicationHealthPolicy": ArmApplicationHealthPolicyCreate.nullish(),
  "upgradeMode": z.string().nullish(),
  "recreateApplication": z.boolean().nullish(),
});

const ApplicationMetricDescriptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "maximumCapacity": z.number().int().nullish(),
  "reservationCapacity": z.number().int().nullish(),
  "totalApplicationCapacity": z.number().int().nullish(),
});

const ApplicationUserAssignedIdentityCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "principalId": z.string().nullish(),
});

const ApplicationResourcePropertiesCreate: z.ZodType = z.object({
  "typeVersion": z.string().nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "upgradePolicy": ApplicationUpgradePolicyCreate.nullish(),
  "minimumNodes": z.number().int().nullish(),
  "maximumNodes": z.number().int().nullish(),
  "removeApplicationCapacity": z.boolean().nullish(),
  "metrics": z.array(ApplicationMetricDescriptionCreate).nullish(),
  "managedIdentities": z.array(ApplicationUserAssignedIdentityCreate).nullish(),
  "typeName": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const SystemDataUpdate: z.ZodType = z.object({
  "createdBy": z.string().nullish(),
  "createdByType": z.string().nullish(),
  "createdAt": z.string().nullish(),
  "lastModifiedBy": z.string().nullish(),
  "lastModifiedByType": z.string().nullish(),
  "lastModifiedAt": z.string().nullish(),
});

const ArmRollingUpgradeMonitoringPolicyUpdate: z.ZodType = z.object({
  "failureAction": z.string().nullish(),
  "healthCheckWaitDuration": z.string().nullish(),
  "healthCheckStableDuration": z.string().nullish(),
  "healthCheckRetryTimeout": z.string().nullish(),
  "upgradeTimeout": z.string().nullish(),
  "upgradeDomainTimeout": z.string().nullish(),
});

const ArmServiceTypeHealthPolicyUpdate: z.ZodType = z.object({
  "maxPercentUnhealthyServices": z.number().int().nullish(),
  "maxPercentUnhealthyPartitionsPerService": z.number().int().nullish(),
  "maxPercentUnhealthyReplicasPerPartition": z.number().int().nullish(),
});

const ArmApplicationHealthPolicyUpdate: z.ZodType = z.object({
  "considerWarningAsError": z.boolean().nullish(),
  "maxPercentUnhealthyDeployedApplications": z.number().int().nullish(),
  "defaultServiceTypeHealthPolicy": ArmServiceTypeHealthPolicyUpdate.nullish(),
  "serviceTypeHealthPolicyMap": z.record(
    z.string(),
    ArmServiceTypeHealthPolicyUpdate.nullable(),
  ).nullish(),
});

const ApplicationUpgradePolicyUpdate: z.ZodType = z.object({
  "upgradeReplicaSetCheckTimeout": z.string().nullish(),
  "forceRestart": z.boolean().nullish(),
  "rollingUpgradeMonitoringPolicy": ArmRollingUpgradeMonitoringPolicyUpdate
    .nullish(),
  "applicationHealthPolicy": ArmApplicationHealthPolicyUpdate.nullish(),
  "upgradeMode": z.string().nullish(),
  "recreateApplication": z.boolean().nullish(),
});

const ApplicationMetricDescriptionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "maximumCapacity": z.number().int().nullish(),
  "reservationCapacity": z.number().int().nullish(),
  "totalApplicationCapacity": z.number().int().nullish(),
});

const ApplicationUserAssignedIdentityUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "principalId": z.string().nullish(),
});

const ApplicationResourceUpdatePropertiesUpdate: z.ZodType = z.object({
  "typeVersion": z.string().nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "upgradePolicy": ApplicationUpgradePolicyUpdate.nullish(),
  "minimumNodes": z.number().int().nullish(),
  "maximumNodes": z.number().int().nullish(),
  "removeApplicationCapacity": z.boolean().nullish(),
  "metrics": z.array(ApplicationMetricDescriptionUpdate).nullish(),
  "managedIdentities": z.array(ApplicationUserAssignedIdentityUpdate).nullish(),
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

const ArmRollingUpgradeMonitoringPolicy = z.looseObject({
  "failureAction": z.string().describe(
    "The activation Mode of the service package",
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

const ArmServiceTypeHealthPolicy = z.looseObject({
  "maxPercentUnhealthyServices": z.number().int().describe(
    "The maximum percentage of services allowed to be unhealthy before your application is considered in error.",
  ).nullish(),
  "maxPercentUnhealthyPartitionsPerService": z.number().int().describe(
    "The maximum percentage of partitions per service allowed to be unhealthy before your application is considered in error.",
  ).nullish(),
  "maxPercentUnhealthyReplicasPerPartition": z.number().int().describe(
    "The maximum percentage of replicas per partition allowed to be unhealthy before your application is considered in error.",
  ).nullish(),
});

const ArmApplicationHealthPolicy = z.looseObject({
  "considerWarningAsError": z.boolean().describe(
    "Indicates whether warnings are treated with the same severity as errors.",
  ).nullish(),
  "maxPercentUnhealthyDeployedApplications": z.number().int().describe(
    "The maximum allowed percentage of unhealthy deployed applications. Allowed values are Byte values from zero to 100.\nThe percentage represents the maximum tolerated percentage of deployed applications that can be unhealthy before the application is considered in error.\nThis is calculated by dividing the number of unhealthy deployed applications over the number of nodes where the application is currently deployed on in the cluster.\nThe computation rounds up to tolerate one failure on small numbers of nodes. Default percentage is zero.",
  ).nullish(),
  "defaultServiceTypeHealthPolicy": ArmServiceTypeHealthPolicy.describe(
    "The health policy used by default to evaluate the health of a service type.",
  ).nullish(),
  "serviceTypeHealthPolicyMap": z.record(
    z.string(),
    ArmServiceTypeHealthPolicy.nullable(),
  ).describe(
    "The map with service type health policy per service type name. The map is empty by default.",
  ).nullish(),
});

const ApplicationUpgradePolicy = z.looseObject({
  "upgradeReplicaSetCheckTimeout": z.string().describe(
    "The maximum amount of time to block processing of an upgrade domain and prevent loss of availability when there are unexpected issues. When this timeout expires, processing of the upgrade domain will proceed regardless of availability loss issues. The timeout is reset at the start of each upgrade domain. Valid values are between 0 and 42949672925 inclusive. (unsigned 32-bit integer).",
  ).nullish(),
  "forceRestart": z.boolean().describe(
    "If true, then processes are forcefully restarted during upgrade even when the code version has not changed (the upgrade only changes configuration or data).",
  ).nullish(),
  "rollingUpgradeMonitoringPolicy": ArmRollingUpgradeMonitoringPolicy.describe(
    "The policy used for monitoring the application upgrade",
  ).nullish(),
  "applicationHealthPolicy": ArmApplicationHealthPolicy.describe(
    "Defines a health policy used to evaluate the health of an application or one of its children entities.",
  ).nullish(),
  "upgradeMode": z.string().describe(
    "The mode used to monitor health during a rolling upgrade. The values are UnmonitoredAuto, UnmonitoredManual, and Monitored.",
  ).nullish(),
  "recreateApplication": z.boolean().describe(
    "Determines whether the application should be recreated on update. If value=true, the rest of the upgrade policy parameters are not allowed and it will result in availability loss.",
  ).nullish(),
});

const ApplicationMetricDescription = z.looseObject({
  "name": z.string().describe("The name of the metric.").nullish(),
  "maximumCapacity": z.number().int().describe(
    "The maximum node capacity for Service Fabric application.\nThis is the maximum Load for an instance of this application on a single node. Even if the capacity of node is greater than this value, Service Fabric will limit the total load of services within the application on each node to this value.\nIf set to zero, capacity for this metric is unlimited on each node.\nWhen creating a new application with application capacity defined, the product of MaximumNodes and this value must always be smaller than or equal to TotalApplicationCapacity.\nWhen updating existing application with application capacity, the product of MaximumNodes and this value must always be smaller than or equal to TotalApplicationCapacity.",
  ).nullish(),
  "reservationCapacity": z.number().int().describe(
    "The node reservation capacity for Service Fabric application.\nThis is the amount of load which is reserved on nodes which have instances of this application.\nIf MinimumNodes is specified, then the product of these values will be the capacity reserved in the cluster for the application.\nIf set to zero, no capacity is reserved for this metric.\nWhen setting application capacity or when updating application capacity; this value must be smaller than or equal to MaximumCapacity for each metric.",
  ).nullish(),
  "totalApplicationCapacity": z.number().int().describe(
    "The total metric capacity for Service Fabric application.\nThis is the total metric capacity for this application in the cluster. Service Fabric will try to limit the sum of loads of services within the application to this value.\nWhen creating a new application with application capacity defined, the product of MaximumNodes and MaximumCapacity must always be smaller than or equal to this value.",
  ).nullish(),
});

const ApplicationUserAssignedIdentity = z.looseObject({
  "name": z.string().describe("The friendly name of user assigned identity.")
    .nullish(),
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
});

const ApplicationResourceProperties = z.looseObject({
  "typeVersion": z.string().describe(
    "The version of the application type as defined in the application manifest.",
  ).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "List of application parameters with overridden values from their default values specified in the application manifest.",
  ).nullish(),
  "upgradePolicy": ApplicationUpgradePolicy.describe(
    "Describes the policy for a monitored application upgrade.",
  ).nullish(),
  "minimumNodes": z.number().int().describe(
    "The minimum number of nodes where Service Fabric will reserve capacity for this application. Note that this does not mean that the services of this application will be placed on all of those nodes. If this property is set to zero, no capacity will be reserved. The value of this property cannot be more than the value of the MaximumNodes property.",
  ).nullish(),
  "maximumNodes": z.number().int().describe(
    "The maximum number of nodes where Service Fabric will reserve capacity for this application. Note that this does not mean that the services of this application will be placed on all of those nodes. By default, the value of this property is zero and it means that the services can be placed on any node.",
  ).nullish(),
  "removeApplicationCapacity": z.boolean().describe(
    "Remove the current application capacity settings.",
  ).nullish(),
  "metrics": z.array(ApplicationMetricDescription).describe(
    "List of application capacity metric description.",
  ).nullish(),
  "managedIdentities": z.array(ApplicationUserAssignedIdentity).describe(
    "List of user assigned identities for the application, each mapped to a friendly name.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current deployment or provisioning state, which only appears in the response",
  ).nullish(),
  "typeName": z.string().describe(
    "The application type name as defined in the application manifest.",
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
  "location": z.string().describe(
    "It will be deprecated in New API, resource location depends on the parent resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Azure resource tags.",
  ).nullish(),
  "etag": z.string().describe("Azure resource etag.").nullish(),
  "identity": ManagedIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ApplicationResourcePropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "systemData": SystemDataUpdate.nullish(),
  "properties": ApplicationResourceUpdatePropertiesUpdate.nullish(),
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
    "Name of the cluster-application (path parameter applicationName).",
  ).optional(),
  "properties": z.object({
    "typeVersion": z.string().describe(
      "The version of the application type as defined in the application manifest.",
    ).nullish(),
    "parameters": z.record(z.string(), z.string().nullable()).describe(
      "List of application parameters with overridden values from their default values specified in the application manifest.",
    ).nullish(),
    "upgradePolicy": ApplicationUpgradePolicyInput.describe(
      "Describes the policy for a monitored application upgrade.",
    ).nullish(),
    "minimumNodes": z.number().int().describe(
      "The minimum number of nodes where Service Fabric will reserve capacity for this application. Note that this does not mean that the services of this application will be placed on all of those nodes. If this property is set to zero, no capacity will be reserved. The value of this property cannot be more than the value of the MaximumNodes property.",
    ).nullish(),
    "maximumNodes": z.number().int().describe(
      "The maximum number of nodes where Service Fabric will reserve capacity for this application. Note that this does not mean that the services of this application will be placed on all of those nodes. By default, the value of this property is zero and it means that the services can be placed on any node.",
    ).nullish(),
    "removeApplicationCapacity": z.boolean().describe(
      "Remove the current application capacity settings.",
    ).nullish(),
    "metrics": z.array(ApplicationMetricDescriptionInput).describe(
      "List of application capacity metric description.",
    ).nullish(),
    "managedIdentities": z.array(ApplicationUserAssignedIdentityInput).describe(
      "List of user assigned identities for the application, each mapped to a friendly name.",
    ).nullish(),
    "typeName": z.string().describe(
      "The application type name as defined in the application manifest.",
    ).nullish(),
  }).describe("The application resource properties.").nullish(),
  "location": z.string().describe(
    "It will be deprecated in New API, resource location depends on the parent resource. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Azure resource tags. Set at create; cannot change.",
  ).nullish(),
  "identity": ManagedIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "systemData": SystemDataInput.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ServiceFabric/clusters/applications. Registered at `@swamp/azure/servicefabric/cluster-application`. */
export const model = {
  type: "@swamp/azure/servicefabric/cluster-application",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ServiceFabric/clusters/applications as last read from Azure",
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
      description: "A cluster-application found by list, named from its ARM ID",
      schema: ApplicationResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-application, or converge it to the definition (PUT is idempotent).",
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
        "Get a Service Fabric application resource created or in the process of being created in the Service Fabric cluster resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-application is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a Service Fabric application resource with the specified name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a Service Fabric application resource with the specified name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-application resources; each is stored as an item named from its ARM ID. Operations: list.",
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
