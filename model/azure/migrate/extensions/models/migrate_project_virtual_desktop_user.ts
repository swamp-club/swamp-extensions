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

// Auto-generated extension model for @swamp/azure/migrate/migrate-project-virtual-desktop-user
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/migrateProjects/virtualDesktopUsers.
 *
 * Gets a virtual desktop user in the migrate project.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/virtualDesktopUsers/{virtualDesktopUserName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
  "list:listVirtualDesktopUsers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/virtualDesktopUsers",
    "lro": false,
    "query": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "migrateProjects/virtualDesktopUsers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{migrateProjectName}/virtualDesktopUsers/{virtualDesktopUserName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "migrateProjectName": "migrateProjectName",
      "virtualDesktopUserName": "name",
    },
    "knownApiVersions": [
      "2023-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const VirtualDesktopUserAssessmentDetails = z.looseObject({
  "lastUpdatedTime": z.string().nullish(),
  "userId": z.string().nullish(),
  "id": z.string().describe(
    "Gets the relative URL to get to this VirtualDesktopUserAssessmentDetails resource.",
  ).nullish(),
  "enqueueTime": z.string().nullish(),
  "solutionName": z.string().nullish(),
  "userName": z.string().nullish(),
  "userAccount": z.string().nullish(),
  "country": z.string().nullish(),
  "state": z.string().nullish(),
  "city": z.string().nullish(),
  "devicesUsed": z.array(z.string()).nullish(),
  "virtualization": z.string().nullish(),
  "totalApplicationsCount": z.number().int().nullish(),
  "criticalApplications": z.array(z.string()).nullish(),
  "osUsed": z.array(z.string()).nullish(),
  "multiUserWindows10": z.boolean().nullish(),
  "windows7": z.boolean().nullish(),
  "persona": z.string().nullish(),
  "assessmentId": z.string().nullish(),
  "targetLocation": z.string().nullish(),
  "isReadyForMigration": z.boolean().nullish(),
  "targetAzureVmSize": z.string().nullish(),
  "targetStorageType": z.string().nullish(),
  "activeWeeklyHours": z.number().int().nullish(),
  "userExperienceScore": z.number().nullish(),
  "egressBandwidthWeekly": z.number().nullish(),
  "extendedInfo": z.record(z.string(), z.string().nullable()).nullish(),
});

const VirtualDesktopUserProperties = z.looseObject({
  "assessmentData": z.array(VirtualDesktopUserAssessmentDetails).nullish(),
  "lastUpdatedTime": z.string().nullish(),
});

const VirtualDesktopUser = z.looseObject({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "properties": VirtualDesktopUserProperties.describe(
    "Properties of class representing virtual desktop user.",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "migrateProjectName": z.string().describe(
    "Path parameter migrateProjectName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the migrate-project-virtual-desktop-user (path parameter virtualDesktopUserName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Migrate/migrateProjects/virtualDesktopUsers. Registered at `@swamp/azure/migrate/migrate-project-virtual-desktop-user`. */
export const model = {
  type: "@swamp/azure/migrate/migrate-project-virtual-desktop-user",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, migrateProjectName, name",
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
        "Microsoft.Migrate/migrateProjects/virtualDesktopUsers as last read from Azure",
      schema: VirtualDesktopUser,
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
        "A migrate-project-virtual-desktop-user found by list, named from its ARM ID",
      schema: VirtualDesktopUser,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a virtual desktop user in the migrate project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the migrate-project-virtual-desktop-user is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List migrate-project-virtual-desktop-user resources; each is stored as an item named from its ARM ID. Operations: listVirtualDesktopUsers.",
      arguments: z.object({
        listOperation: z.enum(["listVirtualDesktopUsers"]).default(
          "listVirtualDesktopUsers",
        )
          .describe("Which list operation to call"),
        "continuationToken": z.string().describe("The continuation token.")
          .optional(),
        "pageSize": z.number().int().describe(
          "The number of items to be returned in a single page. This value is honored only if it is less than the 100.",
        ).optional(),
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
