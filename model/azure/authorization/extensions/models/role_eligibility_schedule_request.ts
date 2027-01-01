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

// Auto-generated extension model for @swamp/azure/authorization/role-eligibility-schedule-request
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/roleEligibilityScheduleRequests.
 *
 * Role Eligibility schedule request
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
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleEligibilityScheduleRequests/{roleEligibilityScheduleRequestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01-preview",
      "2024-02-01-preview",
      "2022-04-01-preview",
      "2020-10-01-preview",
      "2020-10-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleEligibilityScheduleRequests/{roleEligibilityScheduleRequestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01-preview",
      "2024-02-01-preview",
      "2022-04-01-preview",
      "2020-10-01-preview",
      "2020-10-01",
    ],
  },
  "list:listForScope": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleEligibilityScheduleRequests",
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
      "2022-04-01-preview",
      "2020-10-01-preview",
      "2020-10-01",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleEligibilityScheduleRequests/{roleEligibilityScheduleRequestName}/cancel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-09-01-preview",
      "2024-02-01-preview",
      "2022-04-01-preview",
      "2020-10-01-preview",
      "2020-10-01",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleEligibilityScheduleRequests/{roleEligibilityScheduleRequestName}/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01-preview",
      "2024-02-01-preview",
      "2022-04-01-preview",
      "2020-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "roleEligibilityScheduleRequests",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/roleEligibilityScheduleRequests/{roleEligibilityScheduleRequestName}",
    "pathParams": {
      "scope": "scope",
      "roleEligibilityScheduleRequestName": "name",
    },
    "knownApiVersions": [
      "2024-09-01-preview",
      "2024-02-01-preview",
      "2022-04-01-preview",
      "2020-10-01-preview",
      "2020-10-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-09-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RoleEligibilityScheduleRequestPropertiesScheduleInfoExpirationInput = z
  .object({
    "type": z.string().describe(
      "Type of the role eligibility schedule expiration Known values: AfterDuration, AfterDateTime, NoExpiration.",
    ).nullish(),
    "endDateTime": z.string().describe(
      "End DateTime of the role eligibility schedule.",
    ).nullish(),
    "duration": z.string().describe(
      "Duration of the role eligibility schedule in TimeSpan.",
    ).nullish(),
  });

const RoleEligibilityScheduleRequestPropertiesScheduleInfoInput = z.object({
  "startDateTime": z.string().describe(
    "Start DateTime of the role eligibility schedule.",
  ).nullish(),
  "expiration":
    RoleEligibilityScheduleRequestPropertiesScheduleInfoExpirationInput
      .describe("Expiration of the role eligibility schedule").nullish(),
});

const RoleEligibilityScheduleRequestPropertiesTicketInfoInput = z.object({
  "ticketNumber": z.string().describe("Ticket number for the role eligibility")
    .nullish(),
  "ticketSystem": z.string().describe(
    "Ticket system name for the role eligibility",
  ).nullish(),
});

const RoleEligibilityScheduleRequestPropertiesInput = z.object({
  "roleDefinitionId": z.string().describe("The role definition ID."),
  "principalId": z.string().describe("The principal ID."),
  "requestType": z.string().describe(
    "The type of the role assignment schedule request. Eg: SelfActivate, AdminAssign etc Known values: AdminAssign, AdminRemove, AdminUpdate, AdminExtend, AdminRenew, SelfActivate, SelfDeactivate, SelfExtend, SelfRenew.",
  ),
  "scheduleInfo": RoleEligibilityScheduleRequestPropertiesScheduleInfoInput
    .describe("Schedule info of the role eligibility schedule").nullish(),
  "targetRoleEligibilityScheduleId": z.string().describe(
    "The resultant role eligibility schedule id or the role eligibility schedule id being updated",
  ).nullish(),
  "targetRoleEligibilityScheduleInstanceId": z.string().describe(
    "The role eligibility schedule instance id being updated",
  ).nullish(),
  "justification": z.string().describe("Justification for the role eligibility")
    .nullish(),
  "ticketInfo": RoleEligibilityScheduleRequestPropertiesTicketInfoInput
    .describe("Ticket Info of the role eligibility").nullish(),
  "condition": z.string().describe(
    "The conditions on the role assignment. This limits the resources it can be assigned to. e.g.: @Resource[Microsoft.Storage/storageAccounts/blobServices/containers:ContainerName] StringEqualsIgnoreCase 'foo_storage_container'",
  ).nullish(),
  "conditionVersion": z.string().describe(
    "Version of the condition. Currently accepted value is '2.0'",
  ).nullish(),
});

const RoleEligibilityScheduleRequestPropertiesScheduleInfoExpirationCreate:
  z.ZodType = z.object({
    "type": z.string().nullish(),
    "endDateTime": z.string().nullish(),
    "duration": z.string().nullish(),
  });

const RoleEligibilityScheduleRequestPropertiesScheduleInfoCreate: z.ZodType = z
  .object({
    "startDateTime": z.string().nullish(),
    "expiration":
      RoleEligibilityScheduleRequestPropertiesScheduleInfoExpirationCreate
        .nullish(),
  });

const RoleEligibilityScheduleRequestPropertiesTicketInfoCreate: z.ZodType = z
  .object({
    "ticketNumber": z.string().nullish(),
    "ticketSystem": z.string().nullish(),
  });

const RoleEligibilityScheduleRequestPropertiesCreate: z.ZodType = z.object({
  "roleDefinitionId": z.string().nullish(),
  "principalId": z.string().nullish(),
  "requestType": z.string().nullish(),
  "scheduleInfo": RoleEligibilityScheduleRequestPropertiesScheduleInfoCreate
    .nullish(),
  "targetRoleEligibilityScheduleId": z.string().nullish(),
  "targetRoleEligibilityScheduleInstanceId": z.string().nullish(),
  "justification": z.string().nullish(),
  "ticketInfo": RoleEligibilityScheduleRequestPropertiesTicketInfoCreate
    .nullish(),
  "condition": z.string().nullish(),
  "conditionVersion": z.string().nullish(),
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

const RoleEligibilityScheduleRequestPropertiesScheduleInfoExpiration = z
  .looseObject({
    "type": z.string().describe(
      "Type of the role eligibility schedule expiration",
    ).nullish(),
    "endDateTime": z.string().describe(
      "End DateTime of the role eligibility schedule.",
    ).nullish(),
    "duration": z.string().describe(
      "Duration of the role eligibility schedule in TimeSpan.",
    ).nullish(),
  });

const RoleEligibilityScheduleRequestPropertiesScheduleInfo = z.looseObject({
  "startDateTime": z.string().describe(
    "Start DateTime of the role eligibility schedule.",
  ).nullish(),
  "expiration": RoleEligibilityScheduleRequestPropertiesScheduleInfoExpiration
    .describe("Expiration of the role eligibility schedule").nullish(),
});

const RoleEligibilityScheduleRequestPropertiesTicketInfo = z.looseObject({
  "ticketNumber": z.string().describe("Ticket number for the role eligibility")
    .nullish(),
  "ticketSystem": z.string().describe(
    "Ticket system name for the role eligibility",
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

const RoleEligibilityScheduleRequestProperties = z.looseObject({
  "scope": z.string().describe("The role eligibility schedule request scope.")
    .nullish(),
  "roleDefinitionId": z.string().describe("The role definition ID.").nullish(),
  "principalId": z.string().describe("The principal ID.").nullish(),
  "principalType": z.string().describe(
    "The principal type of the assigned principal ID.",
  ).nullish(),
  "requestType": z.string().describe(
    "The type of the role assignment schedule request. Eg: SelfActivate, AdminAssign etc",
  ).nullish(),
  "status": z.string().describe(
    "The status of the role eligibility schedule request.",
  ).nullish(),
  "approvalId": z.string().describe(
    "The approvalId of the role eligibility schedule request.",
  ).nullish(),
  "scheduleInfo": RoleEligibilityScheduleRequestPropertiesScheduleInfo.describe(
    "Schedule info of the role eligibility schedule",
  ).nullish(),
  "targetRoleEligibilityScheduleId": z.string().describe(
    "The resultant role eligibility schedule id or the role eligibility schedule id being updated",
  ).nullish(),
  "targetRoleEligibilityScheduleInstanceId": z.string().describe(
    "The role eligibility schedule instance id being updated",
  ).nullish(),
  "justification": z.string().describe("Justification for the role eligibility")
    .nullish(),
  "ticketInfo": RoleEligibilityScheduleRequestPropertiesTicketInfo.describe(
    "Ticket Info of the role eligibility",
  ).nullish(),
  "condition": z.string().describe(
    "The conditions on the role assignment. This limits the resources it can be assigned to. e.g.: @Resource[Microsoft.Storage/storageAccounts/blobServices/containers:ContainerName] StringEqualsIgnoreCase 'foo_storage_container'",
  ).nullish(),
  "conditionVersion": z.string().describe(
    "Version of the condition. Currently accepted value is '2.0'",
  ).nullish(),
  "createdOn": z.string().describe(
    "DateTime when role eligibility schedule request was created",
  ).nullish(),
  "requestorId": z.string().describe("Id of the user who created this request")
    .nullish(),
  "expandedProperties": ExpandedProperties.describe(
    "Additional properties of principal, scope and role definition",
  ).nullish(),
});

const RoleEligibilityScheduleRequest = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name (guid) of the role eligibility schedule request to get.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RoleEligibilityScheduleRequestProperties.describe(
    "Role eligibility schedule request properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RoleEligibilityScheduleRequestPropertiesCreate.nullish(),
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
  "scope": z.string().describe(
    "Resource ID this role-eligibility-schedule-request applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the role-eligibility-schedule-request (path parameter roleEligibilityScheduleRequestName).",
  ).optional(),
  "properties": RoleEligibilityScheduleRequestPropertiesInput.describe(
    "Role eligibility schedule request properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/roleEligibilityScheduleRequests. Registered at `@swamp/azure/authorization/role-eligibility-schedule-request`. */
export const model = {
  type: "@swamp/azure/authorization/role-eligibility-schedule-request",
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
        "Microsoft.Authorization/roleEligibilityScheduleRequests as last read from Azure",
      schema: RoleEligibilityScheduleRequest,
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
        "A role-eligibility-schedule-request found by list, named from its ARM ID",
      schema: RoleEligibilityScheduleRequest,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the role-eligibility-schedule-request, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the specified role eligibility schedule request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the role-eligibility-schedule-request is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List role-eligibility-schedule-request resources; each is stored as an item named from its ARM ID. Operations: listForScope.",
      arguments: z.object({
        listOperation: z.enum(["listForScope"]).default("listForScope")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use $filter=atScope() to return all role eligibility schedule requests at or above the scope. Use $filter=principalId eq {id} to return all role eligibility schedule requests at, above or below the scope for the specified principal. Use $filter=asRequestor() to return all role eligibility schedule requests requested by the current user. Use $filter=asTarget() to return all role eligibility schedule requests created for the current user. Use $filter=asApprover() to return all role eligibility schedule requests where the current user is an approver.",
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
    "cancel": {
      description: "Cancels a pending role eligibility schedule request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "validate": {
      description: "Validates a new role eligibility schedule request.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "The name (guid) of the role eligibility schedule request to get.",
        ).nullish(),
        "propertiesArg": RoleEligibilityScheduleRequestPropertiesInput.describe(
          "Role eligibility schedule request properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
  },
};
