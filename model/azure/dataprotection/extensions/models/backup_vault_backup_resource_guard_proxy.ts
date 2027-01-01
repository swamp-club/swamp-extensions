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

// Auto-generated extension model for @swamp/azure/dataprotection/backup-vault-backup-resource-guard-proxy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataProtection/backupVaults/backupResourceGuardProxies.
 *
 * ResourceGuardProxyBaseResource object, used for response and request bodies for ResourceGuardProxy APIs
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupResourceGuardProxies/{resourceGuardProxyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupResourceGuardProxies/{resourceGuardProxyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupResourceGuardProxies/{resourceGuardProxyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupResourceGuardProxies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
    ],
  },
  "unlockDelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupResourceGuardProxies/{resourceGuardProxyName}/unlockDelete",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceGuardOperationRequests",
        "wire": "resourceGuardOperationRequests",
      },
      {
        "arg": "resourceToBeDeleted",
        "wire": "resourceToBeDeleted",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataProtection",
    "resourceType": "backupVaults/backupResourceGuardProxies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/backupResourceGuardProxies/{resourceGuardProxyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "resourceGuardProxyName": "name",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01",
        null,
      ],
      [
        "properties",
        "2023-01-01",
        null,
      ],
      [
        "properties.resourceGuardResourceId",
        "2023-01-01",
        null,
      ],
      [
        "properties.resourceGuardOperationDetails",
        "2023-01-01",
        null,
      ],
      [
        "properties.resourceGuardOperationDetails[].vaultCriticalOperation",
        "2023-01-01",
        null,
      ],
      [
        "properties.resourceGuardOperationDetails[].defaultResourceRequest",
        "2023-01-01",
        null,
      ],
      [
        "properties.lastUpdatedTime",
        "2023-01-01",
        null,
      ],
      [
        "properties.description",
        "2023-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ResourceGuardOperationDetailInput = z.object({
  "vaultCriticalOperation": z.string().nullish(),
  "defaultResourceRequest": z.string().nullish(),
});

const ResourceGuardProxyBaseInput = z.object({
  "resourceGuardResourceId": z.string().nullish(),
  "resourceGuardOperationDetails": z.array(ResourceGuardOperationDetailInput)
    .nullish(),
  "lastUpdatedTime": z.string().nullish(),
  "description": z.string().nullish(),
});

const ResourceGuardOperationDetailCreate: z.ZodType = z.object({
  "vaultCriticalOperation": z.string().nullish(),
  "defaultResourceRequest": z.string().nullish(),
});

const ResourceGuardProxyBaseCreate: z.ZodType = z.object({
  "resourceGuardResourceId": z.string().nullish(),
  "resourceGuardOperationDetails": z.array(ResourceGuardOperationDetailCreate)
    .nullish(),
  "lastUpdatedTime": z.string().nullish(),
  "description": z.string().nullish(),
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

const ResourceGuardOperationDetail = z.looseObject({
  "vaultCriticalOperation": z.string().nullish(),
  "defaultResourceRequest": z.string().nullish(),
});

const ResourceGuardProxyBase = z.looseObject({
  "resourceGuardResourceId": z.string().nullish(),
  "resourceGuardOperationDetails": z.array(ResourceGuardOperationDetail)
    .nullish(),
  "lastUpdatedTime": z.string().nullish(),
  "description": z.string().nullish(),
});

const ResourceGuardProxyBaseResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("name of the resource guard proxy").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ResourceGuardProxyBase.describe(
    "ResourceGuardProxyBaseResource properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ResourceGuardProxyBaseCreate.nullish(),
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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "name": z.string().describe(
    "Name of the backup-vault-backup-resource-guard-proxy (path parameter resourceGuardProxyName).",
  ).optional(),
  "properties": ResourceGuardProxyBaseInput.describe(
    "ResourceGuardProxyBaseResource properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataProtection/backupVaults/backupResourceGuardProxies. Registered at `@swamp/azure/dataprotection/backup-vault-backup-resource-guard-proxy`. */
export const model = {
  type: "@swamp/azure/dataprotection/backup-vault-backup-resource-guard-proxy",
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
        "Microsoft.DataProtection/backupVaults/backupResourceGuardProxies as last read from Azure",
      schema: ResourceGuardProxyBaseResource,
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
        "A backup-vault-backup-resource-guard-proxy found by list, named from its ARM ID",
      schema: ResourceGuardProxyBaseResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the backup-vault-backup-resource-guard-proxy, or converge it to the definition (PUT is idempotent).",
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
        "Returns the ResourceGuardProxy object associated with the vault, and that matches the name in the request",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the backup-vault-backup-resource-guard-proxy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the ResourceGuardProxy",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List backup-vault-backup-resource-guard-proxy resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "unlockDelete": {
      description:
        "UnlockDelete call for ResourceGuardProxy, executed before one can delete it",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
        "resourceGuardOperationRequests": z.array(z.string()).describe(
          "ResourceGuardOperationRequests on which LAC check will be performed",
        ).nullish(),
        "resourceToBeDeleted": z.string().nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unlockDelete"],
          "unlockDelete",
          args,
          true,
        ),
    },
  },
};
