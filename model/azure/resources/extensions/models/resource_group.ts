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

// Auto-generated extension model for @swamp/azure/resources/resource-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Resources/resourceGroups.
 *
 * Resource group information.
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
      "2015-11-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
      "2015-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
      "2015-11-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}",
    "lro": true,
    "query": [
      {
        "arg": "forceDeletionTypes",
        "wire": "forceDeletionTypes",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
      "2015-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/resourcegroups",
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
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
      "2015-11-01",
    ],
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/resources",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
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
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
      "2015-11-01",
    ],
  },
  "moveResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/moveResources",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "targetResourceGroup",
        "wire": "targetResourceGroup",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
      "2015-11-01",
    ],
  },
  "validateMoveResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/validateMoveResources",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "targetResourceGroup",
        "wire": "targetResourceGroup",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
    ],
  },
  "exportTemplate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/exportTemplate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "options",
        "wire": "options",
      },
      {
        "arg": "outputFormat",
        "wire": "outputFormat",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Resources",
    "resourceType": "resourceGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "name",
    },
    "knownApiVersions": [
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
      "2015-11-01",
    ],
    "fieldVersions": [
      [
        "managedBy",
        "2016-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ResourceGroupPropertiesInput = z.object({});

const ResourceGroupPropertiesCreate: z.ZodType = z.object({});

const ResourceGroupPropertiesUpdate: z.ZodType = z.object({});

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

const ResourceGroupProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
});

const ResourceGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource group to get. The name is case insensitive.",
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
  "properties": ResourceGroupProperties.describe(
    "The resource group properties.",
  ).nullish(),
  "managedBy": z.string().describe(
    "The ID of the resource that manages this resource group.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ResourceGroupPropertiesCreate.nullish(),
  "managedBy": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": ResourceGroupPropertiesUpdate.nullish(),
  "managedBy": z.string().nullish(),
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
  "name": z.string().describe(
    "Name of the resource-group (path parameter resourceGroupName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ResourceGroupPropertiesInput.describe(
    "The resource group properties.",
  ).nullish(),
  "managedBy": z.string().describe(
    "The ID of the resource that manages this resource group.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Resources/resourceGroups. Registered at `@swamp/azure/resources/resource-group`. */
export const model = {
  type: "@swamp/azure/resources/resource-group",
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
      description: "Microsoft.Resources/resourceGroups as last read from Azure",
      schema: ResourceGroup,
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
      description: "A resource-group found by list, named from its ARM ID",
      schema: ResourceGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the resource-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the resource-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Resource groups can be updated through a simple PATCH operation to a group address. The format of the request is the same as that for creating a resource group. If a field is unspecified, the current value is retained.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "When you delete a resource group, all of its resources are also deleted. Deleting a resource group deletes all of its template deployments and currently stored operations.",
      arguments: z.object({
        "forceDeletionTypes": z.string().describe(
          "The resource types you want to force delete. Currently, only the following is supported: forceDeletionTypes=Microsoft.Compute/virtualMachines,Microsoft.Compute/virtualMachineScaleSets",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List resource-group resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation.<br><br>You can filter by tag names and values. For example, to filter for a tag name and value, use $filter=tagName eq 'tag1' and tagValue eq 'Value1'",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to return. If null is passed, returns all resource groups.",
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
    "listByResourceGroup": {
      description: "Get all the resources for a resource group.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation.<br><br>The properties you can use for eq (equals) or ne (not equals) are: location, resourceType, name, resourceGroup, identity, identity/principalId, plan, plan/publisher, plan/product, plan/name, plan/version, and plan/promotionCode.<br><br>For example, to filter by a resource type, use: $filter=resourceType eq 'Microsoft.Network/virtualNetworks'<br><br>You can use substringof(value, property) in the filter. The properties you can use for substring are: name and resourceGroup.<br><br>For example, to get all resources with 'demo' anywhere in the name, use: $filter=substringof('demo', name)<br><br>You can link more than one substringof together by adding and/or operators.<br><br>You can filter by tag names and values. For example, to filter for a tag name and value, use $filter=tagName eq 'tag1' and tagValue eq 'Value1'. When you filter by a tag name and value, the tags for each resource are not returned in the results.<br><br>You can use some properties together when filtering. The combinations you can use are: substringof and/or resourceType, plan and plan/publisher and plan/name, identity and identity/principalId.",
        ).optional(),
        "$expand": z.string().describe(
          "Comma-separated list of additional properties to be included in the response. Valid values include `createdTime`, `changedTime` and `provisioningState`. For example, `$expand=createdTime,changedTime`.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to return. If null is passed, returns all resources.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByResourceGroup"],
          "listByResourceGroup",
          args,
          false,
        ),
    },
    "moveResources": {
      description:
        "The resources to be moved must be in the same source resource group in the source subscription being used. The target resource group may be in a different subscription. When moving resources, both the source group and the target group are locked for the duration of the operation. Write and delete operations are blocked on the groups until the move completes.",
      arguments: z.object({
        "resources": z.array(z.string()).describe("The IDs of the resources.")
          .nullish(),
        "targetResourceGroup": z.string().describe("The target resource group.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["moveResources"],
          "moveResources",
          args,
          true,
        ),
    },
    "validateMoveResources": {
      description:
        "This operation checks whether the specified resources can be moved to the target. The resources to be moved must be in the same source resource group in the source subscription being used. The target resource group may be in a different subscription. If validation succeeds, it returns HTTP response code 204 (no content). If validation fails, it returns HTTP response code 409 (Conflict) with an error message. Retrieve the URL in the Location header value to check the result of the long-running operation.",
      arguments: z.object({
        "resources": z.array(z.string()).describe("The IDs of the resources.")
          .nullish(),
        "targetResourceGroup": z.string().describe("The target resource group.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateMoveResources"],
          "validateMoveResources",
          args,
          true,
        ),
    },
    "exportTemplate": {
      description: "Captures the specified resource group as a template.",
      arguments: z.object({
        "resources": z.array(z.string()).describe(
          "The IDs of the resources to filter the export by. To export all resources, supply an array with single entry '*'.",
        ).nullish(),
        "options": z.string().describe(
          "The export template options. A CSV-formatted list containing zero or more of the following: 'IncludeParameterDefaultValue', 'IncludeComments', 'SkipResourceNameParameterization', 'SkipAllParameterization'",
        ).nullish(),
        "outputFormat": z.string().describe(
          "The output format for the exported resources. Known values: Json, Bicep.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportTemplate"],
          "exportTemplate",
          args,
          true,
        ),
    },
  },
};
