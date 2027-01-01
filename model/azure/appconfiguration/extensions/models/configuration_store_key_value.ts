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

// Auto-generated extension model for @swamp/azure/appconfiguration/configuration-store-key-value
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppConfiguration/configurationStores/keyValues.
 *
 * The key-value resource along with all resource properties.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/keyValues/{keyValueName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/keyValues/{keyValueName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/keyValues/{keyValueName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
    ],
  },
  "list:listByConfigurationStore": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/keyValues",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppConfiguration",
    "resourceType": "configurationStores/keyValues",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/keyValues/{keyValueName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "configStoreName": "configStoreName",
      "keyValueName": "name",
    },
    "knownApiVersions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-03-01",
      "2022-05-01",
      "2022-03-01-preview",
      "2021-10-01-preview",
      "2021-03-01-preview",
      "2020-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-02-01-preview",
        null,
      ],
      [
        "properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.value",
        "2022-05-01",
        null,
      ],
      [
        "properties.contentType",
        "2022-05-01",
        null,
      ],
      [
        "properties.tags",
        "2022-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyValuePropertiesInput = z.object({
  "value": z.string().describe("The value of the key-value.").nullish(),
  "contentType": z.string().describe(
    "The content type of the key-value's value.\nProviding a proper content-type can enable transformations of values when they are retrieved by applications.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "A dictionary of tags that can help identify what a key-value may be applicable for.",
  ).nullish(),
});

const KeyValuePropertiesCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "contentType": z.string().nullish(),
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

const KeyValueProperties = z.looseObject({
  "key": z.string().describe(
    "The primary identifier of a key-value.\nThe key is used in unison with the label to uniquely identify a key-value.",
  ).nullish(),
  "label": z.string().describe(
    "A value used to group key-values.\nThe label is used in unison with the key to uniquely identify a key-value.",
  ).nullish(),
  "value": z.string().describe("The value of the key-value.").nullish(),
  "contentType": z.string().describe(
    "The content type of the key-value's value.\nProviding a proper content-type can enable transformations of values when they are retrieved by applications.",
  ).nullish(),
  "eTag": z.string().describe(
    "An ETag indicating the state of a key-value within a configuration store.",
  ).nullish(),
  "lastModified": z.string().describe(
    "The last time a modifying operation was performed on the given key-value.",
  ).nullish(),
  "locked": z.boolean().describe(
    "A value indicating whether the key-value is locked.\nA locked key-value may not be modified until it is unlocked.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "A dictionary of tags that can help identify what a key-value may be applicable for.",
  ).nullish(),
});

const KeyValue = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Identifier of key and label combination. Key and label are joined by $ character. Label is optional.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": KeyValueProperties.describe("All key-value properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": KeyValuePropertiesCreate.nullish(),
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
  "configStoreName": z.string().describe("Path parameter configStoreName.")
    .optional(),
  "name": z.string().describe(
    "Name of the configuration-store-key-value (path parameter keyValueName).",
  ).optional(),
  "properties": KeyValuePropertiesInput.describe("All key-value properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.AppConfiguration/configurationStores/keyValues. Registered at `@swamp/azure/appconfiguration/configuration-store-key-value`. */
export const model = {
  type: "@swamp/azure/appconfiguration/configuration-store-key-value",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: list",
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
        "Microsoft.AppConfiguration/configurationStores/keyValues as last read from Azure",
      schema: KeyValue,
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
        "A configuration-store-key-value found by list, named from its ARM ID",
      schema: KeyValue,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the configuration-store-key-value, or converge it to the definition (PUT is idempotent).",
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
        "Gets the properties of the specified key-value. NOTE: This operation is intended for use in ARM Template deployments. For all other scenarios involving App Configuration key-values the data plane API should be used instead.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the configuration-store-key-value is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes a key-value. NOTE: This operation is intended for use in ARM Template deployments. For all other scenarios involving App Configuration key-values the data plane API should be used instead.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List configuration-store-key-value resources; each is stored as an item named from its ARM ID. Operations: listByConfigurationStore.",
      arguments: z.object({
        listOperation: z.enum(["listByConfigurationStore"]).default(
          "listByConfigurationStore",
        )
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe(
          "A skip token is used to continue retrieving items after an operation returns a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skipToken parameter that specifies a starting point to use for subsequent calls.",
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
