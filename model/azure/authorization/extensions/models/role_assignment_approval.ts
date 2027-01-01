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

// Auto-generated extension model for @swamp/azure/authorization/role-assignment-approval
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/roleAssignmentApprovals.
 *
 * Get role assignment approval.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleAssignmentApprovals/{approvalId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleAssignmentApprovals",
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
      "2021-01-01-preview",
    ],
  },
  "scopeRoleAssignmentApprovalStepsList": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleAssignmentApprovals/{approvalId}/stages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "roleAssignmentApprovals",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/roleAssignmentApprovals/{approvalId}",
    "pathParams": {
      "scope": "scope",
      "approvalId": "name",
    },
    "knownApiVersions": [
      "2021-01-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RoleAssignmentApprovalActorIdentity = z.looseObject({
  "principalId": z.string().describe("The identity id").nullish(),
  "principalType": z.string().describe(
    "The identity type : user/servicePrincipal",
  ).nullish(),
  "principalName": z.string().describe("The identity display name").nullish(),
  "userPrincipalName": z.string().describe("The user principal name(if valid)")
    .nullish(),
});

const RoleAssignmentApprovalStepProperties = z.looseObject({
  "displayName": z.string().describe("The display name for the approval stage.")
    .nullish(),
  "status": z.string().describe(
    "This read-only field specifies the status of an approval.",
  ).nullish(),
  "assignedToMe": z.boolean().describe(
    "Indicates whether the stage is assigned to me for review",
  ).nullish(),
  "reviewedBy": RoleAssignmentApprovalActorIdentity.describe(
    "Details of the approver.",
  ).nullish(),
  "reviewedDateTime": z.string().describe(
    "Date Time when a decision was taken.",
  ).nullish(),
  "reviewResult": z.string().describe(
    "The decision on the approval stage. This value is initially set to NotReviewed. Approvers can take action of Approve/Deny",
  ).nullish(),
  "justification": z.string().describe(
    "Justification provided by approvers for their action",
  ).nullish(),
});

const RoleAssignmentApprovalStep = z.looseObject({
  "id": z.string().describe("The role assignment approval stage id.").nullish(),
  "name": z.string().describe("The role assignment approval stage name.")
    .nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": RoleAssignmentApprovalStepProperties.describe(
    "Role Assignment Approval Step properties.",
  ).nullish(),
});

const RoleAssignmentApprovalProperties = z.looseObject({
  "stages": z.array(RoleAssignmentApprovalStep).describe(
    "This is the collection of stages returned when one does an expand on it.",
  ).nullish(),
});

const RoleAssignmentApproval = z.looseObject({
  "id": z.string().describe("The role assignment approval id.").nullish(),
  "name": z.string().describe("The role assignment approval unique id.")
    .nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": RoleAssignmentApprovalProperties.describe(
    "Role Assignment Approval properties.",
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
    "Resource ID this role-assignment-approval applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the role-assignment-approval (path parameter approvalId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Authorization/roleAssignmentApprovals. Registered at `@swamp/azure/authorization/role-assignment-approval`. */
export const model = {
  type: "@swamp/azure/authorization/role-assignment-approval",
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
      description: "Methods added: scopeRoleAssignmentApprovalStepsList",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.Authorization/roleAssignmentApprovals as last read from Azure",
      schema: RoleAssignmentApproval,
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
        "A role-assignment-approval found by list, named from its ARM ID",
      schema: RoleAssignmentApproval,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get role assignment approval.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the role-assignment-approval is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List role-assignment-approval resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'asApprover()', 'asCreatedBy()' and 'asTarget()'. If $filter is not provided, no filtering is performed. If $filter=asApprover() is provided, the returned list only includes all role assignment approvals that the calling user is assigned as an approver for. If $filter=asCreatedBy() is provided, the returned list only includes all role assignment approvals that the calling user created requests for. If $filter=asTarget() is provided, the returned list only includes all role assignment approvals that the calling user has requests targeted for.",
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
    "scopeRoleAssignmentApprovalStepsList": {
      description: "Get role assignment approval.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["scopeRoleAssignmentApprovalStepsList"],
          "scopeRoleAssignmentApprovalStepsList",
          args,
          false,
        ),
    },
  },
};
