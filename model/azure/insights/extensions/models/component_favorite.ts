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

// Auto-generated extension model for @swamp/azure/insights/component-favorite
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/components/favorites.
 *
 * Get a single favorite by its FavoriteId, defined within an Application Insights component.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}",
    "lro": false,
    "query": [],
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}",
    "lro": false,
    "query": [],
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}",
    "lro": false,
    "query": [],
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
    "provider": "Microsoft.Insights",
    "resourceType": "components/favorites",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "favoriteId": "name",
    },
    "knownApiVersions": [
      "2015-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ApplicationInsightsComponentFavorite = z.looseObject({
  "Name": z.string().describe("The user-defined name of the favorite.")
    .nullish(),
  "Config": z.string().describe(
    "Configuration of this particular favorite, which are driven by the Azure portal UX. Configuration data is a string containing valid JSON",
  ).nullish(),
  "Version": z.string().describe(
    "This instance's version of the data model. This can change as new features are added that can be marked favorite. Current examples include MetricsExplorer (ME) and Search.",
  ).nullish(),
  "FavoriteId": z.string().describe(
    "Internally assigned unique id of the favorite definition.",
  ).nullish(),
  "FavoriteType": z.string().describe(
    "Enum indicating if this favorite definition is owned by a specific user or is shared between all users with access to the Application Insights component.",
  ).nullish(),
  "SourceType": z.string().describe("The source of the favorite definition.")
    .nullish(),
  "TimeModified": z.string().describe(
    "Date and time in UTC of the last modification that was made to this favorite definition.",
  ).nullish(),
  "Tags": z.array(z.string()).describe(
    "A list of 0 or more tags that are associated with this favorite definition",
  ).nullish(),
  "Category": z.string().describe(
    "Favorite category, as defined by the user at creation time.",
  ).nullish(),
  "IsGeneratedFromTemplate": z.boolean().describe(
    "Flag denoting wether or not this favorite was generated from a template.",
  ).nullish(),
  "UserId": z.string().describe(
    "Unique user id of the specific user that owns this favorite.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "Name": z.string().nullish(),
  "Config": z.string().nullish(),
  "Version": z.string().nullish(),
  "FavoriteType": z.string().nullish(),
  "SourceType": z.string().nullish(),
  "Tags": z.array(z.string()).nullish(),
  "Category": z.string().nullish(),
  "IsGeneratedFromTemplate": z.boolean().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "Name": z.string().nullish(),
  "Config": z.string().nullish(),
  "Version": z.string().nullish(),
  "FavoriteType": z.string().nullish(),
  "SourceType": z.string().nullish(),
  "Tags": z.array(z.string()).nullish(),
  "Category": z.string().nullish(),
  "IsGeneratedFromTemplate": z.boolean().nullish(),
});

const REQUIRED: string[] = [];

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
    "Name of the component-favorite (path parameter favoriteId).",
  ).optional(),
  "Name": z.string().describe("The user-defined name of the favorite.")
    .nullish(),
  "Config": z.string().describe(
    "Configuration of this particular favorite, which are driven by the Azure portal UX. Configuration data is a string containing valid JSON",
  ).nullish(),
  "Version": z.string().describe(
    "This instance's version of the data model. This can change as new features are added that can be marked favorite. Current examples include MetricsExplorer (ME) and Search.",
  ).nullish(),
  "FavoriteType": z.enum(["shared", "user"]).describe(
    "Enum indicating if this favorite definition is owned by a specific user or is shared between all users with access to the Application Insights component.",
  ).nullish(),
  "SourceType": z.string().describe("The source of the favorite definition.")
    .nullish(),
  "Tags": z.array(z.string()).describe(
    "A list of 0 or more tags that are associated with this favorite definition",
  ).nullish(),
  "Category": z.string().describe(
    "Favorite category, as defined by the user at creation time.",
  ).nullish(),
  "IsGeneratedFromTemplate": z.boolean().describe(
    "Flag denoting wether or not this favorite was generated from a template.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Insights/components/favorites. Registered at `@swamp/azure/insights/component-favorite`. */
export const model = {
  type: "@swamp/azure/insights/component-favorite",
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
        "Microsoft.Insights/components/favorites as last read from Azure",
      schema: ApplicationInsightsComponentFavorite,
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
        "Create the component-favorite, or converge it to the definition (PUT is idempotent).",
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
        "Get a single favorite by its FavoriteId, defined within an Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the component-favorite is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a favorite that has already been added to an Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Remove a favorite that is associated to an Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
