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

// Auto-generated extension model for @swamp/azure/security/governance-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/governanceRules.
 *
 * Governance rule over a given scope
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path": "/{scope}/providers/Microsoft.Security/governanceRules/{ruleId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Security/governanceRules/{ruleId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/{scope}/providers/Microsoft.Security/governanceRules/{ruleId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Security/governanceRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
    ],
  },
  "execute": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Security/governanceRules/{ruleId}/execute",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "override",
        "wire": "override",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "governanceRules",
    "instancePath":
      "/{scope}/providers/Microsoft.Security/governanceRules/{ruleId}",
    "pathParams": {
      "scope": "scope",
      "ruleId": "name",
    },
    "knownApiVersions": [
      "2022-01-01-preview",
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
        "properties.remediationTimeframe",
        "2026-01-01",
        null,
      ],
      [
        "properties.isGracePeriod",
        "2026-01-01",
        null,
      ],
      [
        "properties.rulePriority",
        "2026-01-01",
        null,
      ],
      [
        "properties.isDisabled",
        "2026-01-01",
        null,
      ],
      [
        "properties.ruleType",
        "2026-01-01",
        null,
      ],
      [
        "properties.sourceResourceType",
        "2026-01-01",
        null,
      ],
      [
        "properties.excludedScopes",
        "2026-01-01",
        null,
      ],
      [
        "properties.conditionSets",
        "2026-01-01",
        null,
      ],
      [
        "properties.includeMemberScopes",
        "2026-01-01",
        null,
      ],
      [
        "properties.ownerSource",
        "2026-01-01",
        null,
      ],
      [
        "properties.ownerSource.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.ownerSource.value",
        "2026-01-01",
        null,
      ],
      [
        "properties.governanceEmailNotification",
        "2026-01-01",
        null,
      ],
      [
        "properties.governanceEmailNotification.disableManagerEmailNotification",
        "2026-01-01",
        null,
      ],
      [
        "properties.governanceEmailNotification.disableOwnerEmailNotification",
        "2026-01-01",
        null,
      ],
      [
        "properties.metadata",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GovernanceRuleOwnerSourceInput = z.object({
  "type": z.string().describe(
    "The owner type for the governance rule owner source Known values: ByTag, Manually.",
  ).nullish(),
  "value": z.string().describe(
    "The source value e.g. tag key like owner name or email address",
  ).nullish(),
});

const GovernanceRuleEmailNotificationInput = z.object({
  "disableManagerEmailNotification": z.boolean().describe(
    "Defines whether manager email notifications are disabled",
  ).nullish(),
  "disableOwnerEmailNotification": z.boolean().describe(
    "Defines whether owner email notifications are disabled",
  ).nullish(),
});

const GovernanceRuleMetadataInput = z.object({});

const GovernanceRulePropertiesInput = z.object({
  "displayName": z.string().describe("Display name of the governance rule"),
  "description": z.string().describe("Description of the governance rule")
    .nullish(),
  "remediationTimeframe": z.string().describe(
    "Governance rule remediation timeframe - this is the time that will affect on the grace-period duration e.g. 7.00:00:00 - means 7 days",
  ).nullish(),
  "isGracePeriod": z.boolean().describe(
    "Defines whether there is a grace period on the governance rule",
  ).nullish(),
  "rulePriority": z.number().int().describe(
    "The governance rule priority, priority to the lower number. Rules with the same priority on the same scope will not be allowed",
  ),
  "isDisabled": z.boolean().describe(
    "Defines whether the rule is active/inactive",
  ).nullish(),
  "ruleType": z.string().describe(
    "The rule type of the governance rule, defines the source of the rule e.g. Integrated Known values: Integrated, ServiceNow.",
  ),
  "sourceResourceType": z.string().describe(
    "The governance rule source, what the rule affects, e.g. Assessments Known values: Assessments.",
  ),
  "excludedScopes": z.array(z.string()).describe(
    "Excluded scopes, filter out the descendants of the scope (on management scopes)",
  ).nullish(),
  "conditionSets": z.array(z.unknown()).describe(
    "The governance rule conditionSets - see examples",
  ),
  "includeMemberScopes": z.boolean().describe(
    "Defines whether the rule is management scope rule (master connector as a single scope or management scope)",
  ).nullish(),
  "ownerSource": GovernanceRuleOwnerSourceInput.describe(
    "The owner source for the governance rule - e.g. Manually by user@contoso.com - see example",
  ),
  "governanceEmailNotification": GovernanceRuleEmailNotificationInput.describe(
    "The email notifications settings for the governance rule, states whether to disable notifications for mangers and owners",
  ).nullish(),
  "metadata": GovernanceRuleMetadataInput.describe(
    "The governance rule metadata",
  ).nullish(),
});

const GovernanceRuleOwnerSourceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.string().nullish(),
});

const GovernanceRuleEmailNotificationCreate: z.ZodType = z.object({
  "disableManagerEmailNotification": z.boolean().nullish(),
  "disableOwnerEmailNotification": z.boolean().nullish(),
});

const GovernanceRuleMetadataCreate: z.ZodType = z.object({});

const GovernanceRulePropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "remediationTimeframe": z.string().nullish(),
  "isGracePeriod": z.boolean().nullish(),
  "rulePriority": z.number().int().nullish(),
  "isDisabled": z.boolean().nullish(),
  "ruleType": z.string().nullish(),
  "sourceResourceType": z.string().nullish(),
  "excludedScopes": z.array(z.string()).nullish(),
  "conditionSets": z.array(z.unknown()).nullish(),
  "includeMemberScopes": z.boolean().nullish(),
  "ownerSource": GovernanceRuleOwnerSourceCreate.nullish(),
  "governanceEmailNotification": GovernanceRuleEmailNotificationCreate
    .nullish(),
  "metadata": GovernanceRuleMetadataCreate.nullish(),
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

const GovernanceRuleOwnerSource = z.looseObject({
  "type": z.string().describe(
    "The owner type for the governance rule owner source",
  ).nullish(),
  "value": z.string().describe(
    "The source value e.g. tag key like owner name or email address",
  ).nullish(),
});

const GovernanceRuleEmailNotification = z.looseObject({
  "disableManagerEmailNotification": z.boolean().describe(
    "Defines whether manager email notifications are disabled",
  ).nullish(),
  "disableOwnerEmailNotification": z.boolean().describe(
    "Defines whether owner email notifications are disabled",
  ).nullish(),
});

const GovernanceRuleMetadata = z.looseObject({
  "createdBy": z.string().describe(
    "Governance rule Created by object id (GUID)",
  ).nullish(),
  "createdOn": z.string().describe("Governance rule creation date").nullish(),
  "updatedBy": z.string().describe(
    "Governance rule last updated by object id (GUID)",
  ).nullish(),
  "updatedOn": z.string().describe("Governance rule last update date")
    .nullish(),
});

const GovernanceRuleProperties = z.looseObject({
  "tenantId": z.string().describe("The tenantId (GUID)").nullish(),
  "displayName": z.string().describe("Display name of the governance rule")
    .nullish(),
  "description": z.string().describe("Description of the governance rule")
    .nullish(),
  "remediationTimeframe": z.string().describe(
    "Governance rule remediation timeframe - this is the time that will affect on the grace-period duration e.g. 7.00:00:00 - means 7 days",
  ).nullish(),
  "isGracePeriod": z.boolean().describe(
    "Defines whether there is a grace period on the governance rule",
  ).nullish(),
  "rulePriority": z.number().int().describe(
    "The governance rule priority, priority to the lower number. Rules with the same priority on the same scope will not be allowed",
  ).nullish(),
  "isDisabled": z.boolean().describe(
    "Defines whether the rule is active/inactive",
  ).nullish(),
  "ruleType": z.string().describe(
    "The rule type of the governance rule, defines the source of the rule e.g. Integrated",
  ).nullish(),
  "sourceResourceType": z.string().describe(
    "The governance rule source, what the rule affects, e.g. Assessments",
  ).nullish(),
  "excludedScopes": z.array(z.string()).describe(
    "Excluded scopes, filter out the descendants of the scope (on management scopes)",
  ).nullish(),
  "conditionSets": z.array(z.unknown()).describe(
    "The governance rule conditionSets - see examples",
  ).nullish(),
  "includeMemberScopes": z.boolean().describe(
    "Defines whether the rule is management scope rule (master connector as a single scope or management scope)",
  ).nullish(),
  "ownerSource": GovernanceRuleOwnerSource.describe(
    "The owner source for the governance rule - e.g. Manually by user@contoso.com - see example",
  ).nullish(),
  "governanceEmailNotification": GovernanceRuleEmailNotification.describe(
    "The email notifications settings for the governance rule, states whether to disable notifications for mangers and owners",
  ).nullish(),
  "metadata": GovernanceRuleMetadata.describe("The governance rule metadata")
    .nullish(),
});

const GovernanceRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The governance rule key - unique key for the standard governance rule (GUID)",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GovernanceRuleProperties.describe(
    "Properties of a governance rule",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": GovernanceRulePropertiesCreate.nullish(),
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
    "Resource ID this governance-rule applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the governance-rule (path parameter ruleId).",
  ).optional(),
  "properties": GovernanceRulePropertiesInput.describe(
    "Properties of a governance rule",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/governanceRules. Registered at `@swamp/azure/security/governance-rule`. */
export const model = {
  type: "@swamp/azure/security/governance-rule",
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
      description: "Microsoft.Security/governanceRules as last read from Azure",
      schema: GovernanceRule,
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
      description: "A governance-rule found by list, named from its ARM ID",
      schema: GovernanceRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the governance-rule, or converge it to the definition (PUT is idempotent).",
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
        "Get a specific governance rule for the requested scope by ruleId",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the governance-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Governance rule over a given scope",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List governance-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "execute": {
      description: "Execute a governance rule",
      arguments: z.object({
        "override": z.boolean().describe(
          "Describe if governance rule should be override",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["execute"], "execute", args, true),
    },
  },
};
