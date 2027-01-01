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

// Auto-generated extension model for @swamp/azure/blueprint/blueprint-assignment-assignment-operation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Blueprint/blueprintAssignments/assignmentOperations.
 *
 * Get a blueprint assignment operation.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprintAssignments/{assignmentName}/assignmentOperations/{assignmentOperationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprintAssignments/{assignmentName}/assignmentOperations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Blueprint",
    "resourceType": "blueprintAssignments/assignmentOperations",
    "instancePath":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprintAssignments/{assignmentName}/assignmentOperations/{assignmentOperationName}",
    "pathParams": {
      "resourceScope": "resourceScope",
      "assignmentName": "assignmentName",
      "assignmentOperationName": "name",
    },
    "knownApiVersions": [
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AzureResourceManagerError = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe("Error message.").nullish(),
});

const AssignmentJobCreatedResource = z.looseObject({
  "id": z.string().describe("String Id used to locate any resource on Azure.")
    .nullish(),
  "type": z.string().describe("Type of this resource.").nullish(),
  "name": z.string().describe("Name of this resource.").nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "Additional properties in a dictionary.",
  ).nullish(),
});

const AssignmentDeploymentJobResult = z.looseObject({
  "error": AzureResourceManagerError.describe(
    "Contains error details if deployment job failed.",
  ).nullish(),
  "resources": z.array(AssignmentJobCreatedResource).describe(
    "Resources created as result of the deployment job.",
  ).nullish(),
});

const AssignmentDeploymentJob = z.looseObject({
  "kind": z.string().describe("Kind of job.").nullish(),
  "action": z.string().describe("Name of the action performed in this job.")
    .nullish(),
  "jobId": z.string().describe("Id of this job.").nullish(),
  "jobState": z.string().describe("State of this job.").nullish(),
  "result": AssignmentDeploymentJobResult.describe("Deployment job result.")
    .nullish(),
  "history": z.array(AssignmentDeploymentJobResult).describe(
    "Result of this deployment job for each retry.",
  ).nullish(),
  "requestUri": z.string().describe("Reference to deployment job resource id.")
    .nullish(),
});

const AssignmentOperationProperties = z.looseObject({
  "blueprintVersion": z.string().describe(
    "The published version of the blueprint definition used for the blueprint assignment operation.",
  ).nullish(),
  "assignmentState": z.string().describe(
    "State of this blueprint assignment operation.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "Create time of this blueprint assignment operation.",
  ).nullish(),
  "timeStarted": z.string().describe("Start time of the underlying deployment.")
    .nullish(),
  "timeFinished": z.string().describe(
    "Finish time of the overall underlying deployments.",
  ).nullish(),
  "deployments": z.array(AssignmentDeploymentJob).describe(
    "List of jobs in this blueprint assignment operation.",
  ).nullish(),
});

const AssignmentOperation = z.looseObject({
  "id": z.string().describe("String Id used to locate any resource on Azure.")
    .nullish(),
  "type": z.string().describe("Type of this resource.").nullish(),
  "name": z.string().describe("Name of this resource.").nullish(),
  "properties": AssignmentOperationProperties.describe(
    "Properties for AssignmentOperation.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "resourceScope": z.string().describe(
    "Resource ID this blueprint-assignment-assignment-operation applies to (path parameter resourceScope).",
  ).optional(),
  "assignmentName": z.string().describe("Path parameter assignmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the blueprint-assignment-assignment-operation (path parameter assignmentOperationName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Blueprint/blueprintAssignments/assignmentOperations. Registered at `@swamp/azure/blueprint/blueprint-assignment-assignment-operation`. */
export const model = {
  type: "@swamp/azure/blueprint/blueprint-assignment-assignment-operation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: resourceScope, assignmentName, name",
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
        "Microsoft.Blueprint/blueprintAssignments/assignmentOperations as last read from Azure",
      schema: AssignmentOperation,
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
        "A blueprint-assignment-assignment-operation found by list, named from its ARM ID",
      schema: AssignmentOperation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a blueprint assignment operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the blueprint-assignment-assignment-operation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List blueprint-assignment-assignment-operation resources; each is stored as an item named from its ARM ID. Operations: list.",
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
