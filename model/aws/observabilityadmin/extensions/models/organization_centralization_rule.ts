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

// Auto-generated extension model for @swamp/aws/observabilityadmin/organization-centralization-rule
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for ObservabilityAdmin OrganizationCentralizationRule (AWS::ObservabilityAdmin::OrganizationCentralizationRule).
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

const SourceLogsConfigurationSchema = z.object({
  LogGroupSelectionCriteria: z.string().min(1).max(2000).optional(),
  DataSourceSelectionCriteria: z.string().min(1).max(2000).optional(),
  EncryptedLogGroupStrategy: z.enum(["ALLOW", "SKIP"]),
  CentralizeWithDataProtection: z.enum(["ENABLED", "DISABLED"]).describe(
    "Specifies whether this centralization rule centralizes log events with data protection applied. When ENABLED, the rule centralizes the masked log events, and you can't unmask them in the destination account. When not specified or DISABLED, the rule centralizes the original log events. The setting applies only to log events centralized after you enable it.",
  ).optional(),
});

const SourceMetricsConfigurationSchema = z.object({
  MetricsSelectionCriteria: z.string().min(1).max(2000).optional(),
});

const SourceProfilesConfigurationSchema = z.object({
  ProfilesSelectionCriteria: z.string().min(1).max(2000).optional(),
});

const CentralizationRuleSourceSchema = z.object({
  Regions: z.array(z.string().min(1)),
  Scope: z.string().min(1).max(2000).optional(),
  SourceLogsConfiguration: SourceLogsConfigurationSchema.optional(),
  SourceMetricsConfiguration: SourceMetricsConfigurationSchema.optional(),
  SourceProfilesConfiguration: SourceProfilesConfigurationSchema.optional(),
});

const LogsEncryptionConfigurationSchema = z.object({
  EncryptionStrategy: z.enum(["CUSTOMER_MANAGED", "AWS_OWNED"]),
  KmsKeyArn: z.string().min(1).max(1011).regex(
    new RegExp(
      "^arn:aws([a-z0-9\\-]+)?:([a-zA-Z0-9\\-]+):([a-z0-9\\-]+)?:([0-9]{12})?:(.+)$",
    ),
  ).optional(),
  EncryptionConflictResolutionStrategy: z.enum(["ALLOW", "SKIP"]).optional(),
  EncryptionScope: z.enum([
    "ENCRYPTED_SOURCE_ONLY",
    "NEW_DESTINATION_LOG_GROUPS",
  ]).optional(),
});

const LogsBackupConfigurationSchema = z.object({
  Region: z.string().min(1),
  KmsKeyArn: z.string().min(1).max(1011).regex(
    new RegExp(
      "^arn:aws([a-z0-9\\-]+)?:([a-zA-Z0-9\\-]+):([a-z0-9\\-]+)?:([0-9]{12})?:(.+)$",
    ),
  ).optional(),
});

const LogGroupNameConfigurationSchema = z.object({
  LogGroupNamePattern: z.string().min(1).max(512).regex(
    new RegExp(
      "^(?:[\\._\\-/#A-Za-z0-9]+|\\$\\{[A-Za-z]+(?:\\.[A-Za-z]+){1,2}\\})+$",
    ),
  ),
});

const TagPropagationConfigurationSchema = z.object({
  DestinationRoleArn: z.string().min(20).max(2048).regex(
    new RegExp("^arn:aws[a-zA-Z-]*:iam::\\d{12}:role/[\\w+=,.@/-]+$"),
  ).describe(
    "The ARN of the destination account IAM role used for tag propagation.",
  ),
  TagConflictResolutionStrategy: z.enum(["IN_SYNC", "ADD_ONLY", "UPDATE_SYNC"])
    .describe("The strategy to resolve tag conflicts during propagation.")
    .optional(),
});

const DestinationLogsConfigurationSchema = z.object({
  LogsEncryptionConfiguration: LogsEncryptionConfigurationSchema.optional(),
  BackupConfiguration: LogsBackupConfigurationSchema.optional(),
  LogGroupNameConfiguration: LogGroupNameConfigurationSchema.optional(),
  TagPropagationConfiguration: TagPropagationConfigurationSchema.optional(),
  LogGroupDeletionProtection: z.enum(["ENABLED"]).describe(
    "Specifies whether deletion protection is enabled for new destination log groups created by this centralization rule. Existing destination log groups are not modified, and removing this setting does not disable protection on destination log groups previously created with it enabled.",
  ).optional(),
});

const MetricsBackupConfigurationSchema = z.object({
  Region: z.string().min(1),
});

const DestinationMetricsConfigurationSchema = z.object({
  BackupConfiguration: MetricsBackupConfigurationSchema.optional(),
});

const ProfilesBackupConfigurationSchema = z.object({
  Region: z.string().min(1),
});

const DestinationProfilesConfigurationSchema = z.object({
  BackupConfiguration: ProfilesBackupConfigurationSchema.optional(),
});

const CentralizationRuleDestinationSchema = z.object({
  Region: z.string().min(1),
  Account: z.string().min(12).max(12).regex(new RegExp("^[0-9]{12}$"))
    .optional(),
  DestinationLogsConfiguration: DestinationLogsConfigurationSchema.optional(),
  DestinationMetricsConfiguration: DestinationMetricsConfigurationSchema
    .optional(),
  DestinationProfilesConfiguration: DestinationProfilesConfigurationSchema
    .optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe(
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
  Value: z.string().min(0).max(256).describe(
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
});

const SourceLogsConfigurationStateSchema = z.object({
  LogGroupSelectionCriteria: z.string(),
  DataSourceSelectionCriteria: z.string(),
  EncryptedLogGroupStrategy: z.string(),
  CentralizeWithDataProtection: z.string(),
}).partial();

const SourceMetricsConfigurationStateSchema = z.object({
  MetricsSelectionCriteria: z.string(),
}).partial();

const SourceProfilesConfigurationStateSchema = z.object({
  ProfilesSelectionCriteria: z.string(),
}).partial();

const CentralizationRuleSourceStateSchema = z.object({
  Regions: z.array(z.string()),
  Scope: z.string(),
  SourceLogsConfiguration: SourceLogsConfigurationStateSchema,
  SourceMetricsConfiguration: SourceMetricsConfigurationStateSchema,
  SourceProfilesConfiguration: SourceProfilesConfigurationStateSchema,
}).partial();

const LogsEncryptionConfigurationStateSchema = z.object({
  EncryptionStrategy: z.string(),
  KmsKeyArn: z.string(),
  EncryptionConflictResolutionStrategy: z.string(),
  EncryptionScope: z.string(),
}).partial();

const LogsBackupConfigurationStateSchema = z.object({
  Region: z.string(),
  KmsKeyArn: z.string(),
}).partial();

const LogGroupNameConfigurationStateSchema = z.object({
  LogGroupNamePattern: z.string(),
}).partial();

const TagPropagationConfigurationStateSchema = z.object({
  DestinationRoleArn: z.string(),
  TagConflictResolutionStrategy: z.string(),
}).partial();

const DestinationLogsConfigurationStateSchema = z.object({
  LogsEncryptionConfiguration: LogsEncryptionConfigurationStateSchema,
  BackupConfiguration: LogsBackupConfigurationStateSchema,
  LogGroupNameConfiguration: LogGroupNameConfigurationStateSchema,
  TagPropagationConfiguration: TagPropagationConfigurationStateSchema,
  LogGroupDeletionProtection: z.string(),
}).partial();

const MetricsBackupConfigurationStateSchema = z.object({
  Region: z.string(),
}).partial();

const DestinationMetricsConfigurationStateSchema = z.object({
  BackupConfiguration: MetricsBackupConfigurationStateSchema,
}).partial();

const ProfilesBackupConfigurationStateSchema = z.object({
  Region: z.string(),
}).partial();

const DestinationProfilesConfigurationStateSchema = z.object({
  BackupConfiguration: ProfilesBackupConfigurationStateSchema,
}).partial();

const CentralizationRuleDestinationStateSchema = z.object({
  Region: z.string(),
  Account: z.string(),
  DestinationLogsConfiguration: DestinationLogsConfigurationStateSchema,
  DestinationMetricsConfiguration: DestinationMetricsConfigurationStateSchema,
  DestinationProfilesConfiguration: DestinationProfilesConfigurationStateSchema,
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
  RuleName: z.string().min(1).max(100).regex(new RegExp("^[0-9A-Za-z-]+$"))
    .optional(),
  Rule: z.object({
    Source: CentralizationRuleSourceSchema,
    Destination: CentralizationRuleDestinationSchema,
  }).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource.",
  ).optional(),
});

const StateSchema = z.object({
  RuleName: z.string().optional(),
  Rule: z.object({
    Source: CentralizationRuleSourceStateSchema,
    Destination: CentralizationRuleDestinationStateSchema,
  }).partial().optional(),
  RuleArn: z.string(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  RuleName: z.string().min(1).max(100).regex(new RegExp("^[0-9A-Za-z-]+$"))
    .optional(),
  Rule: z.object({
    Source: CentralizationRuleSourceSchema.optional(),
    Destination: CentralizationRuleDestinationSchema.optional(),
  }).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource.",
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

/** Swamp extension model for ObservabilityAdmin OrganizationCentralizationRule. Registered at `@swamp/aws/observabilityadmin/organization-centralization-rule`. */
export const model = {
  type: "@swamp/aws/observabilityadmin/organization-centralization-rule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.08.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.25.1",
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
      toVersion: "2026.12.09.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.15.1",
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
      description:
        "ObservabilityAdmin OrganizationCentralizationRule resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a ObservabilityAdmin OrganizationCentralizationRule",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["Rule", "RuleName"].filter((k) => g[k] === undefined);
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
          "AWS::ObservabilityAdmin::OrganizationCentralizationRule",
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
      description: "Get a ObservabilityAdmin OrganizationCentralizationRule",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ObservabilityAdmin OrganizationCentralizationRule",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::ObservabilityAdmin::OrganizationCentralizationRule",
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
      description: "Update a ObservabilityAdmin OrganizationCentralizationRule",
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
        const identifier = existing.RuleArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::ObservabilityAdmin::OrganizationCentralizationRule",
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
          "AWS::ObservabilityAdmin::OrganizationCentralizationRule",
          identifier,
          currentState,
          desiredState,
          ["RuleName"],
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
      description: "Delete a ObservabilityAdmin OrganizationCentralizationRule",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ObservabilityAdmin OrganizationCentralizationRule",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::ObservabilityAdmin::OrganizationCentralizationRule",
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
          { "primary": ["RuleArn"], "additional": [["RuleName"]] },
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
        "Sync ObservabilityAdmin OrganizationCentralizationRule state from AWS",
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
        const identifier = existing.RuleArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::ObservabilityAdmin::OrganizationCentralizationRule",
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
      description:
        "List ObservabilityAdmin OrganizationCentralizationRule resources",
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
          "AWS::ObservabilityAdmin::OrganizationCentralizationRule",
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
            (item.properties?.RuleArn?.toString() ?? item.identifier).replace(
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
