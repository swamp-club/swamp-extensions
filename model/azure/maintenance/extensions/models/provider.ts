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

// Auto-generated extension model for @swamp/azure/maintenance/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Maintenance operations with no resource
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
  "applyUpdatesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Maintenance/applyUpdates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
    ],
  },
  "createOrUpdateParent": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/default",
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
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "providerName": "providerName",
      "resourceParentType": "resourceParentType",
      "resourceParentName": "resourceParentName",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
    },
    "spanArgs": [
      "resourceType",
    ],
  },
  "listParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/updates",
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
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "providerName": "providerName",
      "resourceParentType": "resourceParentType",
      "resourceParentName": "resourceParentName",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
    },
    "spanArgs": [
      "resourceType",
    ],
  },
  "createOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/default",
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
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "providerName": "providerName",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
    },
    "spanArgs": [
      "resourceType",
    ],
  },
  "updatesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/updates",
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
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "providerName": "providerName",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
    },
    "spanArgs": [
      "resourceType",
    ],
  },
  "acknowledgeList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/scheduledevents",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
    },
  },
  "acknowledge": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/scheduledevents/{scheduledEventId}/acknowledge",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
      "scheduledEventId": "scheduledEventId",
    },
  },
  "applyUpdateForResourceGroupList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maintenance/applyUpdates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "applyUpdatesList": {
    "provider": "Microsoft.Maintenance",
    "resourceType": "applyUpdates",
    "instancePath": "/providers/Microsoft.Maintenance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "createOrUpdateParent": {
    "provider": "Microsoft.Maintenance",
    "resourceType": "applyUpdates/default",
    "instancePath": "/providers/Microsoft.Maintenance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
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
    "fieldVersions": [],
  },
  "listParent": {
    "provider": "Microsoft.Maintenance",
    "resourceType": "updates",
    "instancePath": "/providers/Microsoft.Maintenance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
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
    "fieldVersions": [],
  },
  "createOrUpdate": {
    "provider": "Microsoft.Maintenance",
    "resourceType": "applyUpdates/default",
    "instancePath": "/providers/Microsoft.Maintenance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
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
    "fieldVersions": [],
  },
  "updatesList": {
    "provider": "Microsoft.Maintenance",
    "resourceType": "updates",
    "instancePath": "/providers/Microsoft.Maintenance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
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
    "fieldVersions": [],
  },
  "acknowledgeList": {
    "provider": "Microsoft.Maintenance",
    "resourceType": "scheduledevents",
    "instancePath": "/providers/Microsoft.Maintenance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
    ],
    "fieldVersions": [],
  },
  "acknowledge": {
    "provider": "Microsoft.Maintenance",
    "resourceType": "scheduledevents/acknowledge",
    "instancePath": "/providers/Microsoft.Maintenance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
    ],
    "fieldVersions": [],
  },
  "applyUpdateForResourceGroupList": {
    "provider": "Microsoft.Maintenance",
    "resourceType": "applyUpdates",
    "instancePath": "/providers/Microsoft.Maintenance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
    ],
    "fieldVersions": [],
  },
};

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

/** Swamp extension model for Microsoft.Maintenance operations. Registered at `@swamp/azure/maintenance/provider`. */
export const model = {
  type: "@swamp/azure/maintenance/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: createOrUpdateParent, listParent, createOrUpdate, updatesList, acknowledgeList, acknowledge",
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
    "applyUpdatesList": {
      description: "Get Configuration records within a subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["applyUpdatesList"],
          OPS["applyUpdatesList"],
          "applyUpdatesList",
          args,
          false,
        ),
    },
    "createOrUpdateParent": {
      description: "Apply maintenance updates to resource with parent",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "providerName": z.string().describe("Path parameter providerName."),
        "resourceParentType": z.string().describe(
          "Path parameter resourceParentType.",
        ),
        "resourceParentName": z.string().describe(
          "Path parameter resourceParentName.",
        ),
        "resourceType": z.string().describe(
          "Path parameter resourceType; may contain / (servers/databases).",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createOrUpdateParent"],
          OPS["createOrUpdateParent"],
          "createOrUpdateParent",
          args,
          false,
        ),
    },
    "listParent": {
      description: "Get updates to resources.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "providerName": z.string().describe("Path parameter providerName."),
        "resourceParentType": z.string().describe(
          "Path parameter resourceParentType.",
        ),
        "resourceParentName": z.string().describe(
          "Path parameter resourceParentName.",
        ),
        "resourceType": z.string().describe(
          "Path parameter resourceType; may contain / (servers/databases).",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listParent"],
          OPS["listParent"],
          "listParent",
          args,
          false,
        ),
    },
    "createOrUpdate": {
      description: "Apply maintenance updates to resource",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "providerName": z.string().describe("Path parameter providerName."),
        "resourceType": z.string().describe(
          "Path parameter resourceType; may contain / (servers/databases).",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createOrUpdate"],
          OPS["createOrUpdate"],
          "createOrUpdate",
          args,
          false,
        ),
    },
    "updatesList": {
      description: "Get updates to resources.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "providerName": z.string().describe("Path parameter providerName."),
        "resourceType": z.string().describe(
          "Path parameter resourceType; may contain / (servers/databases).",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["updatesList"],
          OPS["updatesList"],
          "updatesList",
          args,
          false,
        ),
    },
    "acknowledgeList": {
      description: "Post List of ScheduledEvents Acknowledgement",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceType": z.string().describe("Path parameter resourceType."),
        "resourceName": z.string().describe("Path parameter resourceName."),
        "value": z.array(z.string()).describe("The list of ScheduledEvents Id.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["acknowledgeList"],
          OPS["acknowledgeList"],
          "acknowledgeList",
          args,
          false,
        ),
    },
    "acknowledge": {
      description: "Post ScheduledEvents Acknowledgement",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceType": z.string().describe("Path parameter resourceType."),
        "resourceName": z.string().describe("Path parameter resourceName."),
        "scheduledEventId": z.string().describe(
          "Path parameter scheduledEventId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["acknowledge"],
          OPS["acknowledge"],
          "acknowledge",
          args,
          false,
        ),
    },
    "applyUpdateForResourceGroupList": {
      description:
        "Get Configuration records within a subscription and resource group",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["applyUpdateForResourceGroupList"],
          OPS["applyUpdateForResourceGroupList"],
          "applyUpdateForResourceGroupList",
          args,
          false,
        ),
    },
  },
};
