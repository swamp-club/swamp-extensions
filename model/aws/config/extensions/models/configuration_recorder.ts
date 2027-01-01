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

// Auto-generated extension model for @swamp/aws/config/configuration-recorder
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Config ConfigurationRecorder (AWS::Config::ConfigurationRecorder).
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

const RecordingStrategySchema = z.object({
  UseOnly: z.string(),
});

const ExclusionByResourceTypesSchema = z.object({
  ResourceTypes: z.array(z.string()).describe(
    "A comma-separated list of resource types to exclude from recording by the configuration recorder.",
  ),
});

const RecordingModeOverrideSchema = z.object({
  ResourceTypes: z.array(z.string()).describe(
    "A comma-separated list that specifies which resource types AWS Config includes in the override.",
  ),
  RecordingFrequency: z.string().describe(
    "The recording frequency that will be applied to all the resource types specified in the override.",
  ),
  Description: z.string().describe(
    "A description that you provide for the override.",
  ).optional(),
});

const RecordingStrategyStateSchema = z.object({
  UseOnly: z.string(),
}).partial();

const ExclusionByResourceTypesStateSchema = z.object({
  ResourceTypes: z.array(z.string()),
}).partial();

const RecordingModeOverrideStateSchema = z.object({
  ResourceTypes: z.array(z.string()),
  RecordingFrequency: z.string(),
  Description: z.string(),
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
  Name: z.string().describe(
    'The name of the configuration recorder. By default, AWS Config assigns the name "default" when creating the configuration recorder. To change the configuration recorder name, you must use the DeleteConfigurationRecorder action to delete your current configuration recorder, and then you must use the PutConfigurationRecorder command to create a configuration recorder that has the desired name.',
  ).optional(),
  RecordingGroup: z.object({
    IncludeGlobalResourceTypes: z.boolean().describe(
      "This option is a bundle which only applies to the global IAM resource types: IAM users, groups, roles, and customer managed policies.",
    ).optional(),
    ResourceTypes: z.array(z.string()).describe(
      "A comma-separated list that specifies which resource types AWS Config records.",
    ).optional(),
    RecordingStrategy: RecordingStrategySchema.describe(
      "An object that specifies the recording strategy for the configuration recorder.",
    ).optional(),
    ExclusionByResourceTypes: ExclusionByResourceTypesSchema.describe(
      "An object that specifies how AWS Config excludes resource types from being recorded by the configuration recorder.",
    ).optional(),
    AllSupported: z.boolean().describe(
      "Specifies whether AWS Config records configuration changes for all supported resource types, excluding the global IAM resource types.",
    ).optional(),
  }).describe(
    "Specifies which resource types are in scope for the configuration recorder to record.",
  ).optional(),
  RecordingMode: z.object({
    RecordingModeOverrides: z.array(RecordingModeOverrideSchema).describe(
      "An array of 'RecordingModeOverride' objects for you to specify your overrides for the recording mode.",
    ).optional(),
    RecordingFrequency: z.string().describe(
      "The default recording frequency that AWS Config uses to record configuration changes.",
    ),
  }).describe(
    "Specifies the default recording frequency for the configuration recorder.",
  ).optional(),
  RoleARN: z.string().regex(
    new RegExp("arn:(aws|aws-cn|aws-us-gov):iam::[0-9]*:(role)\\/.*"),
  ).describe(
    "The Amazon Resource Name (ARN) of the role that allows AWS Config to read S3 objects.",
  ).optional(),
  StartedOnCreate: z.boolean().describe(
    "Defaults to 'true'. Controls whether the recorder starts recording after the create operation. Set this to 'false' for development and testing purposes.",
  ).optional(),
});

const StateSchema = z.object({
  Name: z.string(),
  ResourceARN: z.string().optional(),
  RecordingGroup: z.object({
    IncludeGlobalResourceTypes: z.boolean(),
    ResourceTypes: z.array(z.string()),
    RecordingStrategy: RecordingStrategyStateSchema,
    ExclusionByResourceTypes: ExclusionByResourceTypesStateSchema,
    AllSupported: z.boolean(),
  }).partial().optional(),
  RecordingMode: z.object({
    RecordingModeOverrides: z.array(RecordingModeOverrideStateSchema),
    RecordingFrequency: z.string(),
  }).partial().optional(),
  RoleARN: z.string().optional(),
  StartedOnCreate: z.boolean().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().describe(
    'The name of the configuration recorder. By default, AWS Config assigns the name "default" when creating the configuration recorder. To change the configuration recorder name, you must use the DeleteConfigurationRecorder action to delete your current configuration recorder, and then you must use the PutConfigurationRecorder command to create a configuration recorder that has the desired name.',
  ).optional(),
  RecordingGroup: z.object({
    IncludeGlobalResourceTypes: z.boolean().describe(
      "This option is a bundle which only applies to the global IAM resource types: IAM users, groups, roles, and customer managed policies.",
    ).optional(),
    ResourceTypes: z.array(z.string()).describe(
      "A comma-separated list that specifies which resource types AWS Config records.",
    ).optional(),
    RecordingStrategy: RecordingStrategySchema.describe(
      "An object that specifies the recording strategy for the configuration recorder.",
    ).optional(),
    ExclusionByResourceTypes: ExclusionByResourceTypesSchema.describe(
      "An object that specifies how AWS Config excludes resource types from being recorded by the configuration recorder.",
    ).optional(),
    AllSupported: z.boolean().describe(
      "Specifies whether AWS Config records configuration changes for all supported resource types, excluding the global IAM resource types.",
    ).optional(),
  }).describe(
    "Specifies which resource types are in scope for the configuration recorder to record.",
  ).optional(),
  RecordingMode: z.object({
    RecordingModeOverrides: z.array(RecordingModeOverrideSchema).describe(
      "An array of 'RecordingModeOverride' objects for you to specify your overrides for the recording mode.",
    ).optional(),
    RecordingFrequency: z.string().describe(
      "The default recording frequency that AWS Config uses to record configuration changes.",
    ).optional(),
  }).describe(
    "Specifies the default recording frequency for the configuration recorder.",
  ).optional(),
  RoleARN: z.string().regex(
    new RegExp("arn:(aws|aws-cn|aws-us-gov):iam::[0-9]*:(role)\\/.*"),
  ).describe(
    "The Amazon Resource Name (ARN) of the role that allows AWS Config to read S3 objects.",
  ).optional(),
  StartedOnCreate: z.boolean().describe(
    "Defaults to 'true'. Controls whether the recorder starts recording after the create operation. Set this to 'false' for development and testing purposes.",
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

/** Swamp extension model for Config ConfigurationRecorder. Registered at `@swamp/aws/config/configuration-recorder`. */
export const model = {
  type: "@swamp/aws/config/configuration-recorder",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "Config ConfigurationRecorder resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Config ConfigurationRecorder",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["RoleARN"].filter((k) => g[k] === undefined);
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
          "AWS::Config::ConfigurationRecorder",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName = ((result.Name ?? g.Name)?.toString() ?? "current")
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
      description: "Get a Config ConfigurationRecorder",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Config ConfigurationRecorder",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::Config::ConfigurationRecorder",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.Name ?? context.globalArgs.Name)?.toString() ??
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
      description: "Update a Config ConfigurationRecorder",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.Name?.toString() ?? "current").replace(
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
        const identifier = existing.Name?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::Config::ConfigurationRecorder",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::Config::ConfigurationRecorder",
          identifier,
          currentState,
          desiredState,
          ["Name", "StartedOnCreate"],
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
      description: "Delete a Config ConfigurationRecorder",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Config ConfigurationRecorder",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::Config::ConfigurationRecorder",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.Name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(
          context,
          { "primary": ["Name"] },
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
      description: "Sync Config ConfigurationRecorder state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.Name?.toString() ?? "current").replace(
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
        const identifier = existing.Name?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::Config::ConfigurationRecorder",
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
      description: "List Config ConfigurationRecorder resources",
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
          "AWS::Config::ConfigurationRecorder",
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
            (item.properties?.Name?.toString() ?? item.identifier).replace(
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
