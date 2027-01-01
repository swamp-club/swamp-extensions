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

// Auto-generated extension model for @swamp/azure/azurestackhci/cluster-volume-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/clusters/volumes/jobs.
 *
 * Job for a cluster volume.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/volumes/{volumeName}/jobs/{jobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/volumes/{volumeName}/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/volumes/{volumeName}/jobs/{jobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/volumes/{volumeName}/jobs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "clusters/volumes/jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/volumes/{volumeName}/jobs/{jobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "volumeName": "volumeName",
      "jobName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ClusterVolumeJobPropertiesInput: z.ZodType = z.looseObject({
  "jobType": z.string().describe(
    "Type of operation. Known values: ApplyVolumeConfiguration. Set at create; cannot change.",
  ),
  "deploymentMode": z.string().describe(
    "Deployment mode to trigger the job. Known values: Validate, Deploy.",
  ).nullish(),
});

const ClusterVolumeConfigurationCreate: z.ZodType = z.object({
  "placementMode": z.string().nullish(),
});

const ApplyVolumeConfigurationClusterVolumeJobPropertiesCreate: z.ZodType = z
  .object({
    "jobType": z.literal("ApplyVolumeConfiguration"),
    "deploymentMode": z.string().nullish(),
    "targetConfiguration": ClusterVolumeConfigurationCreate.nullish(),
  });

const ClusterVolumeJobPropertiesCreate: z.ZodType = z.union([
  ApplyVolumeConfigurationClusterVolumeJobPropertiesCreate,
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

const Metadata: z.ZodType = z.looseObject({
  "key": z.string().describe("The key of the metadata entry.").nullish(),
  "value": z.string().describe("The value of the metadata entry.").nullish(),
});

const DeploymentStep: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of step.").nullish(),
  "description": z.string().describe("Description of step.").nullish(),
  "fullStepIndex": z.string().describe("FullStepIndex of step.").nullish(),
  "startTimeUtc": z.string().describe("Start time of step.").nullish(),
  "endTimeUtc": z.string().describe("End time of step.").nullish(),
  "status": z.string().describe(
    "Status of step. Allowed values are 'Error', 'Success', 'InProgress'",
  ).nullish(),
  "steps": z.array(z.lazy(() => DeploymentStep)).describe(
    "List of nested steps of AzureStackHCI Cluster Deployment.",
  ).nullish(),
  "exception": z.array(z.string()).describe(
    "List of exceptions in AzureStackHCI Cluster Deployment.",
  ).nullish(),
  "error": ErrorDetail.describe("error details.").nullish(),
  "percentComplete": z.number().int().describe(
    "The progress percentage of the step.",
  ).nullish(),
  "additionalData": z.array(Metadata).describe(
    "Additional metadata associated with the step.",
  ).nullish(),
  "recommendedSteps": z.array(z.string()).describe(
    "Recommended steps to resolve failures in this step.",
  ).nullish(),
});

const EceActionStatus: z.ZodType = z.looseObject({
  "status": z.string().describe(
    "Status of ECE action AzureStackHCI Cluster Deployment.",
  ).nullish(),
  "steps": z.array(DeploymentStep).describe(
    "List of steps of AzureStackHCI Cluster Deployment.",
  ).nullish(),
});

const ClusterVolumeJobReportedProperties: z.ZodType = z.looseObject({
  "percentComplete": z.number().int().describe(
    "The percentage of the job that is complete.",
  ).nullish(),
  "deploymentStatus": EceActionStatus.describe(
    "Deployment status reported by the device for the cluster volume job.",
  ).nullish(),
});

const ClusterVolumeJobProperties: z.ZodType = z.looseObject({
  "jobType": z.string().describe("Type of operation.").nullish(),
  "deploymentMode": z.string().describe("Deployment mode to trigger the job.")
    .nullish(),
  "provisioningState": z.string().describe("Provisioning state of the job.")
    .nullish(),
  "jobId": z.string().describe("Unique, immutable job identifier.").nullish(),
  "startTimeUtc": z.string().describe(
    "The UTC date and time at which the job started.",
  ).nullish(),
  "endTimeUtc": z.string().describe(
    "The UTC date and time at which the job completed.",
  ).nullish(),
  "status": z.string().describe("Status of the cluster volume job.").nullish(),
  "error": ErrorDetail.describe("Error details if the job failed.").nullish(),
  "reportedProperties": ClusterVolumeJobReportedProperties.describe(
    "Reported properties for the cluster volume job.",
  ).nullish(),
});

const ClusterVolumeJob: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ClusterVolumeJob").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ClusterVolumeJobProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ClusterVolumeJobPropertiesCreate.nullish(),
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
  "volumeName": z.string().describe("Path parameter volumeName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-volume-job (path parameter jobName).",
  ).optional(),
  "properties": ClusterVolumeJobPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/clusters/volumes/jobs. Registered at `@swamp/azure/azurestackhci/cluster-volume-job`. */
export const model = {
  type: "@swamp/azure/azurestackhci/cluster-volume-job",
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
        "Microsoft.AzureStackHCI/clusters/volumes/jobs as last read from Azure",
      schema: ClusterVolumeJob,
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
      description: "A cluster-volume-job found by list, named from its ARM ID",
      schema: ClusterVolumeJob,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-volume-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a specific cluster volume job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-volume-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a cluster volume job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-volume-job resources; each is stored as an item named from its ARM ID. Operations: list.",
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
