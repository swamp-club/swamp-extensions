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

// Auto-generated extension model for @swamp/aws/budgets/budget
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Budgets Budget (AWS::Budgets::Budget).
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

const TimePeriodSchema = z.object({
  Start: z.string().optional(),
  End: z.string().optional(),
});

const CostTypesSchema = z.object({
  IncludeSupport: z.boolean().optional(),
  IncludeOtherSubscription: z.boolean().optional(),
  IncludeTax: z.boolean().optional(),
  IncludeSubscription: z.boolean().optional(),
  UseBlended: z.boolean().optional(),
  IncludeUpfront: z.boolean().optional(),
  IncludeDiscount: z.boolean().optional(),
  IncludeCredit: z.boolean().optional(),
  IncludeRecurring: z.boolean().optional(),
  UseAmortized: z.boolean().optional(),
  IncludeRefund: z.boolean().optional(),
});

const SpendSchema = z.object({
  Unit: z.string(),
  Amount: z.number(),
});

const HistoricalOptionsSchema = z.object({
  BudgetAdjustmentPeriod: z.number().int(),
});

const AutoAdjustDataSchema = z.object({
  AutoAdjustType: z.string(),
  HistoricalOptions: HistoricalOptionsSchema.optional(),
});

const ExpressionDimensionValuesSchema = z.object({
  Values: z.array(z.string()).optional(),
  Key: z.string().optional(),
  MatchOptions: z.array(z.string()).optional(),
});

const CostCategoryValuesSchema = z.object({
  Values: z.array(z.string()).optional(),
  Key: z.string().optional(),
  MatchOptions: z.array(z.string()).optional(),
});

const TagValuesSchema = z.object({
  Values: z.array(z.string()).optional(),
  Key: z.string().optional(),
  MatchOptions: z.array(z.string()).optional(),
});

const ExpressionSchema = z.object({
  Not: z.record(z.string(), z.unknown()).optional(),
  Or: z.array(z.record(z.string(), z.unknown())).optional(),
  And: z.array(z.record(z.string(), z.unknown())).optional(),
  Dimensions: ExpressionDimensionValuesSchema.optional(),
  CostCategories: CostCategoryValuesSchema.optional(),
  Tags: TagValuesSchema.optional(),
});

const SubscriberSchema = z.object({
  Address: z.string(),
  SubscriptionType: z.string(),
});

const NotificationSchema = z.object({
  ComparisonOperator: z.string(),
  NotificationType: z.string(),
  Threshold: z.number(),
  ThresholdType: z.string().optional(),
});

const NotificationWithSubscribersSchema = z.object({
  Subscribers: z.array(SubscriberSchema),
  Notification: NotificationSchema,
});

const ResourceTagSchema = z.object({
  Value: z.string().optional(),
  Key: z.string(),
});

const TimePeriodStateSchema = z.object({
  Start: z.string(),
  End: z.string(),
}).partial();

const CostTypesStateSchema = z.object({
  IncludeSupport: z.boolean(),
  IncludeOtherSubscription: z.boolean(),
  IncludeTax: z.boolean(),
  IncludeSubscription: z.boolean(),
  UseBlended: z.boolean(),
  IncludeUpfront: z.boolean(),
  IncludeDiscount: z.boolean(),
  IncludeCredit: z.boolean(),
  IncludeRecurring: z.boolean(),
  UseAmortized: z.boolean(),
  IncludeRefund: z.boolean(),
}).partial();

const SpendStateSchema = z.object({
  Unit: z.string(),
  Amount: z.number(),
}).partial();

const HistoricalOptionsStateSchema = z.object({
  BudgetAdjustmentPeriod: z.number(),
}).partial();

const AutoAdjustDataStateSchema = z.object({
  AutoAdjustType: z.string(),
  HistoricalOptions: HistoricalOptionsStateSchema,
}).partial();

const ExpressionDimensionValuesStateSchema = z.object({
  Values: z.array(z.string()),
  Key: z.string(),
  MatchOptions: z.array(z.string()),
}).partial();

const CostCategoryValuesStateSchema = z.object({
  Values: z.array(z.string()),
  Key: z.string(),
  MatchOptions: z.array(z.string()),
}).partial();

const TagValuesStateSchema = z.object({
  Values: z.array(z.string()),
  Key: z.string(),
  MatchOptions: z.array(z.string()),
}).partial();

const ExpressionStateSchema = z.object({
  Not: z.record(z.string(), z.unknown()),
  Or: z.array(z.record(z.string(), z.unknown())),
  And: z.array(z.record(z.string(), z.unknown())),
  Dimensions: ExpressionDimensionValuesStateSchema,
  CostCategories: CostCategoryValuesStateSchema,
  Tags: TagValuesStateSchema,
}).partial();

const SubscriberStateSchema = z.object({
  Address: z.string(),
  SubscriptionType: z.string(),
}).partial();

const NotificationStateSchema = z.object({
  ComparisonOperator: z.string(),
  NotificationType: z.string(),
  Threshold: z.number(),
  ThresholdType: z.string(),
}).partial();

const NotificationWithSubscribersStateSchema = z.object({
  Subscribers: z.array(SubscriberStateSchema),
  Notification: NotificationStateSchema,
}).partial();

const ResourceTagStateSchema = z.object({
  Value: z.string(),
  Key: z.string(),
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
  Budget: z.object({
    TimePeriod: TimePeriodSchema.optional(),
    PlannedBudgetLimits: z.record(z.string(), z.unknown()).optional(),
    CostFilters: z.record(z.string(), z.unknown()).optional(),
    CostTypes: CostTypesSchema.optional(),
    BudgetType: z.string(),
    Metrics: z.array(z.string()).optional(),
    BudgetLimit: SpendSchema.optional(),
    BillingViewArn: z.string().optional(),
    AutoAdjustData: AutoAdjustDataSchema.optional(),
    TimeUnit: z.string(),
    FilterExpression: ExpressionSchema.optional(),
    BudgetName: z.string().optional(),
  }).optional(),
  NotificationsWithSubscribers: z.array(NotificationWithSubscribersSchema)
    .optional(),
  ResourceTags: z.array(ResourceTagSchema).optional(),
});

const StateSchema = z.object({
  Budget: z.object({
    TimePeriod: TimePeriodStateSchema,
    PlannedBudgetLimits: z.record(z.string(), z.unknown()),
    CostFilters: z.record(z.string(), z.unknown()),
    CostTypes: CostTypesStateSchema,
    BudgetType: z.string(),
    Metrics: z.array(z.string()),
    BudgetLimit: SpendStateSchema,
    BillingViewArn: z.string(),
    AutoAdjustData: AutoAdjustDataStateSchema,
    TimeUnit: z.string(),
    FilterExpression: ExpressionStateSchema,
    BudgetName: z.string(),
  }).partial().optional(),
  Id: z.string(),
  NotificationsWithSubscribers: z.array(NotificationWithSubscribersStateSchema)
    .optional(),
  ResourceTags: z.array(ResourceTagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Budget: z.object({
    TimePeriod: TimePeriodSchema.optional(),
    PlannedBudgetLimits: z.record(z.string(), z.unknown()).optional(),
    CostFilters: z.record(z.string(), z.unknown()).optional(),
    CostTypes: CostTypesSchema.optional(),
    BudgetType: z.string().optional(),
    Metrics: z.array(z.string()).optional(),
    BudgetLimit: SpendSchema.optional(),
    BillingViewArn: z.string().optional(),
    AutoAdjustData: AutoAdjustDataSchema.optional(),
    TimeUnit: z.string().optional(),
    FilterExpression: ExpressionSchema.optional(),
    BudgetName: z.string().optional(),
  }).optional(),
  NotificationsWithSubscribers: z.array(NotificationWithSubscribersSchema)
    .optional(),
  ResourceTags: z.array(ResourceTagSchema).optional(),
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

/** Swamp extension model for Budgets Budget. Registered at `@swamp/aws/budgets/budget`. */
export const model = {
  type: "@swamp/aws/budgets/budget",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.25.1",
      description: "Added: Budget",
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
      description: "Budgets Budget resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Budgets Budget",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["Budget"].filter((k) => g[k] === undefined);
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
          "AWS::Budgets::Budget",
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
      description: "Get a Budgets Budget",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Budgets Budget",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::Budgets::Budget",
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
      description: "Update a Budgets Budget",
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
        const identifier = existing.Id?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::Budgets::Budget",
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
          "AWS::Budgets::Budget",
          identifier,
          currentState,
          desiredState,
          ["Budget/BudgetName", "NotificationsWithSubscribers"],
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
      description: "Delete a Budgets Budget",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Budgets Budget",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::Budgets::Budget",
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
          { "primary": ["Id"] },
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
      description: "Sync Budgets Budget state from AWS",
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
        const identifier = existing.Id?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::Budgets::Budget",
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
      description: "List Budgets Budget resources",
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
          "AWS::Budgets::Budget",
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
            (item.properties?.Id?.toString() ?? item.identifier).replace(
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
