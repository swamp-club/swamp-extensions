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

// Auto-generated extension model for @swamp/azure/resources/change
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Resources/changes.
 *
 * Obtains the specified change resource for the target resource
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}/providers/Microsoft.Resources/changes/{changeResourceId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2022-05-01",
      "2022-03-01-preview",
    ],
    "spanArgs": [
      "resourceType",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}/providers/Microsoft.Resources/changes",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2022-05-01",
      "2022-03-01-preview",
    ],
    "spanArgs": [
      "resourceType",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Resources",
    "resourceType": "changes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}/providers/Microsoft.Resources/changes/{changeResourceId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceProviderNamespace": "resourceProviderNamespace",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
      "changeResourceId": "name",
    },
    "knownApiVersions": [
      "2024-06-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2022-05-01",
      "2022-03-01-preview",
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

const ChangeAttributes = z.looseObject({
  "correlationId": z.string().describe(
    "The Azure correlation ID of the change resource",
  ).nullish(),
  "timestamp": z.string().describe(
    "The time the change(s) on the target resource ocurred",
  ).nullish(),
  "changesCount": z.number().int().describe(
    "The number of changes this resource captures",
  ).nullish(),
  "previousResourceSnapshotId": z.string().describe(
    "The GUID of the previous snapshot",
  ).nullish(),
  "newResourceSnapshotId": z.string().describe("The GUID of the new snapshot")
    .nullish(),
  "isTruncated": z.boolean().describe(
    "The flag indicating whether property changes dictionary was truncated in this resource",
  ).nullish(),
  "changedBy": z.string().describe(
    "The identifier i.e. email id or application id of the entity that made the change(s)",
  ).nullish(),
  "changedByType": z.string().describe(
    "The entity type that made the change(s)",
  ).nullish(),
  "clientType": z.string().describe("Client used to make the changes")
    .nullish(),
  "operation": z.string().describe(
    "The Azure Resource Provider operation that was invoked to make the change(s). See [here](https://learn.microsoft.com/azure/role-based-access-control/resource-provider-operations) for a full list of possible values",
  ).nullish(),
  "changeControlId": z.string().describe(
    "The resource identifier of the change control resource associated with this change record.",
  ).nullish(),
});

const ChangeBase = z.looseObject({
  "previousValue": z.string().describe(
    "The target resource property value before the change",
  ).nullish(),
  "newValue": z.string().describe(
    "The target resource property value after the change",
  ).nullish(),
});

const ChangeProperties = z.looseObject({
  "targetResourceId": z.string().describe(
    "The fully qualified ID of the target resource that was changed",
  ).nullish(),
  "targetResourceType": z.string().describe(
    "The namespace and type of the resource",
  ).nullish(),
  "changeType": z.string().describe(
    "The type of change that was captured in the resource",
  ).nullish(),
  "changeAttributes": ChangeAttributes.describe(
    "Details about the change resource",
  ).nullish(),
  "changes": z.record(z.string(), ChangeBase.nullable()).describe(
    "A dictionary with changed property name as a key and the change details as the value",
  ).nullish(),
});

const ChangeResourceResult = z.looseObject({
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
  "properties": ChangeProperties.describe("The properties of a change")
    .nullish(),
});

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
  "resourceProviderNamespace": z.string().describe(
    "Path parameter resourceProviderNamespace.",
  ).optional(),
  "resourceType": z.string().describe("Path parameter resourceType.")
    .optional(),
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the change (path parameter changeResourceId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Resources/changes. Registered at `@swamp/azure/resources/change`. */
export const model = {
  type: "@swamp/azure/resources/change",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, resourceProviderNamespace, resourceType, resourceName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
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
      description: "Microsoft.Resources/changes as last read from Azure",
      schema: ChangeResourceResult,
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
      description: "A change found by list, named from its ARM ID",
      schema: ChangeResourceResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Obtains the specified change resource for the target resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the change is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List change resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "(Optional) Set the maximum number of results per response.",
        ).optional(),
        "$skipToken": z.string().describe(
          "(Optional) The page-continuation token",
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
