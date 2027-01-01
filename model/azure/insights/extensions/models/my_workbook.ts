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

// Auto-generated extension model for @swamp/azure/insights/my-workbook
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/myWorkbooks.
 *
 * Get a single private workbook by its resourceName.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/myWorkbooks/{resourceName}",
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
      "2021-03-08",
      "2020-10-20",
      "2015-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/myWorkbooks/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-08",
      "2020-10-20",
      "2015-05-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/myWorkbooks/{resourceName}",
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
      "2021-03-08",
      "2020-10-20",
      "2015-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/myWorkbooks/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-03-08",
      "2020-10-20",
      "2015-05-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/myWorkbooks",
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
      "2021-03-08",
      "2020-10-20",
      "2015-05-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Insights/myWorkbooks",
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
      "2021-03-08",
      "2020-10-20",
      "2015-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "myWorkbooks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/myWorkbooks/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2021-03-08",
      "2020-10-20",
      "2015-05-01",
    ],
    "fieldVersions": [
      [
        "identity",
        "2020-10-20",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2020-10-20",
        null,
      ],
      [
        "identity.type",
        "2020-10-20",
        null,
      ],
      [
        "etag",
        "2020-10-20",
        null,
      ],
      [
        "properties.storageUri",
        "2020-10-20",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MyWorkbookUserAssignedIdentitiesInput = z.object({});

const MyWorkbookManagedIdentityInput = z.object({
  "userAssignedIdentities": MyWorkbookUserAssignedIdentitiesInput.describe(
    "Customer Managed Identity",
  ).nullish(),
  "type": z.string().describe(
    "The identity type. Known values: UserAssigned, None.",
  ).nullish(),
});

const MyWorkbookPropertiesInput = z.object({
  "displayName": z.string().describe(
    "The user-defined name of the private workbook.",
  ),
  "serializedData": z.string().describe(
    "Configuration of this particular private workbook. Configuration data is a string containing valid JSON",
  ),
  "version": z.string().describe(
    "This instance's version of the data model. This can change as new features are added that can be marked private workbook.",
  ).nullish(),
  "category": z.string().describe(
    "Workbook category, as defined by the user at creation time.",
  ),
  "tags": z.array(z.string()).describe(
    "A list of 0 or more tags that are associated with this private workbook definition",
  ).nullish(),
  "sourceId": z.string().describe("Optional resourceId for a source resource.")
    .nullish(),
  "storageUri": z.string().describe("BYOS Storage Account URI").nullish(),
});

const MyWorkbookUserAssignedIdentitiesCreate: z.ZodType = z.object({});

const MyWorkbookManagedIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentities": MyWorkbookUserAssignedIdentitiesCreate.nullish(),
  "type": z.string().nullish(),
});

const MyWorkbookPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "serializedData": z.string().nullish(),
  "version": z.string().nullish(),
  "category": z.string().nullish(),
  "tags": z.array(z.string()).nullish(),
  "sourceId": z.string().nullish(),
  "storageUri": z.string().nullish(),
});

const MyWorkbookUserAssignedIdentitiesUpdate: z.ZodType = z.object({});

const MyWorkbookManagedIdentityUpdate: z.ZodType = z.object({
  "userAssignedIdentities": MyWorkbookUserAssignedIdentitiesUpdate.nullish(),
  "type": z.string().nullish(),
});

const MyWorkbookPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "serializedData": z.string().nullish(),
  "version": z.string().nullish(),
  "category": z.string().nullish(),
  "tags": z.array(z.string()).nullish(),
  "sourceId": z.string().nullish(),
  "storageUri": z.string().nullish(),
});

const MyWorkbookUserAssignedIdentities = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
});

const MyWorkbookManagedIdentity = z.looseObject({
  "userAssignedIdentities": MyWorkbookUserAssignedIdentities.describe(
    "Customer Managed Identity",
  ).nullish(),
  "type": z.string().describe("The identity type.").nullish(),
});

const MyWorkbookProperties = z.looseObject({
  "displayName": z.string().describe(
    "The user-defined name of the private workbook.",
  ).nullish(),
  "serializedData": z.string().describe(
    "Configuration of this particular private workbook. Configuration data is a string containing valid JSON",
  ).nullish(),
  "version": z.string().describe(
    "This instance's version of the data model. This can change as new features are added that can be marked private workbook.",
  ).nullish(),
  "timeModified": z.string().describe(
    "Date and time in UTC of the last modification that was made to this private workbook definition.",
  ).nullish(),
  "category": z.string().describe(
    "Workbook category, as defined by the user at creation time.",
  ).nullish(),
  "tags": z.array(z.string()).describe(
    "A list of 0 or more tags that are associated with this private workbook definition",
  ).nullish(),
  "userId": z.string().describe(
    "Unique user id of the specific user that owns this private workbook.",
  ).nullish(),
  "sourceId": z.string().describe("Optional resourceId for a source resource.")
    .nullish(),
  "storageUri": z.string().describe("BYOS Storage Account URI").nullish(),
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

const MyWorkbook = z.looseObject({
  "identity": MyWorkbookManagedIdentity.describe("Identity used for BYOS")
    .nullish(),
  "id": z.string().describe("Azure resource Id").nullish(),
  "name": z.string().describe("Azure resource name").nullish(),
  "type": z.string().describe("Azure resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "etag": z.record(z.string(), z.string().nullable()).describe("Resource etag")
    .nullish(),
  "kind": z.string().describe(
    "The kind of workbook. Choices are user and shared.",
  ).nullish(),
  "properties": MyWorkbookProperties.describe(
    "Metadata describing a workbook for an Azure resource.",
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "identity": MyWorkbookManagedIdentityCreate.nullish(),
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "etag": z.record(z.string(), z.string().nullable()).nullish(),
  "kind": z.string().nullish(),
  "properties": MyWorkbookPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": MyWorkbookManagedIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "etag": z.record(z.string(), z.string().nullable()).nullish(),
  "kind": z.string().nullish(),
  "properties": MyWorkbookPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the my-workbook (path parameter resourceName).",
  ).optional(),
  "identity": MyWorkbookManagedIdentityInput.describe("Identity used for BYOS")
    .nullish(),
  "id": z.string().describe("Azure resource Id Set at create; cannot change.")
    .nullish(),
  "type": z.string().describe(
    "Azure resource type Set at create; cannot change.",
  ).nullish(),
  "location": z.string().describe(
    "Resource location Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "etag": z.record(z.string(), z.string().nullable()).describe("Resource etag")
    .nullish(),
  "kind": z.string().describe(
    "The kind of workbook. Choices are user and shared. Known values: user, shared.",
  ).nullish(),
  "properties": MyWorkbookPropertiesInput.describe(
    "Metadata describing a workbook for an Azure resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Insights/myWorkbooks. Registered at `@swamp/azure/insights/my-workbook`. */
export const model = {
  type: "@swamp/azure/insights/my-workbook",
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
      description: "Microsoft.Insights/myWorkbooks as last read from Azure",
      schema: MyWorkbook,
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
      description: "A my-workbook found by list, named from its ARM ID",
      schema: MyWorkbook,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the my-workbook, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a single private workbook by its resourceName.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the my-workbook is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a private workbook that has already been added.",
      arguments: z.object({
        "sourceId": z.string().describe(
          "Azure Resource Id that will fetch all linked workbooks.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a private workbook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List my-workbook resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "category": z.string().describe(
          "Category of workbook to return. Known values: workbook, TSG, performance, retention.",
        ).optional(),
        "tagsArg": z.array(z.string()).describe(
          "Tags presents on each workbook returned.",
        ).optional(),
        "sourceId": z.string().describe(
          "Azure Resource Id that will fetch all linked workbooks.",
        ).optional(),
        "canFetchContent": z.boolean().describe(
          "Flag indicating whether or not to return the full content for each applicable workbook. If false, only return summary content for workbooks.",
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
