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

// Auto-generated extension model for @swamp/azure/connectedvmwarevsphere/vcenter-inventory-item
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ConnectedVMwarevSphere/vcenters/inventoryItems.
 *
 * Implements InventoryItem GET method.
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
  dropKeys,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/vcenters/{vcenterName}/inventoryItems/{inventoryItemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/vcenters/{vcenterName}/inventoryItems/{inventoryItemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/vcenters/{vcenterName}/inventoryItems/{inventoryItemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "list:listByVCenter": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/vcenters/{vcenterName}/inventoryItems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ConnectedVMwarevSphere",
    "resourceType": "vcenters/inventoryItems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/vcenters/{vcenterName}/inventoryItems/{inventoryItemName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vcenterName": "vcenterName",
      "inventoryItemName": "name",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2023-10-01",
        null,
      ],
      [
        "properties.inventoryType",
        "2023-10-01",
        null,
      ],
      [
        "properties.managedResourceId",
        "2023-10-01",
        null,
      ],
      [
        "properties.moRefId",
        "2023-10-01",
        null,
      ],
      [
        "properties.moName",
        "2023-10-01",
        null,
      ],
      [
        "kind",
        "2023-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const InventoryItemPropertiesInput = z.looseObject({
  "inventoryType": z.string().describe(
    "They inventory type. Known values: ResourcePool, VirtualMachine, VirtualMachineTemplate, VirtualNetwork, Cluster, Datastore, Host.",
  ),
  "managedResourceId": z.string().describe(
    "Gets or sets the tracked resource id corresponding to the inventory resource.",
  ).nullish(),
  "moRefId": z.string().describe(
    "Gets or sets the MoRef (Managed Object Reference) ID for the inventory item.",
  ).nullish(),
  "moName": z.string().describe(
    "Gets or sets the vCenter Managed Object name for the inventory item.",
  ).nullish(),
});

const InventoryItemDetailsCreate: z.ZodType = z.object({
  "inventoryItemId": z.string().nullish(),
  "moName": z.string().nullish(),
  "inventoryType": z.string().nullish(),
});

const ResourcePoolInventoryItemCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState"]),
  z.looseObject({
    "inventoryType": z.literal("ResourcePool"),
    "managedResourceId": z.string().nullish(),
    "moRefId": z.string().nullish(),
    "moName": z.string().nullish(),
    "parent": InventoryItemDetailsCreate.nullish(),
  }),
);

const VirtualDiskInventoryCreate: z.ZodType = z.object({
  "diskName": z.string().nullish(),
});

const StorageProfileInventoryCreate: z.ZodType = z.object({
  "disks": z.array(VirtualDiskInventoryCreate).nullish(),
});

const NetworkInterfaceInventoryCreate: z.ZodType = z.object({});

const NetworkProfileInventoryCreate: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfaceInventoryCreate).nullish(),
});

const VirtualMachineInventoryItemCreate: z.ZodType = z.preprocess(
  dropKeys([
    "provisioningState",
    "powerState",
    "toolsRunningStatus",
    "toolsVersionStatus",
    "toolsVersion",
    "firmwareType",
    "changeTrackingSupported",
    "changeTrackingEnabled",
    "maxSnapshots",
    "numberOfSnapshots",
    "diskEnabledUuid",
    "computerName",
    "memorySizeMB",
    "numCPUs",
  ]),
  z.looseObject({
    "inventoryType": z.literal("VirtualMachine"),
    "managedResourceId": z.string().nullish(),
    "moRefId": z.string().nullish(),
    "moName": z.string().nullish(),
    "osType": z.string().nullish(),
    "osName": z.string().nullish(),
    "ipAddresses": z.array(z.string()).nullish(),
    "folderPath": z.string().nullish(),
    "host": InventoryItemDetailsCreate.nullish(),
    "resourcePool": InventoryItemDetailsCreate.nullish(),
    "cluster": InventoryItemDetailsCreate.nullish(),
    "instanceUuid": z.string().nullish(),
    "smbiosUuid": z.string().nullish(),
    "storageProfile": StorageProfileInventoryCreate.nullish(),
    "networkProfile": NetworkProfileInventoryCreate.nullish(),
  }),
);

const VirtualMachineTemplateInventoryItemCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState", "toolsVersionStatus", "toolsVersion"]),
  z.looseObject({
    "inventoryType": z.literal("VirtualMachineTemplate"),
    "managedResourceId": z.string().nullish(),
    "moRefId": z.string().nullish(),
    "moName": z.string().nullish(),
    "memorySizeMB": z.number().int().nullish(),
    "numCPUs": z.number().int().nullish(),
    "numCoresPerSocket": z.number().int().nullish(),
    "osType": z.string().nullish(),
    "osName": z.string().nullish(),
    "folderPath": z.string().nullish(),
  }),
);

const VirtualNetworkInventoryItemCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState"]),
  z.looseObject({
    "inventoryType": z.literal("VirtualNetwork"),
    "managedResourceId": z.string().nullish(),
    "moRefId": z.string().nullish(),
    "moName": z.string().nullish(),
  }),
);

const ClusterInventoryItemCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState"]),
  z.looseObject({
    "inventoryType": z.literal("Cluster"),
    "managedResourceId": z.string().nullish(),
    "moRefId": z.string().nullish(),
    "moName": z.string().nullish(),
  }),
);

const DatastoreInventoryItemCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState"]),
  z.looseObject({
    "inventoryType": z.literal("Datastore"),
    "managedResourceId": z.string().nullish(),
    "moRefId": z.string().nullish(),
    "moName": z.string().nullish(),
    "capacityGB": z.number().int().nullish(),
    "freeSpaceGB": z.number().int().nullish(),
  }),
);

const HostInventoryItemCreate: z.ZodType = z.preprocess(
  dropKeys([
    "provisioningState",
    "numCoresPerSocket",
    "numSockets",
    "version",
    "cpuModel",
    "memorySizeGB",
    "powerState",
  ]),
  z.looseObject({
    "inventoryType": z.literal("Host"),
    "managedResourceId": z.string().nullish(),
    "moRefId": z.string().nullish(),
    "moName": z.string().nullish(),
    "parent": InventoryItemDetailsCreate.nullish(),
  }),
);

const InventoryItemPropertiesCreate: z.ZodType = z.union([
  ResourcePoolInventoryItemCreate,
  VirtualMachineInventoryItemCreate,
  VirtualMachineTemplateInventoryItemCreate,
  VirtualNetworkInventoryItemCreate,
  ClusterInventoryItemCreate,
  DatastoreInventoryItemCreate,
  HostInventoryItemCreate,
  z.object({
    "inventoryType": z.string().nullish(),
    "managedResourceId": z.string().nullish(),
    "moRefId": z.string().nullish(),
    "moName": z.string().nullish(),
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
    "Gets or sets the tracked resource id corresponding to the inventory resource.",
  ).nullish(),
  "moRefId": z.string().describe(
    "Gets or sets the MoRef (Managed Object Reference) ID for the inventory item.",
  ).nullish(),
  "moName": z.string().describe(
    "Gets or sets the vCenter Managed Object name for the inventory item.",
  ).nullish(),
  "provisioningState": z.string().describe("Gets the provisioning state.")
    .nullish(),
});

const InventoryItem = z.looseObject({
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
  "properties": InventoryItemProperties.describe("Resource properties.")
    .nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": InventoryItemPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "vcenterName": z.string().describe("Path parameter vcenterName.").optional(),
  "name": z.string().describe(
    "Name of the vcenter-inventory-item (path parameter inventoryItemName).",
  ).optional(),
  "properties": InventoryItemPropertiesInput.describe("Resource properties.")
    .nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ConnectedVMwarevSphere/vcenters/inventoryItems. Registered at `@swamp/azure/connectedvmwarevsphere/vcenter-inventory-item`. */
export const model = {
  type: "@swamp/azure/connectedvmwarevsphere/vcenter-inventory-item",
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
        "Microsoft.ConnectedVMwarevSphere/vcenters/inventoryItems as last read from Azure",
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
        "A vcenter-inventory-item found by list, named from its ARM ID",
      schema: InventoryItem,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vcenter-inventory-item, or converge it to the definition (PUT is idempotent).",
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
      description: "Implements InventoryItem GET method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vcenter-inventory-item is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Implements inventoryItem DELETE method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vcenter-inventory-item resources; each is stored as an item named from its ARM ID. Operations: listByVCenter.",
      arguments: z.object({
        listOperation: z.enum(["listByVCenter"]).default("listByVCenter")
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
