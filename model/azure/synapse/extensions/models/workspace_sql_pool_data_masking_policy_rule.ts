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

// Auto-generated extension model for @swamp/azure/synapse/workspace-sql-pool-data-masking-policy-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Synapse/workspaces/sqlPools/dataMaskingPolicies/rules.
 *
 * Gets the specific Sql pool data masking rule.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/dataMaskingPolicies/{dataMaskingPolicyName}/rules/{dataMaskingRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/dataMaskingPolicies/{dataMaskingPolicyName}/rules/{dataMaskingRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "list:listBySqlPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/dataMaskingPolicies/{dataMaskingPolicyName}/rules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Synapse",
    "resourceType": "workspaces/sqlPools/dataMaskingPolicies/rules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/dataMaskingPolicies/{dataMaskingPolicyName}/rules/{dataMaskingRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "sqlPoolName": "sqlPoolName",
      "dataMaskingPolicyName": "dataMaskingPolicyName",
      "dataMaskingRuleName": "name",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2020-12-01",
        null,
      ],
      [
        "properties.aliasName",
        "2020-12-01",
        null,
      ],
      [
        "properties.ruleState",
        "2020-12-01",
        null,
      ],
      [
        "properties.schemaName",
        "2020-12-01",
        null,
      ],
      [
        "properties.tableName",
        "2020-12-01",
        null,
      ],
      [
        "properties.columnName",
        "2020-12-01",
        null,
      ],
      [
        "properties.maskingFunction",
        "2020-12-01",
        null,
      ],
      [
        "properties.numberFrom",
        "2020-12-01",
        null,
      ],
      [
        "properties.numberTo",
        "2020-12-01",
        null,
      ],
      [
        "properties.prefixSize",
        "2020-12-01",
        null,
      ],
      [
        "properties.suffixSize",
        "2020-12-01",
        null,
      ],
      [
        "properties.replacementString",
        "2020-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DataMaskingRulePropertiesInput = z.object({
  "aliasName": z.string().describe(
    "The alias name. This is a legacy parameter and is no longer used.",
  ).nullish(),
  "ruleState": z.enum(["Disabled", "Enabled"]).describe(
    "The rule state. Used to delete a rule. To delete an existing rule, specify the schemaName, tableName, columnName, maskingFunction, and specify ruleState as disabled. However, if the rule doesn't already exist, the rule will be created with ruleState set to enabled, regardless of the provided value of ruleState.",
  ).nullish(),
  "schemaName": z.string().describe(
    "The schema name on which the data masking rule is applied.",
  ),
  "tableName": z.string().describe(
    "The table name on which the data masking rule is applied.",
  ),
  "columnName": z.string().describe(
    "The column name on which the data masking rule is applied.",
  ),
  "maskingFunction": z.enum([
    "Default",
    "CCN",
    "Email",
    "Number",
    "SSN",
    "Text",
  ]).describe("The masking function that is used for the data masking rule."),
  "numberFrom": z.string().describe(
    "The numberFrom property of the masking rule. Required if maskingFunction is set to Number, otherwise this parameter will be ignored.",
  ).nullish(),
  "numberTo": z.string().describe(
    "The numberTo property of the data masking rule. Required if maskingFunction is set to Number, otherwise this parameter will be ignored.",
  ).nullish(),
  "prefixSize": z.string().describe(
    "If maskingFunction is set to Text, the number of characters to show unmasked in the beginning of the string. Otherwise, this parameter will be ignored.",
  ).nullish(),
  "suffixSize": z.string().describe(
    "If maskingFunction is set to Text, the number of characters to show unmasked at the end of the string. Otherwise, this parameter will be ignored.",
  ).nullish(),
  "replacementString": z.string().describe(
    "If maskingFunction is set to Text, the character to use for masking the unexposed part of the string. Otherwise, this parameter will be ignored.",
  ).nullish(),
});

const DataMaskingRulePropertiesCreate: z.ZodType = z.object({
  "aliasName": z.string().nullish(),
  "ruleState": z.string().nullish(),
  "schemaName": z.string().nullish(),
  "tableName": z.string().nullish(),
  "columnName": z.string().nullish(),
  "maskingFunction": z.string().nullish(),
  "numberFrom": z.string().nullish(),
  "numberTo": z.string().nullish(),
  "prefixSize": z.string().nullish(),
  "suffixSize": z.string().nullish(),
  "replacementString": z.string().nullish(),
});

const DataMaskingRuleProperties = z.looseObject({
  "id": z.string().describe("The rule Id.").nullish(),
  "aliasName": z.string().describe(
    "The alias name. This is a legacy parameter and is no longer used.",
  ).nullish(),
  "ruleState": z.string().describe(
    "The rule state. Used to delete a rule. To delete an existing rule, specify the schemaName, tableName, columnName, maskingFunction, and specify ruleState as disabled. However, if the rule doesn't already exist, the rule will be created with ruleState set to enabled, regardless of the provided value of ruleState.",
  ).nullish(),
  "schemaName": z.string().describe(
    "The schema name on which the data masking rule is applied.",
  ).nullish(),
  "tableName": z.string().describe(
    "The table name on which the data masking rule is applied.",
  ).nullish(),
  "columnName": z.string().describe(
    "The column name on which the data masking rule is applied.",
  ).nullish(),
  "maskingFunction": z.string().describe(
    "The masking function that is used for the data masking rule.",
  ).nullish(),
  "numberFrom": z.string().describe(
    "The numberFrom property of the masking rule. Required if maskingFunction is set to Number, otherwise this parameter will be ignored.",
  ).nullish(),
  "numberTo": z.string().describe(
    "The numberTo property of the data masking rule. Required if maskingFunction is set to Number, otherwise this parameter will be ignored.",
  ).nullish(),
  "prefixSize": z.string().describe(
    "If maskingFunction is set to Text, the number of characters to show unmasked in the beginning of the string. Otherwise, this parameter will be ignored.",
  ).nullish(),
  "suffixSize": z.string().describe(
    "If maskingFunction is set to Text, the number of characters to show unmasked at the end of the string. Otherwise, this parameter will be ignored.",
  ).nullish(),
  "replacementString": z.string().describe(
    "If maskingFunction is set to Text, the character to use for masking the unexposed part of the string. Otherwise, this parameter will be ignored.",
  ).nullish(),
});

const DataMaskingRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "properties": DataMaskingRuleProperties.describe(
    "The properties of the resource.",
  ).nullish(),
  "location": z.string().describe("The location of the data masking rule.")
    .nullish(),
  "kind": z.string().describe(
    "The kind of Data Masking Rule. Metadata, used for Azure portal.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DataMaskingRulePropertiesCreate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "sqlPoolName": z.string().describe("Path parameter sqlPoolName.").optional(),
  "dataMaskingPolicyName": z.string().describe(
    "Path parameter dataMaskingPolicyName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the workspace-sql-pool-data-masking-policy-rule (path parameter dataMaskingRuleName).",
  ).optional(),
  "properties": DataMaskingRulePropertiesInput.describe(
    "The properties of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Synapse/workspaces/sqlPools/dataMaskingPolicies/rules. Registered at `@swamp/azure/synapse/workspace-sql-pool-data-masking-policy-rule`. */
export const model = {
  type: "@swamp/azure/synapse/workspace-sql-pool-data-masking-policy-rule",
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
        "Microsoft.Synapse/workspaces/sqlPools/dataMaskingPolicies/rules as last read from Azure",
      schema: DataMaskingRule,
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
        "A workspace-sql-pool-data-masking-policy-rule found by list, named from its ARM ID",
      schema: DataMaskingRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-sql-pool-data-masking-policy-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specific Sql pool data masking rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-sql-pool-data-masking-policy-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List workspace-sql-pool-data-masking-policy-rule resources; each is stored as an item named from its ARM ID. Operations: listBySqlPool.",
      arguments: z.object({
        listOperation: z.enum(["listBySqlPool"]).default("listBySqlPool")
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
