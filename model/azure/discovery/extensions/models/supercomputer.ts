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

// Auto-generated extension model for @swamp/azure/discovery/supercomputer
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Discovery/supercomputers.
 *
 * Get a Supercomputer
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/supercomputers/{supercomputerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/supercomputers/{supercomputerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/supercomputers/{supercomputerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/supercomputers/{supercomputerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/supercomputers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Discovery/supercomputers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Discovery",
    "resourceType": "supercomputers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Discovery/supercomputers/{supercomputerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "supercomputerName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-02-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2026-06-01",
        null,
      ],
      [
        "location",
        "2026-06-01",
        null,
      ],
      [
        "properties",
        "2026-06-01",
        null,
      ],
      [
        "properties.subnetId",
        "2026-06-01",
        null,
      ],
      [
        "properties.managementSubnetId",
        "2026-06-01",
        null,
      ],
      [
        "properties.outboundType",
        "2026-06-01",
        null,
      ],
      [
        "properties.systemSku",
        "2026-06-01",
        null,
      ],
      [
        "properties.identities",
        "2026-06-01",
        null,
      ],
      [
        "properties.identities.clusterIdentity",
        "2026-06-01",
        null,
      ],
      [
        "properties.identities.clusterIdentity.id",
        "2026-06-01",
        null,
      ],
      [
        "properties.identities.kubeletIdentity",
        "2026-06-01",
        null,
      ],
      [
        "properties.identities.kubeletIdentity.id",
        "2026-06-01",
        null,
      ],
      [
        "properties.identities.workloadIdentities",
        "2026-06-01",
        null,
      ],
      [
        "properties.customerManagedKeys",
        "2026-06-01",
        null,
      ],
      [
        "properties.diskEncryptionSetId",
        "2026-06-01",
        null,
      ],
      [
        "properties.logAnalyticsClusterId",
        "2026-06-01",
        null,
      ],
      [
        "identity",
        "2026-06-01",
        null,
      ],
      [
        "identity.type",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentityInput = z.object({
  "id": z.string().describe("The resource ID of the user assigned identity."),
});

const UserAssignedIdentityInput = z.object({});

const SupercomputerIdentitiesInput = z.object({
  "clusterIdentity": IdentityInput.describe(
    "Cluster identity ID. Set at create; cannot change.",
  ),
  "kubeletIdentity": IdentityInput.describe(
    "Kubelet identity ID used by the supercomputer.\n      This identity is used by the supercomputer at node level to access Azure resources.\n      This identity must have ManagedIdentityOperator role on the clusterIdentity. Set at create; cannot change.",
  ),
  "workloadIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "User assigned identity IDs to be used by workloads as federated credentials running on supercomputer. The key value must be the resource ID of the identity resource.",
  ).nullish(),
});

const SupercomputerPropertiesInput = z.object({
  "subnetId": z.string().describe(
    "System Subnet ID associated with managed NodePool for system resources.\n    It should have connectivity to the child NodePool subnets. Set at create; cannot change.",
  ),
  "managementSubnetId": z.string().describe(
    "System Subnet ID associated with AKS apiserver. Must be delegated to Microsoft.ContainerService/managedClusters.\n    It should have connectivity to the system subnet and nodepool subnets. Set at create; cannot change.",
  ).nullish(),
  "outboundType": z.string().describe(
    "Network egress type provisioned for the supercomputer workloads.\n    Defaults to LoadBalancer if not specified.\n    If None is specified, the customer is responsible for providing outbound connectivity for Supercomputer functionality. Known values: LoadBalancer, None. Set at create; cannot change.",
  ).nullish(),
  "systemSku": z.string().describe(
    "The SKU to use for the system node pool. Known values: Standard_D4s_v6, Standard_D4s_v5, Standard_D4s_v4. Set at create; cannot change.",
  ).nullish(),
  "identities": SupercomputerIdentitiesInput.describe(
    "Dictionary of identity properties.",
  ),
  "customerManagedKeys": z.string().describe(
    "Whether or not to use a customer managed key when encrypting data at rest Known values: Enabled, Disabled. Set at create; cannot change.",
  ).nullish(),
  "diskEncryptionSetId": z.string().describe(
    "Disk Encryption Set ID to use for Customer Managed Keys encryption. Required if Customer Managed Keys is enabled. Set at create; cannot change.",
  ).nullish(),
  "logAnalyticsClusterId": z.string().describe(
    "The Log Analytics Cluster to use for debug logs. This is required when Customer Managed Keys are enabled. Set at create; cannot change.",
  ).nullish(),
});

const SystemAssignedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity (either system assigned, or none). Known values: None, SystemAssigned.",
  ),
});

const IdentityCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const SupercomputerIdentitiesCreate: z.ZodType = z.object({
  "clusterIdentity": IdentityCreate.nullish(),
  "kubeletIdentity": IdentityCreate.nullish(),
  "workloadIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const SupercomputerPropertiesCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "managementSubnetId": z.string().nullish(),
  "outboundType": z.string().nullish(),
  "systemSku": z.string().nullish(),
  "identities": SupercomputerIdentitiesCreate.nullish(),
  "customerManagedKeys": z.string().nullish(),
  "diskEncryptionSetId": z.string().nullish(),
  "logAnalyticsClusterId": z.string().nullish(),
});

const SystemAssignedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const SupercomputerIdentitiesUpdateUpdate: z.ZodType = z.object({
  "workloadIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const SupercomputerPropertiesUpdateUpdate: z.ZodType = z.object({
  "identities": SupercomputerIdentitiesUpdateUpdate.nullish(),
});

const AzureResourceManagerCommonTypesSystemAssignedServiceIdentityUpdateUpdate:
  z.ZodType = z.object({
    "type": z.string().nullish(),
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

const Identity = z.looseObject({
  "id": z.string().describe("The resource ID of the user assigned identity.")
    .nullish(),
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const SupercomputerIdentities = z.looseObject({
  "clusterIdentity": Identity.describe("Cluster identity ID.").nullish(),
  "kubeletIdentity": Identity.describe(
    "Kubelet identity ID used by the supercomputer.\n      This identity is used by the supercomputer at node level to access Azure resources.\n      This identity must have ManagedIdentityOperator role on the clusterIdentity.",
  ).nullish(),
  "workloadIdentities": z.record(z.string(), UserAssignedIdentity.nullable())
    .describe(
      "User assigned identity IDs to be used by workloads as federated credentials running on supercomputer. The key value must be the resource ID of the identity resource.",
    ).nullish(),
});

const MoboBrokerResource = z.looseObject({
  "id": z.string().describe(
    "Resource identifier of a Managed-On-Behalf-Of broker resource",
  ).nullish(),
});

const WithMoboBrokerResources = z.looseObject({
  "moboBrokerResources": z.array(MoboBrokerResource).describe(
    "Managed-On-Behalf-Of broker resources",
  ).nullish(),
});

const SupercomputerProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "subnetId": z.string().describe(
    "System Subnet ID associated with managed NodePool for system resources.\n    It should have connectivity to the child NodePool subnets.",
  ).nullish(),
  "managementSubnetId": z.string().describe(
    "System Subnet ID associated with AKS apiserver. Must be delegated to Microsoft.ContainerService/managedClusters.\n    It should have connectivity to the system subnet and nodepool subnets.",
  ).nullish(),
  "outboundType": z.string().describe(
    "Network egress type provisioned for the supercomputer workloads.\n    Defaults to LoadBalancer if not specified.\n    If None is specified, the customer is responsible for providing outbound connectivity for Supercomputer functionality.",
  ).nullish(),
  "systemSku": z.string().describe("The SKU to use for the system node pool.")
    .nullish(),
  "identities": SupercomputerIdentities.describe(
    "Dictionary of identity properties.",
  ).nullish(),
  "customerManagedKeys": z.string().describe(
    "Whether or not to use a customer managed key when encrypting data at rest",
  ).nullish(),
  "diskEncryptionSetId": z.string().describe(
    "Disk Encryption Set ID to use for Customer Managed Keys encryption. Required if Customer Managed Keys is enabled.",
  ).nullish(),
  "logAnalyticsClusterId": z.string().describe(
    "The Log Analytics Cluster to use for debug logs. This is required when Customer Managed Keys are enabled.",
  ).nullish(),
  "managedResourceGroup": z.string().describe(
    "The resource group for resources managed on behalf of customer.",
  ).nullish(),
  "managedOnBehalfOfConfiguration": WithMoboBrokerResources.describe(
    "Managed-On-Behalf-Of configuration properties. This configuration exists for the resources where a resource provider manages those resources on behalf of the resource owner.",
  ).nullish(),
});

const SystemAssignedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "Type of managed service identity (either system assigned, or none).",
  ).nullish(),
});

const Supercomputer = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": SupercomputerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": SystemAssignedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SupercomputerPropertiesCreate.nullish(),
  "identity": SystemAssignedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": SupercomputerPropertiesUpdateUpdate.nullish(),
  "identity":
    AzureResourceManagerCommonTypesSystemAssignedServiceIdentityUpdateUpdate
      .nullish(),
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
    "Name of the supercomputer (path parameter supercomputerName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "subnetId": z.string().describe(
      "System Subnet ID associated with managed NodePool for system resources.\n    It should have connectivity to the child NodePool subnets. Set at create; cannot change.",
    ).nullish(),
    "managementSubnetId": z.string().describe(
      "System Subnet ID associated with AKS apiserver. Must be delegated to Microsoft.ContainerService/managedClusters.\n    It should have connectivity to the system subnet and nodepool subnets. Set at create; cannot change.",
    ).nullish(),
    "outboundType": z.string().describe(
      "Network egress type provisioned for the supercomputer workloads.\n    Defaults to LoadBalancer if not specified.\n    If None is specified, the customer is responsible for providing outbound connectivity for Supercomputer functionality. Known values: LoadBalancer, None. Set at create; cannot change.",
    ).nullish(),
    "systemSku": z.string().describe(
      "The SKU to use for the system node pool. Known values: Standard_D4s_v6, Standard_D4s_v5, Standard_D4s_v4. Set at create; cannot change.",
    ).nullish(),
    "identities": z.object({
      "clusterIdentity": IdentityInput.describe(
        "Cluster identity ID. Set at create; cannot change.",
      ).nullish(),
      "kubeletIdentity": IdentityInput.describe(
        "Kubelet identity ID used by the supercomputer.\n      This identity is used by the supercomputer at node level to access Azure resources.\n      This identity must have ManagedIdentityOperator role on the clusterIdentity. Set at create; cannot change.",
      ).nullish(),
      "workloadIdentities": z.record(
        z.string(),
        UserAssignedIdentityInput.nullable(),
      ).describe(
        "User assigned identity IDs to be used by workloads as federated credentials running on supercomputer. The key value must be the resource ID of the identity resource.",
      ).nullish(),
    }).describe("Dictionary of identity properties.").nullish(),
    "customerManagedKeys": z.string().describe(
      "Whether or not to use a customer managed key when encrypting data at rest Known values: Enabled, Disabled. Set at create; cannot change.",
    ).nullish(),
    "diskEncryptionSetId": z.string().describe(
      "Disk Encryption Set ID to use for Customer Managed Keys encryption. Required if Customer Managed Keys is enabled. Set at create; cannot change.",
    ).nullish(),
    "logAnalyticsClusterId": z.string().describe(
      "The Log Analytics Cluster to use for debug logs. This is required when Customer Managed Keys are enabled. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "Type of managed service identity (either system assigned, or none). Known values: None, SystemAssigned.",
    ).nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Discovery/supercomputers. Registered at `@swamp/azure/discovery/supercomputer`. */
export const model = {
  type: "@swamp/azure/discovery/supercomputer",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Discovery/supercomputers as last read from Azure",
      schema: Supercomputer,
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
      description: "A supercomputer found by list, named from its ARM ID",
      schema: Supercomputer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the supercomputer, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Supercomputer",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the supercomputer is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Supercomputer",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Supercomputer",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List supercomputer resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
