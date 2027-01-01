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

// Auto-generated extension model for @swamp/azure/appplatform/spring-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/jobs.
 *
 * Get a Job and its properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/jobs/{jobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/jobs/{jobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/jobs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
    ],
  },
  "listEnvSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/jobs/{jobName}/listEnvSecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/jobs/{jobName}/start",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "environmentVariables",
        "wire": "environmentVariables",
      },
      {
        "arg": "args",
        "wire": "args",
      },
      {
        "arg": "resourceRequests",
        "wire": "resourceRequests",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppPlatform",
    "resourceType": "Spring/jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/jobs/{jobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "jobName": "name",
    },
    "knownApiVersions": [
      "2024-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EnvVarInput = z.object({
  "name": z.string().describe("Environment variable name.").nullish(),
  "value": z.string().describe("Non-secret environment variable value.")
    .nullish(),
  "secretValue": z.string().meta({ sensitive: true }).describe(
    "secret environment variable value.",
  ).nullish(),
});

const JobResourceRequestsInput = z.object({
  "cpu": z.string().describe("CPU allocated to each job execution instance.")
    .nullish(),
  "memory": z.string().describe(
    "Memory allocated to each job execution instance.",
  ).nullish(),
});

const JobExecutionTemplateInput = z.object({
  "environmentVariables": z.array(EnvVarInput).describe(
    "Environment variables of Job execution",
  ).nullish(),
  "args": z.array(z.string()).describe("Arguments for the Job execution.")
    .nullish(),
  "resourceRequests": JobResourceRequestsInput.describe(
    "The requested resource quantity for required CPU and Memory.",
  ).nullish(),
});

const UserSourceInfoInput = z.looseObject({
  "type": z.string().describe("Type of the source uploaded"),
  "version": z.string().describe("Version of the source").nullish(),
});

const ManagedComponentReferenceInput = z.object({
  "resourceId": z.string().describe("Resource Id of the managed component"),
});

const JobTriggerConfigInput = z.looseObject({
  "triggerType": z.string().describe(
    "Type of job trigger Known values: Manual.",
  ),
});

const JobResourcePropertiesInput = z.object({
  "template": JobExecutionTemplateInput.describe(
    "The template which is applied for all executions of the Job.",
  ).nullish(),
  "source": UserSourceInfoInput.describe(
    "Uploaded source information of the Job.",
  ).nullish(),
  "managedComponentReferences": z.array(ManagedComponentReferenceInput)
    .describe("Referenced managed components collection").nullish(),
  "triggerConfig": JobTriggerConfigInput.describe(
    "The Job trigger related configuration.",
  ).nullish(),
});

const EnvVarCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "secretValue": z.string().nullish(),
});

const JobResourceRequestsCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
});

const JobExecutionTemplateCreate: z.ZodType = z.object({
  "environmentVariables": z.array(EnvVarCreate).nullish(),
  "args": z.array(z.string()).nullish(),
  "resourceRequests": JobResourceRequestsCreate.nullish(),
});

const UploadedUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("UploadedUserSourceInfo"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
});

const JarUploadedUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("Jar"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
  "jvmOptions": z.string().nullish(),
});

const WarUploadedUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("War"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
  "jvmOptions": z.string().nullish(),
  "serverVersion": z.string().nullish(),
});

const SourceUploadedUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("Source"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "artifactSelector": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
});

const NetCoreZipUploadedUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("NetCoreZip"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "netCoreMainEntryPath": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
});

const BuildResultUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("BuildResult"),
  "version": z.string().nullish(),
  "buildResultId": z.string().nullish(),
});

const ImageRegistryCredentialCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const CustomContainerCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "containerImage": z.string().nullish(),
  "command": z.array(z.string()).nullish(),
  "args": z.array(z.string()).nullish(),
  "imageRegistryCredential": ImageRegistryCredentialCreate.nullish(),
  "languageFramework": z.string().nullish(),
});

const CustomContainerUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("Container"),
  "version": z.string().nullish(),
  "customContainer": CustomContainerCreate.nullish(),
});

const UserSourceInfoCreate: z.ZodType = z.union([
  UploadedUserSourceInfoCreate,
  JarUploadedUserSourceInfoCreate,
  WarUploadedUserSourceInfoCreate,
  SourceUploadedUserSourceInfoCreate,
  NetCoreZipUploadedUserSourceInfoCreate,
  BuildResultUserSourceInfoCreate,
  CustomContainerUserSourceInfoCreate,
  z.object({
    "type": z.string().nullish(),
    "version": z.string().nullish(),
  }),
]);

const ManagedComponentReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const ManualJobTriggerConfigCreate: z.ZodType = z.looseObject({
  "triggerType": z.literal("Manual"),
  "parallelism": z.number().int().nullish(),
  "timeoutInSeconds": z.number().int().nullish(),
  "retryLimit": z.number().int().nullish(),
});

const JobTriggerConfigCreate: z.ZodType = z.union([
  ManualJobTriggerConfigCreate,
  z.object({
    "triggerType": z.string().nullish(),
  }),
]);

const JobResourcePropertiesCreate: z.ZodType = z.object({
  "template": JobExecutionTemplateCreate.nullish(),
  "source": UserSourceInfoCreate.nullish(),
  "managedComponentReferences": z.array(ManagedComponentReferenceCreate)
    .nullish(),
  "triggerConfig": JobTriggerConfigCreate.nullish(),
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
    "The timestamp of resource modification (UTC).",
  ).nullish(),
});

const EnvVar = z.looseObject({
  "name": z.string().describe("Environment variable name.").nullish(),
  "value": z.string().describe("Non-secret environment variable value.")
    .nullish(),
  "secretValue": z.string().meta({ sensitive: true }).describe(
    "secret environment variable value.",
  ).nullish(),
});

const JobResourceRequests = z.looseObject({
  "cpu": z.string().describe("CPU allocated to each job execution instance.")
    .nullish(),
  "memory": z.string().describe(
    "Memory allocated to each job execution instance.",
  ).nullish(),
});

const JobExecutionTemplate = z.looseObject({
  "environmentVariables": z.array(EnvVar).describe(
    "Environment variables of Job execution",
  ).nullish(),
  "args": z.array(z.string()).describe("Arguments for the Job execution.")
    .nullish(),
  "resourceRequests": JobResourceRequests.describe(
    "The requested resource quantity for required CPU and Memory.",
  ).nullish(),
});

const UserSourceInfo = z.looseObject({
  "type": z.string().describe("Type of the source uploaded").nullish(),
  "version": z.string().describe("Version of the source").nullish(),
});

const ManagedComponentReference = z.looseObject({
  "resourceId": z.string().describe("Resource Id of the managed component")
    .nullish(),
});

const JobTriggerConfig = z.looseObject({
  "triggerType": z.string().describe("Type of job trigger").nullish(),
});

const JobResourceProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning state of the Job")
    .nullish(),
  "template": JobExecutionTemplate.describe(
    "The template which is applied for all executions of the Job.",
  ).nullish(),
  "source": UserSourceInfo.describe("Uploaded source information of the Job.")
    .nullish(),
  "managedComponentReferences": z.array(ManagedComponentReference).describe(
    "Referenced managed components collection",
  ).nullish(),
  "triggerConfig": JobTriggerConfig.describe(
    "The Job trigger related configuration.",
  ).nullish(),
});

const JobResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": JobResourceProperties.describe("Properties of the Job resource")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": JobResourcePropertiesCreate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the spring-job (path parameter jobName).",
  ).optional(),
  "properties": JobResourcePropertiesInput.describe(
    "Properties of the Job resource",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/jobs. Registered at `@swamp/azure/appplatform/spring-job`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-job",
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
      description: "Microsoft.AppPlatform/Spring/jobs as last read from Azure",
      schema: JobResource,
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
      description: "A spring-job found by list, named from its ARM ID",
      schema: JobResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the spring-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Job and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Operation to delete a Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring-job resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "listEnvSecrets": {
      description: "List sensitive environment variables of the Job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listEnvSecrets"],
          "listEnvSecrets",
          args,
          false,
          "secretResult",
        ),
    },
    "start": {
      description: "Start an Azure Spring Apps Job",
      arguments: z.object({
        "environmentVariables": z.array(EnvVarInput).describe(
          "Environment variables of Job execution",
        ).nullish(),
        "args": z.array(z.string()).describe("Arguments for the Job execution.")
          .nullish(),
        "resourceRequests": JobResourceRequestsInput.describe(
          "The requested resource quantity for required CPU and Memory.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["start"],
          "start",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
