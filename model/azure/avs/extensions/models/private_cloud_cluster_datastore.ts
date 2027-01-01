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

// Auto-generated extension model for @swamp/azure/avs/private-cloud-cluster-datastore
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AVS/privateClouds/clusters/datastores.
 *
 * A datastore resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/clusters/{clusterName}/datastores/{datastoreName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/clusters/{clusterName}/datastores/{datastoreName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/clusters/{clusterName}/datastores/{datastoreName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/clusters/{clusterName}/datastores",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AVS",
    "resourceType": "privateClouds/clusters/datastores",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/clusters/{clusterName}/datastores/{datastoreName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "privateCloudName": "privateCloudName",
      "clusterName": "clusterName",
      "datastoreName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-09-01",
        null,
      ],
      [
        "properties",
        "2021-06-01",
        null,
      ],
      [
        "properties.netAppVolume",
        "2021-06-01",
        null,
      ],
      [
        "properties.netAppVolume.id",
        "2021-06-01",
        null,
      ],
      [
        "properties.diskPoolVolume",
        "2021-06-01",
        null,
      ],
      [
        "properties.diskPoolVolume.targetId",
        "2021-06-01",
        null,
      ],
      [
        "properties.diskPoolVolume.lunName",
        "2021-06-01",
        null,
      ],
      [
        "properties.diskPoolVolume.mountOption",
        "2021-06-01",
        null,
      ],
      [
        "properties.elasticSanVolume",
        "2023-09-01",
        null,
      ],
      [
        "properties.elasticSanVolume.targetId",
        "2023-09-01",
        null,
      ],
      [
        "properties.pureStorageVolume",
        "2024-09-01",
        null,
      ],
      [
        "properties.pureStorageVolume.storagePoolId",
        "2023-09-01",
        null,
      ],
      [
        "properties.pureStorageVolume.sizeGb",
        "2023-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NetAppVolumeInput = z.object({
  "id": z.string().describe("Azure resource ID of the NetApp volume"),
});

const DiskPoolVolumeInput = z.object({
  "targetId": z.string().describe("Azure resource ID of the iSCSI target"),
  "lunName": z.string().describe("Name of the LUN to be used for datastore"),
  "mountOption": z.string().describe(
    "Mode that describes whether the LUN has to be mounted as a datastore or\nattached as a LUN Known values: MOUNT, ATTACH.",
  ).nullish(),
});

const ElasticSanVolumeInput = z.object({
  "targetId": z.string().describe(
    "Azure resource ID of the Elastic SAN Volume",
  ),
});

const PureStorageVolumeInput = z.object({
  "storagePoolId": z.string().describe(
    "Azure resource ID of the Pure Storage Pool",
  ),
  "sizeGb": z.number().int().describe(
    "Volume size to be used to create a Virtual Volumes (vVols) datastore",
  ),
});

const DatastorePropertiesInput = z.object({
  "netAppVolume": NetAppVolumeInput.describe("An Azure NetApp Files volume")
    .nullish(),
  "diskPoolVolume": DiskPoolVolumeInput.describe("An iSCSI volume").nullish(),
  "elasticSanVolume": ElasticSanVolumeInput.describe("An Elastic SAN volume")
    .nullish(),
  "pureStorageVolume": PureStorageVolumeInput.describe("A Pure Storage volume")
    .nullish(),
});

const NetAppVolumeCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DiskPoolVolumeCreate: z.ZodType = z.object({
  "targetId": z.string().nullish(),
  "lunName": z.string().nullish(),
  "mountOption": z.string().nullish(),
});

const ElasticSanVolumeCreate: z.ZodType = z.object({
  "targetId": z.string().nullish(),
});

const PureStorageVolumeCreate: z.ZodType = z.object({
  "storagePoolId": z.string().nullish(),
  "sizeGb": z.number().int().nullish(),
});

const DatastorePropertiesCreate: z.ZodType = z.object({
  "netAppVolume": NetAppVolumeCreate.nullish(),
  "diskPoolVolume": DiskPoolVolumeCreate.nullish(),
  "elasticSanVolume": ElasticSanVolumeCreate.nullish(),
  "pureStorageVolume": PureStorageVolumeCreate.nullish(),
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

const NetAppVolume = z.looseObject({
  "id": z.string().describe("Azure resource ID of the NetApp volume").nullish(),
});

const DiskPoolVolume = z.looseObject({
  "targetId": z.string().describe("Azure resource ID of the iSCSI target")
    .nullish(),
  "lunName": z.string().describe("Name of the LUN to be used for datastore")
    .nullish(),
  "mountOption": z.string().describe(
    "Mode that describes whether the LUN has to be mounted as a datastore or\nattached as a LUN",
  ).nullish(),
  "path": z.string().describe("Device path").nullish(),
});

const ElasticSanVolume = z.looseObject({
  "targetId": z.string().describe("Azure resource ID of the Elastic SAN Volume")
    .nullish(),
});

const PureStorageVolume = z.looseObject({
  "storagePoolId": z.string().describe(
    "Azure resource ID of the Pure Storage Pool",
  ).nullish(),
  "sizeGb": z.number().int().describe(
    "Volume size to be used to create a Virtual Volumes (vVols) datastore",
  ).nullish(),
});

const DatastoreProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Cancelled"),
    z.literal("Pending"),
    z.literal("Creating"),
    z.literal("Updating"),
    z.literal("Deleting"),
  ]).describe("The state of the datastore provisioning").nullish(),
  "netAppVolume": NetAppVolume.describe("An Azure NetApp Files volume")
    .nullish(),
  "diskPoolVolume": DiskPoolVolume.describe("An iSCSI volume").nullish(),
  "elasticSanVolume": ElasticSanVolume.describe("An Elastic SAN volume")
    .nullish(),
  "pureStorageVolume": PureStorageVolume.describe("A Pure Storage volume")
    .nullish(),
  "status": z.string().describe("The operational status of the datastore")
    .nullish(),
});

const Datastore = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the datastore").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DatastoreProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DatastorePropertiesCreate.nullish(),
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
  "privateCloudName": z.string().describe("Path parameter privateCloudName.")
    .optional(),
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the private-cloud-cluster-datastore (path parameter datastoreName).",
  ).optional(),
  "properties": DatastorePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AVS/privateClouds/clusters/datastores. Registered at `@swamp/azure/avs/private-cloud-cluster-datastore`. */
export const model = {
  type: "@swamp/azure/avs/private-cloud-cluster-datastore",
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
        "Microsoft.AVS/privateClouds/clusters/datastores as last read from Azure",
      schema: Datastore,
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
        "A private-cloud-cluster-datastore found by list, named from its ARM ID",
      schema: Datastore,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-cloud-cluster-datastore, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Datastore",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-cloud-cluster-datastore is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Datastore",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List private-cloud-cluster-datastore resources; each is stored as an item named from its ARM ID. Operations: list.",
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
