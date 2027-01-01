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

// Auto-generated extension model for @swamp/aws/s3tables/storage-lens
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for S3Tables StorageLens (AWS::S3Tables::StorageLens).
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

const EncryptionConfigurationSchema = z.object({
  SSEAlgorithm: z.enum(["AES256", "aws:kms"]).describe(
    "Server-side encryption algorithm",
  ),
  KMSKeyArn: z.string().min(1).max(2048).regex(
    new RegExp("^(arn:aws[-a-z0-9]*:kms:[-a-z0-9]*:[0-9]{12}:key/.+)$"),
  ).describe("ARN of the KMS key to use for encryption").optional(),
});

const S3BucketDestinationSchema = z.object({
  Format: z.enum(["CSV", "Parquet"]).describe("The export format."),
  OutputSchemaVersion: z.enum(["V_1"]).describe(
    "The schema version of the export file.",
  ),
  AccountId: z.string().regex(new RegExp("^[0-9]{12}$")).describe(
    "The AWS account ID that owns the destination bucket. Must match the account that owns the Storage Lens configuration.",
  ),
  Arn: z.string().min(12).max(1024).regex(
    new RegExp("^arn:aws[-a-z0-9]*:s3[a-z]*:[-a-z0-9]*:([0-9]{12})?:.+$"),
  ).describe("The ARN of the destination bucket."),
  Prefix: z.string().min(1).max(1024).describe(
    "The prefix under which the export is written.",
  ).optional(),
  Encryption: EncryptionConfigurationSchema.describe(
    "Specifies encryption settings for an export destination",
  ).optional(),
});

const CloudWatchMetricsSchema = z.object({
  IsEnabled: z.boolean().describe(
    "Indicates whether CloudWatch publishing is enabled.",
  ),
});

const StorageLensTableDestinationSchema = z.object({
  IsEnabled: z.boolean().describe(
    "Indicates whether the S3 Tables export is enabled.",
  ),
  Encryption: EncryptionConfigurationSchema.describe(
    "Specifies encryption settings for an export destination",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe(
    "Tag key must be between 1 to 128 characters in length. Tag key cannot start with 'aws:' and can only contain alphanumeric characters, spaces, _,., /, =, +, -, and @.",
  ),
  Value: z.string().max(256).describe(
    "Tag value must be between 0 to 256 characters in length. Tag value can only contain alphanumeric characters, spaces, _,., /, =, +, -, and @.",
  ),
});

const EncryptionConfigurationStateSchema = z.object({
  SSEAlgorithm: z.string(),
  KMSKeyArn: z.string(),
}).partial();

const S3BucketDestinationStateSchema = z.object({
  Format: z.string(),
  OutputSchemaVersion: z.string(),
  AccountId: z.string(),
  Arn: z.string(),
  Prefix: z.string(),
  Encryption: EncryptionConfigurationStateSchema,
}).partial();

const CloudWatchMetricsStateSchema = z.object({
  IsEnabled: z.boolean(),
}).partial();

const StorageLensTableDestinationStateSchema = z.object({
  IsEnabled: z.boolean(),
  Encryption: EncryptionConfigurationStateSchema,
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
  StorageLensConfigurationId: z.string().min(1).max(64).regex(
    new RegExp("^[a-zA-Z0-9-_.]+$"),
  ).describe(
    "The customer-provided identifier of the Storage Lens configuration. Unique within the account and region.",
  ).optional(),
  IsEnabled: z.boolean().describe(
    "Indicates whether the Storage Lens configuration is enabled.",
  ).optional(),
  AdvancedMetricsCategories: z.array(
    z.enum(["ActivityMetrics", "MaintenanceMetrics", "StorageMetrics"]),
  ).describe(
    "The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only.",
  ).optional(),
  Include: z.object({
    TableBuckets: z.array(
      z.string().regex(
        new RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket/[a-z0-9_-]{3,63})$",
        ),
      ),
    ).describe("The list of table bucket ARNs.").optional(),
    Regions: z.array(
      z.string().min(5).max(30).regex(new RegExp("^[a-z0-9-]+$")),
    ).describe("The list of AWS Regions.").optional(),
  }).describe(
    "Specifies a set of table buckets and regions that scope the Storage Lens configuration. Include and Exclude cannot both be set.",
  ).optional(),
  Exclude: z.object({
    TableBuckets: z.array(
      z.string().regex(
        new RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket/[a-z0-9_-]{3,63})$",
        ),
      ),
    ).describe("The list of table bucket ARNs.").optional(),
    Regions: z.array(
      z.string().min(5).max(30).regex(new RegExp("^[a-z0-9-]+$")),
    ).describe("The list of AWS Regions.").optional(),
  }).describe(
    "Specifies a set of table buckets and regions that scope the Storage Lens configuration. Include and Exclude cannot both be set.",
  ).optional(),
  DataExport: z.object({
    S3BucketDestination: S3BucketDestinationSchema.describe(
      "Specifies the general purpose S3 bucket destination for the Storage Lens metrics export.",
    ).optional(),
    CloudWatchMetrics: CloudWatchMetricsSchema.describe(
      "Specifies whether Storage Lens metrics are published to CloudWatch.",
    ).optional(),
    StorageLensTableDestination: StorageLensTableDestinationSchema.describe(
      "Specifies whether Storage Lens metrics are exported to S3 Tables in the account.",
    ).optional(),
  }).describe("Specifies where Storage Lens metrics are exported.").optional(),
  AwsOrg: z.object({
    Arn: z.string().min(1).max(2048).regex(
      new RegExp(
        "^arn:aws[-a-z0-9]*:organizations::[0-9]{12}:organization/[a-z]-[a-z0-9]+$",
      ),
    ).describe("The ARN of the AWS Organization."),
  }).describe(
    "Specifies the AWS Organization for an organization-level Storage Lens configuration.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "User tags (key-value pairs) to associate with the Storage Lens configuration.",
  ).optional(),
});

const StateSchema = z.object({
  StorageLensConfigurationId: z.string().optional(),
  StorageLensArn: z.string(),
  IsEnabled: z.boolean().optional(),
  AdvancedMetricsCategories: z.array(z.string()).optional(),
  Include: z.object({
    TableBuckets: z.array(z.string()),
    Regions: z.array(z.string()),
  }).partial().optional(),
  Exclude: z.object({
    TableBuckets: z.array(z.string()),
    Regions: z.array(z.string()),
  }).partial().optional(),
  DataExport: z.object({
    S3BucketDestination: S3BucketDestinationStateSchema,
    CloudWatchMetrics: CloudWatchMetricsStateSchema,
    StorageLensTableDestination: StorageLensTableDestinationStateSchema,
  }).partial().optional(),
  AwsOrg: z.object({
    Arn: z.string(),
  }).partial().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  StorageLensConfigurationId: z.string().min(1).max(64).regex(
    new RegExp("^[a-zA-Z0-9-_.]+$"),
  ).describe(
    "The customer-provided identifier of the Storage Lens configuration. Unique within the account and region.",
  ).optional(),
  IsEnabled: z.boolean().describe(
    "Indicates whether the Storage Lens configuration is enabled.",
  ).optional(),
  AdvancedMetricsCategories: z.array(
    z.enum(["ActivityMetrics", "MaintenanceMetrics", "StorageMetrics"]),
  ).describe(
    "The advanced metrics categories enabled for the Storage Lens configuration. An empty list enables free metrics only.",
  ).optional(),
  Include: z.object({
    TableBuckets: z.array(
      z.string().regex(
        new RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket/[a-z0-9_-]{3,63})$",
        ),
      ),
    ).describe("The list of table bucket ARNs.").optional(),
    Regions: z.array(
      z.string().min(5).max(30).regex(new RegExp("^[a-z0-9-]+$")),
    ).describe("The list of AWS Regions.").optional(),
  }).describe(
    "Specifies a set of table buckets and regions that scope the Storage Lens configuration. Include and Exclude cannot both be set.",
  ).optional(),
  Exclude: z.object({
    TableBuckets: z.array(
      z.string().regex(
        new RegExp(
          "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket/[a-z0-9_-]{3,63})$",
        ),
      ),
    ).describe("The list of table bucket ARNs.").optional(),
    Regions: z.array(
      z.string().min(5).max(30).regex(new RegExp("^[a-z0-9-]+$")),
    ).describe("The list of AWS Regions.").optional(),
  }).describe(
    "Specifies a set of table buckets and regions that scope the Storage Lens configuration. Include and Exclude cannot both be set.",
  ).optional(),
  DataExport: z.object({
    S3BucketDestination: S3BucketDestinationSchema.describe(
      "Specifies the general purpose S3 bucket destination for the Storage Lens metrics export.",
    ).optional(),
    CloudWatchMetrics: CloudWatchMetricsSchema.describe(
      "Specifies whether Storage Lens metrics are published to CloudWatch.",
    ).optional(),
    StorageLensTableDestination: StorageLensTableDestinationSchema.describe(
      "Specifies whether Storage Lens metrics are exported to S3 Tables in the account.",
    ).optional(),
  }).describe("Specifies where Storage Lens metrics are exported.").optional(),
  AwsOrg: z.object({
    Arn: z.string().min(1).max(2048).regex(
      new RegExp(
        "^arn:aws[-a-z0-9]*:organizations::[0-9]{12}:organization/[a-z]-[a-z0-9]+$",
      ),
    ).describe("The ARN of the AWS Organization.").optional(),
  }).describe(
    "Specifies the AWS Organization for an organization-level Storage Lens configuration.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "User tags (key-value pairs) to associate with the Storage Lens configuration.",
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

/** Swamp extension model for S3Tables StorageLens. Registered at `@swamp/aws/s3tables/storage-lens`. */
export const model = {
  type: "@swamp/aws/s3tables/storage-lens",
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
      description: "S3Tables StorageLens resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a S3Tables StorageLens",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "AdvancedMetricsCategories",
          "IsEnabled",
          "StorageLensConfigurationId",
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
          "AWS::S3Tables::StorageLens",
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
      description: "Get a S3Tables StorageLens",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the S3Tables StorageLens",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::S3Tables::StorageLens",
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
      description: "Update a S3Tables StorageLens",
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
        const identifier = existing.StorageLensArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::S3Tables::StorageLens",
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
          "AWS::S3Tables::StorageLens",
          identifier,
          currentState,
          desiredState,
          ["StorageLensConfigurationId"],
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
      description: "Delete a S3Tables StorageLens",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the S3Tables StorageLens",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::S3Tables::StorageLens",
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
            "primary": ["StorageLensArn"],
            "additional": [["StorageLensConfigurationId"]],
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
      description: "Sync S3Tables StorageLens state from AWS",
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
        const identifier = existing.StorageLensArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::S3Tables::StorageLens",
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
      description: "List S3Tables StorageLens resources",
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
          "AWS::S3Tables::StorageLens",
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
            (item.properties?.StorageLensArn?.toString() ?? item.identifier)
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
