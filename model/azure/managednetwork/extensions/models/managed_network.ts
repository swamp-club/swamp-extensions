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

// Auto-generated extension model for @swamp/azure/managednetwork/managed-network
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetwork/managedNetworks.
 *
 * The Get ManagedNetworks operation gets a Managed Network Resource, specified by the resource group and Managed Network name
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetwork/managedNetworks/{managedNetworkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetwork/managedNetworks/{managedNetworkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetwork/managedNetworks/{managedNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetwork/managedNetworks/{managedNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-06-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetwork/managedNetworks",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-06-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetwork/managedNetworks",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedNetwork",
    "resourceType": "managedNetworks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetwork/managedNetworks/{managedNetworkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "managedNetworkName": "name",
    },
    "knownApiVersions": [
      "2019-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ResourceIdInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
});

const ScopeInput = z.object({
  "managementGroups": z.array(ResourceIdInput).describe(
    "The collection of management groups covered by the Managed Network",
  ).nullish(),
  "subscriptions": z.array(ResourceIdInput).describe(
    "The collection of subscriptions covered by the Managed Network",
  ).nullish(),
  "virtualNetworks": z.array(ResourceIdInput).describe(
    "The collection of virtual nets covered by the Managed Network",
  ).nullish(),
  "subnets": z.array(ResourceIdInput).describe(
    "The collection of  subnets covered by the Managed Network",
  ).nullish(),
});

const ManagedNetworkPropertiesInput = z.object({
  "scope": ScopeInput.describe(
    "The collection of management groups, subscriptions, virtual networks, and subnets by the Managed Network. This is a read-only property that is reflective of all ScopeAssignments for this Managed Network",
  ).nullish(),
});

const ResourceIdCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ScopeCreate: z.ZodType = z.object({
  "managementGroups": z.array(ResourceIdCreate).nullish(),
  "subscriptions": z.array(ResourceIdCreate).nullish(),
  "virtualNetworks": z.array(ResourceIdCreate).nullish(),
  "subnets": z.array(ResourceIdCreate).nullish(),
});

const ManagedNetworkPropertiesCreate: z.ZodType = z.object({
  "scope": ScopeCreate.nullish(),
});

const ResourceId = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const Scope = z.looseObject({
  "managementGroups": z.array(ResourceId).describe(
    "The collection of management groups covered by the Managed Network",
  ).nullish(),
  "subscriptions": z.array(ResourceId).describe(
    "The collection of subscriptions covered by the Managed Network",
  ).nullish(),
  "virtualNetworks": z.array(ResourceId).describe(
    "The collection of virtual nets covered by the Managed Network",
  ).nullish(),
  "subnets": z.array(ResourceId).describe(
    "The collection of  subnets covered by the Managed Network",
  ).nullish(),
});

const ManagedNetworkGroupProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the ManagedNetwork resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "managementGroups": z.array(ResourceId).describe(
    "The collection of management groups covered by the Managed Network",
  ).nullish(),
  "subscriptions": z.array(ResourceId).describe(
    "The collection of subscriptions covered by the Managed Network",
  ).nullish(),
  "virtualNetworks": z.array(ResourceId).describe(
    "The collection of virtual nets covered by the Managed Network",
  ).nullish(),
  "subnets": z.array(ResourceId).describe(
    "The collection of  subnets covered by the Managed Network",
  ).nullish(),
});

const ManagedNetworkGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Compute/virtualMachines or Microsoft.Storage/storageAccounts.",
  ).nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ManagedNetworkGroupProperties.describe(
    "Gets or sets the properties of a network group",
  ).nullish(),
  "kind": z.string().describe(
    "Responsibility role under which this Managed Network Group will be created",
  ).nullish(),
});

const ManagedNetworkPeeringPolicyProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the ManagedNetwork resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe(
    "Gets or sets the connectivity type of a network structure policy",
  ).nullish(),
  "hub": ResourceId.describe("Gets or sets the hub virtual network ID")
    .nullish(),
  "spokes": z.array(ResourceId).describe("Gets or sets the spokes group IDs")
    .nullish(),
  "mesh": z.array(ResourceId).describe("Gets or sets the mesh group IDs")
    .nullish(),
});

const ManagedNetworkPeeringPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Compute/virtualMachines or Microsoft.Storage/storageAccounts.",
  ).nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ManagedNetworkPeeringPolicyProperties.describe(
    "Gets or sets the properties of a Managed Network Policy",
  ).nullish(),
});

const ConnectivityCollection = z.looseObject({
  "groups": z.array(ManagedNetworkGroup).describe(
    "The collection of connectivity related Managed Network Groups within the Managed Network",
  ).nullish(),
  "peerings": z.array(ManagedNetworkPeeringPolicy).describe(
    "The collection of Managed Network Peering Policies within the Managed Network",
  ).nullish(),
});

const ManagedNetworkProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the ManagedNetwork resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "scope": Scope.describe(
    "The collection of management groups, subscriptions, virtual networks, and subnets by the Managed Network. This is a read-only property that is reflective of all ScopeAssignments for this Managed Network",
  ).nullish(),
  "connectivity": ConnectivityCollection.describe(
    "The collection of groups and policies concerned with connectivity",
  ).nullish(),
});

const ManagedNetwork = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Compute/virtualMachines or Microsoft.Storage/storageAccounts.",
  ).nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": ManagedNetworkProperties.describe("The MNC properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ManagedNetworkPropertiesCreate.nullish(),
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
    "Name of the managed-network (path parameter managedNetworkName).",
  ).optional(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": ManagedNetworkPropertiesInput.describe("The MNC properties")
    .nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetwork/managedNetworks. Registered at `@swamp/azure/managednetwork/managed-network`. */
export const model = {
  type: "@swamp/azure/managednetwork/managed-network",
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
        "Microsoft.ManagedNetwork/managedNetworks as last read from Azure",
      schema: ManagedNetwork,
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
      description: "A managed-network found by list, named from its ARM ID",
      schema: ManagedNetwork,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-network, or converge it to the definition (PUT is idempotent).",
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
        "The Get ManagedNetworks operation gets a Managed Network Resource, specified by the resource group and Managed Network name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-network is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the specified Managed Network resource tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "The Delete ManagedNetworks operation deletes a Managed Network Resource, specified by the  resource group and Managed Network name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-network resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "May be used to limit the number of results in a page for list queries.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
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
