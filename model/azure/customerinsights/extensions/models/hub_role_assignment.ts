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

// Auto-generated extension model for @swamp/azure/customerinsights/hub-role-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CustomerInsights/hubs/roleAssignments.
 *
 * Gets the role assignment in the hub.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/roleAssignments/{assignmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/roleAssignments/{assignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/roleAssignments/{assignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "list:listByHub": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/roleAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CustomerInsights",
    "resourceType": "hubs/roleAssignments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/roleAssignments/{assignmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hubName": "hubName",
      "assignmentName": "name",
    },
    "knownApiVersions": [
      "2017-04-26",
      "2017-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AssignmentPrincipalInput = z.object({
  "principalId": z.string().describe("The principal id being assigned to."),
  "principalType": z.string().describe("The Type of the principal ID."),
  "principalMetadata": z.record(z.string(), z.string().nullable()).describe(
    "Other metadata for the principal.",
  ).nullish(),
});

const ResourceSetDescriptionInput = z.object({
  "elements": z.array(z.string()).describe("The elements included in the set.")
    .nullish(),
  "exceptions": z.array(z.string()).describe(
    "The elements that are not included in the set, in case elements contains '*' indicating 'all'.",
  ).nullish(),
});

const RoleAssignmentInput = z.object({
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display names for the metadata.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized description for the metadata.",
  ).nullish(),
  "role": z.enum([
    "Admin",
    "Reader",
    "ManageAdmin",
    "ManageReader",
    "DataAdmin",
    "DataReader",
  ]).describe("Type of roles."),
  "principals": z.array(AssignmentPrincipalInput).describe(
    "The principals being assigned to.",
  ),
  "profiles": ResourceSetDescriptionInput.describe(
    "Profiles set for the assignment.",
  ).nullish(),
  "interactions": ResourceSetDescriptionInput.describe(
    "Interactions set for the assignment.",
  ).nullish(),
  "links": ResourceSetDescriptionInput.describe("Links set for the assignment.")
    .nullish(),
  "kpis": ResourceSetDescriptionInput.describe("Kpis set for the assignment.")
    .nullish(),
  "sasPolicies": ResourceSetDescriptionInput.describe(
    "Sas Policies set for the assignment.",
  ).nullish(),
  "connectors": ResourceSetDescriptionInput.describe(
    "Connectors set for the assignment.",
  ).nullish(),
  "views": ResourceSetDescriptionInput.describe("Views set for the assignment.")
    .nullish(),
  "relationshipLinks": ResourceSetDescriptionInput.describe(
    "The Role assignments set for the relationship links.",
  ).nullish(),
  "relationships": ResourceSetDescriptionInput.describe(
    "The Role assignments set for the relationships.",
  ).nullish(),
  "widgetTypes": ResourceSetDescriptionInput.describe(
    "Widget types set for the assignment.",
  ).nullish(),
  "roleAssignments": ResourceSetDescriptionInput.describe(
    "The Role assignments set for the assignment.",
  ).nullish(),
  "conflationPolicies": ResourceSetDescriptionInput.describe(
    "Widget types set for the assignment.",
  ).nullish(),
  "segments": ResourceSetDescriptionInput.describe(
    "The Role assignments set for the assignment.",
  ).nullish(),
});

const AssignmentPrincipalCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "principalType": z.string().nullish(),
  "principalMetadata": z.record(z.string(), z.string().nullable()).nullish(),
});

const ResourceSetDescriptionCreate: z.ZodType = z.object({
  "elements": z.array(z.string()).nullish(),
  "exceptions": z.array(z.string()).nullish(),
});

const RoleAssignmentCreate: z.ZodType = z.object({
  "displayName": z.record(z.string(), z.string().nullable()).nullish(),
  "description": z.record(z.string(), z.string().nullable()).nullish(),
  "role": z.string().nullish(),
  "principals": z.array(AssignmentPrincipalCreate).nullish(),
  "profiles": ResourceSetDescriptionCreate.nullish(),
  "interactions": ResourceSetDescriptionCreate.nullish(),
  "links": ResourceSetDescriptionCreate.nullish(),
  "kpis": ResourceSetDescriptionCreate.nullish(),
  "sasPolicies": ResourceSetDescriptionCreate.nullish(),
  "connectors": ResourceSetDescriptionCreate.nullish(),
  "views": ResourceSetDescriptionCreate.nullish(),
  "relationshipLinks": ResourceSetDescriptionCreate.nullish(),
  "relationships": ResourceSetDescriptionCreate.nullish(),
  "widgetTypes": ResourceSetDescriptionCreate.nullish(),
  "roleAssignments": ResourceSetDescriptionCreate.nullish(),
  "conflationPolicies": ResourceSetDescriptionCreate.nullish(),
  "segments": ResourceSetDescriptionCreate.nullish(),
});

const AssignmentPrincipal = z.looseObject({
  "principalId": z.string().describe("The principal id being assigned to.")
    .nullish(),
  "principalType": z.string().describe("The Type of the principal ID.")
    .nullish(),
  "principalMetadata": z.record(z.string(), z.string().nullable()).describe(
    "Other metadata for the principal.",
  ).nullish(),
});

const ResourceSetDescription = z.looseObject({
  "elements": z.array(z.string()).describe("The elements included in the set.")
    .nullish(),
  "exceptions": z.array(z.string()).describe(
    "The elements that are not included in the set, in case elements contains '*' indicating 'all'.",
  ).nullish(),
});

const RoleAssignment = z.looseObject({
  "tenantId": z.string().describe("The hub name.").nullish(),
  "assignmentName": z.string().describe("The name of the metadata object.")
    .nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display names for the metadata.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized description for the metadata.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state.").nullish(),
  "role": z.string().describe("Type of roles.").nullish(),
  "principals": z.array(AssignmentPrincipal).describe(
    "The principals being assigned to.",
  ).nullish(),
  "profiles": ResourceSetDescription.describe(
    "Profiles set for the assignment.",
  ).nullish(),
  "interactions": ResourceSetDescription.describe(
    "Interactions set for the assignment.",
  ).nullish(),
  "links": ResourceSetDescription.describe("Links set for the assignment.")
    .nullish(),
  "kpis": ResourceSetDescription.describe("Kpis set for the assignment.")
    .nullish(),
  "sasPolicies": ResourceSetDescription.describe(
    "Sas Policies set for the assignment.",
  ).nullish(),
  "connectors": ResourceSetDescription.describe(
    "Connectors set for the assignment.",
  ).nullish(),
  "views": ResourceSetDescription.describe("Views set for the assignment.")
    .nullish(),
  "relationshipLinks": ResourceSetDescription.describe(
    "The Role assignments set for the relationship links.",
  ).nullish(),
  "relationships": ResourceSetDescription.describe(
    "The Role assignments set for the relationships.",
  ).nullish(),
  "widgetTypes": ResourceSetDescription.describe(
    "Widget types set for the assignment.",
  ).nullish(),
  "roleAssignments": ResourceSetDescription.describe(
    "The Role assignments set for the assignment.",
  ).nullish(),
  "conflationPolicies": ResourceSetDescription.describe(
    "Widget types set for the assignment.",
  ).nullish(),
  "segments": ResourceSetDescription.describe(
    "The Role assignments set for the assignment.",
  ).nullish(),
});

const RoleAssignmentResourceFormat = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": RoleAssignment.describe("The Role Assignment definition.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RoleAssignmentCreate.nullish(),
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
  "hubName": z.string().describe("Path parameter hubName.").optional(),
  "name": z.string().describe(
    "Name of the hub-role-assignment (path parameter assignmentName).",
  ).optional(),
  "properties": RoleAssignmentInput.describe("The Role Assignment definition.")
    .nullish(),
});

/** Swamp extension model for Microsoft.CustomerInsights/hubs/roleAssignments. Registered at `@swamp/azure/customerinsights/hub-role-assignment`. */
export const model = {
  type: "@swamp/azure/customerinsights/hub-role-assignment",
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
        "Microsoft.CustomerInsights/hubs/roleAssignments as last read from Azure",
      schema: RoleAssignmentResourceFormat,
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
      description: "A hub-role-assignment found by list, named from its ARM ID",
      schema: RoleAssignmentResourceFormat,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hub-role-assignment, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the role assignment in the hub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hub-role-assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the role assignment in the hub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hub-role-assignment resources; each is stored as an item named from its ARM ID. Operations: listByHub.",
      arguments: z.object({
        listOperation: z.enum(["listByHub"]).default("listByHub")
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
