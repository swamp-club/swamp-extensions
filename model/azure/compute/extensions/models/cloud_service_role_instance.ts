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

// Auto-generated extension model for @swamp/azure/compute/cloud-service-role-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/cloudServices/roleInstances.
 *
 * Gets a role instance from a cloud service.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/roleInstances/{roleInstanceName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/roleInstances/{roleInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/roleInstances",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "getInstanceView": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/roleInstances/{roleInstanceName}/instanceView",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "rebuild": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/roleInstances/{roleInstanceName}/rebuild",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "reimage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/roleInstances/{roleInstanceName}/reimage",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "getRemoteDesktopFile": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/roleInstances/{roleInstanceName}/remoteDesktopFile",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/roleInstances/{roleInstanceName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "cloudServices/roleInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/cloudServices/{cloudServiceName}/roleInstances/{roleInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudServiceName": "cloudServiceName",
      "roleInstanceName": "name",
    },
    "knownApiVersions": [
      "2024-11-04",
      "2022-09-04",
      "2022-04-04",
      "2021-03-01",
      "2020-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const InstanceSku = z.looseObject({
  "name": z.string().describe("The sku name.").nullish(),
  "tier": z.string().describe("The tier of the cloud service role instance.")
    .nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const RoleInstanceNetworkProfile = z.looseObject({
  "networkInterfaces": z.array(SubResource).describe(
    "Specifies the list of resource Ids for the network interfaces associated with the role instance.",
  ).nullish(),
});

const ResourceInstanceViewStatus = z.looseObject({
  "code": z.string().describe("The status code.").nullish(),
  "displayStatus": z.string().describe(
    "The short localizable label for the status.",
  ).nullish(),
  "message": z.string().describe(
    "The detailed status message, including for alerts and error messages.",
  ).nullish(),
  "time": z.string().describe("The time of the status.").nullish(),
  "level": z.string().describe("The level code.").nullish(),
});

const RoleInstanceInstanceView = z.looseObject({
  "platformUpdateDomain": z.number().int().describe("The Update Domain.")
    .nullish(),
  "platformFaultDomain": z.number().int().describe("The Fault Domain.")
    .nullish(),
  "privateId": z.string().describe(
    "Specifies a unique identifier generated internally for the cloud service associated with this role instance. <br /><br /> NOTE: If you are using Azure Diagnostics extension, this property can be used as 'DeploymentId' for querying details.",
  ).nullish(),
  "statuses": z.array(ResourceInstanceViewStatus).nullish(),
});

const RoleInstanceProperties = z.looseObject({
  "networkProfile": RoleInstanceNetworkProfile.describe(
    "Describes the network profile for the role instance.",
  ).nullish(),
  "instanceView": RoleInstanceInstanceView.describe(
    "The instance view of the role instance.",
  ).nullish(),
});

const RoleInstance = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "type": z.string().describe("Resource Type.").nullish(),
  "location": z.string().describe("Resource Location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "sku": InstanceSku.describe("The role instance SKU.").nullish(),
  "properties": RoleInstanceProperties.describe("Role instance properties.")
    .nullish(),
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
  "cloudServiceName": z.string().describe("Path parameter cloudServiceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the cloud-service-role-instance (path parameter roleInstanceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Compute/cloudServices/roleInstances. Registered at `@swamp/azure/compute/cloud-service-role-instance`. */
export const model = {
  type: "@swamp/azure/compute/cloud-service-role-instance",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, cloudServiceName, name",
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
        "Microsoft.Compute/cloudServices/roleInstances as last read from Azure",
      schema: RoleInstance,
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
        "A cloud-service-role-instance found by list, named from its ARM ID",
      schema: RoleInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a role instance from a cloud service.",
      arguments: z.object({
        "$expand": z.enum(["instanceView", "userData"]).describe(
          "The expand expression to apply to the operation. 'UserData' is not supported for cloud services.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-service-role-instance is gone.",
      arguments: z.object({
        "$expand": z.enum(["instanceView", "userData"]).describe(
          "The expand expression to apply to the operation. 'UserData' is not supported for cloud services.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a role instance from a cloud service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-service-role-instance resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.enum(["instanceView", "userData"]).describe(
          "The expand expression to apply to the operation. 'UserData' is not supported for cloud services.",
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
    "getInstanceView": {
      description:
        "Retrieves information about the run-time state of a role instance in a cloud service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getInstanceView"],
          "getInstanceView",
          args,
          false,
        ),
    },
    "rebuild": {
      description:
        "The Rebuild Role Instance asynchronous operation reinstalls the operating system on instances of web roles or worker roles and initializes the storage resources that are used by them. If you do not want to initialize storage resources, you can use Reimage Role Instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["rebuild"], "rebuild", args, true),
    },
    "reimage": {
      description:
        "The Reimage Role Instance asynchronous operation reinstalls the operating system on instances of web roles or worker roles.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reimage"], "reimage", args, true),
    },
    "getRemoteDesktopFile": {
      description:
        "Gets a remote desktop file for a role instance in a cloud service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getRemoteDesktopFile"],
          "getRemoteDesktopFile",
          args,
          false,
        ),
    },
    "restart": {
      description:
        "The Reboot Role Instance asynchronous operation requests a reboot of a role instance in the cloud service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
  },
};
