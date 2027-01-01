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

// Auto-generated extension model for @swamp/azure/azurestackhci/cluster-volume
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/clusters/volumes.
 *
 * Cluster Volume resource representing a storage volume on a Cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/volumes/{volumeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
      "2026-10-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/volumes/{volumeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
      "2026-10-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/volumes/{volumeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
      "2026-10-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/volumes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
      "2026-10-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "clusters/volumes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/volumes/{volumeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "volumeName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
      "2026-10-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2026-02-01",
        null,
      ],
      [
        "properties.configuration",
        "2026-02-01",
        null,
      ],
      [
        "properties.configuration.placementMode",
        "2026-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ClusterVolumeConfigurationInput = z.object({
  "placementMode": z.string().describe(
    "Placement mode for the volume. Known values: infrastructure, auto, manual, reserved.",
  ).nullish(),
});

const ClusterVolumePropertiesInput = z.object({
  "configuration": ClusterVolumeConfigurationInput.describe(
    "The authoritative desired configuration for the cluster volume. Contains only the properties that can be set by the caller.",
  ).nullish(),
});

const ClusterVolumeConfigurationCreate: z.ZodType = z.object({
  "placementMode": z.string().nullish(),
});

const ClusterVolumePropertiesCreate: z.ZodType = z.object({
  "configuration": ClusterVolumeConfigurationCreate.nullish(),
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

const ClusterVolumeConfiguration = z.looseObject({
  "placementMode": z.string().describe("Placement mode for the volume.")
    .nullish(),
});

const ClusterVolumeReportedProperties = z.looseObject({
  "id": z.string().describe(
    "Volume GUID. Primary identifier for the cluster volume.",
  ).nullish(),
  "name": z.string().describe("User-visible volume label.").nullish(),
  "path": z.string().describe(
    "Cluster volume mount path. This can be a CSV path or device path depending on the backing storage.",
  ).nullish(),
  "volumeId": z.string().describe(
    "Volume GUID. Primary identifier for the cluster volume.",
  ).nullish(),
  "clusterResourceId": z.string().describe(
    "Cluster resource GUID for a PDR-backed volume when applicable.",
  ).nullish(),
  "statusCategory": z.string().describe(
    "Health roll-up reported by Windows Health Service.",
  ).nullish(),
  "status": z.array(z.number().int()).describe(
    "Operational status codes for the volume.",
  ).nullish(),
  "sizeInBytes": z.number().int().describe(
    "Total cluster volume size in bytes.",
  ).nullish(),
  "sizeRemainingInBytes": z.number().int().describe("Free space in bytes.")
    .nullish(),
  "fileSystem": z.string().describe(
    "Filesystem type (NTFS, ReFS, CSVFS_NTFS, CSVFS_ReFS).",
  ).nullish(),
  "resiliency": z.string().describe("Volume resiliency type.").nullish(),
  "media": z.string().describe("Dominant media type for the volume.").nullish(),
  "faultDomainAwareness": z.string().describe(
    "Fault domain level for placement.",
  ).nullish(),
  "provisioningType": z.string().describe("Provisioning mode for the volume.")
    .nullish(),
  "placementMode": z.string().describe("Placement mode for the volume.")
    .nullish(),
  "storagePoolName": z.string().describe("Name of the containing storage pool.")
    .nullish(),
  "server": z.string().describe(
    "Current owner node for the cluster volume when applicable.",
  ).nullish(),
  "isDedupEnabled": z.boolean().describe(
    "Whether data deduplication is enabled.",
  ).nullish(),
  "isEncrypted": z.boolean().describe(
    "Whether BitLocker encryption is enabled.",
  ).nullish(),
  "isIntegrityEnabled": z.boolean().describe(
    "Whether ReFS integrity streams are enabled.",
  ).nullish(),
});

const ClusterVolumeProperties = z.looseObject({
  "configuration": ClusterVolumeConfiguration.describe(
    "The authoritative desired configuration for the cluster volume. Contains only the properties that can be set by the caller.",
  ).nullish(),
  "reportedProperties": ClusterVolumeReportedProperties.describe(
    "The actual state of the cluster volume as reported by the cluster.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the cluster volume resource.",
  ).nullish(),
});

const ClusterVolume = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ClusterVolume").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ClusterVolumeProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ClusterVolumePropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-volume (path parameter volumeName).",
  ).optional(),
  "properties": ClusterVolumePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/clusters/volumes. Registered at `@swamp/azure/azurestackhci/cluster-volume`. */
export const model = {
  type: "@swamp/azure/azurestackhci/cluster-volume",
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
        "Microsoft.AzureStackHCI/clusters/volumes as last read from Azure",
      schema: ClusterVolume,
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
      description: "A cluster-volume found by list, named from its ARM ID",
      schema: ClusterVolume,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-volume, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a specific volume on a Cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-volume is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a volume from a Cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-volume resources; each is stored as an item named from its ARM ID. Operations: list.",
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
