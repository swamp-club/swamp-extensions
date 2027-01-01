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

// Auto-generated extension model for @swamp/aws/mediaconnect/router-input
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for MediaConnect RouterInput (AWS::MediaConnect::RouterInput).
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

const DestinationEndpointRouterInputConfigurationSchema = z.object({
  EndpointLifecycleManagement: z.enum(["MANAGED", "UNMANAGED"]),
  SourceTransitDecryptionType: z.enum(["SECRETS_MANAGER", "AUTOMATIC"])
    .optional(),
  SourceTransitDecryption: z.object({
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

const RistRouterInputConfigurationSchema = z.object({
  Port: z.number().int().min(3000).max(30000).describe(
    "The port number used for the RIST protocol in the router input configuration.",
  ),
  RecoveryLatencyMilliseconds: z.number().int().min(10).max(10000).describe(
    "The recovery latency in milliseconds for the RIST protocol in the router input configuration.",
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

const SrtDecryptionConfigurationSchema = z.object({
  EncryptionKey: SecretsManagerEncryptionKeyConfigurationSchema.describe(
    "The configuration settings for transit encryption using Secrets Manager, including the secret ARN and role ARN.",
  ),
});

const SrtListenerRouterInputConfigurationSchema = z.object({
  Port: z.number().int().min(3000).max(30000).describe(
    "The port number for the SRT protocol in listener mode.",
  ),
  MinimumLatencyMilliseconds: z.number().int().min(10).max(10000).describe(
    "The minimum latency in milliseconds for the SRT protocol in listener mode.",
  ),
  DecryptionConfiguration: SrtDecryptionConfigurationSchema.describe(
    "Contains the configuration settings for decrypting SRT streams, including the encryption key details and decryption parameters.",
  ).optional(),
});

const ManualRtmpPushNamingConfigurationSchema = z.object({
  ApplicationName: z.string().describe(
    "The name of the RTMP application. Together with the stream name, the application name forms the RTMP URL path, in the pattern rtmp://ingestAddress/applicationName/streamName.",
  ),
  StreamName: z.string().describe(
    "The name of the RTMP stream. The stream name forms the final segment of the RTMP URL path.",
  ),
});

const RtmpPushRouterInputConfigurationSchema = z.object({
  Port: z.number().int().min(1935).max(1935).describe(
    "The port number for the RTMP protocol. The only valid value is 1935.",
  ),
  NamingType: z.enum(["MANUAL", "AUTOMATIC"]).optional(),
  NamingConfiguration: z.object({
    Manual: ManualRtmpPushNamingConfigurationSchema.describe(
      "The manual RTMP naming configuration, where you specify the application and stream names.",
    ).optional(),
    Automatic: z.record(z.string(), z.unknown()).describe(
      "The automatic RTMP naming configuration, where MediaConnect generates the application and stream names. This type does not require any additional settings.",
    ).optional(),
  }).describe(
    "The configuration settings for the RTMP (Real-Time Messaging Protocol) application and stream names.",
  ),
});

const SrtCallerRouterInputConfigurationSchema = z.object({
  SourceAddress: z.string().describe(
    "The source IP address for the SRT protocol in caller mode.",
  ),
  SourcePort: z.number().int().min(1024).max(65535).describe(
    "The source port number for the SRT protocol in caller mode.",
  ),
  MinimumLatencyMilliseconds: z.number().int().min(10).max(10000).describe(
    "The minimum latency in milliseconds for the SRT protocol in caller mode.",
  ),
  StreamId: z.string().describe(
    "The stream ID for the SRT protocol in caller mode.",
  ).optional(),
  DecryptionConfiguration: SrtDecryptionConfigurationSchema.describe(
    "Contains the configuration settings for decrypting SRT streams, including the encryption key details and decryption parameters.",
  ).optional(),
});

const RtpRouterInputConfigurationSchema = z.object({
  Port: z.number().int().min(3000).max(30000).describe(
    "The port number used for the RTP protocol in the router input configuration.",
  ),
  ForwardErrorCorrection: z.enum(["ENABLED", "DISABLED"]).optional(),
});

const StandardRouterInputConfigurationSchema = z.object({
  NetworkInterfaceArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerNetworkInterface:[a-z0-9]{12}$",
    ),
  ).describe(
    "The Amazon Resource Name (ARN) of the network interface associated with the standard router input.",
  ),
  ProtocolConfiguration: z.object({
    Rist: RistRouterInputConfigurationSchema.describe(
      "The configuration settings for a router input using the RIST (Reliable Internet Stream Transport) protocol, including the port and recovery latency.",
    ).optional(),
    SrtListener: SrtListenerRouterInputConfigurationSchema.describe(
      "The configuration settings for a router input using the SRT (Secure Reliable Transport) protocol in listener mode, including the port, minimum latency, and decryption key configuration.",
    ).optional(),
    RtmpPush: RtmpPushRouterInputConfigurationSchema.describe(
      "The configuration settings for a router input using the RTMP (Real-Time Messaging Protocol) protocol.",
    ).optional(),
    SrtCaller: SrtCallerRouterInputConfigurationSchema.describe(
      "The configuration settings for a router input using the SRT (Secure Reliable Transport) protocol in caller mode, including the source address and port, minimum latency, stream ID, and decryption key configuration.",
    ).optional(),
    Rtp: RtpRouterInputConfigurationSchema.describe(
      "The configuration settings for a Router Input using the RTP (Real-Time Transport Protocol) protocol, including the port and forward error correction state.",
    ).optional(),
  }).describe("The protocol configuration settings for a router input."),
  Protocol: z.enum(["RTP", "RIST", "SRT_CALLER", "SRT_LISTENER", "RTMP_PUSH"])
    .optional(),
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

const MediaLiveChannelRouterInputConfigurationSchema = z.object({
  MediaLiveChannelArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):medialive:[a-z0-9-]+:[0-9]{12}:channel:[a-zA-Z0-9]+$",
    ),
  ).describe(
    "The ARN of the MediaLive channel to connect to this router input.",
  ).optional(),
  MediaLivePipelineId: z.enum(["PIPELINE_0", "PIPELINE_1"]).optional(),
  MediaLiveChannelOutputName: z.string().describe(
    "The name of the MediaLive channel output to connect to this router input.",
  ).optional(),
  SourceTransitDecryption: MediaLiveTransitEncryptionSchema.describe(
    "The encryption configuration that defines how content is encrypted during transit between MediaConnect Router and MediaLive. This configuration determines whether encryption keys are automatically managed by the service or manually managed through Secrets Manager.",
  ),
});

const FailoverRouterInputConfigurationSchema = z.object({
  NetworkInterfaceArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerNetworkInterface:[a-z0-9]{12}$",
    ),
  ).describe(
    "The ARN of the network interface to use for this failover router input.",
  ),
  ProtocolConfigurations: z.array(z.object({
    Rist: RistRouterInputConfigurationSchema.describe(
      "The configuration settings for a router input using the RIST (Reliable Internet Stream Transport) protocol, including the port and recovery latency.",
    ).optional(),
    SrtListener: SrtListenerRouterInputConfigurationSchema.describe(
      "The configuration settings for a router input using the SRT (Secure Reliable Transport) protocol in listener mode, including the port, minimum latency, and decryption key configuration.",
    ).optional(),
    RtmpPush: RtmpPushRouterInputConfigurationSchema.describe(
      "The configuration settings for a router input using the RTMP (Real-Time Messaging Protocol) protocol.",
    ).optional(),
    SrtCaller: SrtCallerRouterInputConfigurationSchema.describe(
      "The configuration settings for a router input using the SRT (Secure Reliable Transport) protocol in caller mode, including the source address and port, minimum latency, stream ID, and decryption key configuration.",
    ).optional(),
    Rtp: RtpRouterInputConfigurationSchema.describe(
      "The configuration settings for a Router Input using the RTP (Real-Time Transport Protocol) protocol, including the port and forward error correction state.",
    ).optional(),
  })).describe(
    "A list of exactly two protocol configurations for the failover input sources. Both must use the same protocol type.",
  ),
  SourcePriorityMode: z.enum(["NO_PRIORITY", "PRIMARY_SECONDARY"]),
  PrimarySourceIndex: z.number().int().min(0).max(1).describe(
    "The index (0 or 1) that specifies which source in the protocol configurations list is currently active. Used to control which of the two failover sources is currently selected. This field is ignored when sourcePriorityMode is set to NO_PRIORITY",
  ).optional(),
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

const MediaConnectFlowRouterInputConfigurationSchema = z.object({
  FlowArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:flow:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    ),
  ).describe("The ARN of the flow to connect to.").optional(),
  FlowOutputArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:output:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    ),
  ).describe("The ARN of the flow output to connect to this router input.")
    .optional(),
  SourceTransitDecryption: FlowTransitEncryptionSchema.describe(
    "The configuration that defines how content is encrypted during transit between the MediaConnect router and a MediaConnect flow.",
  ),
});

const MergeRouterInputConfigurationSchema = z.object({
  NetworkInterfaceArn: z.string().regex(
    new RegExp(
      "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerNetworkInterface:[a-z0-9]{12}$",
    ),
  ).describe(
    "The ARN of the network interface to use for this merge router input.",
  ),
  ProtocolConfigurations: z.array(z.object({
    Rtp: RtpRouterInputConfigurationSchema.describe(
      "The configuration settings for a Router Input using the RTP (Real-Time Transport Protocol) protocol, including the port and forward error correction state.",
    ).optional(),
    Rist: RistRouterInputConfigurationSchema.describe(
      "The configuration settings for a router input using the RIST (Reliable Internet Stream Transport) protocol, including the port and recovery latency.",
    ).optional(),
    SrtListener: SrtListenerRouterInputConfigurationSchema.describe(
      "The configuration settings for a router input using the SRT (Secure Reliable Transport) protocol in listener mode, including the port, minimum latency, and decryption key configuration.",
    ).optional(),
    SrtCaller: SrtCallerRouterInputConfigurationSchema.describe(
      "The configuration settings for a router input using the SRT (Secure Reliable Transport) protocol in caller mode, including the source address and port, minimum latency, stream ID, and decryption key configuration.",
    ).optional(),
  })).describe(
    "A list of exactly two protocol configurations for the merge input sources. Both must use the same protocol type.",
  ),
  MergeRecoveryWindowMilliseconds: z.number().int().describe(
    "The time window in milliseconds for merging the two input sources.",
  ),
});

const BlackFramesConfigurationSchema = z.object({
  State: z.enum(["ENABLED", "DISABLED"]),
  ThresholdSeconds: z.number().int().min(10).max(60).describe(
    "The number of consecutive seconds of black frames that MediaConnect must detect before it reports an issue.",
  ),
});

const FrozenFramesConfigurationSchema = z.object({
  State: z.enum(["ENABLED", "DISABLED"]),
  ThresholdSeconds: z.number().int().min(10).max(60).describe(
    "The number of consecutive seconds of a frozen frame that MediaConnect must detect before it reports an issue.",
  ),
});

const SilentAudioConfigurationSchema = z.object({
  State: z.enum(["ENABLED", "DISABLED"]),
  ThresholdSeconds: z.number().int().min(10).max(60).describe(
    "The number of consecutive seconds of silence that MediaConnect must detect before it reports an issue.",
  ),
});

const ContentQualityAnalysisFeatureConfigurationSchema = z.object({
  BlackFrames: BlackFramesConfigurationSchema.describe(
    "Detects black frames in the router input's source content and reports them through a CloudWatch metric, an EventBridge event, and a router input message.",
  ).optional(),
  FrozenFrames: FrozenFramesConfigurationSchema.describe(
    "Detects frozen video frames in the router input's source content and reports them through a CloudWatch metric, an EventBridge event, and a router input message.",
  ).optional(),
  SilentAudio: SilentAudioConfigurationSchema.describe(
    "Detects silent audio in the router input's source content and reports it through a CloudWatch metric, an EventBridge event, and a router input message.",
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

const EndpointEncryptionSecretConfigurationStateSchema = z.object({
  SecretArn: z.string(),
}).partial();

const SecretsManagerEndpointEncryptionConfigurationStateSchema = z.object({
  EncryptionSecretType: z.string(),
  EncryptionSecret: EndpointEncryptionSecretConfigurationStateSchema,
}).partial();

const DestinationEndpointRouterInputConfigurationStateSchema = z.object({
  EndpointLifecycleManagement: z.string(),
  SourceTransitDecryptionType: z.string(),
  SourceTransitDecryption: z.object({
    SecretsManager: SecretsManagerEndpointEncryptionConfigurationStateSchema,
    Automatic: z.record(z.string(), z.unknown()),
  }).partial(),
}).partial();

const RistRouterInputConfigurationStateSchema = z.object({
  Port: z.number(),
  RecoveryLatencyMilliseconds: z.number(),
}).partial();

const SecretsManagerEncryptionKeyConfigurationStateSchema = z.object({
  SecretArn: z.string(),
  RoleArn: z.string(),
}).partial();

const SrtDecryptionConfigurationStateSchema = z.object({
  EncryptionKey: SecretsManagerEncryptionKeyConfigurationStateSchema,
}).partial();

const SrtListenerRouterInputConfigurationStateSchema = z.object({
  Port: z.number(),
  MinimumLatencyMilliseconds: z.number(),
  DecryptionConfiguration: SrtDecryptionConfigurationStateSchema,
}).partial();

const ManualRtmpPushNamingConfigurationStateSchema = z.object({
  ApplicationName: z.string(),
  StreamName: z.string(),
}).partial();

const RtmpPushRouterInputConfigurationStateSchema = z.object({
  Port: z.number(),
  NamingType: z.string(),
  NamingConfiguration: z.object({
    Manual: ManualRtmpPushNamingConfigurationStateSchema,
    Automatic: z.record(z.string(), z.unknown()),
  }).partial(),
}).partial();

const SrtCallerRouterInputConfigurationStateSchema = z.object({
  SourceAddress: z.string(),
  SourcePort: z.number(),
  MinimumLatencyMilliseconds: z.number(),
  StreamId: z.string(),
  DecryptionConfiguration: SrtDecryptionConfigurationStateSchema,
}).partial();

const RtpRouterInputConfigurationStateSchema = z.object({
  Port: z.number(),
  ForwardErrorCorrection: z.string(),
}).partial();

const StandardRouterInputConfigurationStateSchema = z.object({
  NetworkInterfaceArn: z.string(),
  ProtocolConfiguration: z.object({
    Rist: RistRouterInputConfigurationStateSchema,
    SrtListener: SrtListenerRouterInputConfigurationStateSchema,
    RtmpPush: RtmpPushRouterInputConfigurationStateSchema,
    SrtCaller: SrtCallerRouterInputConfigurationStateSchema,
    Rtp: RtpRouterInputConfigurationStateSchema,
  }).partial(),
  Protocol: z.string(),
}).partial();

const MediaLiveTransitEncryptionStateSchema = z.object({
  EncryptionKeyType: z.string(),
  EncryptionKeyConfiguration: z.object({
    SecretsManager: SecretsManagerEncryptionKeyConfigurationStateSchema,
    Automatic: z.record(z.string(), z.unknown()),
  }).partial(),
}).partial();

const MediaLiveChannelRouterInputConfigurationStateSchema = z.object({
  MediaLiveChannelArn: z.string(),
  MediaLivePipelineId: z.string(),
  MediaLiveChannelOutputName: z.string(),
  SourceTransitDecryption: MediaLiveTransitEncryptionStateSchema,
}).partial();

const FailoverRouterInputConfigurationStateSchema = z.object({
  NetworkInterfaceArn: z.string(),
  ProtocolConfigurations: z.array(
    z.object({
      Rist: RistRouterInputConfigurationStateSchema,
      SrtListener: SrtListenerRouterInputConfigurationStateSchema,
      RtmpPush: RtmpPushRouterInputConfigurationStateSchema,
      SrtCaller: SrtCallerRouterInputConfigurationStateSchema,
      Rtp: RtpRouterInputConfigurationStateSchema,
    }).partial(),
  ),
  SourcePriorityMode: z.string(),
  PrimarySourceIndex: z.number(),
}).partial();

const FlowTransitEncryptionStateSchema = z.object({
  EncryptionKeyType: z.string(),
  EncryptionKeyConfiguration: z.object({
    SecretsManager: SecretsManagerEncryptionKeyConfigurationStateSchema,
    Automatic: z.record(z.string(), z.unknown()),
  }).partial(),
}).partial();

const MediaConnectFlowRouterInputConfigurationStateSchema = z.object({
  FlowArn: z.string(),
  FlowOutputArn: z.string(),
  SourceTransitDecryption: FlowTransitEncryptionStateSchema,
}).partial();

const MergeRouterInputConfigurationStateSchema = z.object({
  NetworkInterfaceArn: z.string(),
  ProtocolConfigurations: z.array(
    z.object({
      Rtp: RtpRouterInputConfigurationStateSchema,
      Rist: RistRouterInputConfigurationStateSchema,
      SrtListener: SrtListenerRouterInputConfigurationStateSchema,
      SrtCaller: SrtCallerRouterInputConfigurationStateSchema,
    }).partial(),
  ),
  MergeRecoveryWindowMilliseconds: z.number(),
}).partial();

const BlackFramesConfigurationStateSchema = z.object({
  State: z.string(),
  ThresholdSeconds: z.number(),
}).partial();

const FrozenFramesConfigurationStateSchema = z.object({
  State: z.string(),
  ThresholdSeconds: z.number(),
}).partial();

const SilentAudioConfigurationStateSchema = z.object({
  State: z.string(),
  ThresholdSeconds: z.number(),
}).partial();

const ContentQualityAnalysisFeatureConfigurationStateSchema = z.object({
  BlackFrames: BlackFramesConfigurationStateSchema,
  FrozenFrames: FrozenFramesConfigurationStateSchema,
  SilentAudio: SilentAudioConfigurationStateSchema,
}).partial();

const PreferredDayTimeMaintenanceConfigurationStateSchema = z.object({
  Day: z.string(),
  Time: z.string(),
}).partial();

const RtmpPushStreamDetailsStateSchema = z.object({
  ApplicationName: z.string(),
  StreamName: z.string(),
}).partial();

const StandardRouterInputStreamDetailsStateSchema = z.object({
  RtmpPush: RtmpPushStreamDetailsStateSchema,
}).partial();

const FailoverRouterInputIndexedStreamDetailsStateSchema = z.object({
  SourceIndex: z.number(),
  RtmpPush: RtmpPushStreamDetailsStateSchema,
}).partial();

const FailoverRouterInputStreamDetailsStateSchema = z.object({
  SourceIndexZeroStreamDetails:
    FailoverRouterInputIndexedStreamDetailsStateSchema,
  SourceIndexOneStreamDetails:
    FailoverRouterInputIndexedStreamDetailsStateSchema,
}).partial();

const MergeRouterInputIndexedStreamDetailsStateSchema = z.object({
  SourceIndex: z.number(),
}).partial();

const MergeRouterInputStreamDetailsStateSchema = z.object({
  SourceIndexZeroStreamDetails: MergeRouterInputIndexedStreamDetailsStateSchema,
  SourceIndexOneStreamDetails: MergeRouterInputIndexedStreamDetailsStateSchema,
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
    "The Availability Zone where you want to create the router input. This must be a valid Availability Zone for the region specified by regionName, or the current region if no regionName is provided.",
  ).optional(),
  Configuration: z.object({
    DestinationEndpoint: DestinationEndpointRouterInputConfigurationSchema
      .describe(
        "Configuration settings for a router input that is represented by a destination endpoint.",
      ).optional(),
    Standard: StandardRouterInputConfigurationSchema.describe(
      "The configuration settings for a standard router input, including the protocol, protocol-specific configuration, network interface, and availability zone.",
    ).optional(),
    MediaLiveChannel: MediaLiveChannelRouterInputConfigurationSchema.describe(
      "Configuration settings for connecting a router input to a MediaLive channel output. To connect the router input to the MediaLive channel output, provide all three of mediaLiveChannelArn, mediaLivePipelineId, and mediaLiveChannelOutputName. To disconnect it, call the update operation and omit all three fields while keeping this configuration object. You can't change sourceTransitDecryption while the router input is connected to a MediaLive channel output. To change it, first disconnect the router input, then update the decryption.",
    ).optional(),
    Failover: FailoverRouterInputConfigurationSchema.describe(
      "Configuration settings for a failover router input that allows switching between two input sources.",
    ).optional(),
    MediaConnectFlow: MediaConnectFlowRouterInputConfigurationSchema.describe(
      "Configuration settings for connecting a router input to a flow output. To connect the router input to the flow output, provide both flowArn and flowOutputArn. To disconnect it, call the update operation and omit both fields while keeping this configuration object. You can't change sourceTransitDecryption while the router input is connected to a flow output. To change it, first disconnect the router input, then update the decryption.",
    ).optional(),
    Merge: MergeRouterInputConfigurationSchema.describe(
      "Configuration settings for a merge router input that combines two input sources.",
    ).optional(),
  }).describe("The configuration settings for a router input.").optional(),
  ContentQualityAnalysisConfiguration: z.object({
    ContentLevel: ContentQualityAnalysisFeatureConfigurationSchema.describe(
      "Configures the content quality analysis features for the router input.",
    ).optional(),
  }).describe(
    "The content quality analysis configuration for the router input. The content quality analysis feature only monitors the first video stream and the first audio stream it encounters within the router input source.",
  ).optional(),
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
    "The maximum bitrate for the router input.",
  ).optional(),
  Name: z.string().min(1).max(128).describe("The name of the router input.")
    .optional(),
  RegionName: z.string().describe(
    "The Amazon Web Services Region for the router input. Defaults to the current region if not specified.",
  ).optional(),
  RoutingScope: z.enum(["REGIONAL", "GLOBAL"]).optional(),
  Tags: z.array(TagSchema).describe(
    "Key-value pairs that can be used to tag and organize this router input.",
  ).optional(),
  Tier: z.enum(["INPUT_100", "INPUT_50", "INPUT_20", "INPUT_500", "INPUT_250"])
    .optional(),
  TransitEncryption: z.object({
    EncryptionKeyType: z.enum(["SECRETS_MANAGER", "AUTOMATIC"]).optional(),
    EncryptionKeyConfiguration: z.object({
      SecretsManager: SecretsManagerEncryptionKeyConfigurationSchema.describe(
        "The configuration settings for transit encryption using Secrets Manager, including the secret ARN and role ARN.",
      ).optional(),
      Automatic: z.record(z.string(), z.unknown()).describe(
        "Configuration settings for automatic encryption key management, where MediaConnect handles key creation and rotation.",
      ).optional(),
    }).describe(
      "Defines the configuration settings for transit encryption keys.",
    ),
  }).describe("The transit encryption settings for a router input.").optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  AssociatedDestinationEndpointArns: z.array(z.string()).optional(),
  AvailabilityZone: z.string().optional(),
  Configuration: z.object({
    DestinationEndpoint: DestinationEndpointRouterInputConfigurationStateSchema,
    Standard: StandardRouterInputConfigurationStateSchema,
    MediaLiveChannel: MediaLiveChannelRouterInputConfigurationStateSchema,
    Failover: FailoverRouterInputConfigurationStateSchema,
    MediaConnectFlow: MediaConnectFlowRouterInputConfigurationStateSchema,
    Merge: MergeRouterInputConfigurationStateSchema,
  }).partial().optional(),
  ContentQualityAnalysisConfiguration: z.object({
    ContentLevel: ContentQualityAnalysisFeatureConfigurationStateSchema,
  }).partial().optional(),
  ContentQualityAnalysisType: z.string().optional(),
  CreatedAt: z.string().optional(),
  Id: z.string().optional(),
  InputType: z.string().optional(),
  IpAddress: z.string().optional(),
  MaintenanceConfiguration: z.object({
    PreferredDayTime: PreferredDayTimeMaintenanceConfigurationStateSchema,
    Default: z.record(z.string(), z.unknown()),
  }).partial().optional(),
  MaintenanceType: z.string().optional(),
  MaximumBitrate: z.number().optional(),
  Name: z.string().optional(),
  RegionName: z.string().optional(),
  RoutedOutputs: z.number().optional(),
  RoutingScope: z.string().optional(),
  State: z.string().optional(),
  StreamDetails: z.object({
    DestinationEndpoint: z.record(z.string(), z.unknown()),
    Standard: StandardRouterInputStreamDetailsStateSchema,
    MediaLiveChannel: z.record(z.string(), z.unknown()),
    Failover: FailoverRouterInputStreamDetailsStateSchema,
    MediaConnectFlow: z.record(z.string(), z.unknown()),
    Merge: MergeRouterInputStreamDetailsStateSchema,
  }).partial().optional(),
  Tags: z.array(TagStateSchema).optional(),
  Tier: z.string().optional(),
  TransitEncryption: z.object({
    EncryptionKeyType: z.string(),
    EncryptionKeyConfiguration: z.object({
      SecretsManager: SecretsManagerEncryptionKeyConfigurationStateSchema,
      Automatic: z.record(z.string(), z.unknown()),
    }).partial(),
  }).partial().optional(),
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
    "The Availability Zone where you want to create the router input. This must be a valid Availability Zone for the region specified by regionName, or the current region if no regionName is provided.",
  ).optional(),
  Configuration: z.object({
    DestinationEndpoint: DestinationEndpointRouterInputConfigurationSchema
      .describe(
        "Configuration settings for a router input that is represented by a destination endpoint.",
      ).optional(),
    Standard: StandardRouterInputConfigurationSchema.describe(
      "The configuration settings for a standard router input, including the protocol, protocol-specific configuration, network interface, and availability zone.",
    ).optional(),
    MediaLiveChannel: MediaLiveChannelRouterInputConfigurationSchema.describe(
      "Configuration settings for connecting a router input to a MediaLive channel output. To connect the router input to the MediaLive channel output, provide all three of mediaLiveChannelArn, mediaLivePipelineId, and mediaLiveChannelOutputName. To disconnect it, call the update operation and omit all three fields while keeping this configuration object. You can't change sourceTransitDecryption while the router input is connected to a MediaLive channel output. To change it, first disconnect the router input, then update the decryption.",
    ).optional(),
    Failover: FailoverRouterInputConfigurationSchema.describe(
      "Configuration settings for a failover router input that allows switching between two input sources.",
    ).optional(),
    MediaConnectFlow: MediaConnectFlowRouterInputConfigurationSchema.describe(
      "Configuration settings for connecting a router input to a flow output. To connect the router input to the flow output, provide both flowArn and flowOutputArn. To disconnect it, call the update operation and omit both fields while keeping this configuration object. You can't change sourceTransitDecryption while the router input is connected to a flow output. To change it, first disconnect the router input, then update the decryption.",
    ).optional(),
    Merge: MergeRouterInputConfigurationSchema.describe(
      "Configuration settings for a merge router input that combines two input sources.",
    ).optional(),
  }).describe("The configuration settings for a router input.").optional(),
  ContentQualityAnalysisConfiguration: z.object({
    ContentLevel: ContentQualityAnalysisFeatureConfigurationSchema.describe(
      "Configures the content quality analysis features for the router input.",
    ).optional(),
  }).describe(
    "The content quality analysis configuration for the router input. The content quality analysis feature only monitors the first video stream and the first audio stream it encounters within the router input source.",
  ).optional(),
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
    "The maximum bitrate for the router input.",
  ).optional(),
  Name: z.string().min(1).max(128).describe("The name of the router input.")
    .optional(),
  RegionName: z.string().describe(
    "The Amazon Web Services Region for the router input. Defaults to the current region if not specified.",
  ).optional(),
  RoutingScope: z.enum(["REGIONAL", "GLOBAL"]).optional(),
  Tags: z.array(TagSchema).describe(
    "Key-value pairs that can be used to tag and organize this router input.",
  ).optional(),
  Tier: z.enum(["INPUT_100", "INPUT_50", "INPUT_20", "INPUT_500", "INPUT_250"])
    .optional(),
  TransitEncryption: z.object({
    EncryptionKeyType: z.enum(["SECRETS_MANAGER", "AUTOMATIC"]).optional(),
    EncryptionKeyConfiguration: z.object({
      SecretsManager: SecretsManagerEncryptionKeyConfigurationSchema.describe(
        "The configuration settings for transit encryption using Secrets Manager, including the secret ARN and role ARN.",
      ).optional(),
      Automatic: z.record(z.string(), z.unknown()).describe(
        "Configuration settings for automatic encryption key management, where MediaConnect handles key creation and rotation.",
      ).optional(),
    }).describe(
      "Defines the configuration settings for transit encryption keys.",
    ).optional(),
  }).describe("The transit encryption settings for a router input.").optional(),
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

/** Swamp extension model for MediaConnect RouterInput. Registered at `@swamp/aws/mediaconnect/router-input`. */
export const model = {
  type: "@swamp/aws/mediaconnect/router-input",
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
      toVersion: "2026.07.08.1",
      description: "Added: ContentQualityAnalysisConfiguration",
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
      description: "MediaConnect RouterInput resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a MediaConnect RouterInput",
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
          "AWS::MediaConnect::RouterInput",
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
      description: "Get a MediaConnect RouterInput",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the MediaConnect RouterInput",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::MediaConnect::RouterInput",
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
      description: "Update a MediaConnect RouterInput",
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
          "AWS::MediaConnect::RouterInput",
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
          "AWS::MediaConnect::RouterInput",
          identifier,
          currentState,
          desiredState,
          [
            "Configuration/Standard/NetworkInterfaceArn",
            "Configuration/Merge/NetworkInterfaceArn",
            "Configuration/Failover/NetworkInterfaceArn",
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
      description: "Delete a MediaConnect RouterInput",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the MediaConnect RouterInput",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::MediaConnect::RouterInput",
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
      description: "Sync MediaConnect RouterInput state from AWS",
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
            "AWS::MediaConnect::RouterInput",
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
      description: "List MediaConnect RouterInput resources",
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
          "AWS::MediaConnect::RouterInput",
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
