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

// Auto-generated extension model for @swamp/azure/resources/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Resources operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "listAtScope": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Resources/deployments/",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "listAtSourceScope": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Resources/links",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-09-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "listAtManagementGroupScope": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{groupId}/providers/Microsoft.Resources/deployments/",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
    ],
    "pathArgs": {
      "groupId": "groupId",
    },
  },
  "listBuiltIns": {
    "verb": "GET",
    "path": "/providers/Microsoft.Resources/builtInTemplateSpecs/",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-02-01",
    ],
  },
  "calculateTemplateHash": {
    "verb": "POST",
    "path": "/providers/Microsoft.Resources/calculateTemplateHash",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
      "2015-11-01",
    ],
  },
  "checkResourceName": {
    "verb": "POST",
    "path": "/providers/Microsoft.Resources/checkResourceName",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-12-01",
      "2021-01-01",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2018-06-01",
      "2016-06-01",
      "2015-11-01",
    ],
  },
  "listAtTenantScope": {
    "verb": "GET",
    "path": "/providers/Microsoft.Resources/deployments/",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
  },
  "validateResources": {
    "verb": "POST",
    "path": "/providers/Microsoft.Resources/validateResources",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "provider",
        "wire": "provider",
      },
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "scope",
        "wire": "scope",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "validationType",
        "wire": "validationType",
      },
      {
        "arg": "performPreflightWithoutRbacWriteCheck",
        "wire": "performPreflightWithoutRbacWriteCheck",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
    ],
  },
  "invokeAtSubscriptionScope": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Resources/batch",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "requests",
        "wire": "requests",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
    ],
  },
  "checkZonePeers": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Resources/checkZonePeers/",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "subscriptionIds",
        "wire": "subscriptionIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-12-01",
      "2021-01-01",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2018-06-01",
      "2016-06-01",
      "2015-11-01",
    ],
  },
  "bicep": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Resources/decompileBicep",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "template",
        "wire": "template",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01",
    ],
  },
  "listAtSubscriptionScope": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Resources/deployments/",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
    ],
  },
  "listAtSubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Resources/links",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-09-01",
    ],
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Resources/templateSpecs/",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-02-01",
      "2021-05-01",
      "2021-03-01-preview",
      "2019-06-01-preview",
    ],
  },
  "invokeAtResourceGroupScope": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Resources/batch",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "requests",
        "wire": "requests",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deployments/",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
      "2015-11-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "templateSpecsListByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Resources/templateSpecs/",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-02-01",
      "2021-05-01",
      "2021-03-01-preview",
      "2019-06-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listAtScope": {
    "provider": "Microsoft.Resources",
    "resourceType": "deployments",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
    "fieldVersions": [],
  },
  "listAtSourceScope": {
    "provider": "Microsoft.Resources",
    "resourceType": "links",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2016-09-01",
    ],
    "fieldVersions": [],
  },
  "listAtManagementGroupScope": {
    "provider": "Microsoft.Resources",
    "resourceType": "deployments",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
    ],
    "fieldVersions": [],
  },
  "listBuiltIns": {
    "provider": "Microsoft.Resources",
    "resourceType": "builtInTemplateSpecs",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-02-01",
    ],
    "fieldVersions": [],
  },
  "calculateTemplateHash": {
    "provider": "Microsoft.Resources",
    "resourceType": "calculateTemplateHash",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  "checkResourceName": {
    "provider": "Microsoft.Resources",
    "resourceType": "checkResourceName",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-12-01",
      "2021-01-01",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2018-06-01",
      "2016-06-01",
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  "listAtTenantScope": {
    "provider": "Microsoft.Resources",
    "resourceType": "deployments",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
    "fieldVersions": [],
  },
  "validateResources": {
    "provider": "Microsoft.Resources",
    "resourceType": "validateResources",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-06-01",
    ],
    "fieldVersions": [],
  },
  "invokeAtSubscriptionScope": {
    "provider": "Microsoft.Resources",
    "resourceType": "batch",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "checkZonePeers": {
    "provider": "Microsoft.Resources",
    "resourceType": "checkZonePeers",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-12-01",
      "2021-01-01",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2018-06-01",
      "2016-06-01",
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  "bicep": {
    "provider": "Microsoft.Resources",
    "resourceType": "decompileBicep",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-11-01",
    ],
    "fieldVersions": [],
  },
  "listAtSubscriptionScope": {
    "provider": "Microsoft.Resources",
    "resourceType": "deployments",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
    ],
    "fieldVersions": [],
  },
  "listAtSubscription": {
    "provider": "Microsoft.Resources",
    "resourceType": "links",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2016-09-01",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.Resources",
    "resourceType": "templateSpecs",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-02-01",
      "2021-05-01",
      "2021-03-01-preview",
      "2019-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "invokeAtResourceGroupScope": {
    "provider": "Microsoft.Resources",
    "resourceType": "batch",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.Resources",
    "resourceType": "deployments",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-05-10",
      "2019-05-01",
      "2019-03-01",
      "2018-05-01",
      "2018-02-01",
      "2017-05-10",
      "2016-09-01",
      "2016-07-01",
      "2016-02-01",
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  "templateSpecsListByResourceGroup": {
    "provider": "Microsoft.Resources",
    "resourceType": "templateSpecs",
    "instancePath": "/providers/Microsoft.Resources/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-02-01",
      "2021-05-01",
      "2021-03-01-preview",
      "2019-06-01-preview",
    ],
    "fieldVersions": [],
  },
};

const ResourceValidationRequestResourceInput = z.looseObject({
  "apiVersion": z.string().describe(
    "The API version to use with this resource.",
  ),
  "onlyIfNotExists": z.boolean().describe(
    "Set this to true if this resource is meant to be provisioned only if it does not exist.",
  ).nullish(),
});

const BatchRequestInput = z.object({
  "id": z.string().describe(
    "The identifier for the request. Must be unique within a batch.",
  ),
  "method": z.string().describe(
    "The HTTP method associated with the request. Known values: GET, PUT, PATCH, DELETE, POST.",
  ),
  "url": z.string().describe("The request's absolute path."),
  "headers": z.unknown().describe("Headers that are specific to the request.")
    .nullish(),
  "body": z.unknown().describe(
    "The body of the request. Not allowed for requests with an method of GET or DELETE.",
  ).nullish(),
});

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
});

/** Swamp extension model for Microsoft.Resources operations. Registered at `@swamp/azure/resources/provider`. */
export const model = {
  type: "@swamp/azure/resources/provider",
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "listAtScope": {
      description: "Get all the deployments at the given scope.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For example, you can use $filter=provisioningState eq '{state}'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to get. If null is passed, returns all deployments.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAtScope"],
          OPS["listAtScope"],
          "listAtScope",
          args,
          false,
        ),
    },
    "listAtSourceScope": {
      description:
        "Gets a list of resource links at and below the specified source scope.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "$filter": z.enum(["atScope()"]).describe(
          "The filter to apply when getting resource links. To get links only at the specified scope (not below the scope), use Filter.atScope().",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAtSourceScope"],
          OPS["listAtSourceScope"],
          "listAtSourceScope",
          args,
          false,
        ),
    },
    "listAtManagementGroupScope": {
      description: "Get all the deployments for a management group.",
      arguments: z.object({
        "groupId": z.string().describe("Path parameter groupId."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For example, you can use $filter=provisioningState eq '{state}'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to get. If null is passed, returns all deployments.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAtManagementGroupScope"],
          OPS["listAtManagementGroupScope"],
          "listAtManagementGroupScope",
          args,
          false,
        ),
    },
    "listBuiltIns": {
      description: "Lists built-in Template Specs.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Allows for expansion of additional Template Spec details in the response. Optional. Known values: versions.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBuiltIns"],
          OPS["listBuiltIns"],
          "listBuiltIns",
          args,
          false,
        ),
    },
    "calculateTemplateHash": {
      description: "Calculate the hash of the given template.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["calculateTemplateHash"],
          OPS["calculateTemplateHash"],
          "calculateTemplateHash",
          args,
          false,
        ),
    },
    "checkResourceName": {
      description:
        "A resource name is valid if it is not a reserved word, does not contains a reserved word and does not start with a reserved word",
      arguments: z.object({
        "name": z.string().describe("Name of the resource").nullish(),
        "type": z.string().describe("The type of the resource").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkResourceName"],
          OPS["checkResourceName"],
          "checkResourceName",
          args,
          false,
        ),
    },
    "listAtTenantScope": {
      description: "Get all the deployments at the tenant scope.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. For example, you can use $filter=provisioningState eq '{state}'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to get. If null is passed, returns all deployments.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAtTenantScope"],
          OPS["listAtTenantScope"],
          "listAtTenantScope",
          args,
          false,
        ),
    },
    "validateResources": {
      description: "Validates multiple ARM resources.",
      arguments: z.object({
        "provider": z.string().describe(
          "The resource provider namespace of the resources being validated",
        ).nullish(),
        "type": z.string().describe("The type of the resources being validated")
          .nullish(),
        "location": z.string().describe(
          "The optional location for the resources being validated",
        ).nullish(),
        "scope": z.string().describe(
          "The scope of the resources being validated",
        ).nullish(),
        "resources": z.array(ResourceValidationRequestResourceInput).describe(
          "The list of resources to validate. Each resource in the list must have the same namespace, type, and location.\nThe namespace and type on each resource must match the corresponding values in the top-level request.\nThe location on each resource must match the top-level location in the request if specified.",
        ).nullish(),
        "validationType": z.string().describe(
          "The type of resource validation to perform Known values: ArmFull, ArmPartial.",
        ).nullish(),
        "performPreflightWithoutRbacWriteCheck": z.boolean().describe(
          "If true, the validation will be performed without checking RBAC write permissions.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateResources"],
          OPS["validateResources"],
          "validateResources",
          args,
          false,
        ),
    },
    "invokeAtSubscriptionScope": {
      description:
        "The batch API can be used to invoke multiple Azure Resource Manager requests at once. Batches are processed asynchronously and allow for more efficient handling of many concurrent requests.",
      arguments: z.object({
        "requests": z.array(BatchRequestInput).describe(
          "The requests that will be invoked.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["invokeAtSubscriptionScope"],
          OPS["invokeAtSubscriptionScope"],
          "invokeAtSubscriptionScope",
          args,
          false,
        ),
    },
    "checkZonePeers": {
      description: "Compares a subscriptions logical zone mapping",
      arguments: z.object({
        "location": z.string().describe(
          "The Microsoft location. Set at create; cannot change.",
        ).nullish(),
        "subscriptionIds": z.array(z.string()).describe(
          "The peer Microsoft Azure subscription ID.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkZonePeers"],
          OPS["checkZonePeers"],
          "checkZonePeers",
          args,
          false,
        ),
    },
    "bicep": {
      description: "Decompiles an ARM json template into a Bicep template",
      arguments: z.object({
        "template": z.string().describe(
          "The ARM json template to be decompiled into a Bicep file",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["bicep"], OPS["bicep"], "bicep", args, false),
    },
    "listAtSubscriptionScope": {
      description: "Get all the deployments for a subscription.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. For example, you can use $filter=provisioningState eq '{state}'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to get. If null is passed, returns all deployments.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAtSubscriptionScope"],
          OPS["listAtSubscriptionScope"],
          "listAtSubscriptionScope",
          args,
          false,
        ),
    },
    "listAtSubscription": {
      description: "Gets all the linked resources for the subscription.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the list resource links operation. The supported filter for list resource links is targetId. For example, $filter=targetId eq {value}",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAtSubscription"],
          OPS["listAtSubscription"],
          "listAtSubscription",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description:
        "Lists all the Template Specs within the specified subscriptions.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Allows for expansion of additional Template Spec details in the response. Optional. Known values: versions.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySubscription"],
          OPS["listBySubscription"],
          "listBySubscription",
          args,
          false,
        ),
    },
    "invokeAtResourceGroupScope": {
      description:
        "The batch API can be used to invoke multiple Azure Resource Manager requests at once. Batches are processed asynchronously and allow for more efficient handling of many concurrent requests.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "requests": z.array(BatchRequestInput).describe(
          "The requests that will be invoked.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["invokeAtResourceGroupScope"],
          OPS["invokeAtResourceGroupScope"],
          "invokeAtResourceGroupScope",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description: "Get all the deployments for a resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For example, you can use $filter=provisioningState eq '{state}'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to get. If null is passed, returns all deployments.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResourceGroup"],
          OPS["listByResourceGroup"],
          "listByResourceGroup",
          args,
          false,
        ),
    },
    "templateSpecsListByResourceGroup": {
      description:
        "Lists all the Template Specs within the specified resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "$expand": z.string().describe(
          "Allows for expansion of additional Template Spec details in the response. Optional. Known values: versions.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["templateSpecsListByResourceGroup"],
          OPS["templateSpecsListByResourceGroup"],
          "templateSpecsListByResourceGroup",
          args,
          false,
        ),
    },
  },
};
