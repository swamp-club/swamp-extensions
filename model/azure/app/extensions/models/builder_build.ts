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

// Auto-generated extension model for @swamp/azure/app/builder-build
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/builders/builds.
 *
 * Information pertaining to an individual build.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/builders/{builderName}/builds/{buildName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/builders/{builderName}/builds/{buildName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/builders/{builderName}/builds/{buildName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/builders/{builderName}/builds",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "buildAuthTokenList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/builders/{builderName}/builds/{buildName}/listAuthToken",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "builders/builds",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/builders/{builderName}/builds/{buildName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "builderName": "builderName",
      "buildName": "name",
    },
    "knownApiVersions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2026-01-01",
        null,
      ],
      [
        "properties.destinationContainerRegistry",
        "2026-01-01",
        null,
      ],
      [
        "properties.destinationContainerRegistry.server",
        "2026-01-01",
        null,
      ],
      [
        "properties.destinationContainerRegistry.image",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.baseOs",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.platform",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.platformVersion",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.environmentVariables",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.environmentVariables[].name",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.environmentVariables[].value",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.preBuildSteps",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.preBuildSteps[].description",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.preBuildSteps[].scripts",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.preBuildSteps[].httpGet",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.preBuildSteps[].httpGet.url",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.preBuildSteps[].httpGet.fileName",
        "2026-01-01",
        null,
      ],
      [
        "properties.configuration.preBuildSteps[].httpGet.headers",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ContainerRegistryWithCustomImageInput = z.object({
  "server": z.string().describe(
    "Login server of the container registry that the final image should be uploaded to. Builder resource needs to have this container registry defined along with an identity to use to access it.",
  ),
  "image": z.string().describe(
    "Full name that the final image should be uploaded as, including both image name and tag.",
  ).nullish(),
});

const EnvironmentVariableInput = z.object({
  "name": z.string().describe("Environment variable name."),
  "value": z.string().describe("Environment variable value."),
});

const HttpGetInput = z.object({
  "url": z.string().describe("URL to make HTTP GET request against."),
  "fileName": z.string().describe(
    "Name of the file that the request should be saved to.",
  ).nullish(),
  "headers": z.array(z.string()).describe(
    "List of headers to send with the request.",
  ).nullish(),
});

const PreBuildStepInput = z.object({
  "description": z.string().describe("Description of the pre-build step.")
    .nullish(),
  "scripts": z.array(z.string()).describe("List of custom commands to run.")
    .nullish(),
  "httpGet": HttpGetInput.describe("Http get request to send before the build.")
    .nullish(),
});

const BuildConfigurationInput = z.object({
  "baseOs": z.string().describe("Base OS used to build and run the app.")
    .nullish(),
  "platform": z.string().describe(
    "Platform to be used to build and run the app.",
  ).nullish(),
  "platformVersion": z.string().describe(
    "Platform version to be used to build and run the app.",
  ).nullish(),
  "environmentVariables": z.array(EnvironmentVariableInput).describe(
    "List of environment variables to be passed to the build, secrets should not be used in environment variable.",
  ).nullish(),
  "preBuildSteps": z.array(PreBuildStepInput).describe(
    "List of steps to perform before the build.",
  ).nullish(),
});

const BuildPropertiesInput = z.object({
  "destinationContainerRegistry": ContainerRegistryWithCustomImageInput
    .describe("Container registry that the final image will be uploaded to.")
    .nullish(),
  "configuration": BuildConfigurationInput.describe(
    "Configuration of the build.",
  ).nullish(),
});

const ContainerRegistryWithCustomImageCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "image": z.string().nullish(),
});

const EnvironmentVariableCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const HttpGetCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "fileName": z.string().nullish(),
  "headers": z.array(z.string()).nullish(),
});

const PreBuildStepCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "scripts": z.array(z.string()).nullish(),
  "httpGet": HttpGetCreate.nullish(),
});

const BuildConfigurationCreate: z.ZodType = z.object({
  "baseOs": z.string().nullish(),
  "platform": z.string().nullish(),
  "platformVersion": z.string().nullish(),
  "environmentVariables": z.array(EnvironmentVariableCreate).nullish(),
  "preBuildSteps": z.array(PreBuildStepCreate).nullish(),
});

const BuildPropertiesCreate: z.ZodType = z.object({
  "destinationContainerRegistry": ContainerRegistryWithCustomImageCreate
    .nullish(),
  "configuration": BuildConfigurationCreate.nullish(),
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

const ContainerRegistryWithCustomImage = z.looseObject({
  "server": z.string().describe(
    "Login server of the container registry that the final image should be uploaded to. Builder resource needs to have this container registry defined along with an identity to use to access it.",
  ).nullish(),
  "image": z.string().describe(
    "Full name that the final image should be uploaded as, including both image name and tag.",
  ).nullish(),
});

const EnvironmentVariable = z.looseObject({
  "name": z.string().describe("Environment variable name.").nullish(),
  "value": z.string().describe("Environment variable value.").nullish(),
});

const HttpGet = z.looseObject({
  "url": z.string().describe("URL to make HTTP GET request against.").nullish(),
  "fileName": z.string().describe(
    "Name of the file that the request should be saved to.",
  ).nullish(),
  "headers": z.array(z.string()).describe(
    "List of headers to send with the request.",
  ).nullish(),
});

const PreBuildStep = z.looseObject({
  "description": z.string().describe("Description of the pre-build step.")
    .nullish(),
  "scripts": z.array(z.string()).describe("List of custom commands to run.")
    .nullish(),
  "httpGet": HttpGet.describe("Http get request to send before the build.")
    .nullish(),
});

const BuildConfiguration = z.looseObject({
  "baseOs": z.string().describe("Base OS used to build and run the app.")
    .nullish(),
  "platform": z.string().describe(
    "Platform to be used to build and run the app.",
  ).nullish(),
  "platformVersion": z.string().describe(
    "Platform version to be used to build and run the app.",
  ).nullish(),
  "environmentVariables": z.array(EnvironmentVariable).describe(
    "List of environment variables to be passed to the build, secrets should not be used in environment variable.",
  ).nullish(),
  "preBuildSteps": z.array(PreBuildStep).describe(
    "List of steps to perform before the build.",
  ).nullish(),
});

const BuildProperties = z.looseObject({
  "provisioningState": z.string().describe("Build provisioning state.")
    .nullish(),
  "buildStatus": z.string().describe(
    "Status of the build once it has been provisioned.",
  ).nullish(),
  "destinationContainerRegistry": ContainerRegistryWithCustomImage.describe(
    "Container registry that the final image will be uploaded to.",
  ).nullish(),
  "configuration": BuildConfiguration.describe("Configuration of the build.")
    .nullish(),
  "uploadEndpoint": z.string().describe(
    "Endpoint to which the source code should be uploaded.",
  ).nullish(),
  "logStreamEndpoint": z.string().describe(
    "Endpoint from which the build logs can be streamed.",
  ).nullish(),
  "tokenEndpoint": z.string().describe(
    "Endpoint to use to retrieve an authentication token for log streaming and uploading source code.",
  ).nullish(),
});

const BuildResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of a build.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BuildProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BuildPropertiesCreate.nullish(),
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
  "builderName": z.string().describe("Path parameter builderName.").optional(),
  "name": z.string().describe(
    "Name of the builder-build (path parameter buildName).",
  ).optional(),
  "properties": BuildPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/builders/builds. Registered at `@swamp/azure/app/builder-build`. */
export const model = {
  type: "@swamp/azure/app/builder-build",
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
      description: "Microsoft.App/builders/builds as last read from Azure",
      schema: BuildResource,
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
      description: "A builder-build found by list, named from its ARM ID",
      schema: BuildResource,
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
    create: {
      description:
        "Create the builder-build, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a BuildResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the builder-build is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a BuildResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List builder-build resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "buildAuthTokenList": {
      description:
        "Gets the token used to connect to the endpoint where source code can be uploaded for a build.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["buildAuthTokenList"],
          "buildAuthTokenList",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
