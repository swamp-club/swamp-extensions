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

// Auto-generated extension model for @swamp/azure/insights/tenant-action-group-notification-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for microsoft.Insights/tenantActionGroups/notificationStatus.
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
      "/providers/microsoft.Management/managementGroups/{managementGroupId}/providers/microsoft.Insights/tenantActionGroups/{tenantActionGroupName}/notificationStatus/{notificationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "microsoft.Insights",
    "resourceType": "tenantActionGroups/notificationStatus",
    "instancePath":
      "/providers/microsoft.Management/managementGroups/{managementGroupId}/providers/microsoft.Insights/tenantActionGroups/{tenantActionGroupName}/notificationStatus/{notificationId}",
    "pathParams": {
      "managementGroupId": "managementGroupId",
      "tenantActionGroupName": "tenantActionGroupName",
      "notificationId": "name",
    },
    "knownApiVersions": [
      "2023-05-01-preview",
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
  "mechanismType": z.string().describe("The mechanism type").nullish(),
  "name": z.string().describe("The name of the action").nullish(),
  "status": z.string().describe("The status of the action").nullish(),
  "subState": z.string().describe("The substatus of the action").nullish(),
  "sendTime": z.string().describe("The send time").nullish(),
  "message": z.string().describe("The detail of the friendly error message")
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
  "managementGroupId": z.string().describe("Path parameter managementGroupId.")
    .optional(),
  "tenantActionGroupName": z.string().describe(
    "Path parameter tenantActionGroupName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the tenant-action-group-notification-status (path parameter notificationId).",
  ).optional(),
});

/** Swamp extension model for microsoft.Insights/tenantActionGroups/notificationStatus. Registered at `@swamp/azure/insights/tenant-action-group-notification-status`. */
export const model = {
  type: "@swamp/azure/insights/tenant-action-group-notification-status",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: managementGroupId, tenantActionGroupName, name",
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
        "microsoft.Insights/tenantActionGroups/notificationStatus as last read from Azure",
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
      arguments: z.object({
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant ID of the client making the request.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the tenant-action-group-notification-status is gone.",
      arguments: z.object({
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant ID of the client making the request.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
