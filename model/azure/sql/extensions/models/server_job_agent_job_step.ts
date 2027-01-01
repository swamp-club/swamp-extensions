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

// Auto-generated extension model for @swamp/azure/sql/server-job-agent-job-step
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/servers/jobAgents/jobs/steps.
 *
 * A job step.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/jobAgents/{jobAgentName}/jobs/{jobName}/steps/{stepName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/jobAgents/{jobAgentName}/jobs/{jobName}/steps/{stepName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/jobAgents/{jobAgentName}/jobs/{jobName}/steps/{stepName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-03-01-preview",
    ],
  },
  "list:listByJob": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/jobAgents/{jobAgentName}/jobs/{jobName}/steps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "servers/jobAgents/jobs/steps",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/jobAgents/{jobAgentName}/jobs/{jobName}/steps/{stepName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "jobAgentName": "jobAgentName",
      "jobName": "jobName",
      "stepName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.stepId",
        "2021-11-01",
        null,
      ],
      [
        "properties.targetGroup",
        "2021-11-01",
        null,
      ],
      [
        "properties.credential",
        "2021-11-01",
        null,
      ],
      [
        "properties.action",
        "2021-11-01",
        null,
      ],
      [
        "properties.action.type",
        "2021-11-01",
        null,
      ],
      [
        "properties.action.source",
        "2021-11-01",
        null,
      ],
      [
        "properties.action.value",
        "2021-11-01",
        null,
      ],
      [
        "properties.output",
        "2021-11-01",
        null,
      ],
      [
        "properties.output.type",
        "2021-11-01",
        null,
      ],
      [
        "properties.output.subscriptionId",
        "2021-11-01",
        null,
      ],
      [
        "properties.output.resourceGroupName",
        "2021-11-01",
        null,
      ],
      [
        "properties.output.serverName",
        "2021-11-01",
        null,
      ],
      [
        "properties.output.databaseName",
        "2021-11-01",
        null,
      ],
      [
        "properties.output.schemaName",
        "2021-11-01",
        null,
      ],
      [
        "properties.output.tableName",
        "2021-11-01",
        null,
      ],
      [
        "properties.output.credential",
        "2021-11-01",
        null,
      ],
      [
        "properties.executionOptions",
        "2021-11-01",
        null,
      ],
      [
        "properties.executionOptions.timeoutSeconds",
        "2021-11-01",
        null,
      ],
      [
        "properties.executionOptions.retryAttempts",
        "2021-11-01",
        null,
      ],
      [
        "properties.executionOptions.initialRetryIntervalSeconds",
        "2021-11-01",
        null,
      ],
      [
        "properties.executionOptions.maximumRetryIntervalSeconds",
        "2021-11-01",
        null,
      ],
      [
        "properties.executionOptions.retryIntervalBackoffMultiplier",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const JobStepActionInput = z.object({
  "type": z.string().describe(
    "Type of action being executed by the job step. Known values: TSql.",
  ).nullish(),
  "source": z.string().describe(
    "The source of the action to execute. Known values: Inline.",
  ).nullish(),
  "value": z.string().describe(
    "The action value, for example the text of the T-SQL script to execute.",
  ),
});

const JobStepOutputInput = z.object({
  "type": z.string().describe(
    "The output destination type. Known values: SqlDatabase.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "The output destination subscription id.",
  ).nullish(),
  "resourceGroupName": z.string().describe(
    "The output destination resource group.",
  ).nullish(),
  "serverName": z.string().describe("The output destination server name."),
  "databaseName": z.string().describe("The output destination database."),
  "schemaName": z.string().describe("The output destination schema.").nullish(),
  "tableName": z.string().describe("The output destination table."),
  "credential": z.string().describe(
    "The resource ID of the credential to use to connect to the output destination.",
  ).nullish(),
});

const JobStepExecutionOptionsInput = z.object({
  "timeoutSeconds": z.number().int().describe(
    "Execution timeout for the job step.",
  ).nullish(),
  "retryAttempts": z.number().int().describe(
    "Maximum number of times the job step will be reattempted if the first attempt fails.",
  ).nullish(),
  "initialRetryIntervalSeconds": z.number().int().describe(
    "Initial delay between retries for job step execution.",
  ).nullish(),
  "maximumRetryIntervalSeconds": z.number().int().describe(
    "The maximum amount of time to wait between retries for job step execution.",
  ).nullish(),
  "retryIntervalBackoffMultiplier": z.number().describe(
    "The backoff multiplier for the time between retries.",
  ).nullish(),
});

const JobStepPropertiesInput = z.object({
  "stepId": z.number().int().describe(
    "The job step's index within the job. If not specified when creating the job step, it will be created as the last step. If not specified when updating the job step, the step id is not modified.",
  ).nullish(),
  "targetGroup": z.string().describe(
    "The resource ID of the target group that the job step will be executed on.",
  ),
  "credential": z.string().describe(
    "The resource ID of the job credential that will be used to connect to the targets.",
  ).nullish(),
  "action": JobStepActionInput.describe("The action payload of the job step."),
  "output": JobStepOutputInput.describe(
    "Output destination properties of the job step.",
  ).nullish(),
  "executionOptions": JobStepExecutionOptionsInput.describe(
    "Execution options for the job step.",
  ).nullish(),
});

const JobStepActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "source": z.string().nullish(),
  "value": z.string().nullish(),
});

const JobStepOutputCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "resourceGroupName": z.string().nullish(),
  "serverName": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "schemaName": z.string().nullish(),
  "tableName": z.string().nullish(),
  "credential": z.string().nullish(),
});

const JobStepExecutionOptionsCreate: z.ZodType = z.object({
  "timeoutSeconds": z.number().int().nullish(),
  "retryAttempts": z.number().int().nullish(),
  "initialRetryIntervalSeconds": z.number().int().nullish(),
  "maximumRetryIntervalSeconds": z.number().int().nullish(),
  "retryIntervalBackoffMultiplier": z.number().nullish(),
});

const JobStepPropertiesCreate: z.ZodType = z.object({
  "stepId": z.number().int().nullish(),
  "targetGroup": z.string().nullish(),
  "credential": z.string().nullish(),
  "action": JobStepActionCreate.nullish(),
  "output": JobStepOutputCreate.nullish(),
  "executionOptions": JobStepExecutionOptionsCreate.nullish(),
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

const JobStepAction = z.looseObject({
  "type": z.string().describe("Type of action being executed by the job step.")
    .nullish(),
  "source": z.string().describe("The source of the action to execute.")
    .nullish(),
  "value": z.string().describe(
    "The action value, for example the text of the T-SQL script to execute.",
  ).nullish(),
});

const JobStepOutput = z.looseObject({
  "type": z.string().describe("The output destination type.").nullish(),
  "subscriptionId": z.string().describe(
    "The output destination subscription id.",
  ).nullish(),
  "resourceGroupName": z.string().describe(
    "The output destination resource group.",
  ).nullish(),
  "serverName": z.string().describe("The output destination server name.")
    .nullish(),
  "databaseName": z.string().describe("The output destination database.")
    .nullish(),
  "schemaName": z.string().describe("The output destination schema.").nullish(),
  "tableName": z.string().describe("The output destination table.").nullish(),
  "credential": z.string().describe(
    "The resource ID of the credential to use to connect to the output destination.",
  ).nullish(),
});

const JobStepExecutionOptions = z.looseObject({
  "timeoutSeconds": z.number().int().describe(
    "Execution timeout for the job step.",
  ).nullish(),
  "retryAttempts": z.number().int().describe(
    "Maximum number of times the job step will be reattempted if the first attempt fails.",
  ).nullish(),
  "initialRetryIntervalSeconds": z.number().int().describe(
    "Initial delay between retries for job step execution.",
  ).nullish(),
  "maximumRetryIntervalSeconds": z.number().int().describe(
    "The maximum amount of time to wait between retries for job step execution.",
  ).nullish(),
  "retryIntervalBackoffMultiplier": z.number().describe(
    "The backoff multiplier for the time between retries.",
  ).nullish(),
});

const JobStepProperties = z.looseObject({
  "stepId": z.number().int().describe(
    "The job step's index within the job. If not specified when creating the job step, it will be created as the last step. If not specified when updating the job step, the step id is not modified.",
  ).nullish(),
  "targetGroup": z.string().describe(
    "The resource ID of the target group that the job step will be executed on.",
  ).nullish(),
  "credential": z.string().describe(
    "The resource ID of the job credential that will be used to connect to the targets.",
  ).nullish(),
  "action": JobStepAction.describe("The action payload of the job step.")
    .nullish(),
  "output": JobStepOutput.describe(
    "Output destination properties of the job step.",
  ).nullish(),
  "executionOptions": JobStepExecutionOptions.describe(
    "Execution options for the job step.",
  ).nullish(),
});

const JobStep = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the job step.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": JobStepProperties.describe("Resource properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": JobStepPropertiesCreate.nullish(),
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
  "serverName": z.string().describe("Path parameter serverName.").optional(),
  "jobAgentName": z.string().describe("Path parameter jobAgentName.")
    .optional(),
  "jobName": z.string().describe("Path parameter jobName.").optional(),
  "name": z.string().describe(
    "Name of the server-job-agent-job-step (path parameter stepName).",
  ).optional(),
  "properties": JobStepPropertiesInput.describe("Resource properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Sql/servers/jobAgents/jobs/steps. Registered at `@swamp/azure/sql/server-job-agent-job-step`. */
export const model = {
  type: "@swamp/azure/sql/server-job-agent-job-step",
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
        "Microsoft.Sql/servers/jobAgents/jobs/steps as last read from Azure",
      schema: JobStep,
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
        "A server-job-agent-job-step found by list, named from its ARM ID",
      schema: JobStep,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the server-job-agent-job-step, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a job step in a job's current version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-job-agent-job-step is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes a job step. This will implicitly create a new job version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List server-job-agent-job-step resources; each is stored as an item named from its ARM ID. Operations: listByJob.",
      arguments: z.object({
        listOperation: z.enum(["listByJob"]).default("listByJob")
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
