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

// Auto-generated extension model for @swamp/azure/elasticsan/elastic-san-volumegroup-snapshot
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ElasticSan/elasticSans/volumegroups/snapshots.
 *
 * Response for Volume Snapshot request.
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
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/snapshots/{snapshotName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/snapshots/{snapshotName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/snapshots/{snapshotName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
    ],
  },
  "list:listByVolumeGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/snapshots",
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
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ElasticSan",
    "resourceType": "elasticSans/volumegroups/snapshots",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/snapshots/{snapshotName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "elasticSanName": "elasticSanName",
      "volumeGroupName": "volumeGroupName",
      "snapshotName": "name",
    },
    "knownApiVersions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SnapshotCreationDataInput = z.object({
  "sourceId": z.string().describe(
    'Fully qualified resource ID of the volume. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/volumes/{volumeName}"',
  ),
});

const SnapshotPropertiesInput = z.object({
  "creationData": SnapshotCreationDataInput.describe(
    "Data used when creating a volume snapshot.",
  ),
});

const SnapshotCreationDataCreate: z.ZodType = z.object({
  "sourceId": z.string().nullish(),
});

const SnapshotPropertiesCreate: z.ZodType = z.object({
  "creationData": SnapshotCreationDataCreate.nullish(),
});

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

const SnapshotCreationData = z.looseObject({
  "sourceId": z.string().describe(
    'Fully qualified resource ID of the volume. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/volumes/{volumeName}"',
  ).nullish(),
});

const SnapshotProperties = z.looseObject({
  "creationData": SnapshotCreationData.describe(
    "Data used when creating a volume snapshot.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "State of the operation on the resource.",
  ).nullish(),
  "sourceVolumeSizeGiB": z.number().int().describe("Size of Source Volume")
    .nullish(),
  "volumeName": z.string().describe("Source Volume Name of a snapshot")
    .nullish(),
  "snapshotAccessState": z.string().describe(
    "The state of snapshot which determines the access availability of the snapshot.",
  ).nullish(),
  "completionPercent": z.number().describe(
    "Percentage complete for the background copy of the snapshot when a snapshot is in InstantAccess state.",
  ).nullish(),
});

const Snapshot = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the volume snapshot within the given volume group.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SnapshotProperties.describe("Properties of Volume Snapshot.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SnapshotPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "elasticSanName": z.string().describe("Path parameter elasticSanName.")
    .optional(),
  "volumeGroupName": z.string().describe("Path parameter volumeGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the elastic-san-volumegroup-snapshot (path parameter snapshotName).",
  ).optional(),
  "properties": SnapshotPropertiesInput.describe(
    "Properties of Volume Snapshot.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ElasticSan/elasticSans/volumegroups/snapshots. Registered at `@swamp/azure/elasticsan/elastic-san-volumegroup-snapshot`. */
export const model = {
  type: "@swamp/azure/elasticsan/elastic-san-volumegroup-snapshot",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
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
        "Microsoft.ElasticSan/elasticSans/volumegroups/snapshots as last read from Azure",
      schema: Snapshot,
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
        "A elastic-san-volumegroup-snapshot found by list, named from its ARM ID",
      schema: Snapshot,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the elastic-san-volumegroup-snapshot, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Volume Snapshot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the elastic-san-volumegroup-snapshot is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Volume Snapshot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List elastic-san-volumegroup-snapshot resources; each is stored as an item named from its ARM ID. Operations: listByVolumeGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByVolumeGroup"]).default(
          "listByVolumeGroup",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Specify $filter='volumeName eq <volume name>' to filter on volume.",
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
