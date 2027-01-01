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

// Auto-generated extension model for @swamp/aws/backupexternal/resource-target
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for BackupExternal ResourceTarget (AWS::BackupExternal::ResourceTarget).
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

const MssqlDatabaseTargetConfigurationSchema = z.object({
  FullBackupAfterDays: z.number().int().min(1).max(31).describe(
    "Threshold, in days, that decides whether a backup job takes a full or an incremental backup. A full backup is taken when the target's most recent full backup is older than this many days.",
  ),
  FullBackupAfterScheduleExpression: z.string().min(1).max(50).regex(
    new RegExp("^cron\\([^()]+\\)$"),
  ).describe(
    "Optional cron expression that also forces a full backup when no full backup has been taken since it last matched. Evaluated alongside FullBackupAfterDays. Only cron expressions are supported, e.g. cron(0 3? * SUN *).",
  ).optional(),
  BackupStreamCount: z.number().int().min(1).max(8).describe(
    "Number of parallel streams to use for the backup.",
  ).optional(),
  IsCopyOnlyFull: z.boolean().describe(
    "Whether to take a copy-only backup, which does not disturb the normal backup sequence. Used during migration from another backup solution.",
  ),
  LogBackupFrequencyInMinutes: z.number().int().min(15).max(720).describe(
    "If log backup is enabled, the frequency for log backup in minutes.",
  ).optional(),
});

const NasFilesystemTargetConfigurationSchema = z.object({
  AllowUnencryptedDataTransfer: z.boolean().describe(
    "Whether to allow unencrypted data transfer when backing up the filesystem.",
  ),
});

const OracledbDatabaseTargetConfigurationSchema = z.object({
  FullBackupAfterDays: z.number().int().min(1).max(31).describe(
    "Threshold, in days, that decides whether a backup job takes a full or an incremental backup. A full backup is taken when the target's most recent full backup is older than this many days.",
  ),
  FullBackupAfterScheduleExpression: z.string().min(1).max(50).regex(
    new RegExp("^cron\\([^()]+\\)$"),
  ).describe(
    "Optional cron expression that also forces a full backup when no full backup has been taken since it last matched. Evaluated alongside FullBackupAfterDays. Only cron expressions are supported, e.g. cron(0 3? * SUN *).",
  ).optional(),
  BackupChannelCount: z.number().int().min(1).max(255).describe(
    "Number of parallel channels to use for the backup.",
  ).optional(),
  BackupNodeHostName: z.string().min(1).max(253).regex(
    new RegExp("^[a-zA-Z0-9._-]+$"),
  ).describe("Hostname of the node to use as the backup leader.").optional(),
  LogBackupFrequencyInMinutes: z.number().int().min(15).max(720).describe(
    "If log backup is enabled, the frequency for log backup in minutes.",
  ).optional(),
  LogRetentionOnHostInHours: z.number().int().min(0).describe(
    "The log retention period for the host in hours.",
  ).optional(),
});

const PreBackupScriptSchema = z.object({
  ContinueBackupOnScriptFailure: z.boolean().describe(
    "Whether to continue the backup even if the pre-backup script fails.",
  ),
  ScriptParams: z.string().max(256).describe("Parameters passed to the script.")
    .optional(),
  ScriptPath: z.string().min(1).max(256).describe(
    "A relative path to a script within the user_scripts folder in the agent installation directory on the server.",
  ),
  TimeoutInMinutes: z.number().int().min(1).describe(
    "The timeout for the script in minutes.",
  ).optional(),
});

const PostBackupScriptSchema = z.object({
  ScriptParams: z.string().max(256).describe("Parameters passed to the script.")
    .optional(),
  ScriptPath: z.string().min(1).max(256).describe(
    "A relative path to a script within the user_scripts folder in the agent installation directory on the server.",
  ),
  TimeoutInMinutes: z.number().int().min(1).describe(
    "The timeout for the script in minutes.",
  ).optional(),
});

const ServerFilesystemTargetConfigurationSchema = z.object({
  BackupConsistency: z.enum([
    "CRASH_CONSISTENT",
    "CRASH_CONSISTENT_FALLBACK_TO_NON_CONSISTENT",
    "NON_CONSISTENT",
  ]).describe(
    "The backup consistency level to use for server filesystem targets.",
  ).optional(),
  PreBackupScript: PreBackupScriptSchema.describe(
    "A script to run before a backup.",
  ).optional(),
  PostBackupScript: PostBackupScriptSchema.describe(
    "A script to run after a backup.",
  ).optional(),
});

const VmwareVmTargetConfigurationSchema = z.object({
  BackupConsistency: z.enum([
    "APP_CONSISTENT_FALLBACK_TO_CRASH_CONSISTENT",
    "APP_CONSISTENT",
    "CRASH_CONSISTENT",
  ]).describe("The backup consistency level to use for VMware VM targets.")
    .optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe("The key of the tag."),
  Value: z.string().min(0).max(256).describe("The value of the tag."),
});

const MssqlDatabaseTargetConfigurationStateSchema = z.object({
  FullBackupAfterDays: z.number(),
  FullBackupAfterScheduleExpression: z.string(),
  BackupStreamCount: z.number(),
  IsCopyOnlyFull: z.boolean(),
  LogBackupFrequencyInMinutes: z.number(),
}).partial();

const NasFilesystemTargetConfigurationStateSchema = z.object({
  AllowUnencryptedDataTransfer: z.boolean(),
}).partial();

const OracledbDatabaseTargetConfigurationStateSchema = z.object({
  FullBackupAfterDays: z.number(),
  FullBackupAfterScheduleExpression: z.string(),
  BackupChannelCount: z.number(),
  BackupNodeHostName: z.string(),
  LogBackupFrequencyInMinutes: z.number(),
  LogRetentionOnHostInHours: z.number(),
}).partial();

const PreBackupScriptStateSchema = z.object({
  ContinueBackupOnScriptFailure: z.boolean(),
  ScriptParams: z.string(),
  ScriptPath: z.string(),
  TimeoutInMinutes: z.number(),
}).partial();

const PostBackupScriptStateSchema = z.object({
  ScriptParams: z.string(),
  ScriptPath: z.string(),
  TimeoutInMinutes: z.number(),
}).partial();

const ServerFilesystemTargetConfigurationStateSchema = z.object({
  BackupConsistency: z.string(),
  PreBackupScript: PreBackupScriptStateSchema,
  PostBackupScript: PostBackupScriptStateSchema,
}).partial();

const VmwareVmTargetConfigurationStateSchema = z.object({
  BackupConsistency: z.string(),
}).partial();

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const GlobalArgsSchema = z.object({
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
  Arn: z.string().max(256).regex(
    new RegExp(
      "^arn:aws[a-z0-9-]{0,30}:backup-external:[a-z0-9-]{1,30}:[0-9]{12}:resource-target:[a-z0-9-]{1,30}/[a-z0-9]{1,36}$",
    ),
  ).describe(
    "The ARN of the resource target. Supplied to adopt an existing discovered target.",
  ),
  Name: z.string().min(1).max(256).describe(
    "A customer-assigned name for the resource target.",
  ).optional(),
  TargetConfiguration: z.object({
    MssqlDatabase: MssqlDatabaseTargetConfigurationSchema.describe(
      "Target configuration for Microsoft SQL Server database targets.",
    ).optional(),
    NasFilesystem: NasFilesystemTargetConfigurationSchema.describe(
      "Target configuration for NAS filesystem targets.",
    ).optional(),
    OracledbDatabase: OracledbDatabaseTargetConfigurationSchema.describe(
      "Target configuration for Oracle Database targets.",
    ).optional(),
    ServerFilesystem: ServerFilesystemTargetConfigurationSchema.describe(
      "Target configuration for server filesystem targets.",
    ).optional(),
    VmwareVm: VmwareVmTargetConfigurationSchema.describe(
      "Target configuration for VMware VM targets.",
    ).optional(),
  }).describe(
    "Per-target-type backup configuration. Exactly one member is set, matching TargetType.",
  ).optional(),
  TargetConfigurationSource: z.enum(["PROVIDER", "TARGET"]).describe(
    "Whether the target's backup configuration is inherited from its provider or set on the target itself.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags associated with the resource target.",
  ).optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  Name: z.string().optional(),
  ProviderArn: z.string().optional(),
  ProviderType: z.string().optional(),
  TargetType: z.string().optional(),
  TargetConfiguration: z.object({
    MssqlDatabase: MssqlDatabaseTargetConfigurationStateSchema,
    NasFilesystem: NasFilesystemTargetConfigurationStateSchema,
    OracledbDatabase: OracledbDatabaseTargetConfigurationStateSchema,
    ServerFilesystem: ServerFilesystemTargetConfigurationStateSchema,
    VmwareVm: VmwareVmTargetConfigurationStateSchema,
  }).partial().optional(),
  TargetConfigurationSource: z.string().optional(),
  Status: z.string().optional(),
  StatusMessage: z.string().optional(),
  ExternalIdentifier: z.string().optional(),
  ExternalName: z.string().optional(),
  LastSyncedAt: z.string().optional(),
  CreatedAt: z.string().optional(),
  UpdatedAt: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Arn: z.string().max(256).regex(
    new RegExp(
      "^arn:aws[a-z0-9-]{0,30}:backup-external:[a-z0-9-]{1,30}:[0-9]{12}:resource-target:[a-z0-9-]{1,30}/[a-z0-9]{1,36}$",
    ),
  ).describe(
    "The ARN of the resource target. Supplied to adopt an existing discovered target.",
  ).optional(),
  Name: z.string().min(1).max(256).describe(
    "A customer-assigned name for the resource target.",
  ).optional(),
  TargetConfiguration: z.object({
    MssqlDatabase: MssqlDatabaseTargetConfigurationSchema.describe(
      "Target configuration for Microsoft SQL Server database targets.",
    ).optional(),
    NasFilesystem: NasFilesystemTargetConfigurationSchema.describe(
      "Target configuration for NAS filesystem targets.",
    ).optional(),
    OracledbDatabase: OracledbDatabaseTargetConfigurationSchema.describe(
      "Target configuration for Oracle Database targets.",
    ).optional(),
    ServerFilesystem: ServerFilesystemTargetConfigurationSchema.describe(
      "Target configuration for server filesystem targets.",
    ).optional(),
    VmwareVm: VmwareVmTargetConfigurationSchema.describe(
      "Target configuration for VMware VM targets.",
    ).optional(),
  }).describe(
    "Per-target-type backup configuration. Exactly one member is set, matching TargetType.",
  ).optional(),
  TargetConfigurationSource: z.enum(["PROVIDER", "TARGET"]).describe(
    "Whether the target's backup configuration is inherited from its provider or set on the target itself.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags associated with the resource target.",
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

/** Swamp extension model for BackupExternal ResourceTarget. Registered at `@swamp/aws/backupexternal/resource-target`. */
export const model = {
  type: "@swamp/aws/backupexternal/resource-target",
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
      description: "BackupExternal ResourceTarget resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a BackupExternal ResourceTarget",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["Arn"].filter((k) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const credentials = _buildCredentials(g);
        const desiredState: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(g)) {
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::BackupExternal::ResourceTarget",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName = ((result.Arn ?? g.Arn)?.toString() ?? "current")
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a BackupExternal ResourceTarget",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the BackupExternal ResourceTarget",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::BackupExternal::ResourceTarget",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.Arn ?? context.globalArgs.Arn)?.toString() ??
            args.identifier).replace(/[\/\\]/g, "_").replace(/\.\./g, "_")
            .replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update a BackupExternal ResourceTarget",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.Arn?.toString() ?? "current").replace(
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
          "AWS::BackupExternal::ResourceTarget",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::BackupExternal::ResourceTarget",
          identifier,
          currentState,
          desiredState,
          ["Arn"],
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
      description: "Delete a BackupExternal ResourceTarget",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the BackupExternal ResourceTarget",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::BackupExternal::ResourceTarget",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.Arn?.toString() ?? args.identifier).replace(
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
      description: "Sync BackupExternal ResourceTarget state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.Arn?.toString() ?? "current").replace(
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
            "AWS::BackupExternal::ResourceTarget",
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
      description: "List BackupExternal ResourceTarget resources",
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
          "AWS::BackupExternal::ResourceTarget",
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
