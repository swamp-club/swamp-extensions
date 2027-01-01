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

// Auto-generated extension model for @swamp/aws/mediaconnect/source-endpoint
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for MediaConnect SourceEndpoint (AWS::MediaConnect::SourceEndpoint).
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

const PublicSourceEndpointNetworkingConfigurationAllowRuleSchema = z.object({
  Cidr: z.string().regex(
    new RegExp("^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}/([0-9]|[12][0-9]|3[0-2])$"),
  ).describe(
    "The CIDR block that is allowed to connect to the source endpoint, in CIDR notation.",
  ),
});

const PublicSourceEndpointNetworkingConfigurationSchema = z.object({
  SourceAllowRules: z.array(
    PublicSourceEndpointNetworkingConfigurationAllowRuleSchema,
  ).describe(
    "The rules that specify which CIDR blocks can connect to the source endpoint. You can specify up to 10 rules.",
  ),
});

const VpcSourceEndpointNetworkingConfigurationSchema = z.object({
  SecurityGroupIds: z.array(z.string()).describe(
    "The IDs of the security groups to associate with the source endpoint. You can specify from 1 to 5 security groups.",
  ),
  SubnetId: z.string().describe(
    "The ID of the subnet to use for the source endpoint.",
  ),
});

const RistStandardSourceEndpointConfigurationSchema = z.object({
  DestinationIngestPort: z.number().int().min(3000).max(30000).describe(
    "The port on the destination that receives the content. The valid range is 3000 to 30000.",
  ),
  RecoveryLatencyMilliseconds: z.number().int().min(10).max(10000).describe(
    "The amount of time, in milliseconds, that the source endpoint allows for recovering lost packets. The valid range is 10 to 10000.",
  ),
});

const EndpointEncryptionSecretConfigurationSchema = z.object({
  SecretArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
    ),
  ).describe(
    "The ARN of the Secrets Manager secret that holds the key or passphrase. The secret must be encrypted with a customer managed Amazon Web Services KMS key that is enabled and symmetric; it cannot use the Amazon Web Services managed key aws/secretsmanager. The secret must be in the same Amazon Web Services account and Region as the endpoint.",
  ),
});

const SrtListenerStandardSourceEndpointConfigurationSchema = z.object({
  SourceListenerPort: z.number().int().min(1024).max(65535).describe(
    "The port that the source endpoint listens on for incoming connections. The valid range is 1024 to 65535.",
  ),
  SourceAddress: z.string().describe(
    "The IP address that the source endpoint listens on for incoming connections.",
  ),
  MinimumLatencyMilliseconds: z.number().int().min(10).max(10000).describe(
    "The minimum latency, in milliseconds, for the SRT connection. The valid range is 10 to 10000.",
  ),
  StreamId: z.string().describe(
    "The stream ID that identifies the content for the SRT connection.",
  ).optional(),
  EncryptionPassphrase: EndpointEncryptionSecretConfigurationSchema.describe(
    "The configuration for the Secrets Manager secret that holds the key or passphrase used to encrypt an endpoint connection.",
  ).optional(),
});

const SrtCallerStandardSourceEndpointConfigurationSchema = z.object({
  DestinationIngestPort: z.number().int().min(3000).max(30000).describe(
    "The port on which the destination listens for the connection. The valid range is 3000 to 30000.",
  ),
  MinimumLatencyMilliseconds: z.number().int().min(10).max(10000).describe(
    "The minimum latency, in milliseconds, for the SRT connection. The valid range is 10 to 10000.",
  ),
  EncryptionPassphrase: EndpointEncryptionSecretConfigurationSchema.describe(
    "The configuration for the Secrets Manager secret that holds the key or passphrase used to encrypt an endpoint connection.",
  ).optional(),
});

const RtpStandardSourceEndpointConfigurationSchema = z.object({
  DestinationIngestPort: z.number().int().min(3000).max(30000).describe(
    "The port on the destination that receives the content. The valid range is 3000 to 30000.",
  ),
  ForwardErrorCorrectionState: z.enum(["ENABLED", "DISABLED"]),
});

const StandardSourceEndpointConfigurationSchema = z.object({
  Name: z.string().min(1).max(164).regex(
    new RegExp("^[a-zA-Z0-9]([a-zA-Z0-9\\-_]*[a-zA-Z0-9])?$"),
  ).describe("The name of the source endpoint."),
  SourceNetworkingConfiguration: z.object({
    Public: PublicSourceEndpointNetworkingConfigurationSchema.describe(
      "The networking configuration for a publicly accessible source endpoint, including the CIDR blocks that are allowed to connect.",
    ).optional(),
    Vpc: VpcSourceEndpointNetworkingConfigurationSchema.describe(
      "The networking configuration for a source endpoint in a virtual private cloud (VPC).",
    ).optional(),
  }).describe(
    "The networking configuration for a standard source endpoint. This is a union type, so exactly one of its members is set: public for a publicly accessible endpoint, or vpc for an endpoint in a virtual private cloud (VPC).",
  ),
  ProtocolConfiguration: z.object({
    Rist: RistStandardSourceEndpointConfigurationSchema.describe(
      "The configuration settings for a source endpoint that uses the RIST protocol.",
    ).optional(),
    SrtListener: SrtListenerStandardSourceEndpointConfigurationSchema.describe(
      "The configuration settings for a source endpoint that uses SRT in listener mode.",
    ).optional(),
    SrtCaller: SrtCallerStandardSourceEndpointConfigurationSchema.describe(
      "The configuration settings for a source endpoint that uses SRT in caller mode.",
    ).optional(),
    Rtp: RtpStandardSourceEndpointConfigurationSchema.describe(
      "The configuration settings for a source endpoint that uses the RTP protocol.",
    ).optional(),
  }).describe(
    "The protocol configuration for a standard source endpoint. This is a union type, so exactly one of its members is set, depending on the protocol that the source endpoint uses.",
  ),
  SourceNetworkingType: z.enum(["PUBLIC", "VPC"]).optional(),
  Protocol: z.enum(["RTP", "RIST", "SRT_CALLER", "SRT_LISTENER"]).optional(),
});

const RouterOutputSourceEndpointConfigurationSchema = z.object({
  RouterOutputArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerOutput:[a-z0-9]{12}$",
    ),
  ).describe(
    "The Amazon Resource Name (ARN) of the router output that the source endpoint represents.",
  ),
});

const TagSchema = z.object({
  Key: z.string(),
  Value: z.string(),
});

const RouterOutputSourceEndpointAssociatedResourceDetailsStateSchema = z.object(
  {
    Name: z.string(),
    MaximumBitrate: z.number(),
    State: z.string(),
  },
).partial();

const PublicSourceEndpointNetworkingConfigurationAllowRuleStateSchema = z
  .object({
    Cidr: z.string(),
  }).partial();

const PublicSourceEndpointNetworkingConfigurationStateSchema = z.object({
  SourceAllowRules: z.array(
    PublicSourceEndpointNetworkingConfigurationAllowRuleStateSchema,
  ),
}).partial();

const VpcSourceEndpointNetworkingConfigurationStateSchema = z.object({
  SecurityGroupIds: z.array(z.string()),
  SubnetId: z.string(),
}).partial();

const RistStandardSourceEndpointConfigurationStateSchema = z.object({
  DestinationIngestPort: z.number(),
  RecoveryLatencyMilliseconds: z.number(),
}).partial();

const EndpointEncryptionSecretConfigurationStateSchema = z.object({
  SecretArn: z.string(),
}).partial();

const SrtListenerStandardSourceEndpointConfigurationStateSchema = z.object({
  SourceListenerPort: z.number(),
  SourceAddress: z.string(),
  MinimumLatencyMilliseconds: z.number(),
  StreamId: z.string(),
  EncryptionPassphrase: EndpointEncryptionSecretConfigurationStateSchema,
}).partial();

const SrtCallerStandardSourceEndpointConfigurationStateSchema = z.object({
  DestinationIngestPort: z.number(),
  MinimumLatencyMilliseconds: z.number(),
  EncryptionPassphrase: EndpointEncryptionSecretConfigurationStateSchema,
}).partial();

const RtpStandardSourceEndpointConfigurationStateSchema = z.object({
  DestinationIngestPort: z.number(),
  ForwardErrorCorrectionState: z.string(),
}).partial();

const StandardSourceEndpointConfigurationStateSchema = z.object({
  Name: z.string(),
  SourceNetworkingConfiguration: z.object({
    Public: PublicSourceEndpointNetworkingConfigurationStateSchema,
    Vpc: VpcSourceEndpointNetworkingConfigurationStateSchema,
  }).partial(),
  ProtocolConfiguration: z.object({
    Rist: RistStandardSourceEndpointConfigurationStateSchema,
    SrtListener: SrtListenerStandardSourceEndpointConfigurationStateSchema,
    SrtCaller: SrtCallerStandardSourceEndpointConfigurationStateSchema,
    Rtp: RtpStandardSourceEndpointConfigurationStateSchema,
  }).partial(),
  SourceNetworkingType: z.string(),
  Protocol: z.string(),
}).partial();

const RouterOutputSourceEndpointConfigurationStateSchema = z.object({
  RouterOutputArn: z.string(),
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
  Configuration: z.object({
    Standard: StandardSourceEndpointConfigurationSchema.describe(
      "The configuration settings for a standard source endpoint.",
    ).optional(),
    RouterOutput: RouterOutputSourceEndpointConfigurationSchema.describe(
      "The configuration settings for a source endpoint that represents a router output.",
    ).optional(),
  }).describe(
    "The configuration settings for a source endpoint. This is a union type, so exactly one of its members is set, depending on the type of the source endpoint.",
  ).optional(),
  Description: z.string().describe("The description of the source endpoint.")
    .optional(),
  RegionName: z.string().describe(
    "The name of the Amazon Web Services Region in which the source endpoint is located.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags associated with the source endpoint. Each tag is a key-value pair.",
  ).optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  AssociatedResourceDetails: z.object({
    Standard: z.record(z.string(), z.unknown()),
    RouterOutput:
      RouterOutputSourceEndpointAssociatedResourceDetailsStateSchema,
  }).partial().optional(),
  AvailabilityZone: z.string().optional(),
  AvailabilityZoneId: z.string().optional(),
  Configuration: z.object({
    Standard: StandardSourceEndpointConfigurationStateSchema,
    RouterOutput: RouterOutputSourceEndpointConfigurationStateSchema,
  }).partial().optional(),
  ConnectionState: z.string().optional(),
  CreatedAt: z.string().optional(),
  Description: z.string().optional(),
  Id: z.string().optional(),
  LifecycleManagement: z.string().optional(),
  Name: z.string().optional(),
  RegionName: z.string().optional(),
  RegistrationState: z.string().optional(),
  SourceType: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
  UpdatedAt: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Configuration: z.object({
    Standard: StandardSourceEndpointConfigurationSchema.describe(
      "The configuration settings for a standard source endpoint.",
    ).optional(),
    RouterOutput: RouterOutputSourceEndpointConfigurationSchema.describe(
      "The configuration settings for a source endpoint that represents a router output.",
    ).optional(),
  }).describe(
    "The configuration settings for a source endpoint. This is a union type, so exactly one of its members is set, depending on the type of the source endpoint.",
  ).optional(),
  Description: z.string().describe("The description of the source endpoint.")
    .optional(),
  RegionName: z.string().describe(
    "The name of the Amazon Web Services Region in which the source endpoint is located.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags associated with the source endpoint. Each tag is a key-value pair.",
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

/** Swamp extension model for MediaConnect SourceEndpoint. Registered at `@swamp/aws/mediaconnect/source-endpoint`. */
export const model = {
  type: "@swamp/aws/mediaconnect/source-endpoint",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "MediaConnect SourceEndpoint resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a MediaConnect SourceEndpoint",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["Configuration"].filter((k) => g[k] === undefined);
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
          "AWS::MediaConnect::SourceEndpoint",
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
      description: "Get a MediaConnect SourceEndpoint",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the MediaConnect SourceEndpoint",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::MediaConnect::SourceEndpoint",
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
      description: "Update a MediaConnect SourceEndpoint",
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
          "AWS::MediaConnect::SourceEndpoint",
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
          "AWS::MediaConnect::SourceEndpoint",
          identifier,
          currentState,
          desiredState,
          [
            "Configuration/Standard/SourceNetworkingConfiguration/Vpc",
            "Configuration/RouterOutput",
            "RegionName",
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
      description: "Delete a MediaConnect SourceEndpoint",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the MediaConnect SourceEndpoint",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::MediaConnect::SourceEndpoint",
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
      description: "Sync MediaConnect SourceEndpoint state from AWS",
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
            "AWS::MediaConnect::SourceEndpoint",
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
      description: "List MediaConnect SourceEndpoint resources",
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
          "AWS::MediaConnect::SourceEndpoint",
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
