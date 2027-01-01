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

// Auto-generated extension model for @swamp/azure/automation/automation-account-runbook
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/runbooks.
 *
 * Definition of the runbook type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "list:listByAutomationAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "getContent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/content",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "replaceContent": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/content",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": false,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "runbookDraftGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "undoEdit": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/undoEdit",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "publish": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/publish",
    "lro": true,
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
      "2018-06-30",
    ],
  },
  "runbookGetContent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/content",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "testJobStreamsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob/streams/{jobStreamId}",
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
      "2018-06-30",
      "2015-10-31",
    ],
    "pathArgs": {
      "jobStreamId": "jobStreamId",
    },
  },
  "listByTestJob": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob/streams",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "runbooksCreate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "parameters",
        "wire": "parameters",
      },
      {
        "arg": "runOn",
        "wire": "runOn",
      },
      {
        "arg": "runtimeEnvironment",
        "wire": "runtimeEnvironment",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "testJobGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob/resume",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob/stop",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "suspend": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/testJob/suspend",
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
      "2018-06-30",
      "2015-10-31",
    ],
  },
  "runbookDraftPublish": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}/draft/publish",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-10-31",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/runbooks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/runbooks/{runbookName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "runbookName": "name",
    },
    "knownApiVersions": [
      "2024-10-23",
      "2023-11-01",
      "2023-05-15-preview",
      "2022-08-08",
      "2019-06-01",
      "2018-06-30",
      "2015-10-31",
    ],
    "fieldVersions": [
      [
        "properties.runtimeEnvironment",
        "2024-10-23",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ContentHashInput = z.object({
  "algorithm": z.string().describe(
    "Gets or sets the content hash algorithm used to hash the content.",
  ),
  "value": z.string().describe(
    "Gets or sets expected hash value of the content.",
  ),
});

const ContentLinkInput = z.object({
  "uri": z.string().describe("Gets or sets the uri of content.").nullish(),
  "contentHash": ContentHashInput.describe("Gets or sets the hash.").nullish(),
  "version": z.string().describe("Gets or sets the version of the content.")
    .nullish(),
});

const RunbookParameterInput = z.object({
  "type": z.string().describe("Gets or sets the type of the parameter.")
    .nullish(),
  "isMandatory": z.boolean().describe(
    "Gets or sets a Boolean value to indicate whether the parameter is mandatory or not.",
  ).nullish(),
  "position": z.number().int().describe(
    "Get or sets the position of the parameter.",
  ).nullish(),
  "defaultValue": z.string().describe(
    "Gets or sets the default value of parameter.",
  ).nullish(),
});

const RunbookDraftInput = z.object({
  "inEdit": z.boolean().describe(
    "Gets or sets whether runbook is in edit mode.",
  ).nullish(),
  "draftContentLink": ContentLinkInput.describe(
    "Gets or sets the draft runbook content link.",
  ).nullish(),
  "creationTime": z.string().describe(
    "Gets or sets the creation time of the runbook draft.",
  ).nullish(),
  "lastModifiedTime": z.string().describe(
    "Gets or sets the last modified time of the runbook draft.",
  ).nullish(),
  "parameters": z.record(z.string(), RunbookParameterInput.nullable()).describe(
    "Gets or sets the runbook draft parameters.",
  ).nullish(),
  "outputTypes": z.array(z.string()).describe(
    "Gets or sets the runbook output types.",
  ).nullish(),
});

const ContentHashCreate: z.ZodType = z.object({
  "algorithm": z.string().nullish(),
  "value": z.string().nullish(),
});

const ContentLinkCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "contentHash": ContentHashCreate.nullish(),
  "version": z.string().nullish(),
});

const RunbookParameterCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "isMandatory": z.boolean().nullish(),
  "position": z.number().int().nullish(),
  "defaultValue": z.string().nullish(),
});

const RunbookDraftCreate: z.ZodType = z.object({
  "inEdit": z.boolean().nullish(),
  "draftContentLink": ContentLinkCreate.nullish(),
  "creationTime": z.string().nullish(),
  "lastModifiedTime": z.string().nullish(),
  "parameters": z.record(z.string(), RunbookParameterCreate.nullable())
    .nullish(),
  "outputTypes": z.array(z.string()).nullish(),
});

const RunbookCreateOrUpdatePropertiesCreate: z.ZodType = z.object({
  "logVerbose": z.boolean().nullish(),
  "logProgress": z.boolean().nullish(),
  "runtimeEnvironment": z.string().nullish(),
  "runbookType": z.string().nullish(),
  "draft": RunbookDraftCreate.nullish(),
  "publishContentLink": ContentLinkCreate.nullish(),
  "description": z.string().nullish(),
  "logActivityTrace": z.number().int().nullish(),
});

const RunbookUpdatePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "logVerbose": z.boolean().nullish(),
  "logProgress": z.boolean().nullish(),
  "logActivityTrace": z.number().int().nullish(),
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

const ContentHash = z.looseObject({
  "algorithm": z.string().describe(
    "Gets or sets the content hash algorithm used to hash the content.",
  ).nullish(),
  "value": z.string().describe(
    "Gets or sets expected hash value of the content.",
  ).nullish(),
});

const ContentLink = z.looseObject({
  "uri": z.string().describe("Gets or sets the uri of content.").nullish(),
  "contentHash": ContentHash.describe("Gets or sets the hash.").nullish(),
  "version": z.string().describe("Gets or sets the version of the content.")
    .nullish(),
});

const RunbookParameter = z.looseObject({
  "type": z.string().describe("Gets or sets the type of the parameter.")
    .nullish(),
  "isMandatory": z.boolean().describe(
    "Gets or sets a Boolean value to indicate whether the parameter is mandatory or not.",
  ).nullish(),
  "position": z.number().int().describe(
    "Get or sets the position of the parameter.",
  ).nullish(),
  "defaultValue": z.string().describe(
    "Gets or sets the default value of parameter.",
  ).nullish(),
});

const RunbookDraft = z.looseObject({
  "inEdit": z.boolean().describe(
    "Gets or sets whether runbook is in edit mode.",
  ).nullish(),
  "draftContentLink": ContentLink.describe(
    "Gets or sets the draft runbook content link.",
  ).nullish(),
  "creationTime": z.string().describe(
    "Gets or sets the creation time of the runbook draft.",
  ).nullish(),
  "lastModifiedTime": z.string().describe(
    "Gets or sets the last modified time of the runbook draft.",
  ).nullish(),
  "parameters": z.record(z.string(), RunbookParameter.nullable()).describe(
    "Gets or sets the runbook draft parameters.",
  ).nullish(),
  "outputTypes": z.array(z.string()).describe(
    "Gets or sets the runbook output types.",
  ).nullish(),
});

const RunbookProperties = z.looseObject({
  "runtimeEnvironment": z.string().describe(
    "Runtime Environment of the runbook execution.",
  ).nullish(),
  "runbookType": z.string().describe("Gets or sets the type of the runbook.")
    .nullish(),
  "publishContentLink": ContentLink.describe(
    "Gets or sets the published runbook content link.",
  ).nullish(),
  "state": z.string().describe("Gets or sets the state of the runbook.")
    .nullish(),
  "logVerbose": z.boolean().describe("Gets or sets verbose log option.")
    .nullish(),
  "logProgress": z.boolean().describe("Gets or sets progress log option.")
    .nullish(),
  "logActivityTrace": z.number().int().describe(
    "Gets or sets the option to log activity trace of the runbook.",
  ).nullish(),
  "jobCount": z.number().int().describe(
    "Gets or sets the job count of the runbook.",
  ).nullish(),
  "parameters": z.record(z.string(), RunbookParameter.nullable()).describe(
    "Gets or sets the runbook parameters.",
  ).nullish(),
  "outputTypes": z.array(z.string()).describe(
    "Gets or sets the runbook output types.",
  ).nullish(),
  "draft": RunbookDraft.describe("Gets or sets the draft runbook properties.")
    .nullish(),
  "provisioningState": z.literal("Succeeded").describe(
    "Gets or sets the provisioning state of the runbook.",
  ).nullish(),
  "lastModifiedBy": z.string().describe("Gets or sets the last modified by.")
    .nullish(),
  "creationTime": z.string().describe("Gets or sets the creation time.")
    .nullish(),
  "lastModifiedTime": z.string().describe(
    "Gets or sets the last modified time.",
  ).nullish(),
  "description": z.string().describe("Gets or sets the description.").nullish(),
});

const Runbook = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The runbook name.").nullish(),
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
  "properties": RunbookProperties.describe(
    "Gets or sets the runbook properties.",
  ).nullish(),
  "etag": z.string().describe("Gets or sets the etag of the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RunbookCreateOrUpdatePropertiesCreate.nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": RunbookUpdatePropertiesUpdate.nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "automationAccountName": z.string().describe(
    "Path parameter automationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the automation-account-runbook (path parameter runbookName).",
  ).optional(),
  "properties": z.object({
    "logVerbose": z.boolean().describe("Gets or sets verbose log option.")
      .nullish(),
    "logProgress": z.boolean().describe("Gets or sets progress log option.")
      .nullish(),
    "runtimeEnvironment": z.string().describe("Environment of the runbook.")
      .nullish(),
    "runbookType": z.string().describe(
      "Gets or sets the type of the runbook. Known values: Script, Graph, PowerShellWorkflow, PowerShell, GraphPowerShellWorkflow, GraphPowerShell, Python2, Python3, Python, PowerShell72.",
    ).nullish(),
    "draft": RunbookDraftInput.describe(
      "Gets or sets the draft runbook properties.",
    ).nullish(),
    "publishContentLink": ContentLinkInput.describe(
      "Gets or sets the published runbook content link.",
    ).nullish(),
    "description": z.string().describe(
      "Gets or sets the description of the runbook.",
    ).nullish(),
    "logActivityTrace": z.number().int().describe(
      "Gets or sets the activity-level tracing options of the runbook.",
    ).nullish(),
  }).describe("Gets or sets runbook create or update properties.").nullish(),
  "location": z.string().describe("Gets or sets the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the tags attached to the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/runbooks. Registered at `@swamp/azure/automation/automation-account-runbook`. */
export const model = {
  type: "@swamp/azure/automation/automation-account-runbook",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, automationAccountName, name, properties, location, tags",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: runbookDraftPublish",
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
        "Microsoft.Automation/automationAccounts/runbooks as last read from Azure",
      schema: Runbook,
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
        "A automation-account-runbook found by list, named from its ARM ID",
      schema: Runbook,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation-account-runbook, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieve the runbook identified by runbook name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-runbook is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the runbook identified by runbook name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the runbook by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List automation-account-runbook resources; each is stored as an item named from its ARM ID. Operations: listByAutomationAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByAutomationAccount"]).default(
          "listByAutomationAccount",
        )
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
    "getContent": {
      description:
        "Retrieve the content of runbook draft identified by runbook name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getContent"],
          "getContent",
          args,
          false,
        ),
    },
    "replaceContent": {
      description: "Replaces the runbook draft content.",
      arguments: z.object({
        "body": z.string().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replaceContent"],
          "replaceContent",
          args,
          true,
        ),
    },
    "runbookDraftGet": {
      description: "Retrieve the runbook draft identified by runbook name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runbookDraftGet"],
          "runbookDraftGet",
          args,
          false,
        ),
    },
    "undoEdit": {
      description:
        "Undo draft edit to last known published state identified by runbook name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["undoEdit"], "undoEdit", args, true),
    },
    "publish": {
      description: "Publish runbook draft.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["publish"], "publish", args, true),
    },
    "runbookGetContent": {
      description:
        "Retrieve the content of runbook identified by runbook name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runbookGetContent"],
          "runbookGetContent",
          args,
          false,
        ),
    },
    "testJobStreamsGet": {
      description:
        "Retrieve a test job stream of the test job identified by runbook name and stream id.",
      arguments: z.object({
        "jobStreamId": z.string().describe("Path parameter jobStreamId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testJobStreamsGet"],
          "testJobStreamsGet",
          args,
          false,
        ),
    },
    "listByTestJob": {
      description:
        "Retrieve a list of test job streams identified by runbook name.",
      arguments: z.object({
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByTestJob"],
          "listByTestJob",
          args,
          false,
        ),
    },
    "runbooksCreate": {
      description: "Create a test job of the runbook.",
      arguments: z.object({
        "parameters": z.record(z.string(), z.string().nullable()).describe(
          "Gets or sets the parameters of the test job.",
        ).nullish(),
        "runOn": z.string().describe(
          "Gets or sets the runOn which specifies the group name where the job is to be executed.",
        ).nullish(),
        "runtimeEnvironment": z.string().describe(
          "The runtime Environment Name on which job needs to be tested",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runbooksCreate"],
          "runbooksCreate",
          args,
          true,
        ),
    },
    "testJobGet": {
      description: "Retrieve the test job for the specified runbook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testJobGet"],
          "testJobGet",
          args,
          false,
        ),
    },
    "resume": {
      description: "Resume the test job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resume"], "resume", args, true),
    },
    "stop": {
      description: "Stop the test job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "suspend": {
      description: "Suspend the test job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["suspend"], "suspend", args, true),
    },
    "runbookDraftPublish": {
      description: "Publish runbook draft.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runbookDraftPublish"],
          "runbookDraftPublish",
          args,
          true,
        ),
    },
  },
};
