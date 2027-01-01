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

// Auto-generated extension model for @swamp/azure/appplatform/spring-config-server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/configServers.
 *
 * Get the config server and its properties.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configServers/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configServers/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configServers/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configServers/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configServers",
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
    "resourceType": "Spring/configServers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configServers/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
    },
    "knownApiVersions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
    "fieldVersions": [
      [
        "properties.enabledState",
        "2023-05-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ErrorSchemaInput = z.object({
  "code": z.string().describe("The code of error.").nullish(),
  "message": z.string().describe("The message of error.").nullish(),
});

const GitPatternRepositoryInput = z.object({
  "name": z.string().describe("Name of the repository"),
  "pattern": z.array(z.string()).describe(
    "Collection of pattern of the repository",
  ).nullish(),
  "uri": z.string().describe("URI of the repository"),
  "label": z.string().describe("Label of the repository").nullish(),
  "searchPaths": z.array(z.string()).describe(
    "Searching path of the repository",
  ).nullish(),
  "username": z.string().describe("Username of git repository basic auth.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password of git repository basic auth.",
  ).nullish(),
  "hostKey": z.string().describe("Public sshKey of git repository.").nullish(),
  "hostKeyAlgorithm": z.string().describe("SshKey algorithm of git repository.")
    .nullish(),
  "privateKey": z.string().describe(
    "Private sshKey algorithm of git repository.",
  ).nullish(),
  "strictHostKeyChecking": z.boolean().describe(
    "Strict host key checking or not.",
  ).nullish(),
});

const ConfigServerGitPropertyInput = z.object({
  "repositories": z.array(GitPatternRepositoryInput).describe(
    "Repositories of git.",
  ).nullish(),
  "uri": z.string().describe("URI of the repository"),
  "label": z.string().describe("Label of the repository").nullish(),
  "searchPaths": z.array(z.string()).describe(
    "Searching path of the repository",
  ).nullish(),
  "username": z.string().describe("Username of git repository basic auth.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password of git repository basic auth.",
  ).nullish(),
  "hostKey": z.string().describe("Public sshKey of git repository.").nullish(),
  "hostKeyAlgorithm": z.string().describe("SshKey algorithm of git repository.")
    .nullish(),
  "privateKey": z.string().describe(
    "Private sshKey algorithm of git repository.",
  ).nullish(),
  "strictHostKeyChecking": z.boolean().describe(
    "Strict host key checking or not.",
  ).nullish(),
});

const ConfigServerSettingsInput = z.object({
  "gitProperty": ConfigServerGitPropertyInput.describe(
    "Property of git environment.",
  ).nullish(),
});

const ConfigServerPropertiesInput = z.object({
  "error": ErrorSchemaInput.describe("Error when apply config server settings.")
    .nullish(),
  "enabledState": z.string().describe(
    "Enabled state of the config server. This is only used in Consumption tier. Known values: Enabled, Disabled.",
  ).nullish(),
  "configServer": ConfigServerSettingsInput.describe(
    "Settings of config server.",
  ).nullish(),
});

const ErrorSchemaCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
});

const GitPatternRepositoryCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "pattern": z.array(z.string()).nullish(),
  "uri": z.string().nullish(),
  "label": z.string().nullish(),
  "searchPaths": z.array(z.string()).nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "hostKey": z.string().nullish(),
  "hostKeyAlgorithm": z.string().nullish(),
  "privateKey": z.string().nullish(),
  "strictHostKeyChecking": z.boolean().nullish(),
});

const ConfigServerGitPropertyCreate: z.ZodType = z.object({
  "repositories": z.array(GitPatternRepositoryCreate).nullish(),
  "uri": z.string().nullish(),
  "label": z.string().nullish(),
  "searchPaths": z.array(z.string()).nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "hostKey": z.string().nullish(),
  "hostKeyAlgorithm": z.string().nullish(),
  "privateKey": z.string().nullish(),
  "strictHostKeyChecking": z.boolean().nullish(),
});

const ConfigServerSettingsCreate: z.ZodType = z.object({
  "gitProperty": ConfigServerGitPropertyCreate.nullish(),
});

const ConfigServerPropertiesCreate: z.ZodType = z.object({
  "error": ErrorSchemaCreate.nullish(),
  "enabledState": z.string().nullish(),
  "configServer": ConfigServerSettingsCreate.nullish(),
});

const ErrorSchemaUpdate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
});

const GitPatternRepositoryUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "pattern": z.array(z.string()).nullish(),
  "uri": z.string().nullish(),
  "label": z.string().nullish(),
  "searchPaths": z.array(z.string()).nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "hostKey": z.string().nullish(),
  "hostKeyAlgorithm": z.string().nullish(),
  "privateKey": z.string().nullish(),
  "strictHostKeyChecking": z.boolean().nullish(),
});

const ConfigServerGitPropertyUpdate: z.ZodType = z.object({
  "repositories": z.array(GitPatternRepositoryUpdate).nullish(),
  "uri": z.string().nullish(),
  "label": z.string().nullish(),
  "searchPaths": z.array(z.string()).nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "hostKey": z.string().nullish(),
  "hostKeyAlgorithm": z.string().nullish(),
  "privateKey": z.string().nullish(),
  "strictHostKeyChecking": z.boolean().nullish(),
});

const ConfigServerSettingsUpdate: z.ZodType = z.object({
  "gitProperty": ConfigServerGitPropertyUpdate.nullish(),
});

const ConfigServerPropertiesUpdate: z.ZodType = z.object({
  "error": ErrorSchemaUpdate.nullish(),
  "enabledState": z.string().nullish(),
  "configServer": ConfigServerSettingsUpdate.nullish(),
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
    "The timestamp of resource modification (UTC).",
  ).nullish(),
});

const ConfigServerResourceRequests = z.looseObject({
  "cpu": z.string().describe("CPU allocated to each Config Server instance")
    .nullish(),
  "memory": z.string().describe(
    "Memory allocated to each Config Server instance",
  ).nullish(),
  "instanceCount": z.number().int().describe(
    "Instance count of the Config Server",
  ).nullish(),
});

const ConfigServerInstance = z.looseObject({
  "name": z.string().describe("Name of the Config Server instance").nullish(),
  "status": z.string().describe("Status of the Config Server instance")
    .nullish(),
});

const ErrorSchema = z.looseObject({
  "code": z.string().describe("The code of error.").nullish(),
  "message": z.string().describe("The message of error.").nullish(),
});

const GitPatternRepository = z.looseObject({
  "name": z.string().describe("Name of the repository").nullish(),
  "pattern": z.array(z.string()).describe(
    "Collection of pattern of the repository",
  ).nullish(),
  "uri": z.string().describe("URI of the repository").nullish(),
  "label": z.string().describe("Label of the repository").nullish(),
  "searchPaths": z.array(z.string()).describe(
    "Searching path of the repository",
  ).nullish(),
  "username": z.string().describe("Username of git repository basic auth.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password of git repository basic auth.",
  ).nullish(),
  "hostKey": z.string().describe("Public sshKey of git repository.").nullish(),
  "hostKeyAlgorithm": z.string().describe("SshKey algorithm of git repository.")
    .nullish(),
  "privateKey": z.string().describe(
    "Private sshKey algorithm of git repository.",
  ).nullish(),
  "strictHostKeyChecking": z.boolean().describe(
    "Strict host key checking or not.",
  ).nullish(),
});

const ConfigServerGitProperty = z.looseObject({
  "repositories": z.array(GitPatternRepository).describe("Repositories of git.")
    .nullish(),
  "uri": z.string().describe("URI of the repository").nullish(),
  "label": z.string().describe("Label of the repository").nullish(),
  "searchPaths": z.array(z.string()).describe(
    "Searching path of the repository",
  ).nullish(),
  "username": z.string().describe("Username of git repository basic auth.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password of git repository basic auth.",
  ).nullish(),
  "hostKey": z.string().describe("Public sshKey of git repository.").nullish(),
  "hostKeyAlgorithm": z.string().describe("SshKey algorithm of git repository.")
    .nullish(),
  "privateKey": z.string().describe(
    "Private sshKey algorithm of git repository.",
  ).nullish(),
  "strictHostKeyChecking": z.boolean().describe(
    "Strict host key checking or not.",
  ).nullish(),
});

const ConfigServerSettings = z.looseObject({
  "gitProperty": ConfigServerGitProperty.describe(
    "Property of git environment.",
  ).nullish(),
});

const ConfigServerProperties = z.looseObject({
  "provisioningState": z.string().describe("State of the config server.")
    .nullish(),
  "resourceRequests": ConfigServerResourceRequests.describe(
    "The requested resource quantity for required CPU and Memory, only available in Enterprise Plan.",
  ).nullish(),
  "instances": z.array(ConfigServerInstance).describe(
    "Collection of instances belong to Config Server, only available in Enterprise Plan.",
  ).nullish(),
  "error": ErrorSchema.describe("Error when apply config server settings.")
    .nullish(),
  "enabledState": z.string().describe(
    "Enabled state of the config server. This is only used in Consumption tier.",
  ).nullish(),
  "configServer": ConfigServerSettings.describe("Settings of config server.")
    .nullish(),
});

const ConfigServerResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": ConfigServerProperties.describe(
    "Properties of the Config Server resource",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConfigServerPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ConfigServerPropertiesUpdate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "properties": ConfigServerPropertiesInput.describe(
    "Properties of the Config Server resource",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/configServers. Registered at `@swamp/azure/appplatform/spring-config-server`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-config-server",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
      description:
        "Added: subscriptionId, resourceGroupName, serviceName, properties",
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
        "Microsoft.AppPlatform/Spring/configServers as last read from Azure",
      schema: ConfigServerResource,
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
        "A spring-config-server found by list, named from its ARM ID",
      schema: ConfigServerResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the spring-config-server, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the config server and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-config-server is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the config server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Disable the default Config Server, only available in Enterprise Plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring-config-server resources; each is stored as an item named from its ARM ID. Operations: list.",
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
