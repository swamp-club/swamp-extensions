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

// Auto-generated extension model for @swamp/azure/appplatform/spring-build-service-builder
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/buildServices/builders.
 *
 * Get a KPack builder.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/buildServices/{buildServiceName}/builders/{builderName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/buildServices/{buildServiceName}/builders/{builderName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/buildServices/{buildServiceName}/builders/{builderName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/buildServices/{buildServiceName}/builders",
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
  "listDeployments": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/buildServices/{buildServiceName}/builders/{builderName}/listUsingDeployments",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppPlatform",
    "resourceType": "Spring/buildServices/builders",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/buildServices/{buildServiceName}/builders/{builderName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "buildServiceName": "buildServiceName",
      "builderName": "name",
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
        "properties.stack",
        "2022-04-01",
        null,
      ],
      [
        "properties.stack.id",
        "2022-04-01",
        null,
      ],
      [
        "properties.stack.version",
        "2022-04-01",
        null,
      ],
      [
        "properties.buildpackGroups",
        "2022-04-01",
        null,
      ],
      [
        "properties.buildpackGroups[].name",
        "2022-04-01",
        null,
      ],
      [
        "properties.buildpackGroups[].buildpacks",
        "2022-04-01",
        null,
      ],
      [
        "properties.buildpackGroups[].buildpacks[].id",
        "2022-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const StackPropertiesInput = z.object({
  "id": z.string().describe("Id of the ClusterStack.").nullish(),
  "version": z.string().describe("Version of the ClusterStack").nullish(),
});

const BuildpackPropertiesInput = z.object({
  "id": z.string().describe("Id of the buildpack").nullish(),
});

const BuildpacksGroupPropertiesInput = z.object({
  "name": z.string().describe("Buildpack group name").nullish(),
  "buildpacks": z.array(BuildpackPropertiesInput).describe(
    "Buildpacks in the buildpack group",
  ).nullish(),
});

const BuilderPropertiesInput = z.object({
  "stack": StackPropertiesInput.describe("Builder cluster stack property.")
    .nullish(),
  "buildpackGroups": z.array(BuildpacksGroupPropertiesInput).describe(
    "Builder buildpack groups.",
  ).nullish(),
});

const StackPropertiesCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "version": z.string().nullish(),
});

const BuildpackPropertiesCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const BuildpacksGroupPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "buildpacks": z.array(BuildpackPropertiesCreate).nullish(),
});

const BuilderPropertiesCreate: z.ZodType = z.object({
  "stack": StackPropertiesCreate.nullish(),
  "buildpackGroups": z.array(BuildpacksGroupPropertiesCreate).nullish(),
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

const StackProperties = z.looseObject({
  "id": z.string().describe("Id of the ClusterStack.").nullish(),
  "version": z.string().describe("Version of the ClusterStack").nullish(),
});

const BuildpackProperties = z.looseObject({
  "id": z.string().describe("Id of the buildpack").nullish(),
  "version": z.string().describe("Version of the buildpack").nullish(),
});

const BuildpacksGroupProperties = z.looseObject({
  "name": z.string().describe("Buildpack group name").nullish(),
  "buildpacks": z.array(BuildpackProperties).describe(
    "Buildpacks in the buildpack group",
  ).nullish(),
});

const BuilderProperties = z.looseObject({
  "provisioningState": z.string().describe("Builder provision status.")
    .nullish(),
  "stack": StackProperties.describe("Builder cluster stack property.")
    .nullish(),
  "buildpackGroups": z.array(BuildpacksGroupProperties).describe(
    "Builder buildpack groups.",
  ).nullish(),
});

const BuilderResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": BuilderProperties.describe("Property of the Builder resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BuilderPropertiesCreate.nullish(),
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
  "buildServiceName": z.string().describe("Path parameter buildServiceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the spring-build-service-builder (path parameter builderName).",
  ).optional(),
  "properties": BuilderPropertiesInput.describe(
    "Property of the Builder resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/buildServices/builders. Registered at `@swamp/azure/appplatform/spring-build-service-builder`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-build-service-builder",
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
        "Microsoft.AppPlatform/Spring/buildServices/builders as last read from Azure",
      schema: BuilderResource,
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
        "A spring-build-service-builder found by list, named from its ARM ID",
      schema: BuilderResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the spring-build-service-builder, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a KPack builder.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-build-service-builder is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a KPack builder.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring-build-service-builder resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "listDeployments": {
      description: "List deployments that are using the builder.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listDeployments"],
          "listDeployments",
          args,
          false,
        ),
    },
  },
};
