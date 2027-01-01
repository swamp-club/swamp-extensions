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

// Auto-generated extension model for @swamp/azure/maintenance/configuration-assignment-at-resource-by-resource-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Maintenance/configurationAssignments.
 *
 * Configuration Assignment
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/configurationAssignments/{configurationAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-04-01",
      "2018-06-01-preview",
    ],
    "spanArgs": [
      "resourceType",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/configurationAssignments/{configurationAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-04-01-preview",
    ],
    "spanArgs": [
      "resourceType",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/configurationAssignments/{configurationAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-04-01",
      "2018-06-01-preview",
    ],
    "spanArgs": [
      "resourceType",
    ],
  },
  "list:listParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/configurationAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
      "2020-07-01-preview",
      "2020-04-01",
      "2018-06-01-preview",
    ],
    "spanArgs": [
      "resourceType",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Maintenance",
    "resourceType": "configurationAssignments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/configurationAssignments/{configurationAssignmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "providerName": "providerName",
      "resourceParentType": "resourceParentType",
      "resourceParentName": "resourceParentName",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
      "configurationAssignmentName": "name",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-01-preview",
        null,
      ],
      [
        "properties",
        "2023-04-01",
        null,
      ],
      [
        "properties.maintenanceConfigurationId",
        "2023-04-01",
        null,
      ],
      [
        "properties.resourceId",
        "2023-04-01",
        null,
      ],
      [
        "properties.filter",
        "2023-04-01",
        null,
      ],
      [
        "properties.filter.resourceTypes",
        "2023-04-01",
        null,
      ],
      [
        "properties.filter.resourceGroups",
        "2023-04-01",
        null,
      ],
      [
        "properties.filter.osTypes",
        "2023-04-01",
        null,
      ],
      [
        "properties.filter.locations",
        "2023-04-01",
        null,
      ],
      [
        "properties.filter.tagSettings",
        "2023-04-01",
        null,
      ],
      [
        "properties.filter.tagSettings.tags",
        "2023-04-01",
        null,
      ],
      [
        "properties.filter.tagSettings.filterOperator",
        "2023-04-01",
        null,
      ],
      [
        "location",
        "2023-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TagSettingsPropertiesInput = z.object({
  "tags": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "Dictionary of tags with its list of values.",
  ).nullish(),
  "filterOperator": z.enum(["All", "Any"]).describe(
    "Filter VMs by Any or All specified tags.",
  ).nullish(),
});

const ConfigurationAssignmentFilterPropertiesInput = z.object({
  "resourceTypes": z.array(z.string()).describe("List of allowed resources.")
    .nullish(),
  "resourceGroups": z.array(z.string()).describe(
    "List of allowed resource groups.",
  ).nullish(),
  "osTypes": z.array(z.string()).describe("List of allowed operating systems.")
    .nullish(),
  "locations": z.array(z.string()).describe(
    "List of locations to scope the query to.",
  ).nullish(),
  "tagSettings": TagSettingsPropertiesInput.describe("Tag settings for the VM.")
    .nullish(),
});

const ConfigurationAssignmentPropertiesInput = z.object({
  "maintenanceConfigurationId": z.string().describe(
    "The maintenance configuration Id",
  ).nullish(),
  "resourceId": z.string().describe("The unique resourceId").nullish(),
  "filter": ConfigurationAssignmentFilterPropertiesInput.describe(
    "Properties of the configuration assignment",
  ).nullish(),
});

const TagSettingsPropertiesCreate: z.ZodType = z.object({
  "tags": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
  "filterOperator": z.string().nullish(),
});

const ConfigurationAssignmentFilterPropertiesCreate: z.ZodType = z.object({
  "resourceTypes": z.array(z.string()).nullish(),
  "resourceGroups": z.array(z.string()).nullish(),
  "osTypes": z.array(z.string()).nullish(),
  "locations": z.array(z.string()).nullish(),
  "tagSettings": TagSettingsPropertiesCreate.nullish(),
});

const ConfigurationAssignmentPropertiesCreate: z.ZodType = z.object({
  "maintenanceConfigurationId": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "filter": ConfigurationAssignmentFilterPropertiesCreate.nullish(),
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

const TagSettingsProperties = z.looseObject({
  "tags": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "Dictionary of tags with its list of values.",
  ).nullish(),
  "filterOperator": z.string().describe(
    "Filter VMs by Any or All specified tags.",
  ).nullish(),
});

const ConfigurationAssignmentFilterProperties = z.looseObject({
  "resourceTypes": z.array(z.string()).describe("List of allowed resources.")
    .nullish(),
  "resourceGroups": z.array(z.string()).describe(
    "List of allowed resource groups.",
  ).nullish(),
  "osTypes": z.array(z.string()).describe("List of allowed operating systems.")
    .nullish(),
  "locations": z.array(z.string()).describe(
    "List of locations to scope the query to.",
  ).nullish(),
  "tagSettings": TagSettingsProperties.describe("Tag settings for the VM.")
    .nullish(),
});

const ConfigurationAssignmentProperties = z.looseObject({
  "maintenanceConfigurationId": z.string().describe(
    "The maintenance configuration Id",
  ).nullish(),
  "resourceId": z.string().describe("The unique resourceId").nullish(),
  "filter": ConfigurationAssignmentFilterProperties.describe(
    "Properties of the configuration assignment",
  ).nullish(),
});

const ConfigurationAssignment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Configuration assignment name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ConfigurationAssignmentProperties.describe(
    "Properties of the configuration assignment",
  ).nullish(),
  "location": z.string().describe("Location of the resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConfigurationAssignmentPropertiesCreate.nullish(),
  "location": z.string().nullish(),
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
  "providerName": z.string().describe("Path parameter providerName.")
    .optional(),
  "resourceParentType": z.string().describe(
    "Path parameter resourceParentType.",
  ).optional(),
  "resourceParentName": z.string().describe(
    "Path parameter resourceParentName.",
  ).optional(),
  "resourceType": z.string().describe("Path parameter resourceType.")
    .optional(),
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the configuration-assignment-at-resource-by-resource-group (path parameter configurationAssignmentName).",
  ).optional(),
  "properties": ConfigurationAssignmentPropertiesInput.describe(
    "Properties of the configuration assignment",
  ).nullish(),
  "location": z.string().describe("Location of the resource").nullish(),
});

/** Swamp extension model for Microsoft.Maintenance/configurationAssignments. Registered at `@swamp/azure/maintenance/configuration-assignment-at-resource-by-resource-group`. */
export const model = {
  type:
    "@swamp/azure/maintenance/configuration-assignment-at-resource-by-resource-group",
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
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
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
        "Microsoft.Maintenance/configurationAssignments as last read from Azure",
      schema: ConfigurationAssignment,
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
        "A configuration-assignment-at-resource-by-resource-group found by list, named from its ARM ID",
      schema: ConfigurationAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the configuration-assignment-at-resource-by-resource-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Get configuration assignment for resource..",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the configuration-assignment-at-resource-by-resource-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Unregister configuration for resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List configuration-assignment-at-resource-by-resource-group resources; each is stored as an item named from its ARM ID. Operations: listParent.",
      arguments: z.object({
        listOperation: z.enum(["listParent"]).default("listParent")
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
