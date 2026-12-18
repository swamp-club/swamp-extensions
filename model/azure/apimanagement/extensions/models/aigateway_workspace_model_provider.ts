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

// Auto-generated extension model for @swamp/azure/apimanagement/aigateway-workspace-model-provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/aigateways/workspaces/modelProviders.
 *
 * An AI Gateway model provider resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/modelProviders/{modelProviderName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/modelProviders/{modelProviderName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/modelProviders/{modelProviderName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/modelProviders/{modelProviderName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/modelProviders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
  "listSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/modelProviders/{modelProviderName}/listSecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "aigateways/workspaces/modelProviders",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/modelProviders/{modelProviderName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "aiGatewayName": "aiGatewayName",
      "workspaceName": "workspaceName",
      "modelProviderName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AiGatewayDestinationEndpointInput = z.object({
  "url": z.string().describe("Destination HTTPS or HTTP URL."),
});

const AiGatewayFoundryProviderConfigurationInput = z.object({
  "endpoint": AiGatewayDestinationEndpointInput.describe("Foundry endpoint.")
    .nullish(),
  "resourceIds": z.array(z.string()).describe(
    "Cognitive Services account resource identifiers available to this provider.",
  ),
});

const AiGatewayCustomProviderConfigurationInput = z.object({
  "endpoint": AiGatewayDestinationEndpointInput.describe(
    "Provider base endpoint.",
  ),
});

const AiGatewayGitHubAppAuthenticationInput = z.object({
  "appId": z.string().describe("GitHub App identifier.").nullish(),
  "installationId": z.string().describe("GitHub App installation identifier.")
    .nullish(),
  "privateKey": z.string().meta({ sensitive: true }).describe(
    "GitHub App private key. Omitted from ordinary read responses.",
  ).nullish(),
});

const AiGatewayManagedIdentityAuthenticationInput = z.object({
  "resource": z.string().describe(
    "Target Entra resource or audience URI requested for managed identity authentication.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client ID of a user-assigned managed identity; omit for system-assigned identity.",
  ).nullish(),
});

const AiGatewaySecretHeaderInput = z.object({
  "name": z.string().describe("HTTP header name."),
  "value": z.string().meta({ sensitive: true }).describe(
    "Secret HTTP header value. Omitted from ordinary read responses.",
  ).nullish(),
});

const AiGatewayModelProviderAuthenticationInput = z.object({
  "githubApp": AiGatewayGitHubAppAuthenticationInput.describe(
    "GitHub App credentials when modelProviderType is GitHub.",
  ).nullish(),
  "managedIdentity": AiGatewayManagedIdentityAuthenticationInput.describe(
    "Managed identity configuration when modelProviderType is Foundry.",
  ).nullish(),
  "headers": z.array(AiGatewaySecretHeaderInput).describe(
    "Secret HTTP headers injected when calling the model provider.",
  ).nullish(),
});

const AiGatewayModelProviderPropertiesInput = z.object({
  "modelProviderType": z.string().describe(
    "Model provider type. This value cannot be changed after creation. Known values: Foundry, Custom, GitHub. Set at create; cannot change.",
  ),
  "displayName": z.string().describe("Display name of the model provider."),
  "description": z.string().describe("Description of the model provider.")
    .nullish(),
  "foundry": AiGatewayFoundryProviderConfigurationInput.describe(
    "Foundry configuration. Required when modelProviderType is Foundry.",
  ).nullish(),
  "custom": AiGatewayCustomProviderConfigurationInput.describe(
    "Custom provider configuration. Required when modelProviderType is Custom.",
  ).nullish(),
  "authentication": AiGatewayModelProviderAuthenticationInput.describe(
    "Outbound authentication configuration.",
  ).nullish(),
});

const AiGatewaySecretHeaderUpdateInput = z.object({
  "name": z.string().describe("HTTP header name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe(
    "Secret HTTP header value.",
  ).nullish(),
});

const AiGatewayDestinationEndpointCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const AiGatewayFoundryProviderConfigurationCreate: z.ZodType = z.object({
  "endpoint": AiGatewayDestinationEndpointCreate.nullish(),
  "resourceIds": z.array(z.string()).nullish(),
});

const AiGatewayCustomProviderConfigurationCreate: z.ZodType = z.object({
  "endpoint": AiGatewayDestinationEndpointCreate.nullish(),
});

const AiGatewayGitHubAppAuthenticationCreate: z.ZodType = z.object({
  "appId": z.string().nullish(),
  "installationId": z.string().nullish(),
  "privateKey": z.string().nullish(),
});

const AiGatewayManagedIdentityAuthenticationCreate: z.ZodType = z.object({
  "resource": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const AiGatewaySecretHeaderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AiGatewayModelProviderAuthenticationCreate: z.ZodType = z.object({
  "githubApp": AiGatewayGitHubAppAuthenticationCreate.nullish(),
  "managedIdentity": AiGatewayManagedIdentityAuthenticationCreate.nullish(),
  "headers": z.array(AiGatewaySecretHeaderCreate).nullish(),
});

const AiGatewayModelProviderPropertiesCreate: z.ZodType = z.object({
  "modelProviderType": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "foundry": AiGatewayFoundryProviderConfigurationCreate.nullish(),
  "custom": AiGatewayCustomProviderConfigurationCreate.nullish(),
  "authentication": AiGatewayModelProviderAuthenticationCreate.nullish(),
});

const AiGatewayDestinationEndpointUpdateUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const AiGatewayFoundryProviderConfigurationUpdateUpdate: z.ZodType = z.object({
  "endpoint": AiGatewayDestinationEndpointUpdateUpdate.nullish(),
  "resourceIds": z.array(z.string()).nullish(),
});

const AiGatewayCustomProviderConfigurationUpdateUpdate: z.ZodType = z.object({
  "endpoint": AiGatewayDestinationEndpointUpdateUpdate.nullish(),
});

const AiGatewayGitHubAppAuthenticationUpdate: z.ZodType = z.object({
  "appId": z.string().nullish(),
  "installationId": z.string().nullish(),
  "privateKey": z.string().nullish(),
});

const AiGatewayManagedIdentityAuthenticationUpdate: z.ZodType = z.object({
  "resource": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const AiGatewaySecretHeaderUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AiGatewayModelProviderAuthenticationUpdateUpdate: z.ZodType = z.object({
  "githubApp": AiGatewayGitHubAppAuthenticationUpdate.nullish(),
  "managedIdentity": AiGatewayManagedIdentityAuthenticationUpdate.nullish(),
  "headers": z.array(AiGatewaySecretHeaderUpdateUpdate).nullish(),
});

const AiGatewayModelProviderUpdatePropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "foundry": AiGatewayFoundryProviderConfigurationUpdateUpdate.nullish(),
  "custom": AiGatewayCustomProviderConfigurationUpdateUpdate.nullish(),
  "authentication": AiGatewayModelProviderAuthenticationUpdateUpdate.nullish(),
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

const AiGatewayDestinationEndpoint = z.looseObject({
  "url": z.string().describe("Destination HTTPS or HTTP URL.").nullish(),
});

const AiGatewayFoundryProviderConfiguration = z.looseObject({
  "endpoint": AiGatewayDestinationEndpoint.describe("Foundry endpoint.")
    .nullish(),
  "resourceIds": z.array(z.string()).describe(
    "Cognitive Services account resource identifiers available to this provider.",
  ).nullish(),
});

const AiGatewayCustomProviderConfiguration = z.looseObject({
  "endpoint": AiGatewayDestinationEndpoint.describe("Provider base endpoint.")
    .nullish(),
});

const AiGatewayGitHubAppAuthentication = z.looseObject({
  "appId": z.string().describe("GitHub App identifier.").nullish(),
  "installationId": z.string().describe("GitHub App installation identifier.")
    .nullish(),
  "privateKey": z.string().meta({ sensitive: true }).describe(
    "GitHub App private key. Omitted from ordinary read responses.",
  ).nullish(),
});

const AiGatewayManagedIdentityAuthentication = z.looseObject({
  "resource": z.string().describe(
    "Target Entra resource or audience URI requested for managed identity authentication.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client ID of a user-assigned managed identity; omit for system-assigned identity.",
  ).nullish(),
});

const AiGatewaySecretHeader = z.looseObject({
  "name": z.string().describe("HTTP header name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe(
    "Secret HTTP header value. Omitted from ordinary read responses.",
  ).nullish(),
});

const AiGatewayModelProviderAuthentication = z.looseObject({
  "githubApp": AiGatewayGitHubAppAuthentication.describe(
    "GitHub App credentials when modelProviderType is GitHub.",
  ).nullish(),
  "managedIdentity": AiGatewayManagedIdentityAuthentication.describe(
    "Managed identity configuration when modelProviderType is Foundry.",
  ).nullish(),
  "headers": z.array(AiGatewaySecretHeader).describe(
    "Secret HTTP headers injected when calling the model provider.",
  ).nullish(),
});

const AiGatewayModelProviderProperties = z.looseObject({
  "modelProviderType": z.string().describe(
    "Model provider type. This value cannot be changed after creation.",
  ).nullish(),
  "displayName": z.string().describe("Display name of the model provider.")
    .nullish(),
  "description": z.string().describe("Description of the model provider.")
    .nullish(),
  "foundry": AiGatewayFoundryProviderConfiguration.describe(
    "Foundry configuration. Required when modelProviderType is Foundry.",
  ).nullish(),
  "custom": AiGatewayCustomProviderConfiguration.describe(
    "Custom provider configuration. Required when modelProviderType is Custom.",
  ).nullish(),
  "authentication": AiGatewayModelProviderAuthentication.describe(
    "Outbound authentication configuration.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const AiGatewayModelProviderResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the AiGatewayModelProviderResource")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AiGatewayModelProviderProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AiGatewayModelProviderPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AiGatewayModelProviderUpdatePropertiesUpdate.nullish(),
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
  "aiGatewayName": z.string().describe("Path parameter aiGatewayName.")
    .optional(),
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the aigateway-workspace-model-provider (path parameter modelProviderName).",
  ).optional(),
  "properties": z.object({
    "modelProviderType": z.string().describe(
      "Model provider type. This value cannot be changed after creation. Known values: Foundry, Custom, GitHub. Set at create; cannot change.",
    ).nullish(),
    "displayName": z.string().describe("Display name of the model provider.")
      .nullish(),
    "description": z.string().describe("Description of the model provider.")
      .nullish(),
    "foundry": z.object({
      "endpoint": z.object({
        "url": z.string().describe("Destination HTTPS or HTTP URL.").nullish(),
      }).describe("Foundry endpoint.").nullish(),
      "resourceIds": z.array(z.string()).describe(
        "Cognitive Services account resource identifiers available to this provider.",
      ).nullish(),
    }).describe(
      "Foundry configuration. Required when modelProviderType is Foundry.",
    ).nullish(),
    "custom": z.object({
      "endpoint": z.object({
        "url": z.string().describe("Destination HTTPS or HTTP URL.").nullish(),
      }).describe("Provider base endpoint.").nullish(),
    }).describe(
      "Custom provider configuration. Required when modelProviderType is Custom.",
    ).nullish(),
    "authentication": z.object({
      "githubApp": AiGatewayGitHubAppAuthenticationInput.describe(
        "GitHub App credentials when modelProviderType is GitHub.",
      ).nullish(),
      "managedIdentity": AiGatewayManagedIdentityAuthenticationInput.describe(
        "Managed identity configuration when modelProviderType is Foundry.",
      ).nullish(),
      "headers": z.union([
        z.array(AiGatewaySecretHeaderInput),
        z.array(AiGatewaySecretHeaderUpdateInput),
      ]).describe(
        "Secret HTTP headers injected when calling the model provider.",
      ).nullish(),
    }).describe("Outbound authentication configuration.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/aigateways/workspaces/modelProviders. Registered at `@swamp/azure/apimanagement/aigateway-workspace-model-provider`. */
export const model = {
  type: "@swamp/azure/apimanagement/aigateway-workspace-model-provider",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ApiManagement/aigateways/workspaces/modelProviders as last read from Azure",
      schema: AiGatewayModelProviderResource,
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
        "A aigateway-workspace-model-provider found by list, named from its ARM ID",
      schema: AiGatewayModelProviderResource,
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
        "Create the aigateway-workspace-model-provider, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the resource. Required for an update.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow creating a new resource, but prevent updating an existing resource.",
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
      description: "Get a AiGatewayModelProviderResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the aigateway-workspace-model-provider is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a AiGatewayModelProviderResource",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The If-Match header that makes a request conditional.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a AiGatewayModelProviderResource",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The If-Match header that makes a request conditional.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List aigateway-workspace-model-provider resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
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
      description:
        "Returns the stored model-provider authentication configuration, including secret values.",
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
