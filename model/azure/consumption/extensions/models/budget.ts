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

// Auto-generated extension model for @swamp/azure/consumption/budget
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Consumption/budgets.
 *
 * A budget resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path": "/{scope}/providers/Microsoft.Consumption/budgets/{budgetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Consumption/budgets/{budgetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/{scope}/providers/Microsoft.Consumption/budgets/{budgetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Consumption/budgets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Consumption",
    "resourceType": "budgets",
    "instancePath":
      "/{scope}/providers/Microsoft.Consumption/budgets/{budgetName}",
    "pathParams": {
      "scope": "scope",
      "budgetName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-08-01",
        null,
      ],
      [
        "properties.filter",
        "2019-05-01",
        null,
      ],
      [
        "properties.filter.and",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.and[].dimensions",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.and[].dimensions.name",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.and[].dimensions.operator",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.and[].dimensions.values",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.and[].tags",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.and[].tags.name",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.and[].tags.operator",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.and[].tags.values",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.dimensions",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.dimensions.name",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.dimensions.operator",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.dimensions.values",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.tags",
        "2019-05-01",
        null,
      ],
      [
        "properties.filter.tags.name",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.tags.operator",
        "2019-10-01",
        null,
      ],
      [
        "properties.filter.tags.values",
        "2019-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BudgetTimePeriodInput = z.object({
  "startDate": z.string().describe("The start date for the budget."),
  "endDate": z.string().describe(
    "The end date for the budget. If not provided, we default this to 10 years from the start date.",
  ).nullish(),
});

const BudgetComparisonExpressionInput = z.object({
  "name": z.string().describe("The name of the column to use in comparison."),
  "operator": z.string().describe(
    "The operator to use for comparison. Known values: In.",
  ),
  "values": z.array(z.string()).describe(
    "Array of values to use for comparison",
  ),
});

const BudgetFilterPropertiesInput = z.object({
  "dimensions": BudgetComparisonExpressionInput.describe(
    "Has comparison expression for a dimension",
  ).nullish(),
  "tags": BudgetComparisonExpressionInput.describe(
    "Has comparison expression for a tag",
  ).nullish(),
});

const BudgetFilterInput = z.object({
  "and": z.array(BudgetFilterPropertiesInput).describe(
    'The logical "AND" expression. Must have at least 2 items.',
  ).nullish(),
  "dimensions": BudgetComparisonExpressionInput.describe(
    "Has comparison expression for a dimension",
  ).nullish(),
  "tags": BudgetComparisonExpressionInput.describe(
    "Has comparison expression for a tag",
  ).nullish(),
});

const NotificationInput = z.object({
  "enabled": z.boolean().describe("The notification is enabled or not."),
  "operator": z.string().describe(
    "The comparison operator. Known values: EqualTo, GreaterThan, GreaterThanOrEqualTo.",
  ),
  "threshold": z.number().describe(
    "Threshold value associated with a notification. Notification is sent when the cost exceeded the threshold. It is always percent and has to be between 0 and 1000.",
  ),
  "contactEmails": z.array(z.string()).describe(
    "Email addresses to send the budget notification to when the threshold is exceeded. Must have at least one contact email or contact group specified at the Subscription or Resource Group scopes. All other scopes must have at least one contact email specified.",
  ),
  "contactRoles": z.array(z.string()).describe(
    "Contact roles to send the budget notification to when the threshold is exceeded.",
  ).nullish(),
  "contactGroups": z.array(z.string()).describe(
    "Action groups to send the budget notification to when the threshold is exceeded. Must be provided as a fully qualified Azure resource id. Only supported at Subscription or Resource Group scopes.",
  ).nullish(),
  "thresholdType": z.string().describe(
    "The type of threshold Known values: Actual, Forecasted.",
  ).nullish(),
  "locale": z.string().describe(
    "Language in which the recipient will receive the notification Known values: en-us, ja-jp, zh-cn, de-de, es-es, fr-fr, it-it, ko-kr, pt-br, ru-ru, zh-tw, cs-cz, pl-pl, tr-tr, da-dk, en-gb, hu-hu, nb-no, nl-nl, pt-pt, sv-se.",
  ).nullish(),
});

const BudgetPropertiesInput = z.object({
  "category": z.string().describe(
    "The category of the budget, whether the budget tracks cost or usage. Known values: Cost.",
  ),
  "amount": z.number().describe(
    "The total amount of cost to track with the budget",
  ),
  "timeGrain": z.string().describe(
    "The time covered by a budget. Tracking of the amount will be reset based on the time grain. BillingMonth, BillingQuarter, and BillingAnnual are only supported by WD customers Known values: Monthly, Quarterly, Annually, BillingMonth, BillingQuarter, BillingAnnual.",
  ),
  "timePeriod": BudgetTimePeriodInput.describe(
    "Has start and end date of the budget. The start date must be first of the month and should be less than the end date. Budget start date must be on or after June 1, 2017. Future start date should not be more than twelve months. Past start date should  be selected within the timegrain period. There are no restrictions on the end date.",
  ),
  "filter": BudgetFilterInput.describe(
    "May be used to filter budgets by user-specified dimensions and/or tags.",
  ).nullish(),
  "notifications": z.record(z.string(), NotificationInput.nullable()).describe(
    "Dictionary of notifications associated with the budget. Budget can have up to five notifications.",
  ).nullish(),
});

const BudgetTimePeriodCreate: z.ZodType = z.object({
  "startDate": z.string().nullish(),
  "endDate": z.string().nullish(),
});

const BudgetComparisonExpressionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const BudgetFilterPropertiesCreate: z.ZodType = z.object({
  "dimensions": BudgetComparisonExpressionCreate.nullish(),
  "tags": BudgetComparisonExpressionCreate.nullish(),
});

const BudgetFilterCreate: z.ZodType = z.object({
  "and": z.array(BudgetFilterPropertiesCreate).nullish(),
  "dimensions": BudgetComparisonExpressionCreate.nullish(),
  "tags": BudgetComparisonExpressionCreate.nullish(),
});

const NotificationCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "operator": z.string().nullish(),
  "threshold": z.number().nullish(),
  "contactEmails": z.array(z.string()).nullish(),
  "contactRoles": z.array(z.string()).nullish(),
  "contactGroups": z.array(z.string()).nullish(),
  "thresholdType": z.string().nullish(),
  "locale": z.string().nullish(),
});

const BudgetPropertiesCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "amount": z.number().nullish(),
  "timeGrain": z.string().nullish(),
  "timePeriod": BudgetTimePeriodCreate.nullish(),
  "filter": BudgetFilterCreate.nullish(),
  "notifications": z.record(z.string(), NotificationCreate.nullable())
    .nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const BudgetTimePeriod = z.looseObject({
  "startDate": z.string().describe("The start date for the budget.").nullish(),
  "endDate": z.string().describe(
    "The end date for the budget. If not provided, we default this to 10 years from the start date.",
  ).nullish(),
});

const BudgetComparisonExpression = z.looseObject({
  "name": z.string().describe("The name of the column to use in comparison.")
    .nullish(),
  "operator": z.string().describe("The operator to use for comparison.")
    .nullish(),
  "values": z.array(z.string()).describe(
    "Array of values to use for comparison",
  ).nullish(),
});

const BudgetFilterProperties = z.looseObject({
  "dimensions": BudgetComparisonExpression.describe(
    "Has comparison expression for a dimension",
  ).nullish(),
  "tags": BudgetComparisonExpression.describe(
    "Has comparison expression for a tag",
  ).nullish(),
});

const BudgetFilter = z.looseObject({
  "and": z.array(BudgetFilterProperties).describe(
    'The logical "AND" expression. Must have at least 2 items.',
  ).nullish(),
  "dimensions": BudgetComparisonExpression.describe(
    "Has comparison expression for a dimension",
  ).nullish(),
  "tags": BudgetComparisonExpression.describe(
    "Has comparison expression for a tag",
  ).nullish(),
});

const CurrentSpend = z.looseObject({
  "amount": z.number().describe(
    "The total amount of cost which is being tracked by the budget.",
  ).nullish(),
  "unit": z.string().describe("The unit of measure for the budget amount.")
    .nullish(),
});

const Notification = z.looseObject({
  "enabled": z.boolean().describe("The notification is enabled or not.")
    .nullish(),
  "operator": z.string().describe("The comparison operator.").nullish(),
  "threshold": z.number().describe(
    "Threshold value associated with a notification. Notification is sent when the cost exceeded the threshold. It is always percent and has to be between 0 and 1000.",
  ).nullish(),
  "contactEmails": z.array(z.string()).describe(
    "Email addresses to send the budget notification to when the threshold is exceeded. Must have at least one contact email or contact group specified at the Subscription or Resource Group scopes. All other scopes must have at least one contact email specified.",
  ).nullish(),
  "contactRoles": z.array(z.string()).describe(
    "Contact roles to send the budget notification to when the threshold is exceeded.",
  ).nullish(),
  "contactGroups": z.array(z.string()).describe(
    "Action groups to send the budget notification to when the threshold is exceeded. Must be provided as a fully qualified Azure resource id. Only supported at Subscription or Resource Group scopes.",
  ).nullish(),
  "thresholdType": z.string().describe("The type of threshold").nullish(),
  "locale": z.string().describe(
    "Language in which the recipient will receive the notification",
  ).nullish(),
});

const ForecastSpend = z.looseObject({
  "amount": z.number().describe(
    "The forecasted cost for the total time period which is being tracked by the budget. This value is only provided if the budget contains a forecast alert type.",
  ).nullish(),
  "unit": z.string().describe("The unit of measure for the budget amount.")
    .nullish(),
});

const BudgetProperties = z.looseObject({
  "category": z.string().describe(
    "The category of the budget, whether the budget tracks cost or usage.",
  ).nullish(),
  "amount": z.number().describe(
    "The total amount of cost to track with the budget",
  ).nullish(),
  "timeGrain": z.string().describe(
    "The time covered by a budget. Tracking of the amount will be reset based on the time grain. BillingMonth, BillingQuarter, and BillingAnnual are only supported by WD customers",
  ).nullish(),
  "timePeriod": BudgetTimePeriod.describe(
    "Has start and end date of the budget. The start date must be first of the month and should be less than the end date. Budget start date must be on or after June 1, 2017. Future start date should not be more than twelve months. Past start date should  be selected within the timegrain period. There are no restrictions on the end date.",
  ).nullish(),
  "filter": BudgetFilter.describe(
    "May be used to filter budgets by user-specified dimensions and/or tags.",
  ).nullish(),
  "currentSpend": CurrentSpend.describe(
    "The current amount of cost which is being tracked for a budget.",
  ).nullish(),
  "notifications": z.record(z.string(), Notification.nullable()).describe(
    "Dictionary of notifications associated with the budget. Budget can have up to five notifications.",
  ).nullish(),
  "forecastSpend": ForecastSpend.describe(
    "The forecasted cost which is being tracked for a budget.",
  ).nullish(),
});

const Budget = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Budget Name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BudgetProperties.describe("The properties of the budget.")
    .nullish(),
  "eTag": z.string().describe(
    "eTag of the resource. To handle concurrent update scenario, this field will be used to determine whether the user is updating the latest version or not.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BudgetPropertiesCreate.nullish(),
  "eTag": z.string().nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this budget applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe("Name of the budget (path parameter budgetName).")
    .optional(),
  "properties": BudgetPropertiesInput.describe("The properties of the budget.")
    .nullish(),
  "eTag": z.string().describe(
    "eTag of the resource. To handle concurrent update scenario, this field will be used to determine whether the user is updating the latest version or not.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Consumption/budgets. Registered at `@swamp/azure/consumption/budget`. */
export const model = {
  type: "@swamp/azure/consumption/budget",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Consumption/budgets as last read from Azure",
      schema: Budget,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description: "A budget found by list, named from its ARM ID",
      schema: Budget,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the budget, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description: "Gets the budget for the scope by budget name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the budget is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "The operation to delete a budget.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List budget resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
  },
};
