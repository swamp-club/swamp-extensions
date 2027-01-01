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

// Auto-generated extension model for @swamp/azure/storagepool/disk-pool-iscsi-target
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StoragePool/diskPools/iscsiTargets.
 *
 * Get an iSCSI Target.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}/iscsiTargets/{iscsiTargetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}/iscsiTargets/{iscsiTargetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}/iscsiTargets/{iscsiTargetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}/iscsiTargets/{iscsiTargetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
  },
  "list:listByDiskPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}/iscsiTargets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StoragePool",
    "resourceType": "diskPools/iscsiTargets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StoragePool/diskPools/{diskPoolName}/iscsiTargets/{iscsiTargetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "diskPoolName": "diskPoolName",
      "iscsiTargetName": "name",
    },
    "knownApiVersions": [
      "2021-08-01",
      "2021-04-01-preview",
      "2020-03-15-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2021-08-01",
        null,
      ],
      [
        "properties.aclMode",
        "2021-08-01",
        null,
      ],
      [
        "properties.targetIqn",
        "2021-08-01",
        null,
      ],
      [
        "properties.staticAcls",
        "2021-08-01",
        null,
      ],
      [
        "properties.staticAcls[].initiatorIqn",
        "2021-08-01",
        null,
      ],
      [
        "properties.staticAcls[].mappedLuns",
        "2021-08-01",
        null,
      ],
      [
        "properties.luns",
        "2021-08-01",
        null,
      ],
      [
        "properties.luns[].name",
        "2021-08-01",
        null,
      ],
      [
        "properties.luns[].managedDiskAzureResourceId",
        "2021-08-01",
        null,
      ],
      [
        "managedBy",
        "2021-08-01",
        null,
      ],
      [
        "managedByExtended",
        "2021-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AclInput = z.object({
  "initiatorIqn": z.string().describe(
    'iSCSI initiator IQN (iSCSI Qualified Name); example: "iqn.2005-03.org.iscsi:client".',
  ),
  "mappedLuns": z.array(z.string()).describe(
    "List of LUN names mapped to the ACL.",
  ),
});

const IscsiLunInput = z.object({
  "name": z.string().describe(
    'User defined name for iSCSI LUN; example: "lun0"',
  ),
  "managedDiskAzureResourceId": z.string().describe(
    "Azure Resource ID of the Managed Disk.",
  ),
});

const AclCreate: z.ZodType = z.object({
  "initiatorIqn": z.string().nullish(),
  "mappedLuns": z.array(z.string()).nullish(),
});

const IscsiLunCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "managedDiskAzureResourceId": z.string().nullish(),
});

const IscsiTargetCreatePropertiesCreate: z.ZodType = z.object({
  "aclMode": z.string().nullish(),
  "targetIqn": z.string().nullish(),
  "staticAcls": z.array(AclCreate).nullish(),
  "luns": z.array(IscsiLunCreate).nullish(),
});

const AclUpdate: z.ZodType = z.object({
  "initiatorIqn": z.string().nullish(),
  "mappedLuns": z.array(z.string()).nullish(),
});

const IscsiLunUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "managedDiskAzureResourceId": z.string().nullish(),
});

const IscsiTargetUpdatePropertiesUpdate: z.ZodType = z.object({
  "staticAcls": z.array(AclUpdate).nullish(),
  "luns": z.array(IscsiLunUpdate).nullish(),
});

const Acl = z.looseObject({
  "initiatorIqn": z.string().describe(
    'iSCSI initiator IQN (iSCSI Qualified Name); example: "iqn.2005-03.org.iscsi:client".',
  ).nullish(),
  "mappedLuns": z.array(z.string()).describe(
    "List of LUN names mapped to the ACL.",
  ).nullish(),
});

const IscsiLun = z.looseObject({
  "name": z.string().describe(
    'User defined name for iSCSI LUN; example: "lun0"',
  ).nullish(),
  "managedDiskAzureResourceId": z.string().describe(
    "Azure Resource ID of the Managed Disk.",
  ).nullish(),
  "lun": z.number().int().describe(
    "Specifies the Logical Unit Number of the iSCSI LUN.",
  ).nullish(),
});

const IscsiTargetProperties = z.looseObject({
  "aclMode": z.string().describe("Mode for Target connectivity.").nullish(),
  "staticAcls": z.array(Acl).describe(
    "Access Control List (ACL) for an iSCSI Target; defines LUN masking policy",
  ).nullish(),
  "luns": z.array(IscsiLun).describe(
    "List of LUNs to be exposed through iSCSI Target.",
  ).nullish(),
  "targetIqn": z.string().describe(
    'iSCSI Target IQN (iSCSI Qualified Name); example: "iqn.2005-03.org.iscsi:server".',
  ).nullish(),
  "provisioningState": z.string().describe(
    "State of the operation on the resource.",
  ).nullish(),
  "status": z.string().describe("Operational status of the iSCSI Target.")
    .nullish(),
  "endpoints": z.array(z.string()).describe(
    "List of private IPv4 addresses to connect to the iSCSI Target.",
  ).nullish(),
  "port": z.number().int().describe(
    "The port used by iSCSI Target portal group.",
  ).nullish(),
  "sessions": z.array(z.string()).describe(
    "List of identifiers for active sessions on the iSCSI target",
  ).nullish(),
});

const SystemMetadata = z.looseObject({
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
    "The type of identity that last modified the resource.",
  ).nullish(),
});

const IscsiTarget = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Compute/virtualMachines or Microsoft.Storage/storageAccounts.",
  ).nullish(),
  "properties": IscsiTargetProperties.describe(
    "Properties for iSCSI Target operations.",
  ).nullish(),
  "systemData": SystemMetadata.describe("Resource metadata required by ARM RPC")
    .nullish(),
  "managedBy": z.string().describe(
    "Azure resource id. Indicates if this resource is managed by another Azure resource.",
  ).nullish(),
  "managedByExtended": z.array(z.string()).describe(
    "List of Azure resource ids that manage this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": IscsiTargetCreatePropertiesCreate.nullish(),
  "managedBy": z.string().nullish(),
  "managedByExtended": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": IscsiTargetUpdatePropertiesUpdate.nullish(),
  "managedBy": z.string().nullish(),
  "managedByExtended": z.array(z.string()).nullish(),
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
  "diskPoolName": z.string().describe("Path parameter diskPoolName.")
    .optional(),
  "name": z.string().describe(
    "Name of the disk-pool-iscsi-target (path parameter iscsiTargetName).",
  ).optional(),
  "properties": z.object({
    "aclMode": z.string().describe(
      "Mode for Target connectivity. Known values: Dynamic, Static.",
    ).nullish(),
    "targetIqn": z.string().describe(
      'iSCSI Target IQN (iSCSI Qualified Name); example: "iqn.2005-03.org.iscsi:server".',
    ).nullish(),
    "staticAcls": z.array(AclInput).describe(
      "Access Control List (ACL) for an iSCSI Target; defines LUN masking policy",
    ).nullish(),
    "luns": z.array(IscsiLunInput).describe(
      "List of LUNs to be exposed through iSCSI Target.",
    ).nullish(),
  }).describe("Properties for iSCSI Target create request.").nullish(),
  "managedBy": z.string().describe(
    "Azure resource id. Indicates if this resource is managed by another Azure resource.",
  ).nullish(),
  "managedByExtended": z.array(z.string()).describe(
    "List of Azure resource ids that manage this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.StoragePool/diskPools/iscsiTargets. Registered at `@swamp/azure/storagepool/disk-pool-iscsi-target`. */
export const model = {
  type: "@swamp/azure/storagepool/disk-pool-iscsi-target",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, diskPoolName, name, properties, managedBy, managedByExtended",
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
        "Microsoft.StoragePool/diskPools/iscsiTargets as last read from Azure",
      schema: IscsiTarget,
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
        "A disk-pool-iscsi-target found by list, named from its ARM ID",
      schema: IscsiTarget,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the disk-pool-iscsi-target, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an iSCSI Target.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the disk-pool-iscsi-target is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an iSCSI Target.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an iSCSI Target.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List disk-pool-iscsi-target resources; each is stored as an item named from its ARM ID. Operations: listByDiskPool.",
      arguments: z.object({
        listOperation: z.enum(["listByDiskPool"]).default("listByDiskPool")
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
