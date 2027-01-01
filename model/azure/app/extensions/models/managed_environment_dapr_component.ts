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

// Auto-generated extension model for @swamp/azure/app/managed-environment-dapr-component
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/managedEnvironments/daprComponents.
 *
 * Dapr Component.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprComponents/{componentName}",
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprComponents/{componentName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprComponents/{componentName}",
    "lro": false,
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprComponents",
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
  "listSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprComponents/{componentName}/listSecrets",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "managedEnvironments/daprComponents",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprComponents/{componentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "environmentName",
      "componentName": "name",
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
        "properties.componentType",
        "2022-03-01",
        null,
      ],
      [
        "properties.version",
        "2022-03-01",
        null,
      ],
      [
        "properties.ignoreErrors",
        "2022-03-01",
        null,
      ],
      [
        "properties.initTimeout",
        "2022-03-01",
        null,
      ],
      [
        "properties.secrets",
        "2022-03-01",
        null,
      ],
      [
        "properties.secrets[].name",
        "2022-03-01",
        null,
      ],
      [
        "properties.secrets[].value",
        "2022-03-01",
        null,
      ],
      [
        "properties.secrets[].identity",
        "2023-05-01",
        null,
      ],
      [
        "properties.secrets[].keyVaultUrl",
        "2023-05-01",
        null,
      ],
      [
        "properties.secretStoreComponent",
        "2022-10-01",
        null,
      ],
      [
        "properties.metadata",
        "2022-03-01",
        null,
      ],
      [
        "properties.metadata[].name",
        "2022-03-01",
        null,
      ],
      [
        "properties.metadata[].value",
        "2022-03-01",
        null,
      ],
      [
        "properties.metadata[].secretRef",
        "2022-03-01",
        null,
      ],
      [
        "properties.scopes",
        "2022-03-01",
        null,
      ],
      [
        "properties.serviceComponentBind",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.serviceComponentBind[].name",
        "2026-01-01",
        null,
      ],
      [
        "properties.serviceComponentBind[].serviceId",
        "2026-01-01",
        null,
      ],
      [
        "properties.serviceComponentBind[].metadata",
        "2026-01-01",
        null,
      ],
      [
        "properties.serviceComponentBind[].metadata.name",
        "2026-01-01",
        null,
      ],
      [
        "properties.serviceComponentBind[].metadata.value",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SecretInput = z.object({
  "name": z.string().describe("Secret Name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe("Secret Value.")
    .nullish(),
  "identity": z.string().describe(
    "Resource ID of a managed identity to authenticate with Azure Key Vault, or System to use a system-assigned identity.",
  ).nullish(),
  "keyVaultUrl": z.string().describe(
    "Azure Key Vault URL pointing to the secret referenced by the container app.",
  ).nullish(),
});

const DaprMetadataInput = z.object({
  "name": z.string().describe("Metadata property name.").nullish(),
  "value": z.string().describe("Metadata property value.").nullish(),
  "secretRef": z.string().describe(
    "Name of the Dapr Component secret from which to pull the metadata property value.",
  ).nullish(),
});

const DaprServiceBindMetadataInput = z.object({
  "name": z.string().describe("Service bind metadata property name.").nullish(),
  "value": z.string().describe("Service bind metadata property value.")
    .nullish(),
});

const DaprComponentServiceBindingInput = z.object({
  "name": z.string().describe("Name of the service bind").nullish(),
  "serviceId": z.string().describe("Resource id of the target service")
    .nullish(),
  "metadata": DaprServiceBindMetadataInput.describe("Service bind metadata")
    .nullish(),
});

const DaprComponentPropertiesInput = z.object({
  "componentType": z.string().describe("Component type").nullish(),
  "version": z.string().describe("Component version").nullish(),
  "ignoreErrors": z.boolean().describe(
    "Boolean describing if the component errors are ignores",
  ).nullish(),
  "initTimeout": z.string().describe("Initialization timeout").nullish(),
  "secrets": z.array(SecretInput).describe(
    "Collection of secrets used by a Dapr component",
  ).nullish(),
  "secretStoreComponent": z.string().describe(
    "Name of a Dapr component to retrieve component secrets from",
  ).nullish(),
  "metadata": z.array(DaprMetadataInput).describe("Component metadata")
    .nullish(),
  "scopes": z.array(z.string()).describe(
    "Names of container apps that can use this Dapr component",
  ).nullish(),
  "serviceComponentBind": z.array(DaprComponentServiceBindingInput).describe(
    "List of container app services that are bound to the Dapr component",
  ).nullish(),
});

const SecretCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "identity": z.string().nullish(),
  "keyVaultUrl": z.string().nullish(),
});

const DaprMetadataCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "secretRef": z.string().nullish(),
});

const DaprServiceBindMetadataCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const DaprComponentServiceBindingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "serviceId": z.string().nullish(),
  "metadata": DaprServiceBindMetadataCreate.nullish(),
});

const DaprComponentPropertiesCreate: z.ZodType = z.object({
  "componentType": z.string().nullish(),
  "version": z.string().nullish(),
  "ignoreErrors": z.boolean().nullish(),
  "initTimeout": z.string().nullish(),
  "secrets": z.array(SecretCreate).nullish(),
  "secretStoreComponent": z.string().nullish(),
  "metadata": z.array(DaprMetadataCreate).nullish(),
  "scopes": z.array(z.string()).nullish(),
  "serviceComponentBind": z.array(DaprComponentServiceBindingCreate).nullish(),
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

const Secret = z.looseObject({
  "name": z.string().describe("Secret Name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe("Secret Value.")
    .nullish(),
  "identity": z.string().describe(
    "Resource ID of a managed identity to authenticate with Azure Key Vault, or System to use a system-assigned identity.",
  ).nullish(),
  "keyVaultUrl": z.string().describe(
    "Azure Key Vault URL pointing to the secret referenced by the container app.",
  ).nullish(),
});

const DaprMetadata = z.looseObject({
  "name": z.string().describe("Metadata property name.").nullish(),
  "value": z.string().describe("Metadata property value.").nullish(),
  "secretRef": z.string().describe(
    "Name of the Dapr Component secret from which to pull the metadata property value.",
  ).nullish(),
});

const DaprServiceBindMetadata = z.looseObject({
  "name": z.string().describe("Service bind metadata property name.").nullish(),
  "value": z.string().describe("Service bind metadata property value.")
    .nullish(),
});

const DaprComponentServiceBinding = z.looseObject({
  "name": z.string().describe("Name of the service bind").nullish(),
  "serviceId": z.string().describe("Resource id of the target service")
    .nullish(),
  "metadata": DaprServiceBindMetadata.describe("Service bind metadata")
    .nullish(),
});

const DaprComponentProperties = z.looseObject({
  "componentType": z.string().describe("Component type").nullish(),
  "version": z.string().describe("Component version").nullish(),
  "ignoreErrors": z.boolean().describe(
    "Boolean describing if the component errors are ignores",
  ).nullish(),
  "initTimeout": z.string().describe("Initialization timeout").nullish(),
  "secrets": z.array(Secret).describe(
    "Collection of secrets used by a Dapr component",
  ).nullish(),
  "secretStoreComponent": z.string().describe(
    "Name of a Dapr component to retrieve component secrets from",
  ).nullish(),
  "metadata": z.array(DaprMetadata).describe("Component metadata").nullish(),
  "scopes": z.array(z.string()).describe(
    "Names of container apps that can use this Dapr component",
  ).nullish(),
  "serviceComponentBind": z.array(DaprComponentServiceBinding).describe(
    "List of container app services that are bound to the Dapr component",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Connected Environment Dapr Component.",
  ).nullish(),
  "deploymentErrors": z.string().describe(
    "Any errors that occurred during deployment or deployment validation",
  ).nullish(),
});

const DaprComponent = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Dapr Component.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DaprComponentProperties.describe(
    "Dapr Component resource specific properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DaprComponentPropertiesCreate.nullish(),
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
  "environmentName": z.string().describe("Path parameter environmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-environment-dapr-component (path parameter componentName).",
  ).optional(),
  "properties": DaprComponentPropertiesInput.describe(
    "Dapr Component resource specific properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/managedEnvironments/daprComponents. Registered at `@swamp/azure/app/managed-environment-dapr-component`. */
export const model = {
  type: "@swamp/azure/app/managed-environment-dapr-component",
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
        "Microsoft.App/managedEnvironments/daprComponents as last read from Azure",
      schema: DaprComponent,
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
        "A managed-environment-dapr-component found by list, named from its ARM ID",
      schema: DaprComponent,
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
        "Create the managed-environment-dapr-component, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a dapr component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-environment-dapr-component is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Dapr Component from a Managed Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-environment-dapr-component resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "listSecrets": {
      description: "List secrets for a dapr component",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSecrets"],
          "listSecrets",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
