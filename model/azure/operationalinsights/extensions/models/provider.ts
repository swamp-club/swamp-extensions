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

// Auto-generated extension model for @swamp/azure/operationalinsights/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OperationalInsights operations with no resource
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
  "deletedWorkspacesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.OperationalInsights/deletedWorkspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
    ],
  },
  "listLinkTargets": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.OperationalInsights/linkTargets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-03-20",
    ],
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/deletedWorkspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "failover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/locations/{location}/workspaces/{workspaceName}/failover",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
      "workspaceName": "workspaceName",
    },
  },
  "createOrUpdateWithoutName": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/queryPacks",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2019-09-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "deletedWorkspacesList": {
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "deletedWorkspaces",
    "instancePath": "/providers/Microsoft.OperationalInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "listLinkTargets": {
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "linkTargets",
    "instancePath": "/providers/Microsoft.OperationalInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-03-20",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "deletedWorkspaces",
    "instancePath": "/providers/Microsoft.OperationalInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2022-10-01",
      "2021-12-01-preview",
      "2021-06-01",
      "2020-10-01",
      "2020-08-01",
      "2020-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "failover": {
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "locations/workspaces/failover",
    "instancePath": "/providers/Microsoft.OperationalInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
    ],
    "fieldVersions": [],
  },
  "createOrUpdateWithoutName": {
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "queryPacks",
    "instancePath": "/providers/Microsoft.OperationalInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-07-01",
      "2025-02-01",
      "2023-09-01",
      "2019-09-01",
    ],
    "fieldVersions": [],
  },
};

const LogAnalyticsQueryPackPropertiesInput = z.object({});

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

/** Swamp extension model for Microsoft.OperationalInsights operations. Registered at `@swamp/azure/operationalinsights/provider`. */
export const model = {
  type: "@swamp/azure/operationalinsights/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: failover",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
    "deletedWorkspacesList": {
      description:
        "Gets recently deleted workspaces in a subscription, available for recovery.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["deletedWorkspacesList"],
          OPS["deletedWorkspacesList"],
          "deletedWorkspacesList",
          args,
          false,
        ),
    },
    "listLinkTargets": {
      description:
        "Get a list of workspaces which the current user has administrator privileges and are not associated with an Azure Subscription. The subscriptionId parameter in the Url is ignored.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listLinkTargets"],
          OPS["listLinkTargets"],
          "listLinkTargets",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description:
        "Gets recently deleted workspaces in a resource group, available for recovery.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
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
    "failover": {
      description: "Activates failover for the specified workspace.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "workspaceName": z.string().describe("Path parameter workspaceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["failover"],
          OPS["failover"],
          "failover",
          args,
          false,
        ),
    },
    "createOrUpdateWithoutName": {
      description:
        "Creates a Log Analytics QueryPack. Note: You cannot specify a different value for InstrumentationKey nor AppId in the Put operation.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "name": z.string().describe(
          "The name of the Log Analytics QueryPack resource.",
        ).nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "location": z.string().describe(
          "The geo-location where the resource lives Set at create; cannot change.",
        ).nullish(),
        "properties": LogAnalyticsQueryPackPropertiesInput.describe(
          "Properties that define a Log Analytics QueryPack resource.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["createOrUpdateWithoutName"],
          OPS["createOrUpdateWithoutName"],
          "createOrUpdateWithoutName",
          args,
          false,
        ),
    },
  },
};
