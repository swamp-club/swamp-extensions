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

// Auto-generated extension model for @swamp/azure/insights/component-myanalytics-item
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for microsoft.insights/components/myanalyticsItems.
 *
 * Gets a specific Analytics Items defined within an Application Insights component.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/myanalyticsItems/item",
    "lro": false,
    "query": [
      {
        "arg": "overrideItem",
        "wire": "overrideItem",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/myanalyticsItems/item",
    "lro": false,
    "query": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "name",
        "wire": "name",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/myanalyticsItems/item",
    "lro": false,
    "query": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "name",
        "wire": "name",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "microsoft.insights",
    "resourceType": "components/myanalyticsItems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/myanalyticsItems/item",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
    },
    "knownApiVersions": [
      "2015-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ApplicationInsightsComponentAnalyticsItemPropertiesInput = z.object({
  "functionAlias": z.string().describe(
    "A function alias, used when the type of the item is Function",
  ).nullish(),
});

const ApplicationInsightsComponentAnalyticsItemPropertiesCreate: z.ZodType = z
  .object({
    "functionAlias": z.string().nullish(),
  });

const ApplicationInsightsComponentAnalyticsItemProperties = z.looseObject({
  "functionAlias": z.string().describe(
    "A function alias, used when the type of the item is Function",
  ).nullish(),
});

const ApplicationInsightsComponentAnalyticsItem = z.looseObject({
  "Id": z.string().describe(
    "Internally assigned unique id of the item definition.",
  ).nullish(),
  "Name": z.string().describe("The user-defined name of the item.").nullish(),
  "Content": z.string().describe("The content of this item").nullish(),
  "Version": z.string().describe(
    "This instance's version of the data model. This can change as new features are added.",
  ).nullish(),
  "Scope": z.string().describe(
    "Enum indicating if this item definition is owned by a specific user or is shared between all users with access to the Application Insights component.",
  ).nullish(),
  "Type": z.string().describe("Enum indicating the type of the Analytics item.")
    .nullish(),
  "TimeCreated": z.string().describe(
    "Date and time in UTC when this item was created.",
  ).nullish(),
  "TimeModified": z.string().describe(
    "Date and time in UTC of the last modification that was made to this item.",
  ).nullish(),
  "Properties": ApplicationInsightsComponentAnalyticsItemProperties.describe(
    "A set of properties that can be defined in the context of a specific item type. Each type may have its own properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "Id": z.string().nullish(),
  "Name": z.string().nullish(),
  "Content": z.string().nullish(),
  "Scope": z.string().nullish(),
  "Type": z.string().nullish(),
  "Properties": ApplicationInsightsComponentAnalyticsItemPropertiesCreate
    .nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "Id": z.string().describe(
    "Internally assigned unique id of the item definition.",
  ).nullish(),
  "Name": z.string().describe("The user-defined name of the item.").nullish(),
  "Content": z.string().describe("The content of this item").nullish(),
  "Scope": z.string().describe(
    "Enum indicating if this item definition is owned by a specific user or is shared between all users with access to the Application Insights component. Known values: shared, user.",
  ).nullish(),
  "Type": z.string().describe(
    "Enum indicating the type of the Analytics item. Known values: none, query, recent, function.",
  ).nullish(),
  "Properties": ApplicationInsightsComponentAnalyticsItemPropertiesInput
    .describe(
      "A set of properties that can be defined in the context of a specific item type. Each type may have its own properties.",
    ).nullish(),
});

/** Swamp extension model for microsoft.insights/components/myanalyticsItems. Registered at `@swamp/azure/insights/component-myanalytics-item`. */
export const model = {
  type: "@swamp/azure/insights/component-myanalytics-item",
  version: "2027.01.01.1",
  upgrades: [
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
        "microsoft.insights/components/myanalyticsItems as last read from Azure",
      schema: ApplicationInsightsComponentAnalyticsItem,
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
        "Create the component-myanalytics-item, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "overrideItem": z.boolean().describe(
          "Flag indicating whether or not to force save an item. This allows overriding an item if it already exists.",
        ).optional(),
      }),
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
        "Gets a specific Analytics Items defined within an Application Insights component.",
      arguments: z.object({
        "id": z.string().describe(
          "The Id of a specific item defined in the Application Insights component",
        ).optional(),
        "name": z.string().describe(
          "The name of a specific item defined in the Application Insights component",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the component-myanalytics-item is gone.",
      arguments: z.object({
        "id": z.string().describe(
          "The Id of a specific item defined in the Application Insights component",
        ).optional(),
        "name": z.string().describe(
          "The name of a specific item defined in the Application Insights component",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes a specific Analytics Items defined within an Application Insights component.",
      arguments: z.object({
        "id": z.string().describe(
          "The Id of a specific item defined in the Application Insights component",
        ).optional(),
        "name": z.string().describe(
          "The name of a specific item defined in the Application Insights component",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
