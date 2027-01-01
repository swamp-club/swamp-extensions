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

// Auto-generated extension model for @swamp/azure/app/container-app-sourcecontrol
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/containerApps/sourcecontrols.
 *
 * Container App SourceControl.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/sourcecontrols/{sourceControlName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-github-auxiliary",
        "wire": "x-ms-github-auxiliary",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/sourcecontrols/{sourceControlName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/sourcecontrols/{sourceControlName}",
    "lro": true,
    "query": [
      {
        "arg": "ignoreWorkflowDeletionFailure",
        "wire": "ignoreWorkflowDeletionFailure",
      },
      {
        "arg": "deleteWorkflow",
        "wire": "deleteWorkflow",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-github-auxiliary",
        "wire": "x-ms-github-auxiliary",
      },
    ],
  },
  "list:listByContainerApp": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/sourcecontrols",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "containerApps/sourcecontrols",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/sourcecontrols/{sourceControlName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "containerAppName": "containerAppName",
      "sourceControlName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2022-03-01",
        null,
      ],
      [
        "properties.repoUrl",
        "2022-03-01",
        null,
      ],
      [
        "properties.branch",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.registryInfo",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.registryInfo.registryUrl",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.registryInfo.registryUserName",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.registryInfo.registryPassword",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.azureCredentials",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.azureCredentials.clientId",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.azureCredentials.clientSecret",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.azureCredentials.tenantId",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.azureCredentials.kind",
        "2023-05-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.azureCredentials.subscriptionId",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.contextPath",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.dockerfilePath",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.githubActionConfiguration.githubPersonalAccessToken",
        "2023-05-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.image",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.publishType",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.os",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.runtimeStack",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.runtimeVersion",
        "2022-03-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.buildEnvironmentVariables",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.githubActionConfiguration.buildEnvironmentVariables[].name",
        "2026-01-01",
        null,
      ],
      [
        "properties.githubActionConfiguration.buildEnvironmentVariables[].value",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RegistryInfoInput = z.object({
  "registryUrl": z.string().describe("registry server Url.").nullish(),
  "registryUserName": z.string().describe("registry username.").nullish(),
  "registryPassword": z.string().meta({ sensitive: true }).describe(
    "registry secret.",
  ).nullish(),
});

const AzureCredentialsInput = z.object({
  "clientId": z.string().meta({ sensitive: true }).describe("Client Id.")
    .nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Client Secret.",
  ).nullish(),
  "tenantId": z.string().meta({ sensitive: true }).describe("Tenant Id.")
    .nullish(),
  "kind": z.string().describe(
    "Kind of auth github does for deploying the template",
  ).nullish(),
  "subscriptionId": z.string().describe("Subscription Id.").nullish(),
});

const EnvironmentVariableInput = z.object({
  "name": z.string().describe("Environment variable name."),
  "value": z.string().describe("Environment variable value."),
});

const GithubActionConfigurationInput = z.object({
  "registryInfo": RegistryInfoInput.describe("Registry configurations.")
    .nullish(),
  "azureCredentials": AzureCredentialsInput.describe(
    "AzureCredentials configurations.",
  ).nullish(),
  "contextPath": z.string().describe("Context path").nullish(),
  "dockerfilePath": z.string().describe("Dockerfile path").nullish(),
  "githubPersonalAccessToken": z.string().meta({ sensitive: true }).describe(
    "One time Github PAT to configure github environment",
  ).nullish(),
  "image": z.string().describe("Image name").nullish(),
  "publishType": z.string().describe("Code or Image").nullish(),
  "os": z.string().describe("Operation system").nullish(),
  "runtimeStack": z.string().describe("Runtime stack").nullish(),
  "runtimeVersion": z.string().describe("Runtime version").nullish(),
  "buildEnvironmentVariables": z.array(EnvironmentVariableInput).describe(
    "List of environment variables to be passed to the build.",
  ).nullish(),
});

const SourceControlPropertiesInput = z.object({
  "repoUrl": z.string().describe(
    "The repo url which will be integrated to ContainerApp.",
  ).nullish(),
  "branch": z.string().describe(
    "The branch which will trigger the auto deployment",
  ).nullish(),
  "githubActionConfiguration": GithubActionConfigurationInput.describe(
    "Container App Revision Template with all possible settings and the\ndefaults if user did not provide them. The defaults are populated\nas they were at the creation time",
  ).nullish(),
});

const RegistryInfoCreate: z.ZodType = z.object({
  "registryUrl": z.string().nullish(),
  "registryUserName": z.string().nullish(),
  "registryPassword": z.string().nullish(),
});

const AzureCredentialsCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "kind": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const EnvironmentVariableCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const GithubActionConfigurationCreate: z.ZodType = z.object({
  "registryInfo": RegistryInfoCreate.nullish(),
  "azureCredentials": AzureCredentialsCreate.nullish(),
  "contextPath": z.string().nullish(),
  "dockerfilePath": z.string().nullish(),
  "githubPersonalAccessToken": z.string().nullish(),
  "image": z.string().nullish(),
  "publishType": z.string().nullish(),
  "os": z.string().nullish(),
  "runtimeStack": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
  "buildEnvironmentVariables": z.array(EnvironmentVariableCreate).nullish(),
});

const SourceControlPropertiesCreate: z.ZodType = z.object({
  "repoUrl": z.string().nullish(),
  "branch": z.string().nullish(),
  "githubActionConfiguration": GithubActionConfigurationCreate.nullish(),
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

const RegistryInfo = z.looseObject({
  "registryUrl": z.string().describe("registry server Url.").nullish(),
  "registryUserName": z.string().describe("registry username.").nullish(),
  "registryPassword": z.string().meta({ sensitive: true }).describe(
    "registry secret.",
  ).nullish(),
});

const AzureCredentials = z.looseObject({
  "clientId": z.string().meta({ sensitive: true }).describe("Client Id.")
    .nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Client Secret.",
  ).nullish(),
  "tenantId": z.string().meta({ sensitive: true }).describe("Tenant Id.")
    .nullish(),
  "kind": z.string().describe(
    "Kind of auth github does for deploying the template",
  ).nullish(),
  "subscriptionId": z.string().describe("Subscription Id.").nullish(),
});

const EnvironmentVariable = z.looseObject({
  "name": z.string().describe("Environment variable name.").nullish(),
  "value": z.string().describe("Environment variable value.").nullish(),
});

const GithubActionConfiguration = z.looseObject({
  "registryInfo": RegistryInfo.describe("Registry configurations.").nullish(),
  "azureCredentials": AzureCredentials.describe(
    "AzureCredentials configurations.",
  ).nullish(),
  "contextPath": z.string().describe("Context path").nullish(),
  "dockerfilePath": z.string().describe("Dockerfile path").nullish(),
  "githubPersonalAccessToken": z.string().meta({ sensitive: true }).describe(
    "One time Github PAT to configure github environment",
  ).nullish(),
  "image": z.string().describe("Image name").nullish(),
  "publishType": z.string().describe("Code or Image").nullish(),
  "os": z.string().describe("Operation system").nullish(),
  "runtimeStack": z.string().describe("Runtime stack").nullish(),
  "runtimeVersion": z.string().describe("Runtime version").nullish(),
  "buildEnvironmentVariables": z.array(EnvironmentVariable).describe(
    "List of environment variables to be passed to the build.",
  ).nullish(),
});

const SourceControlProperties = z.looseObject({
  "operationState": z.string().describe(
    "Current provisioning State of the operation",
  ).nullish(),
  "repoUrl": z.string().describe(
    "The repo url which will be integrated to ContainerApp.",
  ).nullish(),
  "branch": z.string().describe(
    "The branch which will trigger the auto deployment",
  ).nullish(),
  "githubActionConfiguration": GithubActionConfiguration.describe(
    "Container App Revision Template with all possible settings and the\ndefaults if user did not provide them. The defaults are populated\nas they were at the creation time",
  ).nullish(),
});

const SourceControl = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Container App SourceControl.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SourceControlProperties.describe(
    "SourceControl resource specific properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SourceControlPropertiesCreate.nullish(),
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
  "containerAppName": z.string().describe("Path parameter containerAppName.")
    .optional(),
  "name": z.string().describe(
    "Name of the container-app-sourcecontrol (path parameter sourceControlName).",
  ).optional(),
  "properties": SourceControlPropertiesInput.describe(
    "SourceControl resource specific properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/containerApps/sourcecontrols. Registered at `@swamp/azure/app/container-app-sourcecontrol`. */
export const model = {
  type: "@swamp/azure/app/container-app-sourcecontrol",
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
        "Microsoft.App/containerApps/sourcecontrols as last read from Azure",
      schema: SourceControl,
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
        "A container-app-sourcecontrol found by list, named from its ARM ID",
      schema: SourceControl,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the container-app-sourcecontrol, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "x-ms-github-auxiliary": z.string().describe(
          "Github personal access token used for SourceControl.",
        ).optional(),
      }),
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
      description: "Get a SourceControl of a Container App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the container-app-sourcecontrol is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Container App SourceControl.",
      arguments: z.object({
        "x-ms-github-auxiliary": z.string().describe(
          "Github personal access token used for SourceControl.",
        ).optional(),
        "ignoreWorkflowDeletionFailure": z.boolean().describe(
          "Ignore Workflow Deletion Failure.",
        ).optional(),
        "deleteWorkflow": z.boolean().describe("Delete workflow.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List container-app-sourcecontrol resources; each is stored as an item named from its ARM ID. Operations: listByContainerApp.",
      arguments: z.object({
        listOperation: z.enum(["listByContainerApp"]).default(
          "listByContainerApp",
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
  },
};
