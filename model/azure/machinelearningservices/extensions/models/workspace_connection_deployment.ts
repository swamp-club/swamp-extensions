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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-connection-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/connections/deployments.
 *
 * EndpointDeploymentResourcePropertiesBasicResource is preview-only.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/deployments/{deploymentName}",
    "lro": true,
    "query": [
      {
        "arg": "proxy-api-version",
        "wire": "proxy-api-version",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/deployments/{deploymentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/deployments/{deploymentName}",
    "lro": true,
    "query": [
      {
        "arg": "proxy-api-version",
        "wire": "proxy-api-version",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
    ],
  },
  "list:listDeployments": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/deployments",
    "lro": false,
    "query": [
      {
        "arg": "proxy-api-version",
        "wire": "proxy-api-version",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/connections/deployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/connections/{connectionName}/deployments/{deploymentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "connectionName": "connectionName",
      "deploymentName": "name",
    },
    "knownApiVersions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2025-12-01",
        null,
      ],
      [
        "properties.failureReason",
        "2025-12-01",
        null,
      ],
      [
        "properties.type",
        "2025-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EndpointDeploymentResourcePropertiesInput = z.looseObject({
  "failureReason": z.string().describe(
    "The failure reason if the creation failed.",
  ).nullish(),
  "type": z.string().describe("Kind of the deployment."),
});

const EndpointDeploymentModelCreate: z.ZodType = z.object({
  "format": z.string().nullish(),
  "name": z.string().nullish(),
  "source": z.string().nullish(),
  "version": z.string().nullish(),
});

const CognitiveServicesSkuCreate: z.ZodType = z.object({
  "capacity": z.number().int().nullish(),
  "family": z.string().nullish(),
  "name": z.string().nullish(),
  "size": z.string().nullish(),
  "tier": z.string().nullish(),
});

const ContentSafetyEndpointDeploymentResourcePropertiesCreate: z.ZodType = z
  .object({
    "failureReason": z.string().nullish(),
    "type": z.literal("Azure.ContentSafety"),
    "model": EndpointDeploymentModelCreate.nullish(),
    "raiPolicyName": z.string().nullish(),
    "sku": CognitiveServicesSkuCreate.nullish(),
    "versionUpgradeOption": z.string().nullish(),
  });

const ManagedOnlineEndpointDeploymentResourcePropertiesCreate: z.ZodType = z
  .object({
    "failureReason": z.string().nullish(),
    "type": z.literal("managedOnlineEndpoint"),
    "endpointComputeType": z.string().nullish(),
    "model": z.string().nullish(),
  });

const OpenAIEndpointDeploymentResourcePropertiesCreate: z.ZodType = z.object({
  "failureReason": z.string().nullish(),
  "type": z.literal("Azure.OpenAI"),
  "model": EndpointDeploymentModelCreate.nullish(),
  "raiPolicyName": z.string().nullish(),
  "sku": CognitiveServicesSkuCreate.nullish(),
  "versionUpgradeOption": z.string().nullish(),
});

const SpeechEndpointDeploymentResourcePropertiesCreate: z.ZodType = z.object({
  "failureReason": z.string().nullish(),
  "type": z.literal("Azure.Speech"),
  "model": EndpointDeploymentModelCreate.nullish(),
  "raiPolicyName": z.string().nullish(),
  "sku": CognitiveServicesSkuCreate.nullish(),
  "versionUpgradeOption": z.string().nullish(),
});

const EndpointDeploymentResourcePropertiesCreate: z.ZodType = z.union([
  ContentSafetyEndpointDeploymentResourcePropertiesCreate,
  ManagedOnlineEndpointDeploymentResourcePropertiesCreate,
  OpenAIEndpointDeploymentResourcePropertiesCreate,
  SpeechEndpointDeploymentResourcePropertiesCreate,
  z.object({
    "failureReason": z.string().nullish(),
    "type": z.string().nullish(),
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

const EndpointDeploymentResourceProperties = z.looseObject({
  "failureReason": z.string().describe(
    "The failure reason if the creation failed.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Read-only provision state status property.",
  ).nullish(),
  "type": z.string().describe("Kind of the deployment.").nullish(),
});

const EndpointDeploymentResourcePropertiesBasicResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the deployment resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EndpointDeploymentResourceProperties.nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EndpointDeploymentResourcePropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "connectionName": z.string().describe("Path parameter connectionName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-connection-deployment (path parameter deploymentName).",
  ).optional(),
  "properties": EndpointDeploymentResourcePropertiesInput.nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/connections/deployments. Registered at `@swamp/azure/machinelearningservices/workspace-connection-deployment`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-connection-deployment",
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
        "Microsoft.MachineLearningServices/workspaces/connections/deployments as last read from Azure",
      schema: EndpointDeploymentResourcePropertiesBasicResource,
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
        "A workspace-connection-deployment found by list, named from its ARM ID",
      schema: EndpointDeploymentResourcePropertiesBasicResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-connection-deployment, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "proxy-api-version": z.string().describe(
          "Api version used by proxy call",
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
      description: "Get deployments under the Azure OpenAI connection by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-connection-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete Azure OpenAI connection deployment resource by name",
      arguments: z.object({
        "proxy-api-version": z.string().describe(
          "Api version used by proxy call",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-connection-deployment resources; each is stored as an item named from its ARM ID. Operations: listDeployments.",
      arguments: z.object({
        listOperation: z.enum(["listDeployments"]).default("listDeployments")
          .describe("Which list operation to call"),
        "proxy-api-version": z.string().describe(
          "Api version used by proxy call",
        ).optional(),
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
