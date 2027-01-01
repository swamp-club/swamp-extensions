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

// Auto-generated extension model for @swamp/aws/iam/workload-identity-provider
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any no-control-regex

/**
 * Swamp extension model for IAM WorkloadIdentityProvider (AWS::IAM::WorkloadIdentityProvider).
 *
 * Wraps the CloudFormation resource type as a swamp model so create,
 * get, update, delete, sync, and list can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createResource,
  deleteResource,
  isResourceNotFoundError,
  listResources,
  readResource,
  storeDeleted,
  updateResource,
} from "./_lib/aws.ts";
import type { AwsCredentials } from "./_lib/aws.ts";

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(
    new RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
  ).describe(
    "The key name of the tag. It must be 1 to 128 Unicode characters, must not use the reserved aws: prefix, and can contain Unicode letters, digits, whitespace, and _.: / = + - @.",
  ),
  Value: z.string().min(0).max(256).regex(
    new RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ).describe(
    "The value for the tag. It can be 0 to 256 Unicode characters and can contain Unicode letters, digits, whitespace, and _.: / = + - @.",
  ),
});

const X509SignerSchema = z.object({
  CertificateAuthorityId: z.string().min(1).max(256).regex(
    new RegExp("^[a-zA-Z0-9_-]+$"),
  ).describe(
    "The certificate authority ID, which is the final segment of its ARN. The authority must exist in IAM's signing Region for the partition, such as us-east-1 for commercial AWS, and can be owned by another account.",
  ),
  AccountId: z.string().regex(new RegExp("^[0-9]{12}$")).describe(
    "The 12-digit account ID that owns the certificate authority, including for a same-account authority.",
  ),
  SigningDelayInHours: z.number().int().min(1).max(48).describe(
    "The delay before this authority begins signing when it is attached or rotated. CloudFormation defaults this value to 1 hour and sends that value for Create and rotation; this intentionally differs from IAM Update's omitted-value default. Write-only.",
  ).optional(),
  KeyAlgorithm: z.string().min(1).max(64).describe(
    "The exact key algorithm reported by AWS Private CA, such as RSA_2048 or EC_prime256v1. Read-only and used as the signer slot key.",
  ).optional(),
});

const X509Schema = z.object({
  Enabled: z.boolean().describe(
    "Whether the complete X.509 outbound signer type is enabled. Defaults to true. Create rejects false because a newly attached signer cannot usefully be created disabled.",
  ).optional(),
  Signers: z.array(X509SignerSchema).describe(
    "The desired X.509 signers. Each certificate authority must use a distinct exact key algorithm. The list is order-insensitive.",
  ),
});

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const X509SignerStateSchema = z.object({
  CertificateAuthorityId: z.string(),
  AccountId: z.string(),
  SigningDelayInHours: z.number(),
  KeyAlgorithm: z.string(),
}).partial();

const X509StateSchema = z.object({
  Enabled: z.boolean(),
  Signers: z.array(X509SignerStateSchema),
}).partial();

const JwtVerifierStateSchema = z.object({
  OidcIssuerUri: z.string(),
  OidcDiscoveryUri: z.string(),
  JwksUri: z.string(),
}).partial();

const X509VerifierStateSchema = z.object({
  BundleEndpointUrl: z.string(),
}).partial();

const GlobalArgsSchema = z.object({
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
  accessKeyId: z.string().meta({ sensitive: true }).describe(
    "AWS access key ID; overrides AWS_ACCESS_KEY_ID environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).describe(
    "AWS secret access key; overrides AWS_SECRET_ACCESS_KEY environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  sessionToken: z.string().meta({ sensitive: true }).describe(
    "AWS session token for temporary credentials; overrides AWS_SESSION_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  region: z.string().describe(
    "AWS region; overrides AWS_REGION / AWS_DEFAULT_REGION environment variables and ~/.aws/config profile region. Defaults to us-east-1.",
  ).optional(),
  ProviderName: z.string().min(1).max(128).regex(
    new RegExp("^[A-Za-z0-9_.-]+$"),
  ).describe(
    "The optional friendly name and ARN leaf of the workload identity provider. CloudFormation generates and returns a stable name when omitted.",
  ).optional(),
  Description: z.string().max(255).regex(
    new RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$"),
  ).describe(
    "An optional description of the workload identity provider. The accepted characters are tab, line feed, carriage return, printable ASCII, and U+00A1 through U+00FF, as IAM accepts them. Create-only: IAM has no operation that updates a provider's description, so changing it replaces the provider.",
  ).optional(),
  Scheme: z.enum(["NONE", "SPIFFE"]).describe(
    "The naming scheme of the identifiers minted under the provider. SPIFFE renders the identifier in the form defined by SPIFFE (Secure Production Identity Framework For Everyone), an open standard for workload identity, rooted at the provider's WorkloadIdentityDomain. NONE renders the path alone, with neither the spiffe:// prefix nor the domain. SPIFFE input requires WorkloadIdentityDomain; NONE input forbids it.",
  ).optional(),
  WorkloadIdentityDomain: z.string().min(1).max(64).regex(
    new RegExp(
      "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?){0,31}$",
    ),
  ).describe(
    "The domain that roots the identifiers minted under the provider, required on SPIFFE input. The value is a sequence of lowercase DNS labels separated by dots, for example example.org. Each label is letters, digits and hyphens, and starts and ends with a letter or digit.",
  ).optional(),
  ResourceScope: z.enum(["ACCOUNT", "ORGANIZATION"]).describe(
    "The scope the provider is created at, which is fixed at creation. ACCOUNT is your account and ORGANIZATION is your organization. IAM defaults an omitted value to ACCOUNT.",
  ).optional(),
  PolicyDocument: z.record(z.string(), z.unknown()).describe(
    "The resource policy controlling use of the workload identity provider outside its owning account. A JSON policy document, given as an object or as a JSON string.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags attached to the workload identity provider.",
  ).optional(),
  OutboundSigners: z.object({
    X509: X509Schema.describe(
      "The desired X.509 outbound signer set. Enabled applies to the complete X.509 signer type. Create accepts true or omission only; Update can disable or re-enable the complete set.",
    ).optional(),
  }).describe(
    "The outbound signer types that this resource manages. X509 configures one desired AWS Private CA per exact key-algorithm slot.",
  ).optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  ProviderId: z.string().optional(),
  ProviderName: z.string().optional(),
  Description: z.string().optional(),
  Scheme: z.string().optional(),
  WorkloadIdentityDomain: z.string().optional(),
  ResourceScope: z.string().optional(),
  PolicyDocument: z.union([z.string(), z.record(z.string(), z.unknown())])
    .optional(),
  Tags: z.array(TagStateSchema).optional(),
  OutboundSigners: z.object({
    X509: X509StateSchema,
  }).partial().optional(),
  Verifiers: z.object({
    JWT: JwtVerifierStateSchema,
    X509: X509VerifierStateSchema,
  }).partial().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  ProviderName: z.string().min(1).max(128).regex(
    new RegExp("^[A-Za-z0-9_.-]+$"),
  ).describe(
    "The optional friendly name and ARN leaf of the workload identity provider. CloudFormation generates and returns a stable name when omitted.",
  ).optional(),
  Description: z.string().max(255).regex(
    new RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$"),
  ).describe(
    "An optional description of the workload identity provider. The accepted characters are tab, line feed, carriage return, printable ASCII, and U+00A1 through U+00FF, as IAM accepts them. Create-only: IAM has no operation that updates a provider's description, so changing it replaces the provider.",
  ).optional(),
  Scheme: z.enum(["NONE", "SPIFFE"]).describe(
    "The naming scheme of the identifiers minted under the provider. SPIFFE renders the identifier in the form defined by SPIFFE (Secure Production Identity Framework For Everyone), an open standard for workload identity, rooted at the provider's WorkloadIdentityDomain. NONE renders the path alone, with neither the spiffe:// prefix nor the domain. SPIFFE input requires WorkloadIdentityDomain; NONE input forbids it.",
  ).optional(),
  WorkloadIdentityDomain: z.string().min(1).max(64).regex(
    new RegExp(
      "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?){0,31}$",
    ),
  ).describe(
    "The domain that roots the identifiers minted under the provider, required on SPIFFE input. The value is a sequence of lowercase DNS labels separated by dots, for example example.org. Each label is letters, digits and hyphens, and starts and ends with a letter or digit.",
  ).optional(),
  ResourceScope: z.enum(["ACCOUNT", "ORGANIZATION"]).describe(
    "The scope the provider is created at, which is fixed at creation. ACCOUNT is your account and ORGANIZATION is your organization. IAM defaults an omitted value to ACCOUNT.",
  ).optional(),
  PolicyDocument: z.record(z.string(), z.unknown()).describe(
    "The resource policy controlling use of the workload identity provider outside its owning account. A JSON policy document, given as an object or as a JSON string.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags attached to the workload identity provider.",
  ).optional(),
  OutboundSigners: z.object({
    X509: X509Schema.describe(
      "The desired X.509 outbound signer set. Enabled applies to the complete X.509 signer type. Create accepts true or omission only; Update can disable or re-enable the complete set.",
    ).optional(),
  }).describe(
    "The outbound signer types that this resource manages. X509 configures one desired AWS Private CA per exact key-algorithm slot.",
  ).optional(),
});

const _credentialKeys = new Set([
  "accessKeyId",
  "secretAccessKey",
  "sessionToken",
  "region",
]);

function _buildCredentials(g: Record<string, unknown>): AwsCredentials {
  return {
    accessKeyId: g.accessKeyId as string | undefined,
    secretAccessKey: g.secretAccessKey as string | undefined,
    sessionToken: g.sessionToken as string | undefined,
    region: g.region as string | undefined,
  };
}

/** Swamp extension model for IAM WorkloadIdentityProvider. Registered at `@swamp/aws/iam/workload-identity-provider`. */
export const model = {
  type: "@swamp/aws/iam/workload-identity-provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "IAM WorkloadIdentityProvider resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a IAM WorkloadIdentityProvider",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const desiredState: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::IAM::WorkloadIdentityProvider",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a IAM WorkloadIdentityProvider",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the IAM WorkloadIdentityProvider",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::IAM::WorkloadIdentityProvider",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update a IAM WorkloadIdentityProvider",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const identifier = existing.Arn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::IAM::WorkloadIdentityProvider",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::IAM::WorkloadIdentityProvider",
          identifier,
          currentState,
          desiredState,
          [
            "ProviderName",
            "Description",
            "Scheme",
            "WorkloadIdentityDomain",
            "ResourceScope",
          ],
          credentials,
        );
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete a IAM WorkloadIdentityProvider",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the IAM WorkloadIdentityProvider",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::IAM::WorkloadIdentityProvider",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(
          context,
          { "primary": ["Arn"] },
          instanceName,
          canonical,
          {
            identifier: args.identifier,
            existed,
            status: existed ? "deleted" : "not_found",
            deletedAt: new Date().toISOString(),
          },
        );
      },
    },
    sync: {
      description: "Sync IAM WorkloadIdentityProvider state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const identifier = existing.Arn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::IAM::WorkloadIdentityProvider",
            identifier,
            credentials,
          ) as StateData;
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        } catch (error: unknown) {
          if (isResourceNotFoundError(error)) {
            const handle = await context.writeResource("state", instanceName, {
              identifier,
              status: "not_found",
              syncedAt: new Date().toISOString(),
            });
            return { dataHandles: [handle] };
          }
          throw error;
        }
      },
    },
    list: {
      description: "List IAM WorkloadIdentityProvider resources",
      arguments: z.object({
        maxPages: z.number().describe(
          "Maximum number of pages to fetch (default: 10)",
        ).optional(),
        resourceModel: z.string().describe(
          "JSON resource model for parent-scoped listing (e.g. parent identifier)",
        ).optional(),
      }),
      execute: async (
        args: { maxPages?: number; resourceModel?: string },
        context: any,
      ) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { items, nextToken } = await listResources(
          "AWS::IAM::WorkloadIdentityProvider",
          {
            resourceModel: args.resourceModel,
            maxPages: args.maxPages,
            credentials,
          },
        );
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const instanceName =
            (item.properties?.Arn?.toString() ?? item.identifier).replace(
              /[\/\\]/g,
              "_",
            ).replace(/\.\./g, "_").replace(/\0/g, "");
          const handle = await context.writeResource("state", instanceName, {
            ...item.properties,
            _identifier: item.identifier,
          });
          dataHandles.push(handle);
        }
        return {
          dataHandles,
          result: { count: items.length, nextPageToken: nextToken },
        };
      },
    },
  },
};
