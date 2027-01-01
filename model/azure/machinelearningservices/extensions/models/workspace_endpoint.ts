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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/endpoints.
 *
 * EndpointResourcePropertiesBasicResource is a preview-only resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/endpoints/{endpointName}",
    "lro": true,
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
      "2024-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/endpoints/{endpointName}",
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
      "2024-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/endpoints",
    "lro": false,
    "query": [
      {
        "arg": "endpointType",
        "wire": "endpointType",
      },
      {
        "arg": "includeOnlineEndpoints",
        "wire": "includeOnlineEndpoints",
      },
      {
        "arg": "includeServerlessEndpoints",
        "wire": "includeServerlessEndpoints",
      },
      {
        "arg": "includeConnections",
        "wire": "includeConnections",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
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
      "2024-01-01-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/endpoints/{endpointName}/listKeys",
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
      "2024-01-01-preview",
    ],
  },
  "getModels": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/endpoints/{endpointName}/models",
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
      "2024-01-01-preview",
    ],
  },
  "regenerateKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/endpoints/{endpointName}/regenerateKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyName",
        "wire": "keyName",
      },
    ],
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
      "2024-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/endpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/endpoints/{endpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "endpointName": "name",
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
      "2024-01-01-preview",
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
        "properties.associatedResourceId",
        "2025-12-01",
        null,
      ],
      [
        "properties.deployments",
        "2026-01-15-preview",
        "2026-11-01",
      ],
      [
        "properties.deployments[].name",
        "2025-12-01",
        null,
      ],
      [
        "properties.deployments[].properties",
        "2025-12-01",
        null,
      ],
      [
        "properties.deployments[].properties.failureReason",
        "2025-12-01",
        null,
      ],
      [
        "properties.deployments[].properties.type",
        "2025-12-01",
        null,
      ],
      [
        "properties.endpointType",
        "2025-12-01",
        null,
      ],
      [
        "properties.endpointUri",
        "2025-12-01",
        null,
      ],
      [
        "properties.failureReason",
        "2025-12-01",
        null,
      ],
      [
        "properties.location",
        "2025-12-01",
        null,
      ],
      [
        "properties.name",
        "2025-12-01",
        null,
      ],
      [
        "properties.shouldCreateAiServicesEndpoint",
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

const EndpointDeploymentResourcePropertiesBasicResourceInput = z.object({
  "name": z.string().describe("Name of the deployment resource").nullish(),
  "properties": EndpointDeploymentResourcePropertiesInput,
});

const EndpointResourcePropertiesInput = z.looseObject({
  "associatedResourceId": z.string().describe(
    "Byo resource id for creating the built-in model service endpoints.",
  ).nullish(),
  "deployments": z.array(EndpointDeploymentResourcePropertiesBasicResourceInput)
    .describe("Deployments info.").nullish(),
  "endpointType": z.string().describe(
    "Type of the endpoint. Known values: Azure.OpenAI, Azure.Speech, Azure.ContentSafety, Azure.Llama, managedOnlineEndpoint, serverlessEndpoint.",
  ),
  "endpointUri": z.string().describe("Uri of the endpoint.").nullish(),
  "failureReason": z.string().describe(
    "The failure reason if the creation failed.",
  ).nullish(),
  "location": z.string().describe(
    "Location of the endpoint.\nSince input dto and when parse endpoint resource share the same contract\nthis Location field is just for parse the endpoint resource info\nwe won't let customer specify the endpoint resource location since we will create it the same location as workspace",
  ).nullish(),
  "name": z.string().describe("Name of the endpoint.").nullish(),
  "shouldCreateAiServicesEndpoint": z.boolean().describe(
    "Whether the proxy (non-byo) endpoint is a regular endpoint or a OneKeyV2 AI services account endpoint.",
  ).nullish(),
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

const EndpointDeploymentResourcePropertiesBasicResourceCreate: z.ZodType = z
  .object({
    "name": z.string().nullish(),
    "properties": EndpointDeploymentResourcePropertiesCreate.nullish(),
  });

const ContentSafetyEndpointResourcePropertiesCreate: z.ZodType = z.object({
  "associatedResourceId": z.string().nullish(),
  "deployments": z.array(
    EndpointDeploymentResourcePropertiesBasicResourceCreate,
  ).nullish(),
  "endpointType": z.literal("Azure.ContentSafety"),
  "endpointUri": z.string().nullish(),
  "failureReason": z.string().nullish(),
  "location": z.string().nullish(),
  "name": z.string().nullish(),
  "shouldCreateAiServicesEndpoint": z.boolean().nullish(),
});

const ManagedOnlineEndpointResourcePropertiesCreate: z.ZodType = z.object({
  "associatedResourceId": z.string().nullish(),
  "deployments": z.array(
    EndpointDeploymentResourcePropertiesBasicResourceCreate,
  ).nullish(),
  "endpointType": z.literal("managedOnlineEndpoint"),
  "endpointUri": z.string().nullish(),
  "failureReason": z.string().nullish(),
  "location": z.string().nullish(),
  "name": z.string().nullish(),
  "shouldCreateAiServicesEndpoint": z.boolean().nullish(),
  "authMode": z.string().nullish(),
  "compute": z.string().nullish(),
  "description": z.string().nullish(),
  "mirrorTraffic": z.record(z.string(), z.number().int().nullable()).nullish(),
  "scoringUri": z.string().nullish(),
  "traffic": z.record(z.string(), z.number().int().nullable()).nullish(),
});

const OpenAIEndpointResourcePropertiesCreate: z.ZodType = z.object({
  "associatedResourceId": z.string().nullish(),
  "deployments": z.array(
    EndpointDeploymentResourcePropertiesBasicResourceCreate,
  ).nullish(),
  "endpointType": z.literal("Azure.OpenAI"),
  "endpointUri": z.string().nullish(),
  "failureReason": z.string().nullish(),
  "location": z.string().nullish(),
  "name": z.string().nullish(),
  "shouldCreateAiServicesEndpoint": z.boolean().nullish(),
});

const ServerlessEndpointCapacityReservationCreate: z.ZodType = z.object({
  "capacityReservationGroupId": z.string().nullish(),
  "endpointReservedCapacity": z.number().int().nullish(),
});

const ServerlessEndpointContentSafetyCreate: z.ZodType = z.object({
  "contentSafetyStatus": z.string().nullish(),
});

const ServerlessEndpointInferenceEndpointCreate: z.ZodType = z.object({});

const ServerlessEndpointModelSettingsCreate: z.ZodType = z.object({
  "modelId": z.string().nullish(),
});

const ServerlessOfferCreate: z.ZodType = z.object({
  "offerName": z.string().nullish(),
  "publisher": z.string().nullish(),
});

const ServerlessEndpointResourcePropertiesCreate: z.ZodType = z.object({
  "associatedResourceId": z.string().nullish(),
  "deployments": z.array(
    EndpointDeploymentResourcePropertiesBasicResourceCreate,
  ).nullish(),
  "endpointType": z.literal("serverlessEndpoint"),
  "endpointUri": z.string().nullish(),
  "failureReason": z.string().nullish(),
  "location": z.string().nullish(),
  "name": z.string().nullish(),
  "shouldCreateAiServicesEndpoint": z.boolean().nullish(),
  "authMode": z.string().nullish(),
  "capacityReservation": ServerlessEndpointCapacityReservationCreate.nullish(),
  "contentSafety": ServerlessEndpointContentSafetyCreate.nullish(),
  "endpointState": z.string().nullish(),
  "inferenceEndpoint": ServerlessEndpointInferenceEndpointCreate.nullish(),
  "marketplaceSubscriptionId": z.string().nullish(),
  "metadata": z.unknown().nullish(),
  "modelSettings": ServerlessEndpointModelSettingsCreate.nullish(),
  "offer": ServerlessOfferCreate.nullish(),
});

const SpeechEndpointResourcePropertiesCreate: z.ZodType = z.object({
  "associatedResourceId": z.string().nullish(),
  "deployments": z.array(
    EndpointDeploymentResourcePropertiesBasicResourceCreate,
  ).nullish(),
  "endpointType": z.literal("Azure.Speech"),
  "endpointUri": z.string().nullish(),
  "failureReason": z.string().nullish(),
  "location": z.string().nullish(),
  "name": z.string().nullish(),
  "shouldCreateAiServicesEndpoint": z.boolean().nullish(),
});

const EndpointResourcePropertiesCreate: z.ZodType = z.union([
  ContentSafetyEndpointResourcePropertiesCreate,
  ManagedOnlineEndpointResourcePropertiesCreate,
  OpenAIEndpointResourcePropertiesCreate,
  ServerlessEndpointResourcePropertiesCreate,
  SpeechEndpointResourcePropertiesCreate,
  z.object({
    "associatedResourceId": z.string().nullish(),
    "deployments": z.array(
      EndpointDeploymentResourcePropertiesBasicResourceCreate,
    ).nullish(),
    "endpointType": z.string().nullish(),
    "endpointUri": z.string().nullish(),
    "failureReason": z.string().nullish(),
    "location": z.string().nullish(),
    "name": z.string().nullish(),
    "shouldCreateAiServicesEndpoint": z.boolean().nullish(),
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

const EndpointResourceProperties = z.looseObject({
  "associatedResourceId": z.string().describe(
    "Byo resource id for creating the built-in model service endpoints.",
  ).nullish(),
  "deployments": z.array(EndpointDeploymentResourcePropertiesBasicResource)
    .describe("Deployments info.").nullish(),
  "endpointType": z.string().describe("Type of the endpoint.").nullish(),
  "endpointUri": z.string().describe("Uri of the endpoint.").nullish(),
  "failureReason": z.string().describe(
    "The failure reason if the creation failed.",
  ).nullish(),
  "location": z.string().describe(
    "Location of the endpoint.\nSince input dto and when parse endpoint resource share the same contract\nthis Location field is just for parse the endpoint resource info\nwe won't let customer specify the endpoint resource location since we will create it the same location as workspace",
  ).nullish(),
  "name": z.string().describe("Name of the endpoint.").nullish(),
  "provisioningState": z.string().describe(
    "Read-only provision state status property.",
  ).nullish(),
  "shouldCreateAiServicesEndpoint": z.boolean().describe(
    "Whether the proxy (non-byo) endpoint is a regular endpoint or a OneKeyV2 AI services account endpoint.",
  ).nullish(),
});

const EndpointResourcePropertiesBasicResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the endpoint resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EndpointResourceProperties.nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EndpointResourcePropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the workspace-endpoint (path parameter endpointName).",
  ).optional(),
  "properties": EndpointResourcePropertiesInput.nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/endpoints. Registered at `@swamp/azure/machinelearningservices/workspace-endpoint`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-endpoint",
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
      toVersion: "2026.12.22.1",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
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
        "Microsoft.MachineLearningServices/workspaces/endpoints as last read from Azure",
      schema: EndpointResourcePropertiesBasicResource,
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
      description: "A workspace-endpoint found by list, named from its ARM ID",
      schema: EndpointResourcePropertiesBasicResource,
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
        "Create the workspace-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets endpoint resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List workspace-endpoint resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "endpointType": z.string().describe(
          "Endpoint type filter Known values: Azure.OpenAI, Azure.Speech, Azure.ContentSafety, Azure.Llama, managedOnlineEndpoint, serverlessEndpoint.",
        ).optional(),
        "includeOnlineEndpoints": z.boolean().optional(),
        "includeServerlessEndpoints": z.boolean().optional(),
        "includeConnections": z.boolean().optional(),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "$expand": z.string().describe(
          "Whether the endpoint resource will be expand to include deployment information, e.g. $expand=deployments",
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
    "listKeys": {
      description: "List keys for the endpoint resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "getModels": {
      description: "Get available models under the endpoint resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getModels"],
          "getModels",
          args,
          false,
        ),
    },
    "regenerateKeys": {
      description: "Regenerate account keys",
      arguments: z.object({
        "keyName": z.string().describe("Known values: Key1, Key2.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKeys"],
          "regenerateKeys",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
