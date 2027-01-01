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

// Auto-generated extension model for @swamp/azure/app/managed-environment-java-component
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/managedEnvironments/javaComponents.
 *
 * Java Component.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/javaComponents/{name}",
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
      "2024-02-02-preview",
      "2023-11-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/javaComponents/{name}",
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
      "2024-02-02-preview",
      "2023-11-02-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/javaComponents/{name}",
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
      "2024-02-02-preview",
      "2023-11-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/javaComponents/{name}",
    "lro": true,
    "query": [],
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
      "2024-02-02-preview",
      "2023-11-02-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/javaComponents",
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
      "2024-02-02-preview",
      "2023-11-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "managedEnvironments/javaComponents",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/javaComponents/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "environmentName",
      "name": "name",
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
      "2024-02-02-preview",
      "2023-11-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2025-01-01",
        null,
      ],
      [
        "properties.componentType",
        "2025-01-01",
        null,
      ],
      [
        "properties.configurations",
        "2025-01-01",
        null,
      ],
      [
        "properties.configurations[].propertyName",
        "2025-01-01",
        null,
      ],
      [
        "properties.configurations[].value",
        "2025-01-01",
        null,
      ],
      [
        "properties.scale",
        "2025-01-01",
        null,
      ],
      [
        "properties.scale.minReplicas",
        "2025-01-01",
        null,
      ],
      [
        "properties.scale.maxReplicas",
        "2025-01-01",
        null,
      ],
      [
        "properties.serviceBinds",
        "2025-01-01",
        null,
      ],
      [
        "properties.serviceBinds[].name",
        "2025-01-01",
        null,
      ],
      [
        "properties.serviceBinds[].serviceId",
        "2025-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const JavaComponentConfigurationPropertyInput = z.object({
  "propertyName": z.string().describe("The name of the property").nullish(),
  "value": z.string().describe("The value of the property").nullish(),
});

const JavaComponentPropertiesScaleInput = z.object({
  "minReplicas": z.number().int().describe(
    "Optional. Minimum number of Java component replicas. Defaults to 1 if not set",
  ).nullish(),
  "maxReplicas": z.number().int().describe(
    "Optional. Maximum number of Java component replicas",
  ).nullish(),
});

const JavaComponentServiceBindInput = z.object({
  "name": z.string().describe("Name of the service bind").nullish(),
  "serviceId": z.string().describe("Resource id of the target service")
    .nullish(),
});

const JavaComponentPropertiesInput = z.looseObject({
  "componentType": z.string().describe(
    "Type of the Java Component. Known values: SpringBootAdmin, SpringCloudEureka, SpringCloudConfig, SpringCloudGateway, Nacos.",
  ),
  "configurations": z.array(JavaComponentConfigurationPropertyInput).describe(
    "List of Java Components configuration properties",
  ).nullish(),
  "scale": JavaComponentPropertiesScaleInput.describe(
    "Java component scaling configurations",
  ).nullish(),
  "serviceBinds": z.array(JavaComponentServiceBindInput).describe(
    "List of Java Components that are bound to the Java component",
  ).nullish(),
});

const JavaComponentConfigurationPropertyCreate: z.ZodType = z.object({
  "propertyName": z.string().nullish(),
  "value": z.string().nullish(),
});

const JavaComponentPropertiesScaleCreate: z.ZodType = z.object({
  "minReplicas": z.number().int().nullish(),
  "maxReplicas": z.number().int().nullish(),
});

const JavaComponentServiceBindCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "serviceId": z.string().nullish(),
});

const JavaComponentIngressCreate: z.ZodType = z.object({});

const ScgRouteCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "uri": z.string().nullish(),
  "predicates": z.array(z.string()).nullish(),
  "filters": z.array(z.string()).nullish(),
  "order": z.number().int().nullish(),
});

const SpringCloudGatewayComponentCreate: z.ZodType = z.object({
  "componentType": z.literal("SpringCloudGateway"),
  "configurations": z.array(JavaComponentConfigurationPropertyCreate).nullish(),
  "scale": JavaComponentPropertiesScaleCreate.nullish(),
  "serviceBinds": z.array(JavaComponentServiceBindCreate).nullish(),
  "ingress": JavaComponentIngressCreate.nullish(),
  "springCloudGatewayRoutes": z.array(ScgRouteCreate).nullish(),
});

const SpringBootAdminComponentCreate: z.ZodType = z.object({
  "componentType": z.literal("SpringBootAdmin"),
  "configurations": z.array(JavaComponentConfigurationPropertyCreate).nullish(),
  "scale": JavaComponentPropertiesScaleCreate.nullish(),
  "serviceBinds": z.array(JavaComponentServiceBindCreate).nullish(),
  "ingress": JavaComponentIngressCreate.nullish(),
});

const NacosComponentCreate: z.ZodType = z.object({
  "componentType": z.literal("Nacos"),
  "configurations": z.array(JavaComponentConfigurationPropertyCreate).nullish(),
  "scale": JavaComponentPropertiesScaleCreate.nullish(),
  "serviceBinds": z.array(JavaComponentServiceBindCreate).nullish(),
  "ingress": JavaComponentIngressCreate.nullish(),
});

const SpringCloudEurekaComponentCreate: z.ZodType = z.object({
  "componentType": z.literal("SpringCloudEureka"),
  "configurations": z.array(JavaComponentConfigurationPropertyCreate).nullish(),
  "scale": JavaComponentPropertiesScaleCreate.nullish(),
  "serviceBinds": z.array(JavaComponentServiceBindCreate).nullish(),
  "ingress": JavaComponentIngressCreate.nullish(),
});

const SpringCloudConfigComponentCreate: z.ZodType = z.object({
  "componentType": z.literal("SpringCloudConfig"),
  "configurations": z.array(JavaComponentConfigurationPropertyCreate).nullish(),
  "scale": JavaComponentPropertiesScaleCreate.nullish(),
  "serviceBinds": z.array(JavaComponentServiceBindCreate).nullish(),
});

const JavaComponentPropertiesCreate: z.ZodType = z.union([
  SpringCloudGatewayComponentCreate,
  SpringBootAdminComponentCreate,
  NacosComponentCreate,
  SpringCloudEurekaComponentCreate,
  SpringCloudConfigComponentCreate,
  z.object({
    "componentType": z.string().nullish(),
    "configurations": z.array(JavaComponentConfigurationPropertyCreate)
      .nullish(),
    "scale": JavaComponentPropertiesScaleCreate.nullish(),
    "serviceBinds": z.array(JavaComponentServiceBindCreate).nullish(),
  }),
]);

const JavaComponentConfigurationPropertyUpdate: z.ZodType = z.object({
  "propertyName": z.string().nullish(),
  "value": z.string().nullish(),
});

const JavaComponentPropertiesScaleUpdate: z.ZodType = z.object({
  "minReplicas": z.number().int().nullish(),
  "maxReplicas": z.number().int().nullish(),
});

const JavaComponentServiceBindUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "serviceId": z.string().nullish(),
});

const JavaComponentIngressUpdate: z.ZodType = z.object({});

const ScgRouteUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "uri": z.string().nullish(),
  "predicates": z.array(z.string()).nullish(),
  "filters": z.array(z.string()).nullish(),
  "order": z.number().int().nullish(),
});

const SpringCloudGatewayComponentUpdate: z.ZodType = z.object({
  "componentType": z.literal("SpringCloudGateway"),
  "configurations": z.array(JavaComponentConfigurationPropertyUpdate).nullish(),
  "scale": JavaComponentPropertiesScaleUpdate.nullish(),
  "serviceBinds": z.array(JavaComponentServiceBindUpdate).nullish(),
  "ingress": JavaComponentIngressUpdate.nullish(),
  "springCloudGatewayRoutes": z.array(ScgRouteUpdate).nullish(),
});

const SpringBootAdminComponentUpdate: z.ZodType = z.object({
  "componentType": z.literal("SpringBootAdmin"),
  "configurations": z.array(JavaComponentConfigurationPropertyUpdate).nullish(),
  "scale": JavaComponentPropertiesScaleUpdate.nullish(),
  "serviceBinds": z.array(JavaComponentServiceBindUpdate).nullish(),
  "ingress": JavaComponentIngressUpdate.nullish(),
});

const NacosComponentUpdate: z.ZodType = z.object({
  "componentType": z.literal("Nacos"),
  "configurations": z.array(JavaComponentConfigurationPropertyUpdate).nullish(),
  "scale": JavaComponentPropertiesScaleUpdate.nullish(),
  "serviceBinds": z.array(JavaComponentServiceBindUpdate).nullish(),
  "ingress": JavaComponentIngressUpdate.nullish(),
});

const SpringCloudEurekaComponentUpdate: z.ZodType = z.object({
  "componentType": z.literal("SpringCloudEureka"),
  "configurations": z.array(JavaComponentConfigurationPropertyUpdate).nullish(),
  "scale": JavaComponentPropertiesScaleUpdate.nullish(),
  "serviceBinds": z.array(JavaComponentServiceBindUpdate).nullish(),
  "ingress": JavaComponentIngressUpdate.nullish(),
});

const SpringCloudConfigComponentUpdate: z.ZodType = z.object({
  "componentType": z.literal("SpringCloudConfig"),
  "configurations": z.array(JavaComponentConfigurationPropertyUpdate).nullish(),
  "scale": JavaComponentPropertiesScaleUpdate.nullish(),
  "serviceBinds": z.array(JavaComponentServiceBindUpdate).nullish(),
});

const JavaComponentPropertiesUpdate: z.ZodType = z.union([
  SpringCloudGatewayComponentUpdate,
  SpringBootAdminComponentUpdate,
  NacosComponentUpdate,
  SpringCloudEurekaComponentUpdate,
  SpringCloudConfigComponentUpdate,
  z.object({
    "componentType": z.string().nullish(),
    "configurations": z.array(JavaComponentConfigurationPropertyUpdate)
      .nullish(),
    "scale": JavaComponentPropertiesScaleUpdate.nullish(),
    "serviceBinds": z.array(JavaComponentServiceBindUpdate).nullish(),
  }),
]);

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

const JavaComponentConfigurationProperty = z.looseObject({
  "propertyName": z.string().describe("The name of the property").nullish(),
  "value": z.string().describe("The value of the property").nullish(),
});

const JavaComponentPropertiesScale = z.looseObject({
  "minReplicas": z.number().int().describe(
    "Optional. Minimum number of Java component replicas. Defaults to 1 if not set",
  ).nullish(),
  "maxReplicas": z.number().int().describe(
    "Optional. Maximum number of Java component replicas",
  ).nullish(),
});

const JavaComponentServiceBind = z.looseObject({
  "name": z.string().describe("Name of the service bind").nullish(),
  "serviceId": z.string().describe("Resource id of the target service")
    .nullish(),
});

const JavaComponentProperties = z.looseObject({
  "componentType": z.string().describe("Type of the Java Component.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Java Component.",
  ).nullish(),
  "configurations": z.array(JavaComponentConfigurationProperty).describe(
    "List of Java Components configuration properties",
  ).nullish(),
  "scale": JavaComponentPropertiesScale.describe(
    "Java component scaling configurations",
  ).nullish(),
  "serviceBinds": z.array(JavaComponentServiceBind).describe(
    "List of Java Components that are bound to the Java component",
  ).nullish(),
});

const JavaComponent = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Java Component.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": JavaComponentProperties.describe(
    "Java Component resource specific properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": JavaComponentPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": JavaComponentPropertiesUpdate.nullish(),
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
  "environmentName": z.string().describe("Path parameter environmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-environment-java-component (path parameter name).",
  ).optional(),
  "properties": JavaComponentPropertiesInput.describe(
    "Java Component resource specific properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/managedEnvironments/javaComponents. Registered at `@swamp/azure/app/managed-environment-java-component`. */
export const model = {
  type: "@swamp/azure/app/managed-environment-java-component",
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
        "Microsoft.App/managedEnvironments/javaComponents as last read from Azure",
      schema: JavaComponent,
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
        "A managed-environment-java-component found by list, named from its ARM ID",
      schema: JavaComponent,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-environment-java-component, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Java Component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-environment-java-component is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patches a Java Component using JSON Merge Patch",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Java Component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-environment-java-component resources; each is stored as an item named from its ARM ID. Operations: list.",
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
