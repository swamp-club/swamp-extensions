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

// Auto-generated extension model for @swamp/aws/sagemaker/inference-router
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for SageMaker InferenceRouter (AWS::SageMaker::InferenceRouter).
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

const DestinationSchema = z.object({
  ResourceArn: z.string().min(20).max(2048).regex(
    new RegExp(
      "^arn:aws[a-z-]*:sagemaker:[a-z0-9-]+:[0-9]{12}:(endpoint|inference-component)/[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$",
    ),
  ).describe(
    "The ARN of a SageMaker endpoint or inference component that serves the routing target. It can be in any Region and account within the Inference Router's partition.",
  ),
});

const AsyncInferenceNotificationConfigSchema = z.object({
  SuccessTopic: z.string().min(20).max(2048).regex(
    new RegExp("^arn:aws[a-z-]*:sns:[a-z0-9-]*:[0-9]{12}:[a-zA-Z0-9_.-]+$"),
  ).describe(
    "The ARN of a standard (not FIFO) SNS topic to notify when a request succeeds. It can be in any Region.",
  ).optional(),
  ErrorTopic: z.string().min(20).max(2048).regex(
    new RegExp("^arn:aws[a-z-]*:sns:[a-z0-9-]*:[0-9]{12}:[a-zA-Z0-9_.-]+$"),
  ).describe(
    "The ARN of a standard (not FIFO) SNS topic to notify when a request fails. It can be in any Region.",
  ).optional(),
});

const AsyncInferenceOutputConfigSchema = z.object({
  S3OutputPath: z.string().min(1).max(512).regex(
    new RegExp("^(https|s3)://([^/])/?(.*)$"),
  ).describe(
    "The Amazon S3 location for successful results. It can be in any Region and account.",
  ),
  S3FailurePath: z.string().min(1).max(512).regex(
    new RegExp("^(https|s3)://([^/])/?(.*)$"),
  ).describe(
    "The Amazon S3 location for failed requests. It can be in any Region and account.",
  ),
  KmsKeyId: z.string().min(0).max(2048).regex(new RegExp("^[a-zA-Z0-9:/_-]*$"))
    .describe(
      "The AWS KMS key that encrypts the results. If any destination is in a different account or Region from the Inference Router, use a key ARN or an alias ARN.",
    ).optional(),
  NotificationConfig: AsyncInferenceNotificationConfigSchema.describe(
    "The SNS topics the Inference Router publishes a completion to. The notification carries the location of the result, not the result.",
  ).optional(),
});

const AsyncInferenceClientConfigSchema = z.object({
  MaxTimeInBacklogSeconds: z.number().int().min(60).max(21600).describe(
    "How long, in seconds, a request can wait for a destination to pick it up before it expires. The default is 900.",
  ).optional(),
});

const AsyncInferenceConfigSchema = z.object({
  OutputConfig: AsyncInferenceOutputConfigSchema.describe(
    "Where the results of asynchronous requests are written. Every destination of the routing target writes to these paths.",
  ),
  ClientConfig: AsyncInferenceClientConfigSchema.describe(
    "How the Inference Router submits a request to a destination.",
  ).optional(),
});

const RoutingTargetSchema = z.object({
  Name: z.string().min(1).max(63).regex(
    new RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$"),
  ).describe(
    "The logical model name a caller passes at invoke time. Unique within an Inference Router.",
  ),
  Destinations: z.array(DestinationSchema).describe(
    "The endpoints and inference components that serve this routing target.",
  ),
  AsyncInferenceConfig: AsyncInferenceConfigSchema.describe(
    "Set this when the routing target's destinations are asynchronous inference endpoints. A routing target without it serves real-time requests.",
  ).optional(),
  RoutingPreference: z.enum(["LocalRegionFirst", "InstancePoolOrder"]).describe(
    "How the router prefers this routing target's destinations. LocalRegionFirst (the default) uses destinations in the router's Region first, then the others, each group in the order listed. InstancePoolOrder, for asynchronous routing targets only, tries destinations in order of the best instance pool they can serve from now. In both, degraded destinations are used after the others. If omitted, LocalRegionFirst is used and returned.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(
    new RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ).describe("The tag key. Tag keys must be unique per resource."),
  Value: z.string().min(0).max(256).regex(
    new RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ).describe("The tag value."),
});

const DestinationStateSchema = z.object({
  ResourceArn: z.string(),
}).partial();

const AsyncInferenceNotificationConfigStateSchema = z.object({
  SuccessTopic: z.string(),
  ErrorTopic: z.string(),
}).partial();

const AsyncInferenceOutputConfigStateSchema = z.object({
  S3OutputPath: z.string(),
  S3FailurePath: z.string(),
  KmsKeyId: z.string(),
  NotificationConfig: AsyncInferenceNotificationConfigStateSchema,
}).partial();

const AsyncInferenceClientConfigStateSchema = z.object({
  MaxTimeInBacklogSeconds: z.number(),
}).partial();

const AsyncInferenceConfigStateSchema = z.object({
  OutputConfig: AsyncInferenceOutputConfigStateSchema,
  ClientConfig: AsyncInferenceClientConfigStateSchema,
}).partial();

const RoutingTargetStateSchema = z.object({
  Name: z.string(),
  Destinations: z.array(DestinationStateSchema),
  AsyncInferenceConfig: AsyncInferenceConfigStateSchema,
  RoutingPreference: z.string(),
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
  InferenceRouterName: z.string().min(1).max(63).regex(
    new RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$"),
  ).describe(
    "The name of the Inference Router. Unique per account per Region, case-sensitive. If you don't specify a name, CloudFormation generates one.",
  ).optional(),
  RoutingTargets: z.array(RoutingTargetSchema).describe(
    "The routing targets of the Inference Router. An update replaces the full list.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "Tags to associate with the Inference Router.",
  ).optional(),
});

const StateSchema = z.object({
  InferenceRouterArn: z.string(),
  InferenceRouterName: z.string().optional(),
  RoutingTargets: z.array(RoutingTargetStateSchema).optional(),
  Status: z.string().optional(),
  CreationTime: z.string().optional(),
  LastModifiedTime: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  InferenceRouterName: z.string().min(1).max(63).regex(
    new RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,62}$"),
  ).describe(
    "The name of the Inference Router. Unique per account per Region, case-sensitive. If you don't specify a name, CloudFormation generates one.",
  ).optional(),
  RoutingTargets: z.array(RoutingTargetSchema).describe(
    "The routing targets of the Inference Router. An update replaces the full list.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "Tags to associate with the Inference Router.",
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

/** Swamp extension model for SageMaker InferenceRouter. Registered at `@swamp/aws/sagemaker/inference-router`. */
export const model = {
  type: "@swamp/aws/sagemaker/inference-router",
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
      description: "SageMaker InferenceRouter resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a SageMaker InferenceRouter",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["RoutingTargets"].filter((k) => g[k] === undefined);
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
          "AWS::SageMaker::InferenceRouter",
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
      description: "Get a SageMaker InferenceRouter",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the SageMaker InferenceRouter",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::SageMaker::InferenceRouter",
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
      description: "Update a SageMaker InferenceRouter",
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
        const identifier = existing.InferenceRouterArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::SageMaker::InferenceRouter",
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
          "AWS::SageMaker::InferenceRouter",
          identifier,
          currentState,
          desiredState,
          ["InferenceRouterName"],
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
      description: "Delete a SageMaker InferenceRouter",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the SageMaker InferenceRouter",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::SageMaker::InferenceRouter",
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
            "primary": ["InferenceRouterArn"],
            "additional": [["InferenceRouterName"]],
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
      description: "Sync SageMaker InferenceRouter state from AWS",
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
        const identifier = existing.InferenceRouterArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::SageMaker::InferenceRouter",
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
      description: "List SageMaker InferenceRouter resources",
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
          "AWS::SageMaker::InferenceRouter",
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
            (item.properties?.InferenceRouterArn?.toString() ?? item.identifier)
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
