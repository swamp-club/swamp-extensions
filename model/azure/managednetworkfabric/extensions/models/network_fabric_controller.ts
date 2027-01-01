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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/network-fabric-controller
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/networkFabricControllers.
 *
 * The Network Fabric Controller resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabricControllers/{networkFabricControllerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabricControllers/{networkFabricControllerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabricControllers/{networkFabricControllerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabricControllers/{networkFabricControllerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabricControllers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetworkFabric/networkFabricControllers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "disableWorkloadManagementNetwork": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabricControllers/{networkFabricControllerName}/disableWorkloadManagementNetwork",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-02-01-preview",
    ],
  },
  "enableWorkloadManagementNetwork": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabricControllers/{networkFabricControllerName}/enableWorkloadManagementNetwork",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedNetworkFabric",
    "resourceType": "networkFabricControllers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabricControllers/{networkFabricControllerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkFabricControllerName": "name",
    },
    "knownApiVersions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-15",
        null,
      ],
      [
        "tags",
        "2023-06-15",
        null,
      ],
      [
        "location",
        "2023-06-15",
        null,
      ],
      [
        "properties",
        "2023-06-15",
        null,
      ],
      [
        "properties.annotation",
        "2023-06-15",
        null,
      ],
      [
        "properties.infrastructureExpressRouteConnections",
        "2023-06-15",
        null,
      ],
      [
        "properties.infrastructureExpressRouteConnections[].expressRouteCircuitId",
        "2023-06-15",
        null,
      ],
      [
        "properties.infrastructureExpressRouteConnections[].expressRouteAuthorizationKey",
        "2023-06-15",
        null,
      ],
      [
        "properties.workloadExpressRouteConnections",
        "2023-06-15",
        null,
      ],
      [
        "properties.workloadExpressRouteConnections[].expressRouteCircuitId",
        "2023-06-15",
        null,
      ],
      [
        "properties.workloadExpressRouteConnections[].expressRouteAuthorizationKey",
        "2023-06-15",
        null,
      ],
      [
        "properties.managedResourceGroupConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.managedResourceGroupConfiguration.name",
        "2023-06-15",
        null,
      ],
      [
        "properties.managedResourceGroupConfiguration.location",
        "2023-06-15",
        null,
      ],
      [
        "properties.isWorkloadManagementNetworkEnabled",
        "2023-06-15",
        null,
      ],
      [
        "properties.ipv4AddressSpace",
        "2023-06-15",
        null,
      ],
      [
        "properties.ipv6AddressSpace",
        "2023-06-15",
        null,
      ],
      [
        "properties.nfcSku",
        "2023-06-15",
        null,
      ],
      [
        "properties.vmProfile",
        "2026-01-15-preview",
        null,
      ],
      [
        "properties.vmProfile.vmSkuName",
        "2025-07-15",
        null,
      ],
      [
        "identity",
        "2025-07-15",
        null,
      ],
      [
        "identity.type",
        "2025-07-15",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-07-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ExpressRouteConnectionInformationInput = z.object({
  "expressRouteCircuitId": z.string().describe(
    "The express route circuit Azure resource ID, must be of type Microsoft.Network/expressRouteCircuits/circuitName. The ExpressRoute Circuit is a mandatory attribute.",
  ),
  "expressRouteAuthorizationKey": z.string().meta({ sensitive: true }).describe(
    "Authorization key for the circuit, must be of type Microsoft.Network/expressRouteCircuits/authorizations. The Auth Key is a mandatory attribute.",
  ),
});

const ManagedResourceGroupConfigurationInput = z.object({
  "name": z.string().describe(
    "The NFC service will be hosted in a Managed resource group.",
  ).nullish(),
  "location": z.string().describe(
    "Managed resource group location. Set at create; cannot change.",
  ).nullish(),
});

const VmProfileInput = z.object({
  "vmSkuName": z.string().describe(
    "The SKU that will be used for creating the VMS for AKS cluster.",
  ),
});

const UserAssignedIdentityInput = z.object({});

const ExpressRouteConnectionInformationCreate: z.ZodType = z.object({
  "expressRouteCircuitId": z.string().nullish(),
  "expressRouteAuthorizationKey": z.string().nullish(),
});

const ManagedResourceGroupConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "location": z.string().nullish(),
});

const VmProfileCreate: z.ZodType = z.object({
  "vmSkuName": z.string().nullish(),
});

const NetworkFabricControllerPropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "infrastructureExpressRouteConnections": z.array(
    ExpressRouteConnectionInformationCreate,
  ).nullish(),
  "workloadExpressRouteConnections": z.array(
    ExpressRouteConnectionInformationCreate,
  ).nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationCreate
    .nullish(),
  "isWorkloadManagementNetworkEnabled": z.string().nullish(),
  "ipv4AddressSpace": z.string().nullish(),
  "ipv6AddressSpace": z.string().nullish(),
  "nfcSku": z.string().nullish(),
  "vmProfile": VmProfileCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const ExpressRouteConnectionInformationUpdate: z.ZodType = z.object({
  "expressRouteCircuitId": z.string().nullish(),
  "expressRouteAuthorizationKey": z.string().nullish(),
});

const NetworkFabricControllerPatchPropertiesUpdate: z.ZodType = z.object({
  "infrastructureExpressRouteConnections": z.array(
    ExpressRouteConnectionInformationUpdate,
  ).nullish(),
  "workloadExpressRouteConnections": z.array(
    ExpressRouteConnectionInformationUpdate,
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityPatchUpdate: z.ZodType = z.object({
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

const ExpressRouteConnectionInformation = z.looseObject({
  "expressRouteCircuitId": z.string().describe(
    "The express route circuit Azure resource ID, must be of type Microsoft.Network/expressRouteCircuits/circuitName. The ExpressRoute Circuit is a mandatory attribute.",
  ).nullish(),
  "expressRouteAuthorizationKey": z.string().meta({ sensitive: true }).describe(
    "Authorization key for the circuit, must be of type Microsoft.Network/expressRouteCircuits/authorizations. The Auth Key is a mandatory attribute.",
  ).nullish(),
});

const ControllerServices = z.looseObject({
  "ipv4AddressSpaces": z.array(z.string()).describe(
    "The IPv4 Address space is optional, if the value is not defined at the time of NFC creation, then the default value 10.0.0.0/19 is considered. The IPV4 address subnet is an optional attribute.",
  ).nullish(),
  "ipv6AddressSpaces": z.array(z.string()).describe(
    "The IPv6 is not supported right now.",
  ).nullish(),
});

const ManagedResourceGroupConfiguration = z.looseObject({
  "name": z.string().describe(
    "The NFC service will be hosted in a Managed resource group.",
  ).nullish(),
  "location": z.string().describe("Managed resource group location.").nullish(),
});

const LastOperationProperties = z.looseObject({
  "details": z.string().describe(
    "Details status of the last operation performed on the resource.",
  ).nullish(),
});

const VmProfile = z.looseObject({
  "vmSkuName": z.string().describe(
    "The SKU that will be used for creating the VMS for AKS cluster.",
  ).nullish(),
});

const NetworkFabricControllerProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "infrastructureExpressRouteConnections": z.array(
    ExpressRouteConnectionInformation,
  ).describe(
    "As part of an update, the Infrastructure ExpressRoute CircuitID should be provided to create and Provision a NFC. This Express route is dedicated for Infrastructure services. (This is a Mandatory attribute)",
  ).nullish(),
  "workloadExpressRouteConnections": z.array(ExpressRouteConnectionInformation)
    .describe(
      "As part of an update, the workload ExpressRoute CircuitID should be provided to create and Provision a NFC. This Express route is dedicated for Workload services. (This is a Mandatory attribute).",
    ).nullish(),
  "infrastructureServices": ControllerServices.describe(
    "InfrastructureServices IP ranges.",
  ).nullish(),
  "workloadServices": ControllerServices.describe("WorkloadServices IP ranges.")
    .nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfiguration
    .describe("Managed Resource Group configuration properties.").nullish(),
  "networkFabricIds": z.array(z.string()).describe(
    "The NF-ID will be an input parameter used by the NF to link and get associated with the parent NFC Service.",
  ).nullish(),
  "workloadManagementNetwork": z.boolean().describe(
    "A workload management network is required for all the tenant (workload) traffic. This traffic is only dedicated for Tenant workloads which are required to access internet or any other MSFT/Public endpoints. This is used for the backward compatibility.",
  ).nullish(),
  "isWorkloadManagementNetworkEnabled": z.string().describe(
    "A workload management network is required for all the tenant (workload) traffic. This traffic is only dedicated for Tenant workloads which are required to access internet or any other MSFT/Public endpoints.",
  ).nullish(),
  "tenantInternetGatewayIds": z.array(z.string()).describe(
    "List of tenant InternetGateway resource IDs",
  ).nullish(),
  "ipv4AddressSpace": z.string().describe(
    "IPv4 Network Fabric Controller Address Space.",
  ).nullish(),
  "ipv6AddressSpace": z.string().describe(
    "IPv6 Network Fabric Controller Address Space.",
  ).nullish(),
  "nfcSku": z.string().describe("Network Fabric Controller SKU.").nullish(),
  "lastOperation": LastOperationProperties.describe(
    "Details of the last operation performed on the resource",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provides you the latest status of the NFC service, whether it is Accepted, updating, Succeeded or Failed. During this process, the states keep changing based on the status of NFC provisioning.",
  ).nullish(),
  "operationalState": z.string().describe(
    "Operational state of networkFabricController indicating if the resources of the controller are reachable and services are available.",
  ).nullish(),
  "vmProfile": VmProfile.describe(
    "The VM profile configuration for the NFC's associated compute (VM) resources.",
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

const NetworkFabricController = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Network Fabric Controller.")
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
  "properties": NetworkFabricControllerProperties.describe(
    "The NetworkFabricController Properties",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkFabricControllerPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NetworkFabricControllerPatchPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityPatchUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the network-fabric-controller (path parameter networkFabricControllerName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "annotation": z.string().describe("Switch configuration description.")
      .nullish(),
    "infrastructureExpressRouteConnections": z.array(
      ExpressRouteConnectionInformationInput,
    ).describe(
      "As part of an update, the Infrastructure ExpressRoute CircuitID should be provided to create and Provision a NFC. This Express route is dedicated for Infrastructure services. (This is a Mandatory attribute)",
    ).nullish(),
    "workloadExpressRouteConnections": z.array(
      ExpressRouteConnectionInformationInput,
    ).describe(
      "As part of an update, the workload ExpressRoute CircuitID should be provided to create and Provision a NFC. This Express route is dedicated for Workload services. (This is a Mandatory attribute).",
    ).nullish(),
    "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationInput
      .describe("Managed Resource Group configuration properties.").nullish(),
    "isWorkloadManagementNetworkEnabled": z.string().describe(
      "A workload management network is required for all the tenant (workload) traffic. This traffic is only dedicated for Tenant workloads which are required to access internet or any other MSFT/Public endpoints. Known values: True, False.",
    ).nullish(),
    "ipv4AddressSpace": z.string().describe(
      "IPv4 Network Fabric Controller Address Space.",
    ).nullish(),
    "ipv6AddressSpace": z.string().describe(
      "IPv6 Network Fabric Controller Address Space.",
    ).nullish(),
    "nfcSku": z.string().describe(
      "Network Fabric Controller SKU. Known values: Basic, Standard, HighPerformance.",
    ).nullish(),
    "vmProfile": VmProfileInput.describe(
      "The VM profile configuration for the NFC's associated compute (VM) resources.",
    ).nullish(),
  }).describe("The NetworkFabricController Properties").nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable().nullable(),
    ).describe("The identities assigned to this resource by the user.")
      .nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/networkFabricControllers. Registered at `@swamp/azure/managednetworkfabric/network-fabric-controller`. */
export const model = {
  type: "@swamp/azure/managednetworkfabric/network-fabric-controller",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: disableWorkloadManagementNetwork, enableWorkloadManagementNetwork",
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
        "Microsoft.ManagedNetworkFabric/networkFabricControllers as last read from Azure",
      schema: NetworkFabricController,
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
        "A network-fabric-controller found by list, named from its ARM ID",
      schema: NetworkFabricController,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-fabric-controller, or converge it to the definition (PUT is idempotent).",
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
        "Shows the provisioning status of Network Fabric Controller.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-fabric-controller is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates are currently not supported for the Network Fabric Controller resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the Network Fabric Controller resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-fabric-controller resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "disableWorkloadManagementNetwork": {
      description: "Disables the workloadManagementNetwork (Tenant Network).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableWorkloadManagementNetwork"],
          "disableWorkloadManagementNetwork",
          args,
          true,
        ),
    },
    "enableWorkloadManagementNetwork": {
      description: "Enables the workloadManagementNetwork (Tenant Network).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableWorkloadManagementNetwork"],
          "enableWorkloadManagementNetwork",
          args,
          true,
        ),
    },
  },
};
