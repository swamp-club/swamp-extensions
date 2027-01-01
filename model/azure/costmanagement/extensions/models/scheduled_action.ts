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

// Auto-generated extension model for @swamp/azure/costmanagement/scheduled-action
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/scheduledActions.
 *
 * Scheduled action definition.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{scope}/providers/Microsoft.CostManagement/scheduledActions/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-04-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.CostManagement/scheduledActions/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.CostManagement/scheduledActions/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-04-01-preview",
    ],
  },
  "list:listByScope": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.CostManagement/scheduledActions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-04-01-preview",
    ],
  },
  "runByScope": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.CostManagement/scheduledActions/{name}/execute",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "scheduledActions",
    "instancePath":
      "/{scope}/providers/Microsoft.CostManagement/scheduledActions/{name}",
    "pathParams": {
      "scope": "scope",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01",
        null,
      ],
      [
        "properties",
        "2022-10-01",
        null,
      ],
      [
        "properties.displayName",
        "2022-10-01",
        null,
      ],
      [
        "properties.fileDestination",
        "2022-10-01",
        null,
      ],
      [
        "properties.fileDestination.fileFormats",
        "2022-10-01",
        null,
      ],
      [
        "properties.notification",
        "2022-10-01",
        null,
      ],
      [
        "properties.notification.to",
        "2022-10-01",
        null,
      ],
      [
        "properties.notification.language",
        "2022-10-01",
        null,
      ],
      [
        "properties.notification.message",
        "2022-10-01",
        null,
      ],
      [
        "properties.notification.regionalFormat",
        "2022-10-01",
        null,
      ],
      [
        "properties.notification.subject",
        "2022-10-01",
        null,
      ],
      [
        "properties.notificationEmail",
        "2022-10-01",
        null,
      ],
      [
        "properties.schedule",
        "2022-10-01",
        null,
      ],
      [
        "properties.schedule.frequency",
        "2022-10-01",
        null,
      ],
      [
        "properties.schedule.hourOfDay",
        "2022-10-01",
        null,
      ],
      [
        "properties.schedule.daysOfWeek",
        "2022-10-01",
        null,
      ],
      [
        "properties.schedule.weeksOfMonth",
        "2022-10-01",
        null,
      ],
      [
        "properties.schedule.dayOfMonth",
        "2022-10-01",
        null,
      ],
      [
        "properties.schedule.startDate",
        "2022-10-01",
        null,
      ],
      [
        "properties.schedule.endDate",
        "2022-10-01",
        null,
      ],
      [
        "properties.scope",
        "2022-10-01",
        null,
      ],
      [
        "properties.status",
        "2022-10-01",
        null,
      ],
      [
        "properties.viewId",
        "2022-10-01",
        null,
      ],
      [
        "eTag",
        "2025-03-01",
        null,
      ],
      [
        "kind",
        "2022-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FileDestinationInput = z.object({
  "fileFormats": z.array(z.string()).describe(
    "Destination of the view data. Currently only CSV format is supported.",
  ).nullish(),
});

const NotificationPropertiesInput = z.object({
  "to": z.array(z.string()).describe("Array of email addresses."),
  "language": z.string().describe("Locale of the email.").nullish(),
  "message": z.string().describe(
    "Optional message to be added in the email. Length is limited to 250 characters.",
  ).nullish(),
  "regionalFormat": z.string().describe(
    "Regional format used for formatting date/time and currency values in the email.",
  ).nullish(),
  "subject": z.string().describe(
    "Subject of the email. Length is limited to 70 characters.",
  ),
});

const SchedulePropertiesInput = z.object({
  "frequency": z.string().describe(
    "Frequency of the schedule. Known values: Daily, Weekly, Monthly.",
  ),
  "hourOfDay": z.number().int().describe(
    "UTC time at which cost analysis data will be emailed.",
  ).nullish(),
  "daysOfWeek": z.array(z.string()).describe(
    "Day names in english on which cost analysis data will be emailed. This property is applicable when frequency is Weekly or Monthly.",
  ).nullish(),
  "weeksOfMonth": z.array(z.string()).describe(
    "Weeks in which cost analysis data will be emailed. This property is applicable when frequency is Monthly and used in combination with daysOfWeek.",
  ).nullish(),
  "dayOfMonth": z.number().int().describe(
    "UTC day on which cost analysis data will be emailed. Must be between 1 and 31. This property is applicable when frequency is Monthly and overrides weeksOfMonth or daysOfWeek.",
  ).nullish(),
  "startDate": z.string().describe(
    "The start date and time of the scheduled action (UTC).",
  ),
  "endDate": z.string().describe(
    "The end date and time of the scheduled action (UTC).",
  ),
});

const ScheduledActionPropertiesInput = z.object({
  "displayName": z.string().describe("Scheduled action name."),
  "fileDestination": FileDestinationInput.describe(
    "Destination format of the view data. This is optional.",
  ).nullish(),
  "notification": NotificationPropertiesInput.describe(
    "Notification properties based on scheduled action kind.",
  ),
  "notificationEmail": z.string().describe(
    "Email address of the point of contact that should get the unsubscribe requests and notification emails.",
  ).nullish(),
  "schedule": SchedulePropertiesInput.describe(
    "Schedule of the scheduled action.",
  ),
  "scope": z.string().describe(
    "For private scheduled action(Create or Update), scope will be empty.<br /> For shared scheduled action(Create or Update By Scope), Cost Management scope can be 'subscriptions/{subscriptionId}' for subscription scope, 'subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}' for resourceGroup scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}' for Billing Account scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/departments/{departmentId}' for Department scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/enrollmentAccounts/{enrollmentAccountId}' for EnrollmentAccount scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}' for BillingProfile scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/invoiceSections/{invoiceSectionId}' for InvoiceSection scope, '/providers/Microsoft.CostManagement/externalBillingAccounts/{externalBillingAccountName}' for ExternalBillingAccount scope, and '/providers/Microsoft.CostManagement/externalSubscriptions/{externalSubscriptionName}' for ExternalSubscription scope.",
  ).nullish(),
  "status": z.string().describe(
    "Status of the scheduled action. Known values: Enabled, Expired, Disabled.",
  ),
  "viewId": z.string().describe(
    "Cost analysis viewId used for scheduled action. For example, '/providers/Microsoft.CostManagement/views/swaggerExample'",
  ),
});

const FileDestinationCreate: z.ZodType = z.object({
  "fileFormats": z.array(z.string()).nullish(),
});

const NotificationPropertiesCreate: z.ZodType = z.object({
  "to": z.array(z.string()).nullish(),
  "language": z.string().nullish(),
  "message": z.string().nullish(),
  "regionalFormat": z.string().nullish(),
  "subject": z.string().nullish(),
});

const SchedulePropertiesCreate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "hourOfDay": z.number().int().nullish(),
  "daysOfWeek": z.array(z.string()).nullish(),
  "weeksOfMonth": z.array(z.string()).nullish(),
  "dayOfMonth": z.number().int().nullish(),
  "startDate": z.string().nullish(),
  "endDate": z.string().nullish(),
});

const ScheduledActionPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "fileDestination": FileDestinationCreate.nullish(),
  "notification": NotificationPropertiesCreate.nullish(),
  "notificationEmail": z.string().nullish(),
  "schedule": SchedulePropertiesCreate.nullish(),
  "scope": z.string().nullish(),
  "status": z.string().nullish(),
  "viewId": z.string().nullish(),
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

const FileDestination = z.looseObject({
  "fileFormats": z.array(z.string()).describe(
    "Destination of the view data. Currently only CSV format is supported.",
  ).nullish(),
});

const NotificationProperties = z.looseObject({
  "to": z.array(z.string()).describe("Array of email addresses.").nullish(),
  "language": z.string().describe("Locale of the email.").nullish(),
  "message": z.string().describe(
    "Optional message to be added in the email. Length is limited to 250 characters.",
  ).nullish(),
  "regionalFormat": z.string().describe(
    "Regional format used for formatting date/time and currency values in the email.",
  ).nullish(),
  "subject": z.string().describe(
    "Subject of the email. Length is limited to 70 characters.",
  ).nullish(),
});

const ScheduleProperties = z.looseObject({
  "frequency": z.string().describe("Frequency of the schedule.").nullish(),
  "hourOfDay": z.number().int().describe(
    "UTC time at which cost analysis data will be emailed.",
  ).nullish(),
  "daysOfWeek": z.array(z.string()).describe(
    "Day names in english on which cost analysis data will be emailed. This property is applicable when frequency is Weekly or Monthly.",
  ).nullish(),
  "weeksOfMonth": z.array(z.string()).describe(
    "Weeks in which cost analysis data will be emailed. This property is applicable when frequency is Monthly and used in combination with daysOfWeek.",
  ).nullish(),
  "dayOfMonth": z.number().int().describe(
    "UTC day on which cost analysis data will be emailed. Must be between 1 and 31. This property is applicable when frequency is Monthly and overrides weeksOfMonth or daysOfWeek.",
  ).nullish(),
  "startDate": z.string().describe(
    "The start date and time of the scheduled action (UTC).",
  ).nullish(),
  "endDate": z.string().describe(
    "The end date and time of the scheduled action (UTC).",
  ).nullish(),
});

const ScheduledActionProperties = z.looseObject({
  "displayName": z.string().describe("Scheduled action name.").nullish(),
  "fileDestination": FileDestination.describe(
    "Destination format of the view data. This is optional.",
  ).nullish(),
  "notification": NotificationProperties.describe(
    "Notification properties based on scheduled action kind.",
  ).nullish(),
  "notificationEmail": z.string().describe(
    "Email address of the point of contact that should get the unsubscribe requests and notification emails.",
  ).nullish(),
  "schedule": ScheduleProperties.describe("Schedule of the scheduled action.")
    .nullish(),
  "scope": z.string().describe(
    "For private scheduled action(Create or Update), scope will be empty.<br /> For shared scheduled action(Create or Update By Scope), Cost Management scope can be 'subscriptions/{subscriptionId}' for subscription scope, 'subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}' for resourceGroup scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}' for Billing Account scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/departments/{departmentId}' for Department scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/enrollmentAccounts/{enrollmentAccountId}' for EnrollmentAccount scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}' for BillingProfile scope, 'providers/Microsoft.Billing/billingAccounts/{billingAccountId}/invoiceSections/{invoiceSectionId}' for InvoiceSection scope, '/providers/Microsoft.CostManagement/externalBillingAccounts/{externalBillingAccountName}' for ExternalBillingAccount scope, and '/providers/Microsoft.CostManagement/externalSubscriptions/{externalSubscriptionName}' for ExternalSubscription scope.",
  ).nullish(),
  "status": z.string().describe("Status of the scheduled action.").nullish(),
  "viewId": z.string().describe(
    "Cost analysis viewId used for scheduled action. For example, '/providers/Microsoft.CostManagement/views/swaggerExample'",
  ).nullish(),
});

const ScheduledAction = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Scheduled action name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScheduledActionProperties.describe(
    "The properties of the scheduled action.",
  ).nullish(),
  "eTag": z.string().describe(
    "Resource Etag. For update calls, eTag is optional and can be specified to achieve optimistic concurrency. Fetch the resource's eTag by doing a 'GET' call first and then including the latest eTag as part of the request body or 'If-Match' header while performing the update. For create calls, eTag is not required.",
  ).nullish(),
  "kind": z.string().describe("Kind of the scheduled action.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ScheduledActionPropertiesCreate.nullish(),
  "eTag": z.string().nullish(),
  "kind": z.string().nullish(),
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
    "Resource ID this scheduled-action applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the scheduled-action (path parameter name).",
  ).optional(),
  "properties": ScheduledActionPropertiesInput.describe(
    "The properties of the scheduled action.",
  ).nullish(),
  "eTag": z.string().describe(
    "Resource Etag. For update calls, eTag is optional and can be specified to achieve optimistic concurrency. Fetch the resource's eTag by doing a 'GET' call first and then including the latest eTag as part of the request body or 'If-Match' header while performing the update. For create calls, eTag is not required.",
  ).nullish(),
  "kind": z.string().describe(
    "Kind of the scheduled action. Known values: Email, InsightAlert.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.CostManagement/scheduledActions. Registered at `@swamp/azure/costmanagement/scheduled-action`. */
export const model = {
  type: "@swamp/azure/costmanagement/scheduled-action",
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
      description:
        "Microsoft.CostManagement/scheduledActions as last read from Azure",
      schema: ScheduledAction,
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
      description: "A scheduled-action found by list, named from its ARM ID",
      schema: ScheduledAction,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the scheduled-action, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. Not required when creating an entity. Optional when updating an entity and can be specified to achieve optimistic concurrency.",
        ).optional(),
      }),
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
      description:
        "Get the shared scheduled action from the given scope by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the scheduled-action is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a scheduled action within the given scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List scheduled-action resources; each is stored as an item named from its ARM ID. Operations: listByScope.",
      arguments: z.object({
        listOperation: z.enum(["listByScope"]).default("listByScope")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "May be used to filter scheduled actions by properties/viewId. Supported operator is 'eq'.",
        ).optional(),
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
    "runByScope": {
      description: "Runs a shared scheduled action within the given scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runByScope"],
          "runByScope",
          args,
          true,
        ),
    },
  },
};
