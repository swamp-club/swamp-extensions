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

// Auto-generated extension model for @swamp/azure/storageactions/storage-task
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageActions/storageTasks.
 *
 * Represents Storage Task.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageActions/storageTasks/{storageTaskName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2023-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageActions/storageTasks/{storageTaskName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2023-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageActions/storageTasks/{storageTaskName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2023-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageActions/storageTasks/{storageTaskName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2023-01-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageActions/storageTasks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2023-01-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StorageActions/storageTasks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2023-01-01",
    ],
  },
  "storageTasksList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageActions/storageTasks/{storageTaskName}/reports",
    "lro": false,
    "query": [
      {
        "arg": "$maxpagesize",
        "wire": "$maxpagesize",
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
      "2026-03-01",
      "2023-01-01",
    ],
  },
  "storageTaskAssignmentList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageActions/storageTasks/{storageTaskName}/storageTaskAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$maxpagesize",
        "wire": "$maxpagesize",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2023-01-01",
    ],
  },
  "stopAllAssignments": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageActions/storageTasks/{storageTaskName}/stopAllAssignments",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StorageActions",
    "resourceType": "storageTasks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageActions/storageTasks/{storageTaskName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "storageTaskName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2023-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const StorageTaskOperationInput = z.object({
  "name": z.string().describe(
    "The operation to be performed on the object. Known values: SetBlobTier, SetBlobTags, SetBlobImmutabilityPolicy, SetBlobLegalHold, SetBlobExpiry, DeleteBlob, UndeleteBlob.",
  ),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Key-value parameters for the operation.",
  ).nullish(),
  "onSuccess": z.string().describe(
    "Action to be taken when the operation is successful for a object. Known values: continue.",
  ).nullish(),
  "onFailure": z.string().describe(
    "Action to be taken when the operation fails for a object. Known values: break.",
  ).nullish(),
});

const IfConditionInput = z.object({
  "condition": z.string().describe(
    "Condition predicate to evaluate each object. See https://aka.ms/storagetaskconditions for valid properties and operators.",
  ),
  "operations": z.array(StorageTaskOperationInput).describe(
    "List of operations to execute when the condition predicate satisfies.",
  ),
});

const ElseConditionInput = z.object({
  "operations": z.array(StorageTaskOperationInput).describe(
    "List of operations to execute in the else block",
  ),
});

const StorageTaskActionInput = z.object({
  "if": IfConditionInput.describe("The if block of storage task operation"),
  "else": ElseConditionInput.describe(
    "The else block of storage task operation",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const StorageTaskOperationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "onSuccess": z.string().nullish(),
  "onFailure": z.string().nullish(),
});

const IfConditionCreate: z.ZodType = z.object({
  "condition": z.string().nullish(),
  "operations": z.array(StorageTaskOperationCreate).nullish(),
});

const ElseConditionCreate: z.ZodType = z.object({
  "operations": z.array(StorageTaskOperationCreate).nullish(),
});

const StorageTaskActionCreate: z.ZodType = z.object({
  "if": IfConditionCreate.nullish(),
  "else": ElseConditionCreate.nullish(),
});

const StorageTaskPropertiesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "description": z.string().nullish(),
  "action": StorageTaskActionCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const StorageTaskOperationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "onSuccess": z.string().nullish(),
  "onFailure": z.string().nullish(),
});

const IfConditionUpdate: z.ZodType = z.object({
  "condition": z.string().nullish(),
  "operations": z.array(StorageTaskOperationUpdate).nullish(),
});

const ElseConditionUpdate: z.ZodType = z.object({
  "operations": z.array(StorageTaskOperationUpdate).nullish(),
});

const StorageTaskActionUpdate: z.ZodType = z.object({
  "if": IfConditionUpdate.nullish(),
  "else": ElseConditionUpdate.nullish(),
});

const StorageTaskUpdatePropertiesUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "description": z.string().nullish(),
  "action": StorageTaskActionUpdate.nullish(),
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

const StorageTaskOperation = z.looseObject({
  "name": z.string().describe("The operation to be performed on the object.")
    .nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Key-value parameters for the operation.",
  ).nullish(),
  "onSuccess": z.string().describe(
    "Action to be taken when the operation is successful for a object.",
  ).nullish(),
  "onFailure": z.string().describe(
    "Action to be taken when the operation fails for a object.",
  ).nullish(),
});

const IfCondition = z.looseObject({
  "condition": z.string().describe(
    "Condition predicate to evaluate each object. See https://aka.ms/storagetaskconditions for valid properties and operators.",
  ).nullish(),
  "operations": z.array(StorageTaskOperation).describe(
    "List of operations to execute when the condition predicate satisfies.",
  ).nullish(),
});

const ElseCondition = z.looseObject({
  "operations": z.array(StorageTaskOperation).describe(
    "List of operations to execute in the else block",
  ).nullish(),
});

const StorageTaskAction = z.looseObject({
  "if": IfCondition.describe("The if block of storage task operation")
    .nullish(),
  "else": ElseCondition.describe("The else block of storage task operation")
    .nullish(),
});

const StorageTaskProperties = z.looseObject({
  "taskVersion": z.number().int().describe("Storage task version.").nullish(),
  "enabled": z.boolean().describe(
    "Storage Task is enabled when set to true and disabled when set to false",
  ).nullish(),
  "description": z.string().describe(
    "Text that describes the purpose of the storage task",
  ).nullish(),
  "action": StorageTaskAction.describe(
    "The storage task action that is executed",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Represents the provisioning state of the storage task.",
  ).nullish(),
  "creationTimeInUtc": z.string().describe(
    "The creation date and time of the storage task in UTC.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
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

const StorageTask = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the storage task within the specified resource group. Storage task names must be between 3 and 18 characters in length and use numbers and lower-case letters only.",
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
  "properties": StorageTaskProperties.describe(
    "Properties of the storage task.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identity of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": StorageTaskPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": StorageTaskUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties", "identity"];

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
    "Name of the storage-task (path parameter storageTaskName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "enabled": z.boolean().describe(
      "Storage Task is enabled when set to true and disabled when set to false",
    ).nullish(),
    "description": z.string().describe(
      "Text that describes the purpose of the storage task",
    ).nullish(),
    "action": StorageTaskActionInput.describe(
      "The storage task action that is executed",
    ).nullish(),
  }).describe("Properties of the storage task.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identity of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.StorageActions/storageTasks. Registered at `@swamp/azure/storageactions/storage-task`. */
export const model = {
  type: "@swamp/azure/storageactions/storage-task",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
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
        "Microsoft.StorageActions/storageTasks as last read from Azure",
      schema: StorageTask,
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
      description: "A storage-task found by list, named from its ARM ID",
      schema: StorageTask,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-task, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the storage task properties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-task is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update storage task properties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the storage task resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-task resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "storageTasksList": {
      description:
        "Fetch the storage tasks run report summary for each assignment.",
      arguments: z.object({
        "$maxpagesize": z.number().int().describe(
          "Optional, specifies the maximum number of Storage Task Assignment Resource IDs to be included in the list response.",
        ).optional(),
        "$filter": z.string().describe(
          "Optional. When specified, it can be used to query using reporting properties.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["storageTasksList"],
          "storageTasksList",
          args,
          false,
        ),
    },
    "storageTaskAssignmentList": {
      description:
        "Lists Resource IDs of the Storage Task Assignments associated with this Storage Task.",
      arguments: z.object({
        "$maxpagesize": z.number().int().describe(
          "Optional, specifies the maximum number of Storage Task Assignment Resource IDs to be included in the list response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["storageTaskAssignmentList"],
          "storageTaskAssignmentList",
          args,
          false,
        ),
    },
    "stopAllAssignments": {
      description: "Stops all active running assignments for the storage task",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopAllAssignments"],
          "stopAllAssignments",
          args,
          true,
        ),
    },
  },
};
