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

// Auto-generated extension model for @swamp/azure/databoxedge/data-box-edge-device-share
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/shares.
 *
 * Represents a share on the  Data Box Edge/Gateway device.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/shares/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/shares/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/shares/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "list:listByDataBoxEdgeDevice": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/shares",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
  "refresh": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/shares/{name}/refresh",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataBoxEdge",
    "resourceType": "dataBoxEdgeDevices/shares",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/shares/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deviceName": "deviceName",
      "name": "name",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01-preview",
      "2021-02-01",
      "2020-12-01",
      "2020-09-01-preview",
      "2020-09-01",
      "2020-05-01-preview",
      "2019-08-01",
      "2019-07-01",
      "2019-03-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AzureContainerInfoInput = z.object({
  "storageAccountCredentialId": z.string().describe(
    "ID of the storage account credential used to access storage.",
  ),
  "containerName": z.string().describe(
    "Container name (Based on the data format specified, this represents the name of Azure Files/Page blob/Block blob).",
  ),
  "dataFormat": z.string().describe(
    "Storage format used for the file represented by the share. Known values: BlockBlob, PageBlob, AzureFile.",
  ),
});

const UserAccessRightInput = z.object({
  "userId": z.string().describe("User ID (already existing in the device)."),
  "accessType": z.string().describe(
    "Type of access to be allowed for the user. Known values: Change, Read, Custom.",
  ),
});

const ClientAccessRightInput = z.object({
  "client": z.string().describe("IP of the client."),
  "accessPermission": z.string().describe(
    "Type of access to be allowed for the client. Known values: NoAccess, ReadOnly, ReadWrite.",
  ),
});

const RefreshDetailsInput = z.object({
  "inProgressRefreshJobId": z.string().describe(
    "If a refresh job is currently in progress on this share or container, this field indicates the ARM resource ID of that job. The field is empty if no job is in progress.",
  ).nullish(),
  "lastCompletedRefreshJobTimeInUTC": z.string().describe(
    "Indicates the completed time for the last refresh job on this particular share or container, if any.This could be a failed job or a successful job.",
  ).nullish(),
  "errorManifestFile": z.string().describe(
    "Indicates the relative path of the error xml for the last refresh job on this particular share or container, if any. This could be a failed job or a successful job.",
  ).nullish(),
  "lastJob": z.string().describe(
    "Indicates the id of the last refresh job on this particular share or container,if any. This could be a failed job or a successful job.",
  ).nullish(),
});

const SharePropertiesInput = z.object({
  "description": z.string().describe("Description for the share.").nullish(),
  "shareStatus": z.string().describe(
    "Current status of the share. Known values: Offline, Unknown, OK, Updating, NeedsAttention.",
  ),
  "monitoringStatus": z.string().describe(
    "Current monitoring status of the share. Known values: Enabled, Disabled.",
  ),
  "azureContainerInfo": AzureContainerInfoInput.describe(
    "Azure container mapping for the share.",
  ).nullish(),
  "accessProtocol": z.string().describe(
    "Access protocol to be used by the share. Known values: SMB, NFS.",
  ),
  "userAccessRights": z.array(UserAccessRightInput).describe(
    "Mapping of users and corresponding access rights on the share (required for SMB protocol).",
  ).nullish(),
  "clientAccessRights": z.array(ClientAccessRightInput).describe(
    "List of IP addresses and corresponding access rights on the share(required for NFS protocol).",
  ).nullish(),
  "refreshDetails": RefreshDetailsInput.describe(
    "Details of the refresh job on this share.",
  ).nullish(),
  "dataPolicy": z.string().describe(
    "Data policy of the share. Known values: Cloud, Local.",
  ).nullish(),
});

const AzureContainerInfoCreate: z.ZodType = z.object({
  "storageAccountCredentialId": z.string().nullish(),
  "containerName": z.string().nullish(),
  "dataFormat": z.string().nullish(),
});

const UserAccessRightCreate: z.ZodType = z.object({
  "userId": z.string().nullish(),
  "accessType": z.string().nullish(),
});

const ClientAccessRightCreate: z.ZodType = z.object({
  "client": z.string().nullish(),
  "accessPermission": z.string().nullish(),
});

const RefreshDetailsCreate: z.ZodType = z.object({
  "inProgressRefreshJobId": z.string().nullish(),
  "lastCompletedRefreshJobTimeInUTC": z.string().nullish(),
  "errorManifestFile": z.string().nullish(),
  "lastJob": z.string().nullish(),
});

const SharePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "shareStatus": z.string().nullish(),
  "monitoringStatus": z.string().nullish(),
  "azureContainerInfo": AzureContainerInfoCreate.nullish(),
  "accessProtocol": z.string().nullish(),
  "userAccessRights": z.array(UserAccessRightCreate).nullish(),
  "clientAccessRights": z.array(ClientAccessRightCreate).nullish(),
  "refreshDetails": RefreshDetailsCreate.nullish(),
  "dataPolicy": z.string().nullish(),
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

const AzureContainerInfo = z.looseObject({
  "storageAccountCredentialId": z.string().describe(
    "ID of the storage account credential used to access storage.",
  ).nullish(),
  "containerName": z.string().describe(
    "Container name (Based on the data format specified, this represents the name of Azure Files/Page blob/Block blob).",
  ).nullish(),
  "dataFormat": z.string().describe(
    "Storage format used for the file represented by the share.",
  ).nullish(),
});

const UserAccessRight = z.looseObject({
  "userId": z.string().describe("User ID (already existing in the device).")
    .nullish(),
  "accessType": z.string().describe(
    "Type of access to be allowed for the user.",
  ).nullish(),
});

const ClientAccessRight = z.looseObject({
  "client": z.string().describe("IP of the client.").nullish(),
  "accessPermission": z.string().describe(
    "Type of access to be allowed for the client.",
  ).nullish(),
});

const RefreshDetails = z.looseObject({
  "inProgressRefreshJobId": z.string().describe(
    "If a refresh job is currently in progress on this share or container, this field indicates the ARM resource ID of that job. The field is empty if no job is in progress.",
  ).nullish(),
  "lastCompletedRefreshJobTimeInUTC": z.string().describe(
    "Indicates the completed time for the last refresh job on this particular share or container, if any.This could be a failed job or a successful job.",
  ).nullish(),
  "errorManifestFile": z.string().describe(
    "Indicates the relative path of the error xml for the last refresh job on this particular share or container, if any. This could be a failed job or a successful job.",
  ).nullish(),
  "lastJob": z.string().describe(
    "Indicates the id of the last refresh job on this particular share or container,if any. This could be a failed job or a successful job.",
  ).nullish(),
});

const MountPointMap = z.looseObject({
  "shareId": z.string().describe("ID of the share mounted to the role VM.")
    .nullish(),
  "roleId": z.string().describe("ID of the role to which share is mounted.")
    .nullish(),
  "mountPoint": z.string().describe("Mount point for the share.").nullish(),
  "mountType": z.string().describe("Mounting type.").nullish(),
  "roleType": z.string().describe("Role type.").nullish(),
});

const ShareProperties = z.looseObject({
  "description": z.string().describe("Description for the share.").nullish(),
  "shareStatus": z.string().describe("Current status of the share.").nullish(),
  "monitoringStatus": z.string().describe(
    "Current monitoring status of the share.",
  ).nullish(),
  "azureContainerInfo": AzureContainerInfo.describe(
    "Azure container mapping for the share.",
  ).nullish(),
  "accessProtocol": z.string().describe(
    "Access protocol to be used by the share.",
  ).nullish(),
  "userAccessRights": z.array(UserAccessRight).describe(
    "Mapping of users and corresponding access rights on the share (required for SMB protocol).",
  ).nullish(),
  "clientAccessRights": z.array(ClientAccessRight).describe(
    "List of IP addresses and corresponding access rights on the share(required for NFS protocol).",
  ).nullish(),
  "refreshDetails": RefreshDetails.describe(
    "Details of the refresh job on this share.",
  ).nullish(),
  "shareMappings": z.array(MountPointMap).describe(
    "Share mount point to the role.",
  ).nullish(),
  "dataPolicy": z.string().describe("Data policy of the share.").nullish(),
});

const Share = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The share name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ShareProperties.describe("The share properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SharePropertiesCreate.nullish(),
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
  "deviceName": z.string().describe("Path parameter deviceName.").optional(),
  "name": z.string().describe(
    "Name of the data-box-edge-device-share (path parameter name).",
  ).optional(),
  "properties": SharePropertiesInput.describe("The share properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/shares. Registered at `@swamp/azure/databoxedge/data-box-edge-device-share`. */
export const model = {
  type: "@swamp/azure/databoxedge/data-box-edge-device-share",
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
        "Microsoft.DataBoxEdge/dataBoxEdgeDevices/shares as last read from Azure",
      schema: Share,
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
        "A data-box-edge-device-share found by list, named from its ARM ID",
      schema: Share,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the data-box-edge-device-share, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a share by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-box-edge-device-share is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the share on the Data Box Edge/Data Box Gateway device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-box-edge-device-share resources; each is stored as an item named from its ARM ID. Operations: listByDataBoxEdgeDevice.",
      arguments: z.object({
        listOperation: z.enum(["listByDataBoxEdgeDevice"]).default(
          "listByDataBoxEdgeDevice",
        )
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
    "refresh": {
      description: "Refreshes the share metadata with the data from the cloud.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["refresh"], "refresh", args, true),
    },
  },
};
