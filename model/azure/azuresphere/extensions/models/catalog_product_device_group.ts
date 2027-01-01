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

// Auto-generated extension model for @swamp/azure/azuresphere/catalog-product-device-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureSphere/catalogs/products/deviceGroups.
 *
 * A device group resource belonging to a product resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups/{deviceGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups/{deviceGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups/{deviceGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups/{deviceGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01",
    ],
  },
  "list:listByProduct": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$maxpagesize",
        "wire": "$maxpagesize",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "claimDevices": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups/{deviceGroupName}/claimDevices",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "deviceIdentifiers",
        "wire": "deviceIdentifiers",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01",
    ],
  },
  "countDevices": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups/{deviceGroupName}/countDevices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureSphere",
    "resourceType": "catalogs/products/deviceGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureSphere/catalogs/{catalogName}/products/{productName}/deviceGroups/{deviceGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "catalogName": "catalogName",
      "productName": "productName",
      "deviceGroupName": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DeviceGroupPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "osFeedType": z.string().nullish(),
  "updatePolicy": z.string().nullish(),
  "allowCrashDumpsCollection": z.string().nullish(),
  "regionalDataBoundary": z.string().nullish(),
});

const DeviceGroupUpdatePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "osFeedType": z.string().nullish(),
  "updatePolicy": z.string().nullish(),
  "allowCrashDumpsCollection": z.string().nullish(),
  "regionalDataBoundary": z.string().nullish(),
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

const DeviceGroupProperties = z.looseObject({
  "description": z.string().describe("Description of the device group.")
    .nullish(),
  "osFeedType": z.string().describe(
    "Operating system feed type of the device group.",
  ).nullish(),
  "updatePolicy": z.string().describe("Update policy of the device group.")
    .nullish(),
  "allowCrashDumpsCollection": z.string().describe(
    "Flag to define if the user allows for crash dump collection.",
  ).nullish(),
  "regionalDataBoundary": z.string().describe(
    "Regional data boundary for the device group.",
  ).nullish(),
  "hasDeployment": z.boolean().describe(
    "Deployment status for the device group.",
  ).nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const DeviceGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of device group.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DeviceGroupProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DeviceGroupPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DeviceGroupUpdatePropertiesUpdate.nullish(),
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
  "catalogName": z.string().describe("Path parameter catalogName.").optional(),
  "productName": z.string().describe("Path parameter productName.").optional(),
  "name": z.string().describe(
    "Name of the catalog-product-device-group (path parameter deviceGroupName).",
  ).optional(),
  "properties": z.object({
    "description": z.string().describe("Description of the device group.")
      .nullish(),
    "osFeedType": z.string().describe(
      "Operating system feed type of the device group. Known values: Retail, RetailEval.",
    ).nullish(),
    "updatePolicy": z.string().describe(
      "Update policy of the device group. Known values: UpdateAll, No3rdPartyAppUpdates.",
    ).nullish(),
    "allowCrashDumpsCollection": z.string().describe(
      "Flag to define if the user allows for crash dump collection. Known values: Enabled, Disabled.",
    ).nullish(),
    "regionalDataBoundary": z.string().describe(
      "Regional data boundary for the device group. Known values: None, EU.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.AzureSphere/catalogs/products/deviceGroups. Registered at `@swamp/azure/azuresphere/catalog-product-device-group`. */
export const model = {
  type: "@swamp/azure/azuresphere/catalog-product-device-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, catalogName, productName, name, properties",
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
        "Microsoft.AzureSphere/catalogs/products/deviceGroups as last read from Azure",
      schema: DeviceGroup,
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
        "A catalog-product-device-group found by list, named from its ARM ID",
      schema: DeviceGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the catalog-product-device-group, or converge it to the definition (PUT is idempotent).",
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
        "Get a DeviceGroup. '.default' and '.unassigned' are system defined values and cannot be used for product or device group name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the catalog-product-device-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a DeviceGroup. '.default' and '.unassigned' are system defined values and cannot be used for product or device group name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a DeviceGroup. '.default' and '.unassigned' are system defined values and cannot be used for product or device group name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List catalog-product-device-group resources; each is stored as an item named from its ARM ID. Operations: listByProduct.",
      arguments: z.object({
        listOperation: z.enum(["listByProduct"]).default("listByProduct")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Filter the result list using the given expression",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of result items to return.",
        ).optional(),
        "$skip": z.number().int().describe(
          "The number of result items to skip.",
        ).optional(),
        "$maxpagesize": z.number().int().describe(
          "The maximum number of result items per page.",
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
    "claimDevices": {
      description:
        "Bulk claims the devices. Use '.unassigned' or '.default' for the device group and product names when bulk claiming devices to a catalog only.",
      arguments: z.object({
        "deviceIdentifiers": z.array(z.string()).describe(
          "Device identifiers of the devices to be claimed.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["claimDevices"],
          "claimDevices",
          args,
          true,
        ),
    },
    "countDevices": {
      description:
        "Counts devices in device group. '.default' and '.unassigned' are system defined values and cannot be used for product or device group name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["countDevices"],
          "countDevices",
          args,
          true,
        ),
    },
  },
};
