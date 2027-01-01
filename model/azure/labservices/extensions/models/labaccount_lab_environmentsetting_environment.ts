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

// Auto-generated extension model for @swamp/azure/labservices/labaccount-lab-environmentsetting-environment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.LabServices/labaccounts/labs/environmentsettings/environments.
 *
 * Get environment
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/environments/{environmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/environments/{environmentName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/environments/{environmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/environments/{environmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/environments",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-15",
    ],
  },
  "claim": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/environments/{environmentName}/claim",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
  "resetPassword": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/environments/{environmentName}/resetPassword",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "environmentId",
        "wire": "environmentId",
      },
      {
        "arg": "username",
        "wire": "username",
      },
      {
        "arg": "password",
        "wire": "password",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/environments/{environmentName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/environments/{environmentName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.LabServices",
    "resourceType": "labaccounts/labs/environmentsettings/environments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labaccounts/{labAccountName}/labs/{labName}/environmentsettings/{environmentSettingName}/environments/{environmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labAccountName": "labAccountName",
      "labName": "labName",
      "environmentSettingName": "environmentSettingName",
      "environmentName": "name",
    },
    "knownApiVersions": [
      "2018-10-15",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ResourceSetCreate: z.ZodType = z.object({
  "vmResourceId": z.string().nullish(),
  "resourceSettingId": z.string().nullish(),
});

const EnvironmentPropertiesCreate: z.ZodType = z.object({
  "resourceSets": ResourceSetCreate.nullish(),
  "provisioningState": z.string().nullish(),
  "uniqueIdentifier": z.string().nullish(),
});

const ResourceSetFragmentUpdate: z.ZodType = z.object({
  "vmResourceId": z.string().nullish(),
  "resourceSettingId": z.string().nullish(),
});

const EnvironmentPropertiesFragmentUpdate: z.ZodType = z.object({
  "resourceSets": ResourceSetFragmentUpdate.nullish(),
  "provisioningState": z.string().nullish(),
  "uniqueIdentifier": z.string().nullish(),
});

const ResourceSet = z.looseObject({
  "vmResourceId": z.string().describe("VM resource Id for the environment")
    .nullish(),
  "resourceSettingId": z.string().describe(
    "resourceSettingId for the environment",
  ).nullish(),
});

const NetworkInterface = z.looseObject({
  "privateIpAddress": z.string().describe("PrivateIp address of the Compute VM")
    .nullish(),
  "sshAuthority": z.string().describe("Connection information for Linux")
    .nullish(),
  "rdpAuthority": z.string().describe("Connection information for Windows")
    .nullish(),
  "username": z.string().describe("Username of the VM").nullish(),
});

const LatestOperationResult = z.looseObject({
  "status": z.string().describe("The current status of the operation.")
    .nullish(),
  "errorCode": z.string().describe("Error code on failure.").nullish(),
  "errorMessage": z.string().describe("The error message.").nullish(),
  "requestUri": z.string().describe("Request URI of the operation.").nullish(),
  "httpMethod": z.string().describe(
    "The HttpMethod - PUT/POST/DELETE for the operation.",
  ).nullish(),
  "operationUrl": z.string().describe(
    "The URL to use to check long-running operation status",
  ).nullish(),
});

const EnvironmentProperties = z.looseObject({
  "resourceSets": ResourceSet.describe(
    "The set of a VM and the setting id it was created for",
  ).nullish(),
  "claimedByUserObjectId": z.string().describe(
    "The AAD object Id of the user who has claimed the environment",
  ).nullish(),
  "claimedByUserPrincipalId": z.string().describe(
    "The user principal Id of the user who has claimed the environment",
  ).nullish(),
  "claimedByUserName": z.string().describe(
    "The name or email address of the user who has claimed the environment",
  ).nullish(),
  "isClaimed": z.boolean().describe("Is the environment claimed or not")
    .nullish(),
  "lastKnownPowerState": z.string().describe(
    "Last known power state of the environment",
  ).nullish(),
  "networkInterface": NetworkInterface.describe(
    "Network details of the environment",
  ).nullish(),
  "totalUsage": z.string().describe(
    "How long the environment has been used by a lab user",
  ).nullish(),
  "passwordLastReset": z.string().describe(
    "When the password was last reset on the environment.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource.",
  ).nullish(),
  "uniqueIdentifier": z.string().describe(
    "The unique immutable identifier of a resource (Guid).",
  ).nullish(),
  "latestOperationResult": LatestOperationResult.describe(
    "The details of the latest operation. ex: status, error",
  ).nullish(),
});

const Environment = z.looseObject({
  "id": z.string().describe("The identifier of the resource.").nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "location": z.string().describe("The location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
  "properties": EnvironmentProperties.describe(
    "The properties of the Environment resource",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": EnvironmentPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": EnvironmentPropertiesFragmentUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "labAccountName": z.string().describe("Path parameter labAccountName.")
    .optional(),
  "labName": z.string().describe("Path parameter labName.").optional(),
  "environmentSettingName": z.string().describe(
    "Path parameter environmentSettingName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the labaccount-lab-environmentsetting-environment (path parameter environmentName).",
  ).optional(),
  "location": z.string().describe("The location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
  "properties": z.object({
    "resourceSets": z.object({
      "vmResourceId": z.string().describe("VM resource Id for the environment")
        .nullish(),
      "resourceSettingId": z.string().describe(
        "resourceSettingId for the environment",
      ).nullish(),
    }).describe("The set of a VM and the setting id it was created for")
      .nullish(),
    "provisioningState": z.string().describe(
      "The provisioning status of the resource.",
    ).nullish(),
    "uniqueIdentifier": z.string().describe(
      "The unique immutable identifier of a resource (Guid).",
    ).nullish(),
  }).describe("The properties of the Environment resource").nullish(),
});

/** Swamp extension model for Microsoft.LabServices/labaccounts/labs/environmentsettings/environments. Registered at `@swamp/azure/labservices/labaccount-lab-environmentsetting-environment`. */
export const model = {
  type:
    "@swamp/azure/labservices/labaccount-lab-environmentsetting-environment",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, labAccountName, labName, environmentSettingName, name, location, tags, properties",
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
        "Microsoft.LabServices/labaccounts/labs/environmentsettings/environments as last read from Azure",
      schema: Environment,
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
        "A labaccount-lab-environmentsetting-environment found by list, named from its ARM ID",
      schema: Environment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the labaccount-lab-environmentsetting-environment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get environment",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=networkInterface)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the labaccount-lab-environmentsetting-environment is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=networkInterface)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Modify properties of environments.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete environment. This operation can take a while to complete",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List labaccount-lab-environmentsetting-environment resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=networkInterface)'",
        ).optional(),
        "$filter": z.string().describe("The filter to apply to the operation.")
          .optional(),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation.",
        ).optional(),
        "$orderby": z.string().describe(
          "The ordering expression for the results, using OData notation.",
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
    "claim": {
      description: "Claims the environment and assigns it to the user",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["claim"], "claim", args, true),
    },
    "resetPassword": {
      description:
        "Resets the user password on an environment This operation can take a while to complete",
      arguments: z.object({
        "environmentId": z.string().describe(
          "The resourceId of the environment",
        ).nullish(),
        "username": z.string().describe(
          "The username for which the password will be reset.",
        ).nullish(),
        "password": z.string().meta({ sensitive: true }).describe(
          "The password to assign to the user specified in",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetPassword"],
          "resetPassword",
          args,
          true,
        ),
    },
    "start": {
      description:
        "Starts an environment by starting all resources inside the environment. This operation can take a while to complete",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description:
        "Stops an environment by stopping all resources inside the environment This operation can take a while to complete",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
