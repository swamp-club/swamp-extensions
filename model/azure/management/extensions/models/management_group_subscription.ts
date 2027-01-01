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

// Auto-generated extension model for @swamp/azure/management/management-group-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Management/managementGroups/subscriptions.
 *
 * The details of subscription under management group.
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
      "/providers/Microsoft.Management/managementGroups/{groupId}/subscriptions/{subscriptionId}",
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
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{groupId}/subscriptions/{subscriptionId}",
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
    "path":
      "/providers/Microsoft.Management/managementGroups/{groupId}/subscriptions/{subscriptionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
  "list:getSubscriptionsUnderManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{groupId}/subscriptions",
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
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Management",
    "resourceType": "managementGroups/subscriptions",
    "instancePath":
      "/providers/Microsoft.Management/managementGroups/{groupId}/subscriptions/{subscriptionId}",
    "pathParams": {
      "groupId": "groupId",
      "subscriptionId": "name",
    },
    "knownApiVersions": [
      "2024-02-01-preview",
      "2023-04-01",
      "2021-04-01",
      "2020-10-01",
      "2020-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const DescendantParentGroupInfo = z.looseObject({
  "id": z.string().describe(
    "The fully qualified ID for the parent management group.  For example, /providers/Microsoft.Management/managementGroups/0000000-0000-0000-0000-000000000000",
  ).nullish(),
});

const SubscriptionUnderManagementGroupProperties = z.looseObject({
  "tenant": z.string().describe(
    "The AAD Tenant ID associated with the subscription. For example, 00000000-0000-0000-0000-000000000000",
  ).nullish(),
  "displayName": z.string().describe("The friendly name of the subscription.")
    .nullish(),
  "parent": DescendantParentGroupInfo.nullable().describe(
    "The ID of the parent management group.",
  ).nullish(),
  "state": z.string().describe("The state of the subscription.").nullish(),
});

const SubscriptionUnderManagementGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Subscription ID.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SubscriptionUnderManagementGroupProperties.describe(
    "The generic properties of subscription under a management group.",
  ).nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = {};

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "groupId": z.string().describe("Path parameter groupId.").optional(),
  "name": z.string().describe(
    "Name of the management-group-subscription (path parameter subscriptionId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Management/managementGroups/subscriptions. Registered at `@swamp/azure/management/management-group-subscription`. */
export const model = {
  type: "@swamp/azure/management/management-group-subscription",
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
        "Microsoft.Management/managementGroups/subscriptions as last read from Azure",
      schema: SubscriptionUnderManagementGroup,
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
        "A management-group-subscription found by list, named from its ARM ID",
      schema: SubscriptionUnderManagementGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the management-group-subscription, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Retrieves details about given subscription which is associated with the management group.",
      arguments: z.object({
        "Cache-Control": z.string().describe(
          "Indicates whether the request should utilize any caches. Populate the header with 'no-cache' value to bypass existing caches.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the management-group-subscription is gone.",
      arguments: z.object({
        "Cache-Control": z.string().describe(
          "Indicates whether the request should utilize any caches. Populate the header with 'no-cache' value to bypass existing caches.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "De-associates subscription from the management group.",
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
        "List management-group-subscription resources; each is stored as an item named from its ARM ID. Operations: getSubscriptionsUnderManagementGroup.",
      arguments: z.object({
        listOperation: z.enum(["getSubscriptionsUnderManagementGroup"]).default(
          "getSubscriptionsUnderManagementGroup",
        )
          .describe("Which list operation to call"),
        "$skiptoken": z.string().describe(
          "Page continuation token is only used if a previous operation returned a partial result.\nIf a previous response contains a nextLink element, the value of the nextLink element will include a token parameter that specifies a starting point to use for subsequent calls.",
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
