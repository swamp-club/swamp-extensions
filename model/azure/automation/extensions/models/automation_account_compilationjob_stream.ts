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

// Auto-generated extension model for @swamp/azure/automation/automation-account-compilationjob-stream
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/compilationjobs/streams.
 *
 * Retrieve the job stream identified by job stream id.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/compilationjobs/{jobId}/streams/{jobStreamId}",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/compilationjobs/streams",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/compilationjobs/{jobId}/streams/{jobStreamId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "jobId": "jobId",
      "jobStreamId": "name",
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

const JobStreamProperties = z.looseObject({
  "jobStreamId": z.string().describe("Gets or sets the id of the job stream.")
    .nullish(),
  "time": z.string().describe("Gets or sets the creation time of the job.")
    .nullish(),
  "streamType": z.string().describe("Gets or sets the stream type.").nullish(),
  "streamText": z.string().describe("Gets or sets the stream text.").nullish(),
  "summary": z.string().describe("Gets or sets the summary.").nullish(),
  "value": z.record(z.string(), z.unknown().nullable()).describe(
    "Gets or sets the values of the job stream.",
  ).nullish(),
});

const JobStream = z.looseObject({
  "id": z.string().describe("Gets or sets the id of the resource.").nullish(),
  "properties": JobStreamProperties.describe(
    "Gets or sets the id of the job stream.",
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
  "automationAccountName": z.string().describe(
    "Path parameter automationAccountName.",
  ).optional(),
  "jobId": z.string().describe("Path parameter jobId.").optional(),
  "name": z.string().describe(
    "Name of the automation-account-compilationjob-stream (path parameter jobStreamId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/compilationjobs/streams. Registered at `@swamp/azure/automation/automation-account-compilationjob-stream`. */
export const model = {
  type: "@swamp/azure/automation/automation-account-compilationjob-stream",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, automationAccountName, jobId, name",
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
        "Microsoft.Automation/automationAccounts/compilationjobs/streams as last read from Azure",
      schema: JobStream,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Retrieve the job stream identified by job stream id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-compilationjob-stream is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
