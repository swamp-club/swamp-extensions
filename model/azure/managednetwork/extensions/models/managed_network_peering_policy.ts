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

// Auto-generated extension model for @swamp/azure/managednetwork/managed-network-peering-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetwork/managedNetworks/managedNetworkPeeringPolicies.
 *
 * The Get ManagedNetworkPeeringPolicies operation gets a Managed Network Peering Policy resource, specified by the  resource group, Managed Network name, and peering policy name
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetwork/managedNetworks/{managedNetworkName}/managedNetworkPeeringPolicies/{managedNetworkPeeringPolicyName}",
    "lro": true,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetwork/managedNetworks/{managedNetworkName}/managedNetworkPeeringPolicies/{managedNetworkPeeringPolicyName}",
    "lro": false,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetwork/managedNetworks/{managedNetworkName}/managedNetworkPeeringPolicies/{managedNetworkPeeringPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-06-01-preview",
    ],
  },
  "list:listByManagedNetwork": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetwork/managedNetworks/{managedNetworkName}/managedNetworkPeeringPolicies",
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
    "resourceType": "managedNetworks/managedNetworkPeeringPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetwork/managedNetworks/{managedNetworkName}/managedNetworkPeeringPolicies/{managedNetworkPeeringPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "managedNetworkName": "managedNetworkName",
      "managedNetworkPeeringPolicyName": "name",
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

const ManagedNetworkPeeringPolicyPropertiesInput = z.object({
  "type": z.string().describe(
    "Gets or sets the connectivity type of a network structure policy Known values: HubAndSpokeTopology, MeshTopology.",
  ),
  "hub": ResourceIdInput.describe("Gets or sets the hub virtual network ID")
    .nullish(),
  "spokes": z.array(ResourceIdInput).describe(
    "Gets or sets the spokes group IDs",
  ).nullish(),
  "mesh": z.array(ResourceIdInput).describe("Gets or sets the mesh group IDs")
    .nullish(),
});

const ResourceIdCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ManagedNetworkPeeringPolicyPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "hub": ResourceIdCreate.nullish(),
  "spokes": z.array(ResourceIdCreate).nullish(),
  "mesh": z.array(ResourceIdCreate).nullish(),
});

const ResourceId = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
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

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "properties": ManagedNetworkPeeringPolicyPropertiesCreate.nullish(),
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
  "managedNetworkName": z.string().describe(
    "Path parameter managedNetworkName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the managed-network-peering-policy (path parameter managedNetworkPeeringPolicyName).",
  ).optional(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ManagedNetworkPeeringPolicyPropertiesInput.describe(
    "Gets or sets the properties of a Managed Network Policy",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetwork/managedNetworks/managedNetworkPeeringPolicies. Registered at `@swamp/azure/managednetwork/managed-network-peering-policy`. */
export const model = {
  type: "@swamp/azure/managednetwork/managed-network-peering-policy",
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
        "Microsoft.ManagedNetwork/managedNetworks/managedNetworkPeeringPolicies as last read from Azure",
      schema: ManagedNetworkPeeringPolicy,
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
        "A managed-network-peering-policy found by list, named from its ARM ID",
      schema: ManagedNetworkPeeringPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-network-peering-policy, or converge it to the definition (PUT is idempotent).",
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
        "The Get ManagedNetworkPeeringPolicies operation gets a Managed Network Peering Policy resource, specified by the  resource group, Managed Network name, and peering policy name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-network-peering-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "The Delete ManagedNetworkPeeringPolicies operation deletes a Managed Network Peering Policy, specified by the  resource group, Managed Network name, and peering policy name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-network-peering-policy resources; each is stored as an item named from its ARM ID. Operations: listByManagedNetwork.",
      arguments: z.object({
        listOperation: z.enum(["listByManagedNetwork"]).default(
          "listByManagedNetwork",
        )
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
