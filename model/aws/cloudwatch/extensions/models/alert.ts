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

// Auto-generated extension model for @swamp/aws/cloudwatch/alert
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for CloudWatch Alert (AWS::CloudWatch::Alert).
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

const QuerySchema = z.object({
  Language: z.enum(["SQL", "PROMQL"]).describe(
    "The query language. Valid values: SQL, PROMQL.",
  ),
  Expression: z.string().min(1).max(10000).describe(
    "The query expression. For PromQL, the series value is returned in a field named value.",
  ),
});

const ConditionSchema = z.object({
  ThresholdMode: z.enum(["COUNT_OF_RESULTS", "FIELD_VALUE"]).describe(
    "How the threshold is applied. COUNT_OF_RESULTS compares the number of rows the query returns. FIELD_VALUE compares the value of ThresholdField in each result row; each row is tracked separately.",
  ).optional(),
  ThresholdField: z.string().max(256).describe(
    "The result field to compare against the threshold. Required when ThresholdMode is FIELD_VALUE.",
  ).optional(),
  Comparator: z.enum(["GT", "LT", "GTE", "LTE"]).describe(
    "The comparison operator. Valid values: GT, GTE, LT, LTE (greater than, greater than or equal to, less than, less than or equal to).",
  ).optional(),
  WarningThreshold: z.number().describe(
    "The value at which the alert enters the WARNING state.",
  ).optional(),
  CriticalThreshold: z.number().describe(
    "The value at which the alert enters the CRITICAL state.",
  ).optional(),
});

const EvaluationSchema = z.object({
  IntervalSeconds: z.number().int().describe(
    "The time between evaluations, in seconds. Valid values: 30, 60, 120, 300, 600, 900, 1800, 3600.",
  ),
  PendingDurationSeconds: z.number().int().describe(
    "How long a threshold breach must last before the alert changes state, in seconds. Must be a multiple of IntervalSeconds. 0 changes state immediately.",
  ).optional(),
  RecoveryDurationSeconds: z.number().int().describe(
    "How long the result must stay within its thresholds before the alert returns to OK, in seconds. Must be a multiple of IntervalSeconds. 0 returns to OK immediately.",
  ).optional(),
});

const NoDataSchema = z.object({
  TreatAs: z.enum(["OK", "WARNING", "CRITICAL", "NODATA"]).describe(
    "The state to report when an evaluation returns no data. Valid values: OK, WARNING, CRITICAL, NODATA.",
  ),
});

const TelemetryRuleSchema = z.object({
  Query: QuerySchema.describe(
    "The query the alert runs, and the language it is written in.",
  ),
  Condition: ConditionSchema.describe(
    "The thresholds that set the alert's state. Specify at least one of WarningThreshold and CriticalThreshold.",
  ),
  Evaluation: EvaluationSchema.describe(
    "How often the alert is evaluated, and how long a change must last before the state changes.",
  ),
  NoData: NoDataSchema.describe(
    "How the alert behaves when an evaluation returns no data. If omitted, the alert reports NODATA.",
  ).optional(),
});

const SloBurnRateConditionSchema = z.object({
  WindowMinutes: z.number().int().min(5).max(10080).describe(
    "The burn-rate window, in minutes. A multiple of 5, from 5 through 10080 (7 days). WindowMinutes x 60 must be at least Evaluation IntervalSeconds.",
  ),
  ShortWindowMinutes: z.number().int().min(5).max(10080).describe(
    "The short window of a pair, in minutes. A multiple of 5, from 5 through 10080, and shorter than WindowMinutes. Omit for a single window. Recommended pairs: 60/5, 360/30, 1440/60 and 4320/360.",
  ).optional(),
  WarningThreshold: z.number().describe(
    "The alert is WARNING when the burn rate reaches this multiple of the sustainable rate. Greater than 0.",
  ).optional(),
  CriticalThreshold: z.number().describe(
    "The alert is CRITICAL when the burn rate reaches this multiple of the sustainable rate. Greater than 0, and greater than WarningThreshold when both are set.",
  ).optional(),
});

const SloErrorBudgetConditionSchema = z.object({
  WarningThreshold: z.number().max(1).describe(
    "The alert is WARNING when the used share reaches this value. Greater than 0, at most 1.",
  ).optional(),
  CriticalThreshold: z.number().max(1).describe(
    "The alert is CRITICAL when the used share reaches this value. Greater than 0, at most 1, and greater than WarningThreshold when both are set.",
  ).optional(),
});

const SloAlertConditionSchema = z.object({
  BurnRate: SloBurnRateConditionSchema.describe(
    "A burn-rate condition. With one window, the burn rate over WindowMinutes is compared with the thresholds. With ShortWindowMinutes as well, the lower of the two burn rates is compared, so the alert changes state only when both windows breach. Specify at least one of WarningThreshold and CriticalThreshold. Each is breached at or above its value.",
  ).optional(),
  ErrorBudget: SloErrorBudgetConditionSchema.describe(
    "An error-budget condition on the share of the error budget used over the SLO's window, from 0 to 1. Specify at least one of WarningThreshold and CriticalThreshold. Each is breached at or above its value. A CriticalThreshold of 1 is breached when the SLO misses its target.",
  ).optional(),
});

const SloEvaluationSchema = z.object({
  IntervalSeconds: z.number().int().describe(
    "The time between evaluations, in seconds. Valid values: 60, 120, 300, 600, 900, 1800, 3600.",
  ),
  PendingDurationSeconds: z.number().int().describe(
    "How long a threshold breach must last before the alert changes state, in seconds. Must be a multiple of IntervalSeconds. 0 changes state immediately.",
  ).optional(),
  RecoveryDurationSeconds: z.number().int().describe(
    "How long the result must stay within its thresholds before the alert returns to OK, in seconds. Must be a multiple of IntervalSeconds. 0 returns to OK immediately.",
  ).optional(),
});

const SloRuleSchema = z.object({
  SloId: z.string().min(32).max(32).regex(new RegExp("^[0-9a-f]{32}$"))
    .describe("The ID of the SLO. It must be in the same space as the alert."),
  Condition: SloAlertConditionSchema.describe(
    "What changes the alert's state. Specify exactly one of BurnRate and ErrorBudget.",
  ),
  Evaluation: SloEvaluationSchema.describe(
    "How often the alert is evaluated, and how long a change must last before the state changes.",
  ),
  NoData: NoDataSchema.describe(
    "How the alert behaves when an evaluation returns no data. If omitted, the alert reports NODATA.",
  ).optional(),
});

const TriggerSchema = z.object({
  StateValues: z.array(z.enum(["OK", "WARNING", "CRITICAL", "NODATA"]))
    .describe(
      "The alert states that trigger this rule. A notification is sent when the alert enters any listed state. If omitted or empty, every state triggers the rule.",
    ).optional(),
});

const TargetSchema = z.object({
  Type: z.enum(["sns", "slack", "pagerduty", "investigation"]).describe(
    "The target type. Valid values: sns, slack, pagerduty, investigation.",
  ),
  Arn: z.string().min(1).max(1024).regex(new RegExp("^arn:.+$")).describe(
    "The ARN of the target. For sns, the ARN of the Amazon SNS topic. For slack and pagerduty, the ARN of a CloudWatch Omni integration. For investigation, the ARN of an external agent integration in the same account and Region; the rule's StateValues must list one or more of WARNING, CRITICAL and NODATA.",
  ),
  Metadata: z.record(z.string(), z.string().max(1024)).describe(
    "Settings specific to the target, as key-value pairs (up to 20). The keys depend on the integration type. Not used for sns and investigation targets.",
  ).optional(),
});

const NotificationRuleSchema = z.object({
  Trigger: TriggerSchema.describe(
    "The alert states that trigger the notification rule.",
  ),
  Target: TargetSchema.describe("Where the notification is sent."),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe("The key name of the tag."),
  Value: z.string().min(0).max(256).describe("The value for the tag."),
});

const QueryStateSchema = z.object({
  Language: z.string(),
  Expression: z.string(),
}).partial();

const ConditionStateSchema = z.object({
  ThresholdMode: z.string(),
  ThresholdField: z.string(),
  Comparator: z.string(),
  WarningThreshold: z.number(),
  CriticalThreshold: z.number(),
}).partial();

const EvaluationStateSchema = z.object({
  IntervalSeconds: z.number(),
  PendingDurationSeconds: z.number(),
  RecoveryDurationSeconds: z.number(),
}).partial();

const NoDataStateSchema = z.object({
  TreatAs: z.string(),
}).partial();

const TelemetryRuleStateSchema = z.object({
  Query: QueryStateSchema,
  Condition: ConditionStateSchema,
  Evaluation: EvaluationStateSchema,
  NoData: NoDataStateSchema,
}).partial();

const SloBurnRateConditionStateSchema = z.object({
  WindowMinutes: z.number(),
  ShortWindowMinutes: z.number(),
  WarningThreshold: z.number(),
  CriticalThreshold: z.number(),
}).partial();

const SloErrorBudgetConditionStateSchema = z.object({
  WarningThreshold: z.number(),
  CriticalThreshold: z.number(),
}).partial();

const SloAlertConditionStateSchema = z.object({
  BurnRate: SloBurnRateConditionStateSchema,
  ErrorBudget: SloErrorBudgetConditionStateSchema,
}).partial();

const SloEvaluationStateSchema = z.object({
  IntervalSeconds: z.number(),
  PendingDurationSeconds: z.number(),
  RecoveryDurationSeconds: z.number(),
}).partial();

const SloRuleStateSchema = z.object({
  SloId: z.string(),
  Condition: SloAlertConditionStateSchema,
  Evaluation: SloEvaluationStateSchema,
  NoData: NoDataStateSchema,
}).partial();

const TriggerStateSchema = z.object({
  StateValues: z.array(z.string()),
}).partial();

const TargetStateSchema = z.object({
  Type: z.string(),
  Arn: z.string(),
  Metadata: z.record(z.string(), z.unknown()),
}).partial();

const NotificationRuleStateSchema = z.object({
  Trigger: TriggerStateSchema,
  Target: TargetStateSchema,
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
  SpaceId: z.string().regex(
    new RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    ),
  ).describe(
    "The ID of the space to create the alert in. Changing this value replaces the alert.",
  ).optional(),
  ProfileId: z.string().min(1).max(64).regex(new RegExp("^[a-zA-Z0-9_-]+$"))
    .describe(
      "The ID of the access profile the alert uses to run its query and send notifications.",
    ).optional(),
  Name: z.string().min(1).max(256).regex(new RegExp("^[a-zA-Z0-9_.@~()-]+$"))
    .describe(
      "The display name of the alert. Names don't need to be unique within a space; the alert is identified by AlertId.",
    ).optional(),
  Description: z.string().max(1024).describe("A description of the alert.")
    .optional(),
  Rule: z.object({
    TelemetryRule: TelemetryRuleSchema.describe(
      "A rule that queries telemetry, evaluates the result against a condition, and sets how missing data is handled.",
    ).optional(),
    SloRule: SloRuleSchema.describe(
      "A rule on the burn rate or the error budget of a service level objective (SLO) in the same space as the alert.",
    ).optional(),
  }).describe(
    "The rule that defines how the alert is evaluated. Specify exactly one of TelemetryRule and SloRule. An alert cannot change from one to the other: an update that does so fails. To change the kind, give the alert a new logical ID, so that CloudFormation creates a new alert and deletes the old one.",
  ).optional(),
  NotificationsEnabled: z.boolean().describe(
    "Whether the alert sends notifications. When false, the alert is still evaluated and records its state, but sends nothing. Defaults to true.",
  ).optional(),
  NotificationRules: z.array(NotificationRuleSchema).describe(
    "The notification rules that determine when and where notifications are sent.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource.",
  ).optional(),
});

const StateSchema = z.object({
  SpaceId: z.string(),
  ProfileId: z.string().optional(),
  Name: z.string().optional(),
  Description: z.string().optional(),
  Rule: z.object({
    TelemetryRule: TelemetryRuleStateSchema,
    SloRule: SloRuleStateSchema,
  }).partial().optional(),
  NotificationsEnabled: z.boolean().optional(),
  NotificationRules: z.array(NotificationRuleStateSchema).optional(),
  AccountId: z.string().optional(),
  CreatedAt: z.string().optional(),
  UpdatedAt: z.string().optional(),
  AlertId: z.string(),
  Arn: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  SpaceId: z.string().regex(
    new RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    ),
  ).describe(
    "The ID of the space to create the alert in. Changing this value replaces the alert.",
  ).optional(),
  ProfileId: z.string().min(1).max(64).regex(new RegExp("^[a-zA-Z0-9_-]+$"))
    .describe(
      "The ID of the access profile the alert uses to run its query and send notifications.",
    ).optional(),
  Name: z.string().min(1).max(256).regex(new RegExp("^[a-zA-Z0-9_.@~()-]+$"))
    .describe(
      "The display name of the alert. Names don't need to be unique within a space; the alert is identified by AlertId.",
    ).optional(),
  Description: z.string().max(1024).describe("A description of the alert.")
    .optional(),
  Rule: z.object({
    TelemetryRule: TelemetryRuleSchema.describe(
      "A rule that queries telemetry, evaluates the result against a condition, and sets how missing data is handled.",
    ).optional(),
    SloRule: SloRuleSchema.describe(
      "A rule on the burn rate or the error budget of a service level objective (SLO) in the same space as the alert.",
    ).optional(),
  }).describe(
    "The rule that defines how the alert is evaluated. Specify exactly one of TelemetryRule and SloRule. An alert cannot change from one to the other: an update that does so fails. To change the kind, give the alert a new logical ID, so that CloudFormation creates a new alert and deletes the old one.",
  ).optional(),
  NotificationsEnabled: z.boolean().describe(
    "Whether the alert sends notifications. When false, the alert is still evaluated and records its state, but sends nothing. Defaults to true.",
  ).optional(),
  NotificationRules: z.array(NotificationRuleSchema).describe(
    "The notification rules that determine when and where notifications are sent.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource.",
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

/** Swamp extension model for CloudWatch Alert. Registered at `@swamp/aws/cloudwatch/alert`. */
export const model = {
  type: "@swamp/aws/cloudwatch/alert",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.11.27.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.03.1",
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
      description: "CloudWatch Alert resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a CloudWatch Alert",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["Name", "ProfileId", "Rule", "SpaceId"].filter((k) =>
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
          "AWS::CloudWatch::Alert",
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
      description: "Get a CloudWatch Alert",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the CloudWatch Alert",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::CloudWatch::Alert",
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
      description: "Update a CloudWatch Alert",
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
        const idParts = [
          existing.SpaceId?.toString(),
          existing.AlertId?.toString(),
        ];
        if (idParts.some((p) => !p)) {
          throw new Error(
            "Missing primary identifier fields in existing state",
          );
        }
        const identifier = idParts.join("|");
        const currentState = await readResource(
          "AWS::CloudWatch::Alert",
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
          "AWS::CloudWatch::Alert",
          identifier,
          currentState,
          desiredState,
          ["SpaceId"],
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
      description: "Delete a CloudWatch Alert",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the CloudWatch Alert",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::CloudWatch::Alert",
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
          { "primary": ["SpaceId", "AlertId"] },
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
      description: "Sync CloudWatch Alert state from AWS",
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
        const idParts = [
          existing.SpaceId?.toString(),
          existing.AlertId?.toString(),
        ];
        if (idParts.some((p) => !p)) {
          throw new Error(
            "Missing primary identifier fields in existing state",
          );
        }
        const identifier = idParts.join("|");
        try {
          const result = await readResource(
            "AWS::CloudWatch::Alert",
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
      description: "List CloudWatch Alert resources",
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
          "AWS::CloudWatch::Alert",
          {
            resourceModel: args.resourceModel,
            maxPages: args.maxPages,
            credentials,
          },
        );
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const instanceName = item.identifier.replace(/[\/\\]/g, "_").replace(
            /\.\./g,
            "_",
          ).replace(/\0/g, "");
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
