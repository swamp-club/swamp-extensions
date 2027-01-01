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

// Auto-generated extension model for @swamp/azure/appplatform/spring-job-execution
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/jobs/executions.
 *
 * Get details of an execution of an Azure Spring Apps Job
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/jobs/{jobName}/executions/{jobExecutionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/jobs/{jobName}/executions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/jobs/{jobName}/executions/{jobExecutionName}/cancel",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
    ],
  },
  "listEnvSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/jobs/{jobName}/executions/{jobExecutionName}/listEnvSecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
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
    "resourceType": "Spring/jobs/executions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/jobs/{jobName}/executions/{jobExecutionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "jobName": "jobName",
      "jobExecutionName": "name",
    },
    "knownApiVersions": [
      "2024-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const JobExecution = z.looseObject({
  "name": z.string().describe("Job execution Name.").nullish(),
  "status": z.string().describe("Current state of the job execution").nullish(),
  "startTime": z.string().describe("Job execution start time.").nullish(),
  "endTime": z.string().describe("Job execution end time.").nullish(),
  "template": JobExecutionTemplate.describe(
    "The template which is applied for the execution of the Job.",
  ).nullish(),
  "jobSnapshot": JobResourceProperties.describe(
    "The snapshot of job configuration",
  ).nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "jobName": z.string().describe("Path parameter jobName.").optional(),
  "name": z.string().describe(
    "Name of the spring-job-execution (path parameter jobExecutionName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/jobs/executions. Registered at `@swamp/azure/appplatform/spring-job-execution`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-job-execution",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, serviceName, jobName, name",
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
        "Microsoft.AppPlatform/Spring/jobs/executions as last read from Azure",
      schema: JobExecution,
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
        "A spring-job-execution found by list, named from its ARM ID",
      schema: JobExecution,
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
    get: {
      description: "Get details of an execution of an Azure Spring Apps Job",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-job-execution is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List spring-job-execution resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "cancel": {
      description: "Terminate execution of a running Azure Spring Apps Job",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "listEnvSecrets": {
      description: "List sensitive environment variables of Job execution.",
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
  },
};
