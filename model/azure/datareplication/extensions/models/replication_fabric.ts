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

// Auto-generated extension model for @swamp/azure/datareplication/replication-fabric
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataReplication/replicationFabrics.
 *
 * Fabric model.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationFabrics/{fabricName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationFabrics/{fabricName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationFabrics/{fabricName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationFabrics/{fabricName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationFabrics",
    "lro": false,
    "query": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataReplication/replicationFabrics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataReplication",
    "resourceType": "replicationFabrics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationFabrics/{fabricName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fabricName": "name",
    },
    "knownApiVersions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-09-01",
        null,
      ],
      [
        "tags",
        "2024-09-01",
        null,
      ],
      [
        "location",
        "2024-09-01",
        null,
      ],
      [
        "properties",
        "2024-09-01",
        null,
      ],
      [
        "properties.customProperties",
        "2024-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FabricModelCustomPropertiesInput = z.looseObject({});

const FabricModelPropertiesInput = z.object({
  "customProperties": FabricModelCustomPropertiesInput.describe(
    "Fabric model custom properties.",
  ),
});

const StorageContainerPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "clusterSharedVolumePath": z.string().nullish(),
});

const AzStackHCIClusterPropertiesCreate: z.ZodType = z.object({
  "clusterName": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "storageContainers": z.array(StorageContainerPropertiesCreate).nullish(),
});

const AzStackHCIFabricModelCustomPropertiesCreate: z.ZodType = z.object({
  "azStackHciSiteId": z.string().nullish(),
  "cluster": AzStackHCIClusterPropertiesCreate.nullish(),
  "migrationSolutionId": z.string().nullish(),
  "instanceType": z.literal("AzStackHCI"),
});

const HyperVMigrateFabricModelCustomPropertiesCreate: z.ZodType = z.object({
  "hyperVSiteId": z.string().nullish(),
  "migrationSolutionId": z.string().nullish(),
  "instanceType": z.literal("HyperVMigrate"),
});

const VMwareMigrateFabricModelCustomPropertiesCreate: z.ZodType = z.object({
  "vmwareSiteId": z.string().nullish(),
  "migrationSolutionId": z.string().nullish(),
  "instanceType": z.literal("VMwareMigrate"),
});

const FabricModelCustomPropertiesCreate: z.ZodType = z.union([
  AzStackHCIFabricModelCustomPropertiesCreate,
  HyperVMigrateFabricModelCustomPropertiesCreate,
  VMwareMigrateFabricModelCustomPropertiesCreate,
  z.object({}),
]);

const FabricModelPropertiesCreate: z.ZodType = z.object({
  "customProperties": FabricModelCustomPropertiesCreate.nullish(),
});

const StorageContainerPropertiesUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "clusterSharedVolumePath": z.string().nullish(),
});

const AzStackHCIClusterPropertiesUpdate: z.ZodType = z.object({
  "clusterName": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "storageContainers": z.array(StorageContainerPropertiesUpdate).nullish(),
});

const AzStackHCIFabricModelCustomPropertiesUpdate: z.ZodType = z.object({
  "azStackHciSiteId": z.string().nullish(),
  "cluster": AzStackHCIClusterPropertiesUpdate.nullish(),
  "migrationSolutionId": z.string().nullish(),
  "instanceType": z.literal("AzStackHCI"),
});

const HyperVMigrateFabricModelCustomPropertiesUpdate: z.ZodType = z.object({
  "hyperVSiteId": z.string().nullish(),
  "migrationSolutionId": z.string().nullish(),
  "instanceType": z.literal("HyperVMigrate"),
});

const VMwareMigrateFabricModelCustomPropertiesUpdate: z.ZodType = z.object({
  "vmwareSiteId": z.string().nullish(),
  "migrationSolutionId": z.string().nullish(),
  "instanceType": z.literal("VMwareMigrate"),
});

const FabricModelCustomPropertiesUpdate: z.ZodType = z.union([
  AzStackHCIFabricModelCustomPropertiesUpdate,
  HyperVMigrateFabricModelCustomPropertiesUpdate,
  VMwareMigrateFabricModelCustomPropertiesUpdate,
  z.object({}),
]);

const FabricModelPropertiesUpdate: z.ZodType = z.object({
  "customProperties": FabricModelCustomPropertiesUpdate.nullish(),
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

const InnerHealthErrorModel = z.looseObject({
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "healthCategory": z.string().describe("Gets or sets the health category.")
    .nullish(),
  "category": z.string().describe("Gets or sets the error category.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "source": z.string().describe("Gets or sets the error source.").nullish(),
  "creationTime": z.string().describe("Gets or sets the error creation time.")
    .nullish(),
  "isCustomerResolvable": z.boolean().describe(
    "Gets or sets a value indicating whether the error is customer resolvable.",
  ).nullish(),
  "summary": z.string().describe("Gets or sets the error summary.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets possible causes of the error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets recommended action to resolve the error.",
  ).nullish(),
});

const HealthErrorModel = z.looseObject({
  "affectedResourceType": z.string().describe(
    "Gets or sets the type of affected resource type.",
  ).nullish(),
  "affectedResourceCorrelationIds": z.array(z.string()).describe(
    "Gets or sets the list of affected resource correlation Ids. This can be used to uniquely identify the count of items affected by a specific category and severity as well as count of item affected by an specific issue.",
  ).nullish(),
  "childErrors": z.array(InnerHealthErrorModel).describe(
    "Gets or sets a list of child health errors associated with this error.",
  ).nullish(),
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "healthCategory": z.string().describe("Gets or sets the health category.")
    .nullish(),
  "category": z.string().describe("Gets or sets the error category.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "source": z.string().describe("Gets or sets the error source.").nullish(),
  "creationTime": z.string().describe("Gets or sets the error creation time.")
    .nullish(),
  "isCustomerResolvable": z.boolean().describe(
    "Gets or sets a value indicating whether the error is customer resolvable.",
  ).nullish(),
  "summary": z.string().describe("Gets or sets the error summary.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets possible causes of the error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets recommended action to resolve the error.",
  ).nullish(),
});

const FabricModelCustomProperties = z.looseObject({});

const FabricModelProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state of the fabric.",
  ).nullish(),
  "serviceEndpoint": z.string().describe("Gets or sets the service endpoint.")
    .nullish(),
  "serviceResourceId": z.string().describe(
    "Gets or sets the service resource Id.",
  ).nullish(),
  "health": z.string().describe("Gets or sets the fabric health.").nullish(),
  "healthErrors": z.array(HealthErrorModel).describe(
    "Gets or sets the list of health errors.",
  ).nullish(),
  "customProperties": FabricModelCustomProperties.describe(
    "Fabric model custom properties.",
  ).nullish(),
});

const FabricModel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The fabric name.").nullish(),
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
  "properties": FabricModelProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FabricModelPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": FabricModelPropertiesUpdate.nullish(),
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
    "Name of the replication-fabric (path parameter fabricName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": FabricModelPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataReplication/replicationFabrics. Registered at `@swamp/azure/datareplication/replication-fabric`. */
export const model = {
  type: "@swamp/azure/datareplication/replication-fabric",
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
        "Microsoft.DataReplication/replicationFabrics as last read from Azure",
      schema: FabricModel,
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
      description: "A replication-fabric found by list, named from its ARM ID",
      schema: FabricModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the replication-fabric, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of the fabric.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the replication-fabric is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Performs update on the fabric.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Removes the fabric.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List replication-fabric resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
          .describe("Which list operation to call"),
        "continuationToken": z.string().describe(
          "Continuation token from the previous call.",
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
