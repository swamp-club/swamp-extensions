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

// Auto-generated extension model for @swamp/azure/kubernetes/connected-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Kubernetes/connectedClusters.
 *
 * Represents a connected cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kubernetes/connectedClusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2024-12-01-preview",
      "2024-07-15-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2022-10-01-preview",
      "2022-05-01-preview",
      "2021-10-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kubernetes/connectedClusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2024-12-01-preview",
      "2024-07-15-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2022-10-01-preview",
      "2022-05-01-preview",
      "2021-10-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kubernetes/connectedClusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2024-12-01-preview",
      "2024-07-15-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2022-10-01-preview",
      "2022-05-01-preview",
      "2021-10-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kubernetes/connectedClusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-01",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2024-12-01-preview",
      "2024-07-15-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2022-10-01-preview",
      "2022-05-01-preview",
      "2021-10-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-01-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kubernetes/connectedClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2024-12-01-preview",
      "2024-07-15-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2022-10-01-preview",
      "2022-05-01-preview",
      "2021-10-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-01-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Kubernetes/connectedClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2024-12-01-preview",
      "2024-07-15-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2022-10-01-preview",
      "2022-05-01-preview",
      "2021-10-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-01-01-preview",
    ],
  },
  "listClusterUserCredential": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kubernetes/connectedClusters/{clusterName}/listClusterUserCredential",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "authenticationMethod",
        "wire": "authenticationMethod",
      },
      {
        "arg": "clientProxy",
        "wire": "clientProxy",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2024-12-01-preview",
      "2024-07-15-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2022-10-01-preview",
      "2022-05-01-preview",
      "2021-10-01",
    ],
  },
  "listClusterUserCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Kubernetes/connectedClusters/{clusterName}/listClusterUserCredentials",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "authenticationMethod",
        "wire": "authenticationMethod",
      },
      {
        "arg": "clientProxy",
        "wire": "clientProxy",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-04-01-preview",
      "2020-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Kubernetes",
    "resourceType": "connectedClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kubernetes/connectedClusters/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
    },
    "knownApiVersions": [
      "2026-05-01",
      "2026-02-01-preview",
      "2025-12-01-preview",
      "2025-08-01-preview",
      "2024-12-01-preview",
      "2024-07-15-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2022-10-01-preview",
      "2022-05-01-preview",
      "2021-10-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-05-01",
        null,
      ],
      [
        "tags",
        "2021-03-01",
        null,
      ],
      [
        "location",
        "2021-03-01",
        null,
      ],
      [
        "properties",
        "2021-03-01",
        null,
      ],
      [
        "properties.agentPublicKeyCertificate",
        "2021-03-01",
        null,
      ],
      [
        "properties.provisioningState",
        "2021-03-01",
        null,
      ],
      [
        "properties.distribution",
        "2021-03-01",
        null,
      ],
      [
        "properties.distributionVersion",
        "2024-01-01",
        null,
      ],
      [
        "properties.infrastructure",
        "2021-03-01",
        null,
      ],
      [
        "properties.privateLinkState",
        "2024-01-01",
        null,
      ],
      [
        "properties.privateLinkScopeResourceId",
        "2024-01-01",
        null,
      ],
      [
        "properties.azureHybridBenefit",
        "2024-01-01",
        null,
      ],
      [
        "properties.aadProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.aadProfile.enableAzureRBAC",
        "2024-01-01",
        null,
      ],
      [
        "properties.aadProfile.adminGroupObjectIDs",
        "2024-01-01",
        null,
      ],
      [
        "properties.aadProfile.tenantID",
        "2024-01-01",
        null,
      ],
      [
        "properties.arcAgentProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.arcAgentProfile.desiredAgentVersion",
        "2024-01-01",
        null,
      ],
      [
        "properties.arcAgentProfile.agentAutoUpgrade",
        "2024-01-01",
        null,
      ],
      [
        "properties.arcAgentProfile.systemComponents",
        "2026-05-01",
        null,
      ],
      [
        "properties.arcAgentProfile.systemComponents[].type",
        "2026-05-01",
        null,
      ],
      [
        "properties.arcAgentProfile.systemComponents[].userSpecifiedVersion",
        "2026-05-01",
        null,
      ],
      [
        "properties.arcAgentProfile.systemComponents[].majorVersion",
        "2026-05-01",
        null,
      ],
      [
        "properties.arcAgentProfile.agentErrors",
        "2026-05-01",
        null,
      ],
      [
        "properties.securityProfile",
        "2026-05-01",
        null,
      ],
      [
        "properties.securityProfile.workloadIdentity",
        "2026-05-01",
        null,
      ],
      [
        "properties.securityProfile.workloadIdentity.enabled",
        "2026-05-01",
        null,
      ],
      [
        "properties.oidcIssuerProfile",
        "2026-05-01",
        null,
      ],
      [
        "properties.oidcIssuerProfile.enabled",
        "2026-05-01",
        null,
      ],
      [
        "properties.oidcIssuerProfile.selfHostedIssuerUrl",
        "2026-05-01",
        null,
      ],
      [
        "properties.gateway",
        "2026-05-01",
        null,
      ],
      [
        "properties.arcAgentryConfigurations",
        "2026-05-01",
        null,
      ],
      [
        "identity",
        "2021-03-01",
        null,
      ],
      [
        "identity.type",
        "2021-03-01",
        null,
      ],
      [
        "kind",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AadProfileInput = z.object({
  "enableAzureRBAC": z.boolean().describe(
    "Whether to enable Azure RBAC for Kubernetes authorization.",
  ).nullish(),
  "adminGroupObjectIDs": z.array(z.string()).describe(
    "The list of AAD group object IDs that will have admin role of the cluster.",
  ).nullish(),
  "tenantID": z.string().describe(
    "The AAD tenant ID to use for authentication. If not specified, will use the tenant of the deployment subscription.",
  ).nullish(),
});

const SystemComponentInput = z.object({
  "type": z.string().describe("Type of the system extension").nullish(),
  "userSpecifiedVersion": z.string().describe(
    "Version of the system extension to be installed on the cluster resource.",
  ).nullish(),
  "majorVersion": z.number().int().describe(
    "Major Version of the system extension that is currently installed on the cluster resource.",
  ).nullish(),
});

const AgentErrorInput = z.object({});

const ArcAgentProfileInput = z.object({
  "desiredAgentVersion": z.string().describe(
    "Version of the Arc agents to be installed on the cluster resource",
  ).nullish(),
  "agentAutoUpgrade": z.string().describe(
    "Indicates whether the Arc agents on the be upgraded automatically to the latest version. Defaults to Enabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "systemComponents": z.array(SystemComponentInput).describe(
    "List of system extensions that are installed on the cluster resource.",
  ).nullish(),
  "agentErrors": z.array(AgentErrorInput).describe(
    "List of arc agentry and system components errors on the cluster resource.",
  ).nullish(),
});

const SecurityProfileWorkloadIdentityInput = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable or disable the workload identity Webhook",
  ).nullish(),
});

const SecurityProfileInput = z.object({
  "workloadIdentity": SecurityProfileWorkloadIdentityInput.describe(
    "The workload identity feature webhook.",
  ).nullish(),
});

const OidcIssuerProfileInput = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable oidc issuer for workload identity integration.",
  ).nullish(),
  "selfHostedIssuerUrl": z.string().describe(
    "The issuer url for public cloud clusters - AKS, EKS, GKE - used for the workload identity feature.",
  ).nullish(),
});

const GatewayInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether the gateway for arc router connectivity is enabled.",
  ).nullish(),
  "resourceId": z.string().describe(
    "The resource ID of the gateway used for the Arc router feature.",
  ).nullish(),
});

const ArcAgentryConfigurationsInput = z.object({
  "feature": z.string().describe(
    "Specifies the name of the feature for the configuration setting.",
  ).nullish(),
  "settings": z.record(z.string(), z.string().nullable()).nullable().describe(
    "The configuration settings for the feature that do not contain any sensitive or secret information.",
  ).nullish(),
  "protectedSettings": z.record(z.string(), z.string().nullable()).nullable()
    .describe(
      "The configuration settings for the feature that contain any sensitive or secret information.",
    ).nullish(),
});

const ConnectedClusterIdentityInput = z.object({
  "type": z.enum(["None", "SystemAssigned"]).describe(
    "The type of identity used for the connected cluster. The type 'SystemAssigned, includes a system created identity. The type 'None' means no identity is assigned to the connected cluster.",
  ),
});

const AadProfileCreate: z.ZodType = z.object({
  "enableAzureRBAC": z.boolean().nullish(),
  "adminGroupObjectIDs": z.array(z.string()).nullish(),
  "tenantID": z.string().nullish(),
});

const SystemComponentCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userSpecifiedVersion": z.string().nullish(),
  "majorVersion": z.number().int().nullish(),
});

const AgentErrorCreate: z.ZodType = z.object({});

const ArcAgentProfileCreate: z.ZodType = z.object({
  "desiredAgentVersion": z.string().nullish(),
  "agentAutoUpgrade": z.string().nullish(),
  "systemComponents": z.array(SystemComponentCreate).nullish(),
  "agentErrors": z.array(AgentErrorCreate).nullish(),
});

const SecurityProfileWorkloadIdentityCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const SecurityProfileCreate: z.ZodType = z.object({
  "workloadIdentity": SecurityProfileWorkloadIdentityCreate.nullish(),
});

const OidcIssuerProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "selfHostedIssuerUrl": z.string().nullish(),
});

const GatewayCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "resourceId": z.string().nullish(),
});

const ArcAgentryConfigurationsCreate: z.ZodType = z.object({
  "feature": z.string().nullish(),
  "settings": z.record(z.string(), z.string().nullable()).nullable().nullish(),
  "protectedSettings": z.record(z.string(), z.string().nullable()).nullable()
    .nullish(),
});

const ConnectedClusterPropertiesCreate: z.ZodType = z.object({
  "agentPublicKeyCertificate": z.string().nullish(),
  "provisioningState": z.string().nullish(),
  "distribution": z.string().nullish(),
  "distributionVersion": z.string().nullish(),
  "infrastructure": z.string().nullish(),
  "privateLinkState": z.string().nullish(),
  "privateLinkScopeResourceId": z.string().nullish(),
  "azureHybridBenefit": z.string().nullish(),
  "aadProfile": AadProfileCreate.nullish(),
  "arcAgentProfile": ArcAgentProfileCreate.nullish(),
  "securityProfile": SecurityProfileCreate.nullish(),
  "oidcIssuerProfile": OidcIssuerProfileCreate.nullish(),
  "gateway": GatewayCreate.nullable().nullish(),
  "arcAgentryConfigurations": z.array(ArcAgentryConfigurationsCreate).nullable()
    .nullish(),
});

const ConnectedClusterIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const GatewayUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "resourceId": z.string().nullish(),
});

const ConnectedClusterPatchPropertiesUpdate: z.ZodType = z.object({
  "distribution": z.string().nullish(),
  "distributionVersion": z.string().nullish(),
  "azureHybridBenefit": z.string().nullish(),
  "gateway": GatewayUpdate.nullish(),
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

const AadProfile = z.looseObject({
  "enableAzureRBAC": z.boolean().describe(
    "Whether to enable Azure RBAC for Kubernetes authorization.",
  ).nullish(),
  "adminGroupObjectIDs": z.array(z.string()).describe(
    "The list of AAD group object IDs that will have admin role of the cluster.",
  ).nullish(),
  "tenantID": z.string().describe(
    "The AAD tenant ID to use for authentication. If not specified, will use the tenant of the deployment subscription.",
  ).nullish(),
});

const SystemComponent = z.looseObject({
  "type": z.string().describe("Type of the system extension").nullish(),
  "userSpecifiedVersion": z.string().describe(
    "Version of the system extension to be installed on the cluster resource.",
  ).nullish(),
  "majorVersion": z.number().int().describe(
    "Major Version of the system extension that is currently installed on the cluster resource.",
  ).nullish(),
  "currentVersion": z.string().describe(
    "Version of the system extension that is currently installed on the cluster resource.",
  ).nullish(),
});

const AgentError = z.looseObject({
  "message": z.string().describe("Agent error message.").nullish(),
  "severity": z.string().describe("Severity of the error message.").nullish(),
  "component": z.string().describe(
    "Agent component where error message occured.",
  ).nullish(),
  "time": z.string().describe("The timestamp of error occured (UTC).")
    .nullish(),
});

const ArcAgentProfile = z.looseObject({
  "desiredAgentVersion": z.string().describe(
    "Version of the Arc agents to be installed on the cluster resource",
  ).nullish(),
  "agentAutoUpgrade": z.string().describe(
    "Indicates whether the Arc agents on the be upgraded automatically to the latest version. Defaults to Enabled.",
  ).nullish(),
  "systemComponents": z.array(SystemComponent).describe(
    "List of system extensions that are installed on the cluster resource.",
  ).nullish(),
  "agentErrors": z.array(AgentError).describe(
    "List of arc agentry and system components errors on the cluster resource.",
  ).nullish(),
  "agentState": z.string().describe(
    "Represents the current state of the Arc agentry and its dependent components.",
  ).nullish(),
});

const SecurityProfileWorkloadIdentity = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable or disable the workload identity Webhook",
  ).nullish(),
});

const SecurityProfile = z.looseObject({
  "workloadIdentity": SecurityProfileWorkloadIdentity.describe(
    "The workload identity feature webhook.",
  ).nullish(),
});

const OidcIssuerProfile = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable oidc issuer for workload identity integration.",
  ).nullish(),
  "issuerUrl": z.string().describe(
    "The issuer url for hybrid clusters connected to Arc used for the workload identity feature.",
  ).nullish(),
  "selfHostedIssuerUrl": z.string().describe(
    "The issuer url for public cloud clusters - AKS, EKS, GKE - used for the workload identity feature.",
  ).nullish(),
});

const Gateway = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether the gateway for arc router connectivity is enabled.",
  ).nullish(),
  "resourceId": z.string().describe(
    "The resource ID of the gateway used for the Arc router feature.",
  ).nullish(),
});

const ArcAgentryConfigurations = z.looseObject({
  "feature": z.string().describe(
    "Specifies the name of the feature for the configuration setting.",
  ).nullish(),
  "settings": z.record(z.string(), z.string().nullable()).nullable().describe(
    "The configuration settings for the feature that do not contain any sensitive or secret information.",
  ).nullish(),
  "protectedSettings": z.record(z.string(), z.string().nullable()).nullable()
    .describe(
      "The configuration settings for the feature that contain any sensitive or secret information.",
    ).nullish(),
});

const ConnectedClusterProperties = z.looseObject({
  "agentPublicKeyCertificate": z.string().describe(
    "Base64 encoded public certificate used by the agent to do the initial handshake to the backend services in Azure.",
  ).nullish(),
  "kubernetesVersion": z.string().describe(
    "The Kubernetes version of the connected cluster resource",
  ).nullish(),
  "totalNodeCount": z.number().int().describe(
    "Number of nodes present in the connected cluster resource",
  ).nullish(),
  "totalCoreCount": z.number().int().describe(
    "Number of CPU cores present in the connected cluster resource",
  ).nullish(),
  "agentVersion": z.string().describe(
    "Version of the agent running on the connected cluster resource",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the connected cluster resource.",
  ).nullish(),
  "distribution": z.string().describe(
    "The Kubernetes distribution running on this connected cluster.",
  ).nullish(),
  "distributionVersion": z.string().describe(
    "The Kubernetes distribution version on this connected cluster.",
  ).nullish(),
  "infrastructure": z.string().describe(
    "The infrastructure on which the Kubernetes cluster represented by this connected cluster is running on.",
  ).nullish(),
  "offering": z.string().describe("Connected cluster offering").nullish(),
  "managedIdentityCertificateExpirationTime": z.string().describe(
    "Expiration time of the managed identity certificate",
  ).nullish(),
  "lastConnectivityTime": z.string().describe(
    "Time representing the last instance when heart beat was received from the cluster",
  ).nullish(),
  "connectivityStatus": z.string().describe(
    "Represents the connectivity status of the connected cluster.",
  ).nullish(),
  "inboundConnectivityState": z.string().describe(
    "Represents the health status inbound connectivity (relay connection and Kubernetes API).",
  ).nullish(),
  "privateLinkState": z.string().describe(
    "Property which describes the state of private link on a connected cluster resource.",
  ).nullish(),
  "privateLinkScopeResourceId": z.string().describe(
    "This is populated only if privateLinkState is enabled. The resource id of the private link scope this connected cluster is assigned to, if any.",
  ).nullish(),
  "azureHybridBenefit": z.string().describe(
    "Indicates whether Azure Hybrid Benefit is opted in",
  ).nullish(),
  "aadProfile": AadProfile.describe("AAD profile for the connected cluster.")
    .nullish(),
  "arcAgentProfile": ArcAgentProfile.describe(
    "Arc agentry configuration for the provisioned cluster.",
  ).nullish(),
  "securityProfile": SecurityProfile.describe(
    "Security profile for the connected cluster.",
  ).nullish(),
  "oidcIssuerProfile": OidcIssuerProfile.describe(
    "Open ID Connect (OIDC) Issuer Profile for the connected cluster.",
  ).nullish(),
  "gateway": Gateway.nullable().describe(
    "Details of the gateway used by the Arc router for connectivity.",
  ).nullish(),
  "arcAgentryConfigurations": z.array(ArcAgentryConfigurations).nullable()
    .describe(
      "Configuration settings for customizing the behavior of the connected cluster.",
    ).nullish(),
  "miscellaneousProperties": z.record(z.string(), z.string().nullable())
    .describe("More properties related to the Connected Cluster").nullish(),
});

const ConnectedClusterIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of connected cluster identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id associated with the connected cluster. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the connected cluster. The type 'SystemAssigned, includes a system created identity. The type 'None' means no identity is assigned to the connected cluster.",
  ).nullish(),
});

const ConnectedCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Kubernetes cluster on which get is called.",
  ).nullish(),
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
  "properties": ConnectedClusterProperties.describe(
    "Describes the connected cluster resource properties.",
  ).nullish(),
  "identity": ConnectedClusterIdentity.describe(
    "The identity of the connected cluster.",
  ).nullish(),
  "kind": z.string().describe("The kind of connected cluster.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ConnectedClusterPropertiesCreate.nullish(),
  "identity": ConnectedClusterIdentityCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ConnectedClusterPatchPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties", "identity"];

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
    "Name of the connected-cluster (path parameter clusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "agentPublicKeyCertificate": z.string().describe(
      "Base64 encoded public certificate used by the agent to do the initial handshake to the backend services in Azure.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "Provisioning state of the connected cluster resource. Known values: Succeeded, Failed, Canceled, Provisioning, Updating, Deleting, Accepted.",
    ).nullish(),
    "distribution": z.string().describe(
      "The Kubernetes distribution running on this connected cluster.",
    ).nullish(),
    "distributionVersion": z.string().describe(
      "The Kubernetes distribution version on this connected cluster.",
    ).nullish(),
    "infrastructure": z.string().describe(
      "The infrastructure on which the Kubernetes cluster represented by this connected cluster is running on.",
    ).nullish(),
    "privateLinkState": z.string().describe(
      "Property which describes the state of private link on a connected cluster resource. Known values: Enabled, Disabled.",
    ).nullish(),
    "privateLinkScopeResourceId": z.string().describe(
      "This is populated only if privateLinkState is enabled. The resource id of the private link scope this connected cluster is assigned to, if any.",
    ).nullish(),
    "azureHybridBenefit": z.string().describe(
      "Indicates whether Azure Hybrid Benefit is opted in Known values: True, False, NotApplicable.",
    ).nullish(),
    "aadProfile": AadProfileInput.describe(
      "AAD profile for the connected cluster.",
    ).nullish(),
    "arcAgentProfile": ArcAgentProfileInput.describe(
      "Arc agentry configuration for the provisioned cluster.",
    ).nullish(),
    "securityProfile": SecurityProfileInput.describe(
      "Security profile for the connected cluster.",
    ).nullish(),
    "oidcIssuerProfile": OidcIssuerProfileInput.describe(
      "Open ID Connect (OIDC) Issuer Profile for the connected cluster.",
    ).nullish(),
    "gateway": z.union([GatewayInput.nullable(), GatewayInput]).describe(
      "Details of the gateway used by the Arc router for connectivity.",
    ).nullish(),
    "arcAgentryConfigurations": z.array(ArcAgentryConfigurationsInput)
      .nullable().describe(
        "Configuration settings for customizing the behavior of the connected cluster.",
      ).nullish(),
  }).describe("Describes the connected cluster resource properties.").nullish(),
  "identity": ConnectedClusterIdentityInput.describe(
    "The identity of the connected cluster.",
  ).nullish(),
  "kind": z.string().describe(
    "The kind of connected cluster. Known values: ProvisionedCluster, AWS, GCP.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Kubernetes/connectedClusters. Registered at `@swamp/azure/kubernetes/connected-cluster`. */
export const model = {
  type: "@swamp/azure/kubernetes/connected-cluster",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity, kind",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listClusterUserCredentials",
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
        "Microsoft.Kubernetes/connectedClusters as last read from Azure",
      schema: ConnectedCluster,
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
      description: "A connected-cluster found by list, named from its ARM ID",
      schema: ConnectedCluster,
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
        "Create the connected-cluster, or converge it to the definition (PUT is idempotent).",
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
        "Returns the properties of the specified connected cluster, including name, identity, properties, and additional cluster details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the connected-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "API to update certain properties of the connected cluster resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a connected cluster, removing the tracked resource in Azure Resource Manager (ARM).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List connected-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "listClusterUserCredential": {
      description:
        "Gets cluster user credentials of the connected cluster with a specified resource group and name.",
      arguments: z.object({
        "authenticationMethod": z.string().describe(
          "The mode of client authentication. Known values: Token, AAD.",
        ).nullish(),
        "clientProxy": z.boolean().describe(
          "Boolean value to indicate whether the request is for client side proxy or not",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listClusterUserCredential"],
          "listClusterUserCredential",
          args,
          false,
          "secretResult",
        ),
    },
    "listClusterUserCredentials": {
      description:
        "Gets cluster user credentials of the connected cluster with a specified resource group and name.",
      arguments: z.object({
        "authenticationMethod": z.string().describe(
          "The mode of client authentication. Known values: Token, AAD.",
        ).nullish(),
        "clientProxy": z.boolean().describe(
          "Boolean value to indicate whether the request is for client side proxy or not",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listClusterUserCredentials"],
          "listClusterUserCredentials",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
