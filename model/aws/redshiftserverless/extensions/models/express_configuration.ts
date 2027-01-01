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

// Auto-generated extension model for @swamp/aws/redshiftserverless/express-configuration
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for RedshiftServerless ExpressConfiguration (AWS::RedshiftServerless::ExpressConfiguration).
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

const ConfigParameterSchema = z.object({
  ParameterKey: z.string().min(0).max(255).optional(),
  ParameterValue: z.string().min(0).max(15000).optional(),
});

const ConfigParameterStateSchema = z.object({
  ParameterKey: z.string(),
  ParameterValue: z.string(),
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
  ConfigParameters: z.array(ConfigParameterSchema).describe(
    "An array of parameters to set for advanced control over a database. The options are auto_mv, datestyle, enable_case_sensitive_identifier, enable_large_strings_opt_in, enable_user_activity_logging, query_group, search_path, use_fips_ssl, and the query monitoring metrics max_io_skew, max_join_row_count, max_nested_loop_join_row_count, max_query_blocks_read, max_query_execution_time, max_query_queue_time, max_query_temp_blocks_to_disk, max_return_row_count, and max_scan_row_count. Parameters you haven't set are returned with their default values.",
  ).optional(),
  MaxCapacity: z.number().int().describe(
    "The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs). To remove a previously set maximum capacity, specify -1. Not returned when no maximum capacity is set.",
  ).optional(),
  Endpoint: z.object({
    Address: z.string().describe("The DNS address of the endpoint.").optional(),
    Port: z.number().int().describe(
      "The port that Amazon Redshift Serverless listens on. The value is always 5439.",
    ).optional(),
  }).describe(
    "The endpoint used to connect to Amazon Redshift Serverless with express configuration. The port is always 5439. Not returned in AWS Regions where the endpoint is not yet available.",
  ).optional(),
  LoggingConfiguration: z.object({
    LogExports: z.array(z.enum(["useractivitylog", "userlog", "connectionlog"]))
      .describe(
        "The types of logs exported to Amazon CloudWatch for the workgroup. An empty list means no logs are exported.",
      ).optional(),
    S3TableGranularity: z.enum(["workgroup", "account"]).describe(
      "The scope for S3 Tables publishing.",
    ).optional(),
    LogDestinationType: z.enum(["s3table", "cloudwatch"]).describe(
      "The destination type for log publishing.",
    ).optional(),
    S3TableAction: z.enum(["Enable", "Disable"]).describe(
      "Whether to enable or disable S3 Tables log publishing.",
    ).optional(),
    S3TableNames: z.array(
      z.string().min(1).max(128).regex(new RegExp("^(all|sys_[a-z0-9_]+)$")),
    ).describe('The system tables (or "all") to publish to S3 Tables.')
      .optional(),
    S3TableKmsKeyId: z.string().describe(
      "The KMS key used to encrypt the published S3 Tables.",
    ).optional(),
    S3TablePublishStatus: z.object({
      S3Tables: z.array(z.string()).describe(
        "The system tables currently being published.",
      ).optional(),
      S3TableNamespace: z.string().describe(
        "The identifier of the namespace in the S3 table bucket that holds the published tables.",
      ).optional(),
      EnabledAll: z.boolean().describe(
        "True when enrolled in every current and future system table rather than an explicit list.",
      ).optional(),
      LastIngestionTimes: z.record(z.string(), z.string()).describe(
        "Map of system table name to the last ingestion time (ISO-8601).",
      ).optional(),
    }).describe("The current state of S3 Tables log publishing.").optional(),
  }).describe(
    "The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing.",
  ).optional(),
});

const StateSchema = z.object({
  WorkgroupName: z.string(),
  WorkgroupArn: z.string().optional(),
  ConfigParameters: z.array(ConfigParameterStateSchema).optional(),
  MaxCapacity: z.number().optional(),
  Endpoint: z.object({
    Address: z.string(),
    Port: z.number(),
  }).partial().optional(),
  DbName: z.string().optional(),
  LoggingConfiguration: z.object({
    LogExports: z.array(z.string()),
    S3TableGranularity: z.string(),
    LogDestinationType: z.string(),
    S3TableAction: z.string(),
    S3TableNames: z.array(z.string()),
    S3TableKmsKeyId: z.string(),
    S3TablePublishStatus: z.object({
      S3Tables: z.array(z.string()),
      S3TableNamespace: z.string(),
      EnabledAll: z.boolean(),
      LastIngestionTimes: z.record(z.string(), z.unknown()),
    }).partial(),
  }).partial().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  ConfigParameters: z.array(ConfigParameterSchema).describe(
    "An array of parameters to set for advanced control over a database. The options are auto_mv, datestyle, enable_case_sensitive_identifier, enable_large_strings_opt_in, enable_user_activity_logging, query_group, search_path, use_fips_ssl, and the query monitoring metrics max_io_skew, max_join_row_count, max_nested_loop_join_row_count, max_query_blocks_read, max_query_execution_time, max_query_queue_time, max_query_temp_blocks_to_disk, max_return_row_count, and max_scan_row_count. Parameters you haven't set are returned with their default values.",
  ).optional(),
  MaxCapacity: z.number().int().describe(
    "The maximum data-warehouse capacity Amazon Redshift Serverless uses to serve queries, in Redshift Processing Units (RPUs). To remove a previously set maximum capacity, specify -1. Not returned when no maximum capacity is set.",
  ).optional(),
  Endpoint: z.object({
    Address: z.string().describe("The DNS address of the endpoint.").optional(),
    Port: z.number().int().describe(
      "The port that Amazon Redshift Serverless listens on. The value is always 5439.",
    ).optional(),
  }).describe(
    "The endpoint used to connect to Amazon Redshift Serverless with express configuration. The port is always 5439. Not returned in AWS Regions where the endpoint is not yet available.",
  ).optional(),
  LoggingConfiguration: z.object({
    LogExports: z.array(z.enum(["useractivitylog", "userlog", "connectionlog"]))
      .describe(
        "The types of logs exported to Amazon CloudWatch for the workgroup. An empty list means no logs are exported.",
      ).optional(),
    S3TableGranularity: z.enum(["workgroup", "account"]).describe(
      "The scope for S3 Tables publishing.",
    ).optional(),
    LogDestinationType: z.enum(["s3table", "cloudwatch"]).describe(
      "The destination type for log publishing.",
    ).optional(),
    S3TableAction: z.enum(["Enable", "Disable"]).describe(
      "Whether to enable or disable S3 Tables log publishing.",
    ).optional(),
    S3TableNames: z.array(
      z.string().min(1).max(128).regex(new RegExp("^(all|sys_[a-z0-9_]+)$")),
    ).describe('The system tables (or "all") to publish to S3 Tables.')
      .optional(),
    S3TableKmsKeyId: z.string().describe(
      "The KMS key used to encrypt the published S3 Tables.",
    ).optional(),
    S3TablePublishStatus: z.object({
      S3Tables: z.array(z.string()).describe(
        "The system tables currently being published.",
      ).optional(),
      S3TableNamespace: z.string().describe(
        "The identifier of the namespace in the S3 table bucket that holds the published tables.",
      ).optional(),
      EnabledAll: z.boolean().describe(
        "True when enrolled in every current and future system table rather than an explicit list.",
      ).optional(),
      LastIngestionTimes: z.record(z.string(), z.string()).describe(
        "Map of system table name to the last ingestion time (ISO-8601).",
      ).optional(),
    }).describe("The current state of S3 Tables log publishing.").optional(),
  }).describe(
    "The logging configuration for the express configuration, including Amazon S3 Tables system-table log publishing.",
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

/** Swamp extension model for RedshiftServerless ExpressConfiguration. Registered at `@swamp/aws/redshiftserverless/express-configuration`. */
export const model = {
  type: "@swamp/aws/redshiftserverless/express-configuration",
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
      description: "RedshiftServerless ExpressConfiguration resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a RedshiftServerless ExpressConfiguration",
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
          "AWS::RedshiftServerless::ExpressConfiguration",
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
      description: "Get a RedshiftServerless ExpressConfiguration",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the RedshiftServerless ExpressConfiguration",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::RedshiftServerless::ExpressConfiguration",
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
      description: "Update a RedshiftServerless ExpressConfiguration",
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
        const identifier = existing.WorkgroupName?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::RedshiftServerless::ExpressConfiguration",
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
          "AWS::RedshiftServerless::ExpressConfiguration",
          identifier,
          currentState,
          desiredState,
          undefined,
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
      description: "Delete a RedshiftServerless ExpressConfiguration",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the RedshiftServerless ExpressConfiguration",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::RedshiftServerless::ExpressConfiguration",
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
          { "primary": ["WorkgroupName"], "additional": [["WorkgroupArn"]] },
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
        "Sync RedshiftServerless ExpressConfiguration state from AWS",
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
        const identifier = existing.WorkgroupName?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::RedshiftServerless::ExpressConfiguration",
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
      description: "List RedshiftServerless ExpressConfiguration resources",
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
          "AWS::RedshiftServerless::ExpressConfiguration",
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
            (item.properties?.WorkgroupName?.toString() ?? item.identifier)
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
