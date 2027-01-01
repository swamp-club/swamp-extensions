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

// Auto-generated extension model for @swamp/azure/appplatform/spring-application-accelerator-customized-accelerator
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/applicationAccelerators/customizedAccelerators.
 *
 * Get the customized accelerator.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/applicationAccelerators/{applicationAcceleratorName}/customizedAccelerators/{customizedAcceleratorName}",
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
      "2022-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/applicationAccelerators/{applicationAcceleratorName}/customizedAccelerators/{customizedAcceleratorName}",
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
      "2022-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/applicationAccelerators/{applicationAcceleratorName}/customizedAccelerators/{customizedAcceleratorName}",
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
      "2022-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/applicationAccelerators/{applicationAcceleratorName}/customizedAccelerators",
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
      "2022-11-01-preview",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/applicationAccelerators/{applicationAcceleratorName}/customizedAccelerators/{customizedAcceleratorName}/validate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "acceleratorType",
        "wire": "acceleratorType",
      },
      {
        "arg": "displayName",
        "wire": "displayName",
      },
      {
        "arg": "description",
        "wire": "description",
      },
      {
        "arg": "iconUrl",
        "wire": "iconUrl",
      },
      {
        "arg": "acceleratorTags",
        "wire": "acceleratorTags",
      },
      {
        "arg": "gitRepository",
        "wire": "gitRepository",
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
      "2022-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppPlatform",
    "resourceType": "Spring/applicationAccelerators/customizedAccelerators",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/applicationAccelerators/{applicationAcceleratorName}/customizedAccelerators/{customizedAcceleratorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "applicationAcceleratorName": "applicationAcceleratorName",
      "customizedAcceleratorName": "name",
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
      "2022-11-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2023-12-01",
        null,
      ],
      [
        "properties.acceleratorType",
        "2023-12-01",
        null,
      ],
      [
        "properties.displayName",
        "2023-12-01",
        null,
      ],
      [
        "properties.description",
        "2023-12-01",
        null,
      ],
      [
        "properties.iconUrl",
        "2023-12-01",
        null,
      ],
      [
        "properties.acceleratorTags",
        "2023-12-01",
        null,
      ],
      [
        "properties.gitRepository",
        "2023-12-01",
        null,
      ],
      [
        "properties.gitRepository.url",
        "2023-12-01",
        null,
      ],
      [
        "properties.gitRepository.intervalInSeconds",
        "2023-12-01",
        null,
      ],
      [
        "properties.gitRepository.branch",
        "2023-12-01",
        null,
      ],
      [
        "properties.gitRepository.commit",
        "2023-12-01",
        null,
      ],
      [
        "properties.gitRepository.gitTag",
        "2023-12-01",
        null,
      ],
      [
        "properties.gitRepository.authSetting",
        "2023-12-01",
        null,
      ],
      [
        "properties.gitRepository.authSetting.authType",
        "2023-12-01",
        null,
      ],
      [
        "properties.gitRepository.subPath",
        "2023-12-01",
        null,
      ],
      [
        "sku",
        "2023-12-01",
        null,
      ],
      [
        "sku.name",
        "2023-12-01",
        null,
      ],
      [
        "sku.tier",
        "2023-12-01",
        null,
      ],
      [
        "sku.capacity",
        "2023-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AcceleratorAuthSettingInput = z.looseObject({
  "authType": z.string().describe(
    "The type of the auth setting. Set at create; cannot change.",
  ),
});

const AcceleratorGitRepositoryInput = z.object({
  "url": z.string().describe("Git repository URL for the accelerator."),
  "intervalInSeconds": z.number().int().describe(
    "Interval for checking for updates to Git or image repository.",
  ).nullish(),
  "branch": z.string().describe("Git repository branch to be used.").nullish(),
  "commit": z.string().describe("Git repository commit to be used.").nullish(),
  "gitTag": z.string().describe("Git repository tag to be used.").nullish(),
  "authSetting": AcceleratorAuthSettingInput.describe(
    "Properties of the auth setting payload.",
  ),
  "subPath": z.string().describe(
    "Folder path inside the git repository to consider as the root of the accelerator or fragment.",
  ).nullish(),
});

const CustomizedAcceleratorPropertiesInput = z.object({
  "acceleratorType": z.string().describe(
    "Type of the customized accelerator. Known values: Accelerator, Fragment.",
  ).nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "iconUrl": z.string().nullish(),
  "acceleratorTags": z.array(z.string()).nullish(),
  "gitRepository": AcceleratorGitRepositoryInput,
});

const SkuInput = z.object({
  "name": z.string().describe("Name of the Sku").nullish(),
  "tier": z.string().describe("Tier of the Sku").nullish(),
  "capacity": z.number().int().describe(
    "Current capacity of the target resource",
  ).nullish(),
});

const AcceleratorPublicSettingCreate: z.ZodType = z.looseObject({
  "authType": z.literal("Public"),
  "caCertResourceId": z.string().nullish(),
});

const AcceleratorBasicAuthSettingCreate: z.ZodType = z.looseObject({
  "authType": z.literal("BasicAuth"),
  "caCertResourceId": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const AcceleratorSshSettingCreate: z.ZodType = z.looseObject({
  "authType": z.literal("SSH"),
  "hostKey": z.string().nullish(),
  "hostKeyAlgorithm": z.string().nullish(),
  "privateKey": z.string().nullish(),
});

const AcceleratorAuthSettingCreate: z.ZodType = z.union([
  AcceleratorPublicSettingCreate,
  AcceleratorBasicAuthSettingCreate,
  AcceleratorSshSettingCreate,
  z.object({
    "authType": z.string().nullish(),
  }),
]);

const AcceleratorGitRepositoryCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "intervalInSeconds": z.number().int().nullish(),
  "branch": z.string().nullish(),
  "commit": z.string().nullish(),
  "gitTag": z.string().nullish(),
  "authSetting": AcceleratorAuthSettingCreate.nullish(),
  "subPath": z.string().nullish(),
});

const CustomizedAcceleratorPropertiesCreate: z.ZodType = z.object({
  "acceleratorType": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "iconUrl": z.string().nullish(),
  "acceleratorTags": z.array(z.string()).nullish(),
  "gitRepository": AcceleratorGitRepositoryCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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

const AcceleratorAuthSetting = z.looseObject({
  "authType": z.string().describe("The type of the auth setting.").nullish(),
});

const AcceleratorGitRepository = z.looseObject({
  "url": z.string().describe("Git repository URL for the accelerator.")
    .nullish(),
  "intervalInSeconds": z.number().int().describe(
    "Interval for checking for updates to Git or image repository.",
  ).nullish(),
  "branch": z.string().describe("Git repository branch to be used.").nullish(),
  "commit": z.string().describe("Git repository commit to be used.").nullish(),
  "gitTag": z.string().describe("Git repository tag to be used.").nullish(),
  "authSetting": AcceleratorAuthSetting.describe(
    "Properties of the auth setting payload.",
  ).nullish(),
  "subPath": z.string().describe(
    "Folder path inside the git repository to consider as the root of the accelerator or fragment.",
  ).nullish(),
});

const CustomizedAcceleratorProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "State of the customized accelerator.",
  ).nullish(),
  "acceleratorType": z.string().describe("Type of the customized accelerator.")
    .nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "iconUrl": z.string().nullish(),
  "acceleratorTags": z.array(z.string()).nullish(),
  "imports": z.array(z.string()).describe(
    "Imports references all imports that this accelerator/fragment depends upon.",
  ).nullish(),
  "gitRepository": AcceleratorGitRepository.nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the Sku").nullish(),
  "tier": z.string().describe("Tier of the Sku").nullish(),
  "capacity": z.number().int().describe(
    "Current capacity of the target resource",
  ).nullish(),
});

const CustomizedAcceleratorResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": CustomizedAcceleratorProperties.describe(
    "Customized accelerator properties payload",
  ).nullish(),
  "sku": Sku.describe("Sku of the customized accelerator resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CustomizedAcceleratorPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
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
  "applicationAcceleratorName": z.string().describe(
    "Path parameter applicationAcceleratorName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the spring-application-accelerator-customized-accelerator (path parameter customizedAcceleratorName).",
  ).optional(),
  "properties": CustomizedAcceleratorPropertiesInput.describe(
    "Customized accelerator properties payload",
  ).nullish(),
  "sku": SkuInput.describe("Sku of the customized accelerator resource")
    .nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/applicationAccelerators/customizedAccelerators. Registered at `@swamp/azure/appplatform/spring-application-accelerator-customized-accelerator`. */
export const model = {
  type:
    "@swamp/azure/appplatform/spring-application-accelerator-customized-accelerator",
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
        "Microsoft.AppPlatform/Spring/applicationAccelerators/customizedAccelerators as last read from Azure",
      schema: CustomizedAcceleratorResource,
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
        "A spring-application-accelerator-customized-accelerator found by list, named from its ARM ID",
      schema: CustomizedAcceleratorResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the spring-application-accelerator-customized-accelerator, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the customized accelerator.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-application-accelerator-customized-accelerator is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the customized accelerator.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring-application-accelerator-customized-accelerator resources; each is stored as an item named from its ARM ID. Operations: list.",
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
      description: "Check the customized accelerator are valid.",
      arguments: z.object({
        "acceleratorType": z.string().describe(
          "Type of the customized accelerator. Known values: Accelerator, Fragment.",
        ).nullish(),
        "displayName": z.string().nullish(),
        "description": z.string().nullish(),
        "iconUrl": z.string().nullish(),
        "acceleratorTags": z.array(z.string()).nullish(),
        "gitRepository": AcceleratorGitRepositoryInput.nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
  },
};
