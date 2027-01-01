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

// Auto-generated extension model for @swamp/azure/keyvault/vault-secret
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KeyVault/vaults/secrets.
 *
 * Resource information with extended details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/secrets/{secretName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/secrets/{secretName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/secrets/{secretName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/secrets",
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
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.KeyVault",
    "resourceType": "vaults/secrets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/secrets/{secretName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "secretName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SecretAttributesInput = z.object({
  "enabled": z.boolean().describe("Determines whether the object is enabled.")
    .nullish(),
  "nbf": z.string().describe(
    "Not before date in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
  "exp": z.string().describe(
    "Expiry date in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
});

const SecretAttributesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "nbf": z.string().nullish(),
  "exp": z.string().nullish(),
});

const SecretPropertiesCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "contentType": z.string().nullish(),
  "attributes": SecretAttributesCreate.nullish(),
});

const SecretAttributesUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "nbf": z.string().nullish(),
  "exp": z.string().nullish(),
});

const SecretPatchPropertiesUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "contentType": z.string().nullish(),
  "attributes": SecretAttributesUpdate.nullish(),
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

const SecretAttributes = z.looseObject({
  "enabled": z.boolean().describe("Determines whether the object is enabled.")
    .nullish(),
  "nbf": z.string().describe(
    "Not before date in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
  "exp": z.string().describe(
    "Expiry date in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
  "created": z.string().describe(
    "Creation time in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
  "updated": z.string().describe(
    "Last updated time in seconds since 1970-01-01T00:00:00Z.",
  ).nullish(),
});

const SecretProperties = z.looseObject({
  "value": z.string().describe(
    "The value of the secret. NOTE: 'value' will never be returned from the service, as APIs using this model are is intended for internal use in ARM deployments. Users should use the data-plane REST service for interaction with vault secrets.",
  ).nullish(),
  "contentType": z.string().describe("The content type of the secret.")
    .nullish(),
  "attributes": SecretAttributes.describe("The attributes of the secret.")
    .nullish(),
  "secretUri": z.string().describe(
    "The URI to retrieve the current version of the secret.",
  ).nullish(),
  "secretUriWithVersion": z.string().describe(
    "The URI to retrieve the specific version of the secret.",
  ).nullish(),
});

const Secret = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the secret.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SecretProperties.describe("Properties of the secret").nullish(),
  "location": z.string().describe("Azure location of the key vault resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags assigned to the key vault resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": SecretPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": SecretPatchPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "name": z.string().describe(
    "Name of the vault-secret (path parameter secretName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags that will be assigned to the secret.",
  ).nullish(),
  "properties": z.object({
    "value": z.string().describe(
      "The value of the secret. NOTE: 'value' will never be returned from the service, as APIs using this model are is intended for internal use in ARM deployments. Users should use the data-plane REST service for interaction with vault secrets.",
    ).nullish(),
    "contentType": z.string().describe("The content type of the secret.")
      .nullish(),
    "attributes": SecretAttributesInput.describe(
      "The attributes of the secret.",
    ).nullish(),
  }).describe("Properties of the secret").nullish(),
});

/** Swamp extension model for Microsoft.KeyVault/vaults/secrets. Registered at `@swamp/azure/keyvault/vault-secret`. */
export const model = {
  type: "@swamp/azure/keyvault/vault-secret",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, vaultName, name, tags, properties",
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
      description: "Microsoft.KeyVault/vaults/secrets as last read from Azure",
      schema: Secret,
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
      description: "A vault-secret found by list, named from its ARM ID",
      schema: Secret,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-secret, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified secret.  NOTE: This API is intended for internal use in ARM deployments. Users should use the data-plane REST service for interaction with vault secrets.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-secret is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a secret in the specified subscription.  NOTE: This API is intended for internal use in ARM deployments.  Users should use the data-plane REST service for interaction with vault secrets.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List vault-secret resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "Maximum number of results to return.",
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
