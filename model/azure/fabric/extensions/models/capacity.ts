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

// Auto-generated extension model for @swamp/azure/fabric/capacity
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Fabric/capacities.
 *
 * Fabric Capacity resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric/capacities/{capacityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2025-01-15-preview",
      "2023-11-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric/capacities/{capacityName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2025-01-15-preview",
      "2023-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric/capacities/{capacityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2025-01-15-preview",
      "2023-11-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric/capacities/{capacityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2025-01-15-preview",
      "2023-11-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric/capacities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2025-01-15-preview",
      "2023-11-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Fabric/capacities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2025-01-15-preview",
      "2023-11-01",
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric/capacities/{capacityName}/resume",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2025-01-15-preview",
      "2023-11-01",
    ],
  },
  "suspend": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric/capacities/{capacityName}/suspend",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2025-01-15-preview",
      "2023-11-01",
    ],
  },
  "listSkusForCapacity": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric/capacities/{capacityName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2025-01-15-preview",
      "2023-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Fabric",
    "resourceType": "capacities",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Fabric/capacities/{capacityName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "capacityName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2025-01-15-preview",
      "2023-11-01",
    ],
    "fieldVersions": [
      [
        "properties.overage",
        "2026-09-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CapacityOveragePropertiesInput = z.object({
  "state": z.string().describe(
    "The capacity overage state for the Fabric capacity resource. Known values: Disabled, Enabled.",
  ).nullish(),
  "thresholdCapacityUnitHours": z.number().int().describe(
    "24-hour rolling threshold for capacity overage. Reaching this threshold results in capacity throttling.",
  ).nullish(),
});

const CapacityAdministrationInput = z.object({
  "members": z.array(z.string()).describe(
    "An array of administrator user identities.",
  ),
});

const RpSkuInput = z.object({
  "name": z.string().describe("The name of the SKU level."),
  "tier": z.string().describe(
    "The name of the Azure pricing tier to which the SKU applies. Known values: Fabric.",
  ),
});

const CapacityOveragePropertiesCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "thresholdCapacityUnitHours": z.number().int().nullish(),
});

const CapacityAdministrationCreate: z.ZodType = z.object({
  "members": z.array(z.string()).nullish(),
});

const FabricCapacityPropertiesCreate: z.ZodType = z.object({
  "overage": CapacityOveragePropertiesCreate.nullish(),
  "administration": CapacityAdministrationCreate.nullish(),
});

const RpSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const RpSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const CapacityOveragePropertiesUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "thresholdCapacityUnitHours": z.number().int().nullish(),
});

const CapacityAdministrationUpdate: z.ZodType = z.object({
  "members": z.array(z.string()).nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "overage": CapacityOveragePropertiesUpdate.nullish(),
  "administration": CapacityAdministrationUpdate.nullish(),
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

const CapacityOverageProperties = z.looseObject({
  "state": z.string().describe(
    "The capacity overage state for the Fabric capacity resource.",
  ).nullish(),
  "thresholdCapacityUnitHours": z.number().int().describe(
    "24-hour rolling threshold for capacity overage. Reaching this threshold results in capacity throttling.",
  ).nullish(),
});

const CapacityAdministration = z.looseObject({
  "members": z.array(z.string()).describe(
    "An array of administrator user identities.",
  ).nullish(),
});

const FabricCapacityProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Deleting"),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.string(),
  ]).describe(
    "The current deployment state of Microsoft Fabric resource. The provisioningState is to indicate states for resource provisioning.",
  ).nullish(),
  "state": z.string().describe(
    "The current state of Microsoft Fabric resource. The state is to indicate more states outside of resource provisioning.",
  ).nullish(),
  "overage": CapacityOverageProperties.describe(
    "The capacity overage properties of the Fabric capacity resource.",
  ).nullish(),
  "administration": CapacityAdministration.describe(
    "The capacity administration",
  ).nullish(),
});

const RpSku = z.looseObject({
  "name": z.string().describe("The name of the SKU level.").nullish(),
  "tier": z.string().describe(
    "The name of the Azure pricing tier to which the SKU applies.",
  ).nullish(),
});

const FabricCapacity = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Microsoft Fabric capacity. It must be a minimum of 3 characters, and a maximum of 63.",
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
  "properties": FabricCapacityProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "sku": RpSku.describe("The SKU details").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FabricCapacityPropertiesCreate.nullish(),
  "sku": RpSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": RpSkuUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties", "sku"];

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
    "Name of the capacity (path parameter capacityName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "overage": CapacityOveragePropertiesInput.describe(
      "The capacity overage properties of the Fabric capacity resource.",
    ).nullish(),
    "administration": CapacityAdministrationInput.describe(
      "The capacity administration",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "sku": RpSkuInput.describe("The SKU details").nullish(),
});

/** Swamp extension model for Microsoft.Fabric/capacities. Registered at `@swamp/azure/fabric/capacity`. */
export const model = {
  type: "@swamp/azure/fabric/capacity",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, sku",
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
      description: "Microsoft.Fabric/capacities as last read from Azure",
      schema: FabricCapacity,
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
      description: "A capacity found by list, named from its ARM ID",
      schema: FabricCapacity,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the capacity, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a FabricCapacity",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the capacity is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a FabricCapacity",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a FabricCapacity",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List capacity resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "resume": {
      description:
        "Resume operation of the specified Fabric capacity instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
    "suspend": {
      description:
        "Suspend operation of the specified Fabric capacity instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["suspend"], "suspend", args, true),
    },
    "listSkusForCapacity": {
      description: "List eligible SKUs for a Microsoft Fabric resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSkusForCapacity"],
          "listSkusForCapacity",
          args,
          false,
        ),
    },
  },
};
