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

// Auto-generated extension model for @swamp/azure/azurestackhci/edge-machine-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/jobs.
 *
 * Cluster Jobs resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/jobs/{jobsName}",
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
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/jobs/{jobsName}",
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
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/jobs/{jobsName}",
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
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/jobs",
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
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "edgeMachines/jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/jobs/{jobsName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "edgeMachineName": "edgeMachineName",
      "jobsName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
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

const EdgeMachineJobPropertiesInput: z.ZodType = z.looseObject({
  "jobType": z.string().describe(
    "Job Type to support polymorphic resource. Known values: CollectLog, RemoteSupport, ProvisionOs, DownloadOs. Set at create; cannot change.",
  ),
  "deploymentMode": z.string().describe(
    "Deployment mode to trigger job. Known values: Validate, Deploy.",
  ).nullish(),
});

const EdgeMachineRemoteSupportJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("RemoteSupport"),
  "deploymentMode": z.string().nullish(),
  "accessLevel": z.string().nullish(),
  "expirationTimestamp": z.string().nullish(),
  "type": z.string().nullish(),
});

const OsProvisionProfileCreate: z.ZodType = z.object({
  "osName": z.string().nullish(),
  "osType": z.string().nullish(),
  "osVersion": z.string().nullish(),
  "osImageLocation": z.string().nullish(),
  "vsrVersion": z.string().nullish(),
  "imageHash": z.string().nullish(),
  "gpgPubKey": z.string().nullish(),
  "operationType": z.string().nullish(),
});

const UserDetailsCreate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "secretType": z.string().nullish(),
  "secretLocation": z.string().nullish(),
  "sshPubKey": z.array(z.string()).nullish(),
});

const OnboardingConfigurationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "location": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "arcVirtualMachineId": z.string().nullish(),
});

const IpAddressRangeCreate: z.ZodType = z.object({
  "startIp": z.string().nullish(),
  "endIp": z.string().nullish(),
});

const NetworkAdapterCreate: z.ZodType = z.object({
  "ipAssignmentType": z.string().nullish(),
  "ipAddress": z.string().nullish(),
  "adapterName": z.string().nullish(),
  "macAddress": z.string().nullish(),
  "ipAddressRange": IpAddressRangeCreate.nullish(),
  "gateway": z.string().nullish(),
  "subnetMask": z.string().nullish(),
  "dnsAddressArray": z.array(z.string()).nullish(),
  "vlanId": z.string().nullish(),
});

const NetworkConfigurationCreate: z.ZodType = z.object({
  "networkAdapters": z.array(NetworkAdapterCreate).nullish(),
});

const WebProxyConfigurationCreate: z.ZodType = z.object({
  "connectionUri": z.string().nullish(),
  "port": z.string().nullish(),
  "bypassList": z.array(z.string()).nullish(),
});

const TimeConfigurationCreate: z.ZodType = z.object({
  "primaryTimeServer": z.string().nullish(),
  "secondaryTimeServer": z.string().nullish(),
  "timeZone": z.string().nullish(),
});

const StorageConfigurationCreate: z.ZodType = z.object({
  "partitionSize": z.string().nullish(),
});

const VolumeDetailsCreate: z.ZodType = z.object({
  "sizeInBytes": z.string().nullish(),
  "path": z.string().nullish(),
  "fileSystem": z.string().nullish(),
  "name": z.string().nullish(),
  "diskName": z.string().nullish(),
});

const ProvisionOsVolumeConfigurationCreate: z.ZodType = z.object({
  "configuration": z.array(VolumeDetailsCreate).nullish(),
});

const TargetDeviceConfigurationCreate: z.ZodType = z.object({
  "network": NetworkConfigurationCreate.nullish(),
  "hostName": z.string().nullish(),
  "webProxy": WebProxyConfigurationCreate.nullish(),
  "time": TimeConfigurationCreate.nullish(),
  "storage": StorageConfigurationCreate.nullish(),
  "volume": ProvisionOsVolumeConfigurationCreate.nullish(),
});

const ProvisioningRequestCreate: z.ZodType = z.object({
  "target": z.string().nullish(),
  "osProfile": OsProvisionProfileCreate.nullish(),
  "userDetails": z.array(UserDetailsCreate).nullish(),
  "onboardingConfiguration": OnboardingConfigurationCreate.nullish(),
  "deviceConfiguration": TargetDeviceConfigurationCreate.nullish(),
  "customConfiguration": z.string().nullish(),
});

const ProvisionOsReportedPropertiesCreate: z.ZodType = z.object({});

const ProvisionOsJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("ProvisionOs"),
  "deploymentMode": z.string().nullish(),
  "provisioningRequest": ProvisioningRequestCreate.nullish(),
  "reportedProperties": ProvisionOsReportedPropertiesCreate.nullish(),
});

const DownloadOsProfileCreate: z.ZodType = z.object({
  "osName": z.string().nullish(),
  "osType": z.string().nullish(),
  "osVersion": z.string().nullish(),
  "osImageLocation": z.string().nullish(),
  "vsrVersion": z.string().nullish(),
  "imageHash": z.string().nullish(),
  "gpgPubKey": z.string().nullish(),
});

const DownloadRequestCreate: z.ZodType = z.object({
  "target": z.string().nullish(),
  "osProfile": DownloadOsProfileCreate.nullish(),
});

const DownloadOsJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("DownloadOs"),
  "deploymentMode": z.string().nullish(),
  "downloadRequest": DownloadRequestCreate.nullish(),
  "reportedProperties": ProvisionOsReportedPropertiesCreate.nullish(),
});

const EdgeMachineCollectLogJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("CollectLog"),
  "deploymentMode": z.string().nullish(),
  "fromDate": z.string().nullish(),
  "toDate": z.string().nullish(),
});

const EdgeMachineJobPropertiesCreate: z.ZodType = z.union([
  EdgeMachineRemoteSupportJobPropertiesCreate,
  ProvisionOsJobPropertiesCreate,
  DownloadOsJobPropertiesCreate,
  EdgeMachineCollectLogJobPropertiesCreate,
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

const EdgeMachineJobProperties: z.ZodType = z.looseObject({
  "jobType": z.string().describe("Job Type to support polymorphic resource.")
    .nullish(),
  "deploymentMode": z.string().describe("Deployment mode to trigger job.")
    .nullish(),
  "provisioningState": z.string().describe("Job provisioning state").nullish(),
  "jobId": z.string().describe("Unique, immutable job id.").nullish(),
  "startTimeUtc": z.string().describe(
    "The UTC date and time at which the job started.",
  ).nullish(),
  "endTimeUtc": z.string().describe(
    "The UTC date and time at which the job completed.",
  ).nullish(),
  "status": z.string().describe("Status of Edge device job.").nullish(),
  "error": ErrorDetail.describe("error details.").nullish(),
});

const EdgeMachineJob: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of EdgeMachineJob").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EdgeMachineJobProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EdgeMachineJobPropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the edge-machine-job (path parameter jobsName).",
  ).optional(),
  "properties": EdgeMachineJobPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/jobs. Registered at `@swamp/azure/azurestackhci/edge-machine-job`. */
export const model = {
  type: "@swamp/azure/azurestackhci/edge-machine-job",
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
        "Microsoft.AzureStackHCI/edgeMachines/jobs as last read from Azure",
      schema: EdgeMachineJob,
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
      description: "A edge-machine-job found by list, named from its ARM ID",
      schema: EdgeMachineJob,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the edge-machine-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a EdgeMachineJob",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the edge-machine-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a EdgeMachineJob",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List edge-machine-job resources; each is stored as an item named from its ARM ID. Operations: list.",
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
