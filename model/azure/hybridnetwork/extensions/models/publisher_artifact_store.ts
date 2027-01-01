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

// Auto-generated extension model for @swamp/azure/hybridnetwork/publisher-artifact-store
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridNetwork/publishers/artifactStores.
 *
 * Gets information about the specified artifact store.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "list:listByPublisher": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "addNetworkFabricControllerEndPoints": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}/addNetworkFabricControllerEndPoints",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "networkFabricControllerIds",
        "wire": "networkFabricControllerIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-15",
    ],
  },
  "approvePrivateEndPoints": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}/approvePrivateEndPoints",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "manualPrivateEndPointConnections",
        "wire": "manualPrivateEndPointConnections",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-15",
    ],
  },
  "proxyArtifactList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}/artifacts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "proxyArtifactGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}/artifactVersions",
    "lro": false,
    "query": [
      {
        "arg": "artifactName",
        "wire": "artifactName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "deleteNetworkFabricControllerEndPoints": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}/deleteNetworkFabricControllerEndPoints",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "networkFabricControllerIds",
        "wire": "networkFabricControllerIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-15",
    ],
  },
  "listNetworkFabricControllerPrivateEndPoints": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}/listNetworkFabricControllerPrivateEndPoints",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
    ],
  },
  "listPrivateEndPoints": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}/listPrivateEndPoints",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
    ],
  },
  "removePrivateEndPoints": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}/removePrivateEndPoints",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "manualPrivateEndPointConnections",
        "wire": "manualPrivateEndPointConnections",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-15",
    ],
  },
  "updateState": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}/artifactVersions/{artifactVersionName}",
    "lro": true,
    "query": [
      {
        "arg": "artifactName",
        "wire": "artifactName",
      },
    ],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
    "pathArgs": {
      "artifactVersionName": "artifactVersionName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridNetwork",
    "resourceType": "publishers/artifactStores",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/artifactStores/{artifactStoreName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "publisherName": "publisherName",
      "artifactStoreName": "name",
    },
    "knownApiVersions": [
      "2024-04-15",
      "2023-09-01",
    ],
    "fieldVersions": [
      [
        "properties.backingResourcePublicNetworkAccess",
        "2024-04-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ArtifactStorePropertiesFormatInput = z.object({
  "storeType": z.string().describe(
    "The artifact store type. Known values: Unknown, AzureContainerRegistry, AzureStorageAccount. Set at create; cannot change.",
  ).nullish(),
  "backingResourcePublicNetworkAccess": z.string().describe(
    "The artifact store backing resource network access type Known values: Enabled, Disabled.",
  ).nullish(),
  "replicationStrategy": z.string().describe(
    "The replication strategy. Known values: Unknown, SingleReplication.",
  ).nullish(),
  "managedResourceGroupConfiguration": z.object({
    "name": z.string().describe(
      "The managed resource group name. Set at create; cannot change.",
    ).nullish(),
    "location": z.string().describe(
      "The managed resource group location. Set at create; cannot change.",
    ).nullish(),
  }).nullish(),
});

const ArtifactStorePropertiesFormatCreate: z.ZodType = z.object({
  "storeType": z.string().nullish(),
  "backingResourcePublicNetworkAccess": z.string().nullish(),
  "replicationStrategy": z.string().nullish(),
  "managedResourceGroupConfiguration": z.object({
    "name": z.string().nullish(),
    "location": z.string().nullish(),
  }).nullish(),
});

const ReferencedResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const ArtifactChangeStatePropertiesInput = z.object({
  "artifactState": z.string().describe(
    "The artifact state Known values: Unknown, Preview, Active, Deprecated.",
  ).nullish(),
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

const ArtifactStorePropertiesFormat = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the application groups resource.",
  ).nullish(),
  "storeType": z.string().describe("The artifact store type.").nullish(),
  "backingResourcePublicNetworkAccess": z.string().describe(
    "The artifact store backing resource network access type",
  ).nullish(),
  "replicationStrategy": z.string().describe("The replication strategy.")
    .nullish(),
  "managedResourceGroupConfiguration": z.looseObject({
    "name": z.string().describe("The managed resource group name.").nullish(),
    "location": z.string().describe("The managed resource group location.")
      .nullish(),
  }).nullish(),
  "storageResourceId": z.string().describe("The created storage resource id")
    .nullish(),
});

const ArtifactStore = z.looseObject({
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
  "properties": ArtifactStorePropertiesFormat.describe(
    "ArtifactStores properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ArtifactStorePropertiesFormatCreate.nullish(),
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
  "publisherName": z.string().describe("Path parameter publisherName.")
    .optional(),
  "name": z.string().describe(
    "Name of the publisher-artifact-store (path parameter artifactStoreName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ArtifactStorePropertiesFormatInput.describe(
    "ArtifactStores properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HybridNetwork/publishers/artifactStores. Registered at `@swamp/azure/hybridnetwork/publisher-artifact-store`. */
export const model = {
  type: "@swamp/azure/hybridnetwork/publisher-artifact-store",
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
      description: "Methods added: updateState",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.HybridNetwork/publishers/artifactStores as last read from Azure",
      schema: ArtifactStore,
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
        "A publisher-artifact-store found by list, named from its ARM ID",
      schema: ArtifactStore,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the publisher-artifact-store, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about the specified artifact store.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the publisher-artifact-store is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update artifact store resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified artifact store.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List publisher-artifact-store resources; each is stored as an item named from its ARM ID. Operations: listByPublisher.",
      arguments: z.object({
        listOperation: z.enum(["listByPublisher"]).default("listByPublisher")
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
    "addNetworkFabricControllerEndPoints": {
      description: "Add network fabric controllers to artifact stores",
      arguments: z.object({
        "networkFabricControllerIds": z.array(ReferencedResourceInput).describe(
          "list of network fabric controllers.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addNetworkFabricControllerEndPoints"],
          "addNetworkFabricControllerEndPoints",
          args,
          true,
        ),
    },
    "approvePrivateEndPoints": {
      description: "Approve manual private endpoints on artifact stores",
      arguments: z.object({
        "manualPrivateEndPointConnections": z.array(ReferencedResourceInput)
          .describe("list of private endpoints.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["approvePrivateEndPoints"],
          "approvePrivateEndPoints",
          args,
          true,
        ),
    },
    "proxyArtifactList": {
      description:
        "Lists all the available artifacts in the parent Artifact Store.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["proxyArtifactList"],
          "proxyArtifactList",
          args,
          false,
        ),
    },
    "proxyArtifactGet": {
      description: "Get a Artifact overview information.",
      arguments: z.object({
        "artifactName": z.string().describe("The name of the artifact."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["proxyArtifactGet"],
          "proxyArtifactGet",
          args,
          false,
        ),
    },
    "deleteNetworkFabricControllerEndPoints": {
      description: "Delete network fabric controllers on artifact stores",
      arguments: z.object({
        "networkFabricControllerIds": z.array(ReferencedResourceInput).describe(
          "list of network fabric controllers.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteNetworkFabricControllerEndPoints"],
          "deleteNetworkFabricControllerEndPoints",
          args,
          true,
        ),
    },
    "listNetworkFabricControllerPrivateEndPoints": {
      description: "List network fabric controllers to artifact stores",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listNetworkFabricControllerPrivateEndPoints"],
          "listNetworkFabricControllerPrivateEndPoints",
          args,
          false,
        ),
    },
    "listPrivateEndPoints": {
      description: "List manual private endpoints on artifact stores",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPrivateEndPoints"],
          "listPrivateEndPoints",
          args,
          false,
        ),
    },
    "removePrivateEndPoints": {
      description: "Remove manual private endpoints on artifact stores",
      arguments: z.object({
        "manualPrivateEndPointConnections": z.array(ReferencedResourceInput)
          .describe("list of private endpoints.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["removePrivateEndPoints"],
          "removePrivateEndPoints",
          args,
          true,
        ),
    },
    "updateState": {
      description: "Change artifact state defined in artifact store.",
      arguments: z.object({
        "artifactVersionName": z.string().describe(
          "Path parameter artifactVersionName.",
        ),
        "artifactName": z.string().describe("The name of the artifact."),
        "propertiesArg": ArtifactChangeStatePropertiesInput.describe(
          "Artifact update state properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateState"],
          "updateState",
          args,
          true,
        ),
    },
  },
};
