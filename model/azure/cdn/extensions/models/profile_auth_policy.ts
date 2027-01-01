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

// Auto-generated extension model for @swamp/azure/cdn/profile-auth-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles/authPolicies.
 *
 * Gets an existing authorization policy within a profile.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/authPolicies/{authPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/authPolicies/{authPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/authPolicies/{authPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/authPolicies/{authPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
    ],
  },
  "list:listByProfile": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/authPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles/authPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/authPolicies/{authPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "authPolicyName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AuthPolicyConfigInput = z.looseObject({
  "identityProvider": z.string().describe(
    "Identity provider used by the authorization configuration. Known values: EntraID.",
  ),
});

const AuthPolicyDomainReferenceInput = z.object({
  "id": z.string().describe(
    "Resource ID of the custom domain or Azure Front Door endpoint.",
  ),
});

const AuthPolicyRouteReferenceInput = z.object({
  "id": z.string().describe("Resource ID of the Azure Front Door route."),
});

const AuthPolicyAssociationInput = z.object({
  "isProfileLevel": z.boolean().describe(
    "Indicates whether the policy is associated at the profile level. When omitted during creation, the service defaults this value to false.",
  ).nullish(),
  "domains": z.array(AuthPolicyDomainReferenceInput).describe(
    "Domains associated with the authorization policy.",
  ).nullish(),
  "routes": z.array(AuthPolicyRouteReferenceInput).describe(
    "Routes associated with the authorization policy.",
  ).nullish(),
});

const AuthPolicyEntraIDConfigCreate: z.ZodType = z.looseObject({
  "identityProvider": z.literal("EntraID"),
  "issuer": z.string().nullish(),
  "audiences": z.array(z.string()).nullish(),
  "authLocation": z.string().nullish(),
  "authLocationSelector": z.string().nullish(),
});

const AuthPolicyConfigCreate: z.ZodType = z.union([
  AuthPolicyEntraIDConfigCreate,
  z.object({
    "identityProvider": z.string().nullish(),
  }),
]);

const AuthPolicyDomainReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AuthPolicyRouteReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AuthPolicyAssociationCreate: z.ZodType = z.object({
  "isProfileLevel": z.boolean().nullish(),
  "domains": z.array(AuthPolicyDomainReferenceCreate).nullish(),
  "routes": z.array(AuthPolicyRouteReferenceCreate).nullish(),
});

const AuthPolicyPropertiesCreate: z.ZodType = z.object({
  "authConfigs": z.array(AuthPolicyConfigCreate).nullish(),
  "associations": AuthPolicyAssociationCreate.nullish(),
  "action": z.string().nullish(),
  "forwardTokenToOrigin": z.boolean().nullish(),
});

const AuthPolicyEntraIDConfigUpdate: z.ZodType = z.looseObject({
  "identityProvider": z.literal("EntraID"),
  "issuer": z.string().nullish(),
  "audiences": z.array(z.string()).nullish(),
  "authLocation": z.string().nullish(),
  "authLocationSelector": z.string().nullish(),
});

const AuthPolicyConfigUpdate: z.ZodType = z.union([
  AuthPolicyEntraIDConfigUpdate,
  z.object({
    "identityProvider": z.string().nullish(),
  }),
]);

const AuthPolicyDomainReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AuthPolicyRouteReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AuthPolicyAssociationUpdate: z.ZodType = z.object({
  "isProfileLevel": z.boolean().nullish(),
  "domains": z.array(AuthPolicyDomainReferenceUpdate).nullish(),
  "routes": z.array(AuthPolicyRouteReferenceUpdate).nullish(),
});

const AuthPolicyUpdatePropertiesParametersUpdate: z.ZodType = z.object({
  "authConfigs": z.array(AuthPolicyConfigUpdate).nullish(),
  "associations": AuthPolicyAssociationUpdate.nullish(),
  "action": z.string().nullish(),
  "forwardTokenToOrigin": z.boolean().nullish(),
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

const AuthPolicyConfig = z.looseObject({
  "identityProvider": z.string().describe(
    "Identity provider used by the authorization configuration.",
  ).nullish(),
});

const AuthPolicyDomainReference = z.looseObject({
  "id": z.string().describe(
    "Resource ID of the custom domain or Azure Front Door endpoint.",
  ).nullish(),
  "isActive": z.boolean().describe(
    "Whether the resource is active or inactive.",
  ).nullish(),
});

const AuthPolicyRouteReference = z.looseObject({
  "id": z.string().describe("Resource ID of the Azure Front Door route.")
    .nullish(),
});

const AuthPolicyAssociation = z.looseObject({
  "isProfileLevel": z.boolean().describe(
    "Indicates whether the policy is associated at the profile level. When omitted during creation, the service defaults this value to false.",
  ).nullish(),
  "domains": z.array(AuthPolicyDomainReference).describe(
    "Domains associated with the authorization policy.",
  ).nullish(),
  "routes": z.array(AuthPolicyRouteReference).describe(
    "Routes associated with the authorization policy.",
  ).nullish(),
});

const AuthPolicyProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning status").nullish(),
  "deploymentStatus": z.string().nullish(),
  "authConfigs": z.array(AuthPolicyConfig).describe(
    "Authorization configurations for the policy.",
  ).nullish(),
  "associations": AuthPolicyAssociation.describe(
    "Resource associations for the authorization policy.",
  ).nullish(),
  "action": z.string().describe("Action to apply when authorization fails.")
    .nullish(),
  "forwardTokenToOrigin": z.boolean().describe(
    "Whether to forward the authentication token to the origin. Defaults to true.",
  ).nullish(),
});

const AuthPolicy = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AuthPolicyProperties.describe(
    "Properties required to create an authorization policy.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AuthPolicyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AuthPolicyUpdatePropertiesParametersUpdate.nullish(),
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
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "name": z.string().describe(
    "Name of the profile-auth-policy (path parameter authPolicyName).",
  ).optional(),
  "properties": z.object({
    "authConfigs": z.array(AuthPolicyConfigInput).describe(
      "Authorization configurations for the policy.",
    ).nullish(),
    "associations": AuthPolicyAssociationInput.describe(
      "Resource associations for the authorization policy.",
    ).nullish(),
    "action": z.string().describe(
      "Action to apply when authorization fails. Known values: Block, Log.",
    ).nullish(),
    "forwardTokenToOrigin": z.boolean().describe(
      "Whether to forward the authentication token to the origin. Defaults to true.",
    ).nullish(),
  }).describe("Properties required to create an authorization policy.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles/authPolicies. Registered at `@swamp/azure/cdn/profile-auth-policy`. */
export const model = {
  type: "@swamp/azure/cdn/profile-auth-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, profileName, name, properties",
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
        "Microsoft.Cdn/profiles/authPolicies as last read from Azure",
      schema: AuthPolicy,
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
      description: "A profile-auth-policy found by list, named from its ARM ID",
      schema: AuthPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the profile-auth-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an existing authorization policy within a profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile-auth-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing authorization policy within a profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing authorization policy within a profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile-auth-policy resources; each is stored as an item named from its ARM ID. Operations: listByProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByProfile"]).default("listByProfile")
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
