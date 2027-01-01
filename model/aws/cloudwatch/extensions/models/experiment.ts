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

// Auto-generated extension model for @swamp/aws/cloudwatch/experiment
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for CloudWatch Experiment (AWS::CloudWatch::Experiment).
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

const AgentCoreRuntimeDefinitionSchema = z.object({
  RuntimeArn: z.string().min(1).max(2048).describe(
    "The ARN of the AgentCore Runtime.",
  ),
});

const HttpsEndpointDefinitionSchema = z.object({
  BaseUrl: z.string().min(1).max(2048).describe(
    "The base URL of the service. Must use https:// and cannot include userinfo, a query, or a fragment.",
  ),
});

const TargetDefinitionSchema = z.object({
  AgentCoreRuntime: AgentCoreRuntimeDefinitionSchema.describe(
    "An AgentCore Runtime target. Each run specifies one of its endpoints.",
  ).optional(),
  HttpsEndpoint: HttpsEndpointDefinitionSchema.describe(
    "A service target reached over HTTPS.",
  ).optional(),
  Custom: z.record(z.string(), z.unknown()).describe(
    "Any other target, such as a prompt, a model, or a script. Used by runs reported from your own code.",
  ).optional(),
});

const DatasetExperimentConfigSchema = z.object({
  ExecutionRoleArn: z.string().min(20).max(2048).regex(
    new RegExp("^arn:aws[a-z-]*:iam::[0-9]{12}:role/.+$"),
  ).describe(
    "The ARN of the IAM role that the service assumes to perform hosted runs and write run records. The role's trust policy must allow the CloudWatch service principal to assume it, with conditions on the experiment's account (aws:SourceAccount) and ARN (aws:SourceArn).",
  ),
  ResultsLogGroup: z.string().min(1).max(512).regex(
    new RegExp("^/aws/cloudwatch/experiments/[\\.\\-_/#A-Za-z0-9]+$"),
  ).describe(
    "The name of a Standard-class log group in the account for run results, starting with /aws/cloudwatch/experiments/. Each run writes to its own log stream in it.",
  ),
  TraceLogGroups: z.array(
    z.string().min(1).max(512).regex(new RegExp("^[\\.\\-_/#A-Za-z0-9]+$")),
  ).describe(
    "The log groups that contain the target's spans, if they are not in aws/spans.",
  ).optional(),
  CollectTraceStats: z.boolean().describe(
    "Whether to collect statistics from the target's spans after each run ends. When true, the execution role needs telemetry query permissions, and the queries are billed to the account.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe("The key name of the tag."),
  Value: z.string().min(0).max(256).describe("The value for the tag."),
});

const AgentCoreRuntimeDefinitionStateSchema = z.object({
  RuntimeArn: z.string(),
}).partial();

const HttpsEndpointDefinitionStateSchema = z.object({
  BaseUrl: z.string(),
}).partial();

const TargetDefinitionStateSchema = z.object({
  AgentCoreRuntime: AgentCoreRuntimeDefinitionStateSchema,
  HttpsEndpoint: HttpsEndpointDefinitionStateSchema,
  Custom: z.record(z.string(), z.unknown()),
}).partial();

const DatasetExperimentConfigStateSchema = z.object({
  ExecutionRoleArn: z.string(),
  ResultsLogGroup: z.string(),
  TraceLogGroups: z.array(z.string()),
  CollectTraceStats: z.boolean(),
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
  Name: z.string().min(1).max(256).regex(new RegExp("^[^\\p{C}]*$", "u"))
    .describe(
      "The name of the experiment, 1 to 256 characters with no control characters.",
    ).optional(),
  Description: z.string().max(1024).regex(new RegExp("^[^\\p{C}]*$", "u"))
    .describe(
      "A description of the experiment. Up to 1,024 characters, with no control characters.",
    ).optional(),
  Target: z.object({
    Name: z.string().min(1).max(256).regex(new RegExp("^[^\\p{C}]+$", "u"))
      .describe("A display name for the target.").optional(),
    ServiceName: z.string().min(1).max(256).regex(
      new RegExp("^[^\\p{C}'\\\\]+$", "u"),
    ).describe(
      "The service.name of the target's spans. Copied, with Environment, into every case and run record. Control characters, apostrophes and backslashes are not allowed.",
    ),
    Environment: z.string().min(1).max(256).regex(
      new RegExp("^[^\\p{C}'\\\\]+$", "u"),
    ).describe(
      "The environment the target runs in, for example beta or prod. Copied, with ServiceName, into every case and run record.",
    ),
    Definition: TargetDefinitionSchema.describe(
      "The kind of target and its identity. Cannot be changed after the experiment is created.",
    ),
  }).describe(
    "The target that the experiment tests, including its service name, environment, and definition. Cannot be changed after the experiment is created.",
  ).optional(),
  ExperimentType: z.enum(["DATASET"]).describe(
    "The type of the experiment, which determines what its runs test the target against. Cannot be changed after the experiment is created.",
  ).optional(),
  ExperimentConfig: z.object({
    Dataset: DatasetExperimentConfigSchema.describe(
      "Configuration for a DATASET experiment, whose runs test the target against a dataset's cases.",
    ),
  }).describe(
    "The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource.",
  ).optional(),
});

const StateSchema = z.object({
  Name: z.string().optional(),
  Description: z.string().optional(),
  Target: z.object({
    Name: z.string(),
    ServiceName: z.string(),
    Environment: z.string(),
    Definition: TargetDefinitionStateSchema,
  }).partial().optional(),
  ExperimentType: z.string().optional(),
  ExperimentConfig: z.object({
    Dataset: DatasetExperimentConfigStateSchema,
  }).partial().optional(),
  ExperimentId: z.string().optional(),
  Arn: z.string(),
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
  Name: z.string().min(1).max(256).regex(new RegExp("^[^\\p{C}]*$", "u"))
    .describe(
      "The name of the experiment, 1 to 256 characters with no control characters.",
    ).optional(),
  Description: z.string().max(1024).regex(new RegExp("^[^\\p{C}]*$", "u"))
    .describe(
      "A description of the experiment. Up to 1,024 characters, with no control characters.",
    ).optional(),
  Target: z.object({
    Name: z.string().min(1).max(256).regex(new RegExp("^[^\\p{C}]+$", "u"))
      .describe("A display name for the target.").optional(),
    ServiceName: z.string().min(1).max(256).regex(
      new RegExp("^[^\\p{C}'\\\\]+$", "u"),
    ).describe(
      "The service.name of the target's spans. Copied, with Environment, into every case and run record. Control characters, apostrophes and backslashes are not allowed.",
    ).optional(),
    Environment: z.string().min(1).max(256).regex(
      new RegExp("^[^\\p{C}'\\\\]+$", "u"),
    ).describe(
      "The environment the target runs in, for example beta or prod. Copied, with ServiceName, into every case and run record.",
    ).optional(),
    Definition: TargetDefinitionSchema.describe(
      "The kind of target and its identity. Cannot be changed after the experiment is created.",
    ).optional(),
  }).describe(
    "The target that the experiment tests, including its service name, environment, and definition. Cannot be changed after the experiment is created.",
  ).optional(),
  ExperimentType: z.enum(["DATASET"]).describe(
    "The type of the experiment, which determines what its runs test the target against. Cannot be changed after the experiment is created.",
  ).optional(),
  ExperimentConfig: z.object({
    Dataset: DatasetExperimentConfigSchema.describe(
      "Configuration for a DATASET experiment, whose runs test the target against a dataset's cases.",
    ).optional(),
  }).describe(
    "The configuration for the experiment's type. Its member must match ExperimentType: a DATASET experiment takes ExperimentConfig.Dataset.",
  ).optional(),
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

/** Swamp extension model for CloudWatch Experiment. Registered at `@swamp/aws/cloudwatch/experiment`. */
export const model = {
  type: "@swamp/aws/cloudwatch/experiment",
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
      description: "CloudWatch Experiment resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a CloudWatch Experiment",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["ExperimentConfig", "ExperimentType", "Target"].filter(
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
          "AWS::CloudWatch::Experiment",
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
      description: "Get a CloudWatch Experiment",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the CloudWatch Experiment",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::CloudWatch::Experiment",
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
      description: "Update a CloudWatch Experiment",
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
          "AWS::CloudWatch::Experiment",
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
          "AWS::CloudWatch::Experiment",
          identifier,
          currentState,
          desiredState,
          ["Target", "ExperimentType"],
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
      description: "Delete a CloudWatch Experiment",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the CloudWatch Experiment",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::CloudWatch::Experiment",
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
          { "primary": ["Arn"], "additional": [["ExperimentId"]] },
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
      description: "Sync CloudWatch Experiment state from AWS",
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
            "AWS::CloudWatch::Experiment",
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
      description: "List CloudWatch Experiment resources",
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
          "AWS::CloudWatch::Experiment",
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
