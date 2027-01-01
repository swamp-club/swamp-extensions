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

// Auto-generated extension model for @swamp/aws/kinesisanalyticsv2/snapshot
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any no-control-regex

/**
 * Swamp extension model for KinesisAnalyticsV2 Snapshot (AWS::KinesisAnalyticsV2::Snapshot).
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

const SnapshotEncryptionConfigurationDescriptionSchema = z.object({
  KeyId: z.string().min(1).max(2048).describe(
    "The ARN of the customer managed KMS key. Required when KeyType is CUSTOMER_MANAGED_KEY; must be omitted for AWS_OWNED_KEY.",
  ).optional(),
  KeyType: z.enum(["AWS_OWNED_KEY", "CUSTOMER_MANAGED_KEY"]).describe(
    "The type of KMS key: AWS_OWNED_KEY or CUSTOMER_MANAGED_KEY.",
  ),
});

const S3PrefixLocationSchema = z.object({
  BucketARN: z.string().min(1).max(2048).regex(new RegExp("^arn:")).describe(
    "The ARN of the S3 bucket.",
  ),
  KeyPrefix: z.string().min(1).max(200).describe("The S3 key prefix."),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe("The key of the tag."),
  Value: z.string().min(0).max(256).describe("The value of the tag."),
});

const SnapshotEncryptionConfigurationDescriptionStateSchema = z.object({
  KeyId: z.string(),
  KeyType: z.string(),
}).partial();

const S3PrefixLocationStateSchema = z.object({
  BucketARN: z.string(),
  KeyPrefix: z.string(),
}).partial();

const SourceApplicationDescriptionStateSchema = z.object({
  ApplicationName: z.string(),
  ApplicationCreationTimestamp: z.string(),
  ApplicationVersionId: z.number(),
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
  ApplicationName: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9_.-]+$"),
  ).describe(
    "The name of the Managed Service for Apache Flink application to snapshot. Used only at create time to select the source application; immutable after create. Specify either ApplicationName or ImportSourceConfiguration, not both.",
  ).optional(),
  ImportSourceConfiguration: z.object({
    SourceType: z.enum(["S3"]).describe(
      "The type of storage the snapshot is imported from.",
    ),
    ImportRoleArn: z.string().min(1).max(2048).regex(new RegExp("^arn:"))
      .describe(
        "The ARN of the IAM role that the service assumes to read the snapshot files from Amazon S3 (and to decrypt them, if they are encrypted with a customer managed key).",
      ),
    SourceEncryptionConfiguration:
      SnapshotEncryptionConfigurationDescriptionSchema.describe(
        "The encryption of the snapshot files in Amazon S3.",
      ).optional(),
    SourceS3PrefixLocation: S3PrefixLocationSchema.describe(
      "The Amazon S3 bucket and key prefix that hold the snapshot files, for example the prefix an ExportSnapshot operation wrote them to.",
    ),
  }).describe(
    "The Amazon S3 location and role to import the snapshot from, with ImportSnapshot. Used only at create time; immutable after create. Specify either ApplicationName or ImportSourceConfiguration, not both.",
  ).optional(),
  SnapshotName: z.string().min(1).max(100).regex(
    new RegExp("^[a-zA-Z0-9_.-]+$"),
  ).describe(
    "The customer-chosen name of the snapshot, unique within the account. Immutable after create.",
  ).optional(),
  SnapshotDescription: z.string().min(0).max(1024).regex(
    new RegExp("^[^\\u0000-\\u001F\\u007F]*$"),
  ).describe(
    "Optional customer-supplied description of the snapshot. Immutable after create.",
  ).optional(),
  SnapshotEncryptionConfigurationDescription: z.object({
    KeyId: z.string().min(1).max(2048).describe(
      "The ARN of the customer managed KMS key. Required when KeyType is CUSTOMER_MANAGED_KEY; must be omitted for AWS_OWNED_KEY.",
    ).optional(),
    KeyType: z.enum(["AWS_OWNED_KEY", "CUSTOMER_MANAGED_KEY"]).describe(
      "The type of KMS key: AWS_OWNED_KEY or CUSTOMER_MANAGED_KEY.",
    ),
  }).describe(
    "The encryption of the snapshot. Can be set only with ImportSourceConfiguration (sent as the ImportSnapshot DestinationEncryptionConfiguration; the AWS owned key when omitted). A snapshot taken from ApplicationName uses the application's encryption: DescribeSnapshot returns it for such snapshots, but it must not be set with ApplicationName. Immutable after create.",
  ).optional(),
  SnapshotFormat: z.enum(["CANONICAL"]).describe(
    "The format of the snapshot (CANONICAL). Sent to ImportSnapshot with ImportSourceConfiguration; with ApplicationName it may only be CANONICAL, the format CreateSnapshot produces. Returned by DescribeSnapshot. Immutable after create.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "Tags to apply to the snapshot. Applied at create time (with CreateSnapshot, or with TagResource right after ImportSnapshot) and updated in place with TagResource and UntagResource. Tag keys must not start with aws:.",
  ).optional(),
});

const StateSchema = z.object({
  SnapshotArn: z.string(),
  ApplicationName: z.string().optional(),
  ImportSourceConfiguration: z.object({
    SourceType: z.string(),
    ImportRoleArn: z.string(),
    SourceEncryptionConfiguration:
      SnapshotEncryptionConfigurationDescriptionStateSchema,
    SourceS3PrefixLocation: S3PrefixLocationStateSchema,
  }).partial().optional(),
  SnapshotName: z.string().optional(),
  SnapshotDescription: z.string().optional(),
  SnapshotStatus: z.string().optional(),
  SnapshotCreationTimestamp: z.string().optional(),
  RuntimeEnvironment: z.string().optional(),
  SnapshotSizeInBytes: z.number().optional(),
  SnapshotEncryptionConfigurationDescription: z.object({
    KeyId: z.string(),
    KeyType: z.string(),
  }).partial().optional(),
  SnapshotSourceDescription: z.object({
    S3PrefixLocation: S3PrefixLocationStateSchema,
    SourceApplicationDescription: SourceApplicationDescriptionStateSchema,
  }).partial().optional(),
  SnapshotInitiator: z.string().optional(),
  SnapshotInitiatorOperation: z.string().optional(),
  SnapshotFormat: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  ApplicationName: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9_.-]+$"),
  ).describe(
    "The name of the Managed Service for Apache Flink application to snapshot. Used only at create time to select the source application; immutable after create. Specify either ApplicationName or ImportSourceConfiguration, not both.",
  ).optional(),
  ImportSourceConfiguration: z.object({
    SourceType: z.enum(["S3"]).describe(
      "The type of storage the snapshot is imported from.",
    ).optional(),
    ImportRoleArn: z.string().min(1).max(2048).regex(new RegExp("^arn:"))
      .describe(
        "The ARN of the IAM role that the service assumes to read the snapshot files from Amazon S3 (and to decrypt them, if they are encrypted with a customer managed key).",
      ).optional(),
    SourceEncryptionConfiguration:
      SnapshotEncryptionConfigurationDescriptionSchema.describe(
        "The encryption of the snapshot files in Amazon S3.",
      ).optional(),
    SourceS3PrefixLocation: S3PrefixLocationSchema.describe(
      "The Amazon S3 bucket and key prefix that hold the snapshot files, for example the prefix an ExportSnapshot operation wrote them to.",
    ).optional(),
  }).describe(
    "The Amazon S3 location and role to import the snapshot from, with ImportSnapshot. Used only at create time; immutable after create. Specify either ApplicationName or ImportSourceConfiguration, not both.",
  ).optional(),
  SnapshotName: z.string().min(1).max(100).regex(
    new RegExp("^[a-zA-Z0-9_.-]+$"),
  ).describe(
    "The customer-chosen name of the snapshot, unique within the account. Immutable after create.",
  ).optional(),
  SnapshotDescription: z.string().min(0).max(1024).regex(
    new RegExp("^[^\\u0000-\\u001F\\u007F]*$"),
  ).describe(
    "Optional customer-supplied description of the snapshot. Immutable after create.",
  ).optional(),
  SnapshotEncryptionConfigurationDescription: z.object({
    KeyId: z.string().min(1).max(2048).describe(
      "The ARN of the customer managed KMS key. Required when KeyType is CUSTOMER_MANAGED_KEY; must be omitted for AWS_OWNED_KEY.",
    ).optional(),
    KeyType: z.enum(["AWS_OWNED_KEY", "CUSTOMER_MANAGED_KEY"]).describe(
      "The type of KMS key: AWS_OWNED_KEY or CUSTOMER_MANAGED_KEY.",
    ).optional(),
  }).describe(
    "The encryption of the snapshot. Can be set only with ImportSourceConfiguration (sent as the ImportSnapshot DestinationEncryptionConfiguration; the AWS owned key when omitted). A snapshot taken from ApplicationName uses the application's encryption: DescribeSnapshot returns it for such snapshots, but it must not be set with ApplicationName. Immutable after create.",
  ).optional(),
  SnapshotFormat: z.enum(["CANONICAL"]).describe(
    "The format of the snapshot (CANONICAL). Sent to ImportSnapshot with ImportSourceConfiguration; with ApplicationName it may only be CANONICAL, the format CreateSnapshot produces. Returned by DescribeSnapshot. Immutable after create.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "Tags to apply to the snapshot. Applied at create time (with CreateSnapshot, or with TagResource right after ImportSnapshot) and updated in place with TagResource and UntagResource. Tag keys must not start with aws:.",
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

/** Swamp extension model for KinesisAnalyticsV2 Snapshot. Registered at `@swamp/aws/kinesisanalyticsv2/snapshot`. */
export const model = {
  type: "@swamp/aws/kinesisanalyticsv2/snapshot",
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
      description: "KinesisAnalyticsV2 Snapshot resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a KinesisAnalyticsV2 Snapshot",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["SnapshotName"].filter((k) => g[k] === undefined);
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
          "AWS::KinesisAnalyticsV2::Snapshot",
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
      description: "Get a KinesisAnalyticsV2 Snapshot",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the KinesisAnalyticsV2 Snapshot",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::KinesisAnalyticsV2::Snapshot",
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
      description: "Update a KinesisAnalyticsV2 Snapshot",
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
        const identifier = existing.SnapshotArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::KinesisAnalyticsV2::Snapshot",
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
          "AWS::KinesisAnalyticsV2::Snapshot",
          identifier,
          currentState,
          desiredState,
          [
            "ApplicationName",
            "ImportSourceConfiguration",
            "SnapshotName",
            "SnapshotDescription",
            "SnapshotEncryptionConfigurationDescription",
            "SnapshotFormat",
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
      description: "Delete a KinesisAnalyticsV2 Snapshot",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the KinesisAnalyticsV2 Snapshot",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::KinesisAnalyticsV2::Snapshot",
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
            "primary": ["SnapshotArn"],
            "additional": [["SnapshotName"], [
              "SnapshotName",
              "SnapshotCreationTimestamp",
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
      description: "Sync KinesisAnalyticsV2 Snapshot state from AWS",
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
        const identifier = existing.SnapshotArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::KinesisAnalyticsV2::Snapshot",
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
      description: "List KinesisAnalyticsV2 Snapshot resources",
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
          "AWS::KinesisAnalyticsV2::Snapshot",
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
            (item.properties?.SnapshotArn?.toString() ?? item.identifier)
              .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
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
