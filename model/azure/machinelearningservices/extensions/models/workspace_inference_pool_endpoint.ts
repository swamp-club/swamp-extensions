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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-inference-pool-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/inferencePools/endpoints.
 *
 * InferenceEndpoint is a preview-only resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/inferencePools/{poolName}/endpoints/{endpointName}",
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
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/inferencePools/{poolName}/endpoints/{endpointName}",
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
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/inferencePools/{poolName}/endpoints/{endpointName}",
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
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/inferencePools/{poolName}/endpoints/{endpointName}",
    "lro": true,
    "query": [],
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
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/inferencePools/{poolName}/endpoints",
    "lro": false,
    "query": [
      {
        "arg": "count",
        "wire": "count",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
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
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/inferencePools/endpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/inferencePools/{poolName}/endpoints/{endpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "poolName": "poolName",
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
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "tags",
        "2025-12-01",
        null,
      ],
      [
        "location",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2025-12-01",
        null,
      ],
      [
        "properties.description",
        "2025-12-01",
        null,
      ],
      [
        "properties.properties",
        "2025-12-01",
        null,
      ],
      [
        "properties.authMode",
        "2025-12-01",
        null,
      ],
      [
        "properties.groupName",
        "2025-12-01",
        null,
      ],
      [
        "properties.requestConfiguration",
        "2025-12-01",
        null,
      ],
      [
        "identity",
        "2025-12-01",
        null,
      ],
      [
        "identity.type",
        "2025-12-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-12-01",
        null,
      ],
      [
        "kind",
        "2025-12-01",
        null,
      ],
      [
        "sku",
        "2025-12-01",
        null,
      ],
      [
        "sku.name",
        "2025-12-01",
        null,
      ],
      [
        "sku.tier",
        "2025-12-01",
        null,
      ],
      [
        "sku.size",
        "2025-12-01",
        null,
      ],
      [
        "sku.family",
        "2025-12-01",
        null,
      ],
      [
        "sku.capacity",
        "2025-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const StringStringKeyValuePairInput = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const RequestConfigurationInput = z.object({
  "maxConcurrentRequestsPerInstance": z.number().int().describe(
    "The number of maximum concurrent requests per node allowed per deployment. Defaults to 1.",
  ).nullish(),
  "requestTimeout": z.string().describe(
    "The scoring timeout in ISO 8601 format.\nDefaults to 5000ms.",
  ).nullish(),
});

const InferenceEndpointPropertiesInput = z.object({
  "description": z.string().nullable().describe("Description of the resource.")
    .nullish(),
  "properties": z.array(StringStringKeyValuePairInput).nullable().describe(
    "Property dictionary. Properties can be added, but not removed or altered.",
  ).nullish(),
  "authMode": z.string().describe(
    "[Required] Authentication mode for the endpoint. Known values: AAD.",
  ),
  "groupName": z.string().describe(
    "[Required] Group within the same pool with which this endpoint needs to be associated with.",
  ),
  "requestConfiguration": RequestConfigurationInput.nullable().describe(
    "RequestConfiguration for endpoint.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const StringStringKeyValuePairCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const RequestConfigurationCreate: z.ZodType = z.object({
  "maxConcurrentRequestsPerInstance": z.number().int().nullish(),
  "requestTimeout": z.string().nullish(),
});

const InferenceEndpointPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullable().nullish(),
  "properties": z.array(StringStringKeyValuePairCreate).nullable().nullish(),
  "authMode": z.string().nullish(),
  "groupName": z.string().nullish(),
  "requestConfiguration": RequestConfigurationCreate.nullable().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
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
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const StringStringKeyValuePair = z.looseObject({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const RequestConfiguration = z.looseObject({
  "maxConcurrentRequestsPerInstance": z.number().int().describe(
    "The number of maximum concurrent requests per node allowed per deployment. Defaults to 1.",
  ).nullish(),
  "requestTimeout": z.string().describe(
    "The scoring timeout in ISO 8601 format.\nDefaults to 5000ms.",
  ).nullish(),
});

const InferenceEndpointProperties = z.looseObject({
  "description": z.string().nullable().describe("Description of the resource.")
    .nullish(),
  "properties": z.array(StringStringKeyValuePair).nullable().describe(
    "Property dictionary. Properties can be added, but not removed or altered.",
  ).nullish(),
  "authMode": z.string().describe(
    "[Required] Authentication mode for the endpoint.",
  ).nullish(),
  "endpointUri": z.string().nullable().describe(
    "Endpoint URI for the inference endpoint.",
  ).nullish(),
  "groupName": z.string().describe(
    "[Required] Group within the same pool with which this endpoint needs to be associated with.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state for the endpoint.",
  ).nullish(),
  "requestConfiguration": RequestConfiguration.nullable().describe(
    "RequestConfiguration for endpoint.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const InferenceEndpoint = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("InferenceEndpoint name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": InferenceEndpointProperties.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type.",
  ).nullish(),
  "sku": Sku.describe("Sku details required for ARM contract for Autoscaling.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": InferenceEndpointPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
  "sku": SkuCreate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { raw: "requestBody" };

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
  "poolName": z.string().describe("Path parameter poolName.").optional(),
  "name": z.string().describe(
    "Name of the workspace-inference-pool-endpoint (path parameter endpointName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": InferenceEndpointPropertiesInput.describe(
    "[Required] Additional attributes of the entity.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Managed service identity (system assigned and/or user assigned identities)",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type.",
  ).nullish(),
  "sku": SkuInput.describe(
    "Sku details required for ARM contract for Autoscaling.",
  ).nullish(),
  "requestBody": z.record(z.string(), z.unknown().nullable()).describe(
    "Request body, sent as is.",
  ).optional(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/inferencePools/endpoints. Registered at `@swamp/azure/machinelearningservices/workspace-inference-pool-endpoint`. */
export const model = {
  type:
    "@swamp/azure/machinelearningservices/workspace-inference-pool-endpoint",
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
        "Microsoft.MachineLearningServices/workspaces/inferencePools/endpoints as last read from Azure",
      schema: InferenceEndpoint,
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
        "A workspace-inference-pool-endpoint found by list, named from its ARM ID",
      schema: InferenceEndpoint,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-inference-pool-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Get InferenceEndpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-inference-pool-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update InferenceEndpoint (asynchronous).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete InferenceEndpoint (asynchronous).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-inference-pool-endpoint resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "count": z.number().int().describe(
          "Number of InferenceEndpoint to be retrieved in a page of results.",
        ).optional(),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "tagsArg": z.string().describe(
          "A set of tags with which to filter the returned models. It is a comma separated string of tags key or tags key=value. Example: tagKey1,tagKey2,tagKey3=value3 .",
        ).optional(),
        "propertiesArg": z.string().describe(
          "A set of properties with which to filter the returned models. It is a comma separated string of properties key and/or properties key=value Example: propKey1,propKey2,propKey3=value3 .",
        ).optional(),
        "orderBy": z.string().describe(
          "The option to order the response. Known values: CreatedAtDesc, CreatedAtAsc, UpdatedAtDesc, UpdatedAtAsc.",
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
