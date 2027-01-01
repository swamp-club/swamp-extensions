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

// Auto-generated extension model for @swamp/azure/netapp/net-app-account-capacity-pool-volume-ransomware-report
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/netAppAccounts/capacityPools/volumes/ransomwareReports.
 *
 * Advanced Ransomware Protection (ARP) report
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/ransomwareReports/{ransomwareReportName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/ransomwareReports",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
    ],
  },
  "clearSuspects": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/ransomwareReports/{ransomwareReportName}/clearSuspects",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resolution",
        "wire": "resolution",
      },
      {
        "arg": "extensions",
        "wire": "extensions",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "netAppAccounts/capacityPools/volumes/ransomwareReports",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/capacityPools/{poolName}/volumes/{volumeName}/ransomwareReports/{ransomwareReportName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "poolName": "poolName",
      "volumeName": "volumeName",
      "ransomwareReportName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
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

const SuspectFile = z.looseObject({
  "suspectFileName": z.string().describe("Suspect filename").nullish(),
  "fileTimestamp": z.string().describe("The creation date and time of the file")
    .nullish(),
});

const RansomwareSuspects = z.looseObject({
  "extension": z.string().describe("Suspect File extension").nullish(),
  "resolution": z.string().describe("ARP report suspect resolution").nullish(),
  "fileCount": z.number().int().describe(
    "The number of suspect files at the time of ARP report, this number can change as files get created and report status progresses",
  ).nullish(),
  "suspectFiles": z.array(SuspectFile).describe("Suspect files").nullish(),
});

const RansomwareReportProperties = z.looseObject({
  "eventTime": z.string().describe("The creation date and time of the report")
    .nullish(),
  "state": z.string().describe(
    "State of the Advanced Ransomware Protection (ARP) report",
  ).nullish(),
  "severity": z.string().describe(
    "Severity of the Advanced Ransomware Protection (ARP) report",
  ).nullish(),
  "clearedCount": z.number().int().describe(
    "The number of cleared suspects identified by the ARP report",
  ).nullish(),
  "reportedCount": z.number().int().describe(
    "The number of suspects identified by the ARP report",
  ).nullish(),
  "suspects": z.array(RansomwareSuspects).describe(
    "Suspects identified in an ARP report",
  ).nullish(),
  "provisioningState": z.string().describe("Azure lifecycle management")
    .nullish(),
});

const RansomwareReport = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ransomware report").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RansomwareReportProperties.describe(
    "Advanced Ransomware Protection reports Properties",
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "poolName": z.string().describe("Path parameter poolName.").optional(),
  "volumeName": z.string().describe("Path parameter volumeName.").optional(),
  "name": z.string().describe(
    "Name of the net-app-account-capacity-pool-volume-ransomware-report (path parameter ransomwareReportName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.NetApp/netAppAccounts/capacityPools/volumes/ransomwareReports. Registered at `@swamp/azure/netapp/net-app-account-capacity-pool-volume-ransomware-report`. */
export const model = {
  type:
    "@swamp/azure/netapp/net-app-account-capacity-pool-volume-ransomware-report",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, accountName, poolName, volumeName, name",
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
        "Microsoft.NetApp/netAppAccounts/capacityPools/volumes/ransomwareReports as last read from Azure",
      schema: RansomwareReport,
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
        "A net-app-account-capacity-pool-volume-ransomware-report found by list, named from its ARM ID",
      schema: RansomwareReport,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get details of the specified ransomware report (ARP)",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the net-app-account-capacity-pool-volume-ransomware-report is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List net-app-account-capacity-pool-volume-ransomware-report resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "clearSuspects": {
      description:
        "Clear ransomware suspects for the given Advanced Ransomware Protection report. You should evaluate the report to determine whether the activity is acceptable (false positive) or whether an attack seems malicious.",
      arguments: z.object({
        "resolution": z.string().describe(
          "ARP report suspect resolution Known values: PotentialThreat, FalsePositive.",
        ).nullish(),
        "extensions": z.array(z.string()).describe(
          "List of file extensions resolved (PotentialThreat or FalsePositive)",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["clearSuspects"],
          "clearSuspects",
          args,
          true,
        ),
    },
  },
};
