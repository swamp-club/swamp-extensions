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

// Auto-generated extension model for @swamp/azure/hybridnetwork/network-function
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridNetwork/networkFunctions.
 *
 * Gets information about the specified network function resource.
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
  dropKeys,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/networkFunctions/{networkFunctionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/networkFunctions/{networkFunctionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/networkFunctions/{networkFunctionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/networkFunctions/{networkFunctionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-15",
      "2023-09-01",
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/networkFunctions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/networkFunctions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
  "executeRequest": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/networkFunctions/{networkFunctionName}/executeRequest",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "serviceEndpoint",
        "wire": "serviceEndpoint",
      },
      {
        "arg": "requestMetadata",
        "wire": "requestMetadata",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-15",
      "2023-09-01",
      "2022-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridNetwork",
    "resourceType": "networkFunctions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/networkFunctions/{networkFunctionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkFunctionName": "name",
    },
    "knownApiVersions": [
      "2024-04-15",
      "2023-09-01",
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2021-05-01",
        null,
      ],
      [
        "location",
        "2021-05-01",
        null,
      ],
      [
        "properties",
        "2021-05-01",
        null,
      ],
      [
        "properties.publisherName",
        "2024-04-15",
        null,
      ],
      [
        "properties.publisherScope",
        "2024-04-15",
        null,
      ],
      [
        "properties.networkFunctionDefinitionGroupName",
        "2024-04-15",
        null,
      ],
      [
        "properties.networkFunctionDefinitionVersion",
        "2024-04-15",
        null,
      ],
      [
        "properties.networkFunctionDefinitionOfferingLocation",
        "2024-04-15",
        null,
      ],
      [
        "properties.networkFunctionDefinitionVersionResourceReference",
        "2023-09-01",
        null,
      ],
      [
        "properties.networkFunctionDefinitionVersionResourceReference.idType",
        "2023-09-01",
        null,
      ],
      [
        "properties.nfviType",
        "2023-09-01",
        null,
      ],
      [
        "properties.nfviId",
        "2023-09-01",
        null,
      ],
      [
        "properties.allowSoftwareUpdate",
        "2023-09-01",
        null,
      ],
      [
        "properties.configurationType",
        "2023-09-01",
        null,
      ],
      [
        "properties.roleOverrideValues",
        "2023-09-01",
        null,
      ],
      [
        "etag",
        "2021-05-01",
        null,
      ],
      [
        "identity",
        "2023-09-01",
        null,
      ],
      [
        "identity.type",
        "2023-09-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DeploymentResourceIdReferenceInput = z.looseObject({
  "idType": z.string().describe(
    "The resource reference arm id type. Known values: Unknown, Open, Secret.",
  ),
});

const NetworkFunctionPropertiesFormatInput = z.looseObject({
  "publisherName": z.string().describe(
    "The publisher name for the network function.",
  ).nullish(),
  "publisherScope": z.string().describe(
    "The scope of the publisher. Known values: Unknown, Private.",
  ).nullish(),
  "networkFunctionDefinitionGroupName": z.string().describe(
    "The network function definition group name for the network function.",
  ).nullish(),
  "networkFunctionDefinitionVersion": z.string().describe(
    "The network function definition version for the network function.",
  ).nullish(),
  "networkFunctionDefinitionOfferingLocation": z.string().describe(
    "The location of the network function definition offering.",
  ).nullish(),
  "networkFunctionDefinitionVersionResourceReference":
    DeploymentResourceIdReferenceInput.describe(
      "The network function definition version resource reference.",
    ).nullish(),
  "nfviType": z.string().describe(
    "The nfvi type for the network function. Known values: Unknown, AzureArcKubernetes, AzureCore, AzureOperatorNexus.",
  ).nullish(),
  "nfviId": z.string().describe("The nfviId for the network function.")
    .nullish(),
  "allowSoftwareUpdate": z.boolean().describe(
    "Indicates if software updates are allowed during deployment.",
  ).nullish(),
  "configurationType": z.string().describe(
    "The value which indicates if NF  values are secrets Known values: Unknown, Secret, Open.",
  ),
  "roleOverrideValues": z.array(z.string()).describe(
    "The role configuration override values from the user.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const SecretDeploymentResourceReferenceCreate: z.ZodType = z.looseObject({
  "idType": z.literal("Secret"),
  "id": z.string().nullish(),
});

const OpenDeploymentResourceReferenceCreate: z.ZodType = z.looseObject({
  "idType": z.literal("Open"),
  "id": z.string().nullish(),
});

const DeploymentResourceIdReferenceCreate: z.ZodType = z.union([
  SecretDeploymentResourceReferenceCreate,
  OpenDeploymentResourceReferenceCreate,
  z.object({
    "idType": z.string().nullish(),
  }),
]);

const NetworkFunctionValueWithSecretsCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState"]),
  z.looseObject({
    "publisherName": z.string().nullish(),
    "publisherScope": z.string().nullish(),
    "networkFunctionDefinitionGroupName": z.string().nullish(),
    "networkFunctionDefinitionVersion": z.string().nullish(),
    "networkFunctionDefinitionOfferingLocation": z.string().nullish(),
    "networkFunctionDefinitionVersionResourceReference":
      DeploymentResourceIdReferenceCreate.nullish(),
    "nfviType": z.string().nullish(),
    "nfviId": z.string().nullish(),
    "allowSoftwareUpdate": z.boolean().nullish(),
    "configurationType": z.literal("Secret"),
    "roleOverrideValues": z.array(z.string()).nullish(),
    "secretDeploymentValues": z.string().nullish(),
  }),
);

const NetworkFunctionValueWithoutSecretsCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState"]),
  z.looseObject({
    "publisherName": z.string().nullish(),
    "publisherScope": z.string().nullish(),
    "networkFunctionDefinitionGroupName": z.string().nullish(),
    "networkFunctionDefinitionVersion": z.string().nullish(),
    "networkFunctionDefinitionOfferingLocation": z.string().nullish(),
    "networkFunctionDefinitionVersionResourceReference":
      DeploymentResourceIdReferenceCreate.nullish(),
    "nfviType": z.string().nullish(),
    "nfviId": z.string().nullish(),
    "allowSoftwareUpdate": z.boolean().nullish(),
    "configurationType": z.literal("Open"),
    "roleOverrideValues": z.array(z.string()).nullish(),
    "deploymentValues": z.string().nullish(),
  }),
);

const NetworkFunctionPropertiesFormatCreate: z.ZodType = z.union([
  NetworkFunctionValueWithSecretsCreate,
  NetworkFunctionValueWithoutSecretsCreate,
  z.object({
    "publisherName": z.string().nullish(),
    "publisherScope": z.string().nullish(),
    "networkFunctionDefinitionGroupName": z.string().nullish(),
    "networkFunctionDefinitionVersion": z.string().nullish(),
    "networkFunctionDefinitionOfferingLocation": z.string().nullish(),
    "networkFunctionDefinitionVersionResourceReference":
      DeploymentResourceIdReferenceCreate.nullish(),
    "nfviType": z.string().nullish(),
    "nfviId": z.string().nullish(),
    "allowSoftwareUpdate": z.boolean().nullish(),
    "configurationType": z.string().nullish(),
    "roleOverrideValues": z.array(z.string()).nullish(),
  }),
]);

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const RequestMetadataInput = z.object({
  "relativePath": z.string().describe("The relative path of the request."),
  "httpMethod": z.string().describe(
    "The http method of the request. Known values: Unknown, Post, Put, Get, Patch, Delete.",
  ),
  "serializedBody": z.string().describe("The serialized body of the request."),
  "apiVersion": z.string().describe("The api version of the request.")
    .nullish(),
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

const DeploymentResourceIdReference = z.looseObject({
  "idType": z.string().describe("The resource reference arm id type.")
    .nullish(),
});

const NetworkFunctionPropertiesFormat = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the network function resource.",
  ).nullish(),
  "publisherName": z.string().describe(
    "The publisher name for the network function.",
  ).nullish(),
  "publisherScope": z.string().describe("The scope of the publisher.")
    .nullish(),
  "networkFunctionDefinitionGroupName": z.string().describe(
    "The network function definition group name for the network function.",
  ).nullish(),
  "networkFunctionDefinitionVersion": z.string().describe(
    "The network function definition version for the network function.",
  ).nullish(),
  "networkFunctionDefinitionOfferingLocation": z.string().describe(
    "The location of the network function definition offering.",
  ).nullish(),
  "networkFunctionDefinitionVersionResourceReference":
    DeploymentResourceIdReference.describe(
      "The network function definition version resource reference.",
    ).nullish(),
  "nfviType": z.string().describe("The nfvi type for the network function.")
    .nullish(),
  "nfviId": z.string().describe("The nfviId for the network function.")
    .nullish(),
  "allowSoftwareUpdate": z.boolean().describe(
    "Indicates if software updates are allowed during deployment.",
  ).nullish(),
  "configurationType": z.string().describe(
    "The value which indicates if NF  values are secrets",
  ).nullish(),
  "roleOverrideValues": z.array(z.string()).describe(
    "The role configuration override values from the user.",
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
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed).",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const NetworkFunction = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": NetworkFunctionPropertiesFormat.describe(
    "Network function properties.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed identity of the network function.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkFunctionPropertiesFormatCreate.nullish(),
  "etag": z.string().nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe(
    "Name of the network-function (path parameter networkFunctionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": NetworkFunctionPropertiesFormatInput.describe(
    "Network function properties.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed identity of the network function.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HybridNetwork/networkFunctions. Registered at `@swamp/azure/hybridnetwork/network-function`. */
export const model = {
  type: "@swamp/azure/hybridnetwork/network-function",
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
        "Microsoft.HybridNetwork/networkFunctions as last read from Azure",
      schema: NetworkFunction,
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
      description: "A network-function found by list, named from its ARM ID",
      schema: NetworkFunction,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-function, or converge it to the definition (PUT is idempotent).",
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
        "Gets information about the specified network function resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-function is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the tags for the network function resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified network function resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-function resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "executeRequest": {
      description:
        "Execute a request to services on a containerized network function.",
      arguments: z.object({
        "serviceEndpoint": z.string().describe(
          "The endpoint of service to call.",
        ).nullish(),
        "requestMetadata": RequestMetadataInput.describe(
          "The request metadata.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["executeRequest"],
          "executeRequest",
          args,
          true,
        ),
    },
  },
};
