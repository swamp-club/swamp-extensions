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

// Auto-generated extension model for @swamp/azure/elasticsan/elastic-san-volumegroup-volume
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ElasticSan/elasticSans/volumegroups/volumes.
 *
 * Response for Volume request.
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/volumes/{volumeName}",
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
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/volumes/{volumeName}",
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
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/volumes/{volumeName}",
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
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/volumes/{volumeName}",
    "lro": true,
    "query": [
      {
        "arg": "deleteType",
        "wire": "deleteType",
      },
    ],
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
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-delete-snapshots",
        "wire": "x-ms-delete-snapshots",
      },
      {
        "arg": "x-ms-force-delete",
        "wire": "x-ms-force-delete",
      },
    ],
  },
  "list:listByVolumeGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/volumes",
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
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-access-soft-deleted-resources",
        "wire": "x-ms-access-soft-deleted-resources",
      },
    ],
  },
  "restoreVolume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/volumes/{volumeName}/restore",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
      "2024-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ElasticSan",
    "resourceType": "elasticSans/volumegroups/volumes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ElasticSan/elasticSans/{elasticSanName}/volumegroups/{volumeGroupName}/volumes/{volumeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "elasticSanName": "elasticSanName",
      "volumeGroupName": "volumeGroupName",
      "volumeName": "name",
    },
    "knownApiVersions": [
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2025-09-01",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-01-01",
      "2022-12-01-preview",
      "2021-11-20-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties",
        "2023-01-01",
        null,
      ],
      [
        "properties.creationData",
        "2023-01-01",
        null,
      ],
      [
        "properties.creationData.createSource",
        "2023-01-01",
        null,
      ],
      [
        "properties.creationData.sourceId",
        "2023-01-01",
        null,
      ],
      [
        "properties.sizeGiB",
        "2023-01-01",
        null,
      ],
      [
        "properties.managedBy",
        "2023-01-01",
        null,
      ],
      [
        "properties.managedBy[].clientId",
        "2025-09-01",
        null,
      ],
      [
        "properties.managedBy[].version",
        "2025-09-01",
        null,
      ],
      [
        "properties.managedBy[].resourceIds",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SourceCreationDataInput = z.object({
  "createSource": z.string().describe(
    "This enumerates the possible sources of a volume creation. Known values: None, VolumeSnapshot, DiskSnapshot, Disk, DiskRestorePoint.",
  ).nullish(),
  "sourceId": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
});

const ManagedByResourcesInput = z.object({
  "clientId": z.string().describe(
    "ClientId of the application managing the resource",
  ).nullish(),
  "version": z.number().int().describe(
    "Version number to keep track of resources using the Volume",
  ).nullish(),
  "resourceIds": z.array(z.string()).describe(
    "ARM Resource IDs of the resources managing the volume",
  ).nullish(),
});

const SourceCreationDataCreate: z.ZodType = z.object({
  "createSource": z.string().nullish(),
  "sourceId": z.string().nullish(),
});

const ManagedByResourcesCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "version": z.number().int().nullish(),
  "resourceIds": z.array(z.string()).nullish(),
});

const VolumePropertiesCreate: z.ZodType = z.object({
  "creationData": SourceCreationDataCreate.nullish(),
  "sizeGiB": z.number().int().nullish(),
  "managedBy": z.array(ManagedByResourcesCreate).nullish(),
});

const ManagedByResourcesUpdate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "version": z.number().int().nullish(),
  "resourceIds": z.array(z.string()).nullish(),
});

const VolumeUpdatePropertiesUpdate: z.ZodType = z.object({
  "sizeGiB": z.number().int().nullish(),
  "managedBy": z.array(ManagedByResourcesUpdate).nullish(),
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

const SourceCreationData = z.looseObject({
  "createSource": z.string().describe(
    "This enumerates the possible sources of a volume creation.",
  ).nullish(),
  "sourceId": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
});

const IscsiTargetInfo = z.looseObject({
  "targetIqn": z.string().describe(
    'iSCSI Target IQN (iSCSI Qualified Name); example: "iqn.2005-03.org.iscsi:server".',
  ).nullish(),
  "targetPortalHostname": z.string().describe("iSCSI Target Portal Host Name")
    .nullish(),
  "targetPortalPort": z.number().int().describe("iSCSI Target Portal Port")
    .nullish(),
  "provisioningState": z.string().describe(
    "State of the operation on the resource.",
  ).nullish(),
  "status": z.string().describe("Operational status of the iSCSI Target.")
    .nullish(),
});

const ManagedByResources = z.looseObject({
  "clientId": z.string().describe(
    "ClientId of the application managing the resource",
  ).nullish(),
  "version": z.number().int().describe(
    "Version number to keep track of resources using the Volume",
  ).nullish(),
  "resourceIds": z.array(z.string()).describe(
    "ARM Resource IDs of the resources managing the volume",
  ).nullish(),
});

const VolumeProperties = z.looseObject({
  "volumeId": z.string().describe("Unique Id of the volume in GUID format")
    .nullish(),
  "creationData": SourceCreationData.describe(
    "State of the operation on the resource.",
  ).nullish(),
  "sizeGiB": z.number().int().describe("Volume size.").nullish(),
  "storageTarget": IscsiTargetInfo.describe("Storage target information")
    .nullish(),
  "managedBy": z.array(ManagedByResources).describe(
    "Information about Azure services owning the ElasticSan volume resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "State of the operation on the resource.",
  ).nullish(),
});

const Volume = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Volume.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": VolumeProperties.describe("Properties of Volume.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VolumePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": VolumeUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
    "Name of the elastic-san-volumegroup-volume (path parameter volumeName).",
  ).optional(),
  "properties": z.object({
    "creationData": SourceCreationDataInput.describe(
      "State of the operation on the resource.",
    ).nullish(),
    "sizeGiB": z.number().int().describe("Volume size.").nullish(),
    "managedBy": z.array(ManagedByResourcesInput).describe(
      "Information about Azure services owning the ElasticSan volume resource.",
    ).nullish(),
  }).describe("Properties of Volume.").nullish(),
});

/** Swamp extension model for Microsoft.ElasticSan/elasticSans/volumegroups/volumes. Registered at `@swamp/azure/elasticsan/elastic-san-volumegroup-volume`. */
export const model = {
  type: "@swamp/azure/elasticsan/elastic-san-volumegroup-volume",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, elasticSanName, volumeGroupName, name, properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: restoreVolume",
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
        "Microsoft.ElasticSan/elasticSans/volumegroups/volumes as last read from Azure",
      schema: Volume,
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
        "A elastic-san-volumegroup-volume found by list, named from its ARM ID",
      schema: Volume,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the elastic-san-volumegroup-volume, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an Volume.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the elastic-san-volumegroup-volume is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an Volume.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an Volume.",
      arguments: z.object({
        "x-ms-delete-snapshots": z.string().describe(
          "Optional, used to delete snapshots under volume. Allowed value are only true or false. Default value is false. Known values: true, false.",
        ).optional(),
        "x-ms-force-delete": z.string().describe(
          "Optional, used to delete volume if active sessions present. Allowed value are only true or false. Default value is false. Known values: true, false.",
        ).optional(),
        "deleteType": z.string().describe(
          "Optional. Specifies that the delete operation should be a permanent delete for the soft deleted volume. The value of deleteType can only be 'permanent'. Known values: permanent.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List elastic-san-volumegroup-volume resources; each is stored as an item named from its ARM ID. Operations: listByVolumeGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByVolumeGroup"]).default(
          "listByVolumeGroup",
        )
          .describe("Which list operation to call"),
        "x-ms-access-soft-deleted-resources": z.string().describe(
          "Optional, returns only soft deleted volumes if set to true. If set to false or if not specified, returns only active volumes. Known values: true, false.",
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
    "restoreVolume": {
      description:
        "Restore Soft Deleted Volumes. The volume name is obtained by using the API to list soft deleted volumes by volume group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreVolume"],
          "restoreVolume",
          args,
          true,
        ),
    },
  },
};
