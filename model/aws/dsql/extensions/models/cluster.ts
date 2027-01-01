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

// Auto-generated extension model for @swamp/aws/dsql/cluster
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for DSQL Cluster (AWS::DSQL::Cluster).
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
  Key: z.string().min(1).max(128).describe(
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
  Value: z.string().min(1).max(256).describe(
    "The value for the tag. You can specify a value that is 1 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
});

const MetricGroupSchema = z.object({
  MetricGroup: z.enum(["STATEMENT_STATISTICS"]).describe(
    "The name of the metric group. Valid values: STATEMENT_STATISTICS.",
  ),
});

const TimespecSchema = z.object({
  Seconds: z.number().int().min(0).max(253402300799).describe(
    "Whole seconds since 1970-01-01T00:00:00Z.",
  ),
  Nanoseconds: z.number().int().min(0).max(999999999).describe(
    "Nanoseconds added to Seconds, from 0 to 999999999. Defaults to 0.",
  ).optional(),
});

const PointInTimeTargetSchema = z.object({
  Timestamp: z.string().describe(
    "An instant in RFC 3339 format, for example 2026-06-13T18:30:00Z. Fractional seconds are kept to the millisecond.",
  ).optional(),
  Timespec: TimespecSchema.describe(
    "An instant as seconds and nanoseconds since 1970-01-01T00:00:00Z.",
  ).optional(),
});

const PointInTimeSourceSchema = z.object({
  SourceClusterIdentifier: z.string().describe(
    "The ID or ARN of the source cluster, in the same account and Region. A deleted cluster that is still inside its recovery window can be a source.",
  ),
  Target: PointInTimeTargetSchema.describe(
    "The point in the source cluster's history to restore. Specify exactly one of Timestamp or Timespec.",
  ),
});

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const MetricGroupStateSchema = z.object({
  MetricGroup: z.string(),
}).partial();

const TimespecStateSchema = z.object({
  Seconds: z.number(),
  Nanoseconds: z.number(),
}).partial();

const PointInTimeTargetStateSchema = z.object({
  Timestamp: z.string(),
  Timespec: TimespecStateSchema,
}).partial();

const PointInTimeSourceStateSchema = z.object({
  SourceClusterIdentifier: z.string(),
  Target: PointInTimeTargetStateSchema,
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
  DeletionProtectionEnabled: z.boolean().describe(
    "Whether deletion protection is enabled in this cluster.",
  ).optional(),
  Tags: z.array(TagSchema).optional(),
  MultiRegionProperties: z.object({
    WitnessRegion: z.string().describe(
      "The witness region in a multi-region cluster.",
    ).optional(),
    Clusters: z.array(z.string()).optional(),
    MultiRegionEnabled: z.boolean().describe(
      "Set to true to create a multi-Region cluster.",
    ).optional(),
  }).describe("The Multi-region properties associated to this cluster.")
    .optional(),
  KmsEncryptionKey: z.string().describe(
    "The KMS key that encrypts data on the cluster.",
  ).optional(),
  EncryptionDetails: z.object({
    EncryptionStatus: z.string().describe(
      "The status of encryption for the cluster.",
    ).optional(),
    EncryptionType: z.string().describe(
      "The type of encryption that protects data in the cluster.",
    ).optional(),
    KmsKeyArn: z.string().describe(
      "The Amazon Resource Name (ARN) of the KMS key that encrypts data in the cluster.",
    ).optional(),
  }).describe("The encryption configuration details for the cluster.")
    .optional(),
  PolicyDocument: z.string().describe(
    "The IAM policy applied to the cluster resource.",
  ).optional(),
  MetricGroups: z.array(MetricGroupSchema).describe(
    "The Advanced monitoring metric groups to enable on the cluster. Omit to enable none.",
  ).optional(),
  RecoveryPeriodInDays: z.number().int().min(0).max(35).describe(
    "The number of days the cluster can be recovered back to, from 0 to 35. 0 turns point-in-time recovery off. If omitted on create, the service default applies; a cluster created from Source gets 0. Removing the property sets it to 0, which turns point-in-time recovery off.",
  ).optional(),
  Source: z.object({
    PointInTime: PointInTimeSourceSchema.describe(
      "Restores the cluster from a source cluster's data at a point in time.",
    ),
  }).describe(
    "Creates this cluster from another cluster's data. Keep this property in the template for the life of the cluster: changing or removing it replaces the cluster with a new one, and CloudFormation deletes this cluster unless UpdateReplacePolicy is Retain.",
  ).optional(),
});

const StateSchema = z.object({
  DeletionProtectionEnabled: z.boolean().optional(),
  Tags: z.array(TagStateSchema).optional(),
  ResourceArn: z.string().optional(),
  Identifier: z.string(),
  CreationTime: z.string().optional(),
  Status: z.string().optional(),
  VpcEndpointServiceName: z.string().optional(),
  MultiRegionProperties: z.object({
    WitnessRegion: z.string(),
    Clusters: z.array(z.string()),
    MultiRegionEnabled: z.boolean(),
  }).partial().optional(),
  KmsEncryptionKey: z.string().optional(),
  EncryptionDetails: z.object({
    EncryptionStatus: z.string(),
    EncryptionType: z.string(),
    KmsKeyArn: z.string(),
  }).partial().optional(),
  Endpoint: z.string().optional(),
  VpcEndpoint: z.string().optional(),
  PolicyVersion: z.string().optional(),
  PolicyDocument: z.string().optional(),
  MetricGroups: z.array(MetricGroupStateSchema).optional(),
  RecoveryPeriodInDays: z.number().optional(),
  Source: z.object({
    PointInTime: PointInTimeSourceStateSchema,
  }).partial().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  DeletionProtectionEnabled: z.boolean().describe(
    "Whether deletion protection is enabled in this cluster.",
  ).optional(),
  Tags: z.array(TagSchema).optional(),
  MultiRegionProperties: z.object({
    WitnessRegion: z.string().describe(
      "The witness region in a multi-region cluster.",
    ).optional(),
    Clusters: z.array(z.string()).optional(),
    MultiRegionEnabled: z.boolean().describe(
      "Set to true to create a multi-Region cluster.",
    ).optional(),
  }).describe("The Multi-region properties associated to this cluster.")
    .optional(),
  KmsEncryptionKey: z.string().describe(
    "The KMS key that encrypts data on the cluster.",
  ).optional(),
  EncryptionDetails: z.object({
    EncryptionStatus: z.string().describe(
      "The status of encryption for the cluster.",
    ).optional(),
    EncryptionType: z.string().describe(
      "The type of encryption that protects data in the cluster.",
    ).optional(),
    KmsKeyArn: z.string().describe(
      "The Amazon Resource Name (ARN) of the KMS key that encrypts data in the cluster.",
    ).optional(),
  }).describe("The encryption configuration details for the cluster.")
    .optional(),
  PolicyDocument: z.string().describe(
    "The IAM policy applied to the cluster resource.",
  ).optional(),
  MetricGroups: z.array(MetricGroupSchema).describe(
    "The Advanced monitoring metric groups to enable on the cluster. Omit to enable none.",
  ).optional(),
  RecoveryPeriodInDays: z.number().int().min(0).max(35).describe(
    "The number of days the cluster can be recovered back to, from 0 to 35. 0 turns point-in-time recovery off. If omitted on create, the service default applies; a cluster created from Source gets 0. Removing the property sets it to 0, which turns point-in-time recovery off.",
  ).optional(),
  Source: z.object({
    PointInTime: PointInTimeSourceSchema.describe(
      "Restores the cluster from a source cluster's data at a point in time.",
    ).optional(),
  }).describe(
    "Creates this cluster from another cluster's data. Keep this property in the template for the life of the cluster: changing or removing it replaces the cluster with a new one, and CloudFormation deletes this cluster unless UpdateReplacePolicy is Retain.",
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

/** Swamp extension model for DSQL Cluster. Registered at `@swamp/aws/dsql/cluster`. */
export const model = {
  type: "@swamp/aws/dsql/cluster",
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
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.10.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.18.1",
      description: "Added: MetricGroups",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.19.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.11.1",
      description: "Added: RecoveryPeriodInDays, Source",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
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
      description: "DSQL Cluster resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a DSQL Cluster",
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
          "AWS::DSQL::Cluster",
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
      description: "Get a DSQL Cluster",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the DSQL Cluster",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::DSQL::Cluster",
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
      description: "Update a DSQL Cluster",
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
        const identifier = existing.Identifier?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::DSQL::Cluster",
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
          "AWS::DSQL::Cluster",
          identifier,
          currentState,
          desiredState,
          ["Source"],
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
      description: "Delete a DSQL Cluster",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the DSQL Cluster",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::DSQL::Cluster",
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
          { "primary": ["Identifier"] },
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
      description: "Sync DSQL Cluster state from AWS",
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
        const identifier = existing.Identifier?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::DSQL::Cluster",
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
      description: "List DSQL Cluster resources",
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
        const { items, nextToken } = await listResources("AWS::DSQL::Cluster", {
          resourceModel: args.resourceModel,
          maxPages: args.maxPages,
          credentials,
        });
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const instanceName =
            (item.properties?.Identifier?.toString() ?? item.identifier)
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
