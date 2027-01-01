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

// Auto-generated extension model for @swamp/azure/timeseriesinsights/environment-reference-data-set
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.TimeSeriesInsights/environments/referenceDataSets.
 *
 * Gets the reference data set with the specified name in the specified environment.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/referenceDataSets/{referenceDataSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/referenceDataSets/{referenceDataSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/referenceDataSets/{referenceDataSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/referenceDataSets/{referenceDataSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.TimeSeriesInsights",
    "resourceType": "environments/referenceDataSets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/referenceDataSets/{referenceDataSetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "environmentName",
      "referenceDataSetName": "name",
    },
    "knownApiVersions": [
      "2021-06-30-preview",
      "2021-03-31-preview",
      "2020-05-15",
      "2018-08-15-preview",
      "2017-11-15",
      "2017-02-28-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2017-11-15",
        null,
      ],
      [
        "tags",
        "2017-11-15",
        null,
      ],
      [
        "properties",
        "2017-11-15",
        null,
      ],
      [
        "properties.keyProperties",
        "2017-11-15",
        null,
      ],
      [
        "properties.keyProperties[].name",
        "2017-11-15",
        null,
      ],
      [
        "properties.keyProperties[].type",
        "2017-11-15",
        null,
      ],
      [
        "properties.dataStringComparisonBehavior",
        "2017-11-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ReferenceDataSetKeyPropertyInput = z.object({
  "name": z.string().describe("The name of the key property.").nullish(),
  "type": z.string().describe(
    "The type of the key property. Known values: String, Double, Bool, DateTime.",
  ).nullish(),
});

const ReferenceDataSetCreationPropertiesInput = z.object({
  "keyProperties": z.array(ReferenceDataSetKeyPropertyInput).describe(
    "The list of key properties for the reference data set.",
  ),
  "dataStringComparisonBehavior": z.string().describe(
    "The reference data set key comparison behavior can be set using this property. By default, the value is 'Ordinal' - which means case sensitive key comparison will be performed while joining reference data with events or while adding new reference data. When 'OrdinalIgnoreCase' is set, case insensitive comparison will be used. Known values: Ordinal, OrdinalIgnoreCase.",
  ).nullish(),
});

const ReferenceDataSetKeyPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const ReferenceDataSetCreationPropertiesCreate: z.ZodType = z.object({
  "keyProperties": z.array(ReferenceDataSetKeyPropertyCreate).nullish(),
  "dataStringComparisonBehavior": z.string().nullish(),
});

const ReferenceDataSetKeyProperty = z.looseObject({
  "name": z.string().describe("The name of the key property.").nullish(),
  "type": z.string().describe("The type of the key property.").nullish(),
});

const ReferenceDataSetResourceProperties = z.looseObject({
  "keyProperties": z.array(ReferenceDataSetKeyProperty).describe(
    "The list of key properties for the reference data set.",
  ).nullish(),
  "dataStringComparisonBehavior": z.string().describe(
    "The reference data set key comparison behavior can be set using this property. By default, the value is 'Ordinal' - which means case sensitive key comparison will be performed while joining reference data with events or while adding new reference data. When 'OrdinalIgnoreCase' is set, case insensitive comparison will be used.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "creationTime": z.string().describe("The time the resource was created.")
    .nullish(),
});

const ReferenceDataSetResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": ReferenceDataSetResourceProperties.describe(
    "Properties of the reference data set.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ReferenceDataSetCreationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "environmentName": z.string().describe("Path parameter environmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the environment-reference-data-set (path parameter referenceDataSetName).",
  ).optional(),
  "location": z.string().describe(
    "The location of the resource. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Key-value pairs of additional properties for the resource.",
  ).nullish(),
  "properties": ReferenceDataSetCreationPropertiesInput.describe(
    "Properties used to create a reference data set.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.TimeSeriesInsights/environments/referenceDataSets. Registered at `@swamp/azure/timeseriesinsights/environment-reference-data-set`. */
export const model = {
  type: "@swamp/azure/timeseriesinsights/environment-reference-data-set",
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
        "Microsoft.TimeSeriesInsights/environments/referenceDataSets as last read from Azure",
      schema: ReferenceDataSetResource,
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
        "Create the environment-reference-data-set, or converge it to the definition (PUT is idempotent).",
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
        "Gets the reference data set with the specified name in the specified environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the environment-reference-data-set is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the reference data set with the specified name in the specified subscription, resource group, and environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the reference data set with the specified name in the specified subscription, resource group, and environment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
