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

// Auto-generated extension model for @swamp/azure/automation/automation-account-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/jobs.
 *
 * Definition of the job.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
      "2015-10-31",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
      "2015-10-31",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "list:listByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
      "2015-10-31",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "getOutput": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs/{jobName}/output",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
      "2015-10-31",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "getRunbookContent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs/{jobName}/runbookContent",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
      "2015-10-31",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "suspend": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs/{jobName}/suspend",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
      "2015-10-31",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs/{jobName}/stop",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
      "2015-10-31",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs/{jobName}/resume",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
      "2015-10-31",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "listByJob": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs/{jobName}/streams",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
      "2015-10-31",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs/{jobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "jobName": "name",
    },
    "knownApiVersions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2017-05-15-preview",
      "2015-10-31",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RunbookAssociationPropertyInput = z.object({
  "name": z.string().describe("Gets or sets the name of the runbook.")
    .nullish(),
});

const JobCreatePropertiesInput = z.object({
  "runbook": RunbookAssociationPropertyInput.describe(
    "Gets or sets the runbook.",
  ).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the parameters of the job.",
  ).nullish(),
  "runOn": z.string().describe(
    "Gets or sets the runOn which specifies the group name where the job is to be executed.",
  ).nullish(),
});

const RunbookAssociationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const JobCreatePropertiesCreate: z.ZodType = z.object({
  "runbook": RunbookAssociationPropertyCreate.nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "runOn": z.string().nullish(),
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

const RunbookAssociationProperty = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the runbook.")
    .nullish(),
});

const JobRuntimeEnvironment = z.looseObject({
  "runtimeEnvironmentName": z.string().describe("Name of Runtime Environment.")
    .nullish(),
});

const JobProperties = z.looseObject({
  "runbook": RunbookAssociationProperty.describe("Gets or sets the runbook.")
    .nullish(),
  "startedBy": z.string().describe("Gets or sets the job started by.")
    .nullish(),
  "runOn": z.string().describe(
    "Gets or sets the runOn which specifies the group name where the job is to be executed.",
  ).nullish(),
  "jobRuntimeEnvironment": JobRuntimeEnvironment.describe(
    "Runtime Environment Property",
  ).nullish(),
  "jobId": z.string().describe("Gets or sets the id of the job.").nullish(),
  "creationTime": z.string().describe(
    "Gets or sets the creation time of the job.",
  ).nullish(),
  "status": z.string().describe("Gets or sets the status of the job.")
    .nullish(),
  "statusDetails": z.string().describe(
    "Gets or sets the status details of the job.",
  ).nullish(),
  "startTime": z.string().nullable().describe(
    "Gets or sets the start time of the job.",
  ).nullish(),
  "endTime": z.string().nullable().describe(
    "Gets or sets the end time of the job.",
  ).nullish(),
  "exception": z.string().describe("Gets or sets the exception of the job.")
    .nullish(),
  "lastModifiedTime": z.string().nullable().describe(
    "Gets or sets the last modified time of the job.",
  ).nullish(),
  "lastStatusModifiedTime": z.string().nullable().describe(
    "Gets or sets the last status modified time of the job.",
  ).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the parameters of the job.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current provisioning state of the job.",
  ).nullish(),
});

const Job = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The job name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": JobProperties.describe("The properties of the job.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": JobCreatePropertiesCreate.nullish(),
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
  "automationAccountName": z.string().describe(
    "Path parameter automationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the automation-account-job (path parameter jobName).",
  ).optional(),
  "properties": JobCreatePropertiesInput.describe(
    "Gets or sets the list of job properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/jobs. Registered at `@swamp/azure/automation/automation-account-job`. */
export const model = {
  type: "@swamp/azure/automation/automation-account-job",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: list",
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
        "Microsoft.Automation/automationAccounts/jobs as last read from Azure",
      schema: Job,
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
        "A automation-account-job found by list, named from its ARM ID",
      schema: Job,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation-account-job, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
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
      description: "Retrieve the job identified by job name.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-job is gone.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List automation-account-job resources; each is stored as an item named from its ARM ID. Operations: listByAutomationAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAutomationAccount"]).default(
          "listByAutomationAccount",
        )
          .describe("Which list operation to call"),
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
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
    "getOutput": {
      description: "Retrieve the job output identified by job name.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getOutput"],
          "getOutput",
          args,
          false,
        ),
    },
    "getRunbookContent": {
      description:
        "Retrieve the runbook content of the job identified by job name.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getRunbookContent"],
          "getRunbookContent",
          args,
          false,
        ),
    },
    "suspend": {
      description: "Suspend the job identified by job name.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["suspend"], "suspend", args, true),
    },
    "stop": {
      description: "Stop the job identified by jobName.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "resume": {
      description: "Resume the job identified by jobName.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
    "listByJob": {
      description: "Retrieve a list of jobs streams identified by job name.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByJob"],
          "listByJob",
          args,
          false,
        ),
    },
  },
};
