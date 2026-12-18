// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/kubernetesruntime/storage-class
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KubernetesRuntime/storageClasses.
 *
 * A StorageClass resource for an Arc connected cluster (Microsoft.Kubernetes/connectedClusters)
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{resourceUri}/providers/Microsoft.KubernetesRuntime/storageClasses/{storageClassName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01",
      "2023-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.KubernetesRuntime/storageClasses/{storageClassName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01",
      "2023-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{resourceUri}/providers/Microsoft.KubernetesRuntime/storageClasses/{storageClassName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01",
      "2023-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.KubernetesRuntime/storageClasses/{storageClassName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-03-01",
      "2023-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.KubernetesRuntime/storageClasses",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-01",
      "2023-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.KubernetesRuntime",
    "resourceType": "storageClasses",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.KubernetesRuntime/storageClasses/{storageClassName}",
    "pathParams": {
      "resourceUri": "resourceUri",
      "storageClassName": "name",
    },
    "knownApiVersions": [
      "2024-03-01",
      "2023-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const StorageClassTypePropertiesInput = z.looseObject({
  "type": z.string().describe(
    "Type of the storage class. Known values: Native, RWX, Blob, NFS, SMB.",
  ),
});

const StorageClassPropertiesInput = z.object({
  "allowVolumeExpansion": z.string().describe(
    "Volume can be expanded or not Known values: Allow, Disallow.",
  ).nullish(),
  "mountOptions": z.array(z.string()).describe("Additional mount options")
    .nullish(),
  "provisioner": z.string().describe(
    "Provisioner name Set at create; cannot change.",
  ).nullish(),
  "volumeBindingMode": z.string().describe(
    "Binding mode of volumes: Immediate, WaitForFirstConsumer Known values: Immediate, WaitForFirstConsumer. Set at create; cannot change.",
  ).nullish(),
  "accessModes": z.array(z.string()).describe(
    "The access mode: [ReadWriteOnce, ReadWriteMany] or [ReadWriteOnce]",
  ).nullish(),
  "dataResilience": z.string().describe(
    "Allow single data node failure Known values: NotDataResilient, DataResilient.",
  ).nullish(),
  "failoverSpeed": z.string().describe(
    "Failover speed: NA, Slow, Fast Known values: NotAvailable, Slow, Fast, Super.",
  ).nullish(),
  "limitations": z.array(z.string()).describe(
    "Limitations of the storage class",
  ).nullish(),
  "performance": z.string().describe(
    "Performance tier Known values: Undefined, Basic, Standard, Premium, Ultra.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Selection priority when multiple storage classes meet the criteria. 0: Highest, -1: Never use",
  ).nullish(),
  "typeProperties": StorageClassTypePropertiesInput.describe(
    "Properties of the StorageClass Set at create; cannot change.",
  ),
});

const NativeStorageClassTypePropertiesCreate: z.ZodType = z.object({
  "type": z.literal("Native"),
});

const RwxStorageClassTypePropertiesCreate: z.ZodType = z.object({
  "type": z.literal("RWX"),
  "backingStorageClassName": z.string().nullish(),
});

const BlobStorageClassTypePropertiesCreate: z.ZodType = z.object({
  "type": z.literal("Blob"),
  "azureStorageAccountName": z.string().nullish(),
  "azureStorageAccountKey": z.string().nullish(),
});

const NfsStorageClassTypePropertiesCreate: z.ZodType = z.object({
  "type": z.literal("NFS"),
  "server": z.string().nullish(),
  "share": z.string().nullish(),
  "subDir": z.string().nullish(),
  "mountPermissions": z.string().nullish(),
  "onDelete": z.string().nullish(),
});

const SmbStorageClassTypePropertiesCreate: z.ZodType = z.object({
  "type": z.literal("SMB"),
  "source": z.string().nullish(),
  "subDir": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "domain": z.string().nullish(),
});

const StorageClassTypePropertiesCreate: z.ZodType = z.union([
  NativeStorageClassTypePropertiesCreate,
  RwxStorageClassTypePropertiesCreate,
  BlobStorageClassTypePropertiesCreate,
  NfsStorageClassTypePropertiesCreate,
  SmbStorageClassTypePropertiesCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const StorageClassPropertiesCreate: z.ZodType = z.object({
  "allowVolumeExpansion": z.string().nullish(),
  "mountOptions": z.array(z.string()).nullish(),
  "provisioner": z.string().nullish(),
  "volumeBindingMode": z.string().nullish(),
  "accessModes": z.array(z.string()).nullish(),
  "dataResilience": z.string().nullish(),
  "failoverSpeed": z.string().nullish(),
  "limitations": z.array(z.string()).nullish(),
  "performance": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "typeProperties": StorageClassTypePropertiesCreate.nullish(),
});

const StorageClassTypePropertiesUpdateUpdate: z.ZodType = z.object({
  "backingStorageClassName": z.string().nullish(),
  "azureStorageAccountName": z.string().nullish(),
  "azureStorageAccountKey": z.string().nullish(),
  "server": z.string().nullish(),
  "share": z.string().nullish(),
  "subDir": z.string().nullish(),
  "mountPermissions": z.string().nullish(),
  "onDelete": z.string().nullish(),
  "source": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "domain": z.string().nullish(),
});

const StorageClassPropertiesUpdateUpdate: z.ZodType = z.object({
  "allowVolumeExpansion": z.string().nullish(),
  "mountOptions": z.array(z.string()).nullish(),
  "accessModes": z.array(z.string()).nullish(),
  "dataResilience": z.string().nullish(),
  "failoverSpeed": z.string().nullish(),
  "limitations": z.array(z.string()).nullish(),
  "performance": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "typeProperties": StorageClassTypePropertiesUpdateUpdate.nullish(),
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

const StorageClassTypeProperties = z.looseObject({
  "type": z.string().describe("Type of the storage class.").nullish(),
});

const StorageClassProperties = z.looseObject({
  "allowVolumeExpansion": z.string().describe("Volume can be expanded or not")
    .nullish(),
  "mountOptions": z.array(z.string()).describe("Additional mount options")
    .nullish(),
  "provisioner": z.string().describe("Provisioner name").nullish(),
  "volumeBindingMode": z.string().describe(
    "Binding mode of volumes: Immediate, WaitForFirstConsumer",
  ).nullish(),
  "accessModes": z.array(z.string()).describe(
    "The access mode: [ReadWriteOnce, ReadWriteMany] or [ReadWriteOnce]",
  ).nullish(),
  "dataResilience": z.string().describe("Allow single data node failure")
    .nullish(),
  "failoverSpeed": z.string().describe("Failover speed: NA, Slow, Fast")
    .nullish(),
  "limitations": z.array(z.string()).describe(
    "Limitations of the storage class",
  ).nullish(),
  "performance": z.string().describe("Performance tier").nullish(),
  "priority": z.number().int().describe(
    "Selection priority when multiple storage classes meet the criteria. 0: Highest, -1: Never use",
  ).nullish(),
  "typeProperties": StorageClassTypeProperties.describe(
    "Properties of the StorageClass",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("Resource provision state").nullish(),
});

const StorageClassResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the the storage class").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": StorageClassProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": StorageClassPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": StorageClassPropertiesUpdateUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "resourceUri": z.string().describe(
    "Resource ID this storage-class applies to (path parameter resourceUri).",
  ).optional(),
  "name": z.string().describe(
    "Name of the storage-class (path parameter storageClassName).",
  ).optional(),
  "properties": z.object({
    "allowVolumeExpansion": z.string().describe(
      "Volume can be expanded or not Known values: Allow, Disallow.",
    ).nullish(),
    "mountOptions": z.array(z.string()).describe("Additional mount options")
      .nullish(),
    "provisioner": z.string().describe(
      "Provisioner name Set at create; cannot change.",
    ).nullish(),
    "volumeBindingMode": z.string().describe(
      "Binding mode of volumes: Immediate, WaitForFirstConsumer Known values: Immediate, WaitForFirstConsumer. Set at create; cannot change.",
    ).nullish(),
    "accessModes": z.array(z.string()).describe(
      "The access mode: [ReadWriteOnce, ReadWriteMany] or [ReadWriteOnce]",
    ).nullish(),
    "dataResilience": z.string().describe(
      "Allow single data node failure Known values: NotDataResilient, DataResilient.",
    ).nullish(),
    "failoverSpeed": z.string().describe(
      "Failover speed: NA, Slow, Fast Known values: NotAvailable, Slow, Fast, Super.",
    ).nullish(),
    "limitations": z.array(z.string()).describe(
      "Limitations of the storage class",
    ).nullish(),
    "performance": z.string().describe(
      "Performance tier Known values: Undefined, Basic, Standard, Premium, Ultra.",
    ).nullish(),
    "priority": z.number().int().describe(
      "Selection priority when multiple storage classes meet the criteria. 0: Highest, -1: Never use",
    ).nullish(),
    "typeProperties": z.looseObject({
      "type": z.union([
        z.string(),
        z.literal("Native"),
        z.literal("RWX"),
        z.literal("Blob"),
        z.literal("NFS"),
        z.literal("SMB"),
      ]).describe(
        "Type of the storage class. Known values: Native, RWX, Blob, NFS, SMB.",
      ).nullish(),
      "backingStorageClassName": z.string().describe(
        "The backing storageclass used to create new storageclass",
      ).nullish(),
      "azureStorageAccountName": z.string().describe(
        "Azure Storage Account Name",
      ).nullish(),
      "azureStorageAccountKey": z.string().meta({ sensitive: true }).describe(
        "Azure Storage Account Key",
      ).nullish(),
      "server": z.string().describe("NFS Server").nullish(),
      "share": z.string().describe("NFS share").nullish(),
      "subDir": z.string().describe(
        "Sub directory under share. If the sub directory doesn't exist, driver will create it",
      ).nullish(),
      "mountPermissions": z.string().describe(
        "Mounted folder permissions. Default is 0. If set as non-zero, driver will perform `chmod` after mount",
      ).nullish(),
      "onDelete": z.string().describe(
        "The action to take when a NFS volume is deleted. Default is Delete Known values: Delete, Retain.",
      ).nullish(),
      "source": z.string().describe("SMB Source").nullish(),
      "username": z.string().describe("Server username").nullish(),
      "password": z.string().meta({ sensitive: true }).describe(
        "Server password",
      ).nullish(),
      "domain": z.string().describe("Server domain").nullish(),
    }).describe("Properties of the StorageClass Set at create; cannot change.")
      .nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.KubernetesRuntime/storageClasses. Registered at `@swamp/azure/kubernetesruntime/storage-class`. */
export const model = {
  type: "@swamp/azure/kubernetesruntime/storage-class",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.KubernetesRuntime/storageClasses as last read from Azure",
      schema: StorageClassResource,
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
      description: "A storage-class found by list, named from its ARM ID",
      schema: StorageClassResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-class, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a StorageClassResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-class is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a StorageClassResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a StorageClassResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-class resources; each is stored as an item named from its ARM ID. Operations: list.",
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
