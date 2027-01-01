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

// Auto-generated extension model for @swamp/aws/amplifygen3/app
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for AmplifyGen3 App (AWS::AmplifyGen3::App).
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

const GitHubSourceSchema = z.object({
  RepositoryUrl: z.string().min(1).max(2048).describe(
    "The URL of the repository.",
  ),
  ProductionBranch: z.string().min(1).max(256).describe(
    "The branch that the production environment deploys. CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.",
  ),
});

const GitLabSourceSchema = z.object({
  RepositoryUrl: z.string().min(1).max(2048).describe(
    "The URL of the repository.",
  ),
  Owner: z.string().min(1).max(256).regex(new RegExp("^[a-zA-Z0-9._-]+$"))
    .describe("The owner of the repository."),
  ProductionBranch: z.string().min(1).max(256).describe(
    "The branch that the production environment deploys. CreateApp uses it only to set the branch patterns of the production and preview environments; the app does not keep it.",
  ),
});

const BuildConfigSchema = z.object({
  InstallCommand: z.string().min(1).max(1024).describe(
    "The command that installs dependencies.",
  ),
  BuildCommand: z.string().min(1).max(1024).describe(
    "The command that builds the app.",
  ),
  RootDirectory: z.string().min(1).max(256).describe(
    "The directory, relative to the repository root, that the build runs in.",
  ).optional(),
  OutputDirectory: z.string().min(1).max(256).describe(
    "The directory that the build writes its output to.",
  ),
});

const NetworkConfigSchema = z.object({
  BuildNetworkConnectorArn: z.string().min(1).max(512).regex(
    new RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):amplifygen3:[a-z0-9-]+:[0-9]{12}:network-connector/[a-zA-Z0-9]([a-zA-Z0-9_-]*[a-zA-Z0-9])?$",
    ),
  ).describe("The ARN of the network connector that builds use.").optional(),
  ComputeNetworkConnectorArn: z.string().min(1).max(512).regex(
    new RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):amplifygen3:[a-z0-9-]+:[0-9]{12}:network-connector/[a-zA-Z0-9]([a-zA-Z0-9_-]*[a-zA-Z0-9])?$",
    ),
  ).describe("The ARN of the network connector that runtime compute uses.")
    .optional(),
});

const GitSourceSchema = z.object({
  BranchMatchPatterns: z.array(z.string().min(1).max(256)).describe(
    "Patterns of the branches that the environment deploys.",
  ),
  DeploymentTriggerEvents: z.array(
    z.enum(["PUSH", "PULL_REQUEST", "FORK_PULL_REQUEST"]),
  ).describe("The Git events that start a deployment.").optional(),
});

const EnvironmentSourceConfigSchema = z.object({
  GitSource: GitSourceSchema.describe(
    "The Git branches the environment deploys from.",
  ),
});

const WafCloudWatchLogsConfigSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether delivery is enabled.",
  ),
  SamplingRate: z.number().int().min(0).max(100).describe(
    "The percentage of requests to log, from 0 to 100.",
  ).optional(),
  Scope: z.enum(["ALL_REQUESTS", "BLOCKED_ONLY"]).describe(
    "Which requests to log.",
  ).optional(),
  LogGroupArn: z.string().min(1).max(2048).regex(
    new RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):logs:[a-z0-9-]+:[0-9]{12}:log-group:.+$",
    ),
  ).describe("The ARN of the log group that receives the logs.").optional(),
});

const WafS3ConfigSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether delivery is enabled.",
  ),
  SamplingRate: z.number().int().min(0).max(100).describe(
    "The percentage of requests to log, from 0 to 100.",
  ).optional(),
  Scope: z.enum(["ALL_REQUESTS", "BLOCKED_ONLY"]).describe(
    "Which requests to log.",
  ).optional(),
  BucketArn: z.string().min(1).max(2048).regex(
    new RegExp("^arn:(aws|aws-cn|aws-us-gov):s3:::[a-z0-9][a-z0-9.-]*$"),
  ).describe("The ARN of the bucket that receives the logs.").optional(),
});

const WafLogConfigSchema = z.object({
  CloudWatchLogsConfig: WafCloudWatchLogsConfigSchema.describe(
    "Delivery of WAF logs to CloudWatch Logs.",
  ).optional(),
  S3Config: WafS3ConfigSchema.describe("Delivery of WAF logs to Amazon S3.")
    .optional(),
});

const PresetConfigSchema = z.object({
  Preset: z.enum([
    "ALL_AT_ONCE",
    "CANARY_10_PERCENT_5_MINUTES",
    "CANARY_10_PERCENT_15_MINUTES",
    "CANARY_10_PERCENT_30_MINUTES",
    "LINEAR_10_PERCENT_EVERY_1_MINUTE",
    "LINEAR_10_PERCENT_EVERY_3_MINUTES",
    "LINEAR_10_PERCENT_EVERY_10_MINUTES",
  ]).describe("The rollout preset."),
});

const GradualRolloutConfigSchema = z.object({
  PresetConfig: PresetConfigSchema.describe(
    "A preset gradual rollout strategy.",
  ),
});

const AccessLogCloudWatchLogsConfigSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether delivery is enabled.",
  ),
  SamplingRate: z.number().int().min(0).max(100).describe(
    "The percentage of requests to log, from 0 to 100.",
  ).optional(),
});

const AccessLogS3ConfigSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether delivery is enabled.",
  ),
  SamplingRate: z.number().int().min(0).max(100).describe(
    "The percentage of requests to log, from 0 to 100.",
  ).optional(),
  BucketArn: z.string().min(1).max(2048).regex(
    new RegExp("^arn:(aws|aws-cn|aws-us-gov):s3:::[a-z0-9][a-z0-9.-]*$"),
  ).describe("The ARN of the bucket that receives the logs.").optional(),
});

const AccessLogConfigSchema = z.object({
  CloudWatchLogsConfig: AccessLogCloudWatchLogsConfigSchema.describe(
    "Delivery of access logs to CloudWatch Logs.",
  ).optional(),
  S3Config: AccessLogS3ConfigSchema.describe(
    "Delivery of access logs to Amazon S3.",
  ).optional(),
});

const EnvironmentAliasConfigSchema = z.object({
  RoutingMode: z.enum(["AUTO_ROUTE_TO_LATEST", "MANUAL"]).describe(
    "The routing mode.",
  ).optional(),
});

const SkewProtectionConfigSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether skew protection is enabled.",
  ).optional(),
  CookieMaxAgeSeconds: z.number().int().min(0).max(604800).describe(
    "The maximum age of the skew protection cookie, in seconds.",
  ).optional(),
});

const EnvironmentWebSchema = z.object({
  AccessLogConfig: AccessLogConfigSchema.describe(
    "Access log delivery settings.",
  ).optional(),
  EnvironmentAliasConfig: EnvironmentAliasConfigSchema.describe(
    "How the environment alias routes traffic.",
  ).optional(),
  SkewProtectionConfig: SkewProtectionConfigSchema.describe(
    "Skew protection settings.",
  ).optional(),
});

const DatabaseConfigSchema = z.object({
  MaxBackendCapacityUnits: z.number().int().min(1).max(256).describe(
    "The maximum backend capacity units.",
  ).optional(),
  BackupRetentionDays: z.number().int().min(1).max(35).describe(
    "The number of days to keep database backups.",
  ).optional(),
});

const DatabaseCloudWatchLogsConfigSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether delivery is enabled.",
  ),
  SamplingRate: z.number().int().min(0).max(100).describe(
    "The percentage of requests to log, from 0 to 100.",
  ).optional(),
});

const DatabaseS3ConfigSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Whether delivery is enabled.",
  ),
  SamplingRate: z.number().int().min(0).max(100).describe(
    "The percentage of requests to log, from 0 to 100.",
  ).optional(),
  BucketArn: z.string().min(1).max(2048).regex(
    new RegExp("^arn:(aws|aws-cn|aws-us-gov):s3:::[a-z0-9][a-z0-9.-]*$"),
  ).describe("The ARN of the bucket that receives the logs.").optional(),
});

const DatabaseLogConfigSchema = z.object({
  CloudWatchLogsConfig: DatabaseCloudWatchLogsConfigSchema.describe(
    "Delivery of database logs to CloudWatch Logs.",
  ).optional(),
  S3Config: DatabaseS3ConfigSchema.describe(
    "Delivery of database logs to Amazon S3.",
  ).optional(),
});

const EnvironmentBackendSchema = z.object({
  Auth: z.record(z.string(), z.unknown()).describe(
    "The authentication configuration document.",
  ).optional(),
  Database: DatabaseConfigSchema.describe(
    "Database settings for the environment's backend.",
  ).optional(),
  DatabaseLogConfig: DatabaseLogConfigSchema.describe(
    "Database log delivery settings.",
  ).optional(),
});

const EnvironmentVariableSchema = z.object({
  Key: z.string().min(1).max(128).regex(new RegExp("^[a-zA-Z]([a-zA-Z0-9_])*$"))
    .describe("The name of the environment variable."),
  Value: z.string().min(1).max(4096).describe(
    "The write-only value of the environment variable.",
  ).optional(),
  Type: z.enum(["PLAINTEXT", "SENSITIVE"]).describe(
    "Whether the value is plaintext or sensitive.",
  ),
  Scope: z.enum(["ALL", "BACKEND"]).describe(
    "Where the environment variable is available.",
  ).optional(),
  Comment: z.string().min(0).max(1024).describe(
    "A comment about the environment variable.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9 _\\.:\\/=+\\-@]+$"),
  ).describe("The tag key."),
  Value: z.string().min(0).max(256).regex(
    new RegExp("^[a-zA-Z0-9 _\\.:\\/=+\\-@]*$"),
  ).describe("The tag value."),
});

const GitHubSourceStateSchema = z.object({
  RepositoryUrl: z.string(),
  ProductionBranch: z.string(),
}).partial();

const GitLabSourceStateSchema = z.object({
  RepositoryUrl: z.string(),
  Owner: z.string(),
  ProductionBranch: z.string(),
}).partial();

const BuildConfigStateSchema = z.object({
  InstallCommand: z.string(),
  BuildCommand: z.string(),
  RootDirectory: z.string(),
  OutputDirectory: z.string(),
}).partial();

const NetworkConfigStateSchema = z.object({
  BuildNetworkConnectorArn: z.string(),
  ComputeNetworkConnectorArn: z.string(),
}).partial();

const GitSourceStateSchema = z.object({
  BranchMatchPatterns: z.array(z.string()),
  DeploymentTriggerEvents: z.array(z.string()),
}).partial();

const EnvironmentSourceConfigStateSchema = z.object({
  GitSource: GitSourceStateSchema,
}).partial();

const WafCloudWatchLogsConfigStateSchema = z.object({
  Status: z.string(),
  SamplingRate: z.number(),
  Scope: z.string(),
  LogGroupArn: z.string(),
}).partial();

const WafS3ConfigStateSchema = z.object({
  Status: z.string(),
  SamplingRate: z.number(),
  Scope: z.string(),
  BucketArn: z.string(),
}).partial();

const WafLogConfigStateSchema = z.object({
  CloudWatchLogsConfig: WafCloudWatchLogsConfigStateSchema,
  S3Config: WafS3ConfigStateSchema,
}).partial();

const PresetConfigStateSchema = z.object({
  Preset: z.string(),
}).partial();

const GradualRolloutConfigStateSchema = z.object({
  PresetConfig: PresetConfigStateSchema,
}).partial();

const AccessLogCloudWatchLogsConfigStateSchema = z.object({
  Status: z.string(),
  SamplingRate: z.number(),
  LogGroupArn: z.string(),
}).partial();

const AccessLogS3ConfigStateSchema = z.object({
  Status: z.string(),
  SamplingRate: z.number(),
  BucketArn: z.string(),
}).partial();

const AccessLogConfigStateSchema = z.object({
  CloudWatchLogsConfig: AccessLogCloudWatchLogsConfigStateSchema,
  S3Config: AccessLogS3ConfigStateSchema,
}).partial();

const EnvironmentAliasConfigStateSchema = z.object({
  RoutingMode: z.string(),
}).partial();

const SkewProtectionConfigStateSchema = z.object({
  Status: z.string(),
  CookieMaxAgeSeconds: z.number(),
}).partial();

const EnvironmentWebStateSchema = z.object({
  AccessLogConfig: AccessLogConfigStateSchema,
  EnvironmentAliasConfig: EnvironmentAliasConfigStateSchema,
  SkewProtectionConfig: SkewProtectionConfigStateSchema,
}).partial();

const DatabaseConfigStateSchema = z.object({
  MaxBackendCapacityUnits: z.number(),
  BackupRetentionDays: z.number(),
}).partial();

const DatabaseCloudWatchLogsConfigStateSchema = z.object({
  Status: z.string(),
  SamplingRate: z.number(),
  LogGroupArn: z.string(),
}).partial();

const DatabaseS3ConfigStateSchema = z.object({
  Status: z.string(),
  SamplingRate: z.number(),
  BucketArn: z.string(),
}).partial();

const DatabaseLogConfigStateSchema = z.object({
  CloudWatchLogsConfig: DatabaseCloudWatchLogsConfigStateSchema,
  S3Config: DatabaseS3ConfigStateSchema,
}).partial();

const EnvironmentBackendStateSchema = z.object({
  Auth: z.record(z.string(), z.unknown()),
  Database: DatabaseConfigStateSchema,
  DatabaseLogConfig: DatabaseLogConfigStateSchema,
}).partial();

const EnvironmentVariableStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
  Type: z.string(),
  Scope: z.string(),
  Comment: z.string(),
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
  AppName: z.string().min(1).max(40).describe("The name of the app.")
    .optional(),
  SourceConfig: z.object({
    GitHubSource: GitHubSourceSchema.describe("A GitHub repository source.")
      .optional(),
    GitLabSource: GitLabSourceSchema.describe("A GitLab repository source.")
      .optional(),
  }).describe(
    "The Git repository the app builds from. Specify exactly one source.",
  ).optional(),
  Web: z.object({
    BuildConfig: BuildConfigSchema.describe("How the app's frontend is built.")
      .optional(),
  }).describe("Web hosting settings for the app.").optional(),
  Backend: z.object({
    MigrationsDirectory: z.string().min(1).max(256).describe(
      "Where the migration files are, as a path from the root of the source.",
    ).optional(),
  }).describe(
    "The app's backend. An empty object adds a backend with default settings. Removing it deletes the backend and its data.",
  ).optional(),
  ProductionEnvironment: z.object({
    EnvironmentRoleArn: z.string().min(20).max(2048).describe(
      "The ARN of the IAM role that the environment's compute assumes.",
    ),
    EnvironmentRolePermissionMode: z.enum(["SCOPED", "FULL"]).describe(
      "SCOPED limits the role with session policies; FULL assumes it with its full permissions.",
    ).optional(),
    NetworkConfig: NetworkConfigSchema.describe(
      "The network connectors that the environment's build and runtime compute use.",
    ).optional(),
    SourceConfig: EnvironmentSourceConfigSchema.describe(
      "The source configuration of the environment.",
    ).optional(),
    WafLogConfigs: z.array(WafLogConfigSchema).describe(
      "WAF log delivery settings.",
    ).optional(),
    GradualRolloutConfig: GradualRolloutConfigSchema.describe(
      "How deployments roll out to the environment.",
    ).optional(),
    Web: EnvironmentWebSchema.describe(
      "Web hosting settings for the environment.",
    ).optional(),
    Backend: EnvironmentBackendSchema.describe(
      "Backend settings for the environment.",
    ).optional(),
    EnvironmentVariables: z.array(EnvironmentVariableSchema).describe(
      "Environment variables for the environment. Changes take effect on the next deployment.",
    ).optional(),
  }).describe("Configuration of the app's production environment.").optional(),
  PreviewEnvironment: z.object({
    EnvironmentRoleArn: z.string().min(20).max(2048).describe(
      "The ARN of the IAM role that the environment's compute assumes.",
    ),
    EnvironmentRolePermissionMode: z.enum(["SCOPED", "FULL"]).describe(
      "SCOPED limits the role with session policies; FULL assumes it with its full permissions.",
    ).optional(),
    NetworkConfig: NetworkConfigSchema.describe(
      "The network connectors that the environment's build and runtime compute use.",
    ).optional(),
    SourceConfig: EnvironmentSourceConfigSchema.describe(
      "The source configuration of the environment.",
    ).optional(),
    WafLogConfigs: z.array(WafLogConfigSchema).describe(
      "WAF log delivery settings.",
    ).optional(),
    GradualRolloutConfig: GradualRolloutConfigSchema.describe(
      "How deployments roll out to the environment.",
    ).optional(),
    Web: EnvironmentWebSchema.describe(
      "Web hosting settings for the environment.",
    ).optional(),
    Backend: EnvironmentBackendSchema.describe(
      "Backend settings for the environment.",
    ).optional(),
    EnvironmentVariables: z.array(EnvironmentVariableSchema).describe(
      "Environment variables for the environment. Changes take effect on the next deployment.",
    ).optional(),
  }).describe("Configuration of the app's preview environment.").optional(),
  Tags: z.array(TagSchema).describe("Tags to apply to the resource.")
    .optional(),
});

const StateSchema = z.object({
  AppName: z.string().optional(),
  AppArn: z.string(),
  SourceConfig: z.object({
    GitHubSource: GitHubSourceStateSchema,
    GitLabSource: GitLabSourceStateSchema,
  }).partial().optional(),
  Web: z.object({
    BuildConfig: BuildConfigStateSchema,
  }).partial().optional(),
  Backend: z.object({
    MigrationsDirectory: z.string(),
  }).partial().optional(),
  ProductionEnvironment: z.object({
    EnvironmentName: z.string(),
    EnvironmentArn: z.string(),
    EnvironmentRoleArn: z.string(),
    EnvironmentRolePermissionMode: z.string(),
    NetworkConfig: NetworkConfigStateSchema,
    SourceConfig: EnvironmentSourceConfigStateSchema,
    WafLogConfigs: z.array(WafLogConfigStateSchema),
    GradualRolloutConfig: GradualRolloutConfigStateSchema,
    Web: EnvironmentWebStateSchema,
    Backend: EnvironmentBackendStateSchema,
    CreatedAt: z.string(),
    EnvironmentVariables: z.array(EnvironmentVariableStateSchema),
  }).partial().optional(),
  PreviewEnvironment: z.object({
    EnvironmentName: z.string(),
    EnvironmentArn: z.string(),
    EnvironmentRoleArn: z.string(),
    EnvironmentRolePermissionMode: z.string(),
    NetworkConfig: NetworkConfigStateSchema,
    SourceConfig: EnvironmentSourceConfigStateSchema,
    WafLogConfigs: z.array(WafLogConfigStateSchema),
    GradualRolloutConfig: GradualRolloutConfigStateSchema,
    Web: EnvironmentWebStateSchema,
    Backend: EnvironmentBackendStateSchema,
    CreatedAt: z.string(),
    EnvironmentVariables: z.array(EnvironmentVariableStateSchema),
  }).partial().optional(),
  CreatedAt: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  AppName: z.string().min(1).max(40).describe("The name of the app.")
    .optional(),
  SourceConfig: z.object({
    GitHubSource: GitHubSourceSchema.describe("A GitHub repository source.")
      .optional(),
    GitLabSource: GitLabSourceSchema.describe("A GitLab repository source.")
      .optional(),
  }).describe(
    "The Git repository the app builds from. Specify exactly one source.",
  ).optional(),
  Web: z.object({
    BuildConfig: BuildConfigSchema.describe("How the app's frontend is built.")
      .optional(),
  }).describe("Web hosting settings for the app.").optional(),
  Backend: z.object({
    MigrationsDirectory: z.string().min(1).max(256).describe(
      "Where the migration files are, as a path from the root of the source.",
    ).optional(),
  }).describe(
    "The app's backend. An empty object adds a backend with default settings. Removing it deletes the backend and its data.",
  ).optional(),
  ProductionEnvironment: z.object({
    EnvironmentRoleArn: z.string().min(20).max(2048).describe(
      "The ARN of the IAM role that the environment's compute assumes.",
    ).optional(),
    EnvironmentRolePermissionMode: z.enum(["SCOPED", "FULL"]).describe(
      "SCOPED limits the role with session policies; FULL assumes it with its full permissions.",
    ).optional(),
    NetworkConfig: NetworkConfigSchema.describe(
      "The network connectors that the environment's build and runtime compute use.",
    ).optional(),
    SourceConfig: EnvironmentSourceConfigSchema.describe(
      "The source configuration of the environment.",
    ).optional(),
    WafLogConfigs: z.array(WafLogConfigSchema).describe(
      "WAF log delivery settings.",
    ).optional(),
    GradualRolloutConfig: GradualRolloutConfigSchema.describe(
      "How deployments roll out to the environment.",
    ).optional(),
    Web: EnvironmentWebSchema.describe(
      "Web hosting settings for the environment.",
    ).optional(),
    Backend: EnvironmentBackendSchema.describe(
      "Backend settings for the environment.",
    ).optional(),
    EnvironmentVariables: z.array(EnvironmentVariableSchema).describe(
      "Environment variables for the environment. Changes take effect on the next deployment.",
    ).optional(),
  }).describe("Configuration of the app's production environment.").optional(),
  PreviewEnvironment: z.object({
    EnvironmentRoleArn: z.string().min(20).max(2048).describe(
      "The ARN of the IAM role that the environment's compute assumes.",
    ).optional(),
    EnvironmentRolePermissionMode: z.enum(["SCOPED", "FULL"]).describe(
      "SCOPED limits the role with session policies; FULL assumes it with its full permissions.",
    ).optional(),
    NetworkConfig: NetworkConfigSchema.describe(
      "The network connectors that the environment's build and runtime compute use.",
    ).optional(),
    SourceConfig: EnvironmentSourceConfigSchema.describe(
      "The source configuration of the environment.",
    ).optional(),
    WafLogConfigs: z.array(WafLogConfigSchema).describe(
      "WAF log delivery settings.",
    ).optional(),
    GradualRolloutConfig: GradualRolloutConfigSchema.describe(
      "How deployments roll out to the environment.",
    ).optional(),
    Web: EnvironmentWebSchema.describe(
      "Web hosting settings for the environment.",
    ).optional(),
    Backend: EnvironmentBackendSchema.describe(
      "Backend settings for the environment.",
    ).optional(),
    EnvironmentVariables: z.array(EnvironmentVariableSchema).describe(
      "Environment variables for the environment. Changes take effect on the next deployment.",
    ).optional(),
  }).describe("Configuration of the app's preview environment.").optional(),
  Tags: z.array(TagSchema).describe("Tags to apply to the resource.")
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

/** Swamp extension model for AmplifyGen3 App. Registered at `@swamp/aws/amplifygen3/app`. */
export const model = {
  type: "@swamp/aws/amplifygen3/app",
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
      description: "AmplifyGen3 App resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a AmplifyGen3 App",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "AppName",
          "PreviewEnvironment",
          "ProductionEnvironment",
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
          "AWS::AmplifyGen3::App",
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
      description: "Get a AmplifyGen3 App",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the AmplifyGen3 App",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::AmplifyGen3::App",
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
      description: "Update a AmplifyGen3 App",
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
        const identifier = existing.AppArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::AmplifyGen3::App",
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
          "AWS::AmplifyGen3::App",
          identifier,
          currentState,
          desiredState,
          [
            "AppName",
            "SourceConfig/GitHubSource/ProductionBranch",
            "SourceConfig/GitLabSource/ProductionBranch",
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
      description: "Delete a AmplifyGen3 App",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the AmplifyGen3 App",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::AmplifyGen3::App",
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
          { "primary": ["AppArn"], "additional": [["AppName"]] },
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
      description: "Sync AmplifyGen3 App state from AWS",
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
        const identifier = existing.AppArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::AmplifyGen3::App",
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
      description: "List AmplifyGen3 App resources",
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
          "AWS::AmplifyGen3::App",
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
            (item.properties?.AppArn?.toString() ?? item.identifier).replace(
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
