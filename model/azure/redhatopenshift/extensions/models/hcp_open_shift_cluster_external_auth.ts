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

// Auto-generated extension model for @swamp/azure/redhatopenshift/hcp-open-shift-cluster-external-auth
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RedHatOpenShift/hcpOpenShiftClusters/externalAuths.
 *
 * ExternalAuth resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/externalAuths/{externalAuthName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-06-30-preview",
      "2025-12-23-preview",
      "2024-06-10-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/externalAuths/{externalAuthName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-06-30-preview",
      "2025-12-23-preview",
      "2024-06-10-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/externalAuths/{externalAuthName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-06-30-preview",
      "2025-12-23-preview",
      "2024-06-10-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/externalAuths/{externalAuthName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-06-30-preview",
      "2025-12-23-preview",
      "2024-06-10-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/externalAuths",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-06-30-preview",
      "2025-12-23-preview",
      "2024-06-10-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RedHatOpenShift",
    "resourceType": "hcpOpenShiftClusters/externalAuths",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/hcpOpenShiftClusters/{hcpOpenShiftClusterName}/externalAuths/{externalAuthName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hcpOpenShiftClusterName": "hcpOpenShiftClusterName",
      "externalAuthName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-06-30-preview",
      "2025-12-23-preview",
      "2024-06-10-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const TokenIssuerProfileInput = z.object({
  "url": z.string().describe(
    "This configures the URL used to issue tokens by the identity provider.\nThe Kubernetes API server determines how authentication tokens should be handled\nby matching the 'iss' claim in the JWT to the issuerURL of configured identity providers.\n\nissuerURL must use the 'https' scheme.",
  ),
  "audiences": z.array(z.string()).describe(
    "This configures the acceptable audiences for JWT tokens issued by the identity provider.\nAt least one of the entries must match the 'aud' claim in the JWT token.\n\nAudiences must contain at least one entry and must not exceed ten entries.",
  ),
  "ca": z.string().describe(
    "The issuer of the token.\n\nCertificate bundle to use to validate server certificates for the configured URL.\nIt must be PEM encoded and when not specified, the system trust is used.",
  ).nullish(),
});

const ExternalAuthClientComponentProfileInput = z.object({
  "name": z.string().describe(
    "The name of the external auth client\n\nThis specifies the name of the platform component being configured to use\nthe identity provider as an authentication mode.\nIt is used in combination with namespace as a unique identifier.",
  ),
  "authClientNamespace": z.string().describe(
    "The namespace of the external Auth client\nThis specifies the namespace in which the platform component being configured\nto use the identity provider as an authentication mode is running.\n\nIt is used in combination with name as a unique identifier.",
  ),
});

const ExternalAuthClientProfileInput = z.object({
  "component": ExternalAuthClientComponentProfileInput.describe(
    "External Auth client component",
  ),
  "clientId": z.string().describe(
    "External Auth client id\nThe clientId must appear in the audience field of the TokenIssuerProfile.",
  ),
  "extraScopes": z.array(z.string()).describe(
    "external auth client scopes\n\nThis is useful if you have configured claim mappings that requires specific\nscopes to be requested beyond the standard OIDC scopes.\nWhen omitted, no additional scopes are requested.",
  ).nullish(),
  "type": z.string().describe(
    "Determines the OIDC provider client type. Known values: Confidential, Public.",
  ),
});

const UsernameClaimProfileInput = z.object({
  "claim": z.string().describe("Claim name of the external profile"),
  "prefix": z.string().describe(
    "Prefix for the claim external profile.\nMust be set when the prefixPolicy field is set to 'Prefix' and must be unset\notherwise.",
  ).nullish(),
  "prefixPolicy": z.string().describe(
    "Prefix policy is an optional field that configures how a prefix should be\napplied to the value of the JWT claim specified in the 'claim' field.\n\nAllowed values are 'Prefix', 'NoPrefix', and 'None'. If not specified, the\ndefault policy is 'None'.\n\nWhen set to 'Prefix', the value specified in the prefix field will be\nprepended to the value of the JWT claim.\nThe prefix field must be set when prefixPolicy is 'Prefix'.\n\nWhen set to 'NoPrefix', no prefix will be prepended to the value\nof the JWT claim.\n\nWhen set to 'None', this means no opinion and the platform is left to choose\nany prefixes that are applied which is subject to change over time.\nCurrently, the platform prepends `{issuerURL}#` to the value of the JWT claim\nwhen the claim is not 'email'.\nAs an example, consider the following scenario:\n`prefix` is unset, `issuerURL` is set to `https://myoidc.tld`,\nthe JWT claims include \"username\":\"userA\" and \"email\":\"userA Known values: None, Prefix, NoPrefix.",
  ).nullish(),
});

const GroupClaimProfileInput = z.object({
  "claim": z.string().describe("Claim name of the external profile"),
  "prefix": z.string().describe(
    'Prefix for the claim external profile.\nIf this is specified, prefixPolicy will be set to "Prefix" by default.',
  ).nullish(),
});

const TokenClaimMappingsProfileInput = z.object({
  "username": UsernameClaimProfileInput.describe(
    "The claim mappings username.",
  ),
  "groups": GroupClaimProfileInput.describe("The claim mappings groups.")
    .nullish(),
});

const TokenRequiredClaimInput = z.object({
  "claim": z.string().describe(
    "Claim name for the validation profile\nclaim is a required field that configures the name of the required claim.",
  ),
  "requiredValue": z.string().describe(
    "Required value\nrequiredValue is a required field that configures the value that 'claim' must\nhave when taken from the incoming JWT claims.\nIf the value in the JWT claims does not match, the token\nwill be rejected for authentication.",
  ),
});

const TokenClaimValidationRuleInput = z.object({
  "type": z.string().describe(
    'This configures the type of the validation rule.\nIt defaults to "RequiredClaim" Known values: RequiredClaim.',
  ).nullish(),
  "requiredClaim": TokenRequiredClaimInput.describe(
    "The required claim rule to be applied.",
  ).nullish(),
});

const ExternalAuthClaimProfileInput = z.object({
  "mappings": TokenClaimMappingsProfileInput.describe("The claim mappings."),
  "validationRules": z.array(TokenClaimValidationRuleInput).describe(
    "The claim validation rules.",
  ).nullish(),
});

const ExternalAuthPropertiesInput = z.object({
  "issuer": TokenIssuerProfileInput.describe("Token Issuer profile"),
  "clients": z.array(ExternalAuthClientProfileInput).describe(
    "External Auth OIDC clients\nThere must not be more than 20 entries and entries must have unique namespace/name pairs.",
  ).nullish(),
  "claim": ExternalAuthClaimProfileInput.describe(
    "External Auth claim\nThis configures how claims are validated and applied.",
  ),
});

const TokenIssuerProfileCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "audiences": z.array(z.string()).nullish(),
  "ca": z.string().nullish(),
});

const ExternalAuthClientComponentProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "authClientNamespace": z.string().nullish(),
});

const ExternalAuthClientProfileCreate: z.ZodType = z.object({
  "component": ExternalAuthClientComponentProfileCreate.nullish(),
  "clientId": z.string().nullish(),
  "extraScopes": z.array(z.string()).nullish(),
  "type": z.string().nullish(),
});

const UsernameClaimProfileCreate: z.ZodType = z.object({
  "claim": z.string().nullish(),
  "prefix": z.string().nullish(),
  "prefixPolicy": z.string().nullish(),
});

const GroupClaimProfileCreate: z.ZodType = z.object({
  "claim": z.string().nullish(),
  "prefix": z.string().nullish(),
});

const TokenClaimMappingsProfileCreate: z.ZodType = z.object({
  "username": UsernameClaimProfileCreate.nullish(),
  "groups": GroupClaimProfileCreate.nullish(),
});

const TokenRequiredClaimCreate: z.ZodType = z.object({
  "claim": z.string().nullish(),
  "requiredValue": z.string().nullish(),
});

const TokenClaimValidationRuleCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "requiredClaim": TokenRequiredClaimCreate.nullish(),
});

const ExternalAuthClaimProfileCreate: z.ZodType = z.object({
  "mappings": TokenClaimMappingsProfileCreate.nullish(),
  "validationRules": z.array(TokenClaimValidationRuleCreate).nullish(),
});

const ExternalAuthPropertiesCreate: z.ZodType = z.object({
  "issuer": TokenIssuerProfileCreate.nullish(),
  "clients": z.array(ExternalAuthClientProfileCreate).nullish(),
  "claim": ExternalAuthClaimProfileCreate.nullish(),
});

const TokenIssuerProfileUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "audiences": z.array(z.string()).nullish(),
  "ca": z.string().nullish(),
});

const ExternalAuthClientComponentProfileUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "authClientNamespace": z.string().nullish(),
});

const ExternalAuthClientProfileUpdate: z.ZodType = z.object({
  "component": ExternalAuthClientComponentProfileUpdate.nullish(),
  "clientId": z.string().nullish(),
  "extraScopes": z.array(z.string()).nullish(),
  "type": z.string().nullish(),
});

const UsernameClaimProfileUpdate: z.ZodType = z.object({
  "claim": z.string().nullish(),
  "prefix": z.string().nullish(),
  "prefixPolicy": z.string().nullish(),
});

const GroupClaimProfileUpdate: z.ZodType = z.object({
  "claim": z.string().nullish(),
  "prefix": z.string().nullish(),
});

const TokenClaimMappingsProfileUpdate: z.ZodType = z.object({
  "username": UsernameClaimProfileUpdate.nullish(),
  "groups": GroupClaimProfileUpdate.nullish(),
});

const TokenRequiredClaimUpdate: z.ZodType = z.object({
  "claim": z.string().nullish(),
  "requiredValue": z.string().nullish(),
});

const TokenClaimValidationRuleUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "requiredClaim": TokenRequiredClaimUpdate.nullish(),
});

const ExternalAuthClaimProfileUpdate: z.ZodType = z.object({
  "mappings": TokenClaimMappingsProfileUpdate.nullish(),
  "validationRules": z.array(TokenClaimValidationRuleUpdate).nullish(),
});

const ExternalAuthPropertiesUpdate: z.ZodType = z.object({
  "issuer": TokenIssuerProfileUpdate.nullish(),
  "clients": z.array(ExternalAuthClientProfileUpdate).nullish(),
  "claim": ExternalAuthClaimProfileUpdate.nullish(),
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

const ExternalAuthCondition = z.looseObject({
  "type": z.string().describe(
    "This is a PascalCase (or in foo.example.com/PascalCase) code to represent the type of condition.",
  ).nullish(),
  "status": z.string().describe("The status of the condition.").nullish(),
  "lastTransitionTime": z.string().describe(
    "The last time the condition transitioned from one status to another.",
  ).nullish(),
  "reason": z.string().describe(
    "This contains a programmatic identifier indicating the reason for the condition's last transition.",
  ).nullish(),
  "message": z.string().describe(
    "This is a human readable message indicating details about the transition.\nThis may be an empty string.",
  ).nullish(),
});

const Condition = z.looseObject({
  "type": z.string().describe(
    "Type of the condition.\nThis is a PascalCase identifier representing the type of the condition.",
  ).nullish(),
  "status": z.string().describe("The status of the condition.").nullish(),
  "lastTransitionTime": z.string().describe(
    "The last time the condition transitioned from one status to another.",
  ).nullish(),
  "reason": z.string().describe(
    "A programmatic identifier indicating the reason for the condition's last transition.\nThis value should be a CamelCase string.",
  ).nullish(),
  "message": z.string().describe(
    "A human readable message indicating details about the transition.\nThis may be an empty string.",
  ).nullish(),
});

const ExternalAuthResourceStatus = z.looseObject({
  "conditions": z.array(Condition).describe("The conditions on the resource")
    .nullish(),
});

const TokenIssuerProfile = z.looseObject({
  "url": z.string().describe(
    "This configures the URL used to issue tokens by the identity provider.\nThe Kubernetes API server determines how authentication tokens should be handled\nby matching the 'iss' claim in the JWT to the issuerURL of configured identity providers.\n\nissuerURL must use the 'https' scheme.",
  ).nullish(),
  "audiences": z.array(z.string()).describe(
    "This configures the acceptable audiences for JWT tokens issued by the identity provider.\nAt least one of the entries must match the 'aud' claim in the JWT token.\n\nAudiences must contain at least one entry and must not exceed ten entries.",
  ).nullish(),
  "ca": z.string().describe(
    "The issuer of the token.\n\nCertificate bundle to use to validate server certificates for the configured URL.\nIt must be PEM encoded and when not specified, the system trust is used.",
  ).nullish(),
});

const ExternalAuthClientComponentProfile = z.looseObject({
  "name": z.string().describe(
    "The name of the external auth client\n\nThis specifies the name of the platform component being configured to use\nthe identity provider as an authentication mode.\nIt is used in combination with namespace as a unique identifier.",
  ).nullish(),
  "authClientNamespace": z.string().describe(
    "The namespace of the external Auth client\nThis specifies the namespace in which the platform component being configured\nto use the identity provider as an authentication mode is running.\n\nIt is used in combination with name as a unique identifier.",
  ).nullish(),
});

const ExternalAuthClientProfile = z.looseObject({
  "component": ExternalAuthClientComponentProfile.describe(
    "External Auth client component",
  ).nullish(),
  "clientId": z.string().describe(
    "External Auth client id\nThe clientId must appear in the audience field of the TokenIssuerProfile.",
  ).nullish(),
  "extraScopes": z.array(z.string()).describe(
    "external auth client scopes\n\nThis is useful if you have configured claim mappings that requires specific\nscopes to be requested beyond the standard OIDC scopes.\nWhen omitted, no additional scopes are requested.",
  ).nullish(),
  "type": z.string().describe("Determines the OIDC provider client type.")
    .nullish(),
});

const UsernameClaimProfile = z.looseObject({
  "claim": z.string().describe("Claim name of the external profile").nullish(),
  "prefix": z.string().describe(
    "Prefix for the claim external profile.\nMust be set when the prefixPolicy field is set to 'Prefix' and must be unset\notherwise.",
  ).nullish(),
  "prefixPolicy": z.string().describe(
    "Prefix policy is an optional field that configures how a prefix should be\napplied to the value of the JWT claim specified in the 'claim' field.\n\nAllowed values are 'Prefix', 'NoPrefix', and 'None'. If not specified, the\ndefault policy is 'None'.\n\nWhen set to 'Prefix', the value specified in the prefix field will be\nprepended to the value of the JWT claim.\nThe prefix field must be set when prefixPolicy is 'Prefix'.\n\nWhen set to 'NoPrefix', no prefix will be prepended to the value\nof the JWT claim.\n\nWhen set to 'None', this means no opinion and the platform is left to choose\nany prefixes that are applied which is subject to change over time.\nCurrently, the platform prepends `{issuerURL}#` to the value of the JWT claim\nwhen the claim is not 'email'.\nAs an example, consider the following scenario:\n`prefix` is unset, `issuerURL` is set to `https://myoidc.tld`,\nthe JWT claims include \"username\":\"userA\" and \"email\":\"userA",
  ).nullish(),
});

const GroupClaimProfile = z.looseObject({
  "claim": z.string().describe("Claim name of the external profile").nullish(),
  "prefix": z.string().describe(
    'Prefix for the claim external profile.\nIf this is specified, prefixPolicy will be set to "Prefix" by default.',
  ).nullish(),
});

const TokenClaimMappingsProfile = z.looseObject({
  "username": UsernameClaimProfile.describe("The claim mappings username.")
    .nullish(),
  "groups": GroupClaimProfile.describe("The claim mappings groups.").nullish(),
});

const TokenRequiredClaim = z.looseObject({
  "claim": z.string().describe(
    "Claim name for the validation profile\nclaim is a required field that configures the name of the required claim.",
  ).nullish(),
  "requiredValue": z.string().describe(
    "Required value\nrequiredValue is a required field that configures the value that 'claim' must\nhave when taken from the incoming JWT claims.\nIf the value in the JWT claims does not match, the token\nwill be rejected for authentication.",
  ).nullish(),
});

const TokenClaimValidationRule = z.looseObject({
  "type": z.string().describe(
    'This configures the type of the validation rule.\nIt defaults to "RequiredClaim"',
  ).nullish(),
  "requiredClaim": TokenRequiredClaim.describe(
    "The required claim rule to be applied.",
  ).nullish(),
});

const ExternalAuthClaimProfile = z.looseObject({
  "mappings": TokenClaimMappingsProfile.describe("The claim mappings.")
    .nullish(),
  "validationRules": z.array(TokenClaimValidationRule).describe(
    "The claim validation rules.",
  ).nullish(),
});

const ExternalAuthProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.union([
      z.string(),
      z.string(),
      z.literal("Accepted"),
      z.literal("Deleting"),
      z.literal("Provisioning"),
      z.literal("Updating"),
    ]),
    z.literal("AwaitingSecret"),
  ]).describe("Provisioning state").nullish(),
  "condition": ExternalAuthCondition.describe(
    "An observation of the current state with additional information.",
  ).nullish(),
  "status": ExternalAuthResourceStatus.describe(
    "Status of the external auth resource",
  ).nullish(),
  "issuer": TokenIssuerProfile.describe("Token Issuer profile").nullish(),
  "clients": z.array(ExternalAuthClientProfile).describe(
    "External Auth OIDC clients\nThere must not be more than 20 entries and entries must have unique namespace/name pairs.",
  ).nullish(),
  "claim": ExternalAuthClaimProfile.describe(
    "External Auth claim\nThis configures how claims are validated and applied.",
  ).nullish(),
});

const ExternalAuth = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ExternalAuth").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ExternalAuthProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ExternalAuthPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ExternalAuthPropertiesUpdate.nullish(),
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
  "hcpOpenShiftClusterName": z.string().describe(
    "Path parameter hcpOpenShiftClusterName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the hcp-open-shift-cluster-external-auth (path parameter externalAuthName).",
  ).optional(),
  "properties": ExternalAuthPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.RedHatOpenShift/hcpOpenShiftClusters/externalAuths. Registered at `@swamp/azure/redhatopenshift/hcp-open-shift-cluster-external-auth`. */
export const model = {
  type: "@swamp/azure/redhatopenshift/hcp-open-shift-cluster-external-auth",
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
        "Microsoft.RedHatOpenShift/hcpOpenShiftClusters/externalAuths as last read from Azure",
      schema: ExternalAuth,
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
        "A hcp-open-shift-cluster-external-auth found by list, named from its ARM ID",
      schema: ExternalAuth,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hcp-open-shift-cluster-external-auth, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ExternalAuth",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hcp-open-shift-cluster-external-auth is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ExternalAuth",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ExternalAuth",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hcp-open-shift-cluster-external-auth resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
