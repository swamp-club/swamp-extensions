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

// Auto-generated extension model for @swamp/azure/azurestackhci/edge-machine-network-adapter-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/networkAdapters/jobs.
 *
 * Job for an Edge Machine Network Adapter.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/networkAdapters/{networkAdapterName}/jobs/{jobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/networkAdapters/{networkAdapterName}/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/networkAdapters/{networkAdapterName}/jobs/{jobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/networkAdapters/{networkAdapterName}/jobs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "edgeMachines/networkAdapters/jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/networkAdapters/{networkAdapterName}/jobs/{jobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "edgeMachineName": "edgeMachineName",
      "networkAdapterName": "networkAdapterName",
      "jobName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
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
        "properties.jobType",
        "2026-02-01",
        null,
      ],
      [
        "properties.deploymentMode",
        "2026-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EdgeMachineNetworkAdapterJobPropertiesInput: z.ZodType = z.looseObject({
  "jobType": z.string().describe(
    "Type of operation. Known values: ApplyConfiguration, ForcePush, SyncConfiguration. Set at create; cannot change.",
  ),
  "deploymentMode": z.string().describe(
    "Deployment mode to trigger job. Known values: Validate, Deploy.",
  ).nullish(),
});

const WifiSecretCreate: z.ZodType = z.object({
  "secretName": z.string().nullish(),
  "secretLocation": z.string().nullish(),
  "secretType": z.string().nullish(),
});

const WifiConfigurationDesiredPropertiesCreate: z.ZodType = z.object({
  "ssid": z.string().nullish(),
  "authenticationType": z.string().nullish(),
  "eapMethod": z.string().nullish(),
  "username": z.string().nullish(),
  "wifiSecret": WifiSecretCreate.nullish(),
});

const NetworkAdapterConfigurationCreate: z.ZodType = z.object({
  "adapterName": z.string().nullish(),
  "ip4Address": z.string().nullish(),
  "subnetMask": z.string().nullish(),
  "defaultGateway": z.string().nullish(),
  "dnsServers": z.array(z.string()).nullish(),
  "ipInterfaceType": z.string().nullish(),
  "vlanId": z.number().int().nullish(),
  "interfaceState": z.string().nullish(),
  "wifiConfiguration": WifiConfigurationDesiredPropertiesCreate.nullish(),
});

const ApplyConfigurationNetworkAdapterJobPropertiesCreate: z.ZodType = z.object(
  {
    "jobType": z.literal("ApplyConfiguration"),
    "deploymentMode": z.string().nullish(),
    "targetConfiguration": NetworkAdapterConfigurationCreate.nullish(),
  },
);

const ForcePushNetworkAdapterJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("ForcePush"),
  "deploymentMode": z.string().nullish(),
});

const SyncConfigurationNetworkAdapterJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("SyncConfiguration"),
  "deploymentMode": z.string().nullish(),
  "resolutionStrategy": z.string().nullish(),
});

const EdgeMachineNetworkAdapterJobPropertiesCreate: z.ZodType = z.union([
  ApplyConfigurationNetworkAdapterJobPropertiesCreate,
  ForcePushNetworkAdapterJobPropertiesCreate,
  SyncConfigurationNetworkAdapterJobPropertiesCreate,
  z.object({
    "jobType": z.string().nullish(),
    "deploymentMode": z.string().nullish(),
  }),
]);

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

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const NetworkAdapterDeploymentStep: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of step.").nullish(),
  "description": z.string().describe("Description of step.").nullish(),
  "fullStepIndex": z.string().describe("FullStepIndex of step.").nullish(),
  "startTimeUtc": z.string().describe("Start time of step.").nullish(),
  "endTimeUtc": z.string().describe("End time of step.").nullish(),
  "status": z.string().describe("Status of step (Error, Success, InProgress).")
    .nullish(),
  "steps": z.array(z.lazy(() => NetworkAdapterDeploymentStep)).describe(
    "List of nested steps.",
  ).nullish(),
  "exception": z.array(z.string()).describe("List of exceptions.").nullish(),
});

const NetworkAdapterActionStatus: z.ZodType = z.looseObject({
  "status": z.string().describe("Status of ECE action Network Adapter Job.")
    .nullish(),
  "steps": z.array(NetworkAdapterDeploymentStep).describe(
    "List of steps of Network Adapter Job.",
  ).nullish(),
});

const NetworkAdapterJobReportedProperties: z.ZodType = z.looseObject({
  "percentComplete": z.number().int().describe(
    "The percentage of the job that is complete.",
  ).nullish(),
  "validationStatus": NetworkAdapterActionStatus.describe(
    "Validation status of Network Adapter Job.",
  ).nullish(),
  "deploymentStatus": NetworkAdapterActionStatus.describe(
    "Deployment status of Network Adapter Job.",
  ).nullish(),
});

const EdgeMachineNetworkAdapterJobProperties: z.ZodType = z.looseObject({
  "jobType": z.string().describe("Type of operation.").nullish(),
  "deploymentMode": z.string().describe("Deployment mode to trigger job.")
    .nullish(),
  "provisioningState": z.string().describe("Provisioning state of the job.")
    .nullish(),
  "jobId": z.string().describe("Unique, immutable job id.").nullish(),
  "startTimeUtc": z.string().describe(
    "The UTC date and time at which the job started.",
  ).nullish(),
  "endTimeUtc": z.string().describe(
    "The UTC date and time at which the job completed.",
  ).nullish(),
  "status": z.string().describe("Status of Edge device job.").nullish(),
  "error": ErrorDetail.describe("Error details if job failed.").nullish(),
  "reportedProperties": NetworkAdapterJobReportedProperties.describe(
    "Reported properties for Network Adapter Job.",
  ).nullish(),
});

const EdgeMachineNetworkAdapterJob: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the EdgeMachineNetworkAdapterJob")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EdgeMachineNetworkAdapterJobProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EdgeMachineNetworkAdapterJobPropertiesCreate.nullish(),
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
  "edgeMachineName": z.string().describe("Path parameter edgeMachineName.")
    .optional(),
  "networkAdapterName": z.string().describe(
    "Path parameter networkAdapterName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the edge-machine-network-adapter-job (path parameter jobName).",
  ).optional(),
  "properties": EdgeMachineNetworkAdapterJobPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/networkAdapters/jobs. Registered at `@swamp/azure/azurestackhci/edge-machine-network-adapter-job`. */
export const model = {
  type: "@swamp/azure/azurestackhci/edge-machine-network-adapter-job",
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
        "Microsoft.AzureStackHCI/edgeMachines/networkAdapters/jobs as last read from Azure",
      schema: EdgeMachineNetworkAdapterJob,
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
        "A edge-machine-network-adapter-job found by list, named from its ARM ID",
      schema: EdgeMachineNetworkAdapterJob,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the edge-machine-network-adapter-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a specific network adapter job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the edge-machine-network-adapter-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a network adapter job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List edge-machine-network-adapter-job resources; each is stored as an item named from its ARM ID. Operations: list.",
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
