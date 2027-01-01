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

// Auto-generated extension model for @swamp/azure/timeseriesinsights/environment-access-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.TimeSeriesInsights/environments/accessPolicies.
 *
 * Gets the access policy with the specified name in the specified environment.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/accessPolicies/{accessPolicyName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/accessPolicies/{accessPolicyName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/accessPolicies/{accessPolicyName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/accessPolicies/{accessPolicyName}",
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
    "resourceType": "environments/accessPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TimeSeriesInsights/environments/{environmentName}/accessPolicies/{accessPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "environmentName",
      "accessPolicyName": "name",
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
        "properties",
        "2017-11-15",
        null,
      ],
      [
        "properties.principalObjectId",
        "2017-11-15",
        null,
      ],
      [
        "properties.description",
        "2017-11-15",
        null,
      ],
      [
        "properties.roles",
        "2017-11-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AccessPolicyResourcePropertiesCreate: z.ZodType = z.object({
  "principalObjectId": z.string().nullish(),
  "description": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const AccessPolicyMutablePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const AccessPolicyResourceProperties = z.looseObject({
  "principalObjectId": z.string().describe(
    "The objectId of the principal in Azure Active Directory.",
  ).nullish(),
  "description": z.string().describe("An description of the access policy.")
    .nullish(),
  "roles": z.array(z.string()).describe(
    "The list of roles the principal is assigned on the environment.",
  ).nullish(),
});

const AccessPolicyResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "properties": AccessPolicyResourceProperties.nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AccessPolicyResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AccessPolicyMutablePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
    "Name of the environment-access-policy (path parameter accessPolicyName).",
  ).optional(),
  "properties": z.object({
    "principalObjectId": z.string().describe(
      "The objectId of the principal in Azure Active Directory. Set at create; cannot change.",
    ).nullish(),
    "description": z.string().describe("An description of the access policy.")
      .nullish(),
    "roles": z.array(z.string()).describe(
      "The list of roles the principal is assigned on the environment.",
    ).nullish(),
  }).nullish(),
});

/** Swamp extension model for Microsoft.TimeSeriesInsights/environments/accessPolicies. Registered at `@swamp/azure/timeseriesinsights/environment-access-policy`. */
export const model = {
  type: "@swamp/azure/timeseriesinsights/environment-access-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, environmentName, name, properties",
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
        "Microsoft.TimeSeriesInsights/environments/accessPolicies as last read from Azure",
      schema: AccessPolicyResource,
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
        "Create the environment-access-policy, or converge it to the definition (PUT is idempotent).",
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
        "Gets the access policy with the specified name in the specified environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the environment-access-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the access policy with the specified name in the specified subscription, resource group, and environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the access policy with the specified name in the specified subscription, resource group, and environment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
