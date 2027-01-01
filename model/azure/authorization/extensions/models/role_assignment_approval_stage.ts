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

// Auto-generated extension model for @swamp/azure/authorization/role-assignment-approval-stage
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/roleAssignmentApprovals/stages.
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
  type BodySpec,
  createOrReplace,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleAssignmentApprovals/{approvalId}/stages/{stageId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleAssignmentApprovals/{approvalId}/stages/{stageId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleAssignmentApprovals/{approvalId}/stages/{stageId}",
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
    "resourceType": "roleAssignmentApprovals/stages",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/roleAssignmentApprovals/{approvalId}/stages/{stageId}",
    "pathParams": {
      "scope": "scope",
      "approvalId": "approvalId",
      "stageId": "name",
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

const CreateBodySchema: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "reviewResult": z.string().nullish(),
  "justification": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "reviewResult": z.string().nullish(),
  "justification": z.string().nullish(),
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
  "scope": z.string().describe(
    "Resource ID this role-assignment-approval-stage applies to (path parameter scope).",
  ).optional(),
  "approvalId": z.string().describe("Path parameter approvalId.").optional(),
  "name": z.string().describe(
    "Name of the role-assignment-approval-stage (path parameter stageId).",
  ).optional(),
  "displayName": z.string().describe("The display name for the approval stage.")
    .nullish(),
  "reviewResult": z.string().describe(
    "The decision on the approval stage. This value is initially set to NotReviewed. Approvers can take action of Approve/Deny Known values: Approve, Deny, NotReviewed.",
  ).nullish(),
  "justification": z.string().describe(
    "Justification provided by approvers for their action",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/roleAssignmentApprovals/stages. Registered at `@swamp/azure/authorization/role-assignment-approval-stage`. */
export const model = {
  type: "@swamp/azure/authorization/role-assignment-approval-stage",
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
        "Microsoft.Authorization/roleAssignmentApprovals/stages as last read from Azure",
      schema: RoleAssignmentApprovalStep,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the role-assignment-approval-stage, or converge it to the definition (PUT is idempotent).",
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
      description: "Get role assignment approval.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the role-assignment-approval-stage is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Record a decision.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
  },
};
