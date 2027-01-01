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

// Auto-generated extension model for @swamp/azure/customerinsights/hub-kpi
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CustomerInsights/hubs/kpi.
 *
 * Gets a KPI in the hub.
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
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/kpi/{kpiName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/kpi/{kpiName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/kpi/{kpiName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "list:listByHub": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/kpi",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
  "reprocess": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/kpi/{kpiName}/reprocess",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-04-26",
      "2017-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CustomerInsights",
    "resourceType": "hubs/kpi",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CustomerInsights/hubs/{hubName}/kpi/{kpiName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hubName": "hubName",
      "kpiName": "name",
    },
    "knownApiVersions": [
      "2017-04-26",
      "2017-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const KpiThresholdsInput = z.object({
  "lowerLimit": z.number().describe("The lower threshold limit."),
  "upperLimit": z.number().describe("The upper threshold limit."),
  "increasingKpi": z.boolean().describe(
    "Whether or not the KPI is an increasing KPI.",
  ),
});

const KpiAliasInput = z.object({
  "aliasName": z.string().describe("KPI alias name."),
  "expression": z.string().describe("The expression."),
});

const KpiExtractInput = z.object({
  "extractName": z.string().describe("KPI extract name."),
  "expression": z.string().describe("The expression."),
});

const KpiDefinitionInput = z.object({
  "entityType": z.enum(["None", "Profile", "Interaction", "Relationship"])
    .describe("The mapping entity type."),
  "entityTypeName": z.string().describe("The mapping entity name."),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display name for the KPI.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized description for the KPI.",
  ).nullish(),
  "calculationWindow": z.enum(["Lifetime", "Hour", "Day", "Week", "Month"])
    .describe("The calculation window."),
  "calculationWindowFieldName": z.string().describe(
    "Name of calculation window field.",
  ).nullish(),
  "function": z.enum([
    "Sum",
    "Avg",
    "Min",
    "Max",
    "Last",
    "Count",
    "None",
    "CountDistinct",
  ]).describe("The computation function for the KPI."),
  "expression": z.string().describe("The computation expression for the KPI."),
  "unit": z.string().describe("The unit of measurement for the KPI.").nullish(),
  "filter": z.string().describe("The filter expression for the KPI.").nullish(),
  "groupBy": z.array(z.string()).describe(
    "the group by properties for the KPI.",
  ).nullish(),
  "thresHolds": KpiThresholdsInput.describe("The KPI thresholds.").nullish(),
  "aliases": z.array(KpiAliasInput).describe("The aliases.").nullish(),
  "extracts": z.array(KpiExtractInput).describe("The KPI extracts.").nullish(),
});

const KpiThresholdsCreate: z.ZodType = z.object({
  "lowerLimit": z.number().nullish(),
  "upperLimit": z.number().nullish(),
  "increasingKpi": z.boolean().nullish(),
});

const KpiAliasCreate: z.ZodType = z.object({
  "aliasName": z.string().nullish(),
  "expression": z.string().nullish(),
});

const KpiExtractCreate: z.ZodType = z.object({
  "extractName": z.string().nullish(),
  "expression": z.string().nullish(),
});

const KpiDefinitionCreate: z.ZodType = z.object({
  "entityType": z.string().nullish(),
  "entityTypeName": z.string().nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).nullish(),
  "description": z.record(z.string(), z.string().nullable()).nullish(),
  "calculationWindow": z.string().nullish(),
  "calculationWindowFieldName": z.string().nullish(),
  "function": z.string().nullish(),
  "expression": z.string().nullish(),
  "unit": z.string().nullish(),
  "filter": z.string().nullish(),
  "groupBy": z.array(z.string()).nullish(),
  "thresHolds": KpiThresholdsCreate.nullish(),
  "aliases": z.array(KpiAliasCreate).nullish(),
  "extracts": z.array(KpiExtractCreate).nullish(),
});

const KpiGroupByMetadata = z.looseObject({
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "The display name.",
  ).nullish(),
  "fieldName": z.string().describe("The name of the field.").nullish(),
  "fieldType": z.string().describe("The type of the field.").nullish(),
});

const KpiParticipantProfilesMetadata = z.looseObject({
  "typeName": z.string().describe("Name of the type.").nullish(),
});

const KpiThresholds = z.looseObject({
  "lowerLimit": z.number().describe("The lower threshold limit.").nullish(),
  "upperLimit": z.number().describe("The upper threshold limit.").nullish(),
  "increasingKpi": z.boolean().describe(
    "Whether or not the KPI is an increasing KPI.",
  ).nullish(),
});

const KpiAlias = z.looseObject({
  "aliasName": z.string().describe("KPI alias name.").nullish(),
  "expression": z.string().describe("The expression.").nullish(),
});

const KpiExtract = z.looseObject({
  "extractName": z.string().describe("KPI extract name.").nullish(),
  "expression": z.string().describe("The expression.").nullish(),
});

const KpiDefinition = z.looseObject({
  "entityType": z.string().describe("The mapping entity type.").nullish(),
  "entityTypeName": z.string().describe("The mapping entity name.").nullish(),
  "tenantId": z.string().describe("The hub name.").nullish(),
  "kpiName": z.string().describe("The KPI name.").nullish(),
  "displayName": z.record(z.string(), z.string().nullable()).describe(
    "Localized display name for the KPI.",
  ).nullish(),
  "description": z.record(z.string(), z.string().nullable()).describe(
    "Localized description for the KPI.",
  ).nullish(),
  "calculationWindow": z.string().describe("The calculation window.").nullish(),
  "calculationWindowFieldName": z.string().describe(
    "Name of calculation window field.",
  ).nullish(),
  "function": z.string().describe("The computation function for the KPI.")
    .nullish(),
  "expression": z.string().describe("The computation expression for the KPI.")
    .nullish(),
  "unit": z.string().describe("The unit of measurement for the KPI.").nullish(),
  "filter": z.string().describe("The filter expression for the KPI.").nullish(),
  "groupBy": z.array(z.string()).describe(
    "the group by properties for the KPI.",
  ).nullish(),
  "groupByMetadata": z.array(KpiGroupByMetadata).describe(
    "The KPI GroupByMetadata.",
  ).nullish(),
  "participantProfilesMetadata": z.array(KpiParticipantProfilesMetadata)
    .describe("The participant profiles.").nullish(),
  "provisioningState": z.string().describe("Provisioning state.").nullish(),
  "thresHolds": KpiThresholds.describe("The KPI thresholds.").nullish(),
  "aliases": z.array(KpiAlias).describe("The aliases.").nullish(),
  "extracts": z.array(KpiExtract).describe("The KPI extracts.").nullish(),
});

const KpiResourceFormat = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": KpiDefinition.describe("Defines the KPI Threshold limits.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": KpiDefinitionCreate.nullish(),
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
  "hubName": z.string().describe("Path parameter hubName.").optional(),
  "name": z.string().describe("Name of the hub-kpi (path parameter kpiName).")
    .optional(),
  "properties": KpiDefinitionInput.describe("Defines the KPI Threshold limits.")
    .nullish(),
});

/** Swamp extension model for Microsoft.CustomerInsights/hubs/kpi. Registered at `@swamp/azure/customerinsights/hub-kpi`. */
export const model = {
  type: "@swamp/azure/customerinsights/hub-kpi",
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
        "Microsoft.CustomerInsights/hubs/kpi as last read from Azure",
      schema: KpiResourceFormat,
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
      description: "A hub-kpi found by list, named from its ARM ID",
      schema: KpiResourceFormat,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hub-kpi, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a KPI in the hub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hub-kpi is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a KPI in the hub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hub-kpi resources; each is stored as an item named from its ARM ID. Operations: listByHub.",
      arguments: z.object({
        listOperation: z.enum(["listByHub"]).default("listByHub")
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
    "reprocess": {
      description: "Reprocesses the Kpi values of the specified KPI.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reprocess"], "reprocess", args, true),
    },
  },
};
