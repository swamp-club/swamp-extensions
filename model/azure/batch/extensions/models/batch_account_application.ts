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

// Auto-generated extension model for @swamp/azure/batch/batch-account-application
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Batch/batchAccounts/applications.
 *
 * Contains information about an application in a Batch account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/applications/{applicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/applications/{applicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/applications/{applicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/applications/{applicationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/applications",
    "lro": false,
    "query": [
      {
        "arg": "maxresults",
        "wire": "maxresults",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Batch",
    "resourceType": "batchAccounts/applications",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/applications/{applicationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "applicationName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2025-06-01",
      "2024-07-01",
      "2024-02-01",
      "2023-11-01",
      "2023-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-09-01",
      "2020-05-01",
      "2020-03-01",
      "2019-08-01",
      "2019-04-01",
      "2018-12-01",
      "2017-09-01",
      "2017-05-01",
      "2017-01-01",
      "2015-12-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-07-01",
        null,
      ],
      [
        "properties",
        "2018-12-01",
        null,
      ],
      [
        "properties.displayName",
        "2018-12-01",
        null,
      ],
      [
        "properties.allowUpdates",
        "2018-12-01",
        null,
      ],
      [
        "properties.defaultVersion",
        "2018-12-01",
        null,
      ],
      [
        "tags",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ApplicationPropertiesInput = z.object({
  "displayName": z.string().describe("The display name for the application.")
    .nullish(),
  "allowUpdates": z.boolean().describe(
    "A value indicating whether packages within the application may be overwritten using the same version string.",
  ).nullish(),
  "defaultVersion": z.string().describe(
    "The package to use if a client requests the application but does not specify a version. This property can only be set to the name of an existing package.",
  ).nullish(),
});

const ApplicationPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "allowUpdates": z.boolean().nullish(),
  "defaultVersion": z.string().nullish(),
});

const ApplicationPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "allowUpdates": z.boolean().nullish(),
  "defaultVersion": z.string().nullish(),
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

const ApplicationProperties = z.looseObject({
  "displayName": z.string().describe("The display name for the application.")
    .nullish(),
  "allowUpdates": z.boolean().describe(
    "A value indicating whether packages within the application may be overwritten using the same version string.",
  ).nullish(),
  "defaultVersion": z.string().describe(
    "The package to use if a client requests the application but does not specify a version. This property can only be set to the name of an existing package.",
  ).nullish(),
});

const Application = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the application. This must be unique within the account.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ApplicationProperties.describe(
    "The properties associated with the Application.",
  ).nullish(),
  "etag": z.string().describe(
    "The ETag of the resource, used for concurrency statements.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ApplicationPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ApplicationPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the batch-account-application (path parameter applicationName).",
  ).optional(),
  "properties": ApplicationPropertiesInput.describe(
    "The properties associated with the Application.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Batch/batchAccounts/applications. Registered at `@swamp/azure/batch/batch-account-application`. */
export const model = {
  type: "@swamp/azure/batch/batch-account-application",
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
        "Microsoft.Batch/batchAccounts/applications as last read from Azure",
      schema: Application,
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
        "A batch-account-application found by list, named from its ARM ID",
      schema: Application,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the batch-account-application, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about the specified application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the batch-account-application is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates settings for the specified application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List batch-account-application resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "maxresults": z.number().int().describe(
          "The maximum number of items to return in the response.",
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
