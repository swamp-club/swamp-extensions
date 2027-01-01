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

// Auto-generated extension model for @swamp/aws/mediaconnect/router-output
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for MediaConnect RouterOutput (AWS::MediaConnect::RouterOutput).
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

const RistRouterOutputConfigurationSchema = z.object({
  DestinationAddress: z.string().describe(
    "The destination IP address for the RIST protocol in the router output configuration.",
  ),
  DestinationPort: z.number().int().min(1024).max(65535).describe(
    "The destination port number for the RIST protocol in the router output configuration.",
  ),
});

const SecretsManagerEncryptionKeyConfigurationSchema = z.object({
  SecretArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
    ),
  ).describe(
    "The ARN of the Secrets Manager secret used for transit encryption.",
  ),
  RoleArn: z.string().regex(
    new RegExp("^arn:(aws[a-zA-Z-]*):iam::[0-9]{12}:role/[a-zA-Z0-9_+=,.@-]+$"),
  ).describe(
    "The ARN of the IAM role assumed by MediaConnect to access the Secrets Manager secret.",
  ),
});

const SrtEncryptionConfigurationSchema = z.object({
  EncryptionKey: SecretsManagerEncryptionKeyConfigurationSchema.describe(
    "The configuration settings for transit encryption using Secrets Manager, including the secret ARN and role ARN.",
  ),
});

const SrtListenerRouterOutputConfigurationSchema = z.object({
  Port: z.number().int().min(3000).max(30000).describe(
    "The port number for the SRT protocol in listener mode.",
  ),
  MinimumLatencyMilliseconds: z.number().int().min(10).max(10000).describe(
    "The minimum latency in milliseconds for the SRT protocol in listener mode.",
  ),
  EncryptionConfiguration: SrtEncryptionConfigurationSchema.describe(
    "Contains the configuration settings for encrypting SRT streams, including the encryption key details and encryption parameters.",
  ).optional(),
});

const TlsEncryptionSchema = z.object({
  EncryptionType: z.enum(["PUBLIC"]).optional(),
  EncryptionConfiguration: z.object({
    Public: z.record(z.string(), z.unknown()).describe(
      "The TLS encryption configuration for destinations that present a certificate from a publicly trusted certificate authority. This type does not require any additional settings.",
    ).optional(),
  }).describe("The configuration settings for TLS encryption."),
});

const RtmpPushRouterOutputConfigurationSchema = z.object({
  DestinationAddress: z.string().describe(
    "The IP address or hostname of the destination RTMP server that the router output pushes the stream to. Provide only the server address; specify the application and stream names separately.",
  ),
  DestinationPort: z.number().int().min(443).max(65535).describe(
    "The TCP port on the destination RTMP server. For RTMP, valid values range from 1024 to 65535. For RTMPS (RTMP over TLS), valid values are 443 or 1024 to 65535. RTMP typically uses port 1935, and RTMPS typically uses port 443.",
  ),
  ApplicationName: z.string().describe(
    "The name of the RTMP application on the destination server. Together with the stream name, the application name forms the RTMP URL path, in the pattern rtmp://destinationAddress/applicationName/streamName.",
  ),
  StreamName: z.string().describe(
    "The name of the RTMP stream that the output publishes to the destination application. The stream name forms the final segment of the RTMP URL path.",
  ),
  TlsEncryption: TlsEncryptionSchema.describe(
    "The Transport Layer Security (TLS) encryption settings used to establish a secure connection to a destination.",
  ).optional(),
});

const SrtCallerRouterOutputConfigurationSchema = z.object({
  DestinationAddress: z.string().describe(
    "The destination IP address for the SRT protocol in caller mode.",
  ),
  DestinationPort: z.number().int().min(1024).max(65535).describe(
    "The destination port number for the SRT protocol in caller mode.",
  ),
  MinimumLatencyMilliseconds: z.number().int().min(10).max(10000).describe(
    "The minimum latency in milliseconds for the SRT protocol in caller mode.",
  ),
  StreamId: z.string().describe(
    "The stream ID for the SRT protocol in caller mode.",
  ).optional(),
  EncryptionConfiguration: SrtEncryptionConfigurationSchema.describe(
    "Contains the configuration settings for encrypting SRT streams, including the encryption key details and encryption parameters.",
  ).optional(),
});

const RtpRouterOutputConfigurationSchema = z.object({
  DestinationAddress: z.string().describe(
    "The destination IP address for the RTP protocol in the router output configuration.",
  ),
  DestinationPort: z.number().int().min(1024).max(65531).describe(
    "The destination port number for the RTP protocol in the router output configuration.",
  ),
  ForwardErrorCorrection: z.enum(["ENABLED", "DISABLED"]).optional(),
});

const StandardRouterOutputConfigurationSchema = z.object({
  NetworkInterfaceArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerNetworkInterface:[a-z0-9]{12}$",
    ),
  ).describe(
    "The Amazon Resource Name (ARN) of the network interface associated with the standard router output.",
  ),
  ProtocolConfiguration: z.object({
    Rist: RistRouterOutputConfigurationSchema.describe(
      "The configuration settings for a router output using the RIST (Reliable Internet Stream Transport) protocol, including the destination address and port.",
    ).optional(),
    SrtListener: SrtListenerRouterOutputConfigurationSchema.describe(
      "The configuration settings for a router output using the SRT (Secure Reliable Transport) protocol in listener mode, including the port, minimum latency, and encryption key configuration.",
    ).optional(),
    RtmpPush: RtmpPushRouterOutputConfigurationSchema.describe(
      "The configuration settings for a router output that pushes a stream to a destination using the RTMP (Real-Time Messaging Protocol) protocol, or RTMPS (RTMP over TLS) when TLS encryption is specified. These settings include the destination address and port, the application and stream names, and optional TLS encryption configuration.",
    ).optional(),
    SrtCaller: SrtCallerRouterOutputConfigurationSchema.describe(
      "The configuration settings for a router output using the SRT (Secure Reliable Transport) protocol in caller mode, including the destination address and port, minimum latency, stream ID, and encryption key configuration.",
    ).optional(),
    Rtp: RtpRouterOutputConfigurationSchema.describe(
      "The configuration settings for a router output using the RTP (Real-Time Transport Protocol) protocol, including the destination address and port, and forward error correction state.",
    ).optional(),
  }).describe("The protocol configuration settings for a router output."),
  Protocol: z.enum(["RTP", "RIST", "SRT_CALLER", "SRT_LISTENER", "RTMP_PUSH"])
    .optional(),
});

const FlowTransitEncryptionSchema = z.object({
  EncryptionKeyType: z.enum(["SECRETS_MANAGER", "AUTOMATIC"]).optional(),
  EncryptionKeyConfiguration: z.object({
    SecretsManager: SecretsManagerEncryptionKeyConfigurationSchema.describe(
      "The configuration settings for transit encryption using Secrets Manager, including the secret ARN and role ARN.",
    ).optional(),
    Automatic: z.record(z.string(), z.unknown()).describe(
      "Configuration settings for automatic encryption key management, where MediaConnect handles key creation and rotation.",
    ).optional(),
  }).describe("Configuration settings for flow transit encryption keys."),
});

const MediaConnectFlowRouterOutputConfigurationSchema = z.object({
  FlowArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:flow:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    ),
  ).describe("The ARN of the flow to connect to this router output.")
    .optional(),
  FlowSourceArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:source:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    ),
  ).describe("The ARN of the flow source to connect to this router output.")
    .optional(),
  DestinationTransitEncryption: FlowTransitEncryptionSchema.describe(
    "The configuration that defines how content is encrypted during transit between the MediaConnect router and a MediaConnect flow.",
  ),
});

const MediaLiveTransitEncryptionSchema = z.object({
  EncryptionKeyType: z.enum(["SECRETS_MANAGER", "AUTOMATIC"]).optional(),
  EncryptionKeyConfiguration: z.object({
    SecretsManager: SecretsManagerEncryptionKeyConfigurationSchema.describe(
      "The configuration settings for transit encryption using Secrets Manager, including the secret ARN and role ARN.",
    ).optional(),
    Automatic: z.record(z.string(), z.unknown()).describe(
      "Configuration settings for automatic encryption key management, where MediaConnect handles key creation and rotation.",
    ).optional(),
  }).describe(
    "Configuration settings for the MediaLive transit encryption key.",
  ),
});

const MediaLiveInputRouterOutputConfigurationSchema = z.object({
  MediaLiveInputArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):medialive:[a-z0-9-]+:[0-9]{12}:input:[a-zA-Z0-9]+$",
    ),
  ).describe("The ARN of the MediaLive input to connect to this router output.")
    .optional(),
  MediaLivePipelineId: z.enum(["PIPELINE_0", "PIPELINE_1"]).optional(),
  DestinationTransitEncryption: MediaLiveTransitEncryptionSchema.describe(
    "The encryption configuration that defines how content is encrypted during transit between MediaConnect Router and MediaLive. This configuration determines whether encryption keys are automatically managed by the service or manually managed through Secrets Manager.",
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

const SecretsManagerEndpointEncryptionConfigurationSchema = z.object({
  EncryptionSecretType: z.enum([
    "AES_128_KEY",
    "AES_192_KEY",
    "AES_256_KEY",
    "SRT_PASSPHRASE",
  ]).optional(),
  EncryptionSecret: EndpointEncryptionSecretConfigurationSchema.describe(
    "The configuration for the Secrets Manager secret that holds the key or passphrase used to encrypt an endpoint connection.",
  ),
});

const SourceEndpointRouterOutputConfigurationSchema = z.object({
  EndpointLifecycleManagement: z.enum(["MANAGED", "UNMANAGED"]),
  DestinationTransitEncryptionType: z.enum(["SECRETS_MANAGER", "AUTOMATIC"])
    .optional(),
  DestinationTransitEncryption: z.object({
    SecretsManager: SecretsManagerEndpointEncryptionConfigurationSchema
      .describe(
        "The endpoint encryption configuration for connections that use a key or passphrase that you store in Secrets Manager.",
      ).optional(),
    Automatic: z.record(z.string(), z.unknown()).describe(
      "The configuration for automatic endpoint encryption. In this mode, MediaConnect determines the encryption key when the endpoint connects. This type does not require any additional settings.",
    ).optional(),
  }).describe(
    "The encryption settings for an endpoint connection. This is a union type, so exactly one of its members is set: secretsManager when you store the encryption key or passphrase in Secrets Manager, or automatic when you let MediaConnect determine the encryption key when the endpoint connects.",
  ),
});

const KeyFrameFabricSwitchingConfigurationSchema = z.object({
  KeyFrameWaitMilliseconds: z.number().int().min(0).max(10000).describe(
    "The maximum time, in milliseconds, that the router output waits for a key frame on the new input before it switches. Set this value to at least the GOP (Group of Pictures) duration of your content, which your upstream encoder determines. If the wait time is shorter than the GOP duration, MediaConnect makes a best effort to switch without a key frame. The default is 3000.",
  ).optional(),
});

const PreferredDayTimeMaintenanceConfigurationSchema = z.object({
  Day: z.enum([
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
    "SUNDAY",
  ]),
  Time: z.string().describe("The preferred time for maintenance operations."),
});

const TagSchema = z.object({
  Key: z.string(),
  Value: z.string(),
});

const RistRouterOutputConfigurationStateSchema = z.object({
  DestinationAddress: z.string(),
  DestinationPort: z.number(),
}).partial();

const SecretsManagerEncryptionKeyConfigurationStateSchema = z.object({
  SecretArn: z.string(),
  RoleArn: z.string(),
}).partial();

const SrtEncryptionConfigurationStateSchema = z.object({
  EncryptionKey: SecretsManagerEncryptionKeyConfigurationStateSchema,
}).partial();

const SrtListenerRouterOutputConfigurationStateSchema = z.object({
  Port: z.number(),
  MinimumLatencyMilliseconds: z.number(),
  EncryptionConfiguration: SrtEncryptionConfigurationStateSchema,
}).partial();

const TlsEncryptionStateSchema = z.object({
  EncryptionType: z.string(),
  EncryptionConfiguration: z.object({
    Public: z.record(z.string(), z.unknown()),
  }).partial(),
}).partial();

const RtmpPushRouterOutputConfigurationStateSchema = z.object({
  DestinationAddress: z.string(),
  DestinationPort: z.number(),
  ApplicationName: z.string(),
  StreamName: z.string(),
  TlsEncryption: TlsEncryptionStateSchema,
}).partial();

const SrtCallerRouterOutputConfigurationStateSchema = z.object({
  DestinationAddress: z.string(),
  DestinationPort: z.number(),
  MinimumLatencyMilliseconds: z.number(),
  StreamId: z.string(),
  EncryptionConfiguration: SrtEncryptionConfigurationStateSchema,
}).partial();

const RtpRouterOutputConfigurationStateSchema = z.object({
  DestinationAddress: z.string(),
  DestinationPort: z.number(),
  ForwardErrorCorrection: z.string(),
}).partial();

const StandardRouterOutputConfigurationStateSchema = z.object({
  NetworkInterfaceArn: z.string(),
  ProtocolConfiguration: z.object({
    Rist: RistRouterOutputConfigurationStateSchema,
    SrtListener: SrtListenerRouterOutputConfigurationStateSchema,
    RtmpPush: RtmpPushRouterOutputConfigurationStateSchema,
    SrtCaller: SrtCallerRouterOutputConfigurationStateSchema,
    Rtp: RtpRouterOutputConfigurationStateSchema,
  }).partial(),
  Protocol: z.string(),
}).partial();

const FlowTransitEncryptionStateSchema = z.object({
  EncryptionKeyType: z.string(),
  EncryptionKeyConfiguration: z.object({
    SecretsManager: SecretsManagerEncryptionKeyConfigurationStateSchema,
    Automatic: z.record(z.string(), z.unknown()),
  }).partial(),
}).partial();

const MediaConnectFlowRouterOutputConfigurationStateSchema = z.object({
  FlowArn: z.string(),
  FlowSourceArn: z.string(),
  DestinationTransitEncryption: FlowTransitEncryptionStateSchema,
}).partial();

const MediaLiveTransitEncryptionStateSchema = z.object({
  EncryptionKeyType: z.string(),
  EncryptionKeyConfiguration: z.object({
    SecretsManager: SecretsManagerEncryptionKeyConfigurationStateSchema,
    Automatic: z.record(z.string(), z.unknown()),
  }).partial(),
}).partial();

const MediaLiveInputRouterOutputConfigurationStateSchema = z.object({
  MediaLiveInputArn: z.string(),
  MediaLivePipelineId: z.string(),
  DestinationTransitEncryption: MediaLiveTransitEncryptionStateSchema,
}).partial();

const EndpointEncryptionSecretConfigurationStateSchema = z.object({
  SecretArn: z.string(),
}).partial();

const SecretsManagerEndpointEncryptionConfigurationStateSchema = z.object({
  EncryptionSecretType: z.string(),
  EncryptionSecret: EndpointEncryptionSecretConfigurationStateSchema,
}).partial();

const SourceEndpointRouterOutputConfigurationStateSchema = z.object({
  EndpointLifecycleManagement: z.string(),
  DestinationTransitEncryptionType: z.string(),
  DestinationTransitEncryption: z.object({
    SecretsManager: SecretsManagerEndpointEncryptionConfigurationStateSchema,
    Automatic: z.record(z.string(), z.unknown()),
  }).partial(),
}).partial();

const KeyFrameFabricSwitchingConfigurationStateSchema = z.object({
  KeyFrameWaitMilliseconds: z.number(),
}).partial();

const PreferredDayTimeMaintenanceConfigurationStateSchema = z.object({
  Day: z.string(),
  Time: z.string(),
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
  AvailabilityZone: z.string().describe(
    "The Availability Zone where you want to create the router output. This must be a valid Availability Zone for the region specified by regionName, or the current region if no regionName is provided.",
  ).optional(),
  Configuration: z.object({
    Standard: StandardRouterOutputConfigurationSchema.describe(
      "The configuration settings for a standard router output, including the protocol, protocol-specific configuration, network interface, and availability zone.",
    ).optional(),
    MediaConnectFlow: MediaConnectFlowRouterOutputConfigurationSchema.describe(
      "Configuration settings for connecting a router output to a MediaConnect flow source. To connect the router output to the flow source, provide both flowArn and flowSourceArn. To disconnect it, call the update operation and omit both fields while keeping this configuration object. You can't change destinationTransitEncryption while the router output is connected to a flow source. To change it, first disconnect the router output, then update the encryption.",
    ).optional(),
    MediaLiveInput: MediaLiveInputRouterOutputConfigurationSchema.describe(
      "Configuration settings for connecting a router output to a MediaLive input. To connect the router output to the MediaLive input, provide both mediaLiveInputArn and mediaLivePipelineId. To disconnect it, call the update operation and omit both fields while keeping this configuration object. You can't change destinationTransitEncryption while the router output is connected to a MediaLive input. To change it, first disconnect the router output, then update the encryption.",
    ).optional(),
    SourceEndpoint: SourceEndpointRouterOutputConfigurationSchema.describe(
      "Configuration settings for a router output that is represented by a source endpoint.",
    ).optional(),
  }).describe("The configuration settings for a router output.").optional(),
  FabricConfiguration: z.object({
    RecoveryLatencyMode: z.enum(["BALANCED", "LOW_LATENCY"]),
    SwitchingMode: z.enum(["IMMEDIATE", "KEY_FRAME"]).optional(),
    SwitchingConfiguration: z.object({
      Immediate: z.record(z.string(), z.unknown()).describe(
        "The switching configuration where the router output switches to the new router input immediately. This type does not require any additional settings.",
      ).optional(),
      KeyFrame: KeyFrameFabricSwitchingConfigurationSchema.describe(
        "The switching configuration where the router output waits for a key frame on the new router input before it switches.",
      ).optional(),
    }).describe(
      "The configuration settings for switching between router inputs.",
    ).optional(),
  }).describe("The fabric configuration settings for the router output.")
    .optional(),
  MaintenanceConfiguration: z.object({
    PreferredDayTime: PreferredDayTimeMaintenanceConfigurationSchema.describe(
      "Configuration for preferred day and time maintenance settings.",
    ).optional(),
    Default: z.record(z.string(), z.unknown()).describe(
      "Configuration settings for default maintenance scheduling.",
    ).optional(),
  }).describe(
    "The configuration settings for maintenance operations, including preferred maintenance windows and schedules.",
  ).optional(),
  MaximumBitrate: z.number().int().describe(
    "The maximum bitrate for the router output.",
  ).optional(),
  Name: z.string().min(1).max(128).describe("The name of the router output.")
    .optional(),
  RegionName: z.string().describe(
    "The Amazon Web Services Region for the router output. Defaults to the current region if not specified.",
  ).optional(),
  RoutingScope: z.enum(["REGIONAL", "GLOBAL"]).optional(),
  Tags: z.array(TagSchema).describe(
    "Key-value pairs that can be used to tag this router output.",
  ).optional(),
  Tier: z.enum([
    "OUTPUT_100",
    "OUTPUT_50",
    "OUTPUT_20",
    "OUTPUT_500",
    "OUTPUT_250",
  ]).optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  AssociatedSourceEndpointArns: z.array(z.string()).optional(),
  AvailabilityZone: z.string().optional(),
  Configuration: z.object({
    Standard: StandardRouterOutputConfigurationStateSchema,
    MediaConnectFlow: MediaConnectFlowRouterOutputConfigurationStateSchema,
    MediaLiveInput: MediaLiveInputRouterOutputConfigurationStateSchema,
    SourceEndpoint: SourceEndpointRouterOutputConfigurationStateSchema,
  }).partial().optional(),
  CreatedAt: z.string().optional(),
  FabricConfiguration: z.object({
    RecoveryLatencyMode: z.string(),
    SwitchingMode: z.string(),
    SwitchingConfiguration: z.object({
      Immediate: z.record(z.string(), z.unknown()),
      KeyFrame: KeyFrameFabricSwitchingConfigurationStateSchema,
    }).partial(),
  }).partial().optional(),
  Id: z.string().optional(),
  IpAddress: z.string().optional(),
  MaintenanceConfiguration: z.object({
    PreferredDayTime: PreferredDayTimeMaintenanceConfigurationStateSchema,
    Default: z.record(z.string(), z.unknown()),
  }).partial().optional(),
  MaintenanceType: z.string().optional(),
  MaximumBitrate: z.number().optional(),
  Name: z.string().optional(),
  OutputType: z.string().optional(),
  RegionName: z.string().optional(),
  RoutedState: z.string().optional(),
  RoutingScope: z.string().optional(),
  State: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
  Tier: z.string().optional(),
  UpdatedAt: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  AvailabilityZone: z.string().describe(
    "The Availability Zone where you want to create the router output. This must be a valid Availability Zone for the region specified by regionName, or the current region if no regionName is provided.",
  ).optional(),
  Configuration: z.object({
    Standard: StandardRouterOutputConfigurationSchema.describe(
      "The configuration settings for a standard router output, including the protocol, protocol-specific configuration, network interface, and availability zone.",
    ).optional(),
    MediaConnectFlow: MediaConnectFlowRouterOutputConfigurationSchema.describe(
      "Configuration settings for connecting a router output to a MediaConnect flow source. To connect the router output to the flow source, provide both flowArn and flowSourceArn. To disconnect it, call the update operation and omit both fields while keeping this configuration object. You can't change destinationTransitEncryption while the router output is connected to a flow source. To change it, first disconnect the router output, then update the encryption.",
    ).optional(),
    MediaLiveInput: MediaLiveInputRouterOutputConfigurationSchema.describe(
      "Configuration settings for connecting a router output to a MediaLive input. To connect the router output to the MediaLive input, provide both mediaLiveInputArn and mediaLivePipelineId. To disconnect it, call the update operation and omit both fields while keeping this configuration object. You can't change destinationTransitEncryption while the router output is connected to a MediaLive input. To change it, first disconnect the router output, then update the encryption.",
    ).optional(),
    SourceEndpoint: SourceEndpointRouterOutputConfigurationSchema.describe(
      "Configuration settings for a router output that is represented by a source endpoint.",
    ).optional(),
  }).describe("The configuration settings for a router output.").optional(),
  FabricConfiguration: z.object({
    RecoveryLatencyMode: z.enum(["BALANCED", "LOW_LATENCY"]).optional(),
    SwitchingMode: z.enum(["IMMEDIATE", "KEY_FRAME"]).optional(),
    SwitchingConfiguration: z.object({
      Immediate: z.record(z.string(), z.unknown()).describe(
        "The switching configuration where the router output switches to the new router input immediately. This type does not require any additional settings.",
      ).optional(),
      KeyFrame: KeyFrameFabricSwitchingConfigurationSchema.describe(
        "The switching configuration where the router output waits for a key frame on the new router input before it switches.",
      ).optional(),
    }).describe(
      "The configuration settings for switching between router inputs.",
    ).optional(),
  }).describe("The fabric configuration settings for the router output.")
    .optional(),
  MaintenanceConfiguration: z.object({
    PreferredDayTime: PreferredDayTimeMaintenanceConfigurationSchema.describe(
      "Configuration for preferred day and time maintenance settings.",
    ).optional(),
    Default: z.record(z.string(), z.unknown()).describe(
      "Configuration settings for default maintenance scheduling.",
    ).optional(),
  }).describe(
    "The configuration settings for maintenance operations, including preferred maintenance windows and schedules.",
  ).optional(),
  MaximumBitrate: z.number().int().describe(
    "The maximum bitrate for the router output.",
  ).optional(),
  Name: z.string().min(1).max(128).describe("The name of the router output.")
    .optional(),
  RegionName: z.string().describe(
    "The Amazon Web Services Region for the router output. Defaults to the current region if not specified.",
  ).optional(),
  RoutingScope: z.enum(["REGIONAL", "GLOBAL"]).optional(),
  Tags: z.array(TagSchema).describe(
    "Key-value pairs that can be used to tag this router output.",
  ).optional(),
  Tier: z.enum([
    "OUTPUT_100",
    "OUTPUT_50",
    "OUTPUT_20",
    "OUTPUT_500",
    "OUTPUT_250",
  ]).optional(),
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

/** Swamp extension model for MediaConnect RouterOutput. Registered at `@swamp/aws/mediaconnect/router-output`. */
export const model = {
  type: "@swamp/aws/mediaconnect/router-output",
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
      toVersion: "2026.04.24.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.27.1",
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
      toVersion: "2026.09.04.1",
      description: "Added: FabricConfiguration",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.24.1",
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
      toVersion: "2026.10.30.1",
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
      toVersion: "2026.12.08.1",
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
      description: "MediaConnect RouterOutput resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a MediaConnect RouterOutput",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "Configuration",
          "MaximumBitrate",
          "Name",
          "RoutingScope",
          "Tier",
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
          "AWS::MediaConnect::RouterOutput",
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
      description: "Get a MediaConnect RouterOutput",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the MediaConnect RouterOutput",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::MediaConnect::RouterOutput",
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
      description: "Update a MediaConnect RouterOutput",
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
          "AWS::MediaConnect::RouterOutput",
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
          "AWS::MediaConnect::RouterOutput",
          identifier,
          currentState,
          desiredState,
          [
            "Configuration/Standard/NetworkInterfaceArn",
            "AvailabilityZone",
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
      description: "Delete a MediaConnect RouterOutput",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the MediaConnect RouterOutput",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::MediaConnect::RouterOutput",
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
      description: "Sync MediaConnect RouterOutput state from AWS",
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
            "AWS::MediaConnect::RouterOutput",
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
      description: "List MediaConnect RouterOutput resources",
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
          "AWS::MediaConnect::RouterOutput",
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
