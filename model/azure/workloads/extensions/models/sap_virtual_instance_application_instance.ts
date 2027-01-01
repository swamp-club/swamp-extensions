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

// Auto-generated extension model for @swamp/azure/workloads/sap-virtual-instance-application-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Workloads/sapVirtualInstances/applicationInstances.
 *
 * Define the SAP Application Server Instance resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}/applicationInstances/{applicationInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}/applicationInstances/{applicationInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}/applicationInstances/{applicationInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}/applicationInstances/{applicationInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}/applicationInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}/applicationInstances/{applicationInstanceName}/start",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "startVm",
        "wire": "startVm",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}/applicationInstances/{applicationInstanceName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "softStopTimeoutSeconds",
        "wire": "softStopTimeoutSeconds",
      },
      {
        "arg": "deallocateVm",
        "wire": "deallocateVm",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Workloads",
    "resourceType": "sapVirtualInstances/applicationInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}/applicationInstances/{applicationInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sapVirtualInstanceName": "sapVirtualInstanceName",
      "applicationInstanceName": "name",
    },
    "knownApiVersions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-09-01",
        null,
      ],
      [
        "tags",
        "2023-04-01",
        null,
      ],
      [
        "location",
        "2023-04-01",
        null,
      ],
      [
        "properties",
        "2023-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SAPApplicationServerPropertiesInput: z.ZodType = z.object({});

const SAPApplicationServerPropertiesCreate: z.ZodType = z.object({});

const SystemData: z.ZodType = z.looseObject({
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

const LoadBalancerDetails: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the load balancer.",
  ).nullish(),
});

const StorageInformation: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the storage account.",
  ).nullish(),
});

const ApplicationServerVmDetails: z.ZodType = z.looseObject({
  "type": z.string().describe("Defines the type of application server VM.")
    .nullish(),
  "virtualMachineId": z.string().describe("The virtual machine id.").nullish(),
  "storageDetails": z.array(StorageInformation).describe(
    "Storage details of all the Storage Accounts attached to the App Virtual Machine. For e.g. NFS on AFS Shared Storage.",
  ).nullish(),
});

const ErrorDefinition: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "Service specific error code which serves as the substatus for the HTTP error code.",
  ).nullish(),
  "message": z.string().describe("Description of the error.").nullish(),
  "details": z.array(z.lazy(() => ErrorDefinition)).describe(
    "Internal error details.",
  ).nullish(),
});

const SAPVirtualInstanceError: z.ZodType = z.looseObject({
  "properties": ErrorDefinition.describe(
    "The Virtual Instance for SAP error body.",
  ).nullish(),
});

const SAPApplicationServerProperties: z.ZodType = z.looseObject({
  "instanceNo": z.string().describe("Application server Instance Number.")
    .nullish(),
  "subnet": z.string().describe("Application server Subnet.").nullish(),
  "hostname": z.string().describe("Application server instance SAP hostname.")
    .nullish(),
  "kernelVersion": z.string().describe(
    "Application server instance SAP Kernel Version.",
  ).nullish(),
  "kernelPatch": z.string().describe(
    "Application server instance SAP Kernel Patch level.",
  ).nullish(),
  "ipAddress": z.string().describe(
    "Application server instance SAP IP Address.",
  ).nullish(),
  "gatewayPort": z.number().int().describe(
    "Application server instance gateway Port.",
  ).nullish(),
  "icmHttpPort": z.number().int().describe(
    "Application server instance ICM HTTP Port.",
  ).nullish(),
  "icmHttpsPort": z.number().int().describe(
    "Application server instance ICM HTTPS Port.",
  ).nullish(),
  "dispatcherStatus": z.string().describe(
    "Application server instance dispatcher status.",
  ).nullish(),
  "loadBalancerDetails": LoadBalancerDetails.describe(
    "The Load Balancer details such as LoadBalancer ID attached to Application Server Virtual Machines",
  ).nullish(),
  "vmDetails": z.array(ApplicationServerVmDetails).describe(
    "The list of virtual machines.",
  ).nullish(),
  "status": z.string().describe("Defines the SAP Instance status.").nullish(),
  "health": z.string().describe("Defines the health of SAP Instances.")
    .nullish(),
  "provisioningState": z.string().describe("Defines the provisioning states.")
    .nullish(),
  "errors": SAPVirtualInstanceError.describe(
    "Defines the Application Instance errors.",
  ).nullish(),
});

const SAPApplicationServerInstance: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of SAP Application Server instance resource.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": SAPApplicationServerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SAPApplicationServerPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "sapVirtualInstanceName": z.string().describe(
    "Path parameter sapVirtualInstanceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the sap-virtual-instance-application-instance (path parameter applicationInstanceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SAPApplicationServerPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Workloads/sapVirtualInstances/applicationInstances. Registered at `@swamp/azure/workloads/sap-virtual-instance-application-instance`. */
export const model = {
  type: "@swamp/azure/workloads/sap-virtual-instance-application-instance",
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
        "Microsoft.Workloads/sapVirtualInstances/applicationInstances as last read from Azure",
      schema: SAPApplicationServerInstance,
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
        "A sap-virtual-instance-application-instance found by list, named from its ARM ID",
      schema: SAPApplicationServerInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sap-virtual-instance-application-instance, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the SAP Application Server Instance corresponding to the Virtual Instance for SAP solutions resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sap-virtual-instance-application-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Puts the SAP Application Server Instance resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the SAP Application Server Instance resource. &lt;br&gt;&lt;br&gt;This operation will be used by service only. Delete by end user will return a Bad Request error.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sap-virtual-instance-application-instance resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "start": {
      description: "Starts the SAP Application Server Instance.",
      arguments: z.object({
        "startVm": z.boolean().describe(
          "The boolean value indicates whether to start the virtual machines before starting the SAP instances.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops the SAP Application Server Instance.",
      arguments: z.object({
        "softStopTimeoutSeconds": z.number().int().describe(
          "This parameter defines how long (in seconds) the soft shutdown waits until the RFC/HTTP clients no longer consider the server for calls with load balancing. Value 0 means that the kernel does not wait, but goes directly into the next shutdown state, i.e. hard stop.",
        ).nullish(),
        "deallocateVm": z.boolean().describe(
          "The boolean value indicates whether to Stop and deallocate the virtual machines along with the SAP instances.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
