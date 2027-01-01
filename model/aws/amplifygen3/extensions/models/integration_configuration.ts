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

// Auto-generated extension model for @swamp/aws/amplifygen3/integration-configuration
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for AmplifyGen3 IntegrationConfiguration (AWS::AmplifyGen3::IntegrationConfiguration).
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

const S3ConfigurationSchema = z.object({
  BucketArn: z.string().min(1).max(2048).describe(
    "The ARN of the Amazon S3 bucket.",
  ),
});

const DsqlConfigurationSchema = z.object({
  ClusterArn: z.string().min(1).max(2048).describe(
    "The ARN of the Aurora DSQL cluster.",
  ),
  DatabaseUser: z.string().min(1).max(63).describe(
    "The database user that apps connect as.",
  ),
});

const BedrockConfigurationSchema = z.object({
  RegionName: z.string().min(1).max(64).regex(
    new RegExp("^[a-z]{2}(-[a-z]+)+-\\d$"),
  ).describe("The Region that apps invoke Amazon Bedrock in."),
  ModelId: z.string().min(1).max(2048).describe(
    "The ID of the foundation model or system-defined inference profile.",
  ).optional(),
});

const CustomConfigurationSchema = z.object({
  ResourceArn: z.string().min(1).max(2048).describe(
    "The ARN of the custom resource, when the target is ARN-addressable.",
  ).optional(),
});

const EnvironmentVariableSchema = z.object({
  Key: z.string().min(1).max(128).regex(new RegExp("^[a-zA-Z]([a-zA-Z0-9_])*$"))
    .describe("The name of a variable the integration type provides."),
  KeyOverride: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z]([a-zA-Z0-9_])*$"),
  ).describe(
    "The name that connected apps see the variable as, in place of Key. Must differ from Key. Required for integration types other than custom.",
  ).optional(),
  Value: z.string().min(1).max(4096).describe(
    "The value of a custom integration's variable. Write-only. CloudFormation can't detect drift on it. Not allowed for other integration types.",
  ).optional(),
  Type: z.enum(["PLAINTEXT", "SENSITIVE"]).describe(
    "Whether a custom integration's variable value is plaintext or sensitive. Required for custom integrations and can't be changed for an existing Key. Not allowed for other integration types.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9 _\\.:\\/=+\\-@]+$"),
  ).describe("The key name of the tag."),
  Value: z.string().min(0).max(256).regex(
    new RegExp("^[a-zA-Z0-9 _\\.:\\/=+\\-@]*$"),
  ).describe("The value for the tag."),
});

const S3ConfigurationStateSchema = z.object({
  BucketArn: z.string(),
}).partial();

const DsqlConfigurationStateSchema = z.object({
  ClusterArn: z.string(),
  DatabaseUser: z.string(),
}).partial();

const BedrockConfigurationStateSchema = z.object({
  RegionName: z.string(),
  ModelId: z.string(),
}).partial();

const CustomConfigurationStateSchema = z.object({
  ResourceArn: z.string(),
}).partial();

const EnvironmentVariableStateSchema = z.object({
  Key: z.string(),
  KeyOverride: z.string(),
  Value: z.string(),
  Type: z.string(),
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
  IntegrationName: z.string().min(1).max(140).regex(
    new RegExp("^[a-zA-Z0-9]([a-zA-Z0-9_-]*[a-zA-Z0-9])?$"),
  ).describe(
    "The name of the integration configuration. The name must be unique within the account and Region.",
  ).optional(),
  IntegrationTypeId: z.string().min(1).max(256).describe(
    "The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom.",
  ).optional(),
  ResourceConfiguration: z.object({
    S3: S3ConfigurationSchema.describe(
      "An Amazon S3 bucket. Use with integration type aws:s3:bucket.",
    ).optional(),
    Dsql: DsqlConfigurationSchema.describe(
      "An Aurora DSQL cluster. Use with integration type aws:dsql:cluster.",
    ).optional(),
    Bedrock: BedrockConfigurationSchema.describe(
      "An Amazon Bedrock model. Use with integration type aws:bedrock:model.",
    ).optional(),
    Custom: CustomConfigurationSchema.describe(
      "A custom resource. Use with integration type custom.",
    ).optional(),
  }).describe(
    "The resource the integration targets. The Amazon S3, Aurora DSQL and custom targets cannot be changed after creation; the Amazon Bedrock target can.",
  ).optional(),
  EnvironmentVariables: z.array(EnvironmentVariableSchema).describe(
    "The environment variables the integration provides to connected apps.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags to apply to the integration configuration.",
  ).optional(),
});

const StateSchema = z.object({
  IntegrationArn: z.string(),
  IntegrationName: z.string().optional(),
  IntegrationTypeId: z.string().optional(),
  ResourceConfiguration: z.object({
    S3: S3ConfigurationStateSchema,
    Dsql: DsqlConfigurationStateSchema,
    Bedrock: BedrockConfigurationStateSchema,
    Custom: CustomConfigurationStateSchema,
  }).partial().optional(),
  EnvironmentVariables: z.array(EnvironmentVariableStateSchema).optional(),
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
  IntegrationName: z.string().min(1).max(140).regex(
    new RegExp("^[a-zA-Z0-9]([a-zA-Z0-9_-]*[a-zA-Z0-9])?$"),
  ).describe(
    "The name of the integration configuration. The name must be unique within the account and Region.",
  ).optional(),
  IntegrationTypeId: z.string().min(1).max(256).describe(
    "The integration type, from the catalog that ListIntegrationTypes returns: aws:s3:bucket, aws:dsql:cluster, aws:bedrock:model or custom.",
  ).optional(),
  ResourceConfiguration: z.object({
    S3: S3ConfigurationSchema.describe(
      "An Amazon S3 bucket. Use with integration type aws:s3:bucket.",
    ).optional(),
    Dsql: DsqlConfigurationSchema.describe(
      "An Aurora DSQL cluster. Use with integration type aws:dsql:cluster.",
    ).optional(),
    Bedrock: BedrockConfigurationSchema.describe(
      "An Amazon Bedrock model. Use with integration type aws:bedrock:model.",
    ).optional(),
    Custom: CustomConfigurationSchema.describe(
      "A custom resource. Use with integration type custom.",
    ).optional(),
  }).describe(
    "The resource the integration targets. The Amazon S3, Aurora DSQL and custom targets cannot be changed after creation; the Amazon Bedrock target can.",
  ).optional(),
  EnvironmentVariables: z.array(EnvironmentVariableSchema).describe(
    "The environment variables the integration provides to connected apps.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags to apply to the integration configuration.",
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

/** Swamp extension model for AmplifyGen3 IntegrationConfiguration. Registered at `@swamp/aws/amplifygen3/integration-configuration`. */
export const model = {
  type: "@swamp/aws/amplifygen3/integration-configuration",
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
      description: "AmplifyGen3 IntegrationConfiguration resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a AmplifyGen3 IntegrationConfiguration",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["IntegrationName", "IntegrationTypeId"].filter((k) =>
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
          "AWS::AmplifyGen3::IntegrationConfiguration",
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
      description: "Get a AmplifyGen3 IntegrationConfiguration",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the AmplifyGen3 IntegrationConfiguration",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::AmplifyGen3::IntegrationConfiguration",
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
      description: "Update a AmplifyGen3 IntegrationConfiguration",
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
        const identifier = existing.IntegrationArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::AmplifyGen3::IntegrationConfiguration",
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
          "AWS::AmplifyGen3::IntegrationConfiguration",
          identifier,
          currentState,
          desiredState,
          [
            "IntegrationName",
            "IntegrationTypeId",
            "ResourceConfiguration/S3",
            "ResourceConfiguration/Dsql",
            "ResourceConfiguration/Custom",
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
      description: "Delete a AmplifyGen3 IntegrationConfiguration",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the AmplifyGen3 IntegrationConfiguration",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::AmplifyGen3::IntegrationConfiguration",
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
            "primary": ["IntegrationArn"],
            "additional": [["IntegrationName"]],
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
      description: "Sync AmplifyGen3 IntegrationConfiguration state from AWS",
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
        const identifier = existing.IntegrationArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::AmplifyGen3::IntegrationConfiguration",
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
      description: "List AmplifyGen3 IntegrationConfiguration resources",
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
          "AWS::AmplifyGen3::IntegrationConfiguration",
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
            (item.properties?.IntegrationArn?.toString() ?? item.identifier)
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
