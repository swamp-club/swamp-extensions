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

// Auto-generated extension model for @swamp/azure/servicefabric/cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceFabric/clusters.
 *
 * The cluster resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}",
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
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}",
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
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}",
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
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}",
    "lro": false,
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
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters",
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
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/clusters",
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
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
  },
  "listUpgradableVersions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/listUpgradableVersions",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetVersion",
        "wire": "targetVersion",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "clusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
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
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-11-01-preview",
        null,
      ],
      [
        "properties.addOnFeatures",
        "2018-02-01",
        null,
      ],
      [
        "properties.certificateCommonNames",
        "2018-02-01",
        null,
      ],
      [
        "properties.certificateCommonNames.commonNames",
        "2018-02-01",
        null,
      ],
      [
        "properties.certificateCommonNames.commonNames[].certificateCommonName",
        "2018-02-01",
        null,
      ],
      [
        "properties.certificateCommonNames.commonNames[].certificateIssuerThumbprint",
        "2018-02-01",
        null,
      ],
      [
        "properties.certificateCommonNames.x509StoreName",
        "2018-02-01",
        null,
      ],
      [
        "properties.diagnosticsStorageAccountConfig.protectedAccountKeyName2",
        "2020-03-01",
        null,
      ],
      [
        "properties.eventStoreServiceEnabled",
        "2019-03-01",
        null,
      ],
      [
        "properties.nodeTypes[].isStateless",
        "2021-06-01",
        null,
      ],
      [
        "properties.nodeTypes[].multipleAvailabilityZones",
        "2021-06-01",
        null,
      ],
      [
        "properties.nodeTypes[].httpGatewayTokenAuthEndpointPort",
        "2023-11-01-preview",
        null,
      ],
      [
        "properties.reverseProxyCertificateCommonNames",
        "2018-02-01",
        null,
      ],
      [
        "properties.reverseProxyCertificateCommonNames.commonNames",
        "2018-02-01",
        null,
      ],
      [
        "properties.reverseProxyCertificateCommonNames.commonNames[].certificateCommonName",
        "2018-02-01",
        null,
      ],
      [
        "properties.reverseProxyCertificateCommonNames.commonNames[].certificateIssuerThumbprint",
        "2018-02-01",
        null,
      ],
      [
        "properties.reverseProxyCertificateCommonNames.x509StoreName",
        "2018-02-01",
        null,
      ],
      [
        "properties.upgradeDescription.healthPolicy.applicationHealthPolicies",
        "2018-02-01",
        null,
      ],
      [
        "properties.upgradeDescription.deltaHealthPolicy.applicationDeltaHealthPolicies",
        "2018-02-01",
        null,
      ],
      [
        "properties.applicationTypeVersionsCleanupPolicy",
        "2020-03-01",
        null,
      ],
      [
        "properties.applicationTypeVersionsCleanupPolicy.maxUnusedVersionsToKeep",
        "2020-03-01",
        null,
      ],
      [
        "properties.sfZonalUpgradeMode",
        "2021-06-01",
        null,
      ],
      [
        "properties.vmssZonalUpgradeMode",
        "2021-06-01",
        null,
      ],
      [
        "properties.infrastructureServiceManager",
        "2021-06-01",
        null,
      ],
      [
        "properties.upgradeWave",
        "2021-06-01",
        null,
      ],
      [
        "properties.upgradePauseStartTimestampUtc",
        "2021-06-01",
        null,
      ],
      [
        "properties.upgradePauseEndTimestampUtc",
        "2021-06-01",
        null,
      ],
      [
        "properties.waveUpgradePaused",
        "2021-06-01",
        null,
      ],
      [
        "properties.notifications",
        "2021-06-01",
        null,
      ],
      [
        "properties.notifications[].isEnabled",
        "2021-06-01",
        null,
      ],
      [
        "properties.notifications[].notificationCategory",
        "2021-06-01",
        null,
      ],
      [
        "properties.notifications[].notificationLevel",
        "2021-06-01",
        null,
      ],
      [
        "properties.notifications[].notificationTargets",
        "2021-06-01",
        null,
      ],
      [
        "properties.notifications[].notificationTargets[].notificationChannel",
        "2021-06-01",
        null,
      ],
      [
        "properties.notifications[].notificationTargets[].receivers",
        "2021-06-01",
        null,
      ],
      [
        "properties.enableHttpGatewayExclusiveAuthMode",
        "2023-11-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AzureActiveDirectoryInput = z.object({
  "tenantId": z.string().describe("Azure active directory tenant id.")
    .nullish(),
  "clusterApplication": z.string().describe(
    "Azure active directory cluster application id.",
  ).nullish(),
  "clientApplication": z.string().describe(
    "Azure active directory client application id.",
  ).nullish(),
});

const CertificateDescriptionInput = z.object({
  "thumbprint": z.string().describe("Thumbprint of the primary certificate."),
  "thumbprintSecondary": z.string().describe(
    "Thumbprint of the secondary certificate.",
  ).nullish(),
  "x509StoreName": z.string().describe(
    "The local certificate store location. Known values: AddressBook, AuthRoot, CertificateAuthority, Disallowed, My, Root, TrustedPeople, TrustedPublisher.",
  ).nullish(),
});

const ServerCertificateCommonNameInput = z.object({
  "certificateCommonName": z.string().describe(
    "The common name of the server certificate.",
  ),
  "certificateIssuerThumbprint": z.string().describe(
    "The issuer thumbprint of the server certificate.",
  ),
});

const ServerCertificateCommonNamesInput = z.object({
  "commonNames": z.array(ServerCertificateCommonNameInput).describe(
    "The list of server certificates referenced by common name that are used to secure the cluster.",
  ).nullish(),
  "x509StoreName": z.string().describe(
    "The local certificate store location. Known values: AddressBook, AuthRoot, CertificateAuthority, Disallowed, My, Root, TrustedPeople, TrustedPublisher.",
  ).nullish(),
});

const ClientCertificateCommonNameInput = z.object({
  "isAdmin": z.boolean().describe(
    "Indicates if the client certificate has admin access to the cluster. Non admin clients can perform only read only operations on the cluster.",
  ),
  "certificateCommonName": z.string().describe(
    "The common name of the client certificate.",
  ),
  "certificateIssuerThumbprint": z.string().describe(
    "The issuer thumbprint of the client certificate.",
  ),
});

const ClientCertificateThumbprintInput = z.object({
  "isAdmin": z.boolean().describe(
    "Indicates if the client certificate has admin access to the cluster. Non admin clients can perform only read only operations on the cluster.",
  ),
  "certificateThumbprint": z.string().describe(
    "The thumbprint of the client certificate.",
  ),
});

const DiagnosticsStorageAccountConfigInput = z.object({
  "storageAccountName": z.string().describe("The Azure storage account name."),
  "protectedAccountKeyName": z.string().describe(
    "The protected diagnostics storage key name.",
  ),
  "protectedAccountKeyName2": z.string().describe(
    "The secondary protected diagnostics storage key name. If one of the storage account keys is rotated the cluster will fallback to using the other.",
  ).nullish(),
  "blobEndpoint": z.string().describe(
    "The blob endpoint of the azure storage account.",
  ),
  "queueEndpoint": z.string().describe(
    "The queue endpoint of the azure storage account.",
  ),
  "tableEndpoint": z.string().describe(
    "The table endpoint of the azure storage account.",
  ),
});

const SettingsParameterDescriptionInput = z.object({
  "name": z.string().describe("The parameter name of fabric setting."),
  "value": z.string().describe("The parameter value of fabric setting."),
});

const SettingsSectionDescriptionInput = z.object({
  "name": z.string().describe("The section name of the fabric settings."),
  "parameters": z.array(SettingsParameterDescriptionInput).describe(
    "The collection of parameters in the section.",
  ),
});

const EndpointRangeDescriptionInput = z.object({
  "startPort": z.number().int().describe("Starting port of a range of ports"),
  "endPort": z.number().int().describe("End port of a range of ports"),
});

const NodeTypeDescriptionInput = z.object({
  "name": z.string().describe("The name of the node type."),
  "placementProperties": z.record(z.string(), z.string().nullable()).describe(
    "The placement tags applied to nodes in the node type, which can be used to indicate where certain services (workload) should run.",
  ).nullish(),
  "capacities": z.record(z.string(), z.string().nullable()).describe(
    "The capacity tags applied to the nodes in the node type, the cluster resource manager uses these tags to understand how much resource a node has.",
  ).nullish(),
  "clientConnectionEndpointPort": z.number().int().describe(
    "The TCP cluster management endpoint port.",
  ),
  "httpGatewayEndpointPort": z.number().int().describe(
    "The HTTP cluster management endpoint port.",
  ),
  "durabilityLevel": z.string().describe(
    "The durability level of the node type. Learn about [DurabilityLevel](https://docs.microsoft.com/azure/service-fabric/service-fabric-cluster-capacity).\n\n- Bronze - No privileges. This is the default.\n- Silver - The infrastructure jobs can be paused for a duration of 10 minutes per UD.\n- Gold - The infrastructure jobs can be paused for a duration of 2 hours per UD. Gold durability can be enabled only on full node VM skus like D15_V2, G5 etc. Known values: Bronze, Silver, Gold.",
  ).nullish(),
  "applicationPorts": EndpointRangeDescriptionInput.describe(
    "The range of ports from which cluster assigned port to Service Fabric applications.",
  ).nullish(),
  "ephemeralPorts": EndpointRangeDescriptionInput.describe(
    "The range of ephemeral ports that nodes in this node type should be configured with.",
  ).nullish(),
  "isPrimary": z.boolean().describe(
    "The node type on which system services will run. Only one node type should be marked as primary. Primary node type cannot be deleted or changed for existing clusters.",
  ),
  "vmInstanceCount": z.number().int().describe(
    "VMInstanceCount should be 1 to n, where n indicates the number of VM instances corresponding to this nodeType. VMInstanceCount = 0 can be done only in these scenarios: NodeType is a secondary nodeType. Durability = Bronze or Durability >= Bronze and InfrastructureServiceManager = true. If VMInstanceCount = 0, implies the VMs for this nodeType will not be used for the initial cluster size computation.",
  ),
  "reverseProxyEndpointPort": z.number().int().describe(
    "The endpoint used by reverse proxy.",
  ).nullish(),
  "isStateless": z.boolean().describe(
    "Indicates if the node type can only host Stateless workloads.",
  ).nullish(),
  "multipleAvailabilityZones": z.boolean().describe(
    "Indicates if the node type is enabled to support multiple zones.",
  ).nullish(),
  "httpGatewayTokenAuthEndpointPort": z.number().int().describe(
    "The port used for token-auth based HTTPS connections to the cluster. Cannot be set to the same port as HttpGatewayEndpoint.",
  ).nullish(),
});

const ServiceTypeHealthPolicyInput = z.object({
  "maxPercentUnhealthyServices": z.number().int().describe(
    "The maximum percentage of services allowed to be unhealthy before your application is considered in error.",
  ).nullish(),
});

const ApplicationHealthPolicyInput = z.object({
  "defaultServiceTypeHealthPolicy": ServiceTypeHealthPolicyInput.describe(
    "The health policy used by default to evaluate the health of a service type.",
  ).nullish(),
  "serviceTypeHealthPolicies": z.record(
    z.string(),
    ServiceTypeHealthPolicyInput.nullable(),
  ).describe(
    "The map with service type health policy per service type name. The map is empty by default.",
  ).nullish(),
});

const ClusterHealthPolicyInput = z.object({
  "maxPercentUnhealthyNodes": z.number().int().describe(
    "The maximum allowed percentage of unhealthy nodes before reporting an error. For example, to allow 10% of nodes to be unhealthy, this value would be 10.\n\nThe percentage represents the maximum tolerated percentage of nodes that can be unhealthy before the cluster is considered in error.\nIf the percentage is respected but there is at least one unhealthy node, the health is evaluated as Warning.\nThe percentage is calculated by dividing the number of unhealthy nodes over the total number of nodes in the cluster.\nThe computation rounds up to tolerate one failure on small numbers of nodes. Default percentage is zero.\n\nIn large clusters, some nodes will always be down or out for repairs, so this percentage should be configured to tolerate that.",
  ).nullish(),
  "maxPercentUnhealthyApplications": z.number().int().describe(
    "The maximum allowed percentage of unhealthy applications before reporting an error. For example, to allow 10% of applications to be unhealthy, this value would be 10.\n\nThe percentage represents the maximum tolerated percentage of applications that can be unhealthy before the cluster is considered in error.\nIf the percentage is respected but there is at least one unhealthy application, the health is evaluated as Warning.\nThis is calculated by dividing the number of unhealthy applications over the total number of application instances in the cluster, excluding applications of application types that are included in the ApplicationTypeHealthPolicyMap.\nThe computation rounds up to tolerate one failure on small numbers of applications. Default percentage is zero.",
  ).nullish(),
  "applicationHealthPolicies": z.record(
    z.string(),
    ApplicationHealthPolicyInput.nullable(),
  ).describe(
    "Defines the application health policy map used to evaluate the health of an application or one of its children entities.",
  ).nullish(),
});

const ServiceTypeDeltaHealthPolicyInput = z.object({
  "maxPercentDeltaUnhealthyServices": z.number().int().describe(
    "The maximum allowed percentage of services health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the services at the beginning of upgrade and the state of the services at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion to make sure the global state of the cluster is within tolerated limits.",
  ).nullish(),
});

const ApplicationDeltaHealthPolicyInput = z.object({
  "defaultServiceTypeDeltaHealthPolicy": ServiceTypeDeltaHealthPolicyInput
    .describe(
      "The delta health policy used by default to evaluate the health of a service type when upgrading the cluster.",
    ).nullish(),
  "serviceTypeDeltaHealthPolicies": z.record(
    z.string(),
    ServiceTypeDeltaHealthPolicyInput.nullable(),
  ).describe(
    "The map with service type delta health policy per service type name. The map is empty by default.",
  ).nullish(),
});

const ClusterUpgradeDeltaHealthPolicyInput = z.object({
  "maxPercentDeltaUnhealthyNodes": z.number().int().describe(
    "The maximum allowed percentage of nodes health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the nodes at the beginning of upgrade and the state of the nodes at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion to make sure the global state of the cluster is within tolerated limits.",
  ),
  "maxPercentUpgradeDomainDeltaUnhealthyNodes": z.number().int().describe(
    "The maximum allowed percentage of upgrade domain nodes health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the upgrade domain nodes at the beginning of upgrade and the state of the upgrade domain nodes at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion for all completed upgrade domains to make sure the state of the upgrade domains is within tolerated limits.",
  ),
  "maxPercentDeltaUnhealthyApplications": z.number().int().describe(
    "The maximum allowed percentage of applications health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the applications at the beginning of upgrade and the state of the applications at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion to make sure the global state of the cluster is within tolerated limits. System services are not included in this.",
  ),
  "applicationDeltaHealthPolicies": z.record(
    z.string(),
    ApplicationDeltaHealthPolicyInput.nullable(),
  ).describe(
    "Defines the application delta health policy map used to evaluate the health of an application or one of its child entities when upgrading the cluster.",
  ).nullish(),
});

const ClusterUpgradePolicyInput = z.object({
  "forceRestart": z.boolean().describe(
    "If true, then processes are forcefully restarted during upgrade even when the code version has not changed (the upgrade only changes configuration or data).",
  ).nullish(),
  "upgradeReplicaSetCheckTimeout": z.string().describe(
    "The maximum amount of time to block processing of an upgrade domain and prevent loss of availability when there are unexpected issues. When this timeout expires, processing of the upgrade domain will proceed regardless of availability loss issues. The timeout is reset at the start of each upgrade domain. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ),
  "healthCheckWaitDuration": z.string().describe(
    "The length of time to wait after completing an upgrade domain before performing health checks. The duration can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ),
  "healthCheckStableDuration": z.string().describe(
    "The amount of time that the application or cluster must remain healthy before the upgrade proceeds to the next upgrade domain. The duration can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ),
  "healthCheckRetryTimeout": z.string().describe(
    "The amount of time to retry health evaluation when the application or cluster is unhealthy before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ),
  "upgradeTimeout": z.string().describe(
    "The amount of time the overall upgrade has to complete before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ),
  "upgradeDomainTimeout": z.string().describe(
    "The amount of time each upgrade domain has to complete before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ),
  "healthPolicy": ClusterHealthPolicyInput.describe(
    "The cluster health policy used when upgrading the cluster.",
  ),
  "deltaHealthPolicy": ClusterUpgradeDeltaHealthPolicyInput.describe(
    "The cluster delta health policy used when upgrading the cluster.",
  ).nullish(),
});

const ApplicationTypeVersionsCleanupPolicyInput = z.object({
  "maxUnusedVersionsToKeep": z.number().int().describe(
    "Number of unused versions per application type to keep.",
  ),
});

const NotificationTargetInput = z.object({
  "notificationChannel": z.string().describe(
    "The notification channel indicates the type of receivers subscribed to the notification, either user or subscription. Known values: EmailUser, EmailSubscription.",
  ),
  "receivers": z.array(z.string()).describe(
    "List of targets that subscribe to the notification.",
  ),
});

const NotificationInput = z.object({
  "isEnabled": z.boolean().describe(
    "Indicates if the notification is enabled.",
  ),
  "notificationCategory": z.string().describe(
    "The category of notification. Known values: WaveProgress.",
  ),
  "notificationLevel": z.string().describe(
    "The level of notification. Known values: Critical, All.",
  ),
  "notificationTargets": z.array(NotificationTargetInput).describe(
    "List of targets that subscribe to the notification.",
  ),
});

const ClusterPropertiesInput = z.object({
  "addOnFeatures": z.array(z.string()).describe(
    "The list of add-on features to enable in the cluster.",
  ).nullish(),
  "azureActiveDirectory": AzureActiveDirectoryInput.describe(
    "The AAD authentication settings of the cluster.",
  ).nullish(),
  "certificate": CertificateDescriptionInput.describe(
    "The certificate to use for securing the cluster. The certificate provided will be used for node to node security within the cluster, SSL certificate for cluster management endpoint and default admin client.",
  ).nullish(),
  "certificateCommonNames": ServerCertificateCommonNamesInput.describe(
    "Describes a list of server certificates referenced by common name that are used to secure the cluster.",
  ).nullish(),
  "clientCertificateCommonNames": z.array(ClientCertificateCommonNameInput)
    .describe(
      "The list of client certificates referenced by common name that are allowed to manage the cluster.",
    ).nullish(),
  "clientCertificateThumbprints": z.array(ClientCertificateThumbprintInput)
    .describe(
      "The list of client certificates referenced by thumbprint that are allowed to manage the cluster.",
    ).nullish(),
  "clusterCodeVersion": z.string().describe(
    "The Service Fabric runtime version of the cluster. This property can only by set the user when **upgradeMode** is set to 'Manual'. To get list of available Service Fabric versions for new clusters use [ClusterVersion API](https://learn.microsoft.com/rest/api/servicefabric/cluster-versions/list). To get the list of available version for existing clusters use **availableClusterVersions**.",
  ).nullish(),
  "diagnosticsStorageAccountConfig": DiagnosticsStorageAccountConfigInput
    .describe(
      "The storage account information for storing Service Fabric diagnostic logs.",
    ).nullish(),
  "eventStoreServiceEnabled": z.boolean().describe(
    "Indicates if the event store service is enabled.",
  ).nullish(),
  "fabricSettings": z.array(SettingsSectionDescriptionInput).describe(
    "The list of custom fabric settings to configure the cluster.",
  ).nullish(),
  "managementEndpoint": z.string().describe(
    "The http management endpoint of the cluster.",
  ),
  "nodeTypes": z.array(NodeTypeDescriptionInput).describe(
    "The list of node types in the cluster.",
  ),
  "reliabilityLevel": z.string().describe(
    "The reliability level sets the replica set size of system services. Learn about [ReliabilityLevel](https://docs.microsoft.com/azure/service-fabric/service-fabric-cluster-capacity).\n\n- None - Run the System services with a target replica set count of 1. This should only be used for test clusters.\n- Bronze - Run the System services with a target replica set count of 3. This should only be used for test clusters.\n- Silver - Run the System services with a target replica set count of 5.\n- Gold - Run the System services with a target replica set count of 7.\n- Platinum - Run the System services with a target replica set count of 9. Known values: None, Bronze, Silver, Gold, Platinum.",
  ).nullish(),
  "reverseProxyCertificate": CertificateDescriptionInput.describe(
    "The server certificate used by reverse proxy.",
  ).nullish(),
  "reverseProxyCertificateCommonNames": ServerCertificateCommonNamesInput
    .describe(
      "Describes a list of server certificates referenced by common name that are used to secure the cluster.",
    ).nullish(),
  "upgradeDescription": ClusterUpgradePolicyInput.describe(
    "The policy to use when upgrading the cluster.",
  ).nullish(),
  "upgradeMode": z.string().describe(
    "The upgrade mode of the cluster when new Service Fabric runtime version is available. Known values: Automatic, Manual.",
  ).nullish(),
  "applicationTypeVersionsCleanupPolicy":
    ApplicationTypeVersionsCleanupPolicyInput.describe(
      "The policy used to clean up unused versions.",
    ).nullish(),
  "vmImage": z.string().describe(
    "The VM image VMSS has been configured with. Generic names such as Windows or Linux can be used.",
  ).nullish(),
  "sfZonalUpgradeMode": z.string().describe(
    "This property controls the logical grouping of VMs in upgrade domains (UDs). This property can't be modified if a node type with multiple Availability Zones is already present in the cluster. Known values: Parallel, Hierarchical.",
  ).nullish(),
  "vmssZonalUpgradeMode": z.string().describe(
    "This property defines the upgrade mode for the virtual machine scale set, it is mandatory if a node type with multiple Availability Zones is added. Known values: Parallel, Hierarchical.",
  ).nullish(),
  "infrastructureServiceManager": z.boolean().describe(
    "Indicates if infrastructure service manager is enabled.",
  ).nullish(),
  "upgradeWave": z.string().describe(
    "Indicates when new cluster runtime version upgrades will be applied after they are released. By default is Wave0. Only applies when **upgradeMode** is set to 'Automatic'. Known values: Wave0, Wave1, Wave2.",
  ).nullish(),
  "upgradePauseStartTimestampUtc": z.string().describe(
    "Indicates the start date and time to pause automatic runtime version upgrades on the cluster for an specific period of time on the cluster (UTC).",
  ).nullish(),
  "upgradePauseEndTimestampUtc": z.string().describe(
    "Indicates the end date and time to pause automatic runtime version upgrades on the cluster for an specific period of time on the cluster (UTC).",
  ).nullish(),
  "waveUpgradePaused": z.boolean().describe(
    "Boolean to pause automatic runtime version upgrades to the cluster.",
  ).nullish(),
  "notifications": z.array(NotificationInput).describe(
    "Indicates a list of notification channels for cluster events.",
  ).nullish(),
  "enableHttpGatewayExclusiveAuthMode": z.boolean().describe(
    "If true, token-based authentication is not allowed on the HttpGatewayEndpoint. This is required to support TLS versions 1.3 and above. If token-based authentication is used, HttpGatewayTokenAuthEndpointPort must be defined.",
  ).nullish(),
});

const AzureActiveDirectoryCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "clusterApplication": z.string().nullish(),
  "clientApplication": z.string().nullish(),
});

const CertificateDescriptionCreate: z.ZodType = z.object({
  "thumbprint": z.string().nullish(),
  "thumbprintSecondary": z.string().nullish(),
  "x509StoreName": z.string().nullish(),
});

const ServerCertificateCommonNameCreate: z.ZodType = z.object({
  "certificateCommonName": z.string().nullish(),
  "certificateIssuerThumbprint": z.string().nullish(),
});

const ServerCertificateCommonNamesCreate: z.ZodType = z.object({
  "commonNames": z.array(ServerCertificateCommonNameCreate).nullish(),
  "x509StoreName": z.string().nullish(),
});

const ClientCertificateCommonNameCreate: z.ZodType = z.object({
  "isAdmin": z.boolean().nullish(),
  "certificateCommonName": z.string().nullish(),
  "certificateIssuerThumbprint": z.string().nullish(),
});

const ClientCertificateThumbprintCreate: z.ZodType = z.object({
  "isAdmin": z.boolean().nullish(),
  "certificateThumbprint": z.string().nullish(),
});

const DiagnosticsStorageAccountConfigCreate: z.ZodType = z.object({
  "storageAccountName": z.string().nullish(),
  "protectedAccountKeyName": z.string().nullish(),
  "protectedAccountKeyName2": z.string().nullish(),
  "blobEndpoint": z.string().nullish(),
  "queueEndpoint": z.string().nullish(),
  "tableEndpoint": z.string().nullish(),
});

const SettingsParameterDescriptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const SettingsSectionDescriptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "parameters": z.array(SettingsParameterDescriptionCreate).nullish(),
});

const EndpointRangeDescriptionCreate: z.ZodType = z.object({
  "startPort": z.number().int().nullish(),
  "endPort": z.number().int().nullish(),
});

const NodeTypeDescriptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "placementProperties": z.record(z.string(), z.string().nullable()).nullish(),
  "capacities": z.record(z.string(), z.string().nullable()).nullish(),
  "clientConnectionEndpointPort": z.number().int().nullish(),
  "httpGatewayEndpointPort": z.number().int().nullish(),
  "durabilityLevel": z.string().nullish(),
  "applicationPorts": EndpointRangeDescriptionCreate.nullish(),
  "ephemeralPorts": EndpointRangeDescriptionCreate.nullish(),
  "isPrimary": z.boolean().nullish(),
  "vmInstanceCount": z.number().int().nullish(),
  "reverseProxyEndpointPort": z.number().int().nullish(),
  "isStateless": z.boolean().nullish(),
  "multipleAvailabilityZones": z.boolean().nullish(),
  "httpGatewayTokenAuthEndpointPort": z.number().int().nullish(),
});

const ServiceTypeHealthPolicyCreate: z.ZodType = z.object({
  "maxPercentUnhealthyServices": z.number().int().nullish(),
});

const ApplicationHealthPolicyCreate: z.ZodType = z.object({
  "defaultServiceTypeHealthPolicy": ServiceTypeHealthPolicyCreate.nullish(),
  "serviceTypeHealthPolicies": z.record(
    z.string(),
    ServiceTypeHealthPolicyCreate.nullable(),
  ).nullish(),
});

const ClusterHealthPolicyCreate: z.ZodType = z.object({
  "maxPercentUnhealthyNodes": z.number().int().nullish(),
  "maxPercentUnhealthyApplications": z.number().int().nullish(),
  "applicationHealthPolicies": z.record(
    z.string(),
    ApplicationHealthPolicyCreate.nullable(),
  ).nullish(),
});

const ServiceTypeDeltaHealthPolicyCreate: z.ZodType = z.object({
  "maxPercentDeltaUnhealthyServices": z.number().int().nullish(),
});

const ApplicationDeltaHealthPolicyCreate: z.ZodType = z.object({
  "defaultServiceTypeDeltaHealthPolicy": ServiceTypeDeltaHealthPolicyCreate
    .nullish(),
  "serviceTypeDeltaHealthPolicies": z.record(
    z.string(),
    ServiceTypeDeltaHealthPolicyCreate.nullable(),
  ).nullish(),
});

const ClusterUpgradeDeltaHealthPolicyCreate: z.ZodType = z.object({
  "maxPercentDeltaUnhealthyNodes": z.number().int().nullish(),
  "maxPercentUpgradeDomainDeltaUnhealthyNodes": z.number().int().nullish(),
  "maxPercentDeltaUnhealthyApplications": z.number().int().nullish(),
  "applicationDeltaHealthPolicies": z.record(
    z.string(),
    ApplicationDeltaHealthPolicyCreate.nullable(),
  ).nullish(),
});

const ClusterUpgradePolicyCreate: z.ZodType = z.object({
  "forceRestart": z.boolean().nullish(),
  "upgradeReplicaSetCheckTimeout": z.string().nullish(),
  "healthCheckWaitDuration": z.string().nullish(),
  "healthCheckStableDuration": z.string().nullish(),
  "healthCheckRetryTimeout": z.string().nullish(),
  "upgradeTimeout": z.string().nullish(),
  "upgradeDomainTimeout": z.string().nullish(),
  "healthPolicy": ClusterHealthPolicyCreate.nullish(),
  "deltaHealthPolicy": ClusterUpgradeDeltaHealthPolicyCreate.nullish(),
});

const ApplicationTypeVersionsCleanupPolicyCreate: z.ZodType = z.object({
  "maxUnusedVersionsToKeep": z.number().int().nullish(),
});

const NotificationTargetCreate: z.ZodType = z.object({
  "notificationChannel": z.string().nullish(),
  "receivers": z.array(z.string()).nullish(),
});

const NotificationCreate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
  "notificationCategory": z.string().nullish(),
  "notificationLevel": z.string().nullish(),
  "notificationTargets": z.array(NotificationTargetCreate).nullish(),
});

const ClusterPropertiesCreate: z.ZodType = z.object({
  "addOnFeatures": z.array(z.string()).nullish(),
  "azureActiveDirectory": AzureActiveDirectoryCreate.nullish(),
  "certificate": CertificateDescriptionCreate.nullish(),
  "certificateCommonNames": ServerCertificateCommonNamesCreate.nullish(),
  "clientCertificateCommonNames": z.array(ClientCertificateCommonNameCreate)
    .nullish(),
  "clientCertificateThumbprints": z.array(ClientCertificateThumbprintCreate)
    .nullish(),
  "clusterCodeVersion": z.string().nullish(),
  "diagnosticsStorageAccountConfig": DiagnosticsStorageAccountConfigCreate
    .nullish(),
  "eventStoreServiceEnabled": z.boolean().nullish(),
  "fabricSettings": z.array(SettingsSectionDescriptionCreate).nullish(),
  "managementEndpoint": z.string().nullish(),
  "nodeTypes": z.array(NodeTypeDescriptionCreate).nullish(),
  "reliabilityLevel": z.string().nullish(),
  "reverseProxyCertificate": CertificateDescriptionCreate.nullish(),
  "reverseProxyCertificateCommonNames": ServerCertificateCommonNamesCreate
    .nullish(),
  "upgradeDescription": ClusterUpgradePolicyCreate.nullish(),
  "upgradeMode": z.string().nullish(),
  "applicationTypeVersionsCleanupPolicy":
    ApplicationTypeVersionsCleanupPolicyCreate.nullish(),
  "vmImage": z.string().nullish(),
  "sfZonalUpgradeMode": z.string().nullish(),
  "vmssZonalUpgradeMode": z.string().nullish(),
  "infrastructureServiceManager": z.boolean().nullish(),
  "upgradeWave": z.string().nullish(),
  "upgradePauseStartTimestampUtc": z.string().nullish(),
  "upgradePauseEndTimestampUtc": z.string().nullish(),
  "waveUpgradePaused": z.boolean().nullish(),
  "notifications": z.array(NotificationCreate).nullish(),
  "enableHttpGatewayExclusiveAuthMode": z.boolean().nullish(),
});

const CertificateDescriptionUpdate: z.ZodType = z.object({
  "thumbprint": z.string().nullish(),
  "thumbprintSecondary": z.string().nullish(),
  "x509StoreName": z.string().nullish(),
});

const ServerCertificateCommonNameUpdate: z.ZodType = z.object({
  "certificateCommonName": z.string().nullish(),
  "certificateIssuerThumbprint": z.string().nullish(),
});

const ServerCertificateCommonNamesUpdate: z.ZodType = z.object({
  "commonNames": z.array(ServerCertificateCommonNameUpdate).nullish(),
  "x509StoreName": z.string().nullish(),
});

const ClientCertificateCommonNameUpdate: z.ZodType = z.object({
  "isAdmin": z.boolean().nullish(),
  "certificateCommonName": z.string().nullish(),
  "certificateIssuerThumbprint": z.string().nullish(),
});

const ClientCertificateThumbprintUpdate: z.ZodType = z.object({
  "isAdmin": z.boolean().nullish(),
  "certificateThumbprint": z.string().nullish(),
});

const SettingsParameterDescriptionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const SettingsSectionDescriptionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "parameters": z.array(SettingsParameterDescriptionUpdate).nullish(),
});

const EndpointRangeDescriptionUpdate: z.ZodType = z.object({
  "startPort": z.number().int().nullish(),
  "endPort": z.number().int().nullish(),
});

const NodeTypeDescriptionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "placementProperties": z.record(z.string(), z.string().nullable()).nullish(),
  "capacities": z.record(z.string(), z.string().nullable()).nullish(),
  "clientConnectionEndpointPort": z.number().int().nullish(),
  "httpGatewayEndpointPort": z.number().int().nullish(),
  "durabilityLevel": z.string().nullish(),
  "applicationPorts": EndpointRangeDescriptionUpdate.nullish(),
  "ephemeralPorts": EndpointRangeDescriptionUpdate.nullish(),
  "isPrimary": z.boolean().nullish(),
  "vmInstanceCount": z.number().int().nullish(),
  "reverseProxyEndpointPort": z.number().int().nullish(),
  "isStateless": z.boolean().nullish(),
  "multipleAvailabilityZones": z.boolean().nullish(),
  "httpGatewayTokenAuthEndpointPort": z.number().int().nullish(),
});

const ServiceTypeHealthPolicyUpdate: z.ZodType = z.object({
  "maxPercentUnhealthyServices": z.number().int().nullish(),
});

const ApplicationHealthPolicyUpdate: z.ZodType = z.object({
  "defaultServiceTypeHealthPolicy": ServiceTypeHealthPolicyUpdate.nullish(),
  "serviceTypeHealthPolicies": z.record(
    z.string(),
    ServiceTypeHealthPolicyUpdate.nullable(),
  ).nullish(),
});

const ClusterHealthPolicyUpdate: z.ZodType = z.object({
  "maxPercentUnhealthyNodes": z.number().int().nullish(),
  "maxPercentUnhealthyApplications": z.number().int().nullish(),
  "applicationHealthPolicies": z.record(
    z.string(),
    ApplicationHealthPolicyUpdate.nullable(),
  ).nullish(),
});

const ServiceTypeDeltaHealthPolicyUpdate: z.ZodType = z.object({
  "maxPercentDeltaUnhealthyServices": z.number().int().nullish(),
});

const ApplicationDeltaHealthPolicyUpdate: z.ZodType = z.object({
  "defaultServiceTypeDeltaHealthPolicy": ServiceTypeDeltaHealthPolicyUpdate
    .nullish(),
  "serviceTypeDeltaHealthPolicies": z.record(
    z.string(),
    ServiceTypeDeltaHealthPolicyUpdate.nullable(),
  ).nullish(),
});

const ClusterUpgradeDeltaHealthPolicyUpdate: z.ZodType = z.object({
  "maxPercentDeltaUnhealthyNodes": z.number().int().nullish(),
  "maxPercentUpgradeDomainDeltaUnhealthyNodes": z.number().int().nullish(),
  "maxPercentDeltaUnhealthyApplications": z.number().int().nullish(),
  "applicationDeltaHealthPolicies": z.record(
    z.string(),
    ApplicationDeltaHealthPolicyUpdate.nullable(),
  ).nullish(),
});

const ClusterUpgradePolicyUpdate: z.ZodType = z.object({
  "forceRestart": z.boolean().nullish(),
  "upgradeReplicaSetCheckTimeout": z.string().nullish(),
  "healthCheckWaitDuration": z.string().nullish(),
  "healthCheckStableDuration": z.string().nullish(),
  "healthCheckRetryTimeout": z.string().nullish(),
  "upgradeTimeout": z.string().nullish(),
  "upgradeDomainTimeout": z.string().nullish(),
  "healthPolicy": ClusterHealthPolicyUpdate.nullish(),
  "deltaHealthPolicy": ClusterUpgradeDeltaHealthPolicyUpdate.nullish(),
});

const ApplicationTypeVersionsCleanupPolicyUpdate: z.ZodType = z.object({
  "maxUnusedVersionsToKeep": z.number().int().nullish(),
});

const NotificationTargetUpdate: z.ZodType = z.object({
  "notificationChannel": z.string().nullish(),
  "receivers": z.array(z.string()).nullish(),
});

const NotificationUpdate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
  "notificationCategory": z.string().nullish(),
  "notificationLevel": z.string().nullish(),
  "notificationTargets": z.array(NotificationTargetUpdate).nullish(),
});

const ClusterPropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "addOnFeatures": z.array(z.string()).nullish(),
  "certificate": CertificateDescriptionUpdate.nullish(),
  "certificateCommonNames": ServerCertificateCommonNamesUpdate.nullish(),
  "clientCertificateCommonNames": z.array(ClientCertificateCommonNameUpdate)
    .nullish(),
  "clientCertificateThumbprints": z.array(ClientCertificateThumbprintUpdate)
    .nullish(),
  "clusterCodeVersion": z.string().nullish(),
  "eventStoreServiceEnabled": z.boolean().nullish(),
  "fabricSettings": z.array(SettingsSectionDescriptionUpdate).nullish(),
  "nodeTypes": z.array(NodeTypeDescriptionUpdate).nullish(),
  "reliabilityLevel": z.string().nullish(),
  "reverseProxyCertificate": CertificateDescriptionUpdate.nullish(),
  "upgradeDescription": ClusterUpgradePolicyUpdate.nullish(),
  "applicationTypeVersionsCleanupPolicy":
    ApplicationTypeVersionsCleanupPolicyUpdate.nullish(),
  "upgradeMode": z.string().nullish(),
  "sfZonalUpgradeMode": z.string().nullish(),
  "vmssZonalUpgradeMode": z.string().nullish(),
  "infrastructureServiceManager": z.boolean().nullish(),
  "upgradeWave": z.string().nullish(),
  "upgradePauseStartTimestampUtc": z.string().nullish(),
  "upgradePauseEndTimestampUtc": z.string().nullish(),
  "waveUpgradePaused": z.boolean().nullish(),
  "notifications": z.array(NotificationUpdate).nullish(),
  "enableHttpGatewayExclusiveAuthMode": z.boolean().nullish(),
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

const ClusterVersionDetails = z.looseObject({
  "codeVersion": z.string().describe(
    "The Service Fabric runtime version of the cluster.",
  ).nullish(),
  "supportExpiryUtc": z.string().describe(
    "The date of expiry of support of the version.",
  ).nullish(),
  "environment": z.string().describe(
    "Indicates if this version is for Windows or Linux operating system.",
  ).nullish(),
});

const AzureActiveDirectory = z.looseObject({
  "tenantId": z.string().describe("Azure active directory tenant id.")
    .nullish(),
  "clusterApplication": z.string().describe(
    "Azure active directory cluster application id.",
  ).nullish(),
  "clientApplication": z.string().describe(
    "Azure active directory client application id.",
  ).nullish(),
});

const CertificateDescription = z.looseObject({
  "thumbprint": z.string().describe("Thumbprint of the primary certificate.")
    .nullish(),
  "thumbprintSecondary": z.string().describe(
    "Thumbprint of the secondary certificate.",
  ).nullish(),
  "x509StoreName": z.string().describe("The local certificate store location.")
    .nullish(),
});

const ServerCertificateCommonName = z.looseObject({
  "certificateCommonName": z.string().describe(
    "The common name of the server certificate.",
  ).nullish(),
  "certificateIssuerThumbprint": z.string().describe(
    "The issuer thumbprint of the server certificate.",
  ).nullish(),
});

const ServerCertificateCommonNames = z.looseObject({
  "commonNames": z.array(ServerCertificateCommonName).describe(
    "The list of server certificates referenced by common name that are used to secure the cluster.",
  ).nullish(),
  "x509StoreName": z.string().describe("The local certificate store location.")
    .nullish(),
});

const ClientCertificateCommonName = z.looseObject({
  "isAdmin": z.boolean().describe(
    "Indicates if the client certificate has admin access to the cluster. Non admin clients can perform only read only operations on the cluster.",
  ).nullish(),
  "certificateCommonName": z.string().describe(
    "The common name of the client certificate.",
  ).nullish(),
  "certificateIssuerThumbprint": z.string().describe(
    "The issuer thumbprint of the client certificate.",
  ).nullish(),
});

const ClientCertificateThumbprint = z.looseObject({
  "isAdmin": z.boolean().describe(
    "Indicates if the client certificate has admin access to the cluster. Non admin clients can perform only read only operations on the cluster.",
  ).nullish(),
  "certificateThumbprint": z.string().describe(
    "The thumbprint of the client certificate.",
  ).nullish(),
});

const DiagnosticsStorageAccountConfig = z.looseObject({
  "storageAccountName": z.string().describe("The Azure storage account name.")
    .nullish(),
  "protectedAccountKeyName": z.string().describe(
    "The protected diagnostics storage key name.",
  ).nullish(),
  "protectedAccountKeyName2": z.string().describe(
    "The secondary protected diagnostics storage key name. If one of the storage account keys is rotated the cluster will fallback to using the other.",
  ).nullish(),
  "blobEndpoint": z.string().describe(
    "The blob endpoint of the azure storage account.",
  ).nullish(),
  "queueEndpoint": z.string().describe(
    "The queue endpoint of the azure storage account.",
  ).nullish(),
  "tableEndpoint": z.string().describe(
    "The table endpoint of the azure storage account.",
  ).nullish(),
});

const SettingsParameterDescription = z.looseObject({
  "name": z.string().describe("The parameter name of fabric setting.")
    .nullish(),
  "value": z.string().describe("The parameter value of fabric setting.")
    .nullish(),
});

const SettingsSectionDescription = z.looseObject({
  "name": z.string().describe("The section name of the fabric settings.")
    .nullish(),
  "parameters": z.array(SettingsParameterDescription).describe(
    "The collection of parameters in the section.",
  ).nullish(),
});

const EndpointRangeDescription = z.looseObject({
  "startPort": z.number().int().describe("Starting port of a range of ports")
    .nullish(),
  "endPort": z.number().int().describe("End port of a range of ports")
    .nullish(),
});

const NodeTypeDescription = z.looseObject({
  "name": z.string().describe("The name of the node type.").nullish(),
  "placementProperties": z.record(z.string(), z.string().nullable()).describe(
    "The placement tags applied to nodes in the node type, which can be used to indicate where certain services (workload) should run.",
  ).nullish(),
  "capacities": z.record(z.string(), z.string().nullable()).describe(
    "The capacity tags applied to the nodes in the node type, the cluster resource manager uses these tags to understand how much resource a node has.",
  ).nullish(),
  "clientConnectionEndpointPort": z.number().int().describe(
    "The TCP cluster management endpoint port.",
  ).nullish(),
  "httpGatewayEndpointPort": z.number().int().describe(
    "The HTTP cluster management endpoint port.",
  ).nullish(),
  "durabilityLevel": z.string().describe(
    "The durability level of the node type. Learn about [DurabilityLevel](https://docs.microsoft.com/azure/service-fabric/service-fabric-cluster-capacity).\n\n- Bronze - No privileges. This is the default.\n- Silver - The infrastructure jobs can be paused for a duration of 10 minutes per UD.\n- Gold - The infrastructure jobs can be paused for a duration of 2 hours per UD. Gold durability can be enabled only on full node VM skus like D15_V2, G5 etc.",
  ).nullish(),
  "applicationPorts": EndpointRangeDescription.describe(
    "The range of ports from which cluster assigned port to Service Fabric applications.",
  ).nullish(),
  "ephemeralPorts": EndpointRangeDescription.describe(
    "The range of ephemeral ports that nodes in this node type should be configured with.",
  ).nullish(),
  "isPrimary": z.boolean().describe(
    "The node type on which system services will run. Only one node type should be marked as primary. Primary node type cannot be deleted or changed for existing clusters.",
  ).nullish(),
  "vmInstanceCount": z.number().int().describe(
    "VMInstanceCount should be 1 to n, where n indicates the number of VM instances corresponding to this nodeType. VMInstanceCount = 0 can be done only in these scenarios: NodeType is a secondary nodeType. Durability = Bronze or Durability >= Bronze and InfrastructureServiceManager = true. If VMInstanceCount = 0, implies the VMs for this nodeType will not be used for the initial cluster size computation.",
  ).nullish(),
  "reverseProxyEndpointPort": z.number().int().describe(
    "The endpoint used by reverse proxy.",
  ).nullish(),
  "isStateless": z.boolean().describe(
    "Indicates if the node type can only host Stateless workloads.",
  ).nullish(),
  "multipleAvailabilityZones": z.boolean().describe(
    "Indicates if the node type is enabled to support multiple zones.",
  ).nullish(),
  "httpGatewayTokenAuthEndpointPort": z.number().int().describe(
    "The port used for token-auth based HTTPS connections to the cluster. Cannot be set to the same port as HttpGatewayEndpoint.",
  ).nullish(),
});

const ServiceTypeHealthPolicy = z.looseObject({
  "maxPercentUnhealthyServices": z.number().int().describe(
    "The maximum percentage of services allowed to be unhealthy before your application is considered in error.",
  ).nullish(),
});

const ApplicationHealthPolicy = z.looseObject({
  "defaultServiceTypeHealthPolicy": ServiceTypeHealthPolicy.describe(
    "The health policy used by default to evaluate the health of a service type.",
  ).nullish(),
  "serviceTypeHealthPolicies": z.record(
    z.string(),
    ServiceTypeHealthPolicy.nullable(),
  ).describe(
    "The map with service type health policy per service type name. The map is empty by default.",
  ).nullish(),
});

const ClusterHealthPolicy = z.looseObject({
  "maxPercentUnhealthyNodes": z.number().int().describe(
    "The maximum allowed percentage of unhealthy nodes before reporting an error. For example, to allow 10% of nodes to be unhealthy, this value would be 10.\n\nThe percentage represents the maximum tolerated percentage of nodes that can be unhealthy before the cluster is considered in error.\nIf the percentage is respected but there is at least one unhealthy node, the health is evaluated as Warning.\nThe percentage is calculated by dividing the number of unhealthy nodes over the total number of nodes in the cluster.\nThe computation rounds up to tolerate one failure on small numbers of nodes. Default percentage is zero.\n\nIn large clusters, some nodes will always be down or out for repairs, so this percentage should be configured to tolerate that.",
  ).nullish(),
  "maxPercentUnhealthyApplications": z.number().int().describe(
    "The maximum allowed percentage of unhealthy applications before reporting an error. For example, to allow 10% of applications to be unhealthy, this value would be 10.\n\nThe percentage represents the maximum tolerated percentage of applications that can be unhealthy before the cluster is considered in error.\nIf the percentage is respected but there is at least one unhealthy application, the health is evaluated as Warning.\nThis is calculated by dividing the number of unhealthy applications over the total number of application instances in the cluster, excluding applications of application types that are included in the ApplicationTypeHealthPolicyMap.\nThe computation rounds up to tolerate one failure on small numbers of applications. Default percentage is zero.",
  ).nullish(),
  "applicationHealthPolicies": z.record(
    z.string(),
    ApplicationHealthPolicy.nullable(),
  ).describe(
    "Defines the application health policy map used to evaluate the health of an application or one of its children entities.",
  ).nullish(),
});

const ServiceTypeDeltaHealthPolicy = z.looseObject({
  "maxPercentDeltaUnhealthyServices": z.number().int().describe(
    "The maximum allowed percentage of services health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the services at the beginning of upgrade and the state of the services at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion to make sure the global state of the cluster is within tolerated limits.",
  ).nullish(),
});

const ApplicationDeltaHealthPolicy = z.looseObject({
  "defaultServiceTypeDeltaHealthPolicy": ServiceTypeDeltaHealthPolicy.describe(
    "The delta health policy used by default to evaluate the health of a service type when upgrading the cluster.",
  ).nullish(),
  "serviceTypeDeltaHealthPolicies": z.record(
    z.string(),
    ServiceTypeDeltaHealthPolicy.nullable(),
  ).describe(
    "The map with service type delta health policy per service type name. The map is empty by default.",
  ).nullish(),
});

const ClusterUpgradeDeltaHealthPolicy = z.looseObject({
  "maxPercentDeltaUnhealthyNodes": z.number().int().describe(
    "The maximum allowed percentage of nodes health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the nodes at the beginning of upgrade and the state of the nodes at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion to make sure the global state of the cluster is within tolerated limits.",
  ).nullish(),
  "maxPercentUpgradeDomainDeltaUnhealthyNodes": z.number().int().describe(
    "The maximum allowed percentage of upgrade domain nodes health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the upgrade domain nodes at the beginning of upgrade and the state of the upgrade domain nodes at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion for all completed upgrade domains to make sure the state of the upgrade domains is within tolerated limits.",
  ).nullish(),
  "maxPercentDeltaUnhealthyApplications": z.number().int().describe(
    "The maximum allowed percentage of applications health degradation allowed during cluster upgrades.\nThe delta is measured between the state of the applications at the beginning of upgrade and the state of the applications at the time of the health evaluation.\nThe check is performed after every upgrade domain upgrade completion to make sure the global state of the cluster is within tolerated limits. System services are not included in this.",
  ).nullish(),
  "applicationDeltaHealthPolicies": z.record(
    z.string(),
    ApplicationDeltaHealthPolicy.nullable(),
  ).describe(
    "Defines the application delta health policy map used to evaluate the health of an application or one of its child entities when upgrading the cluster.",
  ).nullish(),
});

const ClusterUpgradePolicy = z.looseObject({
  "forceRestart": z.boolean().describe(
    "If true, then processes are forcefully restarted during upgrade even when the code version has not changed (the upgrade only changes configuration or data).",
  ).nullish(),
  "upgradeReplicaSetCheckTimeout": z.string().describe(
    "The maximum amount of time to block processing of an upgrade domain and prevent loss of availability when there are unexpected issues. When this timeout expires, processing of the upgrade domain will proceed regardless of availability loss issues. The timeout is reset at the start of each upgrade domain. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ).nullish(),
  "healthCheckWaitDuration": z.string().describe(
    "The length of time to wait after completing an upgrade domain before performing health checks. The duration can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ).nullish(),
  "healthCheckStableDuration": z.string().describe(
    "The amount of time that the application or cluster must remain healthy before the upgrade proceeds to the next upgrade domain. The duration can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ).nullish(),
  "healthCheckRetryTimeout": z.string().describe(
    "The amount of time to retry health evaluation when the application or cluster is unhealthy before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ).nullish(),
  "upgradeTimeout": z.string().describe(
    "The amount of time the overall upgrade has to complete before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ).nullish(),
  "upgradeDomainTimeout": z.string().describe(
    "The amount of time each upgrade domain has to complete before the upgrade rolls back. The timeout can be in either hh:mm:ss or in d.hh:mm:ss.ms format.",
  ).nullish(),
  "healthPolicy": ClusterHealthPolicy.describe(
    "The cluster health policy used when upgrading the cluster.",
  ).nullish(),
  "deltaHealthPolicy": ClusterUpgradeDeltaHealthPolicy.describe(
    "The cluster delta health policy used when upgrading the cluster.",
  ).nullish(),
});

const ApplicationTypeVersionsCleanupPolicy = z.looseObject({
  "maxUnusedVersionsToKeep": z.number().int().describe(
    "Number of unused versions per application type to keep.",
  ).nullish(),
});

const NotificationTarget = z.looseObject({
  "notificationChannel": z.string().describe(
    "The notification channel indicates the type of receivers subscribed to the notification, either user or subscription.",
  ).nullish(),
  "receivers": z.array(z.string()).describe(
    "List of targets that subscribe to the notification.",
  ).nullish(),
});

const Notification = z.looseObject({
  "isEnabled": z.boolean().describe("Indicates if the notification is enabled.")
    .nullish(),
  "notificationCategory": z.string().describe("The category of notification.")
    .nullish(),
  "notificationLevel": z.string().describe("The level of notification.")
    .nullish(),
  "notificationTargets": z.array(NotificationTarget).describe(
    "List of targets that subscribe to the notification.",
  ).nullish(),
});

const ClusterProperties = z.looseObject({
  "addOnFeatures": z.array(z.string()).describe(
    "The list of add-on features to enable in the cluster.",
  ).nullish(),
  "availableClusterVersions": z.array(ClusterVersionDetails).describe(
    "The Service Fabric runtime versions available for this cluster.",
  ).nullish(),
  "azureActiveDirectory": AzureActiveDirectory.describe(
    "The AAD authentication settings of the cluster.",
  ).nullish(),
  "certificate": CertificateDescription.describe(
    "The certificate to use for securing the cluster. The certificate provided will be used for node to node security within the cluster, SSL certificate for cluster management endpoint and default admin client.",
  ).nullish(),
  "certificateCommonNames": ServerCertificateCommonNames.describe(
    "Describes a list of server certificates referenced by common name that are used to secure the cluster.",
  ).nullish(),
  "clientCertificateCommonNames": z.array(ClientCertificateCommonName).describe(
    "The list of client certificates referenced by common name that are allowed to manage the cluster.",
  ).nullish(),
  "clientCertificateThumbprints": z.array(ClientCertificateThumbprint).describe(
    "The list of client certificates referenced by thumbprint that are allowed to manage the cluster.",
  ).nullish(),
  "clusterCodeVersion": z.string().describe(
    "The Service Fabric runtime version of the cluster. This property can only by set the user when **upgradeMode** is set to 'Manual'. To get list of available Service Fabric versions for new clusters use [ClusterVersion API](https://learn.microsoft.com/rest/api/servicefabric/cluster-versions/list). To get the list of available version for existing clusters use **availableClusterVersions**.",
  ).nullish(),
  "clusterEndpoint": z.string().describe(
    "The Azure Resource Provider endpoint. A system service in the cluster connects to this  endpoint.",
  ).nullish(),
  "clusterId": z.string().describe(
    "A service generated unique identifier for the cluster resource.",
  ).nullish(),
  "clusterState": z.string().describe(
    "The current state of the cluster.\n\n- WaitingForNodes - Indicates that the cluster resource is created and the resource provider is waiting for Service Fabric VM extension to boot up and report to it.\n- Deploying - Indicates that the Service Fabric runtime is being installed on the VMs. Cluster resource will be in this state until the cluster boots up and system services are up.\n- BaselineUpgrade - Indicates that the cluster is upgrading to establishes the cluster version. This upgrade is automatically initiated when the cluster boots up for the first time.\n- UpdatingUserConfiguration - Indicates that the cluster is being upgraded with the user provided configuration.\n- UpdatingUserCertificate - Indicates that the cluster is being upgraded with the user provided certificate.\n- UpdatingInfrastructure - Indicates that the cluster is being upgraded with the latest Service Fabric runtime version. This happens only when the **upgradeMode** is set to 'Automatic'.\n- EnforcingClusterVersion - Indicates that cluster is on a different version than expected and the cluster is being upgraded to the expected version.\n- UpgradeServiceUnreachable - Indicates that the system service in the cluster is no longer polling the Resource Provider. Clusters in this state cannot be managed by the Resource Provider.\n- AutoScale - Indicates that the ReliabilityLevel of the cluster is being adjusted.\n- Ready - Indicates that the cluster is in a stable state.",
  ).nullish(),
  "diagnosticsStorageAccountConfig": DiagnosticsStorageAccountConfig.describe(
    "The storage account information for storing Service Fabric diagnostic logs.",
  ).nullish(),
  "eventStoreServiceEnabled": z.boolean().describe(
    "Indicates if the event store service is enabled.",
  ).nullish(),
  "fabricSettings": z.array(SettingsSectionDescription).describe(
    "The list of custom fabric settings to configure the cluster.",
  ).nullish(),
  "managementEndpoint": z.string().describe(
    "The http management endpoint of the cluster.",
  ).nullish(),
  "nodeTypes": z.array(NodeTypeDescription).describe(
    "The list of node types in the cluster.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the cluster resource.",
  ).nullish(),
  "reliabilityLevel": z.string().describe(
    "The reliability level sets the replica set size of system services. Learn about [ReliabilityLevel](https://docs.microsoft.com/azure/service-fabric/service-fabric-cluster-capacity).\n\n- None - Run the System services with a target replica set count of 1. This should only be used for test clusters.\n- Bronze - Run the System services with a target replica set count of 3. This should only be used for test clusters.\n- Silver - Run the System services with a target replica set count of 5.\n- Gold - Run the System services with a target replica set count of 7.\n- Platinum - Run the System services with a target replica set count of 9.",
  ).nullish(),
  "reverseProxyCertificate": CertificateDescription.describe(
    "The server certificate used by reverse proxy.",
  ).nullish(),
  "reverseProxyCertificateCommonNames": ServerCertificateCommonNames.describe(
    "Describes a list of server certificates referenced by common name that are used to secure the cluster.",
  ).nullish(),
  "upgradeDescription": ClusterUpgradePolicy.describe(
    "The policy to use when upgrading the cluster.",
  ).nullish(),
  "upgradeMode": z.string().describe(
    "The upgrade mode of the cluster when new Service Fabric runtime version is available.",
  ).nullish(),
  "applicationTypeVersionsCleanupPolicy": ApplicationTypeVersionsCleanupPolicy
    .describe("The policy used to clean up unused versions.").nullish(),
  "vmImage": z.string().describe(
    "The VM image VMSS has been configured with. Generic names such as Windows or Linux can be used.",
  ).nullish(),
  "sfZonalUpgradeMode": z.string().describe(
    "This property controls the logical grouping of VMs in upgrade domains (UDs). This property can't be modified if a node type with multiple Availability Zones is already present in the cluster.",
  ).nullish(),
  "vmssZonalUpgradeMode": z.string().describe(
    "This property defines the upgrade mode for the virtual machine scale set, it is mandatory if a node type with multiple Availability Zones is added.",
  ).nullish(),
  "infrastructureServiceManager": z.boolean().describe(
    "Indicates if infrastructure service manager is enabled.",
  ).nullish(),
  "upgradeWave": z.string().describe(
    "Indicates when new cluster runtime version upgrades will be applied after they are released. By default is Wave0. Only applies when **upgradeMode** is set to 'Automatic'.",
  ).nullish(),
  "upgradePauseStartTimestampUtc": z.string().describe(
    "Indicates the start date and time to pause automatic runtime version upgrades on the cluster for an specific period of time on the cluster (UTC).",
  ).nullish(),
  "upgradePauseEndTimestampUtc": z.string().describe(
    "Indicates the end date and time to pause automatic runtime version upgrades on the cluster for an specific period of time on the cluster (UTC).",
  ).nullish(),
  "waveUpgradePaused": z.boolean().describe(
    "Boolean to pause automatic runtime version upgrades to the cluster.",
  ).nullish(),
  "notifications": z.array(Notification).describe(
    "Indicates a list of notification channels for cluster events.",
  ).nullish(),
  "enableHttpGatewayExclusiveAuthMode": z.boolean().describe(
    "If true, token-based authentication is not allowed on the HttpGatewayEndpoint. This is required to support TLS versions 1.3 and above. If token-based authentication is used, HttpGatewayTokenAuthEndpointPort must be defined.",
  ).nullish(),
});

const Cluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cluster resource.").nullish(),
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
  "properties": ClusterProperties.describe("The cluster resource properties")
    .nullish(),
  "etag": z.string().describe("Azure resource etag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ClusterPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ClusterPropertiesUpdateParametersUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe(
    "Name of the cluster (path parameter clusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "addOnFeatures": z.array(z.string()).describe(
      "The list of add-on features to enable in the cluster.",
    ).nullish(),
    "azureActiveDirectory": AzureActiveDirectoryInput.describe(
      "The AAD authentication settings of the cluster.",
    ).nullish(),
    "certificate": CertificateDescriptionInput.describe(
      "The certificate to use for securing the cluster. The certificate provided will be used for node to node security within the cluster, SSL certificate for cluster management endpoint and default admin client.",
    ).nullish(),
    "certificateCommonNames": ServerCertificateCommonNamesInput.describe(
      "Describes a list of server certificates referenced by common name that are used to secure the cluster.",
    ).nullish(),
    "clientCertificateCommonNames": z.array(ClientCertificateCommonNameInput)
      .describe(
        "The list of client certificates referenced by common name that are allowed to manage the cluster.",
      ).nullish(),
    "clientCertificateThumbprints": z.array(ClientCertificateThumbprintInput)
      .describe(
        "The list of client certificates referenced by thumbprint that are allowed to manage the cluster.",
      ).nullish(),
    "clusterCodeVersion": z.string().describe(
      "The Service Fabric runtime version of the cluster. This property can only by set the user when **upgradeMode** is set to 'Manual'. To get list of available Service Fabric versions for new clusters use [ClusterVersion API](https://learn.microsoft.com/rest/api/servicefabric/cluster-versions/list). To get the list of available version for existing clusters use **availableClusterVersions**.",
    ).nullish(),
    "diagnosticsStorageAccountConfig": DiagnosticsStorageAccountConfigInput
      .describe(
        "The storage account information for storing Service Fabric diagnostic logs.",
      ).nullish(),
    "eventStoreServiceEnabled": z.boolean().describe(
      "Indicates if the event store service is enabled.",
    ).nullish(),
    "fabricSettings": z.array(SettingsSectionDescriptionInput).describe(
      "The list of custom fabric settings to configure the cluster.",
    ).nullish(),
    "managementEndpoint": z.string().describe(
      "The http management endpoint of the cluster.",
    ).nullish(),
    "nodeTypes": z.array(NodeTypeDescriptionInput).describe(
      "The list of node types in the cluster.",
    ).nullish(),
    "reliabilityLevel": z.string().describe(
      "The reliability level sets the replica set size of system services. Learn about [ReliabilityLevel](https://docs.microsoft.com/azure/service-fabric/service-fabric-cluster-capacity).\n\n- None - Run the System services with a target replica set count of 1. This should only be used for test clusters.\n- Bronze - Run the System services with a target replica set count of 3. This should only be used for test clusters.\n- Silver - Run the System services with a target replica set count of 5.\n- Gold - Run the System services with a target replica set count of 7.\n- Platinum - Run the System services with a target replica set count of 9. Known values: None, Bronze, Silver, Gold, Platinum.",
    ).nullish(),
    "reverseProxyCertificate": CertificateDescriptionInput.describe(
      "The server certificate used by reverse proxy.",
    ).nullish(),
    "reverseProxyCertificateCommonNames": ServerCertificateCommonNamesInput
      .describe(
        "Describes a list of server certificates referenced by common name that are used to secure the cluster.",
      ).nullish(),
    "upgradeDescription": ClusterUpgradePolicyInput.describe(
      "The policy to use when upgrading the cluster.",
    ).nullish(),
    "upgradeMode": z.string().describe(
      "The upgrade mode of the cluster when new Service Fabric runtime version is available. Known values: Automatic, Manual.",
    ).nullish(),
    "applicationTypeVersionsCleanupPolicy":
      ApplicationTypeVersionsCleanupPolicyInput.describe(
        "The policy used to clean up unused versions.",
      ).nullish(),
    "vmImage": z.string().describe(
      "The VM image VMSS has been configured with. Generic names such as Windows or Linux can be used.",
    ).nullish(),
    "sfZonalUpgradeMode": z.string().describe(
      "This property controls the logical grouping of VMs in upgrade domains (UDs). This property can't be modified if a node type with multiple Availability Zones is already present in the cluster. Known values: Parallel, Hierarchical.",
    ).nullish(),
    "vmssZonalUpgradeMode": z.string().describe(
      "This property defines the upgrade mode for the virtual machine scale set, it is mandatory if a node type with multiple Availability Zones is added. Known values: Parallel, Hierarchical.",
    ).nullish(),
    "infrastructureServiceManager": z.boolean().describe(
      "Indicates if infrastructure service manager is enabled.",
    ).nullish(),
    "upgradeWave": z.string().describe(
      "Indicates when new cluster runtime version upgrades will be applied after they are released. By default is Wave0. Only applies when **upgradeMode** is set to 'Automatic'. Known values: Wave0, Wave1, Wave2.",
    ).nullish(),
    "upgradePauseStartTimestampUtc": z.string().describe(
      "Indicates the start date and time to pause automatic runtime version upgrades on the cluster for an specific period of time on the cluster (UTC).",
    ).nullish(),
    "upgradePauseEndTimestampUtc": z.string().describe(
      "Indicates the end date and time to pause automatic runtime version upgrades on the cluster for an specific period of time on the cluster (UTC).",
    ).nullish(),
    "waveUpgradePaused": z.boolean().describe(
      "Boolean to pause automatic runtime version upgrades to the cluster.",
    ).nullish(),
    "notifications": z.array(NotificationInput).describe(
      "Indicates a list of notification channels for cluster events.",
    ).nullish(),
    "enableHttpGatewayExclusiveAuthMode": z.boolean().describe(
      "If true, token-based authentication is not allowed on the HttpGatewayEndpoint. This is required to support TLS versions 1.3 and above. If token-based authentication is used, HttpGatewayTokenAuthEndpointPort must be defined.",
    ).nullish(),
  }).describe("The cluster resource properties").nullish(),
});

/** Swamp extension model for Microsoft.ServiceFabric/clusters. Registered at `@swamp/azure/servicefabric/cluster`. */
export const model = {
  type: "@swamp/azure/servicefabric/cluster",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.ServiceFabric/clusters as last read from Azure",
      schema: Cluster,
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
      description: "A cluster found by list, named from its ARM ID",
      schema: Cluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster, or converge it to the definition (PUT is idempotent).",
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
        "Get a Service Fabric cluster resource created or in the process of being created in the specified resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update the configuration of a Service Fabric cluster resource with the specified name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a Service Fabric cluster resource with the specified name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
    "listUpgradableVersions": {
      description:
        "If a target is not provided, it will get the minimum and maximum versions available from the current cluster version. If a target is given, it will provide the required path to get from the current cluster version to the target version.",
      arguments: z.object({
        "targetVersion": z.string().describe("The target code version.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listUpgradableVersions"],
          "listUpgradableVersions",
          args,
          false,
        ),
    },
  },
};
