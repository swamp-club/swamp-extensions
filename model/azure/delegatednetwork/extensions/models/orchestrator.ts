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

// Auto-generated extension model for @swamp/azure/delegatednetwork/orchestrator
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DelegatedNetwork/orchestrators.
 *
 * Gets details about the orchestrator instance.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DelegatedNetwork/orchestrators/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-27-preview",
      "2023-05-18-preview",
      "2021-03-15",
      "2020-08-08-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DelegatedNetwork/orchestrators/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-27-preview",
      "2023-05-18-preview",
      "2021-03-15",
      "2020-08-08-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DelegatedNetwork/orchestrators/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-27-preview",
      "2023-05-18-preview",
      "2021-03-15",
      "2020-08-08-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DelegatedNetwork/orchestrators/{resourceName}",
    "lro": true,
    "query": [
      {
        "arg": "forceDelete",
        "wire": "forceDelete",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-06-27-preview",
      "2023-05-18-preview",
      "2021-03-15",
      "2020-08-08-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DelegatedNetwork/orchestrators",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-27-preview",
      "2023-05-18-preview",
      "2021-03-15",
      "2020-08-08-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DelegatedNetwork/orchestrators",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-27-preview",
      "2023-05-18-preview",
      "2021-03-15",
      "2020-08-08-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DelegatedNetwork",
    "resourceType": "orchestrators",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DelegatedNetwork/orchestrators/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2023-06-27-preview",
      "2023-05-18-preview",
      "2021-03-15",
      "2020-08-08-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2021-03-15",
        null,
      ],
      [
        "kind",
        "2021-03-15",
        null,
      ],
      [
        "identity",
        "2021-03-15",
        null,
      ],
      [
        "identity.type",
        "2021-03-15",
        null,
      ],
      [
        "tags",
        "2021-03-15",
        null,
      ],
      [
        "properties",
        "2021-03-15",
        null,
      ],
      [
        "properties.orchestratorAppId",
        "2021-03-15",
        null,
      ],
      [
        "properties.orchestratorTenantId",
        "2021-03-15",
        null,
      ],
      [
        "properties.clusterRootCA",
        "2021-03-15",
        null,
      ],
      [
        "properties.apiServerEndpoint",
        "2021-03-15",
        null,
      ],
      [
        "properties.privateLinkResourceId",
        "2021-03-15",
        null,
      ],
      [
        "properties.controllerDetails",
        "2021-03-15",
        null,
      ],
      [
        "properties.controllerDetails.id",
        "2021-03-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const OrchestratorIdentityInput = z.object({
  "type": z.enum(["SystemAssigned", "None"]).describe(
    "The type of identity used for orchestrator cluster. Type 'SystemAssigned' will use an implicitly created identity orchestrator clusters",
  ).nullish(),
});

const ControllerDetailsInput = z.object({
  "id": z.string().describe("controller arm resource id").nullish(),
});

const OrchestratorResourcePropertiesInput = z.object({
  "orchestratorAppId": z.string().describe("AAD ID used with apiserver")
    .nullish(),
  "orchestratorTenantId": z.string().describe("TenantID of server App ID")
    .nullish(),
  "clusterRootCA": z.string().describe(
    "RootCA certificate of kubernetes cluster base64 encoded",
  ).nullish(),
  "apiServerEndpoint": z.string().describe(
    "K8s APIServer url. Either one of apiServerEndpoint or privateLinkResourceId can be specified",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "private link arm resource id. Either one of apiServerEndpoint or privateLinkResourceId can be specified",
  ).nullish(),
  "controllerDetails": ControllerDetailsInput.describe(
    "Properties of the controller.",
  ),
});

const OrchestratorIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ControllerDetailsCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const OrchestratorResourcePropertiesCreate: z.ZodType = z.object({
  "orchestratorAppId": z.string().nullish(),
  "orchestratorTenantId": z.string().nullish(),
  "clusterRootCA": z.string().nullish(),
  "apiServerEndpoint": z.string().nullish(),
  "privateLinkResourceId": z.string().nullish(),
  "controllerDetails": ControllerDetailsCreate.nullish(),
});

const OrchestratorIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the system assigned identity which is used by orchestrator.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the system assigned identity which is used by orchestrator.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for orchestrator cluster. Type 'SystemAssigned' will use an implicitly created identity orchestrator clusters",
  ).nullish(),
});

const ControllerDetails = z.looseObject({
  "id": z.string().describe("controller arm resource id").nullish(),
});

const OrchestratorResourceProperties = z.looseObject({
  "resourceGuid": z.string().describe("Resource guid.").nullish(),
  "provisioningState": z.string().describe(
    "The current state of orchestratorInstance resource.",
  ).nullish(),
  "orchestratorAppId": z.string().describe("AAD ID used with apiserver")
    .nullish(),
  "orchestratorTenantId": z.string().describe("TenantID of server App ID")
    .nullish(),
  "clusterRootCA": z.string().describe(
    "RootCA certificate of kubernetes cluster base64 encoded",
  ).nullish(),
  "apiServerEndpoint": z.string().describe(
    "K8s APIServer url. Either one of apiServerEndpoint or privateLinkResourceId can be specified",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "private link arm resource id. Either one of apiServerEndpoint or privateLinkResourceId can be specified",
  ).nullish(),
  "controllerDetails": ControllerDetails.describe(
    "Properties of the controller.",
  ).nullish(),
});

const Orchestrator = z.looseObject({
  "id": z.string().describe("An identifier that represents the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "kind": z.string().describe(
    "The kind of workbook. Choices are user and shared.",
  ).nullish(),
  "identity": OrchestratorIdentity.describe("The identity of the orchestrator")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": OrchestratorResourceProperties.describe(
    "Properties of the provision operation request.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "kind": z.string().nullish(),
  "identity": OrchestratorIdentityCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": OrchestratorResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["kind"];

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
    "Name of the orchestrator (path parameter resourceName).",
  ).optional(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "kind": z.string().describe(
    "The kind of workbook. Choices are user and shared. Known values: Kubernetes.",
  ).nullish(),
  "identity": OrchestratorIdentityInput.describe(
    "The identity of the orchestrator",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": OrchestratorResourcePropertiesInput.describe(
    "Properties of the provision operation request.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DelegatedNetwork/orchestrators. Registered at `@swamp/azure/delegatednetwork/orchestrator`. */
export const model = {
  type: "@swamp/azure/delegatednetwork/orchestrator",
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
        "Microsoft.DelegatedNetwork/orchestrators as last read from Azure",
      schema: Orchestrator,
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
      description: "A orchestrator found by list, named from its ARM ID",
      schema: Orchestrator,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the orchestrator, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets details about the orchestrator instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the orchestrator is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update Orchestrator Instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the Orchestrator Instance",
      arguments: z.object({
        "forceDelete": z.boolean().describe("Force delete resource").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List orchestrator resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
