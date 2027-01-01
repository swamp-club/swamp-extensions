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

// Auto-generated extension model for @swamp/azure/authorization/role-assignment-schedule-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/roleAssignmentScheduleInstances.
 *
 * Information about current or upcoming role assignment schedule instance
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
      "/{scope}/providers/Microsoft.Authorization/roleAssignmentScheduleInstances/{roleAssignmentScheduleInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01-preview",
      "2024-02-01-preview",
      "2020-10-01-preview",
      "2020-10-01",
    ],
  },
  "list:listForScope": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleAssignmentScheduleInstances",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01-preview",
      "2024-02-01-preview",
      "2020-10-01-preview",
      "2020-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "roleAssignmentScheduleInstances",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/roleAssignmentScheduleInstances/{roleAssignmentScheduleInstanceName}",
    "pathParams": {
      "scope": "scope",
      "roleAssignmentScheduleInstanceName": "name",
    },
    "knownApiVersions": [
      "2024-09-01-preview",
      "2024-02-01-preview",
      "2020-10-01-preview",
      "2020-10-01",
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

const ExpandedPropertiesScope = z.looseObject({
  "id": z.string().describe("Scope id of the resource").nullish(),
  "displayName": z.string().describe("Display name of the resource").nullish(),
  "type": z.string().describe("Type of the resource").nullish(),
});

const ExpandedPropertiesRoleDefinition = z.looseObject({
  "id": z.string().describe("Id of the role definition").nullish(),
  "displayName": z.string().describe("Display name of the role definition")
    .nullish(),
  "type": z.string().describe("Type of the role definition").nullish(),
});

const ExpandedPropertiesPrincipal = z.looseObject({
  "id": z.string().describe("Id of the principal").nullish(),
  "displayName": z.string().describe("Display name of the principal").nullish(),
  "email": z.string().describe("Email id of the principal").nullish(),
  "type": z.string().describe("Type of the principal").nullish(),
});

const ExpandedProperties = z.looseObject({
  "scope": ExpandedPropertiesScope.describe("Details of the resource scope")
    .nullish(),
  "roleDefinition": ExpandedPropertiesRoleDefinition.describe(
    "Details of role definition",
  ).nullish(),
  "principal": ExpandedPropertiesPrincipal.describe("Details of the principal")
    .nullish(),
});

const RoleAssignmentScheduleInstanceProperties = z.looseObject({
  "scope": z.string().describe("The role assignment schedule scope.").nullish(),
  "roleDefinitionId": z.string().describe("The role definition ID.").nullish(),
  "principalId": z.string().describe("The principal ID.").nullish(),
  "principalType": z.string().describe(
    "The principal type of the assigned principal ID.",
  ).nullish(),
  "roleAssignmentScheduleId": z.string().describe(
    "Id of the master role assignment schedule",
  ).nullish(),
  "originRoleAssignmentId": z.string().describe(
    "Role Assignment Id in external system",
  ).nullish(),
  "status": z.string().describe(
    "The status of the role assignment schedule instance.",
  ).nullish(),
  "startDateTime": z.string().describe(
    "The startDateTime of the role assignment schedule instance",
  ).nullish(),
  "endDateTime": z.string().describe(
    "The endDateTime of the role assignment schedule instance",
  ).nullish(),
  "linkedRoleEligibilityScheduleId": z.string().describe(
    "roleEligibilityScheduleId used to activate",
  ).nullish(),
  "linkedRoleEligibilityScheduleInstanceId": z.string().describe(
    "roleEligibilityScheduleInstanceId linked to this roleAssignmentScheduleInstance",
  ).nullish(),
  "assignmentType": z.string().describe(
    "Assignment type of the role assignment schedule",
  ).nullish(),
  "memberType": z.string().describe(
    "Membership type of the role assignment schedule",
  ).nullish(),
  "condition": z.string().describe(
    "The conditions on the role assignment. This limits the resources it can be assigned to. e.g.: @Resource[Microsoft.Storage/storageAccounts/blobServices/containers:ContainerName] StringEqualsIgnoreCase 'foo_storage_container'",
  ).nullish(),
  "conditionVersion": z.string().describe(
    "Version of the condition. Currently accepted value is '2.0'",
  ).nullish(),
  "createdOn": z.string().describe(
    "DateTime when role assignment schedule was created",
  ).nullish(),
  "expandedProperties": ExpandedProperties.describe(
    "Additional properties of principal, scope and role definition",
  ).nullish(),
});

const RoleAssignmentScheduleInstance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name (hash of schedule name + time) of the role assignment schedule to get.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RoleAssignmentScheduleInstanceProperties.describe(
    "Role assignment schedule instance properties.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this role-assignment-schedule-instance applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the role-assignment-schedule-instance (path parameter roleAssignmentScheduleInstanceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Authorization/roleAssignmentScheduleInstances. Registered at `@swamp/azure/authorization/role-assignment-schedule-instance`. */
export const model = {
  type: "@swamp/azure/authorization/role-assignment-schedule-instance",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: scope, name",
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
        "Microsoft.Authorization/roleAssignmentScheduleInstances as last read from Azure",
      schema: RoleAssignmentScheduleInstance,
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
        "A role-assignment-schedule-instance found by list, named from its ARM ID",
      schema: RoleAssignmentScheduleInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the specified role assignment schedule instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the role-assignment-schedule-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List role-assignment-schedule-instance resources; each is stored as an item named from its ARM ID. Operations: listForScope.",
      arguments: z.object({
        listOperation: z.enum(["listForScope"]).default("listForScope")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use $filter=atScope() to return all role assignment schedules at or above the scope. Use $filter=principalId eq {id} to return all role assignment schedules at, above or below the scope for the specified principal.  Use $filter=assignedTo('{userId}') to return all role assignment schedule instances for the user. Use $filter=asTarget() to return all role assignment schedule instances created for the current user.",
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
