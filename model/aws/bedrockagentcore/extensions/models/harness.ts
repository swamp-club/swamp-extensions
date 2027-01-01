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

// Auto-generated extension model for @swamp/aws/bedrockagentcore/harness
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for BedrockAgentCore Harness (AWS::BedrockAgentCore::Harness).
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

const LifecycleConfigurationSchema = z.object({
  IdleRuntimeSessionTimeout: z.number().int().min(60).max(28800).describe(
    "Timeout in seconds for idle runtime sessions. When a session remains idle for this duration, it will be automatically terminated. Valid range: 60 to 28800 seconds (8 hours), and must be less than or equal to MaxLifetime. Default: 900 seconds (15 minutes).",
  ).optional(),
  MaxLifetime: z.number().int().min(60).max(28800).describe(
    "Maximum lifetime for the instance in seconds. Once reached, instances will be automatically terminated and replaced. Valid range: 60 to 28800 seconds (8 hours). Default: 28800 seconds (8 hours).",
  ).optional(),
});

const VpcConfigSchema = z.object({
  SecurityGroups: z.array(
    z.string().regex(new RegExp("^sg-[0-9a-zA-Z]{8,17}$")),
  ),
  Subnets: z.array(z.string().regex(new RegExp("^subnet-[0-9a-zA-Z]{8,17}$"))),
});

const NetworkConfigurationSchema = z.object({
  NetworkMode: z.enum(["PUBLIC", "VPC"]),
  NetworkModeConfig: VpcConfigSchema.optional(),
});

const SessionStorageConfigurationSchema = z.object({
  MountPath: z.string().min(6).max(200).regex(
    new RegExp("^/mnt/[a-zA-Z0-9._-]+/?$"),
  ),
});

const S3FilesAccessPointConfigurationSchema = z.object({
  AccessPointArn: z.string().max(256).regex(
    new RegExp(
      "^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system/fs-[0-9a-f]{17,40}/access-point/fsap-[0-9a-f]{17,40}$",
    ),
  ),
  MountPath: z.string().min(6).max(200).regex(
    new RegExp("^/mnt/[a-zA-Z0-9._-]+/?$"),
  ),
});

const EfsAccessPointConfigurationSchema = z.object({
  AccessPointArn: z.string().max(128).regex(
    new RegExp(
      "^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point/fsap-[0-9a-f]{8,40}$",
    ),
  ),
  MountPath: z.string().min(6).max(200).regex(
    new RegExp("^/mnt/[a-zA-Z0-9._-]+/?$"),
  ),
});

const FilesystemConfigurationSchema = z.object({
  SessionStorage: SessionStorageConfigurationSchema.optional(),
  S3FilesAccessPoint: S3FilesAccessPointConfigurationSchema.describe(
    "Configuration for an Amazon S3 Files access point to mount into the AgentCore Runtime.",
  ).optional(),
  EfsAccessPoint: EfsAccessPointConfigurationSchema.describe(
    "Configuration for an Amazon EFS access point to mount into the AgentCore Runtime.",
  ).optional(),
});

const HarnessAgentCoreRuntimeEnvironmentSchema = z.object({
  LifecycleConfiguration: LifecycleConfigurationSchema.optional(),
  NetworkConfiguration: NetworkConfigurationSchema.optional(),
  FilesystemConfigurations: z.array(FilesystemConfigurationSchema).optional(),
});

const ContainerConfigurationSchema = z.object({
  ContainerUri: z.string().min(1).max(1024).regex(
    new RegExp(
      "^(([0-9]{12})\\.dkr\\.ecr\\.([a-z0-9-]+)\\.amazonaws\\.com(\\.cn)?|public\\.ecr\\.aws)/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(?::([^:@]{1,300}))?(?:@(.+))?$",
    ),
  ).describe("The ECR URI of the container."),
});

const ClaimMatchValueTypeSchema = z.object({
  MatchValueString: z.string().min(1).max(255).regex(
    new RegExp("^[A-Za-z0-9_.-]+$"),
  ).optional(),
  MatchValueStringList: z.array(
    z.string().min(1).max(255).regex(new RegExp("^[A-Za-z0-9_.-]+$")),
  ).optional(),
});

const AuthorizingClaimMatchValueTypeSchema = z.object({
  ClaimMatchValue: ClaimMatchValueTypeSchema,
  ClaimMatchOperator: z.enum(["EQUALS", "CONTAINS", "CONTAINS_ANY"]),
});

const CustomClaimValidationTypeSchema = z.object({
  InboundTokenClaimName: z.string().min(1).max(255).regex(
    new RegExp("^[A-Za-z0-9_.-:]+$"),
  ),
  InboundTokenClaimValueType: z.enum(["STRING", "STRING_ARRAY"]),
  AuthorizingClaimMatchValue: AuthorizingClaimMatchValueTypeSchema,
});

const SelfManagedLatticeResourceSchema = z.object({
  ResourceConfigurationIdentifier: z.string().min(20).max(2048).regex(
    new RegExp(
      "^((rcfg-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration/rcfg-[0-9a-z]{17}))$",
    ),
  ),
});

const ManagedVpcResourceSchema = z.object({
  VpcIdentifier: z.string().regex(
    new RegExp("^vpc-(([0-9a-z]{8})|([0-9a-z]{17}))$"),
  ),
  SubnetIds: z.array(
    z.string().regex(new RegExp("^subnet-[0-9a-zA-Z]{8,17}$")),
  ),
  EndpointIpAddressType: z.enum(["IPV4", "IPV6"]),
  SecurityGroupIds: z.array(
    z.string().regex(new RegExp("^sg-(([0-9a-z]{8})|([0-9a-z]{17}))$")),
  ).optional(),
  Tags: z.record(
    z.string(),
    z.string().max(256).regex(new RegExp("^[a-zA-Z0-9\\s_.:/=+\\-@]*$")),
  ).optional(),
  RoutingDomain: z.string().min(3).max(255).optional(),
});

const PrivateEndpointSchema = z.object({
  SelfManagedLatticeResource: SelfManagedLatticeResourceSchema.describe(
    "Configuration for connecting to a private resource using a self-managed VPC Lattice resource configuration.",
  ).optional(),
  ManagedVpcResource: ManagedVpcResourceSchema.describe(
    "Configuration for a service-managed VPC endpoint.",
  ).optional(),
});

const PrivateEndpointOverrideSchema = z.object({
  Domain: z.string().min(1).max(253),
  PrivateEndpoint: PrivateEndpointSchema.describe(
    "Private endpoint configuration for connecting to the OpenID Connect discovery endpoint over a private network.",
  ),
});

const CustomJWTAuthorizerConfigurationSchema = z.object({
  DiscoveryUrl: z.string().regex(
    new RegExp("^.+/\\.well-known/openid-configuration$"),
  ),
  AllowedAudience: z.array(z.string()).optional(),
  AllowedClients: z.array(z.string()).optional(),
  AllowedScopes: z.array(
    z.string().min(1).max(255).regex(
      new RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$"),
    ),
  ).optional(),
  AdvertisedScopeMapping: z.record(
    z.string(),
    z.string().min(1).max(255).regex(
      new RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$"),
    ),
  ).describe(
    "A map that associates each scope in AllowedScopes with a corresponding advertised scope value. The advertised scope appears in OAuth protected resource metadata and WWW-Authenticate response headers.",
  ).optional(),
  CustomClaims: z.array(CustomClaimValidationTypeSchema).optional(),
  PrivateEndpoint: PrivateEndpointSchema.describe(
    "Private endpoint configuration for connecting to the OpenID Connect discovery endpoint over a private network.",
  ).optional(),
  PrivateEndpointOverrides: z.array(PrivateEndpointOverrideSchema).optional(),
});

const HarnessBedrockModelConfigSchema = z.object({
  ModelId: z.string(),
  MaxTokens: z.number().int().min(1).optional(),
  Temperature: z.number().min(0).max(2).optional(),
  TopP: z.number().min(0).max(1).optional(),
  ApiFormat: z.enum(["converse_stream", "responses", "chat_completions"])
    .optional(),
  AdditionalParams: z.record(z.string(), z.unknown()).describe(
    "Provider-specific parameters passed through to the model provider unchanged.",
  ).optional(),
});

const HarnessOpenAiModelConfigSchema = z.object({
  ModelId: z.string(),
  ApiKeyArn: z.string().regex(
    new RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:token-vault/[a-zA-Z0-9-.]+/apikeycredentialprovider/[a-zA-Z0-9-.]+$",
    ),
  ),
  ApiBase: z.string().min(1).max(16383).describe(
    "Optional custom endpoint URL for an OpenAI-compatible endpoint.",
  ).optional(),
  MaxTokens: z.number().int().min(1).optional(),
  Temperature: z.number().min(0).max(2).optional(),
  TopP: z.number().min(0).max(1).optional(),
  ApiFormat: z.enum(["chat_completions", "responses"]).optional(),
  AdditionalParams: z.record(z.string(), z.unknown()).describe(
    "Provider-specific parameters passed through to the model provider unchanged.",
  ).optional(),
});

const HarnessGeminiModelConfigSchema = z.object({
  ModelId: z.string(),
  ApiKeyArn: z.string().regex(
    new RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:token-vault/[a-zA-Z0-9-.]+/apikeycredentialprovider/[a-zA-Z0-9-.]+$",
    ),
  ),
  MaxTokens: z.number().int().min(1).optional(),
  Temperature: z.number().min(0).max(2).optional(),
  TopP: z.number().min(0).max(1).optional(),
  TopK: z.number().int().min(0).max(500).optional(),
  AdditionalParams: z.record(z.string(), z.unknown()).describe(
    "Provider-specific parameters passed through to the Gemini model provider unchanged.",
  ).optional(),
});

const HarnessLiteLlmModelConfigSchema = z.object({
  ModelId: z.string(),
  ApiKeyArn: z.string().regex(
    new RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:token-vault/[a-zA-Z0-9-.]+/apikeycredentialprovider/[a-zA-Z0-9-.]+$",
    ),
  ).optional(),
  ApiBase: z.string().min(1).max(16383).optional(),
  MaxTokens: z.number().int().min(1).optional(),
  Temperature: z.number().min(0).max(2).optional(),
  TopP: z.number().min(0).max(1).optional(),
  AdditionalParams: z.record(z.string(), z.unknown()).describe(
    "Provider-specific parameters passed through to LiteLLM unchanged.",
  ).optional(),
});

const HarnessSystemContentBlockSchema = z.object({
  Text: z.string().min(1).describe(
    "The text content of the system prompt block.",
  ),
});

const IamCredentialProviderSchema = z.object({
  Service: z.string().min(1).max(64).regex(new RegExp("^[a-zA-Z0-9._-]+$"))
    .describe("The AWS service name used for SigV4 signing."),
  Region: z.string().min(1).max(32).regex(new RegExp("^[a-zA-Z0-9-]+$"))
    .describe("The AWS Region used for SigV4 signing.").optional(),
});

const HarnessRemoteMcpOutboundAuthSchema = z.object({
  AwsIam: IamCredentialProviderSchema.describe(
    "SigV4-sign requests using the harness execution role. Region defaults to the harness Region if omitted.",
  ).optional(),
  None: z.record(z.string(), z.unknown()).describe("No authentication.")
    .optional(),
});

const HarnessRemoteMcpConfigSchema = z.object({
  Url: z.string().min(1).max(16383),
  Headers: z.record(z.string(), z.string().min(1).max(16383)).optional(),
  OutboundAuth: HarnessRemoteMcpOutboundAuthSchema.describe(
    "How the harness authenticates to this MCP endpoint. Defaults to None if omitted.",
  ).optional(),
});

const HarnessAgentCoreBrowserConfigSchema = z.object({
  BrowserArn: z.string().regex(
    new RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):browser(-custom)?/(aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
    ),
  ).optional(),
});

const OAuthCredentialProviderSchema = z.object({
  ProviderArn: z.string().regex(
    new RegExp("^arn:([^:]*):([^:]*):([^:]*):([0-9]{12})?:(.+)$"),
  ),
  Scopes: z.array(z.string().min(1).max(64)),
  CustomParameters: z.record(z.string(), z.string().min(1).max(2048))
    .optional(),
  GrantType: z.enum([
    "CLIENT_CREDENTIALS",
    "AUTHORIZATION_CODE",
    "TOKEN_EXCHANGE",
  ]).optional(),
  DefaultReturnUrl: z.string().min(1).max(2048).regex(
    new RegExp("^\\w+:(\\/?\\/?)[^\\s]+$"),
  ).optional(),
});

const HarnessGatewayOutboundAuthSchema = z.object({
  AwsIam: z.record(z.string(), z.unknown()).optional(),
  None: z.record(z.string(), z.unknown()).optional(),
  Oauth: OAuthCredentialProviderSchema.optional(),
});

const HarnessAgentCoreGatewayConfigSchema = z.object({
  GatewayArn: z.string().regex(
    new RegExp(
      "^arn:aws(|-cn|-us-gov):bedrock-agentcore:[a-z0-9-]{1,20}:[0-9]{12}:gateway/([0-9a-z][-]?){1,48}-[a-z0-9]{10}$",
    ),
  ),
  OutboundAuth: HarnessGatewayOutboundAuthSchema.optional(),
});

const HarnessInlineFunctionConfigSchema = z.object({
  Description: z.string().min(1).max(4096),
  InputSchema: z.record(z.string(), z.unknown()).describe(
    "JSON Schema describing the tool's input parameters.",
  ),
});

const HarnessAgentCoreCodeInterpreterConfigSchema = z.object({
  CodeInterpreterArn: z.string().regex(
    new RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):code-interpreter(-custom)?/(aws\\.codeinterpreter\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
    ),
  ).optional(),
});

const HarnessToolConfigurationSchema = z.object({
  RemoteMcp: HarnessRemoteMcpConfigSchema.optional(),
  AgentCoreBrowser: HarnessAgentCoreBrowserConfigSchema.optional(),
  AgentCoreGateway: HarnessAgentCoreGatewayConfigSchema.optional(),
  InlineFunction: HarnessInlineFunctionConfigSchema.optional(),
  AgentCoreCodeInterpreter: HarnessAgentCoreCodeInterpreterConfigSchema
    .optional(),
});

const HarnessToolSchema = z.object({
  Type: z.enum([
    "remote_mcp",
    "agentcore_browser",
    "agentcore_gateway",
    "inline_function",
    "agentcore_code_interpreter",
  ]),
  Name: z.string().min(1).max(64).regex(new RegExp("^[a-zA-Z0-9_-]+$"))
    .optional(),
  Config: HarnessToolConfigurationSchema.optional(),
});

const HarnessSkillS3SourceSchema = z.object({
  Uri: z.string().min(5).regex(new RegExp("^s3://")).describe(
    "The S3 URI pointing to the skill directory (e.g., s3://bucket/skills/my-skill/).",
  ),
});

const HarnessSkillGitAuthSchema = z.object({
  CredentialArn: z.string().regex(
    new RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:token-vault/[a-zA-Z0-9-.]+/apikeycredentialprovider/[a-zA-Z0-9-.]+$",
    ),
  ).describe(
    "The ARN of the credential in AgentCore Identity containing the password or personal access token.",
  ),
  Username: z.string().describe(
    "Username for authentication. Defaults to 'oauth2' if not specified.",
  ).optional(),
});

const HarnessSkillGitSourceSchema = z.object({
  Url: z.string().min(8).regex(new RegExp("^https://")).describe(
    "The HTTPS URL of the git repository.",
  ),
  Path: z.string().describe(
    "Subdirectory within the repository containing the skill.",
  ).optional(),
  Auth: HarnessSkillGitAuthSchema.describe(
    "Authentication configuration for accessing a private git repository.",
  ).optional(),
});

const HarnessSkillAwsSkillsSourceSchema = z.object({
  Paths: z.array(
    z.string().min(1).max(4096).regex(new RegExp("^([^*?\\[\\]]|\\*)+$")),
  ).describe(
    "Optionally filter allowed skills with glob syntax, e.g., ['core-skills/*'].",
  ).optional(),
});

const HarnessSkillSchema = z.object({
  Path: z.string().min(1).describe(
    "The filesystem path to the skill definition.",
  ).optional(),
  S3: HarnessSkillS3SourceSchema.describe("An S3 source containing the skill.")
    .optional(),
  Git: HarnessSkillGitSourceSchema.describe(
    "A git repository containing the skill, cloned over HTTPS.",
  ).optional(),
  AwsSkills: HarnessSkillAwsSkillsSourceSchema.describe(
    "AWS Skills baked into the Harness's underlying Runtime.",
  ).optional(),
});

const HarnessHookLambdaTargetSchema = z.object({
  Arn: z.string().min(20).max(2048).regex(
    new RegExp("^arn:aws(-[^:]+)?:lambda:[a-z0-9-]+:[0-9]{12}:function:.+$"),
  ).describe("The ARN of the Lambda function."),
  TimeoutSeconds: z.number().int().min(1).max(900).describe(
    "The maximum number of seconds to wait for the Lambda response. Defaults to 60.",
  ).optional(),
  FailureMode: z.enum(["allow", "deny"]).describe(
    "Whether the agent loop continues or stops when the Lambda invocation fails. Defaults to deny.",
  ).optional(),
});

const HarnessHookSnsTargetSchema = z.object({
  Arn: z.string().min(20).max(2048).regex(
    new RegExp("^arn:aws(-[^:]+)?:sns:[a-z0-9-]+:[0-9]{12}:.+$"),
  ).describe("The ARN of the SNS topic."),
});

const HarnessHookEventBridgeTargetSchema = z.object({
  Arn: z.string().min(20).max(2048).regex(
    new RegExp("^arn:aws(-[^:]+)?:events:[a-z0-9-]+:[0-9]{12}:event-bus/.+$"),
  ).describe("The ARN of the EventBridge event bus."),
});

const HarnessHookTargetSchema = z.object({
  Lambda: HarnessHookLambdaTargetSchema.describe(
    "A Lambda function invoked synchronously for a lifecycle hook.",
  ).optional(),
  Sns: HarnessHookSnsTargetSchema.describe(
    "An SNS topic that receives lifecycle hook events asynchronously.",
  ).optional(),
  EventBridge: HarnessHookEventBridgeTargetSchema.describe(
    "An EventBridge event bus that receives lifecycle hook events asynchronously.",
  ).optional(),
});

const HarnessBeforeInvocationHookSchema = z.object({
  Name: z.string().min(1).max(64).regex(new RegExp("^[a-zA-Z0-9_-]+$"))
    .describe("The unique name of the hook."),
  Target: HarnessHookTargetSchema.describe(
    "The destination that receives lifecycle hook events.",
  ),
});

const HarnessAfterInvocationHookSchema = z.object({
  Name: z.string().min(1).max(64).regex(new RegExp("^[a-zA-Z0-9_-]+$"))
    .describe("The unique name of the hook."),
  Target: HarnessHookTargetSchema.describe(
    "The destination that receives lifecycle hook events.",
  ),
});

const HarnessBeforeToolCallHookSchema = z.object({
  Name: z.string().min(1).max(64).regex(new RegExp("^[a-zA-Z0-9_-]+$"))
    .describe("The unique name of the hook."),
  Target: HarnessHookTargetSchema.describe(
    "The destination that receives lifecycle hook events.",
  ),
});

const HarnessAfterToolCallHookSchema = z.object({
  Name: z.string().min(1).max(64).regex(new RegExp("^[a-zA-Z0-9_-]+$"))
    .describe("The unique name of the hook."),
  Target: HarnessHookTargetSchema.describe(
    "The destination that receives lifecycle hook events.",
  ),
});

const HarnessHookSchema = z.object({
  BeforeInvocation: HarnessBeforeInvocationHookSchema.describe(
    "A hook that runs before an agent invocation.",
  ).optional(),
  AfterInvocation: HarnessAfterInvocationHookSchema.describe(
    "A hook that runs after an agent invocation.",
  ).optional(),
  BeforeToolCall: HarnessBeforeToolCallHookSchema.describe(
    "A hook that runs before each tool call.",
  ).optional(),
  AfterToolCall: HarnessAfterToolCallHookSchema.describe(
    "A hook that runs after each tool call.",
  ).optional(),
});

const HarnessAgentCoreMemoryRetrievalConfigSchema = z.object({
  TopK: z.number().int().describe(
    "Maximum number of memory records to retrieve.",
  ).optional(),
  RelevanceScore: z.number().describe(
    "Minimum relevance score for retrieved memories.",
  ).optional(),
  StrategyId: z.string().optional(),
});

const HarnessAgentCoreMemoryConfigurationSchema = z.object({
  Arn: z.string().regex(
    new RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:memory/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
    ),
  ),
  ActorId: z.string().optional(),
  MessagesCount: z.number().int().optional(),
  RetrievalConfig: z.record(
    z.string(),
    HarnessAgentCoreMemoryRetrievalConfigSchema,
  ).optional(),
});

const HarnessManagedMemoryConfigurationSchema = z.object({
  Strategies: z.array(
    z.enum(["SEMANTIC", "SUMMARIZATION", "USER_PREFERENCE", "EPISODIC"]),
  ).describe("Strategy types to enable. Defaults to [SEMANTIC, SUMMARIZATION].")
    .optional(),
  EventExpiryDuration: z.number().int().min(3).max(365).describe(
    "Event retention in days. Defaults to 30.",
  ).optional(),
  EncryptionKeyArn: z.string().describe(
    "Customer-managed KMS key ARN. Defaults to AWS-owned key. Not updatable after creation.",
  ).optional(),
});

const HarnessSlidingWindowConfigurationSchema = z.object({
  MessagesCount: z.number().int().optional(),
});

const HarnessSummarizationConfigurationSchema = z.object({
  SummaryRatio: z.number().optional(),
  PreserveRecentMessages: z.number().int().optional(),
  SummarizationSystemPrompt: z.string().optional(),
});

const HarnessTruncationStrategyConfigurationSchema = z.object({
  SlidingWindow: HarnessSlidingWindowConfigurationSchema.optional(),
  Summarization: HarnessSummarizationConfigurationSchema.optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9\\s_.:/=+\\-@]*$"),
  ),
  Value: z.string().min(0).max(256).regex(
    new RegExp("^[a-zA-Z0-9\\s_.:/=+\\-@]*$"),
  ),
});

const LifecycleConfigurationStateSchema = z.object({
  IdleRuntimeSessionTimeout: z.number(),
  MaxLifetime: z.number(),
}).partial();

const VpcConfigStateSchema = z.object({
  SecurityGroups: z.array(z.string()),
  Subnets: z.array(z.string()),
}).partial();

const NetworkConfigurationStateSchema = z.object({
  NetworkMode: z.string(),
  NetworkModeConfig: VpcConfigStateSchema,
}).partial();

const SessionStorageConfigurationStateSchema = z.object({
  MountPath: z.string(),
}).partial();

const S3FilesAccessPointConfigurationStateSchema = z.object({
  AccessPointArn: z.string(),
  MountPath: z.string(),
}).partial();

const EfsAccessPointConfigurationStateSchema = z.object({
  AccessPointArn: z.string(),
  MountPath: z.string(),
}).partial();

const FilesystemConfigurationStateSchema = z.object({
  SessionStorage: SessionStorageConfigurationStateSchema,
  S3FilesAccessPoint: S3FilesAccessPointConfigurationStateSchema,
  EfsAccessPoint: EfsAccessPointConfigurationStateSchema,
}).partial();

const HarnessAgentCoreRuntimeEnvironmentStateSchema = z.object({
  AgentRuntimeArn: z.string(),
  AgentRuntimeName: z.string(),
  AgentRuntimeId: z.string(),
  LifecycleConfiguration: LifecycleConfigurationStateSchema,
  NetworkConfiguration: NetworkConfigurationStateSchema,
  FilesystemConfigurations: z.array(FilesystemConfigurationStateSchema),
}).partial();

const ContainerConfigurationStateSchema = z.object({
  ContainerUri: z.string(),
}).partial();

const ClaimMatchValueTypeStateSchema = z.object({
  MatchValueString: z.string(),
  MatchValueStringList: z.array(z.string()),
}).partial();

const AuthorizingClaimMatchValueTypeStateSchema = z.object({
  ClaimMatchValue: ClaimMatchValueTypeStateSchema,
  ClaimMatchOperator: z.string(),
}).partial();

const CustomClaimValidationTypeStateSchema = z.object({
  InboundTokenClaimName: z.string(),
  InboundTokenClaimValueType: z.string(),
  AuthorizingClaimMatchValue: AuthorizingClaimMatchValueTypeStateSchema,
}).partial();

const SelfManagedLatticeResourceStateSchema = z.object({
  ResourceConfigurationIdentifier: z.string(),
}).partial();

const ManagedVpcResourceStateSchema = z.object({
  VpcIdentifier: z.string(),
  SubnetIds: z.array(z.string()),
  EndpointIpAddressType: z.string(),
  SecurityGroupIds: z.array(z.string()),
  Tags: z.record(z.string(), z.unknown()),
  RoutingDomain: z.string(),
}).partial();

const PrivateEndpointStateSchema = z.object({
  SelfManagedLatticeResource: SelfManagedLatticeResourceStateSchema,
  ManagedVpcResource: ManagedVpcResourceStateSchema,
}).partial();

const PrivateEndpointOverrideStateSchema = z.object({
  Domain: z.string(),
  PrivateEndpoint: PrivateEndpointStateSchema,
}).partial();

const CustomJWTAuthorizerConfigurationStateSchema = z.object({
  DiscoveryUrl: z.string(),
  AllowedAudience: z.array(z.string()),
  AllowedClients: z.array(z.string()),
  AllowedScopes: z.array(z.string()),
  AdvertisedScopeMapping: z.record(z.string(), z.unknown()),
  CustomClaims: z.array(CustomClaimValidationTypeStateSchema),
  PrivateEndpoint: PrivateEndpointStateSchema,
  PrivateEndpointOverrides: z.array(PrivateEndpointOverrideStateSchema),
}).partial();

const HarnessBedrockModelConfigStateSchema = z.object({
  ModelId: z.string(),
  MaxTokens: z.number(),
  Temperature: z.number(),
  TopP: z.number(),
  ApiFormat: z.string(),
  AdditionalParams: z.record(z.string(), z.unknown()),
}).partial();

const HarnessOpenAiModelConfigStateSchema = z.object({
  ModelId: z.string(),
  ApiKeyArn: z.string(),
  ApiBase: z.string(),
  MaxTokens: z.number(),
  Temperature: z.number(),
  TopP: z.number(),
  ApiFormat: z.string(),
  AdditionalParams: z.record(z.string(), z.unknown()),
}).partial();

const HarnessGeminiModelConfigStateSchema = z.object({
  ModelId: z.string(),
  ApiKeyArn: z.string(),
  MaxTokens: z.number(),
  Temperature: z.number(),
  TopP: z.number(),
  TopK: z.number(),
  AdditionalParams: z.record(z.string(), z.unknown()),
}).partial();

const HarnessLiteLlmModelConfigStateSchema = z.object({
  ModelId: z.string(),
  ApiKeyArn: z.string(),
  ApiBase: z.string(),
  MaxTokens: z.number(),
  Temperature: z.number(),
  TopP: z.number(),
  AdditionalParams: z.record(z.string(), z.unknown()),
}).partial();

const HarnessSystemContentBlockStateSchema = z.object({
  Text: z.string(),
}).partial();

const IamCredentialProviderStateSchema = z.object({
  Service: z.string(),
  Region: z.string(),
}).partial();

const HarnessRemoteMcpOutboundAuthStateSchema = z.object({
  AwsIam: IamCredentialProviderStateSchema,
  None: z.record(z.string(), z.unknown()),
}).partial();

const HarnessRemoteMcpConfigStateSchema = z.object({
  Url: z.string(),
  Headers: z.record(z.string(), z.unknown()),
  OutboundAuth: HarnessRemoteMcpOutboundAuthStateSchema,
}).partial();

const HarnessAgentCoreBrowserConfigStateSchema = z.object({
  BrowserArn: z.string(),
}).partial();

const OAuthCredentialProviderStateSchema = z.object({
  ProviderArn: z.string(),
  Scopes: z.array(z.string()),
  CustomParameters: z.record(z.string(), z.unknown()),
  GrantType: z.string(),
  DefaultReturnUrl: z.string(),
}).partial();

const HarnessGatewayOutboundAuthStateSchema = z.object({
  AwsIam: z.record(z.string(), z.unknown()),
  None: z.record(z.string(), z.unknown()),
  Oauth: OAuthCredentialProviderStateSchema,
}).partial();

const HarnessAgentCoreGatewayConfigStateSchema = z.object({
  GatewayArn: z.string(),
  OutboundAuth: HarnessGatewayOutboundAuthStateSchema,
}).partial();

const HarnessInlineFunctionConfigStateSchema = z.object({
  Description: z.string(),
  InputSchema: z.record(z.string(), z.unknown()),
}).partial();

const HarnessAgentCoreCodeInterpreterConfigStateSchema = z.object({
  CodeInterpreterArn: z.string(),
}).partial();

const HarnessToolConfigurationStateSchema = z.object({
  RemoteMcp: HarnessRemoteMcpConfigStateSchema,
  AgentCoreBrowser: HarnessAgentCoreBrowserConfigStateSchema,
  AgentCoreGateway: HarnessAgentCoreGatewayConfigStateSchema,
  InlineFunction: HarnessInlineFunctionConfigStateSchema,
  AgentCoreCodeInterpreter: HarnessAgentCoreCodeInterpreterConfigStateSchema,
}).partial();

const HarnessToolStateSchema = z.object({
  Type: z.string(),
  Name: z.string(),
  Config: HarnessToolConfigurationStateSchema,
}).partial();

const HarnessSkillS3SourceStateSchema = z.object({
  Uri: z.string(),
}).partial();

const HarnessSkillGitAuthStateSchema = z.object({
  CredentialArn: z.string(),
  Username: z.string(),
}).partial();

const HarnessSkillGitSourceStateSchema = z.object({
  Url: z.string(),
  Path: z.string(),
  Auth: HarnessSkillGitAuthStateSchema,
}).partial();

const HarnessSkillAwsSkillsSourceStateSchema = z.object({
  Paths: z.array(z.string()),
}).partial();

const HarnessSkillStateSchema = z.object({
  Path: z.string(),
  S3: HarnessSkillS3SourceStateSchema,
  Git: HarnessSkillGitSourceStateSchema,
  AwsSkills: HarnessSkillAwsSkillsSourceStateSchema,
}).partial();

const HarnessHookLambdaTargetStateSchema = z.object({
  Arn: z.string(),
  TimeoutSeconds: z.number(),
  FailureMode: z.string(),
}).partial();

const HarnessHookSnsTargetStateSchema = z.object({
  Arn: z.string(),
}).partial();

const HarnessHookEventBridgeTargetStateSchema = z.object({
  Arn: z.string(),
}).partial();

const HarnessHookTargetStateSchema = z.object({
  Lambda: HarnessHookLambdaTargetStateSchema,
  Sns: HarnessHookSnsTargetStateSchema,
  EventBridge: HarnessHookEventBridgeTargetStateSchema,
}).partial();

const HarnessBeforeInvocationHookStateSchema = z.object({
  Name: z.string(),
  Target: HarnessHookTargetStateSchema,
}).partial();

const HarnessAfterInvocationHookStateSchema = z.object({
  Name: z.string(),
  Target: HarnessHookTargetStateSchema,
}).partial();

const HarnessBeforeToolCallHookStateSchema = z.object({
  Name: z.string(),
  Target: HarnessHookTargetStateSchema,
}).partial();

const HarnessAfterToolCallHookStateSchema = z.object({
  Name: z.string(),
  Target: HarnessHookTargetStateSchema,
}).partial();

const HarnessHookStateSchema = z.object({
  BeforeInvocation: HarnessBeforeInvocationHookStateSchema,
  AfterInvocation: HarnessAfterInvocationHookStateSchema,
  BeforeToolCall: HarnessBeforeToolCallHookStateSchema,
  AfterToolCall: HarnessAfterToolCallHookStateSchema,
}).partial();

const HarnessAgentCoreMemoryConfigurationStateSchema = z.object({
  Arn: z.string(),
  ActorId: z.string(),
  MessagesCount: z.number(),
  RetrievalConfig: z.record(z.string(), z.unknown()),
}).partial();

const HarnessManagedMemoryConfigurationStateSchema = z.object({
  Arn: z.string(),
  Strategies: z.array(z.string()),
  EventExpiryDuration: z.number(),
  EncryptionKeyArn: z.string(),
}).partial();

const HarnessSlidingWindowConfigurationStateSchema = z.object({
  MessagesCount: z.number(),
}).partial();

const HarnessSummarizationConfigurationStateSchema = z.object({
  SummaryRatio: z.number(),
  PreserveRecentMessages: z.number(),
  SummarizationSystemPrompt: z.string(),
}).partial();

const HarnessTruncationStrategyConfigurationStateSchema = z.object({
  SlidingWindow: HarnessSlidingWindowConfigurationStateSchema,
  Summarization: HarnessSummarizationConfigurationStateSchema,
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
  HarnessName: z.string().regex(new RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,39}$"))
    .describe("The name of the harness.").optional(),
  ExecutionRoleArn: z.string().min(1).max(2048).regex(
    new RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role/.+$"),
  ).describe("The ARN of the IAM role that the harness assumes when running.")
    .optional(),
  Environment: z.object({
    AgentCoreRuntimeEnvironment: HarnessAgentCoreRuntimeEnvironmentSchema
      .optional(),
  }).describe(
    "The compute environment configuration for the harness, including underlying runtime information.",
  ).optional(),
  EnvironmentArtifact: z.object({
    ContainerConfiguration: ContainerConfigurationSchema.optional(),
  }).describe(
    "The environment artifact for the harness, such as a custom container image.",
  ).optional(),
  EnvironmentVariables: z.record(z.string(), z.string().min(0).max(5000))
    .describe(
      "Environment variables to set in the harness runtime environment.",
    ).optional(),
  AuthorizerConfiguration: z.object({
    CustomJWTAuthorizer: CustomJWTAuthorizerConfigurationSchema.optional(),
  }).describe(
    "The inbound authorization configuration for authenticating incoming requests.",
  ).optional(),
  Model: z.object({
    BedrockModelConfig: HarnessBedrockModelConfigSchema.optional(),
    OpenAiModelConfig: HarnessOpenAiModelConfigSchema.optional(),
    GeminiModelConfig: HarnessGeminiModelConfigSchema.optional(),
    LiteLlmModelConfig: HarnessLiteLlmModelConfigSchema.optional(),
  }).describe("The model configuration for the harness.").optional(),
  SystemPrompt: z.array(HarnessSystemContentBlockSchema).describe(
    "The system prompt that defines the agent's behavior.",
  ).optional(),
  Tools: z.array(HarnessToolSchema).describe(
    "The tools available to the agent.",
  ).optional(),
  Skills: z.array(HarnessSkillSchema).describe(
    "The skills available to the agent.",
  ).optional(),
  AllowedTools: z.array(
    z.string().min(1).max(64).regex(new RegExp("^(\\*|@?[^/]+(/[^/]+)?)$")),
  ).describe("The tools that the agent is allowed to use.").optional(),
  Hooks: z.array(HarnessHookSchema).describe(
    "Lifecycle hooks that fire at well-defined points in the agent loop for policy enforcement, audit, and governance.",
  ).optional(),
  Memory: z.object({
    AgentCoreMemoryConfiguration: HarnessAgentCoreMemoryConfigurationSchema
      .optional(),
    ManagedMemoryConfiguration: HarnessManagedMemoryConfigurationSchema
      .describe(
        "Configuration for managed memory. The harness creates and manages a memory resource in the customer's account.",
      ).optional(),
    Disabled: z.record(z.string(), z.unknown()).describe(
      "Explicitly opt out of memory.",
    ).optional(),
  }).describe(
    "The AgentCore Memory configuration for persisting conversation context.",
  ).optional(),
  Truncation: z.object({
    Strategy: z.enum(["sliding_window", "summarization", "none"]),
    Config: HarnessTruncationStrategyConfigurationSchema.optional(),
  }).describe("The truncation configuration for managing conversation context.")
    .optional(),
  MaxIterations: z.number().int().describe(
    "The maximum number of iterations the agent loop can execute per invocation.",
  ).optional(),
  MaxTokens: z.number().int().describe(
    "The maximum number of tokens the agent can generate per iteration.",
  ).optional(),
  TimeoutSeconds: z.number().int().describe(
    "The maximum duration in seconds for the agent loop execution per invocation.",
  ).optional(),
  Tags: z.array(TagSchema).describe("Tags to apply to the harness resource.")
    .optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  HarnessId: z.string().optional(),
  HarnessName: z.string().optional(),
  Status: z.string().optional(),
  Version: z.string().optional(),
  ExecutionRoleArn: z.string().optional(),
  Environment: z.object({
    AgentCoreRuntimeEnvironment: HarnessAgentCoreRuntimeEnvironmentStateSchema,
  }).partial().optional(),
  EnvironmentArtifact: z.object({
    ContainerConfiguration: ContainerConfigurationStateSchema,
  }).partial().optional(),
  EnvironmentVariables: z.record(z.string(), z.unknown()).optional(),
  AuthorizerConfiguration: z.object({
    CustomJWTAuthorizer: CustomJWTAuthorizerConfigurationStateSchema,
  }).partial().optional(),
  Model: z.object({
    BedrockModelConfig: HarnessBedrockModelConfigStateSchema,
    OpenAiModelConfig: HarnessOpenAiModelConfigStateSchema,
    GeminiModelConfig: HarnessGeminiModelConfigStateSchema,
    LiteLlmModelConfig: HarnessLiteLlmModelConfigStateSchema,
  }).partial().optional(),
  SystemPrompt: z.array(HarnessSystemContentBlockStateSchema).optional(),
  Tools: z.array(HarnessToolStateSchema).optional(),
  Skills: z.array(HarnessSkillStateSchema).optional(),
  AllowedTools: z.array(z.string()).optional(),
  Hooks: z.array(HarnessHookStateSchema).optional(),
  Memory: z.object({
    AgentCoreMemoryConfiguration:
      HarnessAgentCoreMemoryConfigurationStateSchema,
    ManagedMemoryConfiguration: HarnessManagedMemoryConfigurationStateSchema,
    Disabled: z.record(z.string(), z.unknown()),
  }).partial().optional(),
  Truncation: z.object({
    Strategy: z.string(),
    Config: HarnessTruncationStrategyConfigurationStateSchema,
  }).partial().optional(),
  MaxIterations: z.number().optional(),
  MaxTokens: z.number().optional(),
  TimeoutSeconds: z.number().optional(),
  CreatedAt: z.string().optional(),
  UpdatedAt: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  HarnessName: z.string().regex(new RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,39}$"))
    .describe("The name of the harness.").optional(),
  ExecutionRoleArn: z.string().min(1).max(2048).regex(
    new RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role/.+$"),
  ).describe("The ARN of the IAM role that the harness assumes when running.")
    .optional(),
  Environment: z.object({
    AgentCoreRuntimeEnvironment: HarnessAgentCoreRuntimeEnvironmentSchema
      .optional(),
  }).describe(
    "The compute environment configuration for the harness, including underlying runtime information.",
  ).optional(),
  EnvironmentArtifact: z.object({
    ContainerConfiguration: ContainerConfigurationSchema.optional(),
  }).describe(
    "The environment artifact for the harness, such as a custom container image.",
  ).optional(),
  EnvironmentVariables: z.record(z.string(), z.string().min(0).max(5000))
    .describe(
      "Environment variables to set in the harness runtime environment.",
    ).optional(),
  AuthorizerConfiguration: z.object({
    CustomJWTAuthorizer: CustomJWTAuthorizerConfigurationSchema.optional(),
  }).describe(
    "The inbound authorization configuration for authenticating incoming requests.",
  ).optional(),
  Model: z.object({
    BedrockModelConfig: HarnessBedrockModelConfigSchema.optional(),
    OpenAiModelConfig: HarnessOpenAiModelConfigSchema.optional(),
    GeminiModelConfig: HarnessGeminiModelConfigSchema.optional(),
    LiteLlmModelConfig: HarnessLiteLlmModelConfigSchema.optional(),
  }).describe("The model configuration for the harness.").optional(),
  SystemPrompt: z.array(HarnessSystemContentBlockSchema).describe(
    "The system prompt that defines the agent's behavior.",
  ).optional(),
  Tools: z.array(HarnessToolSchema).describe(
    "The tools available to the agent.",
  ).optional(),
  Skills: z.array(HarnessSkillSchema).describe(
    "The skills available to the agent.",
  ).optional(),
  AllowedTools: z.array(
    z.string().min(1).max(64).regex(new RegExp("^(\\*|@?[^/]+(/[^/]+)?)$")),
  ).describe("The tools that the agent is allowed to use.").optional(),
  Hooks: z.array(HarnessHookSchema).describe(
    "Lifecycle hooks that fire at well-defined points in the agent loop for policy enforcement, audit, and governance.",
  ).optional(),
  Memory: z.object({
    AgentCoreMemoryConfiguration: HarnessAgentCoreMemoryConfigurationSchema
      .optional(),
    ManagedMemoryConfiguration: HarnessManagedMemoryConfigurationSchema
      .describe(
        "Configuration for managed memory. The harness creates and manages a memory resource in the customer's account.",
      ).optional(),
    Disabled: z.record(z.string(), z.unknown()).describe(
      "Explicitly opt out of memory.",
    ).optional(),
  }).describe(
    "The AgentCore Memory configuration for persisting conversation context.",
  ).optional(),
  Truncation: z.object({
    Strategy: z.enum(["sliding_window", "summarization", "none"]).optional(),
    Config: HarnessTruncationStrategyConfigurationSchema.optional(),
  }).describe("The truncation configuration for managing conversation context.")
    .optional(),
  MaxIterations: z.number().int().describe(
    "The maximum number of iterations the agent loop can execute per invocation.",
  ).optional(),
  MaxTokens: z.number().int().describe(
    "The maximum number of tokens the agent can generate per iteration.",
  ).optional(),
  TimeoutSeconds: z.number().int().describe(
    "The maximum duration in seconds for the agent loop execution per invocation.",
  ).optional(),
  Tags: z.array(TagSchema).describe("Tags to apply to the harness resource.")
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

/** Swamp extension model for BedrockAgentCore Harness. Registered at `@swamp/aws/bedrockagentcore/harness`. */
export const model = {
  type: "@swamp/aws/bedrockagentcore/harness",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.05.27.1",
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
      toVersion: "2026.06.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.23.1",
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
      toVersion: "2026.10.02.1",
      description: "Added: Hooks",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.04.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.09.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.11.1",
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
      toVersion: "2026.10.25.1",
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
      toVersion: "2026.11.14.1",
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
      description: "BedrockAgentCore Harness resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a BedrockAgentCore Harness",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["ExecutionRoleArn", "HarnessName", "Model"].filter((
          k,
        ) => g[k] === undefined);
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
          "AWS::BedrockAgentCore::Harness",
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
      description: "Get a BedrockAgentCore Harness",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the BedrockAgentCore Harness",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::BedrockAgentCore::Harness",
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
      description: "Update a BedrockAgentCore Harness",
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
          "AWS::BedrockAgentCore::Harness",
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
          "AWS::BedrockAgentCore::Harness",
          identifier,
          currentState,
          desiredState,
          ["HarnessName", "Memory/ManagedMemoryConfiguration/EncryptionKeyArn"],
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
      description: "Delete a BedrockAgentCore Harness",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the BedrockAgentCore Harness",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::BedrockAgentCore::Harness",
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
          { "primary": ["Arn"], "additional": [["HarnessId"]] },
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
      description: "Sync BedrockAgentCore Harness state from AWS",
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
            "AWS::BedrockAgentCore::Harness",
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
      description: "List BedrockAgentCore Harness resources",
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
          "AWS::BedrockAgentCore::Harness",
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
