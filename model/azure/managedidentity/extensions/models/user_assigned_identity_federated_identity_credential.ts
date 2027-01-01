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

// Auto-generated extension model for @swamp/azure/managedidentity/user-assigned-identity-federated-identity-credential
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedIdentity/userAssignedIdentities/federatedIdentityCredentials.
 *
 * Describes a federated identity credential.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{resourceName}/federatedIdentityCredentials/{federatedIdentityCredentialResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-31-preview",
      "2025-01-31-preview",
      "2024-11-30",
      "2023-07-31-preview",
      "2023-01-31",
      "2022-01-31-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{resourceName}/federatedIdentityCredentials/{federatedIdentityCredentialResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-31-preview",
      "2025-01-31-preview",
      "2024-11-30",
      "2023-07-31-preview",
      "2023-01-31",
      "2022-01-31-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{resourceName}/federatedIdentityCredentials/{federatedIdentityCredentialResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-05-31-preview",
      "2025-01-31-preview",
      "2024-11-30",
      "2023-07-31-preview",
      "2023-01-31",
      "2022-01-31-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{resourceName}/federatedIdentityCredentials",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-31-preview",
      "2025-01-31-preview",
      "2024-11-30",
      "2023-07-31-preview",
      "2023-01-31",
      "2022-01-31-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedIdentity",
    "resourceType": "userAssignedIdentities/federatedIdentityCredentials",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{resourceName}/federatedIdentityCredentials/{federatedIdentityCredentialResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "federatedIdentityCredentialResourceName": "name",
    },
    "knownApiVersions": [
      "2025-05-31-preview",
      "2025-01-31-preview",
      "2024-11-30",
      "2023-07-31-preview",
      "2023-01-31",
      "2022-01-31-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-30",
        null,
      ],
      [
        "properties",
        "2023-01-31",
        null,
      ],
      [
        "properties.issuer",
        "2023-01-31",
        null,
      ],
      [
        "properties.subject",
        "2023-01-31",
        null,
      ],
      [
        "properties.audiences",
        "2023-01-31",
        null,
      ],
      [
        "properties.claimsMatchingExpression",
        "2025-05-31-preview",
        null,
      ],
      [
        "properties.claimsMatchingExpression.value",
        "2024-11-30",
        null,
      ],
      [
        "properties.claimsMatchingExpression.languageVersion",
        "2024-11-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ClaimsMatchingExpressionInput = z.object({
  "value": z.string().describe(
    "Wildcard-based expression for matching incoming subject claims.",
  ),
  "languageVersion": z.number().int().describe(
    "Specifies the version of the flexible fic language used in the expression.",
  ),
});

const FederatedIdentityCredentialPropertiesInput = z.object({
  "issuer": z.string().describe("The URL of the issuer to be trusted."),
  "subject": z.string().describe("The identifier of the external identity.")
    .nullish(),
  "audiences": z.array(z.string()).describe(
    "The list of audiences that can appear in the issued token.",
  ),
  "claimsMatchingExpression": ClaimsMatchingExpressionInput.describe(
    "Object for defining the allowed identifiers of external identities. Either 'subject' or 'claimsMatchingExpression' must be defined, but not both. Introduced in 2025-01-31-preview.",
  ).nullish(),
});

const ClaimsMatchingExpressionCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "languageVersion": z.number().int().nullish(),
});

const FederatedIdentityCredentialPropertiesCreate: z.ZodType = z.object({
  "issuer": z.string().nullish(),
  "subject": z.string().nullish(),
  "audiences": z.array(z.string()).nullish(),
  "claimsMatchingExpression": ClaimsMatchingExpressionCreate.nullish(),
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

const ClaimsMatchingExpression = z.looseObject({
  "value": z.string().describe(
    "Wildcard-based expression for matching incoming subject claims.",
  ).nullish(),
  "languageVersion": z.number().int().describe(
    "Specifies the version of the flexible fic language used in the expression.",
  ).nullish(),
});

const FederatedIdentityCredentialProperties = z.looseObject({
  "issuer": z.string().describe("The URL of the issuer to be trusted.")
    .nullish(),
  "subject": z.string().describe("The identifier of the external identity.")
    .nullish(),
  "audiences": z.array(z.string()).describe(
    "The list of audiences that can appear in the issued token.",
  ).nullish(),
  "claimsMatchingExpression": ClaimsMatchingExpression.describe(
    "Object for defining the allowed identifiers of external identities. Either 'subject' or 'claimsMatchingExpression' must be defined, but not both. Introduced in 2025-01-31-preview.",
  ).nullish(),
});

const FederatedIdentityCredential = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the federated identity credential resource.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FederatedIdentityCredentialProperties.describe(
    "The properties associated with the federated identity credential.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FederatedIdentityCredentialPropertiesCreate.nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the user-assigned-identity-federated-identity-credential (path parameter federatedIdentityCredentialResourceName).",
  ).optional(),
  "properties": FederatedIdentityCredentialPropertiesInput.describe(
    "The properties associated with the federated identity credential.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ManagedIdentity/userAssignedIdentities/federatedIdentityCredentials. Registered at `@swamp/azure/managedidentity/user-assigned-identity-federated-identity-credential`. */
export const model = {
  type:
    "@swamp/azure/managedidentity/user-assigned-identity-federated-identity-credential",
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
        "Microsoft.ManagedIdentity/userAssignedIdentities/federatedIdentityCredentials as last read from Azure",
      schema: FederatedIdentityCredential,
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
        "A user-assigned-identity-federated-identity-credential found by list, named from its ARM ID",
      schema: FederatedIdentityCredential,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the user-assigned-identity-federated-identity-credential, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the federated identity credential.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the user-assigned-identity-federated-identity-credential is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the federated identity credential.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List user-assigned-identity-federated-identity-credential resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skiptoken": z.string().describe(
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
