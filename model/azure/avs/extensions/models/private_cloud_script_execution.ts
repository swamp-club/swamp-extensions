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

// Auto-generated extension model for @swamp/azure/avs/private-cloud-script-execution
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AVS/privateClouds/scriptExecutions.
 *
 * An instance of a script executed by a user - custom or AVS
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/scriptExecutions/{scriptExecutionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/scriptExecutions/{scriptExecutionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/scriptExecutions/{scriptExecutionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/scriptExecutions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
    ],
  },
  "getExecutionLogs": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/scriptExecutions/{scriptExecutionName}/getExecutionLogs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AVS",
    "resourceType": "privateClouds/scriptExecutions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/scriptExecutions/{scriptExecutionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "privateCloudName": "privateCloudName",
      "scriptExecutionName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ScriptExecutionParameterInput = z.looseObject({
  "type": z.string().describe(
    "script execution parameter type Known values: Value, SecureValue, Credential.",
  ),
  "name": z.string().describe("The parameter name"),
});

const ScriptExecutionPropertiesInput = z.object({
  "scriptCmdletId": z.string().describe(
    "A reference to the script cmdlet resource if user is running a AVS script",
  ).nullish(),
  "parameters": z.array(ScriptExecutionParameterInput).describe(
    "Parameters the script will accept",
  ).nullish(),
  "hiddenParameters": z.array(ScriptExecutionParameterInput).describe(
    "Parameters that will be hidden/not visible to ARM, such as passwords and\ncredentials",
  ).nullish(),
  "failureReason": z.string().describe(
    "Error message if the script was able to run, but if the script itself had\nerrors or powershell threw an exception",
  ).nullish(),
  "timeout": z.string().describe("Time limit for execution"),
  "retention": z.string().describe(
    "Time to live for the resource. If not provided, will be available for 60 days",
  ).nullish(),
  "output": z.array(z.string()).describe(
    "Standard output stream from the powershell execution",
  ).nullish(),
  "namedOutputs": z.record(z.string(), z.unknown().nullable()).describe(
    "User-defined dictionary.",
  ).nullish(),
});

const ScriptSecureStringExecutionParameterCreate: z.ZodType = z.object({
  "type": z.literal("SecureValue"),
  "name": z.string().nullish(),
  "secureValue": z.string().nullish(),
});

const ScriptStringExecutionParameterCreate: z.ZodType = z.object({
  "type": z.literal("Value"),
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const PSCredentialExecutionParameterCreate: z.ZodType = z.object({
  "type": z.literal("Credential"),
  "name": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const ScriptExecutionParameterCreate: z.ZodType = z.union([
  ScriptSecureStringExecutionParameterCreate,
  ScriptStringExecutionParameterCreate,
  PSCredentialExecutionParameterCreate,
  z.object({
    "type": z.string().nullish(),
    "name": z.string().nullish(),
  }),
]);

const ScriptExecutionPropertiesCreate: z.ZodType = z.object({
  "scriptCmdletId": z.string().nullish(),
  "parameters": z.array(ScriptExecutionParameterCreate).nullish(),
  "hiddenParameters": z.array(ScriptExecutionParameterCreate).nullish(),
  "failureReason": z.string().nullish(),
  "timeout": z.string().nullish(),
  "retention": z.string().nullish(),
  "output": z.array(z.string()).nullish(),
  "namedOutputs": z.record(z.string(), z.unknown().nullable()).nullish(),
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

const ScriptExecutionParameter = z.looseObject({
  "type": z.string().describe("script execution parameter type").nullish(),
  "name": z.string().describe("The parameter name").nullish(),
});

const ScriptExecutionProperties = z.looseObject({
  "scriptCmdletId": z.string().describe(
    "A reference to the script cmdlet resource if user is running a AVS script",
  ).nullish(),
  "parameters": z.array(ScriptExecutionParameter).describe(
    "Parameters the script will accept",
  ).nullish(),
  "hiddenParameters": z.array(ScriptExecutionParameter).describe(
    "Parameters that will be hidden/not visible to ARM, such as passwords and\ncredentials",
  ).nullish(),
  "failureReason": z.string().describe(
    "Error message if the script was able to run, but if the script itself had\nerrors or powershell threw an exception",
  ).nullish(),
  "timeout": z.string().describe("Time limit for execution").nullish(),
  "retention": z.string().describe(
    "Time to live for the resource. If not provided, will be available for 60 days",
  ).nullish(),
  "submittedAt": z.string().describe("Time the script execution was submitted")
    .nullish(),
  "startedAt": z.string().describe("Time the script execution was started")
    .nullish(),
  "finishedAt": z.string().describe("Time the script execution was finished")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Pending"),
    z.literal("Running"),
    z.literal("Cancelling"),
    z.literal("Cancelled"),
    z.literal("Deleting"),
  ]).describe("The state of the script execution resource").nullish(),
  "output": z.array(z.string()).describe(
    "Standard output stream from the powershell execution",
  ).nullish(),
  "namedOutputs": z.record(z.string(), z.unknown().nullable()).describe(
    "User-defined dictionary.",
  ).nullish(),
  "information": z.array(z.string()).describe(
    "Standard information out stream from the powershell execution",
  ).nullish(),
  "warnings": z.array(z.string()).describe(
    "Standard warning out stream from the powershell execution",
  ).nullish(),
  "errors": z.array(z.string()).describe(
    "Standard error output stream from the powershell execution",
  ).nullish(),
});

const ScriptExecution = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the script cmdlet.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScriptExecutionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ScriptExecutionPropertiesCreate.nullish(),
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
  "privateCloudName": z.string().describe("Path parameter privateCloudName.")
    .optional(),
  "name": z.string().describe(
    "Name of the private-cloud-script-execution (path parameter scriptExecutionName).",
  ).optional(),
  "properties": ScriptExecutionPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AVS/privateClouds/scriptExecutions. Registered at `@swamp/azure/avs/private-cloud-script-execution`. */
export const model = {
  type: "@swamp/azure/avs/private-cloud-script-execution",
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
        "Microsoft.AVS/privateClouds/scriptExecutions as last read from Azure",
      schema: ScriptExecution,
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
        "A private-cloud-script-execution found by list, named from its ARM ID",
      schema: ScriptExecution,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-cloud-script-execution, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ScriptExecution",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-cloud-script-execution is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a ScriptExecution",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List private-cloud-script-execution resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "getExecutionLogs": {
      description: "Return the logs for a script execution resource",
      arguments: z.object({
        "body": z.array(z.string()).describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getExecutionLogs"],
          "getExecutionLogs",
          args,
          false,
        ),
    },
  },
};
