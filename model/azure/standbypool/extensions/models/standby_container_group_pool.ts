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

// Auto-generated extension model for @swamp/azure/standbypool/standby-container-group-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StandbyPool/standbyContainerGroupPools.
 *
 * A StandbyContainerGroupPoolResource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StandbyPool/standbyContainerGroupPools/{standbyContainerGroupPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-10-01",
      "2025-03-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2023-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StandbyPool/standbyContainerGroupPools/{standbyContainerGroupPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-10-01",
      "2025-03-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2023-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StandbyPool/standbyContainerGroupPools/{standbyContainerGroupPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-10-01",
      "2025-03-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2023-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StandbyPool/standbyContainerGroupPools/{standbyContainerGroupPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2025-10-01",
      "2025-03-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2023-12-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StandbyPool/standbyContainerGroupPools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-10-01",
      "2025-03-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2023-12-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StandbyPool/standbyContainerGroupPools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-10-01",
      "2025-03-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2023-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StandbyPool",
    "resourceType": "standbyContainerGroupPools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StandbyPool/standbyContainerGroupPools/{standbyContainerGroupPoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "standbyContainerGroupPoolName": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-10-01",
      "2025-03-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2023-12-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.elasticityProfile.dynamicSizing",
        "2025-10-01",
        null,
      ],
      [
        "properties.zones",
        "2025-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DynamicSizingInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether dynamic sizing is enabled for the standby pool.",
  ).nullish(),
});

const StandbyContainerGroupPoolElasticityProfileInput = z.object({
  "maxReadyCapacity": z.number().int().describe(
    "Specifies maximum number of standby container groups in the standby pool.",
  ),
  "refillPolicy": z.string().describe(
    "Specifies refill policy of the pool. Known values: always.",
  ).nullish(),
  "dynamicSizing": DynamicSizingInput.describe(
    "Specifies the dynamic sizing configuration.",
  ).nullish(),
});

const ContainerGroupProfileInput = z.object({
  "id": z.string().describe(
    "Specifies container group profile id of standby container groups.",
  ),
  "revision": z.number().int().describe(
    "Specifies revision of container group profile.",
  ).nullish(),
});

const SubnetInput = z.object({
  "id": z.string().describe("Specifies ARM resource id of the subnet."),
});

const ContainerGroupPropertiesInput = z.object({
  "containerGroupProfile": ContainerGroupProfileInput.describe(
    "Specifies container group profile of standby container groups.",
  ),
  "subnetIds": z.array(SubnetInput).describe(
    "Specifies subnet Ids for container group.",
  ).nullish(),
});

const DynamicSizingCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const StandbyContainerGroupPoolElasticityProfileCreate: z.ZodType = z.object({
  "maxReadyCapacity": z.number().int().nullish(),
  "refillPolicy": z.string().nullish(),
  "dynamicSizing": DynamicSizingCreate.nullish(),
});

const ContainerGroupProfileCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "revision": z.number().int().nullish(),
});

const SubnetCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ContainerGroupPropertiesCreate: z.ZodType = z.object({
  "containerGroupProfile": ContainerGroupProfileCreate.nullish(),
  "subnetIds": z.array(SubnetCreate).nullish(),
});

const StandbyContainerGroupPoolResourcePropertiesCreate: z.ZodType = z.object({
  "elasticityProfile": StandbyContainerGroupPoolElasticityProfileCreate
    .nullish(),
  "containerGroupProperties": ContainerGroupPropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const DynamicSizingUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const StandbyContainerGroupPoolElasticityProfileUpdate: z.ZodType = z.object({
  "maxReadyCapacity": z.number().int().nullish(),
  "refillPolicy": z.string().nullish(),
  "dynamicSizing": DynamicSizingUpdate.nullish(),
});

const ContainerGroupProfileUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "revision": z.number().int().nullish(),
});

const SubnetUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ContainerGroupPropertiesUpdate: z.ZodType = z.object({
  "containerGroupProfile": ContainerGroupProfileUpdate.nullish(),
  "subnetIds": z.array(SubnetUpdate).nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "elasticityProfile": StandbyContainerGroupPoolElasticityProfileUpdate
    .nullish(),
  "containerGroupProperties": ContainerGroupPropertiesUpdate.nullish(),
  "zones": z.array(z.string()).nullish(),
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

const DynamicSizing = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether dynamic sizing is enabled for the standby pool.",
  ).nullish(),
});

const StandbyContainerGroupPoolElasticityProfile = z.looseObject({
  "maxReadyCapacity": z.number().int().describe(
    "Specifies maximum number of standby container groups in the standby pool.",
  ).nullish(),
  "refillPolicy": z.string().describe("Specifies refill policy of the pool.")
    .nullish(),
  "dynamicSizing": DynamicSizing.describe(
    "Specifies the dynamic sizing configuration.",
  ).nullish(),
});

const ContainerGroupProfile = z.looseObject({
  "id": z.string().describe(
    "Specifies container group profile id of standby container groups.",
  ).nullish(),
  "revision": z.number().int().describe(
    "Specifies revision of container group profile.",
  ).nullish(),
});

const Subnet = z.looseObject({
  "id": z.string().describe("Specifies ARM resource id of the subnet.")
    .nullish(),
});

const ContainerGroupProperties = z.looseObject({
  "containerGroupProfile": ContainerGroupProfile.describe(
    "Specifies container group profile of standby container groups.",
  ).nullish(),
  "subnetIds": z.array(Subnet).describe(
    "Specifies subnet Ids for container group.",
  ).nullish(),
});

const StandbyContainerGroupPoolResourceProperties = z.looseObject({
  "elasticityProfile": StandbyContainerGroupPoolElasticityProfile.describe(
    "Specifies elasticity profile of standby container group pools.",
  ).nullish(),
  "containerGroupProperties": ContainerGroupProperties.describe(
    "Specifies container group properties of standby container group pools.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "Specifies zones of standby container group pools.",
  ).nullish(),
  "provisioningState": z.union([z.string(), z.string(), z.literal("Deleting")])
    .describe("The status of the last operation.").nullish(),
});

const StandbyContainerGroupPoolResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the standby container group pool")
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
  "properties": StandbyContainerGroupPoolResourceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": StandbyContainerGroupPoolResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
    "Name of the standby-container-group-pool (path parameter standbyContainerGroupPoolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "elasticityProfile": StandbyContainerGroupPoolElasticityProfileInput
      .describe(
        "Specifies elasticity profile of standby container group pools.",
      ).nullish(),
    "containerGroupProperties": ContainerGroupPropertiesInput.describe(
      "Specifies container group properties of standby container group pools.",
    ).nullish(),
    "zones": z.array(z.string()).describe(
      "Specifies zones of standby container group pools.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.StandbyPool/standbyContainerGroupPools. Registered at `@swamp/azure/standbypool/standby-container-group-pool`. */
export const model = {
  type: "@swamp/azure/standbypool/standby-container-group-pool",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties",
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
        "Microsoft.StandbyPool/standbyContainerGroupPools as last read from Azure",
      schema: StandbyContainerGroupPoolResource,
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
        "A standby-container-group-pool found by list, named from its ARM ID",
      schema: StandbyContainerGroupPoolResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the standby-container-group-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a StandbyContainerGroupPoolResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the standby-container-group-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a StandbyContainerGroupPoolResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a StandbyContainerGroupPoolResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List standby-container-group-pool resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
