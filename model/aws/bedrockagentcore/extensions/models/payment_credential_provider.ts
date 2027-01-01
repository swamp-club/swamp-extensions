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

// Auto-generated extension model for @swamp/aws/bedrockagentcore/payment-credential-provider
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for BedrockAgentCore PaymentCredentialProvider (AWS::BedrockAgentCore::PaymentCredentialProvider).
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
  SecretId: z.string().min(1).max(2048).describe(
    "The ID or ARN of the secret in AWS Secrets Manager",
  ),
  JsonKey: z.string().min(1).max(128).describe(
    "The JSON key within the secret that contains the credential value",
  ),
});

const CoinbaseCdpConfigurationInputSchema = z.object({
  ApiKeyId: z.string().min(1).max(512).describe("The Coinbase CDP API key ID"),
  ApiKeySecret: z.string().min(1).max(2048).describe(
    "The Coinbase CDP API key secret",
  ).optional(),
  ApiKeySecretSource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  ApiKeySecretConfig: SecretReferenceSchema.describe(
    "A reference to a customer-provided secret stored in AWS Secrets Manager",
  ).optional(),
  WalletSecret: z.string().min(1).max(2048).describe(
    "The Coinbase CDP wallet secret",
  ).optional(),
  WalletSecretSource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  WalletSecretConfig: SecretReferenceSchema.describe(
    "A reference to a customer-provided secret stored in AWS Secrets Manager",
  ).optional(),
});

const StripePrivyConfigurationInputSchema = z.object({
  AppId: z.string().min(1).max(512).describe("The app ID provided by Privy"),
  AppSecret: z.string().min(1).max(2048).describe(
    "The app secret provided by Privy",
  ).optional(),
  AppSecretSource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  AppSecretConfig: SecretReferenceSchema.describe(
    "A reference to a customer-provided secret stored in AWS Secrets Manager",
  ).optional(),
  AuthorizationPrivateKey: z.string().min(1).max(4096).describe(
    "The authorization private key for the Stripe Privy integration",
  ).optional(),
  AuthorizationPrivateKeySource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  AuthorizationPrivateKeyConfig: SecretReferenceSchema.describe(
    "A reference to a customer-provided secret stored in AWS Secrets Manager",
  ).optional(),
  AuthorizationId: z.string().min(1).max(512).describe(
    "The authorization ID for the Stripe Privy integration",
  ),
});

const StripeConfigurationInputSchema = z.object({
  RestrictedKey: z.string().max(512).regex(new RegExp("^[a-zA-Z0-9_]*$"))
    .describe(
      "The Stripe restricted key (rk_live_* or rk_test_*), supplied inline. Mutually exclusive with RestrictedKeyConfig.",
    ).optional(),
  RestrictedKeySource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  RestrictedKeyConfig: SecretReferenceSchema.describe(
    "A reference to a customer-provided secret stored in AWS Secrets Manager",
  ).optional(),
  PublishableKey: z.string().min(1).max(512).regex(
    new RegExp("^pk_(live|test)_[A-Za-z0-9]+$"),
  ).describe(
    "The Stripe publishable key (pk_live_* or pk_test_*). Its mode must match the restricted key's.",
  ).optional(),
});

const PayPalConfigurationInputSchema = z.object({
  ClientId: z.string().min(1).max(128).regex(new RegExp("^[A-Za-z0-9_-]+$"))
    .describe("The PayPal REST app client ID"),
  ClientSecret: z.string().max(512).regex(new RegExp("^[A-Za-z0-9+/=\\-_]*$"))
    .describe(
      "The PayPal REST app client secret, supplied inline. Mutually exclusive with ClientSecretConfig.",
    ).optional(),
  ClientSecretSource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  ClientSecretConfig: SecretReferenceSchema.describe(
    "A reference to a customer-provided secret stored in AWS Secrets Manager",
  ).optional(),
  Environment: z.enum(["LIVE", "SANDBOX"]).describe(
    "The PayPal API environment",
  ),
});

const AmazonPayConfigurationInputSchema = z.object({
  MerchantId: z.string().min(1).max(64).regex(new RegExp("^[A-Z0-9]+$"))
    .describe("The Amazon Pay merchant (seller) ID"),
  StoreId: z.string().min(1).max(128).regex(new RegExp("^[a-zA-Z0-9._-]+$"))
    .describe("The Amazon Pay store (client) ID"),
  AuthorizationToken: z.string().max(8192).regex(
    new RegExp("^[A-Za-z0-9+/=._\\-]*$"),
  ).describe(
    "The delegated authorization token, supplied inline. Mutually exclusive with AuthorizationTokenConfig.",
  ).optional(),
  AuthorizationTokenSource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  AuthorizationTokenConfig: SecretReferenceSchema.describe(
    "A reference to a customer-provided secret stored in AWS Secrets Manager",
  ).optional(),
  Environment: z.enum(["LIVE", "SANDBOX"]).describe(
    "The Amazon Pay API environment",
  ),
  AmazonPayRegion: z.enum(["NA", "EU", "JP"]).describe(
    "The Amazon Pay region the merchant's authorization token belongs to. AgentCore uses it to pick the Amazon Pay API host.",
  ),
});

const SecretInfoSchema = z.object({
  SecretArn: z.string().regex(
    new RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):secretsmanager:[A-Za-z0-9-]{1,64}:[0-9]{12}:secret:[a-zA-Z0-9-_/+=.@!]+$",
    ),
  ).describe("The ARN of the secret in AWS Secrets Manager"),
});

const CoinbaseCdpConfigurationOutputSchema = z.object({
  ApiKeyId: z.string().min(1).max(512).describe("The Coinbase CDP API key ID"),
  ApiKeySecretArn: SecretInfoSchema.describe(
    "Contains information about a secret in AWS Secrets Manager",
  ),
  ApiKeySecretJsonKey: z.string().min(1).max(128).describe(
    "The JSON key within the secret that contains the API key secret value",
  ).optional(),
  ApiKeySecretSource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  WalletSecretArn: SecretInfoSchema.describe(
    "Contains information about a secret in AWS Secrets Manager",
  ).optional(),
  WalletSecretJsonKey: z.string().min(1).max(128).describe(
    "The JSON key within the secret that contains the wallet secret value",
  ).optional(),
  WalletSecretSource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
});

const StripePrivyConfigurationOutputSchema = z.object({
  AppId: z.string().min(1).max(512).describe("The app ID provided by Privy"),
  AppSecretArn: SecretInfoSchema.describe(
    "Contains information about a secret in AWS Secrets Manager",
  ),
  AppSecretJsonKey: z.string().min(1).max(128).describe(
    "The JSON key within the secret that contains the app secret value",
  ).optional(),
  AppSecretSource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  AuthorizationPrivateKeyArn: SecretInfoSchema.describe(
    "Contains information about a secret in AWS Secrets Manager",
  ),
  AuthorizationPrivateKeyJsonKey: z.string().min(1).max(128).describe(
    "The JSON key within the secret that contains the authorization private key value",
  ).optional(),
  AuthorizationPrivateKeySource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  AuthorizationId: z.string().min(1).max(512).describe(
    "The authorization ID for the Stripe Privy integration",
  ),
});

const StripeConfigurationOutputSchema = z.object({
  RestrictedKeyArn: SecretInfoSchema.describe(
    "Contains information about a secret in AWS Secrets Manager",
  ),
  RestrictedKeyJsonKey: z.string().min(1).max(128).describe(
    "The JSON key within the secret that contains the restricted key value",
  ).optional(),
  RestrictedKeySource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  PublishableKey: z.string().min(1).max(512).regex(
    new RegExp("^pk_(live|test)_[A-Za-z0-9]+$"),
  ).describe(
    "The Stripe publishable key stored on the provider. Only present when one was supplied.",
  ).optional(),
});

const PayPalConfigurationOutputSchema = z.object({
  ClientId: z.string().min(1).max(128).regex(new RegExp("^[A-Za-z0-9_-]+$"))
    .describe("The PayPal REST app client ID"),
  ClientSecretArn: SecretInfoSchema.describe(
    "Contains information about a secret in AWS Secrets Manager",
  ),
  ClientSecretJsonKey: z.string().min(1).max(128).describe(
    "The JSON key within the secret that contains the client secret value",
  ).optional(),
  ClientSecretSource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  Environment: z.enum(["LIVE", "SANDBOX"]).describe(
    "The PayPal API environment",
  ),
});

const AmazonPayConfigurationOutputSchema = z.object({
  MerchantId: z.string().min(1).max(64).regex(new RegExp("^[A-Z0-9]+$"))
    .describe("The Amazon Pay merchant (seller) ID"),
  StoreId: z.string().min(1).max(128).regex(new RegExp("^[a-zA-Z0-9._-]+$"))
    .describe("The Amazon Pay store (client) ID"),
  AuthorizationTokenArn: SecretInfoSchema.describe(
    "Contains information about a secret in AWS Secrets Manager",
  ),
  AuthorizationTokenJsonKey: z.string().min(1).max(128).describe(
    "The JSON key within the secret that contains the authorization token value",
  ).optional(),
  AuthorizationTokenSource: z.enum(["MANAGED", "EXTERNAL"]).describe(
    "The source of the secret. Use MANAGED for service-managed secrets or EXTERNAL for customer-provided secrets.",
  ).optional(),
  Environment: z.enum(["LIVE", "SANDBOX"]).describe(
    "The Amazon Pay API environment",
  ),
  AmazonPayRegion: z.enum(["NA", "EU", "JP"]).describe(
    "The Amazon Pay region the merchant's authorization token belongs to. AgentCore uses it to pick the Amazon Pay API host.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$"),
  ),
  Value: z.string().min(0).max(256).regex(
    new RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$"),
  ),
});

const SecretReferenceStateSchema = z.object({
  SecretId: z.string(),
  JsonKey: z.string(),
}).partial();

const CoinbaseCdpConfigurationInputStateSchema = z.object({
  ApiKeyId: z.string(),
  ApiKeySecret: z.string(),
  ApiKeySecretSource: z.string(),
  ApiKeySecretConfig: SecretReferenceStateSchema,
  WalletSecret: z.string(),
  WalletSecretSource: z.string(),
  WalletSecretConfig: SecretReferenceStateSchema,
}).partial();

const StripePrivyConfigurationInputStateSchema = z.object({
  AppId: z.string(),
  AppSecret: z.string(),
  AppSecretSource: z.string(),
  AppSecretConfig: SecretReferenceStateSchema,
  AuthorizationPrivateKey: z.string(),
  AuthorizationPrivateKeySource: z.string(),
  AuthorizationPrivateKeyConfig: SecretReferenceStateSchema,
  AuthorizationId: z.string(),
}).partial();

const StripeConfigurationInputStateSchema = z.object({
  RestrictedKey: z.string(),
  RestrictedKeySource: z.string(),
  RestrictedKeyConfig: SecretReferenceStateSchema,
  PublishableKey: z.string(),
}).partial();

const PayPalConfigurationInputStateSchema = z.object({
  ClientId: z.string(),
  ClientSecret: z.string(),
  ClientSecretSource: z.string(),
  ClientSecretConfig: SecretReferenceStateSchema,
  Environment: z.string(),
}).partial();

const AmazonPayConfigurationInputStateSchema = z.object({
  MerchantId: z.string(),
  StoreId: z.string(),
  AuthorizationToken: z.string(),
  AuthorizationTokenSource: z.string(),
  AuthorizationTokenConfig: SecretReferenceStateSchema,
  Environment: z.string(),
  AmazonPayRegion: z.string(),
}).partial();

const SecretInfoStateSchema = z.object({
  SecretArn: z.string(),
}).partial();

const CoinbaseCdpConfigurationOutputStateSchema = z.object({
  ApiKeyId: z.string(),
  ApiKeySecretArn: SecretInfoStateSchema,
  ApiKeySecretJsonKey: z.string(),
  ApiKeySecretSource: z.string(),
  WalletSecretArn: SecretInfoStateSchema,
  WalletSecretJsonKey: z.string(),
  WalletSecretSource: z.string(),
}).partial();

const StripePrivyConfigurationOutputStateSchema = z.object({
  AppId: z.string(),
  AppSecretArn: SecretInfoStateSchema,
  AppSecretJsonKey: z.string(),
  AppSecretSource: z.string(),
  AuthorizationPrivateKeyArn: SecretInfoStateSchema,
  AuthorizationPrivateKeyJsonKey: z.string(),
  AuthorizationPrivateKeySource: z.string(),
  AuthorizationId: z.string(),
}).partial();

const StripeConfigurationOutputStateSchema = z.object({
  RestrictedKeyArn: SecretInfoStateSchema,
  RestrictedKeyJsonKey: z.string(),
  RestrictedKeySource: z.string(),
  PublishableKey: z.string(),
}).partial();

const PayPalConfigurationOutputStateSchema = z.object({
  ClientId: z.string(),
  ClientSecretArn: SecretInfoStateSchema,
  ClientSecretJsonKey: z.string(),
  ClientSecretSource: z.string(),
  Environment: z.string(),
}).partial();

const AmazonPayConfigurationOutputStateSchema = z.object({
  MerchantId: z.string(),
  StoreId: z.string(),
  AuthorizationTokenArn: SecretInfoStateSchema,
  AuthorizationTokenJsonKey: z.string(),
  AuthorizationTokenSource: z.string(),
  Environment: z.string(),
  AmazonPayRegion: z.string(),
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
  Name: z.string().min(1).max(128).regex(new RegExp("^[a-zA-Z0-9\\-_]+$"))
    .describe("Unique name for the payment credential provider").optional(),
  CredentialProviderVendor: z.enum([
    "CoinbaseCDP",
    "StripePrivy",
    "Stripe",
    "PayPal",
    "AmazonPay",
  ]).describe("Supported vendor types for payment providers").optional(),
  ProviderConfigurationInput: z.object({
    CoinbaseCdpConfiguration: CoinbaseCdpConfigurationInputSchema.describe(
      "Coinbase CDP configuration with API credentials",
    ).optional(),
    StripePrivyConfiguration: StripePrivyConfigurationInputSchema.describe(
      "Stripe Privy configuration with credentials",
    ).optional(),
    StripeConfiguration: StripeConfigurationInputSchema.describe(
      "Stripe configuration with a restricted key, supplied inline (MANAGED) or as a Secrets Manager reference (EXTERNAL)",
    ).optional(),
    PayPalConfiguration: PayPalConfigurationInputSchema.describe(
      "PayPal configuration with REST app credentials",
    ).optional(),
    AmazonPayConfiguration: AmazonPayConfigurationInputSchema.describe(
      "Amazon Pay configuration with merchant identifiers and a delegated authorization token",
    ).optional(),
  }).describe(
    "Provider configuration input containing secrets for creation/update",
  ).optional(),
  ProviderConfigurationOutput: z.object({
    CoinbaseCdpConfiguration: CoinbaseCdpConfigurationOutputSchema.describe(
      "Coinbase CDP configuration output with secret ARNs",
    ).optional(),
    StripePrivyConfiguration: StripePrivyConfigurationOutputSchema.describe(
      "Stripe Privy configuration output with secret ARNs",
    ).optional(),
    StripeConfiguration: StripeConfigurationOutputSchema.describe(
      "Stripe configuration output with the restricted key secret ARN",
    ).optional(),
    PayPalConfiguration: PayPalConfigurationOutputSchema.describe(
      "PayPal configuration output with the client secret ARN",
    ).optional(),
    AmazonPayConfiguration: AmazonPayConfigurationOutputSchema.describe(
      "Amazon Pay configuration output with the authorization token secret ARN",
    ).optional(),
  }).describe(
    "Provider configuration output containing secret ARNs (no raw secrets)",
  ).optional(),
  Tags: z.array(TagSchema).describe("Tags for the payment credential provider")
    .optional(),
});

const StateSchema = z.object({
  Name: z.string().optional(),
  CredentialProviderVendor: z.string().optional(),
  ProviderConfigurationInput: z.object({
    CoinbaseCdpConfiguration: CoinbaseCdpConfigurationInputStateSchema,
    StripePrivyConfiguration: StripePrivyConfigurationInputStateSchema,
    StripeConfiguration: StripeConfigurationInputStateSchema,
    PayPalConfiguration: PayPalConfigurationInputStateSchema,
    AmazonPayConfiguration: AmazonPayConfigurationInputStateSchema,
  }).partial().optional(),
  CredentialProviderArn: z.string(),
  ProviderConfigurationOutput: z.object({
    CoinbaseCdpConfiguration: CoinbaseCdpConfigurationOutputStateSchema,
    StripePrivyConfiguration: StripePrivyConfigurationOutputStateSchema,
    StripeConfiguration: StripeConfigurationOutputStateSchema,
    PayPalConfiguration: PayPalConfigurationOutputStateSchema,
    AmazonPayConfiguration: AmazonPayConfigurationOutputStateSchema,
  }).partial().optional(),
  CreatedTime: z.string().optional(),
  LastUpdatedTime: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(1).max(128).regex(new RegExp("^[a-zA-Z0-9\\-_]+$"))
    .describe("Unique name for the payment credential provider").optional(),
  CredentialProviderVendor: z.enum([
    "CoinbaseCDP",
    "StripePrivy",
    "Stripe",
    "PayPal",
    "AmazonPay",
  ]).describe("Supported vendor types for payment providers").optional(),
  ProviderConfigurationInput: z.object({
    CoinbaseCdpConfiguration: CoinbaseCdpConfigurationInputSchema.describe(
      "Coinbase CDP configuration with API credentials",
    ).optional(),
    StripePrivyConfiguration: StripePrivyConfigurationInputSchema.describe(
      "Stripe Privy configuration with credentials",
    ).optional(),
    StripeConfiguration: StripeConfigurationInputSchema.describe(
      "Stripe configuration with a restricted key, supplied inline (MANAGED) or as a Secrets Manager reference (EXTERNAL)",
    ).optional(),
    PayPalConfiguration: PayPalConfigurationInputSchema.describe(
      "PayPal configuration with REST app credentials",
    ).optional(),
    AmazonPayConfiguration: AmazonPayConfigurationInputSchema.describe(
      "Amazon Pay configuration with merchant identifiers and a delegated authorization token",
    ).optional(),
  }).describe(
    "Provider configuration input containing secrets for creation/update",
  ).optional(),
  ProviderConfigurationOutput: z.object({
    CoinbaseCdpConfiguration: CoinbaseCdpConfigurationOutputSchema.describe(
      "Coinbase CDP configuration output with secret ARNs",
    ).optional(),
    StripePrivyConfiguration: StripePrivyConfigurationOutputSchema.describe(
      "Stripe Privy configuration output with secret ARNs",
    ).optional(),
    StripeConfiguration: StripeConfigurationOutputSchema.describe(
      "Stripe configuration output with the restricted key secret ARN",
    ).optional(),
    PayPalConfiguration: PayPalConfigurationOutputSchema.describe(
      "PayPal configuration output with the client secret ARN",
    ).optional(),
    AmazonPayConfiguration: AmazonPayConfigurationOutputSchema.describe(
      "Amazon Pay configuration output with the authorization token secret ARN",
    ).optional(),
  }).describe(
    "Provider configuration output containing secret ARNs (no raw secrets)",
  ).optional(),
  Tags: z.array(TagSchema).describe("Tags for the payment credential provider")
    .optional(),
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

/** Swamp extension model for BedrockAgentCore PaymentCredentialProvider. Registered at `@swamp/aws/bedrockagentcore/payment-credential-provider`. */
export const model = {
  type: "@swamp/aws/bedrockagentcore/payment-credential-provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.06.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.06.1",
      description: "Added: accessKeyId, secretAccessKey, sessionToken, region",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.17.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.22.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.22.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.24.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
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
      description: "BedrockAgentCore PaymentCredentialProvider resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a BedrockAgentCore PaymentCredentialProvider",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["CredentialProviderVendor", "Name"].filter((k) =>
          g[k] === undefined
        );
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
          "AWS::BedrockAgentCore::PaymentCredentialProvider",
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
      description: "Get a BedrockAgentCore PaymentCredentialProvider",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the BedrockAgentCore PaymentCredentialProvider",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::BedrockAgentCore::PaymentCredentialProvider",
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
      description: "Update a BedrockAgentCore PaymentCredentialProvider",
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
          "AWS::BedrockAgentCore::PaymentCredentialProvider",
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
          "AWS::BedrockAgentCore::PaymentCredentialProvider",
          identifier,
          currentState,
          desiredState,
          [
            "Name",
            "CredentialProviderVendor",
            "ProviderConfigurationInput/AmazonPayConfiguration/MerchantId",
            "ProviderConfigurationInput/AmazonPayConfiguration/AmazonPayRegion",
            "ProviderConfigurationInput/AmazonPayConfiguration/AuthorizationTokenSource",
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
      description: "Delete a BedrockAgentCore PaymentCredentialProvider",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the BedrockAgentCore PaymentCredentialProvider",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::BedrockAgentCore::PaymentCredentialProvider",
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
          { "primary": ["CredentialProviderArn"] },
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
      description:
        "Sync BedrockAgentCore PaymentCredentialProvider state from AWS",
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
            "AWS::BedrockAgentCore::PaymentCredentialProvider",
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
      description: "List BedrockAgentCore PaymentCredentialProvider resources",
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
          "AWS::BedrockAgentCore::PaymentCredentialProvider",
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
