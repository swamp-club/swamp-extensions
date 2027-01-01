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

// Auto-generated extension model for @swamp/aws/mediaconnect/destination-endpoint
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for MediaConnect DestinationEndpoint (AWS::MediaConnect::DestinationEndpoint).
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

const PublicDestinationEndpointNetworkingConfigurationAllowRuleSchema = z
  .object({
    Cidr: z.string().regex(
      new RegExp("^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}/([0-9]|[12][0-9]|3[0-2])$"),
    ).describe(
      "The CIDR block that is allowed to connect to the destination endpoint, in CIDR notation.",
    ),
  });

const PublicDestinationEndpointNetworkingConfigurationSchema = z.object({
  DestinationAllowRules: z.array(
    PublicDestinationEndpointNetworkingConfigurationAllowRuleSchema,
  ).describe(
    "The rules that specify which CIDR blocks can connect to the destination endpoint. You can specify up to 10 rules.",
  ),
});

const VpcDestinationEndpointNetworkingConfigurationSchema = z.object({
  SecurityGroupIds: z.array(z.string()).describe(
    "The IDs of the security groups to associate with the destination endpoint. You can specify from 1 to 5 security groups.",
  ),
  SubnetId: z.string().describe(
    "The ID of the subnet to use for the destination endpoint.",
  ),
});

const RistStandardDestinationEndpointConfigurationSchema = z.object({
  DestinationAddress: z.string().describe(
    "The IP address on which the destination endpoint receives content.",
  ),
  DestinationIngestPort: z.number().int().min(1024).max(65531).describe(
    "The port on which the destination endpoint receives content. The valid range is 1024 to 65531.",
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

const SrtListenerStandardDestinationEndpointConfigurationSchema = z.object({
  DestinationAddress: z.string().describe(
    "The IP address on which the destination endpoint listens for incoming connections.",
  ),
  DestinationIngestPort: z.number().int().min(0).max(65531).describe(
    "The port on which the destination endpoint listens for incoming connections. The valid range is 0 to 65531.",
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

const SrtCallerStandardDestinationEndpointConfigurationSchema = z.object({
  SourceListenerPort: z.number().int().min(3000).max(30000).describe(
    "The port on which the source listens for the connection. The valid range is 3000 to 30000.",
  ),
  MinimumLatencyMilliseconds: z.number().int().min(10).max(10000).describe(
    "The minimum latency, in milliseconds, for the SRT connection. The valid range is 10 to 10000.",
  ),
  EncryptionPassphrase: EndpointEncryptionSecretConfigurationSchema.describe(
    "The configuration for the Secrets Manager secret that holds the key or passphrase used to encrypt an endpoint connection.",
  ).optional(),
});

const RtpStandardDestinationEndpointConfigurationSchema = z.object({
  DestinationAddress: z.string().describe(
    "The IP address on which the destination endpoint receives content.",
  ),
  DestinationIngestPort: z.number().int().min(1024).max(65531).describe(
    "The port on which the destination endpoint receives content. The valid range is 1024 to 65531.",
  ),
  ForwardErrorCorrectionState: z.enum(["ENABLED", "DISABLED"]),
});

const StandardDestinationEndpointConfigurationSchema = z.object({
  Name: z.string().min(1).max(164).regex(
    new RegExp("^[a-zA-Z0-9]([a-zA-Z0-9\\-_]*[a-zA-Z0-9])?$"),
  ).describe("The name of the destination endpoint."),
  DestinationNetworkingConfiguration: z.object({
    Public: PublicDestinationEndpointNetworkingConfigurationSchema.describe(
      "The networking configuration for a publicly accessible destination endpoint, including the CIDR blocks that are allowed to connect.",
    ).optional(),
    Vpc: VpcDestinationEndpointNetworkingConfigurationSchema.describe(
      "The networking configuration for a destination endpoint in a virtual private cloud (VPC).",
    ).optional(),
  }).describe(
    "The networking configuration for a standard destination endpoint. This is a union type, so exactly one of its members is set: public for a publicly accessible endpoint, or vpc for an endpoint in a virtual private cloud (VPC).",
  ),
  ProtocolConfiguration: z.object({
    Rist: RistStandardDestinationEndpointConfigurationSchema.describe(
      "The configuration settings for a destination endpoint that uses the RIST protocol.",
    ).optional(),
    SrtListener: SrtListenerStandardDestinationEndpointConfigurationSchema
      .describe(
        "The configuration settings for a destination endpoint that uses SRT in listener mode.",
      ).optional(),
    SrtCaller: SrtCallerStandardDestinationEndpointConfigurationSchema.describe(
      "The configuration settings for a destination endpoint that uses SRT in caller mode.",
    ).optional(),
    Rtp: RtpStandardDestinationEndpointConfigurationSchema.describe(
      "The configuration settings for a destination endpoint that uses the RTP protocol.",
    ).optional(),
  }).describe(
    "The protocol configuration for a standard destination endpoint. This is a union type, so exactly one of its members is set, depending on the protocol that the destination endpoint uses.",
  ),
  DestinationNetworkingType: z.enum(["PUBLIC", "VPC"]).optional(),
  Protocol: z.enum(["RTP", "RIST", "SRT_CALLER", "SRT_LISTENER"]).optional(),
});

const RouterInputDestinationEndpointConfigurationSchema = z.object({
  RouterInputArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerInput:[a-z0-9]{12}$",
    ),
  ).describe(
    "The Amazon Resource Name (ARN) of the router input that the destination endpoint represents.",
  ),
});

const TagSchema = z.object({
  Key: z.string(),
  Value: z.string(),
});

const RouterInputDestinationEndpointAssociatedResourceDetailsStateSchema = z
  .object({
    Name: z.string(),
    MaximumBitrate: z.number(),
    State: z.string(),
  }).partial();

const PublicDestinationEndpointNetworkingConfigurationAllowRuleStateSchema = z
  .object({
    Cidr: z.string(),
  }).partial();

const PublicDestinationEndpointNetworkingConfigurationStateSchema = z.object({
  DestinationAllowRules: z.array(
    PublicDestinationEndpointNetworkingConfigurationAllowRuleStateSchema,
  ),
}).partial();

const VpcDestinationEndpointNetworkingConfigurationStateSchema = z.object({
  SecurityGroupIds: z.array(z.string()),
  SubnetId: z.string(),
}).partial();

const RistStandardDestinationEndpointConfigurationStateSchema = z.object({
  DestinationAddress: z.string(),
  DestinationIngestPort: z.number(),
}).partial();

const EndpointEncryptionSecretConfigurationStateSchema = z.object({
  SecretArn: z.string(),
}).partial();

const SrtListenerStandardDestinationEndpointConfigurationStateSchema = z.object(
  {
    DestinationAddress: z.string(),
    DestinationIngestPort: z.number(),
    MinimumLatencyMilliseconds: z.number(),
    StreamId: z.string(),
    EncryptionPassphrase: EndpointEncryptionSecretConfigurationStateSchema,
  },
).partial();

const SrtCallerStandardDestinationEndpointConfigurationStateSchema = z.object({
  SourceListenerPort: z.number(),
  MinimumLatencyMilliseconds: z.number(),
  EncryptionPassphrase: EndpointEncryptionSecretConfigurationStateSchema,
}).partial();

const RtpStandardDestinationEndpointConfigurationStateSchema = z.object({
  DestinationAddress: z.string(),
  DestinationIngestPort: z.number(),
  ForwardErrorCorrectionState: z.string(),
}).partial();

const StandardDestinationEndpointConfigurationStateSchema = z.object({
  Name: z.string(),
  DestinationNetworkingConfiguration: z.object({
    Public: PublicDestinationEndpointNetworkingConfigurationStateSchema,
    Vpc: VpcDestinationEndpointNetworkingConfigurationStateSchema,
  }).partial(),
  ProtocolConfiguration: z.object({
    Rist: RistStandardDestinationEndpointConfigurationStateSchema,
    SrtListener: SrtListenerStandardDestinationEndpointConfigurationStateSchema,
    SrtCaller: SrtCallerStandardDestinationEndpointConfigurationStateSchema,
    Rtp: RtpStandardDestinationEndpointConfigurationStateSchema,
  }).partial(),
  DestinationNetworkingType: z.string(),
  Protocol: z.string(),
}).partial();

const RouterInputDestinationEndpointConfigurationStateSchema = z.object({
  RouterInputArn: z.string(),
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
    Standard: StandardDestinationEndpointConfigurationSchema.describe(
      "The configuration settings for a standard destination endpoint.",
    ).optional(),
    RouterInput: RouterInputDestinationEndpointConfigurationSchema.describe(
      "The configuration settings for a destination endpoint that represents a router input.",
    ).optional(),
  }).describe(
    "The configuration settings for a destination endpoint. This is a union type, so exactly one of its members is set, depending on the type of the destination endpoint.",
  ).optional(),
  Description: z.string().describe(
    "The description of the destination endpoint.",
  ).optional(),
  RegionName: z.string().describe(
    "The name of the Amazon Web Services Region in which the destination endpoint is located.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags associated with the destination endpoint. Each tag is a key-value pair.",
  ).optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  AssociatedResourceDetails: z.object({
    Standard: z.record(z.string(), z.unknown()),
    RouterInput:
      RouterInputDestinationEndpointAssociatedResourceDetailsStateSchema,
  }).partial().optional(),
  AvailabilityZone: z.string().optional(),
  AvailabilityZoneId: z.string().optional(),
  Configuration: z.object({
    Standard: StandardDestinationEndpointConfigurationStateSchema,
    RouterInput: RouterInputDestinationEndpointConfigurationStateSchema,
  }).partial().optional(),
  ConnectionState: z.string().optional(),
  CreatedAt: z.string().optional(),
  Description: z.string().optional(),
  DestinationType: z.string().optional(),
  Id: z.string().optional(),
  LifecycleManagement: z.string().optional(),
  Name: z.string().optional(),
  RegionName: z.string().optional(),
  RegistrationState: z.string().optional(),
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
    Standard: StandardDestinationEndpointConfigurationSchema.describe(
      "The configuration settings for a standard destination endpoint.",
    ).optional(),
    RouterInput: RouterInputDestinationEndpointConfigurationSchema.describe(
      "The configuration settings for a destination endpoint that represents a router input.",
    ).optional(),
  }).describe(
    "The configuration settings for a destination endpoint. This is a union type, so exactly one of its members is set, depending on the type of the destination endpoint.",
  ).optional(),
  Description: z.string().describe(
    "The description of the destination endpoint.",
  ).optional(),
  RegionName: z.string().describe(
    "The name of the Amazon Web Services Region in which the destination endpoint is located.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags associated with the destination endpoint. Each tag is a key-value pair.",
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

/** Swamp extension model for MediaConnect DestinationEndpoint. Registered at `@swamp/aws/mediaconnect/destination-endpoint`. */
export const model = {
  type: "@swamp/aws/mediaconnect/destination-endpoint",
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
      description: "MediaConnect DestinationEndpoint resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a MediaConnect DestinationEndpoint",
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
          "AWS::MediaConnect::DestinationEndpoint",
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
      description: "Get a MediaConnect DestinationEndpoint",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the MediaConnect DestinationEndpoint",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::MediaConnect::DestinationEndpoint",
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
      description: "Update a MediaConnect DestinationEndpoint",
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
          "AWS::MediaConnect::DestinationEndpoint",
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
          "AWS::MediaConnect::DestinationEndpoint",
          identifier,
          currentState,
          desiredState,
          [
            "Configuration/Standard/DestinationNetworkingConfiguration/Vpc",
            "Configuration/RouterInput",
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
      description: "Delete a MediaConnect DestinationEndpoint",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the MediaConnect DestinationEndpoint",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::MediaConnect::DestinationEndpoint",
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
      description: "Sync MediaConnect DestinationEndpoint state from AWS",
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
            "AWS::MediaConnect::DestinationEndpoint",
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
      description: "List MediaConnect DestinationEndpoint resources",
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
          "AWS::MediaConnect::DestinationEndpoint",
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
