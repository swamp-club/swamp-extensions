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

// Auto-generated extension model for @swamp/azure/synapse/workspace-kusto-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Synapse/workspaces/kustoPools.
 *
 * Gets a Kusto pool.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "addLanguageExtensions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/addLanguageExtensions",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "kustoPoolPrincipalAssignmentsCheckNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/checkPrincipalAssignmentNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "detachFollowerDatabases": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/detachFollowerDatabases",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "clusterResourceId",
        "wire": "clusterResourceId",
      },
      {
        "arg": "attachedDatabaseConfigurationName",
        "wire": "attachedDatabaseConfigurationName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "listFollowerDatabases": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/listFollowerDatabases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "listLanguageExtensions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/listLanguageExtensions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "kustoPoolPrivateLinkResourcesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "removeLanguageExtensions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/removeLanguageExtensions",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "listSkusByResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Synapse",
    "resourceType": "workspaces/kustoPools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/kustoPools/{kustoPoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "kustoPoolName": "name",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
    "fieldVersions": [
      [
        "sku.size",
        "2021-06-01-preview",
        null,
      ],
      [
        "properties.optimizedAutoscale",
        "2021-06-01-preview",
        null,
      ],
      [
        "properties.optimizedAutoscale.version",
        "2021-06-01-preview",
        null,
      ],
      [
        "properties.optimizedAutoscale.isEnabled",
        "2021-06-01-preview",
        null,
      ],
      [
        "properties.optimizedAutoscale.minimum",
        "2021-06-01-preview",
        null,
      ],
      [
        "properties.optimizedAutoscale.maximum",
        "2021-06-01-preview",
        null,
      ],
      [
        "properties.enableStreamingIngest",
        "2021-06-01-preview",
        null,
      ],
      [
        "properties.enablePurge",
        "2021-06-01-preview",
        null,
      ],
      [
        "properties.workspaceUID",
        "2021-06-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AzureSkuInput = z.object({
  "name": z.string().describe(
    "SKU name. Known values: Compute optimized, Storage optimized.",
  ),
  "capacity": z.number().int().describe(
    "The number of instances of the cluster.",
  ).nullish(),
  "size": z.string().describe(
    "SKU size. Known values: Extra small, Small, Medium, Large.",
  ),
});

const OptimizedAutoscaleInput = z.object({
  "version": z.number().int().describe(
    "The version of the template defined, for instance 1.",
  ),
  "isEnabled": z.boolean().describe(
    "A boolean value that indicate if the optimized autoscale feature is enabled or not.",
  ),
  "minimum": z.number().int().describe("Minimum allowed instances count."),
  "maximum": z.number().int().describe("Maximum allowed instances count."),
});

const KustoPoolPropertiesInput = z.object({
  "optimizedAutoscale": OptimizedAutoscaleInput.describe(
    "Optimized auto scale definition.",
  ).nullish(),
  "enableStreamingIngest": z.boolean().describe(
    "A boolean value that indicates if the streaming ingest is enabled.",
  ).nullish(),
  "enablePurge": z.boolean().describe(
    "A boolean value that indicates if the purge operations are enabled.",
  ).nullish(),
  "workspaceUID": z.string().describe(
    "The workspace unique identifier. Set at create; cannot change.",
  ).nullish(),
});

const AzureSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
  "size": z.string().nullish(),
});

const OptimizedAutoscaleCreate: z.ZodType = z.object({
  "version": z.number().int().nullish(),
  "isEnabled": z.boolean().nullish(),
  "minimum": z.number().int().nullish(),
  "maximum": z.number().int().nullish(),
});

const KustoPoolPropertiesCreate: z.ZodType = z.object({
  "optimizedAutoscale": OptimizedAutoscaleCreate.nullish(),
  "enableStreamingIngest": z.boolean().nullish(),
  "enablePurge": z.boolean().nullish(),
  "workspaceUID": z.string().nullish(),
});

const AzureSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
  "size": z.string().nullish(),
});

const OptimizedAutoscaleUpdate: z.ZodType = z.object({
  "version": z.number().int().nullish(),
  "isEnabled": z.boolean().nullish(),
  "minimum": z.number().int().nullish(),
  "maximum": z.number().int().nullish(),
});

const KustoPoolPropertiesUpdate: z.ZodType = z.object({
  "optimizedAutoscale": OptimizedAutoscaleUpdate.nullish(),
  "enableStreamingIngest": z.boolean().nullish(),
  "enablePurge": z.boolean().nullish(),
});

const LanguageExtensionInput = z.object({
  "languageExtensionName": z.string().describe(
    "The language extension name. Known values: PYTHON, R.",
  ).nullish(),
});

const AzureSku = z.looseObject({
  "name": z.string().describe("SKU name.").nullish(),
  "capacity": z.number().int().describe(
    "The number of instances of the cluster.",
  ).nullish(),
  "size": z.string().describe("SKU size.").nullish(),
});

const OptimizedAutoscale = z.looseObject({
  "version": z.number().int().describe(
    "The version of the template defined, for instance 1.",
  ).nullish(),
  "isEnabled": z.boolean().describe(
    "A boolean value that indicate if the optimized autoscale feature is enabled or not.",
  ).nullish(),
  "minimum": z.number().int().describe("Minimum allowed instances count.")
    .nullish(),
  "maximum": z.number().int().describe("Maximum allowed instances count.")
    .nullish(),
});

const LanguageExtension = z.looseObject({
  "languageExtensionName": z.string().describe("The language extension name.")
    .nullish(),
});

const LanguageExtensionsList = z.looseObject({
  "value": z.array(LanguageExtension).describe(
    "The list of language extensions.",
  ).nullish(),
});

const KustoPoolProperties = z.looseObject({
  "state": z.string().describe("The state of the resource.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioned state of the resource.",
  ).nullish(),
  "uri": z.string().describe("The Kusto Pool URI.").nullish(),
  "dataIngestionUri": z.string().describe("The Kusto Pool data ingestion URI.")
    .nullish(),
  "stateReason": z.string().describe(
    "The reason for the Kusto Pool's current state.",
  ).nullish(),
  "optimizedAutoscale": OptimizedAutoscale.describe(
    "Optimized auto scale definition.",
  ).nullish(),
  "enableStreamingIngest": z.boolean().describe(
    "A boolean value that indicates if the streaming ingest is enabled.",
  ).nullish(),
  "enablePurge": z.boolean().describe(
    "A boolean value that indicates if the purge operations are enabled.",
  ).nullish(),
  "languageExtensions": LanguageExtensionsList.describe(
    "List of the Kusto Pool's language extensions.",
  ).nullish(),
  "workspaceUID": z.string().describe("The workspace unique identifier.")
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

const KustoPool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "sku": AzureSku.describe("The SKU of the kusto pool.").nullish(),
  "properties": KustoPoolProperties.describe("The kusto pool properties.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "sku": AzureSkuCreate.nullish(),
  "properties": KustoPoolPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": AzureSkuUpdate.nullish(),
  "properties": KustoPoolPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-kusto-pool (path parameter kustoPoolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "sku": AzureSkuInput.describe("The SKU of the kusto pool.").nullish(),
  "properties": KustoPoolPropertiesInput.describe("The kusto pool properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Synapse/workspaces/kustoPools. Registered at `@swamp/azure/synapse/workspace-kusto-pool`. */
export const model = {
  type: "@swamp/azure/synapse/workspace-kusto-pool",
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
        "Microsoft.Synapse/workspaces/kustoPools as last read from Azure",
      schema: KustoPool,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-kusto-pool, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the Kusto Pool. Omit this value to always overwrite the current Kusto Pool. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new Kusto Pool to be created, but to prevent updating an existing Kusto Pool. Other values will result in a 412 Pre-condition Failed response.",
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
      description: "Gets a Kusto pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-kusto-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Kusto Kusto Pool.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the Kusto Pool. Omit this value to always overwrite the current Kusto Pool. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Kusto pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "addLanguageExtensions": {
      description:
        "Add a list of language extensions that can run within KQL queries.",
      arguments: z.object({
        "value": z.array(LanguageExtensionInput).describe(
          "The list of language extensions.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addLanguageExtensions"],
          "addLanguageExtensions",
          args,
          true,
        ),
    },
    "checkNameAvailability": {
      description:
        "Checks that the Kusto Pool child resource name is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Resource name.").nullish(),
        "type": z.enum([
          "Microsoft.Synapse/workspaces/kustoPools/databases",
          "Microsoft.Synapse/workspaces/kustoPools/attachedDatabaseConfigurations",
        ]).describe(
          "The type of resource, for instance Microsoft.Synapse/workspaces/kustoPools/databases.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          true,
        ),
    },
    "kustoPoolPrincipalAssignmentsCheckNameAvailability": {
      description:
        "Checks that the principal assignment name is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Principal Assignment resource name.")
          .nullish(),
        "type": z.enum([
          "Microsoft.Synapse/workspaces/kustoPools/principalAssignments",
        ]).describe(
          "The type of resource, Microsoft.Synapse/workspaces/kustoPools/principalAssignments.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["kustoPoolPrincipalAssignmentsCheckNameAvailability"],
          "kustoPoolPrincipalAssignmentsCheckNameAvailability",
          args,
          true,
        ),
    },
    "detachFollowerDatabases": {
      description:
        "Detaches all followers of a database owned by this Kusto Pool.",
      arguments: z.object({
        "clusterResourceId": z.string().describe(
          "Resource id of the cluster that follows a database owned by this cluster.",
        ).nullish(),
        "attachedDatabaseConfigurationName": z.string().describe(
          "Resource name of the attached database configuration in the follower cluster.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["detachFollowerDatabases"],
          "detachFollowerDatabases",
          args,
          true,
        ),
    },
    "listFollowerDatabases": {
      description:
        "Returns a list of databases that are owned by this Kusto Pool and were followed by another Kusto Pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listFollowerDatabases"],
          "listFollowerDatabases",
          args,
          false,
        ),
    },
    "listLanguageExtensions": {
      description:
        "Returns a list of language extensions that can run within KQL queries.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listLanguageExtensions"],
          "listLanguageExtensions",
          args,
          false,
        ),
    },
    "kustoPoolPrivateLinkResourcesList": {
      description: "Lists all Kusto pool PrivateLinkResources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["kustoPoolPrivateLinkResourcesList"],
          "kustoPoolPrivateLinkResourcesList",
          args,
          false,
        ),
    },
    "removeLanguageExtensions": {
      description:
        "Remove a list of language extensions that can run within KQL queries.",
      arguments: z.object({
        "value": z.array(LanguageExtensionInput).describe(
          "The list of language extensions.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["removeLanguageExtensions"],
          "removeLanguageExtensions",
          args,
          true,
        ),
    },
    "listSkusByResource": {
      description: "Returns the SKUs available for the provided resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSkusByResource"],
          "listSkusByResource",
          args,
          false,
        ),
    },
    "start": {
      description: "Starts a Kusto pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops a Kusto pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
