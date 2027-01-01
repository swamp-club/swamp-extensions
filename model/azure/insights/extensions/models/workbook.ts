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

// Auto-generated extension model for @swamp/azure/insights/workbook
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/workbooks.
 *
 * A workbook definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}",
    "lro": false,
    "query": [
      {
        "arg": "sourceId",
        "wire": "sourceId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01",
      "2022-04-01",
      "2021-08-01",
      "2021-03-08",
      "2020-10-20",
      "2018-06-17-preview",
      "2015-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}",
    "lro": false,
    "query": [
      {
        "arg": "canFetchContent",
        "wire": "canFetchContent",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01",
      "2022-04-01",
      "2021-08-01",
      "2021-03-08",
      "2020-10-20",
      "2018-06-17-preview",
      "2015-05-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}",
    "lro": false,
    "query": [
      {
        "arg": "sourceId",
        "wire": "sourceId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01",
      "2022-04-01",
      "2021-08-01",
      "2021-03-08",
      "2020-10-20",
      "2018-06-17-preview",
      "2015-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-06-01",
      "2022-04-01",
      "2021-08-01",
      "2021-03-08",
      "2020-10-20",
      "2018-06-17-preview",
      "2015-05-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/workbooks",
    "lro": false,
    "query": [
      {
        "arg": "category",
        "wire": "category",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "canFetchContent",
        "wire": "canFetchContent",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01",
      "2022-04-01",
      "2021-08-01",
      "2021-03-08",
      "2020-10-20",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks",
    "lro": false,
    "query": [
      {
        "arg": "category",
        "wire": "category",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "sourceId",
        "wire": "sourceId",
      },
      {
        "arg": "canFetchContent",
        "wire": "canFetchContent",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-01",
      "2022-04-01",
      "2021-08-01",
      "2021-03-08",
      "2020-10-20",
      "2018-06-17-preview",
      "2015-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "workbooks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/workbooks/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2023-06-01",
      "2022-04-01",
      "2021-08-01",
      "2021-03-08",
      "2020-10-20",
      "2018-06-17-preview",
      "2015-05-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2020-10-20",
        null,
      ],
      [
        "properties.displayName",
        "2020-10-20",
        null,
      ],
      [
        "properties.sourceId",
        "2020-10-20",
        null,
      ],
      [
        "properties.storageUri",
        "2020-10-20",
        null,
      ],
      [
        "properties.description",
        "2021-03-08",
        null,
      ],
      [
        "identity",
        "2020-10-20",
        null,
      ],
      [
        "identity.type",
        "2020-10-20",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2020-10-20",
        null,
      ],
      [
        "etag",
        "2020-10-20",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UserAssignedIdentityInput = z.object({});

const WorkbookResourceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const WorkbookPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "serializedData": z.string().nullable().nullish(),
  "version": z.string().nullish(),
  "category": z.string().nullish(),
  "tags": z.array(z.string()).nullish(),
  "sourceId": z.string().nullish(),
  "storageUri": z.string().nullable().nullish(),
  "description": z.string().nullable().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const WorkbookResourceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const WorkbookPropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "serializedData": z.string().nullish(),
  "category": z.string().nullish(),
  "tags": z.array(z.string()).nullish(),
  "description": z.string().nullable().nullish(),
  "revision": z.string().nullable().nullish(),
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

const WorkbookProperties = z.looseObject({
  "displayName": z.string().describe(
    "The user-defined name (display name) of the workbook.",
  ).nullish(),
  "serializedData": z.string().nullable().describe(
    "Configuration of this particular workbook. Configuration data is a string containing valid JSON",
  ).nullish(),
  "version": z.string().describe(
    "Workbook schema version format, like 'Notebook/1.0', which should match the workbook in serializedData",
  ).nullish(),
  "timeModified": z.string().describe(
    "Date and time in UTC of the last modification that was made to this workbook definition.",
  ).nullish(),
  "category": z.string().describe(
    "Workbook category, as defined by the user at creation time.",
  ).nullish(),
  "tags": z.array(z.string()).describe(
    "Being deprecated, please use the other tags field",
  ).nullish(),
  "userId": z.string().describe(
    "Unique user id of the specific user that owns this workbook.",
  ).nullish(),
  "sourceId": z.string().describe("ResourceId for a source resource.")
    .nullish(),
  "storageUri": z.string().nullable().describe(
    "The resourceId to the storage account when bring your own storage is used",
  ).nullish(),
  "description": z.string().nullable().describe(
    "The description of the workbook.",
  ).nullish(),
  "revision": z.string().nullable().describe(
    "The unique revision id for this workbook definition",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const WorkbookResourceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Workbook = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the workbook resource. The value must be an UUID.",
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
  "properties": WorkbookProperties.describe(
    "Metadata describing a workbook for an Azure resource.",
  ).nullish(),
  "identity": WorkbookResourceIdentity.describe("Identity used for BYOS")
    .nullish(),
  "kind": z.string().describe(
    "The kind of workbook. Only valid value is shared.",
  ).nullish(),
  "etag": z.string().describe("Resource etag").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": WorkbookPropertiesCreate.nullish(),
  "identity": WorkbookResourceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": WorkbookPropertiesUpdateParametersUpdate.nullish(),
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
    "Name of the workbook (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "displayName": z.string().describe(
      "The user-defined name (display name) of the workbook.",
    ).nullish(),
    "serializedData": z.union([z.string().nullable(), z.string()]).describe(
      "Configuration of this particular workbook. Configuration data is a string containing valid JSON",
    ).nullish(),
    "version": z.string().describe(
      "Workbook schema version format, like 'Notebook/1.0', which should match the workbook in serializedData",
    ).nullish(),
    "category": z.string().describe(
      "Workbook category, as defined by the user at creation time.",
    ).nullish(),
    "tags": z.array(z.string()).describe(
      "Being deprecated, please use the other tags field",
    ).nullish(),
    "sourceId": z.string().describe("ResourceId for a source resource.")
      .nullish(),
    "storageUri": z.string().nullable().describe(
      "The resourceId to the storage account when bring your own storage is used",
    ).nullish(),
    "description": z.string().nullable().describe(
      "The description of the workbook.",
    ).nullish(),
    "revision": z.string().nullable().describe(
      "The unique revision id for this workbook definition",
    ).nullish(),
  }).describe("Metadata describing a workbook for an Azure resource.")
    .nullish(),
  "identity": WorkbookResourceIdentityInput.describe("Identity used for BYOS")
    .nullish(),
  "kind": z.string().describe(
    "The kind of workbook. Only valid value is shared. Known values: shared.",
  ).nullish(),
  "etag": z.string().describe("Resource etag").nullish(),
});

/** Swamp extension model for Microsoft.Insights/workbooks. Registered at `@swamp/azure/insights/workbook`. */
export const model = {
  type: "@swamp/azure/insights/workbook",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity, kind, etag",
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
      description: "Microsoft.Insights/workbooks as last read from Azure",
      schema: Workbook,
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
      description: "A workbook found by list, named from its ARM ID",
      schema: Workbook,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workbook, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "sourceId": z.string().describe(
          "Azure Resource Id that will fetch all linked workbooks.",
        ).optional(),
      }),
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
      description: "Get a single workbook by its resourceName.",
      arguments: z.object({
        "canFetchContent": z.boolean().describe(
          "Flag indicating whether or not to return the full content for each applicable workbook. If false, only return summary content for workbooks.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workbook is gone.",
      arguments: z.object({
        "canFetchContent": z.boolean().describe(
          "Flag indicating whether or not to return the full content for each applicable workbook. If false, only return summary content for workbooks.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a workbook that has already been added.",
      arguments: z.object({
        "sourceId": z.string().describe(
          "Azure Resource Id that will fetch all linked workbooks.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a workbook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workbook resources; each is stored as an item named from its ARM ID. Operations: listBySubscription, listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription", "listByResourceGroup"])
          .default("listBySubscription")
          .describe("Which list operation to call"),
        "category": z.string().describe(
          "Category of workbook to return. Known values: workbook, TSG, performance, retention.",
        ).optional(),
        "tagsArg": z.array(z.string()).describe(
          "Tags presents on each workbook returned.",
        ).optional(),
        "canFetchContent": z.boolean().describe(
          "Flag indicating whether or not to return the full content for each applicable workbook. If false, only return summary content for workbooks.",
        ).optional(),
        "sourceId": z.string().describe(
          "Azure Resource Id that will fetch all linked workbooks.",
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
