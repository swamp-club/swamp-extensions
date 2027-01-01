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

// Auto-generated extension model for @swamp/azure/nginx-nginxplus/nginx-deployment-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Nginx.NginxPlus/nginxDeployments/configurations.
 *
 * Nginx Configuration Response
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/configurations/{configurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-08-01",
      "2021-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/configurations/{configurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-08-01",
      "2021-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/configurations/{configurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-08-01",
      "2021-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/configurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-08-01",
      "2021-05-01-preview",
    ],
  },
  "analysis": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/configurations/{configurationName}/analyze",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "config",
        "wire": "config",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Nginx.NginxPlus",
    "resourceType": "nginxDeployments/configurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Nginx.NginxPlus/nginxDeployments/{deploymentName}/configurations/{configurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deploymentName": "deploymentName",
      "configurationName": "name",
    },
    "knownApiVersions": [
      "2025-11-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-01-01-preview",
      "2023-09-01",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-08-01",
      "2021-05-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2022-08-01",
        null,
      ],
      [
        "properties.files",
        "2022-08-01",
        null,
      ],
      [
        "properties.files[].content",
        "2022-08-01",
        null,
      ],
      [
        "properties.files[].virtualPath",
        "2022-08-01",
        null,
      ],
      [
        "properties.protectedFiles",
        "2022-08-01",
        null,
      ],
      [
        "properties.protectedFiles[].content",
        "2022-08-01",
        null,
      ],
      [
        "properties.protectedFiles[].virtualPath",
        "2022-08-01",
        null,
      ],
      [
        "properties.protectedFiles[].contentHash",
        "2025-11-01",
        null,
      ],
      [
        "properties.package",
        "2022-08-01",
        null,
      ],
      [
        "properties.package.data",
        "2022-08-01",
        null,
      ],
      [
        "properties.package.protectedFiles",
        "2023-04-01",
        null,
      ],
      [
        "properties.rootFile",
        "2022-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NginxConfigurationFileInput = z.object({
  "content": z.string().nullish(),
  "virtualPath": z.string().nullish(),
});

const NginxConfigurationProtectedFileRequestInput = z.object({
  "content": z.string().meta({ sensitive: true }).describe(
    "The content of the protected file. This value is a PUT only value. If you perform a GET request on this value, it will be empty because it is a protected file.",
  ).nullish(),
  "virtualPath": z.string().describe("The virtual path of the protected file.")
    .nullish(),
  "contentHash": z.string().describe(
    "The hash of the content of the file. This value is used to determine if the file has changed.",
  ).nullish(),
});

const NginxConfigurationPackageInput = z.object({
  "data": z.string().nullish(),
  "protectedFiles": z.array(z.string()).nullish(),
});

const NginxConfigurationRequestPropertiesInput = z.object({
  "files": z.array(NginxConfigurationFileInput).nullish(),
  "protectedFiles": z.array(NginxConfigurationProtectedFileRequestInput)
    .nullish(),
  "package": NginxConfigurationPackageInput.describe(
    "Nginx Configuration Package",
  ).nullish(),
  "rootFile": z.string().nullish(),
});

const NginxConfigurationFileCreate: z.ZodType = z.object({
  "content": z.string().nullish(),
  "virtualPath": z.string().nullish(),
});

const NginxConfigurationProtectedFileRequestCreate: z.ZodType = z.object({
  "content": z.string().nullish(),
  "virtualPath": z.string().nullish(),
  "contentHash": z.string().nullish(),
});

const NginxConfigurationPackageCreate: z.ZodType = z.object({
  "data": z.string().nullish(),
  "protectedFiles": z.array(z.string()).nullish(),
});

const NginxConfigurationRequestPropertiesCreate: z.ZodType = z.object({
  "files": z.array(NginxConfigurationFileCreate).nullish(),
  "protectedFiles": z.array(NginxConfigurationProtectedFileRequestCreate)
    .nullish(),
  "package": NginxConfigurationPackageCreate.nullish(),
  "rootFile": z.string().nullish(),
});

const AnalysisCreateConfigInput = z.object({
  "rootFile": z.string().describe(
    "The root file of the NGINX config file(s). It must match one of the files' filepath.",
  ).nullish(),
  "files": z.array(NginxConfigurationFileInput).nullish(),
  "protectedFiles": z.array(NginxConfigurationProtectedFileRequestInput)
    .nullish(),
  "package": NginxConfigurationPackageInput.describe(
    "Nginx Configuration Package",
  ).nullish(),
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

const NginxConfigurationFile = z.looseObject({
  "content": z.string().nullish(),
  "virtualPath": z.string().nullish(),
});

const NginxConfigurationProtectedFileResponse = z.looseObject({
  "virtualPath": z.string().describe("The virtual path of the protected file.")
    .nullish(),
  "contentHash": z.string().describe(
    "The hash of the content of the file. This value is used to determine if the file has changed.",
  ).nullish(),
});

const NginxConfigurationPackage = z.looseObject({
  "data": z.string().nullish(),
  "protectedFiles": z.array(z.string()).nullish(),
});

const NginxConfigurationResponseProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning State").nullish(),
  "files": z.array(NginxConfigurationFile).nullish(),
  "protectedFiles": z.array(NginxConfigurationProtectedFileResponse).nullish(),
  "package": NginxConfigurationPackage.describe("Nginx Configuration Package")
    .nullish(),
  "rootFile": z.string().nullish(),
});

const NginxConfigurationResponse = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of configuration, only 'default' is supported value due to the singleton of NGINX conf",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NginxConfigurationResponseProperties.describe(
    "Nginx Configuration Response Properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": NginxConfigurationRequestPropertiesCreate.nullish(),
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
  "deploymentName": z.string().describe("Path parameter deploymentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the nginx-deployment-configuration (path parameter configurationName).",
  ).optional(),
  "properties": NginxConfigurationRequestPropertiesInput.describe(
    "Nginx Configuration Request Properties",
  ).nullish(),
});

/** Swamp extension model for Nginx.NginxPlus/nginxDeployments/configurations. Registered at `@swamp/azure/nginx-nginxplus/nginx-deployment-configuration`. */
export const model = {
  type: "@swamp/azure/nginx-nginxplus/nginx-deployment-configuration",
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
        "Nginx.NginxPlus/nginxDeployments/configurations as last read from Azure",
      schema: NginxConfigurationResponse,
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
        "A nginx-deployment-configuration found by list, named from its ARM ID",
      schema: NginxConfigurationResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the nginx-deployment-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the NGINX configuration of given NGINX deployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the nginx-deployment-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Reset the NGINX configuration of given NGINX deployment to default",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List nginx-deployment-configuration resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "analysis": {
      description:
        "Analyze an NGINX configuration without applying it to the NGINXaaS deployment",
      arguments: z.object({
        "config": AnalysisCreateConfigInput.nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["analysis"], "analysis", args, true),
    },
  },
};
