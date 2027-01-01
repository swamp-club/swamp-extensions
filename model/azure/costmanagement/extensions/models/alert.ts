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

// Auto-generated extension model for @swamp/azure/costmanagement/alert
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/alerts.
 *
 * An individual alert.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.CostManagement/alerts/{alertId}",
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
      "2022-10-05-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2020-06-01",
      "2019-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path": "/{scope}/providers/Microsoft.CostManagement/alerts/{alertId}",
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
      "2022-10-05-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2020-06-01",
      "2019-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.CostManagement/alerts",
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
      "2022-10-05-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2020-06-01",
      "2019-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "alerts",
    "instancePath":
      "/{scope}/providers/Microsoft.CostManagement/alerts/{alertId}",
    "pathParams": {
      "scope": "scope",
      "alertId": "name",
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
      "2022-10-05-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-08-01-preview",
      "2021-10-01",
      "2020-06-01",
      "2019-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AlertPropertiesDefinitionInput = z.object({
  "type": z.string().describe(
    "type of alert Known values: Budget, Invoice, Credit, Quota, General, xCloud, BudgetForecast.",
  ).nullish(),
  "category": z.string().describe(
    "Alert category Known values: Cost, Usage, Billing, System.",
  ).nullish(),
  "criteria": z.string().describe(
    "Criteria that triggered alert Known values: CostThresholdExceeded, UsageThresholdExceeded, CreditThresholdApproaching, CreditThresholdReached, QuotaThresholdApproaching, QuotaThresholdReached, MultiCurrency, ForecastCostThresholdExceeded, ForecastUsageThresholdExceeded, InvoiceDueDateApproaching, InvoiceDueDateReached, CrossCloudNewDataAvailable, CrossCloudCollectionError, GeneralThresholdError.",
  ).nullish(),
});

const AlertPropertiesDetailsInput = z.object({
  "timeGrainType": z.string().describe(
    "Type of timegrain cadence Known values: None, Monthly, Quarterly, Annually, BillingMonth, BillingQuarter, BillingAnnual.",
  ).nullish(),
  "periodStartDate": z.string().describe("datetime of periodStartDate")
    .nullish(),
  "triggeredBy": z.string().describe("notificationId that triggered this alert")
    .nullish(),
  "resourceGroupFilter": z.array(z.unknown()).describe(
    "array of resourceGroups to filter by",
  ).nullish(),
  "resourceFilter": z.array(z.unknown()).describe(
    "array of resources to filter by",
  ).nullish(),
  "meterFilter": z.array(z.unknown()).describe("array of meters to filter by")
    .nullish(),
  "tagFilter": z.unknown().describe("tags to filter by").nullish(),
  "threshold": z.number().describe(
    "notification threshold percentage as a decimal which activated this alert",
  ).nullish(),
  "operator": z.string().describe(
    "operator used to compare currentSpend with amount Known values: None, EqualTo, GreaterThan, GreaterThanOrEqualTo, LessThan, LessThanOrEqualTo.",
  ).nullish(),
  "amount": z.number().describe("budget threshold amount").nullish(),
  "unit": z.string().describe("unit of currency being used").nullish(),
  "currentSpend": z.number().describe("current spend").nullish(),
  "contactEmails": z.array(z.string()).describe("list of emails to contact")
    .nullish(),
  "contactGroups": z.array(z.string()).describe(
    "list of action groups to broadcast to",
  ).nullish(),
  "contactRoles": z.array(z.string()).describe("list of contact roles")
    .nullish(),
  "overridingAlert": z.string().describe("overriding alert").nullish(),
  "departmentName": z.string().describe("department name").nullish(),
  "companyName": z.string().describe("company name").nullish(),
  "enrollmentNumber": z.string().describe("enrollment number").nullish(),
  "enrollmentStartDate": z.string().describe("datetime of enrollmentStartDate")
    .nullish(),
  "enrollmentEndDate": z.string().describe("datetime of enrollmentEndDate")
    .nullish(),
  "invoicingThreshold": z.number().describe("invoicing threshold").nullish(),
});

const AlertPropertiesInput = z.object({
  "definition": AlertPropertiesDefinitionInput.describe(
    "defines the type of alert",
  ).nullish(),
  "description": z.string().describe("Alert description").nullish(),
  "source": z.string().describe("Source of alert Known values: Preset, User.")
    .nullish(),
  "details": AlertPropertiesDetailsInput.describe("Alert details").nullish(),
  "costEntityId": z.string().describe("related budget").nullish(),
  "status": z.string().describe(
    "alert status Known values: None, Active, Overridden, Resolved, Dismissed.",
  ).nullish(),
  "creationTime": z.string().describe("dateTime in which alert was created")
    .nullish(),
  "closeTime": z.string().describe("dateTime in which alert was closed")
    .nullish(),
  "modificationTime": z.string().describe(
    "dateTime in which alert was last modified",
  ).nullish(),
  "statusModificationUserName": z.string().describe(
    "User who last modified the alert",
  ).nullish(),
  "statusModificationTime": z.string().describe(
    "dateTime in which the alert status was last modified",
  ).nullish(),
});

const AlertPropertiesDefinitionUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "category": z.string().nullish(),
  "criteria": z.string().nullish(),
});

const AlertPropertiesDetailsUpdate: z.ZodType = z.object({
  "timeGrainType": z.string().nullish(),
  "periodStartDate": z.string().nullish(),
  "triggeredBy": z.string().nullish(),
  "resourceGroupFilter": z.array(z.unknown()).nullish(),
  "resourceFilter": z.array(z.unknown()).nullish(),
  "meterFilter": z.array(z.unknown()).nullish(),
  "tagFilter": z.unknown().nullish(),
  "threshold": z.number().nullish(),
  "operator": z.string().nullish(),
  "amount": z.number().nullish(),
  "unit": z.string().nullish(),
  "currentSpend": z.number().nullish(),
  "contactEmails": z.array(z.string()).nullish(),
  "contactGroups": z.array(z.string()).nullish(),
  "contactRoles": z.array(z.string()).nullish(),
  "overridingAlert": z.string().nullish(),
  "departmentName": z.string().nullish(),
  "companyName": z.string().nullish(),
  "enrollmentNumber": z.string().nullish(),
  "enrollmentStartDate": z.string().nullish(),
  "enrollmentEndDate": z.string().nullish(),
  "invoicingThreshold": z.number().nullish(),
});

const AlertPropertiesUpdate: z.ZodType = z.object({
  "definition": AlertPropertiesDefinitionUpdate.nullish(),
  "description": z.string().nullish(),
  "source": z.string().nullish(),
  "details": AlertPropertiesDetailsUpdate.nullish(),
  "costEntityId": z.string().nullish(),
  "status": z.string().nullish(),
  "creationTime": z.string().nullish(),
  "closeTime": z.string().nullish(),
  "modificationTime": z.string().nullish(),
  "statusModificationUserName": z.string().nullish(),
  "statusModificationTime": z.string().nullish(),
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

const AlertPropertiesDefinition = z.looseObject({
  "type": z.string().describe("type of alert").nullish(),
  "category": z.string().describe("Alert category").nullish(),
  "criteria": z.string().describe("Criteria that triggered alert").nullish(),
});

const AlertPropertiesDetails = z.looseObject({
  "timeGrainType": z.string().describe("Type of timegrain cadence").nullish(),
  "periodStartDate": z.string().describe("datetime of periodStartDate")
    .nullish(),
  "triggeredBy": z.string().describe("notificationId that triggered this alert")
    .nullish(),
  "resourceGroupFilter": z.array(z.unknown()).describe(
    "array of resourceGroups to filter by",
  ).nullish(),
  "resourceFilter": z.array(z.unknown()).describe(
    "array of resources to filter by",
  ).nullish(),
  "meterFilter": z.array(z.unknown()).describe("array of meters to filter by")
    .nullish(),
  "tagFilter": z.unknown().describe("tags to filter by").nullish(),
  "threshold": z.number().describe(
    "notification threshold percentage as a decimal which activated this alert",
  ).nullish(),
  "operator": z.string().describe(
    "operator used to compare currentSpend with amount",
  ).nullish(),
  "amount": z.number().describe("budget threshold amount").nullish(),
  "unit": z.string().describe("unit of currency being used").nullish(),
  "currentSpend": z.number().describe("current spend").nullish(),
  "contactEmails": z.array(z.string()).describe("list of emails to contact")
    .nullish(),
  "contactGroups": z.array(z.string()).describe(
    "list of action groups to broadcast to",
  ).nullish(),
  "contactRoles": z.array(z.string()).describe("list of contact roles")
    .nullish(),
  "overridingAlert": z.string().describe("overriding alert").nullish(),
  "departmentName": z.string().describe("department name").nullish(),
  "companyName": z.string().describe("company name").nullish(),
  "enrollmentNumber": z.string().describe("enrollment number").nullish(),
  "enrollmentStartDate": z.string().describe("datetime of enrollmentStartDate")
    .nullish(),
  "enrollmentEndDate": z.string().describe("datetime of enrollmentEndDate")
    .nullish(),
  "invoicingThreshold": z.number().describe("invoicing threshold").nullish(),
});

const AlertProperties = z.looseObject({
  "definition": AlertPropertiesDefinition.describe("defines the type of alert")
    .nullish(),
  "description": z.string().describe("Alert description").nullish(),
  "source": z.string().describe("Source of alert").nullish(),
  "details": AlertPropertiesDetails.describe("Alert details").nullish(),
  "costEntityId": z.string().describe("related budget").nullish(),
  "status": z.string().describe("alert status").nullish(),
  "creationTime": z.string().describe("dateTime in which alert was created")
    .nullish(),
  "closeTime": z.string().describe("dateTime in which alert was closed")
    .nullish(),
  "modificationTime": z.string().describe(
    "dateTime in which alert was last modified",
  ).nullish(),
  "statusModificationUserName": z.string().describe(
    "User who last modified the alert",
  ).nullish(),
  "statusModificationTime": z.string().describe(
    "dateTime in which the alert status was last modified",
  ).nullish(),
});

const Alert = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Alert ID").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AlertProperties.describe("Alert properties.").nullish(),
  "eTag": z.string().describe(
    "eTag of the resource. To handle concurrent update scenario, this field will be used to determine whether the user is updating the latest version or not.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AlertPropertiesUpdate.nullish(),
});

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this alert applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe("Name of the alert (path parameter alertId).")
    .optional(),
  "properties": AlertPropertiesInput.describe("Alert properties.").nullish(),
});

/** Swamp extension model for Microsoft.CostManagement/alerts. Registered at `@swamp/azure/costmanagement/alert`. */
export const model = {
  type: "@swamp/azure/costmanagement/alert",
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
      description: "Microsoft.CostManagement/alerts as last read from Azure",
      schema: Alert,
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
      description: "A alert found by list, named from its ARM ID",
      schema: Alert,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the alert for the scope by alert ID.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the alert is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Dismisses the specified alert",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List alert resources; each is stored as an item named from its ARM ID. Operations: list.",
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
