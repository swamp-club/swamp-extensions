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

// Auto-generated extension model for @swamp/aws/docdb/dbcluster
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for DocDB DBCluster (AWS::DocDB::DBCluster).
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

const TagSchema = z.object({
  Value: z.string(),
  Key: z.string(),
});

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
  StorageEncrypted: z.boolean().describe(
    "Specifies whether the cluster is encrypted.",
  ).optional(),
  RestoreToTime: z.string().describe(
    "The date and time to restore the cluster to.",
  ).optional(),
  SnapshotIdentifier: z.string().describe(
    "The identifier for the snapshot or cluster snapshot to restore from.",
  ).optional(),
  Port: z.number().int().describe(
    "Specifies the port that the database engine is listening on.",
  ).optional(),
  DBClusterIdentifier: z.string().min(1).max(63).regex(
    new RegExp("[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*"),
  ).describe(
    "The cluster identifier. This parameter is stored as a lowercase string.",
  ).optional(),
  GlobalClusterIdentifier: z.string().describe(
    "The cluster identifier of the new global cluster.",
  ).optional(),
  PreferredBackupWindow: z.string().describe(
    "The daily time range during which automated backups are created if automated backups are enabled using the BackupRetentionPeriod parameter.",
  ).optional(),
  RotateMasterUserPassword: z.boolean().describe(
    "Specifies whether to rotate the secret managed by Amazon Web Services Secrets Manager for the master user password. The value of this property is applied whenever CFN updates the resource, whether this property is changed or another property is changed. Setting this `false` then `true` can be used to trigger a rotation (and `false` if you do not intend other updates to rotate).",
  ).optional(),
  VpcSecurityGroupIds: z.array(z.string()).describe(
    "A list of EC2 VPC security groups to associate with this cluster.",
  ).optional(),
  CopyTagsToSnapshot: z.boolean().describe(
    "Set to true to copy all tags from the source cluster snapshot to the target cluster snapshot, and otherwise false. The default is false.",
  ).optional(),
  RestoreType: z.string().describe("The type of restore to be performed.")
    .optional(),
  Tags: z.array(TagSchema).describe("The tags to be assigned to the cluster.")
    .optional(),
  EngineVersion: z.string().describe(
    "The version number of the database engine to use.",
  ).optional(),
  StorageType: z.string().describe(
    "The storage type to associate with the DB cluster.",
  ).optional(),
  KmsKeyId: z.string().describe(
    "The AWS KMS key identifier for an encrypted cluster.",
  ).optional(),
  AvailabilityZones: z.array(z.string()).describe(
    "A list of Amazon EC2 Availability Zones that instances in the cluster can be created in.",
  ).optional(),
  ServerlessV2ScalingConfiguration: z.object({
    MinCapacity: z.number(),
    MaxCapacity: z.number(),
  }).describe("Property description not available.").optional(),
  PreferredMaintenanceWindow: z.string().describe(
    "The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).",
  ).optional(),
  MasterUserSecretKmsKeyId: z.string().describe(
    "The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.",
  ).optional(),
  DBSubnetGroupName: z.string().describe(
    "A subnet group to associate with this cluster.",
  ).optional(),
  DeletionProtection: z.boolean().describe(
    "Protects clusters from being accidentally deleted. If enabled, the cluster cannot be deleted unless it is modified and DeletionProtection is disabled.",
  ).optional(),
  UseLatestRestorableTime: z.boolean().describe(
    "A value that is set to true to restore the cluster to the latest restorable backup time, and false otherwise.",
  ).optional(),
  ManageMasterUserPassword: z.boolean().describe(
    "Specifies whether to manage the master user password with Amazon Web Services Secrets Manager.",
  ).optional(),
  MasterUserPassword: z.string().min(8).max(99).describe(
    "The password for the master database user.",
  ).optional(),
  SourceDBClusterIdentifier: z.string().describe(
    "The identifier of the source cluster from which to restore.",
  ).optional(),
  MasterUsername: z.string().min(1).max(63).describe(
    "The name of the master user for the cluster.",
  ).optional(),
  DBClusterParameterGroupName: z.string().describe(
    "The name of the cluster parameter group to associate with this cluster.",
  ).optional(),
  BackupRetentionPeriod: z.number().int().describe(
    "The number of days for which automated backups are retained. You must specify a minimum value of 1.",
  ).optional(),
  EnableCloudwatchLogsExports: z.array(z.string()).describe(
    "The list of log types that need to be enabled for exporting to Amazon CloudWatch Logs. You can enable audit logs or profiler logs.",
  ).optional(),
  NetworkType: z.string().optional(),
});

const StateSchema = z.object({
  StorageEncrypted: z.boolean().optional(),
  RestoreToTime: z.string().optional(),
  SnapshotIdentifier: z.string().optional(),
  Port: z.number().optional(),
  PortAsString: z.string().optional(),
  DBClusterIdentifier: z.string(),
  GlobalClusterIdentifier: z.string().optional(),
  PreferredBackupWindow: z.string().optional(),
  ClusterResourceId: z.string().optional(),
  ServerlessV2PlatformVersion: z.string().optional(),
  Endpoint: z.string().optional(),
  RotateMasterUserPassword: z.boolean().optional(),
  VpcSecurityGroupIds: z.array(z.string()).optional(),
  CopyTagsToSnapshot: z.boolean().optional(),
  RestoreType: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
  EngineVersion: z.string().optional(),
  StorageType: z.string().optional(),
  KmsKeyId: z.string().optional(),
  AvailabilityZones: z.array(z.string()).optional(),
  ServerlessV2ScalingConfiguration: z.object({
    MinCapacity: z.number(),
    MaxCapacity: z.number(),
  }).partial().optional(),
  PreferredMaintenanceWindow: z.string().optional(),
  MasterUserSecretKmsKeyId: z.string().optional(),
  DBSubnetGroupName: z.string().optional(),
  DeletionProtection: z.boolean().optional(),
  UseLatestRestorableTime: z.boolean().optional(),
  ManageMasterUserPassword: z.boolean().optional(),
  MasterUserPassword: z.string().optional(),
  SourceDBClusterIdentifier: z.string().optional(),
  MasterUsername: z.string().optional(),
  ReadEndpoint: z.string().optional(),
  DBClusterParameterGroupName: z.string().optional(),
  BackupRetentionPeriod: z.number().optional(),
  EnableCloudwatchLogsExports: z.array(z.string()).optional(),
  NetworkType: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  StorageEncrypted: z.boolean().describe(
    "Specifies whether the cluster is encrypted.",
  ).optional(),
  RestoreToTime: z.string().describe(
    "The date and time to restore the cluster to.",
  ).optional(),
  SnapshotIdentifier: z.string().describe(
    "The identifier for the snapshot or cluster snapshot to restore from.",
  ).optional(),
  Port: z.number().int().describe(
    "Specifies the port that the database engine is listening on.",
  ).optional(),
  DBClusterIdentifier: z.string().min(1).max(63).regex(
    new RegExp("[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*"),
  ).describe(
    "The cluster identifier. This parameter is stored as a lowercase string.",
  ).optional(),
  GlobalClusterIdentifier: z.string().describe(
    "The cluster identifier of the new global cluster.",
  ).optional(),
  PreferredBackupWindow: z.string().describe(
    "The daily time range during which automated backups are created if automated backups are enabled using the BackupRetentionPeriod parameter.",
  ).optional(),
  RotateMasterUserPassword: z.boolean().describe(
    "Specifies whether to rotate the secret managed by Amazon Web Services Secrets Manager for the master user password. The value of this property is applied whenever CFN updates the resource, whether this property is changed or another property is changed. Setting this `false` then `true` can be used to trigger a rotation (and `false` if you do not intend other updates to rotate).",
  ).optional(),
  VpcSecurityGroupIds: z.array(z.string()).describe(
    "A list of EC2 VPC security groups to associate with this cluster.",
  ).optional(),
  CopyTagsToSnapshot: z.boolean().describe(
    "Set to true to copy all tags from the source cluster snapshot to the target cluster snapshot, and otherwise false. The default is false.",
  ).optional(),
  RestoreType: z.string().describe("The type of restore to be performed.")
    .optional(),
  Tags: z.array(TagSchema).describe("The tags to be assigned to the cluster.")
    .optional(),
  EngineVersion: z.string().describe(
    "The version number of the database engine to use.",
  ).optional(),
  StorageType: z.string().describe(
    "The storage type to associate with the DB cluster.",
  ).optional(),
  KmsKeyId: z.string().describe(
    "The AWS KMS key identifier for an encrypted cluster.",
  ).optional(),
  AvailabilityZones: z.array(z.string()).describe(
    "A list of Amazon EC2 Availability Zones that instances in the cluster can be created in.",
  ).optional(),
  ServerlessV2ScalingConfiguration: z.object({
    MinCapacity: z.number().optional(),
    MaxCapacity: z.number().optional(),
  }).describe("Property description not available.").optional(),
  PreferredMaintenanceWindow: z.string().describe(
    "The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).",
  ).optional(),
  MasterUserSecretKmsKeyId: z.string().describe(
    "The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.",
  ).optional(),
  DBSubnetGroupName: z.string().describe(
    "A subnet group to associate with this cluster.",
  ).optional(),
  DeletionProtection: z.boolean().describe(
    "Protects clusters from being accidentally deleted. If enabled, the cluster cannot be deleted unless it is modified and DeletionProtection is disabled.",
  ).optional(),
  UseLatestRestorableTime: z.boolean().describe(
    "A value that is set to true to restore the cluster to the latest restorable backup time, and false otherwise.",
  ).optional(),
  ManageMasterUserPassword: z.boolean().describe(
    "Specifies whether to manage the master user password with Amazon Web Services Secrets Manager.",
  ).optional(),
  MasterUserPassword: z.string().min(8).max(99).describe(
    "The password for the master database user.",
  ).optional(),
  SourceDBClusterIdentifier: z.string().describe(
    "The identifier of the source cluster from which to restore.",
  ).optional(),
  MasterUsername: z.string().min(1).max(63).describe(
    "The name of the master user for the cluster.",
  ).optional(),
  DBClusterParameterGroupName: z.string().describe(
    "The name of the cluster parameter group to associate with this cluster.",
  ).optional(),
  BackupRetentionPeriod: z.number().int().describe(
    "The number of days for which automated backups are retained. You must specify a minimum value of 1.",
  ).optional(),
  EnableCloudwatchLogsExports: z.array(z.string()).describe(
    "The list of log types that need to be enabled for exporting to Amazon CloudWatch Logs. You can enable audit logs or profiler logs.",
  ).optional(),
  NetworkType: z.string().optional(),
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

/** Swamp extension model for DocDB DBCluster. Registered at `@swamp/aws/docdb/dbcluster`. */
export const model = {
  type: "@swamp/aws/docdb/dbcluster",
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
      description: "DocDB DBCluster resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a DocDB DBCluster",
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
          "AWS::DocDB::DBCluster",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.DBClusterIdentifier ?? g.DBClusterIdentifier)?.toString() ??
            "current").replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(
              /\0/g,
              "",
            );
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a DocDB DBCluster",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the DocDB DBCluster",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::DocDB::DBCluster",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName = ((result.DBClusterIdentifier ??
          context.globalArgs.DBClusterIdentifier)?.toString() ??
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
      description: "Update a DocDB DBCluster",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.DBClusterIdentifier?.toString() ?? "current")
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const identifier = existing.DBClusterIdentifier?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::DocDB::DBCluster",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::DocDB::DBCluster",
          identifier,
          currentState,
          desiredState,
          [
            "DBClusterIdentifier",
            "KmsKeyId",
            "MasterUsername",
            "AvailabilityZones",
            "DBSubnetGroupName",
            "StorageEncrypted",
            "SnapshotIdentifier",
            "SourceDBClusterIdentifier",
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
      description: "Delete a DocDB DBCluster",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the DocDB DBCluster",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::DocDB::DBCluster",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.DBClusterIdentifier?.toString() ??
            args.identifier).replace(/[\/\\]/g, "_").replace(/\.\./g, "_")
            .replace(/\0/g, "");
        return await storeDeleted(
          context,
          { "primary": ["DBClusterIdentifier"] },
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
      description: "Sync DocDB DBCluster state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.DBClusterIdentifier?.toString() ?? "current")
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const identifier = existing.DBClusterIdentifier?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::DocDB::DBCluster",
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
      description: "List DocDB DBCluster resources",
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
          "AWS::DocDB::DBCluster",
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
            (item.properties?.DBClusterIdentifier?.toString() ??
              item.identifier).replace(/[\/\\]/g, "_").replace(/\.\./g, "_")
              .replace(/\0/g, "");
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
