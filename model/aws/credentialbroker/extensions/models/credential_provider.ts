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

// Auto-generated extension model for @swamp/aws/credentialbroker/credential-provider
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for CredentialBroker CredentialProvider (AWS::CredentialBroker::CredentialProvider).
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

const SecretReferenceSchema = z.object({
  SecretId: z.string().min(1).max(2048),
  JsonKey: z.string().min(1).max(128),
});

const ClientAuthenticationConfigurationInputSchema = z.object({
  ClientAuthenticationMethod: z.enum([
    "CLIENT_SECRET_BASIC",
    "CLIENT_SECRET_POST",
    "NONE",
  ]).optional(),
  ClientId: z.string().min(1).max(512),
  ClientSecret: z.object({
    ClientSecret: z.string().min(1).max(2048).optional(),
    ClientSecretReference: SecretReferenceSchema.optional(),
  }).optional(),
});

const GithubOAuthConfigurationInputSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputSchema.optional(),
});

const GoogleOAuthConfigurationInputSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputSchema.optional(),
});

const TokenExchangeActorConfigurationInputSchema = z.object({
  ActorTokenContent: z.enum(["NONE", "M2M"]),
  ActorTokenScopes: z.array(z.string().min(1).max(128)).optional(),
});

const OnBehalfOfTokenExchangeConfigurationInputSchema = z.object({
  SubjectTokenSource: z.object({
    IamIdentityCenter: z.record(z.string(), z.unknown()).optional(),
    CredentialProvider: z.string().regex(
      new RegExp(
        "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):credentialbroker:[a-z0-9-]{1,64}:[0-9]{12}:credentialproviderpool/[a-z0-9]{1,64}/credentialprovider/[a-z0-9]{1,64}$",
      ),
    ).describe(
      "Amazon Resource Name of a credential provider. Service-generated and stable for the life of the provider. The ARN embeds the parent pool, so it identifies the provider on its own without a separate pool identifier. Use it in IAM policies and anywhere an operation accepts a credential provider identifier.",
    ).optional(),
    CredentialProviderSelf: z.record(z.string(), z.unknown()).optional(),
  }),
  TokenExchangeActorConfiguration: TokenExchangeActorConfigurationInputSchema
    .optional(),
  TokenExchangeRequesterConfiguration: z.object({
    RequesterClientAuthenticationConfiguration:
      ClientAuthenticationConfigurationInputSchema.optional(),
    NoClient: z.record(z.string(), z.unknown()).optional(),
  }).optional(),
});

const CognitoOAuthConfigurationInputSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputSchema.optional(),
  UserPoolId: z.string().min(1).max(55),
  CognitoRegion: z.string().min(1).max(64).optional(),
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationInputSchema.optional(),
});

const MicrosoftOAuthConfigurationInputSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputSchema.optional(),
  TenantId: z.string().min(1).max(256).optional(),
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationInputSchema.optional(),
});

const AtlassianOAuthConfigurationInputSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputSchema.optional(),
});

const OktaOAuthConfigurationInputSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputSchema.optional(),
  OktaDomain: z.string().min(1).max(253),
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationInputSchema.optional(),
});

const SlackOAuthConfigurationInputSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputSchema.optional(),
});

const SalesforceOAuthConfigurationInputSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputSchema.optional(),
  InstanceUrl: z.string().min(1).max(2048),
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationInputSchema.optional(),
});

const LinkedinOAuthConfigurationInputSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputSchema.optional(),
});

const AuthorizationServerMetadataSchema = z.object({
  Issuer: z.string().min(1).max(2048).regex(new RegExp("^https://[^\\s]+$")),
  TokenEndpoint: z.string().min(1).max(2048).regex(
    new RegExp("^https://[^\\s]+$"),
  ),
  AuthorizationEndpoint: z.string().min(1).max(2048).regex(
    new RegExp("^https://[^\\s]+$"),
  ).optional(),
});

const CustomOAuthConfigurationInputSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputSchema.optional(),
  OauthDiscovery: z.object({
    DiscoveryUrl: z.string().regex(
      new RegExp(
        "^https://[^\\s?#]+/\\.well-known/(openid-configuration|oauth-authorization-server)(/[^\\s?#]+)?$",
      ),
    ).optional(),
    AuthorizationServerMetadata: AuthorizationServerMetadataSchema.optional(),
  }),
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationInputSchema.optional(),
});

const CustomerManagedEncryptionSchema = z.object({
  KmsKeyIdentifier: z.string().min(1).max(2048).regex(
    new RegExp(
      "^(arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):kms:[a-zA-Z0-9-]+:[0-9]{12}:(key/[a-zA-Z0-9-]{36}|alias/[a-zA-Z0-9/_-]{1,250})|alias/[a-zA-Z0-9/_-]{1,250})$",
    ),
  ),
});

const OAuthCredentialProviderConfigurationInputSchema = z.object({
  AllowedGrantTypes: z.array(
    z.enum([
      "CLIENT_CREDENTIALS",
      "TOKEN_EXCHANGE",
      "JWT_AUTHORIZATION_GRANT",
      "AUTHORIZATION_CODE",
    ]),
  ).optional(),
  VendorConfigurationInput: z.object({
    GithubConfiguration: GithubOAuthConfigurationInputSchema.optional(),
    GoogleConfiguration: GoogleOAuthConfigurationInputSchema.optional(),
    CognitoConfiguration: CognitoOAuthConfigurationInputSchema.optional(),
    MicrosoftConfiguration: MicrosoftOAuthConfigurationInputSchema.optional(),
    AtlassianConfiguration: AtlassianOAuthConfigurationInputSchema.optional(),
    OktaConfiguration: OktaOAuthConfigurationInputSchema.optional(),
    SlackConfiguration: SlackOAuthConfigurationInputSchema.optional(),
    SalesforceConfiguration: SalesforceOAuthConfigurationInputSchema.optional(),
    LinkedinConfiguration: LinkedinOAuthConfigurationInputSchema.optional(),
    CustomConfiguration: CustomOAuthConfigurationInputSchema.optional(),
  }).optional(),
  AllowedSessionBindingUrls: z.array(
    z.string().min(1).max(2048).regex(
      new RegExp(
        "^https?://(\\[[0-9A-Fa-f:]+\\]|[^\\s:/?#\\[\\]]+)(:[0-9]+)?(/[^\\s]*)?$",
      ),
    ),
  ).optional(),
  ProviderEncryptionConfiguration: z.object({
    CustomerManaged: CustomerManagedEncryptionSchema.optional(),
    InheritFromPool: z.record(z.string(), z.unknown()).optional(),
  }).optional(),
});

const ApiKeyCredentialProviderConfigurationInputSchema = z.object({
  ApiKeySecretInput: z.object({
    ApiKey: z.string().min(1).max(65536).describe(
      "An API key a credential provider presents to a third party. Write-only on the control plane: supply it when creating or updating a provider and the service stores it in AWS Secrets Manager, where reads return only the ARN of the secret holding it.",
    ).optional(),
    ApiKeySecretReference: SecretReferenceSchema.optional(),
  }).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe("The key name of the tag."),
  Value: z.string().min(0).max(256).describe("The value for the tag."),
});

const SecretReferenceStateSchema = z.object({
  SecretId: z.string(),
  JsonKey: z.string(),
}).partial();

const ClientAuthenticationConfigurationInputStateSchema = z.object({
  ClientAuthenticationMethod: z.string(),
  ClientId: z.string(),
  ClientSecret: z.object({
    ClientSecret: z.string(),
    ClientSecretReference: SecretReferenceStateSchema,
  }).partial(),
}).partial();

const GithubOAuthConfigurationInputStateSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputStateSchema,
}).partial();

const GoogleOAuthConfigurationInputStateSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputStateSchema,
}).partial();

const TokenExchangeActorConfigurationInputStateSchema = z.object({
  ActorTokenContent: z.string(),
  ActorTokenScopes: z.array(z.string()),
}).partial();

const OnBehalfOfTokenExchangeConfigurationInputStateSchema = z.object({
  SubjectTokenSource: z.object({
    IamIdentityCenter: z.record(z.string(), z.unknown()),
    CredentialProvider: z.string(),
    CredentialProviderSelf: z.record(z.string(), z.unknown()),
  }).partial(),
  TokenExchangeActorConfiguration:
    TokenExchangeActorConfigurationInputStateSchema,
  TokenExchangeRequesterConfiguration: z.object({
    RequesterClientAuthenticationConfiguration:
      ClientAuthenticationConfigurationInputStateSchema,
    NoClient: z.record(z.string(), z.unknown()),
  }).partial(),
}).partial();

const CognitoOAuthConfigurationInputStateSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputStateSchema,
  UserPoolId: z.string(),
  CognitoRegion: z.string(),
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationInputStateSchema,
}).partial();

const MicrosoftOAuthConfigurationInputStateSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputStateSchema,
  TenantId: z.string(),
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationInputStateSchema,
}).partial();

const AtlassianOAuthConfigurationInputStateSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputStateSchema,
}).partial();

const OktaOAuthConfigurationInputStateSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputStateSchema,
  OktaDomain: z.string(),
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationInputStateSchema,
}).partial();

const SlackOAuthConfigurationInputStateSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputStateSchema,
}).partial();

const SalesforceOAuthConfigurationInputStateSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputStateSchema,
  InstanceUrl: z.string(),
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationInputStateSchema,
}).partial();

const LinkedinOAuthConfigurationInputStateSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputStateSchema,
}).partial();

const AuthorizationServerMetadataStateSchema = z.object({
  Issuer: z.string(),
  TokenEndpoint: z.string(),
  AuthorizationEndpoint: z.string(),
}).partial();

const CustomOAuthConfigurationInputStateSchema = z.object({
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationInputStateSchema,
  OauthDiscovery: z.object({
    DiscoveryUrl: z.string(),
    AuthorizationServerMetadata: AuthorizationServerMetadataStateSchema,
  }).partial(),
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationInputStateSchema,
}).partial();

const CustomerManagedEncryptionStateSchema = z.object({
  KmsKeyIdentifier: z.string(),
}).partial();

const OAuthCredentialProviderConfigurationInputStateSchema = z.object({
  AllowedGrantTypes: z.array(z.string()),
  VendorConfigurationInput: z.object({
    GithubConfiguration: GithubOAuthConfigurationInputStateSchema,
    GoogleConfiguration: GoogleOAuthConfigurationInputStateSchema,
    CognitoConfiguration: CognitoOAuthConfigurationInputStateSchema,
    MicrosoftConfiguration: MicrosoftOAuthConfigurationInputStateSchema,
    AtlassianConfiguration: AtlassianOAuthConfigurationInputStateSchema,
    OktaConfiguration: OktaOAuthConfigurationInputStateSchema,
    SlackConfiguration: SlackOAuthConfigurationInputStateSchema,
    SalesforceConfiguration: SalesforceOAuthConfigurationInputStateSchema,
    LinkedinConfiguration: LinkedinOAuthConfigurationInputStateSchema,
    CustomConfiguration: CustomOAuthConfigurationInputStateSchema,
  }).partial(),
  AllowedSessionBindingUrls: z.array(z.string()),
  ProviderEncryptionConfiguration: z.object({
    CustomerManaged: CustomerManagedEncryptionStateSchema,
    InheritFromPool: z.record(z.string(), z.unknown()),
  }).partial(),
}).partial();

const ApiKeyCredentialProviderConfigurationInputStateSchema = z.object({
  ApiKeySecretInput: z.object({
    ApiKey: z.string(),
    ApiKeySecretReference: SecretReferenceStateSchema,
  }).partial(),
}).partial();

const ClientAuthenticationConfigurationOutputStateSchema = z.object({
  ClientAuthenticationMethod: z.string(),
  ClientId: z.string(),
  ClientSecretArn: z.string(),
  ClientSecretJsonKey: z.string(),
  ClientSecretSource: z.string(),
}).partial();

const GithubOAuthConfigurationOutputStateSchema = z.object({
  OauthDiscovery: z.object({
    DiscoveryUrl: z.string(),
    AuthorizationServerMetadata: AuthorizationServerMetadataStateSchema,
  }).partial(),
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationOutputStateSchema,
}).partial();

const GoogleOAuthConfigurationOutputStateSchema = z.object({
  OauthDiscovery: z.object({
    DiscoveryUrl: z.string(),
    AuthorizationServerMetadata: AuthorizationServerMetadataStateSchema,
  }).partial(),
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationOutputStateSchema,
}).partial();

const TokenExchangeActorConfigurationOutputStateSchema = z.object({
  ActorTokenContent: z.string(),
  ActorTokenScopes: z.array(z.string()),
}).partial();

const OnBehalfOfTokenExchangeConfigurationOutputStateSchema = z.object({
  SubjectTokenSource: z.object({
    IamIdentityCenter: z.record(z.string(), z.unknown()),
    CredentialProvider: z.string(),
    CredentialProviderSelf: z.record(z.string(), z.unknown()),
  }).partial(),
  TokenExchangeActorConfiguration:
    TokenExchangeActorConfigurationOutputStateSchema,
  TokenExchangeRequesterConfiguration: z.object({
    RequesterClientAuthenticationConfiguration:
      ClientAuthenticationConfigurationOutputStateSchema,
    NoClient: z.record(z.string(), z.unknown()),
  }).partial(),
}).partial();

const CognitoOAuthConfigurationOutputStateSchema = z.object({
  OauthDiscovery: z.object({
    DiscoveryUrl: z.string(),
    AuthorizationServerMetadata: AuthorizationServerMetadataStateSchema,
  }).partial(),
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationOutputStateSchema,
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationOutputStateSchema,
}).partial();

const MicrosoftOAuthConfigurationOutputStateSchema = z.object({
  OauthDiscovery: z.object({
    DiscoveryUrl: z.string(),
    AuthorizationServerMetadata: AuthorizationServerMetadataStateSchema,
  }).partial(),
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationOutputStateSchema,
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationOutputStateSchema,
}).partial();

const AtlassianOAuthConfigurationOutputStateSchema = z.object({
  OauthDiscovery: z.object({
    DiscoveryUrl: z.string(),
    AuthorizationServerMetadata: AuthorizationServerMetadataStateSchema,
  }).partial(),
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationOutputStateSchema,
}).partial();

const OktaOAuthConfigurationOutputStateSchema = z.object({
  OauthDiscovery: z.object({
    DiscoveryUrl: z.string(),
    AuthorizationServerMetadata: AuthorizationServerMetadataStateSchema,
  }).partial(),
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationOutputStateSchema,
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationOutputStateSchema,
}).partial();

const SlackOAuthConfigurationOutputStateSchema = z.object({
  OauthDiscovery: z.object({
    DiscoveryUrl: z.string(),
    AuthorizationServerMetadata: AuthorizationServerMetadataStateSchema,
  }).partial(),
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationOutputStateSchema,
}).partial();

const SalesforceOAuthConfigurationOutputStateSchema = z.object({
  OauthDiscovery: z.object({
    DiscoveryUrl: z.string(),
    AuthorizationServerMetadata: AuthorizationServerMetadataStateSchema,
  }).partial(),
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationOutputStateSchema,
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationOutputStateSchema,
}).partial();

const LinkedinOAuthConfigurationOutputStateSchema = z.object({
  OauthDiscovery: z.object({
    DiscoveryUrl: z.string(),
    AuthorizationServerMetadata: AuthorizationServerMetadataStateSchema,
  }).partial(),
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationOutputStateSchema,
}).partial();

const CustomOAuthConfigurationOutputStateSchema = z.object({
  OauthDiscovery: z.object({
    DiscoveryUrl: z.string(),
    AuthorizationServerMetadata: AuthorizationServerMetadataStateSchema,
  }).partial(),
  ClientAuthenticationConfiguration:
    ClientAuthenticationConfigurationOutputStateSchema,
  OnBehalfOfTokenExchangeConfiguration:
    OnBehalfOfTokenExchangeConfigurationOutputStateSchema,
}).partial();

const OAuthCredentialProviderConfigurationOutputStateSchema = z.object({
  AllowedGrantTypes: z.array(z.string()),
  VendorConfigurationOutput: z.object({
    GithubConfiguration: GithubOAuthConfigurationOutputStateSchema,
    GoogleConfiguration: GoogleOAuthConfigurationOutputStateSchema,
    CognitoConfiguration: CognitoOAuthConfigurationOutputStateSchema,
    MicrosoftConfiguration: MicrosoftOAuthConfigurationOutputStateSchema,
    AtlassianConfiguration: AtlassianOAuthConfigurationOutputStateSchema,
    OktaConfiguration: OktaOAuthConfigurationOutputStateSchema,
    SlackConfiguration: SlackOAuthConfigurationOutputStateSchema,
    SalesforceConfiguration: SalesforceOAuthConfigurationOutputStateSchema,
    LinkedinConfiguration: LinkedinOAuthConfigurationOutputStateSchema,
    CustomConfiguration: CustomOAuthConfigurationOutputStateSchema,
  }).partial(),
  EncryptionConfiguration: z.object({
    CustomerManaged: CustomerManagedEncryptionStateSchema,
    ServiceManaged: z.record(z.string(), z.unknown()),
  }).partial(),
  EncryptionSource: z.string(),
  IdentityCenterApplicationArn: z.string(),
  IdcInstanceArn: z.string(),
  AllowedSessionBindingUrls: z.array(z.string()),
  CallbackUrls: z.array(z.string()),
}).partial();

const ApiKeySecretOutputStateSchema = z.object({
  ApiKeySecretArn: z.string(),
  ApiKeySecretSource: z.string(),
  ApiKeySecretJsonKey: z.string(),
}).partial();

const ApiKeyCredentialProviderConfigurationOutputStateSchema = z.object({
  ApiKeySecretOutput: ApiKeySecretOutputStateSchema,
}).partial();

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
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
  CredentialProviderPoolIdentifier: z.string().min(1).max(64).regex(
    new RegExp("^[a-z0-9]{1,64}$"),
  ).describe(
    "Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.",
  ).optional(),
  Name: z.string().min(1).max(128).regex(new RegExp("^[a-zA-Z0-9_.-]{1,128}$"))
    .describe(
      "The name of a credential provider. Must be unique among the providers that currently exist in the same pool, and can be changed after creation with UpdateCredentialProvider. A deleted provider's name becomes available for reuse.",
    ).optional(),
  ProviderConfigurationInput: z.object({
    OauthConfiguration: OAuthCredentialProviderConfigurationInputSchema
      .optional(),
    ApiKeyConfiguration: ApiKeyCredentialProviderConfigurationInputSchema
      .optional(),
  }).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource. You can specify up to 50 tags.",
  ).optional(),
});

const StateSchema = z.object({
  CredentialProviderPoolIdentifier: z.string().optional(),
  Name: z.string().optional(),
  ProviderConfigurationInput: z.object({
    OauthConfiguration: OAuthCredentialProviderConfigurationInputStateSchema,
    ApiKeyConfiguration: ApiKeyCredentialProviderConfigurationInputStateSchema,
  }).partial().optional(),
  CredentialProviderArn: z.string(),
  ProviderType: z.string().optional(),
  Status: z.string().optional(),
  ProviderConfiguration: z.object({
    OauthConfiguration: OAuthCredentialProviderConfigurationOutputStateSchema,
    ApiKeyConfiguration: ApiKeyCredentialProviderConfigurationOutputStateSchema,
  }).partial().optional(),
  CreatedAt: z.string().optional(),
  UpdatedAt: z.string().optional(),
  CredentialProviderIdentifier: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  CredentialProviderPoolIdentifier: z.string().min(1).max(64).regex(
    new RegExp("^[a-z0-9]{1,64}$"),
  ).describe(
    "Service-generated identifier of a credential provider pool. Opaque and stable for the life of the pool. Accepted anywhere an operation takes a pool identifier, in place of the pool's ARN.",
  ).optional(),
  Name: z.string().min(1).max(128).regex(new RegExp("^[a-zA-Z0-9_.-]{1,128}$"))
    .describe(
      "The name of a credential provider. Must be unique among the providers that currently exist in the same pool, and can be changed after creation with UpdateCredentialProvider. A deleted provider's name becomes available for reuse.",
    ).optional(),
  ProviderConfigurationInput: z.object({
    OauthConfiguration: OAuthCredentialProviderConfigurationInputSchema
      .optional(),
    ApiKeyConfiguration: ApiKeyCredentialProviderConfigurationInputSchema
      .optional(),
  }).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource. You can specify up to 50 tags.",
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

/** Swamp extension model for CredentialBroker CredentialProvider. Registered at `@swamp/aws/credentialbroker/credential-provider`. */
export const model = {
  type: "@swamp/aws/credentialbroker/credential-provider",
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
      description: "CredentialBroker CredentialProvider resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a CredentialBroker CredentialProvider",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "CredentialProviderPoolIdentifier",
          "Name",
          "ProviderConfigurationInput",
        ].filter((k) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const credentials = _buildCredentials(g);
        const desiredState: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::CredentialBroker::CredentialProvider",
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
      description: "Get a CredentialBroker CredentialProvider",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the CredentialBroker CredentialProvider",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::CredentialBroker::CredentialProvider",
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
      description: "Update a CredentialBroker CredentialProvider",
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
        const identifier = existing.CredentialProviderArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::CredentialBroker::CredentialProvider",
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
          "AWS::CredentialBroker::CredentialProvider",
          identifier,
          currentState,
          desiredState,
          ["CredentialProviderPoolIdentifier"],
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
      description: "Delete a CredentialBroker CredentialProvider",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the CredentialBroker CredentialProvider",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::CredentialBroker::CredentialProvider",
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
          {
            "primary": ["CredentialProviderArn"],
            "additional": [[
              "CredentialProviderPoolIdentifier",
              "CredentialProviderIdentifier",
            ]],
          },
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
      description: "Sync CredentialBroker CredentialProvider state from AWS",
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
        const identifier = existing.CredentialProviderArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::CredentialBroker::CredentialProvider",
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
      description: "List CredentialBroker CredentialProvider resources",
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
          "AWS::CredentialBroker::CredentialProvider",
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
            (item.properties?.CredentialProviderArn?.toString() ??
              item.identifier).replace(/[\/\\]/g, "_").replace(/\.\./g, "_")
              .replace(/\0/g, "");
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
