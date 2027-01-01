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

// Auto-generated extension model for @swamp/azure/containerservice/open-shift-managed-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/openShiftManagedClusters.
 *
 * Gets the details of the managed OpenShift cluster with a specified resource group and name.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/openShiftManagedClusters/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-27-preview",
      "2019-09-30",
      "2019-04-30",
      "2018-09-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/openShiftManagedClusters/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-27-preview",
      "2019-09-30",
      "2019-04-30",
      "2018-09-30-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/openShiftManagedClusters/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-27-preview",
      "2019-09-30",
      "2019-04-30",
      "2018-09-30-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/openShiftManagedClusters/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-10-27-preview",
      "2019-09-30",
      "2019-04-30",
      "2018-09-30-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/openShiftManagedClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-27-preview",
      "2019-09-30",
      "2019-04-30",
      "2018-09-30-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerService/openShiftManagedClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-10-27-preview",
      "2019-09-30",
      "2019-04-30",
      "2018-09-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "openShiftManagedClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/openShiftManagedClusters/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2019-10-27-preview",
      "2019-09-30",
      "2019-04-30",
      "2018-09-30-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2019-04-30",
        null,
      ],
      [
        "tags",
        "2019-04-30",
        null,
      ],
      [
        "plan",
        "2019-04-30",
        null,
      ],
      [
        "plan.name",
        "2019-04-30",
        null,
      ],
      [
        "plan.product",
        "2019-04-30",
        null,
      ],
      [
        "plan.promotionCode",
        "2019-04-30",
        null,
      ],
      [
        "plan.publisher",
        "2019-04-30",
        null,
      ],
      [
        "properties",
        "2019-04-30",
        null,
      ],
      [
        "properties.openShiftVersion",
        "2019-04-30",
        null,
      ],
      [
        "properties.networkProfile",
        "2019-04-30",
        null,
      ],
      [
        "properties.networkProfile.vnetCidr",
        "2019-04-30",
        null,
      ],
      [
        "properties.networkProfile.managementSubnetCidr",
        "2019-10-27-preview",
        null,
      ],
      [
        "properties.networkProfile.vnetId",
        "2019-04-30",
        null,
      ],
      [
        "properties.routerProfiles",
        "2019-04-30",
        null,
      ],
      [
        "properties.routerProfiles[].name",
        "2019-04-30",
        null,
      ],
      [
        "properties.masterPoolProfile",
        "2019-04-30",
        null,
      ],
      [
        "properties.masterPoolProfile.count",
        "2019-04-30",
        null,
      ],
      [
        "properties.masterPoolProfile.vmSize",
        "2019-04-30",
        null,
      ],
      [
        "properties.masterPoolProfile.subnetCidr",
        "2019-04-30",
        null,
      ],
      [
        "properties.masterPoolProfile.apiProperties",
        "2019-10-27-preview",
        null,
      ],
      [
        "properties.masterPoolProfile.apiProperties.privateApiServer",
        "2019-10-27-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles",
        "2019-04-30",
        null,
      ],
      [
        "properties.agentPoolProfiles[].name",
        "2019-04-30",
        null,
      ],
      [
        "properties.agentPoolProfiles[].count",
        "2019-04-30",
        null,
      ],
      [
        "properties.agentPoolProfiles[].vmSize",
        "2019-04-30",
        null,
      ],
      [
        "properties.agentPoolProfiles[].subnetCidr",
        "2019-04-30",
        null,
      ],
      [
        "properties.agentPoolProfiles[].osType",
        "2019-04-30",
        null,
      ],
      [
        "properties.agentPoolProfiles[].role",
        "2019-04-30",
        null,
      ],
      [
        "properties.authProfile",
        "2019-04-30",
        null,
      ],
      [
        "properties.authProfile.identityProviders",
        "2019-04-30",
        null,
      ],
      [
        "properties.authProfile.identityProviders[].name",
        "2019-04-30",
        null,
      ],
      [
        "properties.authProfile.identityProviders[].provider",
        "2019-04-30",
        null,
      ],
      [
        "properties.authProfile.identityProviders[].provider.kind",
        "2019-04-30",
        null,
      ],
      [
        "properties.monitorProfile",
        "2019-09-30",
        null,
      ],
      [
        "properties.monitorProfile.workspaceResourceID",
        "2019-09-30",
        null,
      ],
      [
        "properties.monitorProfile.enabled",
        "2019-09-30",
        null,
      ],
      [
        "properties.refreshCluster",
        "2019-10-27-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PurchasePlanInput = z.object({
  "name": z.string().describe("The plan ID.").nullish(),
  "product": z.string().describe(
    "Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.",
  ).nullish(),
  "promotionCode": z.string().describe("The promotion code.").nullish(),
  "publisher": z.string().describe("The plan ID.").nullish(),
});

const NetworkProfileInput = z.object({
  "vnetCidr": z.string().describe("CIDR for the OpenShift Vnet.").nullish(),
  "managementSubnetCidr": z.string().describe(
    "CIDR of subnet used to create PLS needed for management of the cluster",
  ).nullish(),
  "vnetId": z.string().describe("ID of the Vnet created for OSA cluster.")
    .nullish(),
});

const OpenShiftRouterProfileInput = z.object({
  "name": z.string().describe("Name of the router profile.").nullish(),
});

const OpenShiftAPIPropertiesInput = z.object({
  "privateApiServer": z.boolean().describe(
    "Specifies if API server is public or private.",
  ).nullish(),
});

const OpenShiftManagedClusterMasterPoolProfileInput = z.object({
  "count": z.number().int().describe(
    "Number of masters (VMs) to host docker containers. The default value is 3.",
  ),
  "vmSize": z.string().describe(
    "Size of agent VMs. Known values: Standard_D2s_v3, Standard_D4s_v3, Standard_D8s_v3, Standard_D16s_v3, Standard_D32s_v3, Standard_D64s_v3, Standard_DS4_v2, Standard_DS5_v2, Standard_F8s_v2, Standard_F16s_v2, Standard_F32s_v2, Standard_F64s_v2, Standard_F72s_v2, Standard_F8s, Standard_F16s, Standard_E4s_v3, Standard_E8s_v3, Standard_E16s_v3, Standard_E20s_v3, Standard_E32s_v3, Standard_E64s_v3, Standard_GS2, Standard_GS3, Standard_GS4, Standard_GS5, Standard_DS12_v2, Standard_DS13_v2, Standard_DS14_v2, Standard_DS15_v2, Standard_L4s, Standard_L8s, Standard_L16s, Standard_L32s.",
  ),
  "subnetCidr": z.string().describe("Subnet CIDR for the peering.").nullish(),
  "apiProperties": OpenShiftAPIPropertiesInput.describe(
    "Defines further properties on the API.",
  ).nullish(),
});

const OpenShiftManagedClusterAgentPoolProfileInput = z.object({
  "name": z.string().describe(
    "Unique name of the pool profile in the context of the subscription and resource group.",
  ),
  "count": z.number().int().describe(
    "Number of agents (VMs) to host docker containers.",
  ),
  "vmSize": z.string().describe(
    "Size of agent VMs. Known values: Standard_D2s_v3, Standard_D4s_v3, Standard_D8s_v3, Standard_D16s_v3, Standard_D32s_v3, Standard_D64s_v3, Standard_DS4_v2, Standard_DS5_v2, Standard_F8s_v2, Standard_F16s_v2, Standard_F32s_v2, Standard_F64s_v2, Standard_F72s_v2, Standard_F8s, Standard_F16s, Standard_E4s_v3, Standard_E8s_v3, Standard_E16s_v3, Standard_E20s_v3, Standard_E32s_v3, Standard_E64s_v3, Standard_GS2, Standard_GS3, Standard_GS4, Standard_GS5, Standard_DS12_v2, Standard_DS13_v2, Standard_DS14_v2, Standard_DS15_v2, Standard_L4s, Standard_L8s, Standard_L16s, Standard_L32s.",
  ),
  "subnetCidr": z.string().describe("Subnet CIDR for the peering.").nullish(),
  "osType": z.string().describe(
    "OsType to be used to specify os type. Choose from Linux and Windows. Default to Linux. Known values: Linux, Windows.",
  ).nullish(),
  "role": z.string().describe(
    "Define the role of the AgentPoolProfile. Known values: compute, infra.",
  ).nullish(),
});

const OpenShiftManagedClusterBaseIdentityProviderInput = z.looseObject({
  "kind": z.string().describe("The kind of the provider."),
});

const OpenShiftManagedClusterIdentityProviderInput = z.object({
  "name": z.string().describe("Name of the provider.").nullish(),
  "provider": OpenShiftManagedClusterBaseIdentityProviderInput.describe(
    "Configuration of the provider.",
  ).nullish(),
});

const OpenShiftManagedClusterAuthProfileInput = z.object({
  "identityProviders": z.array(OpenShiftManagedClusterIdentityProviderInput)
    .describe("Type of authentication profile to use.").nullish(),
});

const OpenShiftManagedClusterMonitorProfileInput = z.object({
  "workspaceResourceID": z.string().describe(
    "Azure Resource Manager Resource ID for the Log Analytics workspace to integrate with.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "If the Log analytics integration should be turned on or off",
  ).nullish(),
});

const OpenShiftManagedClusterPropertiesInput = z.object({
  "openShiftVersion": z.string().describe(
    "Version of OpenShift specified when creating the cluster.",
  ),
  "networkProfile": NetworkProfileInput.describe(
    "Configuration for OpenShift networking.",
  ).nullish(),
  "routerProfiles": z.array(OpenShiftRouterProfileInput).describe(
    "Configuration for OpenShift router(s).",
  ).nullish(),
  "masterPoolProfile": OpenShiftManagedClusterMasterPoolProfileInput.describe(
    "Configuration for OpenShift master VMs.",
  ).nullish(),
  "agentPoolProfiles": z.array(OpenShiftManagedClusterAgentPoolProfileInput)
    .describe("Configuration of OpenShift cluster VMs.").nullish(),
  "authProfile": OpenShiftManagedClusterAuthProfileInput.describe(
    "Configures OpenShift authentication.",
  ).nullish(),
  "monitorProfile": OpenShiftManagedClusterMonitorProfileInput.describe(
    "Configures Log Analytics integration.",
  ).nullish(),
  "refreshCluster": z.boolean().describe("Allows node rotation").nullish(),
});

const PurchasePlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "publisher": z.string().nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "vnetCidr": z.string().nullish(),
  "managementSubnetCidr": z.string().nullish(),
  "vnetId": z.string().nullish(),
});

const OpenShiftRouterProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const OpenShiftAPIPropertiesCreate: z.ZodType = z.object({
  "privateApiServer": z.boolean().nullish(),
});

const OpenShiftManagedClusterMasterPoolProfileCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "vmSize": z.string().nullish(),
  "subnetCidr": z.string().nullish(),
  "apiProperties": OpenShiftAPIPropertiesCreate.nullish(),
});

const OpenShiftManagedClusterAgentPoolProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "count": z.number().int().nullish(),
  "vmSize": z.string().nullish(),
  "subnetCidr": z.string().nullish(),
  "osType": z.string().nullish(),
  "role": z.string().nullish(),
});

const OpenShiftManagedClusterAADIdentityProviderCreate: z.ZodType = z
  .looseObject({
    "kind": z.literal("AADIdentityProvider"),
    "clientId": z.string().nullish(),
    "secret": z.string().nullish(),
    "tenantId": z.string().nullish(),
    "customerAdminGroupId": z.string().nullish(),
  });

const OpenShiftManagedClusterBaseIdentityProviderCreate: z.ZodType = z.union([
  OpenShiftManagedClusterAADIdentityProviderCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const OpenShiftManagedClusterIdentityProviderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "provider": OpenShiftManagedClusterBaseIdentityProviderCreate.nullish(),
});

const OpenShiftManagedClusterAuthProfileCreate: z.ZodType = z.object({
  "identityProviders": z.array(OpenShiftManagedClusterIdentityProviderCreate)
    .nullish(),
});

const OpenShiftManagedClusterMonitorProfileCreate: z.ZodType = z.object({
  "workspaceResourceID": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const OpenShiftManagedClusterPropertiesCreate: z.ZodType = z.object({
  "openShiftVersion": z.string().nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "routerProfiles": z.array(OpenShiftRouterProfileCreate).nullish(),
  "masterPoolProfile": OpenShiftManagedClusterMasterPoolProfileCreate.nullish(),
  "agentPoolProfiles": z.array(OpenShiftManagedClusterAgentPoolProfileCreate)
    .nullish(),
  "authProfile": OpenShiftManagedClusterAuthProfileCreate.nullish(),
  "monitorProfile": OpenShiftManagedClusterMonitorProfileCreate.nullish(),
  "refreshCluster": z.boolean().nullish(),
});

const PurchasePlan = z.looseObject({
  "name": z.string().describe("The plan ID.").nullish(),
  "product": z.string().describe(
    "Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.",
  ).nullish(),
  "promotionCode": z.string().describe("The promotion code.").nullish(),
  "publisher": z.string().describe("The plan ID.").nullish(),
});

const NetworkProfile = z.looseObject({
  "vnetCidr": z.string().describe("CIDR for the OpenShift Vnet.").nullish(),
  "managementSubnetCidr": z.string().describe(
    "CIDR of subnet used to create PLS needed for management of the cluster",
  ).nullish(),
  "vnetId": z.string().describe("ID of the Vnet created for OSA cluster.")
    .nullish(),
});

const OpenShiftRouterProfile = z.looseObject({
  "name": z.string().describe("Name of the router profile.").nullish(),
  "publicSubdomain": z.string().describe("DNS subdomain for OpenShift router.")
    .nullish(),
  "fqdn": z.string().describe("Auto-allocated FQDN for the OpenShift router.")
    .nullish(),
});

const OpenShiftAPIProperties = z.looseObject({
  "privateApiServer": z.boolean().describe(
    "Specifies if API server is public or private.",
  ).nullish(),
});

const OpenShiftManagedClusterMasterPoolProfile = z.looseObject({
  "count": z.number().int().describe(
    "Number of masters (VMs) to host docker containers. The default value is 3.",
  ).nullish(),
  "vmSize": z.string().describe("Size of agent VMs.").nullish(),
  "subnetCidr": z.string().describe("Subnet CIDR for the peering.").nullish(),
  "apiProperties": OpenShiftAPIProperties.describe(
    "Defines further properties on the API.",
  ).nullish(),
});

const OpenShiftManagedClusterAgentPoolProfile = z.looseObject({
  "name": z.string().describe(
    "Unique name of the pool profile in the context of the subscription and resource group.",
  ).nullish(),
  "count": z.number().int().describe(
    "Number of agents (VMs) to host docker containers.",
  ).nullish(),
  "vmSize": z.string().describe("Size of agent VMs.").nullish(),
  "subnetCidr": z.string().describe("Subnet CIDR for the peering.").nullish(),
  "osType": z.string().describe(
    "OsType to be used to specify os type. Choose from Linux and Windows. Default to Linux.",
  ).nullish(),
  "role": z.string().describe("Define the role of the AgentPoolProfile.")
    .nullish(),
});

const OpenShiftManagedClusterBaseIdentityProvider = z.looseObject({
  "kind": z.string().describe("The kind of the provider.").nullish(),
});

const OpenShiftManagedClusterIdentityProvider = z.looseObject({
  "name": z.string().describe("Name of the provider.").nullish(),
  "provider": OpenShiftManagedClusterBaseIdentityProvider.describe(
    "Configuration of the provider.",
  ).nullish(),
});

const OpenShiftManagedClusterAuthProfile = z.looseObject({
  "identityProviders": z.array(OpenShiftManagedClusterIdentityProvider)
    .describe("Type of authentication profile to use.").nullish(),
});

const OpenShiftManagedClusterMonitorProfile = z.looseObject({
  "workspaceResourceID": z.string().describe(
    "Azure Resource Manager Resource ID for the Log Analytics workspace to integrate with.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "If the Log analytics integration should be turned on or off",
  ).nullish(),
});

const OpenShiftManagedClusterProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The current deployment or provisioning state, which only appears in the response.",
  ).nullish(),
  "openShiftVersion": z.string().describe(
    "Version of OpenShift specified when creating the cluster.",
  ).nullish(),
  "clusterVersion": z.string().describe(
    "Version of OpenShift specified when creating the cluster.",
  ).nullish(),
  "publicHostname": z.string().describe(
    "Service generated FQDN or private IP for OpenShift API server.",
  ).nullish(),
  "fqdn": z.string().describe(
    "Service generated FQDN for OpenShift API server loadbalancer internal hostname.",
  ).nullish(),
  "networkProfile": NetworkProfile.describe(
    "Configuration for OpenShift networking.",
  ).nullish(),
  "routerProfiles": z.array(OpenShiftRouterProfile).describe(
    "Configuration for OpenShift router(s).",
  ).nullish(),
  "masterPoolProfile": OpenShiftManagedClusterMasterPoolProfile.describe(
    "Configuration for OpenShift master VMs.",
  ).nullish(),
  "agentPoolProfiles": z.array(OpenShiftManagedClusterAgentPoolProfile)
    .describe("Configuration of OpenShift cluster VMs.").nullish(),
  "authProfile": OpenShiftManagedClusterAuthProfile.describe(
    "Configures OpenShift authentication.",
  ).nullish(),
  "monitorProfile": OpenShiftManagedClusterMonitorProfile.describe(
    "Configures Log Analytics integration.",
  ).nullish(),
  "refreshCluster": z.boolean().describe("Allows node rotation").nullish(),
});

const OpenShiftManagedCluster = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "plan": PurchasePlan.describe(
    "Define the resource plan as required by ARM for billing purposes",
  ).nullish(),
  "properties": OpenShiftManagedClusterProperties.describe(
    "Properties of a OpenShift managed cluster.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "plan": PurchasePlanCreate.nullish(),
  "properties": OpenShiftManagedClusterPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
    "Name of the open-shift-managed-cluster (path parameter resourceName).",
  ).optional(),
  "location": z.string().describe(
    "Resource location Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "plan": PurchasePlanInput.describe(
    "Define the resource plan as required by ARM for billing purposes",
  ).nullish(),
  "properties": OpenShiftManagedClusterPropertiesInput.describe(
    "Properties of a OpenShift managed cluster.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/openShiftManagedClusters. Registered at `@swamp/azure/containerservice/open-shift-managed-cluster`. */
export const model = {
  type: "@swamp/azure/containerservice/open-shift-managed-cluster",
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
        "Microsoft.ContainerService/openShiftManagedClusters as last read from Azure",
      schema: OpenShiftManagedCluster,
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
        "A open-shift-managed-cluster found by list, named from its ARM ID",
      schema: OpenShiftManagedCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the open-shift-managed-cluster, or converge it to the definition (PUT is idempotent).",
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
        "Gets the details of the managed OpenShift cluster with a specified resource group and name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the open-shift-managed-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an OpenShift managed cluster with the specified tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the OpenShift managed cluster with a specified resource group and name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List open-shift-managed-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
  },
};
