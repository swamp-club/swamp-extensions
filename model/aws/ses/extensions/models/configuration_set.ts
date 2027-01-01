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

// Auto-generated extension model for @swamp/aws/ses/configuration-set
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for SES ConfigurationSet (AWS::SES::ConfigurationSet).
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

const MessageThreadingSchema = z.object({
  Status: z.enum(["ENABLED", "DISABLED"]).describe(
    "Specifies whether message threading is enabled for the configuration set.",
  ),
  ReplyToDisplayName: z.string().max(64).regex(new RegExp('^[^\\r\\n"\\\\]*$'))
    .describe("The display name of the Reply-To address.").optional(),
  ReplyToLocalPartPrefix: z.string().max(16).regex(
    new RegExp("^([A-Za-z0-9]([A-Za-z0-9_-]*[A-Za-z0-9])?)?$"),
  ).describe(
    "The prefix of the local part of the Reply-To address. It must start and end with a letter or digit.",
  ).optional(),
  ReplyRuleSetArn: z.string().min(20).max(1011).regex(
    new RegExp(
      "^arn:(aws|aws-[a-z-]+):ses:[a-z]{2,4}-[a-z-]+-[0-9]:[0-9]{1,20}:mailmanager-rule-set/rs-[a-z0-9]{24,62}$",
    ),
  ).describe(
    "The ARN of the Mail Manager rule set that processes the replies. This value is required when Status is ENABLED.",
  ).optional(),
});

const DashboardOptionsSchema = z.object({
  EngagementMetrics: z.string().regex(new RegExp("ENABLED|DISABLED")).describe(
    "Whether emails sent with this configuration set have engagement tracking enabled.",
  ),
});

const GuardianOptionsSchema = z.object({
  OptimizedSharedDelivery: z.string().regex(new RegExp("ENABLED|DISABLED"))
    .describe(
      "Whether emails sent with this configuration set have optimized delivery algorithm enabled.",
    ),
});

const ListManagementOptionsSchema = z.object({
  ContactListName: z.string().regex(new RegExp("^[a-zA-Z0-9_-]{1,64}$"))
    .describe("The name of the contact list."),
  TopicName: z.string().regex(new RegExp("^[a-zA-Z0-9_-]{1,64}$")).describe(
    "The name of the topic.",
  ).optional(),
});

const TagSchema = z.object({
  Value: z.string().min(0).max(256),
  Key: z.string().min(1).max(128),
});

const MessageThreadingStateSchema = z.object({
  Status: z.string(),
  ReplyToDisplayName: z.string(),
  ReplyToLocalPartPrefix: z.string(),
  ReplyRuleSetArn: z.string(),
}).partial();

const DashboardOptionsStateSchema = z.object({
  EngagementMetrics: z.string(),
}).partial();

const GuardianOptionsStateSchema = z.object({
  OptimizedSharedDelivery: z.string(),
}).partial();

const ListManagementOptionsStateSchema = z.object({
  ContactListName: z.string(),
  TopicName: z.string(),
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
  SendingOptions: z.object({
    SendingEnabled: z.boolean().optional(),
  }).describe(
    "An object that defines whether or not Amazon SES can send email that you send using the configuration set.",
  ).optional(),
  SuppressionOptions: z.object({
    SuppressedReasons: z.array(z.string().regex(new RegExp("BOUNCE|COMPLAINT")))
      .describe(
        "A list that contains the reasons that email addresses are automatically added to the suppression list for your account.",
      ).optional(),
    ValidationOptions: z.object({
      ConditionThreshold: z.object({
        OverallConfidenceThreshold: z.object({
          ConfidenceVerdictThreshold: z.string().regex(
            new RegExp("MEDIUM|HIGH|MANAGED"),
          ).describe("The confidence verdict threshold level."),
        }).describe("The overall confidence threshold settings.").optional(),
        ConditionThresholdEnabled: z.string().regex(
          new RegExp("ENABLED|DISABLED"),
        ).describe("Whether the condition threshold is enabled or disabled."),
      }).describe(
        "The condition threshold settings for suppression validation.",
      ),
    }).describe(
      "An object that contains information about the validation options for your account.",
    ).optional(),
  }).describe(
    "An object that contains information about the suppression list preferences for your account.",
  ).optional(),
  TrackingOptions: z.object({
    HttpsPolicy: z.string().regex(
      new RegExp("REQUIRE|REQUIRE_OPEN_ONLY|OPTIONAL"),
    ).describe("The https policy to use for tracking open and click events.")
      .optional(),
    CustomRedirectDomain: z.string().describe(
      "The domain to use for tracking open and click events.",
    ).optional(),
    MessageThreading: MessageThreadingSchema.describe(
      "An object that defines the message threading options for emails that you send using the configuration set. When message threading is enabled, replies from your recipients go to the Mail Manager rule set that you specify.",
    ).optional(),
  }).describe(
    "An object that defines the open and click tracking options for emails that you send using the configuration set.",
  ).optional(),
  ReputationOptions: z.object({
    ReputationMetricsEnabled: z.boolean().describe(
      "If true, tracking of reputation metrics is enabled for the configuration set. If false, tracking of reputation metrics is disabled for the configuration set.",
    ).optional(),
  }).describe(
    "An object that defines whether or not Amazon SES collects reputation metrics for the emails that you send that use the configuration set.",
  ).optional(),
  VdmOptions: z.object({
    DashboardOptions: DashboardOptionsSchema.describe(
      "Preferences regarding the Dashboard feature.",
    ).optional(),
    GuardianOptions: GuardianOptionsSchema.describe(
      "Preferences regarding the Guardian feature.",
    ).optional(),
  }).describe(
    "An object that contains Virtual Deliverability Manager (VDM) settings for this configuration set.",
  ).optional(),
  ArchivingOptions: z.object({
    ArchiveArn: z.string().describe(
      "The ARN of the MailManager archive to associate with the configuration set.",
    ).optional(),
  }).describe(
    "An object that defines a MailManager archive that is used to preserve emails that you send using the configuration set.",
  ).optional(),
  ContactListOptions: z.object({
    ListManagementOptions: ListManagementOptionsSchema.describe(
      "The contact list, and optionally the topic, to apply to emails that you send using the configuration set.",
    ),
  }).describe(
    "The contact list, and optionally the topic, that Amazon SES applies to emails that you send using the configuration set. To stop applying a contact list, remove this property. While a configuration set uses a contact list or topic, you can't delete that list or remove that topic from it.",
  ).optional(),
  DeliveryOptions: z.object({
    MaxDeliverySeconds: z.number().min(300).max(50400).describe(
      "Specifies the maximum time until which SES will retry sending emails",
    ).optional(),
    SendingPoolName: z.string().describe(
      "The name of the dedicated IP pool to associate with the configuration set.",
    ).optional(),
    TlsPolicy: z.string().regex(new RegExp("REQUIRE|OPTIONAL")).describe(
      "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is Require, messages are only delivered if a TLS connection can be established. If the value is Optional, messages can be delivered in plain text if a TLS connection can't be established.",
    ).optional(),
  }).describe(
    "An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags (keys and values) associated with the contact list.",
  ).optional(),
  Name: z.string().regex(new RegExp("^[a-zA-Z0-9_-]{1,64}$")).describe(
    "The name of the configuration set.",
  ).optional(),
});

const StateSchema = z.object({
  SendingOptions: z.object({
    SendingEnabled: z.boolean(),
  }).partial().optional(),
  SuppressionOptions: z.object({
    SuppressedReasons: z.array(z.string()),
    ValidationOptions: z.object({
      ConditionThreshold: z.object({
        OverallConfidenceThreshold: z.object({
          ConfidenceVerdictThreshold: z.string(),
        }).partial(),
        ConditionThresholdEnabled: z.string(),
      }).partial(),
    }).partial(),
  }).partial().optional(),
  TrackingOptions: z.object({
    HttpsPolicy: z.string(),
    CustomRedirectDomain: z.string(),
    MessageThreading: MessageThreadingStateSchema,
  }).partial().optional(),
  ReputationOptions: z.object({
    ReputationMetricsEnabled: z.boolean(),
  }).partial().optional(),
  VdmOptions: z.object({
    DashboardOptions: DashboardOptionsStateSchema,
    GuardianOptions: GuardianOptionsStateSchema,
  }).partial().optional(),
  ArchivingOptions: z.object({
    ArchiveArn: z.string(),
  }).partial().optional(),
  ContactListOptions: z.object({
    ListManagementOptions: ListManagementOptionsStateSchema,
  }).partial().optional(),
  DeliveryOptions: z.object({
    MaxDeliverySeconds: z.number(),
    SendingPoolName: z.string(),
    TlsPolicy: z.string(),
  }).partial().optional(),
  Tags: z.array(TagStateSchema).optional(),
  Name: z.string(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  SendingOptions: z.object({
    SendingEnabled: z.boolean().optional(),
  }).describe(
    "An object that defines whether or not Amazon SES can send email that you send using the configuration set.",
  ).optional(),
  SuppressionOptions: z.object({
    SuppressedReasons: z.array(z.string().regex(new RegExp("BOUNCE|COMPLAINT")))
      .describe(
        "A list that contains the reasons that email addresses are automatically added to the suppression list for your account.",
      ).optional(),
    ValidationOptions: z.object({
      ConditionThreshold: z.object({
        OverallConfidenceThreshold: z.object({
          ConfidenceVerdictThreshold: z.string().regex(
            new RegExp("MEDIUM|HIGH|MANAGED"),
          ).describe("The confidence verdict threshold level.").optional(),
        }).describe("The overall confidence threshold settings.").optional(),
        ConditionThresholdEnabled: z.string().regex(
          new RegExp("ENABLED|DISABLED"),
        ).describe("Whether the condition threshold is enabled or disabled.")
          .optional(),
      }).describe(
        "The condition threshold settings for suppression validation.",
      ).optional(),
    }).describe(
      "An object that contains information about the validation options for your account.",
    ).optional(),
  }).describe(
    "An object that contains information about the suppression list preferences for your account.",
  ).optional(),
  TrackingOptions: z.object({
    HttpsPolicy: z.string().regex(
      new RegExp("REQUIRE|REQUIRE_OPEN_ONLY|OPTIONAL"),
    ).describe("The https policy to use for tracking open and click events.")
      .optional(),
    CustomRedirectDomain: z.string().describe(
      "The domain to use for tracking open and click events.",
    ).optional(),
    MessageThreading: MessageThreadingSchema.describe(
      "An object that defines the message threading options for emails that you send using the configuration set. When message threading is enabled, replies from your recipients go to the Mail Manager rule set that you specify.",
    ).optional(),
  }).describe(
    "An object that defines the open and click tracking options for emails that you send using the configuration set.",
  ).optional(),
  ReputationOptions: z.object({
    ReputationMetricsEnabled: z.boolean().describe(
      "If true, tracking of reputation metrics is enabled for the configuration set. If false, tracking of reputation metrics is disabled for the configuration set.",
    ).optional(),
  }).describe(
    "An object that defines whether or not Amazon SES collects reputation metrics for the emails that you send that use the configuration set.",
  ).optional(),
  VdmOptions: z.object({
    DashboardOptions: DashboardOptionsSchema.describe(
      "Preferences regarding the Dashboard feature.",
    ).optional(),
    GuardianOptions: GuardianOptionsSchema.describe(
      "Preferences regarding the Guardian feature.",
    ).optional(),
  }).describe(
    "An object that contains Virtual Deliverability Manager (VDM) settings for this configuration set.",
  ).optional(),
  ArchivingOptions: z.object({
    ArchiveArn: z.string().describe(
      "The ARN of the MailManager archive to associate with the configuration set.",
    ).optional(),
  }).describe(
    "An object that defines a MailManager archive that is used to preserve emails that you send using the configuration set.",
  ).optional(),
  ContactListOptions: z.object({
    ListManagementOptions: ListManagementOptionsSchema.describe(
      "The contact list, and optionally the topic, to apply to emails that you send using the configuration set.",
    ).optional(),
  }).describe(
    "The contact list, and optionally the topic, that Amazon SES applies to emails that you send using the configuration set. To stop applying a contact list, remove this property. While a configuration set uses a contact list or topic, you can't delete that list or remove that topic from it.",
  ).optional(),
  DeliveryOptions: z.object({
    MaxDeliverySeconds: z.number().min(300).max(50400).describe(
      "Specifies the maximum time until which SES will retry sending emails",
    ).optional(),
    SendingPoolName: z.string().describe(
      "The name of the dedicated IP pool to associate with the configuration set.",
    ).optional(),
    TlsPolicy: z.string().regex(new RegExp("REQUIRE|OPTIONAL")).describe(
      "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is Require, messages are only delivered if a TLS connection can be established. If the value is Optional, messages can be delivered in plain text if a TLS connection can't be established.",
    ).optional(),
  }).describe(
    "An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags (keys and values) associated with the contact list.",
  ).optional(),
  Name: z.string().regex(new RegExp("^[a-zA-Z0-9_-]{1,64}$")).describe(
    "The name of the configuration set.",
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

/** Swamp extension model for SES ConfigurationSet. Registered at `@swamp/aws/ses/configuration-set`. */
export const model = {
  type: "@swamp/aws/ses/configuration-set",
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
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.29.1",
      description: "Added: ContactListOptions",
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
      description: "SES ConfigurationSet resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a SES ConfigurationSet",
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
          "AWS::SES::ConfigurationSet",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName = ((result.Name ?? g.Name)?.toString() ?? "current")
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
      description: "Get a SES ConfigurationSet",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the SES ConfigurationSet",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::SES::ConfigurationSet",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.Name ?? context.globalArgs.Name)?.toString() ??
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
      description: "Update a SES ConfigurationSet",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.Name?.toString() ?? "current").replace(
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
        const identifier = existing.Name?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::SES::ConfigurationSet",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::SES::ConfigurationSet",
          identifier,
          currentState,
          desiredState,
          ["Name"],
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
      description: "Delete a SES ConfigurationSet",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the SES ConfigurationSet",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::SES::ConfigurationSet",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.Name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(
          context,
          { "primary": ["Name"] },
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
      description: "Sync SES ConfigurationSet state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.Name?.toString() ?? "current").replace(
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
        const identifier = existing.Name?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::SES::ConfigurationSet",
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
      description: "List SES ConfigurationSet resources",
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
          "AWS::SES::ConfigurationSet",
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
            (item.properties?.Name?.toString() ?? item.identifier).replace(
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
