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

// Auto-generated extension model for @swamp/aws/elasticsearch/domain
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Elasticsearch Domain (AWS::Elasticsearch::Domain).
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

const MasterUserOptionsSchema = z.object({
  MasterUserPassword: z.string().optional(),
  MasterUserName: z.string().optional(),
  MasterUserARN: z.string().optional(),
});

const ZoneAwarenessConfigSchema = z.object({
  AvailabilityZoneCount: z.number().int().optional(),
});

const ColdStorageOptionsSchema = z.object({
  Enabled: z.boolean().optional(),
});

const LogPublishingOptionSchema = z.object({
  CloudWatchLogsLogGroupArn: z.string().optional(),
  Enabled: z.boolean().optional(),
});

const TagSchema = z.object({
  Value: z.string(),
  Key: z.string(),
});

const MasterUserOptionsStateSchema = z.object({
  MasterUserPassword: z.string(),
  MasterUserName: z.string(),
  MasterUserARN: z.string(),
}).partial();

const ZoneAwarenessConfigStateSchema = z.object({
  AvailabilityZoneCount: z.number(),
}).partial();

const ColdStorageOptionsStateSchema = z.object({
  Enabled: z.boolean(),
}).partial();

const TagStateSchema = z.object({
  Value: z.string(),
  Key: z.string(),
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
  AccessPolicies: z.record(z.string(), z.unknown()).optional(),
  AdvancedOptions: z.record(z.string(), z.string()).optional(),
  AdvancedSecurityOptions: z.object({
    Enabled: z.boolean().optional(),
    MasterUserOptions: MasterUserOptionsSchema.optional(),
    AnonymousAuthEnabled: z.boolean().optional(),
    InternalUserDatabaseEnabled: z.boolean().optional(),
  }).optional(),
  CognitoOptions: z.object({
    Enabled: z.boolean().optional(),
    IdentityPoolId: z.string().optional(),
    UserPoolId: z.string().optional(),
    RoleArn: z.string().optional(),
  }).optional(),
  DomainEndpointOptions: z.object({
    CustomEndpointCertificateArn: z.string().optional(),
    CustomEndpointEnabled: z.boolean().optional(),
    EnforceHTTPS: z.boolean().optional(),
    CustomEndpoint: z.string().optional(),
    TLSSecurityPolicy: z.string().optional(),
  }).optional(),
  DomainName: z.string().optional(),
  EBSOptions: z.object({
    EBSEnabled: z.boolean().optional(),
    VolumeType: z.string().optional(),
    Iops: z.number().int().optional(),
    VolumeSize: z.number().int().optional(),
  }).optional(),
  ElasticsearchClusterConfig: z.object({
    InstanceCount: z.number().int().optional(),
    WarmEnabled: z.boolean().optional(),
    WarmCount: z.number().int().optional(),
    DedicatedMasterEnabled: z.boolean().optional(),
    ZoneAwarenessConfig: ZoneAwarenessConfigSchema.optional(),
    ColdStorageOptions: ColdStorageOptionsSchema.optional(),
    DedicatedMasterCount: z.number().int().optional(),
    InstanceType: z.string().optional(),
    WarmType: z.string().optional(),
    ZoneAwarenessEnabled: z.boolean().optional(),
    DedicatedMasterType: z.string().optional(),
  }).optional(),
  ElasticsearchVersion: z.string().optional(),
  EncryptionAtRestOptions: z.object({
    KmsKeyId: z.string().optional(),
    Enabled: z.boolean().optional(),
  }).optional(),
  LogPublishingOptions: z.record(z.string(), LogPublishingOptionSchema)
    .optional(),
  NodeToNodeEncryptionOptions: z.object({
    Enabled: z.boolean().optional(),
  }).optional(),
  SnapshotOptions: z.object({
    AutomatedSnapshotStartHour: z.number().int().optional(),
  }).optional(),
  Tags: z.array(TagSchema).optional(),
  VPCOptions: z.object({
    SecurityGroupIds: z.array(z.string()).optional(),
    SubnetIds: z.array(z.string()).optional(),
  }).optional(),
});

const StateSchema = z.object({
  AccessPolicies: z.record(z.string(), z.unknown()).optional(),
  AdvancedOptions: z.record(z.string(), z.unknown()).optional(),
  AdvancedSecurityOptions: z.object({
    Enabled: z.boolean(),
    MasterUserOptions: MasterUserOptionsStateSchema,
    AnonymousAuthEnabled: z.boolean(),
    InternalUserDatabaseEnabled: z.boolean(),
  }).partial().optional(),
  Arn: z.string().optional(),
  CognitoOptions: z.object({
    Enabled: z.boolean(),
    IdentityPoolId: z.string(),
    UserPoolId: z.string(),
    RoleArn: z.string(),
  }).partial().optional(),
  DomainArn: z.string().optional(),
  DomainEndpoint: z.string().optional(),
  DomainEndpointOptions: z.object({
    CustomEndpointCertificateArn: z.string(),
    CustomEndpointEnabled: z.boolean(),
    EnforceHTTPS: z.boolean(),
    CustomEndpoint: z.string(),
    TLSSecurityPolicy: z.string(),
  }).partial().optional(),
  DomainName: z.string(),
  EBSOptions: z.object({
    EBSEnabled: z.boolean(),
    VolumeType: z.string(),
    Iops: z.number(),
    VolumeSize: z.number(),
  }).partial().optional(),
  ElasticsearchClusterConfig: z.object({
    InstanceCount: z.number(),
    WarmEnabled: z.boolean(),
    WarmCount: z.number(),
    DedicatedMasterEnabled: z.boolean(),
    ZoneAwarenessConfig: ZoneAwarenessConfigStateSchema,
    ColdStorageOptions: ColdStorageOptionsStateSchema,
    DedicatedMasterCount: z.number(),
    InstanceType: z.string(),
    WarmType: z.string(),
    ZoneAwarenessEnabled: z.boolean(),
    DedicatedMasterType: z.string(),
  }).partial().optional(),
  ElasticsearchVersion: z.string().optional(),
  EncryptionAtRestOptions: z.object({
    KmsKeyId: z.string(),
    Enabled: z.boolean(),
  }).partial().optional(),
  LogPublishingOptions: z.record(z.string(), z.unknown()).optional(),
  NodeToNodeEncryptionOptions: z.object({
    Enabled: z.boolean(),
  }).partial().optional(),
  SnapshotOptions: z.object({
    AutomatedSnapshotStartHour: z.number(),
  }).partial().optional(),
  Tags: z.array(TagStateSchema).optional(),
  VPCOptions: z.object({
    SecurityGroupIds: z.array(z.string()),
    SubnetIds: z.array(z.string()),
  }).partial().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  AccessPolicies: z.record(z.string(), z.unknown()).optional(),
  AdvancedOptions: z.record(z.string(), z.string()).optional(),
  AdvancedSecurityOptions: z.object({
    Enabled: z.boolean().optional(),
    MasterUserOptions: MasterUserOptionsSchema.optional(),
    AnonymousAuthEnabled: z.boolean().optional(),
    InternalUserDatabaseEnabled: z.boolean().optional(),
  }).optional(),
  CognitoOptions: z.object({
    Enabled: z.boolean().optional(),
    IdentityPoolId: z.string().optional(),
    UserPoolId: z.string().optional(),
    RoleArn: z.string().optional(),
  }).optional(),
  DomainEndpointOptions: z.object({
    CustomEndpointCertificateArn: z.string().optional(),
    CustomEndpointEnabled: z.boolean().optional(),
    EnforceHTTPS: z.boolean().optional(),
    CustomEndpoint: z.string().optional(),
    TLSSecurityPolicy: z.string().optional(),
  }).optional(),
  DomainName: z.string().optional(),
  EBSOptions: z.object({
    EBSEnabled: z.boolean().optional(),
    VolumeType: z.string().optional(),
    Iops: z.number().int().optional(),
    VolumeSize: z.number().int().optional(),
  }).optional(),
  ElasticsearchClusterConfig: z.object({
    InstanceCount: z.number().int().optional(),
    WarmEnabled: z.boolean().optional(),
    WarmCount: z.number().int().optional(),
    DedicatedMasterEnabled: z.boolean().optional(),
    ZoneAwarenessConfig: ZoneAwarenessConfigSchema.optional(),
    ColdStorageOptions: ColdStorageOptionsSchema.optional(),
    DedicatedMasterCount: z.number().int().optional(),
    InstanceType: z.string().optional(),
    WarmType: z.string().optional(),
    ZoneAwarenessEnabled: z.boolean().optional(),
    DedicatedMasterType: z.string().optional(),
  }).optional(),
  ElasticsearchVersion: z.string().optional(),
  EncryptionAtRestOptions: z.object({
    KmsKeyId: z.string().optional(),
    Enabled: z.boolean().optional(),
  }).optional(),
  LogPublishingOptions: z.record(z.string(), LogPublishingOptionSchema)
    .optional(),
  NodeToNodeEncryptionOptions: z.object({
    Enabled: z.boolean().optional(),
  }).optional(),
  SnapshotOptions: z.object({
    AutomatedSnapshotStartHour: z.number().int().optional(),
  }).optional(),
  Tags: z.array(TagSchema).optional(),
  VPCOptions: z.object({
    SecurityGroupIds: z.array(z.string()).optional(),
    SubnetIds: z.array(z.string()).optional(),
  }).optional(),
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

/** Swamp extension model for Elasticsearch Domain. Registered at `@swamp/aws/elasticsearch/domain`. */
export const model = {
  type: "@swamp/aws/elasticsearch/domain",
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
      description: "Elasticsearch Domain resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Elasticsearch Domain",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const desiredState: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(g)) {
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::Elasticsearch::Domain",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.DomainName ?? g.DomainName)?.toString() ?? "current")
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
      description: "Get a Elasticsearch Domain",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Elasticsearch Domain",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::Elasticsearch::Domain",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.DomainName ?? context.globalArgs.DomainName)?.toString() ??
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
      description: "Update a Elasticsearch Domain",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.DomainName?.toString() ?? "current").replace(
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
        const identifier = existing.DomainName?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::Elasticsearch::Domain",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::Elasticsearch::Domain",
          identifier,
          currentState,
          desiredState,
          ["DomainName"],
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
      description: "Delete a Elasticsearch Domain",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Elasticsearch Domain",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::Elasticsearch::Domain",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.DomainName?.toString() ?? args.identifier)
            .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(
          context,
          { "primary": ["DomainName"] },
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
      description: "Sync Elasticsearch Domain state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.DomainName?.toString() ?? "current").replace(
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
        const identifier = existing.DomainName?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::Elasticsearch::Domain",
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
      description: "List Elasticsearch Domain resources",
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
          "AWS::Elasticsearch::Domain",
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
            (item.properties?.DomainName?.toString() ?? item.identifier)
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
