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

// Auto-generated extension model for @swamp/aws/lambda/web-function-revision
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Lambda WebFunctionRevision (AWS::Lambda::WebFunctionRevision).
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
} from "./_lib/aws.ts";
import type { AwsCredentials } from "./_lib/aws.ts";

const LoggingConfigSchema = z.object({
  ApplicationLogLevel: z.enum([
    "TRACE",
    "DEBUG",
    "INFO",
    "WARN",
    "ERROR",
    "FATAL",
  ]).describe("The application log level.").optional(),
  LogGroup: z.string().min(1).max(500).regex(
    new RegExp("^[a-zA-Z0-9\\.\\-_/#]+$"),
  ).describe("The CloudWatch log group name.").optional(),
  SystemLogLevel: z.enum(["DEBUG", "INFO", "WARN"]).describe(
    "The system log level.",
  ).optional(),
});

const S3ObjectSchema = z.object({
  VersionId: z.string().describe("The S3 object version ID.").optional(),
  Bucket: z.string().min(3).max(63).regex(
    new RegExp("^([a-z0-9][a-z0-9\\.\\-]{1,61}[a-z0-9])$"),
  ).describe("The S3 bucket name."),
  Key: z.string().min(1).max(1024).describe("The S3 object key."),
});

const LoggingConfigStateSchema = z.object({
  ApplicationLogLevel: z.string(),
  LogGroup: z.string(),
  SystemLogLevel: z.string(),
}).partial();

const S3ObjectStateSchema = z.object({
  VersionId: z.string(),
  Bucket: z.string(),
  Key: z.string(),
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
  FunctionName: z.string().min(1).max(256).describe(
    "The name of the web function this revision belongs to. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.",
  ).optional(),
  Description: z.string().min(0).max(256).describe(
    "A description of the revision.",
  ).optional(),
  KmsKeyArn: z.string().min(20).max(2048).regex(
    new RegExp("^arn:(aws[a-z-]*){1}:kms:[a-z0-9-]+:[0-9]{12}:key/.*$"),
  ).describe("The ARN of the KMS key used to encrypt the revision.").optional(),
  ServiceConfig: z.object({
    TimeoutSeconds: z.number().int().min(3).max(900).describe(
      "The function timeout in seconds.",
    ).optional(),
    ExecutionRoleArn: z.string().min(20).max(2048).regex(
      new RegExp("^arn:(aws[a-z-]*){1}:iam::[0-9]{12}:role/.*$"),
    ).describe("The ARN of the execution role."),
    MaxConcurrencyPerEnvironment: z.number().int().min(1).max(128).describe(
      "The maximum concurrency per environment.",
    ).optional(),
    EnvironmentVariables: z.record(z.string(), z.string().min(1).max(4096))
      .describe("Environment variables for the function.").optional(),
    EgressNetworkConnectorArn: z.string().min(1).max(2048).regex(
      new RegExp(
        "^arn:(aws[a-z-]*):lambda:[a-z0-9-]+:[0-9]{12}:network-connector:[a-zA-Z0-9_-]+:[0-9]+$",
      ),
    ).describe(
      "The versioned ARN of the network connector used for outbound network access from the revision.",
    ).optional(),
    TelemetryConfig: z.object({
      LoggingConfig: LoggingConfigSchema.describe(
        "The logging configuration for the web function.",
      ).optional(),
    }).describe("The telemetry configuration.").optional(),
  }).describe("The service configuration for the revision.").optional(),
  BuildConfig: z.object({
    RuntimeConfig: z.object({
      Runtime: z.string().min(1).max(2048).regex(
        new RegExp(
          "^([a-z][a-z0-9]*(\\.[a-z0-9]+)*|arn:(aws[a-z-]*):lambda:[a-z0-9-]+:[0-9]{12}:.+)$",
        ),
      ).describe(
        "The runtime identifier. Either a short runtime name (for example, nodejs24.x) or a Lambda runtime ARN.",
      ),
    }).describe("The runtime configuration for the revision."),
    CodeConfig: z.object({
      S3Object: S3ObjectSchema.describe(
        "The Amazon S3 location of the deployment artifact.",
      ),
    }).describe("The code configuration for the revision."),
  }).describe("The build configuration for the revision.").optional(),
});

const StateSchema = z.object({
  FunctionName: z.string().optional(),
  FunctionArn: z.string().optional(),
  Description: z.string().optional(),
  KmsKeyArn: z.string().optional(),
  ServiceConfig: z.object({
    TimeoutSeconds: z.number(),
    ExecutionRoleArn: z.string(),
    MaxConcurrencyPerEnvironment: z.number(),
    EnvironmentVariables: z.record(z.string(), z.unknown()),
    EgressNetworkConnectorArn: z.string(),
    TelemetryConfig: z.object({
      LoggingConfig: LoggingConfigStateSchema,
    }).partial(),
  }).partial().optional(),
  State: z.string().optional(),
  StateReason: z.string().optional(),
  CreatedAt: z.string().optional(),
  RevisionArn: z.string(),
  BuildConfig: z.object({
    RuntimeConfig: z.object({
      Runtime: z.string(),
    }).partial(),
    CodeConfig: z.object({
      S3Object: S3ObjectStateSchema,
    }).partial(),
  }).partial().optional(),
  RevisionId: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  FunctionName: z.string().min(1).max(256).describe(
    "The name of the web function this revision belongs to. The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.",
  ).optional(),
  Description: z.string().min(0).max(256).describe(
    "A description of the revision.",
  ).optional(),
  KmsKeyArn: z.string().min(20).max(2048).regex(
    new RegExp("^arn:(aws[a-z-]*){1}:kms:[a-z0-9-]+:[0-9]{12}:key/.*$"),
  ).describe("The ARN of the KMS key used to encrypt the revision.").optional(),
  ServiceConfig: z.object({
    TimeoutSeconds: z.number().int().min(3).max(900).describe(
      "The function timeout in seconds.",
    ).optional(),
    ExecutionRoleArn: z.string().min(20).max(2048).regex(
      new RegExp("^arn:(aws[a-z-]*){1}:iam::[0-9]{12}:role/.*$"),
    ).describe("The ARN of the execution role.").optional(),
    MaxConcurrencyPerEnvironment: z.number().int().min(1).max(128).describe(
      "The maximum concurrency per environment.",
    ).optional(),
    EnvironmentVariables: z.record(z.string(), z.string().min(1).max(4096))
      .describe("Environment variables for the function.").optional(),
    EgressNetworkConnectorArn: z.string().min(1).max(2048).regex(
      new RegExp(
        "^arn:(aws[a-z-]*):lambda:[a-z0-9-]+:[0-9]{12}:network-connector:[a-zA-Z0-9_-]+:[0-9]+$",
      ),
    ).describe(
      "The versioned ARN of the network connector used for outbound network access from the revision.",
    ).optional(),
    TelemetryConfig: z.object({
      LoggingConfig: LoggingConfigSchema.describe(
        "The logging configuration for the web function.",
      ).optional(),
    }).describe("The telemetry configuration.").optional(),
  }).describe("The service configuration for the revision.").optional(),
  BuildConfig: z.object({
    RuntimeConfig: z.object({
      Runtime: z.string().min(1).max(2048).regex(
        new RegExp(
          "^([a-z][a-z0-9]*(\\.[a-z0-9]+)*|arn:(aws[a-z-]*):lambda:[a-z0-9-]+:[0-9]{12}:.+)$",
        ),
      ).describe(
        "The runtime identifier. Either a short runtime name (for example, nodejs24.x) or a Lambda runtime ARN.",
      ).optional(),
    }).describe("The runtime configuration for the revision.").optional(),
    CodeConfig: z.object({
      S3Object: S3ObjectSchema.describe(
        "The Amazon S3 location of the deployment artifact.",
      ).optional(),
    }).describe("The code configuration for the revision.").optional(),
  }).describe("The build configuration for the revision.").optional(),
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

/** Swamp extension model for Lambda WebFunctionRevision. Registered at `@swamp/aws/lambda/web-function-revision`. */
export const model = {
  type: "@swamp/aws/lambda/web-function-revision",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.10.09.1",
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
      toVersion: "2026.11.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.21.1",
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
      description: "Lambda WebFunctionRevision resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Lambda WebFunctionRevision",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["BuildConfig", "FunctionName", "ServiceConfig"].filter(
          (k) => g[k] === undefined,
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
          "AWS::Lambda::WebFunctionRevision",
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
      description: "Get a Lambda WebFunctionRevision",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Lambda WebFunctionRevision",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::Lambda::WebFunctionRevision",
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
    delete: {
      description: "Delete a Lambda WebFunctionRevision",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Lambda WebFunctionRevision",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::Lambda::WebFunctionRevision",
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
          { "primary": ["RevisionArn"] },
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
      description: "Sync Lambda WebFunctionRevision state from AWS",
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
        const identifier = existing.RevisionArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::Lambda::WebFunctionRevision",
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
      description: "List Lambda WebFunctionRevision resources",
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
          "AWS::Lambda::WebFunctionRevision",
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
            (item.properties?.RevisionArn?.toString() ?? item.identifier)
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
