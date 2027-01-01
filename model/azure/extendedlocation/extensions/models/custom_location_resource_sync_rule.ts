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

// Auto-generated extension model for @swamp/azure/extendedlocation/custom-location-resource-sync-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ExtendedLocation/customLocations/resourceSyncRules.
 *
 * Resource Sync Rules definition.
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}/resourceSyncRules/{childResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}/resourceSyncRules/{childResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}/resourceSyncRules/{childResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}/resourceSyncRules/{childResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
    ],
  },
  "list:listByCustomLocationID": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}/resourceSyncRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ExtendedLocation",
    "resourceType": "customLocations/resourceSyncRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ExtendedLocation/customLocations/{resourceName}/resourceSyncRules/{childResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "childResourceName": "name",
    },
    "knownApiVersions": [
      "2024-09-15-preview",
      "2021-08-31-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2024-09-15-preview",
        null,
      ],
      [
        "location",
        "2024-09-15-preview",
        null,
      ],
      [
        "properties",
        "2024-09-15-preview",
        null,
      ],
      [
        "properties.priority",
        "2024-09-15-preview",
        null,
      ],
      [
        "properties.selector",
        "2024-09-15-preview",
        null,
      ],
      [
        "properties.selector.matchExpressions",
        "2024-09-15-preview",
        null,
      ],
      [
        "properties.selector.matchExpressions[].key",
        "2024-09-15-preview",
        null,
      ],
      [
        "properties.selector.matchExpressions[].operator",
        "2024-09-15-preview",
        null,
      ],
      [
        "properties.selector.matchExpressions[].values",
        "2024-09-15-preview",
        null,
      ],
      [
        "properties.selector.matchLabels",
        "2024-09-15-preview",
        null,
      ],
      [
        "properties.targetResourceGroup",
        "2024-09-15-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MatchExpressionsPropertiesInput = z.object({
  "key": z.string().describe(
    "Key is the label key that the selector applies to.",
  ).nullish(),
  "operator": z.string().describe(
    "The Operator field represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
  ).nullish(),
  "values": z.array(z.string()).describe("The label value").nullish(),
});

const ResourceSyncRulePropertiesSelectorInput = z.object({
  "matchExpressions": z.array(MatchExpressionsPropertiesInput).describe(
    "MatchExpressions is a list of resource selector requirements. Valid operators include In, NotIn, Exists, and DoesNotExist. The values set must be non-empty in the case of In and NotIn. The values set must be empty in the case of Exists and DoesNotExist.",
  ).nullish(),
  "matchLabels": z.record(z.string(), z.string().nullable()).describe(
    "MatchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is 'key', the operator is 'In', and the values array contains only 'value'.",
  ).nullish(),
});

const ResourceSyncRulePropertiesInput = z.object({
  "priority": z.number().int().describe(
    "Priority represents a priority of the Resource Sync Rule",
  ).nullish(),
  "selector": ResourceSyncRulePropertiesSelectorInput.describe(
    "A label selector is composed of two parts, matchLabels and matchExpressions. The first part, matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is 'key', the operator is 'In', and the values array contains only 'value'. The second part, matchExpressions is a list of resource selector requirements. Valid operators include In, NotIn, Exists, and DoesNotExist. The values set must be non-empty in the case of In and NotIn. The values set must be empty in the case of Exists and DoesNotExist. All of the requirements, from both matchLabels and matchExpressions must all be satisfied in order to match.",
  ).nullish(),
  "targetResourceGroup": z.string().describe(
    "For an unmapped custom resource, its labels will be used to find matching resource sync rules. If this resource sync rule is one of the matching rules with highest priority, then the unmapped custom resource will be projected to the target resource group associated with this resource sync rule. The user creating this resource sync rule should have write permissions on the target resource group and this write permission will be validated when creating the resource sync rule.",
  ).nullish(),
});

const MatchExpressionsPropertiesCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const ResourceSyncRulePropertiesSelectorCreate: z.ZodType = z.object({
  "matchExpressions": z.array(MatchExpressionsPropertiesCreate).nullish(),
  "matchLabels": z.record(z.string(), z.string().nullable()).nullish(),
});

const ResourceSyncRulePropertiesCreate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "selector": ResourceSyncRulePropertiesSelectorCreate.nullish(),
  "targetResourceGroup": z.string().nullish(),
});

const MatchExpressionsPropertiesUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const ResourceSyncRulePropertiesSelectorUpdate: z.ZodType = z.object({
  "matchExpressions": z.array(MatchExpressionsPropertiesUpdate).nullish(),
  "matchLabels": z.record(z.string(), z.string().nullable()).nullish(),
});

const ResourceSyncRulePropertiesUpdate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "selector": ResourceSyncRulePropertiesSelectorUpdate.nullish(),
  "targetResourceGroup": z.string().nullish(),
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

const MatchExpressionsProperties = z.looseObject({
  "key": z.string().describe(
    "Key is the label key that the selector applies to.",
  ).nullish(),
  "operator": z.string().describe(
    "The Operator field represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
  ).nullish(),
  "values": z.array(z.string()).describe("The label value").nullish(),
});

const ResourceSyncRulePropertiesSelector = z.looseObject({
  "matchExpressions": z.array(MatchExpressionsProperties).describe(
    "MatchExpressions is a list of resource selector requirements. Valid operators include In, NotIn, Exists, and DoesNotExist. The values set must be non-empty in the case of In and NotIn. The values set must be empty in the case of Exists and DoesNotExist.",
  ).nullish(),
  "matchLabels": z.record(z.string(), z.string().nullable()).describe(
    "MatchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is 'key', the operator is 'In', and the values array contains only 'value'.",
  ).nullish(),
});

const ResourceSyncRuleProperties = z.looseObject({
  "priority": z.number().int().describe(
    "Priority represents a priority of the Resource Sync Rule",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning State for the Resource Sync Rule.",
  ).nullish(),
  "selector": ResourceSyncRulePropertiesSelector.describe(
    "A label selector is composed of two parts, matchLabels and matchExpressions. The first part, matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is 'key', the operator is 'In', and the values array contains only 'value'. The second part, matchExpressions is a list of resource selector requirements. Valid operators include In, NotIn, Exists, and DoesNotExist. The values set must be non-empty in the case of In and NotIn. The values set must be empty in the case of Exists and DoesNotExist. All of the requirements, from both matchLabels and matchExpressions must all be satisfied in order to match.",
  ).nullish(),
  "targetResourceGroup": z.string().describe(
    "For an unmapped custom resource, its labels will be used to find matching resource sync rules. If this resource sync rule is one of the matching rules with highest priority, then the unmapped custom resource will be projected to the target resource group associated with this resource sync rule. The user creating this resource sync rule should have write permissions on the target resource group and this write permission will be validated when creating the resource sync rule.",
  ).nullish(),
});

const ResourceSyncRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Resource Sync Rule name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ResourceSyncRuleProperties.describe(
    "The set of properties specific to a Resource Sync Rule",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ResourceSyncRulePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ResourceSyncRulePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the custom-location-resource-sync-rule (path parameter childResourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ResourceSyncRulePropertiesInput.describe(
    "The set of properties specific to a Resource Sync Rule",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ExtendedLocation/customLocations/resourceSyncRules. Registered at `@swamp/azure/extendedlocation/custom-location-resource-sync-rule`. */
export const model = {
  type: "@swamp/azure/extendedlocation/custom-location-resource-sync-rule",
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
        "Microsoft.ExtendedLocation/customLocations/resourceSyncRules as last read from Azure",
      schema: ResourceSyncRule,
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
        "A custom-location-resource-sync-rule found by list, named from its ARM ID",
      schema: ResourceSyncRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the custom-location-resource-sync-rule, or converge it to the definition (PUT is idempotent).",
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
        "Gets the details of the resourceSyncRule with a specified resource group, subscription id Custom Location resource name and Resource Sync Rule name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the custom-location-resource-sync-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a Resource Sync Rule with the specified Resource Sync Rule name in the specified Resource Group, Subscription and Custom Location name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the Resource Sync Rule with the specified Resource Sync Rule Name, Custom Location Resource Name, Resource Group, and Subscription Id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List custom-location-resource-sync-rule resources; each is stored as an item named from its ARM ID. Operations: listByCustomLocationID.",
      arguments: z.object({
        listOperation: z.enum(["listByCustomLocationID"]).default(
          "listByCustomLocationID",
        )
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
