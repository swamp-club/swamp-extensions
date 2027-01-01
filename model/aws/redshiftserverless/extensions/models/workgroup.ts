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

// Auto-generated extension model for @swamp/aws/redshiftserverless/workgroup
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for RedshiftServerless Workgroup (AWS::RedshiftServerless::Workgroup).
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

const TagSchema = z.object({
  Key: z.string().min(1).max(128),
  Value: z.string().min(0).max(256),
});

const NetworkInterfaceSchema = z.object({
  NetworkInterfaceId: z.string().optional(),
  SubnetId: z.string().optional(),
  PrivateIpAddress: z.string().optional(),
  AvailabilityZone: z.string().optional(),
});

const VpcEndpointSchema = z.object({
  VpcEndpointId: z.string().optional(),
  VpcId: z.string().optional(),
  NetworkInterfaces: z.array(NetworkInterfaceSchema).optional(),
});

const EndpointSchema = z.object({
  VpcEndpoints: z.array(VpcEndpointSchema).optional(),
});

const PerformanceTargetSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).optional(),
  Level: z.number().int().min(1).max(100).optional(),
});

const ConfigParameterStateSchema = z.object({
  ParameterKey: z.string(),
  ParameterValue: z.string(),
}).partial();

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const NetworkInterfaceStateSchema = z.object({
  NetworkInterfaceId: z.string(),
  SubnetId: z.string(),
  PrivateIpAddress: z.string(),
  AvailabilityZone: z.string(),
}).partial();

const VpcEndpointStateSchema = z.object({
  VpcEndpointId: z.string(),
  VpcId: z.string(),
  NetworkInterfaces: z.array(NetworkInterfaceStateSchema),
}).partial();

const EndpointStateSchema = z.object({
  Address: z.string(),
  Port: z.number(),
  VpcEndpoints: z.array(VpcEndpointStateSchema),
}).partial();

const PerformanceTargetStateSchema = z.object({
  Status: z.string(),
  Level: z.number(),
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
  WorkgroupName: z.string().min(3).max(64).regex(
    new RegExp("^(?=^[a-z0-9-]+$).{3,64}$"),
  ).describe("The name of the workgroup."),
  NamespaceName: z.string().min(3).max(64).regex(
    new RegExp("^(?=^[a-z0-9-]+$).{3,64}$"),
  ).describe("The namespace the workgroup is associated with.").optional(),
  BaseCapacity: z.number().int().describe(
    "The base compute capacity of the workgroup in Redshift Processing Units (RPUs).",
  ).optional(),
  MaxCapacity: z.number().int().describe(
    "The max compute capacity of the workgroup in Redshift Processing Units (RPUs).",
  ).optional(),
  EnhancedVpcRouting: z.boolean().describe(
    "The value that specifies whether to enable enhanced virtual private cloud (VPC) routing, which forces Amazon Redshift Serverless to route traffic through your VPC.",
  ).optional(),
  ConfigParameters: z.array(ConfigParameterSchema).describe(
    "A list of parameters to set for finer control over a database. Available options are datestyle, enable_user_activity_logging, query_group, search_path, max_query_execution_time, and require_ssl.",
  ).optional(),
  SecurityGroupIds: z.array(
    z.string().min(0).max(255).regex(new RegExp("^sg-[0-9a-fA-F]{8,}$")),
  ).describe("A list of security group IDs to associate with the workgroup.")
    .optional(),
  SubnetIds: z.array(
    z.string().min(0).max(255).regex(new RegExp("^subnet-[0-9a-fA-F]{8,}$")),
  ).describe("A list of subnet IDs the workgroup is associated with.")
    .optional(),
  PubliclyAccessible: z.boolean().describe(
    "A value that specifies whether the workgroup can be accessible from a public network.",
  ).optional(),
  Port: z.number().int().describe(
    "The custom port to use when connecting to a workgroup. Valid port ranges are 5431-5455 and 8191-8215. The default is 5439.",
  ).optional(),
  PricePerformanceTarget: z.object({
    Status: z.enum(["ENABLED", "DISABLED"]).optional(),
    Level: z.number().int().min(1).max(100).optional(),
  }).describe(
    "A property that represents the price performance target settings for the workgroup.",
  ).optional(),
  SnapshotArn: z.string().describe(
    "The Amazon Resource Name (ARN) of the snapshot to restore the namespace from. Specify either SnapshotArn or SnapshotName, but not both. When this resource is first created, the namespace is restored from this snapshot. On subsequent updates, a restore occurs only when SnapshotArn changes from its previous value. If the value is unchanged or removed, no restore takes place and existing data is preserved.",
  ).optional(),
  SnapshotName: z.string().describe(
    "The name of the snapshot to restore the namespace from. Because snapshot names are unique only within an account, also specify SnapshotOwnerAccount when restoring from a snapshot owned by a different account. Specify either SnapshotName or SnapshotArn, but not both. When this resource is first created, the namespace is restored from this snapshot. On subsequent updates, a restore occurs only when SnapshotName or SnapshotOwnerAccount changes from its previous value. If both values are unchanged or SnapshotName is removed, no restore takes place and existing data is preserved.",
  ).optional(),
  SnapshotOwnerAccount: z.string().describe(
    "The AWS account ID that owns the snapshot. Required when restoring from a snapshot shared by another account. Used in combination with SnapshotName. On updates, changing this value while SnapshotName is set triggers a restore from the newly referenced snapshot. If the value is unchanged, no restore takes place and existing data is preserved.",
  ).optional(),
  RecoveryPointId: z.string().describe(
    "The identifier of the recovery point to restore the namespace from. When this resource is first created, the namespace is restored from this recovery point. On subsequent updates, a restore occurs only when RecoveryPointId changes from its previous value. If the value is unchanged or removed, no restore takes place and existing data is preserved.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The map of the key-value pairs used to tag the workgroup.",
  ).optional(),
  TrackName: z.string().min(1).max(256).regex(new RegExp("^[a-zA-Z0-9_]+$"))
    .optional(),
  Workgroup: z.object({
    Endpoint: EndpointSchema.optional(),
    PricePerformanceTarget: PerformanceTargetSchema.optional(),
  }).describe("Definition for workgroup resource").optional(),
});

const StateSchema = z.object({
  WorkgroupName: z.string(),
  NamespaceName: z.string().optional(),
  BaseCapacity: z.number().optional(),
  MaxCapacity: z.number().optional(),
  EnhancedVpcRouting: z.boolean().optional(),
  ConfigParameters: z.array(ConfigParameterStateSchema).optional(),
  SecurityGroupIds: z.array(z.string()).optional(),
  SubnetIds: z.array(z.string()).optional(),
  PubliclyAccessible: z.boolean().optional(),
  Port: z.number().optional(),
  PricePerformanceTarget: z.object({
    Status: z.string(),
    Level: z.number(),
  }).partial().optional(),
  SnapshotArn: z.string().optional(),
  SnapshotName: z.string().optional(),
  SnapshotOwnerAccount: z.string().optional(),
  RecoveryPointId: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
  TrackName: z.string().optional(),
  Workgroup: z.object({
    WorkgroupId: z.string(),
    WorkgroupArn: z.string(),
    WorkgroupName: z.string(),
    NamespaceName: z.string(),
    BaseCapacity: z.number(),
    MaxCapacity: z.number(),
    EnhancedVpcRouting: z.boolean(),
    ConfigParameters: z.array(ConfigParameterStateSchema),
    SecurityGroupIds: z.array(z.string()),
    SubnetIds: z.array(z.string()),
    Status: z.string(),
    Endpoint: EndpointStateSchema,
    PubliclyAccessible: z.boolean(),
    CreationDate: z.string(),
    PricePerformanceTarget: PerformanceTargetStateSchema,
    TrackName: z.string(),
  }).partial().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  WorkgroupName: z.string().min(3).max(64).regex(
    new RegExp("^(?=^[a-z0-9-]+$).{3,64}$"),
  ).describe("The name of the workgroup.").optional(),
  NamespaceName: z.string().min(3).max(64).regex(
    new RegExp("^(?=^[a-z0-9-]+$).{3,64}$"),
  ).describe("The namespace the workgroup is associated with.").optional(),
  BaseCapacity: z.number().int().describe(
    "The base compute capacity of the workgroup in Redshift Processing Units (RPUs).",
  ).optional(),
  MaxCapacity: z.number().int().describe(
    "The max compute capacity of the workgroup in Redshift Processing Units (RPUs).",
  ).optional(),
  EnhancedVpcRouting: z.boolean().describe(
    "The value that specifies whether to enable enhanced virtual private cloud (VPC) routing, which forces Amazon Redshift Serverless to route traffic through your VPC.",
  ).optional(),
  ConfigParameters: z.array(ConfigParameterSchema).describe(
    "A list of parameters to set for finer control over a database. Available options are datestyle, enable_user_activity_logging, query_group, search_path, max_query_execution_time, and require_ssl.",
  ).optional(),
  SecurityGroupIds: z.array(
    z.string().min(0).max(255).regex(new RegExp("^sg-[0-9a-fA-F]{8,}$")),
  ).describe("A list of security group IDs to associate with the workgroup.")
    .optional(),
  SubnetIds: z.array(
    z.string().min(0).max(255).regex(new RegExp("^subnet-[0-9a-fA-F]{8,}$")),
  ).describe("A list of subnet IDs the workgroup is associated with.")
    .optional(),
  PubliclyAccessible: z.boolean().describe(
    "A value that specifies whether the workgroup can be accessible from a public network.",
  ).optional(),
  Port: z.number().int().describe(
    "The custom port to use when connecting to a workgroup. Valid port ranges are 5431-5455 and 8191-8215. The default is 5439.",
  ).optional(),
  PricePerformanceTarget: z.object({
    Status: z.enum(["ENABLED", "DISABLED"]).optional(),
    Level: z.number().int().min(1).max(100).optional(),
  }).describe(
    "A property that represents the price performance target settings for the workgroup.",
  ).optional(),
  SnapshotArn: z.string().describe(
    "The Amazon Resource Name (ARN) of the snapshot to restore the namespace from. Specify either SnapshotArn or SnapshotName, but not both. When this resource is first created, the namespace is restored from this snapshot. On subsequent updates, a restore occurs only when SnapshotArn changes from its previous value. If the value is unchanged or removed, no restore takes place and existing data is preserved.",
  ).optional(),
  SnapshotName: z.string().describe(
    "The name of the snapshot to restore the namespace from. Because snapshot names are unique only within an account, also specify SnapshotOwnerAccount when restoring from a snapshot owned by a different account. Specify either SnapshotName or SnapshotArn, but not both. When this resource is first created, the namespace is restored from this snapshot. On subsequent updates, a restore occurs only when SnapshotName or SnapshotOwnerAccount changes from its previous value. If both values are unchanged or SnapshotName is removed, no restore takes place and existing data is preserved.",
  ).optional(),
  SnapshotOwnerAccount: z.string().describe(
    "The AWS account ID that owns the snapshot. Required when restoring from a snapshot shared by another account. Used in combination with SnapshotName. On updates, changing this value while SnapshotName is set triggers a restore from the newly referenced snapshot. If the value is unchanged, no restore takes place and existing data is preserved.",
  ).optional(),
  RecoveryPointId: z.string().describe(
    "The identifier of the recovery point to restore the namespace from. When this resource is first created, the namespace is restored from this recovery point. On subsequent updates, a restore occurs only when RecoveryPointId changes from its previous value. If the value is unchanged or removed, no restore takes place and existing data is preserved.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The map of the key-value pairs used to tag the workgroup.",
  ).optional(),
  TrackName: z.string().min(1).max(256).regex(new RegExp("^[a-zA-Z0-9_]+$"))
    .optional(),
  Workgroup: z.object({
    Endpoint: EndpointSchema.optional(),
    PricePerformanceTarget: PerformanceTargetSchema.optional(),
  }).describe("Definition for workgroup resource").optional(),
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

/** Swamp extension model for RedshiftServerless Workgroup. Registered at `@swamp/aws/redshiftserverless/workgroup`. */
export const model = {
  type: "@swamp/aws/redshiftserverless/workgroup",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.04.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.06.1",
      description: "Added: accessKeyId, secretAccessKey, sessionToken, region",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.02.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.17.2",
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
      toVersion: "2026.10.25.1",
      description:
        "Added: WorkgroupName, NamespaceName, BaseCapacity, MaxCapacity, EnhancedVpcRouting, ConfigParameters, SecurityGroupIds, SubnetIds, PubliclyAccessible, Port, TrackName. Removed: name",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { name: _name, ...rest } = old;
        return rest;
      },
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
      description: "RedshiftServerless Workgroup resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a RedshiftServerless Workgroup",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["WorkgroupName"].filter((k) => g[k] === undefined);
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
          "AWS::RedshiftServerless::Workgroup",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.WorkgroupName ?? g.WorkgroupName)?.toString() ?? "current")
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
      description: "Get a RedshiftServerless Workgroup",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the RedshiftServerless Workgroup",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::RedshiftServerless::Workgroup",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.WorkgroupName ?? context.globalArgs.WorkgroupName)
            ?.toString() ?? args.identifier).replace(/[\/\\]/g, "_").replace(
              /\.\./g,
              "_",
            ).replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update a RedshiftServerless Workgroup",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.WorkgroupName?.toString() ?? "current").replace(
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
          "AWS::RedshiftServerless::Workgroup",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::RedshiftServerless::Workgroup",
          identifier,
          currentState,
          desiredState,
          ["WorkgroupName", "NamespaceName"],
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
      description: "Delete a RedshiftServerless Workgroup",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the RedshiftServerless Workgroup",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::RedshiftServerless::Workgroup",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.WorkgroupName?.toString() ?? args.identifier)
            .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(
          context,
          { "primary": ["WorkgroupName"] },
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
      description: "Sync RedshiftServerless Workgroup state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.WorkgroupName?.toString() ?? "current").replace(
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
            "AWS::RedshiftServerless::Workgroup",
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
      description: "List RedshiftServerless Workgroup resources",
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
          "AWS::RedshiftServerless::Workgroup",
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
