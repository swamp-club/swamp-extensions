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

// Auto-generated extension model for @swamp/azure/redhatopenshift/open-shift-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RedHatOpenShift/openShiftClusters.
 *
 * OpenShiftCluster represents an Azure Red Hat OpenShift cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/openShiftClusters/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-25",
      "2024-08-12-preview",
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
      "2022-04-01",
      "2021-09-01-preview",
      "2020-04-30",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/openShiftClusters/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-25",
      "2024-08-12-preview",
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
      "2022-04-01",
      "2021-09-01-preview",
      "2020-04-30",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/openShiftClusters/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-25",
      "2024-08-12-preview",
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
      "2022-04-01",
      "2021-09-01-preview",
      "2020-04-30",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/openShiftClusters/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-07-25",
      "2024-08-12-preview",
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
      "2022-04-01",
      "2021-09-01-preview",
      "2020-04-30",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/openShiftClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-25",
      "2024-08-12-preview",
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
      "2022-04-01",
      "2021-09-01-preview",
      "2020-04-30",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.RedHatOpenShift/openShiftClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-25",
      "2024-08-12-preview",
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
      "2022-04-01",
      "2021-09-01-preview",
      "2020-04-30",
    ],
  },
  "listAdminCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/openShiftClusters/{resourceName}/listAdminCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-25",
      "2024-08-12-preview",
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
      "2022-04-01",
      "2021-09-01-preview",
    ],
  },
  "listCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/openShiftClusters/{resourceName}/listCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-25",
      "2024-08-12-preview",
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
      "2022-04-01",
      "2021-09-01-preview",
      "2020-04-30",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RedHatOpenShift",
    "resourceType": "openShiftClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/openShiftClusters/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2025-07-25",
      "2024-08-12-preview",
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
      "2022-04-01",
      "2021-09-01-preview",
      "2020-04-30",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-25",
        null,
      ],
      [
        "properties.clusterProfile.fipsValidatedModules",
        "2022-04-01",
        null,
      ],
      [
        "properties.platformWorkloadIdentityProfile",
        "2025-07-25",
        null,
      ],
      [
        "properties.platformWorkloadIdentityProfile.upgradeableTo",
        "2025-07-25",
        null,
      ],
      [
        "properties.platformWorkloadIdentityProfile.platformWorkloadIdentities",
        "2025-07-25",
        null,
      ],
      [
        "properties.networkProfile.outboundType",
        "2023-04-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile",
        "2023-11-22",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.managedOutboundIps",
        "2023-11-22",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.managedOutboundIps.count",
        "2023-11-22",
        null,
      ],
      [
        "properties.networkProfile.preconfiguredNSG",
        "2023-09-04",
        null,
      ],
      [
        "properties.masterProfile.encryptionAtHost",
        "2022-04-01",
        null,
      ],
      [
        "properties.masterProfile.diskEncryptionSetId",
        "2022-04-01",
        null,
      ],
      [
        "properties.workerProfiles[].encryptionAtHost",
        "2022-04-01",
        null,
      ],
      [
        "properties.workerProfiles[].diskEncryptionSetId",
        "2022-04-01",
        null,
      ],
      [
        "identity",
        "2025-07-25",
        null,
      ],
      [
        "identity.type",
        "2025-07-25",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-07-25",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ClusterProfileInput = z.object({
  "pullSecret": z.string().meta({ sensitive: true }).describe(
    "The pull secret for the cluster.",
  ).nullish(),
  "domain": z.string().describe("The domain for the cluster.").nullish(),
  "version": z.string().describe("The version of the cluster.").nullish(),
  "resourceGroupId": z.string().describe(
    "The ID of the cluster resource group.",
  ).nullish(),
  "fipsValidatedModules": z.string().describe(
    "If FIPS validated crypto modules are used Known values: Disabled, Enabled.",
  ).nullish(),
});

const ConsoleProfileInput = z.object({});

const ServicePrincipalProfileInput = z.object({
  "clientId": z.string().describe("The client ID used for the cluster.")
    .nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The client secret used for the cluster.",
  ).nullish(),
});

const PlatformWorkloadIdentityInput = z.object({
  "resourceId": z.string().describe(
    "The resource ID of the PlatformWorkloadIdentity resource",
  ).nullish(),
});

const PlatformWorkloadIdentityProfileInput = z.object({
  "upgradeableTo": z.string().describe(
    "UpgradeableTo stores a single OpenShift version a workload identity cluster can be upgraded to",
  ).nullish(),
  "platformWorkloadIdentities": z.record(
    z.string(),
    PlatformWorkloadIdentityInput.nullable(),
  ).describe("Dictionary of <PlatformWorkloadIdentity>").nullish(),
});

const ManagedOutboundIPsInput = z.object({
  "count": z.number().int().describe(
    "Count represents the desired number of IPv4 outbound IPs created and managed by Azure for the cluster public load balancer.  Allowed values are in the range of 1 - 20.  The default value is 1.",
  ).nullish(),
});

const LoadBalancerProfileInput = z.object({
  "managedOutboundIps": ManagedOutboundIPsInput.describe(
    "The desired managed outbound IPs for the cluster public load balancer.",
  ).nullish(),
});

const NetworkProfileInput = z.object({
  "podCidr": z.string().describe("The CIDR used for OpenShift/Kubernetes Pods.")
    .nullish(),
  "serviceCidr": z.string().describe(
    "The CIDR used for OpenShift/Kubernetes Services.",
  ).nullish(),
  "outboundType": z.string().describe(
    "The OutboundType used for egress traffic. Known values: Loadbalancer, UserDefinedRouting.",
  ).nullish(),
  "loadBalancerProfile": LoadBalancerProfileInput.describe(
    "The cluster load balancer profile.",
  ).nullish(),
  "preconfiguredNSG": z.string().describe(
    "Specifies whether subnets are pre-attached with an NSG Known values: Disabled, Enabled.",
  ).nullish(),
});

const MasterProfileInput = z.object({
  "vmSize": z.string().describe("The size of the master VMs.").nullish(),
  "subnetId": z.string().describe("The Azure resource ID of the master subnet.")
    .nullish(),
  "encryptionAtHost": z.string().describe(
    "Whether master virtual machines are encrypted at host. Known values: Disabled, Enabled.",
  ).nullish(),
  "diskEncryptionSetId": z.string().describe(
    "The resource ID of an associated DiskEncryptionSet, if applicable.",
  ).nullish(),
});

const WorkerProfileInput = z.object({
  "name": z.string().describe("The worker profile name.").nullish(),
  "vmSize": z.string().describe("The size of the worker VMs.").nullish(),
  "diskSizeGB": z.number().int().describe("The disk size of the worker VMs.")
    .nullish(),
  "subnetId": z.string().describe("The Azure resource ID of the worker subnet.")
    .nullish(),
  "count": z.number().int().describe("The number of worker VMs.").nullish(),
  "encryptionAtHost": z.string().describe(
    "Whether master virtual machines are encrypted at host. Known values: Disabled, Enabled.",
  ).nullish(),
  "diskEncryptionSetId": z.string().describe(
    "The resource ID of an associated DiskEncryptionSet, if applicable.",
  ).nullish(),
});

const APIServerProfileInput = z.object({
  "visibility": z.string().describe(
    "API server visibility. Known values: Private, Public.",
  ).nullish(),
});

const IngressProfileInput = z.object({
  "name": z.string().describe("The ingress profile name.").nullish(),
  "visibility": z.string().describe(
    "Ingress visibility. Known values: Private, Public.",
  ).nullish(),
});

const OpenShiftClusterPropertiesInput = z.object({
  "provisioningState": z.string().describe(
    "The cluster provisioning state. Known values: AdminUpdating, Canceled, Creating, Deleting, Failed, Succeeded, Updating.",
  ).nullish(),
  "clusterProfile": ClusterProfileInput.describe("The cluster profile.")
    .nullish(),
  "consoleProfile": ConsoleProfileInput.describe("The console profile.")
    .nullish(),
  "servicePrincipalProfile": ServicePrincipalProfileInput.describe(
    "The cluster service principal profile.",
  ).nullish(),
  "platformWorkloadIdentityProfile": PlatformWorkloadIdentityProfileInput
    .describe("The workload identity profile.").nullish(),
  "networkProfile": NetworkProfileInput.describe("The cluster network profile.")
    .nullish(),
  "masterProfile": MasterProfileInput.describe("The cluster master profile.")
    .nullish(),
  "workerProfiles": z.array(WorkerProfileInput).describe(
    "The cluster worker profiles.",
  ).nullish(),
  "apiserverProfile": APIServerProfileInput.describe(
    "The cluster API server profile.",
  ).nullish(),
  "ingressProfiles": z.array(IngressProfileInput).describe(
    "The cluster ingress profiles.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const ClusterProfileCreate: z.ZodType = z.object({
  "pullSecret": z.string().nullish(),
  "domain": z.string().nullish(),
  "version": z.string().nullish(),
  "resourceGroupId": z.string().nullish(),
  "fipsValidatedModules": z.string().nullish(),
});

const ConsoleProfileCreate: z.ZodType = z.object({});

const ServicePrincipalProfileCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
});

const PlatformWorkloadIdentityCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const PlatformWorkloadIdentityProfileCreate: z.ZodType = z.object({
  "upgradeableTo": z.string().nullish(),
  "platformWorkloadIdentities": z.record(
    z.string(),
    PlatformWorkloadIdentityCreate.nullable(),
  ).nullish(),
});

const ManagedOutboundIPsCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
});

const LoadBalancerProfileCreate: z.ZodType = z.object({
  "managedOutboundIps": ManagedOutboundIPsCreate.nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "podCidr": z.string().nullish(),
  "serviceCidr": z.string().nullish(),
  "outboundType": z.string().nullish(),
  "loadBalancerProfile": LoadBalancerProfileCreate.nullish(),
  "preconfiguredNSG": z.string().nullish(),
});

const MasterProfileCreate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "encryptionAtHost": z.string().nullish(),
  "diskEncryptionSetId": z.string().nullish(),
});

const WorkerProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "vmSize": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "subnetId": z.string().nullish(),
  "count": z.number().int().nullish(),
  "encryptionAtHost": z.string().nullish(),
  "diskEncryptionSetId": z.string().nullish(),
});

const APIServerProfileCreate: z.ZodType = z.object({
  "visibility": z.string().nullish(),
});

const IngressProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "visibility": z.string().nullish(),
});

const OpenShiftClusterPropertiesCreate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "clusterProfile": ClusterProfileCreate.nullish(),
  "consoleProfile": ConsoleProfileCreate.nullish(),
  "servicePrincipalProfile": ServicePrincipalProfileCreate.nullish(),
  "platformWorkloadIdentityProfile": PlatformWorkloadIdentityProfileCreate
    .nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "masterProfile": MasterProfileCreate.nullish(),
  "workerProfiles": z.array(WorkerProfileCreate).nullish(),
  "apiserverProfile": APIServerProfileCreate.nullish(),
  "ingressProfiles": z.array(IngressProfileCreate).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const ClusterProfileUpdate: z.ZodType = z.object({
  "pullSecret": z.string().nullish(),
  "domain": z.string().nullish(),
  "version": z.string().nullish(),
  "resourceGroupId": z.string().nullish(),
  "fipsValidatedModules": z.string().nullish(),
});

const ConsoleProfileUpdate: z.ZodType = z.object({});

const ServicePrincipalProfileUpdate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
});

const PlatformWorkloadIdentityUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const PlatformWorkloadIdentityProfileUpdate: z.ZodType = z.object({
  "upgradeableTo": z.string().nullish(),
  "platformWorkloadIdentities": z.record(
    z.string(),
    PlatformWorkloadIdentityUpdate.nullable(),
  ).nullish(),
});

const ManagedOutboundIPsUpdate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
});

const LoadBalancerProfileUpdate: z.ZodType = z.object({
  "managedOutboundIps": ManagedOutboundIPsUpdate.nullish(),
});

const NetworkProfileUpdate: z.ZodType = z.object({
  "podCidr": z.string().nullish(),
  "serviceCidr": z.string().nullish(),
  "outboundType": z.string().nullish(),
  "loadBalancerProfile": LoadBalancerProfileUpdate.nullish(),
  "preconfiguredNSG": z.string().nullish(),
});

const MasterProfileUpdate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "encryptionAtHost": z.string().nullish(),
  "diskEncryptionSetId": z.string().nullish(),
});

const WorkerProfileUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "vmSize": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "subnetId": z.string().nullish(),
  "count": z.number().int().nullish(),
  "encryptionAtHost": z.string().nullish(),
  "diskEncryptionSetId": z.string().nullish(),
});

const APIServerProfileUpdate: z.ZodType = z.object({
  "visibility": z.string().nullish(),
});

const IngressProfileUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "visibility": z.string().nullish(),
});

const OpenShiftClusterPropertiesUpdate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "clusterProfile": ClusterProfileUpdate.nullish(),
  "consoleProfile": ConsoleProfileUpdate.nullish(),
  "servicePrincipalProfile": ServicePrincipalProfileUpdate.nullish(),
  "platformWorkloadIdentityProfile": PlatformWorkloadIdentityProfileUpdate
    .nullish(),
  "networkProfile": NetworkProfileUpdate.nullish(),
  "masterProfile": MasterProfileUpdate.nullish(),
  "workerProfiles": z.array(WorkerProfileUpdate).nullish(),
  "apiserverProfile": APIServerProfileUpdate.nullish(),
  "ingressProfiles": z.array(IngressProfileUpdate).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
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

const ClusterProfile = z.looseObject({
  "pullSecret": z.string().meta({ sensitive: true }).describe(
    "The pull secret for the cluster.",
  ).nullish(),
  "domain": z.string().describe("The domain for the cluster.").nullish(),
  "version": z.string().describe("The version of the cluster.").nullish(),
  "resourceGroupId": z.string().describe(
    "The ID of the cluster resource group.",
  ).nullish(),
  "fipsValidatedModules": z.string().describe(
    "If FIPS validated crypto modules are used",
  ).nullish(),
  "oidcIssuer": z.string().describe(
    "The URL of the managed OIDC issuer in a workload identity cluster.",
  ).nullish(),
});

const ConsoleProfile = z.looseObject({
  "url": z.string().describe("The URL to access the cluster console.")
    .nullish(),
});

const ServicePrincipalProfile = z.looseObject({
  "clientId": z.string().describe("The client ID used for the cluster.")
    .nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The client secret used for the cluster.",
  ).nullish(),
});

const PlatformWorkloadIdentity = z.looseObject({
  "resourceId": z.string().describe(
    "The resource ID of the PlatformWorkloadIdentity resource",
  ).nullish(),
  "clientId": z.string().describe(
    "The ClientID of the PlatformWorkloadIdentity resource",
  ).nullish(),
  "objectId": z.string().describe(
    "The ObjectID of the PlatformWorkloadIdentity resource",
  ).nullish(),
});

const PlatformWorkloadIdentityProfile = z.looseObject({
  "upgradeableTo": z.string().describe(
    "UpgradeableTo stores a single OpenShift version a workload identity cluster can be upgraded to",
  ).nullish(),
  "platformWorkloadIdentities": z.record(
    z.string(),
    PlatformWorkloadIdentity.nullable(),
  ).describe("Dictionary of <PlatformWorkloadIdentity>").nullish(),
});

const ManagedOutboundIPs = z.looseObject({
  "count": z.number().int().describe(
    "Count represents the desired number of IPv4 outbound IPs created and managed by Azure for the cluster public load balancer.  Allowed values are in the range of 1 - 20.  The default value is 1.",
  ).nullish(),
});

const EffectiveOutboundIP = z.looseObject({
  "id": z.string().describe(
    "The fully qualified Azure resource id of an IP address resource.",
  ).nullish(),
});

const LoadBalancerProfile = z.looseObject({
  "managedOutboundIps": ManagedOutboundIPs.describe(
    "The desired managed outbound IPs for the cluster public load balancer.",
  ).nullish(),
  "effectiveOutboundIps": z.array(EffectiveOutboundIP).describe(
    "The list of effective outbound IP addresses of the public load balancer.",
  ).nullish(),
});

const NetworkProfile = z.looseObject({
  "podCidr": z.string().describe("The CIDR used for OpenShift/Kubernetes Pods.")
    .nullish(),
  "serviceCidr": z.string().describe(
    "The CIDR used for OpenShift/Kubernetes Services.",
  ).nullish(),
  "outboundType": z.string().describe(
    "The OutboundType used for egress traffic.",
  ).nullish(),
  "loadBalancerProfile": LoadBalancerProfile.describe(
    "The cluster load balancer profile.",
  ).nullish(),
  "preconfiguredNSG": z.string().describe(
    "Specifies whether subnets are pre-attached with an NSG",
  ).nullish(),
});

const MasterProfile = z.looseObject({
  "vmSize": z.string().describe("The size of the master VMs.").nullish(),
  "subnetId": z.string().describe("The Azure resource ID of the master subnet.")
    .nullish(),
  "encryptionAtHost": z.string().describe(
    "Whether master virtual machines are encrypted at host.",
  ).nullish(),
  "diskEncryptionSetId": z.string().describe(
    "The resource ID of an associated DiskEncryptionSet, if applicable.",
  ).nullish(),
});

const WorkerProfile = z.looseObject({
  "name": z.string().describe("The worker profile name.").nullish(),
  "vmSize": z.string().describe("The size of the worker VMs.").nullish(),
  "diskSizeGB": z.number().int().describe("The disk size of the worker VMs.")
    .nullish(),
  "subnetId": z.string().describe("The Azure resource ID of the worker subnet.")
    .nullish(),
  "count": z.number().int().describe("The number of worker VMs.").nullish(),
  "encryptionAtHost": z.string().describe(
    "Whether master virtual machines are encrypted at host.",
  ).nullish(),
  "diskEncryptionSetId": z.string().describe(
    "The resource ID of an associated DiskEncryptionSet, if applicable.",
  ).nullish(),
});

const APIServerProfile = z.looseObject({
  "visibility": z.string().describe("API server visibility.").nullish(),
  "url": z.string().describe("The URL to access the cluster API server.")
    .nullish(),
  "ip": z.string().describe("The IP of the cluster API server.").nullish(),
});

const IngressProfile = z.looseObject({
  "name": z.string().describe("The ingress profile name.").nullish(),
  "visibility": z.string().describe("Ingress visibility.").nullish(),
  "ip": z.string().describe("The IP of the ingress.").nullish(),
});

const OpenShiftClusterProperties = z.looseObject({
  "provisioningState": z.string().describe("The cluster provisioning state.")
    .nullish(),
  "clusterProfile": ClusterProfile.describe("The cluster profile.").nullish(),
  "consoleProfile": ConsoleProfile.describe("The console profile.").nullish(),
  "servicePrincipalProfile": ServicePrincipalProfile.describe(
    "The cluster service principal profile.",
  ).nullish(),
  "platformWorkloadIdentityProfile": PlatformWorkloadIdentityProfile.describe(
    "The workload identity profile.",
  ).nullish(),
  "networkProfile": NetworkProfile.describe("The cluster network profile.")
    .nullish(),
  "masterProfile": MasterProfile.describe("The cluster master profile.")
    .nullish(),
  "workerProfiles": z.array(WorkerProfile).describe(
    "The cluster worker profiles.",
  ).nullish(),
  "workerProfilesStatus": z.array(WorkerProfile).describe(
    "The cluster worker profiles status.",
  ).nullish(),
  "apiserverProfile": APIServerProfile.describe(
    "The cluster API server profile.",
  ).nullish(),
  "ingressProfiles": z.array(IngressProfile).describe(
    "The cluster ingress profiles.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const OpenShiftCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the OpenShift cluster resource.")
    .nullish(),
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
  "properties": OpenShiftClusterProperties.describe("The cluster properties.")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": OpenShiftClusterPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": OpenShiftClusterPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
    "Name of the open-shift-cluster (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": OpenShiftClusterPropertiesInput.describe(
    "The cluster properties.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.RedHatOpenShift/openShiftClusters. Registered at `@swamp/azure/redhatopenshift/open-shift-cluster`. */
export const model = {
  type: "@swamp/azure/redhatopenshift/open-shift-cluster",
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
        "Microsoft.RedHatOpenShift/openShiftClusters as last read from Azure",
      schema: OpenShiftCluster,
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
      description: "A open-shift-cluster found by list, named from its ARM ID",
      schema: OpenShiftCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the open-shift-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "The operation returns properties of a OpenShift cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the open-shift-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation returns properties of a OpenShift cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation returns nothing.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List open-shift-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "listAdminCredentials": {
      description: "The operation returns the admin kubeconfig.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAdminCredentials"],
          "listAdminCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "listCredentials": {
      description: "The operation returns the credentials.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCredentials"],
          "listCredentials",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
