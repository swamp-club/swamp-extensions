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

// Auto-generated extension model for @swamp/aws/connect/analytics-dashboard
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Connect AnalyticsDashboard (AWS::Connect::AnalyticsDashboard).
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

const TimeRangeSchema = z.object({
  Start: z.string().min(1).max(25).describe(
    "The start of the time range, for example -P1W.",
  ),
  End: z.string().min(1).max(25).describe("The end of the time range.")
    .optional(),
  Timezone: z.string().min(1).max(50).describe(
    "The time zone of the time range.",
  ).optional(),
});

const StringConditionSchema = z.object({
  Key: z.string().describe("The filter key."),
  Comparison: z.enum(["MATCHES_ANY", "NOT_EXISTS"]).describe(
    "The comparison operator.",
  ),
  Values: z.array(z.string()).describe("The values to compare against.")
    .optional(),
  FilterKeyType: z.string().min(1).max(25).regex(
    new RegExp("^[a-zA-Z0-9\\_\\-]+$"),
  ).describe("The type of the filter key.").optional(),
});

const StringFilterCriteriaSchema = z.object({
  StringCondition: StringConditionSchema.describe(
    "A condition on a string value.",
  ),
});

const DataSegmentFilterCriteriaSchema = z.object({
  AndConditions: z.array(StringFilterCriteriaSchema).describe(
    "String conditions that must all match.",
  ).optional(),
  StringCondition: StringConditionSchema.describe(
    "A condition on a string value.",
  ).optional(),
});

const DataSegmentSchema = z.object({
  Id: z.enum(["Initial", "Benchmark"]).describe(
    "The identifier of the data segment.",
  ).optional(),
  TimeRange: TimeRangeSchema.describe("The time range of a data segment.")
    .optional(),
  Filters: DataSegmentFilterCriteriaSchema.describe(
    "Data segment filter criteria: a string condition, or AndConditions of string conditions.",
  ).optional(),
});

const NumberConditionSchema = z.object({
  Key: z.string().describe("The filter key."),
  Comparison: z.enum([
    "LESSER",
    "LESSER_OR_EQUAL",
    "GREATER",
    "GREATER_OR_EQUAL",
    "BETWEEN",
    "EQUAL",
  ]).describe("The comparison operator."),
  Values: z.array(z.number()).describe("The values to compare against."),
  FilterKeyType: z.string().min(1).max(25).regex(
    new RegExp("^[a-zA-Z0-9\\_\\-]+$"),
  ).describe("The type of the filter key.").optional(),
  Unit: z.enum(["SECONDS", "MINUTES", "HOURS", "DAYS"]).describe(
    "The unit of the values.",
  ).optional(),
});

const BooleanConditionSchema = z.object({
  Key: z.string().describe("The filter key."),
  Comparison: z.enum(["IS_TRUE", "IS_FALSE"]).describe(
    "The comparison operator.",
  ),
});

const FilterOptionSchema = z.object({
  Id: z.string().describe("The identifier of the filter.").optional(),
});

const GroupingSchema = z.object({
  Id: z.string().describe("The identifier of the grouping.").optional(),
  DisplayProperties: z.string().min(1).max(10000).describe(
    "Display properties of the grouping, as a JSON string.",
  ).optional(),
});

const MetricExpressionComponentSchema = z.object({
  MetricId: z.string().min(1).max(150).describe("The identifier of the metric.")
    .optional(),
  SegmentId: z.enum(["Initial", "Benchmark"]).describe(
    "The data segment the metric reads.",
  ).optional(),
  Alias: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$"),
  ).describe("The alias used for the metric in the expression.").optional(),
  DropLastGrouping: z.boolean().describe(
    "Whether to drop the last grouping for this component.",
  ).optional(),
});

const MetricFilterV2Schema = z.object({
  MetricFilterKey: z.string().describe("The key to filter on.").optional(),
  MetricFilterValues: z.array(z.string()).describe("The values to filter on.")
    .optional(),
  Negate: z.boolean().describe(
    "Whether to exclude the values instead of including them.",
  ).optional(),
});

const MetricThresholdSchema = z.object({
  Comparison: z.enum(["LESSER", "LESSER_OR_EQUAL", "GREATER"]).describe(
    "The comparison operator.",
  ),
  ThresholdValue: z.number().describe("The threshold value."),
  Unit: z.enum(["SECONDS", "MINUTES", "HOURS", "DAYS"]).describe(
    "The unit of the threshold value.",
  ).optional(),
});

const MetricDefinitionSchema = z.object({
  MetricId: z.string().min(1).max(150).describe("The identifier of the metric.")
    .optional(),
  MetricExpression: z.string().min(1).max(1024).describe("A metric expression.")
    .optional(),
  MetricExpressionComponents: z.array(MetricExpressionComponentSchema).describe(
    "The metrics used in the expression.",
  ).optional(),
  SegmentId: z.enum(["Initial", "Benchmark"]).describe(
    "The data segment the metric reads.",
  ).optional(),
  Alias: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$"),
  ).describe("The alias of the metric.").optional(),
  MetricFilters: z.array(MetricFilterV2Schema).describe(
    "The filters of the metric.",
  ).optional(),
  Thresholds: z.array(MetricThresholdSchema).describe(
    "The thresholds of the metric.",
  ).optional(),
});

const WidgetMetricOverridesSchema = z.object({
  Name: z.string().min(1).max(128).describe("The display name of the metric.")
    .optional(),
});

const WidgetMetricSchema = z.object({
  MetricDefinition: MetricDefinitionSchema.describe(
    "The metric to show, as a metric ID or a metric expression.",
  ),
  DisplayProperties: z.string().min(1).max(10000).describe(
    "Display properties of the metric, as a JSON string.",
  ).optional(),
  Overrides: WidgetMetricOverridesSchema.describe(
    "Overrides for a widget metric.",
  ).optional(),
  Visibility: z.string().min(1).max(25).regex(
    new RegExp("^[a-zA-Z0-9\\_\\-]+$"),
  ).describe("The visibility of the metric.").optional(),
});

const SortOrderSchema = z.object({
  MetricAlias: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$"),
  ).describe("The alias of the metric to sort by.").optional(),
  Direction: z.enum(["ASC", "DESC"]).describe("The sort direction.").optional(),
});

const MetricConditionSchema = z.object({
  MetricAlias: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$"),
  ).describe("The alias of the metric."),
  Comparison: z.enum([
    "LESSER",
    "LESSER_OR_EQUAL",
    "GREATER",
    "GREATER_OR_EQUAL",
    "EQUAL",
    "NOT_APPLICABLE",
  ]).describe("The comparison operator."),
  Values: z.array(z.number()).describe("The values to compare against.")
    .optional(),
});

const TagFilterValueSchema = z.object({
  Key: z.string().describe("The tag key."),
  Value: z.string().describe("The tag value."),
});

const TagConditionSchema = z.object({
  ResourceType: z.string().describe("The resource type the tags belong to."),
  Values: z.array(TagFilterValueSchema).describe("The tags to match.")
    .optional(),
});

const FilterCriteriaSchema = z.object({
  OrConditions: z.array(z.record(z.string(), z.unknown())).describe(
    "Criteria of which at least one must match.",
  ).optional(),
  AndConditions: z.array(z.record(z.string(), z.unknown())).describe(
    "Criteria that must all match.",
  ).optional(),
  NumberCondition: NumberConditionSchema.describe(
    "A condition on a number value.",
  ).optional(),
  StringCondition: StringConditionSchema.describe(
    "A condition on a string value.",
  ).optional(),
  BooleanCondition: BooleanConditionSchema.describe(
    "A condition on a boolean value.",
  ).optional(),
  MetricCondition: MetricConditionSchema.describe(
    "A condition on a metric value.",
  ).optional(),
  TagCondition: TagConditionSchema.describe("A condition on resource tags.")
    .optional(),
});

const MetricConfigurationOverridesSchema = z.object({
  SortOrder: SortOrderSchema.describe("The sort order of the widget data.")
    .optional(),
  Filters: FilterCriteriaSchema.describe(
    "Filter criteria. Combine conditions with AndConditions and OrConditions, nested up to 4 levels deep.",
  ).optional(),
});

const MetricConfigurationSchema = z.object({
  DataSegments: z.array(DataSegmentSchema).describe(
    "The data segments of the widget.",
  ).optional(),
  Groupings: z.array(GroupingSchema).describe(
    "The groupings of the widget data.",
  ).optional(),
  Metrics: z.array(WidgetMetricSchema).describe("The metrics of the widget.")
    .optional(),
  SortOrder: SortOrderSchema.describe("The sort order of the widget data.")
    .optional(),
  Filters: FilterCriteriaSchema.describe(
    "Filter criteria. Combine conditions with AndConditions and OrConditions, nested up to 4 levels deep.",
  ).optional(),
  DefaultResourceType: z.string().min(1).max(25).regex(
    new RegExp("^[a-zA-Z0-9\\_\\-]+$"),
  ).describe("The default resource type of the widget.").optional(),
  Overrides: MetricConfigurationOverridesSchema.describe(
    "Overrides for the metric configuration of a saved widget.",
  ).optional(),
});

const DashboardWidgetSchema = z.object({
  Id: z.string().min(1).max(150).regex(new RegExp("^[a-zA-Z0-9\\_\\-]+$"))
    .describe("The identifier of a saved widget to link.").optional(),
  RefId: z.string().min(1).max(150).regex(new RegExp("^[a-zA-Z0-9\\_\\-:/$]+$"))
    .describe(
      "The reference ID of the widget on this dashboard. If you leave it out, Amazon Connect generates a new one on every create and update, so set it when the RefId must stay stable.",
    ).optional(),
  Name: z.string().min(1).max(128).describe("The name of an inline widget.")
    .optional(),
  Description: z.string().min(0).max(500).describe(
    "The description of an inline widget. An empty string reads back as absent.",
  ).optional(),
  Presentation: z.string().min(1).max(10000).describe(
    "The presentation of an inline widget, as a JSON string.",
  ).optional(),
  FilterOptions: z.array(FilterOptionSchema).describe(
    "The filter options of an inline widget.",
  ).optional(),
  MetricConfiguration: MetricConfigurationSchema.describe(
    "The metric configuration of a widget. An inline widget sets Metrics and the other fields. A saved widget link (Id) sets only Overrides.",
  ).optional(),
  TemplateType: z.string().min(1).max(50).regex(new RegExp("^[A-Z_]+$"))
    .describe(
      "The template type of an inline widget. Mostly relevant for AWS managed widget templates.",
    ).optional(),
  TemplateVersion: z.number().int().min(1).describe(
    "The template version of an inline widget. Mostly relevant for AWS managed widget templates.",
  ).optional(),
  Overrides: z.string().min(1).max(10000).describe(
    "Overrides for a saved widget, as a JSON string.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(
    new RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$"),
  ).describe(
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
  Value: z.string().max(256).describe(
    "The value for the tag. You can specify a value that is maximum of 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
});

const TimeRangeStateSchema = z.object({
  Start: z.string(),
  End: z.string(),
  Timezone: z.string(),
}).partial();

const StringConditionStateSchema = z.object({
  Key: z.string(),
  Comparison: z.string(),
  Values: z.array(z.string()),
  FilterKeyType: z.string(),
}).partial();

const StringFilterCriteriaStateSchema = z.object({
  StringCondition: StringConditionStateSchema,
}).partial();

const DataSegmentFilterCriteriaStateSchema = z.object({
  AndConditions: z.array(StringFilterCriteriaStateSchema),
  StringCondition: StringConditionStateSchema,
}).partial();

const DataSegmentStateSchema = z.object({
  Id: z.string(),
  TimeRange: TimeRangeStateSchema,
  Filters: DataSegmentFilterCriteriaStateSchema,
}).partial();

const NumberConditionStateSchema = z.object({
  Key: z.string(),
  Comparison: z.string(),
  Values: z.array(z.number()),
  FilterKeyType: z.string(),
  Unit: z.string(),
}).partial();

const BooleanConditionStateSchema = z.object({
  Key: z.string(),
  Comparison: z.string(),
}).partial();

const FilterOptionStateSchema = z.object({
  Id: z.string(),
}).partial();

const GroupingStateSchema = z.object({
  Id: z.string(),
  DisplayProperties: z.string(),
}).partial();

const MetricExpressionComponentStateSchema = z.object({
  MetricId: z.string(),
  SegmentId: z.string(),
  Alias: z.string(),
  DropLastGrouping: z.boolean(),
}).partial();

const MetricFilterV2StateSchema = z.object({
  MetricFilterKey: z.string(),
  MetricFilterValues: z.array(z.string()),
  Negate: z.boolean(),
}).partial();

const MetricThresholdStateSchema = z.object({
  Comparison: z.string(),
  ThresholdValue: z.number(),
  Unit: z.string(),
}).partial();

const MetricDefinitionStateSchema = z.object({
  MetricId: z.string(),
  MetricExpression: z.string(),
  MetricExpressionComponents: z.array(MetricExpressionComponentStateSchema),
  SegmentId: z.string(),
  Alias: z.string(),
  MetricFilters: z.array(MetricFilterV2StateSchema),
  Thresholds: z.array(MetricThresholdStateSchema),
}).partial();

const WidgetMetricOverridesStateSchema = z.object({
  Name: z.string(),
}).partial();

const WidgetMetricStateSchema = z.object({
  MetricDefinition: MetricDefinitionStateSchema,
  DisplayProperties: z.string(),
  Overrides: WidgetMetricOverridesStateSchema,
  Visibility: z.string(),
}).partial();

const SortOrderStateSchema = z.object({
  MetricAlias: z.string(),
  Direction: z.string(),
}).partial();

const MetricConditionStateSchema = z.object({
  MetricAlias: z.string(),
  Comparison: z.string(),
  Values: z.array(z.number()),
}).partial();

const TagFilterValueStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const TagConditionStateSchema = z.object({
  ResourceType: z.string(),
  Values: z.array(TagFilterValueStateSchema),
}).partial();

const FilterCriteriaStateSchema = z.object({
  OrConditions: z.array(z.record(z.string(), z.unknown())),
  AndConditions: z.array(z.record(z.string(), z.unknown())),
  NumberCondition: NumberConditionStateSchema,
  StringCondition: StringConditionStateSchema,
  BooleanCondition: BooleanConditionStateSchema,
  MetricCondition: MetricConditionStateSchema,
  TagCondition: TagConditionStateSchema,
}).partial();

const MetricConfigurationOverridesStateSchema = z.object({
  SortOrder: SortOrderStateSchema,
  Filters: FilterCriteriaStateSchema,
}).partial();

const MetricConfigurationStateSchema = z.object({
  DataSegments: z.array(DataSegmentStateSchema),
  Groupings: z.array(GroupingStateSchema),
  Metrics: z.array(WidgetMetricStateSchema),
  SortOrder: SortOrderStateSchema,
  Filters: FilterCriteriaStateSchema,
  DefaultResourceType: z.string(),
  Overrides: MetricConfigurationOverridesStateSchema,
}).partial();

const DashboardWidgetStateSchema = z.object({
  Id: z.string(),
  RefId: z.string(),
  Name: z.string(),
  Description: z.string(),
  Presentation: z.string(),
  FilterOptions: z.array(FilterOptionStateSchema),
  MetricConfiguration: MetricConfigurationStateSchema,
  TemplateType: z.string(),
  TemplateVersion: z.number(),
  Overrides: z.string(),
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
  InstanceArn: z.string().regex(
    new RegExp(
      "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance/[-a-zA-Z0-9]*$",
    ),
  ).describe("The identifier of the Amazon Connect instance.").optional(),
  Name: z.string().min(1).max(128).describe(
    "The name of the analytics dashboard.",
  ).optional(),
  Description: z.string().min(0).max(500).describe(
    "The description of the analytics dashboard. An empty string reads back as absent.",
  ).optional(),
  Status: z.enum(["PUBLISHED", "SAVED"]).describe(
    "The status of the analytics dashboard.",
  ).optional(),
  OwnerId: z.string().min(1).max(150).regex(new RegExp("^[a-zA-Z0-9\\_\\-]+$"))
    .describe("The identifier of the owner of the analytics dashboard.")
    .optional(),
  DataSegments: z.array(DataSegmentSchema).describe(
    "The data segments of the dashboard. One must have the Id INITIAL.",
  ).optional(),
  Filters: z.object({
    OrConditions: z.array(z.record(z.string(), z.unknown())).describe(
      "Criteria of which at least one must match.",
    ).optional(),
    AndConditions: z.array(z.record(z.string(), z.unknown())).describe(
      "Criteria that must all match.",
    ).optional(),
    NumberCondition: NumberConditionSchema.describe(
      "A condition on a number value.",
    ).optional(),
    StringCondition: StringConditionSchema.describe(
      "A condition on a string value.",
    ).optional(),
    BooleanCondition: BooleanConditionSchema.describe(
      "A condition on a boolean value.",
    ).optional(),
  }).describe(
    "Dashboard filter criteria. Supports string, number and boolean conditions combined with AndConditions and OrConditions, nested up to 4 levels deep.",
  ).optional(),
  FilterOptions: z.array(FilterOptionSchema).describe(
    "The filter options of the dashboard.",
  ).optional(),
  TemplateType: z.string().min(1).max(50).regex(new RegExp("^[A-Z_]+$"))
    .describe("The template type the dashboard was created from.").optional(),
  TemplateVersion: z.number().int().min(1).describe(
    "The template version the dashboard was created from.",
  ).optional(),
  Widgets: z.array(DashboardWidgetSchema).describe(
    "The widgets of the dashboard.",
  ).optional(),
  Tags: z.array(TagSchema).describe("One or more tags.").optional(),
});

const StateSchema = z.object({
  InstanceArn: z.string().optional(),
  DashboardArn: z.string(),
  DashboardId: z.string().optional(),
  Name: z.string().optional(),
  Description: z.string().optional(),
  Status: z.string().optional(),
  OwnerId: z.string().optional(),
  DataSegments: z.array(DataSegmentStateSchema).optional(),
  Filters: z.object({
    OrConditions: z.array(z.record(z.string(), z.unknown())),
    AndConditions: z.array(z.record(z.string(), z.unknown())),
    NumberCondition: NumberConditionStateSchema,
    StringCondition: StringConditionStateSchema,
    BooleanCondition: BooleanConditionStateSchema,
  }).partial().optional(),
  FilterOptions: z.array(FilterOptionStateSchema).optional(),
  TemplateType: z.string().optional(),
  TemplateVersion: z.number().optional(),
  Widgets: z.array(DashboardWidgetStateSchema).optional(),
  CreatedTime: z.number().optional(),
  CreatedUser: z.record(z.string(), z.unknown()).optional(),
  LastModifiedTime: z.number().optional(),
  LastModifiedRegion: z.string().optional(),
  LastModifiedUser: z.record(z.string(), z.unknown()).optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  InstanceArn: z.string().regex(
    new RegExp(
      "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance/[-a-zA-Z0-9]*$",
    ),
  ).describe("The identifier of the Amazon Connect instance.").optional(),
  Name: z.string().min(1).max(128).describe(
    "The name of the analytics dashboard.",
  ).optional(),
  Description: z.string().min(0).max(500).describe(
    "The description of the analytics dashboard. An empty string reads back as absent.",
  ).optional(),
  Status: z.enum(["PUBLISHED", "SAVED"]).describe(
    "The status of the analytics dashboard.",
  ).optional(),
  OwnerId: z.string().min(1).max(150).regex(new RegExp("^[a-zA-Z0-9\\_\\-]+$"))
    .describe("The identifier of the owner of the analytics dashboard.")
    .optional(),
  DataSegments: z.array(DataSegmentSchema).describe(
    "The data segments of the dashboard. One must have the Id INITIAL.",
  ).optional(),
  Filters: z.object({
    OrConditions: z.array(z.record(z.string(), z.unknown())).describe(
      "Criteria of which at least one must match.",
    ).optional(),
    AndConditions: z.array(z.record(z.string(), z.unknown())).describe(
      "Criteria that must all match.",
    ).optional(),
    NumberCondition: NumberConditionSchema.describe(
      "A condition on a number value.",
    ).optional(),
    StringCondition: StringConditionSchema.describe(
      "A condition on a string value.",
    ).optional(),
    BooleanCondition: BooleanConditionSchema.describe(
      "A condition on a boolean value.",
    ).optional(),
  }).describe(
    "Dashboard filter criteria. Supports string, number and boolean conditions combined with AndConditions and OrConditions, nested up to 4 levels deep.",
  ).optional(),
  FilterOptions: z.array(FilterOptionSchema).describe(
    "The filter options of the dashboard.",
  ).optional(),
  TemplateType: z.string().min(1).max(50).regex(new RegExp("^[A-Z_]+$"))
    .describe("The template type the dashboard was created from.").optional(),
  TemplateVersion: z.number().int().min(1).describe(
    "The template version the dashboard was created from.",
  ).optional(),
  Widgets: z.array(DashboardWidgetSchema).describe(
    "The widgets of the dashboard.",
  ).optional(),
  Tags: z.array(TagSchema).describe("One or more tags.").optional(),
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

/** Swamp extension model for Connect AnalyticsDashboard. Registered at `@swamp/aws/connect/analytics-dashboard`. */
export const model = {
  type: "@swamp/aws/connect/analytics-dashboard",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "Connect AnalyticsDashboard resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Connect AnalyticsDashboard",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "DataSegments",
          "InstanceArn",
          "Name",
          "Status",
          "Widgets",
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
          "AWS::Connect::AnalyticsDashboard",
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
      description: "Get a Connect AnalyticsDashboard",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Connect AnalyticsDashboard",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::Connect::AnalyticsDashboard",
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
      description: "Update a Connect AnalyticsDashboard",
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
        const identifier = existing.DashboardArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::Connect::AnalyticsDashboard",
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
          "AWS::Connect::AnalyticsDashboard",
          identifier,
          currentState,
          desiredState,
          ["InstanceArn", "TemplateType", "TemplateVersion"],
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
      description: "Delete a Connect AnalyticsDashboard",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Connect AnalyticsDashboard",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::Connect::AnalyticsDashboard",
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
          { "primary": ["DashboardArn"] },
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
      description: "Sync Connect AnalyticsDashboard state from AWS",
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
        const identifier = existing.DashboardArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::Connect::AnalyticsDashboard",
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
      description: "List Connect AnalyticsDashboard resources",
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
          "AWS::Connect::AnalyticsDashboard",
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
            (item.properties?.DashboardArn?.toString() ?? item.identifier)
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
