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

// Auto-generated extension model for @swamp/azure/apimanagement/service-authorization-provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service/authorizationProviders.
 *
 * Authorization Provider contract.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationProviders/{authorizationProviderId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationProviders/{authorizationProviderId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationProviders/{authorizationProviderId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationProviders",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
    ],
  },
  "refreshSecret": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationProviders/{authorizationProviderId}/refreshSecret",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service/authorizationProviders",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationProviders/{authorizationProviderId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "authorizationProviderId": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties",
        "2022-08-01",
        null,
      ],
      [
        "properties.displayName",
        "2022-08-01",
        null,
      ],
      [
        "properties.identityProvider",
        "2022-08-01",
        null,
      ],
      [
        "properties.oauth2",
        "2022-08-01",
        null,
      ],
      [
        "properties.oauth2.redirectUrl",
        "2022-08-01",
        null,
      ],
      [
        "properties.oauth2.grantTypes",
        "2022-08-01",
        null,
      ],
      [
        "properties.oauth2.grantTypes.authorizationCode",
        "2022-08-01",
        null,
      ],
      [
        "properties.oauth2.grantTypes.clientCredentials",
        "2022-08-01",
        null,
      ],
      [
        "properties.oauth2.grantTypes.authorizationCodeWithFederatedIdentityCredentials",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.oauth2.grantTypes.authorizationCodeWithFederatedIdentityCredentials.clientId",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.oauth2.grantTypes.authorizationCodeWithFederatedIdentityCredentials.resourceUri",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.oauth2.grantTypes.authorizationCodeWithFederatedIdentityCredentials.tenantId",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.oauth2.keyVault",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.oauth2.keyVault.secretIdentifier",
        "2025-03-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AuthorizationProviderOAuth2FederatedIdentityCredentialsGrantTypeInput = z
  .object({
    "clientId": z.string().describe(
      "Client ID of the application in the identity provider.",
    ).nullish(),
    "resourceUri": z.string().describe(
      "The resource URI for the target service.",
    ).nullish(),
    "tenantId": z.string().describe("Tenant ID of the identity provider.")
      .nullish(),
  });

const AuthorizationProviderOAuth2GrantTypesInput = z.object({
  "authorizationCode": z.record(z.string(), z.string().nullable()).describe(
    "OAuth2 authorization code grant parameters",
  ).nullish(),
  "clientCredentials": z.record(z.string(), z.string().nullable()).describe(
    "OAuth2 client credential grant parameters",
  ).nullish(),
  "authorizationCodeWithFederatedIdentityCredentials":
    AuthorizationProviderOAuth2FederatedIdentityCredentialsGrantTypeInput
      .describe(
        "OAuth2 authorization code grant with federated identity credentials parameters",
      ).nullish(),
});

const AuthorizationProviderKeyVaultContractInput = z.object({
  "secretIdentifier": z.string().describe(
    "Key vault secret identifier for client secret. When provided, client secret will be retrieved from the provided key vault secret.",
  ).nullish(),
});

const AuthorizationProviderOAuth2SettingsInput = z.object({
  "redirectUrl": z.string().describe(
    "Redirect URL to be set in the OAuth application.",
  ).nullish(),
  "grantTypes": AuthorizationProviderOAuth2GrantTypesInput.describe(
    "OAuth2 settings",
  ).nullish(),
  "keyVault": AuthorizationProviderKeyVaultContractInput.describe(
    "Key Vault reference for client secret storage",
  ).nullish(),
});

const AuthorizationProviderContractPropertiesInput = z.object({
  "displayName": z.string().describe(
    "Authorization Provider name. Must be 1 to 300 characters long.",
  ).nullish(),
  "identityProvider": z.string().describe(
    "Identity provider name. Must be 1 to 300 characters long.",
  ).nullish(),
  "oauth2": AuthorizationProviderOAuth2SettingsInput.describe("OAuth2 settings")
    .nullish(),
});

const AuthorizationProviderOAuth2FederatedIdentityCredentialsGrantTypeCreate:
  z.ZodType = z.object({
    "clientId": z.string().nullish(),
    "resourceUri": z.string().nullish(),
    "tenantId": z.string().nullish(),
  });

const AuthorizationProviderOAuth2GrantTypesCreate: z.ZodType = z.object({
  "authorizationCode": z.record(z.string(), z.string().nullable()).nullish(),
  "clientCredentials": z.record(z.string(), z.string().nullable()).nullish(),
  "authorizationCodeWithFederatedIdentityCredentials":
    AuthorizationProviderOAuth2FederatedIdentityCredentialsGrantTypeCreate
      .nullish(),
});

const AuthorizationProviderKeyVaultContractCreate: z.ZodType = z.object({
  "secretIdentifier": z.string().nullish(),
});

const AuthorizationProviderOAuth2SettingsCreate: z.ZodType = z.object({
  "redirectUrl": z.string().nullish(),
  "grantTypes": AuthorizationProviderOAuth2GrantTypesCreate.nullish(),
  "keyVault": AuthorizationProviderKeyVaultContractCreate.nullish(),
});

const AuthorizationProviderContractPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "identityProvider": z.string().nullish(),
  "oauth2": AuthorizationProviderOAuth2SettingsCreate.nullish(),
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

const AuthorizationProviderOAuth2FederatedIdentityCredentialsGrantType = z
  .looseObject({
    "clientId": z.string().describe(
      "Client ID of the application in the identity provider.",
    ).nullish(),
    "clientAssertionType": z.string().describe(
      "The type of client assertion used for federated identity credentials.",
    ).nullish(),
    "resourceUri": z.string().describe(
      "The resource URI for the target service.",
    ).nullish(),
    "tenantId": z.string().describe("Tenant ID of the identity provider.")
      .nullish(),
  });

const AuthorizationProviderOAuth2GrantTypes = z.looseObject({
  "authorizationCode": z.record(z.string(), z.string().nullable()).describe(
    "OAuth2 authorization code grant parameters",
  ).nullish(),
  "clientCredentials": z.record(z.string(), z.string().nullable()).describe(
    "OAuth2 client credential grant parameters",
  ).nullish(),
  "authorizationCodeWithFederatedIdentityCredentials":
    AuthorizationProviderOAuth2FederatedIdentityCredentialsGrantType.describe(
      "OAuth2 authorization code grant with federated identity credentials parameters",
    ).nullish(),
});

const KeyVaultLastAccessStatusContractProperties = z.looseObject({
  "code": z.string().describe(
    "Last status code for sync and refresh of secret from key vault.",
  ).nullish(),
  "message": z.string().describe("Details of the error else empty.").nullish(),
  "timeStampUtc": z.string().describe(
    "Last time secret was accessed. The date conforms to the following format: `yyyy-MM-ddTHH:mm:ssZ` as specified by the ISO 8601 standard.",
  ).nullish(),
});

const AuthorizationProviderKeyVaultContract = z.looseObject({
  "secretIdentifier": z.string().describe(
    "Key vault secret identifier for client secret. When provided, client secret will be retrieved from the provided key vault secret.",
  ).nullish(),
  "updated": z.string().describe(
    "When the secret was last updated in key vault.",
  ).nullish(),
  "lastStatus": KeyVaultLastAccessStatusContractProperties.describe(
    "Last time sync and refresh of secret from key vault.",
  ).nullish(),
});

const AuthorizationProviderFederatedIdentityCredentialsProperties = z
  .looseObject({
    "issuer": z.string().describe(
      "The issuer URL of the federated identity credentials.",
    ).nullish(),
    "subject": z.string().describe(
      "The subject identifier of the federated identity credentials.",
    ).nullish(),
    "audience": z.string().describe(
      "The audience of the federated identity credentials.",
    ).nullish(),
  });

const AuthorizationProviderOAuth2Settings = z.looseObject({
  "redirectUrl": z.string().describe(
    "Redirect URL to be set in the OAuth application.",
  ).nullish(),
  "grantTypes": AuthorizationProviderOAuth2GrantTypes.describe(
    "OAuth2 settings",
  ).nullish(),
  "keyVault": AuthorizationProviderKeyVaultContract.describe(
    "Key Vault reference for client secret storage",
  ).nullish(),
  "federatedIdentityCredentialsProperties":
    AuthorizationProviderFederatedIdentityCredentialsProperties.describe(
      "Federated identity credentials properties.",
    ).nullish(),
});

const AuthorizationProviderContractProperties = z.looseObject({
  "displayName": z.string().describe(
    "Authorization Provider name. Must be 1 to 300 characters long.",
  ).nullish(),
  "identityProvider": z.string().describe(
    "Identity provider name. Must be 1 to 300 characters long.",
  ).nullish(),
  "oauth2": AuthorizationProviderOAuth2Settings.describe("OAuth2 settings")
    .nullish(),
});

const AuthorizationProviderContract = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Identifier of the authorization provider.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AuthorizationProviderContractProperties.describe(
    "Properties of the Authorization Provider Contract.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AuthorizationProviderContractPropertiesCreate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the service-authorization-provider (path parameter authorizationProviderId).",
  ).optional(),
  "properties": AuthorizationProviderContractPropertiesInput.describe(
    "Properties of the Authorization Provider Contract.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/service/authorizationProviders. Registered at `@swamp/azure/apimanagement/service-authorization-provider`. */
export const model = {
  type: "@swamp/azure/apimanagement/service-authorization-provider",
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
        "Microsoft.ApiManagement/service/authorizationProviders as last read from Azure",
      schema: AuthorizationProviderContract,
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
        "A service-authorization-provider found by list, named from its ARM ID",
      schema: AuthorizationProviderContract,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-authorization-provider, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. Not required when creating an entity, but required when updating an entity.",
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
      description:
        "Gets the details of the authorization provider specified by its identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-authorization-provider is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes specific authorization provider from the API Management service instance.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-authorization-provider resources; each is stored as an item named from its ARM ID. Operations: listByService.",
      arguments: z.object({
        listOperation: z.enum(["listByService"]).default("listByService")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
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
    "refreshSecret": {
      description:
        "Refreshes the Key Vault reference secret for the specified authorization provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshSecret"],
          "refreshSecret",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
