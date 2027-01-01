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

// Auto-generated extension model for @swamp/azure/app/managed-environment-dot-net-component
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/managedEnvironments/dotNetComponents.
 *
 * .NET Component.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/dotNetComponents/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/dotNetComponents/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/dotNetComponents/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/dotNetComponents/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/dotNetComponents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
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
    "resourceType": "managedEnvironments/dotNetComponents",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/dotNetComponents/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "environmentName",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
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
        "2026-01-01",
        null,
      ],
      [
        "properties.componentType",
        "2026-01-01",
        null,
      ],
      [
        "properties.configurations",
        "2026-01-01",
        null,
      ],
      [
        "properties.configurations[].propertyName",
        "2026-01-01",
        null,
      ],
      [
        "properties.configurations[].value",
        "2026-01-01",
        null,
      ],
      [
        "properties.serviceBinds",
        "2026-01-01",
        null,
      ],
      [
        "properties.serviceBinds[].name",
        "2026-01-01",
        null,
      ],
      [
        "properties.serviceBinds[].serviceId",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DotNetComponentConfigurationPropertyInput = z.object({
  "propertyName": z.string().describe("The name of the property").nullish(),
  "value": z.string().describe("The value of the property").nullish(),
});

const DotNetComponentServiceBindInput = z.object({
  "name": z.string().describe("Name of the service bind").nullish(),
  "serviceId": z.string().describe("Resource id of the target service")
    .nullish(),
});

const DotNetComponentPropertiesInput = z.object({
  "componentType": z.string().describe(
    "Type of the .NET Component. Known values: AspireDashboard.",
  ).nullish(),
  "configurations": z.array(DotNetComponentConfigurationPropertyInput).describe(
    "List of .NET Components configuration properties",
  ).nullish(),
  "serviceBinds": z.array(DotNetComponentServiceBindInput).describe(
    "List of .NET Components that are bound to the .NET component",
  ).nullish(),
});

const DotNetComponentConfigurationPropertyCreate: z.ZodType = z.object({
  "propertyName": z.string().nullish(),
  "value": z.string().nullish(),
});

const DotNetComponentServiceBindCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "serviceId": z.string().nullish(),
});

const DotNetComponentPropertiesCreate: z.ZodType = z.object({
  "componentType": z.string().nullish(),
  "configurations": z.array(DotNetComponentConfigurationPropertyCreate)
    .nullish(),
  "serviceBinds": z.array(DotNetComponentServiceBindCreate).nullish(),
});

const DotNetComponentConfigurationPropertyUpdate: z.ZodType = z.object({
  "propertyName": z.string().nullish(),
  "value": z.string().nullish(),
});

const DotNetComponentServiceBindUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "serviceId": z.string().nullish(),
});

const DotNetComponentPropertiesUpdate: z.ZodType = z.object({
  "componentType": z.string().nullish(),
  "configurations": z.array(DotNetComponentConfigurationPropertyUpdate)
    .nullish(),
  "serviceBinds": z.array(DotNetComponentServiceBindUpdate).nullish(),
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

const DotNetComponentConfigurationProperty = z.looseObject({
  "propertyName": z.string().describe("The name of the property").nullish(),
  "value": z.string().describe("The value of the property").nullish(),
});

const DotNetComponentServiceBind = z.looseObject({
  "name": z.string().describe("Name of the service bind").nullish(),
  "serviceId": z.string().describe("Resource id of the target service")
    .nullish(),
});

const DotNetComponentProperties = z.looseObject({
  "componentType": z.string().describe("Type of the .NET Component.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the .NET Component.",
  ).nullish(),
  "configurations": z.array(DotNetComponentConfigurationProperty).describe(
    "List of .NET Components configuration properties",
  ).nullish(),
  "serviceBinds": z.array(DotNetComponentServiceBind).describe(
    "List of .NET Components that are bound to the .NET component",
  ).nullish(),
});

const DotNetComponent = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the .NET Component.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DotNetComponentProperties.describe(
    ".NET Component resource specific properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DotNetComponentPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DotNetComponentPropertiesUpdate.nullish(),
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
    "Name of the managed-environment-dot-net-component (path parameter name).",
  ).optional(),
  "properties": DotNetComponentPropertiesInput.describe(
    ".NET Component resource specific properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/managedEnvironments/dotNetComponents. Registered at `@swamp/azure/app/managed-environment-dot-net-component`. */
export const model = {
  type: "@swamp/azure/app/managed-environment-dot-net-component",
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
        "Microsoft.App/managedEnvironments/dotNetComponents as last read from Azure",
      schema: DotNetComponent,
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
        "A managed-environment-dot-net-component found by list, named from its ARM ID",
      schema: DotNetComponent,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-environment-dot-net-component, or converge it to the definition (PUT is idempotent).",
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
        "Gets the details of a .NET component in a managed environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-environment-dot-net-component is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patches a .NET Component using JSON Merge Patch",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a .NET component from a managed environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-environment-dot-net-component resources; each is stored as an item named from its ARM ID. Operations: list.",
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
