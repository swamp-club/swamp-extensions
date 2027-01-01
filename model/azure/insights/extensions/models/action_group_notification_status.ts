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

// Auto-generated extension model for @swamp/azure/insights/action-group-notification-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/actionGroups/notificationStatus.
 *
 * Get the test notifications by the notification id
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/notificationStatus/{notificationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-06-01",
      "2021-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "actionGroups/notificationStatus",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/notificationStatus/{notificationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "actionGroupName": "actionGroupName",
      "notificationId": "name",
    },
    "knownApiVersions": [
      "2024-10-01-preview",
      "2023-09-01-preview",
      "2023-01-01",
      "2022-06-01",
      "2021-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MicrosoftCommonContext = z.looseObject({
  "notificationSource": z.string().describe(
    "The source of the notification request",
  ).nullish(),
  "contextType": z.string().describe("The context id type").nullish(),
});

const ActionDetail = z.looseObject({
  "MechanismType": z.string().describe("The mechanism type").nullish(),
  "Name": z.string().describe("The name of the action").nullish(),
  "Status": z.string().describe("The status of the action").nullish(),
  "SubState": z.string().describe("The substatus of the action").nullish(),
  "SendTime": z.string().describe("The send time").nullish(),
  "Detail": z.string().describe("The detail of the friendly error message")
    .nullish(),
});

const TestNotificationDetailsResponse = z.looseObject({
  "context": MicrosoftCommonContext.describe("The context info").nullish(),
  "state": z.string().describe("The overall state").nullish(),
  "completedTime": z.string().describe("The completed time").nullish(),
  "createdTime": z.string().describe("The created time").nullish(),
  "actionDetails": z.array(ActionDetail).describe("The list of action detail")
    .nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "actionGroupName": z.string().describe("Path parameter actionGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the action-group-notification-status (path parameter notificationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Insights/actionGroups/notificationStatus. Registered at `@swamp/azure/insights/action-group-notification-status`. */
export const model = {
  type: "@swamp/azure/insights/action-group-notification-status",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, actionGroupName, name",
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
        "Microsoft.Insights/actionGroups/notificationStatus as last read from Azure",
      schema: TestNotificationDetailsResponse,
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
    get: {
      description: "Get the test notifications by the notification id",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the action-group-notification-status is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
