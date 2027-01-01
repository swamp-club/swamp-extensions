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

// Auto-generated extension model for @swamp/azure/scvmm/vmm-server-inventory-item
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ScVmm/vmmServers/inventoryItems.
 *
 * Defines the inventory item.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/vmmServers/{vmmServerName}/inventoryItems/{inventoryItemResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/vmmServers/{vmmServerName}/inventoryItems/{inventoryItemResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/vmmServers/{vmmServerName}/inventoryItems/{inventoryItemResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
  "list:listByVmmServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/vmmServers/{vmmServerName}/inventoryItems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ScVmm",
    "resourceType": "vmmServers/inventoryItems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ScVmm/vmmServers/{vmmServerName}/inventoryItems/{inventoryItemResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vmmServerName": "vmmServerName",
      "inventoryItemResourceName": "name",
    },
    "knownApiVersions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
      "2022-05-21-preview",
      "2020-06-05-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-07",
        null,
      ],
      [
        "properties",
        "2023-10-07",
        null,
      ],
      [
        "properties.inventoryType",
        "2023-10-07",
        null,
      ],
      [
        "kind",
        "2023-10-07",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const InventoryItemPropertiesInput = z.looseObject({
  "inventoryType": z.string().describe(
    "They inventory type. Known values: Cloud, VirtualNetwork, VirtualMachine, VirtualMachineTemplate.",
  ),
});

const CloudInventoryItemCreate: z.ZodType = z.object({
  "inventoryType": z.literal("Cloud"),
});

const VirtualNetworkInventoryItemCreate: z.ZodType = z.object({
  "inventoryType": z.literal("VirtualNetwork"),
});

const VirtualMachineTemplateInventoryItemCreate: z.ZodType = z.object({
  "inventoryType": z.literal("VirtualMachineTemplate"),
});

const InventoryItemDetailsCreate: z.ZodType = z.object({
  "inventoryItemId": z.string().nullish(),
  "inventoryItemName": z.string().nullish(),
});

const VirtualMachineInventoryItemCreate: z.ZodType = z.object({
  "inventoryType": z.literal("VirtualMachine"),
  "ipAddresses": z.array(z.string()).nullish(),
  "cloud": InventoryItemDetailsCreate.nullish(),
});

const InventoryItemPropertiesCreate: z.ZodType = z.union([
  CloudInventoryItemCreate,
  VirtualNetworkInventoryItemCreate,
  VirtualMachineTemplateInventoryItemCreate,
  VirtualMachineInventoryItemCreate,
  z.object({
    "inventoryType": z.string().nullish(),
  }),
]);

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

const InventoryItemProperties = z.looseObject({
  "inventoryType": z.string().describe("They inventory type.").nullish(),
  "managedResourceId": z.string().describe(
    "Gets the tracked resource id corresponding to the inventory resource.",
  ).nullish(),
  "uuid": z.string().describe(
    "Gets the UUID (which is assigned by Vmm) for the inventory item.",
  ).nullish(),
  "inventoryItemName": z.string().describe(
    "Gets the Managed Object name in Vmm for the inventory item.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("Created"),
  ]).describe("Provisioning state of the resource.").nullish(),
});

const InventoryItem = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the inventoryItem.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": InventoryItemProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": InventoryItemPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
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
  "vmmServerName": z.string().describe("Path parameter vmmServerName.")
    .optional(),
  "name": z.string().describe(
    "Name of the vmm-server-inventory-item (path parameter inventoryItemResourceName).",
  ).optional(),
  "properties": InventoryItemPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ScVmm/vmmServers/inventoryItems. Registered at `@swamp/azure/scvmm/vmm-server-inventory-item`. */
export const model = {
  type: "@swamp/azure/scvmm/vmm-server-inventory-item",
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
        "Microsoft.ScVmm/vmmServers/inventoryItems as last read from Azure",
      schema: InventoryItem,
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
        "A vmm-server-inventory-item found by list, named from its ARM ID",
      schema: InventoryItem,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vmm-server-inventory-item, or converge it to the definition (PUT is idempotent).",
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
      description: "Shows an inventory item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vmm-server-inventory-item is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an inventoryItem.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vmm-server-inventory-item resources; each is stored as an item named from its ARM ID. Operations: listByVmmServer.",
      arguments: z.object({
        listOperation: z.enum(["listByVmmServer"]).default("listByVmmServer")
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
