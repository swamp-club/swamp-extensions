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

// Auto-generated extension model for @swamp/azure/migrate/assessment-project-assessment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/assessmentProjects/assessments.
 *
 * Machine assessment V2 resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/assessments/{assessmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/assessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/assessments/{assessmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-03-03-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/assessments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
      "2019-10-01",
    ],
  },
  "downloadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/assessments/{assessmentName}/downloadUrl",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2024-03-03-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "assessmentProjects/assessments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/assessmentProjects/{projectName}/assessments/{assessmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "projectName",
      "assessmentName": "name",
    },
    "knownApiVersions": [
      "2024-03-03-preview",
    ],
    "fieldVersions": [],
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

const VmUptimeInput = z.object({
  "daysPerMonth": z.number().int().describe(
    "Number of days in a month for VM uptime.",
  ).nullish(),
  "hoursPerDay": z.number().int().describe(
    "Number of hours per day for VM uptime.",
  ).nullish(),
});

const MachineAssessmentSettingsInput = z.object({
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
  "azureSecurityOfferingType": z.string().describe(
    "The azure security offering type. Known values: NO, MDC.",
  ).nullish(),
  "azureDiskTypes": z.array(z.string()).describe(
    "The disk type for the assessment.",
  ).nullish(),
  "azurePricingTier": z.string().describe(
    "Gets or sets Azure Pricing Tier - Free, Basic, etc. Known values: Standard, Basic.",
  ).nullish(),
  "azureStorageRedundancy": z.string().describe(
    "Gets or sets the Azure Storage Redundancy. Example: Locally Redundant Storage. Known values: Unknown, LocallyRedundant, ZoneRedundant, GeoRedundant, ReadAccessGeoRedundant.",
  ).nullish(),
  "azureHybridUseBenefit": z.string().describe(
    "Gets or sets the user configurable setting to display the azure hybrid use\nbenefit. Known values: Unknown, Yes, No.",
  ).nullish(),
  "linuxAzureHybridUseBenefit": z.string().describe(
    "Gets or sets the user configurable setting to display the linux azure hybrid use\nbenefit. Known values: Unknown, Yes, No.",
  ).nullish(),
  "azureVmFamilies": z.array(z.string()).describe(
    "Gets or sets the Azure VM families.",
  ).nullish(),
  "vmUptime": VmUptimeInput.describe(
    "Gets or sets the duration for which the VMs are up in the on-premises\nenvironment.",
  ).nullish(),
  "azureVmSecurityOptions": z.array(z.string()).describe(
    "Gets or sets the Azure VM security options.",
  ).nullish(),
});

const AssessmentDetailsInput = z.object({});

const MachineAssessmentV2PropertiesInput = z.object({
  "scope": ScopeInput.describe("Gets or sets the scope of assessment.")
    .nullish(),
  "settings": MachineAssessmentSettingsInput.describe(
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

const VmUptimeCreate: z.ZodType = z.object({
  "daysPerMonth": z.number().int().nullish(),
  "hoursPerDay": z.number().int().nullish(),
});

const MachineAssessmentSettingsCreate: z.ZodType = z.object({
  "azureLocation": z.string().nullish(),
  "currency": z.string().nullish(),
  "scalingFactor": z.number().nullish(),
  "discountPercentage": z.number().nullish(),
  "sizingCriterion": z.string().nullish(),
  "performanceData": PerformanceDataCreate.nullish(),
  "savingsSettings": SavingsSettingsCreate.nullish(),
  "billingSettings": BillingSettingsCreate.nullish(),
  "environmentType": z.string().nullish(),
  "azureSecurityOfferingType": z.string().nullish(),
  "azureDiskTypes": z.array(z.string()).nullish(),
  "azurePricingTier": z.string().nullish(),
  "azureStorageRedundancy": z.string().nullish(),
  "azureHybridUseBenefit": z.string().nullish(),
  "linuxAzureHybridUseBenefit": z.string().nullish(),
  "azureVmFamilies": z.array(z.string()).nullish(),
  "vmUptime": VmUptimeCreate.nullish(),
  "azureVmSecurityOptions": z.array(z.string()).nullish(),
});

const AssessmentDetailsCreate: z.ZodType = z.object({});

const MachineAssessmentV2PropertiesCreate: z.ZodType = z.object({
  "scope": ScopeCreate.nullish(),
  "settings": MachineAssessmentSettingsCreate.nullish(),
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

const VmUptime = z.looseObject({
  "daysPerMonth": z.number().int().describe(
    "Number of days in a month for VM uptime.",
  ).nullish(),
  "hoursPerDay": z.number().int().describe(
    "Number of hours per day for VM uptime.",
  ).nullish(),
});

const MachineAssessmentSettings = z.looseObject({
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
  "azureSecurityOfferingType": z.string().describe(
    "The azure security offering type.",
  ).nullish(),
  "azureDiskTypes": z.array(z.string()).describe(
    "The disk type for the assessment.",
  ).nullish(),
  "azurePricingTier": z.string().describe(
    "Gets or sets Azure Pricing Tier - Free, Basic, etc.",
  ).nullish(),
  "azureStorageRedundancy": z.string().describe(
    "Gets or sets the Azure Storage Redundancy. Example: Locally Redundant Storage.",
  ).nullish(),
  "azureHybridUseBenefit": z.string().describe(
    "Gets or sets the user configurable setting to display the azure hybrid use\nbenefit.",
  ).nullish(),
  "linuxAzureHybridUseBenefit": z.string().describe(
    "Gets or sets the user configurable setting to display the linux azure hybrid use\nbenefit.",
  ).nullish(),
  "azureVmFamilies": z.array(z.string()).describe(
    "Gets or sets the Azure VM families.",
  ).nullish(),
  "vmUptime": VmUptime.describe(
    "Gets or sets the duration for which the VMs are up in the on-premises\nenvironment.",
  ).nullish(),
  "azureVmSecurityOptions": z.array(z.string()).describe(
    "Gets or sets the Azure VM security options.",
  ).nullish(),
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

const MachineAssessmentV2Properties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "scope": Scope.describe("Gets or sets the scope of assessment.").nullish(),
  "settings": MachineAssessmentSettings.describe(
    "Gets or sets the settings for the assessment.",
  ).nullish(),
  "details": AssessmentDetails.describe(
    "Gets or sets the details of the assessment.",
  ).nullish(),
});

const MachineAssessmentV2 = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Machine Assessment V2 ARM name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MachineAssessmentV2Properties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MachineAssessmentV2PropertiesCreate.nullish(),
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
    "Name of the assessment-project-assessment (path parameter assessmentName).",
  ).optional(),
  "properties": MachineAssessmentV2PropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/assessmentProjects/assessments. Registered at `@swamp/azure/migrate/assessment-project-assessment`. */
export const model = {
  type: "@swamp/azure/migrate/assessment-project-assessment",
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
        "Microsoft.Migrate/assessmentProjects/assessments as last read from Azure",
      schema: MachineAssessmentV2,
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
        "A assessment-project-assessment found by list, named from its ARM ID",
      schema: MachineAssessmentV2,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the assessment-project-assessment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a MachineAssessmentV2",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the assessment-project-assessment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a MachineAssessmentV2",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List assessment-project-assessment resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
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
      description:
        "Get the URL for downloading the assessment in a report format.",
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
  },
};
