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

// Auto-generated extension model for @swamp/azure/containerregistry/registry-run
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerRegistry/registries/runs.
 *
 * Run resource properties
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/runs/{runId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/runs/{runId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/runs",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
  "getLogSasUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/runs/{runId}/listLogSasUrl",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/runs/{runId}/cancel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerRegistry",
    "resourceType": "registries/runs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/runs/{runId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "registryName": "registryName",
      "runId": "name",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2019-06-01-preview",
      "2019-04-01",
      "2018-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const ImageDescriptor = z.looseObject({
  "registry": z.string().describe("The registry login server.").nullish(),
  "repository": z.string().describe("The repository name.").nullish(),
  "tag": z.string().describe("The tag name.").nullish(),
  "digest": z.string().describe(
    "The sha256-based digest of the image manifest.",
  ).nullish(),
});

const ImageUpdateTrigger = z.looseObject({
  "id": z.string().describe("The unique ID of the trigger.").nullish(),
  "timestamp": z.string().describe(
    "The timestamp when the image update happened.",
  ).nullish(),
  "images": z.array(ImageDescriptor).describe(
    "The list of image updates that caused the build.",
  ).nullish(),
});

const SourceTriggerDescriptor = z.looseObject({
  "id": z.string().describe("The unique ID of the trigger.").nullish(),
  "eventType": z.string().describe("The event type of the trigger.").nullish(),
  "commitId": z.string().describe("The unique ID that identifies a commit.")
    .nullish(),
  "pullRequestId": z.string().describe(
    "The unique ID that identifies pull request.",
  ).nullish(),
  "repositoryUrl": z.string().describe("The repository URL.").nullish(),
  "branchName": z.string().describe("The branch name in the repository.")
    .nullish(),
  "providerType": z.string().describe("The source control provider type.")
    .nullish(),
});

const TimerTriggerDescriptor = z.looseObject({
  "timerTriggerName": z.string().describe(
    "The timer trigger name that caused the run.",
  ).nullish(),
  "scheduleOccurrence": z.string().describe(
    "The occurrence that triggered the run.",
  ).nullish(),
});

const PlatformProperties = z.looseObject({
  "os": z.string().describe("The operating system type required for the run.")
    .nullish(),
  "architecture": z.string().describe("The OS architecture.").nullish(),
  "variant": z.string().describe("Variant of the CPU.").nullish(),
});

const AgentProperties = z.looseObject({
  "cpu": z.number().int().describe(
    "The CPU configuration in terms of number of cores required for the run.",
  ).nullish(),
});

const RunProperties = z.looseObject({
  "runId": z.string().describe("The unique identifier for the run.").nullish(),
  "status": z.string().describe("The current status of the run.").nullish(),
  "lastUpdatedTime": z.string().describe("The last updated time for the run.")
    .nullish(),
  "runType": z.string().describe("The type of run.").nullish(),
  "agentPoolName": z.string().describe("The dedicated agent pool for the run.")
    .nullish(),
  "createTime": z.string().describe("The time the run was scheduled.")
    .nullish(),
  "startTime": z.string().describe("The time the run started.").nullish(),
  "finishTime": z.string().describe("The time the run finished.").nullish(),
  "outputImages": z.array(ImageDescriptor).describe(
    "The list of all images that were generated from the run. This is applicable if the run generates base image dependencies.",
  ).nullish(),
  "task": z.string().describe("The task against which run was scheduled.")
    .nullish(),
  "imageUpdateTrigger": ImageUpdateTrigger.describe(
    "The image update trigger that caused the run. This is applicable if the task has base image trigger configured.",
  ).nullish(),
  "sourceTrigger": SourceTriggerDescriptor.describe(
    "The source trigger that caused the run.",
  ).nullish(),
  "timerTrigger": TimerTriggerDescriptor.describe(
    "The timer trigger that caused the run.",
  ).nullish(),
  "platform": PlatformProperties.describe(
    "The platform properties against which the run will happen.",
  ).nullish(),
  "agentConfiguration": AgentProperties.describe(
    "The machine configuration of the run agent.",
  ).nullish(),
  "sourceRegistryAuth": z.string().describe(
    "The scope of the credentials that were used to login to the source registry during this run.",
  ).nullish(),
  "customRegistries": z.array(z.string()).describe(
    "The list of custom registries that were logged in during this run.",
  ).nullish(),
  "runErrorMessage": z.string().describe(
    "The error message received from backend systems after the run is scheduled.",
  ).nullish(),
  "updateTriggerToken": z.string().describe(
    "The update trigger token passed for the Run.",
  ).nullish(),
  "logArtifact": ImageDescriptor.describe(
    "The image description for the log artifact.",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state of a run.")
    .nullish(),
  "isArchiveEnabled": z.boolean().describe(
    "The value that indicates whether archiving is enabled or not.",
  ).nullish(),
});

const Run = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The run ID.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RunProperties.describe("The properties of a run.").nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "isArchiveEnabled": z.boolean().nullish(),
});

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
  "registryName": z.string().describe("Path parameter registryName.")
    .optional(),
  "name": z.string().describe(
    "Name of the registry-run (path parameter runId).",
  ).optional(),
  "isArchiveEnabled": z.boolean().describe(
    "The value that indicates whether archiving is enabled or not.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerRegistry/registries/runs. Registered at `@swamp/azure/containerregistry/registry-run`. */
export const model = {
  type: "@swamp/azure/containerregistry/registry-run",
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
        "Microsoft.ContainerRegistry/registries/runs as last read from Azure",
      schema: Run,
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
      description: "A registry-run found by list, named from its ARM ID",
      schema: Run,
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
      description: "Gets the detailed information for a given run.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registry-run is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch the run properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List registry-run resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The runs filter to apply on the operation. Arithmetic operators are not supported. The allowed string function is 'contains'. All logical operators except 'Not', 'Has', 'All' are allowed.",
        ).optional(),
        "$top": z.number().int().describe(
          "$top is supported for get list of runs, which limits the maximum number of runs to return.",
        ).optional(),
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
    "getLogSasUrl": {
      description: "Gets a link to download the run logs.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getLogSasUrl"],
          "getLogSasUrl",
          args,
          false,
          "secretResult",
        ),
    },
    "cancel": {
      description: "Cancel an existing run.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
  },
};
