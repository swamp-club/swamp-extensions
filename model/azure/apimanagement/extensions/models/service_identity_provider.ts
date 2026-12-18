// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/apimanagement/service-identity-provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service/identityProviders.
 *
 * Identity Provider details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/identityProviders/{identityProviderName}",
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
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/identityProviders/{identityProviderName}",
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
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/identityProviders/{identityProviderName}",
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
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/identityProviders/{identityProviderName}",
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
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/identityProviders",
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
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "listSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/identityProviders/{identityProviderName}/listSecrets",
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
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service/identityProviders",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/identityProviders/{identityProviderName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "identityProviderName": "name",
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
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "fieldVersions": [
      [
        "properties",
        "2017-03-01",
        null,
      ],
      [
        "properties.type",
        "2017-03-01",
        null,
      ],
      [
        "properties.signinTenant",
        "2019-01-01",
        null,
      ],
      [
        "properties.allowedTenants",
        "2017-03-01",
        null,
      ],
      [
        "properties.authority",
        "2019-01-01",
        null,
      ],
      [
        "properties.signupPolicyName",
        "2017-03-01",
        null,
      ],
      [
        "properties.signinPolicyName",
        "2017-03-01",
        null,
      ],
      [
        "properties.profileEditingPolicyName",
        "2017-03-01",
        null,
      ],
      [
        "properties.passwordResetPolicyName",
        "2017-03-01",
        null,
      ],
      [
        "properties.clientLibrary",
        "2022-08-01",
        null,
      ],
      [
        "properties.clientId",
        "2017-03-01",
        null,
      ],
      [
        "properties.clientSecret",
        "2017-03-01",
        null,
      ],
      [
        "properties.certificateId",
        "2024-06-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentityProviderCreateContractPropertiesInput = z.object({
  "type": z.string().describe(
    "Identity Provider Type identifier. Known values: facebook, google, microsoft, twitter, aad, aadB2C.",
  ).nullish(),
  "signinTenant": z.string().describe(
    "The TenantId to use instead of Common when logging into Active Directory",
  ).nullish(),
  "allowedTenants": z.array(z.string()).describe(
    "List of Allowed Tenants when configuring Azure Active Directory login.",
  ).nullish(),
  "authority": z.string().describe(
    "OpenID Connect discovery endpoint hostname for AAD or AAD B2C.",
  ).nullish(),
  "signupPolicyName": z.string().describe(
    "Signup Policy Name. Only applies to AAD B2C Identity Provider.",
  ).nullish(),
  "signinPolicyName": z.string().describe(
    "Signin Policy Name. Only applies to AAD B2C Identity Provider.",
  ).nullish(),
  "profileEditingPolicyName": z.string().describe(
    "Profile Editing Policy Name. Only applies to AAD B2C Identity Provider.",
  ).nullish(),
  "passwordResetPolicyName": z.string().describe(
    "Password Reset Policy Name. Only applies to AAD B2C Identity Provider.",
  ).nullish(),
  "clientLibrary": z.string().describe(
    "The client library to be used in the developer portal. Only applies to AAD and AAD B2C Identity Provider.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client Id of the Application in the external Identity Provider. It is App ID for Facebook login, Client ID for Google login, App ID for Microsoft.",
  ),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Client secret of the Application in external Identity Provider, used to authenticate login request. For example, it is App Secret for Facebook login, API Key for Google login, Public Key for Microsoft. This property will not be filled on 'GET' operations! Use '/listSecrets' POST request to get the value.",
  ),
  "certificateId": z.string().describe(
    "Certificate full resource ID used in external Identity Provider",
  ).nullish(),
});

const IdentityProviderCreateContractPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "signinTenant": z.string().nullish(),
  "allowedTenants": z.array(z.string()).nullish(),
  "authority": z.string().nullish(),
  "signupPolicyName": z.string().nullish(),
  "signinPolicyName": z.string().nullish(),
  "profileEditingPolicyName": z.string().nullish(),
  "passwordResetPolicyName": z.string().nullish(),
  "clientLibrary": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "certificateId": z.string().nullish(),
});

const IdentityProviderUpdatePropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "signinTenant": z.string().nullish(),
  "allowedTenants": z.array(z.string()).nullish(),
  "authority": z.string().nullish(),
  "signupPolicyName": z.string().nullish(),
  "signinPolicyName": z.string().nullish(),
  "profileEditingPolicyName": z.string().nullish(),
  "passwordResetPolicyName": z.string().nullish(),
  "clientLibrary": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "certificateId": z.string().nullish(),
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

const IdentityProviderContractProperties = z.looseObject({
  "type": z.string().describe("Identity Provider Type identifier.").nullish(),
  "signinTenant": z.string().describe(
    "The TenantId to use instead of Common when logging into Active Directory",
  ).nullish(),
  "allowedTenants": z.array(z.string()).describe(
    "List of Allowed Tenants when configuring Azure Active Directory login.",
  ).nullish(),
  "authority": z.string().describe(
    "OpenID Connect discovery endpoint hostname for AAD or AAD B2C.",
  ).nullish(),
  "signupPolicyName": z.string().describe(
    "Signup Policy Name. Only applies to AAD B2C Identity Provider.",
  ).nullish(),
  "signinPolicyName": z.string().describe(
    "Signin Policy Name. Only applies to AAD B2C Identity Provider.",
  ).nullish(),
  "profileEditingPolicyName": z.string().describe(
    "Profile Editing Policy Name. Only applies to AAD B2C Identity Provider.",
  ).nullish(),
  "passwordResetPolicyName": z.string().describe(
    "Password Reset Policy Name. Only applies to AAD B2C Identity Provider.",
  ).nullish(),
  "clientLibrary": z.string().describe(
    "The client library to be used in the developer portal. Only applies to AAD and AAD B2C Identity Provider.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client Id of the Application in the external Identity Provider. It is App ID for Facebook login, Client ID for Google login, App ID for Microsoft.",
  ).nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Client secret of the Application in external Identity Provider, used to authenticate login request. For example, it is App Secret for Facebook login, API Key for Google login, Public Key for Microsoft. This property will not be filled on 'GET' operations! Use '/listSecrets' POST request to get the value.",
  ).nullish(),
  "certificateId": z.string().describe(
    "Certificate full resource ID used in external Identity Provider",
  ).nullish(),
});

const IdentityProviderContract = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Identity Provider Type identifier.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IdentityProviderContractProperties.describe(
    "Identity Provider contract properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": IdentityProviderCreateContractPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": IdentityProviderUpdatePropertiesUpdate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the service-identity-provider (path parameter identityProviderName).",
  ).optional(),
  "properties": z.object({
    "type": z.string().describe(
      "Identity Provider Type identifier. Known values: facebook, google, microsoft, twitter, aad, aadB2C.",
    ).nullish(),
    "signinTenant": z.string().describe(
      "The TenantId to use instead of Common when logging into Active Directory",
    ).nullish(),
    "allowedTenants": z.array(z.string()).describe(
      "List of Allowed Tenants when configuring Azure Active Directory login.",
    ).nullish(),
    "authority": z.string().describe(
      "OpenID Connect discovery endpoint hostname for AAD or AAD B2C.",
    ).nullish(),
    "signupPolicyName": z.string().describe(
      "Signup Policy Name. Only applies to AAD B2C Identity Provider.",
    ).nullish(),
    "signinPolicyName": z.string().describe(
      "Signin Policy Name. Only applies to AAD B2C Identity Provider.",
    ).nullish(),
    "profileEditingPolicyName": z.string().describe(
      "Profile Editing Policy Name. Only applies to AAD B2C Identity Provider.",
    ).nullish(),
    "passwordResetPolicyName": z.string().describe(
      "Password Reset Policy Name. Only applies to AAD B2C Identity Provider.",
    ).nullish(),
    "clientLibrary": z.string().describe(
      "The client library to be used in the developer portal. Only applies to AAD and AAD B2C Identity Provider.",
    ).nullish(),
    "clientId": z.string().describe(
      "Client Id of the Application in the external Identity Provider. It is App ID for Facebook login, Client ID for Google login, App ID for Microsoft.",
    ).nullish(),
    "clientSecret": z.string().meta({ sensitive: true }).describe(
      "Client secret of the Application in external Identity Provider, used to authenticate login request. For example, it is App Secret for Facebook login, API Key for Google login, Public Key for Microsoft. This property will not be filled on 'GET' operations! Use '/listSecrets' POST request to get the value.",
    ).nullish(),
    "certificateId": z.string().describe(
      "Certificate full resource ID used in external Identity Provider",
    ).nullish(),
  }).describe("Identity Provider contract properties.").nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/service/identityProviders. Registered at `@swamp/azure/apimanagement/service-identity-provider`. */
export const model = {
  type: "@swamp/azure/apimanagement/service-identity-provider",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ApiManagement/service/identityProviders as last read from Azure",
      schema: IdentityProviderContract,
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
        "A service-identity-provider found by list, named from its ARM ID",
      schema: IdentityProviderContract,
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
        "Create the service-identity-provider, or converge it to the definition (PUT is idempotent).",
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
        "Gets the configuration details of the identity Provider configured in specified service instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-identity-provider is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing IdentityProvider configuration.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified identity provider configuration.",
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
        "List service-identity-provider resources; each is stored as an item named from its ARM ID. Operations: listByService.",
      arguments: z.object({
        listOperation: z.enum(["listByService"]).default("listByService")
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
    "listSecrets": {
      description: "Gets the client secret details of the Identity Provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSecrets"],
          "listSecrets",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
