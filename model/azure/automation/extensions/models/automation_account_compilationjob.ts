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

// Auto-generated extension model for @swamp/azure/automation/automation-account-compilationjob
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/compilationjobs.
 *
 * Retrieve the Dsc configuration compilation job identified by job id.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/compilationjobs/{compilationJobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/compilationjobs/{compilationJobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
  "list:listByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/compilationjobs",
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
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
  },
  "listByJob": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/compilationjobs/{jobId}/streams",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
    ],
    "pathArgs": {
      "jobId": "name",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/compilationjobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/compilationjobs/{compilationJobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "compilationJobName": "name",
    },
    "knownApiVersions": [
      "2023-05-15-preview",
      "2020-01-13-preview",
      "2019-06-01",
      "2018-01-15",
      "2015-10-31",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DscConfigurationAssociationPropertyInput = z.object({
  "name": z.string().describe("Gets or sets the name of the Dsc configuration.")
    .nullish(),
});

const DscCompilationJobCreatePropertiesInput = z.object({
  "configuration": DscConfigurationAssociationPropertyInput.describe(
    "Gets or sets the configuration.",
  ),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the parameters of the job.",
  ).nullish(),
  "incrementNodeConfigurationBuild": z.boolean().describe(
    "If a new build version of NodeConfiguration is required.",
  ).nullish(),
});

const DscConfigurationAssociationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const DscCompilationJobCreatePropertiesCreate: z.ZodType = z.object({
  "configuration": DscConfigurationAssociationPropertyCreate.nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "incrementNodeConfigurationBuild": z.boolean().nullish(),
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

const DscConfigurationAssociationProperty = z.looseObject({
  "name": z.string().describe("Gets or sets the name of the Dsc configuration.")
    .nullish(),
});

const DscCompilationJobProperties = z.looseObject({
  "configuration": DscConfigurationAssociationProperty.describe(
    "Gets or sets the configuration.",
  ).nullish(),
  "startedBy": z.string().describe("Gets the compilation job started by.")
    .nullish(),
  "jobId": z.string().describe("Gets the id of the job.").nullish(),
  "creationTime": z.string().describe("Gets the creation time of the job.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The current provisioning state of the job.",
  ).nullish(),
  "runOn": z.string().describe(
    "Gets or sets the runOn which specifies the group name where the job is to be executed.",
  ).nullish(),
  "status": z.string().describe("Gets or sets the status of the job.")
    .nullish(),
  "statusDetails": z.string().describe(
    "Gets or sets the status details of the job.",
  ).nullish(),
  "startTime": z.string().describe("Gets the start time of the job.").nullish(),
  "endTime": z.string().describe("Gets the end time of the job.").nullish(),
  "exception": z.string().describe("Gets the exception of the job.").nullish(),
  "lastModifiedTime": z.string().describe(
    "Gets the last modified time of the job.",
  ).nullish(),
  "lastStatusModifiedTime": z.string().describe(
    "Gets the last status modified time of the job.",
  ).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the parameters of the job.",
  ).nullish(),
});

const DscCompilationJob = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DscCompilationJobProperties.describe(
    "Gets or sets the properties of the Dsc Compilation job.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DscCompilationJobCreatePropertiesCreate.nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the automation-account-compilationjob (path parameter compilationJobName).",
  ).optional(),
  "properties": DscCompilationJobCreatePropertiesInput.describe(
    "Gets or sets the list of compilation job properties.",
  ).nullish(),
  "location": z.string().describe("Gets or sets the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the tags attached to the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/compilationjobs. Registered at `@swamp/azure/automation/automation-account-compilationjob`. */
export const model = {
  type: "@swamp/azure/automation/automation-account-compilationjob",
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
      description: "Methods added: listByJob",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.Automation/automationAccounts/compilationjobs as last read from Azure",
      schema: DscCompilationJob,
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
        "A automation-account-compilationjob found by list, named from its ARM ID",
      schema: DscCompilationJob,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation-account-compilationjob, or converge it to the definition (PUT is idempotent).",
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
        "Retrieve the Dsc configuration compilation job identified by job id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-compilationjob is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List automation-account-compilationjob resources; each is stored as an item named from its ARM ID. Operations: listByAutomationAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAutomationAccount"]).default(
          "listByAutomationAccount",
        )
          .describe("Which list operation to call"),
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
    "listByJob": {
      description: "Retrieve all the job streams for the compilation Job.",
      arguments: z.object({}),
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
