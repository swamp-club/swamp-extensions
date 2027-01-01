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

// Auto-generated extension model for @swamp/azure/security/assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/assignments.
 *
 * Security Assignment on a resource group over a given scope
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/assignments/{assignmentId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/assignments/{assignmentId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/assignments/{assignmentId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/assignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/assignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "assignments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/assignments/{assignmentId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "assignmentId": "name",
    },
    "knownApiVersions": [
      "2021-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2026-01-01",
        null,
      ],
      [
        "properties.displayName",
        "2026-01-01",
        null,
      ],
      [
        "properties.description",
        "2026-01-01",
        null,
      ],
      [
        "properties.assignedStandard",
        "2026-01-01",
        null,
      ],
      [
        "properties.assignedStandard.id",
        "2026-01-01",
        null,
      ],
      [
        "properties.assignedComponent",
        "2026-01-01",
        null,
      ],
      [
        "properties.assignedComponent.key",
        "2026-01-01",
        null,
      ],
      [
        "properties.scope",
        "2026-01-01",
        null,
      ],
      [
        "properties.effect",
        "2026-01-01",
        null,
      ],
      [
        "properties.expiresOn",
        "2026-01-01",
        null,
      ],
      [
        "properties.additionalData",
        "2026-01-01",
        null,
      ],
      [
        "properties.additionalData.exemptionCategory",
        "2026-01-01",
        null,
      ],
      [
        "properties.metadata",
        "2026-01-01",
        null,
      ],
      [
        "tags",
        "2026-01-01",
        null,
      ],
      [
        "location",
        "2026-01-01",
        null,
      ],
      [
        "kind",
        "2026-01-01",
        null,
      ],
      [
        "etag",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AssignedStandardItemInput = z.object({
  "id": z.string().describe(
    "Full resourceId of the Microsoft.Security/standard object",
  ).nullish(),
});

const AssignedComponentItemInput = z.object({
  "key": z.string().describe("unique key to a security assessment object")
    .nullish(),
});

const AssignmentPropertiesAdditionalDataInput = z.object({
  "exemptionCategory": z.string().describe(
    "Exemption category of this assignment",
  ).nullish(),
});

const AssignmentPropertiesInput = z.object({
  "displayName": z.string().describe("display name of the standardAssignment")
    .nullish(),
  "description": z.string().describe("description of the standardAssignment")
    .nullish(),
  "assignedStandard": AssignedStandardItemInput.describe(
    "Standard item with key as applied to this standard assignment over the given scope",
  ).nullish(),
  "assignedComponent": AssignedComponentItemInput.describe(
    "Component item with key as applied to this standard assignment over the given scope",
  ).nullish(),
  "scope": z.string().describe(
    "Scope to which the standardAssignment applies - can be a subscription path or a resource group under that subscription",
  ).nullish(),
  "effect": z.string().describe(
    "expected effect of this assignment (Disable/Exempt/etc)",
  ).nullish(),
  "expiresOn": z.string().describe(
    "Expiration date of this assignment as a full ISO date",
  ).nullish(),
  "additionalData": AssignmentPropertiesAdditionalDataInput.describe(
    "Additional data about the assignment",
  ).nullish(),
  "metadata": z.unknown().describe(
    "The assignment metadata. Metadata is an open ended object and is typically a collection of key value pairs.",
  ).nullish(),
});

const AssignedStandardItemCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AssignedComponentItemCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
});

const AssignmentPropertiesAdditionalDataCreate: z.ZodType = z.object({
  "exemptionCategory": z.string().nullish(),
});

const AssignmentPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "assignedStandard": AssignedStandardItemCreate.nullish(),
  "assignedComponent": AssignedComponentItemCreate.nullish(),
  "scope": z.string().nullish(),
  "effect": z.string().nullish(),
  "expiresOn": z.string().nullish(),
  "additionalData": AssignmentPropertiesAdditionalDataCreate.nullish(),
  "metadata": z.unknown().nullish(),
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

const AssignedStandardItem = z.looseObject({
  "id": z.string().describe(
    "Full resourceId of the Microsoft.Security/standard object",
  ).nullish(),
});

const AssignedComponentItem = z.looseObject({
  "key": z.string().describe("unique key to a security assessment object")
    .nullish(),
});

const AssignmentPropertiesAdditionalData = z.looseObject({
  "exemptionCategory": z.string().describe(
    "Exemption category of this assignment",
  ).nullish(),
});

const AssignmentProperties = z.looseObject({
  "displayName": z.string().describe("display name of the standardAssignment")
    .nullish(),
  "description": z.string().describe("description of the standardAssignment")
    .nullish(),
  "assignedStandard": AssignedStandardItem.describe(
    "Standard item with key as applied to this standard assignment over the given scope",
  ).nullish(),
  "assignedComponent": AssignedComponentItem.describe(
    "Component item with key as applied to this standard assignment over the given scope",
  ).nullish(),
  "scope": z.string().describe(
    "Scope to which the standardAssignment applies - can be a subscription path or a resource group under that subscription",
  ).nullish(),
  "effect": z.string().describe(
    "expected effect of this assignment (Disable/Exempt/etc)",
  ).nullish(),
  "expiresOn": z.string().describe(
    "Expiration date of this assignment as a full ISO date",
  ).nullish(),
  "additionalData": AssignmentPropertiesAdditionalData.describe(
    "Additional data about the assignment",
  ).nullish(),
  "metadata": z.unknown().describe(
    "The assignment metadata. Metadata is an open ended object and is typically a collection of key value pairs.",
  ).nullish(),
});

const Assignment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The security assignment key - unique key for the standard assignment",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AssignmentProperties.describe(
    "Properties of a security assignment",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "kind": z.string().describe("Kind of the resource").nullish(),
  "etag": z.string().describe(
    "Entity tag is used for comparing two or more entities from the same requested resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AssignmentPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
    "Name of the assignment (path parameter assignmentId).",
  ).optional(),
  "properties": AssignmentPropertiesInput.describe(
    "Properties of a security assignment",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "kind": z.string().describe("Kind of the resource").nullish(),
  "etag": z.string().describe(
    "Entity tag is used for comparing two or more entities from the same requested resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/assignments. Registered at `@swamp/azure/security/assignment`. */
export const model = {
  type: "@swamp/azure/security/assignment",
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
      description: "Microsoft.Security/assignments as last read from Azure",
      schema: Assignment,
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
      description: "A assignment found by list, named from its ARM ID",
      schema: Assignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assignment, or converge it to the definition (PUT is idempotent).",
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
        "Get a specific standard assignment for the requested scope by resourceId",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a standard assignment over a given scope",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assignment resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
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
