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

// Auto-generated extension model for @swamp/azure/security/alerts-suppression-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/alertsSuppressionRules.
 *
 * Describes the suppression rule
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/alertsSuppressionRules/{alertsSuppressionRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/alertsSuppressionRules/{alertsSuppressionRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/alertsSuppressionRules/{alertsSuppressionRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/alertsSuppressionRules",
    "lro": false,
    "query": [
      {
        "arg": "AlertType",
        "wire": "AlertType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "alertsSuppressionRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/alertsSuppressionRules/{alertsSuppressionRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "alertsSuppressionRuleName": "name",
    },
    "knownApiVersions": [
      "2019-01-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ScopeElementInput = z.looseObject({
  "field": z.string().describe("The alert entity type to suppress by.")
    .nullish(),
});

const SuppressionAlertsScopeInput = z.object({
  "allOf": z.array(ScopeElementInput).describe(
    "All the conditions inside need to be true in order to suppress the alert",
  ),
});

const AlertsSuppressionRulePropertiesInput = z.object({
  "alertType": z.string().describe(
    "Type of the alert to automatically suppress. For all alert types, use '*'",
  ),
  "expirationDateUtc": z.string().describe(
    "Expiration date of the rule, if value is not provided or provided as null there will no expiration at all",
  ).nullish(),
  "reason": z.string().describe("The reason for dismissing the alert"),
  "state": z.enum(["Enabled", "Disabled", "Expired"]).describe(
    "Possible states of the rule",
  ),
  "comment": z.string().describe("Any comment regarding the rule").nullish(),
  "suppressionAlertsScope": SuppressionAlertsScopeInput.describe(
    "The suppression conditions",
  ).nullish(),
});

const ScopeElementCreate: z.ZodType = z.looseObject({
  "field": z.string().nullish(),
});

const SuppressionAlertsScopeCreate: z.ZodType = z.object({
  "allOf": z.array(ScopeElementCreate).nullish(),
});

const AlertsSuppressionRulePropertiesCreate: z.ZodType = z.object({
  "alertType": z.string().nullish(),
  "expirationDateUtc": z.string().nullish(),
  "reason": z.string().nullish(),
  "state": z.string().nullish(),
  "comment": z.string().nullish(),
  "suppressionAlertsScope": SuppressionAlertsScopeCreate.nullish(),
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

const ScopeElement = z.looseObject({
  "field": z.string().describe("The alert entity type to suppress by.")
    .nullish(),
});

const SuppressionAlertsScope = z.looseObject({
  "allOf": z.array(ScopeElement).describe(
    "All the conditions inside need to be true in order to suppress the alert",
  ).nullish(),
});

const AlertsSuppressionRuleProperties = z.looseObject({
  "alertType": z.string().describe(
    "Type of the alert to automatically suppress. For all alert types, use '*'",
  ).nullish(),
  "lastModifiedUtc": z.string().describe("The last time this rule was modified")
    .nullish(),
  "expirationDateUtc": z.string().describe(
    "Expiration date of the rule, if value is not provided or provided as null there will no expiration at all",
  ).nullish(),
  "reason": z.string().describe("The reason for dismissing the alert")
    .nullish(),
  "state": z.string().describe("Possible states of the rule").nullish(),
  "comment": z.string().describe("Any comment regarding the rule").nullish(),
  "suppressionAlertsScope": SuppressionAlertsScope.describe(
    "The suppression conditions",
  ).nullish(),
});

const AlertsSuppressionRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The unique name of the suppression alert rule")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AlertsSuppressionRuleProperties.describe(
    "describes AlertsSuppressionRule properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AlertsSuppressionRulePropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the alerts-suppression-rule (path parameter alertsSuppressionRuleName).",
  ).optional(),
  "properties": AlertsSuppressionRulePropertiesInput.describe(
    "describes AlertsSuppressionRule properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/alertsSuppressionRules. Registered at `@swamp/azure/security/alerts-suppression-rule`. */
export const model = {
  type: "@swamp/azure/security/alerts-suppression-rule",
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
        "Microsoft.Security/alertsSuppressionRules as last read from Azure",
      schema: AlertsSuppressionRule,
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
        "A alerts-suppression-rule found by list, named from its ARM ID",
      schema: AlertsSuppressionRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the alerts-suppression-rule, or converge it to the definition (PUT is idempotent).",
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
        "Get dismiss rule, with name: {alertsSuppressionRuleName}, for the given subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the alerts-suppression-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete dismiss alert rule for this subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List alerts-suppression-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "AlertType": z.string().describe("Type of the alert to get rules for")
          .optional(),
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
