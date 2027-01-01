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

// Auto-generated extension model for @swamp/azure/appplatform/spring-configuration-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/configurationServices.
 *
 * Get the Application Configuration Service and its properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configurationServices/{configurationServiceName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configurationServices/{configurationServiceName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configurationServices/{configurationServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configurationServices",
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
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configurationServices/{configurationServiceName}/validate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "gitProperty",
        "wire": "gitProperty",
      },
      {
        "arg": "refreshIntervalInSeconds",
        "wire": "refreshIntervalInSeconds",
      },
    ],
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
    ],
  },
  "validateResource": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configurationServices/{configurationServiceName}/validateResource",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppPlatform",
    "resourceType": "Spring/configurationServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/configurationServices/{configurationServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "configurationServiceName": "name",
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
    ],
    "fieldVersions": [
      [
        "properties",
        "2022-04-01",
        null,
      ],
      [
        "properties.generation",
        "2023-12-01",
        null,
      ],
      [
        "properties.settings",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].name",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].patterns",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].uri",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].label",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].searchPaths",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].username",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].password",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].hostKey",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].hostKeyAlgorithm",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].privateKey",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].strictHostKeyChecking",
        "2022-04-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].gitImplementation",
        "2023-12-01",
        null,
      ],
      [
        "properties.settings.gitProperty.repositories[].caCertResourceId",
        "2023-12-01",
        null,
      ],
      [
        "properties.settings.refreshIntervalInSeconds",
        "2024-01-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConfigurationServiceGitRepositoryInput = z.object({
  "name": z.string().describe("Name of the repository"),
  "patterns": z.array(z.string()).describe(
    "Collection of patterns of the repository",
  ),
  "uri": z.string().describe("URI of the repository"),
  "label": z.string().describe("Label of the repository"),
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
  "gitImplementation": z.string().describe(
    "Git libraries used to support various repository providers Known values: go-git, libgit2.",
  ).nullish(),
  "caCertResourceId": z.string().describe(
    "Resource Id of CA certificate for https URL of Git repository.",
  ).nullish(),
});

const ConfigurationServiceGitPropertyInput = z.object({
  "repositories": z.array(ConfigurationServiceGitRepositoryInput).describe(
    "Repositories of Application Configuration Service git property.",
  ).nullish(),
});

const ConfigurationServiceSettingsInput = z.object({
  "gitProperty": ConfigurationServiceGitPropertyInput.describe(
    "Property of git environment.",
  ).nullish(),
  "refreshIntervalInSeconds": z.number().int().describe(
    "How often (in seconds) to check repository updates. Minimum value is 0.",
  ).nullish(),
});

const ConfigurationServicePropertiesInput = z.object({
  "generation": z.string().describe(
    "The generation of the Application Configuration Service. Known values: Gen1, Gen2.",
  ).nullish(),
  "settings": ConfigurationServiceSettingsInput.describe(
    "The settings of Application Configuration Service.",
  ).nullish(),
});

const ConfigurationServiceGitRepositoryCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "patterns": z.array(z.string()).nullish(),
  "uri": z.string().nullish(),
  "label": z.string().nullish(),
  "searchPaths": z.array(z.string()).nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "hostKey": z.string().nullish(),
  "hostKeyAlgorithm": z.string().nullish(),
  "privateKey": z.string().nullish(),
  "strictHostKeyChecking": z.boolean().nullish(),
  "gitImplementation": z.string().nullish(),
  "caCertResourceId": z.string().nullish(),
});

const ConfigurationServiceGitPropertyCreate: z.ZodType = z.object({
  "repositories": z.array(ConfigurationServiceGitRepositoryCreate).nullish(),
});

const ConfigurationServiceSettingsCreate: z.ZodType = z.object({
  "gitProperty": ConfigurationServiceGitPropertyCreate.nullish(),
  "refreshIntervalInSeconds": z.number().int().nullish(),
});

const ConfigurationServicePropertiesCreate: z.ZodType = z.object({
  "generation": z.string().nullish(),
  "settings": ConfigurationServiceSettingsCreate.nullish(),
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

const ConfigurationServiceResourceRequests = z.looseObject({
  "cpu": z.string().describe(
    "CPU allocated to each Application Configuration Service instance",
  ).nullish(),
  "memory": z.string().describe(
    "Memory allocated to each Application Configuration Service instance",
  ).nullish(),
  "instanceCount": z.number().int().describe(
    "Instance count of the Application Configuration Service",
  ).nullish(),
});

const ConfigurationServiceInstance = z.looseObject({
  "name": z.string().describe(
    "Name of the Application Configuration Service instance",
  ).nullish(),
  "status": z.string().describe(
    "Status of the Application Configuration Service instance",
  ).nullish(),
});

const ConfigurationServiceGitRepository = z.looseObject({
  "name": z.string().describe("Name of the repository").nullish(),
  "patterns": z.array(z.string()).describe(
    "Collection of patterns of the repository",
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
  "gitImplementation": z.string().describe(
    "Git libraries used to support various repository providers",
  ).nullish(),
  "caCertResourceId": z.string().describe(
    "Resource Id of CA certificate for https URL of Git repository.",
  ).nullish(),
});

const ConfigurationServiceGitProperty = z.looseObject({
  "repositories": z.array(ConfigurationServiceGitRepository).describe(
    "Repositories of Application Configuration Service git property.",
  ).nullish(),
});

const ConfigurationServiceSettings = z.looseObject({
  "gitProperty": ConfigurationServiceGitProperty.describe(
    "Property of git environment.",
  ).nullish(),
  "refreshIntervalInSeconds": z.number().int().describe(
    "How often (in seconds) to check repository updates. Minimum value is 0.",
  ).nullish(),
});

const ConfigurationServiceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "State of the Application Configuration Service.",
  ).nullish(),
  "generation": z.string().describe(
    "The generation of the Application Configuration Service.",
  ).nullish(),
  "resourceRequests": ConfigurationServiceResourceRequests.describe(
    "The requested resource quantity for required CPU and Memory.",
  ).nullish(),
  "instances": z.array(ConfigurationServiceInstance).describe(
    "Collection of instances belong to Application Configuration Service.",
  ).nullish(),
  "settings": ConfigurationServiceSettings.describe(
    "The settings of Application Configuration Service.",
  ).nullish(),
});

const ConfigurationServiceResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": ConfigurationServiceProperties.describe(
    "Application Configuration Service properties payload",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConfigurationServicePropertiesCreate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the spring-configuration-service (path parameter configurationServiceName).",
  ).optional(),
  "properties": ConfigurationServicePropertiesInput.describe(
    "Application Configuration Service properties payload",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/configurationServices. Registered at `@swamp/azure/appplatform/spring-configuration-service`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-configuration-service",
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
        "Microsoft.AppPlatform/Spring/configurationServices as last read from Azure",
      schema: ConfigurationServiceResource,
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
        "A spring-configuration-service found by list, named from its ARM ID",
      schema: ConfigurationServiceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the spring-configuration-service, or converge it to the definition (PUT is idempotent).",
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
        "Get the Application Configuration Service and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-configuration-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Disable the default Application Configuration Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring-configuration-service resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "validate": {
      description:
        "Check if the Application Configuration Service settings are valid.",
      arguments: z.object({
        "gitProperty": ConfigurationServiceGitPropertyInput.describe(
          "Property of git environment.",
        ).nullish(),
        "refreshIntervalInSeconds": z.number().int().describe(
          "How often (in seconds) to check repository updates. Minimum value is 0.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
    "validateResource": {
      description:
        "Check if the Application Configuration Service resource is valid.",
      arguments: z.object({
        "propertiesArg": ConfigurationServicePropertiesInput.describe(
          "Application Configuration Service properties payload",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateResource"],
          "validateResource",
          args,
          true,
        ),
    },
  },
};
