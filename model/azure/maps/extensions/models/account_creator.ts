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

// Auto-generated extension model for @swamp/azure/maps/account-creator
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Maps/accounts/creators.
 *
 * An Azure resource which represents Maps Creator product and provides ability to manage private location data.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}/creators/{creatorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}/creators/{creatorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}/creators/{creatorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}/creators/{creatorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
    ],
  },
  "list:listByAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}/creators",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Maps",
    "resourceType": "accounts/creators",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maps/accounts/{accountName}/creators/{creatorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "creatorName": "name",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2024-07-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-08-01-preview",
      "2023-06-01",
      "2021-12-01-preview",
      "2021-07-01-preview",
      "2021-02-01",
      "2020-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-12-01",
        null,
      ],
      [
        "tags",
        "2021-02-01",
        null,
      ],
      [
        "location",
        "2021-02-01",
        null,
      ],
      [
        "properties",
        "2021-02-01",
        null,
      ],
      [
        "properties.storageUnits",
        "2021-02-01",
        null,
      ],
      [
        "properties.totalStorageUnitSizeInBytes",
        "2026-12-01",
        null,
      ],
      [
        "properties.consumedStorageUnitSizeInBytes",
        "2026-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CreatorPropertiesInput = z.object({
  "storageUnits": z.number().int().describe(
    "The storage units to be allocated. Integer values from 1 to 100, inclusive.",
  ),
  "totalStorageUnitSizeInBytes": z.number().int().describe(
    "The total allocated storage unit size in bytes for the creator resource.",
  ).nullish(),
  "consumedStorageUnitSizeInBytes": z.number().int().describe(
    "The consumed storage unit size in bytes for the creator resource.",
  ).nullish(),
});

const CreatorPropertiesCreate: z.ZodType = z.object({
  "storageUnits": z.number().int().nullish(),
  "totalStorageUnitSizeInBytes": z.number().int().nullish(),
  "consumedStorageUnitSizeInBytes": z.number().int().nullish(),
});

const CreatorPropertiesUpdate: z.ZodType = z.object({
  "storageUnits": z.number().int().nullish(),
  "totalStorageUnitSizeInBytes": z.number().int().nullish(),
  "consumedStorageUnitSizeInBytes": z.number().int().nullish(),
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

const CreatorProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The state of the resource provisioning, terminal states: Succeeded, Failed, Canceled",
  ).nullish(),
  "storageUnits": z.number().int().describe(
    "The storage units to be allocated. Integer values from 1 to 100, inclusive.",
  ).nullish(),
  "totalStorageUnitSizeInBytes": z.number().int().describe(
    "The total allocated storage unit size in bytes for the creator resource.",
  ).nullish(),
  "consumedStorageUnitSizeInBytes": z.number().int().describe(
    "The consumed storage unit size in bytes for the creator resource.",
  ).nullish(),
});

const Creator = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Maps Creator instance.")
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
  "properties": CreatorProperties.describe("The Creator resource properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CreatorPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": CreatorPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the account-creator (path parameter creatorName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": CreatorPropertiesInput.describe(
    "The Creator resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Maps/accounts/creators. Registered at `@swamp/azure/maps/account-creator`. */
export const model = {
  type: "@swamp/azure/maps/account-creator",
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
      description: "Microsoft.Maps/accounts/creators as last read from Azure",
      schema: Creator,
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
      description: "A account-creator found by list, named from its ARM ID",
      schema: Creator,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-creator, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Maps Creator resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-creator is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the Maps Creator resource. Only a subset of the parameters may be updated after creation, such as Tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Maps Creator resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-creator resources; each is stored as an item named from its ARM ID. Operations: listByAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAccount"]).default("listByAccount")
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
