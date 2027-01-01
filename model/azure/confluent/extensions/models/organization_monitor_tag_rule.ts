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

// Auto-generated extension model for @swamp/azure/confluent/organization-monitor-tag-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Confluent/organizations/monitors/tagRules.
 *
 * A rule set that specifies which Azure logs are sent to a monitor's configured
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/monitors/{monitorName}/tagRules/{ruleSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/monitors/{monitorName}/tagRules/{ruleSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/monitors/{monitorName}/tagRules/{ruleSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
    ],
  },
  "list:listByMonitor": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/monitors/{monitorName}/tagRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Confluent",
    "resourceType": "organizations/monitors/tagRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/monitors/{monitorName}/tagRules/{ruleSetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationName": "organizationName",
      "monitorName": "monitorName",
      "ruleSetName": "name",
    },
    "knownApiVersions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const FilteringTagInput = z.object({
  "name": z.string().describe("The Azure resource tag name to match."),
  "value": z.string().describe(
    "The Azure resource tag value to match. When omitted, the filter matches any\nvalue for the specified tag name.",
  ).nullish(),
  "action": z.string().describe(
    "Specifies whether logs from resources matching the tag filter are included\nor excluded. Known values: Include, Exclude.",
  ),
});

const LogRulesInput = z.object({
  "sendAadLogs": z.boolean().describe(
    "Specifies whether Microsoft Entra ID logs are sent to Confluent.",
  ).nullish(),
  "sendSubscriptionLogs": z.boolean().describe(
    "Specifies whether Azure subscription logs are sent to Confluent.",
  ).nullish(),
  "sendActivityLogs": z.boolean().describe(
    "Specifies whether activity logs from Azure resources are sent to Confluent.",
  ).nullish(),
  "filteringTags": z.array(FilteringTagInput).describe(
    "Azure resource-tag filters applied when activity logs are enabled. If only\nexclusion filters are present, logs from all resources except matching\nresources are sent. If any inclusion filter is present, logs are sent only\nfrom matching resources. Exclusion filters take precedence over inclusion\nfilters.",
  ).nullish(),
});

const MonitorTagRulePropertiesInput = z.object({
  "logRules": LogRulesInput.describe(
    "Rules that specify which Azure logs are sent to the monitor's configured\nConfluent topic.",
  ).nullish(),
});

const FilteringTagCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "action": z.string().nullish(),
});

const LogRulesCreate: z.ZodType = z.object({
  "sendAadLogs": z.boolean().nullish(),
  "sendSubscriptionLogs": z.boolean().nullish(),
  "sendActivityLogs": z.boolean().nullish(),
  "filteringTags": z.array(FilteringTagCreate).nullish(),
});

const MonitorTagRulePropertiesCreate: z.ZodType = z.object({
  "logRules": LogRulesCreate.nullish(),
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

const FilteringTag = z.looseObject({
  "name": z.string().describe("The Azure resource tag name to match.")
    .nullish(),
  "value": z.string().describe(
    "The Azure resource tag value to match. When omitted, the filter matches any\nvalue for the specified tag name.",
  ).nullish(),
  "action": z.string().describe(
    "Specifies whether logs from resources matching the tag filter are included\nor excluded.",
  ).nullish(),
});

const LogRules = z.looseObject({
  "sendAadLogs": z.boolean().describe(
    "Specifies whether Microsoft Entra ID logs are sent to Confluent.",
  ).nullish(),
  "sendSubscriptionLogs": z.boolean().describe(
    "Specifies whether Azure subscription logs are sent to Confluent.",
  ).nullish(),
  "sendActivityLogs": z.boolean().describe(
    "Specifies whether activity logs from Azure resources are sent to Confluent.",
  ).nullish(),
  "filteringTags": z.array(FilteringTag).describe(
    "Azure resource-tag filters applied when activity logs are enabled. If only\nexclusion filters are present, logs from all resources except matching\nresources are sent. If any inclusion filter is present, logs are sent only\nfrom matching resources. Exclusion filters take precedence over inclusion\nfilters.",
  ).nullish(),
});

const MonitorTagRuleProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The status of the most recent operation performed on the rule set.",
  ).nullish(),
  "logRules": LogRules.describe(
    "Rules that specify which Azure logs are sent to the monitor's configured\nConfluent topic.",
  ).nullish(),
});

const MonitorTagRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the rule set.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MonitorTagRuleProperties.describe(
    "The rules that select Azure logs and the current status of the rule set.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MonitorTagRulePropertiesCreate.nullish(),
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
  "organizationName": z.string().describe("Path parameter organizationName.")
    .optional(),
  "monitorName": z.string().describe("Path parameter monitorName.").optional(),
  "name": z.string().describe(
    "Name of the organization-monitor-tag-rule (path parameter ruleSetName).",
  ).optional(),
  "properties": MonitorTagRulePropertiesInput.describe(
    "The rules that select Azure logs and the current status of the rule set.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Confluent/organizations/monitors/tagRules. Registered at `@swamp/azure/confluent/organization-monitor-tag-rule`. */
export const model = {
  type: "@swamp/azure/confluent/organization-monitor-tag-rule",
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
        "Microsoft.Confluent/organizations/monitors/tagRules as last read from Azure",
      schema: MonitorTagRule,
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
        "A organization-monitor-tag-rule found by list, named from its ARM ID",
      schema: MonitorTagRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the organization-monitor-tag-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a named rule set for a Confluent monitor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the organization-monitor-tag-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a named rule set from a Confluent monitor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List organization-monitor-tag-rule resources; each is stored as an item named from its ARM ID. Operations: listByMonitor.",
      arguments: z.object({
        listOperation: z.enum(["listByMonitor"]).default("listByMonitor")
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
