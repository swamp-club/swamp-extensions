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

// Auto-generated extension model for @swamp/azure/authorization/role-management-policy-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/roleManagementPolicyAssignments.
 *
 * Role management policy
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
      "/{scope}/providers/Microsoft.Authorization/roleManagementPolicyAssignments/{roleManagementPolicyAssignmentName}",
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
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleManagementPolicyAssignments/{roleManagementPolicyAssignmentName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleManagementPolicyAssignments/{roleManagementPolicyAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "/{scope}/providers/Microsoft.Authorization/roleManagementPolicyAssignments",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "roleManagementPolicyAssignments",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/roleManagementPolicyAssignments/{roleManagementPolicyAssignmentName}",
    "pathParams": {
      "scope": "scope",
      "roleManagementPolicyAssignmentName": "name",
    },
    "knownApiVersions": [
      "2024-09-01-preview",
      "2024-02-01-preview",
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

const RoleManagementPolicyAssignmentPropertiesInput = z.object({
  "scope": z.string().describe("The role management policy scope.").nullish(),
  "roleDefinitionId": z.string().describe(
    "The role definition of management policy assignment.",
  ).nullish(),
  "policyId": z.string().describe(
    "The policy id role management policy assignment.",
  ).nullish(),
});

const RoleManagementPolicyAssignmentPropertiesCreate: z.ZodType = z.object({
  "scope": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
  "policyId": z.string().nullish(),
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

const RoleManagementPolicyRuleTarget = z.looseObject({
  "caller": z.string().describe("The caller of the setting.").nullish(),
  "operations": z.array(z.string()).describe("The type of operation.")
    .nullish(),
  "level": z.string().describe("The assignment level to which rule is applied.")
    .nullish(),
  "targetObjects": z.array(z.string()).describe("The list of target objects.")
    .nullish(),
  "inheritableSettings": z.array(z.string()).describe(
    "The list of inheritable settings.",
  ).nullish(),
  "enforcedSettings": z.array(z.string()).describe(
    "The list of enforced settings.",
  ).nullish(),
});

const RoleManagementPolicyRule = z.looseObject({
  "id": z.string().describe("The id of the rule.").nullish(),
  "ruleType": z.string().describe("The type of rule").nullish(),
  "target": RoleManagementPolicyRuleTarget.describe(
    "The target of the current rule.",
  ).nullish(),
});

const PolicyAssignmentPropertiesScope = z.looseObject({
  "id": z.string().describe("Scope id of the resource").nullish(),
  "displayName": z.string().describe("Display name of the resource").nullish(),
  "type": z.string().describe("Type of the resource").nullish(),
});

const PolicyAssignmentPropertiesRoleDefinition = z.looseObject({
  "id": z.string().describe("Id of the role definition").nullish(),
  "displayName": z.string().describe("Display name of the role definition")
    .nullish(),
  "type": z.string().describe("Type of the role definition").nullish(),
});

const Principal = z.looseObject({
  "id": z.string().describe("The id of the principal made changes").nullish(),
  "displayName": z.string().describe("The name of the principal made changes")
    .nullish(),
  "type": z.string().describe("Type of principal such as user , group etc")
    .nullish(),
  "email": z.string().describe("Email of principal").nullish(),
});

const PolicyAssignmentPropertiesPolicy = z.looseObject({
  "id": z.string().describe("Id of the policy").nullish(),
  "lastModifiedBy": Principal.describe(
    "The name of the entity last modified it",
  ).nullish(),
  "lastModifiedDateTime": z.string().describe("The last modified date time.")
    .nullish(),
});

const PolicyAssignmentProperties = z.looseObject({
  "scope": PolicyAssignmentPropertiesScope.describe(
    "Details of the resource scope",
  ).nullish(),
  "roleDefinition": PolicyAssignmentPropertiesRoleDefinition.describe(
    "Details of role definition",
  ).nullish(),
  "policy": PolicyAssignmentPropertiesPolicy.describe("Details of the policy")
    .nullish(),
});

const RoleManagementPolicyAssignmentProperties = z.looseObject({
  "scope": z.string().describe("The role management policy scope.").nullish(),
  "roleDefinitionId": z.string().describe(
    "The role definition of management policy assignment.",
  ).nullish(),
  "policyId": z.string().describe(
    "The policy id role management policy assignment.",
  ).nullish(),
  "effectiveRules": z.array(RoleManagementPolicyRule).describe(
    "The readonly computed rule applied to the policy.",
  ).nullish(),
  "policyAssignmentProperties": PolicyAssignmentProperties.describe(
    "Additional properties of scope, role definition and policy",
  ).nullish(),
});

const RoleManagementPolicyAssignment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of format {guid_guid} the role management policy assignment to get.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RoleManagementPolicyAssignmentProperties.describe(
    "Role management policy properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RoleManagementPolicyAssignmentPropertiesCreate.nullish(),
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
    "Resource ID this role-management-policy-assignment applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the role-management-policy-assignment (path parameter roleManagementPolicyAssignmentName).",
  ).optional(),
  "properties": RoleManagementPolicyAssignmentPropertiesInput.describe(
    "Role management policy properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/roleManagementPolicyAssignments. Registered at `@swamp/azure/authorization/role-management-policy-assignment`. */
export const model = {
  type: "@swamp/azure/authorization/role-management-policy-assignment",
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
        "Microsoft.Authorization/roleManagementPolicyAssignments as last read from Azure",
      schema: RoleManagementPolicyAssignment,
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
        "A role-management-policy-assignment found by list, named from its ARM ID",
      schema: RoleManagementPolicyAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the role-management-policy-assignment, or converge it to the definition (PUT is idempotent).",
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
        "Get the specified role management policy assignment for a resource scope",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the role-management-policy-assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a role management policy assignment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List role-management-policy-assignment resources; each is stored as an item named from its ARM ID. Operations: listForScope.",
      arguments: z.object({
        listOperation: z.enum(["listForScope"]).default("listForScope")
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
