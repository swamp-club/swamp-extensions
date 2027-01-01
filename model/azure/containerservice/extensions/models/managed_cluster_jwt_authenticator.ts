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

// Auto-generated extension model for @swamp/azure/containerservice/managed-cluster-jwt-authenticator
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedClusters/jwtAuthenticators.
 *
 * Configuration for JWT authenticator in the managed cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/jwtAuthenticators/{jwtAuthenticatorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/jwtAuthenticators/{jwtAuthenticatorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/jwtAuthenticators/{jwtAuthenticatorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
    ],
  },
  "list:listByManagedCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/jwtAuthenticators",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedClusters/jwtAuthenticators",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/jwtAuthenticators/{jwtAuthenticatorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "jwtAuthenticatorName": "name",
    },
    "knownApiVersions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-01",
        null,
      ],
      [
        "properties",
        "2025-10-01",
        null,
      ],
      [
        "properties.issuer",
        "2025-10-01",
        null,
      ],
      [
        "properties.issuer.url",
        "2025-10-01",
        null,
      ],
      [
        "properties.issuer.audiences",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimValidationRules",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimValidationRules[].expression",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimValidationRules[].message",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimMappings",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimMappings.username",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimMappings.username.expression",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimMappings.groups",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimMappings.groups.expression",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimMappings.uid",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimMappings.uid.expression",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimMappings.extra",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimMappings.extra[].key",
        "2025-10-01",
        null,
      ],
      [
        "properties.claimMappings.extra[].valueExpression",
        "2025-10-01",
        null,
      ],
      [
        "properties.userValidationRules",
        "2025-10-01",
        null,
      ],
      [
        "properties.userValidationRules[].expression",
        "2025-10-01",
        null,
      ],
      [
        "properties.userValidationRules[].message",
        "2025-10-01",
        null,
      ],
      [
        "properties.certificateAuthorityBundle",
        "2026-10-02-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const JWTAuthenticatorIssuerInput = z.object({
  "url": z.string().describe(
    'The issuer URL. The URL must begin with the scheme https and cannot contain a query string or fragment. This must match the "iss" claim in the presented JWT, and the issuer returned from discovery.',
  ),
  "audiences": z.array(z.string()).describe(
    "The set of acceptable audiences the JWT must be issued to. At least one is required. When multiple is set, AudienceMatchPolicy is used in API Server configuration.",
  ),
});

const JWTAuthenticatorValidationRuleInput = z.object({
  "expression": z.string().describe(
    "The CEL expression used to validate the claim or attribute.",
  ),
  "message": z.string().describe("The validation error message.").nullish(),
});

const JWTAuthenticatorClaimMappingExpressionInput = z.object({
  "expression": z.string().describe(
    "The CEL expression used to access token claims.",
  ),
});

const JWTAuthenticatorExtraClaimMappingExpressionInput = z.object({
  "key": z.string().describe("The key of the extra attribute."),
  "valueExpression": z.string().describe(
    "The CEL expression used to extract the value of the extra attribute.",
  ),
});

const JWTAuthenticatorClaimMappingsInput = z.object({
  "username": JWTAuthenticatorClaimMappingExpressionInput.describe(
    "The expression to extract username attribute from the token claims.",
  ),
  "groups": JWTAuthenticatorClaimMappingExpressionInput.describe(
    "The expression to extract groups attribute from the token claims. When not provided, no groups are extracted from the token claims.",
  ).nullish(),
  "uid": JWTAuthenticatorClaimMappingExpressionInput.describe(
    "The expression to extract uid attribute from the token claims. When not provided, no uid is extracted from the token claims.",
  ).nullish(),
  "extra": z.array(JWTAuthenticatorExtraClaimMappingExpressionInput).describe(
    "The expression to extract extra attribute from the token claims. When not provided, no extra attributes are extracted from the token claims.",
  ).nullish(),
});

const JWTAuthenticatorPropertiesInput = z.object({
  "issuer": JWTAuthenticatorIssuerInput.describe(
    "The JWT OIDC issuer details.",
  ),
  "claimValidationRules": z.array(JWTAuthenticatorValidationRuleInput).describe(
    "The rules that are applied to validate token claims to authenticate users. All the expressions must evaluate to true for validation to succeed.",
  ).nullish(),
  "claimMappings": JWTAuthenticatorClaimMappingsInput.describe(
    "The mappings that define how user attributes are extracted from the token claims.",
  ),
  "userValidationRules": z.array(JWTAuthenticatorValidationRuleInput).describe(
    "The rules that are applied to the mapped user before completing authentication. All the expressions must evaluate to true for validation to succeed.",
  ).nullish(),
  "certificateAuthorityBundle": z.string().describe(
    "PEM-encoded CA certificate bundle used to validate the connection when fetching discovery information. Use this for issuer endpoints that use private certificate authorities\nor environments where TLS inspection is performed.\n\nThe bundle must contain only CERTIFICATE PEM blocks, up to 10 CA certificates, and must be no larger than 20 KB in total. Include all CA certificates needed to validate\nthe issuer endpoint's TLS certificate. Certificate revocation checking is not supported.\n\nIf provided, only these CAs are trusted instead of the well-known root CAs.\nIf not provided and the managed cluster's properties.securityProfile.customCATrustCertificates is set, those certificates will be used instead. Otherwise, only the well-known\nroot CAs are trusted.",
  ).nullish(),
});

const JWTAuthenticatorIssuerCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "audiences": z.array(z.string()).nullish(),
});

const JWTAuthenticatorValidationRuleCreate: z.ZodType = z.object({
  "expression": z.string().nullish(),
  "message": z.string().nullish(),
});

const JWTAuthenticatorClaimMappingExpressionCreate: z.ZodType = z.object({
  "expression": z.string().nullish(),
});

const JWTAuthenticatorExtraClaimMappingExpressionCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "valueExpression": z.string().nullish(),
});

const JWTAuthenticatorClaimMappingsCreate: z.ZodType = z.object({
  "username": JWTAuthenticatorClaimMappingExpressionCreate.nullish(),
  "groups": JWTAuthenticatorClaimMappingExpressionCreate.nullish(),
  "uid": JWTAuthenticatorClaimMappingExpressionCreate.nullish(),
  "extra": z.array(JWTAuthenticatorExtraClaimMappingExpressionCreate).nullish(),
});

const JWTAuthenticatorPropertiesCreate: z.ZodType = z.object({
  "issuer": JWTAuthenticatorIssuerCreate.nullish(),
  "claimValidationRules": z.array(JWTAuthenticatorValidationRuleCreate)
    .nullish(),
  "claimMappings": JWTAuthenticatorClaimMappingsCreate.nullish(),
  "userValidationRules": z.array(JWTAuthenticatorValidationRuleCreate)
    .nullish(),
  "certificateAuthorityBundle": z.string().nullish(),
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

const JWTAuthenticatorIssuer = z.looseObject({
  "url": z.string().describe(
    'The issuer URL. The URL must begin with the scheme https and cannot contain a query string or fragment. This must match the "iss" claim in the presented JWT, and the issuer returned from discovery.',
  ).nullish(),
  "audiences": z.array(z.string()).describe(
    "The set of acceptable audiences the JWT must be issued to. At least one is required. When multiple is set, AudienceMatchPolicy is used in API Server configuration.",
  ).nullish(),
});

const JWTAuthenticatorValidationRule = z.looseObject({
  "expression": z.string().describe(
    "The CEL expression used to validate the claim or attribute.",
  ).nullish(),
  "message": z.string().describe("The validation error message.").nullish(),
});

const JWTAuthenticatorClaimMappingExpression = z.looseObject({
  "expression": z.string().describe(
    "The CEL expression used to access token claims.",
  ).nullish(),
});

const JWTAuthenticatorExtraClaimMappingExpression = z.looseObject({
  "key": z.string().describe("The key of the extra attribute.").nullish(),
  "valueExpression": z.string().describe(
    "The CEL expression used to extract the value of the extra attribute.",
  ).nullish(),
});

const JWTAuthenticatorClaimMappings = z.looseObject({
  "username": JWTAuthenticatorClaimMappingExpression.describe(
    "The expression to extract username attribute from the token claims.",
  ).nullish(),
  "groups": JWTAuthenticatorClaimMappingExpression.describe(
    "The expression to extract groups attribute from the token claims. When not provided, no groups are extracted from the token claims.",
  ).nullish(),
  "uid": JWTAuthenticatorClaimMappingExpression.describe(
    "The expression to extract uid attribute from the token claims. When not provided, no uid is extracted from the token claims.",
  ).nullish(),
  "extra": z.array(JWTAuthenticatorExtraClaimMappingExpression).describe(
    "The expression to extract extra attribute from the token claims. When not provided, no extra attributes are extracted from the token claims.",
  ).nullish(),
});

const JWTAuthenticatorProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The current provisioning state of the JWT authenticator.",
  ).nullish(),
  "issuer": JWTAuthenticatorIssuer.describe("The JWT OIDC issuer details.")
    .nullish(),
  "claimValidationRules": z.array(JWTAuthenticatorValidationRule).describe(
    "The rules that are applied to validate token claims to authenticate users. All the expressions must evaluate to true for validation to succeed.",
  ).nullish(),
  "claimMappings": JWTAuthenticatorClaimMappings.describe(
    "The mappings that define how user attributes are extracted from the token claims.",
  ).nullish(),
  "userValidationRules": z.array(JWTAuthenticatorValidationRule).describe(
    "The rules that are applied to the mapped user before completing authentication. All the expressions must evaluate to true for validation to succeed.",
  ).nullish(),
  "certificateAuthorityBundle": z.string().describe(
    "PEM-encoded CA certificate bundle used to validate the connection when fetching discovery information. Use this for issuer endpoints that use private certificate authorities\nor environments where TLS inspection is performed.\n\nThe bundle must contain only CERTIFICATE PEM blocks, up to 10 CA certificates, and must be no larger than 20 KB in total. Include all CA certificates needed to validate\nthe issuer endpoint's TLS certificate. Certificate revocation checking is not supported.\n\nIf provided, only these CAs are trusted instead of the well-known root CAs.\nIf not provided and the managed cluster's properties.securityProfile.customCATrustCertificates is set, those certificates will be used instead. Otherwise, only the well-known\nroot CAs are trusted.",
  ).nullish(),
});

const JWTAuthenticator = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the JWT authenticator.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": JWTAuthenticatorProperties.describe(
    "The properties of JWTAuthenticator. For details on how to configure the properties of a JWT authenticator, please refer to the Kubernetes documentation: https://kubernetes.io/docs/reference/access-authn-authz/authentication/#using-authentication-configuration. Please note that not all fields available in the Kubernetes documentation are supported by AKS. For troubleshooting, please see https://aka.ms/aks-external-issuers-docs.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": JWTAuthenticatorPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
    "Name of the managed-cluster-jwt-authenticator (path parameter jwtAuthenticatorName).",
  ).optional(),
  "properties": JWTAuthenticatorPropertiesInput.describe(
    "The properties of JWTAuthenticator. For details on how to configure the properties of a JWT authenticator, please refer to the Kubernetes documentation: https://kubernetes.io/docs/reference/access-authn-authz/authentication/#using-authentication-configuration. Please note that not all fields available in the Kubernetes documentation are supported by AKS. For troubleshooting, please see https://aka.ms/aks-external-issuers-docs.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/managedClusters/jwtAuthenticators. Registered at `@swamp/azure/containerservice/managed-cluster-jwt-authenticator`. */
export const model = {
  type: "@swamp/azure/containerservice/managed-cluster-jwt-authenticator",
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
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-10-02-preview",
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
        "Microsoft.ContainerService/managedClusters/jwtAuthenticators as last read from Azure",
      schema: JWTAuthenticator,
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
        "A managed-cluster-jwt-authenticator found by list, named from its ARM ID",
      schema: JWTAuthenticator,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-cluster-jwt-authenticator, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified JWT authenticator of a managed cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-jwt-authenticator is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes a JWT authenticator and updates the managed cluster to apply the settings.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-cluster-jwt-authenticator resources; each is stored as an item named from its ARM ID. Operations: listByManagedCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByManagedCluster"]).default(
          "listByManagedCluster",
        )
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
