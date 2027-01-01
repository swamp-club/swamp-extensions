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

// Auto-generated extension model for @swamp/aws/msk/cluster
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for MSK Cluster (AWS::MSK::Cluster).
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

const ProvisionedThroughputSchema = z.object({
  Enabled: z.boolean().optional(),
  VolumeThroughput: z.number().int().optional(),
});

const EBSStorageInfoSchema = z.object({
  VolumeSize: z.number().int().min(1).max(16384).optional(),
  ProvisionedThroughput: ProvisionedThroughputSchema.optional(),
});

const StorageInfoSchema = z.object({
  EBSStorageInfo: EBSStorageInfoSchema.optional(),
});

const PublicAccessSchema = z.object({
  Type: z.string().min(7).max(23).optional(),
});

const VpcConnectivityTlsSchema = z.object({
  Enabled: z.boolean(),
});

const VpcConnectivityScramSchema = z.object({
  Enabled: z.boolean(),
});

const VpcConnectivityIamSchema = z.object({
  Enabled: z.boolean(),
});

const VpcConnectivitySaslSchema = z.object({
  Scram: VpcConnectivityScramSchema.optional(),
  Iam: VpcConnectivityIamSchema.optional(),
});

const VpcConnectivityClientAuthenticationSchema = z.object({
  Tls: VpcConnectivityTlsSchema.optional(),
  Sasl: VpcConnectivitySaslSchema.optional(),
});

const VpcConnectivitySchema = z.object({
  ClientAuthentication: VpcConnectivityClientAuthenticationSchema.optional(),
});

const ConnectivityInfoSchema = z.object({
  PublicAccess: PublicAccessSchema.optional(),
  VpcConnectivity: VpcConnectivitySchema.optional(),
  NetworkType: z.enum(["IPV4", "DUAL"]).optional(),
});

const EncryptionAtRestSchema = z.object({
  DataVolumeKMSKeyId: z.string(),
});

const EncryptionInTransitSchema = z.object({
  InCluster: z.boolean().optional(),
  ClientBroker: z.enum(["TLS", "TLS_PLAINTEXT", "PLAINTEXT"]).optional(),
});

const JmxExporterSchema = z.object({
  EnabledInBroker: z.boolean(),
});

const NodeExporterSchema = z.object({
  EnabledInBroker: z.boolean(),
});

const PrometheusSchema = z.object({
  JmxExporter: JmxExporterSchema.optional(),
  NodeExporter: NodeExporterSchema.optional(),
});

const TlsSchema = z.object({
  CertificateAuthorityArnList: z.array(z.string()).optional(),
  Enabled: z.boolean().optional(),
});

const ScramSchema = z.object({
  Enabled: z.boolean(),
});

const IamSchema = z.object({
  Enabled: z.boolean(),
});

const SaslSchema = z.object({
  Scram: ScramSchema.optional(),
  Iam: IamSchema.optional(),
});

const UnauthenticatedSchema = z.object({
  Enabled: z.boolean(),
});

const S3Schema = z.object({
  Enabled: z.boolean(),
  Prefix: z.string().optional(),
  Bucket: z.string().optional(),
});

const CloudWatchLogsSchema = z.object({
  LogGroup: z.string().optional(),
  Enabled: z.boolean(),
});

const FirehoseSchema = z.object({
  Enabled: z.boolean(),
  DeliveryStream: z.string().optional(),
});

const BrokerLogsSchema = z.object({
  S3: S3Schema.optional(),
  CloudWatchLogs: CloudWatchLogsSchema.optional(),
  Firehose: FirehoseSchema.optional(),
});

const AuthorizerLogsSchema = z.object({
  S3: S3Schema.optional(),
  CloudWatchLogs: CloudWatchLogsSchema.optional(),
  Firehose: FirehoseSchema.optional(),
});

const ProvisionedThroughputStateSchema = z.object({
  Enabled: z.boolean(),
  VolumeThroughput: z.number(),
}).partial();

const EBSStorageInfoStateSchema = z.object({
  VolumeSize: z.number(),
  ProvisionedThroughput: ProvisionedThroughputStateSchema,
}).partial();

const StorageInfoStateSchema = z.object({
  EBSStorageInfo: EBSStorageInfoStateSchema,
}).partial();

const PublicAccessStateSchema = z.object({
  Type: z.string(),
}).partial();

const VpcConnectivityTlsStateSchema = z.object({
  Enabled: z.boolean(),
}).partial();

const VpcConnectivityScramStateSchema = z.object({
  Enabled: z.boolean(),
}).partial();

const VpcConnectivityIamStateSchema = z.object({
  Enabled: z.boolean(),
}).partial();

const VpcConnectivitySaslStateSchema = z.object({
  Scram: VpcConnectivityScramStateSchema,
  Iam: VpcConnectivityIamStateSchema,
}).partial();

const VpcConnectivityClientAuthenticationStateSchema = z.object({
  Tls: VpcConnectivityTlsStateSchema,
  Sasl: VpcConnectivitySaslStateSchema,
}).partial();

const VpcConnectivityStateSchema = z.object({
  ClientAuthentication: VpcConnectivityClientAuthenticationStateSchema,
}).partial();

const ConnectivityInfoStateSchema = z.object({
  PublicAccess: PublicAccessStateSchema,
  VpcConnectivity: VpcConnectivityStateSchema,
  NetworkType: z.string(),
}).partial();

const EncryptionAtRestStateSchema = z.object({
  DataVolumeKMSKeyId: z.string(),
}).partial();

const EncryptionInTransitStateSchema = z.object({
  InCluster: z.boolean(),
  ClientBroker: z.string(),
}).partial();

const JmxExporterStateSchema = z.object({
  EnabledInBroker: z.boolean(),
}).partial();

const NodeExporterStateSchema = z.object({
  EnabledInBroker: z.boolean(),
}).partial();

const PrometheusStateSchema = z.object({
  JmxExporter: JmxExporterStateSchema,
  NodeExporter: NodeExporterStateSchema,
}).partial();

const TlsStateSchema = z.object({
  CertificateAuthorityArnList: z.array(z.string()),
  Enabled: z.boolean(),
}).partial();

const ScramStateSchema = z.object({
  Enabled: z.boolean(),
}).partial();

const IamStateSchema = z.object({
  Enabled: z.boolean(),
}).partial();

const SaslStateSchema = z.object({
  Scram: ScramStateSchema,
  Iam: IamStateSchema,
}).partial();

const UnauthenticatedStateSchema = z.object({
  Enabled: z.boolean(),
}).partial();

const S3StateSchema = z.object({
  Enabled: z.boolean(),
  Prefix: z.string(),
  Bucket: z.string(),
}).partial();

const CloudWatchLogsStateSchema = z.object({
  LogGroup: z.string(),
  Enabled: z.boolean(),
}).partial();

const FirehoseStateSchema = z.object({
  Enabled: z.boolean(),
  DeliveryStream: z.string(),
}).partial();

const BrokerLogsStateSchema = z.object({
  S3: S3StateSchema,
  CloudWatchLogs: CloudWatchLogsStateSchema,
  Firehose: FirehoseStateSchema,
}).partial();

const AuthorizerLogsStateSchema = z.object({
  S3: S3StateSchema,
  CloudWatchLogs: CloudWatchLogsStateSchema,
  Firehose: FirehoseStateSchema,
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
  BrokerNodeGroupInfo: z.object({
    StorageInfo: StorageInfoSchema.optional(),
    ConnectivityInfo: ConnectivityInfoSchema.optional(),
    SecurityGroups: z.array(z.string()).optional(),
    BrokerAZDistribution: z.string().min(6).max(9).optional(),
    ClientSubnets: z.array(z.string()),
    InstanceType: z.string().min(5).max(64),
    TopicReassignment: z.enum(["AUTO", "MANUAL"]).optional(),
  }).optional(),
  EnhancedMonitoring: z.enum([
    "DEFAULT",
    "PER_BROKER",
    "PER_TOPIC_PER_BROKER",
    "PER_TOPIC_PER_PARTITION",
  ]).optional(),
  KafkaVersion: z.string().min(1).max(128).optional(),
  NumberOfBrokerNodes: z.number().int().optional(),
  EncryptionInfo: z.object({
    EncryptionAtRest: EncryptionAtRestSchema.optional(),
    EncryptionInTransit: EncryptionInTransitSchema.optional(),
  }).optional(),
  OpenMonitoring: z.object({
    Prometheus: PrometheusSchema,
  }).optional(),
  ClusterName: z.string().min(1).max(64).optional(),
  ClientAuthentication: z.object({
    Tls: TlsSchema.optional(),
    Sasl: SaslSchema.optional(),
    Unauthenticated: UnauthenticatedSchema.optional(),
  }).optional(),
  LoggingInfo: z.object({
    BrokerLogs: BrokerLogsSchema.optional(),
    AuthorizerLogs: AuthorizerLogsSchema.optional(),
  }).optional(),
  Tags: z.record(z.string(), z.string()).describe(
    "A key-value pair to associate with a resource.",
  ).optional(),
  ConfigurationInfo: z.object({
    Revision: z.number().int(),
    Arn: z.string(),
  }).optional(),
  StorageMode: z.enum(["LOCAL", "TIERED"]).optional(),
  Rebalancing: z.object({
    Status: z.enum(["PAUSED", "ACTIVE"]),
  }).optional(),
  ZookeeperAccess: z.object({
    Enabled: z.boolean().optional(),
  }).optional(),
});

const StateSchema = z.object({
  BrokerNodeGroupInfo: z.object({
    StorageInfo: StorageInfoStateSchema,
    ConnectivityInfo: ConnectivityInfoStateSchema,
    SecurityGroups: z.array(z.string()),
    BrokerAZDistribution: z.string(),
    ClientSubnets: z.array(z.string()),
    InstanceType: z.string(),
    TopicReassignment: z.string(),
  }).partial().optional(),
  EnhancedMonitoring: z.string().optional(),
  KafkaVersion: z.string().optional(),
  NumberOfBrokerNodes: z.number().optional(),
  EncryptionInfo: z.object({
    EncryptionAtRest: EncryptionAtRestStateSchema,
    EncryptionInTransit: EncryptionInTransitStateSchema,
  }).partial().optional(),
  OpenMonitoring: z.object({
    Prometheus: PrometheusStateSchema,
  }).partial().optional(),
  ClusterName: z.string().optional(),
  Arn: z.string(),
  CurrentVersion: z.string().optional(),
  ClientAuthentication: z.object({
    Tls: TlsStateSchema,
    Sasl: SaslStateSchema,
    Unauthenticated: UnauthenticatedStateSchema,
  }).partial().optional(),
  LoggingInfo: z.object({
    BrokerLogs: BrokerLogsStateSchema,
    AuthorizerLogs: AuthorizerLogsStateSchema,
  }).partial().optional(),
  Tags: z.record(z.string(), z.unknown()).optional(),
  ConfigurationInfo: z.object({
    Revision: z.number(),
    Arn: z.string(),
  }).partial().optional(),
  StorageMode: z.string().optional(),
  Rebalancing: z.object({
    Status: z.string(),
  }).partial().optional(),
  ZookeeperAccess: z.object({
    Enabled: z.boolean(),
  }).partial().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  BrokerNodeGroupInfo: z.object({
    StorageInfo: StorageInfoSchema.optional(),
    ConnectivityInfo: ConnectivityInfoSchema.optional(),
    SecurityGroups: z.array(z.string()).optional(),
    BrokerAZDistribution: z.string().min(6).max(9).optional(),
    ClientSubnets: z.array(z.string()).optional(),
    InstanceType: z.string().min(5).max(64).optional(),
    TopicReassignment: z.enum(["AUTO", "MANUAL"]).optional(),
  }).optional(),
  EnhancedMonitoring: z.enum([
    "DEFAULT",
    "PER_BROKER",
    "PER_TOPIC_PER_BROKER",
    "PER_TOPIC_PER_PARTITION",
  ]).optional(),
  KafkaVersion: z.string().min(1).max(128).optional(),
  NumberOfBrokerNodes: z.number().int().optional(),
  EncryptionInfo: z.object({
    EncryptionAtRest: EncryptionAtRestSchema.optional(),
    EncryptionInTransit: EncryptionInTransitSchema.optional(),
  }).optional(),
  OpenMonitoring: z.object({
    Prometheus: PrometheusSchema.optional(),
  }).optional(),
  ClusterName: z.string().min(1).max(64).optional(),
  ClientAuthentication: z.object({
    Tls: TlsSchema.optional(),
    Sasl: SaslSchema.optional(),
    Unauthenticated: UnauthenticatedSchema.optional(),
  }).optional(),
  LoggingInfo: z.object({
    BrokerLogs: BrokerLogsSchema.optional(),
    AuthorizerLogs: AuthorizerLogsSchema.optional(),
  }).optional(),
  Tags: z.record(z.string(), z.string()).describe(
    "A key-value pair to associate with a resource.",
  ).optional(),
  ConfigurationInfo: z.object({
    Revision: z.number().int().optional(),
    Arn: z.string().optional(),
  }).optional(),
  StorageMode: z.enum(["LOCAL", "TIERED"]).optional(),
  Rebalancing: z.object({
    Status: z.enum(["PAUSED", "ACTIVE"]).optional(),
  }).optional(),
  ZookeeperAccess: z.object({
    Enabled: z.boolean().optional(),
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

/** Swamp extension model for MSK Cluster. Registered at `@swamp/aws/msk/cluster`. */
export const model = {
  type: "@swamp/aws/msk/cluster",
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
      toVersion: "2026.05.01.1",
      description: "Added: ZookeeperAccess",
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
      toVersion: "2026.08.07.1",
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
      toVersion: "2026.11.14.1",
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
      description: "MSK Cluster resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a MSK Cluster",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "BrokerNodeGroupInfo",
          "ClusterName",
          "KafkaVersion",
          "NumberOfBrokerNodes",
        ].filter((k) => g[k] === undefined);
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
          "AWS::MSK::Cluster",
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
      description: "Get a MSK Cluster",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the MSK Cluster",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::MSK::Cluster",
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
      description: "Update a MSK Cluster",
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
          "AWS::MSK::Cluster",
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
          "AWS::MSK::Cluster",
          identifier,
          currentState,
          desiredState,
          [
            "BrokerNodeGroupInfo/BrokerAZDistribution",
            "BrokerNodeGroupInfo/ClientSubnets",
            "BrokerNodeGroupInfo/SecurityGroups",
            "EncryptionInfo/EncryptionAtRest",
            "EncryptionInfo/EncryptionInTransit/InCluster",
            "ClusterName",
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
      description: "Delete a MSK Cluster",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the MSK Cluster",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::MSK::Cluster",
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
          { "primary": ["Arn"] },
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
      description: "Sync MSK Cluster state from AWS",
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
            "AWS::MSK::Cluster",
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
      description: "List MSK Cluster resources",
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
        const { items, nextToken } = await listResources("AWS::MSK::Cluster", {
          resourceModel: args.resourceModel,
          maxPages: args.maxPages,
          credentials,
        });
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
