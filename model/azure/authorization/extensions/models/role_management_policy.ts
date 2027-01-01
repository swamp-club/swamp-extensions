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

// Auto-generated extension model for @swamp/azure/authorization/role-management-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/roleManagementPolicies.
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
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleManagementPolicies/{roleManagementPolicyName}",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleManagementPolicies/{roleManagementPolicyName}",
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
      "/{scope}/providers/Microsoft.Authorization/roleManagementPolicies/{roleManagementPolicyName}",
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
    "path": "/{scope}/providers/Microsoft.Authorization/roleManagementPolicies",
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
    "resourceType": "roleManagementPolicies",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/roleManagementPolicies/{roleManagementPolicyName}",
    "pathParams": {
      "scope": "scope",
      "roleManagementPolicyName": "name",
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

const RoleManagementPolicyRuleTargetInput = z.object({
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

const RoleManagementPolicyRuleInput = z.looseObject({
  "id": z.string().describe("The id of the rule.").nullish(),
  "ruleType": z.string().describe(
    "The type of rule Known values: RoleManagementPolicyApprovalRule, RoleManagementPolicyAuthenticationContextRule, RoleManagementPolicyEnablementRule, RoleManagementPolicyExpirationRule, RoleManagementPolicyNotificationRule, RoleManagementPolicyPimOnlyModeRule.",
  ),
  "target": RoleManagementPolicyRuleTargetInput.describe(
    "The target of the current rule.",
  ).nullish(),
});

const RoleManagementPolicyPropertiesInput = z.object({
  "scope": z.string().describe("The role management policy scope.").nullish(),
  "displayName": z.string().describe("The role management policy display name.")
    .nullish(),
  "description": z.string().describe("The role management policy description.")
    .nullish(),
  "isOrganizationDefault": z.boolean().describe(
    "The role management policy is default policy.",
  ).nullish(),
  "rules": z.array(RoleManagementPolicyRuleInput).describe(
    "The rule applied to the policy.",
  ).nullish(),
});

const RoleManagementPolicyRuleTargetUpdate: z.ZodType = z.object({
  "caller": z.string().nullish(),
  "operations": z.array(z.string()).nullish(),
  "level": z.string().nullish(),
  "targetObjects": z.array(z.string()).nullish(),
  "inheritableSettings": z.array(z.string()).nullish(),
  "enforcedSettings": z.array(z.string()).nullish(),
});

const UserSetUpdate: z.ZodType = z.object({
  "userType": z.string().nullish(),
  "isBackup": z.boolean().nullish(),
  "id": z.string().nullish(),
  "description": z.string().nullish(),
});

const ApprovalStageUpdate: z.ZodType = z.object({
  "approvalStageTimeOutInDays": z.number().int().nullish(),
  "isApproverJustificationRequired": z.boolean().nullish(),
  "escalationTimeInMinutes": z.number().int().nullish(),
  "primaryApprovers": z.array(UserSetUpdate).nullish(),
  "isEscalationEnabled": z.boolean().nullish(),
  "escalationApprovers": z.array(UserSetUpdate).nullish(),
});

const ApprovalSettingsUpdate: z.ZodType = z.object({
  "isApprovalRequired": z.boolean().nullish(),
  "isApprovalRequiredForExtension": z.boolean().nullish(),
  "isRequestorJustificationRequired": z.boolean().nullish(),
  "approvalMode": z.string().nullish(),
  "approvalStages": z.array(ApprovalStageUpdate).nullish(),
});

const RoleManagementPolicyApprovalRuleUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "ruleType": z.literal("RoleManagementPolicyApprovalRule"),
  "target": RoleManagementPolicyRuleTargetUpdate.nullish(),
  "setting": ApprovalSettingsUpdate.nullish(),
});

const RoleManagementPolicyAuthenticationContextRuleUpdate: z.ZodType = z.object(
  {
    "id": z.string().nullish(),
    "ruleType": z.literal("RoleManagementPolicyAuthenticationContextRule"),
    "target": RoleManagementPolicyRuleTargetUpdate.nullish(),
    "isEnabled": z.boolean().nullish(),
    "claimValue": z.string().nullish(),
  },
);

const RoleManagementPolicyEnablementRuleUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "ruleType": z.literal("RoleManagementPolicyEnablementRule"),
  "target": RoleManagementPolicyRuleTargetUpdate.nullish(),
  "enabledRules": z.array(z.string()).nullish(),
});

const RoleManagementPolicyExpirationRuleUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "ruleType": z.literal("RoleManagementPolicyExpirationRule"),
  "target": RoleManagementPolicyRuleTargetUpdate.nullish(),
  "isExpirationRequired": z.boolean().nullish(),
  "maximumDuration": z.string().nullish(),
  "exceptionMembers": z.array(UserSetUpdate).nullish(),
});

const RoleManagementPolicyNotificationRuleUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "ruleType": z.literal("RoleManagementPolicyNotificationRule"),
  "target": RoleManagementPolicyRuleTargetUpdate.nullish(),
  "notificationType": z.string().nullish(),
  "notificationLevel": z.string().nullish(),
  "recipientType": z.string().nullish(),
  "notificationRecipients": z.array(z.string()).nullish(),
  "isDefaultRecipientsEnabled": z.boolean().nullish(),
});

const UsersOrServicePrincipalSetUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "id": z.string().nullish(),
  "displayName": z.string().nullish(),
});

const PIMOnlyModeSettingsUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "excludes": z.array(UsersOrServicePrincipalSetUpdate).nullish(),
  "excludedAssignmentTypes": z.array(z.string()).nullish(),
});

const RoleManagementPolicyPimOnlyModeRuleUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "ruleType": z.literal("RoleManagementPolicyPimOnlyModeRule"),
  "target": RoleManagementPolicyRuleTargetUpdate.nullish(),
  "pimOnlyModeSettings": PIMOnlyModeSettingsUpdate.nullish(),
});

const RoleManagementPolicyRuleUpdate: z.ZodType = z.union([
  RoleManagementPolicyApprovalRuleUpdate,
  RoleManagementPolicyAuthenticationContextRuleUpdate,
  RoleManagementPolicyEnablementRuleUpdate,
  RoleManagementPolicyExpirationRuleUpdate,
  RoleManagementPolicyNotificationRuleUpdate,
  RoleManagementPolicyPimOnlyModeRuleUpdate,
  z.object({
    "id": z.string().nullish(),
    "ruleType": z.string().nullish(),
    "target": RoleManagementPolicyRuleTargetUpdate.nullish(),
  }),
]);

const RoleManagementPolicyPropertiesUpdate: z.ZodType = z.object({
  "scope": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "isOrganizationDefault": z.boolean().nullish(),
  "rules": z.array(RoleManagementPolicyRuleUpdate).nullish(),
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

const Principal = z.looseObject({
  "id": z.string().describe("The id of the principal made changes").nullish(),
  "displayName": z.string().describe("The name of the principal made changes")
    .nullish(),
  "type": z.string().describe("Type of principal such as user , group etc")
    .nullish(),
  "email": z.string().describe("Email of principal").nullish(),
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

const PolicyPropertiesScope = z.looseObject({
  "id": z.string().describe("Scope id of the resource").nullish(),
  "displayName": z.string().describe("Display name of the resource").nullish(),
  "type": z.string().describe("Type of the resource").nullish(),
});

const PolicyProperties = z.looseObject({
  "scope": PolicyPropertiesScope.describe("Details of the resource scope")
    .nullish(),
});

const RoleManagementPolicyProperties = z.looseObject({
  "scope": z.string().describe("The role management policy scope.").nullish(),
  "displayName": z.string().describe("The role management policy display name.")
    .nullish(),
  "description": z.string().describe("The role management policy description.")
    .nullish(),
  "isOrganizationDefault": z.boolean().describe(
    "The role management policy is default policy.",
  ).nullish(),
  "lastModifiedBy": Principal.describe(
    "The name of the entity last modified it",
  ).nullish(),
  "lastModifiedDateTime": z.string().describe("The last modified date time.")
    .nullish(),
  "rules": z.array(RoleManagementPolicyRule).describe(
    "The rule applied to the policy.",
  ).nullish(),
  "effectiveRules": z.array(RoleManagementPolicyRule).describe(
    "The readonly computed rule applied to the policy.",
  ).nullish(),
  "policyProperties": PolicyProperties.describe(
    "Additional properties of scope",
  ).nullish(),
});

const RoleManagementPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name (guid) of the role management policy to get.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RoleManagementPolicyProperties.describe(
    "Role management policy properties.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": RoleManagementPolicyPropertiesUpdate.nullish(),
});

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
    "Resource ID this role-management-policy applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the role-management-policy (path parameter roleManagementPolicyName).",
  ).optional(),
  "properties": RoleManagementPolicyPropertiesInput.describe(
    "Role management policy properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/roleManagementPolicies. Registered at `@swamp/azure/authorization/role-management-policy`. */
export const model = {
  type: "@swamp/azure/authorization/role-management-policy",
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
        "Microsoft.Authorization/roleManagementPolicies as last read from Azure",
      schema: RoleManagementPolicy,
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
        "A role-management-policy found by list, named from its ARM ID",
      schema: RoleManagementPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the specified role management policy for a resource scope",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the role-management-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a role management policy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a role management policy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List role-management-policy resources; each is stored as an item named from its ARM ID. Operations: listForScope.",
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
