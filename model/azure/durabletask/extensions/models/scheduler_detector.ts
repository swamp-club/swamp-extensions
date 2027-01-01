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

// Auto-generated extension model for @swamp/azure/durabletask/scheduler-detector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DurableTask/schedulers/detectors.
 *
 * A diagnostic detector resource belonging to the scheduler.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DurableTask/schedulers/{schedulerName}/detectors/{detectorId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "list:listByScheduler": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DurableTask/schedulers/{schedulerName}/detectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DurableTask",
    "resourceType": "schedulers/detectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DurableTask/schedulers/{schedulerName}/detectors/{detectorId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "schedulerName": "schedulerName",
      "detectorId": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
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

const DetectorMetadata = z.looseObject({
  "id": z.string().describe("The unique identifier of the detector.").nullish(),
  "name": z.string().describe("The display name of the detector.").nullish(),
  "description": z.string().describe("A description of the detector.")
    .nullish(),
  "author": z.string().describe(
    "The author of the detector when available for the caller.",
  ).nullish(),
  "category": z.string().describe("The category of the detector.").nullish(),
  "supportTopicList": z.array(z.string()).describe(
    "The case-submission support topic identifiers for which the detector is enabled.",
  ).nullish(),
  "analysisTypes": z.array(z.string()).describe(
    "The analysis identifiers for which the detector is enabled.",
  ).nullish(),
  "type": z.string().describe("The kind of diagnostic response.").nullish(),
  "score": z.number().describe(
    "The match score when the detector is returned from a search.",
  ).nullish(),
});

const DetectorTableColumn = z.looseObject({
  "columnName": z.string().describe("The name of the column.").nullish(),
  "dataType": z.string().describe("The data type of values in the column.")
    .nullish(),
  "columnType": z.string().describe(
    "The optional semantic classification of the column.",
  ).nullish(),
});

const DetectorTable = z.looseObject({
  "tableName": z.string().describe("The name of the table.").nullish(),
  "columns": z.array(DetectorTableColumn).describe(
    "The column definitions for the table.",
  ).nullish(),
  "rows": z.array(z.array(z.unknown())).describe(
    "The rows in the table. Values use the types specified by their columns.",
  ).nullish(),
});

const DetectorRenderingProperties = z.looseObject({
  "type": z.union([
    z.number().int(),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
  ]).describe("The rendering type for the dataset.").nullish(),
  "title": z.string().describe("The optional title of the rendering block.")
    .nullish(),
  "description": z.string().describe(
    "The optional description of the rendering block.",
  ).nullish(),
});

const DetectorDataset = z.looseObject({
  "table": DetectorTable.describe("The tabular data produced by the detector.")
    .nullish(),
  "renderingProperties": DetectorRenderingProperties.describe(
    "The rendering information for the tabular data.",
  ).nullish(),
});

const DetectorStatus = z.looseObject({
  "message": z.string().describe(
    "The optional message describing the detector result.",
  ).nullish(),
  "statusId": z.union([
    z.number().int(),
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
  ]).describe("The status of the detector result.").nullish(),
});

const DetectorProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The provisioning state of the detector.").nullish(),
  "metadata": DetectorMetadata.describe(
    "Metadata that identifies and describes the detector.",
  ).nullish(),
  "dataset": z.array(DetectorDataset).describe(
    "The datasets produced when the detector runs.",
  ).nullish(),
  "status": DetectorStatus.describe("The overall result of the detector.")
    .nullish(),
});

const Detector = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Detector").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DetectorProperties.describe(
    "The resource-specific properties for this resource.",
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
  "schedulerName": z.string().describe("Path parameter schedulerName.")
    .optional(),
  "name": z.string().describe(
    "Name of the scheduler-detector (path parameter detectorId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DurableTask/schedulers/detectors. Registered at `@swamp/azure/durabletask/scheduler-detector`. */
export const model = {
  type: "@swamp/azure/durabletask/scheduler-detector",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, schedulerName, name",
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
        "Microsoft.DurableTask/schedulers/detectors as last read from Azure",
      schema: Detector,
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
      description: "A scheduler-detector found by list, named from its ARM ID",
      schema: Detector,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a diagnostic detector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the scheduler-detector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List scheduler-detector resources; each is stored as an item named from its ARM ID. Operations: listByScheduler.",
      arguments: z.object({
        listOperation: z.enum(["listByScheduler"]).default("listByScheduler")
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
