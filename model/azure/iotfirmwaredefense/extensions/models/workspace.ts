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

// Auto-generated extension model for @swamp/azure/iotfirmwaredefense/workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTFirmwareDefense/workspaces.
 *
 * Firmware analysis workspace.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.IoTFirmwareDefense/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
  },
  "generateUploadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces/{workspaceName}/generateUploadUrl",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "firmwareId",
        "wire": "firmwareId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTFirmwareDefense",
    "resourceType": "workspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTFirmwareDefense/workspaces/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2025-12-01-preview",
      "2025-08-02",
      "2025-04-01-preview",
      "2024-01-10",
      "2023-02-08-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-08-02",
        null,
      ],
      [
        "tags",
        "2024-01-10",
        null,
      ],
      [
        "location",
        "2024-01-10",
        null,
      ],
      [
        "properties",
        "2024-01-10",
        null,
      ],
      [
        "sku",
        "2025-08-02",
        null,
      ],
      [
        "sku.name",
        "2025-08-02",
        null,
      ],
      [
        "sku.tier",
        "2025-08-02",
        null,
      ],
      [
        "sku.size",
        "2025-08-02",
        null,
      ],
      [
        "sku.family",
        "2025-08-02",
        null,
      ],
      [
        "sku.capacity",
        "2025-08-02",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WorkspacePropertiesInput = z.object({});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const WorkspacePropertiesCreate: z.ZodType = z.object({});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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

const WorkspaceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const Workspace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the firmware analysis workspace.")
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
  "properties": WorkspaceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "sku": Sku.describe("The SKU (Stock Keeping Unit) assigned to this resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": WorkspacePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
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
    "Name of the workspace (path parameter workspaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": WorkspacePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "sku": SkuInput.describe(
    "The SKU (Stock Keeping Unit) assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTFirmwareDefense/workspaces. Registered at `@swamp/azure/iotfirmwaredefense/workspace`. */
export const model = {
  type: "@swamp/azure/iotfirmwaredefense/workspace",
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
        "Microsoft.IoTFirmwareDefense/workspaces as last read from Azure",
      schema: Workspace,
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
      description: "A workspace found by list, named from its ARM ID",
      schema: Workspace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace, or converge it to the definition (PUT is idempotent).",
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
      description: "Get firmware analysis workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a firmware analysis workspaces.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a firmware analysis workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "generateUploadUrl": {
      description: "Generate a URL for uploading a firmware image.",
      arguments: z.object({
        "firmwareId": z.string().describe(
          "A unique ID for the firmware to be uploaded.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateUploadUrl"],
          "generateUploadUrl",
          args,
          true,
        ),
    },
  },
};
