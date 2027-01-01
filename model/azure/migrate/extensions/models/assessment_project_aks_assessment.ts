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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-aks-assessment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/aksAssessments.
 *
 * ARM model of AKS Assessment.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/aksAssessments/{assessmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/aksAssessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/aksAssessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-03-03-preview",
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/aksAssessments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
  "downloadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/aksAssessments/{assessmentName}/downloadUrl",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
  "listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/aksAssessments/{assessmentName}/costDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "assessmentProjects/aksAssessments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/aksAssessments/{assessmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "assessmentName": "name",
    },
    "knownApiVersions": [
      "2024-03-03-preview",
      "2024-01-15",
      "2024-01-01-preview",
      "2023-09-09-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties",
        "2024-01-15",
        null,
      ],
      [
        "properties.scope",
        "2024-01-15",
        null,
      ],
      [
        "properties.scope.scopeType",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.scope.serverGroupId",
        "2024-01-15",
        null,
      ],
      [
        "properties.scope.azureResourceGraphQuery",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.azureLocation",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.currency",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.scalingFactor",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.discountPercentage",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.sizingCriterion",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.performanceData",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.performanceData.percentile",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.performanceData.timeRange",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.performanceData.perfDataStartTime",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.performanceData.perfDataEndTime",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.savingsSettings",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.savingsSettings.savingsOptions",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.savingsSettings.azureOfferCode",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.billingSettings",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.billingSettings.licensingProgram",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.billingSettings.subscriptionId",
        "2024-03-03-preview",
        null,
      ],
      [
        "properties.settings.environmentType",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.category",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.consolidation",
        "2024-01-15",
        null,
      ],
      [
        "properties.settings.pricingTier",
        "2024-01-15",
        null,
      ],
      [
        "properties.details",
        "2024-03-03-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ScopeInput = z.object({
  "scopeType": z.string().describe(
    "The scope type Known values: ServerGroupId, AzureResourceGraphQuery.",
  ).nullish(),
  "serverGroupId": z.string().describe("The server group arm id.").nullish(),
  "azureResourceGraphQuery": z.string().describe("The ARG query.").nullish(),
});

const PerformanceDataInput = z.object({
  "percentile": z.string().describe(
    "Percentile of the utilization data values to be considered while assessing\nmachines. Known values: Percentile50, Percentile90, Percentile95, Percentile99, PercentileUnknown.",
  ).nullish(),
  "timeRange": z.string().describe(
    "Time Range for which the historic utilization data should be considered for\nassessment. Known values: Day, Week, Month, Custom.",
  ).nullish(),
  "perfDataStartTime": z.string().describe(
    "Gets or sets the start time to consider performance data for assessment.",
  ).nullish(),
  "perfDataEndTime": z.string().describe(
    "Gets or sets the end time to consider performance data for assessment.",
  ).nullish(),
});

const SavingsSettingsInput = z.object({
  "savingsOptions": z.string().describe(
    "Gets or sets the savings options. Known values: None, RI1Year, RI3Year, SavingsPlan1Year, SavingsPlan3Year, CustomAzureOfferCode.",
  ).nullish(),
  "azureOfferCode": z.string().describe(
    "Gets or sets the Azure offer code. Known values: Unknown, MSAZR0003P, MSAZR0023P, MSMCAZR0044P, MSMCAZR0059P, MSMCAZR0060P, MSMCAZR0063P, MSAZRUSGOV0003P, EA, SavingsPlan1Year, SavingsPlan3Year.",
  ).nullish(),
});

const BillingSettingsInput = z.object({
  "licensingProgram": z.string().describe(
    "Gets or sets the licensing program. Known values: Retail, Unknown, EA, MCA.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "Gets or sets the subscription ID for licensing program selected.",
  ).nullish(),
});

const AKSAssessmentSettingsInput = z.object({
  "azureLocation": z.string().describe(
    "Azure Location or Azure region where to which the machines will be migrated.",
  ).nullish(),
  "currency": z.string().describe(
    "Currency in which prices should be reported. Known values: Unknown, USD, DKK, CAD, IDR, JPY, KRW, NZD, NOK, RUB, SAR, ZAR, SEK, TRY, GBP, MXN, MYR, INR, HKD, BRL, TWD, EUR, CHF, ARS, AUD, CNY.",
  ).nullish(),
  "scalingFactor": z.number().describe(
    "Percentage of buffer that user wants on performance metrics when recommending\nAzure sizes.",
  ).nullish(),
  "discountPercentage": z.number().describe("Custom discount percentage.")
    .nullish(),
  "sizingCriterion": z.string().describe(
    "Assessment sizing criterion. Known values: PerformanceBased, AsOnPremises.",
  ).nullish(),
  "performanceData": PerformanceDataInput.describe(
    "Gets or sets the performance data.",
  ).nullish(),
  "savingsSettings": SavingsSettingsInput.describe(
    "Gets or sets the savings settings.",
  ).nullish(),
  "billingSettings": BillingSettingsInput.describe(
    "Gets or sets the billing settings.",
  ).nullish(),
  "environmentType": z.string().describe(
    "Gets or sets user configurable setting to display the environment type. Known values: Production, Unknown, DevTest.",
  ).nullish(),
  "category": z.string().describe(
    "Gets or sets azure VM category. Known values: All, ComputeOptimized, GeneralPurpose, GpuOptimized, HighPerformanceCompute, MemoryOptimized, StorageOptimized, Isolated.",
  ),
  "consolidation": z.string().describe(
    "Gets or sets consolidation type. Known values: Full, AsOnSource.",
  ),
  "pricingTier": z.string().describe(
    "Gets or sets pricing tier. Known values: Standard, Free.",
  ),
});

const AssessmentDetailsInput = z.object({});

const AKSAssessmentPropertiesInput = z.object({
  "scope": ScopeInput.describe("Gets or sets the scope of assessment.")
    .nullish(),
  "settings": AKSAssessmentSettingsInput.describe(
    "Gets or sets the settings for the assessment.",
  ).nullish(),
  "details": AssessmentDetailsInput.describe(
    "Gets or sets the details of the assessment.",
  ).nullish(),
});

const ScopeCreate: z.ZodType = z.object({
  "scopeType": z.string().nullish(),
  "serverGroupId": z.string().nullish(),
  "azureResourceGraphQuery": z.string().nullish(),
});

const PerformanceDataCreate: z.ZodType = z.object({
  "percentile": z.string().nullish(),
  "timeRange": z.string().nullish(),
  "perfDataStartTime": z.string().nullish(),
  "perfDataEndTime": z.string().nullish(),
});

const SavingsSettingsCreate: z.ZodType = z.object({
  "savingsOptions": z.string().nullish(),
  "azureOfferCode": z.string().nullish(),
});

const BillingSettingsCreate: z.ZodType = z.object({
  "licensingProgram": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const AKSAssessmentSettingsCreate: z.ZodType = z.object({
  "azureLocation": z.string().nullish(),
  "currency": z.string().nullish(),
  "scalingFactor": z.number().nullish(),
  "discountPercentage": z.number().nullish(),
  "sizingCriterion": z.string().nullish(),
  "performanceData": PerformanceDataCreate.nullish(),
  "savingsSettings": SavingsSettingsCreate.nullish(),
  "billingSettings": BillingSettingsCreate.nullish(),
  "environmentType": z.string().nullish(),
  "category": z.string().nullish(),
  "consolidation": z.string().nullish(),
  "pricingTier": z.string().nullish(),
});

const AssessmentDetailsCreate: z.ZodType = z.object({});

const AKSAssessmentPropertiesCreate: z.ZodType = z.object({
  "scope": ScopeCreate.nullish(),
  "settings": AKSAssessmentSettingsCreate.nullish(),
  "details": AssessmentDetailsCreate.nullish(),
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

const Scope = z.looseObject({
  "scopeType": z.string().describe("The scope type").nullish(),
  "serverGroupId": z.string().describe("The server group arm id.").nullish(),
  "azureResourceGraphQuery": z.string().describe("The ARG query.").nullish(),
});

const PerformanceData = z.looseObject({
  "percentile": z.string().describe(
    "Percentile of the utilization data values to be considered while assessing\nmachines.",
  ).nullish(),
  "timeRange": z.string().describe(
    "Time Range for which the historic utilization data should be considered for\nassessment.",
  ).nullish(),
  "perfDataStartTime": z.string().describe(
    "Gets or sets the start time to consider performance data for assessment.",
  ).nullish(),
  "perfDataEndTime": z.string().describe(
    "Gets or sets the end time to consider performance data for assessment.",
  ).nullish(),
});

const SavingsSettings = z.looseObject({
  "savingsOptions": z.string().describe("Gets or sets the savings options.")
    .nullish(),
  "azureOfferCode": z.string().describe("Gets or sets the Azure offer code.")
    .nullish(),
});

const BillingSettings = z.looseObject({
  "licensingProgram": z.string().describe("Gets or sets the licensing program.")
    .nullish(),
  "subscriptionId": z.string().describe(
    "Gets or sets the subscription ID for licensing program selected.",
  ).nullish(),
});

const AKSAssessmentSettings = z.looseObject({
  "azureLocation": z.string().describe(
    "Azure Location or Azure region where to which the machines will be migrated.",
  ).nullish(),
  "currency": z.string().describe(
    "Currency in which prices should be reported.",
  ).nullish(),
  "scalingFactor": z.number().describe(
    "Percentage of buffer that user wants on performance metrics when recommending\nAzure sizes.",
  ).nullish(),
  "discountPercentage": z.number().describe("Custom discount percentage.")
    .nullish(),
  "sizingCriterion": z.string().describe("Assessment sizing criterion.")
    .nullish(),
  "performanceData": PerformanceData.describe(
    "Gets or sets the performance data.",
  ).nullish(),
  "savingsSettings": SavingsSettings.describe(
    "Gets or sets the savings settings.",
  ).nullish(),
  "billingSettings": BillingSettings.describe(
    "Gets or sets the billing settings.",
  ).nullish(),
  "environmentType": z.string().describe(
    "Gets or sets user configurable setting to display the environment type.",
  ).nullish(),
  "category": z.string().describe("Gets or sets azure VM category.").nullish(),
  "consolidation": z.string().describe("Gets or sets consolidation type.")
    .nullish(),
  "pricingTier": z.string().describe("Gets or sets pricing tier.").nullish(),
});

const AssessmentDetails = z.looseObject({
  "confidenceRatingInPercentage": z.number().describe(
    "Confidence Rating in Percentage.",
  ).nullish(),
  "pricesTimestamp": z.string().describe("Last time when rates were queried.")
    .nullish(),
  "createdTimestamp": z.string().describe(
    "Date and Time when assessment was created.",
  ).nullish(),
  "updatedTimestamp": z.string().describe(
    "Date and Time when assessment was last updated.",
  ).nullish(),
  "status": z.string().describe(
    "Whether assessment is in valid state and all machines have been assessed.",
  ).nullish(),
});

const AKSAssessmentProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "scope": Scope.describe("Gets or sets the scope of assessment.").nullish(),
  "settings": AKSAssessmentSettings.describe(
    "Gets or sets the settings for the assessment.",
  ).nullish(),
  "details": AssessmentDetails.describe(
    "Gets or sets the details of the assessment.",
  ).nullish(),
});

const AKSAssessment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("AKS Assessment Name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AKSAssessmentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AKSAssessmentPropertiesCreate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the assessment-project-aks-assessment (path parameter assessmentName).",
  ).optional(),
  "properties": AKSAssessmentPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/aksAssessments. Registered at `@swamp/azure/migrate/assessment-project-aks-assessment`. */
export const model = {
  type: "@swamp/azure/migrate/assessment-project-aks-assessment",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listByParent",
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
        "Microsoft.Migrate/assessmentProjects/aksAssessments as last read from Azure",
      schema: AKSAssessment,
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
      description:
        "A assessment-project-aks-assessment found by list, named from its ARM ID",
      schema: AKSAssessment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment-project-aks-assessment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a AKSAssessment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-aks-assessment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a AKSAssessment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assessment-project-aks-assessment resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
    "downloadUrl": {
      description: "Get URL for downloading AKS Assessment Report.",
      arguments: z.object({
        "body": z.unknown().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["downloadUrl"],
          "downloadUrl",
          args,
          true,
        ),
    },
    "listByParent": {
      description: "List AKSCostDetail resources by AKSAssessment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByParent"],
          "listByParent",
          args,
          false,
        ),
    },
  },
};
