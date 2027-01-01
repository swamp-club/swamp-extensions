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

// Auto-generated extension model for @swamp/aws/eventsv2/event-source
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any no-control-regex

/**
 * Swamp extension model for EventsV2 EventSource (AWS::EventsV2::EventSource).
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

const OnFailureConfigurationSchema = z.object({
  Arn: z.string().min(1).max(1600).regex(
    new RegExp(
      "^arn:aws(-[a-z0-9]+)*:sqs:[a-z][a-z0-9]*(-[a-z0-9]+)*:[0-9]{12}:[A-Za-z0-9_-]{1,80}$",
    ),
  ).describe(
    "The ARN of the Amazon SQS standard queue that receives events that could not be forwarded. FIFO queues are not supported.",
  ).optional(),
});

const AwsServiceEventsConfigurationSchema = z.object({
  AwsService: z.string().min(1).max(256).regex(
    new RegExp("^aws\\.[a-z0-9\\-]+$"),
  ).describe(
    "A single AWS service source identifier, for example aws.s3. Wildcards and lists are not allowed.",
  ),
  Pattern: z.string().max(3753).describe(
    "A filter pattern, as a JSON string, that defines which events from the specified AWS service are forwarded to the event bus. Do not include source, account, or region as top-level fields. If you do not specify a pattern, all events from the service are forwarded.",
  ).optional(),
  OnFailureConfiguration: OnFailureConfigurationSchema.describe(
    "The destination for events that could not be forwarded.",
  ).optional(),
});

const PartnerEventsConfigurationSchema = z.object({
  PartnerEventSourceArn: z.string().min(1).max(1600).regex(
    new RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12})?:event-source\\/aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
    ),
  ).describe(
    "The ARN of the partner event source to forward. The partner owns the event source, so the ARN's account segment is empty. Changing this property replaces the event source. Because Name and EventBusArn together identify an event source, and the replacement is created before the old resource is deleted, change Name in the same update.",
  ),
  Pattern: z.string().max(3753).describe(
    "A filter pattern, as a JSON string, that defines which events from the specified partner event source are forwarded to the event bus. If you do not specify a pattern, all events from the partner event source are forwarded.",
  ).optional(),
  PartnerBusKmsKeyIdentifier: z.string().max(2048).regex(
    new RegExp("^[a-zA-Z0-9_\\-/:]*$"),
  ).describe(
    "The identifier of the AWS KMS customer managed key for EventBridge to use, if you choose to use a customer managed key to encrypt events on the managed partner event bus. The identifier can be the key Amazon Resource Name (ARN), KeyId, key alias, or key alias ARN. If you do not specify a customer managed key identifier, EventBridge uses an AWS owned key to encrypt events on the event bus.",
  ).optional(),
  OnFailureConfiguration: OnFailureConfigurationSchema.describe(
    "The destination for events that could not be forwarded, covering both the forwarding target and the managed partner event bus.",
  ).optional(),
});

const WebhookStaticTokenAuthConfigurationSchema = z.object({
  TokenHttpHeader: z.string().min(1).max(512).regex(
    new RegExp("^[!#$%&'*+\\-.^_`|~0-9A-Za-z]+$"),
  ).describe(
    "The name of the header that carries the secret, for example X-Webhook-Secret. Must be a valid header name as defined in RFC 7230.",
  ),
  SecretValue: z.string().min(6).max(512).describe(
    "The token the provider sends in the header. If you do not specify a token, Amazon EventBridge generates one. EventBridge stores the token only in AWS Secrets Manager and never returns it. Set on create only: changing this value in a template has no effect. To change the token, call RotateWebhookCredentials. The webhook URL does not change.",
  ).optional(),
});

const WebhookBasicHttpAuthConfigurationSchema = z.object({
  Username: z.string().min(1).max(512).regex(new RegExp("^[^:\\s]+$")).describe(
    "The username. Cannot contain a colon or whitespace. Changing the username requires replacing the event source, which also requires a new Name and gives the event source a new webhook URL. RotateWebhookCredentials cannot change the username.",
  ).optional(),
  Password: z.string().min(6).max(512).describe(
    "The password. Set on create only: changing this value in a template has no effect. To change the password, call RotateWebhookCredentials. The username and the webhook URL do not change.",
  ).optional(),
});

const WebhookHmacAuthConfigurationSchema = z.object({
  Algorithm: z.enum(["SHA256", "SHA1"]).describe(
    "The hash algorithm the provider uses to compute the signature. Valid values: - SHA256 - SHA-256. - SHA1 - SHA-1. Not recommended. Use SHA1 only for interoperability with a provider that cannot sign with SHA-256.",
  ),
  Encoding: z.enum(["HEX", "BASE64"]).describe(
    "How the provider encodes the signature in the header. Valid values: - HEX - Hexadecimal. - BASE64 - Base64.",
  ),
  SignatureHttpHeader: z.string().min(1).max(512).regex(
    new RegExp("^[!#$%&'*+\\-.^_`|~0-9A-Za-z]+$"),
  ).describe(
    "The name of the header that carries the signature, for example X-Hub-Signature-256. When TimestampHttpHeader names the same header, Delimiter, SignaturePrefix and TimestampPrefix are all required.",
  ),
  SignaturePrefix: z.string().min(1).max(64).regex(
    new RegExp("^[\\u0020-\\u007E]+$"),
  ).describe(
    "The text that precedes the signature in the header value, for example sha256=. Required when TimestampHttpHeader is the same header as SignatureHttpHeader.",
  ).optional(),
  Delimiter: z.string().min(1).max(64).regex(new RegExp("^[\\u0020-\\u007E]+$"))
    .describe(
      "The separator between parts of the signature header value, for example a comma for a header value of t=1727816400,v1=, or a space when the header carries several signatures. Required when TimestampHttpHeader is the same header as SignatureHttpHeader.",
    ).optional(),
  TimestampHttpHeader: z.string().min(1).max(512).regex(
    new RegExp("^[!#$%&'*+\\-.^_`|~0-9A-Za-z]+$"),
  ).describe(
    "The name of the header that carries the request timestamp. Required when SignedMessageComposition is TIMESTAMP_DOT_BODY or MESSAGE_ID_DOT_TIMESTAMP_DOT_BODY, or when TimestampToleranceInSeconds is set. When it names the same header as SignatureHttpHeader, Delimiter, SignaturePrefix and TimestampPrefix are all required.",
  ).optional(),
  TimestampPrefix: z.string().min(1).max(64).regex(
    new RegExp("^[\\u0020-\\u007E]+$"),
  ).describe(
    "The text that precedes the timestamp in the header value, for example t=. Required when TimestampHttpHeader is the same header as SignatureHttpHeader.",
  ).optional(),
  TimestampToleranceInSeconds: z.number().int().min(1).max(900).describe(
    "The maximum difference, in seconds, allowed between the request timestamp and the time EventBridge receives the request. Requests outside this window are rejected. If you do not specify a tolerance, EventBridge uses 300 seconds. Requires TimestampHttpHeader.",
  ).optional(),
  MessageIdHttpHeader: z.string().min(1).max(512).regex(
    new RegExp("^[!#$%&'*+\\-.^_`|~0-9A-Za-z]+$"),
  ).describe(
    "The name of the header that carries the message ID. Required when SignedMessageComposition is MESSAGE_ID_DOT_TIMESTAMP_DOT_BODY.",
  ).optional(),
  SignedMessageComposition: z.enum([
    "BODY",
    "TIMESTAMP_DOT_BODY",
    "MESSAGE_ID_DOT_TIMESTAMP_DOT_BODY",
  ]).describe(
    "How the provider assembles the message it signs from the request. Valid values: - BODY - The request body alone. - TIMESTAMP_DOT_BODY - .. Requires TimestampHttpHeader. - MESSAGE_ID_DOT_TIMESTAMP_DOT_BODY - .., as in the Standard Webhooks specification. Requires TimestampHttpHeader and MessageIdHttpHeader.",
  ),
  SecretValue: z.string().min(6).max(512).describe(
    "The signing key shared with the provider. If you do not specify a key, EventBridge generates one. EventBridge stores the key only in AWS Secrets Manager and never returns it. Set on create only: changing this value in a template has no effect. To change the key, call RotateWebhookCredentials. The webhook URL does not change.",
  ).optional(),
  SecretEncoding: z.enum(["RAW", "BASE64"]).describe(
    "How the secret is encoded. RAW uses the secret's characters as the signing key. BASE64 decodes the secret first, as required by providers that issue Base64-encoded signing keys, such as those following the Standard Webhooks specification. If you do not specify an encoding, EventBridge uses RAW. Changing the encoding replaces the event source.",
  ).optional(),
});

const WebhookAuthConfigurationSchema = z.object({
  StaticTokenAuthConfiguration: WebhookStaticTokenAuthConfigurationSchema
    .describe("The provider sends the secret as the value of an HTTP header.")
    .optional(),
  BasicHttpAuthConfiguration: WebhookBasicHttpAuthConfigurationSchema.describe(
    "The provider sends HTTP Basic authentication credentials.",
  ).optional(),
  HmacAuthConfiguration: WebhookHmacAuthConfigurationSchema.describe(
    "The provider signs each request with a hash-based message authentication code (HMAC) of the secret.",
  ).optional(),
});

const WebhookDeduplicationConfigurationSchema = z.object({
  DeduplicationType: z.enum(["CONTENT_BASED"]).describe(
    "How EventBridge detects duplicate events. Valid values: - CONTENT_BASED - Detects duplicates by a hash of the event content.",
  ),
});

const LogConfigurationSchema = z.object({
  Level: z.enum(["OFF", "ERROR", "INFO"]).describe(
    "The minimum level of the log records EventBridge emits. Valid values: - OFF - No log records are emitted. - ERROR - Only error records are emitted. - INFO - Error and informational records are emitted. If you do not specify a level, EventBridge uses OFF.",
  ).optional(),
  IncludePayload: z.enum(["FULL", "ON_ERROR_ONLY"]).describe(
    "Specifies whether the webhook request payload is included in emitted log records. Valid values: - FULL - The payload is included in every emitted record. - ON_ERROR_ONLY - The payload is included only in error records. If you do not specify a value, EventBridge uses ON_ERROR_ONLY.",
  ).optional(),
});

const WebhookEventsConfigurationSchema = z.object({
  AuthConfiguration: WebhookAuthConfigurationSchema.describe(
    "How the provider authenticates its requests. Set exactly one authentication type. You can't change the type after you create the event source.",
  ),
  KmsKeyIdentifier: z.string().max(2048).regex(
    new RegExp("^[a-zA-Z0-9_\\-/:]*$"),
  ).describe(
    "The AWS KMS key that encrypts the event source's secret in AWS Secrets Manager. If you do not specify a key, the secret is encrypted with the AWS managed key aws/secretsmanager. A key you specify must be an enabled customer managed key in your account and Region. Changing the key re-encrypts the secret under the new key. The previous key can still decrypt the stored versions until the credential is next rotated.",
  ).optional(),
  RoleArn: z.string().min(1).max(1600).regex(
    new RegExp("^arn:aws(-[a-z0-9]+)*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$"),
  ).describe(
    "The ARN of the IAM role that Amazon EventBridge assumes to put the webhook's events on the event bus. The role must belong to the calling account.",
  ),
  MetadataHttpHeaders: z.array(
    z.string().min(1).max(128).regex(
      new RegExp("^[!#$%&'*+\\-.^_`|~0-9A-Za-z]+$"),
    ),
  ).describe(
    "The HTTP request headers to add to each event's metadata, up to 20. Header names are case-insensitive and cannot repeat. Amazon EventBridge adds each header under its lowercase name. If you do not specify headers, EventBridge adds none. You cannot list headers that carry credentials or describe the network path, or the header that carries the static token.",
  ).optional(),
  DeduplicationConfiguration: WebhookDeduplicationConfigurationSchema.describe(
    "Deduplicates the event source's events on the event bus. If you do not specify a configuration, EventBridge does not deduplicate events.",
  ).optional(),
  LogConfiguration: LogConfigurationSchema.describe(
    "The log records Amazon EventBridge delivers for the webhook requests this event source receives. If you do not specify a configuration, EventBridge delivers no logs. Logs are delivered to the destinations you configure with Amazon CloudWatch Logs vended log delivery.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(
    new RegExp("^\\S([\\s\\S]*\\S)?(?![\\s\\S])"),
  ).describe(
    "The tag key. Unique per resource; keys are case sensitive. No leading or trailing whitespace (interior whitespace is allowed).",
  ),
  Value: z.string().min(0).max(256).regex(
    new RegExp("^(\\S([\\s\\S]*\\S)?)?(?![\\s\\S])"),
  ).describe(
    "The tag value. May be empty. No leading or trailing whitespace (interior whitespace is allowed).",
  ),
});

const OnFailureConfigurationStateSchema = z.object({
  Arn: z.string(),
}).partial();

const AwsServiceEventsConfigurationStateSchema = z.object({
  AwsService: z.string(),
  Pattern: z.string(),
  OnFailureConfiguration: OnFailureConfigurationStateSchema,
}).partial();

const PartnerEventsConfigurationStateSchema = z.object({
  PartnerEventSourceArn: z.string(),
  Pattern: z.string(),
  PartnerBusKmsKeyIdentifier: z.string(),
  OnFailureConfiguration: OnFailureConfigurationStateSchema,
}).partial();

const WebhookStaticTokenAuthConfigurationStateSchema = z.object({
  TokenHttpHeader: z.string(),
  SecretValue: z.string(),
}).partial();

const WebhookBasicHttpAuthConfigurationStateSchema = z.object({
  Username: z.string(),
  Password: z.string(),
}).partial();

const WebhookHmacAuthConfigurationStateSchema = z.object({
  Algorithm: z.string(),
  Encoding: z.string(),
  SignatureHttpHeader: z.string(),
  SignaturePrefix: z.string(),
  Delimiter: z.string(),
  TimestampHttpHeader: z.string(),
  TimestampPrefix: z.string(),
  TimestampToleranceInSeconds: z.number(),
  MessageIdHttpHeader: z.string(),
  SignedMessageComposition: z.string(),
  SecretValue: z.string(),
  SecretEncoding: z.string(),
}).partial();

const WebhookAuthConfigurationStateSchema = z.object({
  StaticTokenAuthConfiguration: WebhookStaticTokenAuthConfigurationStateSchema,
  BasicHttpAuthConfiguration: WebhookBasicHttpAuthConfigurationStateSchema,
  HmacAuthConfiguration: WebhookHmacAuthConfigurationStateSchema,
}).partial();

const WebhookDeduplicationConfigurationStateSchema = z.object({
  DeduplicationType: z.string(),
}).partial();

const LogConfigurationStateSchema = z.object({
  Level: z.string(),
  IncludePayload: z.string(),
}).partial();

const WebhookEventsConfigurationStateSchema = z.object({
  AuthConfiguration: WebhookAuthConfigurationStateSchema,
  KmsKeyIdentifier: z.string(),
  RoleArn: z.string(),
  MetadataHttpHeaders: z.array(z.string()),
  DeduplicationConfiguration: WebhookDeduplicationConfigurationStateSchema,
  LogConfiguration: LogConfigurationStateSchema,
}).partial();

const WebhookDetailsStateSchema = z.object({
  WebhookUrl: z.string(),
  SecretArn: z.string(),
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
  Name: z.string().min(1).max(256).regex(
    new RegExp("^(?!aws\\.)[A-Za-z0-9][\\.\\-_A-Za-z0-9]*$"),
  ).describe(
    "The name of the event source. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'. Names cannot begin with the reserved aws. prefix.",
  ).optional(),
  EventBusArn: z.string().min(1).max(1011).regex(
    new RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):event-busv2\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
    ),
  ).describe("The ARN of the custom event bus the event source forwards onto.")
    .optional(),
  Configuration: z.object({
    AwsServiceEventsConfiguration: AwsServiceEventsConfigurationSchema.describe(
      "Configuration for forwarding a single AWS service's events.",
    ).optional(),
    PartnerEventsConfiguration: PartnerEventsConfigurationSchema.describe(
      "Configuration for forwarding a partner event source's events.",
    ).optional(),
    WebhookEventsConfiguration: WebhookEventsConfigurationSchema.describe(
      "Configuration for receiving events that an external provider sends to a webhook URL.",
    ).optional(),
  }).describe(
    "The event source configuration. Specify exactly one of AwsServiceEventsConfiguration, PartnerEventsConfiguration or WebhookEventsConfiguration.",
  ).optional(),
  Description: z.string().max(512).regex(
    new RegExp("^[^\\u0000-\\u001F\\u007F-\\u009F\\u2028\\u2029]*(?![\\s\\S])"),
  ).describe(
    "A description of the event source. Control characters and Unicode line separators are not allowed.",
  ).optional(),
  Tags: z.array(TagSchema).describe("The tags assigned to the event source.")
    .optional(),
});

const StateSchema = z.object({
  EventSourceArn: z.string(),
  Name: z.string().optional(),
  EventBusArn: z.string().optional(),
  Configuration: z.object({
    AwsServiceEventsConfiguration: AwsServiceEventsConfigurationStateSchema,
    PartnerEventsConfiguration: PartnerEventsConfigurationStateSchema,
    WebhookEventsConfiguration: WebhookEventsConfigurationStateSchema,
  }).partial().optional(),
  Details: z.object({
    WebhookDetails: WebhookDetailsStateSchema,
  }).partial().optional(),
  Description: z.string().optional(),
  State: z.string().optional(),
  Revoked: z.boolean().optional(),
  CreationTime: z.string().optional(),
  LastModifiedTime: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(1).max(256).regex(
    new RegExp("^(?!aws\\.)[A-Za-z0-9][\\.\\-_A-Za-z0-9]*$"),
  ).describe(
    "The name of the event source. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'. Names cannot begin with the reserved aws. prefix.",
  ).optional(),
  EventBusArn: z.string().min(1).max(1011).regex(
    new RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):event-busv2\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
    ),
  ).describe("The ARN of the custom event bus the event source forwards onto.")
    .optional(),
  Configuration: z.object({
    AwsServiceEventsConfiguration: AwsServiceEventsConfigurationSchema.describe(
      "Configuration for forwarding a single AWS service's events.",
    ).optional(),
    PartnerEventsConfiguration: PartnerEventsConfigurationSchema.describe(
      "Configuration for forwarding a partner event source's events.",
    ).optional(),
    WebhookEventsConfiguration: WebhookEventsConfigurationSchema.describe(
      "Configuration for receiving events that an external provider sends to a webhook URL.",
    ).optional(),
  }).describe(
    "The event source configuration. Specify exactly one of AwsServiceEventsConfiguration, PartnerEventsConfiguration or WebhookEventsConfiguration.",
  ).optional(),
  Description: z.string().max(512).regex(
    new RegExp("^[^\\u0000-\\u001F\\u007F-\\u009F\\u2028\\u2029]*(?![\\s\\S])"),
  ).describe(
    "A description of the event source. Control characters and Unicode line separators are not allowed.",
  ).optional(),
  Tags: z.array(TagSchema).describe("The tags assigned to the event source.")
    .optional(),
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

/** Swamp extension model for EventsV2 EventSource. Registered at `@swamp/aws/eventsv2/event-source`. */
export const model = {
  type: "@swamp/aws/eventsv2/event-source",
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
      toVersion: "2026.11.23.1",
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
      description: "EventsV2 EventSource resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a EventsV2 EventSource",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["Configuration", "EventBusArn", "Name"].filter((k) =>
          g[k] === undefined
        );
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
          "AWS::EventsV2::EventSource",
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
      description: "Get a EventsV2 EventSource",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the EventsV2 EventSource",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::EventsV2::EventSource",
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
      description: "Update a EventsV2 EventSource",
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
        const identifier = existing.EventSourceArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::EventsV2::EventSource",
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
          "AWS::EventsV2::EventSource",
          identifier,
          currentState,
          desiredState,
          [
            "Name",
            "EventBusArn",
            "Configuration/PartnerEventsConfiguration/PartnerEventSourceArn",
            "Configuration/WebhookEventsConfiguration/AuthConfiguration/BasicHttpAuthConfiguration/Username",
            "Configuration/WebhookEventsConfiguration/AuthConfiguration/HmacAuthConfiguration/SecretEncoding",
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
      description: "Delete a EventsV2 EventSource",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the EventsV2 EventSource",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::EventsV2::EventSource",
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
          {
            "primary": ["EventSourceArn"],
            "additional": [["Name", "EventBusArn"]],
          },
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
      description: "Sync EventsV2 EventSource state from AWS",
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
        const identifier = existing.EventSourceArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::EventsV2::EventSource",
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
      description: "List EventsV2 EventSource resources",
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
          "AWS::EventsV2::EventSource",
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
            (item.properties?.EventSourceArn?.toString() ?? item.identifier)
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
