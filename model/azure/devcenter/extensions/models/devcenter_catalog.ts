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

// Auto-generated extension model for @swamp/azure/devcenter/devcenter-catalog
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevCenter/devcenters/catalogs.
 *
 * Represents a catalog.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs/{catalogName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs/{catalogName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs/{catalogName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs/{catalogName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "list:listByDevCenter": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "getSyncErrorDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs/{catalogName}/getSyncErrorDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
    ],
  },
  "catalogOperationGroupSync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs/{catalogName}/sync",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "connect": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs/{catalogName}/connect",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevCenter",
    "resourceType": "devcenters/catalogs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs/{catalogName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "devCenterName": "devCenterName",
      "catalogName": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties",
        "2023-04-01",
        null,
      ],
      [
        "properties.gitHub",
        "2023-04-01",
        null,
      ],
      [
        "properties.gitHub.uri",
        "2023-04-01",
        null,
      ],
      [
        "properties.gitHub.branch",
        "2023-04-01",
        null,
      ],
      [
        "properties.gitHub.secretIdentifier",
        "2023-04-01",
        null,
      ],
      [
        "properties.gitHub.path",
        "2023-04-01",
        null,
      ],
      [
        "properties.adoGit",
        "2023-04-01",
        null,
      ],
      [
        "properties.adoGit.uri",
        "2023-04-01",
        null,
      ],
      [
        "properties.adoGit.branch",
        "2023-04-01",
        null,
      ],
      [
        "properties.adoGit.secretIdentifier",
        "2023-04-01",
        null,
      ],
      [
        "properties.adoGit.path",
        "2023-04-01",
        null,
      ],
      [
        "properties.syncType",
        "2024-02-01",
        null,
      ],
      [
        "properties.autoImageBuildEnableStatus",
        "2025-10-01-preview",
        null,
      ],
      [
        "properties.tags",
        "2024-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GitCatalogInput = z.object({
  "uri": z.string().describe("Git URI.").nullish(),
  "branch": z.string().describe("Git branch.").nullish(),
  "secretIdentifier": z.string().describe(
    "A reference to the Key Vault secret containing a security token to authenticate to a Git repository.",
  ).nullish(),
  "path": z.string().describe(
    "The folder where the catalog items can be found inside the repository.",
  ).nullish(),
});

const GitCatalogCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "branch": z.string().nullish(),
  "secretIdentifier": z.string().nullish(),
  "path": z.string().nullish(),
});

const CatalogPropertiesCreate: z.ZodType = z.object({
  "gitHub": GitCatalogCreate.nullish(),
  "adoGit": GitCatalogCreate.nullish(),
  "syncType": z.string().nullish(),
  "autoImageBuildEnableStatus": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const GitCatalogUpdate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "branch": z.string().nullish(),
  "secretIdentifier": z.string().nullish(),
  "path": z.string().nullish(),
});

const CatalogUpdatePropertiesUpdate: z.ZodType = z.object({
  "gitHub": GitCatalogUpdate.nullish(),
  "adoGit": GitCatalogUpdate.nullish(),
  "syncType": z.string().nullish(),
  "autoImageBuildEnableStatus": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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

const GitCatalog = z.looseObject({
  "uri": z.string().describe("Git URI.").nullish(),
  "branch": z.string().describe("Git branch.").nullish(),
  "secretIdentifier": z.string().describe(
    "A reference to the Key Vault secret containing a security token to authenticate to a Git repository.",
  ).nullish(),
  "path": z.string().describe(
    "The folder where the catalog items can be found inside the repository.",
  ).nullish(),
});

const SyncStats = z.looseObject({
  "added": z.number().int().describe(
    "Count of catalog items added during synchronization.",
  ).nullish(),
  "updated": z.number().int().describe(
    "Count of catalog items updated during synchronization.",
  ).nullish(),
  "unchanged": z.number().int().describe(
    "Count of catalog items that were unchanged during synchronization.",
  ).nullish(),
  "removed": z.number().int().describe(
    "Count of catalog items removed during synchronization.",
  ).nullish(),
  "validationErrors": z.number().int().describe(
    "Count of catalog items that had validation errors during synchronization.",
  ).nullish(),
  "synchronizationErrors": z.number().int().describe(
    "Count of synchronization errors that occured during synchronization.",
  ).nullish(),
  "syncedCatalogItemTypes": z.array(z.string()).describe(
    "Indicates catalog item types that were synced.",
  ).nullish(),
});

const CatalogProperties = z.looseObject({
  "gitHub": GitCatalog.describe("Properties for a GitHub catalog type.")
    .nullish(),
  "adoGit": GitCatalog.describe("Properties for an Azure DevOps catalog type.")
    .nullish(),
  "syncType": z.string().describe(
    "Indicates the type of sync that is configured for the catalog.",
  ).nullish(),
  "autoImageBuildEnableStatus": z.string().describe(
    "Indicates whether the catalog is configured to automatically build image definitions. Defaults to disabled for newly created catalogs.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "syncState": z.string().describe("The synchronization state of the catalog.")
    .nullish(),
  "lastSyncStats": SyncStats.describe("Stats of the latest synchronization.")
    .nullish(),
  "connectionState": z.string().describe("The connection state of the catalog.")
    .nullish(),
  "lastConnectionTime": z.string().describe(
    "When the catalog was last connected.",
  ).nullish(),
  "lastSyncTime": z.string().describe("When the catalog was last synced.")
    .nullish(),
});

const Catalog = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Catalog.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CatalogProperties.describe("Catalog properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CatalogPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": CatalogUpdatePropertiesUpdate.nullish(),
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
  "devCenterName": z.string().describe("Path parameter devCenterName.")
    .optional(),
  "name": z.string().describe(
    "Name of the devcenter-catalog (path parameter catalogName).",
  ).optional(),
  "properties": z.object({
    "gitHub": GitCatalogInput.describe("Properties for a GitHub catalog type.")
      .nullish(),
    "adoGit": GitCatalogInput.describe(
      "Properties for an Azure DevOps catalog type.",
    ).nullish(),
    "syncType": z.string().describe(
      "Indicates the type of sync that is configured for the catalog. Known values: Manual, Scheduled.",
    ).nullish(),
    "autoImageBuildEnableStatus": z.string().describe(
      "Indicates whether the catalog is configured to automatically build image definitions. Defaults to disabled for newly created catalogs. Known values: Disabled, Enabled.",
    ).nullish(),
    "tags": z.record(z.string(), z.string().nullable()).describe(
      "Resource tags.",
    ).nullish(),
  }).describe("Catalog properties.").nullish(),
});

/** Swamp extension model for Microsoft.DevCenter/devcenters/catalogs. Registered at `@swamp/azure/devcenter/devcenter-catalog`. */
export const model = {
  type: "@swamp/azure/devcenter/devcenter-catalog",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, devCenterName, name, properties",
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
        "Microsoft.DevCenter/devcenters/catalogs as last read from Azure",
      schema: Catalog,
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
      description: "A devcenter-catalog found by list, named from its ARM ID",
      schema: Catalog,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the devcenter-catalog, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a catalog.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the devcenter-catalog is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Partially updates a catalog.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a catalog resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List devcenter-catalog resources; each is stored as an item named from its ARM ID. Operations: listByDevCenter.",
      arguments: z.object({
        listOperation: z.enum(["listByDevCenter"]).default("listByDevCenter")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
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
    "getSyncErrorDetails": {
      description: "Gets catalog synchronization error details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSyncErrorDetails"],
          "getSyncErrorDetails",
          args,
          false,
        ),
    },
    "catalogOperationGroupSync": {
      description: "Syncs templates for a template source.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["catalogOperationGroupSync"],
          "catalogOperationGroupSync",
          args,
          true,
        ),
    },
    "connect": {
      description: "Connects a catalog to enable syncing.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["connect"], "connect", args, true),
    },
  },
};
