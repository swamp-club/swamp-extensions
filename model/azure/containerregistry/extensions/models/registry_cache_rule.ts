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

// Auto-generated extension model for @swamp/azure/containerregistry/registry-cache-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerRegistry/registries/cacheRules.
 *
 * An object that represents a cache rule for a container registry.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/cacheRules/{cacheRuleName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/cacheRules/{cacheRuleName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/cacheRules/{cacheRuleName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/cacheRules/{cacheRuleName}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/cacheRules",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerRegistry",
    "resourceType": "registries/cacheRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/cacheRules/{cacheRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "registryName": "registryName",
      "cacheRuleName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-01",
        null,
      ],
      [
        "properties",
        "2023-07-01",
        null,
      ],
      [
        "properties.credentialSetResourceId",
        "2023-07-01",
        null,
      ],
      [
        "properties.additionalAuthenticationProperties",
        "2026-11-01",
        null,
      ],
      [
        "properties.additionalAuthenticationProperties.authenticationType",
        "2025-11-01",
        null,
      ],
      [
        "properties.sourceRepository",
        "2023-07-01",
        null,
      ],
      [
        "properties.targetRepository",
        "2023-07-01",
        null,
      ],
      [
        "identity",
        "2026-11-01",
        null,
      ],
      [
        "identity.type",
        "2025-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UserIdentityPropertiesInput = z.object({});

const IdentityPropertiesInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity\ndictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\nproviders/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const GarAuthenticationPropertiesCreate: z.ZodType = z.object({
  "authenticationType": z.literal("GoogleArtifactRegistry"),
  "projectNumber": z.string().nullish(),
  "workloadIdentityPool": z.string().nullish(),
  "workloadIdentityProvider": z.string().nullish(),
});

const EcrAuthenticationPropertiesCreate: z.ZodType = z.object({
  "authenticationType": z.literal("AwsElasticContainerRegistry"),
  "accountNumber": z.string().nullish(),
  "region": z.string().nullish(),
  "roleName": z.string().nullish(),
  "rolePath": z.string().nullish(),
});

const EntraFederatedIdentityCredentialAuthenticationPropertiesCreate:
  z.ZodType = z.object({
    "authenticationType": z.literal("EntraFederatedIdentityCredential"),
    "sourceTenantId": z.string().nullish(),
    "federatedApplicationClientId": z.string().nullish(),
  });

const AdditionalAuthenticationPropertiesCreate: z.ZodType = z.union([
  GarAuthenticationPropertiesCreate,
  EcrAuthenticationPropertiesCreate,
  EntraFederatedIdentityCredentialAuthenticationPropertiesCreate,
  z.object({
    "authenticationType": z.string().nullish(),
  }),
]);

const CacheRulePropertiesCreate: z.ZodType = z.object({
  "credentialSetResourceId": z.string().nullish(),
  "additionalAuthenticationProperties": AdditionalAuthenticationPropertiesCreate
    .nullish(),
  "sourceRepository": z.string().nullish(),
  "targetRepository": z.string().nullish(),
});

const UserIdentityPropertiesCreate: z.ZodType = z.object({});

const IdentityPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesCreate.nullable(),
  ).nullish(),
});

const GarAuthenticationUpdatePropertiesUpdate: z.ZodType = z.object({
  "authenticationType": z.literal("GoogleArtifactRegistry"),
  "projectNumber": z.string().nullish(),
  "workloadIdentityPool": z.string().nullish(),
  "workloadIdentityProvider": z.string().nullish(),
});

const EcrAuthenticationUpdatePropertiesUpdate: z.ZodType = z.object({
  "authenticationType": z.literal("AwsElasticContainerRegistry"),
  "accountNumber": z.string().nullish(),
  "region": z.string().nullish(),
  "roleName": z.string().nullish(),
  "rolePath": z.string().nullish(),
});

const EntraFederatedIdentityCredentialAuthenticationUpdatePropertiesUpdate:
  z.ZodType = z.object({
    "authenticationType": z.literal("EntraFederatedIdentityCredential"),
    "sourceTenantId": z.string().nullish(),
    "federatedApplicationClientId": z.string().nullish(),
  });

const AdditionalAuthenticationUpdatePropertiesUpdate: z.ZodType = z.union([
  GarAuthenticationUpdatePropertiesUpdate,
  EcrAuthenticationUpdatePropertiesUpdate,
  EntraFederatedIdentityCredentialAuthenticationUpdatePropertiesUpdate,
  z.object({
    "authenticationType": z.string().nullish(),
  }),
]);

const CacheRuleUpdatePropertiesUpdate: z.ZodType = z.object({
  "credentialSetResourceId": z.string().nullish(),
  "additionalAuthenticationProperties":
    AdditionalAuthenticationUpdatePropertiesUpdate.nullish(),
});

const UserIdentityPropertiesUpdate: z.ZodType = z.object({});

const IdentityPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesUpdate.nullable(),
  ).nullish(),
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

const AdditionalAuthenticationProperties = z.looseObject({
  "authenticationType": z.string().describe(
    "Authentication type discriminator. The authentication type cannot change once configured.",
  ).nullish(),
});

const CacheRuleProperties = z.looseObject({
  "credentialSetResourceId": z.string().describe(
    "The ARM resource ID of the credential store which is associated with the cache rule.",
  ).nullish(),
  "additionalAuthenticationProperties": AdditionalAuthenticationProperties
    .describe(
      "Authentication configuration used by the cache rule to access the upstream source repository.",
    ).nullish(),
  "sourceRepository": z.string().describe(
    "Source repository pulled from upstream.",
  ).nullish(),
  "targetRepository": z.string().describe(
    "Target repository specified in docker pull command.\nEg: docker pull myregistry.azurecr.io/{targetRepository}:{tag}",
  ).nullish(),
  "creationDate": z.string().describe("The creation date of the cache rule.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const UserIdentityProperties = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const IdentityProperties = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityProperties.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity\ndictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\nproviders/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const CacheRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cache rule.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CacheRuleProperties.describe(
    "The properties of the cache rule.",
  ).nullish(),
  "identity": IdentityProperties.describe("The identity of the cache rule.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CacheRulePropertiesCreate.nullish(),
  "identity": IdentityPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": CacheRuleUpdatePropertiesUpdate.nullish(),
  "identity": IdentityPropertiesUpdate.nullish(),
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
    "Name of the registry-cache-rule (path parameter cacheRuleName).",
  ).optional(),
  "properties": z.object({
    "credentialSetResourceId": z.string().describe(
      "The ARM resource ID of the credential store which is associated with the cache rule.",
    ).nullish(),
    "additionalAuthenticationProperties": z.looseObject({
      "authenticationType": z.union([
        z.string(),
        z.literal("GoogleArtifactRegistry"),
        z.literal("AwsElasticContainerRegistry"),
        z.literal("EntraFederatedIdentityCredential"),
      ]).describe(
        "Authentication type discriminator. The authentication type cannot change once configured. Known values: GoogleArtifactRegistry, AwsElasticContainerRegistry, EntraFederatedIdentityCredential.",
      ).nullish(),
      "projectNumber": z.string().describe(
        "The Google Cloud Platform project that is configured for authentication\nPermissions should be granted to principal://iam.googleapis.com/projects/{ProjectNumber}/locations/global/workloadIdentityPools/{WorkloadIdentityPool}/providers/{WorkloadIdentityProvider}/subject/{ManagedIdentityPrincipal}",
      ).nullish(),
      "workloadIdentityPool": z.string().describe(
        "The Google Cloud platform workload identity pool used for authentication.",
      ).nullish(),
      "workloadIdentityProvider": z.string().describe(
        "The Google Cloud Platform workload identity provider used for authentication.",
      ).nullish(),
      "accountNumber": z.string().describe(
        "The AWS account that owns the IAM role used for authentication.\nThe IAM role is assumed via AWS Security Token Service (STS) when exchanging a\nfederated Entra access token for an ECR access token. The full IAM role ARN is\nderived from `accountNumber`, `rolePath`, and `roleName` as\n`arn:aws:iam::{accountNumber}:role{rolePath}{roleName}` (the initial path defaults to `/`).",
      ).nullish(),
      "region": z.string().describe(
        "The AWS region of the upstream Elastic Container Registry (e.g. `us-west-2`).\nOnly commercial AWS regions are supported; the GovCloud (`us-gov-*`), China\n(`cn-*`), and Secret/Top Secret ISO (`us-iso*`) partitions are rejected. The\npattern stays forward-compatible for new commercial regions without requiring a\ncontract change.",
      ).nullish(),
      "roleName": z.string().describe(
        "The name of the AWS IAM role assumed for authentication.\nThis is the role name only, not the full ARN; the IAM path is supplied separately\nvia `rolePath`, so '/' is not permitted here.",
      ).nullish(),
      "rolePath": z.string().describe(
        "Optional IAM path of the role (for example `/team/` or `/division/team/`). The value\nmust be supplied in canonical form with a leading and trailing '/'; it is validated\nas-is and is never normalized. A non-root path must contain at least one character\nbetween the surrounding slashes. When authentication is first configured, an omitted\npath defaults to the root (`/`). When updating an existing authentication configuration,\nan omitted path retains its current value.",
      ).nullish(),
      "sourceTenantId": z.string().describe(
        "The upstream tenant that issues the token for `federatedApplicationClientId` and contains\nthe application's enterprise application (service principal).",
      ).nullish(),
      "federatedApplicationClientId": z.string().describe(
        "The client ID of the multi-tenant application. Its application registration and\nfederated identity credential must be in the cache rule managed identity's home tenant.\nThe credential's subject is the managed identity's principal/object ID, not its client ID.\nIts enterprise application (service principal) must exist in `sourceTenantId`.",
      ).nullish(),
    }).describe(
      "Authentication configuration used by the cache rule to access the upstream source repository.",
    ).nullish(),
    "sourceRepository": z.string().describe(
      "Source repository pulled from upstream.",
    ).nullish(),
    "targetRepository": z.string().describe(
      "Target repository specified in docker pull command.\nEg: docker pull myregistry.azurecr.io/{targetRepository}:{tag}",
    ).nullish(),
  }).describe("The properties of the cache rule.").nullish(),
  "identity": IdentityPropertiesInput.describe(
    "The identity of the cache rule.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerRegistry/registries/cacheRules. Registered at `@swamp/azure/containerregistry/registry-cache-rule`. */
export const model = {
  type: "@swamp/azure/containerregistry/registry-cache-rule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, registryName, name, properties, identity",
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
        "Microsoft.ContainerRegistry/registries/cacheRules as last read from Azure",
      schema: CacheRule,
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
      description: "A registry-cache-rule found by list, named from its ARM ID",
      schema: CacheRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the registry-cache-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the properties of the specified cache rule resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registry-cache-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a cache rule for a container registry with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a cache rule resource from a container registry.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List registry-cache-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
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
