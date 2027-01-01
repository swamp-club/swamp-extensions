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

// Auto-generated extension model for @swamp/azure/resourcehealth/emerging-issue
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ResourceHealth/emergingIssues.
 *
 * The Get EmergingIssues operation response.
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
    "path": "/providers/Microsoft.ResourceHealth/emergingIssues/{issueName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2018-08-01",
      "2018-07-01",
      "2017-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.ResourceHealth/emergingIssues",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2018-08-01",
      "2018-07-01",
      "2017-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ResourceHealth",
    "resourceType": "emergingIssues",
    "instancePath":
      "/providers/Microsoft.ResourceHealth/emergingIssues/{issueName}",
    "pathParams": {
      "issueName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2018-08-01",
      "2018-07-01",
      "2017-07-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const StatusBanner = z.looseObject({
  "title": z.string().describe("The banner title.").nullish(),
  "message": z.string().describe("The details of banner.").nullish(),
  "cloud": z.string().describe("The cloud type of this banner.").nullish(),
  "lastModifiedTime": z.string().describe(
    "The last time modified on this banner.",
  ).nullish(),
});

const ImpactedRegion = z.looseObject({
  "id": z.string().describe("The impacted region id.").nullish(),
  "name": z.string().describe("The impacted region name.").nullish(),
});

const EmergingIssueImpact = z.looseObject({
  "id": z.string().describe("The impacted service id.").nullish(),
  "name": z.string().describe("The impacted service name.").nullish(),
  "regions": z.array(ImpactedRegion).describe(
    "The list of impacted regions for corresponding emerging issues.",
  ).nullish(),
});

const StatusActiveEvent = z.looseObject({
  "title": z.string().describe("The active event title.").nullish(),
  "description": z.string().describe("The details of active event.").nullish(),
  "trackingId": z.string().describe("The tracking id of this active event.")
    .nullish(),
  "startTime": z.string().describe(
    "The impact start time on this active event.",
  ).nullish(),
  "cloud": z.string().describe("The cloud type of this active event.")
    .nullish(),
  "severity": z.string().describe("The severity level of this active event.")
    .nullish(),
  "stage": z.string().describe("The stage of this active event.").nullish(),
  "published": z.boolean().describe(
    "The boolean value of this active event if published or not.",
  ).nullish(),
  "lastModifiedTime": z.string().describe(
    "The last time modified on this banner.",
  ).nullish(),
  "impacts": z.array(EmergingIssueImpact).describe(
    "The list of emerging issues impacts.",
  ).nullish(),
});

const EmergingIssue = z.looseObject({
  "refreshTimestamp": z.string().describe(
    "Timestamp for when last time refreshed for ongoing emerging issue.",
  ).nullish(),
  "statusBanners": z.array(StatusBanner).describe(
    "The list of emerging issues of banner type.",
  ).nullish(),
  "statusActiveEvents": z.array(StatusActiveEvent).describe(
    "The list of emerging issues of active event type.",
  ).nullish(),
});

const EmergingIssuesGetResult = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the emerging issue.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EmergingIssue.describe("The emerging issue entity properties.")
    .nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the emerging-issue (path parameter issueName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ResourceHealth/emergingIssues. Registered at `@swamp/azure/resourcehealth/emerging-issue`. */
export const model = {
  type: "@swamp/azure/resourcehealth/emerging-issue",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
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
        "Microsoft.ResourceHealth/emergingIssues as last read from Azure",
      schema: EmergingIssuesGetResult,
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
      description: "A emerging-issue found by list, named from its ARM ID",
      schema: EmergingIssuesGetResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets Azure services' emerging issues.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the emerging-issue is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List emerging-issue resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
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
