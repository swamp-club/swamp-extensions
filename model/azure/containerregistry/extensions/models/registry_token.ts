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

// Auto-generated extension model for @swamp/azure/containerregistry/registry-token
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerRegistry/registries/tokens.
 *
 * An object that represents a token for a container registry.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tokens/{tokenName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tokens/{tokenName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tokens/{tokenName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tokens/{tokenName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tokens",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerRegistry",
    "resourceType": "registries/tokens",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/tokens/{tokenName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "registryName": "registryName",
      "tokenName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-01",
        null,
      ],
      [
        "properties",
        "2022-12-01",
        null,
      ],
      [
        "properties.scopeMapId",
        "2022-12-01",
        null,
      ],
      [
        "properties.credentials",
        "2022-12-01",
        null,
      ],
      [
        "properties.credentials.certificates",
        "2022-12-01",
        null,
      ],
      [
        "properties.credentials.certificates[].name",
        "2022-12-01",
        null,
      ],
      [
        "properties.credentials.certificates[].expiry",
        "2022-12-01",
        null,
      ],
      [
        "properties.credentials.certificates[].thumbprint",
        "2022-12-01",
        null,
      ],
      [
        "properties.credentials.certificates[].encodedPemCertificate",
        "2022-12-01",
        null,
      ],
      [
        "properties.credentials.passwords",
        "2022-12-01",
        null,
      ],
      [
        "properties.credentials.passwords[].creationTime",
        "2022-12-01",
        null,
      ],
      [
        "properties.credentials.passwords[].expiry",
        "2022-12-01",
        null,
      ],
      [
        "properties.credentials.passwords[].name",
        "2022-12-01",
        null,
      ],
      [
        "properties.status",
        "2022-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TokenCertificateInput = z.object({
  "name": z.string().describe("Known values: certificate1, certificate2.")
    .nullish(),
  "expiry": z.string().describe("The expiry datetime of the certificate.")
    .nullish(),
  "thumbprint": z.string().describe("The thumbprint of the certificate.")
    .nullish(),
  "encodedPemCertificate": z.string().describe(
    "Base 64 encoded string of the public certificate1 in PEM format that will be used for authenticating the token.",
  ).nullish(),
});

const TokenPasswordInput = z.object({
  "creationTime": z.string().describe("The creation datetime of the password.")
    .nullish(),
  "expiry": z.string().describe("The expiry datetime of the password.")
    .nullish(),
  "name": z.string().describe(
    'The password name "password1" or "password2" Known values: password1, password2.',
  ).nullish(),
});

const TokenCredentialsPropertiesInput = z.object({
  "certificates": z.array(TokenCertificateInput).nullish(),
  "passwords": z.array(TokenPasswordInput).nullish(),
});

const TokenCertificateCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "expiry": z.string().nullish(),
  "thumbprint": z.string().nullish(),
  "encodedPemCertificate": z.string().nullish(),
});

const TokenPasswordCreate: z.ZodType = z.object({
  "creationTime": z.string().nullish(),
  "expiry": z.string().nullish(),
  "name": z.string().nullish(),
});

const TokenCredentialsPropertiesCreate: z.ZodType = z.object({
  "certificates": z.array(TokenCertificateCreate).nullish(),
  "passwords": z.array(TokenPasswordCreate).nullish(),
});

const TokenPropertiesCreate: z.ZodType = z.object({
  "scopeMapId": z.string().nullish(),
  "credentials": TokenCredentialsPropertiesCreate.nullish(),
  "status": z.string().nullish(),
});

const TokenCertificateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "expiry": z.string().nullish(),
  "thumbprint": z.string().nullish(),
  "encodedPemCertificate": z.string().nullish(),
});

const TokenPasswordUpdate: z.ZodType = z.object({
  "creationTime": z.string().nullish(),
  "expiry": z.string().nullish(),
  "name": z.string().nullish(),
});

const TokenCredentialsPropertiesUpdate: z.ZodType = z.object({
  "certificates": z.array(TokenCertificateUpdate).nullish(),
  "passwords": z.array(TokenPasswordUpdate).nullish(),
});

const TokenUpdatePropertiesUpdate: z.ZodType = z.object({
  "scopeMapId": z.string().nullish(),
  "status": z.string().nullish(),
  "credentials": TokenCredentialsPropertiesUpdate.nullish(),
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

const TokenCertificate = z.looseObject({
  "name": z.string().nullish(),
  "expiry": z.string().describe("The expiry datetime of the certificate.")
    .nullish(),
  "thumbprint": z.string().describe("The thumbprint of the certificate.")
    .nullish(),
  "encodedPemCertificate": z.string().describe(
    "Base 64 encoded string of the public certificate1 in PEM format that will be used for authenticating the token.",
  ).nullish(),
});

const TokenPassword = z.looseObject({
  "creationTime": z.string().describe("The creation datetime of the password.")
    .nullish(),
  "expiry": z.string().describe("The expiry datetime of the password.")
    .nullish(),
  "name": z.string().describe('The password name "password1" or "password2"')
    .nullish(),
  "value": z.string().meta({ sensitive: true }).describe("The password value.")
    .nullish(),
});

const TokenCredentialsProperties = z.looseObject({
  "certificates": z.array(TokenCertificate).nullish(),
  "passwords": z.array(TokenPassword).nullish(),
});

const TokenProperties = z.looseObject({
  "creationDate": z.string().describe("The creation date of scope map.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "scopeMapId": z.string().describe(
    "The resource ID of the scope map to which the token will be associated with.",
  ).nullish(),
  "credentials": TokenCredentialsProperties.describe(
    "The credentials that can be used for authenticating the token.",
  ).nullish(),
  "status": z.string().describe(
    "The status of the token example enabled or disabled.",
  ).nullish(),
});

const Token = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the token.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": TokenProperties.describe("The properties of the token.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": TokenPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": TokenUpdatePropertiesUpdate.nullish(),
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
  "registryName": z.string().describe("Path parameter registryName.")
    .optional(),
  "name": z.string().describe(
    "Name of the registry-token (path parameter tokenName).",
  ).optional(),
  "properties": z.object({
    "scopeMapId": z.string().describe(
      "The resource ID of the scope map to which the token will be associated with.",
    ).nullish(),
    "credentials": TokenCredentialsPropertiesInput.describe(
      "The credentials that can be used for authenticating the token.",
    ).nullish(),
    "status": z.string().describe(
      "The status of the token example enabled or disabled. Known values: enabled, disabled.",
    ).nullish(),
  }).describe("The properties of the token.").nullish(),
});

/** Swamp extension model for Microsoft.ContainerRegistry/registries/tokens. Registered at `@swamp/azure/containerregistry/registry-token`. */
export const model = {
  type: "@swamp/azure/containerregistry/registry-token",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, registryName, name, properties",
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
        "Microsoft.ContainerRegistry/registries/tokens as last read from Azure",
      schema: Token,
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
      description: "A registry-token found by list, named from its ARM ID",
      schema: Token,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the registry-token, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the properties of the specified token.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registry-token is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a token with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a token from a container registry.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List registry-token resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
