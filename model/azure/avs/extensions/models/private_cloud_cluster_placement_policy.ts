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

// Auto-generated extension model for @swamp/azure/avs/private-cloud-cluster-placement-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AVS/privateClouds/clusters/placementPolicies.
 *
 * A vSphere Distributed Resource Scheduler (DRS) placement policy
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/clusters/{clusterName}/placementPolicies/{placementPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/clusters/{clusterName}/placementPolicies/{placementPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/clusters/{clusterName}/placementPolicies/{placementPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/clusters/{clusterName}/placementPolicies/{placementPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/clusters/{clusterName}/placementPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AVS",
    "resourceType": "privateClouds/clusters/placementPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/clusters/{clusterName}/placementPolicies/{placementPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "privateCloudName": "privateCloudName",
      "clusterName": "clusterName",
      "placementPolicyName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VmVmPlacementPolicyPropertiesCreate: z.ZodType = z.object({
  "type": z.literal("VmVm"),
  "state": z.string().nullish(),
  "displayName": z.string().nullish(),
  "vmMembers": z.array(z.string()).nullish(),
  "affinityType": z.string().nullish(),
});

const VmHostPlacementPolicyPropertiesCreate: z.ZodType = z.object({
  "type": z.literal("VmHost"),
  "state": z.string().nullish(),
  "displayName": z.string().nullish(),
  "vmMembers": z.array(z.string()).nullish(),
  "hostMembers": z.array(z.string()).nullish(),
  "affinityType": z.string().nullish(),
  "affinityStrength": z.string().nullish(),
  "azureHybridBenefitType": z.string().nullish(),
});

const PlacementPolicyPropertiesCreate: z.ZodType = z.union([
  VmVmPlacementPolicyPropertiesCreate,
  VmHostPlacementPolicyPropertiesCreate,
  z.object({
    "type": z.string().nullish(),
    "state": z.string().nullish(),
    "displayName": z.string().nullish(),
  }),
]);

const PlacementPolicyUpdatePropertiesUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "vmMembers": z.array(z.string()).nullish(),
  "hostMembers": z.array(z.string()).nullish(),
  "affinityStrength": z.string().nullish(),
  "azureHybridBenefitType": z.string().nullish(),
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

const PlacementPolicyProperties = z.looseObject({
  "type": z.string().describe("Placement Policy type").nullish(),
  "state": z.string().describe(
    "Whether the placement policy is enabled or disabled",
  ).nullish(),
  "displayName": z.string().describe("Display name of the placement policy")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.union([
      z.string(),
      z.string(),
      z.literal("Building"),
      z.literal("Deleting"),
      z.literal("Updating"),
    ]),
  ]).describe("The provisioning state").nullish(),
});

const PlacementPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the placement policy.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PlacementPolicyProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PlacementPolicyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PlacementPolicyUpdatePropertiesUpdate.nullish(),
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
  "privateCloudName": z.string().describe("Path parameter privateCloudName.")
    .optional(),
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the private-cloud-cluster-placement-policy (path parameter placementPolicyName).",
  ).optional(),
  "properties": z.looseObject({
    "type": z.union([z.string(), z.literal("VmVm"), z.literal("VmHost")])
      .describe("Placement Policy type Known values: VmVm, VmHost.").nullish(),
    "state": z.string().describe(
      "Whether the placement policy is enabled or disabled Known values: Enabled, Disabled.",
    ).nullish(),
    "displayName": z.string().describe("Display name of the placement policy")
      .nullish(),
    "vmMembers": z.array(z.string()).describe("Virtual machine members list")
      .nullish(),
    "affinityType": z.string().describe(
      "placement policy affinity type Known values: Affinity, AntiAffinity.",
    ).nullish(),
    "hostMembers": z.array(z.string()).describe("Host members list").nullish(),
    "affinityStrength": z.string().describe(
      "vm-host placement policy affinity strength (should/must) Known values: Should, Must.",
    ).nullish(),
    "azureHybridBenefitType": z.string().describe(
      "placement policy azure hybrid benefit opt-in type Known values: SqlHost, None.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.AVS/privateClouds/clusters/placementPolicies. Registered at `@swamp/azure/avs/private-cloud-cluster-placement-policy`. */
export const model = {
  type: "@swamp/azure/avs/private-cloud-cluster-placement-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, privateCloudName, clusterName, name, properties",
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
        "Microsoft.AVS/privateClouds/clusters/placementPolicies as last read from Azure",
      schema: PlacementPolicy,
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
        "A private-cloud-cluster-placement-policy found by list, named from its ARM ID",
      schema: PlacementPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-cloud-cluster-placement-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a PlacementPolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-cloud-cluster-placement-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a PlacementPolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a PlacementPolicy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List private-cloud-cluster-placement-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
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
