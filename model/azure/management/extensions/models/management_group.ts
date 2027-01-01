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

// Auto-generated extension model for @swamp/azure/management/management-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Management/managementGroups.
 *
 * The management group details.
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
    "path": "/providers/Microsoft.Management/managementGroups/{groupId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
      "2018-01-01-preview",
      "2017-11-01-preview",
    ],
    "headers": [
      {
        "arg": "Cache-Control",
        "wire": "Cache-Control",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.Management/managementGroups/{groupId}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$recurse",
        "wire": "$recurse",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
      "2018-01-01-preview",
      "2017-11-01-preview",
      "2017-08-31-preview",
    ],
    "headers": [
      {
        "arg": "Cache-Control",
        "wire": "Cache-Control",
      },
    ],
  },
  "update": {
    "verb": "PATCH",
    "path": "/providers/Microsoft.Management/managementGroups/{groupId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
      "2018-01-01-preview",
      "2017-11-01-preview",
    ],
    "headers": [
      {
        "arg": "Cache-Control",
        "wire": "Cache-Control",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/providers/Microsoft.Management/managementGroups/{groupId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
      "2018-01-01-preview",
      "2017-11-01-preview",
    ],
    "headers": [
      {
        "arg": "Cache-Control",
        "wire": "Cache-Control",
      },
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.Management/managementGroups",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
      "2018-01-01-preview",
      "2017-11-01-preview",
      "2017-08-31-preview",
    ],
    "headers": [
      {
        "arg": "Cache-Control",
        "wire": "Cache-Control",
      },
    ],
  },
  "getDescendants": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{groupId}/descendants",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
    ],
  },
  "managementGroupsList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{groupId}/settings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Management",
    "resourceType": "managementGroups",
    "instancePath":
      "/providers/Microsoft.Management/managementGroups/{groupId}",
    "pathParams": {
      "groupId": "name",
    },
    "knownApiVersions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
      "2020-02-01",
      "2019-11-01",
      "2018-03-01-preview",
      "2018-01-01-preview",
      "2017-11-01-preview",
      "2017-08-31-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2019-11-01",
        null,
      ],
      [
        "properties",
        "2019-11-01",
        null,
      ],
      [
        "properties.displayName",
        "2019-11-01",
        null,
      ],
      [
        "properties.details",
        "2019-11-01",
        null,
      ],
      [
        "properties.details.parent",
        "2019-11-01",
        null,
      ],
      [
        "properties.details.parent.id",
        "2019-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CreateParentGroupInfoInput: z.ZodType = z.object({
  "id": z.string().describe(
    "The fully qualified ID for the parent management group.  For example, /providers/Microsoft.Management/managementGroups/0000000-0000-0000-0000-000000000000",
  ).nullish(),
});

const CreateManagementGroupDetailsInput: z.ZodType = z.object({
  "parent": CreateParentGroupInfoInput.describe(
    "(Optional) The ID of the parent management group used during creation.",
  ).nullish(),
});

const CreateManagementGroupPropertiesInput: z.ZodType = z.object({
  "displayName": z.string().nullable().describe(
    "The friendly name of the management group. If no value is passed then this  field will be set to the groupId.",
  ).nullish(),
  "details": CreateManagementGroupDetailsInput.describe(
    "The details of a management group used during creation.",
  ).nullish(),
});

const CreateParentGroupInfoCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const CreateManagementGroupDetailsCreate: z.ZodType = z.object({
  "parent": CreateParentGroupInfoCreate.nullish(),
});

const CreateManagementGroupPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullable().nullish(),
  "details": CreateManagementGroupDetailsCreate.nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const ParentGroupInfo: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "The fully qualified ID for the parent management group.  For example, /providers/Microsoft.Management/managementGroups/0000000-0000-0000-0000-000000000000",
  ).nullish(),
  "name": z.string().describe("The name of the parent management group")
    .nullish(),
  "displayName": z.string().describe(
    "The friendly name of the parent management group.",
  ).nullish(),
});

const ManagementGroupPathElement: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the group.").nullish(),
  "displayName": z.string().describe("The friendly name of the group.")
    .nullish(),
});

const ManagementGroupDetails: z.ZodType = z.looseObject({
  "version": z.number().int().describe("The version number of the object.")
    .nullish(),
  "updatedTime": z.string().describe(
    "The date and time when this object was last updated.",
  ).nullish(),
  "updatedBy": z.string().describe(
    "The identity of the principal or process that updated the object.",
  ).nullish(),
  "parent": ParentGroupInfo.describe(
    "(Optional) The ID of the parent management group.",
  ).nullish(),
  "path": z.array(ManagementGroupPathElement).describe(
    "The path from the root to the current group.",
  ).nullish(),
  "managementGroupAncestors": z.array(z.string()).nullable().describe(
    "The ancestors of the management group.",
  ).nullish(),
  "managementGroupAncestorsChain": z.array(ManagementGroupPathElement).describe(
    "The ancestors of the management group displayed in reversed order, from immediate parent to the root.",
  ).nullish(),
});

const ManagementGroupChildInfo: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "The fully qualified resource type which includes provider namespace (e.g. Microsoft.Management/managementGroups)",
  ).nullish(),
  "id": z.string().describe(
    "The fully qualified ID for the child resource (management group or subscription).  For example, /providers/Microsoft.Management/managementGroups/0000000-0000-0000-0000-000000000000",
  ).nullish(),
  "name": z.string().describe("The name of the child entity.").nullish(),
  "displayName": z.string().describe("The friendly name of the child resource.")
    .nullish(),
  "children": z.array(z.lazy(() => ManagementGroupChildInfo)).describe(
    "The list of children.",
  ).nullish(),
});

const ManagementGroupProperties: z.ZodType = z.looseObject({
  "tenantId": z.string().describe(
    "The AAD Tenant ID associated with the management group. For example, 00000000-0000-0000-0000-000000000000",
  ).nullish(),
  "displayName": z.string().describe(
    "The friendly name of the management group.",
  ).nullish(),
  "details": ManagementGroupDetails.describe(
    "The details of a management group.",
  ).nullish(),
  "children": z.array(ManagementGroupChildInfo).nullable().describe(
    "The list of children.",
  ).nullish(),
});

const ManagementGroup: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Management Group ID.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagementGroupProperties.describe(
    "The generic properties of a management group.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": CreateManagementGroupPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "parentGroupId": z.string().nullish(),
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
  "name": z.string().describe(
    "Name of the management-group (path parameter groupId).",
  ).optional(),
  "properties": CreateManagementGroupPropertiesInput.describe(
    "The generic properties of a management group used during creation.",
  ).nullish(),
  "displayName": z.string().describe(
    "The friendly name of the management group.",
  ).nullish(),
  "parentGroupId": z.string().describe(
    "(Optional) The fully qualified ID for the parent management group.  For example, /providers/Microsoft.Management/managementGroups/0000000-0000-0000-0000-000000000000",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Management/managementGroups. Registered at `@swamp/azure/management/management-group`. */
export const model = {
  type: "@swamp/azure/management/management-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: list",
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
        "Microsoft.Management/managementGroups as last read from Azure",
      schema: ManagementGroup,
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
      description: "A management-group found by list, named from its ARM ID",
      schema: ManagementGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the management-group, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "Cache-Control": z.string().describe(
          "Indicates whether the request should utilize any caches. Populate the header with 'no-cache' value to bypass existing caches.",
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
      description: "Get the details of the management group.",
      arguments: z.object({
        "Cache-Control": z.string().describe(
          "Indicates whether the request should utilize any caches. Populate the header with 'no-cache' value to bypass existing caches.",
        ).optional(),
        "$expand": z.string().describe(
          "The $expand=children query string parameter allows clients to request inclusion of children in the response payload.  $expand=path includes the path from the root group to the current group.  $expand=ancestors includes the ancestor Ids of the current group. Known values: children, path, ancestors.",
        ).optional(),
        "$recurse": z.boolean().describe(
          "The $recurse=true query string parameter allows clients to request inclusion of entire hierarchy in the response payload. Note that  $expand=children must be passed up if $recurse is set to true.",
        ).optional(),
        "$filter": z.string().describe(
          "A filter which allows the exclusion of subscriptions from results (i.e. '$filter=children.childType ne Subscription')",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the management-group is gone.",
      arguments: z.object({
        "Cache-Control": z.string().describe(
          "Indicates whether the request should utilize any caches. Populate the header with 'no-cache' value to bypass existing caches.",
        ).optional(),
        "$expand": z.string().describe(
          "The $expand=children query string parameter allows clients to request inclusion of children in the response payload.  $expand=path includes the path from the root group to the current group.  $expand=ancestors includes the ancestor Ids of the current group. Known values: children, path, ancestors.",
        ).optional(),
        "$recurse": z.boolean().describe(
          "The $recurse=true query string parameter allows clients to request inclusion of entire hierarchy in the response payload. Note that  $expand=children must be passed up if $recurse is set to true.",
        ).optional(),
        "$filter": z.string().describe(
          "A filter which allows the exclusion of subscriptions from results (i.e. '$filter=children.childType ne Subscription')",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a management group.",
      arguments: z.object({
        "Cache-Control": z.string().describe(
          "Indicates whether the request should utilize any caches. Populate the header with 'no-cache' value to bypass existing caches.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete management group.",
      arguments: z.object({
        "Cache-Control": z.string().describe(
          "Indicates whether the request should utilize any caches. Populate the header with 'no-cache' value to bypass existing caches.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List management-group resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "Cache-Control": z.string().describe(
          "Indicates whether the request should utilize any caches. Populate the header with 'no-cache' value to bypass existing caches.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Page continuation token is only used if a previous operation returned a partial result. \nIf a previous response contains a nextLink element, the value of the nextLink element will include a token parameter that specifies a starting point to use for subsequent calls.\n",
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
    "getDescendants": {
      description: "List all entities that descend from a management group.",
      arguments: z.object({
        "$skiptoken": z.string().describe(
          "Page continuation token is only used if a previous operation returned a partial result.\nIf a previous response contains a nextLink element, the value of the nextLink element will include a token parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "Number of elements to return when retrieving results. Passing this in will override $skipToken.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDescendants"],
          "getDescendants",
          args,
          false,
        ),
    },
    "managementGroupsList": {
      description:
        "Gets all the hierarchy settings defined at the Management Group level. Settings can only be set on the root Management Group of the hierarchy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["managementGroupsList"],
          "managementGroupsList",
          args,
          false,
        ),
    },
  },
};
